(()=>{var mt={"Rover.mesh":"2802ba9dcf","rocket.mesh":"14ce5396f7","Automaton.gltf":"bbb227dd69","Automaton.bin":"7da2708bda","shell.jpg":"2cc937548f","normal.jpg":"80b1438868","rock.jpg":"98f227e8f2","cliffs.jpg":"a4cc5fdfb8","sand.jpg":"d73d455380"};var mm=0,yf=1,gm=2;var La=1,xm=2,Ai=3,ri=0,on=1,tn=2,ts=0,Xs=1,Da=2,vf=3,Mf=4,_m=5,vs=100,ym=101,vm=102,Mm=103,bm=104,Sm=200,Tm=201,wm=202,Em=203,Zc=204,Jc=205,Am=206,Cm=207,Rm=208,Im=209,Pm=210,Lm=211,Dm=212,Nm=213,Um=214,vl=0,Ml=1,bl=2,qs=3,Sl=4,Tl=5,wl=6,El=7,Al=0,Fm=1,Om=2,ns=0,Bm=1,km=2,zm=3,Cl=4,Vm=5,Hm=6,Gm=7,sf="attached",Wm="detached",bf=300,rr=301,or=302,uo=303,Rl=304,Na=306,vi=1e3,_i=1001,qr=1002,Kt=1003,Il=1004;var ar=1005;var sn=1006,ho=1007;var oi=1008;var ai=1009,Sf=1010,Tf=1011,fo=1012,Pl=1013,ws=1014,Xn=1015,Es=1016,Ll=1017,Dl=1018,po=1020,wf=35902,Ef=35899,Af=1021,Cf=1022,Mn=1023,Yr=1026,mo=1027,Nl=1028,Ul=1029,Rf=1030,Fl=1031;var Ol=1033,Ua=33776,Fa=33777,Oa=33778,Ba=33779,Bl=35840,kl=35841,zl=35842,Vl=35843,Hl=36196,Gl=37492,Wl=37496,Xl=37808,ql=37809,Yl=37810,Kl=37811,Zl=37812,Jl=37813,jl=37814,$l=37815,Ql=37816,eu=37817,tu=37818,nu=37819,iu=37820,su=37821,ru=36492,ou=36494,au=36495,cu=36283,lu=36284,uu=36285,hu=36286;var Ys=2300,Ks=2301,Kc=2302,rf=2400,of=2401,af=2402,Xm=2500;var If=0,ka=1,go=2,qm=3200,Ym=3201;var fu=0,Km=1,is="",Dt="srgb",rn="srgb-linear",jo="linear",vt="srgb";var Gs=7680;var cf=519,Zm=512,Jm=513,jm=514,Pf=515,$m=516,Qm=517,eg=518,tg=519,jc=35044,Lf=35048;var Df="300 es",si=2e3,$o=2001;var Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],R0=1234567,Wr=Math.PI/180,Zs=180/Math.PI;function Wn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function Nf(n,e){return(n%e+e)%e}function ly(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function uy(n,e,t){return n!==e?(t-n)/(e-n):0}function Ko(n,e,t){return(1-t)*n+t*e}function hy(n,e,t,i){return Ko(n,e,1-Math.exp(-t*i))}function fy(n,e=1){return e-Math.abs(Nf(n,e*2)-e)}function dy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function py(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function my(n,e){return n+Math.floor(Math.random()*(e-n+1))}function gy(n,e){return n+Math.random()*(e-n)}function xy(n){return n*(.5-Math.random())}function _y(n){n!==void 0&&(R0=n);let e=R0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function yy(n){return n*Wr}function vy(n){return n*Zs}function My(n){return(n&n-1)===0&&n!==0}function by(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Sy(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ty(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*p,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*p,a*l);break;case"ZYZ":n.set(c*p,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ii(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function yt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ct={DEG2RAD:Wr,RAD2DEG:Zs,generateUUID:Wn,clamp:Qe,euclideanModulo:Nf,mapLinear:ly,inverseLerp:uy,lerp:Ko,damp:hy,pingpong:fy,smoothstep:dy,smootherstep:py,randInt:my,randFloat:gy,randFloatSpread:xy,seededRandom:_y,degToRad:yy,radToDeg:vy,isPowerOfTwo:My,ceilPowerOfTwo:by,floorPowerOfTwo:Sy,setQuaternionFromProperEuler:Ty,normalize:yt,denormalize:ii},ge=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},St=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=x;return}if(h!==x||c!==f||l!==d||u!==p){let g=1-a,m=c*f+l*d+u*p+h*x,T=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let I=Math.sqrt(b),A=Math.atan2(I,m*T);g=Math.sin(g*A)/I,a=Math.sin(a*A)/I}let _=a*T;if(c=c*g+f*_,l=l*g+d*_,u=u*g+p*_,h=h*g+x*_,g===1-a){let I=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=I,l*=I,u*=I,h*=I}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+c*d-l*f,e[t+1]=c*p+u*f+l*h-a*d,e[t+2]=l*p+u*d+a*f-c*h,e[t+3]=u*p-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),f=c(i/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"YZX":this._x=f*u*h+l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h-f*d*p;break;case"XZY":this._x=f*u*h-l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(I0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(I0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Eh.copy(this).projectOnVector(e),this.sub(Eh)}reflect(e){return this.sub(Eh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Eh=new L,I0=new St,je=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],p=i[8],x=s[0],g=s[3],m=s[6],T=s[1],b=s[4],_=s[7],I=s[2],A=s[5],w=s[8];return r[0]=o*x+a*T+c*I,r[3]=o*g+a*b+c*A,r[6]=o*m+a*_+c*w,r[1]=l*x+u*T+h*I,r[4]=l*g+u*b+h*A,r[7]=l*m+u*_+h*w,r[2]=f*x+d*T+p*I,r[5]=f*g+d*b+p*A,r[8]=f*m+d*_+p*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,p=t*h+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*l-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ah.makeScale(e,t)),this}rotate(e){return this.premultiply(Ah.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ah.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ah=new je;function Uf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Kr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ng(){let n=Kr("canvas");return n.style.display="block",n}var P0={};function Zr(n){n in P0||(P0[n]=!0,console.warn(n))}function ig(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var L0=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),D0=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wy(){let n={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(s.r=Xr(s.r),s.g=Xr(s.g),s.b=Xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?jo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[rn]:{primaries:e,whitePoint:i,transfer:jo,toXYZ:L0,fromXYZ:D0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:L0,fromXYZ:D0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),n}var rt=wy();function Ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ir,$c=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ir===void 0&&(Ir=Kr("canvas")),Ir.width=e.width,Ir.height=e.height;let s=Ir.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ir}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Kr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ki(t[i]/255)*255):t[i]=Ki(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ey=0,Jr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ey++}),this.uuid=Wn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ch(s[o].image)):r.push(Ch(s[o]))}else r=Ch(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ch(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$c.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ay=0,Rh=new L,Gt=class n extends Zi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=_i,s=_i,r=sn,o=oi,a=Mn,c=ai,l=n.DEFAULT_ANISOTROPY,u=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ay++}),this.uuid=Wn(),this.name="",this.source=new Jr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rh).x}get height(){return this.source.getSize(Rh).y}get depth(){return this.source.getSize(Rh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vi:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vi:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=bf;Gt.DEFAULT_ANISOTROPY=1;var ht=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,_=(d+1)/2,I=(m+1)/2,A=(u+f)/4,w=(h+x)/4,R=(p+g)/4;return b>_&&b>I?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=A/i,r=w/i):_>I?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=A/s,r=R/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=w/r,s=R/r),this.set(i,s,r,t),this}let T=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(T)<.001&&(T=1),this.x=(g-p)/T,this.y=(h-x)/T,this.z=(f-u)/T,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qc=class extends Zi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Gt(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Jr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mi=class extends Qc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Qo=class extends Gt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var el=class extends Gt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_c.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_c.copy(i.boundingBox)),_c.applyMatrix4(e.matrixWorld),this.union(_c)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ko),yc.subVectors(this.max,ko),Pr.subVectors(e.a,ko),Lr.subVectors(e.b,ko),Dr.subVectors(e.c,ko),ps.subVectors(Lr,Pr),ms.subVectors(Dr,Lr),ks.subVectors(Pr,Dr);let t=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-ks.z,ks.y,ps.z,0,-ps.x,ms.z,0,-ms.x,ks.z,0,-ks.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-ks.y,ks.x,0];return!Ih(t,Pr,Lr,Dr,yc)||(t=[1,0,0,0,1,0,0,0,1],!Ih(t,Pr,Lr,Dr,yc))?!1:(vc.crossVectors(ps,ms),t=[vc.x,vc.y,vc.z],Ih(t,Pr,Lr,Dr,yc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new L,new L,new L,new L,new L,new L,new L,new L],ei=new L,_c=new Nn,Pr=new L,Lr=new L,Dr=new L,ps=new L,ms=new L,ks=new L,ko=new L,yc=new L,vc=new L,zs=new L;function Ih(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){zs.fromArray(n,r);let a=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),c=e.dot(zs),l=t.dot(zs),u=i.dot(zs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Cy=new Nn,zo=new L,Ph=new L,wn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Cy.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zo.subVectors(e,this.center);let t=zo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(zo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ph.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zo.copy(e.center).add(Ph)),this.expandByPoint(zo.copy(e.center).sub(Ph))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vi=new L,Lh=new L,Mc=new L,gs=new L,Dh=new L,bc=new L,Nh=new L,Js=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Lh.copy(e).add(t).multiplyScalar(.5),Mc.copy(t).sub(e).normalize(),gs.copy(this.origin).sub(Lh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Mc),a=gs.dot(this.direction),c=-gs.dot(Mc),l=gs.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*c-a,f=o*a-c,p=r*u,h>=0)if(f>=-p)if(f<=p){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Lh).addScaledVector(Mc,f),d}intersectSphere(e,t){Vi.subVectors(e.center,this.origin);let i=Vi.dot(this.direction),s=Vi.dot(Vi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,i,s,r){Dh.subVectors(t,e),bc.subVectors(i,e),Nh.crossVectors(Dh,bc);let o=this.direction.dot(Nh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gs.subVectors(this.origin,e);let c=a*this.direction.dot(bc.crossVectors(gs,bc));if(c<0)return null;let l=a*this.direction.dot(Dh.cross(gs));if(l<0||c+l>o)return null;let u=-a*gs.dot(Nh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class n{constructor(e,t,i,s,r,o,a,c,l,u,h,f,d,p,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,f,d,p,x,g)}set(e,t,i,s,r,o,a,c,l,u,h,f,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Nr.setFromMatrixColumn(e,0).length(),r=1/Nr.setFromMatrixColumn(e,1).length(),o=1/Nr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+p*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,p=l*u,x=l*h;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,p=l*u,x=l*h;t[0]=f-x*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,x=a*h;t[0]=c*u,t[4]=p*l-d,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,p=a*c,x=a*l;t[0]=c*u,t[4]=x-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+p,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*c,d=o*l,p=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ry,e,Iy)}lookAt(e,t,i){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),xs.crossVectors(i,Ln),xs.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),xs.crossVectors(i,Ln)),xs.normalize(),Sc.crossVectors(Ln,xs),s[0]=xs.x,s[4]=Sc.x,s[8]=Ln.x,s[1]=xs.y,s[5]=Sc.y,s[9]=Ln.y,s[2]=xs.z,s[6]=Sc.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],T=i[3],b=i[7],_=i[11],I=i[15],A=s[0],w=s[4],R=s[8],M=s[12],v=s[1],D=s[5],P=s[9],F=s[13],W=s[2],X=s[6],V=s[10],se=s[14],K=s[3],fe=s[7],ce=s[11],Se=s[15];return r[0]=o*A+a*v+c*W+l*K,r[4]=o*w+a*D+c*X+l*fe,r[8]=o*R+a*P+c*V+l*ce,r[12]=o*M+a*F+c*se+l*Se,r[1]=u*A+h*v+f*W+d*K,r[5]=u*w+h*D+f*X+d*fe,r[9]=u*R+h*P+f*V+d*ce,r[13]=u*M+h*F+f*se+d*Se,r[2]=p*A+x*v+g*W+m*K,r[6]=p*w+x*D+g*X+m*fe,r[10]=p*R+x*P+g*V+m*ce,r[14]=p*M+x*F+g*se+m*Se,r[3]=T*A+b*v+_*W+I*K,r[7]=T*w+b*D+_*X+I*fe,r[11]=T*R+b*P+_*V+I*ce,r[15]=T*M+b*F+_*se+I*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+r*c*h-s*l*h-r*a*f+i*l*f+s*a*d-i*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+g*(+t*l*h-t*a*d-r*o*h+i*o*d+r*a*u-i*l*u)+m*(-s*a*u-t*c*h+t*a*f+s*o*h-i*o*f+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],T=h*g*l-x*f*l+x*c*d-a*g*d-h*c*m+a*f*m,b=p*f*l-u*g*l-p*c*d+o*g*d+u*c*m-o*f*m,_=u*x*l-p*h*l+p*a*d-o*x*d-u*a*m+o*h*m,I=p*h*c-u*x*c-p*a*f+o*x*f+u*a*g-o*h*g,A=t*T+i*b+s*_+r*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/A;return e[0]=T*w,e[1]=(x*f*r-h*g*r-x*s*d+i*g*d+h*s*m-i*f*m)*w,e[2]=(a*g*r-x*c*r+x*s*l-i*g*l-a*s*m+i*c*m)*w,e[3]=(h*c*r-a*f*r-h*s*l+i*f*l+a*s*d-i*c*d)*w,e[4]=b*w,e[5]=(u*g*r-p*f*r+p*s*d-t*g*d-u*s*m+t*f*m)*w,e[6]=(p*c*r-o*g*r-p*s*l+t*g*l+o*s*m-t*c*m)*w,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*w,e[8]=_*w,e[9]=(p*h*r-u*x*r-p*i*d+t*x*d+u*i*m-t*h*m)*w,e[10]=(o*x*r-p*a*r+p*i*l-t*x*l-o*i*m+t*a*m)*w,e[11]=(u*a*r-o*h*r-u*i*l+t*h*l+o*i*d-t*a*d)*w,e[12]=I*w,e[13]=(u*x*s-p*h*s+p*i*f-t*x*f-u*i*g+t*h*g)*w,e[14]=(p*a*s-o*x*s-p*i*c+t*x*c+o*i*g-t*a*g)*w,e[15]=(o*h*s-u*a*s+u*i*c-t*h*c-o*i*f+t*a*f)*w,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,p=r*h,x=o*u,g=o*h,m=a*h,T=c*l,b=c*u,_=c*h,I=i.x,A=i.y,w=i.z;return s[0]=(1-(x+m))*I,s[1]=(d+_)*I,s[2]=(p-b)*I,s[3]=0,s[4]=(d-_)*A,s[5]=(1-(f+m))*A,s[6]=(g+T)*A,s[7]=0,s[8]=(p+b)*w,s[9]=(g-T)*w,s[10]=(1-(f+x))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Nr.set(s[0],s[1],s[2]).length(),o=Nr.set(s[4],s[5],s[6]).length(),a=Nr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ti.copy(this);let l=1/r,u=1/o,h=1/a;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=u,ti.elements[5]*=u,ti.elements[6]*=u,ti.elements[8]*=h,ti.elements[9]*=h,ti.elements[10]*=h,t.setFromRotationMatrix(ti),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=si,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),p,x;if(c)p=r/(o-r),x=o*r/(o-r);else if(a===si)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===$o)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=si,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),p,x;if(c)p=1/(o-r),x=o/(o-r);else if(a===si)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===$o)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Nr=new L,ti=new Ke,Ry=new L(0,0,0),Iy=new L(1,1,1),xs=new L,Sc=new L,Ln=new L,N0=new Ke,U0=new St,en=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return N0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(N0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return U0.setFromEuler(this),this.setFromQuaternion(U0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Py=0,F0=new L,Ur=new St,Hi=new Ke,Tc=new L,Vo=new L,Ly=new L,Dy=new St,O0=new L(1,0,0),B0=new L(0,1,0),k0=new L(0,0,1),z0={type:"added"},Ny={type:"removed"},Fr={type:"childadded",child:null},Uh={type:"childremoved",child:null},At=class n extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Py++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new en,i=new St,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new je}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.premultiply(Ur),this}rotateX(e){return this.rotateOnAxis(O0,e)}rotateY(e){return this.rotateOnAxis(B0,e)}rotateZ(e){return this.rotateOnAxis(k0,e)}translateOnAxis(e,t){return F0.copy(e).applyQuaternion(this.quaternion),this.position.add(F0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(O0,e)}translateY(e){return this.translateOnAxis(B0,e)}translateZ(e){return this.translateOnAxis(k0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Tc.copy(e):Tc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Vo,Tc,this.up):Hi.lookAt(Tc,Vo,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),Ur.setFromRotationMatrix(Hi),this.quaternion.premultiply(Ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(z0),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ny),Uh.child=e,this.dispatchEvent(Uh),Uh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(z0),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,e,Ly),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,Dy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};At.DEFAULT_UP=new L(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new L,Gi=new L,Fh=new L,Wi=new L,Or=new L,Br=new L,V0=new L,Oh=new L,Bh=new L,kh=new L,zh=new ht,Vh=new ht,Hh=new ht,qi=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ni.subVectors(s,t),Gi.subVectors(i,t),Fh.subVectors(e,t);let o=ni.dot(ni),a=ni.dot(Gi),c=ni.dot(Fh),l=Gi.dot(Gi),u=Gi.dot(Fh),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,p=(o*u-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wi.x),c.addScaledVector(o,Wi.y),c.addScaledVector(a,Wi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return zh.setScalar(0),Vh.setScalar(0),Hh.setScalar(0),zh.fromBufferAttribute(e,t),Vh.fromBufferAttribute(e,i),Hh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(zh,r.x),o.addScaledVector(Vh,r.y),o.addScaledVector(Hh,r.z),o}static isFrontFacing(e,t,i,s){return ni.subVectors(i,t),Gi.subVectors(e,t),ni.cross(Gi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),ni.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Or.subVectors(s,i),Br.subVectors(r,i),Oh.subVectors(e,i);let c=Or.dot(Oh),l=Br.dot(Oh);if(c<=0&&l<=0)return t.copy(i);Bh.subVectors(e,s);let u=Or.dot(Bh),h=Br.dot(Bh);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Or,o);kh.subVectors(e,r);let d=Or.dot(kh),p=Br.dot(kh);if(p>=0&&d<=p)return t.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(i).addScaledVector(Br,a);let g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return V0.subVectors(r,s),a=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(V0,a);let m=1/(g+x+f);return o=x*m,a=f*m,t.copy(i).addScaledVector(Or,o).addScaledVector(Br,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_s={h:0,s:0,l:0},wc={h:0,s:0,l:0};function Gh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=rt.workingColorSpace){if(e=Nf(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Gh(o,r,e+1/3),this.g=Gh(o,r,e),this.b=Gh(o,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Dt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let i=sg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=Xr(e.r),this.g=Xr(e.g),this.b=Xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return rt.workingToColorSpace(un.copy(this),e),Math.round(Qe(un.r*255,0,255))*65536+Math.round(Qe(un.g*255,0,255))*256+Math.round(Qe(un.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(un.copy(this),t);let i=un.r,s=un.g,r=un.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Dt){rt.workingToColorSpace(un.copy(this),e);let t=un.r,i=un.g,s=un.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(_s),this.setHSL(_s.h+e,_s.s+t,_s.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(_s),e.getHSL(wc);let i=Ko(_s.h,wc.h,t),s=Ko(_s.s,wc.s,t),r=Ko(_s.l,wc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Be;Be.NAMES=sg;var Uy=0,vn=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uy++}),this.uuid=Wn(),this.name="",this.type="Material",this.blending=Xs,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Jc,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(i.blending=this.blending),this.side!==ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Zc&&(i.blendSrc=this.blendSrc),this.blendDst!==Jc&&(i.blendDst=this.blendDst),this.blendEquation!==vs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wt=class extends vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yi=Fy();function Fy(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Oy(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=Qe(n,-65504,65504),Yi.floatView[0]=n;let e=Yi.uint32View[0],t=e>>23&511;return Yi.baseTable[t]+((e&8388607)>>Yi.shiftTable[t])}function By(n){let e=n>>10;return Yi.uint32View[0]=Yi.mantissaTable[Yi.offsetTable[e]+(n&1023)]+Yi.exponentTable[e],Yi.floatView[0]}var ta=class{static toHalfFloat(e){return Oy(e)}static fromHalfFloat(e){return By(e)}},Vt=new L,Ec=new ge,ky=0,ct=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ky++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=jc,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ec.fromBufferAttribute(this,t),Ec.applyMatrix3(e),this.setXY(t,Ec.x,Ec.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ii(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ii(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ii(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ii(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ii(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jc&&(e.usage=this.usage),e}};var na=class extends ct{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ia=class extends ct{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var gt=class extends ct{constructor(e,t,i){super(new Float32Array(e),t,i)}},zy=0,Gn=new Ke,Wh=new At,kr=new L,Dn=new Nn,Ho=new Nn,Qt=new L,Nt=class n extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zy++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uf(e)?ia:na)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,i){return Gn.makeTranslation(e,t,i),this.applyMatrix4(Gn),this}scale(e,t,i){return Gn.makeScale(e,t,i),this.applyMatrix4(Gn),this}lookAt(e){return Wh.lookAt(e),Wh.updateMatrix(),this.applyMatrix4(Wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ho.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(Dn.min,Ho.min),Dn.expandByPoint(Qt),Qt.addVectors(Dn.max,Ho.max),Dn.expandByPoint(Qt)):(Dn.expandByPoint(Ho.min),Dn.expandByPoint(Ho.max))}Dn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Qt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Qt.fromBufferAttribute(a,l),c&&(kr.fromBufferAttribute(e,l),Qt.add(kr)),s=Math.max(s,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ct(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new L,c[R]=new L;let l=new L,u=new L,h=new L,f=new ge,d=new ge,p=new ge,x=new L,g=new L;function m(R,M,v){l.fromBufferAttribute(i,R),u.fromBufferAttribute(i,M),h.fromBufferAttribute(i,v),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,M),p.fromBufferAttribute(r,v),u.sub(l),h.sub(l),d.sub(f),p.sub(f);let D=1/(d.x*p.y-p.x*d.y);isFinite(D)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(D),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(D),a[R].add(x),a[M].add(x),a[v].add(x),c[R].add(g),c[M].add(g),c[v].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let R=0,M=T.length;R<M;++R){let v=T[R],D=v.start,P=v.count;for(let F=D,W=D+P;F<W;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let b=new L,_=new L,I=new L,A=new L;function w(R){I.fromBufferAttribute(s,R),A.copy(I);let M=a[R];b.copy(M),b.sub(I.multiplyScalar(I.dot(M))).normalize(),_.crossVectors(A,M);let D=_.dot(c[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,D)}for(let R=0,M=T.length;R<M;++R){let v=T[R],D=v.start,P=v.count;for(let F=D,W=D+P;F<W;F+=3)w(e.getX(F+0)),w(e.getX(F+1)),w(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ct(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let m=0;m<u;m++)f[p++]=l[d++]}return new ct(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},H0=new Ke,Vs=new Js,Ac=new wn,G0=new L,Cc=new L,Rc=new L,Ic=new L,Xh=new L,Pc=new L,W0=new L,Lc=new L,ft=class extends At{constructor(e=new Nt,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Pc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Xh.fromBufferAttribute(h,e),o?Pc.addScaledVector(Xh,u):Pc.addScaledVector(Xh.sub(t),u))}t.add(Pc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ac.copy(i.boundingSphere),Ac.applyMatrix4(r),Vs.copy(e.ray).recast(e.near),!(Ac.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(Ac,G0)===null||Vs.origin.distanceToSquared(G0)>(e.far-e.near)**2))&&(H0.copy(r).invert(),Vs.copy(e.ray).applyMatrix4(H0),!(i.boundingBox!==null&&Vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],T=Math.max(g.start,d.start),b=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=T,I=b;_<I;_+=3){let A=a.getX(_),w=a.getX(_+1),R=a.getX(_+2);s=Dc(this,m,e,i,l,u,h,A,w,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let T=a.getX(g),b=a.getX(g+1),_=a.getX(g+2);s=Dc(this,o,e,i,l,u,h,T,b,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],T=Math.max(g.start,d.start),b=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=T,I=b;_<I;_+=3){let A=_,w=_+1,R=_+2;s=Dc(this,m,e,i,l,u,h,A,w,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let T=g,b=g+1,_=g+2;s=Dc(this,o,e,i,l,u,h,T,b,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Vy(n,e,t,i,s,r,o,a){let c;if(e.side===on?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===ri,a),c===null)return null;Lc.copy(a),Lc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Lc);return l<t.near||l>t.far?null:{distance:l,point:Lc.clone(),object:n}}function Dc(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Cc),n.getVertexPosition(c,Rc),n.getVertexPosition(l,Ic);let u=Vy(n,e,t,i,Cc,Rc,Ic,W0);if(u){let h=new L;qi.getBarycoord(W0,Cc,Rc,Ic,h),s&&(u.uv=qi.getInterpolatedAttribute(s,a,c,l,h,new ge)),r&&(u.uv1=qi.getInterpolatedAttribute(r,a,c,l,h,new ge)),o&&(u.normal=qi.getInterpolatedAttribute(o,a,c,l,h,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new L,materialIndex:0};qi.getNormal(Cc,Rc,Ic,f.normal),u.face=f,u.barycoord=h}return u}var Xt=class n extends Nt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(h,2));function p(x,g,m,T,b,_,I,A,w,R,M){let v=_/w,D=I/R,P=_/2,F=I/2,W=A/2,X=w+1,V=R+1,se=0,K=0,fe=new L;for(let ce=0;ce<V;ce++){let Se=ce*D-F;for(let Pe=0;Pe<X;Pe++){let Ye=Pe*v-P;fe[x]=Ye*T,fe[g]=Se*b,fe[m]=W,l.push(fe.x,fe.y,fe.z),fe[x]=0,fe[g]=0,fe[m]=A>0?1:-1,u.push(fe.x,fe.y,fe.z),h.push(Pe/w),h.push(1-ce/R),se+=1}}for(let ce=0;ce<R;ce++)for(let Se=0;Se<w;Se++){let Pe=f+Se+X*ce,Ye=f+Se+X*(ce+1),nt=f+(Se+1)+X*(ce+1),G=f+(Se+1)+X*ce;c.push(Pe,Ye,G),c.push(Ye,nt,G),K+=6}a.addGroup(d,K,M),d+=K,f+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function cr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function fn(n){let e={};for(let t=0;t<n.length;t++){let i=cr(n[t]);for(let s in i)e[s]=i[s]}return e}function Hy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ff(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var rg={clone:cr,merge:fn},Gy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gy,this.fragmentShader=Wy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=Hy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},sa=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ys=new L,X0=new ge,q0=new ge,Ht=class extends sa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(Wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ys.x,ys.y).multiplyScalar(-e/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ys.x,ys.y).multiplyScalar(-e/ys.z)}getViewSize(e,t){return this.getViewBounds(e,X0,q0),t.subVectors(q0,X0)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zr=-90,Vr=1,tl=class extends At{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ht(zr,Vr,e,t);s.layers=this.layers,this.add(s);let r=new Ht(zr,Vr,e,t);r.layers=this.layers,this.add(r);let o=new Ht(zr,Vr,e,t);o.layers=this.layers,this.add(o);let a=new Ht(zr,Vr,e,t);a.layers=this.layers,this.add(a);let c=new Ht(zr,Vr,e,t);c.layers=this.layers,this.add(c);let l=new Ht(zr,Vr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===$o)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ra=class extends Gt{constructor(e=[],t=rr,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nl=class extends Mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ra(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xt(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:cr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:ts});r.uniforms.tEquirect.value=t;let o=new ft(s,r),a=t.minFilter;return t.minFilter===oi&&(t.minFilter=sn),new tl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Lt=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xy={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Lt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},oa=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var $r=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jc,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},yn=new L,eo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=ii(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ii(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ii(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ii(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ii(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Y0=new L,K0=new ht,Z0=new ht,qy=new L,J0=new Ke,Nc=new L,qh=new wn,j0=new Ke,Yh=new Js,aa=class extends ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=sf,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Nc),this.boundingBox.expandByPoint(Nc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Nc),this.boundingSphere.expandByPoint(Nc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qh.copy(this.boundingSphere),qh.applyMatrix4(s),e.ray.intersectsSphere(qh)!==!1&&(j0.copy(s).invert(),Yh.copy(e.ray).applyMatrix4(j0),!(this.boundingBox!==null&&Yh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Yh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===sf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;K0.fromBufferAttribute(s.attributes.skinIndex,e),Z0.fromBufferAttribute(s.attributes.skinWeight,e),Y0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Z0.getComponent(r);if(o!==0){let a=K0.getComponent(r);J0.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(qy.copy(Y0).applyMatrix4(J0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},to=class extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}},js=class extends Gt{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Kt,u=Kt,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$0=new Ke,Yy=new Ke,ca=class n{constructor(e=[],t=[]){this.uuid=Wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ke;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Yy;$0.multiplyMatrices(a,t[r]),$0.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new js(t,e,e,Mn,Xn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new to),this.bones.push(o),this.boneInverses.push(new Ke().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Ms=class extends ct{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hr=new Ke,Q0=new Ke,Uc=[],em=new Nn,Ky=new Ke,Go=new ft,Wo=new wn,$s=class extends ft{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ms(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ky)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hr),em.copy(e.boundingBox).applyMatrix4(Hr),this.boundingBox.union(em)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hr),Wo.copy(e.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(Wo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(i),e.ray.intersectsSphere(Wo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hr),Q0.multiplyMatrices(i,Hr),Go.matrixWorld=Q0,Go.raycast(e,Uc);for(let o=0,a=Uc.length;o<a;o++){let c=Uc[o];c.instanceId=r,c.object=this,t.push(c)}Uc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new js(new Float32Array(s*this.count),s,this.count,Nl,Xn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Kh=new L,Zy=new L,Jy=new je,xi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Kh.subVectors(i,t).cross(Zy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Kh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Jy.getNormalMatrix(e),s=this.coplanarPoint(Kh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hs=new wn,jy=new ge(.5,.5),Fc=new L,no=class{constructor(e=new xi,t=new xi,i=new xi,s=new xi,r=new xi,o=new xi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=si,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],T=r[12],b=r[13],_=r[14],I=r[15];if(s[0].setComponents(l-o,d-u,m-p,I-T).normalize(),s[1].setComponents(l+o,d+u,m+p,I+T).normalize(),s[2].setComponents(l+a,d+h,m+x,I+b).normalize(),s[3].setComponents(l-a,d-h,m-x,I-b).normalize(),i)s[4].setComponents(c,f,g,_).normalize(),s[5].setComponents(l-c,d-f,m-g,I-_).normalize();else if(s[4].setComponents(l-c,d-f,m-g,I-_).normalize(),t===si)s[5].setComponents(l+c,d+f,m+g,I+_).normalize();else if(t===$o)s[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){Hs.center.set(0,0,0);let t=jy.distanceTo(e.center);return Hs.radius=.7071067811865476+t,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Fc.x=s.normal.x>0?e.max.x:e.min.x,Fc.y=s.normal.y>0?e.max.y:e.min.y,Fc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var bs=class extends vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},il=new L,sl=new L,tm=new Ke,Xo=new Js,Oc=new wn,Zh=new L,nm=new L,Qs=class extends At{constructor(e=new Nt,t=new bs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)il.fromBufferAttribute(t,s-1),sl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=il.distanceTo(sl);e.setAttribute("lineDistance",new gt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oc.copy(i.boundingSphere),Oc.applyMatrix4(s),Oc.radius+=r,e.ray.intersectsSphere(Oc)===!1)return;tm.copy(s).invert(),Xo.copy(e.ray).applyMatrix4(tm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=l){let m=u.getX(x),T=u.getX(x+1),b=Bc(this,e,Xo,c,m,T,x);b&&t.push(b)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(d),m=Bc(this,e,Xo,c,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=l){let m=Bc(this,e,Xo,c,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Bc(this,e,Xo,c,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bc(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(il.fromBufferAttribute(a,s),sl.fromBufferAttribute(a,r),t.distanceSqToSegment(il,sl,Zh,nm)>i)return;Zh.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Zh);if(!(l<e.near||l>e.far))return{distance:l,point:nm.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var im=new L,sm=new L,er=class extends Qs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)im.fromBufferAttribute(t,s),sm.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+im.distanceTo(sm);e.setAttribute("lineDistance",new gt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},la=class extends Qs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},io=class extends vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rm=new Ke,lf=new Js,kc=new wn,zc=new L,ua=class extends At{constructor(e=new Nt,t=new io){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kc.copy(i.boundingSphere),kc.applyMatrix4(s),kc.radius+=r,e.ray.intersectsSphere(kc)===!1)return;rm.copy(s).invert(),lf.copy(e.ray).applyMatrix4(rm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let g=l.getX(p);zc.fromBufferAttribute(h,g),om(zc,g,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,x=d;p<x;p++)zc.fromBufferAttribute(h,p),om(zc,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function om(n,e,t,i,s,r,o){let a=lf.distanceSqToPoint(n);if(a<t){let c=new L;lf.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ha=class extends Gt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Kt,this.minFilter=Kt,this.generateMipmaps=!1,this.needsUpdate=!0}};var fa=class extends Gt{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},da=class extends Gt{constructor(e,t,i=ws,s,r,o,a=Kt,c=Kt,l,u=Yr,h=1){if(u!==Yr&&u!==mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},pa=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var bi=class n extends Nt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,x=[],g=i/2,m=0;T(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(d,2));function T(){let _=new L,I=new L,A=0,w=(t-e)/i;for(let R=0;R<=r;R++){let M=[],v=R/r,D=v*(t-e)+e;for(let P=0;P<=s;P++){let F=P/s,W=F*c+a,X=Math.sin(W),V=Math.cos(W);I.x=D*X,I.y=-v*i+g,I.z=D*V,h.push(I.x,I.y,I.z),_.set(X,w,V).normalize(),f.push(_.x,_.y,_.z),d.push(F,1-v),M.push(p++)}x.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){let v=x[M][R],D=x[M+1][R],P=x[M+1][R+1],F=x[M][R+1];(e>0||M!==0)&&(u.push(v,D,F),A+=3),(t>0||M!==r-1)&&(u.push(D,P,F),A+=3)}l.addGroup(m,A,0),m+=A}function b(_){let I=p,A=new ge,w=new L,R=0,M=_===!0?e:t,v=_===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,g*v,0),f.push(0,v,0),d.push(.5,.5),p++;let D=p;for(let P=0;P<=s;P++){let W=P/s*c+a,X=Math.cos(W),V=Math.sin(W);w.x=M*V,w.y=g*v,w.z=M*X,h.push(w.x,w.y,w.z),f.push(0,v,0),A.x=X*.5+.5,A.y=V*.5*v+.5,d.push(A.x,A.y),p++}for(let P=0;P<s;P++){let F=I+P,W=D+P;_===!0?u.push(W,W+1,F):u.push(W+1,W,F),R+=3}l.addGroup(m,R,_===!0?1:2),m+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Vc=new L,Hc=new L,Jh=new L,Gc=new qi,ma=class extends Nt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Wr*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),f={},d=[];for(let p=0;p<c;p+=3){o?(l[0]=o.getX(p),l[1]=o.getX(p+1),l[2]=o.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);let{a:x,b:g,c:m}=Gc;if(x.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),Gc.getNormal(Jh),h[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,h[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,h[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let T=0;T<3;T++){let b=(T+1)%3,_=h[T],I=h[b],A=Gc[u[T]],w=Gc[u[b]],R=`${_}_${I}`,M=`${I}_${_}`;M in f&&f[M]?(Jh.dot(f[M].normal)<=r&&(d.push(A.x,A.y,A.z),d.push(w.x,w.y,w.z)),f[M]=null):R in f||(f[R]={index0:l[T],index1:l[b],normal:Jh.clone()})}}for(let p in f)if(f[p]){let{index0:x,index1:g}=f[p];Vc.fromBufferAttribute(a,x),Hc.fromBufferAttribute(a,g),d.push(Vc.x,Vc.y,Vc.z),d.push(Hc.x,Hc.y,Hc.z)}this.setAttribute("position",new gt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ge:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,s=[],r=[],o=[],a=new L,c=new Ke;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Qe(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},so=class extends Un{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ge){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rl=class extends so{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Of(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Wc=new L,jh=new Of,$h=new Of,Qh=new Of,ol=class extends Un{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Wc.subVectors(s[0],s[1]).add(s[0]),l=Wc);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Wc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Wc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),jh.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,p,x,g),$h.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,p,x,g),Qh.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(jh.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),$h.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Qh.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(jh.calc(c),$h.calc(c),Qh.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function am(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function $y(n,e){let t=1-n;return t*t*e}function Qy(n,e){return 2*(1-n)*n*e}function ev(n,e){return n*n*e}function Zo(n,e,t,i){return $y(n,e)+Qy(n,t)+ev(n,i)}function tv(n,e){let t=1-n;return t*t*t*e}function nv(n,e){let t=1-n;return 3*t*t*n*e}function iv(n,e){return 3*(1-n)*n*n*e}function sv(n,e){return n*n*n*e}function Jo(n,e,t,i,s){return tv(n,e)+nv(n,t)+iv(n,i)+sv(n,s)}var ga=class extends Un{constructor(e=new ge,t=new ge,i=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ge){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Jo(e,s.x,r.x,o.x,a.x),Jo(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},al=class extends Un{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Jo(e,s.x,r.x,o.x,a.x),Jo(e,s.y,r.y,o.y,a.y),Jo(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xa=class extends Un{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends Un{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends Un{constructor(e=new ge,t=new ge,i=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ge){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Zo(e,s.x,r.x,o.x),Zo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends Un{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Zo(e,s.x,r.x,o.x),Zo(e,s.y,r.y,o.y),Zo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(am(a,c.x,l.x,u.x,h.x),am(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},uf=Object.freeze({__proto__:null,ArcCurve:rl,CatmullRomCurve3:ol,CubicBezierCurve:ga,CubicBezierCurve3:al,EllipseCurve:so,LineCurve:xa,LineCurve3:cl,QuadraticBezierCurve:_a,QuadraticBezierCurve3:ll,SplineCurve:ya}),ul=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uf[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new uf[s.type]().fromJSON(s))}return this}},va=class extends ul{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new xa(this.currentPoint.clone(),new ge(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new _a(this.currentPoint.clone(),new ge(e,t),new ge(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new ga(this.currentPoint.clone(),new ge(e,t),new ge(i,s),new ge(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ya(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new so(e,t,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},tr=class extends va{constructor(e){super(e),this.uuid=Wn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new va().fromJSON(s))}return this}};function rv(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=og(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=uv(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=t;f<s;f+=t){let d=n[f],p=n[f+1];d<a&&(a=d),p<c&&(c=p),d>u&&(u=d),p>h&&(h=p)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Ma(r,o,t,a,c,l,0),o}function og(n,e,t,i,s){let r;if(s===Mv(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=cm(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=cm(o/i|0,n[o],n[o+1],r);return r&&ro(r,r.next)&&(Sa(r),r=r.next),r}function nr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ro(t,t.next)||Bt(t.prev,t,t.next)===0)){if(Sa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ma(n,e,t,i,s,r,o){if(!n)return;!o&&r&&mv(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?av(n,i,s,r):ov(n)){e.push(c.i,n.i,l.i),Sa(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=cv(nr(n),e),Ma(n,e,t,i,s,r,2)):o===2&&lv(n,e,t,i,s,r):Ma(nr(n),e,t,i,s,r,1);break}}}function ov(n){let e=n.prev,t=n,i=n.next;if(Bt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Yo(s,a,r,c,o,l,p.x,p.y)&&Bt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function av(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Bt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),p=Math.min(u,h,f),x=Math.max(a,c,l),g=Math.max(u,h,f),m=hf(d,p,e,t,i),T=hf(x,g,e,t,i),b=n.prevZ,_=n.nextZ;for(;b&&b.z>=m&&_&&_.z<=T;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Yo(a,u,c,h,l,f,b.x,b.y)&&Bt(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Yo(a,u,c,h,l,f,_.x,_.y)&&Bt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=m;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Yo(a,u,c,h,l,f,b.x,b.y)&&Bt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=T;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Yo(a,u,c,h,l,f,_.x,_.y)&&Bt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function cv(n,e){let t=n;do{let i=t.prev,s=t.next.next;!ro(i,s)&&cg(i,t,t.next,s)&&ba(i,s)&&ba(s,i)&&(e.push(i.i,t.i,s.i),Sa(t),Sa(t.next),t=n=s),t=t.next}while(t!==n);return nr(t)}function lv(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_v(o,a)){let c=lg(o,a);o=nr(o,o.next),c=nr(c,c.next),Ma(o,e,t,i,s,r,0),Ma(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function uv(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=og(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(xv(l))}s.sort(hv);for(let r=0;r<s.length;r++)t=fv(s[r],t);return t}function hv(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function fv(n,e){let t=dv(n,e);if(!t)return e;let i=lg(t,n);return nr(i,i.next),nr(t,t.next)}function dv(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(ro(n,t))return t;do{if(ro(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&ag(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);ba(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&pv(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function pv(n,e){return Bt(n.prev,n,e.prev)<0&&Bt(e.next,n,n.next)<0}function mv(n,e,t,i){let s=n;do s.z===0&&(s.z=hf(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,gv(s)}function gv(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function hf(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function xv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ag(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Yo(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&ag(n,e,t,i,s,r,o,a)}function _v(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!yv(n,e)&&(ba(n,e)&&ba(e,n)&&vv(n,e)&&(Bt(n.prev,n,e.prev)||Bt(n,e.prev,e))||ro(n,e)&&Bt(n.prev,n,n.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ro(n,e){return n.x===e.x&&n.y===e.y}function cg(n,e,t,i){let s=qc(Bt(n,e,t)),r=qc(Bt(n,e,i)),o=qc(Bt(t,i,n)),a=qc(Bt(t,i,e));return!!(s!==r&&o!==a||s===0&&Xc(n,t,e)||r===0&&Xc(n,i,e)||o===0&&Xc(t,n,i)||a===0&&Xc(t,e,i))}function Xc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function qc(n){return n>0?1:n<0?-1:0}function yv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&cg(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ba(n,e){return Bt(n.prev,n,n.next)<0?Bt(n,e,n.next)>=0&&Bt(n,n.prev,e)>=0:Bt(n,e,n.prev)<0||Bt(n,n.next,e)<0}function vv(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function lg(n,e){let t=ff(n.i,n.x,n.y),i=ff(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function cm(n,e,t,i){let s=ff(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Sa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ff(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mv(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var df=class{static triangulate(e,t,i=2){return rv(e,t,i)}},Ws=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];lm(e),um(i,e);let o=e.length;t.forEach(lm);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,um(i,t[c]);let a=df.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function lm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function um(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var oo=class n extends Nt{constructor(e=new tr([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:bv,b,_=!1,I,A,w,R;m&&(b=m.getSpacedPoints(u),_=!0,f=!1,I=m.computeFrenetFrames(u,!1),A=new L,w=new L,R=new L),f||(g=0,d=0,p=0,x=0);let M=a.extractPoints(l),v=M.shape,D=M.holes;if(!Ws.isClockWise(v)){v=v.reverse();for(let $=0,H=D.length;$<H;$++){let Y=D[$];Ws.isClockWise(Y)&&(D[$]=Y.reverse())}}function F($){let Y=10000000000000001e-36,Q=$[0];for(let de=1;de<=$.length;de++){let q=de%$.length,ae=$[q],ke=ae.x-Q.x,ze=ae.y-Q.y,E=ke*ke+ze*ze,y=Math.max(Math.abs(ae.x),Math.abs(ae.y),Math.abs(Q.x),Math.abs(Q.y)),B=Y*y*y;if(E<=B){$.splice(q,1),de--;continue}Q=ae}}F(v),D.forEach(F);let W=D.length,X=v;for(let $=0;$<W;$++){let H=D[$];v=v.concat(H)}function V($,H,Y){return H||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(H,Y)}let se=v.length;function K($,H,Y){let Q,de,q,ae=$.x-H.x,ke=$.y-H.y,ze=Y.x-$.x,E=Y.y-$.y,y=ae*ae+ke*ke,B=ae*E-ke*ze;if(Math.abs(B)>Number.EPSILON){let ee=Math.sqrt(y),ue=Math.sqrt(ze*ze+E*E),ne=H.x-ke/ee,Ue=H.y+ae/ee,ye=Y.x-E/ue,Le=Y.y+ze/ue,De=((ye-ne)*E-(Le-Ue)*ze)/(ae*E-ke*ze);Q=ne+ae*De-$.x,de=Ue+ke*De-$.y;let pe=Q*Q+de*de;if(pe<=2)return new ge(Q,de);q=Math.sqrt(pe/2)}else{let ee=!1;ae>Number.EPSILON?ze>Number.EPSILON&&(ee=!0):ae<-Number.EPSILON?ze<-Number.EPSILON&&(ee=!0):Math.sign(ke)===Math.sign(E)&&(ee=!0),ee?(Q=-ke,de=ae,q=Math.sqrt(y)):(Q=ae,de=ke,q=Math.sqrt(y/2))}return new ge(Q/q,de/q)}let fe=[];for(let $=0,H=X.length,Y=H-1,Q=$+1;$<H;$++,Y++,Q++)Y===H&&(Y=0),Q===H&&(Q=0),fe[$]=K(X[$],X[Y],X[Q]);let ce=[],Se,Pe=fe.concat();for(let $=0,H=W;$<H;$++){let Y=D[$];Se=[];for(let Q=0,de=Y.length,q=de-1,ae=Q+1;Q<de;Q++,q++,ae++)q===de&&(q=0),ae===de&&(ae=0),Se[Q]=K(Y[Q],Y[q],Y[ae]);ce.push(Se),Pe=Pe.concat(Se)}let Ye;if(g===0)Ye=Ws.triangulateShape(X,D);else{let $=[],H=[];for(let Y=0;Y<g;Y++){let Q=Y/g,de=d*Math.cos(Q*Math.PI/2),q=p*Math.sin(Q*Math.PI/2)+x;for(let ae=0,ke=X.length;ae<ke;ae++){let ze=V(X[ae],fe[ae],q);Z(ze.x,ze.y,-de),Q===0&&$.push(ze)}for(let ae=0,ke=W;ae<ke;ae++){let ze=D[ae];Se=ce[ae];let E=[];for(let y=0,B=ze.length;y<B;y++){let ee=V(ze[y],Se[y],q);Z(ee.x,ee.y,-de),Q===0&&E.push(ee)}Q===0&&H.push(E)}}Ye=Ws.triangulateShape($,H)}let nt=Ye.length,G=p+x;for(let $=0;$<se;$++){let H=f?V(v[$],Pe[$],G):v[$];_?(w.copy(I.normals[0]).multiplyScalar(H.x),A.copy(I.binormals[0]).multiplyScalar(H.y),R.copy(b[0]).add(w).add(A),Z(R.x,R.y,R.z)):Z(H.x,H.y,0)}for(let $=1;$<=u;$++)for(let H=0;H<se;H++){let Y=f?V(v[H],Pe[H],G):v[H];_?(w.copy(I.normals[$]).multiplyScalar(Y.x),A.copy(I.binormals[$]).multiplyScalar(Y.y),R.copy(b[$]).add(w).add(A),Z(R.x,R.y,R.z)):Z(Y.x,Y.y,h/u*$)}for(let $=g-1;$>=0;$--){let H=$/g,Y=d*Math.cos(H*Math.PI/2),Q=p*Math.sin(H*Math.PI/2)+x;for(let de=0,q=X.length;de<q;de++){let ae=V(X[de],fe[de],Q);Z(ae.x,ae.y,h+Y)}for(let de=0,q=D.length;de<q;de++){let ae=D[de];Se=ce[de];for(let ke=0,ze=ae.length;ke<ze;ke++){let E=V(ae[ke],Se[ke],Q);_?Z(E.x,E.y+b[u-1].y,b[u-1].x+Y):Z(E.x,E.y,h+Y)}}}z(),te();function z(){let $=s.length/3;if(f){let H=0,Y=se*H;for(let Q=0;Q<nt;Q++){let de=Ye[Q];he(de[2]+Y,de[1]+Y,de[0]+Y)}H=u+g*2,Y=se*H;for(let Q=0;Q<nt;Q++){let de=Ye[Q];he(de[0]+Y,de[1]+Y,de[2]+Y)}}else{for(let H=0;H<nt;H++){let Y=Ye[H];he(Y[2],Y[1],Y[0])}for(let H=0;H<nt;H++){let Y=Ye[H];he(Y[0]+se*u,Y[1]+se*u,Y[2]+se*u)}}i.addGroup($,s.length/3-$,0)}function te(){let $=s.length/3,H=0;ie(X,H),H+=X.length;for(let Y=0,Q=D.length;Y<Q;Y++){let de=D[Y];ie(de,H),H+=de.length}i.addGroup($,s.length/3-$,1)}function ie($,H){let Y=$.length;for(;--Y>=0;){let Q=Y,de=Y-1;de<0&&(de=$.length-1);for(let q=0,ae=u+g*2;q<ae;q++){let ke=se*q,ze=se*(q+1),E=H+Q+ke,y=H+de+ke,B=H+de+ze,ee=H+Q+ze;Me(E,y,B,ee)}}}function Z($,H,Y){c.push($),c.push(H),c.push(Y)}function he($,H,Y){Ae($),Ae(H),Ae(Y);let Q=s.length/3,de=T.generateTopUV(i,s,Q-3,Q-2,Q-1);C(de[0]),C(de[1]),C(de[2])}function Me($,H,Y,Q){Ae($),Ae(H),Ae(Q),Ae(H),Ae(Y),Ae(Q);let de=s.length/3,q=T.generateSideWallUV(i,s,de-6,de-3,de-2,de-1);C(q[0]),C(q[1]),C(q[3]),C(q[1]),C(q[2]),C(q[3])}function Ae($){s.push(c[$*3+0]),s.push(c[$*3+1]),s.push(c[$*3+2])}function C($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Sv(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new uf[s.type]().fromJSON(s)),new n(i,e.options)}},bv={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new ge(r,o),new ge(a,c),new ge(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ge(o,1-c),new ge(l,1-h),new ge(f,1-p),new ge(x,1-m)]:[new ge(a,1-c),new ge(u,1-h),new ge(d,1-p),new ge(g,1-m)]}};function Sv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ao=class n extends Nt{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Qe(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new L,f=new ge,d=new L,p=new L,x=new L,g=0,m=0;for(let T=0;T<=e.length-1;T++)switch(T){case 0:g=e[T+1].x-e[T].x,m=e[T+1].y-e[T].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[T+1].x-e[T].x,m=e[T+1].y-e[T].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(p)}for(let T=0;T<=t;T++){let b=i+T*u*s,_=Math.sin(b),I=Math.cos(b);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*_,h.y=e[A].y,h.z=e[A].x*I,o.push(h.x,h.y,h.z),f.x=T/t,f.y=A/(e.length-1),a.push(f.x,f.y);let w=c[3*A+0]*_,R=c[3*A+1],M=c[3*A+0]*I;l.push(w,R,M)}}for(let T=0;T<t;T++)for(let b=0;b<e.length-1;b++){let _=b+T*e.length,I=_,A=_+e.length,w=_+e.length+1,R=_+1;r.push(I,A,R),r.push(w,R,A)}this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("uv",new gt(a,2)),this.setAttribute("normal",new gt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Fn=class n extends Nt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let T=m*f-o;for(let b=0;b<l;b++){let _=b*h-r;p.push(_,-T,0),x.push(0,0,1),g.push(b/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let T=0;T<a;T++){let b=T+l*m,_=T+l*(m+1),I=T+1+l*(m+1),A=T+1+l*m;d.push(b,_,A),d.push(_,I,A)}this.setIndex(d),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ss=class n extends Nt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new L,f=new L,d=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let T=[],b=m/i,_=0;m===0&&o===0?_=.5/t:m===i&&c===Math.PI&&(_=-.5/t);for(let I=0;I<=t;I++){let A=I/t;h.x=-e*Math.cos(s+A*r)*Math.sin(o+b*a),h.y=e*Math.cos(o+b*a),h.z=e*Math.sin(s+A*r)*Math.sin(o+b*a),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(A+_,1-b),T.push(l++)}u.push(T)}for(let m=0;m<i;m++)for(let T=0;T<t;T++){let b=u[m][T+1],_=u[m][T],I=u[m+1][T],A=u[m+1][T+1];(m!==0||o>0)&&d.push(b,_,A),(m!==i-1||c<Math.PI)&&d.push(_,I,A)}this.setIndex(d),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ta=class n extends Nt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new L,h=new L,f=new L;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let x=p/s*r,g=d/i*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(p/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let x=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,T=(s+1)*d+p;o.push(x,g,T),o.push(g,m,T)}this.setIndex(o),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Zt=class extends vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fu,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},En=class extends Zt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var co=class extends vn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fu,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hl=class extends vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fl=class extends vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Yc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Tv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function wv(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function hm(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=n[a+c]}return s}function ug(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Ji=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dl=class extends Ji{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rf,endingEnd:rf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case of:r=e,a=2*t-i;break;case af:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case of:o=e,c=2*i-t;break;case af:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,T=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,b=(-1-d)*g+(1.5+d)*x+.5*p,_=d*g-d*x;for(let I=0;I!==a;++I)r[I]=m*o[u+I]+T*o[l+I]+b*o[c+I]+_*o[h+I];return r}},pl=class extends Ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},ml=class extends Ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},An=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yc(t,this.TimeBufferType),this.values=Yc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Yc(e.times,Array),values:Yc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ys:t=this.InterpolantFactoryMethodDiscrete;break;case Ks:t=this.InterpolantFactoryMethodLinear;break;case Kc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ys;case this.InterpolantFactoryMethodLinear:return Ks;case this.InterpolantFactoryMethodSmooth:return Kc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Tv(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Kc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,f=h-i,d=h+i;for(let p=0;p!==i;++p){let x=t[h+p];if(x!==t[f+p]||x!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Ks;var ji=class extends An{constructor(e,t,i){super(e,t,i)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Ys;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends An{constructor(e,t,i,s){super(e,t,i,s)}};wa.prototype.ValueTypeName="color";var Si=class extends An{constructor(e,t,i,s){super(e,t,i,s)}};Si.prototype.ValueTypeName="number";var gl=class extends Ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)St.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ti=class extends An{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}};Ti.prototype.ValueTypeName="quaternion";Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends An{constructor(e,t,i){super(e,t,i)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Ys;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends An{constructor(e,t,i,s){super(e,t,i,s)}};wi.prototype.ValueTypeName="vector";var Ea=class{constructor(e="",t=-1,i=[],s=Xm){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Wn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(Av(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(An.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=wv(c);c=hm(c,1,u),l=hm(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Si(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,f,d,p,x){if(d.length!==0){let g=[],m=[];ug(d,g,m,p),g.length!==0&&x.push(new h(f,g,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let x=0;x<f[p].morphTargets.length;x++)d[f[p].morphTargets[x]]=-1;for(let x in d){let g=[],m=[];for(let T=0;T!==f[p].morphTargets.length;++T){let b=f[p];g.push(b.time),m.push(b.morphTarget===x?1:0)}s.push(new Si(".morphTargetInfluence["+x+"]",g,m))}c=d.length*o}else{let d=".bones["+t[h].name+"]";i(wi,d+".position",f,"pos",s),i(Ti,d+".quaternion",f,"rot",s),i(wi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ev(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Si;case"vector":case"vector2":case"vector3":case"vector4":return wi;case"color":return wa;case"quaternion":return Ti;case"bool":case"boolean":return ji;case"string":return $i}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Av(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ev(n.type);if(n.times===void 0){let t=[],i=[];ug(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var yi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},xl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},lr=new xl,Ei=class{constructor(e){this.manager=e!==void 0?e:lr,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ei.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xi={},pf=class extends Error{constructor(e,t){super(e),this.response=t}},lo=class extends Ei{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=yi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Xi[e]!==void 0){Xi[e].push({onLoad:t,onProgress:i,onError:s});return}Xi[e]=[],Xi[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Xi[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,g=new ReadableStream({start(m){T();function T(){h.read().then(({done:b,value:_})=>{if(b)m.close();else{x+=_.byteLength;let I=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let A=0,w=u.length;A<w;A++){let R=u[A];R.onProgress&&R.onProgress(I)}m.enqueue(_),T()}},b=>{m.error(b)})}}});return new Response(g)}else throw new pf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{yi.add(`file:${e}`,l);let u=Xi[e];delete Xi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=Xi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Xi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Gr=new WeakMap,_l=class extends Ei{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=yi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Gr.get(o);h===void 0&&(h=[],Gr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Kr("img");function c(){u(),t&&t(this);let h=Gr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Gr.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),yi.remove(`image:${e}`);let f=Gr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}Gr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),yi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ir=class extends Ei{constructor(e){super(e)}load(e,t,i,s){let r=new Gt,o=new _l(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},sr=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Aa=class extends sr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ef=new Ke,fm=new L,dm=new L,Ca=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new no,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;fm.setFromMatrixPosition(e.matrixWorld),t.position.copy(fm),dm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dm),t.updateMatrixWorld(),ef.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ef,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ef)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mf=class extends Ca{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Zs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ra=class extends sr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new mf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},pm=new Ke,qo=new L,tf=new L,gf=class extends Ca{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),qo.setFromMatrixPosition(e.matrixWorld),i.position.copy(qo),tf.copy(i.position),tf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(tf),i.updateMatrixWorld(),s.makeTranslation(-qo.x,-qo.y,-qo.z),pm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pm,i.coordinateSystem,i.reversedDepth)}},Ia=class extends sr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new gf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Qi=class extends sa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xf=class extends Ca{constructor(){super(new Qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new xf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var es=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var nf=new WeakMap,Pa=class extends Ei{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=yi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(nf.has(o)===!0)s&&s(nf.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return yi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),nf.set(c,l),yi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});yi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var yl=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Bf="\\[\\]\\.:\\/",Cv=new RegExp("["+Bf+"]","g"),kf="[^"+Bf+"]",Rv="[^"+Bf.replace("\\.","")+"]",Iv=/((?:WC+[\/:])*)/.source.replace("WC",kf),Pv=/(WCOD+)?/.source.replace("WCOD",Rv),Lv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kf),Dv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kf),Nv=new RegExp("^"+Iv+Pv+Lv+Dv+"$"),Uv=["material","materials","bones","map"],_f=class{constructor(e,t,i){let s=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cv,"")}static parseTrackName(e){let t=Nv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Uv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=_f;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var UE=new Float32Array(1);function zf(n,e,t,i){let s=Fv(i);switch(t){case Af:return n*e;case Nl:return n*e/s.components*s.byteLength;case Ul:return n*e/s.components*s.byteLength;case Rf:return n*e*2/s.components*s.byteLength;case Fl:return n*e*2/s.components*s.byteLength;case Cf:return n*e*3/s.components*s.byteLength;case Mn:return n*e*4/s.components*s.byteLength;case Ol:return n*e*4/s.components*s.byteLength;case Ua:case Fa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Oa:case Ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kl:case Vl:return Math.max(n,16)*Math.max(e,8)/4;case Bl:case zl:return Math.max(n,8)*Math.max(e,8)/2;case Hl:case Gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case jl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case $l:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case eu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case tu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case nu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case iu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case su:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ru:case ou:case au:return Math.ceil(n/4)*Math.ceil(e/4)*16;case cu:case lu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case uu:case hu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fv(n){switch(n){case ai:case Sf:return{byteLength:1,components:1};case fo:case Tf:case Es:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case ws:case Pl:case Xn:return{byteLength:4,components:1};case wf:case Ef:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ng(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Bv(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],x=h[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let x=h[d];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var kv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zv=`#ifdef USE_ALPHAHASH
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
#endif`,Vv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xv=`#ifdef USE_AOMAP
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
#endif`,qv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yv=`#ifdef USE_BATCHING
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
#endif`,Kv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$v=`#ifdef USE_IRIDESCENCE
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
#endif`,Qv=`#ifdef USE_BUMPMAP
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
#endif`,eM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,oM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,aM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cM=`#define PI 3.141592653589793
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
} // validated`,lM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,uM=`vec3 transformedNormal = objectNormal;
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
#endif`,hM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mM="gl_FragColor = linearToOutputTexel( gl_FragColor );",gM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xM=`#ifdef USE_ENVMAP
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
#endif`,_M=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yM=`#ifdef USE_ENVMAP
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
#endif`,vM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,MM=`#ifdef USE_ENVMAP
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
#endif`,bM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,SM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,TM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,EM=`#ifdef USE_GRADIENTMAP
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
}`,AM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,CM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,RM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,IM=`uniform bool receiveShadow;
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
#endif`,PM=`#ifdef USE_ENVMAP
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
#endif`,LM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,DM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,NM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,UM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,FM=`PhysicalMaterial material;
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
#endif`,OM=`struct PhysicalMaterial {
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
}`,BM=`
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
#endif`,kM=`#if defined( RE_IndirectDiffuse )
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
#endif`,zM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,VM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,HM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,WM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,XM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,YM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,KM=`#if defined( USE_POINTS_UV )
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
#endif`,ZM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,JM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$M=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,QM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eb=`#ifdef USE_MORPHTARGETS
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
#endif`,tb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ib=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ob=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ab=`#ifdef USE_NORMALMAP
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
#endif`,cb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ub=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,db=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_b=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sb=`float getShadowMask() {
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
}`,Tb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wb=`#ifdef USE_SKINNING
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
#endif`,Eb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ab=`#ifdef USE_SKINNING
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
#endif`,Cb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ib=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lb=`#ifdef USE_TRANSMISSION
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
#endif`,Db=`#ifdef USE_TRANSMISSION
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
#endif`,Nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ob=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kb=`uniform sampler2D t2D;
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
}`,zb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wb=`#include <common>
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
}`,Xb=`#if DEPTH_PACKING == 3200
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
}`,qb=`#define DISTANCE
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
}`,Yb=`#define DISTANCE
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
}`,Kb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jb=`uniform float scale;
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
}`,jb=`uniform vec3 diffuse;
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
}`,$b=`#include <common>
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
}`,Qb=`uniform vec3 diffuse;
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
}`,eS=`#define LAMBERT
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
}`,tS=`#define LAMBERT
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
}`,nS=`#define MATCAP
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
}`,iS=`#define MATCAP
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
}`,sS=`#define NORMAL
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
}`,rS=`#define NORMAL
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
}`,oS=`#define PHONG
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
}`,aS=`#define PHONG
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
}`,cS=`#define STANDARD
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
}`,lS=`#define STANDARD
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
}`,uS=`#define TOON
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
}`,hS=`#define TOON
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
}`,fS=`uniform float size;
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
}`,dS=`uniform vec3 diffuse;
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
}`,pS=`#include <common>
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
}`,mS=`uniform vec3 color;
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
}`,gS=`uniform float rotation;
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
}`,xS=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:kv,alphahash_pars_fragment:zv,alphamap_fragment:Vv,alphamap_pars_fragment:Hv,alphatest_fragment:Gv,alphatest_pars_fragment:Wv,aomap_fragment:Xv,aomap_pars_fragment:qv,batching_pars_vertex:Yv,batching_vertex:Kv,begin_vertex:Zv,beginnormal_vertex:Jv,bsdfs:jv,iridescence_fragment:$v,bumpmap_pars_fragment:Qv,clipping_planes_fragment:eM,clipping_planes_pars_fragment:tM,clipping_planes_pars_vertex:nM,clipping_planes_vertex:iM,color_fragment:sM,color_pars_fragment:rM,color_pars_vertex:oM,color_vertex:aM,common:cM,cube_uv_reflection_fragment:lM,defaultnormal_vertex:uM,displacementmap_pars_vertex:hM,displacementmap_vertex:fM,emissivemap_fragment:dM,emissivemap_pars_fragment:pM,colorspace_fragment:mM,colorspace_pars_fragment:gM,envmap_fragment:xM,envmap_common_pars_fragment:_M,envmap_pars_fragment:yM,envmap_pars_vertex:vM,envmap_physical_pars_fragment:PM,envmap_vertex:MM,fog_vertex:bM,fog_pars_vertex:SM,fog_fragment:TM,fog_pars_fragment:wM,gradientmap_pars_fragment:EM,lightmap_pars_fragment:AM,lights_lambert_fragment:CM,lights_lambert_pars_fragment:RM,lights_pars_begin:IM,lights_toon_fragment:LM,lights_toon_pars_fragment:DM,lights_phong_fragment:NM,lights_phong_pars_fragment:UM,lights_physical_fragment:FM,lights_physical_pars_fragment:OM,lights_fragment_begin:BM,lights_fragment_maps:kM,lights_fragment_end:zM,logdepthbuf_fragment:VM,logdepthbuf_pars_fragment:HM,logdepthbuf_pars_vertex:GM,logdepthbuf_vertex:WM,map_fragment:XM,map_pars_fragment:qM,map_particle_fragment:YM,map_particle_pars_fragment:KM,metalnessmap_fragment:ZM,metalnessmap_pars_fragment:JM,morphinstance_vertex:jM,morphcolor_vertex:$M,morphnormal_vertex:QM,morphtarget_pars_vertex:eb,morphtarget_vertex:tb,normal_fragment_begin:nb,normal_fragment_maps:ib,normal_pars_fragment:sb,normal_pars_vertex:rb,normal_vertex:ob,normalmap_pars_fragment:ab,clearcoat_normal_fragment_begin:cb,clearcoat_normal_fragment_maps:lb,clearcoat_pars_fragment:ub,iridescence_pars_fragment:hb,opaque_fragment:fb,packing:db,premultiplied_alpha_fragment:pb,project_vertex:mb,dithering_fragment:gb,dithering_pars_fragment:xb,roughnessmap_fragment:_b,roughnessmap_pars_fragment:yb,shadowmap_pars_fragment:vb,shadowmap_pars_vertex:Mb,shadowmap_vertex:bb,shadowmask_pars_fragment:Sb,skinbase_vertex:Tb,skinning_pars_vertex:wb,skinning_vertex:Eb,skinnormal_vertex:Ab,specularmap_fragment:Cb,specularmap_pars_fragment:Rb,tonemapping_fragment:Ib,tonemapping_pars_fragment:Pb,transmission_fragment:Lb,transmission_pars_fragment:Db,uv_pars_fragment:Nb,uv_pars_vertex:Ub,uv_vertex:Fb,worldpos_vertex:Ob,background_vert:Bb,background_frag:kb,backgroundCube_vert:zb,backgroundCube_frag:Vb,cube_vert:Hb,cube_frag:Gb,depth_vert:Wb,depth_frag:Xb,distanceRGBA_vert:qb,distanceRGBA_frag:Yb,equirect_vert:Kb,equirect_frag:Zb,linedashed_vert:Jb,linedashed_frag:jb,meshbasic_vert:$b,meshbasic_frag:Qb,meshlambert_vert:eS,meshlambert_frag:tS,meshmatcap_vert:nS,meshmatcap_frag:iS,meshnormal_vert:sS,meshnormal_frag:rS,meshphong_vert:oS,meshphong_frag:aS,meshphysical_vert:cS,meshphysical_frag:lS,meshtoon_vert:uS,meshtoon_frag:hS,points_vert:fS,points_frag:dS,shadow_vert:pS,shadow_frag:mS,sprite_vert:gS,sprite_frag:xS},be={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Ci={basic:{uniforms:fn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:fn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Be(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:fn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:fn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:fn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Be(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:fn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:fn([be.points,be.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:fn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:fn([be.common,be.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:fn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:fn([be.sprite,be.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:fn([be.common,be.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:fn([be.lights,be.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Ci.physical={uniforms:fn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var du={r:0,b:0,g:0},ur=new en,_S=new Ke;function yS(n,e,t,i,s,r,o){let a=new Be(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function p(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function x(b){let _=!1,I=p(b);I===null?m(a,c):I&&I.isColor&&(m(I,1),_=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,_){let I=p(_);I&&(I.isCubeTexture||I.mapping===Na)?(u===void 0&&(u=new ft(new Xt(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:cr(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ur.copy(_.backgroundRotation),ur.x*=-1,ur.y*=-1,ur.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),u.material.uniforms.envMap.value=I,u.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(_S.makeRotationFromEuler(ur)),u.material.toneMapped=rt.getTransfer(I.colorSpace)!==vt,(h!==I||f!==I.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=I,f=I.version,d=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new ft(new Fn(2,2),new hn({name:"BackgroundMaterial",uniforms:cr(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=rt.getTransfer(I.colorSpace)!==vt,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(h!==I||f!==I.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=I,f=I.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,_){b.getRGB(du,Ff(n)),i.buffers.color.setClear(du.r,du.g,du.b,_,o)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,m(a,c)},render:x,addToRenderList:g,dispose:T}}function vS(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(v,D,P,F,W){let X=!1,V=h(F,P,D);r!==V&&(r=V,l(r.object)),X=d(v,F,P,W),X&&p(v,F,P,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(v,D,P,F),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return n.createVertexArray()}function l(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function h(v,D,P){let F=P.wireframe===!0,W=i[v.id];W===void 0&&(W={},i[v.id]=W);let X=W[D.id];X===void 0&&(X={},W[D.id]=X);let V=X[F];return V===void 0&&(V=f(c()),X[F]=V),V}function f(v){let D=[],P=[],F=[];for(let W=0;W<t;W++)D[W]=0,P[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:F,object:v,attributes:{},index:null}}function d(v,D,P,F){let W=r.attributes,X=D.attributes,V=0,se=P.getAttributes();for(let K in se)if(se[K].location>=0){let ce=W[K],Se=X[K];if(Se===void 0&&(K==="instanceMatrix"&&v.instanceMatrix&&(Se=v.instanceMatrix),K==="instanceColor"&&v.instanceColor&&(Se=v.instanceColor)),ce===void 0||ce.attribute!==Se||Se&&ce.data!==Se.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function p(v,D,P,F){let W={},X=D.attributes,V=0,se=P.getAttributes();for(let K in se)if(se[K].location>=0){let ce=X[K];ce===void 0&&(K==="instanceMatrix"&&v.instanceMatrix&&(ce=v.instanceMatrix),K==="instanceColor"&&v.instanceColor&&(ce=v.instanceColor));let Se={};Se.attribute=ce,ce&&ce.data&&(Se.data=ce.data),W[K]=Se,V++}r.attributes=W,r.attributesNum=V,r.index=F}function x(){let v=r.newAttributes;for(let D=0,P=v.length;D<P;D++)v[D]=0}function g(v){m(v,0)}function m(v,D){let P=r.newAttributes,F=r.enabledAttributes,W=r.attributeDivisors;P[v]=1,F[v]===0&&(n.enableVertexAttribArray(v),F[v]=1),W[v]!==D&&(n.vertexAttribDivisor(v,D),W[v]=D)}function T(){let v=r.newAttributes,D=r.enabledAttributes;for(let P=0,F=D.length;P<F;P++)D[P]!==v[P]&&(n.disableVertexAttribArray(P),D[P]=0)}function b(v,D,P,F,W,X,V){V===!0?n.vertexAttribIPointer(v,D,P,W,X):n.vertexAttribPointer(v,D,P,F,W,X)}function _(v,D,P,F){x();let W=F.attributes,X=P.getAttributes(),V=D.defaultAttributeValues;for(let se in X){let K=X[se];if(K.location>=0){let fe=W[se];if(fe===void 0&&(se==="instanceMatrix"&&v.instanceMatrix&&(fe=v.instanceMatrix),se==="instanceColor"&&v.instanceColor&&(fe=v.instanceColor)),fe!==void 0){let ce=fe.normalized,Se=fe.itemSize,Pe=e.get(fe);if(Pe===void 0)continue;let Ye=Pe.buffer,nt=Pe.type,G=Pe.bytesPerElement,z=nt===n.INT||nt===n.UNSIGNED_INT||fe.gpuType===Pl;if(fe.isInterleavedBufferAttribute){let te=fe.data,ie=te.stride,Z=fe.offset;if(te.isInstancedInterleavedBuffer){for(let he=0;he<K.locationSize;he++)m(K.location+he,te.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let he=0;he<K.locationSize;he++)g(K.location+he);n.bindBuffer(n.ARRAY_BUFFER,Ye);for(let he=0;he<K.locationSize;he++)b(K.location+he,Se/K.locationSize,nt,ce,ie*G,(Z+Se/K.locationSize*he)*G,z)}else{if(fe.isInstancedBufferAttribute){for(let te=0;te<K.locationSize;te++)m(K.location+te,fe.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let te=0;te<K.locationSize;te++)g(K.location+te);n.bindBuffer(n.ARRAY_BUFFER,Ye);for(let te=0;te<K.locationSize;te++)b(K.location+te,Se/K.locationSize,nt,ce,Se*G,Se/K.locationSize*te*G,z)}}else if(V!==void 0){let ce=V[se];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(K.location,ce);break;case 3:n.vertexAttrib3fv(K.location,ce);break;case 4:n.vertexAttrib4fv(K.location,ce);break;default:n.vertexAttrib1fv(K.location,ce)}}}}T()}function I(){R();for(let v in i){let D=i[v];for(let P in D){let F=D[P];for(let W in F)u(F[W].object),delete F[W];delete D[P]}delete i[v]}}function A(v){if(i[v.id]===void 0)return;let D=i[v.id];for(let P in D){let F=D[P];for(let W in F)u(F[W].object),delete F[W];delete D[P]}delete i[v.id]}function w(v){for(let D in i){let P=i[D];if(P[v.id]===void 0)continue;let F=P[v.id];for(let W in F)u(F[W].object),delete F[W];delete P[v.id]}}function R(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:T}}function MS(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let p=0;p<h;p++)d+=u[p];t.update(d,i,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],u[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x]*f[x];t.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function bS(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Mn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let R=w===Es&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==ai&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Xn&&!R)}function c(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=p>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:I,maxSamples:A}}function SS(n){let e=this,t=null,i=0,s=!1,r=!1,o=new xi,a=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):l();else{let T=r?0:i,b=T*4,_=m.clippingState||null;c.value=_,_=u(p,f,b,d);for(let I=0;I!==b;++I)_[I]=t[I];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=d+x*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,_=d;b!==x;++b,_+=4)o.copy(h[b]).applyMatrix4(T,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function TS(n){let e=new WeakMap;function t(o,a){return a===uo?o.mapping=rr:a===Rl&&(o.mapping=or),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===uo||a===Rl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new nl(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var _o=4,hg=[.125,.215,.35,.446,.526,.582],dr=20,Vf=new Qi,fg=new Be,Hf=null,Gf=0,Wf=0,Xf=!1,fr=(1+Math.sqrt(5))/2,xo=1/fr,dg=[new L(-fr,xo,0),new L(fr,xo,0),new L(-xo,0,fr),new L(xo,0,fr),new L(0,fr,-xo),new L(0,fr,xo),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],wS=new L,gu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=wS}=r;Hf=this._renderer.getRenderTarget(),Gf=this._renderer.getActiveCubeFace(),Wf=this._renderer.getActiveMipmapLevel(),Xf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Hf,Gf,Wf),this._renderer.xr.enabled=Xf,e.scissorTest=!1,pu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rr||e.mapping===or?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hf=this._renderer.getRenderTarget(),Gf=this._renderer.getActiveCubeFace(),Wf=this._renderer.getActiveMipmapLevel(),Xf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:Es,format:Mn,colorSpace:rn,depthBuffer:!1},s=pg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pg(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ES(r)),this._blurMaterial=AS(r,e,t)}return s}_compileMaterial(e){let t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,Vf)}_sceneToCubeUV(e,t,i,s,r){let c=new Ht(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(fg),h.toneMapping=ns,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new Wt({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),g=new ft(new Xt,x),m=!1,T=e.background;T?T.isColor&&(x.color.copy(T),e.background=null,m=!0):(x.color.copy(fg),m=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[b],r.y,r.z)):_===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[b]));let I=this._cubeSize;pu(s,_*I,b>2?I:0,I,I),h.setRenderTarget(s),m&&h.render(g,c),h.render(e,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=T}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===rr||e.mapping===or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ft(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;pu(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Vf)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=dg[(s-r-1)%dg.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ft(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*dr-1),x=r/p,g=isFinite(r)?1+Math.floor(u*x):dr;g>dr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${dr}`);let m=[],T=0;for(let w=0;w<dr;++w){let R=w/x,M=Math.exp(-R*R/2);m.push(M),w===0?T+=M:w<g&&(T+=2*M)}for(let w=0;w<m.length;w++)m[w]=m[w]/T;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=p,f.mipInt.value=b-i;let _=this._sizeLods[s],I=3*_*(s>b-_o?s-b+_o:0),A=4*(this._cubeSize-_);pu(t,I,A,3*_,2*_),c.setRenderTarget(t),c.render(h,Vf)}};function ES(n){let e=[],t=[],i=[],s=n,r=n-_o+1+hg.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-_o?c=hg[o-n+_o-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,p=6,x=3,g=2,m=1,T=new Float32Array(x*p*d),b=new Float32Array(g*p*d),_=new Float32Array(m*p*d);for(let A=0;A<d;A++){let w=A%3*2/3-1,R=A>2?0:-1,M=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];T.set(M,x*p*A),b.set(f,g*p*A);let v=[A,A,A,A,A,A];_.set(v,m*p*A)}let I=new Nt;I.setAttribute("position",new ct(T,x)),I.setAttribute("uv",new ct(b,g)),I.setAttribute("faceIndex",new ct(_,m)),e.push(I),s>_o&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function pg(n,e,t){let i=new Mi(n,e,t);return i.texture.mapping=Na,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function pu(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function AS(n,e,t){let i=new Float32Array(dr),s=new L(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:td(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function mg(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:td(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function gg(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:td(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function td(){return`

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
	`}function CS(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===uo||c===Rl,u=c===rr||c===or;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new gu(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new gu(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function RS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Zr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function IS(n,e,t,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,p=h.attributes.position,x=0;if(d!==null){let T=d.array;x=d.version;for(let b=0,_=T.length;b<_;b+=3){let I=T[b+0],A=T[b+1],w=T[b+2];f.push(I,A,A,w,w,I)}}else if(p!==void 0){let T=p.array;x=p.version;for(let b=0,_=T.length/3-1;b<_;b+=3){let I=b+0,A=b+1,w=b+2;f.push(I,A,A,w,w,I)}}else return;let g=new(Uf(f)?ia:na)(f,1);g.version=x;let m=r.get(h);m&&e.remove(m),r.set(h,g)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function PS(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function l(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,f*o,p),t.update(d,i,p))}function u(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,i,1)}function h(f,d,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,p);let m=0;for(let T=0;T<p;T++)m+=d[T]*x[T];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function LS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function DS(n,e,t){let i=new WeakMap,s=new ht;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let M=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,I=1;_>e.maxTextureSize&&(I=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*I*4*h),w=new Qo(A,_,I,h);w.type=Xn,w.needsUpdate=!0;let R=b*4;for(let v=0;v<h;v++){let D=g[v],P=m[v],F=T[v],W=_*I*4*v;for(let X=0;X<D.count;X++){let V=X*R;d===!0&&(s.fromBufferAttribute(D,X),A[W+V+0]=s.x,A[W+V+1]=s.y,A[W+V+2]=s.z,A[W+V+3]=0),p===!0&&(s.fromBufferAttribute(P,X),A[W+V+4]=s.x,A[W+V+5]=s.y,A[W+V+6]=s.z,A[W+V+7]=0),x===!0&&(s.fromBufferAttribute(F,X),A[W+V+8]=s.x,A[W+V+9]=s.y,A[W+V+10]=s.z,A[W+V+11]=F.itemSize===4?s.w:1)}}f={count:h,texture:w,size:new ge(_,I)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function NS(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Ug=new Gt,xg=new da(1,1),Fg=new Qo,Og=new el,Bg=new ra,_g=[],yg=[],vg=new Float32Array(16),Mg=new Float32Array(9),bg=new Float32Array(4);function vo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=_g[s];if(r===void 0&&(r=new Float32Array(s),_g[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function _u(n,e){let t=yg[e];t===void 0&&(t=new Int32Array(e),yg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function US(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function FS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function OS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function BS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function kS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,i))return;bg.set(i),n.uniformMatrix2fv(this.addr,!1,bg),jt(t,i)}}function zS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,i))return;Mg.set(i),n.uniformMatrix3fv(this.addr,!1,Mg),jt(t,i)}}function VS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,i))return;vg.set(i),n.uniformMatrix4fv(this.addr,!1,vg),jt(t,i)}}function HS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function GS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function WS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function XS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function qS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function YS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function KS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function ZS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function JS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(xg.compareFunction=Pf,r=xg):r=Ug,t.setTexture2D(e||r,s)}function jS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Og,s)}function $S(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Bg,s)}function QS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Fg,s)}function eT(n){switch(n){case 5126:return US;case 35664:return FS;case 35665:return OS;case 35666:return BS;case 35674:return kS;case 35675:return zS;case 35676:return VS;case 5124:case 35670:return HS;case 35667:case 35671:return GS;case 35668:case 35672:return WS;case 35669:case 35673:return XS;case 5125:return qS;case 36294:return YS;case 36295:return KS;case 36296:return ZS;case 35678:case 36198:case 36298:case 36306:case 35682:return JS;case 35679:case 36299:case 36307:return jS;case 35680:case 36300:case 36308:case 36293:return $S;case 36289:case 36303:case 36311:case 36292:return QS}}function tT(n,e){n.uniform1fv(this.addr,e)}function nT(n,e){let t=vo(e,this.size,2);n.uniform2fv(this.addr,t)}function iT(n,e){let t=vo(e,this.size,3);n.uniform3fv(this.addr,t)}function sT(n,e){let t=vo(e,this.size,4);n.uniform4fv(this.addr,t)}function rT(n,e){let t=vo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function oT(n,e){let t=vo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function aT(n,e){let t=vo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function cT(n,e){n.uniform1iv(this.addr,e)}function lT(n,e){n.uniform2iv(this.addr,e)}function uT(n,e){n.uniform3iv(this.addr,e)}function hT(n,e){n.uniform4iv(this.addr,e)}function fT(n,e){n.uniform1uiv(this.addr,e)}function dT(n,e){n.uniform2uiv(this.addr,e)}function pT(n,e){n.uniform3uiv(this.addr,e)}function mT(n,e){n.uniform4uiv(this.addr,e)}function gT(n,e,t){let i=this.cache,s=e.length,r=_u(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ug,r[o])}function xT(n,e,t){let i=this.cache,s=e.length,r=_u(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Og,r[o])}function _T(n,e,t){let i=this.cache,s=e.length,r=_u(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Bg,r[o])}function yT(n,e,t){let i=this.cache,s=e.length,r=_u(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Fg,r[o])}function vT(n){switch(n){case 5126:return tT;case 35664:return nT;case 35665:return iT;case 35666:return sT;case 35674:return rT;case 35675:return oT;case 35676:return aT;case 5124:case 35670:return cT;case 35667:case 35671:return lT;case 35668:case 35672:return uT;case 35669:case 35673:return hT;case 5125:return fT;case 36294:return dT;case 36295:return pT;case 36296:return mT;case 35678:case 36198:case 36298:case 36306:case 35682:return gT;case 35679:case 36299:case 36307:return xT;case 35680:case 36300:case 36308:case 36293:return _T;case 36289:case 36303:case 36311:case 36292:return yT}}var Yf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=eT(t.type)}},Kf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vT(t.type)}},Zf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},qf=/(\w+)(\])?(\[|\.)?/g;function Sg(n,e){n.seq.push(e),n.map[e.id]=e}function MT(n,e,t){let i=n.name,s=i.length;for(qf.lastIndex=0;;){let r=qf.exec(i),o=qf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Sg(t,l===void 0?new Yf(a,n,e):new Kf(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Zf(a),Sg(t,h)),t=h}}}var yo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);MT(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Tg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var bT=37297,ST=0;function TT(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var wg=new je;function wT(n){rt._getMatrix(wg,rt.workingColorSpace,n);let e=`mat3( ${wg.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(n)){case jo:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Eg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+TT(n.getShaderSource(e),a)}else return r}function ET(n,e){let t=wT(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function AT(n,e){let t;switch(e){case Bm:t="Linear";break;case km:t="Reinhard";break;case zm:t="Cineon";break;case Cl:t="ACESFilmic";break;case Hm:t="AgX";break;case Gm:t="Neutral";break;case Vm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var mu=new L;function CT(){rt.getLuminanceCoefficients(mu);let n=mu.x.toFixed(4),e=mu.y.toFixed(4),t=mu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function IT(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function PT(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function za(n){return n!==""}function Ag(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var LT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jf(n){return n.replace(LT,NT)}var DT=new Map;function NT(n,e){let t=et[e];if(t===void 0){let i=DT.get(e);if(i!==void 0)t=et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Jf(t)}var UT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rg(n){return n.replace(UT,FT)}function FT(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ig(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function OT(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===La?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===xm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function BT(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rr:case or:e="ENVMAP_TYPE_CUBE";break;case Na:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kT(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case or:e="ENVMAP_MODE_REFRACTION";break}return e}function zT(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Al:e="ENVMAP_BLENDING_MULTIPLY";break;case Fm:e="ENVMAP_BLENDING_MIX";break;case Om:e="ENVMAP_BLENDING_ADD";break}return e}function VT(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function HT(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=OT(t),l=BT(t),u=kT(t),h=zT(t),f=VT(t),d=RT(t),p=IT(r),x=s.createProgram(),g,m,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(za).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(za).join(`
`),m.length>0&&(m+=`
`)):(g=[Ig(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),m=[Ig(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?et.tonemapping_pars_fragment:"",t.toneMapping!==ns?AT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,ET("linearToOutputTexel",t.outputColorSpace),CT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(za).join(`
`)),o=Jf(o),o=Ag(o,t),o=Cg(o,t),a=Jf(a),a=Ag(a,t),a=Cg(a,t),o=Rg(o),a=Rg(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Df?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=T+g+o,_=T+m+a,I=Tg(s,s.VERTEX_SHADER,b),A=Tg(s,s.FRAGMENT_SHADER,_);s.attachShader(x,I),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(D){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(I)||"",W=s.getShaderInfoLog(A)||"",X=P.trim(),V=F.trim(),se=W.trim(),K=!0,fe=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,I,A);else{let ce=Eg(s,I,"vertex"),Se=Eg(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+X+`
`+ce+`
`+Se)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(V===""||se==="")&&(fe=!1);fe&&(D.diagnostics={runnable:K,programLog:X,vertexShader:{log:V,prefix:g},fragmentShader:{log:se,prefix:m}})}s.deleteShader(I),s.deleteShader(A),R=new yo(s,x),M=PT(s,x)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,bT)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ST++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=A,this}var GT=0,jf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new $f(e),t.set(e,i)),i}},$f=class{constructor(e){this.id=GT++,this.code=e,this.usedTimes=0}};function WT(n,e,t,i,s,r,o){let a=new ea,c=new jf,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,v,D,P,F){let W=P.fog,X=F.geometry,V=M.isMeshStandardMaterial?P.environment:null,se=(M.isMeshStandardMaterial?t:e).get(M.envMap||V),K=se&&se.mapping===Na?se.image.height:null,fe=p[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let ce=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Se=ce!==void 0?ce.length:0,Pe=0;X.morphAttributes.position!==void 0&&(Pe=1),X.morphAttributes.normal!==void 0&&(Pe=2),X.morphAttributes.color!==void 0&&(Pe=3);let Ye,nt,G,z;if(fe){let pt=Ci[fe];Ye=pt.vertexShader,nt=pt.fragmentShader}else Ye=M.vertexShader,nt=M.fragmentShader,c.update(M),G=c.getVertexShaderID(M),z=c.getFragmentShaderID(M);let te=n.getRenderTarget(),ie=n.state.buffers.depth.getReversed(),Z=F.isInstancedMesh===!0,he=F.isBatchedMesh===!0,Me=!!M.map,Ae=!!M.matcap,C=!!se,$=!!M.aoMap,H=!!M.lightMap,Y=!!M.bumpMap,Q=!!M.normalMap,de=!!M.displacementMap,q=!!M.emissiveMap,ae=!!M.metalnessMap,ke=!!M.roughnessMap,ze=M.anisotropy>0,E=M.clearcoat>0,y=M.dispersion>0,B=M.iridescence>0,ee=M.sheen>0,ue=M.transmission>0,ne=ze&&!!M.anisotropyMap,Ue=E&&!!M.clearcoatMap,ye=E&&!!M.clearcoatNormalMap,Le=E&&!!M.clearcoatRoughnessMap,De=B&&!!M.iridescenceMap,pe=B&&!!M.iridescenceThicknessMap,Ee=ee&&!!M.sheenColorMap,We=ee&&!!M.sheenRoughnessMap,Oe=!!M.specularMap,Te=!!M.specularColorMap,$e=!!M.specularIntensityMap,U=ue&&!!M.transmissionMap,_e=ue&&!!M.thicknessMap,ve=!!M.gradientMap,Re=!!M.alphaMap,me=M.alphaTest>0,oe=!!M.alphaHash,Ne=!!M.extensions,Je=ns;M.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Je=n.toneMapping);let Rt={shaderID:fe,shaderType:M.type,shaderName:M.name,vertexShader:Ye,fragmentShader:nt,defines:M.defines,customVertexShaderID:G,customFragmentShaderID:z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:he,batchingColor:he&&F._colorsTexture!==null,instancing:Z,instancingColor:Z&&F.instanceColor!==null,instancingMorph:Z&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:rn,alphaToCoverage:!!M.alphaToCoverage,map:Me,matcap:Ae,envMap:C,envMapMode:C&&se.mapping,envMapCubeUVHeight:K,aoMap:$,lightMap:H,bumpMap:Y,normalMap:Q,displacementMap:f&&de,emissiveMap:q,normalMapObjectSpace:Q&&M.normalMapType===Km,normalMapTangentSpace:Q&&M.normalMapType===fu,metalnessMap:ae,roughnessMap:ke,anisotropy:ze,anisotropyMap:ne,clearcoat:E,clearcoatMap:Ue,clearcoatNormalMap:ye,clearcoatRoughnessMap:Le,dispersion:y,iridescence:B,iridescenceMap:De,iridescenceThicknessMap:pe,sheen:ee,sheenColorMap:Ee,sheenRoughnessMap:We,specularMap:Oe,specularColorMap:Te,specularIntensityMap:$e,transmission:ue,transmissionMap:U,thicknessMap:_e,gradientMap:ve,opaque:M.transparent===!1&&M.blending===Xs&&M.alphaToCoverage===!1,alphaMap:Re,alphaTest:me,alphaHash:oe,combine:M.combine,mapUv:Me&&x(M.map.channel),aoMapUv:$&&x(M.aoMap.channel),lightMapUv:H&&x(M.lightMap.channel),bumpMapUv:Y&&x(M.bumpMap.channel),normalMapUv:Q&&x(M.normalMap.channel),displacementMapUv:de&&x(M.displacementMap.channel),emissiveMapUv:q&&x(M.emissiveMap.channel),metalnessMapUv:ae&&x(M.metalnessMap.channel),roughnessMapUv:ke&&x(M.roughnessMap.channel),anisotropyMapUv:ne&&x(M.anisotropyMap.channel),clearcoatMapUv:Ue&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ye&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:We&&x(M.sheenRoughnessMap.channel),specularMapUv:Oe&&x(M.specularMap.channel),specularColorMapUv:Te&&x(M.specularColorMap.channel),specularIntensityMapUv:$e&&x(M.specularIntensityMap.channel),transmissionMapUv:U&&x(M.transmissionMap.channel),thicknessMapUv:_e&&x(M.thicknessMap.channel),alphaMapUv:Re&&x(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Q||ze),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!X.attributes.uv&&(Me||Re),fog:!!W,useFog:M.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ie,skinning:F.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Pe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Je,decodeVideoTexture:Me&&M.map.isVideoTexture===!0&&rt.getTransfer(M.map.colorSpace)===vt,decodeVideoTextureEmissive:q&&M.emissiveMap.isVideoTexture===!0&&rt.getTransfer(M.emissiveMap.colorSpace)===vt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===tn,flipSided:M.side===on,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ne&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&M.extensions.multiDraw===!0||he)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function m(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)v.push(D),v.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(T(v,M),b(v,M),v.push(n.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function T(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function b(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let v=p[M.type],D;if(v){let P=Ci[v];D=rg.clone(P.uniforms)}else D=M.uniforms;return D}function I(M,v){let D;for(let P=0,F=u.length;P<F;P++){let W=u[P];if(W.cacheKey===v){D=W,++D.usedTimes;break}}return D===void 0&&(D=new HT(n,v,M,r),u.push(D)),D}function A(M){if(--M.usedTimes===0){let v=u.indexOf(M);u[v]=u[u.length-1],u.pop(),M.destroy()}}function w(M){c.remove(M)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:I,releaseProgram:A,releaseShaderCache:w,programs:u,dispose:R}}function XT(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function qT(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Pg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Lg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,f,d,p,x,g){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:p,renderOrder:h.renderOrder,z:x,group:g},n[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=x,m.group=g),e++,m}function a(h,f,d,p,x,g){let m=o(h,f,d,p,x,g);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):t.push(m)}function c(h,f,d,p,x,g){let m=o(h,f,d,p,x,g);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function l(h,f){t.length>1&&t.sort(h||qT),i.length>1&&i.sort(f||Pg),s.length>1&&s.sort(f||Pg)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function YT(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Lg,n.set(i,[o])):s>=r.length?(o=new Lg,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function KT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Be};break;case"SpotLight":t={position:new L,direction:new L,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function ZT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var JT=0;function jT(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $T(n){let e=new KT,t=ZT(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let s=new L,r=new Ke,o=new Ke;function a(l){let u=0,h=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,T=0,b=0,_=0,I=0,A=0,w=0;l.sort(jT);for(let M=0,v=l.length;M<v;M++){let D=l[M],P=D.color,F=D.intensity,W=D.distance,X=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=P.r*F,h+=P.g*F,f+=P.b*F;else if(D.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(D.sh.coefficients[V],F);w++}else if(D.isDirectionalLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let se=D.shadow,K=t.get(D);K.shadowIntensity=se.intensity,K.shadowBias=se.bias,K.shadowNormalBias=se.normalBias,K.shadowRadius=se.radius,K.shadowMapSize=se.mapSize,i.directionalShadow[d]=K,i.directionalShadowMap[d]=X,i.directionalShadowMatrix[d]=D.shadow.matrix,T++}i.directional[d]=V,d++}else if(D.isSpotLight){let V=e.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(P).multiplyScalar(F),V.distance=W,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,i.spot[x]=V;let se=D.shadow;if(D.map&&(i.spotLightMap[I]=D.map,I++,se.updateMatrices(D),D.castShadow&&A++),i.spotLightMatrix[x]=se.matrix,D.castShadow){let K=t.get(D);K.shadowIntensity=se.intensity,K.shadowBias=se.bias,K.shadowNormalBias=se.normalBias,K.shadowRadius=se.radius,K.shadowMapSize=se.mapSize,i.spotShadow[x]=K,i.spotShadowMap[x]=X,_++}x++}else if(D.isRectAreaLight){let V=e.get(D);V.color.copy(P).multiplyScalar(F),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),i.rectArea[g]=V,g++}else if(D.isPointLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){let se=D.shadow,K=t.get(D);K.shadowIntensity=se.intensity,K.shadowBias=se.bias,K.shadowNormalBias=se.normalBias,K.shadowRadius=se.radius,K.shadowMapSize=se.mapSize,K.shadowCameraNear=se.camera.near,K.shadowCameraFar=se.camera.far,i.pointShadow[p]=K,i.pointShadowMap[p]=X,i.pointShadowMatrix[p]=D.shadow.matrix,b++}i.point[p]=V,p++}else if(D.isHemisphereLight){let V=e.get(D);V.skyColor.copy(D.color).multiplyScalar(F),V.groundColor.copy(D.groundColor).multiplyScalar(F),i.hemi[m]=V,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let R=i.hash;(R.directionalLength!==d||R.pointLength!==p||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==m||R.numDirectionalShadows!==T||R.numPointShadows!==b||R.numSpotShadows!==_||R.numSpotMaps!==I||R.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=_+I-A,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=w,R.directionalLength=d,R.pointLength=p,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=m,R.numDirectionalShadows=T,R.numPointShadows=b,R.numSpotShadows=_,R.numSpotMaps=I,R.numLightProbes=w,i.version=JT++)}function c(l,u){let h=0,f=0,d=0,p=0,x=0,g=u.matrixWorldInverse;for(let m=0,T=l.length;m<T;m++){let b=l[m];if(b.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(b.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let _=i.rectArea[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function Dg(n){let e=new $T(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function QT(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Dg(n),e.set(s,[a])):r>=o.length?(a=new Dg(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var ew=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tw=`uniform sampler2D shadow_pass;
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
}`;function nw(n,e,t){let i=new no,s=new ge,r=new ge,o=new ht,a=new hl({depthPacking:Ym}),c=new fl,l={},u=t.maxTextureSize,h={[ri]:on,[on]:ri,[tn]:tn},f=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:ew,fragmentShader:tw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Nt;p.setAttribute("position",new ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ft(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=La;let m=this.type;this.render=function(A,w,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let M=n.getRenderTarget(),v=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),P=n.state;P.setBlending(ts),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let F=m!==Ai&&this.type===Ai,W=m===Ai&&this.type!==Ai;for(let X=0,V=A.length;X<V;X++){let se=A[X],K=se.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let fe=K.getFrameExtents();if(s.multiply(fe),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/fe.x),s.x=r.x*fe.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/fe.y),s.y=r.y*fe.y,K.mapSize.y=r.y)),K.map===null||F===!0||W===!0){let Se=this.type!==Ai?{minFilter:Kt,magFilter:Kt}:{};K.map!==null&&K.map.dispose(),K.map=new Mi(s.x,s.y,Se),K.map.texture.name=se.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let ce=K.getViewportCount();for(let Se=0;Se<ce;Se++){let Pe=K.getViewport(Se);o.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),P.viewport(o),K.updateMatrices(se,Se),i=K.getFrustum(),_(w,R,K.camera,se,this.type)}K.isPointLightShadow!==!0&&this.type===Ai&&T(K,R),K.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(M,v,D)};function T(A,w){let R=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Mi(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(w,null,R,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(w,null,R,d,x,null)}function b(A,w,R,M){let v=null,D=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)v=D;else if(v=R.isPointLight===!0?c:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let P=v.uuid,F=w.uuid,W=l[P];W===void 0&&(W={},l[P]=W);let X=W[F];X===void 0&&(X=v.clone(),W[F]=X,w.addEventListener("dispose",I)),v=X}if(v.visible=w.visible,v.wireframe=w.wireframe,M===Ai?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:h[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let P=n.properties.get(v);P.light=R}return v}function _(A,w,R,M,v){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===Ai)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let F=e.update(A),W=A.material;if(Array.isArray(W)){let X=F.groups;for(let V=0,se=X.length;V<se;V++){let K=X[V],fe=W[K.materialIndex];if(fe&&fe.visible){let ce=b(A,fe,M,v);A.onBeforeShadow(n,A,w,R,F,ce,K),n.renderBufferDirect(R,null,F,ce,A,K),A.onAfterShadow(n,A,w,R,F,ce,K)}}}else if(W.visible){let X=b(A,W,M,v);A.onBeforeShadow(n,A,w,R,F,X,null),n.renderBufferDirect(R,null,F,X,A,null),A.onAfterShadow(n,A,w,R,F,X,null)}}let P=A.children;for(let F=0,W=P.length;F<W;F++)_(P[F],w,R,M,v)}function I(A){A.target.removeEventListener("dispose",I);for(let R in l){let M=l[R],v=A.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var iw={[vl]:Ml,[bl]:wl,[Sl]:El,[qs]:Tl,[Ml]:vl,[wl]:bl,[El]:Sl,[Tl]:qs};function sw(n,e){function t(){let U=!1,_e=new ht,ve=null,Re=new ht(0,0,0,0);return{setMask:function(me){ve!==me&&!U&&(n.colorMask(me,me,me,me),ve=me)},setLocked:function(me){U=me},setClear:function(me,oe,Ne,Je,Rt){Rt===!0&&(me*=Je,oe*=Je,Ne*=Je),_e.set(me,oe,Ne,Je),Re.equals(_e)===!1&&(n.clearColor(me,oe,Ne,Je),Re.copy(_e))},reset:function(){U=!1,ve=null,Re.set(-1,0,0,0)}}}function i(){let U=!1,_e=!1,ve=null,Re=null,me=null;return{setReversed:function(oe){if(_e!==oe){let Ne=e.get("EXT_clip_control");oe?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),_e=oe;let Je=me;me=null,this.setClear(Je)}},getReversed:function(){return _e},setTest:function(oe){oe?te(n.DEPTH_TEST):ie(n.DEPTH_TEST)},setMask:function(oe){ve!==oe&&!U&&(n.depthMask(oe),ve=oe)},setFunc:function(oe){if(_e&&(oe=iw[oe]),Re!==oe){switch(oe){case vl:n.depthFunc(n.NEVER);break;case Ml:n.depthFunc(n.ALWAYS);break;case bl:n.depthFunc(n.LESS);break;case qs:n.depthFunc(n.LEQUAL);break;case Sl:n.depthFunc(n.EQUAL);break;case Tl:n.depthFunc(n.GEQUAL);break;case wl:n.depthFunc(n.GREATER);break;case El:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Re=oe}},setLocked:function(oe){U=oe},setClear:function(oe){me!==oe&&(_e&&(oe=1-oe),n.clearDepth(oe),me=oe)},reset:function(){U=!1,ve=null,Re=null,me=null,_e=!1}}}function s(){let U=!1,_e=null,ve=null,Re=null,me=null,oe=null,Ne=null,Je=null,Rt=null;return{setTest:function(pt){U||(pt?te(n.STENCIL_TEST):ie(n.STENCIL_TEST))},setMask:function(pt){_e!==pt&&!U&&(n.stencilMask(pt),_e=pt)},setFunc:function(pt,ki,gi){(ve!==pt||Re!==ki||me!==gi)&&(n.stencilFunc(pt,ki,gi),ve=pt,Re=ki,me=gi)},setOp:function(pt,ki,gi){(oe!==pt||Ne!==ki||Je!==gi)&&(n.stencilOp(pt,ki,gi),oe=pt,Ne=ki,Je=gi)},setLocked:function(pt){U=pt},setClear:function(pt){Rt!==pt&&(n.clearStencil(pt),Rt=pt)},reset:function(){U=!1,_e=null,ve=null,Re=null,me=null,oe=null,Ne=null,Je=null,Rt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,T=null,b=null,_=null,I=null,A=null,w=new Be(0,0,0),R=0,M=!1,v=null,D=null,P=null,F=null,W=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,se=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(K)[1]),V=se>=1):K.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),V=se>=2);let fe=null,ce={},Se=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),Ye=new ht().fromArray(Se),nt=new ht().fromArray(Pe);function G(U,_e,ve,Re){let me=new Uint8Array(4),oe=n.createTexture();n.bindTexture(U,oe),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<ve;Ne++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(_e,0,n.RGBA,1,1,Re,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(_e+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return oe}let z={};z[n.TEXTURE_2D]=G(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=G(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=G(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=G(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(n.DEPTH_TEST),o.setFunc(qs),Y(!1),Q(yf),te(n.CULL_FACE),$(ts);function te(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function ie(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Z(U,_e){return h[U]!==_e?(n.bindFramebuffer(U,_e),h[U]=_e,U===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=_e),U===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=_e),!0):!1}function he(U,_e){let ve=d,Re=!1;if(U){ve=f.get(_e),ve===void 0&&(ve=[],f.set(_e,ve));let me=U.textures;if(ve.length!==me.length||ve[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,Ne=me.length;oe<Ne;oe++)ve[oe]=n.COLOR_ATTACHMENT0+oe;ve.length=me.length,Re=!0}}else ve[0]!==n.BACK&&(ve[0]=n.BACK,Re=!0);Re&&n.drawBuffers(ve)}function Me(U){return p!==U?(n.useProgram(U),p=U,!0):!1}let Ae={[vs]:n.FUNC_ADD,[ym]:n.FUNC_SUBTRACT,[vm]:n.FUNC_REVERSE_SUBTRACT};Ae[Mm]=n.MIN,Ae[bm]=n.MAX;let C={[Sm]:n.ZERO,[Tm]:n.ONE,[wm]:n.SRC_COLOR,[Zc]:n.SRC_ALPHA,[Pm]:n.SRC_ALPHA_SATURATE,[Rm]:n.DST_COLOR,[Am]:n.DST_ALPHA,[Em]:n.ONE_MINUS_SRC_COLOR,[Jc]:n.ONE_MINUS_SRC_ALPHA,[Im]:n.ONE_MINUS_DST_COLOR,[Cm]:n.ONE_MINUS_DST_ALPHA,[Lm]:n.CONSTANT_COLOR,[Dm]:n.ONE_MINUS_CONSTANT_COLOR,[Nm]:n.CONSTANT_ALPHA,[Um]:n.ONE_MINUS_CONSTANT_ALPHA};function $(U,_e,ve,Re,me,oe,Ne,Je,Rt,pt){if(U===ts){x===!0&&(ie(n.BLEND),x=!1);return}if(x===!1&&(te(n.BLEND),x=!0),U!==_m){if(U!==g||pt!==M){if((m!==vs||_!==vs)&&(n.blendEquation(n.FUNC_ADD),m=vs,_=vs),pt)switch(U){case Xs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Da:n.blendFunc(n.ONE,n.ONE);break;case vf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Da:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}T=null,b=null,I=null,A=null,w.set(0,0,0),R=0,g=U,M=pt}return}me=me||_e,oe=oe||ve,Ne=Ne||Re,(_e!==m||me!==_)&&(n.blendEquationSeparate(Ae[_e],Ae[me]),m=_e,_=me),(ve!==T||Re!==b||oe!==I||Ne!==A)&&(n.blendFuncSeparate(C[ve],C[Re],C[oe],C[Ne]),T=ve,b=Re,I=oe,A=Ne),(Je.equals(w)===!1||Rt!==R)&&(n.blendColor(Je.r,Je.g,Je.b,Rt),w.copy(Je),R=Rt),g=U,M=!1}function H(U,_e){U.side===tn?ie(n.CULL_FACE):te(n.CULL_FACE);let ve=U.side===on;_e&&(ve=!ve),Y(ve),U.blending===Xs&&U.transparent===!1?$(ts):$(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Re=U.stencilWrite;a.setTest(Re),Re&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),q(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function Y(U){v!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),v=U)}function Q(U){U!==mm?(te(n.CULL_FACE),U!==D&&(U===yf?n.cullFace(n.BACK):U===gm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ie(n.CULL_FACE),D=U}function de(U){U!==P&&(V&&n.lineWidth(U),P=U)}function q(U,_e,ve){U?(te(n.POLYGON_OFFSET_FILL),(F!==_e||W!==ve)&&(n.polygonOffset(_e,ve),F=_e,W=ve)):ie(n.POLYGON_OFFSET_FILL)}function ae(U){U?te(n.SCISSOR_TEST):ie(n.SCISSOR_TEST)}function ke(U){U===void 0&&(U=n.TEXTURE0+X-1),fe!==U&&(n.activeTexture(U),fe=U)}function ze(U,_e,ve){ve===void 0&&(fe===null?ve=n.TEXTURE0+X-1:ve=fe);let Re=ce[ve];Re===void 0&&(Re={type:void 0,texture:void 0},ce[ve]=Re),(Re.type!==U||Re.texture!==_e)&&(fe!==ve&&(n.activeTexture(ve),fe=ve),n.bindTexture(U,_e||z[U]),Re.type=U,Re.texture=_e)}function E(){let U=ce[fe];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function De(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pe(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(U){Ye.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Ye.copy(U))}function We(U){nt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),nt.copy(U))}function Oe(U,_e){let ve=l.get(_e);ve===void 0&&(ve=new WeakMap,l.set(_e,ve));let Re=ve.get(U);Re===void 0&&(Re=n.getUniformBlockIndex(_e,U.name),ve.set(U,Re))}function Te(U,_e){let Re=l.get(_e).get(U);c.get(_e)!==Re&&(n.uniformBlockBinding(_e,Re,U.__bindingPointIndex),c.set(_e,Re))}function $e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},fe=null,ce={},h={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,T=null,b=null,_=null,I=null,A=null,w=new Be(0,0,0),R=0,M=!1,v=null,D=null,P=null,F=null,W=null,Ye.set(0,0,n.canvas.width,n.canvas.height),nt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:ie,bindFramebuffer:Z,drawBuffers:he,useProgram:Me,setBlending:$,setMaterial:H,setFlipSided:Y,setCullFace:Q,setLineWidth:de,setPolygonOffset:q,setScissorTest:ae,activeTexture:ke,bindTexture:ze,unbindTexture:E,compressedTexImage2D:y,compressedTexImage3D:B,texImage2D:De,texImage3D:pe,updateUBOMapping:Oe,uniformBlockBinding:Te,texStorage2D:ye,texStorage3D:Le,texSubImage2D:ee,texSubImage3D:ue,compressedTexSubImage2D:ne,compressedTexSubImage3D:Ue,scissor:Ee,viewport:We,reset:$e}}function rw(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ge,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,y){return d?new OffscreenCanvas(E,y):Kr("canvas")}function x(E,y,B){let ee=1,ue=ze(E);if((ue.width>B||ue.height>B)&&(ee=B/Math.max(ue.width,ue.height)),ee<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ne=Math.floor(ee*ue.width),Ue=Math.floor(ee*ue.height);h===void 0&&(h=p(ne,Ue));let ye=y?p(ne,Ue):h;return ye.width=ne,ye.height=Ue,ye.getContext("2d").drawImage(E,0,0,ne,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ne+"x"+Ue+")."),ye}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),E;return E}function g(E){return E.generateMipmaps}function m(E){n.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(E,y,B,ee,ue=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ne=y;if(y===n.RED&&(B===n.FLOAT&&(ne=n.R32F),B===n.HALF_FLOAT&&(ne=n.R16F),B===n.UNSIGNED_BYTE&&(ne=n.R8)),y===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(ne=n.R8UI),B===n.UNSIGNED_SHORT&&(ne=n.R16UI),B===n.UNSIGNED_INT&&(ne=n.R32UI),B===n.BYTE&&(ne=n.R8I),B===n.SHORT&&(ne=n.R16I),B===n.INT&&(ne=n.R32I)),y===n.RG&&(B===n.FLOAT&&(ne=n.RG32F),B===n.HALF_FLOAT&&(ne=n.RG16F),B===n.UNSIGNED_BYTE&&(ne=n.RG8)),y===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(ne=n.RG8UI),B===n.UNSIGNED_SHORT&&(ne=n.RG16UI),B===n.UNSIGNED_INT&&(ne=n.RG32UI),B===n.BYTE&&(ne=n.RG8I),B===n.SHORT&&(ne=n.RG16I),B===n.INT&&(ne=n.RG32I)),y===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),B===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),B===n.UNSIGNED_INT&&(ne=n.RGB32UI),B===n.BYTE&&(ne=n.RGB8I),B===n.SHORT&&(ne=n.RGB16I),B===n.INT&&(ne=n.RGB32I)),y===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),B===n.UNSIGNED_INT&&(ne=n.RGBA32UI),B===n.BYTE&&(ne=n.RGBA8I),B===n.SHORT&&(ne=n.RGBA16I),B===n.INT&&(ne=n.RGBA32I)),y===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),y===n.RGBA){let Ue=ue?jo:rt.getTransfer(ee);B===n.FLOAT&&(ne=n.RGBA32F),B===n.HALF_FLOAT&&(ne=n.RGBA16F),B===n.UNSIGNED_BYTE&&(ne=Ue===vt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(E,y){let B;return E?y===null||y===ws||y===po?B=n.DEPTH24_STENCIL8:y===Xn?B=n.DEPTH32F_STENCIL8:y===fo&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ws||y===po?B=n.DEPTH_COMPONENT24:y===Xn?B=n.DEPTH_COMPONENT32F:y===fo&&(B=n.DEPTH_COMPONENT16),B}function I(E,y){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==Kt&&E.minFilter!==sn?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function A(E){let y=E.target;y.removeEventListener("dispose",A),R(y),y.isVideoTexture&&u.delete(y)}function w(E){let y=E.target;y.removeEventListener("dispose",w),v(y)}function R(E){let y=i.get(E);if(y.__webglInit===void 0)return;let B=E.source,ee=f.get(B);if(ee){let ue=ee[y.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&M(E),Object.keys(ee).length===0&&f.delete(B)}i.remove(E)}function M(E){let y=i.get(E);n.deleteTexture(y.__webglTexture);let B=E.source,ee=f.get(B);delete ee[y.__cacheKey],o.memory.textures--}function v(E){let y=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(y.__webglFramebuffer[ee]))for(let ue=0;ue<y.__webglFramebuffer[ee].length;ue++)n.deleteFramebuffer(y.__webglFramebuffer[ee][ue]);else n.deleteFramebuffer(y.__webglFramebuffer[ee]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[ee])}else{if(Array.isArray(y.__webglFramebuffer))for(let ee=0;ee<y.__webglFramebuffer.length;ee++)n.deleteFramebuffer(y.__webglFramebuffer[ee]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ee=0;ee<y.__webglColorRenderbuffer.length;ee++)y.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[ee]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let B=E.textures;for(let ee=0,ue=B.length;ee<ue;ee++){let ne=i.get(B[ee]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),o.memory.textures--),i.remove(B[ee])}i.remove(E)}let D=0;function P(){D=0}function F(){let E=D;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),D+=1,E}function W(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function X(E,y){let B=i.get(E);if(E.isVideoTexture&&ae(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&B.__version!==E.version){let ee=E.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(B,E,y);return}}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+y)}function V(E,y){let B=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){z(B,E,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+y)}function se(E,y){let B=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){z(B,E,y);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+y)}function K(E,y){let B=i.get(E);if(E.version>0&&B.__version!==E.version){te(B,E,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+y)}let fe={[vi]:n.REPEAT,[_i]:n.CLAMP_TO_EDGE,[qr]:n.MIRRORED_REPEAT},ce={[Kt]:n.NEAREST,[Il]:n.NEAREST_MIPMAP_NEAREST,[ar]:n.NEAREST_MIPMAP_LINEAR,[sn]:n.LINEAR,[ho]:n.LINEAR_MIPMAP_NEAREST,[oi]:n.LINEAR_MIPMAP_LINEAR},Se={[Zm]:n.NEVER,[tg]:n.ALWAYS,[Jm]:n.LESS,[Pf]:n.LEQUAL,[jm]:n.EQUAL,[eg]:n.GEQUAL,[$m]:n.GREATER,[Qm]:n.NOTEQUAL};function Pe(E,y){if(y.type===Xn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===sn||y.magFilter===ho||y.magFilter===ar||y.magFilter===oi||y.minFilter===sn||y.minFilter===ho||y.minFilter===ar||y.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,fe[y.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,fe[y.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,fe[y.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,ce[y.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,ce[y.minFilter]),y.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Se[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Kt||y.minFilter!==ar&&y.minFilter!==oi||y.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Ye(E,y){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",A));let ee=y.source,ue=f.get(ee);ue===void 0&&(ue={},f.set(ee,ue));let ne=W(y);if(ne!==E.__cacheKey){ue[ne]===void 0&&(ue[ne]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),ue[ne].usedTimes++;let Ue=ue[E.__cacheKey];Ue!==void 0&&(ue[E.__cacheKey].usedTimes--,Ue.usedTimes===0&&M(y)),E.__cacheKey=ne,E.__webglTexture=ue[ne].texture}return B}function nt(E,y,B){return Math.floor(Math.floor(E/B)/y)}function G(E,y,B,ee){let ne=E.updateRanges;if(ne.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,B,ee,y.data);else{ne.sort((pe,Ee)=>pe.start-Ee.start);let Ue=0;for(let pe=1;pe<ne.length;pe++){let Ee=ne[Ue],We=ne[pe],Oe=Ee.start+Ee.count,Te=nt(We.start,y.width,4),$e=nt(Ee.start,y.width,4);We.start<=Oe+1&&Te===$e&&nt(We.start+We.count-1,y.width,4)===Te?Ee.count=Math.max(Ee.count,We.start+We.count-Ee.start):(++Ue,ne[Ue]=We)}ne.length=Ue+1;let ye=n.getParameter(n.UNPACK_ROW_LENGTH),Le=n.getParameter(n.UNPACK_SKIP_PIXELS),De=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let pe=0,Ee=ne.length;pe<Ee;pe++){let We=ne[pe],Oe=Math.floor(We.start/4),Te=Math.ceil(We.count/4),$e=Oe%y.width,U=Math.floor(Oe/y.width),_e=Te,ve=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,$e),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,$e,U,_e,ve,B,ee,y.data)}E.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ye),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),n.pixelStorei(n.UNPACK_SKIP_ROWS,De)}}function z(E,y,B){let ee=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ee=n.TEXTURE_3D);let ue=Ye(E,y),ne=y.source;t.bindTexture(ee,E.__webglTexture,n.TEXTURE0+B);let Ue=i.get(ne);if(ne.version!==Ue.__version||ue===!0){t.activeTexture(n.TEXTURE0+B);let ye=rt.getPrimaries(rt.workingColorSpace),Le=y.colorSpace===is?null:rt.getPrimaries(y.colorSpace),De=y.colorSpace===is||ye===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let pe=x(y.image,!1,s.maxTextureSize);pe=ke(y,pe);let Ee=r.convert(y.format,y.colorSpace),We=r.convert(y.type),Oe=b(y.internalFormat,Ee,We,y.colorSpace,y.isVideoTexture);Pe(ee,y);let Te,$e=y.mipmaps,U=y.isVideoTexture!==!0,_e=Ue.__version===void 0||ue===!0,ve=ne.dataReady,Re=I(y,pe);if(y.isDepthTexture)Oe=_(y.format===mo,y.type),_e&&(U?t.texStorage2D(n.TEXTURE_2D,1,Oe,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,Oe,pe.width,pe.height,0,Ee,We,null));else if(y.isDataTexture)if($e.length>0){U&&_e&&t.texStorage2D(n.TEXTURE_2D,Re,Oe,$e[0].width,$e[0].height);for(let me=0,oe=$e.length;me<oe;me++)Te=$e[me],U?ve&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Te.width,Te.height,Ee,We,Te.data):t.texImage2D(n.TEXTURE_2D,me,Oe,Te.width,Te.height,0,Ee,We,Te.data);y.generateMipmaps=!1}else U?(_e&&t.texStorage2D(n.TEXTURE_2D,Re,Oe,pe.width,pe.height),ve&&G(y,pe,Ee,We)):t.texImage2D(n.TEXTURE_2D,0,Oe,pe.width,pe.height,0,Ee,We,pe.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){U&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Oe,$e[0].width,$e[0].height,pe.depth);for(let me=0,oe=$e.length;me<oe;me++)if(Te=$e[me],y.format!==Mn)if(Ee!==null)if(U){if(ve)if(y.layerUpdates.size>0){let Ne=zf(Te.width,Te.height,y.format,y.type);for(let Je of y.layerUpdates){let Rt=Te.data.subarray(Je*Ne/Te.data.BYTES_PER_ELEMENT,(Je+1)*Ne/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,Je,Te.width,Te.height,1,Ee,Rt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,Te.width,Te.height,pe.depth,Ee,Te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,Oe,Te.width,Te.height,pe.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,Te.width,Te.height,pe.depth,Ee,We,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,Oe,Te.width,Te.height,pe.depth,0,Ee,We,Te.data)}else{U&&_e&&t.texStorage2D(n.TEXTURE_2D,Re,Oe,$e[0].width,$e[0].height);for(let me=0,oe=$e.length;me<oe;me++)Te=$e[me],y.format!==Mn?Ee!==null?U?ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,Te.width,Te.height,Ee,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,me,Oe,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ve&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Te.width,Te.height,Ee,We,Te.data):t.texImage2D(n.TEXTURE_2D,me,Oe,Te.width,Te.height,0,Ee,We,Te.data)}else if(y.isDataArrayTexture)if(U){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Oe,pe.width,pe.height,pe.depth),ve)if(y.layerUpdates.size>0){let me=zf(pe.width,pe.height,y.format,y.type);for(let oe of y.layerUpdates){let Ne=pe.data.subarray(oe*me/pe.data.BYTES_PER_ELEMENT,(oe+1)*me/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,pe.width,pe.height,1,Ee,We,Ne)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Ee,We,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Oe,pe.width,pe.height,pe.depth,0,Ee,We,pe.data);else if(y.isData3DTexture)U?(_e&&t.texStorage3D(n.TEXTURE_3D,Re,Oe,pe.width,pe.height,pe.depth),ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Ee,We,pe.data)):t.texImage3D(n.TEXTURE_3D,0,Oe,pe.width,pe.height,pe.depth,0,Ee,We,pe.data);else if(y.isFramebufferTexture){if(_e)if(U)t.texStorage2D(n.TEXTURE_2D,Re,Oe,pe.width,pe.height);else{let me=pe.width,oe=pe.height;for(let Ne=0;Ne<Re;Ne++)t.texImage2D(n.TEXTURE_2D,Ne,Oe,me,oe,0,Ee,We,null),me>>=1,oe>>=1}}else if($e.length>0){if(U&&_e){let me=ze($e[0]);t.texStorage2D(n.TEXTURE_2D,Re,Oe,me.width,me.height)}for(let me=0,oe=$e.length;me<oe;me++)Te=$e[me],U?ve&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Ee,We,Te):t.texImage2D(n.TEXTURE_2D,me,Oe,Ee,We,Te);y.generateMipmaps=!1}else if(U){if(_e){let me=ze(pe);t.texStorage2D(n.TEXTURE_2D,Re,Oe,me.width,me.height)}ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,We,pe)}else t.texImage2D(n.TEXTURE_2D,0,Oe,Ee,We,pe);g(y)&&m(ee),Ue.__version=ne.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function te(E,y,B){if(y.image.length!==6)return;let ee=Ye(E,y),ue=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+B);let ne=i.get(ue);if(ue.version!==ne.__version||ee===!0){t.activeTexture(n.TEXTURE0+B);let Ue=rt.getPrimaries(rt.workingColorSpace),ye=y.colorSpace===is?null:rt.getPrimaries(y.colorSpace),Le=y.colorSpace===is||Ue===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let De=y.isCompressedTexture||y.image[0].isCompressedTexture,pe=y.image[0]&&y.image[0].isDataTexture,Ee=[];for(let oe=0;oe<6;oe++)!De&&!pe?Ee[oe]=x(y.image[oe],!0,s.maxCubemapSize):Ee[oe]=pe?y.image[oe].image:y.image[oe],Ee[oe]=ke(y,Ee[oe]);let We=Ee[0],Oe=r.convert(y.format,y.colorSpace),Te=r.convert(y.type),$e=b(y.internalFormat,Oe,Te,y.colorSpace),U=y.isVideoTexture!==!0,_e=ne.__version===void 0||ee===!0,ve=ue.dataReady,Re=I(y,We);Pe(n.TEXTURE_CUBE_MAP,y);let me;if(De){U&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,$e,We.width,We.height);for(let oe=0;oe<6;oe++){me=Ee[oe].mipmaps;for(let Ne=0;Ne<me.length;Ne++){let Je=me[Ne];y.format!==Mn?Oe!==null?U?ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne,0,0,Je.width,Je.height,Oe,Je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne,$e,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne,0,0,Je.width,Je.height,Oe,Te,Je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne,$e,Je.width,Je.height,0,Oe,Te,Je.data)}}}else{if(me=y.mipmaps,U&&_e){me.length>0&&Re++;let oe=ze(Ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,$e,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(pe){U?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ee[oe].width,Ee[oe].height,Oe,Te,Ee[oe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,$e,Ee[oe].width,Ee[oe].height,0,Oe,Te,Ee[oe].data);for(let Ne=0;Ne<me.length;Ne++){let Rt=me[Ne].image[oe].image;U?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne+1,0,0,Rt.width,Rt.height,Oe,Te,Rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne+1,$e,Rt.width,Rt.height,0,Oe,Te,Rt.data)}}else{U?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Oe,Te,Ee[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,$e,Oe,Te,Ee[oe]);for(let Ne=0;Ne<me.length;Ne++){let Je=me[Ne];U?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne+1,0,0,Oe,Te,Je.image[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne+1,$e,Oe,Te,Je.image[oe])}}}g(y)&&m(n.TEXTURE_CUBE_MAP),ne.__version=ue.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function ie(E,y,B,ee,ue,ne){let Ue=r.convert(B.format,B.colorSpace),ye=r.convert(B.type),Le=b(B.internalFormat,Ue,ye,B.colorSpace),De=i.get(y),pe=i.get(B);if(pe.__renderTarget=y,!De.__hasExternalTextures){let Ee=Math.max(1,y.width>>ne),We=Math.max(1,y.height>>ne);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,ne,Le,Ee,We,y.depth,0,Ue,ye,null):t.texImage2D(ue,ne,Le,Ee,We,0,Ue,ye,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),q(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,ue,pe.__webglTexture,0,de(y)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,ue,pe.__webglTexture,ne),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Z(E,y,B){if(n.bindRenderbuffer(n.RENDERBUFFER,E),y.depthBuffer){let ee=y.depthTexture,ue=ee&&ee.isDepthTexture?ee.type:null,ne=_(y.stencilBuffer,ue),Ue=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=de(y);q(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye,ne,y.width,y.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,ne,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ne,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,E)}else{let ee=y.textures;for(let ue=0;ue<ee.length;ue++){let ne=ee[ue],Ue=r.convert(ne.format,ne.colorSpace),ye=r.convert(ne.type),Le=b(ne.internalFormat,Ue,ye,ne.colorSpace),De=de(y);B&&q(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,De,Le,y.width,y.height):q(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De,Le,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Le,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=i.get(y.depthTexture);ee.__renderTarget=y,(!ee.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),X(y.depthTexture,0);let ue=ee.__webglTexture,ne=de(y);if(y.depthTexture.format===Yr)q(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0);else if(y.depthTexture.format===mo)q(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Me(E){let y=i.get(E),B=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let ee=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ee){let ue=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ee.removeEventListener("dispose",ue)};ee.addEventListener("dispose",ue),y.__depthDisposeCallback=ue}y.__boundDepthTexture=ee}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let ee=E.texture.mipmaps;ee&&ee.length>0?he(y.__webglFramebuffer[0],E):he(y.__webglFramebuffer,E)}else if(B){y.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[ee]),y.__webglDepthbuffer[ee]===void 0)y.__webglDepthbuffer[ee]=n.createRenderbuffer(),Z(y.__webglDepthbuffer[ee],E,!1);else{let ue=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=y.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,ne)}}else{let ee=E.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Z(y.__webglDepthbuffer,E,!1);else{let ue=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,ne)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(E,y,B){let ee=i.get(E);y!==void 0&&ie(ee.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Me(E)}function C(E){let y=E.texture,B=i.get(E),ee=i.get(y);E.addEventListener("dispose",w);let ue=E.textures,ne=E.isWebGLCubeRenderTarget===!0,Ue=ue.length>1;if(Ue||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=y.version,o.memory.textures++),ne){B.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer[ye]=[];for(let Le=0;Le<y.mipmaps.length;Le++)B.__webglFramebuffer[ye][Le]=n.createFramebuffer()}else B.__webglFramebuffer[ye]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer=[];for(let ye=0;ye<y.mipmaps.length;ye++)B.__webglFramebuffer[ye]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let ye=0,Le=ue.length;ye<Le;ye++){let De=i.get(ue[ye]);De.__webglTexture===void 0&&(De.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&q(E)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ye=0;ye<ue.length;ye++){let Le=ue[ye];B.__webglColorRenderbuffer[ye]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[ye]);let De=r.convert(Le.format,Le.colorSpace),pe=r.convert(Le.type),Ee=b(Le.internalFormat,De,pe,Le.colorSpace,E.isXRRenderTarget===!0),We=de(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,We,Ee,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,B.__webglColorRenderbuffer[ye])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Z(B.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ne){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),Pe(n.TEXTURE_CUBE_MAP,y);for(let ye=0;ye<6;ye++)if(y.mipmaps&&y.mipmaps.length>0)for(let Le=0;Le<y.mipmaps.length;Le++)ie(B.__webglFramebuffer[ye][Le],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Le);else ie(B.__webglFramebuffer[ye],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);g(y)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let ye=0,Le=ue.length;ye<Le;ye++){let De=ue[ye],pe=i.get(De),Ee=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Ee=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,pe.__webglTexture),Pe(Ee,De),ie(B.__webglFramebuffer,E,De,n.COLOR_ATTACHMENT0+ye,Ee,0),g(De)&&m(Ee)}t.unbindTexture()}else{let ye=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ye=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ye,ee.__webglTexture),Pe(ye,y),y.mipmaps&&y.mipmaps.length>0)for(let Le=0;Le<y.mipmaps.length;Le++)ie(B.__webglFramebuffer[Le],E,y,n.COLOR_ATTACHMENT0,ye,Le);else ie(B.__webglFramebuffer,E,y,n.COLOR_ATTACHMENT0,ye,0);g(y)&&m(ye),t.unbindTexture()}E.depthBuffer&&Me(E)}function $(E){let y=E.textures;for(let B=0,ee=y.length;B<ee;B++){let ue=y[B];if(g(ue)){let ne=T(E),Ue=i.get(ue).__webglTexture;t.bindTexture(ne,Ue),m(ne),t.unbindTexture()}}}let H=[],Y=[];function Q(E){if(E.samples>0){if(q(E)===!1){let y=E.textures,B=E.width,ee=E.height,ue=n.COLOR_BUFFER_BIT,ne=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(E),ye=y.length>1;if(ye)for(let De=0;De<y.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let Le=E.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let De=0;De<y.length;De++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),ye){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[De]);let pe=i.get(y[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pe,0)}n.blitFramebuffer(0,0,B,ee,0,0,B,ee,ue,n.NEAREST),c===!0&&(H.length=0,Y.length=0,H.push(n.COLOR_ATTACHMENT0+De),E.depthBuffer&&E.resolveDepthBuffer===!1&&(H.push(ne),Y.push(ne),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Y)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,H))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ye)for(let De=0;De<y.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[De]);let pe=i.get(y[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function de(E){return Math.min(s.maxSamples,E.samples)}function q(E){let y=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ae(E){let y=o.render.frame;u.get(E)!==y&&(u.set(E,y),E.update())}function ke(E,y){let B=E.colorSpace,ee=E.format,ue=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==rn&&B!==is&&(rt.getTransfer(B)===vt?(ee!==Mn||ue!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),y}function ze(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=P,this.setTexture2D=X,this.setTexture2DArray=V,this.setTexture3D=se,this.setTextureCube=K,this.rebindTextures=Ae,this.setupRenderTarget=C,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=q}function ow(n,e){function t(i,s=is){let r,o=rt.getTransfer(s);if(i===ai)return n.UNSIGNED_BYTE;if(i===Ll)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Dl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===wf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ef)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Sf)return n.BYTE;if(i===Tf)return n.SHORT;if(i===fo)return n.UNSIGNED_SHORT;if(i===Pl)return n.INT;if(i===ws)return n.UNSIGNED_INT;if(i===Xn)return n.FLOAT;if(i===Es)return n.HALF_FLOAT;if(i===Af)return n.ALPHA;if(i===Cf)return n.RGB;if(i===Mn)return n.RGBA;if(i===Yr)return n.DEPTH_COMPONENT;if(i===mo)return n.DEPTH_STENCIL;if(i===Nl)return n.RED;if(i===Ul)return n.RED_INTEGER;if(i===Rf)return n.RG;if(i===Fl)return n.RG_INTEGER;if(i===Ol)return n.RGBA_INTEGER;if(i===Ua||i===Fa||i===Oa||i===Ba)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bl||i===kl||i===zl||i===Vl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hl||i===Gl||i===Wl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Hl||i===Gl)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xl||i===ql||i===Yl||i===Kl||i===Zl||i===Jl||i===jl||i===$l||i===Ql||i===eu||i===tu||i===nu||i===iu||i===su)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ql)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$l)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ql)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===eu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===iu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===su)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ru||i===ou||i===au)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ru)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ou)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===au)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cu||i===lu||i===uu||i===hu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===cu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===lu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===po?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var aw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cw=`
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

}`,Qf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new hn({vertexShader:aw,fragmentShader:cw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ed=class extends Zi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Qf,m={},T=t.getContextAttributes(),b=null,_=null,I=[],A=[],w=new ge,R=null,M=new Ht;M.viewport=new ht;let v=new Ht;v.viewport=new ht;let D=[M,v],P=new yl,F=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let te=I[z];return te===void 0&&(te=new jr,I[z]=te),te.getTargetRaySpace()},this.getControllerGrip=function(z){let te=I[z];return te===void 0&&(te=new jr,I[z]=te),te.getGripSpace()},this.getHand=function(z){let te=I[z];return te===void 0&&(te=new jr,I[z]=te),te.getHandSpace()};function X(z){let te=A.indexOf(z.inputSource);if(te===-1)return;let ie=I[te];ie!==void 0&&(ie.update(z.inputSource,z.frame,l||o),ie.dispatchEvent({type:z.type,data:z.inputSource}))}function V(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",se);for(let z=0;z<I.length;z++){let te=A[z];te!==null&&(A[z]=null,I[z].disconnect(te))}F=null,W=null,g.reset();for(let z in m)delete m[z];e.setRenderTarget(b),d=null,f=null,h=null,s=null,_=null,G.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",V),s.addEventListener("inputsourceschange",se),T.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,Z=null,he=null;T.depth&&(he=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=T.stencil?mo:Yr,Z=T.stencil?po:ws);let Me={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Me),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Mi(f.textureWidth,f.textureHeight,{format:Mn,type:ai,depthTexture:new da(f.textureWidth,f.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ie={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Mi(d.framebufferWidth,d.framebufferHeight,{format:Mn,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),G.setContext(s),G.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function se(z){for(let te=0;te<z.removed.length;te++){let ie=z.removed[te],Z=A.indexOf(ie);Z>=0&&(A[Z]=null,I[Z].disconnect(ie))}for(let te=0;te<z.added.length;te++){let ie=z.added[te],Z=A.indexOf(ie);if(Z===-1){for(let Me=0;Me<I.length;Me++)if(Me>=A.length){A.push(ie),Z=Me;break}else if(A[Me]===null){A[Me]=ie,Z=Me;break}if(Z===-1)break}let he=I[Z];he&&he.connect(ie)}}let K=new L,fe=new L;function ce(z,te,ie){K.setFromMatrixPosition(te.matrixWorld),fe.setFromMatrixPosition(ie.matrixWorld);let Z=K.distanceTo(fe),he=te.projectionMatrix.elements,Me=ie.projectionMatrix.elements,Ae=he[14]/(he[10]-1),C=he[14]/(he[10]+1),$=(he[9]+1)/he[5],H=(he[9]-1)/he[5],Y=(he[8]-1)/he[0],Q=(Me[8]+1)/Me[0],de=Ae*Y,q=Ae*Q,ae=Z/(-Y+Q),ke=ae*-Y;if(te.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(ke),z.translateZ(ae),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),he[10]===-1)z.projectionMatrix.copy(te.projectionMatrix),z.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let ze=Ae+ae,E=C+ae,y=de-ke,B=q+(Z-ke),ee=$*C/E*ze,ue=H*C/E*ze;z.projectionMatrix.makePerspective(y,B,ee,ue,ze,E),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function Se(z,te){te===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(te.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let te=z.near,ie=z.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(ie=g.depthFar)),P.near=v.near=M.near=te,P.far=v.far=M.far=ie,(F!==P.near||W!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,W=P.far),P.layers.mask=z.layers.mask|6,M.layers.mask=P.layers.mask&3,v.layers.mask=P.layers.mask&5;let Z=z.parent,he=P.cameras;Se(P,Z);for(let Me=0;Me<he.length;Me++)Se(he[Me],Z);he.length===2?ce(P,M,v):P.projectionMatrix.copy(M.projectionMatrix),Pe(z,P,Z)};function Pe(z,te,ie){ie===null?z.matrix.copy(te.matrixWorld):(z.matrix.copy(ie.matrixWorld),z.matrix.invert(),z.matrix.multiply(te.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(te.projectionMatrix),z.projectionMatrixInverse.copy(te.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Zs*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(z){c=z,f!==null&&(f.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(z){return m[z]};let Ye=null;function nt(z,te){if(u=te.getViewerPose(l||o),p=te,u!==null){let ie=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Z=!1;ie.length!==P.cameras.length&&(P.cameras.length=0,Z=!0);for(let C=0;C<ie.length;C++){let $=ie[C],H=null;if(d!==null)H=d.getViewport($);else{let Q=h.getViewSubImage(f,$);H=Q.viewport,C===0&&(e.setRenderTargetTextures(_,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(_))}let Y=D[C];Y===void 0&&(Y=new Ht,Y.layers.enable(C),Y.viewport=new ht,D[C]=Y),Y.matrix.fromArray($.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray($.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(H.x,H.y,H.width,H.height),C===0&&(P.matrix.copy(Y.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Z===!0&&P.cameras.push(Y)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let C=h.getDepthInformation(ie[0]);C&&C.isValid&&C.texture&&g.init(C,s.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let C=0;C<ie.length;C++){let $=ie[C].camera;if($){let H=m[$];H||(H=new pa,m[$]=H);let Y=h.getCameraImage($);H.sourceTexture=Y}}}}for(let ie=0;ie<I.length;ie++){let Z=A[ie],he=I[ie];Z!==null&&he!==void 0&&he.update(Z,te,l||o)}Ye&&Ye(z,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),p=null}let G=new Ng;G.setAnimationLoop(nt),this.setAnimationLoop=function(z){Ye=z},this.dispose=function(){}}},hr=new en,lw=new Ke;function uw(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Ff(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,T,b,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,T,b):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===on&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===on&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let T=e.get(m),b=T.envMap,_=T.envMapRotation;b&&(g.envMap.value=b,hr.copy(_),hr.x*=-1,hr.y*=-1,hr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),g.envMapRotation.value.setFromMatrix4(lw.makeRotationFromEuler(hr)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,T,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*T,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,T){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===on&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let T=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function hw(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,b){let _=b.program;i.uniformBlockBinding(T,_)}function l(T,b){let _=s[T.id];_===void 0&&(p(T),_=u(T),s[T.id]=_,T.addEventListener("dispose",g));let I=b.program;i.updateUBOMapping(T,I);let A=e.render.frame;r[T.id]!==A&&(f(T),r[T.id]=A)}function u(T){let b=h();T.__bindingPointIndex=b;let _=n.createBuffer(),I=T.__size,A=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,I,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,_),_}function h(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let b=s[T.id],_=T.uniforms,I=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let A=0,w=_.length;A<w;A++){let R=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,v=R.length;M<v;M++){let D=R[M];if(d(D,A,M,I)===!0){let P=D.__offset,F=Array.isArray(D.value)?D.value:[D.value],W=0;for(let X=0;X<F.length;X++){let V=F[X],se=x(V);typeof V=="number"||typeof V=="boolean"?(D.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,P+W,D.__data)):V.isMatrix3?(D.__data[0]=V.elements[0],D.__data[1]=V.elements[1],D.__data[2]=V.elements[2],D.__data[3]=0,D.__data[4]=V.elements[3],D.__data[5]=V.elements[4],D.__data[6]=V.elements[5],D.__data[7]=0,D.__data[8]=V.elements[6],D.__data[9]=V.elements[7],D.__data[10]=V.elements[8],D.__data[11]=0):(V.toArray(D.__data,W),W+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(T,b,_,I){let A=T.value,w=b+"_"+_;if(I[w]===void 0)return typeof A=="number"||typeof A=="boolean"?I[w]=A:I[w]=A.clone(),!0;{let R=I[w];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return I[w]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function p(T){let b=T.uniforms,_=0,I=16;for(let w=0,R=b.length;w<R;w++){let M=Array.isArray(b[w])?b[w]:[b[w]];for(let v=0,D=M.length;v<D;v++){let P=M[v],F=Array.isArray(P.value)?P.value:[P.value];for(let W=0,X=F.length;W<X;W++){let V=F[W],se=x(V),K=_%I,fe=K%se.boundary,ce=K+fe;_+=fe,ce!==0&&I-ce<se.storage&&(_+=I-ce),P.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=se.storage}}}let A=_%I;return A>0&&(_+=I-A),T.__size=_,T.__cache={},this}function x(T){let b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function g(T){let b=T.target;b.removeEventListener("dispose",g);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let T in s)n.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var xu=class{constructor(e={}){let{canvas:t=ng(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,T=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,I=!1;this._outputColorSpace=Dt;let A=0,w=0,R=null,M=-1,v=null,D=new ht,P=new ht,F=null,W=new Be(0),X=0,V=t.width,se=t.height,K=1,fe=null,ce=null,Se=new ht(0,0,V,se),Pe=new ht(0,0,V,se),Ye=!1,nt=new no,G=!1,z=!1,te=new Ke,ie=new L,Z=new ht,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ae(){return R===null?K:1}let C=i;function $(S,O){return t.getContext(S,O)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",me,!1),C===null){let O="webgl2";if(C=$(O,S),C===null)throw $(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let H,Y,Q,de,q,ae,ke,ze,E,y,B,ee,ue,ne,Ue,ye,Le,De,pe,Ee,We,Oe,Te,$e;function U(){H=new RS(C),H.init(),Oe=new ow(C,H),Y=new bS(C,H,e,Oe),Q=new sw(C,H),Y.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),de=new LS(C),q=new XT,ae=new rw(C,H,Q,q,Y,Oe,de),ke=new TS(_),ze=new CS(_),E=new Bv(C),Te=new vS(C,E),y=new IS(C,E,de,Te),B=new NS(C,y,E,de),pe=new DS(C,Y,ae),ye=new SS(q),ee=new WT(_,ke,ze,H,Y,Te,ye),ue=new uw(_,q),ne=new YT,Ue=new QT(H),De=new yS(_,ke,ze,Q,B,d,c),Le=new nw(_,B,Y),$e=new hw(C,de,Y,Q),Ee=new MS(C,H,de),We=new PS(C,H,de),de.programs=ee.programs,_.capabilities=Y,_.extensions=H,_.properties=q,_.renderLists=ne,_.shadowMap=Le,_.state=Q,_.info=de}U();let _e=new ed(_,C);this.xr=_e,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let S=H.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=H.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(S){S!==void 0&&(K=S,this.setSize(V,se,!1))},this.getSize=function(S){return S.set(V,se)},this.setSize=function(S,O,J=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=S,se=O,t.width=Math.floor(S*K),t.height=Math.floor(O*K),J===!0&&(t.style.width=S+"px",t.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(V*K,se*K).floor()},this.setDrawingBufferSize=function(S,O,J){V=S,se=O,K=J,t.width=Math.floor(S*J),t.height=Math.floor(O*J),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(D)},this.getViewport=function(S){return S.copy(Se)},this.setViewport=function(S,O,J,j){S.isVector4?Se.set(S.x,S.y,S.z,S.w):Se.set(S,O,J,j),Q.viewport(D.copy(Se).multiplyScalar(K).round())},this.getScissor=function(S){return S.copy(Pe)},this.setScissor=function(S,O,J,j){S.isVector4?Pe.set(S.x,S.y,S.z,S.w):Pe.set(S,O,J,j),Q.scissor(P.copy(Pe).multiplyScalar(K).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(S){Q.setScissorTest(Ye=S)},this.setOpaqueSort=function(S){fe=S},this.setTransparentSort=function(S){ce=S},this.getClearColor=function(S){return S.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,J=!0){let j=0;if(S){let k=!1;if(R!==null){let xe=R.texture.format;k=xe===Ol||xe===Fl||xe===Ul}if(k){let xe=R.texture.type,we=xe===ai||xe===ws||xe===fo||xe===po||xe===Ll||xe===Dl,Ie=De.getClearColor(),Ce=De.getClearAlpha(),Ge=Ie.r,qe=Ie.g,Ve=Ie.b;we?(p[0]=Ge,p[1]=qe,p[2]=Ve,p[3]=Ce,C.clearBufferuiv(C.COLOR,0,p)):(x[0]=Ge,x[1]=qe,x[2]=Ve,x[3]=Ce,C.clearBufferiv(C.COLOR,0,x))}else j|=C.COLOR_BUFFER_BIT}O&&(j|=C.DEPTH_BUFFER_BIT),J&&(j|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",me,!1),De.dispose(),ne.dispose(),Ue.dispose(),q.dispose(),ke.dispose(),ze.dispose(),B.dispose(),Te.dispose(),$e.dispose(),ee.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",gi),_e.removeEventListener("sessionend",S0),Os.stop()};function ve(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let S=de.autoReset,O=Le.enabled,J=Le.autoUpdate,j=Le.needsUpdate,k=Le.type;U(),de.autoReset=S,Le.enabled=O,Le.autoUpdate=J,Le.needsUpdate=j,Le.type=k}function me(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function oe(S){let O=S.target;O.removeEventListener("dispose",oe),Ne(O)}function Ne(S){Je(S),q.remove(S)}function Je(S){let O=q.get(S).programs;O!==void 0&&(O.forEach(function(J){ee.releaseProgram(J)}),S.isShaderMaterial&&ee.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,J,j,k,xe){O===null&&(O=he);let we=k.isMesh&&k.matrixWorld.determinant()<0,Ie=ny(S,O,J,j,k);Q.setMaterial(j,we);let Ce=J.index,Ge=1;if(j.wireframe===!0){if(Ce=y.getWireframeAttribute(J),Ce===void 0)return;Ge=2}let qe=J.drawRange,Ve=J.attributes.position,st=qe.start*Ge,bt=(qe.start+qe.count)*Ge;xe!==null&&(st=Math.max(st,xe.start*Ge),bt=Math.min(bt,(xe.start+xe.count)*Ge)),Ce!==null?(st=Math.max(st,0),bt=Math.min(bt,Ce.count)):Ve!=null&&(st=Math.max(st,0),bt=Math.min(bt,Ve.count));let kt=bt-st;if(kt<0||kt===1/0)return;Te.setup(k,j,Ie,J,Ce);let Pt,wt=Ee;if(Ce!==null&&(Pt=E.get(Ce),wt=We,wt.setIndex(Pt)),k.isMesh)j.wireframe===!0?(Q.setLineWidth(j.wireframeLinewidth*Ae()),wt.setMode(C.LINES)):wt.setMode(C.TRIANGLES);else if(k.isLine){let He=j.linewidth;He===void 0&&(He=1),Q.setLineWidth(He*Ae()),k.isLineSegments?wt.setMode(C.LINES):k.isLineLoop?wt.setMode(C.LINE_LOOP):wt.setMode(C.LINE_STRIP)}else k.isPoints?wt.setMode(C.POINTS):k.isSprite&&wt.setMode(C.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Zr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(H.get("WEBGL_multi_draw"))wt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let He=k._multiDrawStarts,Ft=k._multiDrawCounts,ut=k._multiDrawCount,In=Ce?E.get(Ce).bytesPerElement:1,Rr=q.get(j).currentProgram.getUniforms();for(let Pn=0;Pn<ut;Pn++)Rr.setValue(C,"_gl_DrawID",Pn),wt.render(He[Pn]/In,Ft[Pn])}else if(k.isInstancedMesh)wt.renderInstances(st,kt,k.count);else if(J.isInstancedBufferGeometry){let He=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ft=Math.min(J.instanceCount,He);wt.renderInstances(st,kt,Ft)}else wt.render(st,kt)};function Rt(S,O,J){S.transparent===!0&&S.side===tn&&S.forceSinglePass===!1?(S.side=on,S.needsUpdate=!0,xc(S,O,J),S.side=ri,S.needsUpdate=!0,xc(S,O,J),S.side=tn):xc(S,O,J)}this.compile=function(S,O,J=null){J===null&&(J=S),m=Ue.get(J),m.init(O),b.push(m),J.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),S!==J&&S.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();let j=new Set;return S.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let xe=k.material;if(xe)if(Array.isArray(xe))for(let we=0;we<xe.length;we++){let Ie=xe[we];Rt(Ie,J,k),j.add(Ie)}else Rt(xe,J,k),j.add(xe)}),m=b.pop(),j},this.compileAsync=function(S,O,J=null){let j=this.compile(S,O,J);return new Promise(k=>{function xe(){if(j.forEach(function(we){q.get(we).currentProgram.isReady()&&j.delete(we)}),j.size===0){k(S);return}setTimeout(xe,10)}H.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let pt=null;function ki(S){pt&&pt(S)}function gi(){Os.stop()}function S0(){Os.start()}let Os=new Ng;Os.setAnimationLoop(ki),typeof self<"u"&&Os.setContext(self),this.setAnimationLoop=function(S){pt=S,_e.setAnimationLoop(S),S===null?Os.stop():Os.start()},_e.addEventListener("sessionstart",gi),_e.addEventListener("sessionend",S0),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(O),O=_e.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,O,R),m=Ue.get(S,b.length),m.init(O),b.push(m),te.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),nt.setFromProjectionMatrix(te,si,O.reversedDepth),z=this.localClippingEnabled,G=ye.init(this.clippingPlanes,z),g=ne.get(S,T.length),g.init(),T.push(g),_e.enabled===!0&&_e.isPresenting===!0){let xe=_.xr.getDepthSensingMesh();xe!==null&&Th(xe,O,-1/0,_.sortObjects)}Th(S,O,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(fe,ce),Me=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Me&&De.addToRenderList(g,S),this.info.render.frame++,G===!0&&ye.beginShadows();let J=m.state.shadowsArray;Le.render(J,S,O),G===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,k=g.transmissive;if(m.setupLights(),O.isArrayCamera){let xe=O.cameras;if(k.length>0)for(let we=0,Ie=xe.length;we<Ie;we++){let Ce=xe[we];w0(j,k,S,Ce)}Me&&De.render(S);for(let we=0,Ie=xe.length;we<Ie;we++){let Ce=xe[we];T0(g,S,Ce,Ce.viewport)}}else k.length>0&&w0(j,k,S,O),Me&&De.render(S),T0(g,S,O);R!==null&&w===0&&(ae.updateMultisampleRenderTarget(R),ae.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(_,S,O),Te.resetDefaultState(),M=-1,v=null,b.pop(),b.length>0?(m=b[b.length-1],G===!0&&ye.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,T.pop(),T.length>0?g=T[T.length-1]:g=null};function Th(S,O,J,j){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)J=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||nt.intersectsSprite(S)){j&&Z.setFromMatrixPosition(S.matrixWorld).applyMatrix4(te);let we=B.update(S),Ie=S.material;Ie.visible&&g.push(S,we,Ie,J,Z.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||nt.intersectsObject(S))){let we=B.update(S),Ie=S.material;if(j&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Z.copy(S.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Z.copy(we.boundingSphere.center)),Z.applyMatrix4(S.matrixWorld).applyMatrix4(te)),Array.isArray(Ie)){let Ce=we.groups;for(let Ge=0,qe=Ce.length;Ge<qe;Ge++){let Ve=Ce[Ge],st=Ie[Ve.materialIndex];st&&st.visible&&g.push(S,we,st,J,Z.z,Ve)}}else Ie.visible&&g.push(S,we,Ie,J,Z.z,null)}}let xe=S.children;for(let we=0,Ie=xe.length;we<Ie;we++)Th(xe[we],O,J,j)}function T0(S,O,J,j){let k=S.opaque,xe=S.transmissive,we=S.transparent;m.setupLightsView(J),G===!0&&ye.setGlobalState(_.clippingPlanes,J),j&&Q.viewport(D.copy(j)),k.length>0&&gc(k,O,J),xe.length>0&&gc(xe,O,J),we.length>0&&gc(we,O,J),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function w0(S,O,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new Mi(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float")?Es:ai,minFilter:oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));let xe=m.state.transmissionRenderTarget[j.id],we=j.viewport||D;xe.setSize(we.z*_.transmissionResolutionScale,we.w*_.transmissionResolutionScale);let Ie=_.getRenderTarget(),Ce=_.getActiveCubeFace(),Ge=_.getActiveMipmapLevel();_.setRenderTarget(xe),_.getClearColor(W),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),Me&&De.render(J);let qe=_.toneMapping;_.toneMapping=ns;let Ve=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),G===!0&&ye.setGlobalState(_.clippingPlanes,j),gc(S,J,j),ae.updateMultisampleRenderTarget(xe),ae.updateRenderTargetMipmap(xe),H.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let bt=0,kt=O.length;bt<kt;bt++){let Pt=O[bt],wt=Pt.object,He=Pt.geometry,Ft=Pt.material,ut=Pt.group;if(Ft.side===tn&&wt.layers.test(j.layers)){let In=Ft.side;Ft.side=on,Ft.needsUpdate=!0,E0(wt,J,j,He,Ft,ut),Ft.side=In,Ft.needsUpdate=!0,st=!0}}st===!0&&(ae.updateMultisampleRenderTarget(xe),ae.updateRenderTargetMipmap(xe))}_.setRenderTarget(Ie,Ce,Ge),_.setClearColor(W,X),Ve!==void 0&&(j.viewport=Ve),_.toneMapping=qe}function gc(S,O,J){let j=O.isScene===!0?O.overrideMaterial:null;for(let k=0,xe=S.length;k<xe;k++){let we=S[k],Ie=we.object,Ce=we.geometry,Ge=we.group,qe=we.material;qe.allowOverride===!0&&j!==null&&(qe=j),Ie.layers.test(J.layers)&&E0(Ie,O,J,Ce,qe,Ge)}}function E0(S,O,J,j,k,xe){S.onBeforeRender(_,O,J,j,k,xe),S.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(_,O,J,j,S,xe),k.transparent===!0&&k.side===tn&&k.forceSinglePass===!1?(k.side=on,k.needsUpdate=!0,_.renderBufferDirect(J,O,j,k,S,xe),k.side=ri,k.needsUpdate=!0,_.renderBufferDirect(J,O,j,k,S,xe),k.side=tn):_.renderBufferDirect(J,O,j,k,S,xe),S.onAfterRender(_,O,J,j,k,xe)}function xc(S,O,J){O.isScene!==!0&&(O=he);let j=q.get(S),k=m.state.lights,xe=m.state.shadowsArray,we=k.state.version,Ie=ee.getParameters(S,k.state,xe,O,J),Ce=ee.getProgramCacheKey(Ie),Ge=j.programs;j.environment=S.isMeshStandardMaterial?O.environment:null,j.fog=O.fog,j.envMap=(S.isMeshStandardMaterial?ze:ke).get(S.envMap||j.environment),j.envMapRotation=j.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Ge===void 0&&(S.addEventListener("dispose",oe),Ge=new Map,j.programs=Ge);let qe=Ge.get(Ce);if(qe!==void 0){if(j.currentProgram===qe&&j.lightsStateVersion===we)return C0(S,Ie),qe}else Ie.uniforms=ee.getUniforms(S),S.onBeforeCompile(Ie,_),qe=ee.acquireProgram(Ie,Ce),Ge.set(Ce,qe),j.uniforms=Ie.uniforms;let Ve=j.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ve.clippingPlanes=ye.uniform),C0(S,Ie),j.needsLights=sy(S),j.lightsStateVersion=we,j.needsLights&&(Ve.ambientLightColor.value=k.state.ambient,Ve.lightProbe.value=k.state.probe,Ve.directionalLights.value=k.state.directional,Ve.directionalLightShadows.value=k.state.directionalShadow,Ve.spotLights.value=k.state.spot,Ve.spotLightShadows.value=k.state.spotShadow,Ve.rectAreaLights.value=k.state.rectArea,Ve.ltc_1.value=k.state.rectAreaLTC1,Ve.ltc_2.value=k.state.rectAreaLTC2,Ve.pointLights.value=k.state.point,Ve.pointLightShadows.value=k.state.pointShadow,Ve.hemisphereLights.value=k.state.hemi,Ve.directionalShadowMap.value=k.state.directionalShadowMap,Ve.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ve.spotShadowMap.value=k.state.spotShadowMap,Ve.spotLightMatrix.value=k.state.spotLightMatrix,Ve.spotLightMap.value=k.state.spotLightMap,Ve.pointShadowMap.value=k.state.pointShadowMap,Ve.pointShadowMatrix.value=k.state.pointShadowMatrix),j.currentProgram=qe,j.uniformsList=null,qe}function A0(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=yo.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function C0(S,O){let J=q.get(S);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function ny(S,O,J,j,k){O.isScene!==!0&&(O=he),ae.resetTextureUnits();let xe=O.fog,we=j.isMeshStandardMaterial?O.environment:null,Ie=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:rn,Ce=(j.isMeshStandardMaterial?ze:ke).get(j.envMap||we),Ge=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,qe=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ve=!!J.morphAttributes.position,st=!!J.morphAttributes.normal,bt=!!J.morphAttributes.color,kt=ns;j.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(kt=_.toneMapping);let Pt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,wt=Pt!==void 0?Pt.length:0,He=q.get(j),Ft=m.state.lights;if(G===!0&&(z===!0||S!==v)){let _n=S===v&&j.id===M;ye.setState(j,S,_n)}let ut=!1;j.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Ft.state.version||He.outputColorSpace!==Ie||k.isBatchedMesh&&He.batching===!1||!k.isBatchedMesh&&He.batching===!0||k.isBatchedMesh&&He.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&He.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&He.instancing===!1||!k.isInstancedMesh&&He.instancing===!0||k.isSkinnedMesh&&He.skinning===!1||!k.isSkinnedMesh&&He.skinning===!0||k.isInstancedMesh&&He.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&He.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&He.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&He.instancingMorph===!1&&k.morphTexture!==null||He.envMap!==Ce||j.fog===!0&&He.fog!==xe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ye.numPlanes||He.numIntersection!==ye.numIntersection)||He.vertexAlphas!==Ge||He.vertexTangents!==qe||He.morphTargets!==Ve||He.morphNormals!==st||He.morphColors!==bt||He.toneMapping!==kt||He.morphTargetsCount!==wt)&&(ut=!0):(ut=!0,He.__version=j.version);let In=He.currentProgram;ut===!0&&(In=xc(j,O,k));let Rr=!1,Pn=!1,Bo=!1,Ot=In.getUniforms(),Vn=He.uniforms;if(Q.useProgram(In.program)&&(Rr=!0,Pn=!0,Bo=!0),j.id!==M&&(M=j.id,Pn=!0),Rr||v!==S){Q.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Ot.setValue(C,"projectionMatrix",S.projectionMatrix),Ot.setValue(C,"viewMatrix",S.matrixWorldInverse);let Tn=Ot.map.cameraPosition;Tn!==void 0&&Tn.setValue(C,ie.setFromMatrixPosition(S.matrixWorld)),Y.logarithmicDepthBuffer&&Ot.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ot.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),v!==S&&(v=S,Pn=!0,Bo=!0)}if(k.isSkinnedMesh){Ot.setOptional(C,k,"bindMatrix"),Ot.setOptional(C,k,"bindMatrixInverse");let _n=k.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Ot.setValue(C,"boneTexture",_n.boneTexture,ae))}k.isBatchedMesh&&(Ot.setOptional(C,k,"batchingTexture"),Ot.setValue(C,"batchingTexture",k._matricesTexture,ae),Ot.setOptional(C,k,"batchingIdTexture"),Ot.setValue(C,"batchingIdTexture",k._indirectTexture,ae),Ot.setOptional(C,k,"batchingColorTexture"),k._colorsTexture!==null&&Ot.setValue(C,"batchingColorTexture",k._colorsTexture,ae));let Hn=J.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&pe.update(k,J,In),(Pn||He.receiveShadow!==k.receiveShadow)&&(He.receiveShadow=k.receiveShadow,Ot.setValue(C,"receiveShadow",k.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Vn.envMap.value=Ce,Vn.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&O.environment!==null&&(Vn.envMapIntensity.value=O.environmentIntensity),Pn&&(Ot.setValue(C,"toneMappingExposure",_.toneMappingExposure),He.needsLights&&iy(Vn,Bo),xe&&j.fog===!0&&ue.refreshFogUniforms(Vn,xe),ue.refreshMaterialUniforms(Vn,j,K,se,m.state.transmissionRenderTarget[S.id]),yo.upload(C,A0(He),Vn,ae)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(yo.upload(C,A0(He),Vn,ae),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ot.setValue(C,"center",k.center),Ot.setValue(C,"modelViewMatrix",k.modelViewMatrix),Ot.setValue(C,"normalMatrix",k.normalMatrix),Ot.setValue(C,"modelMatrix",k.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let _n=j.uniformsGroups;for(let Tn=0,wh=_n.length;Tn<wh;Tn++){let Bs=_n[Tn];$e.update(Bs,In),$e.bind(Bs,In)}}return In}function iy(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function sy(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,O,J){let j=q.get(S);j.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),q.get(S.texture).__webglTexture=O,q.get(S.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:J,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){let J=q.get(S);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0};let ry=C.createFramebuffer();this.setRenderTarget=function(S,O=0,J=0){R=S,A=O,w=J;let j=!0,k=null,xe=!1,we=!1;if(S){let Ce=q.get(S);if(Ce.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(C.FRAMEBUFFER,null),j=!1;else if(Ce.__webglFramebuffer===void 0)ae.setupRenderTarget(S);else if(Ce.__hasExternalTextures)ae.rebindTextures(S,q.get(S.texture).__webglTexture,q.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ve=S.depthTexture;if(Ce.__boundDepthTexture!==Ve){if(Ve!==null&&q.has(Ve)&&(S.width!==Ve.image.width||S.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(S)}}let Ge=S.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(we=!0);let qe=q.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(qe[O])?k=qe[O][J]:k=qe[O],xe=!0):S.samples>0&&ae.useMultisampledRTT(S)===!1?k=q.get(S).__webglMultisampledFramebuffer:Array.isArray(qe)?k=qe[J]:k=qe,D.copy(S.viewport),P.copy(S.scissor),F=S.scissorTest}else D.copy(Se).multiplyScalar(K).floor(),P.copy(Pe).multiplyScalar(K).floor(),F=Ye;if(J!==0&&(k=ry),Q.bindFramebuffer(C.FRAMEBUFFER,k)&&j&&Q.drawBuffers(S,k),Q.viewport(D),Q.scissor(P),Q.setScissorTest(F),xe){let Ce=q.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ce.__webglTexture,J)}else if(we){let Ce=O;for(let Ge=0;Ge<S.textures.length;Ge++){let qe=q.get(S.textures[Ge]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ge,qe.__webglTexture,J,Ce)}}else if(S!==null&&J!==0){let Ce=q.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ce.__webglTexture,J)}M=-1},this.readRenderTargetPixels=function(S,O,J,j,k,xe,we,Ie=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=q.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&we!==void 0&&(Ce=Ce[we]),Ce){Q.bindFramebuffer(C.FRAMEBUFFER,Ce);try{let Ge=S.textures[Ie],qe=Ge.format,Ve=Ge.type;if(!Y.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-j&&J>=0&&J<=S.height-k&&(S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ie),C.readPixels(O,J,j,k,Oe.convert(qe),Oe.convert(Ve),xe))}finally{let Ge=R!==null?q.get(R).__webglFramebuffer:null;Q.bindFramebuffer(C.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(S,O,J,j,k,xe,we,Ie=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=q.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&we!==void 0&&(Ce=Ce[we]),Ce)if(O>=0&&O<=S.width-j&&J>=0&&J<=S.height-k){Q.bindFramebuffer(C.FRAMEBUFFER,Ce);let Ge=S.textures[Ie],qe=Ge.format,Ve=Ge.type;if(!Y.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,st),C.bufferData(C.PIXEL_PACK_BUFFER,xe.byteLength,C.STREAM_READ),S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ie),C.readPixels(O,J,j,k,Oe.convert(qe),Oe.convert(Ve),0);let bt=R!==null?q.get(R).__webglFramebuffer:null;Q.bindFramebuffer(C.FRAMEBUFFER,bt);let kt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await ig(C,kt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,st),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,xe),C.deleteBuffer(st),C.deleteSync(kt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,J=0){let j=Math.pow(2,-J),k=Math.floor(S.image.width*j),xe=Math.floor(S.image.height*j),we=O!==null?O.x:0,Ie=O!==null?O.y:0;ae.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,J,0,0,we,Ie,k,xe),Q.unbindTexture()};let oy=C.createFramebuffer(),ay=C.createFramebuffer();this.copyTextureToTexture=function(S,O,J=null,j=null,k=0,xe=null){xe===null&&(k!==0?(Zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=k,k=0):xe=0);let we,Ie,Ce,Ge,qe,Ve,st,bt,kt,Pt=S.isCompressedTexture?S.mipmaps[xe]:S.image;if(J!==null)we=J.max.x-J.min.x,Ie=J.max.y-J.min.y,Ce=J.isBox3?J.max.z-J.min.z:1,Ge=J.min.x,qe=J.min.y,Ve=J.isBox3?J.min.z:0;else{let Hn=Math.pow(2,-k);we=Math.floor(Pt.width*Hn),Ie=Math.floor(Pt.height*Hn),S.isDataArrayTexture?Ce=Pt.depth:S.isData3DTexture?Ce=Math.floor(Pt.depth*Hn):Ce=1,Ge=0,qe=0,Ve=0}j!==null?(st=j.x,bt=j.y,kt=j.z):(st=0,bt=0,kt=0);let wt=Oe.convert(O.format),He=Oe.convert(O.type),Ft;O.isData3DTexture?(ae.setTexture3D(O,0),Ft=C.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ae.setTexture2DArray(O,0),Ft=C.TEXTURE_2D_ARRAY):(ae.setTexture2D(O,0),Ft=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,O.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,O.unpackAlignment);let ut=C.getParameter(C.UNPACK_ROW_LENGTH),In=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Rr=C.getParameter(C.UNPACK_SKIP_PIXELS),Pn=C.getParameter(C.UNPACK_SKIP_ROWS),Bo=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Pt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Pt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ge),C.pixelStorei(C.UNPACK_SKIP_ROWS,qe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ve);let Ot=S.isDataArrayTexture||S.isData3DTexture,Vn=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){let Hn=q.get(S),_n=q.get(O),Tn=q.get(Hn.__renderTarget),wh=q.get(_n.__renderTarget);Q.bindFramebuffer(C.READ_FRAMEBUFFER,Tn.__webglFramebuffer),Q.bindFramebuffer(C.DRAW_FRAMEBUFFER,wh.__webglFramebuffer);for(let Bs=0;Bs<Ce;Bs++)Ot&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,q.get(S).__webglTexture,k,Ve+Bs),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,q.get(O).__webglTexture,xe,kt+Bs)),C.blitFramebuffer(Ge,qe,we,Ie,st,bt,we,Ie,C.DEPTH_BUFFER_BIT,C.NEAREST);Q.bindFramebuffer(C.READ_FRAMEBUFFER,null),Q.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(k!==0||S.isRenderTargetTexture||q.has(S)){let Hn=q.get(S),_n=q.get(O);Q.bindFramebuffer(C.READ_FRAMEBUFFER,oy),Q.bindFramebuffer(C.DRAW_FRAMEBUFFER,ay);for(let Tn=0;Tn<Ce;Tn++)Ot?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Hn.__webglTexture,k,Ve+Tn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Hn.__webglTexture,k),Vn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_n.__webglTexture,xe,kt+Tn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,_n.__webglTexture,xe),k!==0?C.blitFramebuffer(Ge,qe,we,Ie,st,bt,we,Ie,C.COLOR_BUFFER_BIT,C.NEAREST):Vn?C.copyTexSubImage3D(Ft,xe,st,bt,kt+Tn,Ge,qe,we,Ie):C.copyTexSubImage2D(Ft,xe,st,bt,Ge,qe,we,Ie);Q.bindFramebuffer(C.READ_FRAMEBUFFER,null),Q.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Vn?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(Ft,xe,st,bt,kt,we,Ie,Ce,wt,He,Pt.data):O.isCompressedArrayTexture?C.compressedTexSubImage3D(Ft,xe,st,bt,kt,we,Ie,Ce,wt,Pt.data):C.texSubImage3D(Ft,xe,st,bt,kt,we,Ie,Ce,wt,He,Pt):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,xe,st,bt,we,Ie,wt,He,Pt.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,xe,st,bt,Pt.width,Pt.height,wt,Pt.data):C.texSubImage2D(C.TEXTURE_2D,xe,st,bt,we,Ie,wt,He,Pt);C.pixelStorei(C.UNPACK_ROW_LENGTH,ut),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,In),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Rr),C.pixelStorei(C.UNPACK_SKIP_ROWS,Pn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Bo),xe===0&&O.generateMipmaps&&C.generateMipmap(Ft),Q.unbindTexture()},this.initRenderTarget=function(S){q.get(S).__webglFramebuffer===void 0&&ae.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ae.setTextureCube(S,0):S.isData3DTexture?ae.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ae.setTexture2DArray(S,0):ae.setTexture2D(S,0),Q.unbindTexture()},this.resetState=function(){A=0,w=0,R=null,Q.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var Tt={title:"Farstride",robot:"Tavi",truck:"Ridgeback",rocket:"Wayfarer",worlds:["Jezero Rim","Noctis Maze","Caloris Basin"],modes:["Missions","Endless"],difficulty:["Chill","Standard","Extreme"],coats:["Pearl White","Ultra Red","Deep Blue","Solar Gold","Stealth Black"],power:["","Magnet","Double Score","Jet Boost","Wayfarer Flight"],streak:"Overdrive",glider:"Glider",signs:["LAUNCH","FOUNDRY","DEPOT","RELAY"],support:"https://github.com/PaulElon/highwire-play/issues",description:"Run with Tavi across a Martian canyon. Switch lanes, jump obstacles and duck under gates in Missions and Endless."};var kg={crate:"Jump the battery pack",scanner:"Duck under the charging arch",array:"Dodge the booster",hauler:"Dodge the hauler or find a ramp",ramp:"Run up the transporter ramp",shuttle:"Leave the red wire before the "+Tt.truck+" arrives",pulse:"Jump the power surge",split:"Jump the launch trench",clamp:"Leave the wire the carriage marks",duct:"Stay low under the horizontal booster",wings:"Avoid the unfolded solar wings",piston:"Dodge the hydraulic press",broken:"Leave the deluge trench",beam:"Jump or duck the lifting arm",sensor:"Jump the charging cable"};var Ri=1,Va=["hwCopy0","hwCopy1","hwCopy2"],fw=7*864e5,Wg="FARSTRIDE1",dw=1e6,zg="That is not a "+Tt.title+" backup.",ci=n=>typeof n=="object"&&n!==null&&!Array.isArray(n),an=(n,e)=>t=>Number.isInteger(t)&&t>=n&&t<=e,Vg=n=>typeof n=="boolean",mr=an(0,1e12),dn=n=>e=>e.find(n),Hg=n=>e=>[0,1,2].map(t=>e.map(i=>Array.isArray(i)?i[t]:void 0).find(n)??0),id=(n,e)=>t=>{let i={};for(let s of t.filter(ci))for(let[r,o]of Object.entries(s))n(r)&&e(o)&&!Object.hasOwn(i,r)&&(i[r]=o);return i},Xg=(n,e)=>t=>/^(0|[1-9]\d*)$/.test(t)&&t>=n&&t<=e,pw={wallet:[dn(mr),()=>0],owned:[dn(n=>an(1,31)(n)&&(n&1)===1),()=>1],finish:[dn(an(0,4)),()=>0],difficulty:[dn(an(0,2)),()=>1],sound:[dn(Vg),()=>!0],loud:[dn(Vg),()=>!1],quality:[dn(an(0,2)),()=>1],region:[dn(an(0,2)),()=>0],falls:[dn(mr),()=>0],hole:[dn(mr),n=>n+10+Math.floor(21*Math.random())],cam:[dn(an(0,2)),()=>0],mode:[dn(an(0,1)),()=>0],learned:[id(n=>["jump","duck","left"].includes(n),n=>n===1),()=>({})],medals:[id(Xg(1,1e6),an(0,3)),()=>({})],launched:[dn(an(0,1)),()=>0]},mw={best:[Hg(mr),()=>[0,0,0]],level:[dn(an(1,30)),()=>1],set:[dn(an(0,1e6)),()=>0],prog:[Hg(mr),()=>[0,0,0]],carry:[dn(an(0,9)),()=>0],seen:[id(Xg(0,99),mr),()=>({})]},gw=([n,e],t,i)=>n(t)??e(i);function Gg(n,e){let t={};for(let i in n)t[i]=gw(n[i],e.map(s=>ci(s)&&Object.hasOwn(s,i)?s[i]:void 0),t.falls);return t}function vu(n){n=n.filter(ci);let e=Gg(pw,n.map(i=>i.runner)),t=Gg(mw,n.map(i=>i.solo));return e.owned&1<<e.finish||(e.finish=0),{stage:n.map(i=>i.stage).find(an(1,1e6))??1,best:n.map(i=>i.best).find(i=>Number.isFinite(i)&&i>=0)??null,runner:e,solo:t}}var xw=[n=>ci(n.solo)||!ci(n.solo7)?n:{...n,solo:{level:n.solo7.level,set:n.solo7.set,prog:n.solo7.prog}}];function yu(n,e){if(ci(n)){for(let t=an(0,Ri)(e)?e:e>Ri?Ri:0;t<Ri;t++)n=xw[t](n);return n}}function ss(n){try{return localStorage.getItem(n)}catch{return null}}function Mo(n){try{return JSON.parse(n)??void 0}catch{}}var od=n=>{let e=Mo(ss(n));return ci(e)?e:void 0},_w=n=>{try{localStorage.removeItem(n)}catch{}};function Ha(n){let e=[],t=(i,s)=>s===null?localStorage.removeItem(i):localStorage.setItem(i,s);try{for(let[i,s]of Object.entries(n))if(e.push([i,localStorage.getItem(i)]),t(i,s),localStorage.getItem(i)!==s)throw Error("not kept");return!0}catch{for(let[i,s]of e.reverse())try{t(i,s)}catch{}return!1}}var sd=()=>new Date().toDateString(),qg=()=>Va.map(n=>({key:n,...od(n)})).filter(n=>ci(n.data)).map(n=>({...n,turn:mr(n.turn)?n.turn:0})).sort((n,e)=>e.turn-n.turn);function yw(n){let e=qg();return{[e.find(s=>s.day===sd())?.key??Va.find(s=>!e.some(r=>r.key===s))??e.at(-1).key]:JSON.stringify({v:Ri,turn:(e[0]?.turn??0)+1,day:sd(),data:n})}}var Yg=n=>({hwVersion:String(Ri),hwStage:String(n.stage),hwRunner:JSON.stringify(n.runner),hwSolo8:JSON.stringify(n.solo),...n.best===null?{}:{hwBest:String(n.best)}}),nd=n=>n!==null&&/^\d+(\.\d+)?$/.test(n)?Number(n):void 0;function vw(){let n=od("hwParked"),e={stage:nd(ss("hwStage")),best:nd(ss("hwBest")),runner:Mo(ss("hwRunner")),solo:Mo(ss("hwSolo8")),solo7:Mo(ss("hwSolo7"))};return vu([n&&{runner:{wallet:n.wallet},solo:n.solo},yu(e,nd(ss("hwVersion"))),...qg().map(t=>yu(t.data,t.v))])}var cn=vw(),rd=!1,Kg=null;function Zg(n){Kg=n,rd&&n()}function Mw(){rd||Kg?.(),rd=!0}function ad(){let n=Yg(cn),e=Ha({...n,...yw(cn)})||Ha(n);return e||Mw(),e}async function Jg(){try{return await navigator.storage.persisted()||await navigator.storage.persist()}catch{return!1}}var jg=(n,e)=>Ha({hwParked:JSON.stringify({solo:n,wallet:e})}),cd=()=>_w("hwParked"),ld=n=>n.stage>1||n.runner.falls>0||n.runner.wallet>0||n.runner.owned>1||n.solo.carry>0||n.solo.level>1||n.solo.best.some(Boolean)||Object.keys(n.runner.medals).length>0;function Mu(n=Date.now()){let e=Mo(ss("hwUndo"));return(Array.isArray(e)?e:[]).filter(t=>ci(t)&&Number.isFinite(t.at)&&n-t.at<fw&&ci(t.data)).slice(0,3).map(t=>({at:t.at,v:t.v,data:vu([yu(t.data,t.v)])}))}function $g(n,e=-1){let t=Mu().filter((o,a)=>a!==e);ld(cn)&&t.unshift({at:Date.now(),v:Ri,data:cn});let i=Object.fromEntries(Va.map(o=>[o,null])),[s]=Va,r=JSON.stringify({v:Ri,turn:1,day:sd(),data:n});return Ha({hwUndo:JSON.stringify(t.slice(0,3)),...i,...Yg(n),...n.best===null?{hwBest:null}:{},[s]:r,hwParked:null})}function Qg(){let{difficulty:n,sound:e,loud:t,quality:i,cam:s,learned:r}=cn.runner;return vu([{runner:{difficulty:n,sound:e,loud:t,quality:i,cam:s,learned:r}}])}function e1(n){let e=-1;for(let t of n){e^=t;for(let i=0;i<8;i++)e=e>>>1^(e&1?3988292384:0)}return((e^-1)>>>0).toString(16).padStart(8,"0")}function bu(n=cn,e=Date.now()){let t=new TextEncoder().encode(JSON.stringify({v:Ri,at:e,...n})),i="";for(let s of t)i+=String.fromCharCode(s);return[Wg,e1(t),btoa(i).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")].join(".")}function t1(n){if(typeof n!="string"||n.length>dw)return{error:zg};let[e,t,i,...s]=n.replace(/[\s\u200b-\u200d\ufeff]/g,"").split(".");if(!e)return{error:"Paste a code or choose a file first."};if(e!==Wg)return{error:zg};let r;try{let o=Uint8Array.from(atob(i.replaceAll("-","+").replaceAll("_","/")),a=>a.charCodeAt(0));!s.length&&e1(o)===t&&(r=Mo(new TextDecoder().decode(o)))}catch{}return ci(r)?r.v>Ri?{error:"This backup is from a newer version. Close the game, open it again and retry."}:{progress:vu([yu(r,r.v)]),at:an(1,8e15)(r.at)?r.at:null}:{error:"Part of this backup is missing or changed. Copy it again."}}var ud=()=>{let n=od("hwMeta")??{};return{backup:an(1,8e15)(n.backup)?n.backup:0,card:n.card===1?1:0}},hd=n=>Ha({hwMeta:JSON.stringify({...ud(),...n})});["hwStage","hwRunner","hwSolo8","hwSolo7","hwParked",...Va].some(n=>ss(n)!==null)&&ad()&&cd();var Ii=0,qn=1,le={ready:!1,phase:"menu",mode:Ii,level:1,unlocked:1,clock:0,resumeIn:0,fallTime:0,fallKind:0,launchTime:-1,opened:0},Yn={distance:0,side:0,height:0,pace:0,steps:0,airborne:!1,jumpAt:0,sinceLanding:10,turn:0,tilt:0,lean:0,crouch:0,drive:0,before:null},Fe=cn.runner;le.level=le.unlocked=cn.stage;function On(){return cn.stage=le.unlocked,ad()}var n1=n=>n==="right"?"left":n,i1=n=>!!Fe.learned[n1(n)];function s1(n){let e=n1(n);e!=="sled"&&!Fe.learned[e]&&(Fe.learned[e]=1,On())}var Ga=()=>le.mode===qn?Fe.region:Math.floor((le.level-1)/5)%3,As=()=>Fe.cam===1?1:0;var r1=n=>Object.hasOwn(mt,n)?n+"?v="+mt[n]:n;lr.setURLModifier(r1);var fd=new Map;function Su(n){return fd.has(n)||fd.set(n,bw(n)),fd.get(n)}async function bw(n){let e=n+".mesh",t=lr;t.itemStart(e);let i=await fetch(r1(e));if(!i.ok)throw Error("Missing "+n);let s=await i.arrayBuffer();t.itemEnd(e);let[r,o]=new Uint32Array(s,0,2);if(r>=65536||o>3e5||s.byteLength!==8+20*r+2*o)throw Error("Invalid model");let a=new Float32Array(s,8,r*5),c=new Int8Array(s,8,r*20),l=new Uint8Array(s,8,r*20),u=new Float32Array(r*3),h=new Int8Array(r*3),f=new Uint8Array(r*3);for(let p=0;p<r;p++)for(let x=0;x<3;x++)u[p*3+x]=a[p*5+x],h[p*3+x]=c[p*20+12+x],f[p*3+x]=l[p*20+16+x];let d=new Nt;return d.setIndex(new ct(new Uint16Array(s,8+r*20,o),1)),d.setAttribute("position",new ct(u,3)),d.setAttribute("normal",new ct(h,3,!0)),d.setAttribute("color",new ct(f,3,!0)),d}var Tu=()=>new Zt({vertexColors:!0,metalness:.47,roughness:.34,side:tn});var{sin:Wa,PI:Xa,max:dd,min:o1}=Math,li=Ct.smoothstep,Kn=new Lt,mn,hi,_d,pd,pn=0,md=!1,gd,a1=new L,c1=new L,ui=new L,qa=new L,l1=new L,u1=new St,h1=new St,Ya=new St,xd=new en,f1={},d1=[],Sw=new L(0,1,0),Tw=async n=>new ft(await Su(n),Tu()),ww=new Xt;function Pi(n,e,t,i,s,r,o,a,c=!1){let l=c?new Wt({color:e}):new Zt({color:e,roughness:.4,metalness:.52}),u=new ft(ww,l);u.position.set(t,i,s),u.scale.set(r,o,a),n.add(u)}async function p1(n,e,t){hi=e,_d=t,[mn,pd]=await Promise.all(["rocket","Rover"].map(Tw)),n.add(mn,Kn),Kn.add(pd),pd.position.set(-5.3,.3,-4.6),Pi(Kn,4670530,-5.43,.02,0,2.58,.56,18.2);for(let i of[-1,1]){Pi(Kn,14163500,-5.43+1.19*i,.3,0,.1,.05,18.2),Pi(Kn,5855318,0,-5.25,3.72*i,8.2,10.4,1.74),Pi(Kn,3288619,0,-.35,3.72*i,8.5,.56,1.98);for(let s of[-1,1])Pi(Kn,5394509,-5.43+.95*i,-5.5,7.9*s,.55,11,.69)}mn.visible=Kn.visible=!1,Pi(mn,2566450,-4.62,20.5,0,.62,3,2.28),Pi(mn,527117,-4.97,20.5,0,.12,2.47,1.82),Pi(mn,4342600,-5.58,19.36,0,2.22,.21,2.38);for(let i of[-1,1]){Pi(mn,12450559,-5.03,20.5,.99*i,.06,2.6,.09,!0),Pi(mn,16736273,-5.63,19.51,1.11*i,2.05,.08,.12);let s=new Lt;s.position.set(0,-1.65,1.7*i),d1.push(s),mn.add(s);for(let[r,o,a,c]of[[1.8,23,.2,6393343],[1.18,19,.54,9823999],[.79,12,1,16777215]]){let l=new ft(new bi(r,.01,o,20),new Wt({color:c,transparent:!0,opacity:a,blending:Da,depthWrite:!1}));l.position.y=-o*.5,s.add(l)}}}function m1({remaining:n,elapsed:e,clock:t,body:i,camera:s,lane:r,x:o}){if(!Number.isFinite(n)||n>92){mn.visible=Kn.visible=!1,pn=0,md=!1;return}pn||(pn=r<2?-1:1);let a=dd(0,e-1.58),c=li(a,0,.25),l=4.7*a*a,u=-3.5-dd(0,n-7);if(mn.visible=Kn.visible=!0,mn.position.set(pn*12.5,-19.5+l,u),mn.rotation.y=pn>0?0:Xa,Kn.position.set(pn*12.5,-19.5,u),Kn.rotation.y=mn.rotation.y,d1.forEach((_,I)=>{_.visible=c>0,_.scale.y=.02+c*(1+.07*Wa(43*e+I))}),c1.set(pn*6.9,.79,u),e<0){let _=1-li(n,7,24);if(!i&&_>0){let I=1-li(s.aspect,.54,1.45);s.position.z+=_*(2.7+5.16*I),s.position.y+=_*1.5,s.position.x+=_*pn*1.6,s.getWorldDirection(qa).multiplyScalar(9).add(s.position),s.lookAt(qa.lerp(ui.set((pn*6.9+o)*.5,1.06,-1.8),_)),s.updateMatrixWorld(),ui.copy(hi.position).applyMatrix4(s.matrixWorldInverse);let A=Math.atan2(ui.x,-ui.z),w=.6*Math.atan(Math.tan(s.fov*Xa/360)*s.aspect);Math.abs(A)>w&&s.rotateOnWorldAxis(Sw,Math.sign(A)*w-A)}return}if(!md){md=!0,gd=s.fov,l1.copy(s.position),h1.copy(s.quaternion),a1.copy(hi.position),u1.copy(hi.quaternion);for(let[_,I]of Object.entries(_d))f1[_]=I.quaternion.clone()}let h=li(e,0,.15),f=o1(1,dd(0,(e-.13)/1.25)),d=Wa(f*Xa),p=Wa(Xa*o1(e/.13,1)),x=li(e,1.38,1.85),g=li(e,1.28,1.46)*(1-li(e,1.46,1.8));hi.position.lerpVectors(a1,c1,f),hi.position.y+=5.7*f*(1-f)+l-.2*p-.18*g,hi.position.x+=pn*1.3*x,hi.visible=x<.94,hi.quaternion.slerpQuaternions(u1,Ya.setFromEuler(xd.set(0,pn>0?0:Xa,0)),li(f,0,1));function m(_,I,A,w){_d[_].quaternion.slerpQuaternions(f1[_],Ya.setFromEuler(xd.set(I,A,w)),h)}m("Chest",.21*pn*d,0,-.14-.38*g-.3*p),m("Skull",0,-pn*.4*d,.13);for(let _=0;_<2;_++){let I=2*_-1,A=.28+d*(.74+I*.29)+g*.4+p*.46;m("Thigh"+_,.09*I,0,A+I*d*.25),m("Shin"+_,0,0,-2*A),m("Shoe"+_,0,0,A),m("Upper"+_,-I*(.58+.58*d-.38*x),0,.35+.7*d+.5*x-.93*p),m("Lower"+_,0,0,.5)}let T=li(e,0,.64),b=li(e,1.12,4.1);if(i)ui.copy(hi.position),ui.x+=pn*(.18-2.15*x),ui.y+=.42+.01*Wa(e*42)*c,Ya.setFromEuler(xd.set(-.28-1.12*b,pn*(-.96*f+2.44*x),.04*Wa(12*e)*c,"YXZ"));else{qa.copy(hi.position).lerp(ui.copy(mn.position).setY(mn.position.y+17.7),b);let _=1+.3*(1-li(s.aspect,.55,1.45));ui.set(-pn*(5.6+2.5*b),2.15-18.9*b,(7.7+45*b)*_).add(qa),s.position.copy(ui),s.lookAt(qa),Ya.copy(s.quaternion)}s.position.lerpVectors(l1,ui,T),s.quaternion.slerpQuaternions(h1,Ya,T),s.fov=gd+(i?0:61-gd)*T,s.updateProjectionMatrix()}function wu(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Nt,l=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=n[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=g1(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let p=g1(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function g1(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new ct(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<t;p++){let x=u.getComponent(f,p);a.setComponent(f+h,p,x)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function yd(n,e){if(e===If)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===go||e===ka){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===go)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var{PI:ot,sin:Ew,cos:Aw}=Math,N={white:15921903,steel:12830926,grey:8225675,iron:3883080,dark:1447964,glass:1054752,red:14883115,blue:1851270,cell:2377342,gold:16761402,bronze:9067066,amber:16758062,cyan:3725055,green:6160288,hot:16722458,violet:12946431},Eu=new Zt({vertexColors:!0,roughness:.42,metalness:.28});Eu.onBeforeCompile=n=>{n.vertexShader=`attribute float lit;varying float vLit;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLit=lit;`),n.fragmentShader=`varying float vLit;
`+n.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor.rgb*vLit;`)};var Ka=new At,x1=new Be,Cw={X:"04 20|24 00",2:"04 24 22 02 00 20"},vd=class{constructor(){this.parts=[],this.base=new Ke}add(e,t,i=0,s=0,r=0,o=1,a=1,c=1,l=0,u=0,h=0,f=0){Ka.position.set(i,s,r),Ka.rotation.set(l,u,h),Ka.scale.set(o,a,c),Ka.updateMatrix();let d=e.index?e.toNonIndexed():e;d.deleteAttribute("uv"),d.clearGroups(),d.applyMatrix4(Ka.matrix).applyMatrix4(this.base);let p=d.attributes.position.count,x=new Float32Array(p*3);x1.setHex(t);for(let g=0;g<p;g++)x1.toArray(x,g*3);return d.setAttribute("color",new ct(x,3)),d.setAttribute("lit",new ct(new Float32Array(p).fill(f),1)),this.parts.push(d),this}box(e,t,i,s,r,o,a,c=0,l=0,u=0){return this.add(new Xt,e,t,i,s,r,o,a,c,l,u)}glow(e,t,i,s,r,o,a,c=0,l=0,u=0,h=1.1){return this.add(new Xt,e,t,i,s,r,o,a,c,l,u,h)}cyl(e,t,i,s,r,o,a,c=14,l=0,u=0,h=0){return this.add(new bi(r,o,a,c),e,t,i,s,1,1,1,l,0,u,h)}ball(e,t,i,s,r,o=r,a=r,c=0,l=12){return this.add(new Ss(1,l,Math.max(6,l-4)),e,t,i,s,r,o,a,0,0,0,c)}ring(e,t,i,s,r,o,a=2*ot,c=0,l=0,u=0,h=0){return this.add(new Ta(r,o,6,24,a),e,t,i,s,1,1,1,c,l,u,h)}lathe(e,t,i=0,s=0,r=0,o=16,a=0){return this.add(new ao(t.map(c=>new ge(...c)),o),e,i,s,r,1,1,1,0,0,0,a)}slab(e,t,i,s,r,o,a=0){let c=new oo(new tr(t.map(l=>new ge(...l))),{depth:o,bevelEnabled:!1});return c.translate(0,0,-o/2),this.add(c,e,i,s,r,1,1,1,0,0,0,a)}side(e,t,i,s,r=0){let o=new oo(new tr(t.map(([a,c])=>new ge(-a,c))),{depth:s,bevelEnabled:!1});return o.translate(0,0,-s/2),o.rotateY(ot/2),this.add(o,e,i,0,0,1,1,1,0,0,0,r)}bar(e,t,i,s,r,o,a,c=a,l=0){return this.add(new Xt,e,(t+s)/2,(i+r)/2,o,Math.hypot(s-t,r-i)+a*.6,a,c,0,0,Math.atan2(r-i,s-t),l)}rod(e,t,i,s,r=0){let o=new L(...t),a=new L(...i),c=a.clone().sub(o),l=o.add(a).multiplyScalar(.5),u=new Xt(s,c.length(),s).applyQuaternion(new St().setFromUnitVectors(new L(0,1,0),c.normalize()));return this.add(u,e,l.x,l.y,l.z,1,1,1,0,0,0,r)}text(e,t,i,s,r,o,a=0){let c=o/4,l=c*3.6,u=i-(t.length*l-c*1.6)/2;return[...t].forEach((h,f)=>{for(let d of Cw[h].split("|")){let p=d.split(" ").map(x=>[u+f*l+x[0]*c,s-o/2+x[1]*c]);for(let x=1;x<p.length;x++)this.bar(e,...p[x-1],...p[x],r,c*.62,c*.3,a)}}),this}chev(e,t,i,s,r,o=.2){for(let a of[-1,1])this.glow(e,t+a*o*.42,i,s,o,o*.3,.03,0,0,-a*r*.6);return this}within(e,t,i,s,r,o,a,c){let l=this.base,u=new At;return u.position.set(e,t,i),u.rotation.set(s,r,o),u.scale.setScalar(a),u.updateMatrix(),this.base=l.clone().multiply(u.matrix),c(this),this.base=l,this}done(){let e=wu(this.parts);return this.parts.forEach(t=>t.dispose()),e.computeBoundingSphere(),e}},dt=n=>{let e=new vd;return n(e),e.done()},bo=n=>new ft(n,Eu);function y1(n,e,t,i=!0,s=14){let r=t*.74;n.cyl(N.white,0,r*.5+.04*t,0,e,e,r-.04*t,s),n.cyl(N.dark,0,t*.47,0,e*1.02,e*1.02,t*.09,s),n.cyl(N.grey,0,t*.12,0,e*1.01,e*1.01,t*.1,s),n.cyl(N.dark,0,t*.03,0,e*.8,e*.95,t*.06,s),n.lathe(N.white,[[e,r],[e*1.3,r+t*.04],[e*1.3,t*.86],[e*1.12,t*.92],[e*.7,t*.97],[0,t]],0,0,0,s);for(let o=0;o<4;o++){let a=o*ot/2+ot/4,c=Aw(a),l=Ew(a);n.box(N.iron,c*e*1.35,t*.49,l*e*1.35,e*.8,t*.012,e*.7,0,-a,0),i&&n.rod(N.dark,[c*e*.9,t*.17,l*e*.9],[c*e*1.75,0,l*e*1.75],e*.28)}return n}function Rw(n,e,t,i=16){n.lathe(N.steel,[[0,0],[e,0],[e,t*.72],[e*.86,t*.84],[e*.5,t*.94],[0,t]],0,0,0,i),n.add(new ao([[e*1.02,t*.02],[e*1.02,t*.72],[e*.88,t*.84],[e*.52,t*.94],[0,t*1.002]].map(s=>new ge(...s)),i/2,ot*.6,ot*.8),N.dark);for(let s of[-1,1])n.slab(N.dark,[[s*e*.9,t*.02],[s*e*1.9,t*.02],[s*e*1.8,t*.2],[s*e*.9,t*.3]],0,0,0,e*.14),n.slab(N.dark,[[s*e*.8,t*.74],[s*e*1.5,t*.76],[s*e*1.3,t*.84],[s*e*.6,t*.9]],0,0,0,e*.12);for(let s=1;s<8;s++)n.cyl(N.grey,0,t*s*.09,0,e*1.008,e*1.008,t*.004,i);return n}function v1(n,e,t,i=!0){let s=i?t*.42:0;if(i){n.cyl(N.white,0,s/2,0,e,e,s,16),n.add(new bi(e*1.02,e*1.02,s*.86,10,1,!0,ot*.7,ot*.8),N.cell,0,s/2,0);for(let o of[-1,1])n.slab(N.dark,[[o*e*.95,0],[o*e*1.35,0],[o*e*.95,s*.7]],0,0,0,e*.1)}let r=t-s;n.cyl(N.dark,0,s+r*.05,0,e*1.02,e*.95,r*.1,16),n.lathe(N.white,[[e,s+r*.1],[e*.98,s+r*.25],[e*.55,s+r*.82],[e*.42,s+r*.95],[0,s+r]],0,0,0,16),n.ball(N.glass,0,s+r*.5,e*.74,e*.2,e*.2,e*.1);for(let o of[-1,1])n.box(N.iron,o*e*.62,s+r*.3,e*.62,e*.22,r*.25,e*.22,0,o*.8,0);return n}function _1(n){n.side(N.steel,[[2.8,.45],[2.85,1.05],[.5,1.9],[-2.8,1.35],[-2.8,.45]],0,2.05),n.side(N.glass,[[1.75,1.4],[.5,1.86],[-1.1,1.6],[-1.1,1.3]],0,2.09),n.side(N.glass,[[1.95,1.39],[.62,1.88],[.62,1.8],[1.9,1.33]],0,1.8),n.glow(15268095,0,1.04,2.86,2,.06,.05),n.glow(N.hot,0,1.33,-2.81,2,.06,.05),n.box(N.dark,0,.55,2.75,1.9,.3,.2);for(let e of[1.8,-1.8])for(let t of[-1,1])n.cyl(N.dark,t*.95,.45,e,.45,.45,.36,12,0,ot/2),n.cyl(N.grey,t*1.14,.45,e,.26,.26,.02,6,0,ot/2);return n}function Iw(n,e,t,i){n.box(N.white,0,t/2,0,e,t,i),n.box(N.grey,0,t*.04,0,e*1.01,t*.08,i*1.01);let s=Math.max(2,Math.round(e/(t*.45)));for(let r=0;r<s;r++){let o=(r-(s-1)/2)*e/s;n.box(N.steel,o,t*.52,i/2,e/s*.86,t*.78,.02*t),n.box(N.iron,o,t*.75,i/2+.01*t,e/s*.6,t*.16,.02*t)}return n.box(N.red,0,t*.95,i/2+.01*t,e*.5,t*.04,.02*t),n}function Pw(n,e=1){return n.within(0,0,0,0,0,0,e,t=>{t.slab(N.white,[[-.35,0],[.35,0],[.38,1.6],[.2,1.9],[-.2,1.9],[-.38,1.6]],0,0,0,.3),t.slab(N.red,[[-.2,.25],[.2,.25],[.24,1.5],[.12,1.68],[-.12,1.68],[-.24,1.5]],0,0,.16,.03),t.box(N.dark,0,.95,.18,.26,1.1,.03),t.box(N.dark,.42,.8,0,.06,1.2,.06)}),n}function M1(n,e,t){let i=e/2;for(let o of[-1,1])for(let a of[-1,1])n.box(N.iron,o*i,t/2,a*i,e*.14,t,e*.14);let s=Math.round(t/e),r=t/s;for(let o=0;o<s;o++){let a=o*r;for(let c of[-1,1])n.box(N.grey,0,a+r,c*i,e,e*.08,e*.08),n.box(N.grey,c*i,a+r,0,e*.08,e*.08,e),n.rod(N.grey,[-i,a,c*i],[i,a+r,c*i],e*.06),n.rod(N.grey,[c*i,a,-i],[c*i,a+r,i],e*.06)}n.box(N.dark,i,t*.74,0,e*.5,e*.9,e*1.2);for(let o of[-1,1])n.box(N.dark,i+e*1.1,t*.74,o*e*.55,e*2.2,e*.28,e*.22);return n.glow(N.hot,0,t+e*.2,0,e*.2,e*.3,e*.2),n}function b1(n=.5,e=1.2){return dt(t=>{let i=-n/2;t.box(N.iron,0,.08,i,e,.16,n),t.box(N.steel,0,.27,i,e*.96,.26,n*.92);for(let s=0;s<6;s++)t.cyl(s%2?N.grey:N.steel,(s-2.5)*e*.15,.41,i,.07,.07,n*.8,8,ot/2);t.box(N.dark,0,.24,0,e*.8,.26,.03);for(let s of[-1,1])t.chev(N.amber,s*e*.3,.24,.03,1,.13),t.glow(N.amber,s*e*.49,.3,i,.03,.06,n)})}function S1(n=1.25,e=2.7,t=.4){return dt(i=>{let s=-t/2,r=e-n,o=.78,a=[[-o,n],[o,n],[o,e-r*.3],[o*.6,e],[-o*.6,e],[-o,e-r*.3]];i.slab(N.white,a,0,0,s,t);let c=[[-o*.72,n+r*.1],[o*.72,n+r*.1],[o*.72,e-r*.36],[o*.48,e-r*.14],[-o*.48,e-r*.14],[-o*.72,e-r*.36]];i.slab(N.red,c,0,0,.01,.03,.35),i.slab(N.dark,c.map(([l,u])=>[l*.8,n+r*.5+(u-n-r*.5)*.72]),0,0,.03,.03),i.chev(N.cyan,0,n+r*.56,.06,-1,.26),i.chev(N.cyan,0,n+r*.56-Math.min(.3,r*.25),.06,-1,.26),i.glow(N.cyan,0,n+.03,s,o*2,.06,t+.04);for(let l of[-1,1])i.box(N.white,l*.73,n/2,s,.1,n,.16),i.box(N.red,l*.675,n/2,s,.02,n,.17)})}function T1(n=4.2,e=.4){return dt(t=>{let i=-e/2,s=Math.min(.34,n*.1);t.box(N.iron,0,.1,i,1.4,.2,e+.3),t.glow(N.hot,0,.2,i,1.42,.04,e+.32),t.within(0,.15,i,0,0,0,1,a=>y1(a,s,n-.15));let r=n*.72,o=i-s-.08;for(let a of[-1,1])t.box(N.iron,a*.62,r/2,o,.1,r,.12);for(let a=.3;a<r-.5;a+=.8)t.box(N.grey,0,a,o,1.24,.07,.08),t.bar(N.grey,-.6,a,.6,a+.8,o,.06);t.glow(N.hot,0,r,o,1.34,.07,.14),t.box(N.dark,0,n*.3,i+s*.98,.4,.4,.04),t.bar(N.hot,-.13,n*.3-.13,.13,n*.3+.13,i+s+.03,.07,.03,1),t.bar(N.hot,-.13,n*.3+.13,.13,n*.3-.13,i+s+.03,.07,.03,1)})}function w1(n=N.white){return dt(e=>{e.side(n,[[0,.3],[0,1.15],[-.12,1.45],[-.5,1.95],[-.95,2.22],[-1.4,2.3],[-2.4,2.3],[-2.4,.3]],0,1.5),e.side(N.glass,[[-.1,1.42],[-.5,1.96],[-.62,2.02],[-.62,1.36],[-.16,1.36]],0,1.3),e.side(N.glass,[[-.3,1.4],[-.62,1.85],[-1.5,1.9],[-1.5,1.4]],0,1.53),e.box(N.dark,0,.42,-.05,1.4,.26,.14);for(let t of[-1,1])e.glow(15398655,t*.5,.82,.01,.36,.07,.04,0,0,t*.18),e.cyl(N.dark,t*.66,.38,-1.3,.38,.38,.24,12,0,ot/2);e.box(N.iron,0,.2,-1.3,1.2,.3,2.2)})}function Au(n=N.white,e=N.red){return dt(t=>{t.box(n,0,1.42,-.5,1.5,1.68,1),t.box(N.iron,0,2.27,-.5,1.54,.06,1),t.box(N.dark,0,.4,-.5,1.2,.4,1);for(let i of[-1,1])t.box(e,i*.755,1,-.5,.02,.22,1),t.glow(N.amber,i*.775,2.26,-.5,.04,.05,1)})}function E1(){return dt(n=>{for(let e of[-1,1])n.cyl(N.dark,e*.64,.38,0,.38,.38,.26,12,0,ot/2),n.cyl(N.steel,e*.78,.38,0,.18,.18,.02,8,0,ot/2)})}function A1(){return dt(n=>{n.box(N.white,0,1.42,-.05,1.5,1.68,.1),n.box(N.grey,0,1.42,.005,.03,1.6,.02);for(let e of[-1,1])n.box(N.grey,e*.35,1.42,.01,.04,1.5,.02),n.glow(N.hot,e*.55,.75,.02,.25,.12,.03)})}function C1(){return dt(n=>{n.side(N.dark,[[1.3,-.3],[1.3,0],[.2,.4],[-1.3,.12],[-1.3,-.3]],0,1.56),n.side(N.steel,[[1.2,-.22],[1.2,-.04],[.2,.32],[-1.2,.07],[-1.2,-.22]],0,1.58)})}function Md(){return dt(n=>{n.side(N.steel,[[0,.45],[0,1.15],[-2.1,2.3],[-4.6,1.85],[-4.6,.45]],0,1.56),n.side(N.glass,[[-.45,1.41],[-1.95,2.23],[-2,2.15],[-.55,1.36]],0,1.38),n.side(N.glass,[[-.8,1.4],[-2.1,2.12],[-3.3,1.92],[-3.3,1.4]],0,1.59),n.glow(15793407,0,1.13,.02,1.56,.09,.05,0,0,0,2),n.box(N.dark,0,.6,-.02,1.56,.36,.12),n.box(N.iron,0,.28,-2.3,1.2,.3,4.3);for(let e of[-1,-3.7])for(let t of[-1,1])n.cyl(N.dark,t*.7,.45,e,.45,.45,.22,12,0,ot/2),n.cyl(N.grey,t*.82,.45,e,.26,.26,.02,6,0,ot/2)})}function R1(){return dt(n=>{n.box(N.white,0,.2,0,.34,.4,.26),n.box(N.iron,0,.24,.135,.22,.14,.02),n.glow(N.hot,0,.42,0,.3,.04,.2)})}function bd(n){return dt(e=>{e.box(N.iron,0,0,0,.9,.24,.3),e.glow(n,0,.14,0,.9,.05,.12);for(let t of[-1,1])e.box(N.steel,t*.4,.2,0,.08,.3,.3)})}function I1(n=.8){return dt(e=>{let t=-n/2;e.box(N.dark,0,2.1,t,.9,4.2,n*.6);for(let i of[-1,1])e.box(N.grey,i*.6,2.1,t,.16,4.2,n);for(let i=0;i<5;i++){let s=i*.84;e.box(N.steel,0,s+.05,-.05,1.3,.1,.1),e.bar(N.steel,-.6,s+.05,.6,s+.89,-.05,.08)}e.box(N.iron,0,2.3,t,1.5,.9,n+.1);for(let i of[-1,1])e.box(N.dark,i*.55,2.3,.25,.3,.5,.6);e.glow(N.amber,0,2.3,.06,.7,.16,.04),e.glow(N.hot,0,4.3,t,.4,.2,.4),e.box(N.iron,0,.12,t,1.5,.24,n)})}function P1(n=.6){return dt(e=>{e.within(0,0,-n/2,0,0,0,1,t=>v1(t,.7,4.2)),e.glow(N.hot,0,1.78,-n/2+.72,.8,.06,.04)})}function L1(){return dt(n=>{n.box(N.iron,0,2.1,0,.14,4.2,.14),n.box(N.steel,0,2.3,0,1.6,3.7,.06);for(let e=0;e<6;e++)for(let t of[-1,1])n.box(N.cell,t*.39,.78+e*.61,.04,.72,.55,.03);n.glow(N.hot,0,.45,.05,1.6,.06,.04),n.glow(N.hot,0,4.15,.05,1.6,.06,.04)})}function D1(n=.9){return dt(e=>{let t=-n/2;e.box(N.iron,0,.4,t,1.5,.8,n),e.box(N.red,0,3.7,t,1.5,1,n);for(let i of[-1,1])e.cyl(N.steel,i*.55,2,t,.14,.14,2.6,10);e.box(N.grey,0,2.5,t,1.4,.6,n*.9),e.box(N.dark,0,1.5,t,1.1,1.4,n*.6);for(let i of[-1,1])e.glow(N.hot,0,1.5,t+n*.31,1.1,.1,.03,0,0,i*.8);e.cyl(N.steel,0,3,t,.3,.3,.5,12)})}function N1(n=.4){return dt(e=>{let t=-n/2;e.box(N.iron,0,1.275,t,1.6,.16,n);for(let i=-2;i<=2;i++)e.glow(N.violet,i*.32,1.275,.01,.16,.1,.03,0,0,.5);for(let i of[-1,1])e.box(N.grey,i*.75,.6,t,.07,1.2,.1);e.chev(N.violet,0,1.62,0,1,.16),e.chev(N.violet,0,.8,0,-1,.16)})}function U1(n=.5){return dt(e=>{let t=-n/2;e.box(N.iron,0,.05,t,1,.1,n);for(let i=0;i<3;i++)e.ring(N.dark,0,.13+i*.08,t,.2,.05,2*ot,ot/2);e.box(N.white,.38,.24,t,.2,.3,.2),e.box(N.red,.38,.26,t+.105,.1,.16,.02),e.box(N.dark,-.3,.16,t,.4,.08,.08)})}function F1(){return dt(n=>{n.within(0,1.97,-1.6,ot/2,0,0,1,e=>e.lathe(N.white,[[.72,0],[.72,.5],[.6,1],[.35,1.4],[0,1.62]],0,0,0,16)),n.cyl(N.dark,0,1.97,-1.75,.73,.73,.3,16,ot/2),n.cyl(N.dark,0,1.97,-.02,.3,.3,.04,16,ot/2),n.chev(N.cyan,0,1.97,.03,-1,.22)})}function O1(){return dt(n=>{n.cyl(N.white,0,1.97,-.5,.72,.72,1,16,ot/2),n.glow(N.cyan,0,1.27,-.5,.5,.05,1)})}function B1(){return dt(n=>{n.cyl(N.dark,0,1.97,0,.74,.74,.25,16,ot/2);for(let e of[-1,1])n.box(N.iron,e*.76,.8,0,.07,1.6,.12)})}function k1(){return dt(n=>{n.cyl(N.gold,0,0,0,.2,.2,.05,18,ot/2,0,.35),n.cyl(16769162,0,0,0,.088,.088,.058,4,ot/2,0,.7),n.ring(16769162,0,0,0,.19,.022,2*ot,0,0,0,.5)})}var Cu=[0,4245759,8257386,16743136,16747050];function z1(n){return dt(e=>e.ring(n,0,0,0,.5,.035,2*ot,0,0,0,1.2))}function V1(n){return dt(e=>{let t=Cu[n];if(n===1)e.cyl(N.iron,0,-.22,0,.18,.2,.08,12),e.ring(t,0,.02,0,.2,.055,ot,0,0,ot/2,.35),e.box(16726832,.2,-.02,0,.08,.22,.08,0,0,0,.4),e.box(3900159,-.2,-.02,0,.08,.22,.08,0,0,0,.4);else if(n===2){e.box(N.steel,0,-.12,0,.3,.12,.2,0,0,0,.3);for(let i of[-1,1])e.box(N.cell,i*.27,-.12,0,.22,.03,.2,0,0,0,.6);e.box(N.dark,0,.13,-.03,.5,.32,.02),e.text(t,"2X",0,.13,0,.22,1.2)}else if(n===3)for(let i of[-1,1])e.cyl(N.white,i*.14,.14,0,.1,.1,.2,10,0,0,.3),e.cyl(N.iron,i*.14,-.04,0,.05,.12,.18,10),e.cyl(t,i*.14,-.24,0,.09,0,.22,8,0,0,1.4);else e.cyl(N.steel,0,.08,0,.07,.09,.42,12,0,0,.25),e.cyl(N.white,0,.32,0,.02,.07,.12,10),e.box(N.dark,.1,-.02,0,.04,.16,.18),e.box(N.dark,-.1,-.02,0,.04,.16,.18),e.cyl(t,0,-.28,0,.12,0,.18,10,0,0,1.5)})}function H1(){return dt(n=>{n.side(N.steel,[[-.8,-.04],[-.75,.02],[-.3,.06],[.7,.04],[.75,-.05]],0,.66),n.glow(N.cyan,0,-.07,0,.7,.04,1.45),n.glow(N.hot,0,0,.76,.6,.04,.03)})}function G1(){return dt(n=>{n.cyl(N.amber,0,-.16,0,.055,0,.34,8,0,0,1.6),n.cyl(16773583,0,-.09,0,.03,0,.18,8,0,0,2)})}function W1(){return dt(n=>n.ring(Cu[1],0,0,0,.5,.012,2*ot,0,0,0,1.3))}function Sd(){return dt(n=>{n.ball(N.iron,0,1.32,0,.2,.2,.13),n.cyl(N.dark,0,1.12,0,.13,.11,.3,10),n.ball(N.dark,0,.96,0,.16,.1,.11),n.glow(N.hot,0,1.33,.13,.16,.03,.02,0,0,0,1.5),n.glow(N.hot,0,1.33,-.13,.16,.03,.02,0,0,0,1.5),n.cyl(N.dark,0,1.53,0,.04,.05,.1,8),n.ball(789776,0,1.67,0,.1,.13,.12),n.glow(N.hot,0,1.69,-.11,.13,.03,.03,0,0,0,1.5);for(let e of[-1,1])n.ball(N.red,e*.23,1.44,0,.06,.06,.06,.3)})}function Td(n){return dt(e=>{n?(e.cyl(N.iron,0,-.22,0,.075,.055,.44,8),e.cyl(N.dark,0,-.65,.04,.05,.04,.44,8,.12),e.box(N.dark,0,-.9,-.02,.1,.07,.22)):(e.cyl(N.iron,0,-.14,0,.05,.04,.28,8),e.cyl(N.dark,0,-.28,-.12,.04,.035,.26,8,ot/2),e.ball(N.dark,0,-.28,-.27,.045))})}function Lw(n,e,t=8){let i=document.createElement("canvas");i.width=512,i.height=96;let s=i.getContext("2d");s.fillStyle="#0c0e12",s.fillRect(0,0,512,96),s.fillStyle=e,s.font="bold 58px Arial, sans-serif",s.textAlign="center",s.textBaseline="middle","letterSpacing"in s&&(s.letterSpacing="14px"),s.fillText(n,263,51,470);let r=new fa(i);return r.colorSpace=Dt,new ft(new Fn(t,t*96/512),new Wt({map:r,color:14540253}))}function X1(){return dt(n=>{n.box(N.iron,0,-.2,-5,3.1,.4,10),n.box(N.dark,0,.01,-5,2.7,.02,10);for(let e of[-1,1])n.box(N.grey,e*1.5,.16,-5,.08,.3,10),n.glow(N.amber,e*1.5,.33,-5,.05,.03,10);for(let e of[-1.5,-4.5,-7.5])n.box(N.steel,0,.025,e,.1,.01,1.4);n.box(N.iron,0,-9,-5,.7,17.5,.7),n.box(N.iron,0,-.7,-5,2.4,.6,1)})}function q1(){return dt(n=>M1(n,2.6,44))}function Y1(n){let e=new Lt,t=dt(s=>{s.box(N.iron,0,-3.3,0,9,.6,20),s.glow(n%2?N.cyan:N.red,4.5,-3.2,0,.08,.12,20);for(let r of[-8,8])for(let o of[-3.5,3.5])s.box(N.iron,o,-14,r,.6,21,.6);if(n===0)s.within(-2,-3,-3,0,0,0,1,r=>M1(r,3.4,24)),s.cyl(N.grey,2.2,-2.3,-3,2.2,2.4,1.4,16),s.within(2.2,-1.6,-3,0,0,0,1,r=>{r.cyl(N.steel,0,5,0,1.5,1.5,10,16),r.cyl(N.dark,0,10.2,0,1.52,1.52,.5,16),r.within(0,10.4,0,0,0,0,1,o=>Rw(o,1.5,11))}),s.within(0,-3,6,0,0,0,1,r=>y1(r,.8,13));else if(n===1){s.box(N.white,-1,1,0,6,8,18),s.box(N.red,2.02,3.6,0,.06,.5,18),s.box(N.glass,2.02,-.2,0,.06,1.4,16),s.box(N.cell,-1,5.05,0,5,.1,16);for(let r of[-6,0,6])s.within(3.3,-3,r,0,ot/2,0,.6,_1)}else if(n===2){for(let r=0;r<5;r++)s.within(-1,-3,-7+r*3.5,0,ot/2,0,1.5,o=>Pw(o));for(let r of[-5.2,1.8])s.within(1.6,-3,r,0,ot,0,.75,_1);for(let r of[-8,8])s.box(N.white,0,.5,r,.3,7,.3);s.box(N.cell,0,4.1,0,7,.2,18,0,0,.08)}else{for(let r=0;r<4;r++)for(let o of[-2.2,1.6])s.within(o,-3,-7+r*4.6,0,ot/2,0,1,a=>Iw(a,4,2.4,1.6));s.within(-2,-.6,0,0,0,0,1,r=>v1(r,1.4,4.5))}n===1?s.box(N.dark,2.05,2.1,0,.1,2.1,11.4):s.box(N.dark,4.55,-4.6,0,.2,2.1,11.4)});e.add(bo(t));let i=Lw(Tt.signs[n],n===1||n===2?"#ff3344":"#ffffff",11);return n===1?i.position.set(2.12,2.1,0):i.position.set(4.67,-4.6,0),i.rotation.y=ot/2,e.add(i),e}var Ru=class extends Ei{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Pd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Xd(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=es.extractUrlBase(e);o=es.resolveURL(l,this.path)}else o=es.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new lo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Q1){try{o[it.KHR_BINARY_GLTF]=new qd(e)}catch(h){s&&s(h);return}r=JSON.parse(o[it.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Qd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case it.KHR_MATERIALS_UNLIT:o[h]=new Rd;break;case it.KHR_DRACO_MESH_COMPRESSION:o[h]=new Yd(r,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:o[h]=new Kd;break;case it.KHR_MESH_QUANTIZATION:o[h]=new Zd;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function Dw(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Cd=class{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Be(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],rn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ts(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ia(u),l.distance=h;break;case"spot":l=new Ra(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Li(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},Rd=class{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return Wt}extendParams(e,t,i){let s=[];e.color=new Be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],rn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Dt))}return Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Pd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:En}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(a,a)}return Promise.all(r)}},Ld=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:En}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Dd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:En}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Nd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:En}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],rn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Dt)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Ud=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:En}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Fd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:En}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(a[0],a[1],a[2],rn),Promise.all(r)}},Od=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:En}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Bd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:En}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(a[0],a[1],a[2],rn),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Dt)),Promise.all(r)}},kd=class{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:En}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},zd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:En}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Vd=class{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Hd=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},Gd=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},Wd=class{constructor(e){this.name=it.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},Xd=class{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==Zn.TRIANGLES&&l.mode!==Zn.TRIANGLE_STRIP&&l.mode!==Zn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let p of h){let x=new Ke,g=new L,m=new St,T=new L(1,1,1),b=new $s(p.geometry,p.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,_),c.SCALE&&T.fromBufferAttribute(c.SCALE,_),b.setMatrixAt(_,x.compose(g,m,T));for(let _ in c)if(_==="_COLOR_0"){let I=c[_];b.instanceColor=new Ms(I.array,I.itemSize,I.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&p.geometry.setAttribute(_,c[_]);At.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),d.push(b)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Q1="glTF",Za=12,Z1={JSON:1313821514,BIN:5130562},qd=class{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Za),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Q1)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Za,r=new DataView(e,Za),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Z1.JSON){let l=new Uint8Array(e,Za+o,a);this.content=i.decode(l)}else if(c===Z1.BIN){let l=Za+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Yd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=jd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=jd[u]||u.toLowerCase();if(o[u]!==void 0){let f=i.accessors[e.attributes[u]],d=So[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let x=d.attributes[p],g=c[p];g!==void 0&&(x.normalized=g)}h(d)},a,l,rn,f)})})}},Kd=class{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Zd=class{constructor(){this.name=it.KHR_MESH_QUANTIZATION}},Iu=class extends Ji{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(i-t)/u,f=h*h,d=f*h,p=e*l,x=p-l,g=-2*d+3*f,m=d-f,T=1-g,b=m-f+h;for(let _=0;_!==a;_++){let I=o[x+_+a],A=o[x+_+c]*u,w=o[p+_+a],R=o[p+_]*u;r[_]=T*I+b*A+g*w+m*R}return r}},Nw=new St,Jd=class extends Iu{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return Nw.fromArray(r).normalize().toArray(r),r}},Zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},So={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},J1={9728:Kt,9729:sn,9984:Il,9985:ho,9986:ar,9987:oi},j1={33071:_i,33648:qr,10497:vi},wd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},jd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Cs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Uw={CUBICSPLINE:void 0,LINEAR:Ks,STEP:Ys},Ed={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Fw(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Zt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ri})),n.DefaultMaterial}function gr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Li(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ow(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(i){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function Bw(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function kw(n){let e,t=n.extensions&&n.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ad(t.attributes):e=n.indices+":"+Ad(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Ad(n.targets[i]);return e}function Ad(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function $d(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function zw(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Vw=new Ke,Qd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Dw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new ir(this.options.manager):this.textureLoader=new Pa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new lo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return gr(r,a,s),Li(a,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(es.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=wd[s.type],a=So[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new ct(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=wd[s.type],l=So[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(d&&d!==h){let m=Math.floor(f/d),T="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,b=t.cache.get(T);b||(x=new l(a,m*d,s.count*d/u),b=new Qr(x,d/u),t.cache.add(T,b)),g=new eo(b,c,f%d/u,p)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),g=new ct(x,c,p);if(s.sparse!==void 0){let m=wd.SCALAR,T=So[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,I=new T(o[1],b,s.sparse.count*m),A=new l(o[2],_,s.sparse.count*c);a!==null&&(g=new ct(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let w=0,R=I.length;w<R;w++){let M=I[w];if(g.setX(M,A[w*c]),c>=2&&g.setY(M,A[w*c+1]),c>=3&&g.setZ(M,A[w*c+2]),c>=4&&g.setW(M,A[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=J1[f.magFilter]||sn,u.minFilter=J1[f.minFilter]||oi,u.wrapS=j1[f.wrapS]||vi,u.wrapT=j1[f.wrapT]||vi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Kt&&u.minFilter!==sn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(x){let g=new Gt(x);g.needsUpdate=!0,f(g)}),t.load(es.resolveURL(h,r.path),p,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Li(h,o),h.userData.mimeType=o.mimeType||zw(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[it.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new io,vn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new bs,vn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Zt}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},c=r.extensions||{},l=[];if(c[it.KHR_MATERIALS_UNLIT]){let h=s[it.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Be(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],rn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Dt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=tn);let u=r.alphaMode||Ed.OPAQUE;if(u===Ed.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Ed.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Wt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ge(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Wt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Wt){let h=r.emissiveFactor;a.emissive=new Be().setRGB(h[0],h[1],h[2],rn)}return r.emissiveTexture!==void 0&&o!==Wt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Dt)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Li(h,r),t.associations.set(h,{materials:e}),r.extensions&&gr(s,h,r),h})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return $1(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=kw(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[it.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=$1(new Nt,l,t),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?Fw(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let x=u[d],g=o[d],m,T=l[d];if(g.mode===Zn.TRIANGLES||g.mode===Zn.TRIANGLE_STRIP||g.mode===Zn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new aa(x,T):new ft(x,T),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Zn.TRIANGLE_STRIP?m.geometry=yd(m.geometry,ka):g.mode===Zn.TRIANGLE_FAN&&(m.geometry=yd(m.geometry,go));else if(g.mode===Zn.LINES)m=new er(x,T);else if(g.mode===Zn.LINE_STRIP)m=new Qs(x,T);else if(g.mode===Zn.LINE_LOOP)m=new la(x,T);else if(g.mode===Zn.POINTS)m=new ua(x,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Bw(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Li(m,r),g.extensions&&gr(s,m,g),t.assignFinalMaterial(m),h.push(m)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&gr(s,h[0],r),h[0];let f=new Lt;r.extensions&&gr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Ht(Ct.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Qi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Li(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new Ke;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ca(a,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],p=s.samplers[d.sampler],x=d.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,T=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",T)),l.push(p),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],x=h[3],g=h[4],m=[];for(let b=0,_=f.length;b<_;b++){let I=f[b],A=d[b],w=p[b],R=x[b],M=g[b];if(I===void 0)continue;I.updateMatrix&&I.updateMatrix();let v=i._createAnimationTracks(I,A,w,R,M);if(v)for(let D=0;D<v.length;D++)m.push(v[D])}let T=new Ea(r,void 0,m);return Li(T,s),T})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(i.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Vw)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new to:l.length>1?u=new Lt:l.length===1?u=l[0]:u=new At,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Li(u,r),r.extensions&&gr(i,u,r),r.matrix!==void 0){let h=new Ke;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Lt;i.name&&(r.name=s.createUniqueName(i.name)),Li(r,i),i.extensions&&gr(t,r,i);let o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof vn||f instanceof Gt)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Cs[r.path]===Cs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Cs[r.path]){case Cs.weights:l=Si;break;case Cs.rotation:l=Ti;break;case Cs.translation:case Cs.scale:l=wi;break;default:switch(i.itemSize){case 1:l=Si;break;case 2:case 3:default:l=wi;break}break}let u=s.interpolation!==void 0?Uw[s.interpolation]:Ks,h=this._getArrayFromAccessor(i);for(let f=0,d=c.length;f<d;f++){let p=new l(c[f]+"."+Cs[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=$d(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Ti?Jd:Iu;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Hw(n,e,t){let i=e.attributes,s=new Nn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),a.normalized){let u=$d(So[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,c=new L;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=$d(So[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new wn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function $1(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(let o in i){let a=jd[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return rt.workingColorSpace!==rn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),Li(n,e),Hw(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Ow(n,e.targets,t):n})}var{sin:Xe,cos:Yt,pow:OC,PI:Cn,exp:ep,abs:Ps,max:Jn,min:Uu}=Math,Ls=2*Cn,zt=new $r,Ze=new Ht(54,1,.038,205),kn=new xu({antialias:!0,powerPreference:"high-performance"});kn.toneMapping=Cl;kn.toneMappingExposure=.98;document.body.prepend(kn.domElement);var tp=1,Ui=1,Gw=[74e4,17e5,26e5],Qa=document.querySelector("main");function ec(n=tp){tp=n;let{width:e,height:t}=Qa.getBoundingClientRect();Ze.aspect=e/t,Ze.updateProjectionMatrix(),kn.setPixelRatio(Math.min([2,2.4,3][Ui],devicePixelRatio,Math.sqrt(Gw[Ui]/(e*t)))*tp),kn.setSize(e,t)}ec();zt.fog=new oa(15381911,.0168);zt.add(new Aa(15331327,12350291,1.08));var fi=new Ts(16771278,3.02);fi.position.set(-7,7,-5);zt.add(fi);var ax=new Ts(16773085,.76);ax.position.set(2,4,6);zt.add(ax);fi.shadow.mapSize.set(1024,1024);Object.assign(fi.shadow.camera,{left:-4.15,right:4.15,top:4.15,bottom:-4.15,near:.2,far:23});fi.shadow.camera.updateProjectionMatrix();fi.shadow.normalBias=.007;fi.shadow.bias=-16e-5;kn.shadowMap.type=La;var ex=null;function Ou(n){Ui=Math.max(0,Math.min(2,n|0)),kn.shadowMap.enabled=fi.castShadow=Ui===2;let e=Math.min(kn.capabilities.getMaxAnisotropy(),[1,2,4][Ui]);for(let t of[$a.map,$a.normalMap,lp.map])t.anisotropy!==e&&(t.anisotropy=e,t.needsUpdate=!0);Ui||lx(),ec()}var Di=null,Pu=-1,tx=!1,nx=new St,To=new St,cx=new $r,Ww=new Qi(-1,1,1,-1,0,1),Rs={frame:{value:null},shape:{value:new ge},readout:{value:new L},barrel:{value:0},tick:{value:0},fringe:{value:0}},Xw=new hn({uniforms:Rs,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:`varying vec2 field;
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
 }`});cx.add(new ft(new Fn(2,2),Xw));function lx(){Di?.dispose(),Di=Rs.frame.value=null}function ux(n,e=!1,t=n-Pu){if(Ui===2&&Mt.children.length&&ex!==Mt.children[0]){ex=Mt.children[0],Mt.traverse(o=>{o.isMesh&&(o.castShadow=o.receiveShadow=!0)});for(let o of hp)o.receiveShadow=!0}if(kn.render(zt,Ze),!Ui||Ui===1&&!e){Pu=-1;return}let{width:i,height:s}=kn.domElement;(!Di||Di.image.width!==i||Di.image.height!==s)&&(lx(),Di=new ha(i,s),Di.minFilter=Di.magFilter=sn,Rs.frame.value=Di,Rs.shape.value.set(i*i,s*s).divideScalar(i*i+s*s)),kn.copyFramebufferToTexture(Di);let r=Rs.readout.value;if(To.copy(nx).invert().multiply(Ze.quaternion),tx===e&&Pu>=0&&t>0&&t<.1&&Math.abs(To.w)>.997){let o=(e?.004:.0015)*Math.sign(To.w)/t;r.set(To.y*o/Ze.aspect,-To.x*o,To.z*o).clampScalar(-.009,.009)}else r.setScalar(0);nx.copy(Ze.quaternion),Pu=n,tx=e,Rs.tick.value=Math.floor(n*60)%512,Rs.barrel.value=e?.77:.035,Rs.fringe.value=Ui===2?e?78e-5:34e-5:0,kn.render(cx,Ww)}function ap(n=zt){let e=new Lt;return n.add(e),e}function os(n,e,t,i=0,s=0,r=0){let o=new ft(e,t);return n.add(o),o.position.set(i,s,r),o}var xr=(n,e=.22,t=.46)=>new Zt({color:n,roughness:t,metalness:e}),qw=new Xt,ix=new Ss(1,28,16);function Ni(n,e,t,i,s,r,o,a){let c=os(n,qw,e,t,i,s);return c.scale.set(r,o,a),c}var ja=xr(5328457),Yw=xr(15781789,.56,.29),ip=xr(1579549,.43,.31),hx=xr(14163500),Kw=xr(11315620,.69,.29),Zw=new Wt({color:15135999}),sp=new ir;function rp(n,e=!0){let t=sp.load(n+".jpg");return e&&(t.colorSpace=Dt),t.wrapS=t.wrapT=vi,t}var fx=xr(16777215,.38,.55);fx.vertexColors=!0;function Jw(n){let e=[];for(let t of n.children){t.updateMatrix();let i=t.geometry.clone().applyMatrix4(t.matrix),s=new ct(new Float32Array(i.attributes.position.count*3),3);for(let r=0;r<s.count;r++)t.material.color.toArray(s.array,r*3);i.setAttribute("color",s),e.push(i)}return n.clear(),os(n,wu(e),fx),e.forEach(t=>t.dispose()),n}var Nu=fi.position.clone().normalize(),dx=new Float32Array(256*128*4);for(let n=0;n<128;n++)for(let e=0;e<256;e++){let t=Ls*((e+.5)/256-.5),i=Cn*((n+.5)/128-.5),s=Xe(i),r=Yt(i),o=Jn(0,1-r*Yt(t)*Nu.x-s*Nu.y-r*Xe(t)*Nu.z),a=s>.16+.105*Xe(6*t)+.045*Xe(17*t)+.012*Xe(65*t),c=a?.34+1.18*ep(-2.3*s):.19+.07*Xe(24*t+3*Xe(s*13))+.042*Yt(155*s),l=a?.64*ep(-17*o)+32*ep(-1350*o):0;dx.set([c+l,c*(a?.75:.51)+l,c*(a?.61:.32)+l,1],4*(n*256+e))}var cp=new js(Uint16Array.from(dx,ta.toHalfFloat),256,128,Mn,Es);cp.mapping=uo;cp.needsUpdate=!0;zt.environment=cp;zt.environmentIntensity=.73;var px=os(zt,new Ss(169,36,22),new hn({side:on,depthWrite:!1,uniforms:{key:{value:Nu},sector:{value:0}},vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;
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
 }`})),$a=new Zt({map:rp("rock"),normalMap:rp("cliffs",!1),vertexColors:!0,roughness:.96});$a.normalScale.set(.77,-.77);var lp=new co({map:rp("sand"),vertexColors:!0}),Fu=[],rs=168;function mx(n,e){let t=Ct.smoothstep(Ps(n),17,26);return-18.8-4.65*Ct.smoothstep(Ps(n),3,7)+t*(3.3+.92*Xe(7*e+n*.3)+.71*Yt(13*e-.24*n)+.28*Xe(49*e+n))+.063*Xe(2.2*n+14*e+1.4*Xe(e*7))+.035*Yt(4*n-26*e)}for(let n=0;n<8;n++){let e=ap();Fu.push(e);let t=new Fn(52,21,48,24),i=t.attributes,s=new ct(new Float32Array(i.position.count*3),3);for(let u=0;u<i.position.count;u++){let h=i.position.getX(u),f=(n*21+10.5-i.position.getY(u))/rs,d=Ls*f,x=(.76+.13*Xe(h*.52+5*d)+.081*Yt(h*.91-13*d))*(1-.61*Ct.smoothstep(Ps(h),3,12));i.position.setZ(u,mx(h,d)),i.uv.setXY(u,h*.091+.08*Xe(d*5),f*15+.11*Xe(h*.47)),s.setXYZ(u,.6*x,.253*x,.13*x)}t.setAttribute("color",s),t.computeVertexNormals(),os(e,t,lp).rotation.x=-Cn/2;let r=[],o=[],a=[],c=[];for(let u of[-1,1])for(let h=0;h<=46;h++)for(let f=0;f<=42;f++){let d=(n*21+f*.5)/rs,p=Ls*d+1.7*u,x=h*1.06-24,g=Xe(4*p+x*.03)+.45*Xe(9*p+.4)+.27*Xe(19*p-x*.084)+.083*Yt(55*p+.27*x),m=x+Uu(1,h*.13)*(4.3*Yt(6*p)+2.4*Xe(11*p)+.73*Xe(42*p)+.27*Xe(97*p)),T=m+.6*Xe(p*5)+.43*Yt(8*p+.4*m),b=.48*Xe(T*1.76)+.16*Xe(T*4.27)+.095*Yt(T*9.2),_=13.2+5*g+2.8*Xe(3*p)+b+x*.16+Jn(0,x-4)*.45,I=Ps(Xe(37*p+.055*m+.28*Xe(9*p)))**.32,A=Jn(18.7,_+11.6)+.18*Yt(131*p+m*.35)+.93*(1-I),w=r.length/3;r.push(u*A,m,f*.5-10.5);let R=Jn(.13,(.94+.13*Xe(3*T)+.071*Xe(9*T)+.2*Yt(7*p)-.25*Jn(0,g))*(.39+.61*Uu(1,h*.062))*(.65+.35*I)),M=.5+.5*Xe(T*.7+.95*Xe(p*9));o.push((1.01-.34*M)*R,(.436-.084*M)*R,.242*R),a.push(15*d+.114*Xe(p*6)+.019*m,T*.089+.05*Xe(p*4)),h&&f&&(u<0?c.push(w-44,w-1,w,w-44,w,w-43):c.push(w-44,w,w-1,w-44,w-43,w))}let l=new Nt;for(let[u,h,f]of[["position",r,3],["color",o,3],["uv",a,2]])l.setAttribute(u,new gt(h,f));l.setIndex(c),l.computeVertexNormals(),os(e,l,$a)}var Lu=new L,jw=new L;Fu.forEach((n,e)=>{let t=n.children[1].geometry.attributes.normal,i=Fu[(e+1)%8].children[1].geometry.attributes.normal;for(let s=0;s<94;s++){let r=43*s;Lu.fromBufferAttribute(t,r+42).add(jw.fromBufferAttribute(i,r)).normalize();for(let[o,a]of[[t,r+42],[i,r]])o.setXYZ(a,Lu.x,Lu.y,Lu.z)}});var up=new Fn(1,1,320,12),$w=up.attributes.position;for(let n=0;n<=12;n++)for(let e=0;e<=320;e++){let t=Ls*e/320,i=n/12,s=65+59*i+4*Xe(7*t+.8*i),r=-22+i*(39+8*Xe(t*5)+6*Xe(13*t+i)+3*Xe(39*t)+.82*Yt(113*t))+3*Xe(i*13+3*t);$w.setXYZ(n*321+e,s*Yt(t),r,s*Xe(t))}up.computeVertexNormals();os(zt,up,new co({color:9589816,side:tn}));var _r=n=>(n-1.5)*1.76,gx=[],wo=23.5,Bn=ap();for(let n of[-.47,-.25,-.12])Ni(Bn,ja,0,n,0,8.35,n===-.25?.38:.055,.49);for(let n=0;n<4;n++){let e=_r(n);Ni(Bn,ip,e,-.083,0,.45,.09,.52);for(let t of[-1,1])Ni(Bn,Kw,e+t*.136,-.039,0,.06,.14,.21),Ni(Bn,hx,e+t*.14,-.3,.255,.065,.27,.017).rotation.z=.43}for(let n of[-1,1]){Ni(Bn,ja,1.9*n,-10,0,.21,20,.31),Ni(Bn,ja,2.87*n,-1.52,0,.15,3.01,.21).rotation.z=-n*.73,Ni(Bn,hx,4*n,-.3,0,.41,.45,.54),Ni(Bn,ja,4*n,.14,0,.05,.52,.05),Ni(Bn,Zw,4*n,.42,0,.082,.12,.082);for(let e=0;e<4;e++)Ni(Bn,ja,0,-2.34-4*e,0,.109,5.48,.12).rotation.z=n*.75}Jw(Bn);for(let n=0;n<6;n++){let e=Bn.clone();zt.add(e),gx.push(e)}Bn.removeFromParent();var Qw=[0,1,2,3,1,0].map((n,e)=>{let t=Y1(n),i=e%2===0;return t.position.x=i?-13.5:13.5,t.rotation.y=i?0:Cn,zt.add(t),t}),hp=[],xx=xr(8947587,.73,.29),_x={value:0};xx.onBeforeCompile=n=>{n.uniforms.lay=_x,n.vertexShader=`varying vec2 cableUV;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   cableUV=uv;`),n.fragmentShader=`uniform float lay;varying vec2 cableUV;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   float a=6.2831853*(cableUV.x*8.+cableUV.y*1560.+lay);
   float strand=(1.-smoothstep(.44,3.3,fwidth(a)))*(.55*cos(a)+.15*sin(2.*a));
   diffuseColor.rgb*=.88+strand;`)};for(let n=0;n<4;n++){let e=new bi(.032,.032,117,10,234,!0);e.rotateX(-Cn/2),e.translate(0,0,-49.5);let t=os(zt,e,xx,_r(n),0,0);hp.push(t)}var fp=1,yx=!0,sx=!1,vx=()=>!1,Mx=n=>{fp=n?0:1},bx=n=>{yx=n},Sx=n=>{vx=n},Is=n=>fp*-.39*Yt(Cn*n/wo)**2;function Tx(n,e,t,i){_x.value=n/.075%1,Fu.forEach((r,o)=>r.position.z=((o*21+n+147)%rs+rs)%rs-147),gx.forEach((r,o)=>{r.position.z=((n+wo/2+o*wo+110)%(6*wo)+6*wo)%(6*wo)-110,r.visible=Ze.position.y>0||Ps(r.position.z-Ze.position.z)>.6}),Qw.forEach((r,o)=>{let a=r.position.z=((n+o*28+150)%rs+rs)%rs-150;r.visible=yx&&!vx(n-a)});let s=!fp&&!t;if(!s||!sx)for(let r of hp){let o=r.geometry.attributes.position;for(let a=0;a<=234;a++){let c=o.getZ(a*11),l=Is(n-c)-t*Jn(0,1-Ps(r.position.x-e))*Jn(0,1-Ps(c)/8);for(let u=0;u<11;u++)o.setY(a*11+u,l+.032*Yt(Ls*u/10))}o.needsUpdate=!0}sx=s,px.position.copy(Ze.position)}var Mt=ap(),qt={},e2=[14604490,13780772,3437995,14002791,4277578],op;function tc(n){if(!op)return;let e=op.color.setHex(e2[n]);Mt.traverse(t=>{if(!t.isSkinnedMesh)return;let{color:i,uv1:s}=t.geometry.attributes;for(let r=0;r<i.count;r++){let o=Ct.smoothstep(s.getX(r),.39,.58);i.setXYZ(r,e.r*(1-o)+.055*o,e.g*(1-o)+.06*o,e.b*(1-o)+.068*o)}i.needsUpdate=!0})}async function wx(){let[n,e,t]=await Promise.all([new Ru().loadAsync("Automaton.gltf"),sp.loadAsync("shell.jpg"),sp.loadAsync("normal.jpg")]),i=n.scene;Mt.add(i),e.flipY=t.flipY=!1,e.colorSpace=Dt,i.traverse(o=>{if(o.isBone&&(qt[o.name]=o),o.isSkinnedMesh){o.frustumCulled=!1;let a=o.geometry,c=a.attributes.uv1,l=new ct(new Float32Array(c.count*3),3);for(let u=0;u<c.count;u++){let h=Ct.smoothstep(c.getX(u),.39,.58);l.setXYZ(u,1-.94*h,.77-.704*h,.51-.43*h)}a.setAttribute("color",l),o.material=new Zt({map:e,normalMap:t,vertexColors:!0,metalness:.39,roughness:.36})}});let{Chest:s,Skull:r}=qt;s.attach(r);for(let o=0;o<2;o++){s.attach(qt["Upper"+o]);for(let a of[["Thigh","Shin","Shoe"],["Upper","Lower","Wrist","Grip"]])for(let c=1;c<a.length;c++)qt[a[c-1]+o].attach(qt[a[c]+o])}for(let o=0;o<2;o++)os(qt["Upper"+o],ix,ip,0,-.01,0).scale.set(.057,.058,.053),os(s,ix,ip,-.01,.4,(o*2-1)*.13).scale.set(.068,.082,.04);op=Yw.clone(),await p1(zt,Mt,qt)}var t2=Ct.clamp,rx=new L(0,-1,0),Du=new L,ox=new L,Ja=new L,n2=new L,np=new St;function Ex({x:n,travel:e,down:t,h:i,lift:s,lean:r,clock:o,load:a,menu:c,impact:l,drive:u,tilt:h,direction:f,stride:d,phase:p}){Mt.visible=!0;let x=Is(e)-a,g=Cn*p,m=c?0:1,T=.032*Xe(g)+.068*r+.04*h,b=.15*l*(1-.85*t),_=m*(1-t)*(1-s),I=.85-.37*t-.06*s-b-(.018*Yt(Ls*p)*(1-_)+.035*Yt(Ls*(p-.36))*_)+.03*u-.02*_,A=[];for(let R=0;R<2;R++){let M=R*2-1,v=((p+R)%2+2)%2,D=Jn(0,v-1),P=Xe(Cn*D)**2,F=d*(.5-v+2*Ct.smoothstep(D,0,1)),W=.159*P,X=-.28*P;if(_>0){let Pe=Jn(0,(v-.72)/1.28),Ye=Ct.lerp,nt=Pe>0?-.42+.72*Ct.smoothstep(Pe,.12,.95):.3-.72*v/.72,G=.36*Xe(Cn*Pe**.62)**1.6,z=Pe>0?-.5*(1-Ct.smoothstep(Pe,.3,.8))-.4*Xe(Cn*Uu(1,Pe*1.6))+.25*Xe(Cn*Jn(0,Pe*2-1)):-.5*Ct.smoothstep(v,.72*.6,.72);F=Ye(F,nt,_),W=Ye(W,G,_),X=Ye(X,z,_),P=Ye(P,.35*Xe(Cn*Pe),_)}let V=Ct.lerp(F,M*(f?f*.19:.22),s),se=e+(c?-V:V),fe=.092+(Is(se)-Is(e)+a*Ps(V)/8)*(1-s)+W*(1-s)+s*(f?.14+M*f*.07:.21+M*.08),ce=M*(.1*P*(1-s)+.11*s-.1032)-T;I=Uu(I,fe+Math.sqrt(Jn(.01,.829**2-V**2-ce**2))),A.push({forward:V,z:fe,s:M,swing:P,across:ce,station:se,pitch:X})}Mt.position.set(n+(c?-T:T),x+I+i,0),Mt.rotation.set(0,c?-Cn/2:Cn/2,0,"YXZ");let w=-.068-.085*m-.06*_-.5*t-.9*b+.11*u+.02*Xe(2*g-.5);qt.Chest.rotation.set(r,(.08+.08*_)*Yt(g-.25),w),qt.Skull.rotation.set(-r*.86,.08*Xe(o*1.1)+.22*h,-w*.83-.09),A.forEach(({forward:R,z:M,s:v,swing:D,across:P,station:F,pitch:W},X)=>{Du.set(R,M-I,P);let V=t2(Du.length(),.04,.8299),se=(V*V+.42**2-.41**2)/(2*V);Ja.copy(Du).normalize(),ox.set(1,0,.22*v).projectOnPlane(Ja).normalize(),Ja.multiplyScalar(se).addScaledVector(ox,Math.sqrt(Jn(0,.42**2-se**2)));let K=qt["Thigh"+X].quaternion.setFromUnitVectors(rx,n2.copy(Ja).normalize());np.setFromUnitVectors(rx,Du.sub(Ja).normalize()),qt["Shin"+X].quaternion.copy(K).invert().multiply(np);let fe=qt["Shoe"+X];fe.quaternion.copy(np).invert(),fe.rotateZ((c?-1:1)*Math.atan2(Is(F+.08)-Is(F-.08),.16)+W-.32*s);let ce=(.88-.3*m-.4*_-.31*t+.09*(1-_)*Xe(o*2.6+X)+.38*s+.49*l)*(1-.64*u)-v*.23*h,Se=v*Yt(g-.2*_-.38*(1-_)),Ye=(.14-.2*_+(.23+.36*m+.08*_)*Se)*(1-s)*(1-u)+u*(f?1.33-.45*v*f:1.76)+.19*t+.14*s;qt["Upper"+X].rotation.set(-v*ce-r,-v*(.14+.12*_),Ye,"ZYX"),qt["Lower"+X].rotation.set(-v*.17*(1-_),0,.46+.22*m+.8*_+.18*Se-.3*u+.32*t),qt["Wrist"+X].rotation.set(v*(.13+.17*s+.19*l)+r,0,.08*v*Xe(g-.65)+.14*l),qt["Grip"+X].rotation.x=v*(.12+.24*t+.16*s-.1*u)})}function Bu(n){px.material.uniforms.sector.value=n,zt.fog.color.setHex([15381911,12428970,3749174][n]),zt.fog.density=[.0168,.024,.005][n],fi.color.setHex([16771278,16761488,16382719][n]),fi.intensity=[3.02,2.26,4.26][n],zt.environmentIntensity=[.73,.59,.36][n];for(let e of[$a,lp])e.color.setRGB(...[[1,1,1],[.85,.91,1.05],[.57,1.18,2.02]][n])}function dp(n,e){return mx(n,Ls*(10.5-e)/rs)}var xt={schema:2,rulesVersion:8,devSwitchDefault:!1,webDefault:!0,devSeed:62,tickHz:120,leadInMs:2e3,readMs:[1100,900,750],minWindowMs:[300,230,180],kinds:["jump","duck","either","block","deck","gap","trip"],motions:["static","oncoming","slide","fold","piston"],powers:["coin","magnet","amplifier","servos","thruster","sky"],hazards:[{id:"crate",kind:0,motion:0,lengthCm:50,lowCm:0,highCm:45},{id:"scanner",kind:1,motion:0,lengthCm:40,lowCm:125,highCm:270},{id:"array",kind:3,motion:0,lengthCm:40,lowCm:0,highCm:420},{id:"hauler",kind:4,motion:0,lengthCm:0,lowCm:0,highCm:230},{id:"ramp",kind:4,motion:0,lengthCm:0,lowCm:0,highCm:230},{id:"shuttle",kind:4,motion:1,lengthCm:0,lowCm:0,highCm:230},{id:"pulse",kind:0,motion:0,lengthCm:20,lowCm:0,highCm:45},{id:"split",kind:5,motion:0,lengthCm:260,lowCm:0,highCm:0},{id:"clamp",kind:3,motion:2,lengthCm:80,lowCm:0,highCm:420},{id:"duct",kind:1,motion:0,lengthCm:0,lowCm:125,highCm:270},{id:"wings",kind:3,motion:3,lengthCm:60,lowCm:0,highCm:420},{id:"piston",kind:3,motion:4,lengthCm:90,lowCm:0,highCm:420},{id:"broken",kind:5,motion:0,lengthCm:0,lowCm:0,highCm:0},{id:"beam",kind:2,motion:0,lengthCm:40,lowCm:120,highCm:135},{id:"sensor",kind:6,motion:0,lengthCm:50,lowCm:0,highCm:40}],bands:[[[0,0,850,1500],[2e4,18100,960,1337],[45e3,44225,1130,1162],[75e3,80930,1317,1025],[12e4,144605,1513,975],[18e4,241505,1717,931],[3e5,461825,1955,900]],[[0,0,1e3,1200],[2e4,21300,1130,1070],[45e3,52050,1330,930],[75e3,95250,1550,820],[12e4,170175,1780,780],[18e4,284175,2020,745],[3e5,543375,2300,720]],[[0,0,1200,1050],[2e4,25500,1350,930],[45e3,61750,1550,840],[75e3,111700,1780,780],[12e4,196750,2e3,750],[18e4,322750,2200,730],[3e5,598750,2400,715]]],mix:[[[0,10,0,0,0,0],[25e3,8,3,0,0,0],[5e4,3,6,2,0,0],[9e4,1,4,5,1,0],[15e4,0,2,5,3,0],[24e4,0,1,4,5,1]],[[0,10,0,0,0,0],[12e3,8,4,0,0,0],[28e3,2,6,4,0,0],[45e3,0,2,6,3,0],[75e3,0,0,5,6,0],[13e4,0,0,3,7,4],[2e5,0,0,2,7,10],[3e5,0,0,1,6,14]],[[0,6,4,0,0,0],[12e3,2,5,4,0,0],[3e4,0,2,6,3,0],[6e4,0,0,5,6,1],[12e4,0,0,2,7,10],[24e4,0,0,1,6,14]]],chunks:[{id:"yard_gate",tier:0,weight:3,beats:[[100,0,-1],[80,0,-1],[110,0,-1],[110,0,-1],[100,1,-1],[100,1,-1],[100,2,-1]],objects:[[3,1,1,0,1,0,0],[3,2,2,0,1,0,0],[0,0,0,2,2,0,0],[0,1,1,2,2,0,0],[1,2,2,2,2,0,0],[0,3,3,2,2,0,0],[1,0,0,3,3,0,0],[0,1,1,3,3,0,0],[0,2,2,3,3,0,0],[1,3,3,3,3,0,0],[3,0,0,4,5,0,0],[0,2,2,4,4,0,0],[3,3,3,4,5,0,0],[1,2,2,5,5,0,0],[3,0,0,6,6,0,0],[3,1,1,6,6,0,0],[0,3,3,6,6,0,0]]},{id:"first_climb",tier:0,weight:3,beats:[[100,1,-1],[90,1,-1],[100,1,-1],[70,1,-1],[120,1,-1]],objects:[[3,0,0,0,3,0,0],[4,1,1,0,3,0,0],[3,2,2,0,3,0,0],[3,3,3,0,3,0,0],[0,1,1,2,2,1,0],[1,0,0,4,4,0,0],[0,1,1,4,4,0,0],[1,2,2,4,4,0,0],[0,3,3,4,4,0,0]]},{id:"slalom_start",tier:0,weight:3,beats:[[100,0,-1],[100,1,-1],[100,2,-1],[100,2,-1]],objects:[[2,1,1,0,0,0,0],[11,2,2,0,0,0,0],[2,3,3,0,0,0,0],[2,0,0,1,1,0,0],[0,2,2,1,1,0,0],[2,3,3,1,1,0,0],[2,0,0,2,2,0,0],[2,1,1,2,2,0,0],[1,3,3,2,2,0,0],[0,0,0,3,3,0,0],[1,1,1,3,3,0,0],[2,3,3,3,3,0,0]]},{id:"split_yard",tier:0,weight:3,beats:[[100,1,3],[90,1,3],[100,1,3],[70,1,3],[120,1,-1]],objects:[[3,0,0,0,3,0,0],[4,1,1,0,3,0,0],[3,2,2,0,3,0,0],[0,3,3,2,2,0,0],[0,1,1,2,2,1,0],[0,0,0,4,4,0,0],[1,1,1,4,4,0,0],[1,2,2,4,4,0,0],[0,3,3,4,4,0,0]]},{id:"shuttle_warning",tier:1,weight:3,beats:[[100,2,-1],[100,2,-1],[100,1,-1],[100,0,-1],[80,0,-1],[110,0,-1]],objects:[[3,0,0,0,1,0,0],[5,1,1,0,1,0,0],[0,2,2,0,0,0,0],[3,3,3,0,1,0,0],[1,2,2,1,1,0,0],[0,0,0,2,2,0,0],[0,2,2,2,2,0,0],[0,3,3,2,2,0,0],[5,1,1,3,4,0,0],[5,2,2,3,4,0,0],[0,0,0,4,4,0,0],[1,0,0,5,5,0,0],[1,1,1,5,5,0,0],[0,2,2,5,5,0,0],[1,3,3,5,5,0,0]]},{id:"roof_hop",tier:1,weight:3,beats:[[100,0,-1],[100,0,-1],[100,0,-1],[90,1,-1],[90,1,-1],[80,1,-1],[120,1,-1],[105,1,-1]],objects:[[4,0,0,0,5,0,0],[3,1,1,0,4,0,0],[0,2,2,0,0,0,0],[3,3,3,0,5,0,0],[1,2,2,1,1,0,0],[3,2,2,2,5,0,0],[0,1,1,2,2,1,0],[0,2,2,4,4,1,0],[0,0,0,6,6,0,0],[0,1,1,6,6,0,0],[0,2,2,6,6,0,0],[0,3,3,6,6,0,0],[1,0,0,7,7,0,0],[1,1,1,7,7,0,0],[1,2,2,7,7,0,0],[1,3,3,7,7,0,0]]},{id:"zigzag_yard",tier:1,weight:3,beats:[[100,2,-1],[100,2,-1],[100,1,-1],[80,1,-1],[100,0,-1],[80,0,-1]],objects:[[3,0,0,0,1,0,0],[3,1,1,0,1,0,0],[0,3,3,0,0,0,0],[1,2,2,1,1,0,0],[3,0,0,2,3,0,0],[3,2,2,2,3,0,0],[3,3,3,2,3,0,0],[3,1,1,4,5,0,0],[3,2,2,4,5,0,0],[3,3,3,4,5,0,0],[0,0,0,5,5,0,0]]},{id:"rhythm",tier:1,weight:3,beats:[[100,1,-1],[105,1,-1],[100,1,-1],[100,1,-1],[100,1,-1]],objects:[[0,0,0,0,0,0,0],[0,1,1,0,0,0,0],[0,2,2,0,0,0,0],[0,3,3,0,0,0,0],[1,0,0,1,1,0,0],[1,1,1,1,1,0,0],[1,2,2,1,1,0,0],[1,3,3,1,1,0,0],[13,0,0,2,2,0,0],[13,1,1,2,2,0,0],[13,2,2,2,2,0,0],[13,3,3,2,2,0,0],[3,0,0,3,4,0,0],[0,1,1,3,3,0,0],[3,2,2,3,4,0,0],[0,3,3,3,3,0,0],[1,1,1,4,4,0,0],[1,3,3,4,4,0,0]]},{id:"oncoming_pair",tier:1,weight:3,beats:[[100,1,-1],[100,1,-1],[100,2,-1],[100,2,-1],[110,2,-1]],objects:[[5,0,0,0,1,0,0],[0,2,2,0,0,0,0],[5,3,3,0,1,0,0],[1,2,2,1,1,0,0],[0,0,0,2,2,0,0],[5,1,1,2,3,0,0],[5,3,3,2,3,0,0],[1,0,0,3,3,0,0],[6,0,0,4,4,0,0],[6,1,1,4,4,0,0],[6,2,2,4,4,0,0],[6,3,3,4,4,0,0]]},{id:"coolant_run",tier:1,weight:3,beats:[[100,0,1],[100,0,1],[100,0,1],[90,0,1],[120,0,-1]],objects:[[4,0,0,0,3,0,0],[9,1,1,0,1,0,0],[3,3,3,0,3,0,0],[0,2,2,1,1,0,0],[1,2,2,2,2,0,0],[0,0,0,2,2,1,0],[0,1,1,3,3,0,0],[0,2,2,3,3,0,0],[1,0,0,4,4,0,0],[0,1,1,4,4,0,0],[0,2,2,4,4,0,0],[1,3,3,4,4,0,0]]},{id:"clamp_works",tier:1,weight:3,beats:[[100,0,-1],[100,1,-1],[100,2,-1],[100,2,-1],[100,2,-1]],objects:[[8,1,0,0,0,0,0],[2,3,3,0,0,0,0],[2,0,0,1,1,0,0],[0,1,1,1,1,0,0],[8,2,3,1,1,0,0],[10,0,0,2,2,0,0],[10,1,0,2,2,0,0],[0,3,3,2,2,0,0],[11,0,0,3,3,0,0],[2,1,1,3,3,0,0],[8,3,2,3,3,0,0],[0,0,0,4,4,0,0],[0,1,1,4,4,0,0],[1,2,2,4,4,0,0],[1,3,3,4,4,0,0]]},{id:"sensor_field",tier:1,weight:3,beats:[[100,1,-1],[100,2,-1],[100,2,-1],[100,1,-1],[110,1,-1]],objects:[[14,0,0,0,0,0,0],[0,1,1,0,0,0,0],[14,2,2,0,0,0,0],[0,3,3,0,0,0,0],[3,0,0,1,2,0,0],[14,1,1,1,1,0,0],[3,3,3,1,2,0,0],[14,2,2,2,2,0,0],[11,0,0,3,3,0,0],[1,2,2,3,3,0,0],[11,3,3,3,3,0,0],[7,0,0,4,4,0,0],[7,1,1,4,4,0,0],[7,2,2,4,4,0,0],[7,3,3,4,4,0,0]]},{id:"bridge_gap",tier:1,weight:3,beats:[[100,2,-1],[90,2,-1],[100,2,-1],[60,2,-1],[80,2,-1],[120,2,-1]],objects:[[3,0,0,0,2,0,1],[3,1,1,0,2,0,0],[4,2,2,0,2,0,1],[3,3,3,0,2,0,0],[0,2,2,2,2,1,0],[3,0,0,3,4,0,0],[3,2,2,3,4,0,0],[1,0,0,5,5,0,0],[0,1,1,5,5,0,0],[1,2,2,5,5,0,0],[0,3,3,5,5,0,0]]},{id:"broken_line",tier:1,weight:3,beats:[[100,2,-1],[100,2,-1],[100,1,-1],[100,1,-1]],objects:[[12,0,0,0,1,0,0],[12,1,1,0,1,0,0],[3,3,3,0,1,0,0],[1,2,2,1,1,0,0],[0,0,0,2,2,0,0],[12,2,2,2,3,0,0],[12,3,3,2,3,0,0],[1,0,0,3,3,0,0],[0,1,1,3,3,0,0]]},{id:"piston_stairs",tier:1,weight:3,beats:[[100,3,-1],[90,2,-1],[90,1,-1],[90,0,-1],[110,0,-1]],objects:[[11,0,0,0,0,0,0],[11,1,1,0,0,0,0],[11,2,2,0,0,0,0],[11,0,0,1,1,0,0],[11,1,1,1,1,0,0],[11,3,3,1,1,0,0],[11,0,0,2,2,0,0],[11,2,2,2,2,0,0],[11,3,3,2,2,0,0],[11,1,1,3,3,0,0],[11,2,2,3,3,0,0],[11,3,3,3,3,0,0],[0,0,0,4,4,0,0],[0,1,1,4,4,0,0],[0,2,2,4,4,0,0],[0,3,3,4,4,0,0]]},{id:"roof_fork",tier:1,weight:3,beats:[[100,1,0],[100,1,0],[100,1,0],[100,1,0],[60,1,0],[120,1,-1]],objects:[[4,1,1,0,4,0,0],[3,2,2,0,4,0,0],[3,3,3,0,4,0,0],[0,0,0,1,1,0,0],[1,0,0,2,2,0,0],[1,2,2,2,2,1,0],[0,0,0,3,3,0,0],[13,0,0,5,5,0,0],[13,1,1,5,5,0,0],[13,2,2,5,5,0,0],[13,3,3,5,5,0,0]]},{id:"weave_shuttles",tier:1,weight:3,beats:[[100,0,-1],[100,0,-1],[100,1,-1],[100,1,-1],[110,1,-1]],objects:[[5,1,1,0,1,0,0],[3,3,3,0,1,0,0],[0,0,0,1,1,0,0],[5,0,0,2,3,0,0],[3,2,2,2,3,0,0],[0,1,1,3,3,0,0],[1,0,0,4,4,0,0],[1,1,1,4,4,0,0],[1,2,2,4,4,0,0],[1,3,3,4,4,0,0]]},{id:"skyline",tier:2,weight:3,beats:[[100,1,-1],[90,1,-1],[100,1,-1],[100,0,-1],[60,0,-1],[80,0,-1],[120,0,-1]],objects:[[3,0,0,0,3,0,1],[4,1,1,0,3,0,0],[3,2,2,0,2,0,0],[3,3,3,0,3,0,0],[1,1,1,2,2,1,0],[0,0,0,3,3,1,0],[3,0,0,4,5,0,0],[3,2,2,4,5,0,0],[0,0,0,5,5,1,0],[0,0,0,6,6,0,0],[0,1,1,6,6,0,0],[0,2,2,6,6,0,0],[0,3,3,6,6,0,0]]},{id:"gauntlet",tier:2,weight:3,beats:[[100,1,-1],[90,1,-1],[100,1,-1],[100,2,-1],[90,2,-1],[100,2,-1]],objects:[[3,0,0,0,2,0,0],[3,2,2,0,2,0,0],[3,3,3,0,2,0,0],[0,1,1,1,1,0,0],[1,1,1,2,2,0,0],[3,0,0,3,5,0,0],[3,1,1,3,5,0,0],[3,3,3,3,5,0,0],[0,2,2,4,4,0,0],[1,2,2,5,5,0,0]]},{id:"rush_hour",tier:2,weight:3,beats:[[100,2,-1],[100,2,-1],[110,0,-1],[100,0,-1],[110,1,-1],[90,1,-1],[110,1,-1]],objects:[[5,0,0,0,1,0,0],[5,1,1,0,1,0,0],[5,3,3,0,1,0,0],[0,2,2,1,1,0,0],[5,1,1,2,3,0,0],[5,2,2,2,3,0,0],[5,3,3,2,3,0,0],[1,0,0,3,3,0,0],[5,0,0,4,5,0,0],[5,2,2,4,5,0,0],[5,3,3,4,5,0,0],[13,1,1,5,5,0,0],[6,0,0,6,6,0,0],[6,1,1,6,6,0,0],[6,2,2,6,6,0,0],[6,3,3,6,6,0,0]]},{id:"dive_drill",tier:2,weight:3,beats:[[100,1,-1],[95,1,-1],[95,1,-1],[95,1,-1],[50,1,-1],[100,1,-1]],objects:[[0,0,0,0,0,0,0],[0,1,1,0,0,0,0],[0,2,2,0,0,0,0],[0,3,3,0,0,0,0],[1,0,0,1,1,0,0],[1,1,1,1,1,0,0],[1,2,2,1,1,0,0],[1,3,3,1,1,0,0],[0,0,0,2,2,0,0],[0,1,1,2,2,0,0],[0,2,2,2,2,0,0],[0,3,3,2,2,0,0],[9,0,0,3,4,0,0],[9,1,1,3,4,0,0],[9,2,2,3,4,0,0],[9,3,3,3,4,0,0],[13,0,0,5,5,0,0],[13,1,1,5,5,0,0],[13,2,2,5,5,0,0],[13,3,3,5,5,0,0]]},{id:"machine_shop",tier:2,weight:3,beats:[[100,1,-1],[110,3,-1],[130,0,-1],[100,1,-1],[110,1,-1]],objects:[[8,0,1,0,0,0,0],[10,2,2,0,0,0,0],[10,3,2,0,0,0,0],[10,0,0,1,1,0,0],[10,1,0,1,1,0,0],[8,2,3,1,1,0,0],[8,1,0,2,2,0,0],[10,2,2,2,2,0,0],[10,3,2,2,2,0,0],[11,0,0,3,3,0,0],[11,2,2,3,3,0,0],[8,3,2,3,3,0,0],[7,0,0,4,4,0,0],[7,1,1,4,4,0,0],[7,2,2,4,4,0,0],[7,3,3,4,4,0,0]]},{id:"fracture",tier:2,weight:3,beats:[[100,1,-1],[100,1,-1],[100,2,-1],[100,2,-1],[100,1,-1],[80,1,-1]],objects:[[12,0,0,0,1,0,0],[12,2,2,0,1,0,0],[12,3,3,0,1,0,0],[0,1,1,1,1,0,0],[12,0,0,2,3,0,0],[12,1,1,2,3,0,0],[12,3,3,2,3,0,0],[1,2,2,3,3,0,0],[12,0,0,4,5,0,0],[12,2,2,4,5,0,0],[12,3,3,4,5,0,0],[0,1,1,5,5,0,0]]},{id:"high_road",tier:2,weight:3,beats:[[100,0,1],[100,0,1],[100,0,1],[100,0,1],[60,0,1],[90,0,1],[120,0,-1]],objects:[[4,0,0,0,3,0,1],[3,2,2,0,3,0,0],[3,3,3,0,3,0,0],[0,1,1,1,1,0,0],[1,1,1,2,2,0,0],[0,0,0,2,2,1,0],[0,1,1,3,3,0,0],[3,0,0,4,5,0,0],[3,2,2,4,5,0,0],[3,3,3,4,5,0,0],[1,1,1,5,5,0,0],[1,0,0,6,6,0,0],[1,1,1,6,6,0,0],[1,2,2,6,6,0,0],[1,3,3,6,6,0,0]]},{id:"crossfire",tier:2,weight:3,beats:[[100,2,-1],[100,2,-1],[100,0,-1],[90,0,-1],[100,1,-1],[100,1,-1]],objects:[[3,0,0,0,1,0,0],[5,1,1,0,1,0,0],[3,3,3,0,1,0,0],[0,2,2,1,1,0,0],[3,1,1,2,3,0,0],[5,2,2,2,3,0,0],[3,3,3,2,3,0,0],[0,0,0,3,3,0,0],[3,0,0,4,5,0,0],[5,2,2,4,5,0,0],[5,3,3,4,5,0,0],[1,1,1,5,5,0,0]]},{id:"stepping",tier:2,weight:3,beats:[[100,0,-1],[100,0,-1],[80,1,-1],[90,1,-1],[80,2,-1],[80,2,-1],[120,2,-1]],objects:[[4,0,0,0,1,0,0],[3,1,1,0,3,0,0],[3,2,2,0,5,0,0],[3,3,3,0,5,0,0],[0,1,1,3,3,1,0],[3,0,0,4,5,0,0],[0,0,0,6,6,0,0],[0,1,1,6,6,0,0],[0,2,2,6,6,0,0],[0,3,3,6,6,0,0]]},{id:"needle",tier:2,weight:3,beats:[[100,2,-1],[85,1,-1],[85,0,-1],[85,1,-1],[85,2,-1],[85,3,-1],[100,3,-1]],objects:[[2,0,0,0,0,0,0],[2,1,1,0,0,0,0],[2,3,3,0,0,0,0],[2,0,0,1,1,0,0],[2,2,2,1,1,0,0],[2,3,3,1,1,0,0],[2,1,1,2,2,0,0],[2,2,2,2,2,0,0],[2,3,3,2,2,0,0],[2,0,0,3,3,0,0],[2,2,2,3,3,0,0],[2,3,3,3,3,0,0],[2,0,0,4,4,0,0],[2,1,1,4,4,0,0],[2,3,3,4,4,0,0],[2,0,0,5,5,0,0],[2,1,1,5,5,0,0],[2,2,2,5,5,0,0],[1,0,0,6,6,0,0],[1,1,1,6,6,0,0],[1,2,2,6,6,0,0],[1,3,3,6,6,0,0]]},{id:"duct_maze",tier:2,weight:3,beats:[[100,1,-1],[70,1,-1],[100,2,-1],[90,2,-1],[100,2,-1]],objects:[[3,0,0,0,1,0,0],[9,1,1,0,1,0,0],[9,2,2,0,1,0,0],[3,3,3,0,1,0,0],[9,0,0,2,3,0,0],[3,1,1,2,3,0,0],[3,3,3,2,3,0,0],[0,2,2,3,3,0,0],[14,0,0,4,4,0,0],[14,1,1,4,4,0,0],[14,2,2,4,4,0,0],[14,3,3,4,4,0,0]]},{id:"switchback",tier:2,weight:3,beats:[[100,1,-1],[100,1,-1],[100,1,-1],[100,2,-1],[100,2,-1],[100,3,-1]],objects:[[2,0,0,0,0,0,0],[0,1,1,0,0,0,0],[0,2,2,0,0,0,0],[2,3,3,0,0,0,0],[3,0,0,1,2,0,0],[3,2,2,1,2,0,0],[2,3,3,1,1,0,0],[1,1,1,2,2,0,0],[3,0,0,3,4,0,0],[3,1,1,3,4,0,0],[2,3,3,3,3,0,0],[0,2,2,4,4,0,0],[2,0,0,5,5,0,0],[2,1,1,5,5,0,0],[2,2,2,5,5,0,0],[1,3,3,5,5,0,0]]},{id:"rooftop_run",tier:2,weight:3,beats:[[100,2,-1],[90,2,-1],[100,2,-1],[110,1,-1],[100,0,-1],[60,0,-1],[80,0,-1],[120,0,-1]],objects:[[3,0,0,0,4,0,1],[3,1,1,0,4,0,0],[4,2,2,0,4,0,1],[3,3,3,0,4,0,1],[0,2,2,2,2,1,0],[1,1,1,3,3,1,0],[0,0,0,4,4,1,0],[3,0,0,5,6,0,0],[3,2,2,5,6,0,0],[3,3,3,5,6,0,0],[0,0,0,7,7,0,0],[0,1,1,7,7,0,0],[0,2,2,7,7,0,0],[0,3,3,7,7,0,0]]},{id:"split_convoy",tier:1,weight:3,beats:[[100,2,1],[100,2,1],[100,2,1],[100,2,1],[100,2,1],[120,2,-1]],objects:[[5,0,0,0,1,0,0],[4,2,2,0,4,0,0],[5,3,3,0,1,0,0],[0,1,1,1,1,0,0],[1,1,1,2,2,0,0],[3,3,3,2,4,0,0],[3,0,0,3,4,0,0],[0,1,1,3,3,0,0],[1,1,1,4,4,0,0],[0,0,0,5,5,0,0],[0,1,1,5,5,0,0],[0,2,2,5,5,0,0],[0,3,3,5,5,0,0]]},{id:"breather",tier:9,weight:1,beats:[[100,1,-1],[90,2,-1],[90,2,-1],[90,1,-1]],objects:[[0,0,0,2,2,0,0],[0,3,3,2,2,0,0]]},{id:"warm_hops",tier:3,weight:3,beats:[[100,1,-1],[100,1,-1],[100,1,-1],[100,1,-1]],objects:[[0,1,1,0,0,0,0],[0,2,2,0,0,0,0],[1,1,1,2,2,0,0],[1,2,2,2,2,0,0],[0,1,1,3,3,0,0],[0,2,2,3,3,0,0]]},{id:"warm_side",tier:3,weight:3,beats:[[100,0,-1],[100,0,-1],[100,0,-1],[100,0,-1]],objects:[[2,1,1,0,0,0,0],[2,2,2,0,0,0,0],[0,0,0,1,1,0,0],[0,3,3,1,1,0,0],[1,0,0,3,3,0,0],[1,3,3,3,3,0,0]]},{id:"warm_semi",tier:3,weight:3,beats:[[100,0,-1],[100,0,-1],[110,0,-1],[100,0,-1]],objects:[[3,1,1,0,1,0,0],[3,2,2,0,1,0,0],[0,0,0,1,1,0,0],[0,3,3,1,1,0,0],[1,0,0,3,3,0,0],[1,3,3,3,3,0,0]]},{id:"warm_ramp",tier:3,weight:3,beats:[[100,1,-1],[100,1,-1],[120,1,-1],[100,1,-1]],objects:[[4,1,1,0,1,0,0],[4,2,2,0,1,0,0],[0,1,1,1,1,1,0],[0,2,2,1,1,1,0]]},{id:"warm_weave",tier:3,weight:3,beats:[[100,0,-1],[100,0,-1],[100,1,-1],[100,1,-1]],objects:[[2,1,1,0,0,0,0],[2,2,2,0,0,0,0],[2,0,0,2,2,0,0],[2,3,3,2,2,0,0]]},{id:"warm_duck",tier:3,weight:3,beats:[[100,1,-1],[100,1,-1],[100,1,-1],[100,1,-1]],objects:[[1,1,1,0,0,0,0],[1,2,2,0,0,0,0],[0,1,1,2,2,0,0],[0,2,2,2,2,0,0]]},{id:"warm_convoy",tier:3,weight:3,beats:[[100,0,-1],[100,0,-1],[110,0,-1],[100,0,-1]],objects:[[3,1,1,0,1,0,0],[3,2,2,0,1,0,0],[1,0,0,1,1,0,0],[1,3,3,1,1,0,0],[0,0,0,3,3,0,0],[0,3,3,3,3,0,0]]},{id:"warm_steps",tier:3,weight:3,beats:[[100,1,-1],[100,1,-1],[100,1,-1],[110,1,-1]],objects:[[1,1,1,0,0,0,0],[1,2,2,0,0,0,0],[3,0,0,1,2,0,0],[3,3,3,1,2,0,0],[0,1,1,2,2,0,0],[0,2,2,2,2,0,0]]},{id:"starbase_rush",tier:4,weight:3,beats:[[100,2,-1],[95,2,-1],[100,2,-1],[110,0,-1],[95,0,-1],[110,1,-1],[95,1,-1]],objects:[[5,0,0,0,2,0,0],[5,1,1,0,2,0,0],[5,3,3,0,2,0,0],[0,2,2,1,1,0,0],[1,2,2,2,2,0,0],[5,1,1,3,4,0,0],[5,2,2,3,4,0,0],[5,3,3,3,4,0,0],[0,0,0,4,4,0,0],[5,0,0,5,6,0,0],[5,2,2,5,6,0,0],[5,3,3,5,6,0,0],[1,1,1,6,6,0,0]]},{id:"giga_drill",tier:4,weight:3,beats:[[100,1,-1],[100,1,-1],[100,1,-1],[100,1,-1],[95,1,-1],[100,2,-1],[95,2,-1]],objects:[[0,0,0,0,0,0,0],[0,1,1,0,0,0,0],[0,2,2,0,0,0,0],[0,3,3,0,0,0,0],[1,0,0,1,1,0,0],[1,1,1,1,1,0,0],[1,2,2,1,1,0,0],[1,3,3,1,1,0,0],[0,0,0,2,2,0,0],[0,1,1,2,2,0,0],[0,2,2,2,2,0,0],[0,3,3,2,2,0,0],[3,0,0,3,4,0,0],[3,2,2,3,4,0,0],[3,3,3,3,4,0,0],[1,1,1,4,4,0,0],[3,0,0,5,6,0,0],[3,1,1,5,6,0,0],[3,3,3,5,6,0,0],[0,2,2,6,6,0,0]]},{id:"needle_run",tier:4,weight:3,beats:[[100,1,-1],[85,0,-1],[85,1,-1],[85,2,-1],[90,3,-1],[105,2,-1],[90,1,-1]],objects:[[2,0,0,0,0,0,0],[2,2,2,0,0,0,0],[2,3,3,0,0,0,0],[2,1,1,1,1,0,0],[2,2,2,1,1,0,0],[2,3,3,1,1,0,0],[2,0,0,2,2,0,0],[2,2,2,2,2,0,0],[2,3,3,2,2,0,0],[2,0,0,3,3,0,0],[2,1,1,3,3,0,0],[2,3,3,3,3,0,0],[2,0,0,4,4,0,0],[2,1,1,4,4,0,0],[2,2,2,4,4,0,0],[0,3,3,4,4,0,0],[2,0,0,5,5,0,0],[2,1,1,5,5,0,0],[1,2,2,5,5,0,0],[2,0,0,6,6,0,0],[2,2,2,6,6,0,0],[2,3,3,6,6,0,0]]},{id:"tower_lock",tier:4,weight:3,beats:[[100,1,-1],[100,2,-1],[100,3,-1],[120,1,-1],[110,1,-1],[100,0,-1]],objects:[[8,0,1,0,0,0,0],[10,2,2,0,0,0,0],[10,3,2,0,0,0,0],[10,0,0,1,1,0,0],[10,1,0,1,1,0,0],[8,3,2,1,1,0,0],[10,0,0,2,2,0,0],[10,1,0,2,2,0,0],[8,2,3,2,2,0,0],[11,0,0,3,3,0,0],[11,2,2,3,3,0,0],[11,3,3,3,3,0,0],[7,0,0,4,4,0,0],[7,1,1,4,4,0,0],[7,2,2,4,4,0,0],[7,3,3,4,4,0,0],[11,1,1,5,5,0,0],[11,2,2,5,5,0,0],[11,3,3,5,5,0,0]]},{id:"semi_slalom",tier:4,weight:3,beats:[[100,0,-1],[90,0,-1],[100,0,-1],[90,1,-1],[100,1,-1],[90,2,-1],[90,2,-1],[120,2,-1]],objects:[[4,0,0,0,2,0,0],[3,1,1,0,4,0,0],[3,2,2,0,6,0,0],[3,3,3,0,6,0,0],[0,0,0,2,2,1,0],[1,1,1,4,4,1,0],[0,2,2,6,6,1,0],[0,0,0,7,7,0,0],[0,1,1,7,7,0,0],[0,2,2,7,7,0,0],[0,3,3,7,7,0,0]]},{id:"trench_dash",tier:4,weight:3,beats:[[100,1,-1],[95,1,-1],[100,2,-1],[95,2,-1],[100,1,-1],[90,1,-1],[105,1,-1]],objects:[[12,0,0,0,1,0,0],[12,2,2,0,1,0,0],[12,3,3,0,1,0,0],[1,1,1,1,1,0,0],[12,0,0,2,3,0,0],[12,1,1,2,3,0,0],[12,3,3,2,3,0,0],[0,2,2,3,3,0,0],[12,0,0,4,5,0,0],[12,2,2,4,5,0,0],[12,3,3,4,5,0,0],[0,1,1,5,5,0,0],[1,0,0,6,6,0,0],[1,1,1,6,6,0,0],[1,2,2,6,6,0,0],[1,3,3,6,6,0,0]]}],curatedSeed:62,curated:[[32,33,35,37,2,0,1,6,8,15,10,7,12,11,13],[32,33,35,37,2,0,1,6,8,15,10,7,18,12,17,11,19,13,20,23,24,28],[32,35,37,2,1,6,8,15,10,7,18,12,17,11,19,13,20,23,24,28]]};var i2=3,s2=[1,2,3,0,4],mp=0,Eo=1,Ix=2,Ds=3,bn=4,jn=5,Vu=6;var gp=1;var Ns=0,zu=1,xp=2,_p=3,yp=4,Px=5,nc=230,Lx=180,Ax=4,$t=(n,e)=>Math.trunc(n/e);function r2(n){let e=n.seed>>>0;return e=(e^Math.imul(2654435769,n.rules))>>>0,e=(e^Math.imul(2246822507,n.difficulty+1))>>>0,e=(e^Math.imul(3266489909,n.sector+1))>>>0,e=(e^n.openingId>>>0)>>>0,e=(e^Math.imul(n.mode,668265261))>>>0,e||2738958700}function vp(n){return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),(n^n>>>16)>>>0}function o2(n,e,t){let i=e[0]-n[0];return $t(2*n[2]*t*i+(e[2]-n[2])*t*t,2e3*i)}function Dx(n,e){let t=xt.bands[n];if(e<=0)return 0;for(let s=0;s+1<t.length;s++)if(e<t[s+1][1]){let r=0,o=t[s+1][0]-t[s][0],a=e-t[s][1];for(;r<o;){let c=r+o+1>>1;o2(t[s],t[s+1],c)<=a?r=c:o=c-1}return t[s][0]+r}let i=t[t.length-1];return i[0]+$t((e-i[1])*1e3,i[2])}function Nx(n,e,t){let i=xt.bands[n];for(let s=0;s+1<i.length;s++)if(e<i[s+1][0])return i[s][t]+$t((i[s+1][t]-i[s][t])*(e-i[s][0]),i[s+1][0]-i[s][0]);return i[i.length-1][t]}var Ao=(n,e)=>Nx(n,e,2),a2=(n,e)=>Nx(n,e,3),Mp=(n,e)=>Ao(n,Dx(n,e));function Co(n,e){return n.ramp>0&&e<n.start+n.ramp?e<=n.start?0:$t(n.high*(e-n.start),n.ramp):n.high}function Ux(n,e){return e>=n.lock?1e3:e<=n.wake?0:$t((e-n.wake)*1e3,n.lock-n.wake)}function Fx(n,e){return n.motion===gp?n.start+$t(n.start-e,2):n.start}function Ox(n,e=null){let t=n.difficulty;return{d:t,plan:e,bits:r2(n),curated:!e&&n.seed>>>0===xt.curatedSeed&&!n.openingId,count:0,cursor:$t(Ao(t,0)*xt.leadInMs,1e3),recent:[-1,-1,-1,-1,-1,-1],nextEvent:1,nextPick:1,nextGroup:1,exitLane:1,exitHigh:0,force:-1,forceMirror:0,events:[],picks:[],guides:[]}}function pp(n){return n.bits=vp(n.bits),n.bits}function c2(n,e,t){let i=xt.mix[n],s=1+s2[t];for(let r=0;r+1<i.length;r++)if(e<i[r+1][0])return i[r][s]*100+$t((i[r+1][s]-i[r][s])*100*(e-i[r][0]),i[r+1][0]-i[r][0]);return i[i.length-1][s]*100}function l2(n,e){if(n.plan)return n.plan[n.count];if(n.force>=0)return n.force;let t=xt.curated[n.d];if(n.curated&&n.count<t.length)return t[n.count];if(n.count>0&&n.count%5===4){for(let a=0;a<xt.chunks.length;a++)if(xt.chunks[a].tier===9)return a}let i=[0,1,2,3,4].map(a=>c2(n.d,e,a)),s=a=>{let c=xt.chunks[a];return n.count===0?c.tier===i2?c.weight:0:c.tier===9||n.recent.includes(a)?0:c.weight*i[c.tier]},r=0;for(let a=0;a<xt.chunks.length;a++)r+=s(a);let o=pp(n)%r;for(let a=0;a<xt.chunks.length;a++){let c=s(a);if(o<c)return a;o-=c}return 0}function Cx(n,e,t,i,s,r,o){n.picks.push({id:n.nextPick++,at:e,lane:t,z:i,kind:s,group:r,branch:o,taken:0})}function Hu(n){let e=n.d,t=Dx(e,n.cursor),i=Ao(e,t),s=a2(e,t),r=R=>$t(i*R,1e3),o=l2(n,t),a=xt.chunks[o],c=n.curated&&n.count<xt.curated[e].length,l=pp(n),u=n.force>=0?n.forceMirror:c?0:l&1,h=R=>R<0?-1:u?3-R:R,f=h(a.beats[0][1]),d=n.cursor,p=n.force<0&&n.count%3===2;if(n.count>0){let R=Math.abs(f-n.exitLane);d+=r(Math.max(s-200,600+R*150)+(n.exitHigh?350:0)+(p?300:0))}if(p){let R=c?[zu,_p,yp,xp,zu][$t(n.count,3)%5]:1+pp(n)%(n.plan?3:4),M=f===0?1:f===3?2:l&2?f+1:f-1;Cx(n,d-r(400),M,90,R,0,0)}let x=[d],g=a.beats.length;for(let R=1;R<g;R++){let M=$t(s*a.beats[R][0],100);for(let D of a.objects){let P=xt.hazards[D[0]];D[3]===R-1&&D[0]===Ax&&(M=Math.max(M,750)),D[4]===R-1&&D[6]&&(M=Math.max(M,1050)),D[4]===R-1&&!D[6]&&P.lengthCm===0&&(M=Math.max(M,P.kind===bn?1050:750))}let v=Math.abs(a.beats[R][1]-a.beats[R-1][1]);v>1&&(M=Math.max(M,700+v*200)),x.push(x[R-1]+r(M))}let m=n.events.length,T=x[g-1],b=r(xt.readMs[e]+250);for(let R of a.objects){let[M,v,D,P,F,W,X]=R,V=xt.hazards[M],se=x[P],K=V.lengthCm?se+V.lengthCm:X?x[F+1]-r(Lx):x[F]+r(220);V.kind===jn&&V.lengthCm&&(K=se+Math.min(V.lengthCm+$t(i,10),r(260)));let fe=W?nc:0,ce=se-b;n.events.push({id:n.nextEvent++,chunk:o,hazard:M,kind:V.kind,motion:V.motion,lane:h(v),src:h(D),start:se,end:K,low:fe+V.lowCm,high:fe+V.highCm,base:fe,ramp:M===Ax?r(420):0,lock:ce,wake:ce-r(600),gone:0}),K>T&&(T=K)}let _=0,I=n.picks.length,A=r(190);for(let R=0;R<g;R++){let M=h(a.beats[R][1]),v=h(a.beats[R][2]),D=R?Rx(n,m,x[R-1],h(a.beats[R-1][1]),M,x[R]):d-r(500);v>=0&&!_&&(_=n.nextGroup++);let P=R?Rx(n,m,x[R-1],h(a.beats[R-1][2]>=0?a.beats[R-1][2]:a.beats[R-1][1]),v>=0?v:M,x[R]):D,F=R&&M!==h(a.beats[R-1][1])&&ku(n,m,h(a.beats[R-1][1]),x[R-1])&&ku(n,m,M,x[R])?1:0;n.guides.push({at:x[R],from:D,altFrom:P,hop:F,lane:M,alt:v,group:v>=0?_:0,chunk:n.count});let W=R+1<g?x[R+1]-r(260):x[R]+r(200);for(let X=0;X<2;X++){let V=X?v:M;if(!(V<0)&&!(R+1<g&&X===0&&v<0&&a.tier!==9&&(n.count+R)%4===3))for(let se=x[R]-r(200);se<=W;se+=A){if(X&&$t(se-x[R]+r(200),A)&1)continue;let K=u2(n,m,se,V,i);K>=0&&Cx(n,se,V,K,Ns,v>=0?_:0,v>=0?X+1:0)}}}let w=n.picks.splice(I).sort((R,M)=>R.at-M.at||R.id-M.id);for(let R of w)R.id=n.nextPick-w.length+(n.picks.length-I),n.picks.push(R);n.recent[n.count%6]=o,n.exitLane=h(a.beats[g-1][1]),n.exitHigh=ku(n,m,n.exitLane,x[g-1])?1:0,n.cursor=T,n.count++}function Rx(n,e,t,i,s,r){let o=t;if(i===s)return o;for(let l=e;l<n.events.length;l++){let u=n.events[l];u.kind===bn&&u.ramp&&u.lane===i&&u.start<=t&&u.end>=t&&(o=Math.max(o,u.start+u.ramp))}let a=Math.min(i,s),c=Math.max(i,s);for(let l=e;l<n.events.length;l++){let u=n.events[l];u.lane<a||u.lane>c||u.start>=r||u.end<t||u.kind===bn&&u.lane===i||u.kind===bn&&ku(n,e,i,t)||u.end>o&&(o=u.end)}return o}function ku(n,e,t,i){for(let s=e;s<n.events.length;s++){let r=n.events[s];if(r.kind===bn&&r.lane===t&&r.start<=i&&r.end>=i)return!0}return!1}function u2(n,e,t,i,s){let r=0,o=85,a=$t(s*330,1e3);for(let c=e;c<n.events.length;c++){let l=n.events[c];if(l.lane!==i)continue;if(l.kind===bn){if(t>=l.start&&t<=l.end)r=Co(l,t);else{if(t>l.end&&t<l.end+$t(s*400,1e3))return-1;if(t<l.start&&t>l.start-$t(s*Lx,1e3)-10&&!l.ramp)return-1}continue}let u=l.start+l.end>>1,h=Math.abs(t-u);l.kind===Eo?t>=l.start-$t(s,5)&&t<=l.end+$t(s,10)&&(o=50):h<a&&(o=Math.max(o,85+$t(130*(a*a-h*h),a*a)))}return r+o}var lt=(n,e)=>Math.trunc(n/e),Wu=1,Tp=2,wp=3,Ep=4,Ap=5,Sn=20,Ro=60,Po=60,h2=170,f2=100,d2=18,p2=735,m2=1400,g2=30,Bx=1500,kx=11,Gx=78,x2=24,_2=12,ic=600,yr=1200,Cp=2400,Io=360,Rp=30,Gu=650,y2=42,v2=36,M2=10,b2=160,S2=480,T2=2500,Ip=1,Xu=2,Pp=4,w2=8,Lp=16,qu=32,Yu=64,Ku=128,Zu=256,E2=512,Ju=1024,Dp=2048,Np=4096,Up=8192,A2=16384,C2=32768,R2=65536,zn=n=>(n*2-3)*88;function Fp(n,e={}){let t={key:n,course:Ox(n,e.chunks),finish:0,done:0,tick:0,x:0,frac:0,speed:Ao(n.difficulty,0),nominal:Ao(n.difficulty,0),lane:1,y:zn(1),z:0,vz:0,high:0,air:0,coyote:0,duck:0,hold:0,dive:0,buffer:0,chase:0,grace:0,magnet:0,amp:0,servo:0,sled:0,sleds:1,drive:0,charge:0,fly:0,flyFrom:0,flyTo:0,sky:[],coins:0,score:0,scoreCm:0,base:e.base||1,noPick:e.noPick?1:0,boost:e.boost||0,group:0,branch:0,dead:0,cause:-1,caught:0,flags:0,lastPower:0,jumps:0,ducks:0,moves:0,roofCm:0,powers:0,stumbles:0,ei:0,pi:0,gi:0,slow:0,near:0,rivalX:1800,rivalLane:3,rivalPass:0,dareGot:0,dareDone:0,dareFail:0,lateId:0,forkKick:0};return e.force!==void 0&&(t.course.force=e.force,t.course.forceMirror=e.mirror||0),e.chunks?I2(t):Xx(t),t}function I2(n){let e=n.course;for(;e.count<e.plan.length;)Hu(e);n.finish=e.cursor+lt(Mp(e.d,e.cursor)*T2,1e3),e.cursor=1/0,n.rivalPass=1}var Wx=n=>({won:!!n.done,metres:lt(n.x,100),coins:n.coins,score:n.score,clean:!n.dareFail});function Xx(n){let e=n.course;for(;e.cursor<n.x+16e3;)Hu(e);n.ei>200&&(e.events.splice(0,n.ei),n.ei=0,e.picks.splice(0,n.pi),n.pi=0,e.guides.splice(0,n.gi),n.gi=0)}var as=n=>n.base*(n.amp>0||n.drive>0?2:1);function Sp(n,e){if(!(n.grace>0)){if(n.sled>0){Yx(n);return}if(n.stumbles++,n.charge=0,n.dareFail=1,n.lateId=0,n.chase>0){qx(n,e,1);return}n.chase=ic,n.grace=30,n.flags|=Yu}}function qx(n,e,t=0){n.dead=1,n.cause=e,n.caught=t,n.buffer=0,n.lateId=0,n.flags|=E2}function Yx(n){n.sled=0,n.grace=150,n.dareFail=1,n.lateId=0,n.flags|=Ku;let e=n.course.events,t=n.x+lt(n.speed*12,10);for(let i=n.ei;i<e.length&&e[i].start<t;i++)e[i].end>=n.x-Sn&&(e[i].gone=1)}function Kx(n){n.high=n.servo>0?1:0,n.vz=n.high?m2:p2,n.air=1,n.coyote=0,n.duck=0,n.dive=0,n.buffer=0,n.jumps++,n.flags|=Ip}function Op(n,e){if(!(n.dead||n.done)){if(e===Wu||e===Tp){let t=n.lane+(e===Wu?-1:1);if(t<0||t>3){n.fly||Sp(n,-2);return}let i=n.lane;n.lane=t,n.moves++,n.flags|=Pp,D2(n,i);return}n.fly||(e===wp?!n.air||n.coyote>0?Kx(n):n.buffer=x2:e===Ep?(n.buffer=0,n.ducks++,n.flags|=w2,n.air?(n.dive=1,n.coyote=0,n.vz>-Bx&&(n.vz=-Bx)):n.duck=Gx):e===Ap&&n.sleds>0&&!n.sled&&(n.sleds--,n.sled=Cp,n.flags|=Ju))}}function Zx(n){n.buffer=0,n.hold=0}function P2(n,e,t,i,s,r,o,a){let c=zn(n.lane),l=n.kind===jn,u=l?n.start+15:n.start-Sn,h=l?n.end-15:n.end+Sn;if(t<u||e>h)return 0;let f=t-e,d=e<u?u:e,p=t>h?h:t,x=(R,M,v)=>f>0?R+lt((M-R)*(v-e),f):M,g=x(i,s,d),m=x(i,s,p);if(Math.max(g,m)<=c-Ro||Math.min(g,m)>=c+Ro)return 0;let T=x(r,o,d),b=x(r,o,p),_=Math.min(T,b),I=Math.max(T,b),A=I+(a?f2:h2),w;switch(n.kind){case mp:case Vu:w=_<n.high;break;case jn:w=_<=0;break;case Eo:w=A>n.low&&_<n.high;break;case Ix:w=A>n.low&&_<n.base+70;break;case bn:w=I<Co(n,p)-Po;break;default:w=_<n.high}return w?e>=u&&Math.abs(i-c)>=Ro?2:1:0}function zx(n,e,t){let i=n.course.events,s=0;for(let r=n.ei;r<i.length&&i[r].start<=e;r++){let o=i[r];if(o.kind!==bn||o.gone||e>o.end||Math.abs(n.y-zn(o.lane))>=Ro+28)continue;let a=Co(o,e);a>s&&t>=a-Po&&(s=a)}return s}function L2(n,e){let t=n.course.events,i=e+lt(n.speed*13,10);for(let s=n.ei;s<t.length&&t[s].start<i;s++)if(t[s].end>=e-100&&!t[s].gone)return!1;return!0}function D2(n,e){n.lateId=0;let t=n.course.events,i=Math.max(1,n.speed);for(let s=n.ei;s<t.length&&t[s].start<n.x+i;s++){let r=t[s];if(r.gone||r.end<n.x||r.lane!==e||r.lane===n.lane)continue;let o=lt((r.start-n.x)*1e3,i);if(o>=b2&&o<=S2){n.lateId=r.id;return}}}function N2(n,e,t){let i=n.course;for(let s=0;s<5;s++)i.picks.push({id:i.nextPick++,at:t+40+s*36,lane:e,z:90,kind:Ns,group:0,branch:0,taken:0});for(i.picks.sort((s,r)=>s.at-r.at||s.id-r.id),n.pi=0;n.pi<i.picks.length&&i.picks[n.pi].at<n.x-60;)n.pi++}function U2(n,e,t){if(e.seen)return;e.seen=1,!n.dareFail&&!n.dareDone&&(n.dareGot++,n.dareGot>=M2&&(n.dareDone=1,n.coins+=30,n.score+=80*as(n),n.flags|=Np)),e.hazard===0&&e.hopped&&(e.gone=1,N2(n,e.lane,e.end+80),n.flags|=C2);let i=e.minZ??t;(e.kind===mp||e.kind===Vu||e.kind===jn)&&i>=e.high&&i<e.high+42&&(n.near=v2,n.slow=y2,n.flags|=Dp)}function Vx(n){n.coins++,n.score+=2*as(n),n.flags|=Lp,n.drive===0&&++n.charge>=Rp&&(n.charge=0,n.drive=Io,n.magnet<Io&&(n.magnet=Io),n.flags|=Zu)}function F2(n,e){if(n.powers++,n.lastPower=e,n.flags|=qu,n.score+=30*as(n),e===zu)n.magnet=yr;else if(e===xp)n.amp=yr;else if(e===_p)n.servo=yr,n.chase=0;else if(e===yp){let t=n.speed,i=n.x+t*6;for(;n.course.cursor<i+t*4;)Hu(n.course);for(;!L2(n,i);)i+=100;n.fly=1,n.flyFrom=n.x,n.flyTo=i,n.air=1,n.duck=n.dive=n.buffer=n.coyote=n.high=0,n.chase=0,n.vz=0,n.sky=[];let s=lt(t,8),r=n.lane,o=0;for(let a=n.x+lt(t*7,10);a<i-lt(t*8,10);a+=s,o++){if(o&&o%12===0){r+=r===0?1:r===3?-1:n.course.bits>>>o%24&1?1:-1,a+=lt(t,4);continue}n.sky.push({at:a,lane:r,z:Gu+85,kind:Px,taken:0,id:o})}}}function Jx(n){if(n.flags=0,n.dead||n.done)return;let e=n.course,t=e.events;n.tick++,(n.tick===1||n.tick%30===0)&&(n.nominal=Mp(e.d,n.x));let i=1e3;if(n.drive>0){let h=Math.min(n.drive,Io-n.drive,40);i+=lt(100*h,40)}n.slow>0&&(i=lt(i*82,100)),n.boost&&(i=n.boost),n.speed=lt(n.nominal*i,1e3);let s=n.x,r=n.y,o=lt(n.z,100);n.frac+=n.speed*10;let a=lt(n.frac,1200);for(n.frac-=a*1200,n.x+=a,n.scoreCm+=a,n.scoreCm>=100&&(n.score+=lt(n.scoreCm,100)*as(n),n.scoreCm%=100);n.ei<t.length&&t[n.ei].end<n.x-1500;)n.ei++;n.chase>0&&n.chase--,n.grace>0&&n.grace--,n.magnet>0&&n.magnet--,n.amp>0&&n.amp--,n.drive>0&&n.drive--,n.buffer>0&&n.buffer--,n.slow>0&&n.slow--,n.near>0&&n.near--,n.forkKick>0&&n.forkKick--,n.fly||(n.servo>0&&n.servo--,n.sled>0&&n.sled--),n.rivalX+=lt(lt(n.nominal*92,100),120),!n.rivalPass&&n.x>n.rivalX+180&&(n.rivalPass=1,n.coins+=20,n.score+=50*as(n),n.flags|=Up);let c=zn(n.lane);if(n.y<c?n.y=Math.min(c,n.y+kx):n.y>c&&(n.y=Math.max(c,n.y-kx)),n.fly){let h=n.speed,f=lt(h*6,10),d=lt(h*7,10),p=Gu;n.x-n.flyFrom<f&&(p=lt(Gu*(n.x-n.flyFrom),f)),n.flyTo-n.x<d&&(p=lt(Gu*(n.flyTo-n.x),d)),n.z=n.x-n.flyFrom<f?Math.max(p*100,n.z):Math.max(0,p)*100,n.x>=n.flyTo&&(n.fly=0,n.z=0,n.air=0,n.sky=[],n.flags|=Xu)}else{if(n.duck>0&&!(n.hold&&n.duck<10)&&n.duck--,n.hold&&!n.air&&n.duck===0&&(n.duck=10),n.air){n.coyote>0&&n.coyote--,n.vz-=n.high?g2:d2,n.z+=n.vz;let f=zx(n,n.x,Math.max(o,lt(n.z,100)));n.z<=f*100&&(n.vz<=0||f>0)&&(n.z=f*100,n.vz=0,n.air=0,n.high=0,n.coyote=0,n.flags|=Xu,n.dive&&(n.dive=0,n.duck=Gx),n.buffer>0&&Kx(n))}else{let f=zx(n,n.x,o);f*100>=n.z-Po*100?n.z=f*100:(n.air=1,n.vz=0,n.coyote=_2,n.duck=0)}!n.air&&n.z>=nc*100&&(n.roofCm+=a);let h=lt(n.z,100);for(let f=n.ei;f<t.length&&t[f].start<=n.x+Sn;f++){let d=t[f];if(d.gone||d.end<s-Sn)continue;let p=P2(d,s,n.x,r,n.y,o,h,n.duck>0);if(!p){if(d.start<=n.x+Sn&&d.end>=n.x-Sn&&(d.minZ=d.minZ===void 0?h:Math.min(d.minZ,h),d.hazard===0&&n.air&&(d.hopped=1)),d.end<n.x-Sn){if(n.lateId&&d.id===n.lateId){let x=!n.dead&&n.lane!==d.lane&&Math.abs(n.y-zn(d.lane))>=Ro;n.lateId=0,x&&(n.coins+=8,n.score+=24*as(n),n.flags|=A2)}Math.abs(n.y-zn(d.lane))<Ro+10&&U2(n,d,h)}continue}if(p===2){if(d.kind===jn)continue;if(n.lane=d.lane+(r<zn(d.lane)?-1:1),n.y=r,Sp(n,d.hazard),n.dead)return;continue}if(d.kind===Vu){if(d.gone=1,Sp(n,d.hazard),n.dead)return;continue}if(n.sled>0){Yx(n);continue}qx(n,d.hazard);return}}let l=e.guides;for(;n.gi<l.length&&l[n.gi].at<n.x-3e3;)n.gi++;for(let h=n.gi;h<l.length&&l[h].at-400<=n.x;h++){let f=l[h];f.group&&f.group!==n.group&&(n.group=f.group,n.branch=Math.abs(n.y-zn(f.alt))<Math.abs(n.y-zn(f.lane))?2:1,n.branch===2&&(n.forkKick=48))}let u=e.picks;for(;n.pi<u.length&&u[n.pi].at<n.x-60;)n.pi++;if(!n.noPick){let h=lt(n.z,100);for(let f=n.pi;f<u.length&&u[f].at<=n.x+60;f++){let d=u[f];if(d.taken||d.group&&(d.group!==n.group||d.branch!==n.branch))continue;let p=Math.abs(n.y-zn(d.lane))<80;if(d.kind===Ns){if(n.fly&&n.x-n.flyFrom>200)continue;(n.magnet>0||p&&d.z<=h+200&&(d.z>=h-40||n.servo>0))&&(d.taken=1,Vx(n))}else p&&!n.fly&&d.z<=h+200&&(d.taken=1,F2(n,d.kind))}for(let f of n.sky)f.taken||f.at>n.x+60||f.at<n.x-60||(n.magnet>0||Math.abs(n.y-zn(f.lane))<80)&&(f.taken=1,Vx(n))}if(n.finish&&n.x>=n.finish){n.x=n.finish,n.done=1,n.buffer=0,n.flags|=R2;return}e.cursor<n.x+16e3&&Xx(n)}function ju(n){if(n.dead||n.fly)return 0;let e=n.course.events,t=n.speed,i=lt(n.z,100);for(let s=n.ei;s<e.length&&e[s].start<n.x+lt(t*13,10);s++){let r=e[s];if(r.lane!==n.lane||r.gone||r.start<n.x-Sn)continue;let o=lt((r.start-n.x)*1e3,t);if(r.kind===bn){if(r.ramp||i>=r.high-Po)continue;return Hx(n,r)}if(r.kind===Ds||r.kind===jn&&r.end-r.start>t)return Hx(n,r);if(Math.abs(r.base-i)>100)continue;if(r.kind===Eo){let c=lt((r.end-r.start+Sn*2)*1e3,t);return n.duck>0||n.dive?0:o<Math.max(350,600-c)?3:0}if(n.air)return 0;let a=lt((r.end-r.start)*500,t);return o+a<=500&&o+a>=170?2:o+a>500?1:0}return 0}function Hx(n,e){let t=n.course.events,i=r=>{if(r<0||r>3)return!1;for(let o=n.ei;o<t.length&&t[o].start<e.start+lt(n.speed,2);o++){let a=t[o];if(a.lane===r&&!a.gone&&a.end>n.x&&(a.kind===Ds||a.kind===jn&&a.end-a.start>n.speed||a.kind===bn&&!a.ramp))return!1}return!0},s=(r,o)=>{let a=n.lane+r;return e.start-n.x<lt(n.speed*35,100)?o:t.some(c=>c.lane===a&&!c.gone&&c.end>n.x-Sn&&c.start<n.x+lt(n.speed*45,100))?0:o};for(let r=1;r<4;r++){if(i(n.lane-r))return s(-1,4);if(i(n.lane+r))return s(1,5)}return 0}var O2=n=>xt.chunks.findIndex(e=>e.id===n),B2=["warm_hops","warm_duck","warm_side","warm_steps"].map(O2),k2=[[1,3],[4,0],[11,1],[31,2],[61,4]],kp=n=>Math.imul(n,2654435761)>>>0;function jx(n){if(n===1)return B2;let e=k2.filter(([o])=>n>=o).slice(-3).map(([,o])=>o),t=xt.chunks.map((o,a)=>a).filter(o=>e.includes(xt.chunks[o].tier)),i=Math.min(8,4+Math.floor(n/8)),s=[],r=kp(n);for(;s.length<i;)r=vp(r),s.push(...t.splice(r%t.length,1));return s}function $x(n){let e=n.course.picks.filter(t=>t.kind===Ns&&t.branch<2).length;return[Math.ceil(e/3),Math.ceil(e*2/3)]}var Qx=(n,[e,t])=>n.won?[!0,n.coins>=e,n.coins>=t&&n.clean]:[!1,!1,!1];var{sin:di,cos:$C,min:vr,max:cs,abs:Mr,PI:br}=Math,gn=Object.fromEntries(xt.hazards.map((n,e)=>[n.id,e])),zp=95,sc=n=>Math.floor(Math.max(0,n)/400)%3;function e_(n){let e=new Lt;n.add(e),e.visible=!1;let t=new Ke,i=new St,s=new L,r=new L,o=new en,a=new Be,c=[];function l(G,z,te,ie=!1){let Z=new $s(G,z,te);Z.frustumCulled=!1,Z.count=0,Z.instanceMatrix.setUsage(Lf),ie&&Z.setColorAt(0,a.set(16777215)),e.add(Z);let he={m:Z,n:te,k:0};return c.push(he),he}let u=(G,z)=>l(G,Eu,z),h=l(new Xt,new Zt({roughness:.55,metalness:.25}),1500,!0),f=l(new Xt,new Wt({toneMapped:!1}),1500,!0),d=new Map;function p(G,z,te,ie,Z=1,he=1,Me=1,Ae=0,C=0,$=0){return G.k>=G.n?!1:(o.set(Ae,C,$),i.setFromEuler(o),t.compose(s.set(z,te,ie),i,r.set(Z,he,Me)),G.m.setMatrixAt(G.k++,t),!0)}function x(G,z,...te){if(!p(G,...te))return;let ie=d.get(z);ie||(ie=new Be(z),d.set(z,ie)),G.m.setColorAt(G.k-1,ie)}let g=(...G)=>x(h,...G),m=(...G)=>x(f,...G),T=3817287,b=1842980,_=12172480,I=15754266,A=16722458,w={pack:u(b1(),80),arch:u(S1(),60),booster:u(T1(),50),cabs:[N.white,N.red,N.steel].map(G=>u(w1(G),30)),trailer:u(Au(),60),carrier:u(Au(N.grey,N.dark),20),tow:u(Au(N.steel,N.hot),30),axle:u(E1(),160),end:u(A1(),60),badge:u(C1(),30),cyber:u(Md(),30),post:u(R1(),40),capA:u(bd(16765466),20),capR:u(bd(A),30),tower:u(I1(),20),capsule:u(P1(),12),wing:u(L1(),12),press:u(D1(),30),arm:u(N1(),30),reel:u(U1(),30),nose:u(F1(),16),body:u(O1(),16),cradle:u(B1(),80),coin:u(k1(),300),glider:u(H1(),1),flame:u(G1(),2),field:u(W1(),3),road:u(X1(),26),convoy:u(Md(),14),gantry:u(q1(),8),halo:[null,1,2,3,4].map(G=>G&&u(z1(Cu[G]),6)),power:[null,1,2,3,4].map(G=>G&&u(V1(G),6))},R=new Lt,M=[];R.add(bo(Sd())),e.add(R);let v=new Lt,D=[];v.add(bo(Sd())),e.add(v);let P=null,F=null,W=0;Su("rocket").then(G=>{let z=G.clone();z.computeBoundingBox();let te=z.boundingBox,ie=te.getCenter(new L),Z=te.getSize(new L);z.translate(-ie.x,-ie.y,-ie.z);let he=new ft(z,Tu());he.scale.setScalar(8.4/(Math.max(Z.x,Z.y,Z.z)||1)),Z.y>=Z.x&&Z.y>=Z.z?he.rotation.x=-br/2:Z.x>=Z.z&&(he.rotation.y=br/2),P=he,P.visible=!1,e.add(P)}).catch(()=>{});let X=Td(!0),V=Td(!1);for(let G of[-1,1]){let z=bo(X),te=bo(V);z.position.set(G*.1,.93,0),te.position.set(G*.24,1.44,0),R.add(z,te),M.push([z,te,G]);let ie=z.clone(),Z=te.clone();v.add(ie,Z),D.push([ie,Z,G])}function se(G,z,te,ie,Z,he){let Me=nc/100,Ae=te-ie,C=z-ie,$=0;Z?($=vr(4.6,Ae),p(w.cyber,G,0,C,1,1,$/4.6)):ie?p(w.end,G,0,C):($=vr(2.4,Ae),p(w.cabs[he%3],G,0,C,1,1,$/2.4));let H=Ae-$;if(H>.05){p(Z?w.tow:ie?w.carrier:w.trailer,G,0,C-$,1,1,H);for(let Y=C-$-1.2;Y>z-te+.4;Y-=cs(5,H/3))p(w.axle,G,0,Y);H>1.5&&p(w.axle,G,0,z-te+.8),ie&&H>3.5&&p(w.badge,G,1.5,C-H/2)}if(ie>0){let Y=Math.atan2(Me,ie),Q=Math.hypot(Me,ie);g(5857386,G,Me/2-.06,z-ie/2,1.5,.12,Q,Y);for(let de of[-1,1])m(7208858,G+de*.74,Me/2+.02,z-ie/2,.07,.07,Q,Y);for(let de=1;de<6;de++){let q=de/6;g(b,G,Me*q/2,z-ie*q,1.3,Me*q,.15),m(7208858,G,Me*q+.03,z-ie*q,.7,.04,.14,Y)}}}function K(G,z,te,ie){let Z=ce(G.lane),he=G.base/100,Me=G.start,Ae=(G.end-G.start)/100;G.motion===gp&&(Me=Fx(G,z),Ae*=1.5);let C=(z-Me)/100;if(C-Ae>12||C<-zp||G.kind===Ds&&C-Ae>cs(.5,ie.z-1.8)&&Mr(Z-ie.x)<1.4)return;let $=Ux(G,z)/1e3,H=C-Ae/2;switch(G.hazard){case gn.crate:p(w.pack,Z,he,C);break;case gn.scanner:p(w.arch,Z,he,C);break;case gn.array:p(w.booster,Z,he,C);break;case gn.hauler:case gn.ramp:se(Z,C,Ae,G.ramp/100,!1,G.id);break;case gn.shuttle:{se(Z,C,Ae,0,!0,G.id),di(te*16)>0&&m(A,Z,.85,C+.03,1.2,.1,.05);let Y=(z-G.start)/100;if(Y<0){let Q=vr(30,-Y);m(A,Z,.02,Y+Q/2,.12,.04,Q)}break}case gn.pulse:m(A,Z,.42,H,1.76,.08,.12),m(I,Z,.22,H,1.76,.05,.08),p(w.post,Z,0,H);break;case gn.split:case gn.broken:{let Y=G.hazard===gn.split,Q=Y?16765466:A;g(1182730,Z,0,H,.16,.16,Ae),p(Y?w.capA:w.capR,Z,0,C),p(Y?w.capA:w.capR,Z,0,C-Ae);for(let de=.6;de<Ae-.3;de+=Y?1.2:2)for(let q of[-1,1])m(Q,Z,.05,C-de,.9,.04,.08,0,q*.8);break}case gn.clamp:{fe(Z,H,$<1),g(T,(Z+ce(G.src))/2,-.15,H,Mr(Z-ce(G.src))+1.4,.15,Ae),p(w.tower,ce(G.src)+(Z-ce(G.src))*$,0,C);break}case gn.wings:G.src===G.lane?p(w.capsule,Z,0,C):(fe(Z,H,$<1),p(w.wing,ce(G.src)+(Z-ce(G.src))*$,0,H,1,1,1,0,(1-$)*1.4));break;case gn.duct:{let Y=vr(1.9,Ae*.6);p(w.nose,Z,0,C,1,1,Y/1.9),p(w.body,Z,0,C-Y,1,1,Ae-Y);for(let Q=Y;Q<=Ae;Q+=3)p(w.cradle,Z,0,C-Q);p(w.cradle,Z,0,C-Ae);break}case gn.piston:{let Y=(1-$)*3;g(T,Z,8.2,H,1.6,.4,Ae),g(_,Z,6.1+Y/2,H,.4,3.8-Y,.4),p(w.press,Z,Y,C),$<1&&fe(Z,H,!0);break}case gn.beam:p(w.arm,Z,0,C);break;case gn.sensor:p(w.reel,Z,0,C),m(di(te*8)>0?16769354:16747034,Z,.4,H,.2,.08,.2);break}}function fe(G,z,te){if(te)for(let ie of[-1,1])m(16777215,G+ie*.75,.05,z,.08,.06,1.4),m(16777215,G+ie*.75,1,z,.06,2,.06)}function ce(G){return zn(G)/100}function Se(G,z,te){let ie=te?te/100-70:1/0,Z=Math.floor(G/100);for(let Me=Math.floor(Z/10)-1;Me<=(Z+130)/10;Me++){let Ae=Me*10,C=sc(Ae),$=G/100-Ae;if(Ae>ie)break;if(C===0)for(let H of[-1,1])p(w.road,H*7,-1.5,$);if(C===1&&Me%5===0)for(let H of[-1,1])p(w.gantry,H*7.4,-21,$,1,1,1,0,H>0?br:0)}let he=G*.55;for(let Me=Math.floor((G-he)/2600)-1,Ae=0;Ae<7;Ae++,Me++)for(let C of[-1,1]){let $=Me*2600+he+(C>0?1300:0);$/100+10<ie&&sc(($-300)/100)===0&&sc(($+300)/100)===0&&p(w.convoy,C*7,-1.42,(G-$)/100-4.6,1,1,1,0,br)}}function Pe(G,z,te){let ie=.12+te*.022;for(let Z=0;Z<34;Z++){let he=Z*.618034%1,Me=Z*.754878%1,C=6-(Z*.56984%1*46+736-(G/100*1.25+z*2)%46)%46,$=(he-.5)*15,H=-.6+Me*5.2+.3*di(z*.9+Z);Mr($)<1.1||m(15319968,$,H,C,.012,.012,ie)}}function Ye(G,z,te){let ie=G.rivalX,Z=(z-ie)/100;if(v.visible=!G.rivalPass&&Z<12&&Z>-zp,!v.visible){F=null;return}let he=ce(G.rivalLane),Me=0,Ae=0,C=0;for(let H of G.course.events){if(H.start>ie+900)break;if(!(H.end<ie-200)){if(H.lane!==G.rivalLane){H.lane===G.rivalLane-1&&H.end>ie-250&&H.start<ie+500&&(C=1);continue}if(H.kind===bn)H.end>ie&&H.start<ie+400&&(Me=cs(Me,Co(H,cs(ie,H.start))/100));else if(H.kind===Eo)H.start<ie+120&&H.end>ie-60&&(Ae=1);else if(H.kind===Ds||H.kind===jn&&H.end-H.start>700)H.start<ie+500&&H.end>ie-60&&(he=null);else{let Y=(H.start+H.end)/2,Q=(ie-Y)/330;Mr(Q)<1&&(Me=cs(Me,(H.base+150*(1-Q*Q))/100))}}}he===null&&(he=C?ce(G.rivalLane)+1.5:ce(G.rivalLane-1)),F===null&&(F=he,W=Me),F=Ct.damp(F,he,11,te),W=Ct.damp(W,Me,14,te),v.position.set(F,W-.3*Ae,Z),v.rotation.x=Ae?-.75:-.14;let $=di(ie*.0033*br);for(let[H,Y,Q]of D)H.rotation.x=Q*$*.75,Y.rotation.x=-Q*$*.85}function nt(G,z,te,ie,Z,he,Me=G?.x,Ae={x:0,y:9,z:0}){if(e.visible=ie,!ie){P&&(P.visible=!1),v.visible=!1,F=null;return}for(let q of c)q.k=0;let C=G.course.events;for(let q=cs(0,G.ei-4);q<C.length;q++){let ae=C[q];if(ae.start>Me+zp*100)break;ae.gone||K(ae,Me,z,Ae)}let $=Me%400;for(let q=-800;q<6e3;q+=400)(Ae.y>1||Mr(($-q)/100-Ae.z)>.5)&&g(2894378,0,-.12,($-q)/100,6.2,.04,.08);let H=q=>{if(q.taken)return;let ae=ce(q.lane),ke=q.z/100,ze=(Me-q.at)/100,E=G.course.guides;for(let y=G.gi;y<E.length&&E[y].at<q.at+400;y++){let B=E[y];if(B.alt>=0&&q.lane===B.alt&&q.at>=B.at-200&&q.at<=B.at+2200){let ee=vr(1,cs(0,(q.at-Me)/1600));ae=ce(B.alt)+(ce(B.lane)-ce(B.alt))*ee*.62}}if(G.magnet>0&&ze>-6){let y=1+ze/6;ae+=(Z-ae)*y,ke+=(he+1-ke)*y}p(w.coin,ae,ke,ze,1,1,1,0,1.1*di(z*3+q.at*.004))},Y=G.course.picks;for(let q=G.pi;q<Y.length&&Y[q].at<Me+7e3;++q){let ae=Y[q];if(!ae.taken&&!(ae.group&&ae.group===G.group&&ae.branch!==G.branch))if(ae.kind===Ns)G.fly||H(ae);else{let ke=ce(ae.lane),ze=ae.z/100+.2+.1*di(z*4),E=(Me-ae.at)/100;p(w.halo[ae.kind],ke,ze,E),p(w.power[ae.kind],ke,ze,E,1.15,1.15,1.15,0,.7*di(z*2.5))}}for(let q of G.sky)H(q);if(G.sled>0&&(G.sled>240||di(z*20)>0)&&p(w.glider,Z,he-.04,0),P){if(P.visible=!!G.fly,G.fly){P.position.set(Z,he,.15),P.rotation.z=.05*di(z*2),m(10148095,Z,he+.15,.55,.18,.18,.22);for(let q of[-1,1])m(8308991,Z+q*.28,he-.15,3.4,.16,.16,.7)}}else G.fly&&(g(14212579,Z,he,0,1.1,1.1,6.4),m(10148095,Z,he+.2,.4,.2,.2,.3));if(G.servo>0)for(let q of[-1,1])p(w.flame,Z+q*.12,he+.06,.06,1,.75+.35*di(z*47+q),1);if(G.magnet>0)for(let q=0;q<3;q++){let ae=(z*1.1+q/3)%1,ke=he+.25+ae*1.35;(Ae.z>.5||Mr(ke-Ae.y)>.3)&&p(w.field,Z,ke,0,1.35-.75*ae,1.35-.75*ae,1,br/2)}Se(Me,z,G.finish),Pe(Me,z,G.speed/100),Ye(G,Me,te);let Q=cs(G.chase,360-G.tick),de=G.chase>0?vr(1,(ic-G.chase)/40,G.chase/60):cs(0,vr(1,Q/80));if(R.visible=de>0&&!(Ae.y<2.4&&Ae.z>1),de>0){let q=di(G.tick/120*3.3*br);R.position.set(Z-(Z<-2?-.95:.95),he+.04*Mr(q),1.9+(1-de)*4),R.rotation.x=-.15;for(let[ae,ke,ze]of M)ae.rotation.x=ze*q*.7,ke.rotation.x=-ze*q*.8}for(let q of c)q.m.count=q.k,q.m.visible=q.k>0,q.k&&(q.m.instanceMatrix.needsUpdate=!0,q.m.instanceColor&&(q.m.instanceColor.needsUpdate=!0))}return{draw:nt}}var re=n=>document.getElementById(n),It=(n,e)=>{let t=re(n);t.textContent!==e&&(t.textContent=e)},_t=n=>Math.round(n).toLocaleString("en-US"),Hp=matchMedia("(pointer:coarse)").matches,Qu=matchMedia("(prefers-reduced-motion:reduce)"),V2=navigator.standalone===!0||matchMedia("(display-mode:standalone)").matches,i_=navigator.standalone===!1&&!V2,pi=(n,e)=>'<svg viewBox="0 0 24 24" aria-hidden=true class='+(e?"fill":"line")+">"+n+"</svg>",Us={pause:pi('<path d="M7 5h3.4v14H7zM13.6 5H17v14h-3.4z"/>',1),magnet:pi('<path d="M5 4v7.5a7 7 0 0 0 14 0V4h-4.2v7.3a2.8 2.8 0 0 1-5.6 0V4z"/><path d="M5 8h4.2M14.8 8H19"/>'),double:pi('<path d="M4 9l6 7M10 9l-6 7M13.5 10a3 3 0 1 1 5.4 1.9L13.4 18H20"/>'),boost:pi('<path d="M5 12l7-7 7 7M5 19l7-7 7 7"/>'),share:pi('<path d="M12 15V3.500M8 7l4-4 4 4M7 10H5.500v10.500h13V10H17"/>'),ship:pi('<path d="M12 2.5c3 2.6 4.2 6 4.2 9.5v5H7.8v-5c0-3.500 1.200-6.900 4.200-9.500zM7.800 13L4.500 17.500V20h3.300M16.200 13l3.300 4.500V20h-3.300M12 17v4.500"/>'),glider:pi('<path d="M2.500 13.500l5-3h11l3 3-3 1.500h-13zM7 18.500h10"/>'),sentry:pi('<path d="M12 3.500L21.500 20h-19zM12 10v4.500M12 17v.500"/>'),star:pi('<path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/>',1),left:pi('<path d="M15 5l-7 7 7 7"/>'),right:pi('<path d="M9 5l7 7-7 7"/>')};function rc(n,e){let t=re(n),i=Math.max(0,Math.min(1,e)).toFixed(3);t.dataset.at!==i&&(t.dataset.at=i,t.style.setProperty("--at",i))}var $u=new Map,t_="";function eh(n){let e=n.map(t=>t.id+Math.ceil(t.p*48)).join();if(e!==t_){t_=e;for(let[t,i]of $u)n.some(s=>s.id===t)||(i.remove(),$u.delete(t));for(let{id:t,p:i,name:s}of n){let r=$u.get(t);r||(r=document.createElement("div"),r.className="gauge "+t,r.innerHTML=Us[t],r.setAttribute("role","img"),r.setAttribute("aria-label",s),$u.set(t,r),re("gauges").append(r)),r.style.setProperty("--left",Math.max(0,Math.min(1,i)).toFixed(3))}}}function s_(n,e,t=0,i=!1){It("score",n),It("stats",e);let s=re("charge"),r=t.toFixed(2);s.dataset.v!==r&&(s.dataset.v=r,s.style.setProperty("--left",r)),s.classList.toggle("on",i)}var Vp;function ls(n,e=!1){let t=re("spark");t.textContent=n,t.classList.toggle("big",e),Vp?.cancel(),Vp=t.animate(Qu.matches?[{opacity:1},{opacity:1,offset:.7},{opacity:0}]:[{opacity:0,transform:"translate(-50%,8px) scale(.86)"},{opacity:1,transform:"translate(-50%,0) scale(1)",offset:.14},{opacity:1,transform:"translate(-50%,0) scale(1)",offset:.72},{opacity:0,transform:"translate(-50%,-10px) scale(1)"}],{duration:e?1300:800,easing:"ease-out"})}var r_=()=>Vp?.cancel(),H2={jump:["Jump","Swipe up to jump","Press \u2191 to jump"],duck:["Duck","Swipe down to duck","Press \u2193 to duck"],left:["Left","Swipe left to change wire","Press \u2190 to change wire"],right:["Right","Swipe right to change wire","Press \u2192 to change wire"]},n_="";function th(n="",e=!1){let t=n+(e?"!":"");if(t===n_)return;n_=t;let i=re("cue");i.className=n?"on "+n+(e?" teach":""):"",It("cueText",n?H2[n][e?Hp?1:2:0]:"")}function o_(){Qu.matches||re("veil").animate([{opacity:1},{opacity:0}],{duration:320,easing:"ease-out"})}var G2=[[0,0],[-7,5],[6,-5],[-4,3],[2,-2],[0,0]].map(([n,e])=>({transform:`translate(${n}px,${e}px) scale(1.03)`}));function a_(n){if(n!=="hit"&&n!=="boost")return;let e=re("flare");e.className=n,e.animate([{opacity:n==="hit"?.9:.5},{opacity:0}],{duration:n==="hit"?420:520,easing:"ease-out"}),n==="hit"&&!Qu.matches&&document.querySelector("canvas").animate(G2,{duration:260,easing:"ease-out"})}function nh(n){let e=re("count"),t=n>0?String(Math.ceil(n/.55)):"";e.textContent!==t&&(e.textContent=t,t&&!Qu.matches&&e.animate([{opacity:0,transform:"translate(-50%,-50%) scale(1.35)"},{opacity:1,transform:"translate(-50%,-50%) scale(1)"}],{duration:180,easing:"ease-out"}))}function Sr(n,e,t,i,s=[]){let r=re(n);(r.children.length!==e.length||[...r.children].some((o,a)=>o.textContent!==e[a]))&&r.replaceChildren(...e.map((o,a)=>{let c=document.createElement("button");return c.textContent=o,c.onclick=()=>r.pick(a),c})),r.pick=i,[...r.children].forEach((o,a)=>{o.setAttribute("aria-pressed",a===t),o.disabled=s.includes(a)})}var c_=10,Gp=["","","jump","duck","left","right"],W2=3,l_={left:Wu,right:Tp,jump:wp,duck:Ep,sled:Ap},u_=[["coins","Collect % coins",150],["jumps","Jump % times",15],["ducks","Duck % times",10],["moves","Change wire % times",20],["roof","Run % m on truck roofs",80],["powers","Grab % power-ups",2],["dist","Run % m",800]];function h_({scene:n,cue:e,learn:t,learned:i}){let s=new URLSearchParams(location.search),r=s.has("seed")?Number(s.get("seed"))>>>0:null,o=cn.solo,a=0,c=!1,l=!1,u=P=>{let[F,W,X]=u_[(o.set*3+P)%u_.length],V=Math.round(X*(1+o.set*.25));return{k:F,goal:V,text:W.replace("%",V)}},h=(P,F)=>F==="roof"?Math.floor(P.roofCm/100):F==="dist"?Math.floor(P.x/100):P[F],f=e_(n);Sx(P=>_&&sc(P)===2);let d=re("sled");d.innerHTML=Us.glider;let p=null,x=0,g=[0,0],m=0,T=1,b=0,_=!1,I=!1,A=null,w=!0,R=()=>p.course.events.find(P=>P.end>=p.x-Sn&&P.lane===p.lane&&!P.gone&&P.start<p.x+p.speed*1.3),M=null;function v(){!M||p.dead||M.end>p.x||(o.seen[M.hazard]=(o.seen[M.hazard]||0)+1,M=null)}let D={get run(){return p},best:P=>o.best[P]||0,start(P,F=0){if(T=P,x=F,b=0,w=!1,I=!1,c=l=!1,A=M=null,x){p=Fp({rules:xt.rulesVersion,mode:0,seed:kp(x),difficulty:P,sector:0,openingId:0},{chunks:jx(x)}),g=$x(p);return}let W=r??(m===0&&!o.best.some(Boolean)?xt.devSeed:Math.random()*4294967296>>>0);m++,p=Fp({rules:xt.rulesVersion,mode:1,seed:W,difficulty:P,sector:0,openingId:0},{base:o.level})},act(P){p&&l_[P]&&(Gp[ju(p)]===P&&t(P),Op(p,l_[P]),D.feedback())},hold(P){p&&(p.hold=P?1:0)},release(){p&&Zx(p)},feedback(){let P=p.flags;P&&(p.flags=0,P&Up&&ls("Rival passed"),P&Np&&ls("No-hit bonus"),P&Dp&&ls("Close!"),P&qu&&ls(Tt.power[p.lastPower],!0),P&Zu&&ls(Tt.streak,!0),P&Ju&&ls(Tt.glider,!0),P&Ku&&ls(Tt.glider+" lost",!0),P&Yu&&(I=!0,ls("Stumble! One more ends the run",!0)),P&Ip&&e("launch"),P&Pp&&e("load"),P&Xu&&e("land",2),P&Lp&&e("coin",p.coins),P&(qu|Zu|Ju)&&e("boost"),P&(Yu|Ku)&&e("hit",1))},step(){A={x:p.x,y:p.y,z:p.z},Jx(p),D.feedback(),v(),p.air?(p.fly||p.z/1e4<b)&&(b=p.z/1e4):b=p.z/1e4},get ground(){return b},get wallAhead(){let P=p.course.events.find(F=>F.lane===p.lane&&!F.gone&&F.end>p.x&&(F.kind===Ds||F.kind===bn&&!F.ramp&&p.z/100<F.high-Po));return P?(p.x-P.start)/100:-1/0},remaining:P=>p?.finish?p.finish/100-P:1/0,reason(){let P=xt.hazards[p.cause];return p.caught?"Two stumbles in a row and the Sentry caught you":P?kg[P.id]:"Run over"},get hitSolid(){let P=xt.hazards[p.cause];return!!P&&P.kind!==jn},get fallSide(){let P=p.course.events.find(F=>F.hazard===p.cause&&Math.abs(F.lane-p.lane)===1&&F.start<=p.x+Sn&&F.end>=p.x-Sn);return p.caught&&P?Math.sign(p.lane-P.lane):p.lane<2?-1:1},tally(){if(w||!p)return null;let P=structuredClone(o),F=[0,1,2].map(V=>u(V)),W={solo:P,record:!1,promoted:!1};x||(W.record=p.score>P.best[T],P.best[T]=Math.max(P.best[T],p.score),F.forEach((V,se)=>{P.prog[se]=Math.min(V.goal,P.prog[se]+h(p,V.k))}),F.every((V,se)=>P.prog[se]>=V.goal)&&(P.level=Math.min(30,P.level+1),P.set++,P.prog=[0,0,0],W.promoted=!0));let X=P.carry+p.coins;return W.banked=Math.floor(X/c_),P.carry=X%c_,W},settle(){let P=D.tally();return P?(w=!0,{banked:a,record:c,promoted:l}=P,Object.assign(o,P.solo),a):0},goals:P=>[0,1,2].map(F=>{let W=u(F);return{text:W.text,goal:W.goal,now:Math.min(W.goal,o.prog[F]+(P&&p?h(p,W.k):0))}}),get level(){return o.level},result(){let P=Wx(p);return{...P,best:o.best[T],record:c,promoted:l,level:o.level,banked:a,mission:x,length:Math.floor(p.finish/100),coinGoals:g,medals:Qx(P,g)}},draw(P,F,W,X,V,se){_=W&&!!p;let K=(nt,G)=>A&&Math.abs(G-A[nt])<200?A[nt]+(G-A[nt])*V:G,fe=A&&Math.abs(p.z-A.z)<2e4?A.z+(p.z-A.z)*V:p?.z;if(f.draw(p,P,F,_,p?K("y",p.y)/100:0,p?fe/1e4:0,p?K("x",p.x):0,se),d.hidden=!X||!p.sleds||p.sled>0||!!p.fly,!X)return;d.classList.toggle("call",I&&p.chase>0),s_(_t(p.score),`${x?"Mission "+_t(x)+"   ":""}${_t(p.x/100)} m   ${_t(p.coins)} coins${as(p)>1?"   \xD7"+as(p):""}`,p.drive>0?p.drive/Io:p.charge/Rp,p.drive>0);let ce=[];p.chase>0&&ce.push({id:"sentry",p:p.chase/ic,name:"Sentry close behind"}),p.fly&&ce.push({id:"ship",p:(p.flyTo-p.x)/Math.max(1,p.flyTo-p.flyFrom),name:Tt.power[4]}),p.magnet>0&&!p.drive&&ce.push({id:"magnet",p:p.magnet/yr,name:Tt.power[1]}),p.amp>0&&ce.push({id:"double",p:p.amp/yr,name:Tt.power[2]}),p.servo>0&&ce.push({id:"boost",p:p.servo/yr,name:Tt.power[3]}),p.sled>0&&ce.push({id:"glider",p:p.sled/Cp,name:Tt.glider}),eh(ce);let Se=Gp[ju(p)],Pe=Se&&R(),Ye=Pe&&(x&&x<=3||(o.seen[Pe.hazard]||0)<W2);Ye&&(M=Pe),th(Pe&&(Ye||!i(Se))?Se:"",Pe&&!i(Se))},get teaching(){let P=p&&Gp[ju(p)];return!!P&&!i(P)}};return D}var X2=Math.PI*2,{sin:ih,cos:q2,exp:Yp,min:Tr,max:Jp}=Math,Wp=n=>Jp(0,Tr(1,n)),f_={start:.32,coin:.48,step:.39,load:.29,launch:.43,land:.73,hit:.88,boost:1.22,clear:1.07,pause:.19},Y2=[1,1.125,1.25,1.5,1.6875,2],at,us,Fi,Kp=-1,jp=!1,Zp=!1,d_=null,sh=new Map,Xp=25839;function $p(){return Xp=Math.imul(1664525,Xp)+1013904223>>>0,Xp/2147483648-1}function K2(n){let e=at.createBuffer(1,Math.ceil(f_[n]*24e3),24e3),t=e.getChannelData(0);function i(a,c,l,u,h=c,f=.08,d=.001){let p=0,x=Math.floor(a*24e3),g=Tr(t.length,x+Math.ceil(7*u*24e3));for(let m=x;m<g;m++){let T=(m-x)/24e3;p+=X2/24e3*(c+(h-c)*Tr(1,T/f)),t[m]+=l*Tr(1,T/d)*Yp(-T/u)*ih(p)}}function s(a,c,l,u,h=.001){let f=0,d=0,p=Math.floor(a*24e3);for(let x=p;x<t.length;x++){let g=(x-p)/24e3;f+=u*($p()-f),d+=.016*(f-d),t[x]+=(f-d)*c*Tr(1,g/h)*Yp(-g/l)}}function r(a,c){s(a,.31*c,.009,.88),i(a,1790,.08*c,.015),i(a+.014,833,.081*c,.02)}function o(a,c,l){i(a,c,.118*l,.111),i(a,2.71*c,.039*l,.055),i(a+.008,1.006*c,.057*l,.098),s(a,.093*l,.009,.7)}switch(n){case"step":case"land":{let a=n==="step"?.52:1;i(0,171,.35*a,.064,63,.055),s(0,.58*a,.043,.41),i(.005,286,.136*a,.073),i(.009,473,.061*a,.12,461,.26),i(.016,716,.041*a,.095),r(.044,.72*a),n==="land"&&(s(.054,.44,.074,.24),i(.062,153,.146,.133,129,.21),i(.053,309,.089,.18),r(.128,.39));break}case"load":i(0,356,.104,.126,187,.19,.019),i(0,697,.046,.11,396,.19,.017),s(0,.25,.11,.24,.03),r(.06,.38);break;case"launch":s(0,.53,.098,.35,.015),i(.002,149,.193,.09,77,.069),i(0,324,.117,.081,924,.138,.013),i(.021,656,.068,.065,1784,.12,.012),i(.035,237,.086,.119),r(.017,.56);break;case"hit":i(0,183,.39,.099,48,.071),s(0,.79,.073,.69),s(.037,.49,.17,.18);for(let a=0;a<4;a++){let c=.017+a*a*.021;i(c,[341,901,532,1308][a],.106/(1+a*.36),.119),r(c,.68/(1+a*.45))}break;case"boost":i(0,132,.274,.21,43,.188),i(.035,261,.168,.22,472,.36,.076),s(0,.48,.15,.7,.027),s(.02,.92,.39,.38,.068);break;case"coin":o(0,988,1);break;case"clear":[440,660,880,1100].forEach((a,c)=>o(c*.117,a,1.01)),i(.215,220,.108,.244,220,.1,.051);break;case"start":r(0,.7),i(.031,396,.084,.071,668,.085);break;case"pause":r(0,.4),i(0,580,.065,.055,311,.05);break}for(let a=0;a<t.length;a++)t[a]*=Tr(1,(t.length-a-1)/320);return e}function Z2(){let n=at.createBuffer(1,96e3,24e3),e=n.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=$p();function t(i,s,r){let o=at.createGain();o.gain.value=0,o.connect(us);let a,c;if(s==="sine")a=at.createOscillator(),a.type=s,a.frequency.value=i,c=a.frequency,a.connect(o);else{a=at.createBufferSource(),a.buffer=n,a.loop=!0;let l=at.createBiquadFilter();l.type=s,l.Q.value=r,l.frequency.value=i,c=l.frequency,a.connect(l).connect(o)}return a.start(),(l,u=i)=>{let h=at.currentTime;o.gain.setTargetAtTime(l,h,.044),c.setTargetAtTime(u,h,.062)}}return{gust:t(243,"lowpass",0),rush:t(757,"bandpass",.83),servo:t(193,"sine"),tooth:t(586,"sine"),jet:t(154,"bandpass",.61),fan:t(1272,"bandpass",.5)}}function p_(){us&&us.gain.setTargetAtTime(jp?0:.78,at.currentTime,.015)}var m_=!!navigator.audioSession;function ac(n){try{navigator.audioSession.type=n?"playback":"ambient"}catch{}}function rh(n){jp=!!n,p_()}function wr(){if(!at){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{at=new n({latencyHint:"interactive"})}catch{try{at=new n}catch{return}}us=at.createGain(),us.gain.value=0;let e=at.createDynamicsCompressor();e.threshold.value=-10,e.knee.value=6,e.ratio.value=9,e.attack.value=.003,e.release.value=.117,us.connect(e).connect(at.destination),Fi=Z2(),p_();let t=at.state,i=at;i.onstatechange=()=>{let s=i.state;i===at&&t==="running"&&s==="interrupted"&&d_?.(),t=s}}at.state!=="running"&&at.resume().catch(()=>{})}var g_=n=>{d_=n},qp=!1,oc=0;async function oh(){if(!at||qp||document.hidden)return;qp=!0;let n=at,e=i=>new Promise(s=>setTimeout(s,i)),t=async()=>{let i=n.currentTime;return await e(250),n.state==="running"&&n.currentTime>i};n.resume().catch(()=>{}),!await t()&&!document.hidden?(n.suspend().catch(()=>{}),await e(60),n.resume().catch(()=>{}),await t()?oc=0:oc++):oc=0,qp=!1}function x_(){at?.suspend().catch(()=>{})}function __(){at&&(oc?(oc=0,at.onstatechange=null,at.close().catch(()=>{}),at=us=Fi=null,sh.clear(),Kp=-1,wr()):at.state!=="running"&&(at.resume().catch(()=>{}),oh()))}function Lo(n,e=0){if(n==="pause"&&(Zp=!0,Fi))for(let s of Object.values(Fi))s(0);if(n==="start"&&(Zp=!1),!at||jp||!Object.prototype.hasOwnProperty.call(f_,n))return;sh.has(n)||sh.set(n,K2(n));let t=at.createBufferSource();t.buffer=sh.get(n),t.playbackRate.value=n==="coin"?Y2[Jp(0,Math.floor(e)-1)%6]:n==="step"?(e%2?.943:1.025)+$p()*.019:n==="hit"&&e?.72:1;let i=at.createGain();if(i.gain.value=n==="land"&&e?Tr(1.08,.6+.16*Math.abs(e)):1,t.connect(i),n==="step"&&at.createStereoPanner){let s=at.createStereoPanner();s.pan.value=e%2?-.113:.113,i.connect(s).connect(us)}else i.connect(us);t.start()}function y_(n=0,e=0,t=0,i=0,s=-1){if(!at||at.state!=="running")return;let r=at.currentTime;if(r-Kp<.04)return;Kp=r;let o=Wp(n*.122),a=Wp(i*.54),c=s<0?0:Wp(s*4)*Yp(-Jp(0,s-.93)*.64),l=.89+.14*ih(1.17*r)+.13*q2(.57*r),u=o*(1-.76*e)*(1-.85*a),h=182+35*o+91*t+15*ih(15*r),f=Zp||document.hidden?0:1;Fi.gust(f*l*(.121+.082*o+.33*a),225+157*a),Fi.rush(f*(.019+.13*a+.051*e),680+290*a),Fi.servo(f*u*(.008+.004*ih(21*r)),h),Fi.tooth(f*u*.003,h*3.066),Fi.jet(f*c*.73,165+53*c),Fi.fan(f*c*.255,981+600*c)}var{min:J2,max:v_,exp:ah,sin:cc,cos:j2,PI:M_,sqrt:$2}=Math,{smoothstep:lc}=Ct,uc=new L,hc=new L,e0=new St,Oi=new St,S_=new St,mi=new L,b_=new L,Qp=new en,T_={},Er=0,Do=1,t0=-18.8,n0=0,i0=0,Bi;function Q2(){let n=new Lt;zt.add(n);let e=new ft(new Fn(19,19),new hn({side:tn,transparent:!0,depthWrite:!1,uniforms:{clock:{value:0}},vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;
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
  }`}));n.add(e);let t=new Lt,i=new ma(new Xt(1,1,1));for(let s=0;s<18;s++){let r=new er(i,new bs({color:s%3===0?16765066:8508159,transparent:!0,opacity:.74}));t.add(r)}return n.add(t),{node:n,disc:e,lattice:t}}function w_(){Bi&&(Bi.node.visible=!1)}function E_(n,e,t,i){Er=n,Do=e,n0=t?-2.2:6,uc.copy(Mt.position),S_.copy(Mt.quaternion),hc.copy(Ze.position),t&&(hc.z+=.45),e0.copy(Ze.quaternion),t0=dp(uc.x+Do*1.44,i+n0*1.48),i0=$2(2*(uc.y-t0-.25)/3.71);for(let[s,r]of Object.entries(qt))T_[s]=r.quaternion.clone();Er&&(Bi??=Q2(),Bi.node.visible=!0,Bi.disc.visible=Er===1,Bi.lattice.visible=Er===2)}function A_(n,e){let t=Er?n*.63:J2(n,i0),i=Er?0:v_(0,n-i0),s=lc(n,0,.82),r=1-ah(-i*8),o=i>0?.34*ah(-i*4.8)*Math.abs(cc(13*i)):0,a=n0*1.67*(1-ah(-t*.61));Mt.position.copy(uc),Mt.position.y+=-1.855*t*t+o,Mt.position.x+=Do*(1.53*(1-ah(-t))+.18*r),Mt.position.z-=a+.21*r,Oi.setFromEuler(Qp.set(-1.21*t,Do*.45*t,Do*.92*t,"YXZ")),Mt.quaternion.copy(S_).multiply(Oi),Oi.setFromEuler(Qp.set(0,M_/2+Do*.6,M_/2,"YXZ")),Mt.quaternion.slerp(Oi,r);for(let c=0;c<2;c++){let u=function(h,f,d,p){let x=h+c;Oi.setFromEuler(Qp.set(f,d,p)),qt[x].quaternion.slerpQuaternions(T_[x],Oi,s)},l=c*2-1;u("Upper",-l*(1.19+.76*cc(t*3.3+l))*(1-.43*r),l*.12,.63+.61*cc(l+t*4)),u("Lower",0,0,.69+.31*j2(t*5+l)),u("Thigh",-.13*l,0,.54+.41*cc(4*t+l)),u("Shin",0,0,-1.04-.54*cc(4*t+l))}if(e===1)mi.set(.24,.43,0).applyQuaternion(Mt.quaternion).add(Mt.position),mi.y=v_(mi.y,t0+.14),b_.set(1,-.37,0).applyQuaternion(Mt.quaternion).add(mi),Ze.position.copy(mi),Ze.up.set(0,1,0).applyQuaternion(Mt.quaternion),Ze.lookAt(b_),Ze.up.set(0,1,0),Oi.copy(Ze.quaternion),Ze.quaternion.slerpQuaternions(e0,Oi,lc(n,0,.38)),Ze.position.lerpVectors(hc,mi,lc(n,0,.28));else{let c=lc(n,0,.94);mi.copy(hc).sub(uc).add(Mt.position),mi.y+=.34*s,Ze.position.lerpVectors(hc,mi,c),Ze.lookAt(Mt.position),Oi.copy(Ze.quaternion),Ze.quaternion.slerpQuaternions(e0,Oi,c)}if(Er){let c=lc(n,0,5);Ze.getWorldDirection(mi),Bi.node.position.copy(e===1?Ze.position:Mt.position).addScaledVector(mi,13-12.6*c),Bi.node.quaternion.copy(Ze.quaternion),Bi.disc.material.uniforms.clock.value=n,Bi.lattice.children.forEach((l,u)=>{let h=.36*1.32**((u+5*n)%18);l.scale.setScalar(h),l.rotation.set(.27*n+u*.072,n*.39,.66*n+u*.12)})}return i>0}var{damp:ch,clamp:s0}=Ct,C_=5,R_=1.58;function $n(n,e){Lo(n,e),a_(n)}var tt=h_({scene:zt,cue:$n,learn:s1,learned:i1}),I_=[],hs=n=>I_.push(n);function Rn(n){let e=le.phase;le.phase=n,tt.release();for(let t of I_)t(n,e)}function lh(){tt.tally()&&(Fe.wallet+=tt.settle(),On()&&cd())}function P_(){if(le.phase==="extract")return fc(!0);Uo();let n=tt.tally();n&&jg(n.solo,Fe.wallet+n.banked)}function No(){if(wr(),$n("start"),le.phase==="pause"){Rn("run"),le.resumeIn=1.65;return}tt.start(Fe.difficulty,le.mode===Ii?le.level:0),Object.assign(le,{resumeIn:0,fallTime:0,launchTime:-1}),Object.assign(Yn,{distance:0,side:_r(1),height:0,pace:tt.run.speed/100,steps:0,airborne:!1,jumpAt:0,sinceLanding:10,turn:0,tilt:0,lean:0,crouch:0,drive:0,before:null}),Bu(Ga()),Rn("run")}function Uo(){le.phase==="run"&&(le.resumeIn=0,$n("pause"),Rn("pause"))}function L_(){lh(),le.phase="menu",No()}function D_(){lh(),Rn("menu")}function uh(n){le.phase==="run"&&le.resumeIn<=0&&tt.act(n)}function eE(){le.fallTime=le.fallKind=0,Rn("fall"),$n("hit"),le.mode===Ii&&(Fe.falls++,Fe.falls>=Fe.hole&&(le.fallKind=Fe.falls%100===0?2:1,Fe.hole=Fe.falls+10+Math.floor(Math.random()*21)),On()),lh(),E_(le.fallKind,tt.fallSide,tt.hitSolid,Yn.distance)}function tE(){le.launchTime=0,$n("launch"),Rn("extract")}function fc(n){if(n){let e=tt.result().medals.filter(Boolean).length;Fe.medals[le.level]=Math.max(Fe.medals[le.level]||0,e),Fe.launched=1,le.level=Math.min(1e6,le.level+1),le.unlocked=Math.max(le.unlocked,le.level),$n("clear"),On()}lh(),w_(),Rn(n?"win":"lost")}function r0(){le.phase==="fall"&&le.fallTime>.5?fc(!1):le.phase==="extract"&&Fe.launched&&le.launchTime>.5&&fc(!0)}var nE=n=>s0(3+(n-6)*.055,3,3.9);function iE(n){let e=tt.run,t=Yn,i=t.airborne;t.pace=e.speed/100,t.distance=e.x/100,t.side=e.y/100,t.height=e.z/1e4,t.sinceLanding+=n,t.airborne=!!e.air,e.air?t.jumpAt=e.fly?.5:s0(.5-e.vz/1600,.12,.88):(t.jumpAt=0,i&&(t.sinceLanding=0));let s=s0((_r(e.lane)*100-e.y)/120,-1,1);s?t.turn=Math.sign(s):e.air||(t.turn=0),t.tilt=ch(t.tilt,s,18,n),t.lean=ch(t.lean,.04*Math.sin(t.steps*Math.PI)+.3*t.tilt,14,n),t.crouch=ch(t.crouch,e.duck>0?1:0,28,n),t.drive=ch(t.drive,e.air&&e.vz>0?.6:0,12,n);let r=Math.floor(t.steps);t.steps+=n*nE(t.pace),r!==Math.floor(t.steps)&&!e.air&&!e.sled&&t.sinceLanding>.12&&$n("step",Math.floor(t.steps))}function o0(n){if(le.phase==="pause")return;let{distance:e,side:t,height:i,steps:s}=Yn;Yn.before={distance:e,side:t,height:i,steps:s},le.clock+=n,le.phase==="run"?(tt.step(),iE(n),tt.run.dead?eE():tt.run.done&&tE()):le.phase==="extract"?(le.launchTime<R_&&le.launchTime+n>=R_&&$n("boost"),le.launchTime+=n,le.launchTime>=C_&&fc(!0)):le.phase==="fall"&&(le.fallTime+=n,le.fallTime>=(le.fallKind?C_:2.2)&&fc(!1))}var{sin:fh,cos:sE,max:Ar,min:O_,abs:rE,PI:a0}=Math,{damp:dh,clamp:oE,smoothstep:N_}=Ct,dc=1/120,aE=.14,cE=7,nn={held:!1,owed:0,ahead:1,tempo:1},Ut={side:0,floor:0,ground:0,cut:!0},Fo=()=>{Ut.cut=!0};hs((n,e)=>{n==="run"&&e!=="pause"&&Fo()});function lE(n,e,t){Ze.fov=44,Ze.position.set(n+.92+.44*fh(le.clock*.41),e+1.24,t?3.32:4.2),Ze.lookAt(n-(t?1.17:0),e+(t?.94:.39),0)}function uE(n,e,t,i){let{crouch:s,drive:r,lean:o,steps:a}=Yn,c=fh(a*a0-.41);Ze.fov=i?95:106,Ze.position.set(Ut.side+.04*c+.2*o,Ut.floor+1.33+e-.52*s-.14*t+.026*sE(a*2*a0)-.02*r,Ar(-.225-.25*s,tt.wallAhead+.2)),Ze.lookAt(n+o*.53+.07*c,Ut.floor+.14+e*.58+tt.ground*.42-.2*s,-3.83),Ze.rotateZ(o*.69+.014*c+.024*t)}function hE(n,e,t){let i=tt.ground,s=n-i,r=!!tt.run?.fly;e>0&&(Ut.ground=dh(Ut.ground,i,6,e)),Ze.fov=(t?60:74)+oE((Yn.pace-11)*.6,0,6)+(r?6:0),r?(Ze.position.set(Ut.side+3.4,Ut.ground+2.4,t?8.4:9.6),Ze.lookAt(Ut.side,Ut.ground+.2,-2.4)):(Ze.position.set(Ut.side*.8,Ar(3.6,Ut.ground+3.5)+.3*s,t?5.2:6.6),Ze.lookAt(Ut.side*.7,Ut.ground+.6+.3*s,-6)),Ze.rotateZ(.02*Yn.lean)}function fE(n,{menu:e,eyes:t,side:i,travel:s,lift:r,landing:o,sag:a}){let c=Ze.aspect>1,l=Is(s)-a;(Ut.cut||e)&&(Ut.side=i,Ut.floor=l,Ut.ground=tt.ground,Ut.cut=!1),Ut.side=dh(Ut.side,i,t?32:8.5,n),Ut.floor=dh(Ut.floor,l,t?20:8,n),e?lE(i,l,c):t?uE(i,r,o,c):hE(r,n,c),Ze.updateProjectionMatrix()}var dE={now:1,seconds:0,frames:0,slowest:0,capped:!1};function pE(n){let e=dE;if(e.seconds+=n,e.frames++,e.seconds<=2.5)return;let t=e.frames/e.seconds,i=e.now;e.seconds=e.frames=0,e.capped?e.capped=t<45:t<42?e.slowest&&t<e.slowest*1.08?(e.capped=!0,e.slowest=0,i=1):(e.slowest=t,i=Ar(.62,e.now-.14)):(e.slowest=0,t>56&&(i=O_(1,e.now+.05))),i!==e.now&&ec(e.now=i)}var hh=!1;function ph(n){let{phase:e}=le,t=Yn,i=e==="run",s=["menu","lost","win"].includes(e),r=As()===1&&!s,o=(1-nn.ahead)*dc,a=le.clock-o,c=m=>t.before?t.before[m]+(t[m]-t.before[m])*nn.ahead:t[m],l=c("distance"),u=s?0:c("height"),h=s?-a*.81:l,f=s?_r(2):c("side"),d=s?0:N_(t.sinceLanding,0,.095)*(1-N_(t.sinceLanding,.095,.335)),p=!s&&t.airborne?fh(a0*t.jumpAt):0,x=s?aE:0;n>0&&i&&!nn.held&&pE(n);let g=s||e==="fall"?1/0:tt.remaining(l)+cE;tt.draw(le.clock,n,!s,i,nn.ahead,Ze.position),i&&tt.run.finish&&rc("meter",l*100/tt.run.finish),e==="fall"?A_(Ar(0,le.fallTime-o),As())&&!hh&&(hh=!0,$n("hit",1)):(hh=!1,e!=="extract"&&(Ex({x:f,travel:h,down:s?0:t.crouch,h:u,lift:p,lean:s?.055*fh(a*1.8):t.lean,clock:a,load:x,menu:s,impact:d,drive:s?0:t.drive,tilt:s?0:t.tilt,direction:t.turn,stride:s?.56:.72,phase:s?rE(h)/.56:c("steps")}),Mt.visible=s||!tt.run?.fly,fE(n,{menu:s,eyes:r,side:f,travel:h,lift:u,landing:d,sag:x}))),bx(g>117),m1({remaining:g,elapsed:le.launchTime<0?-1:Ar(0,le.launchTime-o),clock:a,body:r,camera:Ze,lane:tt.run?.lane,x:f}),Tx(h,f,x,a),y_(i&&!le.resumeIn?t.pace:0,p,s?0:t.crouch,e==="fall"&&!hh?le.fallTime:0,e==="extract"?le.launchTime-1.58:-1),ux(a,r,n)}var U_="";new ResizeObserver(()=>{let n=Qa.clientWidth+"x"+Qa.clientHeight+"x"+devicePixelRatio;n!==U_&&(U_=n,ec(),le.ready&&ph(0))}).observe(Qa);var F_=performance.now();function c0(n){requestAnimationFrame(c0);let e=O_(.1,Ar(0,(n-F_)/1e3));if(F_=n,le.resumeIn>0){le.resumeIn=Ar(0,le.resumeIn-e),nh(le.resumeIn),nn.owed=0,nn.ahead=1,ph(e);return}for(nn.tempo=dh(nn.tempo,le.phase==="run"&&tt.teaching?.3:1,14,e),nn.owed+=e*nn.tempo;nn.owed>=dc;)o0(dc),nn.owed-=dc;nn.ahead=le.phase==="pause"?1:nn.owed/dc,ph(e)}var mE=18,gE=300,B_=20,k_=14;function xE({pointerType:n,clientX:e,clientY:t}){if(n!=="touch")return!1;let{clientWidth:i,clientHeight:s}=re("edges"),{paddingTop:r,paddingBottom:o}=getComputedStyle(re("edges"));return t<Math.max(B_,parseFloat(r))||t>s-Math.max(B_,parseFloat(o))||e<k_||e>i-k_}var Qn=null,mh=0,_E=(n,e)=>Math.abs(n)>Math.abs(e)?n>0?"right":"left":e<0?"jump":"duck";document.addEventListener("pointerdown",n=>{r0();let e=!!n.target.closest("#sled");le.phase==="run"&&(e||!n.target.closest("button")&&!xE(n))&&(Qn={x:n.clientX,y:n.clientY,id:n.pointerId,used:!1,onSled:e})});document.addEventListener("pointermove",n=>{if(!Qn||Qn.id!==n.pointerId||Qn.used)return;let e=n.clientX-Qn.x,t=n.clientY-Qn.y;Math.max(Math.abs(e),Math.abs(t))<mE||(Qn.used=!0,mh=0,uh(_E(e,t)))});document.addEventListener("pointerup",n=>{Qn&&!Qn.used&&le.phase==="run"&&(Qn.onSled||n.timeStamp-mh<gE?(uh("sled"),mh=0):mh=n.timeStamp),Qn=null});document.addEventListener("pointercancel",()=>{Qn=null});var z_={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"jump",KeyW:"jump",Space:"jump",ArrowDown:"duck",KeyS:"duck",KeyE:"sled",ShiftLeft:"sled",ShiftRight:"sled"};window.onkeydown=n=>{if(n.metaKey||n.ctrlKey||n.altKey)return;let{phase:e}=le;if(n.code==="Escape"||n.code==="KeyP"){if(n.repeat)return;e==="run"?Uo():e==="pause"&&!re("menu").hidden&&No();return}if(e==="run"){if(n.code==="KeyV"){n.repeat||(Fe.cam=1-As(),Fo(),On());return}let t=z_[n.code];if(!t||(n.preventDefault(),n.repeat))return;t==="duck"&&tt.hold(!0),uh(t);return}if(!(n.code!=="Enter"&&n.code!=="Space"||n.repeat)){if(e==="fall"||e==="extract"){n.preventDefault(),r0();return}le.ready&&!re("menu").hidden&&!n.target.closest?.("button")&&(n.preventDefault(),No())}};window.onkeyup=n=>{z_[n.code]==="duck"&&tt.hold(!1)};var l0=()=>{nn.held||Uo()},V_=()=>{nn.held||P_(),x_()};document.addEventListener("visibilitychange",()=>{document.hidden?V_():oh()});window.addEventListener("pagehide",V_);window.addEventListener("pageshow",n=>{n.persisted&&oh()});g_(l0);for(let n of["pointerup","keydown"])document.addEventListener(n,__);window.addEventListener("blur",l0);screen.orientation?.addEventListener?.("change",l0);var xh=()=>["run","fall","extract"].includes(le.phase),yE=n=>!!n.target.closest?.("textarea"),vE=n=>{yE(n)||n.preventDefault()};for(let n of["gesturestart","gesturechange","contextmenu","selectstart","dragstart","dblclick"])document.addEventListener(n,vE);document.addEventListener("touchmove",n=>{n.cancelable&&(n.touches.length>1||xh()||!n.target.closest?.(".panel,#menu"))&&n.preventDefault()},{passive:!1});var pc=null,H_=!1,u0=!1;async function f0(n){if(H_=n,!n){pc?.release().catch(()=>{}),pc=null;return}if(!(u0||pc&&!pc.released||!navigator.wakeLock||document.hidden)){u0=!0;try{pc=await navigator.wakeLock.request("screen")}catch{}u0=!1,H_||f0(!1)}}hs(()=>f0(xh()));var fs=navigator.serviceWorker,ME=3e4,W_=!1,d0=!1,X_=0,gh=0,h0=0;function p0(){return fs?(fs.controller?"Ready to play offline.":d0?"Not saved for offline play yet. Trying again soon.":"Saving the game for offline play\u2026")+(le.opened?" Opened in "+(le.opened/1e3).toFixed(1)+" s.":""):"This browser cannot save the game for offline play."}var m0=()=>{re("ready").textContent=p0()};function q_(){d0=!0,m0(),clearTimeout(gh),gh=setTimeout(Oo,Math.min(6e5,4e3*3**X_++))}function G_(n){!n||n.onstatechange||(n.onstatechange=()=>{n.state==="activated"?(X_=0,d0=!1,n.onstatechange=()=>{},m0()):n.state==="redundant"&&q_()})}async function Oo(){if(fs){if(clearTimeout(gh),xh()){gh=setTimeout(Oo,15e3);return}try{let n=await fs.register("sw.js",{updateViaCache:"none"});n.onupdatefound=()=>G_(n.installing),G_(n.installing),n.active&&await n.update()}catch{q_()}}}if(fs){let n=!fs.controller;fs.addEventListener("message",e=>{e.data?.failed&&console.warn("Saving for offline play stopped at "+e.data.failed)}),fs.startMessages?.(),fs.addEventListener("controllerchange",()=>{n||(W_=!0),n=!1,m0()})}addEventListener("online",Oo);document.addEventListener("visibilitychange",()=>{if(document.hidden){h0=Date.now();return}f0(xh()),!(!h0||Date.now()-h0<ME)&&(W_&&le.phase==="menu"&&!re("menu").hidden&&re("card").hidden?location.reload():Oo())});var yh=[0,15,45,90,150],bE=["#ded8ca","#d24724","#3475ab","#d5aa67","#41454a"],Y_=n=>'<span class=stars aria-label="'+n+' of 3 medals">'+[1,2,3].map(e=>Us.star.replace("class=fill",'class="fill'+(e<=n?" won":"")+'"')).join("")+"</span>",ds=(n,e)=>"<div><dd>"+e+"</dd><dt>"+n+"</dt></div>";function SE(){let{phase:n,mode:e,unlocked:t}=le;return n==="pause"?"Resume":n==="lost"?"Try again":n==="win"?"Next mission":e===Ii&&t<2?"Play mission 1":"Play"}function g0(){let{phase:n,mode:e,level:t,unlocked:i}=le;re("campaign").setAttribute("aria-pressed",e===Ii),re("endless").setAttribute("aria-pressed",e===qn),Bu(Ga()),It("shop","Garage"),re("stage").hidden=n!=="menu"||e!==Ii||i<2,It("stageName","Mission "+_t(t)),re("stageMedals").innerHTML=Y_(Fe.medals[t]||0),re("backstage").disabled=t<=1,re("forwardstage").disabled=t>=i,le.ready&&It("go",SE())}function TE(){if(le.mode===Ii)return{title:Tt.title,info:le.unlocked<2?`Get ${Tt.robot} to ${Tt.rocket}.`:Tt.worlds[Ga()]};let n=tt.best(Fe.difficulty);return{title:Tt.title,info:n?"Best "+_t(n):"Run as far as you can."}}function wE(n){let e=tt.result();return{title:n?"Paused":_t(e.score),info:n?"":tt.reason(),badge:n?"":e.promoted?"Goals complete. Every point now counts \xD7"+e.level:e.record?"New best":e.best>e.score?_t(e.best-e.score)+" short of your best":"",facts:(n?ds("Score",_t(e.score)):"")+ds("Metres",_t(e.metres))+ds("Coins",_t(e.coins))+(n?"":ds("Banked","+"+e.banked)),cheer:!n&&(e.record||e.promoted)}}function EE(n){let e=tt.result(),[t,i]=e.coinGoals,s=ds("Mission",_t(e.mission)),r=ds("Coins",_t(e.coins)),o=n?"":ds("Banked","+"+e.banked);return e.won?{title:"Liftoff",info:e.medals[2]?"All three medals.":"For the next medal, collect "+(e.medals[1]?_t(i)+" coins without a hit.":_t(t)+" coins."),badge:Y_(e.medals.filter(Boolean).length),facts:s+r+ds("Points",_t(e.score))+o}:{title:n?"Paused":e.metres<e.length*.75?"Try again":"So close",info:n?"":tt.reason(),facts:s+ds("Metres",_t(e.metres)+" of "+_t(e.length))+r+o}}function AE(n){let e=le.mode===qn?tt.goals(n==="pause"):[];re("goals").hidden=!e.length,re("goals").replaceChildren(...e.map(({text:t,now:i,goal:s})=>{let r=document.createElement("li"),o=document.createElement("b");return r.textContent=t,o.textContent=i>=s?"Done":_t(i)+" / "+_t(s),r.style.setProperty("--at",i/s),r.classList.toggle("done",i>=s),r.append(o),r}))}hs((n,e)=>{let t=["run","fall","extract"].includes(n);if(document.body.dataset.phase=n,document.body.dataset.mode=le.mode===qn?"endless":"missions",re("menu").hidden=t,re("top").hidden=re("pause").hidden=n!=="run",re("modes").hidden=n!=="menu",re("home").hidden=n==="menu",re("shop").hidden=n==="pause",re("restart").hidden=n!=="pause",re("meter").hidden=n!=="run"||le.mode===qn,re("wordmark").hidden=n!=="menu",re("title").hidden=n==="menu",re("skip").hidden=n!=="extract"||!Fe.launched,n==="run"?re("go").blur():(th(),eh([]),r_(),nh(0),re("sled").hidden=!0),!t){let i=n==="pause",{title:s,info:r="",facts:o="",badge:a="",cheer:c=!1}=n==="menu"?TE():le.mode===qn?wE(i):EE(i);It("title",s),It("info",r),re("facts").innerHTML=o,re("facts").hidden=!o,re("badge").innerHTML=a,re("badge").hidden=!a,re("badge").classList.toggle("cheer",c),AE(n),g0()}(n==="run"&&["menu","lost","win"].includes(e)||n==="lost"||n==="win")&&o_(),Mx(t||n==="pause")});var Fs=(n,e)=>{re("menu").hidden=e,re(n).hidden=!e,document.body.dataset.panel=e?n:""},xn=0;function x0(){tc(xn);let n=Fe.owned&1<<xn,e=yh[xn]-Fe.wallet;[...re("swatches").children].forEach((t,i)=>{t.setAttribute("aria-pressed",i===xn),t.classList.toggle("locked",!(Fe.owned&1<<i))}),It("coat",Tt.coats[xn]),It("coins",_t(Fe.wallet)+" coins"),It("buy",xn===Fe.finish?"Wearing this":n?"Wear this":e>0?_t(e)+" more coins needed":"Buy for "+yh[xn]),re("buy").disabled=xn===Fe.finish||!n&&e>0}re("swatches").replaceChildren(...bE.map((n,e)=>{let t=document.createElement("button");return t.style.setProperty("--paint",n),t.setAttribute("aria-label",Tt.coats[e]),t.onclick=()=>{xn=e,x0(),Lo("step",e)},t}));re("shop").onclick=()=>{wr(),xn=Fe.finish,Fs("workshop",!0),x0()};re("close").onclick=()=>{Fs("workshop",!1),tc(Fe.finish),g0()};re("buy").onclick=()=>{if(!(Fe.owned&1<<xn)){if(Fe.wallet<yh[xn])return;Fe.wallet-=yh[xn],Fe.owned|=1<<xn}Fe.finish=xn,On(),x0(),$n("coin",xn)};function _h(){let n=le.phase==="pause"?[0,1,2]:[],e=(t,i)=>s=>{Fe[t]=s,i?.(s),On(),_h()};Sr("diff",Tt.difficulty,Fe.difficulty,e("difficulty"),n),Sr("quality",["Battery","Balanced","Best"],Fe.quality,e("quality",Ou)),Sr("view",["Chase",Tt.robot],As(),e("cam",Fo)),Sr("region",Tt.worlds,Fe.region,e("region"),n),Sr("sound",["On","Off"],Fe.sound?0:1,t=>{wr(),Fe.sound=!t,rh(!!t),ac(Fe.loud&&Fe.sound),!t&&le.phase!=="pause"&&Lo("start"),On(),_h()}),Sr("silent",["Quiet","Play sound"],Fe.loud?1:0,t=>{Fe.loud=!!t,ac(Fe.loud&&Fe.sound),wr(),Lo("start"),On(),_h()}),re("worldRow").hidden=le.mode!==qn,re("silentRow").hidden=!m_,re("vaultRow").hidden=le.phase==="pause",It("ready",p0()),g0()}re("settings").onclick=()=>{Fs("options",!0),_h()};re("done").onclick=()=>{Fs("options",!1),re("credits").hidden=!0};re("about").onclick=()=>{re("credits").hidden=!re("credits").hidden};var K_=n=>{le.level=Math.max(1,Math.min(le.unlocked,n)),Rn("menu")};re("backstage").onclick=()=>K_(le.level-1);re("forwardstage").onclick=()=>K_(le.level+1);var Z_=n=>{le.mode=Fe.mode=n,On(),Rn("menu")};re("campaign").onclick=()=>Z_(Ii);re("endless").onclick=()=>Z_(qn);re("go").onclick=No;re("pause").innerHTML=Us.pause;re("pause").onclick=Uo;re("restart").onclick=L_;re("home").onclick=D_;var CE=30*864e5,j_=n=>new Date(n).toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"}),$_=(n,e)=>{let t=document.createElement(n);return t.textContent=e,t},J_=n=>{let e=Object.values(n.runner.medals);return[["Mission",_t(n.stage)],["Medals",_t(e.reduce((t,i)=>t+i,0))],["Coins",_t(n.runner.wallet)],["Finishes",[0,1,2,3,4].filter(t=>n.runner.owned&1<<t).length+" of 5"],["Best",_t(Math.max(...n.solo.best))],["Goal level",_t(n.solo.level)]]};function RE(n){let e=J_(cn),t=J_(n);re("contents").replaceChildren(...[["","Now","New"],...e.map(([i,s],r)=>[i,s,t[r][1]])].map(i=>{let s=document.createElement("tr");return s.append(...i.map((r,o)=>$_(o&&i[0]?"td":"th",r))),s}))}var Cr=n=>It("vaultSay",n),Mh=null;function _0({title:n,note:e,next:t,label:i,undone:s}){Mh={next:t,undone:s},It("offerTitle",n),It("offerNote",e),It("accept",i),It("offerSay",""),RE(t),re("offer").hidden=!1,re("vaultMain").hidden=!0,re("vault").scrollTop=0}function Q_(){Mh=null,re("offer").hidden=!0,re("vaultMain").hidden=!1}re("refuse").onclick=Q_;re("accept").onclick=()=>{$g(Mh.next,Mh.undone)?location.reload():It("offerSay","There was no room to keep a backup, so nothing was changed.")};function Sh(){Fs("options",!1),Fs("vault",!0),Q_(),Cr(""),re("code").value="",re("undo").hidden=!Mu().length,re("exportFile").disabled=re("exportCode").disabled=re("reset").disabled=!ld(cn)}re("vaultOpen").onclick=Sh;re("vaultDone").onclick=()=>{Fs("vault",!1),Rn(le.phase)};var bh=()=>hd({backup:Date.now()});async function IE(){let n=Tt.title.toLowerCase()+"-"+new Date().toISOString().slice(0,10)+".txt",e=new File([bu()],n,{type:"text/plain"});if(PE&&navigator.canShare?.({files:[e]})){try{await navigator.share({files:[e]}),bh(),Cr("Backup made.")}catch(i){i.name!=="AbortError"&&y0()}return}let t=document.createElement("a");t.href=URL.createObjectURL(e),t.download=n,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4),bh(),Cr("Saved "+n+" to your downloads.")}var PE=matchMedia("(pointer:coarse)").matches;function y0(){re("code").value=bu(),re("code").select(),Cr("Copy the code above and keep it somewhere safe.")}async function ey(){try{return await navigator.clipboard.writeText(bu()),bh(),!0}catch{return!1}}re("exportFile").onclick=IE;re("exportCode").onclick=async()=>{await ey()?Cr("Code copied. Paste it somewhere safe, such as Notes."):y0()};function ty(n){let e=t1(n);if(e.error){Cr(e.error);return}_0({title:"Replace your progress?",note:(e.at?"This backup was made on "+j_(e.at)+". ":"")+"Your current progress stays here for a week in case you want it back.",next:e.progress,label:"Replace"})}re("importCode").onclick=()=>ty(re("code").value);re("importFile").onclick=()=>re("file").click();re("file").onchange=async()=>{let[n]=re("file").files;if(re("file").value="",!!n)try{ty(await n.slice(0,1000001).text())}catch{Cr("That file could not be read.")}};re("reset").onclick=()=>_0({title:"Reset your progress?",note:"Missions, medals, coins, finishes and scores start again. Settings stay. A backup is kept here for a week.",next:Qg(),label:"Reset"});re("undo").onclick=()=>{let[n]=Mu();n&&_0({title:"Bring back this progress?",note:"It was replaced on "+j_(n.at)+".",next:n.data,label:"Bring back",undone:0})};var v0="";function M0(n,{title:e,lines:t,action:i,run:s}){v0=n,It("cardTitle",e),re("cardLines").replaceChildren(...t.map(r=>{let o=document.createElement("li");return r.startsWith("^")?(o.append($_("span",r.slice(1))),o.insertAdjacentHTML("beforeend",Us.share)):o.textContent=r,o})),It("cardGo",i),re("cardGo").onclick=s,re("card").hidden=!1}function mc(){v0="",re("card").hidden=!0}re("cardClose").onclick=mc;Zg(()=>{let n=()=>M0("trouble",{title:"Your progress is not being saved",lines:["This phone has no room for it, or private browsing is on. Copy a backup before you close the game."],action:"Back up",run(){mc(),Sh()}});re("menu").hidden?vh=n:n()});var vh=null,LE=()=>M0("install",{title:"Play full screen and offline",lines:["^Tap Share","Choose Add to Home Screen. Keep Open as Web App on.","Open the new icon, then Settings, Progress, and paste your code."],action:"Copy my code",async run(){await ey()?It("cardGo","Copied"):(mc(),Sh(),y0())}}),DE=()=>M0("backup",{title:"Back up your progress",lines:["Save a copy outside this phone\u2019s browser, so it survives a lost phone or a removed icon."],action:"Back up",run(){mc(),Sh()}});hs((n,e)=>{if(n==="run"){v0&&mc();return}if(!["menu","lost","win"].includes(n))return;if(vh){vh(),vh=null;return}if(n==="menu")return;Jg();let{card:t,backup:i}=ud(),s=Date.now();i_&&!t?(hd({card:1}),LE()):(cn.stage>3||cn.runner.falls>9)&&s-Math.min(i,s)>CE&&(bh(),DE())});var yI=1/120;var b0=0;lr.onProgress=(n,e,t)=>{b0=Math.max(b0,e/Math.max(t,10)),rc("loading",b0)};wx().then(()=>{tc(Fe.finish),rh(!Fe.sound),ac(Fe.loud&&Fe.sound),Ou(Fe.quality);for(let n of["go","shop","settings"])re(n).disabled=!1;re("keysHint").hidden=Hp,(new URLSearchParams(location.search).get("solo")==="1"||Fe.mode===qn)&&(le.mode=qn),le.ready=!0,Rn("menu"),requestAnimationFrame(n=>{c0(n),rc("loading",1),document.body.classList.remove("loading"),le.opened=performance.now(),re("boot").animate([{opacity:1},{opacity:0}],{duration:200,easing:"ease-out"}).onfinish=()=>{re("boot").hidden=!0}})}).catch(n=>{console.error(n),document.body.classList.add("failed"),re("go").disabled=!1,It("go","Load again"),re("go").onclick=()=>location.reload(),It("info","The game files did not finish loading. Check your connection.")}).finally(Oo);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
