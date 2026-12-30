(()=>{var xt={title:"Farstride",robot:"Tavi",truck:"Ridgeback",rocket:"Wayfarer",worlds:["Jezero Rim","Noctis Maze","Caloris Basin"],modes:["Missions","Endless","Race"],difficulty:["Chill","Standard","Extreme"],coats:["Pearl White","Ultra Red","Deep Blue","Solar Gold","Stealth Black"],power:["","Magnet","Double Score","Jet Boost","Wayfarer Flight"],streak:"Overdrive",glider:"Glider",shield:"Heat Shield",signs:["LAUNCH","FOUNDRY","DEPOT","RELAY"],support:"https://github.com/PaulElon/highwire-play/issues",description:"Run with Tavi across a Martian canyon. Switch lanes, jump obstacles and duck under gates in Missions and Endless."},ao={crate:"Jump the battery pack",scanner:"Duck under the charging arch",array:"Dodge the booster",hauler:"Dodge the hauler or find a ramp",ramp:"Run up the transporter ramp",shuttle:"Leave the red wire before the "+xt.truck+" arrives",pulse:"Jump the power surge",split:"Jump the launch trench",clamp:"Leave the wire the carriage marks",duct:"Stay low under the horizontal booster",wings:"Avoid the unfolded solar wings",piston:"Dodge the hydraulic press",broken:"Leave the deluge trench",beam:"Jump or duck the lifting arm",sensor:"Jump the charging cable"};var Jm=0,ud=1,jm=2;var _c=1,$m=2,Zi=3,Mi=0,fn=1,on=2,Ts=0,xr=1,yc=2,hd=3,fd=4,Qm=5,qs=100,eg=101,tg=102,ng=103,ig=104,sg=200,rg=201,og=202,ag=203,zl=204,Vl=205,cg=206,lg=207,ug=208,hg=209,fg=210,dg=211,pg=212,mg=213,gg=214,hu=0,fu=1,du=2,_r=3,pu=4,mu=5,gu=6,xu=7,_u=0,xg=1,_g=2,ws=0,yg=1,vg=2,Mg=3,yu=4,bg=5,Sg=6,Tg=7,Zf="attached",wg="detached",dd=300,Pr=301,Lr=302,Go=303,vu=304,vc=306,Hi=1e3,zi=1001,wo=1002,jt=1003,Mu=1004;var Dr=1005;var un=1006,Wo=1007;var bi=1008;var Si=1009,pd=1010,md=1011,Xo=1012,bu=1013,js=1014,ri=1015,$s=1016,Su=1017,Tu=1018,qo=1020,gd=35902,xd=35899,_d=1021,yd=1022,In=1023,Eo=1026,Yo=1027,wu=1028,Eu=1029,vd=1030,Au=1031;var Cu=1033,Mc=33776,bc=33777,Sc=33778,Tc=33779,Ru=35840,Iu=35841,Pu=35842,Lu=35843,Du=36196,Nu=37492,Uu=37496,Fu=37808,Ou=37809,Bu=37810,ku=37811,zu=37812,Vu=37813,Hu=37814,Gu=37815,Wu=37816,Xu=37817,qu=37818,Yu=37819,Ku=37820,Zu=37821,Ju=36492,ju=36494,$u=36495,Qu=36283,eh=36284,th=36285,nh=36286;var yr=2300,vr=2301,kl=2302,Jf=2400,jf=2401,$f=2402,Eg=2500;var Md=0,wc=1,Ko=2,Ag=3200,Cg=3201;var ih=0,Rg=1,Es="",Lt="srgb",hn="srgb-linear",Oa="linear",yt="srgb";var mr=7680;var Qf=519,Ig=512,Pg=513,Lg=514,bd=515,Dg=516,Ng=517,Ug=518,Fg=519,Hl=35044,Sd=35048;var Td="300 es",vi=2e3,Ba=2001;var _s=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],um=1234567,So=Math.PI/180,Mr=180/Math.PI;function si(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function wd(n,e){return(n%e+e)%e}function cy(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function ly(n,e,t){return n!==e?(t-n)/(e-n):0}function Na(n,e,t){return(1-t)*n+t*e}function uy(n,e,t,i){return Na(n,e,1-Math.exp(-t*i))}function hy(n,e=1){return e-Math.abs(wd(n,e*2)-e)}function fy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function dy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function py(n,e){return n+Math.floor(Math.random()*(e-n+1))}function my(n,e){return n+Math.random()*(e-n)}function gy(n){return n*(.5-Math.random())}function xy(n){n!==void 0&&(um=n);let e=um+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _y(n){return n*So}function yy(n){return n*Mr}function vy(n){return(n&n-1)===0&&n!==0}function My(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function by(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Sy(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*m,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*m,a*l);break;case"ZYZ":n.set(c*m,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _t(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Pt={DEG2RAD:So,RAD2DEG:Mr,generateUUID:si,clamp:et,euclideanModulo:wd,mapLinear:cy,inverseLerp:ly,lerp:Na,damp:uy,pingpong:hy,smoothstep:fy,smootherstep:dy,randInt:py,randFloat:my,randFloatSpread:gy,seededRandom:xy,degToRad:_y,radToDeg:yy,isPowerOfTwo:vy,ceilPowerOfTwo:My,floorPowerOfTwo:by,setQuaternionFromProperEuler:Sy,normalize:_t,denormalize:yi},de=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],g=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=g;return}if(h!==g||c!==f||l!==d||u!==m){let x=1-a,p=c*f+l*d+u*m+h*g,S=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let E=Math.sqrt(b),C=Math.atan2(E,p*S);x=Math.sin(x*C)/E,a=Math.sin(a*C)/E}let _=a*S;if(c=c*x+f*_,l=l*x+d*_,u=u*x+m*_,h=h*x+g*_,x===1-a){let E=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=E,l*=E,u*=E,h*=E}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*h+c*d-l*f,e[t+1]=c*m+u*f+l*h-a*d,e[t+2]=l*m+u*d+a*f-c*h,e[t+3]=u*m-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),f=c(i/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _f.copy(this).projectOnVector(e),this.sub(_f)}reflect(e){return this.sub(_f.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_f=new L,hm=new Mt,$e=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],m=i[8],g=s[0],x=s[3],p=s[6],S=s[1],b=s[4],_=s[7],E=s[2],C=s[5],w=s[8];return r[0]=o*g+a*S+c*E,r[3]=o*x+a*b+c*C,r[6]=o*p+a*_+c*w,r[1]=l*g+u*S+h*E,r[4]=l*x+u*b+h*C,r[7]=l*p+u*_+h*w,r[2]=f*g+d*S+m*E,r[5]=f*x+d*b+m*C,r[8]=f*p+d*_+m*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,m=t*h+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=h*g,e[1]=(s*l-u*i)*g,e[2]=(a*i-s*o)*g,e[3]=f*g,e[4]=(u*t-s*c)*g,e[5]=(s*r-a*t)*g,e[6]=d*g,e[7]=(i*c-l*t)*g,e[8]=(o*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(yf.makeScale(e,t)),this}rotate(e){return this.premultiply(yf.makeRotation(-e)),this}translate(e,t){return this.premultiply(yf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yf=new $e;function Ed(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ao(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Og(){let n=Ao("canvas");return n.style.display="block",n}var fm={};function Co(n){n in fm||(fm[n]=!0,console.warn(n))}function Bg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var dm=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pm=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ty(){let n={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===yt&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(s.r=To(s.r),s.g=To(s.g),s.b=To(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Es?Oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Co("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Co("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[hn]:{primaries:e,whitePoint:i,transfer:Oa,toXYZ:dm,fromXYZ:pm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:dm,fromXYZ:pm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),n}var ct=Ty();function xs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function To(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var co,Gl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{co===void 0&&(co=Ao("canvas")),co.width=e.width,co.height=e.height;let s=co.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=co}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ao("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=xs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xs(t[i]/255)*255):t[i]=xs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wy=0,Ro=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wy++}),this.uuid=si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vf(s[o].image)):r.push(vf(s[o]))}else r=vf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function vf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ey=0,Mf=new L,qt=class n extends _s{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=zi,s=zi,r=un,o=bi,a=In,c=Si,l=n.DEFAULT_ANISOTROPY,u=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ey++}),this.uuid=si(),this.name="",this.source=new Ro(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mf).x}get height(){return this.source.getSize(Mf).y}get depth(){return this.source.getSize(Mf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hi:e.x=e.x-Math.floor(e.x);break;case zi:e.x=e.x<0?0:1;break;case wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hi:e.y=e.y-Math.floor(e.y);break;case zi:e.y=e.y<0?0:1;break;case wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=dd;qt.DEFAULT_ANISOTROPY=1;var ft=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],g=c[2],x=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(m+x)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,_=(d+1)/2,E=(p+1)/2,C=(u+f)/4,w=(h+g)/4,R=(m+x)/4;return b>_&&b>E?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=C/i,r=w/i):_>E?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=C/s,r=R/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=w/r,s=R/r),this.set(i,s,r,t),this}let S=Math.sqrt((x-m)*(x-m)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(x-m)/S,this.y=(h-g)/S,this.z=(f-u)/S,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wl=class extends _s{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new qt(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ro(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gi=class extends Wl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ka=class extends qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xl=class extends qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ll.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ll.copy(i.boundingBox)),ll.applyMatrix4(e.matrixWorld),this.union(ll)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wa),ul.subVectors(this.max,wa),lo.subVectors(e.a,wa),uo.subVectors(e.b,wa),ho.subVectors(e.c,wa),zs.subVectors(uo,lo),Vs.subVectors(ho,uo),hr.subVectors(lo,ho);let t=[0,-zs.z,zs.y,0,-Vs.z,Vs.y,0,-hr.z,hr.y,zs.z,0,-zs.x,Vs.z,0,-Vs.x,hr.z,0,-hr.x,-zs.y,zs.x,0,-Vs.y,Vs.x,0,-hr.y,hr.x,0];return!bf(t,lo,uo,ho,ul)||(t=[1,0,0,0,1,0,0,0,1],!bf(t,lo,uo,ho,ul))?!1:(hl.crossVectors(zs,Vs),t=[hl.x,hl.y,hl.z],bf(t,lo,uo,ho,ul))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ls=[new L,new L,new L,new L,new L,new L,new L,new L],gi=new L,ll=new Wn,lo=new L,uo=new L,ho=new L,zs=new L,Vs=new L,hr=new L,wa=new L,ul=new L,hl=new L,fr=new L;function bf(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){fr.fromArray(n,r);let a=s.x*Math.abs(fr.x)+s.y*Math.abs(fr.y)+s.z*Math.abs(fr.z),c=e.dot(fr),l=t.dot(fr),u=i.dot(fr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Ay=new Wn,Ea=new L,Sf=new L,Nn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ay.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ea.subVectors(e,this.center);let t=Ea.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ea,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ea.copy(e.center).add(Sf)),this.expandByPoint(Ea.copy(e.center).sub(Sf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},us=new L,Tf=new L,fl=new L,Hs=new L,wf=new L,dl=new L,Ef=new L,br=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(us.copy(this.origin).addScaledVector(this.direction,t),us.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Tf.copy(e).add(t).multiplyScalar(.5),fl.copy(t).sub(e).normalize(),Hs.copy(this.origin).sub(Tf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(fl),a=Hs.dot(this.direction),c=-Hs.dot(fl),l=Hs.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*c-a,f=o*a-c,m=r*u,h>=0)if(f>=-m)if(f<=m){let g=1/u;h*=g,f*=g,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Tf).addScaledVector(fl,f),d}intersectSphere(e,t){us.subVectors(e.center,this.origin);let i=us.dot(this.direction),s=us.dot(us)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,us)!==null}intersectTriangle(e,t,i,s,r){wf.subVectors(t,e),dl.subVectors(i,e),Ef.crossVectors(wf,dl);let o=this.direction.dot(Ef),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hs.subVectors(this.origin,e);let c=a*this.direction.dot(dl.crossVectors(Hs,dl));if(c<0)return null;let l=a*this.direction.dot(wf.cross(Hs));if(l<0||c+l>o)return null;let u=-a*Hs.dot(Ef);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class n{constructor(e,t,i,s,r,o,a,c,l,u,h,f,d,m,g,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,f,d,m,g,x)}set(e,t,i,s,r,o,a,c,l,u,h,f,d,m,g,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/fo.setFromMatrixColumn(e,0).length(),r=1/fo.setFromMatrixColumn(e,1).length(),o=1/fo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,g=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=f-g*l,t[9]=-a*c,t[2]=g-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,m=l*u,g=l*h;t[0]=f+g*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=g+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,m=l*u,g=l*h;t[0]=f-g*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=g-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,g=a*h;t[0]=c*u,t[4]=m*l-d,t[8]=f*l+g,t[1]=c*h,t[5]=g*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,g=a*l;t[0]=c*u,t[4]=g-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+m,t[10]=f-g*h}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,g=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+g,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cy,e,Ry)}lookAt(e,t,i){let s=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Gs.crossVectors(i,Hn),Gs.lengthSq()===0&&(Math.abs(i.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Gs.crossVectors(i,Hn)),Gs.normalize(),pl.crossVectors(Hn,Gs),s[0]=Gs.x,s[4]=pl.x,s[8]=Hn.x,s[1]=Gs.y,s[5]=pl.y,s[9]=Hn.y,s[2]=Gs.z,s[6]=pl.z,s[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],m=i[2],g=i[6],x=i[10],p=i[14],S=i[3],b=i[7],_=i[11],E=i[15],C=s[0],w=s[4],R=s[8],v=s[12],M=s[1],P=s[5],O=s[9],W=s[13],D=s[2],V=s[6],F=s[10],ne=s[14],q=s[3],ue=s[7],ae=s[11],ve=s[15];return r[0]=o*C+a*M+c*D+l*q,r[4]=o*w+a*P+c*V+l*ue,r[8]=o*R+a*O+c*F+l*ae,r[12]=o*v+a*W+c*ne+l*ve,r[1]=u*C+h*M+f*D+d*q,r[5]=u*w+h*P+f*V+d*ue,r[9]=u*R+h*O+f*F+d*ae,r[13]=u*v+h*W+f*ne+d*ve,r[2]=m*C+g*M+x*D+p*q,r[6]=m*w+g*P+x*V+p*ue,r[10]=m*R+g*O+x*F+p*ae,r[14]=m*v+g*W+x*ne+p*ve,r[3]=S*C+b*M+_*D+E*q,r[7]=S*w+b*P+_*V+E*ue,r[11]=S*R+b*O+_*F+E*ae,r[15]=S*v+b*W+_*ne+E*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],g=e[7],x=e[11],p=e[15];return m*(+r*c*h-s*l*h-r*a*f+i*l*f+s*a*d-i*c*d)+g*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+x*(+t*l*h-t*a*d-r*o*h+i*o*d+r*a*u-i*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-i*o*f+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],g=e[13],x=e[14],p=e[15],S=h*x*l-g*f*l+g*c*d-a*x*d-h*c*p+a*f*p,b=m*f*l-u*x*l-m*c*d+o*x*d+u*c*p-o*f*p,_=u*g*l-m*h*l+m*a*d-o*g*d-u*a*p+o*h*p,E=m*h*c-u*g*c-m*a*f+o*g*f+u*a*x-o*h*x,C=t*S+i*b+s*_+r*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/C;return e[0]=S*w,e[1]=(g*f*r-h*x*r-g*s*d+i*x*d+h*s*p-i*f*p)*w,e[2]=(a*x*r-g*c*r+g*s*l-i*x*l-a*s*p+i*c*p)*w,e[3]=(h*c*r-a*f*r-h*s*l+i*f*l+a*s*d-i*c*d)*w,e[4]=b*w,e[5]=(u*x*r-m*f*r+m*s*d-t*x*d-u*s*p+t*f*p)*w,e[6]=(m*c*r-o*x*r-m*s*l+t*x*l+o*s*p-t*c*p)*w,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*w,e[8]=_*w,e[9]=(m*h*r-u*g*r-m*i*d+t*g*d+u*i*p-t*h*p)*w,e[10]=(o*g*r-m*a*r+m*i*l-t*g*l-o*i*p+t*a*p)*w,e[11]=(u*a*r-o*h*r-u*i*l+t*h*l+o*i*d-t*a*d)*w,e[12]=E*w,e[13]=(u*g*s-m*h*s+m*i*f-t*g*f-u*i*x+t*h*x)*w,e[14]=(m*a*s-o*g*s-m*i*c+t*g*c+o*i*x-t*a*x)*w,e[15]=(o*h*s-u*a*s+u*i*c-t*h*c-o*i*f+t*a*f)*w,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,m=r*h,g=o*u,x=o*h,p=a*h,S=c*l,b=c*u,_=c*h,E=i.x,C=i.y,w=i.z;return s[0]=(1-(g+p))*E,s[1]=(d+_)*E,s[2]=(m-b)*E,s[3]=0,s[4]=(d-_)*C,s[5]=(1-(f+p))*C,s[6]=(x+S)*C,s[7]=0,s[8]=(m+b)*w,s[9]=(x-S)*w,s[10]=(1-(f+g))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=fo.set(s[0],s[1],s[2]).length(),o=fo.set(s[4],s[5],s[6]).length(),a=fo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],xi.copy(this);let l=1/r,u=1/o,h=1/a;return xi.elements[0]*=l,xi.elements[1]*=l,xi.elements[2]*=l,xi.elements[4]*=u,xi.elements[5]*=u,xi.elements[6]*=u,xi.elements[8]*=h,xi.elements[9]*=h,xi.elements[10]*=h,t.setFromRotationMatrix(xi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=vi,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),m,g;if(c)m=r/(o-r),g=o*r/(o-r);else if(a===vi)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ba)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=vi,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),m,g;if(c)m=1/(o-r),g=o/(o-r);else if(a===vi)m=-2/(o-r),g=-(o+r)/(o-r);else if(a===Ba)m=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},fo=new L,xi=new Ze,Cy=new L(0,0,0),Ry=new L(1,1,1),Gs=new L,pl=new L,Hn=new L,mm=new Ze,gm=new Mt,rn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return mm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gm.setFromEuler(this),this.setFromQuaternion(gm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Iy=0,xm=new L,po=new Mt,hs=new Ze,ml=new L,Aa=new L,Py=new L,Ly=new Mt,_m=new L(1,0,0),ym=new L(0,1,0),vm=new L(0,0,1),Mm={type:"added"},Dy={type:"removed"},mo={type:"childadded",child:null},Af={type:"childremoved",child:null},Et=class n extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Iy++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new rn,i=new Mt,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new $e}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return po.setFromAxisAngle(e,t),this.quaternion.multiply(po),this}rotateOnWorldAxis(e,t){return po.setFromAxisAngle(e,t),this.quaternion.premultiply(po),this}rotateX(e){return this.rotateOnAxis(_m,e)}rotateY(e){return this.rotateOnAxis(ym,e)}rotateZ(e){return this.rotateOnAxis(vm,e)}translateOnAxis(e,t){return xm.copy(e).applyQuaternion(this.quaternion),this.position.add(xm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_m,e)}translateY(e){return this.translateOnAxis(ym,e)}translateZ(e){return this.translateOnAxis(vm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ml.copy(e):ml.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(Aa,ml,this.up):hs.lookAt(ml,Aa,this.up),this.quaternion.setFromRotationMatrix(hs),s&&(hs.extractRotation(s.matrixWorld),po.setFromRotationMatrix(hs),this.quaternion.premultiply(po.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mm),mo.child=e,this.dispatchEvent(mo),mo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dy),Af.child=e,this.dispatchEvent(Af),Af.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hs.multiply(e.parent.matrixWorld)),e.applyMatrix4(hs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mm),mo.child=e,this.dispatchEvent(mo),mo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,e,Py),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,Ly,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Et.DEFAULT_UP=new L(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _i=new L,fs=new L,Cf=new L,ds=new L,go=new L,xo=new L,bm=new L,Rf=new L,If=new L,Pf=new L,Lf=new ft,Df=new ft,Nf=new ft,ms=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),_i.subVectors(e,t),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){_i.subVectors(s,t),fs.subVectors(i,t),Cf.subVectors(e,t);let o=_i.dot(_i),a=_i.dot(fs),c=_i.dot(Cf),l=fs.dot(fs),u=fs.dot(Cf),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ds)===null?!1:ds.x>=0&&ds.y>=0&&ds.x+ds.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,ds)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ds.x),c.addScaledVector(o,ds.y),c.addScaledVector(a,ds.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Lf.setScalar(0),Df.setScalar(0),Nf.setScalar(0),Lf.fromBufferAttribute(e,t),Df.fromBufferAttribute(e,i),Nf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Lf,r.x),o.addScaledVector(Df,r.y),o.addScaledVector(Nf,r.z),o}static isFrontFacing(e,t,i,s){return _i.subVectors(i,t),fs.subVectors(e,t),_i.cross(fs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),fs.subVectors(this.a,this.b),_i.cross(fs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;go.subVectors(s,i),xo.subVectors(r,i),Rf.subVectors(e,i);let c=go.dot(Rf),l=xo.dot(Rf);if(c<=0&&l<=0)return t.copy(i);If.subVectors(e,s);let u=go.dot(If),h=xo.dot(If);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(go,o);Pf.subVectors(e,r);let d=go.dot(Pf),m=xo.dot(Pf);if(m>=0&&d<=m)return t.copy(r);let g=d*l-c*m;if(g<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(xo,a);let x=u*m-d*h;if(x<=0&&h-u>=0&&d-m>=0)return bm.subVectors(r,s),a=(h-u)/(h-u+(d-m)),t.copy(s).addScaledVector(bm,a);let p=1/(x+g+f);return o=g*p,a=f*p,t.copy(i).addScaledVector(go,o).addScaledVector(xo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ws={h:0,s:0,l:0},gl={h:0,s:0,l:0};function Uf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=wd(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Uf(o,r,e+1/3),this.g=Uf(o,r,e),this.b=Uf(o,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Lt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let i=kg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}copyLinearToSRGB(e){return this.r=To(e.r),this.g=To(e.g),this.b=To(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return ct.workingToColorSpace(gn.copy(this),e),Math.round(et(gn.r*255,0,255))*65536+Math.round(et(gn.g*255,0,255))*256+Math.round(et(gn.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(gn.copy(this),t);let i=gn.r,s=gn.g,r=gn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=Lt){ct.workingToColorSpace(gn.copy(this),e);let t=gn.r,i=gn.g,s=gn.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ws),this.setHSL(Ws.h+e,Ws.s+t,Ws.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ws),e.getHSL(gl);let i=Na(Ws.h,gl.h,t),s=Na(Ws.s,gl.s,t),r=Na(Ws.l,gl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new ke;ke.NAMES=kg;var Ny=0,Rn=class extends _s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ny++}),this.uuid=si(),this.name="",this.type="Material",this.blending=xr,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zl,this.blendDst=Vl,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mr,this.stencilZFail=mr,this.stencilZPass=mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==xr&&(i.blending=this.blending),this.side!==Mi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zl&&(i.blendSrc=this.blendSrc),this.blendDst!==Vl&&(i.blendDst=this.blendDst),this.blendEquation!==qs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_r&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==mr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==mr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yt=class extends Rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=_u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gs=Uy();function Uy(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Fy(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=et(n,-65504,65504),gs.floatView[0]=n;let e=gs.uint32View[0],t=e>>23&511;return gs.baseTable[t]+((e&8388607)>>gs.shiftTable[t])}function Oy(n){let e=n>>10;return gs.uint32View[0]=gs.mantissaTable[gs.offsetTable[e]+(n&1023)]+gs.exponentTable[e],gs.floatView[0]}var Va=class{static toHalfFloat(e){return Fy(e)}static fromHalfFloat(e){return Oy(e)}},Wt=new L,xl=new de,By=0,lt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:By++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Hl,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)xl.fromBufferAttribute(this,t),xl.applyMatrix3(e),this.setXY(t,xl.x,xl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=yi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_t(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hl&&(e.usage=this.usage),e}};var Ha=class extends lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ga=class extends lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var gt=class extends lt{constructor(e,t,i){super(new Float32Array(e),t,i)}},ky=0,ii=new Ze,Ff=new Et,_o=new L,Gn=new Wn,Ca=new Wn,sn=new L,Dt=class n extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ky++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ed(e)?Ga:Ha)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $e().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,i){return ii.makeTranslation(e,t,i),this.applyMatrix4(ii),this}scale(e,t,i){return ii.makeScale(e,t,i),this.applyMatrix4(ii),this}lookAt(e){return Ff.lookAt(e),Ff.updateMatrix(),this.applyMatrix4(Ff.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_o).negate(),this.translate(_o.x,_o.y,_o.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ca.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Gn.min,Ca.min),Gn.expandByPoint(sn),sn.addVectors(Gn.max,Ca.max),Gn.expandByPoint(sn)):(Gn.expandByPoint(Ca.min),Gn.expandByPoint(Ca.max))}Gn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)sn.fromBufferAttribute(a,l),c&&(_o.fromBufferAttribute(e,l),sn.add(_o)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new lt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new L,c[R]=new L;let l=new L,u=new L,h=new L,f=new de,d=new de,m=new de,g=new L,x=new L;function p(R,v,M){l.fromBufferAttribute(i,R),u.fromBufferAttribute(i,v),h.fromBufferAttribute(i,M),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,v),m.fromBufferAttribute(r,M),u.sub(l),h.sub(l),d.sub(f),m.sub(f);let P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(g.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(P),x.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(P),a[R].add(g),a[v].add(g),a[M].add(g),c[R].add(x),c[v].add(x),c[M].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,v=S.length;R<v;++R){let M=S[R],P=M.start,O=M.count;for(let W=P,D=P+O;W<D;W+=3)p(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let b=new L,_=new L,E=new L,C=new L;function w(R){E.fromBufferAttribute(s,R),C.copy(E);let v=a[R];b.copy(v),b.sub(E.multiplyScalar(E.dot(v))).normalize(),_.crossVectors(C,v);let P=_.dot(c[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,P)}for(let R=0,v=S.length;R<v;++R){let M=S[R],P=M.start,O=M.count;for(let W=P,D=P+O;W<D;W+=3)w(e.getX(W+0)),w(e.getX(W+1)),w(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new lt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),g=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,x),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),a.add(u),c.add(u),l.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,m=0;for(let g=0,x=c.length;g<x;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new lt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sm=new Ze,dr=new br,_l=new Nn,Tm=new L,yl=new L,vl=new L,Ml=new L,Of=new L,bl=new L,wm=new L,Sl=new L,pt=class extends Et{constructor(e=new Dt,t=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){bl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Of.fromBufferAttribute(h,e),o?bl.addScaledVector(Of,u):bl.addScaledVector(Of.sub(t),u))}t.add(bl)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_l.copy(i.boundingSphere),_l.applyMatrix4(r),dr.copy(e.ray).recast(e.near),!(_l.containsPoint(dr.origin)===!1&&(dr.intersectSphere(_l,Tm)===null||dr.origin.distanceToSquared(Tm)>(e.far-e.near)**2))&&(Sm.copy(r).invert(),dr.copy(e.ray).applyMatrix4(Sm),!(i.boundingBox!==null&&dr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,dr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let x=f[m],p=o[x.materialIndex],S=Math.max(x.start,d.start),b=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let _=S,E=b;_<E;_+=3){let C=a.getX(_),w=a.getX(_+1),R=a.getX(_+2);s=Tl(this,p,e,i,l,u,h,C,w,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let S=a.getX(x),b=a.getX(x+1),_=a.getX(x+2);s=Tl(this,o,e,i,l,u,h,S,b,_),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let x=f[m],p=o[x.materialIndex],S=Math.max(x.start,d.start),b=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let _=S,E=b;_<E;_+=3){let C=_,w=_+1,R=_+2;s=Tl(this,p,e,i,l,u,h,C,w,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let S=x,b=x+1,_=x+2;s=Tl(this,o,e,i,l,u,h,S,b,_),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function zy(n,e,t,i,s,r,o,a){let c;if(e.side===fn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Mi,a),c===null)return null;Sl.copy(a),Sl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Sl);return l<t.near||l>t.far?null:{distance:l,point:Sl.clone(),object:n}}function Tl(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,yl),n.getVertexPosition(c,vl),n.getVertexPosition(l,Ml);let u=zy(n,e,t,i,yl,vl,Ml,wm);if(u){let h=new L;ms.getBarycoord(wm,yl,vl,Ml,h),s&&(u.uv=ms.getInterpolatedAttribute(s,a,c,l,h,new de)),r&&(u.uv1=ms.getInterpolatedAttribute(r,a,c,l,h,new de)),o&&(u.normal=ms.getInterpolatedAttribute(o,a,c,l,h,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new L,materialIndex:0};ms.getNormal(yl,vl,Ml,f.normal),u.face=f,u.barycoord=h}return u}var Kt=class n extends Dt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(h,2));function m(g,x,p,S,b,_,E,C,w,R,v){let M=_/w,P=E/R,O=_/2,W=E/2,D=C/2,V=w+1,F=R+1,ne=0,q=0,ue=new L;for(let ae=0;ae<F;ae++){let ve=ae*P-W;for(let Be=0;Be<V;Be++){let Ie=Be*M-O;ue[g]=Ie*S,ue[x]=ve*b,ue[p]=D,l.push(ue.x,ue.y,ue.z),ue[g]=0,ue[x]=0,ue[p]=C>0?1:-1,u.push(ue.x,ue.y,ue.z),h.push(Be/w),h.push(1-ae/R),ne+=1}}for(let ae=0;ae<R;ae++)for(let ve=0;ve<w;ve++){let Be=f+ve+V*ae,Ie=f+ve+V*(ae+1),Je=f+(ve+1)+V*(ae+1),X=f+(ve+1)+V*ae;c.push(Be,Ie,X),c.push(Ie,Je,X),q+=6}a.addGroup(d,q,v),d+=q,f+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Nr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function _n(n){let e={};for(let t=0;t<n.length;t++){let i=Nr(n[t]);for(let s in i)e[s]=i[s]}return e}function Vy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ad(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var zg={clone:Nr,merge:_n},Hy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends Rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hy,this.fragmentShader=Gy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nr(e.uniforms),this.uniformsGroups=Vy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Wa=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xs=new L,Em=new de,Am=new de,Xt=class extends Wa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z),Xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z)}getViewSize(e,t){return this.getViewBounds(e,Em,Am),t.subVectors(Am,Em)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(So*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yo=-90,vo=1,ql=class extends Et{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(yo,vo,e,t);s.layers=this.layers,this.add(s);let r=new Xt(yo,vo,e,t);r.layers=this.layers,this.add(r);let o=new Xt(yo,vo,e,t);o.layers=this.layers,this.add(o);let a=new Xt(yo,vo,e,t);a.layers=this.layers,this.add(a);let c=new Xt(yo,vo,e,t);c.layers=this.layers,this.add(c);let l=new Xt(yo,vo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Xa=class extends qt{constructor(e=[],t=Pr,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yl=class extends Gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Xa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kt(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:Nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:Ts});r.uniforms.tEquirect.value=t;let o=new pt(s,r),a=t.minFilter;return t.minFilter===bi&&(t.minFilter=un),new ql(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},wt=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wy={type:"move"},Io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let x=t.getJointPose(g,i),p=this._getHandJoint(l,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new wt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},qa=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Po=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Lo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hl,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Cn=new L,Do=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=yi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_t(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Cm=new L,Rm=new ft,Im=new ft,Xy=new L,Pm=new Ze,wl=new L,Bf=new Nn,Lm=new Ze,kf=new br,Ya=class extends pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zf,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,wl),this.boundingBox.expandByPoint(wl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,wl),this.boundingSphere.expandByPoint(wl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bf.copy(this.boundingSphere),Bf.applyMatrix4(s),e.ray.intersectsSphere(Bf)!==!1&&(Lm.copy(s).invert(),kf.copy(e.ray).applyMatrix4(Lm),!(this.boundingBox!==null&&kf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,kf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===wg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Rm.fromBufferAttribute(s.attributes.skinIndex,e),Im.fromBufferAttribute(s.attributes.skinWeight,e),Cm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Im.getComponent(r);if(o!==0){let a=Rm.getComponent(r);Pm.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Xy.copy(Cm).applyMatrix4(Pm),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},No=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},Sr=class extends qt{constructor(e=null,t=1,i=1,s,r,o,a,c,l=jt,u=jt,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Dm=new Ze,qy=new Ze,Ka=class n{constructor(e=[],t=[]){this.uuid=si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ze;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:qy;Dm.multiplyMatrices(a,t[r]),Dm.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Sr(t,e,e,In,ri);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new No),this.bones.push(o),this.boneInverses.push(new Ze().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Ys=class extends lt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Mo=new Ze,Nm=new Ze,El=[],Um=new Wn,Yy=new Ze,Ra=new pt,Ia=new Nn,Tr=class extends pt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ys(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Yy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Mo),Um.copy(e.boundingBox).applyMatrix4(Mo),this.boundingBox.union(Um)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Mo),Ia.copy(e.boundingSphere).applyMatrix4(Mo),this.boundingSphere.union(Ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ra.geometry=this.geometry,Ra.material=this.material,Ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(i),e.ray.intersectsSphere(Ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Mo),Nm.multiplyMatrices(i,Mo),Ra.matrixWorld=Nm,Ra.raycast(e,El);for(let o=0,a=El.length;o<a;o++){let c=El[o];c.instanceId=r,c.object=this,t.push(c)}El.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Sr(new Float32Array(s*this.count),s,this.count,wu,ri));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zf=new L,Ky=new L,Zy=new $e,ki=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=zf.subVectors(i,t).cross(Ky.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(zf),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Zy.getNormalMatrix(e),s=this.coplanarPoint(zf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},pr=new Nn,Jy=new de(.5,.5),Al=new L,Uo=class{constructor(e=new ki,t=new ki,i=new ki,s=new ki,r=new ki,o=new ki){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],g=r[9],x=r[10],p=r[11],S=r[12],b=r[13],_=r[14],E=r[15];if(s[0].setComponents(l-o,d-u,p-m,E-S).normalize(),s[1].setComponents(l+o,d+u,p+m,E+S).normalize(),s[2].setComponents(l+a,d+h,p+g,E+b).normalize(),s[3].setComponents(l-a,d-h,p-g,E-b).normalize(),i)s[4].setComponents(c,f,x,_).normalize(),s[5].setComponents(l-c,d-f,p-x,E-_).normalize();else if(s[4].setComponents(l-c,d-f,p-x,E-_).normalize(),t===vi)s[5].setComponents(l+c,d+f,p+x,E+_).normalize();else if(t===Ba)s[5].setComponents(c,f,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(e){pr.center.set(0,0,0);let t=Jy.distanceTo(e.center);return pr.radius=.7071067811865476+t,pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Al.x=s.normal.x>0?e.max.x:e.min.x,Al.y=s.normal.y>0?e.max.y:e.min.y,Al.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Al)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ks=class extends Rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Kl=new L,Zl=new L,Fm=new Ze,Pa=new br,Cl=new Nn,Vf=new L,Om=new L,wr=class extends Et{constructor(e=new Dt,t=new Ks){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Kl.fromBufferAttribute(t,s-1),Zl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Kl.distanceTo(Zl);e.setAttribute("lineDistance",new gt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cl.copy(i.boundingSphere),Cl.applyMatrix4(s),Cl.radius+=r,e.ray.intersectsSphere(Cl)===!1)return;Fm.copy(s).invert(),Pa.copy(e.ray).applyMatrix4(Fm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=d,x=m-1;g<x;g+=l){let p=u.getX(g),S=u.getX(g+1),b=Rl(this,e,Pa,c,p,S,g);b&&t.push(b)}if(this.isLineLoop){let g=u.getX(m-1),x=u.getX(d),p=Rl(this,e,Pa,c,g,x,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=d,x=m-1;g<x;g+=l){let p=Rl(this,e,Pa,c,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=Rl(this,e,Pa,c,m-1,d,m-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Rl(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Kl.fromBufferAttribute(a,s),Zl.fromBufferAttribute(a,r),t.distanceSqToSegment(Kl,Zl,Vf,Om)>i)return;Vf.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Vf);if(!(l<e.near||l>e.far))return{distance:l,point:Om.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Bm=new L,km=new L,Er=class extends wr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Bm.fromBufferAttribute(t,s),km.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Bm.distanceTo(km);e.setAttribute("lineDistance",new gt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Za=class extends wr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Fo=class extends Rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zm=new Ze,ed=new br,Il=new Nn,Pl=new L,Ja=class extends Et{constructor(e=new Dt,t=new Fo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Il.copy(i.boundingSphere),Il.applyMatrix4(s),Il.radius+=r,e.ray.intersectsSphere(Il)===!1)return;zm.copy(s).invert(),ed.copy(e.ray).applyMatrix4(zm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,g=d;m<g;m++){let x=l.getX(m);Pl.fromBufferAttribute(h,x),Vm(Pl,x,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,g=d;m<g;m++)Pl.fromBufferAttribute(h,m),Vm(Pl,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Vm(n,e,t,i,s,r,o){let a=ed.distanceSqToPoint(n);if(a<t){let c=new L;ed.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ja=class extends qt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=jt,this.minFilter=jt,this.generateMipmaps=!1,this.needsUpdate=!0}};var $a=class extends qt{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qa=class extends qt{constructor(e,t,i=js,s,r,o,a=jt,c=jt,l,u=Eo,h=1){if(u!==Eo&&u!==Yo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ro(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ec=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Wi=class n extends Dt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,g=[],x=i/2,p=0;S(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(d,2));function S(){let _=new L,E=new L,C=0,w=(t-e)/i;for(let R=0;R<=r;R++){let v=[],M=R/r,P=M*(t-e)+e;for(let O=0;O<=s;O++){let W=O/s,D=W*c+a,V=Math.sin(D),F=Math.cos(D);E.x=P*V,E.y=-M*i+x,E.z=P*F,h.push(E.x,E.y,E.z),_.set(V,w,F).normalize(),f.push(_.x,_.y,_.z),d.push(W,1-M),v.push(m++)}g.push(v)}for(let R=0;R<s;R++)for(let v=0;v<r;v++){let M=g[v][R],P=g[v+1][R],O=g[v+1][R+1],W=g[v][R+1];(e>0||v!==0)&&(u.push(M,P,W),C+=3),(t>0||v!==r-1)&&(u.push(P,O,W),C+=3)}l.addGroup(p,C,0),p+=C}function b(_){let E=m,C=new de,w=new L,R=0,v=_===!0?e:t,M=_===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,x*M,0),f.push(0,M,0),d.push(.5,.5),m++;let P=m;for(let O=0;O<=s;O++){let D=O/s*c+a,V=Math.cos(D),F=Math.sin(D);w.x=v*F,w.y=x*M,w.z=v*V,h.push(w.x,w.y,w.z),f.push(0,M,0),C.x=V*.5+.5,C.y=F*.5*M+.5,d.push(C.x,C.y),m++}for(let O=0;O<s;O++){let W=E+O,D=P+O;_===!0?u.push(D,D+1,W):u.push(D+1,D,W),R+=3}l.addGroup(p,R,_===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ll=new L,Dl=new L,Hf=new L,Nl=new ms,tc=class extends Dt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(So*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),f={},d=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:g,b:x,c:p}=Nl;if(g.fromBufferAttribute(a,l[0]),x.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Nl.getNormal(Hf),h[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,h[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let S=0;S<3;S++){let b=(S+1)%3,_=h[S],E=h[b],C=Nl[u[S]],w=Nl[u[b]],R=`${_}_${E}`,v=`${E}_${_}`;v in f&&f[v]?(Hf.dot(f[v].normal)<=r&&(d.push(C.x,C.y,C.z),d.push(w.x,w.y,w.z)),f[v]=null):R in f||(f[R]={index0:l[S],index1:l[b],normal:Hf.clone()})}}for(let m in f)if(f[m]){let{index0:g,index1:x}=f[m];Ll.fromBufferAttribute(a,g),Dl.fromBufferAttribute(a,x),d.push(Ll.x,Ll.y,Ll.z),d.push(Dl.x,Dl.y,Dl.z)}this.setAttribute("position",new gt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new de:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,s=[],r=[],o=[],a=new L,c=new Ze;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(et(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(et(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Oo=class extends Xn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new de){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jl=class extends Oo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Cd(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Ul=new L,Gf=new Cd,Wf=new Cd,Xf=new Cd,jl=class extends Xn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Ul.subVectors(s[0],s[1]).add(s[0]),l=Ul);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ul.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ul),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),Gf.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,g,x),Wf.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,g,x),Xf.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,g,x)}else this.curveType==="catmullrom"&&(Gf.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Wf.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Xf.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(Gf.calc(c),Wf.calc(c),Xf.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hm(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function jy(n,e){let t=1-n;return t*t*e}function $y(n,e){return 2*(1-n)*n*e}function Qy(n,e){return n*n*e}function Ua(n,e,t,i){return jy(n,e)+$y(n,t)+Qy(n,i)}function ev(n,e){let t=1-n;return t*t*t*e}function tv(n,e){let t=1-n;return 3*t*t*n*e}function nv(n,e){return 3*(1-n)*n*n*e}function iv(n,e){return n*n*n*e}function Fa(n,e,t,i,s){return ev(n,e)+tv(n,t)+nv(n,i)+iv(n,s)}var nc=class extends Xn{constructor(e=new de,t=new de,i=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new de){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Fa(e,s.x,r.x,o.x,a.x),Fa(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$l=class extends Xn{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Fa(e,s.x,r.x,o.x,a.x),Fa(e,s.y,r.y,o.y,a.y),Fa(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ic=class extends Xn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ql=class extends Xn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends Xn{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ua(e,s.x,r.x,o.x),Ua(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eu=class extends Xn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ua(e,s.x,r.x,o.x),Ua(e,s.y,r.y,o.y),Ua(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rc=class extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Hm(a,c.x,l.x,u.x,h.x),Hm(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},td=Object.freeze({__proto__:null,ArcCurve:Jl,CatmullRomCurve3:jl,CubicBezierCurve:nc,CubicBezierCurve3:$l,EllipseCurve:Oo,LineCurve:ic,LineCurve3:Ql,QuadraticBezierCurve:sc,QuadraticBezierCurve3:eu,SplineCurve:rc}),tu=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new td[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new td[s.type]().fromJSON(s))}return this}},oc=class extends tu{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ic(this.currentPoint.clone(),new de(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new sc(this.currentPoint.clone(),new de(e,t),new de(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new nc(this.currentPoint.clone(),new de(e,t),new de(i,s),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new rc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new Oo(e,t,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ar=class extends oc{constructor(e){super(e),this.uuid=si(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new oc().fromJSON(s))}return this}};function sv(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Vg(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=lv(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=t;f<s;f+=t){let d=n[f],m=n[f+1];d<a&&(a=d),m<c&&(c=m),d>u&&(u=d),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return ac(r,o,t,a,c,l,0),o}function Vg(n,e,t,i,s){let r;if(s===vv(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Gm(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Gm(o/i|0,n[o],n[o+1],r);return r&&Bo(r,r.next)&&(lc(r),r=r.next),r}function Cr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Bo(t,t.next)||Bt(t.prev,t,t.next)===0)){if(lc(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ac(n,e,t,i,s,r,o){if(!n)return;!o&&r&&pv(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?ov(n,i,s,r):rv(n)){e.push(c.i,n.i,l.i),lc(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=av(Cr(n),e),ac(n,e,t,i,s,r,2)):o===2&&cv(n,e,t,i,s,r):ac(Cr(n),e,t,i,s,r,1);break}}}function rv(n){let e=n.prev,t=n,i=n.next;if(Bt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&Da(s,a,r,c,o,l,m.x,m.y)&&Bt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ov(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Bt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(u,h,f),g=Math.max(a,c,l),x=Math.max(u,h,f),p=nd(d,m,e,t,i),S=nd(g,x,e,t,i),b=n.prevZ,_=n.nextZ;for(;b&&b.z>=p&&_&&_.z<=S;){if(b.x>=d&&b.x<=g&&b.y>=m&&b.y<=x&&b!==s&&b!==o&&Da(a,u,c,h,l,f,b.x,b.y)&&Bt(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=d&&_.x<=g&&_.y>=m&&_.y<=x&&_!==s&&_!==o&&Da(a,u,c,h,l,f,_.x,_.y)&&Bt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=g&&b.y>=m&&b.y<=x&&b!==s&&b!==o&&Da(a,u,c,h,l,f,b.x,b.y)&&Bt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=S;){if(_.x>=d&&_.x<=g&&_.y>=m&&_.y<=x&&_!==s&&_!==o&&Da(a,u,c,h,l,f,_.x,_.y)&&Bt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function av(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Bo(i,s)&&Gg(i,t,t.next,s)&&cc(i,s)&&cc(s,i)&&(e.push(i.i,t.i,s.i),lc(t),lc(t.next),t=n=s),t=t.next}while(t!==n);return Cr(t)}function cv(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xv(o,a)){let c=Wg(o,a);o=Cr(o,o.next),c=Cr(c,c.next),ac(o,e,t,i,s,r,0),ac(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function lv(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=Vg(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(gv(l))}s.sort(uv);for(let r=0;r<s.length;r++)t=hv(s[r],t);return t}function uv(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function hv(n,e){let t=fv(n,e);if(!t)return e;let i=Wg(t,n);return Cr(i,i.next),Cr(t,t.next)}function fv(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Bo(n,t))return t;do{if(Bo(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Hg(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);cc(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&dv(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function dv(n,e){return Bt(n.prev,n,e.prev)<0&&Bt(e.next,n,n.next)<0}function pv(n,e,t,i){let s=n;do s.z===0&&(s.z=nd(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,mv(s)}function mv(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function nd(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function gv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Hg(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Da(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Hg(n,e,t,i,s,r,o,a)}function xv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!_v(n,e)&&(cc(n,e)&&cc(e,n)&&yv(n,e)&&(Bt(n.prev,n,e.prev)||Bt(n,e.prev,e))||Bo(n,e)&&Bt(n.prev,n,n.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Bo(n,e){return n.x===e.x&&n.y===e.y}function Gg(n,e,t,i){let s=Ol(Bt(n,e,t)),r=Ol(Bt(n,e,i)),o=Ol(Bt(t,i,n)),a=Ol(Bt(t,i,e));return!!(s!==r&&o!==a||s===0&&Fl(n,t,e)||r===0&&Fl(n,i,e)||o===0&&Fl(t,n,i)||a===0&&Fl(t,e,i))}function Fl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ol(n){return n>0?1:n<0?-1:0}function _v(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Gg(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function cc(n,e){return Bt(n.prev,n,n.next)<0?Bt(n,e,n.next)>=0&&Bt(n,n.prev,e)>=0:Bt(n,e,n.prev)<0||Bt(n,n.next,e)<0}function yv(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Wg(n,e){let t=id(n.i,n.x,n.y),i=id(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Gm(n,e,t,i){let s=id(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function lc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function id(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vv(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var sd=class{static triangulate(e,t,i=2){return sv(e,t,i)}},gr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Wm(e),Xm(i,e);let o=e.length;t.forEach(Wm);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Xm(i,t[c]);let a=sd.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Wm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Xm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ko=class n extends Dt{constructor(e=new Ar([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Mv,b,_=!1,E,C,w,R;p&&(b=p.getSpacedPoints(u),_=!0,f=!1,E=p.computeFrenetFrames(u,!1),C=new L,w=new L,R=new L),f||(x=0,d=0,m=0,g=0);let v=a.extractPoints(l),M=v.shape,P=v.holes;if(!gr.isClockWise(M)){M=M.reverse();for(let Q=0,H=P.length;Q<H;Q++){let $=P[Q];gr.isClockWise($)&&(P[Q]=$.reverse())}}function W(Q){let $=10000000000000001e-36,te=Q[0];for(let Z=1;Z<=Q.length;Z++){let se=Z%Q.length,me=Q[se],ze=me.x-te.x,He=me.y-te.y,A=ze*ze+He*He,y=Math.max(Math.abs(me.x),Math.abs(me.y),Math.abs(te.x),Math.abs(te.y)),G=$*y*y;if(A<=G){Q.splice(se,1),Z--;continue}te=me}}W(M),P.forEach(W);let D=P.length,V=M;for(let Q=0;Q<D;Q++){let H=P[Q];M=M.concat(H)}function F(Q,H,$){return H||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(H,$)}let ne=M.length;function q(Q,H,$){let te,Z,se,me=Q.x-H.x,ze=Q.y-H.y,He=$.x-Q.x,A=$.y-Q.y,y=me*me+ze*ze,G=me*A-ze*He;if(Math.abs(G)>Number.EPSILON){let ee=Math.sqrt(y),ce=Math.sqrt(He*He+A*A),ie=H.x-ze/ee,Ne=H.y+me/ee,_e=$.x-A/ce,Pe=$.y+He/ce,Le=((_e-ie)*A-(Pe-Ne)*He)/(me*A-ze*He);te=ie+me*Le-Q.x,Z=Ne+ze*Le-Q.y;let he=te*te+Z*Z;if(he<=2)return new de(te,Z);se=Math.sqrt(he/2)}else{let ee=!1;me>Number.EPSILON?He>Number.EPSILON&&(ee=!0):me<-Number.EPSILON?He<-Number.EPSILON&&(ee=!0):Math.sign(ze)===Math.sign(A)&&(ee=!0),ee?(te=-ze,Z=me,se=Math.sqrt(y)):(te=me,Z=ze,se=Math.sqrt(y/2))}return new de(te/se,Z/se)}let ue=[];for(let Q=0,H=V.length,$=H-1,te=Q+1;Q<H;Q++,$++,te++)$===H&&($=0),te===H&&(te=0),ue[Q]=q(V[Q],V[$],V[te]);let ae=[],ve,Be=ue.concat();for(let Q=0,H=D;Q<H;Q++){let $=P[Q];ve=[];for(let te=0,Z=$.length,se=Z-1,me=te+1;te<Z;te++,se++,me++)se===Z&&(se=0),me===Z&&(me=0),ve[te]=q($[te],$[se],$[me]);ae.push(ve),Be=Be.concat(ve)}let Ie;if(x===0)Ie=gr.triangulateShape(V,P);else{let Q=[],H=[];for(let $=0;$<x;$++){let te=$/x,Z=d*Math.cos(te*Math.PI/2),se=m*Math.sin(te*Math.PI/2)+g;for(let me=0,ze=V.length;me<ze;me++){let He=F(V[me],ue[me],se);re(He.x,He.y,-Z),te===0&&Q.push(He)}for(let me=0,ze=D;me<ze;me++){let He=P[me];ve=ae[me];let A=[];for(let y=0,G=He.length;y<G;y++){let ee=F(He[y],ve[y],se);re(ee.x,ee.y,-Z),te===0&&A.push(ee)}te===0&&H.push(A)}}Ie=gr.triangulateShape(Q,H)}let Je=Ie.length,X=m+g;for(let Q=0;Q<ne;Q++){let H=f?F(M[Q],Be[Q],X):M[Q];_?(w.copy(E.normals[0]).multiplyScalar(H.x),C.copy(E.binormals[0]).multiplyScalar(H.y),R.copy(b[0]).add(w).add(C),re(R.x,R.y,R.z)):re(H.x,H.y,0)}for(let Q=1;Q<=u;Q++)for(let H=0;H<ne;H++){let $=f?F(M[H],Be[H],X):M[H];_?(w.copy(E.normals[Q]).multiplyScalar($.x),C.copy(E.binormals[Q]).multiplyScalar($.y),R.copy(b[Q]).add(w).add(C),re(R.x,R.y,R.z)):re($.x,$.y,h/u*Q)}for(let Q=x-1;Q>=0;Q--){let H=Q/x,$=d*Math.cos(H*Math.PI/2),te=m*Math.sin(H*Math.PI/2)+g;for(let Z=0,se=V.length;Z<se;Z++){let me=F(V[Z],ue[Z],te);re(me.x,me.y,h+$)}for(let Z=0,se=P.length;Z<se;Z++){let me=P[Z];ve=ae[Z];for(let ze=0,He=me.length;ze<He;ze++){let A=F(me[ze],ve[ze],te);_?re(A.x,A.y+b[u-1].y,b[u-1].x+$):re(A.x,A.y,h+$)}}}k(),j();function k(){let Q=s.length/3;if(f){let H=0,$=ne*H;for(let te=0;te<Je;te++){let Z=Ie[te];le(Z[2]+$,Z[1]+$,Z[0]+$)}H=u+x*2,$=ne*H;for(let te=0;te<Je;te++){let Z=Ie[te];le(Z[0]+$,Z[1]+$,Z[2]+$)}}else{for(let H=0;H<Je;H++){let $=Ie[H];le($[2],$[1],$[0])}for(let H=0;H<Je;H++){let $=Ie[H];le($[0]+ne*u,$[1]+ne*u,$[2]+ne*u)}}i.addGroup(Q,s.length/3-Q,0)}function j(){let Q=s.length/3,H=0;Y(V,H),H+=V.length;for(let $=0,te=P.length;$<te;$++){let Z=P[$];Y(Z,H),H+=Z.length}i.addGroup(Q,s.length/3-Q,1)}function Y(Q,H){let $=Q.length;for(;--$>=0;){let te=$,Z=$-1;Z<0&&(Z=Q.length-1);for(let se=0,me=u+x*2;se<me;se++){let ze=ne*se,He=ne*(se+1),A=H+te+ze,y=H+Z+ze,G=H+Z+He,ee=H+te+He;xe(A,y,G,ee)}}}function re(Q,H,$){c.push(Q),c.push(H),c.push($)}function le(Q,H,$){Ee(Q),Ee(H),Ee($);let te=s.length/3,Z=S.generateTopUV(i,s,te-3,te-2,te-1);I(Z[0]),I(Z[1]),I(Z[2])}function xe(Q,H,$,te){Ee(Q),Ee(H),Ee(te),Ee(H),Ee($),Ee(te);let Z=s.length/3,se=S.generateSideWallUV(i,s,Z-6,Z-3,Z-2,Z-1);I(se[0]),I(se[1]),I(se[3]),I(se[1]),I(se[2]),I(se[3])}function Ee(Q){s.push(c[Q*3+0]),s.push(c[Q*3+1]),s.push(c[Q*3+2])}function I(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return bv(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new td[s.type]().fromJSON(s)),new n(i,e.options)}},Mv={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new de(r,o),new de(a,c),new de(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],g=e[r*3],x=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new de(o,1-c),new de(l,1-h),new de(f,1-m),new de(g,1-p)]:[new de(a,1-c),new de(u,1-h),new de(d,1-m),new de(x,1-p)]}};function bv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var zo=class n extends Dt{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=et(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new L,f=new de,d=new L,m=new L,g=new L,x=0,p=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:x=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,d.x=p*1,d.y=-x,d.z=p*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:x=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,d.x=p*1,d.y=-x,d.z=p*0,m.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(m)}for(let S=0;S<=t;S++){let b=i+S*u*s,_=Math.sin(b),E=Math.cos(b);for(let C=0;C<=e.length-1;C++){h.x=e[C].x*_,h.y=e[C].y,h.z=e[C].x*E,o.push(h.x,h.y,h.z),f.x=S/t,f.y=C/(e.length-1),a.push(f.x,f.y);let w=c[3*C+0]*_,R=c[3*C+1],v=c[3*C+0]*E;l.push(w,R,v)}}for(let S=0;S<t;S++)for(let b=0;b<e.length-1;b++){let _=b+S*e.length,E=_,C=_+e.length,w=_+e.length+1,R=_+1;r.push(E,C,R),r.push(w,R,C)}this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("uv",new gt(a,2)),this.setAttribute("normal",new gt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var qn=class n extends Dt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],m=[],g=[],x=[];for(let p=0;p<u;p++){let S=p*f-o;for(let b=0;b<l;b++){let _=b*h-r;m.push(_,-S,0),g.push(0,0,1),x.push(b/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){let b=S+l*p,_=S+l*(p+1),E=S+1+l*(p+1),C=S+1+l*p;d.push(b,_,C),d.push(_,E,C)}this.setIndex(d),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(g,3)),this.setAttribute("uv",new gt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zs=class n extends Dt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new L,f=new L,d=[],m=[],g=[],x=[];for(let p=0;p<=i;p++){let S=[],b=p/i,_=0;p===0&&o===0?_=.5/t:p===i&&c===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let C=E/t;h.x=-e*Math.cos(s+C*r)*Math.sin(o+b*a),h.y=e*Math.cos(o+b*a),h.z=e*Math.sin(s+C*r)*Math.sin(o+b*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),x.push(C+_,1-b),S.push(l++)}u.push(S)}for(let p=0;p<i;p++)for(let S=0;S<t;S++){let b=u[p][S+1],_=u[p][S],E=u[p+1][S],C=u[p+1][S+1];(p!==0||o>0)&&d.push(b,_,C),(p!==i-1||c<Math.PI)&&d.push(_,E,C)}this.setIndex(d),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(g,3)),this.setAttribute("uv",new gt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var uc=class n extends Dt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new L,h=new L,f=new L;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let g=m/s*r,x=d/i*Math.PI*2;h.x=(e+t*Math.cos(x))*Math.cos(g),h.y=(e+t*Math.cos(x))*Math.sin(g),h.z=t*Math.sin(x),a.push(h.x,h.y,h.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let g=(s+1)*d+m-1,x=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,S=(s+1)*d+m;o.push(g,x,S),o.push(x,p,S)}this.setIndex(o),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var $t=class extends Rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Un=class extends $t{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Vo=class extends Rn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=_u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nu=class extends Rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ag,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},iu=class extends Rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Sv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Tv(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function qm(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=n[a+c]}return s}function Xg(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var ys=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},su=class extends ys{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jf,endingEnd:Jf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case jf:r=e,a=2*t-i;break;case $f:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case jf:o=e,c=2*i-t;break;case $f:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),g=m*m,x=g*m,p=-f*x+2*f*g-f*m,S=(1+f)*x+(-1.5-2*f)*g+(-.5+f)*m+1,b=(-1-d)*x+(1.5+d)*g+.5*m,_=d*x-d*g;for(let E=0;E!==a;++E)r[E]=p*o[u+E]+S*o[l+E]+b*o[c+E]+_*o[h+E];return r}},ru=class extends ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},ou=class extends ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bl(t,this.TimeBufferType),this.values=Bl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Bl(e.times,Array),values:Bl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ru(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new su(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case yr:t=this.InterpolantFactoryMethodDiscrete;break;case vr:t=this.InterpolantFactoryMethodLinear;break;case kl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return vr;case this.InterpolantFactoryMethodSmooth:return kl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Sv(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===kl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,f=h-i,d=h+i;for(let m=0;m!==i;++m){let g=t[h+m];if(g!==t[f+m]||g!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=vr;var vs=class extends Fn{constructor(e,t,i){super(e,t,i)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=yr;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends Fn{constructor(e,t,i,s){super(e,t,i,s)}};hc.prototype.ValueTypeName="color";var Xi=class extends Fn{constructor(e,t,i,s){super(e,t,i,s)}};Xi.prototype.ValueTypeName="number";var au=class extends ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Mt.slerpFlat(r,0,o,l-a,o,l,c);return r}},qi=class extends Fn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new au(this.times,this.values,this.getValueSize(),e)}};qi.prototype.ValueTypeName="quaternion";qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Fn{constructor(e,t,i){super(e,t,i)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=yr;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Fn{constructor(e,t,i,s){super(e,t,i,s)}};Yi.prototype.ValueTypeName="vector";var fc=class{constructor(e="",t=-1,i=[],s=Eg){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=si(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(Ev(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(Fn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=Tv(c);c=qm(c,1,u),l=qm(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Xi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,f,d,m,g){if(d.length!==0){let x=[],p=[];Xg(d,x,p,m),x.length!==0&&g.push(new h(f,x,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let g=0;g<f[m].morphTargets.length;g++)d[f[m].morphTargets[g]]=-1;for(let g in d){let x=[],p=[];for(let S=0;S!==f[m].morphTargets.length;++S){let b=f[m];x.push(b.time),p.push(b.morphTarget===g?1:0)}s.push(new Xi(".morphTargetInfluence["+g+"]",x,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";i(Yi,d+".position",f,"pos",s),i(qi,d+".quaternion",f,"rot",s),i(Yi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function wv(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Xi;case"vector":case"vector2":case"vector3":case"vector4":return Yi;case"color":return hc;case"quaternion":return qi;case"bool":case"boolean":return vs;case"string":return Ms}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Ev(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=wv(n.type);if(n.times===void 0){let t=[],i=[];Xg(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var Vi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},cu=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Zo=new cu,Ki=class{constructor(e){this.manager=e!==void 0?e:Zo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var ps={},rd=class extends Error{constructor(e,t){super(e),this.response=t}},Ho=class extends Ki{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Vi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ps[e]!==void 0){ps[e].push({onLoad:t,onProgress:i,onError:s});return}ps[e]=[],ps[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=ps[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,g=0,x=new ReadableStream({start(p){S();function S(){h.read().then(({done:b,value:_})=>{if(b)p.close();else{g+=_.byteLength;let E=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:d});for(let C=0,w=u.length;C<w;C++){let R=u[C];R.onProgress&&R.onProgress(E)}p.enqueue(_),S()}},b=>{p.error(b)})}}});return new Response(x)}else throw new rd(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{Vi.add(`file:${e}`,l);let u=ps[e];delete ps[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=ps[e];if(u===void 0)throw this.manager.itemError(e),l;delete ps[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var bo=new WeakMap,lu=class extends Ki{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Vi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=bo.get(o);h===void 0&&(h=[],bo.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Ao("img");function c(){u(),t&&t(this);let h=bo.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}bo.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Vi.remove(`image:${e}`);let f=bo.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(h)}bo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Vi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Rr=class extends Ki{constructor(e){super(e)}load(e,t,i,s){let r=new qt,o=new lu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Ir=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},dc=class extends Ir{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},qf=new Ze,Ym=new L,Km=new L,pc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Uo,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Ym.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ym),Km.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Km),t.updateMatrixWorld(),qf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(qf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},od=class extends pc{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Mr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},mc=class extends Ir{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new od}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Zm=new Ze,La=new L,Yf=new L,ad=class extends pc{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),La.setFromMatrixPosition(e.matrixWorld),i.position.copy(La),Yf.copy(i.position),Yf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Yf),i.updateMatrixWorld(),s.makeTranslation(-La.x,-La.y,-La.z),Zm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zm,i.coordinateSystem,i.reversedDepth)}},gc=class extends Ir{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ad}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},bs=class extends Wa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cd=class extends pc{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends Ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new cd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ss=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Kf=new WeakMap,xc=class extends Ki{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Vi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Kf.has(o)===!0)s&&s(Kf.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Vi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Kf.set(c,l),Vi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Vi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var uu=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Rd="\\[\\]\\.:\\/",Av=new RegExp("["+Rd+"]","g"),Id="[^"+Rd+"]",Cv="[^"+Rd.replace("\\.","")+"]",Rv=/((?:WC+[\/:])*)/.source.replace("WC",Id),Iv=/(WCOD+)?/.source.replace("WCOD",Cv),Pv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Id),Lv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Id),Dv=new RegExp("^"+Rv+Iv+Pv+Lv+"$"),Nv=["material","materials","bones","map"],ld=class{constructor(e,t,i){let s=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Av,"")}static parseTrackName(e){let t=Dv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Nv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=ld;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xw=new Float32Array(1);function Pd(n,e,t,i){let s=Uv(i);switch(t){case _d:return n*e;case wu:return n*e/s.components*s.byteLength;case Eu:return n*e/s.components*s.byteLength;case vd:return n*e*2/s.components*s.byteLength;case Au:return n*e*2/s.components*s.byteLength;case yd:return n*e*3/s.components*s.byteLength;case In:return n*e*4/s.components*s.byteLength;case Cu:return n*e*4/s.components*s.byteLength;case Mc:case bc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sc:case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Iu:case Lu:return Math.max(n,16)*Math.max(e,8)/4;case Ru:case Pu:return Math.max(n,8)*Math.max(e,8)/2;case Du:case Nu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Uu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ou:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Bu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ku:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case zu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Vu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Hu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Gu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Wu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Xu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case qu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Yu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ku:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Zu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ju:case ju:case $u:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Qu:case eh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case th:case nh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Uv(n){switch(n){case Si:case pd:return{byteLength:1,components:1};case Xo:case md:case $s:return{byteLength:2,components:1};case Su:case Tu:return{byteLength:2,components:4};case js:case bu:case ri:return{byteLength:4,components:1};case gd:case xd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function m1(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Ov(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],g=h[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let g=h[d];n.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Bv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kv=`#ifdef USE_ALPHAHASH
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
#endif`,zv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wv=`#ifdef USE_AOMAP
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
#endif`,Xv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qv=`#ifdef USE_BATCHING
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
#endif`,Yv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jv=`#ifdef USE_IRIDESCENCE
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
#endif`,$v=`#ifdef USE_BUMPMAP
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
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,oM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,aM=`#define PI 3.141592653589793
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
} // validated`,cM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lM=`vec3 transformedNormal = objectNormal;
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
#endif`,uM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pM="gl_FragColor = linearToOutputTexel( gl_FragColor );",mM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gM=`#ifdef USE_ENVMAP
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
#endif`,xM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_M=`#ifdef USE_ENVMAP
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
#endif`,yM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vM=`#ifdef USE_ENVMAP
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
#endif`,MM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,SM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,TM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wM=`#ifdef USE_GRADIENTMAP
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
}`,EM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,AM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,CM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,RM=`uniform bool receiveShadow;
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
#endif`,IM=`#ifdef USE_ENVMAP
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
#endif`,PM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,LM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,DM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,NM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,UM=`PhysicalMaterial material;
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
#endif`,FM=`struct PhysicalMaterial {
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
}`,OM=`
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
#endif`,BM=`#if defined( RE_IndirectDiffuse )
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
#endif`,kM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,VM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,WM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,XM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,YM=`#if defined( USE_POINTS_UV )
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
#endif`,KM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ZM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,JM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$M=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,QM=`#ifdef USE_MORPHTARGETS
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
#endif`,eb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ib=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ob=`#ifdef USE_NORMALMAP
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
#endif`,ab=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ub=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,db=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_b=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bb=`float getShadowMask() {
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
}`,Sb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tb=`#ifdef USE_SKINNING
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
#endif`,wb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Eb=`#ifdef USE_SKINNING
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
#endif`,Ab=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ib=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pb=`#ifdef USE_TRANSMISSION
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
#endif`,Lb=`#ifdef USE_TRANSMISSION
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
#endif`,Db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ob=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bb=`uniform sampler2D t2D;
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
}`,kb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gb=`#include <common>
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
}`,Wb=`#if DEPTH_PACKING == 3200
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
}`,Xb=`#define DISTANCE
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
}`,qb=`#define DISTANCE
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
}`,Yb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zb=`uniform float scale;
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
}`,Jb=`uniform vec3 diffuse;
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
}`,jb=`#include <common>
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
}`,$b=`uniform vec3 diffuse;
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
}`,Qb=`#define LAMBERT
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
}`,eS=`#define LAMBERT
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
}`,tS=`#define MATCAP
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
}`,nS=`#define MATCAP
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
}`,iS=`#define NORMAL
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
}`,sS=`#define NORMAL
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
}`,rS=`#define PHONG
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
}`,oS=`#define PHONG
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
}`,aS=`#define STANDARD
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
}`,cS=`#define STANDARD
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
}`,lS=`#define TOON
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
}`,uS=`#define TOON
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
}`,hS=`uniform float size;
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
}`,fS=`uniform vec3 diffuse;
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
}`,dS=`#include <common>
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
}`,pS=`uniform vec3 color;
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
}`,mS=`uniform float rotation;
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
}`,gS=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Bv,alphahash_pars_fragment:kv,alphamap_fragment:zv,alphamap_pars_fragment:Vv,alphatest_fragment:Hv,alphatest_pars_fragment:Gv,aomap_fragment:Wv,aomap_pars_fragment:Xv,batching_pars_vertex:qv,batching_vertex:Yv,begin_vertex:Kv,beginnormal_vertex:Zv,bsdfs:Jv,iridescence_fragment:jv,bumpmap_pars_fragment:$v,clipping_planes_fragment:Qv,clipping_planes_pars_fragment:eM,clipping_planes_pars_vertex:tM,clipping_planes_vertex:nM,color_fragment:iM,color_pars_fragment:sM,color_pars_vertex:rM,color_vertex:oM,common:aM,cube_uv_reflection_fragment:cM,defaultnormal_vertex:lM,displacementmap_pars_vertex:uM,displacementmap_vertex:hM,emissivemap_fragment:fM,emissivemap_pars_fragment:dM,colorspace_fragment:pM,colorspace_pars_fragment:mM,envmap_fragment:gM,envmap_common_pars_fragment:xM,envmap_pars_fragment:_M,envmap_pars_vertex:yM,envmap_physical_pars_fragment:IM,envmap_vertex:vM,fog_vertex:MM,fog_pars_vertex:bM,fog_fragment:SM,fog_pars_fragment:TM,gradientmap_pars_fragment:wM,lightmap_pars_fragment:EM,lights_lambert_fragment:AM,lights_lambert_pars_fragment:CM,lights_pars_begin:RM,lights_toon_fragment:PM,lights_toon_pars_fragment:LM,lights_phong_fragment:DM,lights_phong_pars_fragment:NM,lights_physical_fragment:UM,lights_physical_pars_fragment:FM,lights_fragment_begin:OM,lights_fragment_maps:BM,lights_fragment_end:kM,logdepthbuf_fragment:zM,logdepthbuf_pars_fragment:VM,logdepthbuf_pars_vertex:HM,logdepthbuf_vertex:GM,map_fragment:WM,map_pars_fragment:XM,map_particle_fragment:qM,map_particle_pars_fragment:YM,metalnessmap_fragment:KM,metalnessmap_pars_fragment:ZM,morphinstance_vertex:JM,morphcolor_vertex:jM,morphnormal_vertex:$M,morphtarget_pars_vertex:QM,morphtarget_vertex:eb,normal_fragment_begin:tb,normal_fragment_maps:nb,normal_pars_fragment:ib,normal_pars_vertex:sb,normal_vertex:rb,normalmap_pars_fragment:ob,clearcoat_normal_fragment_begin:ab,clearcoat_normal_fragment_maps:cb,clearcoat_pars_fragment:lb,iridescence_pars_fragment:ub,opaque_fragment:hb,packing:fb,premultiplied_alpha_fragment:db,project_vertex:pb,dithering_fragment:mb,dithering_pars_fragment:gb,roughnessmap_fragment:xb,roughnessmap_pars_fragment:_b,shadowmap_pars_fragment:yb,shadowmap_pars_vertex:vb,shadowmap_vertex:Mb,shadowmask_pars_fragment:bb,skinbase_vertex:Sb,skinning_pars_vertex:Tb,skinning_vertex:wb,skinnormal_vertex:Eb,specularmap_fragment:Ab,specularmap_pars_fragment:Cb,tonemapping_fragment:Rb,tonemapping_pars_fragment:Ib,transmission_fragment:Pb,transmission_pars_fragment:Lb,uv_pars_fragment:Db,uv_pars_vertex:Nb,uv_vertex:Ub,worldpos_vertex:Fb,background_vert:Ob,background_frag:Bb,backgroundCube_vert:kb,backgroundCube_frag:zb,cube_vert:Vb,cube_frag:Hb,depth_vert:Gb,depth_frag:Wb,distanceRGBA_vert:Xb,distanceRGBA_frag:qb,equirect_vert:Yb,equirect_frag:Kb,linedashed_vert:Zb,linedashed_frag:Jb,meshbasic_vert:jb,meshbasic_frag:$b,meshlambert_vert:Qb,meshlambert_frag:eS,meshmatcap_vert:tS,meshmatcap_frag:nS,meshnormal_vert:iS,meshnormal_frag:sS,meshphong_vert:rS,meshphong_frag:oS,meshphysical_vert:aS,meshphysical_frag:cS,meshtoon_vert:lS,meshtoon_frag:uS,points_vert:hS,points_frag:fS,shadow_vert:dS,shadow_frag:pS,sprite_vert:mS,sprite_frag:gS},be={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Ji={basic:{uniforms:_n([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:_n([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ke(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:_n([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:_n([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:_n([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new ke(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:_n([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:_n([be.points,be.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:_n([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:_n([be.common,be.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:_n([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:_n([be.sprite,be.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:_n([be.common,be.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:_n([be.lights,be.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Ji.physical={uniforms:_n([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var sh={r:0,b:0,g:0},Ur=new rn,xS=new Ze;function _S(n,e,t,i,s,r,o){let a=new ke(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function m(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function g(b){let _=!1,E=m(b);E===null?p(a,c):E&&E.isColor&&(p(E,1),_=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(b,_){let E=m(_);E&&(E.isCubeTexture||E.mapping===vc)?(u===void 0&&(u=new pt(new Kt(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Nr(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ur.copy(_.backgroundRotation),Ur.x*=-1,Ur.y*=-1,Ur.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ur.y*=-1,Ur.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(xS.makeRotationFromEuler(Ur)),u.material.toneMapped=ct.getTransfer(E.colorSpace)!==yt,(h!==E||f!==E.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new pt(new qn(2,2),new xn({name:"BackgroundMaterial",uniforms:Nr(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ct.getTransfer(E.colorSpace)!==yt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,_){b.getRGB(sh,Ad(n)),i.buffers.color.setClear(sh.r,sh.g,sh.b,_,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:g,addToRenderList:x,dispose:S}}function yS(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,P,O,W,D){let V=!1,F=h(W,O,P);r!==F&&(r=F,l(r.object)),V=d(M,W,O,D),V&&m(M,W,O,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(M,P,O,W),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function h(M,P,O){let W=O.wireframe===!0,D=i[M.id];D===void 0&&(D={},i[M.id]=D);let V=D[P.id];V===void 0&&(V={},D[P.id]=V);let F=V[W];return F===void 0&&(F=f(c()),V[W]=F),F}function f(M){let P=[],O=[],W=[];for(let D=0;D<t;D++)P[D]=0,O[D]=0,W[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:W,object:M,attributes:{},index:null}}function d(M,P,O,W){let D=r.attributes,V=P.attributes,F=0,ne=O.getAttributes();for(let q in ne)if(ne[q].location>=0){let ae=D[q],ve=V[q];if(ve===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(ve=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(ve=M.instanceColor)),ae===void 0||ae.attribute!==ve||ve&&ae.data!==ve.data)return!0;F++}return r.attributesNum!==F||r.index!==W}function m(M,P,O,W){let D={},V=P.attributes,F=0,ne=O.getAttributes();for(let q in ne)if(ne[q].location>=0){let ae=V[q];ae===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(ae=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(ae=M.instanceColor));let ve={};ve.attribute=ae,ae&&ae.data&&(ve.data=ae.data),D[q]=ve,F++}r.attributes=D,r.attributesNum=F,r.index=W}function g(){let M=r.newAttributes;for(let P=0,O=M.length;P<O;P++)M[P]=0}function x(M){p(M,0)}function p(M,P){let O=r.newAttributes,W=r.enabledAttributes,D=r.attributeDivisors;O[M]=1,W[M]===0&&(n.enableVertexAttribArray(M),W[M]=1),D[M]!==P&&(n.vertexAttribDivisor(M,P),D[M]=P)}function S(){let M=r.newAttributes,P=r.enabledAttributes;for(let O=0,W=P.length;O<W;O++)P[O]!==M[O]&&(n.disableVertexAttribArray(O),P[O]=0)}function b(M,P,O,W,D,V,F){F===!0?n.vertexAttribIPointer(M,P,O,D,V):n.vertexAttribPointer(M,P,O,W,D,V)}function _(M,P,O,W){g();let D=W.attributes,V=O.getAttributes(),F=P.defaultAttributeValues;for(let ne in V){let q=V[ne];if(q.location>=0){let ue=D[ne];if(ue===void 0&&(ne==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),ne==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor)),ue!==void 0){let ae=ue.normalized,ve=ue.itemSize,Be=e.get(ue);if(Be===void 0)continue;let Ie=Be.buffer,Je=Be.type,X=Be.bytesPerElement,k=Je===n.INT||Je===n.UNSIGNED_INT||ue.gpuType===bu;if(ue.isInterleavedBufferAttribute){let j=ue.data,Y=j.stride,re=ue.offset;if(j.isInstancedInterleavedBuffer){for(let le=0;le<q.locationSize;le++)p(q.location+le,j.meshPerAttribute);M.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let le=0;le<q.locationSize;le++)x(q.location+le);n.bindBuffer(n.ARRAY_BUFFER,Ie);for(let le=0;le<q.locationSize;le++)b(q.location+le,ve/q.locationSize,Je,ae,Y*X,(re+ve/q.locationSize*le)*X,k)}else{if(ue.isInstancedBufferAttribute){for(let j=0;j<q.locationSize;j++)p(q.location+j,ue.meshPerAttribute);M.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let j=0;j<q.locationSize;j++)x(q.location+j);n.bindBuffer(n.ARRAY_BUFFER,Ie);for(let j=0;j<q.locationSize;j++)b(q.location+j,ve/q.locationSize,Je,ae,ve*X,ve/q.locationSize*j*X,k)}}else if(F!==void 0){let ae=F[ne];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(q.location,ae);break;case 3:n.vertexAttrib3fv(q.location,ae);break;case 4:n.vertexAttrib4fv(q.location,ae);break;default:n.vertexAttrib1fv(q.location,ae)}}}}S()}function E(){R();for(let M in i){let P=i[M];for(let O in P){let W=P[O];for(let D in W)u(W[D].object),delete W[D];delete P[O]}delete i[M]}}function C(M){if(i[M.id]===void 0)return;let P=i[M.id];for(let O in P){let W=P[O];for(let D in W)u(W[D].object),delete W[D];delete P[O]}delete i[M.id]}function w(M){for(let P in i){let O=i[P];if(O[M.id]===void 0)continue;let W=O[M.id];for(let D in W)u(W[D].object),delete W[D];delete O[M.id]}}function R(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:v,dispose:E,releaseStatesOfGeometry:C,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:x,disableUnusedAttributes:S}}function vS(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,i,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g]*f[g];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function MS(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==In&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let R=w===$s&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Si&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ri&&!R)}function c(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:E,maxSamples:C}}function bS(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ki,a=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,g=h.clipIntersection,x=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!x)r?u(null):l();else{let S=r?0:i,b=S*4,_=p.clippingState||null;c.value=_,_=u(m,f,b,d);for(let E=0;E!==b;++E)_[E]=t[E];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,m){let g=h!==null?h.length:0,x=null;if(g!==0){if(x=c.value,m!==!0||x===null){let p=d+g*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<p)&&(x=new Float32Array(p));for(let b=0,_=d;b!==g;++b,_+=4)o.copy(h[b]).applyMatrix4(S,a),o.normal.toArray(x,_),x[_+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,x}}function SS(n){let e=new WeakMap;function t(o,a){return a===Go?o.mapping=Pr:a===vu&&(o.mapping=Lr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Go||a===vu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Yl(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var jo=4,qg=[.125,.215,.35,.446,.526,.582],Br=20,Ld=new bs,Yg=new ke,Dd=null,Nd=0,Ud=0,Fd=!1,Or=(1+Math.sqrt(5))/2,Jo=1/Or,Kg=[new L(-Or,Jo,0),new L(Or,Jo,0),new L(-Jo,0,Or),new L(Jo,0,Or),new L(0,Or,-Jo),new L(0,Or,Jo),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],TS=new L,ah=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=TS}=r;Dd=this._renderer.getRenderTarget(),Nd=this._renderer.getActiveCubeFace(),Ud=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dd,Nd,Ud),this._renderer.xr.enabled=Fd,e.scissorTest=!1,rh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Pr||e.mapping===Lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dd=this._renderer.getRenderTarget(),Nd=this._renderer.getActiveCubeFace(),Ud=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:un,minFilter:un,generateMipmaps:!1,type:$s,format:In,colorSpace:hn,depthBuffer:!1},s=Zg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zg(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wS(r)),this._blurMaterial=ES(r,e,t)}return s}_compileMaterial(e){let t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,Ld)}_sceneToCubeUV(e,t,i,s,r){let c=new Xt(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Yg),h.toneMapping=ws,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let g=new Yt({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),x=new pt(new Kt,g),p=!1,S=e.background;S?S.isColor&&(g.color.copy(S),e.background=null,p=!0):(g.color.copy(Yg),p=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[b],r.y,r.z)):_===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[b]));let E=this._cubeSize;rh(s,_*E,b>2?E:0,E,E),h.setRenderTarget(s),p&&h.render(x,c),h.render(e,c)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=S}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Pr||e.mapping===Lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;rh(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Ld)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Kg[(s-r-1)%Kg.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new pt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Br-1),g=r/m,x=isFinite(r)?1+Math.floor(u*g):Br;x>Br&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Br}`);let p=[],S=0;for(let w=0;w<Br;++w){let R=w/g,v=Math.exp(-R*R/2);p.push(v),w===0?S+=v:w<x&&(S+=2*v)}for(let w=0;w<p.length;w++)p[w]=p[w]/S;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=m,f.mipInt.value=b-i;let _=this._sizeLods[s],E=3*_*(s>b-jo?s-b+jo:0),C=4*(this._cubeSize-_);rh(t,E,C,3*_,2*_),c.setRenderTarget(t),c.render(h,Ld)}};function wS(n){let e=[],t=[],i=[],s=n,r=n-jo+1+qg.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-jo?c=qg[o-n+jo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,g=3,x=2,p=1,S=new Float32Array(g*m*d),b=new Float32Array(x*m*d),_=new Float32Array(p*m*d);for(let C=0;C<d;C++){let w=C%3*2/3-1,R=C>2?0:-1,v=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];S.set(v,g*m*C),b.set(f,x*m*C);let M=[C,C,C,C,C,C];_.set(M,p*m*C)}let E=new Dt;E.setAttribute("position",new lt(S,g)),E.setAttribute("uv",new lt(b,x)),E.setAttribute("faceIndex",new lt(_,p)),e.push(E),s>jo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Zg(n,e,t){let i=new Gi(n,e,t);return i.texture.mapping=vc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function rh(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function ES(n,e,t){let i=new Float32Array(Br),s=new L(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:Br,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qd(),fragmentShader:`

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
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function Jg(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qd(),fragmentShader:`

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
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function jg(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function qd(){return`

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
	`}function AS(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Go||c===vu,u=c===Pr||c===Lr;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new ah(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new ah(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function CS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Co("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function RS(n,e,t,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,m=h.attributes.position,g=0;if(d!==null){let S=d.array;g=d.version;for(let b=0,_=S.length;b<_;b+=3){let E=S[b+0],C=S[b+1],w=S[b+2];f.push(E,C,C,w,w,E)}}else if(m!==void 0){let S=m.array;g=m.version;for(let b=0,_=S.length/3-1;b<_;b+=3){let E=b+0,C=b+1,w=b+2;f.push(E,C,C,w,w,E)}}else return;let x=new(Ed(f)?Ga:Ha)(f,1);x.version=g;let p=r.get(h);p&&e.remove(p),r.set(h,x)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function IS(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function l(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),t.update(d,i,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];t.update(x,i,1)}function h(f,d,m,g){if(m===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,g,0,m);let p=0;for(let S=0;S<m;S++)p+=d[S]*g[S];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function PS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function LS(n,e,t){let i=new WeakMap,s=new ft;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let v=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),g===!0&&(b=3);let _=a.attributes.position.count*b,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let C=new Float32Array(_*E*4*h),w=new ka(C,_,E,h);w.type=ri,w.needsUpdate=!0;let R=b*4;for(let M=0;M<h;M++){let P=x[M],O=p[M],W=S[M],D=_*E*4*M;for(let V=0;V<P.count;V++){let F=V*R;d===!0&&(s.fromBufferAttribute(P,V),C[D+F+0]=s.x,C[D+F+1]=s.y,C[D+F+2]=s.z,C[D+F+3]=0),m===!0&&(s.fromBufferAttribute(O,V),C[D+F+4]=s.x,C[D+F+5]=s.y,C[D+F+6]=s.z,C[D+F+7]=0),g===!0&&(s.fromBufferAttribute(W,V),C[D+F+8]=s.x,C[D+F+9]=s.y,C[D+F+10]=s.z,C[D+F+11]=W.itemSize===4?s.w:1)}}f={count:h,texture:w,size:new de(_,E)},i.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function DS(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var g1=new qt,$g=new Qa(1,1),x1=new ka,_1=new Xl,y1=new Xa,Qg=[],e1=[],t1=new Float32Array(16),n1=new Float32Array(9),i1=new Float32Array(4);function Qo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Qg[s];if(r===void 0&&(r=new Float32Array(s),Qg[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function lh(n,e){let t=e1[e];t===void 0&&(t=new Int32Array(e),e1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function NS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function US(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function FS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function OS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function BS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;i1.set(i),n.uniformMatrix2fv(this.addr,!1,i1),en(t,i)}}function kS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;n1.set(i),n.uniformMatrix3fv(this.addr,!1,n1),en(t,i)}}function zS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;t1.set(i),n.uniformMatrix4fv(this.addr,!1,t1),en(t,i)}}function VS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function HS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function GS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function WS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function XS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function qS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function YS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function KS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function ZS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?($g.compareFunction=bd,r=$g):r=g1,t.setTexture2D(e||r,s)}function JS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||_1,s)}function jS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||y1,s)}function $S(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||x1,s)}function QS(n){switch(n){case 5126:return NS;case 35664:return US;case 35665:return FS;case 35666:return OS;case 35674:return BS;case 35675:return kS;case 35676:return zS;case 5124:case 35670:return VS;case 35667:case 35671:return HS;case 35668:case 35672:return GS;case 35669:case 35673:return WS;case 5125:return XS;case 36294:return qS;case 36295:return YS;case 36296:return KS;case 35678:case 36198:case 36298:case 36306:case 35682:return ZS;case 35679:case 36299:case 36307:return JS;case 35680:case 36300:case 36308:case 36293:return jS;case 36289:case 36303:case 36311:case 36292:return $S}}function eT(n,e){n.uniform1fv(this.addr,e)}function tT(n,e){let t=Qo(e,this.size,2);n.uniform2fv(this.addr,t)}function nT(n,e){let t=Qo(e,this.size,3);n.uniform3fv(this.addr,t)}function iT(n,e){let t=Qo(e,this.size,4);n.uniform4fv(this.addr,t)}function sT(n,e){let t=Qo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function rT(n,e){let t=Qo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function oT(n,e){let t=Qo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function aT(n,e){n.uniform1iv(this.addr,e)}function cT(n,e){n.uniform2iv(this.addr,e)}function lT(n,e){n.uniform3iv(this.addr,e)}function uT(n,e){n.uniform4iv(this.addr,e)}function hT(n,e){n.uniform1uiv(this.addr,e)}function fT(n,e){n.uniform2uiv(this.addr,e)}function dT(n,e){n.uniform3uiv(this.addr,e)}function pT(n,e){n.uniform4uiv(this.addr,e)}function mT(n,e,t){let i=this.cache,s=e.length,r=lh(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||g1,r[o])}function gT(n,e,t){let i=this.cache,s=e.length,r=lh(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||_1,r[o])}function xT(n,e,t){let i=this.cache,s=e.length,r=lh(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||y1,r[o])}function _T(n,e,t){let i=this.cache,s=e.length,r=lh(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||x1,r[o])}function yT(n){switch(n){case 5126:return eT;case 35664:return tT;case 35665:return nT;case 35666:return iT;case 35674:return sT;case 35675:return rT;case 35676:return oT;case 5124:case 35670:return aT;case 35667:case 35671:return cT;case 35668:case 35672:return lT;case 35669:case 35673:return uT;case 5125:return hT;case 36294:return fT;case 36295:return dT;case 36296:return pT;case 35678:case 36198:case 36298:case 36306:case 35682:return mT;case 35679:case 36299:case 36307:return gT;case 35680:case 36300:case 36308:case 36293:return xT;case 36289:case 36303:case 36311:case 36292:return _T}}var Bd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=QS(t.type)}},kd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yT(t.type)}},zd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Od=/(\w+)(\])?(\[|\.)?/g;function s1(n,e){n.seq.push(e),n.map[e.id]=e}function vT(n,e,t){let i=n.name,s=i.length;for(Od.lastIndex=0;;){let r=Od.exec(i),o=Od.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){s1(t,l===void 0?new Bd(a,n,e):new kd(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new zd(a),s1(t,h)),t=h}}}var $o=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);vT(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function r1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var MT=37297,bT=0;function ST(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var o1=new $e;function TT(n){ct._getMatrix(o1,ct.workingColorSpace,n);let e=`mat3( ${o1.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case Oa:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function a1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ST(n.getShaderSource(e),a)}else return r}function wT(n,e){let t=TT(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ET(n,e){let t;switch(e){case yg:t="Linear";break;case vg:t="Reinhard";break;case Mg:t="Cineon";break;case yu:t="ACESFilmic";break;case Sg:t="AgX";break;case Tg:t="Neutral";break;case bg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var oh=new L;function AT(){ct.getLuminanceCoefficients(oh);let n=oh.x.toFixed(4),e=oh.y.toFixed(4),t=oh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function CT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ec).join(`
`)}function RT(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function IT(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ec(n){return n!==""}function c1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function l1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var PT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vd(n){return n.replace(PT,DT)}var LT=new Map;function DT(n,e){let t=tt[e];if(t===void 0){let i=LT.get(e);if(i!==void 0)t=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Vd(t)}var NT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function u1(n){return n.replace(NT,UT)}function UT(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function h1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function FT(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===_c?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===$m?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Zi&&(e="SHADOWMAP_TYPE_VSM"),e}function OT(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Pr:case Lr:e="ENVMAP_TYPE_CUBE";break;case vc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function BT(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Lr:e="ENVMAP_MODE_REFRACTION";break}return e}function kT(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case _u:e="ENVMAP_BLENDING_MULTIPLY";break;case xg:e="ENVMAP_BLENDING_MIX";break;case _g:e="ENVMAP_BLENDING_ADD";break}return e}function zT(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function VT(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=FT(t),l=OT(t),u=BT(t),h=kT(t),f=zT(t),d=CT(t),m=RT(r),g=s.createProgram(),x,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ec).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ec).join(`
`),p.length>0&&(p+=`
`)):(x=[h1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ec).join(`
`),p=[h1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ws?"#define TONE_MAPPING":"",t.toneMapping!==ws?tt.tonemapping_pars_fragment:"",t.toneMapping!==ws?ET("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,wT("linearToOutputTexel",t.outputColorSpace),AT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ec).join(`
`)),o=Vd(o),o=c1(o,t),o=l1(o,t),a=Vd(a),a=c1(a,t),a=l1(a,t),o=u1(o),a=u1(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Td?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=S+x+o,_=S+p+a,E=r1(s,s.VERTEX_SHADER,b),C=r1(s,s.FRAGMENT_SHADER,_);s.attachShader(g,E),s.attachShader(g,C),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(P){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(g)||"",W=s.getShaderInfoLog(E)||"",D=s.getShaderInfoLog(C)||"",V=O.trim(),F=W.trim(),ne=D.trim(),q=!0,ue=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,E,C);else{let ae=a1(s,E,"vertex"),ve=a1(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+ae+`
`+ve)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(F===""||ne==="")&&(ue=!1);ue&&(P.diagnostics={runnable:q,programLog:V,vertexShader:{log:F,prefix:x},fragmentShader:{log:ne,prefix:p}})}s.deleteShader(E),s.deleteShader(C),R=new $o(s,g),v=IT(s,g)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,MT)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bT++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=C,this}var HT=0,Hd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Gd(e),t.set(e,i)),i}},Gd=class{constructor(e){this.id=HT++,this.code=e,this.usedTimes=0}};function GT(n,e,t,i,s,r,o){let a=new za,c=new Hd,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function x(v,M,P,O,W){let D=O.fog,V=W.geometry,F=v.isMeshStandardMaterial?O.environment:null,ne=(v.isMeshStandardMaterial?t:e).get(v.envMap||F),q=ne&&ne.mapping===vc?ne.image.height:null,ue=m[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let ae=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ve=ae!==void 0?ae.length:0,Be=0;V.morphAttributes.position!==void 0&&(Be=1),V.morphAttributes.normal!==void 0&&(Be=2),V.morphAttributes.color!==void 0&&(Be=3);let Ie,Je,X,k;if(ue){let mt=Ji[ue];Ie=mt.vertexShader,Je=mt.fragmentShader}else Ie=v.vertexShader,Je=v.fragmentShader,c.update(v),X=c.getVertexShaderID(v),k=c.getFragmentShaderID(v);let j=n.getRenderTarget(),Y=n.state.buffers.depth.getReversed(),re=W.isInstancedMesh===!0,le=W.isBatchedMesh===!0,xe=!!v.map,Ee=!!v.matcap,I=!!ne,Q=!!v.aoMap,H=!!v.lightMap,$=!!v.bumpMap,te=!!v.normalMap,Z=!!v.displacementMap,se=!!v.emissiveMap,me=!!v.metalnessMap,ze=!!v.roughnessMap,He=v.anisotropy>0,A=v.clearcoat>0,y=v.dispersion>0,G=v.iridescence>0,ee=v.sheen>0,ce=v.transmission>0,ie=He&&!!v.anisotropyMap,Ne=A&&!!v.clearcoatMap,_e=A&&!!v.clearcoatNormalMap,Pe=A&&!!v.clearcoatRoughnessMap,Le=G&&!!v.iridescenceMap,he=G&&!!v.iridescenceThicknessMap,we=ee&&!!v.sheenColorMap,qe=ee&&!!v.sheenRoughnessMap,Ue=!!v.specularMap,Se=!!v.specularColorMap,Qe=!!v.specularIntensityMap,U=ce&&!!v.transmissionMap,ge=ce&&!!v.thicknessMap,Me=!!v.gradientMap,Ce=!!v.alphaMap,fe=v.alphaTest>0,oe=!!v.alphaHash,De=!!v.extensions,je=ws;v.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(je=n.toneMapping);let Rt={shaderID:ue,shaderType:v.type,shaderName:v.name,vertexShader:Ie,fragmentShader:Je,defines:v.defines,customVertexShaderID:X,customFragmentShaderID:k,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:le,batchingColor:le&&W._colorsTexture!==null,instancing:re,instancingColor:re&&W.instanceColor!==null,instancingMorph:re&&W.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:hn,alphaToCoverage:!!v.alphaToCoverage,map:xe,matcap:Ee,envMap:I,envMapMode:I&&ne.mapping,envMapCubeUVHeight:q,aoMap:Q,lightMap:H,bumpMap:$,normalMap:te,displacementMap:f&&Z,emissiveMap:se,normalMapObjectSpace:te&&v.normalMapType===Rg,normalMapTangentSpace:te&&v.normalMapType===ih,metalnessMap:me,roughnessMap:ze,anisotropy:He,anisotropyMap:ie,clearcoat:A,clearcoatMap:Ne,clearcoatNormalMap:_e,clearcoatRoughnessMap:Pe,dispersion:y,iridescence:G,iridescenceMap:Le,iridescenceThicknessMap:he,sheen:ee,sheenColorMap:we,sheenRoughnessMap:qe,specularMap:Ue,specularColorMap:Se,specularIntensityMap:Qe,transmission:ce,transmissionMap:U,thicknessMap:ge,gradientMap:Me,opaque:v.transparent===!1&&v.blending===xr&&v.alphaToCoverage===!1,alphaMap:Ce,alphaTest:fe,alphaHash:oe,combine:v.combine,mapUv:xe&&g(v.map.channel),aoMapUv:Q&&g(v.aoMap.channel),lightMapUv:H&&g(v.lightMap.channel),bumpMapUv:$&&g(v.bumpMap.channel),normalMapUv:te&&g(v.normalMap.channel),displacementMapUv:Z&&g(v.displacementMap.channel),emissiveMapUv:se&&g(v.emissiveMap.channel),metalnessMapUv:me&&g(v.metalnessMap.channel),roughnessMapUv:ze&&g(v.roughnessMap.channel),anisotropyMapUv:ie&&g(v.anisotropyMap.channel),clearcoatMapUv:Ne&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:_e&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:he&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:we&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:qe&&g(v.sheenRoughnessMap.channel),specularMapUv:Ue&&g(v.specularMap.channel),specularColorMapUv:Se&&g(v.specularColorMap.channel),specularIntensityMapUv:Qe&&g(v.specularIntensityMap.channel),transmissionMapUv:U&&g(v.transmissionMap.channel),thicknessMapUv:ge&&g(v.thicknessMap.channel),alphaMapUv:Ce&&g(v.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(te||He),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!V.attributes.uv&&(xe||Ce),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Y,skinning:W.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Be,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:je,decodeVideoTexture:xe&&v.map.isVideoTexture===!0&&ct.getTransfer(v.map.colorSpace)===yt,decodeVideoTextureEmissive:se&&v.emissiveMap.isVideoTexture===!0&&ct.getTransfer(v.emissiveMap.colorSpace)===yt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===on,flipSided:v.side===fn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:De&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&v.extensions.multiDraw===!0||le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function p(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)M.push(P),M.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(S(M,v),b(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function S(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function b(v,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),v.push(a.mask)}function _(v){let M=m[v.type],P;if(M){let O=Ji[M];P=zg.clone(O.uniforms)}else P=v.uniforms;return P}function E(v,M){let P;for(let O=0,W=u.length;O<W;O++){let D=u[O];if(D.cacheKey===M){P=D,++P.usedTimes;break}}return P===void 0&&(P=new VT(n,M,v,r),u.push(P)),P}function C(v){if(--v.usedTimes===0){let M=u.indexOf(v);u[M]=u[u.length-1],u.pop(),v.destroy()}}function w(v){c.remove(v)}function R(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:C,releaseShaderCache:w,programs:u,dispose:R}}function WT(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function XT(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function f1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function d1(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,f,d,m,g,x){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:g,group:x},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=g,p.group=x),e++,p}function a(h,f,d,m,g,x){let p=o(h,f,d,m,g,x);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,m,g,x){let p=o(h,f,d,m,g,x);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||XT),i.length>1&&i.sort(f||f1),s.length>1&&s.sort(f||f1)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function qT(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new d1,n.set(i,[o])):s>=r.length?(o=new d1,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function YT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new ke};break;case"SpotLight":t={position:new L,direction:new L,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function KT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ZT=0;function JT(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function jT(n){let e=new YT,t=KT(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let s=new L,r=new Ze,o=new Ze;function a(l){let u=0,h=0,f=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let d=0,m=0,g=0,x=0,p=0,S=0,b=0,_=0,E=0,C=0,w=0;l.sort(JT);for(let v=0,M=l.length;v<M;v++){let P=l[v],O=P.color,W=P.intensity,D=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=O.r*W,h+=O.g*W,f+=O.b*W;else if(P.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(P.sh.coefficients[F],W);w++}else if(P.isDirectionalLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,q=t.get(P);q.shadowIntensity=ne.intensity,q.shadowBias=ne.bias,q.shadowNormalBias=ne.normalBias,q.shadowRadius=ne.radius,q.shadowMapSize=ne.mapSize,i.directionalShadow[d]=q,i.directionalShadowMap[d]=V,i.directionalShadowMatrix[d]=P.shadow.matrix,S++}i.directional[d]=F,d++}else if(P.isSpotLight){let F=e.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(O).multiplyScalar(W),F.distance=D,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,i.spot[g]=F;let ne=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,ne.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[g]=ne.matrix,P.castShadow){let q=t.get(P);q.shadowIntensity=ne.intensity,q.shadowBias=ne.bias,q.shadowNormalBias=ne.normalBias,q.shadowRadius=ne.radius,q.shadowMapSize=ne.mapSize,i.spotShadow[g]=q,i.spotShadowMap[g]=V,_++}g++}else if(P.isRectAreaLight){let F=e.get(P);F.color.copy(O).multiplyScalar(W),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),i.rectArea[x]=F,x++}else if(P.isPointLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){let ne=P.shadow,q=t.get(P);q.shadowIntensity=ne.intensity,q.shadowBias=ne.bias,q.shadowNormalBias=ne.normalBias,q.shadowRadius=ne.radius,q.shadowMapSize=ne.mapSize,q.shadowCameraNear=ne.camera.near,q.shadowCameraFar=ne.camera.far,i.pointShadow[m]=q,i.pointShadowMap[m]=V,i.pointShadowMatrix[m]=P.shadow.matrix,b++}i.point[m]=F,m++}else if(P.isHemisphereLight){let F=e.get(P);F.skyColor.copy(P.color).multiplyScalar(W),F.groundColor.copy(P.groundColor).multiplyScalar(W),i.hemi[p]=F,p++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let R=i.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==g||R.rectAreaLength!==x||R.hemiLength!==p||R.numDirectionalShadows!==S||R.numPointShadows!==b||R.numSpotShadows!==_||R.numSpotMaps!==E||R.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=x,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=_+E-C,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=w,R.directionalLength=d,R.pointLength=m,R.spotLength=g,R.rectAreaLength=x,R.hemiLength=p,R.numDirectionalShadows=S,R.numPointShadows=b,R.numSpotShadows=_,R.numSpotMaps=E,R.numLightProbes=w,i.version=ZT++)}function c(l,u){let h=0,f=0,d=0,m=0,g=0,x=u.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){let b=l[p];if(b.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),h++}else if(b.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),d++}else if(b.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(x),o.identity(),r.copy(b.matrixWorld),r.premultiply(x),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(x),f++}else if(b.isHemisphereLight){let _=i.hemi[g];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(x),g++}}}return{setup:a,setupView:c,state:i}}function p1(n){let e=new jT(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function $T(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new p1(n),e.set(s,[a])):r>=o.length?(a=new p1(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var QT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e2=`uniform sampler2D shadow_pass;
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
}`;function t2(n,e,t){let i=new Uo,s=new de,r=new de,o=new ft,a=new nu({depthPacking:Cg}),c=new iu,l={},u=t.maxTextureSize,h={[Mi]:fn,[fn]:Mi,[on]:on},f=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:QT,fragmentShader:e2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Dt;m.setAttribute("position",new lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new pt(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_c;let p=this.type;this.render=function(C,w,R){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||C.length===0)return;let v=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Ts),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let W=p!==Zi&&this.type===Zi,D=p===Zi&&this.type!==Zi;for(let V=0,F=C.length;V<F;V++){let ne=C[V],q=ne.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ue=q.getFrameExtents();if(s.multiply(ue),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ue.x),s.x=r.x*ue.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ue.y),s.y=r.y*ue.y,q.mapSize.y=r.y)),q.map===null||W===!0||D===!0){let ve=this.type!==Zi?{minFilter:jt,magFilter:jt}:{};q.map!==null&&q.map.dispose(),q.map=new Gi(s.x,s.y,ve),q.map.texture.name=ne.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let ae=q.getViewportCount();for(let ve=0;ve<ae;ve++){let Be=q.getViewport(ve);o.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),O.viewport(o),q.updateMatrices(ne,ve),i=q.getFrustum(),_(w,R,q.camera,ne,this.type)}q.isPointLightShadow!==!0&&this.type===Zi&&S(q,R),q.needsUpdate=!1}p=this.type,x.needsUpdate=!1,n.setRenderTarget(v,M,P)};function S(C,w){let R=e.update(g);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Gi(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(w,null,R,f,g,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(w,null,R,d,g,null)}function b(C,w,R,v){let M=null,P=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)M=P;else if(M=R.isPointLight===!0?c:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let O=M.uuid,W=w.uuid,D=l[O];D===void 0&&(D={},l[O]=D);let V=D[W];V===void 0&&(V=M.clone(),D[W]=V,w.addEventListener("dispose",E)),M=V}if(M.visible=w.visible,M.wireframe=w.wireframe,v===Zi?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:h[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=n.properties.get(M);O.light=R}return M}function _(C,w,R,v,M){if(C.visible===!1)return;if(C.layers.test(w.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===Zi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);let W=e.update(C),D=C.material;if(Array.isArray(D)){let V=W.groups;for(let F=0,ne=V.length;F<ne;F++){let q=V[F],ue=D[q.materialIndex];if(ue&&ue.visible){let ae=b(C,ue,v,M);C.onBeforeShadow(n,C,w,R,W,ae,q),n.renderBufferDirect(R,null,W,ae,C,q),C.onAfterShadow(n,C,w,R,W,ae,q)}}}else if(D.visible){let V=b(C,D,v,M);C.onBeforeShadow(n,C,w,R,W,V,null),n.renderBufferDirect(R,null,W,V,C,null),C.onAfterShadow(n,C,w,R,W,V,null)}}let O=C.children;for(let W=0,D=O.length;W<D;W++)_(O[W],w,R,v,M)}function E(C){C.target.removeEventListener("dispose",E);for(let R in l){let v=l[R],M=C.target.uuid;M in v&&(v[M].dispose(),delete v[M])}}}var n2={[hu]:fu,[du]:gu,[pu]:xu,[_r]:mu,[fu]:hu,[gu]:du,[xu]:pu,[mu]:_r};function i2(n,e){function t(){let U=!1,ge=new ft,Me=null,Ce=new ft(0,0,0,0);return{setMask:function(fe){Me!==fe&&!U&&(n.colorMask(fe,fe,fe,fe),Me=fe)},setLocked:function(fe){U=fe},setClear:function(fe,oe,De,je,Rt){Rt===!0&&(fe*=je,oe*=je,De*=je),ge.set(fe,oe,De,je),Ce.equals(ge)===!1&&(n.clearColor(fe,oe,De,je),Ce.copy(ge))},reset:function(){U=!1,Me=null,Ce.set(-1,0,0,0)}}}function i(){let U=!1,ge=!1,Me=null,Ce=null,fe=null;return{setReversed:function(oe){if(ge!==oe){let De=e.get("EXT_clip_control");oe?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),ge=oe;let je=fe;fe=null,this.setClear(je)}},getReversed:function(){return ge},setTest:function(oe){oe?j(n.DEPTH_TEST):Y(n.DEPTH_TEST)},setMask:function(oe){Me!==oe&&!U&&(n.depthMask(oe),Me=oe)},setFunc:function(oe){if(ge&&(oe=n2[oe]),Ce!==oe){switch(oe){case hu:n.depthFunc(n.NEVER);break;case fu:n.depthFunc(n.ALWAYS);break;case du:n.depthFunc(n.LESS);break;case _r:n.depthFunc(n.LEQUAL);break;case pu:n.depthFunc(n.EQUAL);break;case mu:n.depthFunc(n.GEQUAL);break;case gu:n.depthFunc(n.GREATER);break;case xu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=oe}},setLocked:function(oe){U=oe},setClear:function(oe){fe!==oe&&(ge&&(oe=1-oe),n.clearDepth(oe),fe=oe)},reset:function(){U=!1,Me=null,Ce=null,fe=null,ge=!1}}}function s(){let U=!1,ge=null,Me=null,Ce=null,fe=null,oe=null,De=null,je=null,Rt=null;return{setTest:function(mt){U||(mt?j(n.STENCIL_TEST):Y(n.STENCIL_TEST))},setMask:function(mt){ge!==mt&&!U&&(n.stencilMask(mt),ge=mt)},setFunc:function(mt,cs,Bi){(Me!==mt||Ce!==cs||fe!==Bi)&&(n.stencilFunc(mt,cs,Bi),Me=mt,Ce=cs,fe=Bi)},setOp:function(mt,cs,Bi){(oe!==mt||De!==cs||je!==Bi)&&(n.stencilOp(mt,cs,Bi),oe=mt,De=cs,je=Bi)},setLocked:function(mt){U=mt},setClear:function(mt){Rt!==mt&&(n.clearStencil(mt),Rt=mt)},reset:function(){U=!1,ge=null,Me=null,Ce=null,fe=null,oe=null,De=null,je=null,Rt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,S=null,b=null,_=null,E=null,C=null,w=new ke(0,0,0),R=0,v=!1,M=null,P=null,O=null,W=null,D=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,ne=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(q)[1]),F=ne>=1):q.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),F=ne>=2);let ue=null,ae={},ve=n.getParameter(n.SCISSOR_BOX),Be=n.getParameter(n.VIEWPORT),Ie=new ft().fromArray(ve),Je=new ft().fromArray(Be);function X(U,ge,Me,Ce){let fe=new Uint8Array(4),oe=n.createTexture();n.bindTexture(U,oe),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let De=0;De<Me;De++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(ge+De,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return oe}let k={};k[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),k[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),k[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(_r),$(!1),te(ud),j(n.CULL_FACE),Q(Ts);function j(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function Y(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function re(U,ge){return h[U]!==ge?(n.bindFramebuffer(U,ge),h[U]=ge,U===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ge),U===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ge),!0):!1}function le(U,ge){let Me=d,Ce=!1;if(U){Me=f.get(ge),Me===void 0&&(Me=[],f.set(ge,Me));let fe=U.textures;if(Me.length!==fe.length||Me[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,De=fe.length;oe<De;oe++)Me[oe]=n.COLOR_ATTACHMENT0+oe;Me.length=fe.length,Ce=!0}}else Me[0]!==n.BACK&&(Me[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(Me)}function xe(U){return m!==U?(n.useProgram(U),m=U,!0):!1}let Ee={[qs]:n.FUNC_ADD,[eg]:n.FUNC_SUBTRACT,[tg]:n.FUNC_REVERSE_SUBTRACT};Ee[ng]=n.MIN,Ee[ig]=n.MAX;let I={[sg]:n.ZERO,[rg]:n.ONE,[og]:n.SRC_COLOR,[zl]:n.SRC_ALPHA,[fg]:n.SRC_ALPHA_SATURATE,[ug]:n.DST_COLOR,[cg]:n.DST_ALPHA,[ag]:n.ONE_MINUS_SRC_COLOR,[Vl]:n.ONE_MINUS_SRC_ALPHA,[hg]:n.ONE_MINUS_DST_COLOR,[lg]:n.ONE_MINUS_DST_ALPHA,[dg]:n.CONSTANT_COLOR,[pg]:n.ONE_MINUS_CONSTANT_COLOR,[mg]:n.CONSTANT_ALPHA,[gg]:n.ONE_MINUS_CONSTANT_ALPHA};function Q(U,ge,Me,Ce,fe,oe,De,je,Rt,mt){if(U===Ts){g===!0&&(Y(n.BLEND),g=!1);return}if(g===!1&&(j(n.BLEND),g=!0),U!==Qm){if(U!==x||mt!==v){if((p!==qs||_!==qs)&&(n.blendEquation(n.FUNC_ADD),p=qs,_=qs),mt)switch(U){case xr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yc:n.blendFunc(n.ONE,n.ONE);break;case hd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case xr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case hd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,b=null,E=null,C=null,w.set(0,0,0),R=0,x=U,v=mt}return}fe=fe||ge,oe=oe||Me,De=De||Ce,(ge!==p||fe!==_)&&(n.blendEquationSeparate(Ee[ge],Ee[fe]),p=ge,_=fe),(Me!==S||Ce!==b||oe!==E||De!==C)&&(n.blendFuncSeparate(I[Me],I[Ce],I[oe],I[De]),S=Me,b=Ce,E=oe,C=De),(je.equals(w)===!1||Rt!==R)&&(n.blendColor(je.r,je.g,je.b,Rt),w.copy(je),R=Rt),x=U,v=!1}function H(U,ge){U.side===on?Y(n.CULL_FACE):j(n.CULL_FACE);let Me=U.side===fn;ge&&(Me=!Me),$(Me),U.blending===xr&&U.transparent===!1?Q(Ts):Q(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Ce=U.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),se(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):Y(n.SAMPLE_ALPHA_TO_COVERAGE)}function $(U){M!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),M=U)}function te(U){U!==Jm?(j(n.CULL_FACE),U!==P&&(U===ud?n.cullFace(n.BACK):U===jm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Y(n.CULL_FACE),P=U}function Z(U){U!==O&&(F&&n.lineWidth(U),O=U)}function se(U,ge,Me){U?(j(n.POLYGON_OFFSET_FILL),(W!==ge||D!==Me)&&(n.polygonOffset(ge,Me),W=ge,D=Me)):Y(n.POLYGON_OFFSET_FILL)}function me(U){U?j(n.SCISSOR_TEST):Y(n.SCISSOR_TEST)}function ze(U){U===void 0&&(U=n.TEXTURE0+V-1),ue!==U&&(n.activeTexture(U),ue=U)}function He(U,ge,Me){Me===void 0&&(ue===null?Me=n.TEXTURE0+V-1:Me=ue);let Ce=ae[Me];Ce===void 0&&(Ce={type:void 0,texture:void 0},ae[Me]=Ce),(Ce.type!==U||Ce.texture!==ge)&&(ue!==Me&&(n.activeTexture(Me),ue=Me),n.bindTexture(U,ge||k[U]),Ce.type=U,Ce.texture=ge)}function A(){let U=ae[ue];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function he(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(U){Ie.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Ie.copy(U))}function qe(U){Je.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Je.copy(U))}function Ue(U,ge){let Me=l.get(ge);Me===void 0&&(Me=new WeakMap,l.set(ge,Me));let Ce=Me.get(U);Ce===void 0&&(Ce=n.getUniformBlockIndex(ge,U.name),Me.set(U,Ce))}function Se(U,ge){let Ce=l.get(ge).get(U);c.get(ge)!==Ce&&(n.uniformBlockBinding(ge,Ce,U.__bindingPointIndex),c.set(ge,Ce))}function Qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ue=null,ae={},h={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,S=null,b=null,_=null,E=null,C=null,w=new ke(0,0,0),R=0,v=!1,M=null,P=null,O=null,W=null,D=null,Ie.set(0,0,n.canvas.width,n.canvas.height),Je.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:Y,bindFramebuffer:re,drawBuffers:le,useProgram:xe,setBlending:Q,setMaterial:H,setFlipSided:$,setCullFace:te,setLineWidth:Z,setPolygonOffset:se,setScissorTest:me,activeTexture:ze,bindTexture:He,unbindTexture:A,compressedTexImage2D:y,compressedTexImage3D:G,texImage2D:Le,texImage3D:he,updateUBOMapping:Ue,uniformBlockBinding:Se,texStorage2D:_e,texStorage3D:Pe,texSubImage2D:ee,texSubImage3D:ce,compressedTexSubImage2D:ie,compressedTexSubImage3D:Ne,scissor:we,viewport:qe,reset:Qe}}function s2(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new de,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return d?new OffscreenCanvas(A,y):Ao("canvas")}function g(A,y,G){let ee=1,ce=He(A);if((ce.width>G||ce.height>G)&&(ee=G/Math.max(ce.width,ce.height)),ee<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ie=Math.floor(ee*ce.width),Ne=Math.floor(ee*ce.height);h===void 0&&(h=m(ie,Ne));let _e=y?m(ie,Ne):h;return _e.width=ie,_e.height=Ne,_e.getContext("2d").drawImage(A,0,0,ie,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ie+"x"+Ne+")."),_e}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),A;return A}function x(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(A,y,G,ee,ce=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ie=y;if(y===n.RED&&(G===n.FLOAT&&(ie=n.R32F),G===n.HALF_FLOAT&&(ie=n.R16F),G===n.UNSIGNED_BYTE&&(ie=n.R8)),y===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(ie=n.R8UI),G===n.UNSIGNED_SHORT&&(ie=n.R16UI),G===n.UNSIGNED_INT&&(ie=n.R32UI),G===n.BYTE&&(ie=n.R8I),G===n.SHORT&&(ie=n.R16I),G===n.INT&&(ie=n.R32I)),y===n.RG&&(G===n.FLOAT&&(ie=n.RG32F),G===n.HALF_FLOAT&&(ie=n.RG16F),G===n.UNSIGNED_BYTE&&(ie=n.RG8)),y===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(ie=n.RG8UI),G===n.UNSIGNED_SHORT&&(ie=n.RG16UI),G===n.UNSIGNED_INT&&(ie=n.RG32UI),G===n.BYTE&&(ie=n.RG8I),G===n.SHORT&&(ie=n.RG16I),G===n.INT&&(ie=n.RG32I)),y===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),G===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),G===n.UNSIGNED_INT&&(ie=n.RGB32UI),G===n.BYTE&&(ie=n.RGB8I),G===n.SHORT&&(ie=n.RGB16I),G===n.INT&&(ie=n.RGB32I)),y===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),G===n.UNSIGNED_INT&&(ie=n.RGBA32UI),G===n.BYTE&&(ie=n.RGBA8I),G===n.SHORT&&(ie=n.RGBA16I),G===n.INT&&(ie=n.RGBA32I)),y===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),y===n.RGBA){let Ne=ce?Oa:ct.getTransfer(ee);G===n.FLOAT&&(ie=n.RGBA32F),G===n.HALF_FLOAT&&(ie=n.RGBA16F),G===n.UNSIGNED_BYTE&&(ie=Ne===yt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function _(A,y){let G;return A?y===null||y===js||y===qo?G=n.DEPTH24_STENCIL8:y===ri?G=n.DEPTH32F_STENCIL8:y===Xo&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===js||y===qo?G=n.DEPTH_COMPONENT24:y===ri?G=n.DEPTH_COMPONENT32F:y===Xo&&(G=n.DEPTH_COMPONENT16),G}function E(A,y){return x(A)===!0||A.isFramebufferTexture&&A.minFilter!==jt&&A.minFilter!==un?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function C(A){let y=A.target;y.removeEventListener("dispose",C),R(y),y.isVideoTexture&&u.delete(y)}function w(A){let y=A.target;y.removeEventListener("dispose",w),M(y)}function R(A){let y=i.get(A);if(y.__webglInit===void 0)return;let G=A.source,ee=f.get(G);if(ee){let ce=ee[y.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&v(A),Object.keys(ee).length===0&&f.delete(G)}i.remove(A)}function v(A){let y=i.get(A);n.deleteTexture(y.__webglTexture);let G=A.source,ee=f.get(G);delete ee[y.__cacheKey],o.memory.textures--}function M(A){let y=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(y.__webglFramebuffer[ee]))for(let ce=0;ce<y.__webglFramebuffer[ee].length;ce++)n.deleteFramebuffer(y.__webglFramebuffer[ee][ce]);else n.deleteFramebuffer(y.__webglFramebuffer[ee]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[ee])}else{if(Array.isArray(y.__webglFramebuffer))for(let ee=0;ee<y.__webglFramebuffer.length;ee++)n.deleteFramebuffer(y.__webglFramebuffer[ee]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ee=0;ee<y.__webglColorRenderbuffer.length;ee++)y.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[ee]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let G=A.textures;for(let ee=0,ce=G.length;ee<ce;ee++){let ie=i.get(G[ee]);ie.__webglTexture&&(n.deleteTexture(ie.__webglTexture),o.memory.textures--),i.remove(G[ee])}i.remove(A)}let P=0;function O(){P=0}function W(){let A=P;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),P+=1,A}function D(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function V(A,y){let G=i.get(A);if(A.isVideoTexture&&me(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let ee=A.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(G,A,y);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+y)}function F(A,y){let G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){k(G,A,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+y)}function ne(A,y){let G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){k(G,A,y);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+y)}function q(A,y){let G=i.get(A);if(A.version>0&&G.__version!==A.version){j(G,A,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+y)}let ue={[Hi]:n.REPEAT,[zi]:n.CLAMP_TO_EDGE,[wo]:n.MIRRORED_REPEAT},ae={[jt]:n.NEAREST,[Mu]:n.NEAREST_MIPMAP_NEAREST,[Dr]:n.NEAREST_MIPMAP_LINEAR,[un]:n.LINEAR,[Wo]:n.LINEAR_MIPMAP_NEAREST,[bi]:n.LINEAR_MIPMAP_LINEAR},ve={[Ig]:n.NEVER,[Fg]:n.ALWAYS,[Pg]:n.LESS,[bd]:n.LEQUAL,[Lg]:n.EQUAL,[Ug]:n.GEQUAL,[Dg]:n.GREATER,[Ng]:n.NOTEQUAL};function Be(A,y){if(y.type===ri&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===un||y.magFilter===Wo||y.magFilter===Dr||y.magFilter===bi||y.minFilter===un||y.minFilter===Wo||y.minFilter===Dr||y.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,ue[y.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,ue[y.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,ue[y.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ae[y.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ae[y.minFilter]),y.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,ve[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===jt||y.minFilter!==Dr&&y.minFilter!==bi||y.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Ie(A,y){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",C));let ee=y.source,ce=f.get(ee);ce===void 0&&(ce={},f.set(ee,ce));let ie=D(y);if(ie!==A.__cacheKey){ce[ie]===void 0&&(ce[ie]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ce[ie].usedTimes++;let Ne=ce[A.__cacheKey];Ne!==void 0&&(ce[A.__cacheKey].usedTimes--,Ne.usedTimes===0&&v(y)),A.__cacheKey=ie,A.__webglTexture=ce[ie].texture}return G}function Je(A,y,G){return Math.floor(Math.floor(A/G)/y)}function X(A,y,G,ee){let ie=A.updateRanges;if(ie.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,G,ee,y.data);else{ie.sort((he,we)=>he.start-we.start);let Ne=0;for(let he=1;he<ie.length;he++){let we=ie[Ne],qe=ie[he],Ue=we.start+we.count,Se=Je(qe.start,y.width,4),Qe=Je(we.start,y.width,4);qe.start<=Ue+1&&Se===Qe&&Je(qe.start+qe.count-1,y.width,4)===Se?we.count=Math.max(we.count,qe.start+qe.count-we.start):(++Ne,ie[Ne]=qe)}ie.length=Ne+1;let _e=n.getParameter(n.UNPACK_ROW_LENGTH),Pe=n.getParameter(n.UNPACK_SKIP_PIXELS),Le=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let he=0,we=ie.length;he<we;he++){let qe=ie[he],Ue=Math.floor(qe.start/4),Se=Math.ceil(qe.count/4),Qe=Ue%y.width,U=Math.floor(Ue/y.width),ge=Se,Me=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Qe),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,Qe,U,ge,Me,G,ee,y.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,_e),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pe),n.pixelStorei(n.UNPACK_SKIP_ROWS,Le)}}function k(A,y,G){let ee=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ee=n.TEXTURE_3D);let ce=Ie(A,y),ie=y.source;t.bindTexture(ee,A.__webglTexture,n.TEXTURE0+G);let Ne=i.get(ie);if(ie.version!==Ne.__version||ce===!0){t.activeTexture(n.TEXTURE0+G);let _e=ct.getPrimaries(ct.workingColorSpace),Pe=y.colorSpace===Es?null:ct.getPrimaries(y.colorSpace),Le=y.colorSpace===Es||_e===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let he=g(y.image,!1,s.maxTextureSize);he=ze(y,he);let we=r.convert(y.format,y.colorSpace),qe=r.convert(y.type),Ue=b(y.internalFormat,we,qe,y.colorSpace,y.isVideoTexture);Be(ee,y);let Se,Qe=y.mipmaps,U=y.isVideoTexture!==!0,ge=Ne.__version===void 0||ce===!0,Me=ie.dataReady,Ce=E(y,he);if(y.isDepthTexture)Ue=_(y.format===Yo,y.type),ge&&(U?t.texStorage2D(n.TEXTURE_2D,1,Ue,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,Ue,he.width,he.height,0,we,qe,null));else if(y.isDataTexture)if(Qe.length>0){U&&ge&&t.texStorage2D(n.TEXTURE_2D,Ce,Ue,Qe[0].width,Qe[0].height);for(let fe=0,oe=Qe.length;fe<oe;fe++)Se=Qe[fe],U?Me&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Se.width,Se.height,we,qe,Se.data):t.texImage2D(n.TEXTURE_2D,fe,Ue,Se.width,Se.height,0,we,qe,Se.data);y.generateMipmaps=!1}else U?(ge&&t.texStorage2D(n.TEXTURE_2D,Ce,Ue,he.width,he.height),Me&&X(y,he,we,qe)):t.texImage2D(n.TEXTURE_2D,0,Ue,he.width,he.height,0,we,qe,he.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){U&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Ue,Qe[0].width,Qe[0].height,he.depth);for(let fe=0,oe=Qe.length;fe<oe;fe++)if(Se=Qe[fe],y.format!==In)if(we!==null)if(U){if(Me)if(y.layerUpdates.size>0){let De=Pd(Se.width,Se.height,y.format,y.type);for(let je of y.layerUpdates){let Rt=Se.data.subarray(je*De/Se.data.BYTES_PER_ELEMENT,(je+1)*De/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,je,Se.width,Se.height,1,we,Rt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Se.width,Se.height,he.depth,we,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,Ue,Se.width,Se.height,he.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?Me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Se.width,Se.height,he.depth,we,qe,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,Ue,Se.width,Se.height,he.depth,0,we,qe,Se.data)}else{U&&ge&&t.texStorage2D(n.TEXTURE_2D,Ce,Ue,Qe[0].width,Qe[0].height);for(let fe=0,oe=Qe.length;fe<oe;fe++)Se=Qe[fe],y.format!==In?we!==null?U?Me&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,Se.width,Se.height,we,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,Ue,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?Me&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Se.width,Se.height,we,qe,Se.data):t.texImage2D(n.TEXTURE_2D,fe,Ue,Se.width,Se.height,0,we,qe,Se.data)}else if(y.isDataArrayTexture)if(U){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Ue,he.width,he.height,he.depth),Me)if(y.layerUpdates.size>0){let fe=Pd(he.width,he.height,y.format,y.type);for(let oe of y.layerUpdates){let De=he.data.subarray(oe*fe/he.data.BYTES_PER_ELEMENT,(oe+1)*fe/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,he.width,he.height,1,we,qe,De)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,we,qe,he.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ue,he.width,he.height,he.depth,0,we,qe,he.data);else if(y.isData3DTexture)U?(ge&&t.texStorage3D(n.TEXTURE_3D,Ce,Ue,he.width,he.height,he.depth),Me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,we,qe,he.data)):t.texImage3D(n.TEXTURE_3D,0,Ue,he.width,he.height,he.depth,0,we,qe,he.data);else if(y.isFramebufferTexture){if(ge)if(U)t.texStorage2D(n.TEXTURE_2D,Ce,Ue,he.width,he.height);else{let fe=he.width,oe=he.height;for(let De=0;De<Ce;De++)t.texImage2D(n.TEXTURE_2D,De,Ue,fe,oe,0,we,qe,null),fe>>=1,oe>>=1}}else if(Qe.length>0){if(U&&ge){let fe=He(Qe[0]);t.texStorage2D(n.TEXTURE_2D,Ce,Ue,fe.width,fe.height)}for(let fe=0,oe=Qe.length;fe<oe;fe++)Se=Qe[fe],U?Me&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,we,qe,Se):t.texImage2D(n.TEXTURE_2D,fe,Ue,we,qe,Se);y.generateMipmaps=!1}else if(U){if(ge){let fe=He(he);t.texStorage2D(n.TEXTURE_2D,Ce,Ue,fe.width,fe.height)}Me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,qe,he)}else t.texImage2D(n.TEXTURE_2D,0,Ue,we,qe,he);x(y)&&p(ee),Ne.__version=ie.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function j(A,y,G){if(y.image.length!==6)return;let ee=Ie(A,y),ce=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+G);let ie=i.get(ce);if(ce.version!==ie.__version||ee===!0){t.activeTexture(n.TEXTURE0+G);let Ne=ct.getPrimaries(ct.workingColorSpace),_e=y.colorSpace===Es?null:ct.getPrimaries(y.colorSpace),Pe=y.colorSpace===Es||Ne===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Le=y.isCompressedTexture||y.image[0].isCompressedTexture,he=y.image[0]&&y.image[0].isDataTexture,we=[];for(let oe=0;oe<6;oe++)!Le&&!he?we[oe]=g(y.image[oe],!0,s.maxCubemapSize):we[oe]=he?y.image[oe].image:y.image[oe],we[oe]=ze(y,we[oe]);let qe=we[0],Ue=r.convert(y.format,y.colorSpace),Se=r.convert(y.type),Qe=b(y.internalFormat,Ue,Se,y.colorSpace),U=y.isVideoTexture!==!0,ge=ie.__version===void 0||ee===!0,Me=ce.dataReady,Ce=E(y,qe);Be(n.TEXTURE_CUBE_MAP,y);let fe;if(Le){U&&ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,Qe,qe.width,qe.height);for(let oe=0;oe<6;oe++){fe=we[oe].mipmaps;for(let De=0;De<fe.length;De++){let je=fe[De];y.format!==In?Ue!==null?U?Me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De,0,0,je.width,je.height,Ue,je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De,Qe,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De,0,0,je.width,je.height,Ue,Se,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De,Qe,je.width,je.height,0,Ue,Se,je.data)}}}else{if(fe=y.mipmaps,U&&ge){fe.length>0&&Ce++;let oe=He(we[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,Qe,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(he){U?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,we[oe].width,we[oe].height,Ue,Se,we[oe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Qe,we[oe].width,we[oe].height,0,Ue,Se,we[oe].data);for(let De=0;De<fe.length;De++){let Rt=fe[De].image[oe].image;U?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De+1,0,0,Rt.width,Rt.height,Ue,Se,Rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De+1,Qe,Rt.width,Rt.height,0,Ue,Se,Rt.data)}}else{U?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ue,Se,we[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Qe,Ue,Se,we[oe]);for(let De=0;De<fe.length;De++){let je=fe[De];U?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De+1,0,0,Ue,Se,je.image[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De+1,Qe,Ue,Se,je.image[oe])}}}x(y)&&p(n.TEXTURE_CUBE_MAP),ie.__version=ce.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Y(A,y,G,ee,ce,ie){let Ne=r.convert(G.format,G.colorSpace),_e=r.convert(G.type),Pe=b(G.internalFormat,Ne,_e,G.colorSpace),Le=i.get(y),he=i.get(G);if(he.__renderTarget=y,!Le.__hasExternalTextures){let we=Math.max(1,y.width>>ie),qe=Math.max(1,y.height>>ie);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,ie,Pe,we,qe,y.depth,0,Ne,_e,null):t.texImage2D(ce,ie,Pe,we,qe,0,Ne,_e,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),se(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,ce,he.__webglTexture,0,Z(y)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,ce,he.__webglTexture,ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function re(A,y,G){if(n.bindRenderbuffer(n.RENDERBUFFER,A),y.depthBuffer){let ee=y.depthTexture,ce=ee&&ee.isDepthTexture?ee.type:null,ie=_(y.stencilBuffer,ce),Ne=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=Z(y);se(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e,ie,y.width,y.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,ie,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ie,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ne,n.RENDERBUFFER,A)}else{let ee=y.textures;for(let ce=0;ce<ee.length;ce++){let ie=ee[ce],Ne=r.convert(ie.format,ie.colorSpace),_e=r.convert(ie.type),Pe=b(ie.internalFormat,Ne,_e,ie.colorSpace),Le=Z(y);G&&se(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,Pe,y.width,y.height):se(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,Pe,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function le(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=i.get(y.depthTexture);ee.__renderTarget=y,(!ee.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),V(y.depthTexture,0);let ce=ee.__webglTexture,ie=Z(y);if(y.depthTexture.format===Eo)se(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0);else if(y.depthTexture.format===Yo)se(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function xe(A){let y=i.get(A),G=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let ee=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ee){let ce=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ee.removeEventListener("dispose",ce)};ee.addEventListener("dispose",ce),y.__depthDisposeCallback=ce}y.__boundDepthTexture=ee}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let ee=A.texture.mipmaps;ee&&ee.length>0?le(y.__webglFramebuffer[0],A):le(y.__webglFramebuffer,A)}else if(G){y.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[ee]),y.__webglDepthbuffer[ee]===void 0)y.__webglDepthbuffer[ee]=n.createRenderbuffer(),re(y.__webglDepthbuffer[ee],A,!1);else{let ce=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,ie)}}else{let ee=A.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),re(y.__webglDepthbuffer,A,!1);else{let ce=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,ie)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(A,y,G){let ee=i.get(A);y!==void 0&&Y(ee.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&xe(A)}function I(A){let y=A.texture,G=i.get(A),ee=i.get(y);A.addEventListener("dispose",w);let ce=A.textures,ie=A.isWebGLCubeRenderTarget===!0,Ne=ce.length>1;if(Ne||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=y.version,o.memory.textures++),ie){G.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer[_e]=[];for(let Pe=0;Pe<y.mipmaps.length;Pe++)G.__webglFramebuffer[_e][Pe]=n.createFramebuffer()}else G.__webglFramebuffer[_e]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer=[];for(let _e=0;_e<y.mipmaps.length;_e++)G.__webglFramebuffer[_e]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Ne)for(let _e=0,Pe=ce.length;_e<Pe;_e++){let Le=i.get(ce[_e]);Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&se(A)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let _e=0;_e<ce.length;_e++){let Pe=ce[_e];G.__webglColorRenderbuffer[_e]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[_e]);let Le=r.convert(Pe.format,Pe.colorSpace),he=r.convert(Pe.type),we=b(Pe.internalFormat,Le,he,Pe.colorSpace,A.isXRRenderTarget===!0),qe=Z(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,qe,we,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,G.__webglColorRenderbuffer[_e])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),re(G.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ie){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),Be(n.TEXTURE_CUBE_MAP,y);for(let _e=0;_e<6;_e++)if(y.mipmaps&&y.mipmaps.length>0)for(let Pe=0;Pe<y.mipmaps.length;Pe++)Y(G.__webglFramebuffer[_e][Pe],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Pe);else Y(G.__webglFramebuffer[_e],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);x(y)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let _e=0,Pe=ce.length;_e<Pe;_e++){let Le=ce[_e],he=i.get(Le),we=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(we=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(we,he.__webglTexture),Be(we,Le),Y(G.__webglFramebuffer,A,Le,n.COLOR_ATTACHMENT0+_e,we,0),x(Le)&&p(we)}t.unbindTexture()}else{let _e=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(_e=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,ee.__webglTexture),Be(_e,y),y.mipmaps&&y.mipmaps.length>0)for(let Pe=0;Pe<y.mipmaps.length;Pe++)Y(G.__webglFramebuffer[Pe],A,y,n.COLOR_ATTACHMENT0,_e,Pe);else Y(G.__webglFramebuffer,A,y,n.COLOR_ATTACHMENT0,_e,0);x(y)&&p(_e),t.unbindTexture()}A.depthBuffer&&xe(A)}function Q(A){let y=A.textures;for(let G=0,ee=y.length;G<ee;G++){let ce=y[G];if(x(ce)){let ie=S(A),Ne=i.get(ce).__webglTexture;t.bindTexture(ie,Ne),p(ie),t.unbindTexture()}}}let H=[],$=[];function te(A){if(A.samples>0){if(se(A)===!1){let y=A.textures,G=A.width,ee=A.height,ce=n.COLOR_BUFFER_BIT,ie=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=i.get(A),_e=y.length>1;if(_e)for(let Le=0;Le<y.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);let Pe=A.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Le=0;Le<y.length;Le++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),_e){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[Le]);let he=i.get(y[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,he,0)}n.blitFramebuffer(0,0,G,ee,0,0,G,ee,ce,n.NEAREST),c===!0&&(H.length=0,$.length=0,H.push(n.COLOR_ATTACHMENT0+Le),A.depthBuffer&&A.resolveDepthBuffer===!1&&(H.push(ie),$.push(ie),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,$)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,H))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_e)for(let Le=0;Le<y.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[Le]);let he=i.get(y[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,he,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Z(A){return Math.min(s.maxSamples,A.samples)}function se(A){let y=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function me(A){let y=o.render.frame;u.get(A)!==y&&(u.set(A,y),A.update())}function ze(A,y){let G=A.colorSpace,ee=A.format,ce=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==hn&&G!==Es&&(ct.getTransfer(G)===yt?(ee!==In||ce!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),y}function He(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=O,this.setTexture2D=V,this.setTexture2DArray=F,this.setTexture3D=ne,this.setTextureCube=q,this.rebindTextures=Ee,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=se}function r2(n,e){function t(i,s=Es){let r,o=ct.getTransfer(s);if(i===Si)return n.UNSIGNED_BYTE;if(i===Su)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===pd)return n.BYTE;if(i===md)return n.SHORT;if(i===Xo)return n.UNSIGNED_SHORT;if(i===bu)return n.INT;if(i===js)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===$s)return n.HALF_FLOAT;if(i===_d)return n.ALPHA;if(i===yd)return n.RGB;if(i===In)return n.RGBA;if(i===Eo)return n.DEPTH_COMPONENT;if(i===Yo)return n.DEPTH_STENCIL;if(i===wu)return n.RED;if(i===Eu)return n.RED_INTEGER;if(i===vd)return n.RG;if(i===Au)return n.RG_INTEGER;if(i===Cu)return n.RGBA_INTEGER;if(i===Mc||i===bc||i===Sc||i===Tc)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Mc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Mc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Tc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ru||i===Iu||i===Pu||i===Lu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ru)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Iu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Du||i===Nu||i===Uu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Du||i===Nu)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Uu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Fu||i===Ou||i===Bu||i===ku||i===zu||i===Vu||i===Hu||i===Gu||i===Wu||i===Xu||i===qu||i===Yu||i===Ku||i===Zu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Fu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ou)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ku)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ku)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ju||i===ju||i===$u)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ju)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ju)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$u)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qu||i===eh||i===th||i===nh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Qu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===eh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===th)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var o2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a2=`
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

}`,Wd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ec(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new xn({vertexShader:o2,fragmentShader:a2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xd=class extends _s{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null,g=typeof XRWebGLBinding<"u",x=new Wd,p={},S=t.getContextAttributes(),b=null,_=null,E=[],C=[],w=new de,R=null,v=new Xt;v.viewport=new ft;let M=new Xt;M.viewport=new ft;let P=[v,M],O=new uu,W=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let j=E[k];return j===void 0&&(j=new Io,E[k]=j),j.getTargetRaySpace()},this.getControllerGrip=function(k){let j=E[k];return j===void 0&&(j=new Io,E[k]=j),j.getGripSpace()},this.getHand=function(k){let j=E[k];return j===void 0&&(j=new Io,E[k]=j),j.getHandSpace()};function V(k){let j=C.indexOf(k.inputSource);if(j===-1)return;let Y=E[j];Y!==void 0&&(Y.update(k.inputSource,k.frame,l||o),Y.dispatchEvent({type:k.type,data:k.inputSource}))}function F(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",ne);for(let k=0;k<E.length;k++){let j=C[k];j!==null&&(C[k]=null,E[k].disconnect(j))}W=null,D=null,x.reset();for(let k in p)delete p[k];e.setRenderTarget(b),d=null,f=null,h=null,s=null,_=null,X.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",F),s.addEventListener("inputsourceschange",ne),S.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(w),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,re=null,le=null;S.depth&&(le=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=S.stencil?Yo:Eo,re=S.stencil?qo:js);let xe={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(xe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Gi(f.textureWidth,f.textureHeight,{format:In,type:Si,depthTexture:new Qa(f.textureWidth,f.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Y={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Y),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Gi(d.framebufferWidth,d.framebufferHeight,{format:In,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),X.setContext(s),X.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ne(k){for(let j=0;j<k.removed.length;j++){let Y=k.removed[j],re=C.indexOf(Y);re>=0&&(C[re]=null,E[re].disconnect(Y))}for(let j=0;j<k.added.length;j++){let Y=k.added[j],re=C.indexOf(Y);if(re===-1){for(let xe=0;xe<E.length;xe++)if(xe>=C.length){C.push(Y),re=xe;break}else if(C[xe]===null){C[xe]=Y,re=xe;break}if(re===-1)break}let le=E[re];le&&le.connect(Y)}}let q=new L,ue=new L;function ae(k,j,Y){q.setFromMatrixPosition(j.matrixWorld),ue.setFromMatrixPosition(Y.matrixWorld);let re=q.distanceTo(ue),le=j.projectionMatrix.elements,xe=Y.projectionMatrix.elements,Ee=le[14]/(le[10]-1),I=le[14]/(le[10]+1),Q=(le[9]+1)/le[5],H=(le[9]-1)/le[5],$=(le[8]-1)/le[0],te=(xe[8]+1)/xe[0],Z=Ee*$,se=Ee*te,me=re/(-$+te),ze=me*-$;if(j.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(ze),k.translateZ(me),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),le[10]===-1)k.projectionMatrix.copy(j.projectionMatrix),k.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let He=Ee+me,A=I+me,y=Z-ze,G=se+(re-ze),ee=Q*I/A*He,ce=H*I/A*He;k.projectionMatrix.makePerspective(y,G,ee,ce,He,A),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function ve(k,j){j===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(j.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let j=k.near,Y=k.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(Y=x.depthFar)),O.near=M.near=v.near=j,O.far=M.far=v.far=Y,(W!==O.near||D!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),W=O.near,D=O.far),O.layers.mask=k.layers.mask|6,v.layers.mask=O.layers.mask&3,M.layers.mask=O.layers.mask&5;let re=k.parent,le=O.cameras;ve(O,re);for(let xe=0;xe<le.length;xe++)ve(le[xe],re);le.length===2?ae(O,v,M):O.projectionMatrix.copy(v.projectionMatrix),Be(k,O,re)};function Be(k,j,Y){Y===null?k.matrix.copy(j.matrixWorld):(k.matrix.copy(Y.matrixWorld),k.matrix.invert(),k.matrix.multiply(j.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(j.projectionMatrix),k.projectionMatrixInverse.copy(j.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Mr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(k){c=k,f!==null&&(f.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(O)},this.getCameraTexture=function(k){return p[k]};let Ie=null;function Je(k,j){if(u=j.getViewerPose(l||o),m=j,u!==null){let Y=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let re=!1;Y.length!==O.cameras.length&&(O.cameras.length=0,re=!0);for(let I=0;I<Y.length;I++){let Q=Y[I],H=null;if(d!==null)H=d.getViewport(Q);else{let te=h.getViewSubImage(f,Q);H=te.viewport,I===0&&(e.setRenderTargetTextures(_,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(_))}let $=P[I];$===void 0&&($=new Xt,$.layers.enable(I),$.viewport=new ft,P[I]=$),$.matrix.fromArray(Q.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Q.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(H.x,H.y,H.width,H.height),I===0&&(O.matrix.copy($.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),re===!0&&O.cameras.push($)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=i.getBinding();let I=h.getDepthInformation(Y[0]);I&&I.isValid&&I.texture&&x.init(I,s.renderState)}if(le&&le.includes("camera-access")&&g){e.state.unbindTexture(),h=i.getBinding();for(let I=0;I<Y.length;I++){let Q=Y[I].camera;if(Q){let H=p[Q];H||(H=new ec,p[Q]=H);let $=h.getCameraImage(Q);H.sourceTexture=$}}}}for(let Y=0;Y<E.length;Y++){let re=C[Y],le=E[Y];re!==null&&le!==void 0&&le.update(re,j,l||o)}Ie&&Ie(k,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),m=null}let X=new m1;X.setAnimationLoop(Je),this.setAnimationLoop=function(k){Ie=k},this.dispose=function(){}}},Fr=new rn,c2=new Ze;function l2(n,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,Ad(n)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,S,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),h(x,p)):p.isMeshPhongMaterial?(r(x,p),u(x,p)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,_)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,S,b):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===fn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===fn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let S=e.get(p),b=S.envMap,_=S.envMapRotation;b&&(x.envMap.value=b,Fr.copy(_),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Fr.y*=-1,Fr.z*=-1),x.envMapRotation.value.setFromMatrix4(c2.makeRotationFromEuler(Fr)),x.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,S,b){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*S,x.scale.value=b*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function h(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,S){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let S=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function u2(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,b){let _=b.program;i.uniformBlockBinding(S,_)}function l(S,b){let _=s[S.id];_===void 0&&(m(S),_=u(S),s[S.id]=_,S.addEventListener("dispose",x));let E=b.program;i.updateUBOMapping(S,E);let C=e.render.frame;r[S.id]!==C&&(f(S),r[S.id]=C)}function u(S){let b=h();S.__bindingPointIndex=b;let _=n.createBuffer(),E=S.__size,C=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,E,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,_),_}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let b=s[S.id],_=S.uniforms,E=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let C=0,w=_.length;C<w;C++){let R=Array.isArray(_[C])?_[C]:[_[C]];for(let v=0,M=R.length;v<M;v++){let P=R[v];if(d(P,C,v,E)===!0){let O=P.__offset,W=Array.isArray(P.value)?P.value:[P.value],D=0;for(let V=0;V<W.length;V++){let F=W[V],ne=g(F);typeof F=="number"||typeof F=="boolean"?(P.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,O+D,P.__data)):F.isMatrix3?(P.__data[0]=F.elements[0],P.__data[1]=F.elements[1],P.__data[2]=F.elements[2],P.__data[3]=0,P.__data[4]=F.elements[3],P.__data[5]=F.elements[4],P.__data[6]=F.elements[5],P.__data[7]=0,P.__data[8]=F.elements[6],P.__data[9]=F.elements[7],P.__data[10]=F.elements[8],P.__data[11]=0):(F.toArray(P.__data,D),D+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,b,_,E){let C=S.value,w=b+"_"+_;if(E[w]===void 0)return typeof C=="number"||typeof C=="boolean"?E[w]=C:E[w]=C.clone(),!0;{let R=E[w];if(typeof C=="number"||typeof C=="boolean"){if(R!==C)return E[w]=C,!0}else if(R.equals(C)===!1)return R.copy(C),!0}return!1}function m(S){let b=S.uniforms,_=0,E=16;for(let w=0,R=b.length;w<R;w++){let v=Array.isArray(b[w])?b[w]:[b[w]];for(let M=0,P=v.length;M<P;M++){let O=v[M],W=Array.isArray(O.value)?O.value:[O.value];for(let D=0,V=W.length;D<V;D++){let F=W[D],ne=g(F),q=_%E,ue=q%ne.boundary,ae=q+ue;_+=ue,ae!==0&&E-ae<ne.storage&&(_+=E-ae),O.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=ne.storage}}}let C=_%E;return C>0&&(_+=E-C),S.__size=_,S.__cache={},this}function g(S){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function x(S){let b=S.target;b.removeEventListener("dispose",x);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ch=class{constructor(e={}){let{canvas:t=Og(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,S=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ws,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=Lt;let C=0,w=0,R=null,v=-1,M=null,P=new ft,O=new ft,W=null,D=new ke(0),V=0,F=t.width,ne=t.height,q=1,ue=null,ae=null,ve=new ft(0,0,F,ne),Be=new ft(0,0,F,ne),Ie=!1,Je=new Uo,X=!1,k=!1,j=new Ze,Y=new L,re=new ft,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Ee(){return R===null?q:1}let I=i;function Q(T,B){return t.getContext(T,B)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",fe,!1),I===null){let B="webgl2";if(I=Q(B,T),I===null)throw Q(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let H,$,te,Z,se,me,ze,He,A,y,G,ee,ce,ie,Ne,_e,Pe,Le,he,we,qe,Ue,Se,Qe;function U(){H=new CS(I),H.init(),Ue=new r2(I,H),$=new MS(I,H,e,Ue),te=new i2(I,H),$.reversedDepthBuffer&&f&&te.buffers.depth.setReversed(!0),Z=new PS(I),se=new WT,me=new s2(I,H,te,se,$,Ue,Z),ze=new SS(_),He=new AS(_),A=new Ov(I),Se=new yS(I,A),y=new RS(I,A,Z,Se),G=new DS(I,y,A,Z),he=new LS(I,$,me),_e=new bS(se),ee=new GT(_,ze,He,H,$,Se,_e),ce=new l2(_,se),ie=new qT,Ne=new $T(H),Le=new _S(_,ze,He,te,G,d,c),Pe=new t2(_,G,$),Qe=new u2(I,Z,$,te),we=new vS(I,H,Z),qe=new IS(I,H,Z),Z.programs=ee.programs,_.capabilities=$,_.extensions=H,_.properties=se,_.renderLists=ie,_.shadowMap=Pe,_.state=te,_.info=Z}U();let ge=new Xd(_,I);this.xr=ge,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let T=H.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=H.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(T){T!==void 0&&(q=T,this.setSize(F,ne,!1))},this.getSize=function(T){return T.set(F,ne)},this.setSize=function(T,B,K=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=T,ne=B,t.width=Math.floor(T*q),t.height=Math.floor(B*q),K===!0&&(t.style.width=T+"px",t.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(F*q,ne*q).floor()},this.setDrawingBufferSize=function(T,B,K){F=T,ne=B,q=K,t.width=Math.floor(T*K),t.height=Math.floor(B*K),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(ve)},this.setViewport=function(T,B,K,J){T.isVector4?ve.set(T.x,T.y,T.z,T.w):ve.set(T,B,K,J),te.viewport(P.copy(ve).multiplyScalar(q).round())},this.getScissor=function(T){return T.copy(Be)},this.setScissor=function(T,B,K,J){T.isVector4?Be.set(T.x,T.y,T.z,T.w):Be.set(T,B,K,J),te.scissor(O.copy(Be).multiplyScalar(q).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(T){te.setScissorTest(Ie=T)},this.setOpaqueSort=function(T){ue=T},this.setTransparentSort=function(T){ae=T},this.getClearColor=function(T){return T.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,K=!0){let J=0;if(T){let z=!1;if(R!==null){let pe=R.texture.format;z=pe===Cu||pe===Au||pe===Eu}if(z){let pe=R.texture.type,Te=pe===Si||pe===js||pe===Xo||pe===qo||pe===Su||pe===Tu,Re=Le.getClearColor(),Ae=Le.getClearAlpha(),Xe=Re.r,Ke=Re.g,Ve=Re.b;Te?(m[0]=Xe,m[1]=Ke,m[2]=Ve,m[3]=Ae,I.clearBufferuiv(I.COLOR,0,m)):(g[0]=Xe,g[1]=Ke,g[2]=Ve,g[3]=Ae,I.clearBufferiv(I.COLOR,0,g))}else J|=I.COLOR_BUFFER_BIT}B&&(J|=I.DEPTH_BUFFER_BIT),K&&(J|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Le.dispose(),ie.dispose(),Ne.dispose(),se.dispose(),ze.dispose(),He.dispose(),G.dispose(),Se.dispose(),Qe.dispose(),ee.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Bi),ge.removeEventListener("sessionend",sm),lr.stop()};function Me(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=Z.autoReset,B=Pe.enabled,K=Pe.autoUpdate,J=Pe.needsUpdate,z=Pe.type;U(),Z.autoReset=T,Pe.enabled=B,Pe.autoUpdate=K,Pe.needsUpdate=J,Pe.type=z}function fe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function oe(T){let B=T.target;B.removeEventListener("dispose",oe),De(B)}function De(T){je(T),se.remove(T)}function je(T){let B=se.get(T).programs;B!==void 0&&(B.forEach(function(K){ee.releaseProgram(K)}),T.isShaderMaterial&&ee.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,K,J,z,pe){B===null&&(B=le);let Te=z.isMesh&&z.matrixWorld.determinant()<0,Re=ny(T,B,K,J,z);te.setMaterial(J,Te);let Ae=K.index,Xe=1;if(J.wireframe===!0){if(Ae=y.getWireframeAttribute(K),Ae===void 0)return;Xe=2}let Ke=K.drawRange,Ve=K.attributes.position,at=Ke.start*Xe,vt=(Ke.start+Ke.count)*Xe;pe!==null&&(at=Math.max(at,pe.start*Xe),vt=Math.min(vt,(pe.start+pe.count)*Xe)),Ae!==null?(at=Math.max(at,0),vt=Math.min(vt,Ae.count)):Ve!=null&&(at=Math.max(at,0),vt=Math.min(vt,Ve.count));let zt=vt-at;if(zt<0||zt===1/0)return;Se.setup(z,J,Re,K,Ae);let It,St=we;if(Ae!==null&&(It=A.get(Ae),St=qe,St.setIndex(It)),z.isMesh)J.wireframe===!0?(te.setLineWidth(J.wireframeLinewidth*Ee()),St.setMode(I.LINES)):St.setMode(I.TRIANGLES);else if(z.isLine){let Ge=J.linewidth;Ge===void 0&&(Ge=1),te.setLineWidth(Ge*Ee()),z.isLineSegments?St.setMode(I.LINES):z.isLineLoop?St.setMode(I.LINE_LOOP):St.setMode(I.LINE_STRIP)}else z.isPoints?St.setMode(I.POINTS):z.isSprite&&St.setMode(I.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Co("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(H.get("WEBGL_multi_draw"))St.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ge=z._multiDrawStarts,Ft=z._multiDrawCounts,ht=z._multiDrawCount,zn=Ae?A.get(Ae).bytesPerElement:1,oo=se.get(J).currentProgram.getUniforms();for(let Vn=0;Vn<ht;Vn++)oo.setValue(I,"_gl_DrawID",Vn),St.render(Ge[Vn]/zn,Ft[Vn])}else if(z.isInstancedMesh)St.renderInstances(at,zt,z.count);else if(K.isInstancedBufferGeometry){let Ge=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ft=Math.min(K.instanceCount,Ge);St.renderInstances(at,zt,Ft)}else St.render(at,zt)};function Rt(T,B,K){T.transparent===!0&&T.side===on&&T.forceSinglePass===!1?(T.side=fn,T.needsUpdate=!0,cl(T,B,K),T.side=Mi,T.needsUpdate=!0,cl(T,B,K),T.side=on):cl(T,B,K)}this.compile=function(T,B,K=null){K===null&&(K=T),p=Ne.get(K),p.init(B),b.push(p),K.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),T!==K&&T.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let J=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let pe=z.material;if(pe)if(Array.isArray(pe))for(let Te=0;Te<pe.length;Te++){let Re=pe[Te];Rt(Re,K,z),J.add(Re)}else Rt(pe,K,z),J.add(pe)}),p=b.pop(),J},this.compileAsync=function(T,B,K=null){let J=this.compile(T,B,K);return new Promise(z=>{function pe(){if(J.forEach(function(Te){se.get(Te).currentProgram.isReady()&&J.delete(Te)}),J.size===0){z(T);return}setTimeout(pe,10)}H.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let mt=null;function cs(T){mt&&mt(T)}function Bi(){lr.stop()}function sm(){lr.start()}let lr=new m1;lr.setAnimationLoop(cs),typeof self<"u"&&lr.setContext(self),this.setAnimationLoop=function(T){mt=T,ge.setAnimationLoop(T),T===null?lr.stop():lr.start()},ge.addEventListener("sessionstart",Bi),ge.addEventListener("sessionend",sm),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(B),B=ge.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,B,R),p=Ne.get(T,b.length),p.init(B),b.push(p),j.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Je.setFromProjectionMatrix(j,vi,B.reversedDepth),k=this.localClippingEnabled,X=_e.init(this.clippingPlanes,k),x=ie.get(T,S.length),x.init(),S.push(x),ge.enabled===!0&&ge.isPresenting===!0){let pe=_.xr.getDepthSensingMesh();pe!==null&&gf(pe,B,-1/0,_.sortObjects)}gf(T,B,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(ue,ae),xe=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,xe&&Le.addToRenderList(x,T),this.info.render.frame++,X===!0&&_e.beginShadows();let K=p.state.shadowsArray;Pe.render(K,T,B),X===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=x.opaque,z=x.transmissive;if(p.setupLights(),B.isArrayCamera){let pe=B.cameras;if(z.length>0)for(let Te=0,Re=pe.length;Te<Re;Te++){let Ae=pe[Te];om(J,z,T,Ae)}xe&&Le.render(T);for(let Te=0,Re=pe.length;Te<Re;Te++){let Ae=pe[Te];rm(x,T,Ae,Ae.viewport)}}else z.length>0&&om(J,z,T,B),xe&&Le.render(T),rm(x,T,B);R!==null&&w===0&&(me.updateMultisampleRenderTarget(R),me.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(_,T,B),Se.resetDefaultState(),v=-1,M=null,b.pop(),b.length>0?(p=b[b.length-1],X===!0&&_e.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function gf(T,B,K,J){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Je.intersectsSprite(T)){J&&re.setFromMatrixPosition(T.matrixWorld).applyMatrix4(j);let Te=G.update(T),Re=T.material;Re.visible&&x.push(T,Te,Re,K,re.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Je.intersectsObject(T))){let Te=G.update(T),Re=T.material;if(J&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),re.copy(T.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),re.copy(Te.boundingSphere.center)),re.applyMatrix4(T.matrixWorld).applyMatrix4(j)),Array.isArray(Re)){let Ae=Te.groups;for(let Xe=0,Ke=Ae.length;Xe<Ke;Xe++){let Ve=Ae[Xe],at=Re[Ve.materialIndex];at&&at.visible&&x.push(T,Te,at,K,re.z,Ve)}}else Re.visible&&x.push(T,Te,Re,K,re.z,null)}}let pe=T.children;for(let Te=0,Re=pe.length;Te<Re;Te++)gf(pe[Te],B,K,J)}function rm(T,B,K,J){let z=T.opaque,pe=T.transmissive,Te=T.transparent;p.setupLightsView(K),X===!0&&_e.setGlobalState(_.clippingPlanes,K),J&&te.viewport(P.copy(J)),z.length>0&&al(z,B,K),pe.length>0&&al(pe,B,K),Te.length>0&&al(Te,B,K),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function om(T,B,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Gi(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float")?$s:Si,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let pe=p.state.transmissionRenderTarget[J.id],Te=J.viewport||P;pe.setSize(Te.z*_.transmissionResolutionScale,Te.w*_.transmissionResolutionScale);let Re=_.getRenderTarget(),Ae=_.getActiveCubeFace(),Xe=_.getActiveMipmapLevel();_.setRenderTarget(pe),_.getClearColor(D),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),xe&&Le.render(K);let Ke=_.toneMapping;_.toneMapping=ws;let Ve=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),X===!0&&_e.setGlobalState(_.clippingPlanes,J),al(T,K,J),me.updateMultisampleRenderTarget(pe),me.updateRenderTargetMipmap(pe),H.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let vt=0,zt=B.length;vt<zt;vt++){let It=B[vt],St=It.object,Ge=It.geometry,Ft=It.material,ht=It.group;if(Ft.side===on&&St.layers.test(J.layers)){let zn=Ft.side;Ft.side=fn,Ft.needsUpdate=!0,am(St,K,J,Ge,Ft,ht),Ft.side=zn,Ft.needsUpdate=!0,at=!0}}at===!0&&(me.updateMultisampleRenderTarget(pe),me.updateRenderTargetMipmap(pe))}_.setRenderTarget(Re,Ae,Xe),_.setClearColor(D,V),Ve!==void 0&&(J.viewport=Ve),_.toneMapping=Ke}function al(T,B,K){let J=B.isScene===!0?B.overrideMaterial:null;for(let z=0,pe=T.length;z<pe;z++){let Te=T[z],Re=Te.object,Ae=Te.geometry,Xe=Te.group,Ke=Te.material;Ke.allowOverride===!0&&J!==null&&(Ke=J),Re.layers.test(K.layers)&&am(Re,B,K,Ae,Ke,Xe)}}function am(T,B,K,J,z,pe){T.onBeforeRender(_,B,K,J,z,pe),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(_,B,K,J,T,pe),z.transparent===!0&&z.side===on&&z.forceSinglePass===!1?(z.side=fn,z.needsUpdate=!0,_.renderBufferDirect(K,B,J,z,T,pe),z.side=Mi,z.needsUpdate=!0,_.renderBufferDirect(K,B,J,z,T,pe),z.side=on):_.renderBufferDirect(K,B,J,z,T,pe),T.onAfterRender(_,B,K,J,z,pe)}function cl(T,B,K){B.isScene!==!0&&(B=le);let J=se.get(T),z=p.state.lights,pe=p.state.shadowsArray,Te=z.state.version,Re=ee.getParameters(T,z.state,pe,B,K),Ae=ee.getProgramCacheKey(Re),Xe=J.programs;J.environment=T.isMeshStandardMaterial?B.environment:null,J.fog=B.fog,J.envMap=(T.isMeshStandardMaterial?He:ze).get(T.envMap||J.environment),J.envMapRotation=J.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Xe===void 0&&(T.addEventListener("dispose",oe),Xe=new Map,J.programs=Xe);let Ke=Xe.get(Ae);if(Ke!==void 0){if(J.currentProgram===Ke&&J.lightsStateVersion===Te)return lm(T,Re),Ke}else Re.uniforms=ee.getUniforms(T),T.onBeforeCompile(Re,_),Ke=ee.acquireProgram(Re,Ae),Xe.set(Ae,Ke),J.uniforms=Re.uniforms;let Ve=J.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ve.clippingPlanes=_e.uniform),lm(T,Re),J.needsLights=sy(T),J.lightsStateVersion=Te,J.needsLights&&(Ve.ambientLightColor.value=z.state.ambient,Ve.lightProbe.value=z.state.probe,Ve.directionalLights.value=z.state.directional,Ve.directionalLightShadows.value=z.state.directionalShadow,Ve.spotLights.value=z.state.spot,Ve.spotLightShadows.value=z.state.spotShadow,Ve.rectAreaLights.value=z.state.rectArea,Ve.ltc_1.value=z.state.rectAreaLTC1,Ve.ltc_2.value=z.state.rectAreaLTC2,Ve.pointLights.value=z.state.point,Ve.pointLightShadows.value=z.state.pointShadow,Ve.hemisphereLights.value=z.state.hemi,Ve.directionalShadowMap.value=z.state.directionalShadowMap,Ve.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ve.spotShadowMap.value=z.state.spotShadowMap,Ve.spotLightMatrix.value=z.state.spotLightMatrix,Ve.spotLightMap.value=z.state.spotLightMap,Ve.pointShadowMap.value=z.state.pointShadowMap,Ve.pointShadowMatrix.value=z.state.pointShadowMatrix),J.currentProgram=Ke,J.uniformsList=null,Ke}function cm(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=$o.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function lm(T,B){let K=se.get(T);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function ny(T,B,K,J,z){B.isScene!==!0&&(B=le),me.resetTextureUnits();let pe=B.fog,Te=J.isMeshStandardMaterial?B.environment:null,Re=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:hn,Ae=(J.isMeshStandardMaterial?He:ze).get(J.envMap||Te),Xe=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ke=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ve=!!K.morphAttributes.position,at=!!K.morphAttributes.normal,vt=!!K.morphAttributes.color,zt=ws;J.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(zt=_.toneMapping);let It=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,St=It!==void 0?It.length:0,Ge=se.get(J),Ft=p.state.lights;if(X===!0&&(k===!0||T!==M)){let An=T===M&&J.id===v;_e.setState(J,T,An)}let ht=!1;J.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Ft.state.version||Ge.outputColorSpace!==Re||z.isBatchedMesh&&Ge.batching===!1||!z.isBatchedMesh&&Ge.batching===!0||z.isBatchedMesh&&Ge.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ge.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ge.instancing===!1||!z.isInstancedMesh&&Ge.instancing===!0||z.isSkinnedMesh&&Ge.skinning===!1||!z.isSkinnedMesh&&Ge.skinning===!0||z.isInstancedMesh&&Ge.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ge.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ge.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ge.instancingMorph===!1&&z.morphTexture!==null||Ge.envMap!==Ae||J.fog===!0&&Ge.fog!==pe||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==_e.numPlanes||Ge.numIntersection!==_e.numIntersection)||Ge.vertexAlphas!==Xe||Ge.vertexTangents!==Ke||Ge.morphTargets!==Ve||Ge.morphNormals!==at||Ge.morphColors!==vt||Ge.toneMapping!==zt||Ge.morphTargetsCount!==St)&&(ht=!0):(ht=!0,Ge.__version=J.version);let zn=Ge.currentProgram;ht===!0&&(zn=cl(J,B,z));let oo=!1,Vn=!1,Ta=!1,Ot=zn.getUniforms(),ti=Ge.uniforms;if(te.useProgram(zn.program)&&(oo=!0,Vn=!0,Ta=!0),J.id!==v&&(v=J.id,Vn=!0),oo||M!==T){te.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ot.setValue(I,"projectionMatrix",T.projectionMatrix),Ot.setValue(I,"viewMatrix",T.matrixWorldInverse);let Dn=Ot.map.cameraPosition;Dn!==void 0&&Dn.setValue(I,Y.setFromMatrixPosition(T.matrixWorld)),$.logarithmicDepthBuffer&&Ot.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ot.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Vn=!0,Ta=!0)}if(z.isSkinnedMesh){Ot.setOptional(I,z,"bindMatrix"),Ot.setOptional(I,z,"bindMatrixInverse");let An=z.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),Ot.setValue(I,"boneTexture",An.boneTexture,me))}z.isBatchedMesh&&(Ot.setOptional(I,z,"batchingTexture"),Ot.setValue(I,"batchingTexture",z._matricesTexture,me),Ot.setOptional(I,z,"batchingIdTexture"),Ot.setValue(I,"batchingIdTexture",z._indirectTexture,me),Ot.setOptional(I,z,"batchingColorTexture"),z._colorsTexture!==null&&Ot.setValue(I,"batchingColorTexture",z._colorsTexture,me));let ni=K.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&he.update(z,K,zn),(Vn||Ge.receiveShadow!==z.receiveShadow)&&(Ge.receiveShadow=z.receiveShadow,Ot.setValue(I,"receiveShadow",z.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(ti.envMap.value=Ae,ti.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&B.environment!==null&&(ti.envMapIntensity.value=B.environmentIntensity),Vn&&(Ot.setValue(I,"toneMappingExposure",_.toneMappingExposure),Ge.needsLights&&iy(ti,Ta),pe&&J.fog===!0&&ce.refreshFogUniforms(ti,pe),ce.refreshMaterialUniforms(ti,J,q,ne,p.state.transmissionRenderTarget[T.id]),$o.upload(I,cm(Ge),ti,me)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&($o.upload(I,cm(Ge),ti,me),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ot.setValue(I,"center",z.center),Ot.setValue(I,"modelViewMatrix",z.modelViewMatrix),Ot.setValue(I,"normalMatrix",z.normalMatrix),Ot.setValue(I,"modelMatrix",z.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let An=J.uniformsGroups;for(let Dn=0,xf=An.length;Dn<xf;Dn++){let ur=An[Dn];Qe.update(ur,zn),Qe.bind(ur,zn)}}return zn}function iy(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function sy(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,B,K){let J=se.get(T);J.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),se.get(T.texture).__webglTexture=B,se.get(T.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:K,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let K=se.get(T);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0};let ry=I.createFramebuffer();this.setRenderTarget=function(T,B=0,K=0){R=T,C=B,w=K;let J=!0,z=null,pe=!1,Te=!1;if(T){let Ae=se.get(T);if(Ae.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(I.FRAMEBUFFER,null),J=!1;else if(Ae.__webglFramebuffer===void 0)me.setupRenderTarget(T);else if(Ae.__hasExternalTextures)me.rebindTextures(T,se.get(T.texture).__webglTexture,se.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ve=T.depthTexture;if(Ae.__boundDepthTexture!==Ve){if(Ve!==null&&se.has(Ve)&&(T.width!==Ve.image.width||T.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(T)}}let Xe=T.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Te=!0);let Ke=se.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ke[B])?z=Ke[B][K]:z=Ke[B],pe=!0):T.samples>0&&me.useMultisampledRTT(T)===!1?z=se.get(T).__webglMultisampledFramebuffer:Array.isArray(Ke)?z=Ke[K]:z=Ke,P.copy(T.viewport),O.copy(T.scissor),W=T.scissorTest}else P.copy(ve).multiplyScalar(q).floor(),O.copy(Be).multiplyScalar(q).floor(),W=Ie;if(K!==0&&(z=ry),te.bindFramebuffer(I.FRAMEBUFFER,z)&&J&&te.drawBuffers(T,z),te.viewport(P),te.scissor(O),te.setScissorTest(W),pe){let Ae=se.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ae.__webglTexture,K)}else if(Te){let Ae=B;for(let Xe=0;Xe<T.textures.length;Xe++){let Ke=se.get(T.textures[Xe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Xe,Ke.__webglTexture,K,Ae)}}else if(T!==null&&K!==0){let Ae=se.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ae.__webglTexture,K)}v=-1},this.readRenderTargetPixels=function(T,B,K,J,z,pe,Te,Re=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=se.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(Ae=Ae[Te]),Ae){te.bindFramebuffer(I.FRAMEBUFFER,Ae);try{let Xe=T.textures[Re],Ke=Xe.format,Ve=Xe.type;if(!$.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-J&&K>=0&&K<=T.height-z&&(T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Re),I.readPixels(B,K,J,z,Ue.convert(Ke),Ue.convert(Ve),pe))}finally{let Xe=R!==null?se.get(R).__webglFramebuffer:null;te.bindFramebuffer(I.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(T,B,K,J,z,pe,Te,Re=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=se.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(Ae=Ae[Te]),Ae)if(B>=0&&B<=T.width-J&&K>=0&&K<=T.height-z){te.bindFramebuffer(I.FRAMEBUFFER,Ae);let Xe=T.textures[Re],Ke=Xe.format,Ve=Xe.type;if(!$.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,at),I.bufferData(I.PIXEL_PACK_BUFFER,pe.byteLength,I.STREAM_READ),T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Re),I.readPixels(B,K,J,z,Ue.convert(Ke),Ue.convert(Ve),0);let vt=R!==null?se.get(R).__webglFramebuffer:null;te.bindFramebuffer(I.FRAMEBUFFER,vt);let zt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Bg(I,zt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,at),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,pe),I.deleteBuffer(at),I.deleteSync(zt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,K=0){let J=Math.pow(2,-K),z=Math.floor(T.image.width*J),pe=Math.floor(T.image.height*J),Te=B!==null?B.x:0,Re=B!==null?B.y:0;me.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,K,0,0,Te,Re,z,pe),te.unbindTexture()};let oy=I.createFramebuffer(),ay=I.createFramebuffer();this.copyTextureToTexture=function(T,B,K=null,J=null,z=0,pe=null){pe===null&&(z!==0?(Co("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=z,z=0):pe=0);let Te,Re,Ae,Xe,Ke,Ve,at,vt,zt,It=T.isCompressedTexture?T.mipmaps[pe]:T.image;if(K!==null)Te=K.max.x-K.min.x,Re=K.max.y-K.min.y,Ae=K.isBox3?K.max.z-K.min.z:1,Xe=K.min.x,Ke=K.min.y,Ve=K.isBox3?K.min.z:0;else{let ni=Math.pow(2,-z);Te=Math.floor(It.width*ni),Re=Math.floor(It.height*ni),T.isDataArrayTexture?Ae=It.depth:T.isData3DTexture?Ae=Math.floor(It.depth*ni):Ae=1,Xe=0,Ke=0,Ve=0}J!==null?(at=J.x,vt=J.y,zt=J.z):(at=0,vt=0,zt=0);let St=Ue.convert(B.format),Ge=Ue.convert(B.type),Ft;B.isData3DTexture?(me.setTexture3D(B,0),Ft=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(me.setTexture2DArray(B,0),Ft=I.TEXTURE_2D_ARRAY):(me.setTexture2D(B,0),Ft=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);let ht=I.getParameter(I.UNPACK_ROW_LENGTH),zn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),oo=I.getParameter(I.UNPACK_SKIP_PIXELS),Vn=I.getParameter(I.UNPACK_SKIP_ROWS),Ta=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,It.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,It.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Xe),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ke),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ve);let Ot=T.isDataArrayTexture||T.isData3DTexture,ti=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let ni=se.get(T),An=se.get(B),Dn=se.get(ni.__renderTarget),xf=se.get(An.__renderTarget);te.bindFramebuffer(I.READ_FRAMEBUFFER,Dn.__webglFramebuffer),te.bindFramebuffer(I.DRAW_FRAMEBUFFER,xf.__webglFramebuffer);for(let ur=0;ur<Ae;ur++)Ot&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,se.get(T).__webglTexture,z,Ve+ur),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,se.get(B).__webglTexture,pe,zt+ur)),I.blitFramebuffer(Xe,Ke,Te,Re,at,vt,Te,Re,I.DEPTH_BUFFER_BIT,I.NEAREST);te.bindFramebuffer(I.READ_FRAMEBUFFER,null),te.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||se.has(T)){let ni=se.get(T),An=se.get(B);te.bindFramebuffer(I.READ_FRAMEBUFFER,oy),te.bindFramebuffer(I.DRAW_FRAMEBUFFER,ay);for(let Dn=0;Dn<Ae;Dn++)Ot?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ni.__webglTexture,z,Ve+Dn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ni.__webglTexture,z),ti?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,An.__webglTexture,pe,zt+Dn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,An.__webglTexture,pe),z!==0?I.blitFramebuffer(Xe,Ke,Te,Re,at,vt,Te,Re,I.COLOR_BUFFER_BIT,I.NEAREST):ti?I.copyTexSubImage3D(Ft,pe,at,vt,zt+Dn,Xe,Ke,Te,Re):I.copyTexSubImage2D(Ft,pe,at,vt,Xe,Ke,Te,Re);te.bindFramebuffer(I.READ_FRAMEBUFFER,null),te.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ti?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(Ft,pe,at,vt,zt,Te,Re,Ae,St,Ge,It.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(Ft,pe,at,vt,zt,Te,Re,Ae,St,It.data):I.texSubImage3D(Ft,pe,at,vt,zt,Te,Re,Ae,St,Ge,It):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,pe,at,vt,Te,Re,St,Ge,It.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,pe,at,vt,It.width,It.height,St,It.data):I.texSubImage2D(I.TEXTURE_2D,pe,at,vt,Te,Re,St,Ge,It);I.pixelStorei(I.UNPACK_ROW_LENGTH,ht),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,zn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,oo),I.pixelStorei(I.UNPACK_SKIP_ROWS,Vn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ta),pe===0&&B.generateMipmaps&&I.generateMipmap(Ft),te.unbindTexture()},this.initRenderTarget=function(T){se.get(T).__webglFramebuffer===void 0&&me.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?me.setTextureCube(T,0):T.isData3DTexture?me.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?me.setTexture2DArray(T,0):me.setTexture2D(T,0),te.unbindTexture()},this.resetState=function(){C=0,w=0,R=null,te.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};function uh(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Dt,l=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=n[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=v1(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let g=0;g<o[u].length;++g)d.push(o[u][g][f]);let m=v1(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function v1(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new lt(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){let g=u.getComponent(f,m);a.setComponent(f+h,m,g)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function Yd(n,e){if(e===Md)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ko||e===wc){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Ko)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var{PI:nt,sin:h2,cos:f2}=Math,N={white:15921903,steel:12830926,grey:8225675,iron:3883080,dark:1447964,glass:1054752,red:14883115,blue:1851270,cell:2377342,gold:16761402,bronze:9067066,amber:16758062,cyan:3725055,green:6160288,hot:16722458,violet:12946431},hh=new $t({vertexColors:!0,roughness:.42,metalness:.28});hh.onBeforeCompile=n=>{n.vertexShader=`attribute float lit;varying float vLit;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLit=lit;`),n.fragmentShader=`varying float vLit;
`+n.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor.rgb*vLit;`)};var Ac=new Et,M1=new ke,d2={X:"04 20|24 00",2:"04 24 22 02 00 20"},Kd=class{constructor(){this.parts=[],this.base=new Ze}add(e,t,i=0,s=0,r=0,o=1,a=1,c=1,l=0,u=0,h=0,f=0){Ac.position.set(i,s,r),Ac.rotation.set(l,u,h),Ac.scale.set(o,a,c),Ac.updateMatrix();let d=e.index?e.toNonIndexed():e;d.deleteAttribute("uv"),d.clearGroups(),d.applyMatrix4(Ac.matrix).applyMatrix4(this.base);let m=d.attributes.position.count,g=new Float32Array(m*3);M1.setHex(t);for(let x=0;x<m;x++)M1.toArray(g,x*3);return d.setAttribute("color",new lt(g,3)),d.setAttribute("lit",new lt(new Float32Array(m).fill(f),1)),this.parts.push(d),this}box(e,t,i,s,r,o,a,c=0,l=0,u=0){return this.add(new Kt,e,t,i,s,r,o,a,c,l,u)}glow(e,t,i,s,r,o,a,c=0,l=0,u=0,h=1.1){return this.add(new Kt,e,t,i,s,r,o,a,c,l,u,h)}cyl(e,t,i,s,r,o,a,c=14,l=0,u=0,h=0){return this.add(new Wi(r,o,a,c),e,t,i,s,1,1,1,l,0,u,h)}ball(e,t,i,s,r,o=r,a=r,c=0,l=12){return this.add(new Zs(1,l,Math.max(6,l-4)),e,t,i,s,r,o,a,0,0,0,c)}ring(e,t,i,s,r,o,a=2*nt,c=0,l=0,u=0,h=0){return this.add(new uc(r,o,6,24,a),e,t,i,s,1,1,1,c,l,u,h)}lathe(e,t,i=0,s=0,r=0,o=16,a=0){return this.add(new zo(t.map(c=>new de(...c)),o),e,i,s,r,1,1,1,0,0,0,a)}slab(e,t,i,s,r,o,a=0){let c=new ko(new Ar(t.map(l=>new de(...l))),{depth:o,bevelEnabled:!1});return c.translate(0,0,-o/2),this.add(c,e,i,s,r,1,1,1,0,0,0,a)}side(e,t,i,s,r=0){let o=new ko(new Ar(t.map(([a,c])=>new de(-a,c))),{depth:s,bevelEnabled:!1});return o.translate(0,0,-s/2),o.rotateY(nt/2),this.add(o,e,i,0,0,1,1,1,0,0,0,r)}bar(e,t,i,s,r,o,a,c=a,l=0){return this.add(new Kt,e,(t+s)/2,(i+r)/2,o,Math.hypot(s-t,r-i)+a*.6,a,c,0,0,Math.atan2(r-i,s-t),l)}rod(e,t,i,s,r=0){let o=new L(...t),a=new L(...i),c=a.clone().sub(o),l=o.add(a).multiplyScalar(.5),u=new Kt(s,c.length(),s).applyQuaternion(new Mt().setFromUnitVectors(new L(0,1,0),c.normalize()));return this.add(u,e,l.x,l.y,l.z,1,1,1,0,0,0,r)}text(e,t,i,s,r,o,a=0){let c=o/4,l=c*3.6,u=i-(t.length*l-c*1.6)/2;return[...t].forEach((h,f)=>{for(let d of d2[h].split("|")){let m=d.split(" ").map(g=>[u+f*l+g[0]*c,s-o/2+g[1]*c]);for(let g=1;g<m.length;g++)this.bar(e,...m[g-1],...m[g],r,c*.62,c*.3,a)}}),this}chev(e,t,i,s,r,o=.2){for(let a of[-1,1])this.glow(e,t+a*o*.42,i,s,o,o*.3,.03,0,0,-a*r*.6);return this}within(e,t,i,s,r,o,a,c){let l=this.base,u=new Et;return u.position.set(e,t,i),u.rotation.set(s,r,o),u.scale.setScalar(a),u.updateMatrix(),this.base=l.clone().multiply(u.matrix),c(this),this.base=l,this}done(){let e=uh(this.parts);return this.parts.forEach(t=>t.dispose()),e.computeBoundingSphere(),e}},dt=n=>{let e=new Kd;return n(e),e.done()},oi=n=>new pt(n,hh);function S1(n,e,t,i=!0,s=14){let r=t*.74;n.cyl(N.white,0,r*.5+.04*t,0,e,e,r-.04*t,s),n.cyl(N.dark,0,t*.47,0,e*1.02,e*1.02,t*.09,s),n.cyl(N.grey,0,t*.12,0,e*1.01,e*1.01,t*.1,s),n.cyl(N.dark,0,t*.03,0,e*.8,e*.95,t*.06,s),n.lathe(N.white,[[e,r],[e*1.3,r+t*.04],[e*1.3,t*.86],[e*1.12,t*.92],[e*.7,t*.97],[0,t]],0,0,0,s);for(let o=0;o<4;o++){let a=o*nt/2+nt/4,c=f2(a),l=h2(a);n.box(N.iron,c*e*1.35,t*.49,l*e*1.35,e*.8,t*.012,e*.7,0,-a,0),i&&n.rod(N.dark,[c*e*.9,t*.17,l*e*.9],[c*e*1.75,0,l*e*1.75],e*.28)}return n}function p2(n,e,t,i=16){n.lathe(N.steel,[[0,0],[e,0],[e,t*.72],[e*.86,t*.84],[e*.5,t*.94],[0,t]],0,0,0,i),n.add(new zo([[e*1.02,t*.02],[e*1.02,t*.72],[e*.88,t*.84],[e*.52,t*.94],[0,t*1.002]].map(s=>new de(...s)),i/2,nt*.6,nt*.8),N.dark);for(let s of[-1,1])n.slab(N.dark,[[s*e*.9,t*.02],[s*e*1.9,t*.02],[s*e*1.8,t*.2],[s*e*.9,t*.3]],0,0,0,e*.14),n.slab(N.dark,[[s*e*.8,t*.74],[s*e*1.5,t*.76],[s*e*1.3,t*.84],[s*e*.6,t*.9]],0,0,0,e*.12);for(let s=1;s<8;s++)n.cyl(N.grey,0,t*s*.09,0,e*1.008,e*1.008,t*.004,i);return n}function T1(n,e,t,i=!0){let s=i?t*.42:0;if(i){n.cyl(N.white,0,s/2,0,e,e,s,16),n.add(new Wi(e*1.02,e*1.02,s*.86,10,1,!0,nt*.7,nt*.8),N.cell,0,s/2,0);for(let o of[-1,1])n.slab(N.dark,[[o*e*.95,0],[o*e*1.35,0],[o*e*.95,s*.7]],0,0,0,e*.1)}let r=t-s;n.cyl(N.dark,0,s+r*.05,0,e*1.02,e*.95,r*.1,16),n.lathe(N.white,[[e,s+r*.1],[e*.98,s+r*.25],[e*.55,s+r*.82],[e*.42,s+r*.95],[0,s+r]],0,0,0,16),n.ball(N.glass,0,s+r*.5,e*.74,e*.2,e*.2,e*.1);for(let o of[-1,1])n.box(N.iron,o*e*.62,s+r*.3,e*.62,e*.22,r*.25,e*.22,0,o*.8,0);return n}function b1(n){n.side(N.steel,[[2.8,.45],[2.85,1.05],[.5,1.9],[-2.8,1.35],[-2.8,.45]],0,2.05),n.side(N.glass,[[1.75,1.4],[.5,1.86],[-1.1,1.6],[-1.1,1.3]],0,2.09),n.side(N.glass,[[1.95,1.39],[.62,1.88],[.62,1.8],[1.9,1.33]],0,1.8),n.glow(15268095,0,1.04,2.86,2,.06,.05),n.glow(N.hot,0,1.33,-2.81,2,.06,.05),n.box(N.dark,0,.55,2.75,1.9,.3,.2);for(let e of[1.8,-1.8])for(let t of[-1,1])n.cyl(N.dark,t*.95,.45,e,.45,.45,.36,12,0,nt/2),n.cyl(N.grey,t*1.14,.45,e,.26,.26,.02,6,0,nt/2);return n}function m2(n,e,t,i){n.box(N.white,0,t/2,0,e,t,i),n.box(N.grey,0,t*.04,0,e*1.01,t*.08,i*1.01);let s=Math.max(2,Math.round(e/(t*.45)));for(let r=0;r<s;r++){let o=(r-(s-1)/2)*e/s;n.box(N.steel,o,t*.52,i/2,e/s*.86,t*.78,.02*t),n.box(N.iron,o,t*.75,i/2+.01*t,e/s*.6,t*.16,.02*t)}return n.box(N.red,0,t*.95,i/2+.01*t,e*.5,t*.04,.02*t),n}function g2(n,e=1){return n.within(0,0,0,0,0,0,e,t=>{t.slab(N.white,[[-.35,0],[.35,0],[.38,1.6],[.2,1.9],[-.2,1.9],[-.38,1.6]],0,0,0,.3),t.slab(N.red,[[-.2,.25],[.2,.25],[.24,1.5],[.12,1.68],[-.12,1.68],[-.24,1.5]],0,0,.16,.03),t.box(N.dark,0,.95,.18,.26,1.1,.03),t.box(N.dark,.42,.8,0,.06,1.2,.06)}),n}function w1(n,e,t){let i=e/2;for(let o of[-1,1])for(let a of[-1,1])n.box(N.iron,o*i,t/2,a*i,e*.14,t,e*.14);let s=Math.round(t/e),r=t/s;for(let o=0;o<s;o++){let a=o*r;for(let c of[-1,1])n.box(N.grey,0,a+r,c*i,e,e*.08,e*.08),n.box(N.grey,c*i,a+r,0,e*.08,e*.08,e),n.rod(N.grey,[-i,a,c*i],[i,a+r,c*i],e*.06),n.rod(N.grey,[c*i,a,-i],[c*i,a+r,i],e*.06)}n.box(N.dark,i,t*.74,0,e*.5,e*.9,e*1.2);for(let o of[-1,1])n.box(N.dark,i+e*1.1,t*.74,o*e*.55,e*2.2,e*.28,e*.22);return n.glow(N.hot,0,t+e*.2,0,e*.2,e*.3,e*.2),n}function fh(n=.5,e=1.2){return dt(t=>{let i=-n/2;t.box(N.iron,0,.08,i,e,.16,n),t.box(N.steel,0,.27,i,e*.96,.26,n*.92);for(let s=0;s<6;s++)t.cyl(s%2?N.grey:N.steel,(s-2.5)*e*.15,.41,i,.07,.07,n*.8,8,nt/2);t.box(N.dark,0,.24,0,e*.8,.26,.03);for(let s of[-1,1])t.chev(N.amber,s*e*.3,.24,.03,1,.13),t.glow(N.amber,s*e*.49,.3,i,.03,.06,n)})}function dh(n=1.25,e=2.7,t=.4){return dt(i=>{let s=-t/2,r=e-n,o=.78,a=[[-o,n],[o,n],[o,e-r*.3],[o*.6,e],[-o*.6,e],[-o,e-r*.3]];i.slab(N.white,a,0,0,s,t);let c=[[-o*.72,n+r*.1],[o*.72,n+r*.1],[o*.72,e-r*.36],[o*.48,e-r*.14],[-o*.48,e-r*.14],[-o*.72,e-r*.36]];i.slab(N.red,c,0,0,.01,.03,.35),i.slab(N.dark,c.map(([l,u])=>[l*.8,n+r*.5+(u-n-r*.5)*.72]),0,0,.03,.03),i.chev(N.cyan,0,n+r*.56,.06,-1,.26),i.chev(N.cyan,0,n+r*.56-Math.min(.3,r*.25),.06,-1,.26),i.glow(N.cyan,0,n+.03,s,o*2,.06,t+.04);for(let l of[-1,1])i.box(N.white,l*.73,n/2,s,.1,n,.16),i.box(N.red,l*.675,n/2,s,.02,n,.17)})}function ph(n=4.2,e=.4){return dt(t=>{let i=-e/2,s=Math.min(.34,n*.1);t.box(N.iron,0,.1,i,1.4,.2,e+.3),t.glow(N.hot,0,.2,i,1.42,.04,e+.32),t.within(0,.15,i,0,0,0,1,a=>S1(a,s,n-.15));let r=n*.72,o=i-s-.08;for(let a of[-1,1])t.box(N.iron,a*.62,r/2,o,.1,r,.12);for(let a=.3;a<r-.5;a+=.8)t.box(N.grey,0,a,o,1.24,.07,.08),t.bar(N.grey,-.6,a,.6,a+.8,o,.06);t.glow(N.hot,0,r,o,1.34,.07,.14),t.box(N.dark,0,n*.3,i+s*.98,.4,.4,.04),t.bar(N.hot,-.13,n*.3-.13,.13,n*.3+.13,i+s+.03,.07,.03,1),t.bar(N.hot,-.13,n*.3+.13,.13,n*.3-.13,i+s+.03,.07,.03,1)})}function E1(n=N.white){return dt(e=>{e.side(n,[[0,.3],[0,1.15],[-.12,1.45],[-.5,1.95],[-.95,2.22],[-1.4,2.3],[-2.4,2.3],[-2.4,.3]],0,1.5),e.side(N.glass,[[-.1,1.42],[-.5,1.96],[-.62,2.02],[-.62,1.36],[-.16,1.36]],0,1.3),e.side(N.glass,[[-.3,1.4],[-.62,1.85],[-1.5,1.9],[-1.5,1.4]],0,1.53),e.box(N.dark,0,.42,-.05,1.4,.26,.14);for(let t of[-1,1])e.glow(15398655,t*.5,.82,.01,.36,.07,.04,0,0,t*.18),e.cyl(N.dark,t*.66,.38,-1.3,.38,.38,.24,12,0,nt/2);e.box(N.iron,0,.2,-1.3,1.2,.3,2.2)})}function mh(n=N.white,e=N.red){return dt(t=>{t.box(n,0,1.42,-.5,1.5,1.68,1),t.box(N.iron,0,2.27,-.5,1.54,.06,1),t.box(N.dark,0,.4,-.5,1.2,.4,1);for(let i of[-1,1])t.box(e,i*.755,1,-.5,.02,.22,1),t.glow(N.amber,i*.775,2.26,-.5,.04,.05,1)})}function A1(){return dt(n=>{for(let e of[-1,1])n.cyl(N.dark,e*.64,.38,0,.38,.38,.26,12,0,nt/2),n.cyl(N.steel,e*.78,.38,0,.18,.18,.02,8,0,nt/2)})}function C1(){return dt(n=>{n.box(N.white,0,1.42,-.05,1.5,1.68,.1),n.box(N.grey,0,1.42,.005,.03,1.6,.02);for(let e of[-1,1])n.box(N.grey,e*.35,1.42,.01,.04,1.5,.02),n.glow(N.hot,e*.55,.75,.02,.25,.12,.03)})}function R1(){return dt(n=>{n.side(N.dark,[[1.3,-.3],[1.3,0],[.2,.4],[-1.3,.12],[-1.3,-.3]],0,1.56),n.side(N.steel,[[1.2,-.22],[1.2,-.04],[.2,.32],[-1.2,.07],[-1.2,-.22]],0,1.58)})}function Zd(){return dt(n=>{n.side(N.steel,[[0,.45],[0,1.15],[-2.1,2.3],[-4.6,1.85],[-4.6,.45]],0,1.56),n.side(N.glass,[[-.45,1.41],[-1.95,2.23],[-2,2.15],[-.55,1.36]],0,1.38),n.side(N.glass,[[-.8,1.4],[-2.1,2.12],[-3.3,1.92],[-3.3,1.4]],0,1.59),n.glow(15793407,0,1.13,.02,1.56,.09,.05,0,0,0,2),n.box(N.dark,0,.6,-.02,1.56,.36,.12),n.box(N.iron,0,.28,-2.3,1.2,.3,4.3);for(let e of[-1,-3.7])for(let t of[-1,1])n.cyl(N.dark,t*.7,.45,e,.45,.45,.22,12,0,nt/2),n.cyl(N.grey,t*.82,.45,e,.26,.26,.02,6,0,nt/2)})}function gh(){return dt(n=>{n.box(N.white,0,.2,0,.34,.4,.26),n.box(N.iron,0,.24,.135,.22,.14,.02),n.glow(N.hot,0,.42,0,.3,.04,.2)})}function Jd(n){return dt(e=>{e.box(N.iron,0,0,0,.9,.24,.3),e.glow(n,0,.14,0,.9,.05,.12);for(let t of[-1,1])e.box(N.steel,t*.4,.2,0,.08,.3,.3)})}function I1(n=.8){return dt(e=>{let t=-n/2;e.box(N.dark,0,2.1,t,.9,4.2,n*.6);for(let i of[-1,1])e.box(N.grey,i*.6,2.1,t,.16,4.2,n);for(let i=0;i<5;i++){let s=i*.84;e.box(N.steel,0,s+.05,-.05,1.3,.1,.1),e.bar(N.steel,-.6,s+.05,.6,s+.89,-.05,.08)}e.box(N.iron,0,2.3,t,1.5,.9,n+.1);for(let i of[-1,1])e.box(N.dark,i*.55,2.3,.25,.3,.5,.6);e.glow(N.amber,0,2.3,.06,.7,.16,.04),e.glow(N.hot,0,4.3,t,.4,.2,.4),e.box(N.iron,0,.12,t,1.5,.24,n)})}function P1(n=.6){return dt(e=>{e.within(0,0,-n/2,0,0,0,1,t=>T1(t,.7,4.2)),e.glow(N.hot,0,1.78,-n/2+.72,.8,.06,.04)})}function L1(){return dt(n=>{n.box(N.iron,0,2.1,0,.14,4.2,.14),n.box(N.steel,0,2.3,0,1.6,3.7,.06);for(let e=0;e<6;e++)for(let t of[-1,1])n.box(N.cell,t*.39,.78+e*.61,.04,.72,.55,.03);n.glow(N.hot,0,.45,.05,1.6,.06,.04),n.glow(N.hot,0,4.15,.05,1.6,.06,.04)})}function D1(n=.9){return dt(e=>{let t=-n/2;e.box(N.iron,0,.4,t,1.5,.8,n),e.box(N.red,0,3.7,t,1.5,1,n);for(let i of[-1,1])e.cyl(N.steel,i*.55,2,t,.14,.14,2.6,10);e.box(N.grey,0,2.5,t,1.4,.6,n*.9),e.box(N.dark,0,1.5,t,1.1,1.4,n*.6);for(let i of[-1,1])e.glow(N.hot,0,1.5,t+n*.31,1.1,.1,.03,0,0,i*.8);e.cyl(N.steel,0,3,t,.3,.3,.5,12)})}function N1(n=.4){return dt(e=>{let t=-n/2;e.box(N.iron,0,1.275,t,1.6,.16,n);for(let i=-2;i<=2;i++)e.glow(N.violet,i*.32,1.275,.01,.16,.1,.03,0,0,.5);for(let i of[-1,1])e.box(N.grey,i*.75,.6,t,.07,1.2,.1);e.chev(N.violet,0,1.62,0,1,.16),e.chev(N.violet,0,.8,0,-1,.16)})}function U1(n=.5){return dt(e=>{let t=-n/2;e.box(N.iron,0,.05,t,1,.1,n);for(let i=0;i<3;i++)e.ring(N.dark,0,.13+i*.08,t,.2,.05,2*nt,nt/2);e.box(N.white,.38,.24,t,.2,.3,.2),e.box(N.red,.38,.26,t+.105,.1,.16,.02),e.box(N.dark,-.3,.16,t,.4,.08,.08)})}function F1(){return dt(n=>{n.within(0,1.97,-1.6,nt/2,0,0,1,e=>e.lathe(N.white,[[.72,0],[.72,.5],[.6,1],[.35,1.4],[0,1.62]],0,0,0,16)),n.cyl(N.dark,0,1.97,-1.75,.73,.73,.3,16,nt/2),n.cyl(N.dark,0,1.97,-.02,.3,.3,.04,16,nt/2),n.chev(N.cyan,0,1.97,.03,-1,.22)})}function O1(){return dt(n=>{n.cyl(N.white,0,1.97,-.5,.72,.72,1,16,nt/2),n.glow(N.cyan,0,1.27,-.5,.5,.05,1)})}function B1(){return dt(n=>{n.cyl(N.dark,0,1.97,0,.74,.74,.25,16,nt/2);for(let e of[-1,1])n.box(N.iron,e*.76,.8,0,.07,1.6,.12)})}function xh(){return dt(n=>{n.cyl(N.gold,0,0,0,.2,.2,.05,18,nt/2,0,.35),n.cyl(16769162,0,0,0,.088,.088,.058,4,nt/2,0,.7),n.ring(16769162,0,0,0,.19,.022,2*nt,0,0,0,.5)})}var _h=[0,4245759,8257386,16743136,16747050];function k1(n){return dt(e=>e.ring(n,0,0,0,.5,.035,2*nt,0,0,0,1.2))}function yh(n){return dt(e=>{let t=_h[n];if(n===1)e.cyl(N.iron,0,-.22,0,.18,.2,.08,12),e.ring(t,0,.02,0,.2,.055,nt,0,0,nt/2,.35),e.box(16726832,.2,-.02,0,.08,.22,.08,0,0,0,.4),e.box(3900159,-.2,-.02,0,.08,.22,.08,0,0,0,.4);else if(n===2){e.box(N.steel,0,-.12,0,.3,.12,.2,0,0,0,.3);for(let i of[-1,1])e.box(N.cell,i*.27,-.12,0,.22,.03,.2,0,0,0,.6);e.box(N.dark,0,.13,-.03,.5,.32,.02),e.text(t,"2X",0,.13,0,.22,1.2)}else if(n===3)for(let i of[-1,1])e.cyl(N.white,i*.14,.14,0,.1,.1,.2,10,0,0,.3),e.cyl(N.iron,i*.14,-.04,0,.05,.12,.18,10),e.cyl(t,i*.14,-.24,0,.09,0,.22,8,0,0,1.4);else e.cyl(N.steel,0,.08,0,.07,.09,.42,12,0,0,.25),e.cyl(N.white,0,.32,0,.02,.07,.12,10),e.box(N.dark,.1,-.02,0,.04,.16,.18),e.box(N.dark,-.1,-.02,0,.04,.16,.18),e.cyl(t,0,-.28,0,.12,0,.18,10,0,0,1.5)})}function z1(){return dt(n=>{n.cyl(N.green,0,0,0,.17,.17,.04,6,nt/2,0,.9),n.cyl(N.dark,0,0,0,.12,.12,.06,6,nt/2),n.cyl(N.green,0,0,0,.075,.075,.065,6,nt/2,0,1)})}function V1(){return dt(n=>{n.side(N.steel,[[-.8,-.04],[-.75,.02],[-.3,.06],[.7,.04],[.75,-.05]],0,.66),n.glow(N.cyan,0,-.07,0,.7,.04,1.45),n.glow(N.hot,0,0,.76,.6,.04,.03)})}function H1(){return dt(n=>{n.cyl(N.amber,0,-.16,0,.055,0,.34,8,0,0,1.6),n.cyl(16773583,0,-.09,0,.03,0,.18,8,0,0,2)})}function G1(){return dt(n=>n.ring(_h[1],0,0,0,.5,.012,2*nt,0,0,0,1.3))}function jd(){return dt(n=>{n.ball(N.iron,0,1.32,0,.2,.2,.13),n.cyl(N.dark,0,1.12,0,.13,.11,.3,10),n.ball(N.dark,0,.96,0,.16,.1,.11),n.glow(N.hot,0,1.33,.13,.16,.03,.02,0,0,0,1.5),n.glow(N.hot,0,1.33,-.13,.16,.03,.02,0,0,0,1.5),n.cyl(N.dark,0,1.53,0,.04,.05,.1,8),n.ball(789776,0,1.67,0,.1,.13,.12),n.glow(N.hot,0,1.69,-.11,.13,.03,.03,0,0,0,1.5);for(let e of[-1,1])n.ball(N.red,e*.23,1.44,0,.06,.06,.06,.3)})}function $d(n){return dt(e=>{n?(e.cyl(N.iron,0,-.22,0,.075,.055,.44,8),e.cyl(N.dark,0,-.65,.04,.05,.04,.44,8,.12),e.box(N.dark,0,-.9,-.02,.1,.07,.22)):(e.cyl(N.iron,0,-.14,0,.05,.04,.28,8),e.cyl(N.dark,0,-.28,-.12,.04,.035,.26,8,nt/2),e.ball(N.dark,0,-.28,-.27,.045))})}function x2(n,e,t=8){let i=document.createElement("canvas");i.width=512,i.height=96;let s=i.getContext("2d");s.fillStyle="#0c0e12",s.fillRect(0,0,512,96),s.fillStyle=e,s.font="bold 58px Arial, sans-serif",s.textAlign="center",s.textBaseline="middle","letterSpacing"in s&&(s.letterSpacing="14px"),s.fillText(n,263,51,470);let r=new $a(i);return r.colorSpace=Lt,new pt(new qn(t,t*96/512),new Yt({map:r,color:14540253}))}function W1(){return dt(n=>{n.box(N.iron,0,-.2,-5,3.1,.4,10),n.box(N.dark,0,.01,-5,2.7,.02,10);for(let e of[-1,1])n.box(N.grey,e*1.5,.16,-5,.08,.3,10),n.glow(N.amber,e*1.5,.33,-5,.05,.03,10);for(let e of[-1.5,-4.5,-7.5])n.box(N.steel,0,.025,e,.1,.01,1.4);n.box(N.iron,0,-9,-5,.7,17.5,.7),n.box(N.iron,0,-.7,-5,2.4,.6,1)})}function X1(){return dt(n=>w1(n,2.6,44))}function q1(n){let e=new wt,t=dt(s=>{s.box(N.iron,0,-3.3,0,9,.6,20),s.glow(n%2?N.cyan:N.red,4.5,-3.2,0,.08,.12,20);for(let r of[-8,8])for(let o of[-3.5,3.5])s.box(N.iron,o,-14,r,.6,21,.6);if(n===0)s.within(-2,-3,-3,0,0,0,1,r=>w1(r,3.4,24)),s.cyl(N.grey,2.2,-2.3,-3,2.2,2.4,1.4,16),s.within(2.2,-1.6,-3,0,0,0,1,r=>{r.cyl(N.steel,0,5,0,1.5,1.5,10,16),r.cyl(N.dark,0,10.2,0,1.52,1.52,.5,16),r.within(0,10.4,0,0,0,0,1,o=>p2(o,1.5,11))}),s.within(0,-3,6,0,0,0,1,r=>S1(r,.8,13));else if(n===1){s.box(N.white,-1,1,0,6,8,18),s.box(N.red,2.02,3.6,0,.06,.5,18),s.box(N.glass,2.02,-.2,0,.06,1.4,16),s.box(N.cell,-1,5.05,0,5,.1,16);for(let r of[-6,0,6])s.within(3.3,-3,r,0,nt/2,0,.6,b1)}else if(n===2){for(let r=0;r<5;r++)s.within(-1,-3,-7+r*3.5,0,nt/2,0,1.5,o=>g2(o));for(let r of[-5.2,1.8])s.within(1.6,-3,r,0,nt,0,.75,b1);for(let r of[-8,8])s.box(N.white,0,.5,r,.3,7,.3);s.box(N.cell,0,4.1,0,7,.2,18,0,0,.08)}else{for(let r=0;r<4;r++)for(let o of[-2.2,1.6])s.within(o,-3,-7+r*4.6,0,nt/2,0,1,a=>m2(a,4,2.4,1.6));s.within(-2,-.6,0,0,0,0,1,r=>T1(r,1.4,4.5))}n===1?s.box(N.dark,2.05,2.1,0,.1,2.1,11.4):s.box(N.dark,4.55,-4.6,0,.2,2.1,11.4)});e.add(oi(t));let i=x2(xt.signs[n],n===1||n===2?"#ff3344":"#ffffff",11);return n===1?i.position.set(2.12,2.1,0):i.position.set(4.67,-4.6,0),i.rotation.y=nt/2,e.add(i),e}var ep=new Map;function vh(n){return ep.has(n)||ep.set(n,_2(n)),ep.get(n)}async function _2(n){let e=n+".mesh",t=Zo;t.itemStart(e);let i=await fetch(e);if(!i.ok)throw Error("Missing "+n);let s=await i.arrayBuffer();t.itemEnd(e);let[r,o]=new Uint32Array(s,0,2);if(r>=65536||o>3e5||s.byteLength!==8+20*r+2*o)throw Error("Invalid model");let a=new Float32Array(s,8,r*5),c=new Int8Array(s,8,r*20),l=new Uint8Array(s,8,r*20),u=new Float32Array(r*3),h=new Int8Array(r*3),f=new Uint8Array(r*3);for(let m=0;m<r;m++)for(let g=0;g<3;g++)u[m*3+g]=a[m*5+g],h[m*3+g]=c[m*20+12+g],f[m*3+g]=l[m*20+16+g];let d=new Dt;return d.setIndex(new lt(new Uint16Array(s,8+r*20,o),1)),d.setAttribute("position",new lt(u,3)),d.setAttribute("normal",new lt(h,3,!0)),d.setAttribute("color",new lt(f,3,!0)),d}var Mh=()=>new $t({vertexColors:!0,metalness:.47,roughness:.34,side:on});var{sin:Cc,PI:ea,max:tp,min:Y1}=Math,Ti=Pt.smoothstep,ai=new wt,vn,Ei,op,np,K1,yn=0,ip=!1,sp,Z1=new L,J1=new L,wi=new L,Rc=new L,j1=new L,$1=new Mt,Q1=new Mt,Ic=new Mt,rp=new rn,ex={},tx=[],y2=new L(0,1,0),v2=async n=>new pt(await vh(n),Mh()),M2=new Kt;function Pn(n,e,t,i,s,r,o,a,c=!1){let l=c?new Yt({color:e}):new $t({color:e,roughness:.4,metalness:.52}),u=new pt(M2,l);u.position.set(t,i,s),u.scale.set(r,o,a),n.add(u)}async function nx(n,e,t,i){Ei=e,op=t,[vn,K1,np]=await Promise.all(["rocket","truck","Rover"].map(v2)),n.add(vn,ai),ai.add(np),np.position.set(-5.3,.3,-4.6),Pn(ai,4670530,-5.43,.02,0,2.58,.56,18.2);for(let r of[-1,1]){Pn(ai,14163500,-5.43+1.19*r,.3,0,.1,.05,18.2),Pn(ai,5855318,0,-5.25,3.72*r,8.2,10.4,1.74),Pn(ai,3288619,0,-.35,3.72*r,8.5,.56,1.98);for(let o of[-1,1])Pn(ai,5394509,-5.43+.95*r,-5.5,7.9*o,.55,11,.69)}vn.visible=ai.visible=!1,Pn(vn,2566450,-4.62,20.5,0,.62,3,2.28),Pn(vn,527117,-4.97,20.5,0,.12,2.47,1.82),Pn(vn,4342600,-5.58,19.36,0,2.22,.21,2.38);for(let r of[-1,1]){Pn(vn,12450559,-5.03,20.5,.99*r,.06,2.6,.09,!0),Pn(vn,16736273,-5.63,19.51,1.11*r,2.05,.08,.12);let o=new wt;o.position.set(0,-1.65,1.7*r),tx.push(o),vn.add(o);for(let[a,c,l,u]of[[1.8,23,.2,6393343],[1.18,19,.54,9823999],[.79,12,1,16777215]]){let h=new pt(new Wi(a,.01,c,20),new Yt({color:u,transparent:!0,opacity:l,blending:yc,depthWrite:!1}));h.position.y=-c*.5,o.add(h)}}let s=gh();for(let r of i){let o=r.deck=new wt,a=r.pulse=new wt;r.g.add(o,a),Pn(o,3356736,0,-.23,-3,2.3,.34,6.5);for(let l of[-1,1])Pn(o,14163500,l*1.11,-.04,-2.96,.06,.08,6.56);let c=K1.clone();c.rotation.y=-ea/2,c.position.z=-2.87,o.add(c),Pn(o,13761535,0,.91,-.04,1.76,.07,.05,!0),Pn(a,16720654,0,.33,0,7.19,.06,.08,!0),Pn(a,16757319,0,.18,0,7.19,.03,.06,!0);for(let l of[-1,1]){let u=oi(s);u.position.x=l*3.7,a.add(u)}}}function ix({remaining:n,elapsed:e,clock:t,body:i,camera:s,lane:r,x:o}){if(!Number.isFinite(n)||n>92){vn.visible=ai.visible=!1,yn=0,ip=!1;return}yn||(yn=r<2?-1:1);let a=tp(0,e-1.58),c=Ti(a,0,.25),l=4.7*a*a,u=-3.5-tp(0,n-7);if(vn.visible=ai.visible=!0,vn.position.set(yn*12.5,-19.5+l,u),vn.rotation.y=yn>0?0:ea,ai.position.set(yn*12.5,-19.5,u),ai.rotation.y=vn.rotation.y,tx.forEach((_,E)=>{_.visible=c>0,_.scale.y=.02+c*(1+.07*Cc(43*e+E))}),J1.set(yn*6.9,.79,u),e<0){let _=1-Ti(n,7,24);if(!i&&_>0){let E=1-Ti(s.aspect,.54,1.45);s.position.z+=_*(2.7+5.16*E),s.position.y+=_*1.5,s.position.x+=_*yn*1.6,s.getWorldDirection(Rc).multiplyScalar(9).add(s.position),s.lookAt(Rc.lerp(wi.set((yn*6.9+o)*.5,1.06,-1.8),_)),s.updateMatrixWorld(),wi.copy(Ei.position).applyMatrix4(s.matrixWorldInverse);let C=Math.atan2(wi.x,-wi.z),w=.6*Math.atan(Math.tan(s.fov*ea/360)*s.aspect);Math.abs(C)>w&&s.rotateOnWorldAxis(y2,Math.sign(C)*w-C)}return}if(!ip){ip=!0,sp=s.fov,j1.copy(s.position),Q1.copy(s.quaternion),Z1.copy(Ei.position),$1.copy(Ei.quaternion);for(let[_,E]of Object.entries(op))ex[_]=E.quaternion.clone()}let h=Ti(e,0,.15),f=Y1(1,tp(0,(e-.13)/1.25)),d=Cc(f*ea),m=Cc(ea*Y1(e/.13,1)),g=Ti(e,1.38,1.85),x=Ti(e,1.28,1.46)*(1-Ti(e,1.46,1.8));Ei.position.lerpVectors(Z1,J1,f),Ei.position.y+=5.7*f*(1-f)+l-.2*m-.18*x,Ei.position.x+=yn*1.3*g,Ei.visible=g<.94,Ei.quaternion.slerpQuaternions($1,Ic.setFromEuler(rp.set(0,yn>0?0:ea,0)),Ti(f,0,1));function p(_,E,C,w){op[_].quaternion.slerpQuaternions(ex[_],Ic.setFromEuler(rp.set(E,C,w)),h)}p("Chest",.21*yn*d,0,-.14-.38*x-.3*m),p("Skull",0,-yn*.4*d,.13);for(let _=0;_<2;_++){let E=2*_-1,C=.28+d*(.74+E*.29)+x*.4+m*.46;p("Thigh"+_,.09*E,0,C+E*d*.25),p("Shin"+_,0,0,-2*C),p("Shoe"+_,0,0,C),p("Upper"+_,-E*(.58+.58*d-.38*g),0,.35+.7*d+.5*g-.93*m),p("Lower"+_,0,0,.5)}let S=Ti(e,0,.64),b=Ti(e,1.12,4.1);if(i)wi.copy(Ei.position),wi.x+=yn*(.18-2.15*g),wi.y+=.42+.01*Cc(e*42)*c,Ic.setFromEuler(rp.set(-.28-1.12*b,yn*(-.96*f+2.44*g),.04*Cc(12*e)*c,"YXZ"));else{Rc.copy(Ei.position).lerp(wi.copy(vn.position).setY(vn.position.y+17.7),b);let _=1+.3*(1-Ti(s.aspect,.55,1.45));wi.set(-yn*(5.6+2.5*b),2.15-18.9*b,(7.7+45*b)*_).add(Rc),s.position.copy(wi),s.lookAt(Rc),Ic.copy(s.quaternion)}s.position.lerpVectors(j1,wi,S),s.quaternion.slerpQuaternions(Q1,Ic,S),s.fov=sp+(i?0:61-sp)*S,s.updateProjectionMatrix()}var bh=class extends Ki{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new dp(t)}),this.register(function(t){return new pp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new gp(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new _p(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new fp(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new mp(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new up(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new Ap(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ss.extractUrlBase(e);o=Ss.resolveURL(l,this.path)}else o=Ss.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ho(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===cx){try{o[rt.KHR_BINARY_GLTF]=new Cp(e)}catch(h){s&&s(h);return}r=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Up(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case rt.KHR_MATERIALS_UNLIT:o[h]=new hp;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Rp(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[h]=new Ip;break;case rt.KHR_MESH_QUANTIZATION:o[h]=new Pp;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function b2(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},up=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new ke(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],hn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Js(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new gc(u),l.distance=h;break;case"spot":l=new mc(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ji(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},hp=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return Yt}extendParams(e,t,i){let s=[];e.color=new ke(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],hn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Lt))}return Promise.all(s)}},fp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},dp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Un}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(a,a)}return Promise.all(r)}},pp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Un}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},mp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Un}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},gp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Un}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],hn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Lt)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},xp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Un}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},_p=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Un}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(a[0],a[1],a[2],hn),Promise.all(r)}},yp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Un}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},vp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Un}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(a[0],a[1],a[2],hn),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Lt)),Promise.all(r)}},Mp=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Un}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},bp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Un}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Sp=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Tp=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},wp=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},Ep=class{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},Ap=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==ci.TRIANGLES&&l.mode!==ci.TRIANGLE_STRIP&&l.mode!==ci.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let m of h){let g=new Ze,x=new L,p=new Mt,S=new L(1,1,1),b=new Tr(m.geometry,m.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&x.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&S.fromBufferAttribute(c.SCALE,_),b.setMatrixAt(_,g.compose(x,p,S));for(let _ in c)if(_==="_COLOR_0"){let E=c[_];b.instanceColor=new Ys(E.array,E.itemSize,E.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);Et.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),d.push(b)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},cx="glTF",Pc=12,sx={JSON:1313821514,BIN:5130562},Cp=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Pc),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==cx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Pc,r=new DataView(e,Pc),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===sx.JSON){let l=new Uint8Array(e,Pc+o,a);this.content=i.decode(l)}else if(c===sx.BIN){let l=Pc+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Rp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Dp[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Dp[u]||u.toLowerCase();if(o[u]!==void 0){let f=i.accessors[e.attributes[u]],d=ta[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let m in d.attributes){let g=d.attributes[m],x=c[m];x!==void 0&&(g.normalized=x)}h(d)},a,l,hn,f)})})}},Ip=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Pp=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},Sh=class extends ys{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(i-t)/u,f=h*h,d=f*h,m=e*l,g=m-l,x=-2*d+3*f,p=d-f,S=1-x,b=p-f+h;for(let _=0;_!==a;_++){let E=o[g+_+a],C=o[g+_+c]*u,w=o[m+_+a],R=o[m+_]*u;r[_]=S*E+b*C+x*w+p*R}return r}},S2=new Mt,Lp=class extends Sh{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return S2.fromArray(r).normalize().toArray(r),r}},ci={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ta={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},rx={9728:jt,9729:un,9984:Mu,9985:Wo,9986:Dr,9987:bi},ox={33071:zi,33648:wo,10497:Hi},ap={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Dp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Qs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},T2={CUBICSPLINE:void 0,LINEAR:vr,STEP:yr},cp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function w2(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new $t({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Mi})),n.DefaultMaterial}function zr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function ji(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function E2(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(i){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function A2(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function C2(n){let e,t=n.extensions&&n.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+lp(t.attributes):e=n.indices+":"+lp(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+lp(n.targets[i]);return e}function lp(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Np(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function R2(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var I2=new Ze,Up=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new b2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new Rr(this.options.manager):this.textureLoader=new xc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ho(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return zr(r,a,s),ji(a,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(Ss.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=ap[s.type],a=ta[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new lt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=ap[s.type],l=ta[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,g,x;if(d&&d!==h){let p=Math.floor(f/d),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,b=t.cache.get(S);b||(g=new l(a,p*d,s.count*d/u),b=new Lo(g,d/u),t.cache.add(S,b)),x=new Do(b,c,f%d/u,m)}else a===null?g=new l(s.count*c):g=new l(a,f,s.count*c),x=new lt(g,c,m);if(s.sparse!==void 0){let p=ap.SCALAR,S=ta[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,E=new S(o[1],b,s.sparse.count*p),C=new l(o[2],_,s.sparse.count*c);a!==null&&(x=new lt(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let w=0,R=E.length;w<R;w++){let v=E[w];if(x.setX(v,C[w*c]),c>=2&&x.setY(v,C[w*c+1]),c>=3&&x.setZ(v,C[w*c+2]),c>=4&&x.setW(v,C[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=m}return x})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=rx[f.magFilter]||un,u.minFilter=rx[f.minFilter]||bi,u.wrapS=ox[f.wrapS]||Hi,u.wrapT=ox[f.wrapT]||Hi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==jt&&u.minFilter!==un,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(g){let x=new qt(g);x.needsUpdate=!0,f(x)}),t.load(Ss.resolveURL(h,r.path),m,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),ji(h,o),h.userData.mimeType=o.mimeType||R2(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new Fo,Rn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new Ks,Rn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return $t}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},c=r.extensions||{},l=[];if(c[rt.KHR_MATERIALS_UNLIT]){let h=s[rt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new ke(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],hn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Lt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=on);let u=r.alphaMode||cp.OPAQUE;if(u===cp.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===cp.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Yt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new de(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Yt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Yt){let h=r.emissiveFactor;a.emissive=new ke().setRGB(h[0],h[1],h[2],hn)}return r.emissiveTexture!==void 0&&o!==Yt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Lt)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),ji(h,r),t.associations.set(h,{materials:e}),r.extensions&&zr(s,h,r),h})}createUniqueName(e){let t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return ax(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=C2(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=ax(new Dt,l,t),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?w2(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,m=u.length;d<m;d++){let g=u[d],x=o[d],p,S=l[d];if(x.mode===ci.TRIANGLES||x.mode===ci.TRIANGLE_STRIP||x.mode===ci.TRIANGLE_FAN||x.mode===void 0)p=r.isSkinnedMesh===!0?new Ya(g,S):new pt(g,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),x.mode===ci.TRIANGLE_STRIP?p.geometry=Yd(p.geometry,wc):x.mode===ci.TRIANGLE_FAN&&(p.geometry=Yd(p.geometry,Ko));else if(x.mode===ci.LINES)p=new Er(g,S);else if(x.mode===ci.LINE_STRIP)p=new wr(g,S);else if(x.mode===ci.LINE_LOOP)p=new Za(g,S);else if(x.mode===ci.POINTS)p=new Ja(g,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(p.geometry.morphAttributes).length>0&&A2(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ji(p,r),x.extensions&&zr(s,p,x),t.assignFinalMaterial(p),h.push(p)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&zr(s,h[0],r),h[0];let f=new wt;r.extensions&&zr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Xt(Pt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new bs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),ji(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new Ze;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ka(a,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],m=s.samplers[d.sampler],g=d.target,x=g.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,S=s.parameters!==void 0?s.parameters[m.output]:m.output;g.node!==void 0&&(o.push(this.getDependency("node",x)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",S)),l.push(m),u.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],m=h[2],g=h[3],x=h[4],p=[];for(let b=0,_=f.length;b<_;b++){let E=f[b],C=d[b],w=m[b],R=g[b],v=x[b];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let M=i._createAnimationTracks(E,C,w,R,v);if(M)for(let P=0;P<M.length;P++)p.push(M[P])}let S=new fc(r,void 0,p);return ji(S,s),S})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(i.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,I2)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new No:l.length>1?u=new wt:l.length===1?u=l[0]:u=new Et,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),ji(u,r),r.extensions&&zr(i,u,r),r.matrix!==void 0){let h=new Ze;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new wt;i.name&&(r.name=s.createUniqueName(i.name)),ji(r,i),i.extensions&&zr(t,r,i);let o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof Rn||f instanceof qt)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Qs[r.path]===Qs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Qs[r.path]){case Qs.weights:l=Xi;break;case Qs.rotation:l=qi;break;case Qs.translation:case Qs.scale:l=Yi;break;default:switch(i.itemSize){case 1:l=Xi;break;case 2:case 3:default:l=Yi;break}break}let u=s.interpolation!==void 0?T2[s.interpolation]:vr,h=this._getArrayFromAccessor(i);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+Qs[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Np(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof qi?Lp:Sh;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function P2(n,e,t){let i=e.attributes,s=new Wn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),a.normalized){let u=Np(ta[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,c=new L;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let g=Np(ta[f.componentType]);c.multiplyScalar(g)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new Nn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function ax(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(let o in i){let a=Dp[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return ct.workingColorSpace!==hn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),ji(n,e),P2(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?E2(n,e.targets,t):n})}var{sin:Ye,cos:Zt,pow:L3,PI:On,exp:Fp,abs:Vr,max:li,min:Ch}=Math,tr=2*On,kt=new Po,We=new Xt(54,1,.038,205),ui=new ch({antialias:!0,powerPreference:"high-performance"});ui.toneMapping=yu;ui.toneMappingExposure=.98;document.body.prepend(ui.domElement);var Op=1,es=1,L2=[74e4,17e5,26e5];function Uc(n=Op){Op=n,We.aspect=innerWidth/innerHeight,We.updateProjectionMatrix(),ui.setPixelRatio(Math.min([2,2.4,3][es],devicePixelRatio,Math.sqrt(L2[es]/(innerWidth*innerHeight)))*Op),ui.setSize(innerWidth,innerHeight)}Uc();window.onresize=()=>Uc();kt.fog=new qa(15381911,.0168);kt.add(new dc(15331327,12350291,1.08));var Ai=new Js(16771278,3.02);Ai.position.set(-7,7,-5);kt.add(Ai);var gx=new Js(16773085,.76);gx.position.set(2,4,6);kt.add(gx);Ai.shadow.mapSize.set(1024,1024);Object.assign(Ai.shadow.camera,{left:-4.15,right:4.15,top:4.15,bottom:-4.15,near:.2,far:23});Ai.shadow.camera.updateProjectionMatrix();Ai.shadow.normalBias=.007;Ai.shadow.bias=-16e-5;ui.shadowMap.type=_c;var lx=null;function Gp(n){es=Math.max(0,Math.min(2,n|0)),ui.shadowMap.enabled=Ai.castShadow=es===2;let e=Math.min(ui.capabilities.getMaxAnisotropy(),[1,2,4][es]);for(let t of[Nc.map,Nc.normalMap,Xp.map])t.anisotropy!==e&&(t.anisotropy=e,t.needsUpdate=!0);es||_x(),Uc()}var $i=null,Th=-1,ux=!1,hx=new Mt,na=new Mt,xx=new Po,D2=new bs(-1,1,1,-1,0,1),er={frame:{value:null},shape:{value:new de},readout:{value:new L},barrel:{value:0},tick:{value:0},fringe:{value:0}},N2=new xn({uniforms:er,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:`varying vec2 field;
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
 }`});xx.add(new pt(new qn(2,2),N2));function _x(){$i?.dispose(),$i=er.frame.value=null}function yx(n,e=!1,t=n-Th){if(es===2&&ut.children.length&&lx!==ut.children[0]){lx=ut.children[0],ut.traverse(o=>{o.isMesh&&(o.castShadow=o.receiveShadow=!0)});for(let o of Yp)o.receiveShadow=!0}if(ui.render(kt,We),!es||es===1&&!e){Th=-1;return}let{width:i,height:s}=ui.domElement;(!$i||$i.image.width!==i||$i.image.height!==s)&&(_x(),$i=new ja(i,s),$i.minFilter=$i.magFilter=un,er.frame.value=$i,er.shape.value.set(i*i,s*s).divideScalar(i*i+s*s)),ui.copyFramebufferToTexture($i);let r=er.readout.value;if(na.copy(hx).invert().multiply(We.quaternion),ux===e&&Th>=0&&t>0&&t<.1&&Math.abs(na.w)>.997){let o=(e?.004:.0015)*Math.sign(na.w)/t;r.set(na.y*o/We.aspect,-na.x*o,na.z*o).clampScalar(-.009,.009)}else r.setScalar(0);hx.copy(We.quaternion),Th=n,ux=e,er.tick.value=Math.floor(n*60)%512,er.barrel.value=e?.77:.035,er.fringe.value=es===2?e?78e-5:34e-5:0,ui.render(xx,D2)}function Ih(n=kt){let e=new wt;return n.add(e),e}function Cs(n,e,t,i=0,s=0,r=0){let o=new pt(e,t);return n.add(o),o.position.set(i,s,r),o}var Hr=(n,e=.22,t=.46)=>new $t({color:n,roughness:t,metalness:e}),U2=new Kt,fx=new Zs(1,28,16);function Qi(n,e,t,i,s,r,o,a){let c=Cs(n,U2,e,t,i,s);return c.scale.set(r,o,a),c}var Dc=Hr(5328457),F2=Hr(15781789,.56,.29),kp=Hr(1579549,.43,.31),vx=Hr(14163500),O2=Hr(11315620,.69,.29),B2=new Yt({color:15135999}),zp=new Rr;function Vp(n,e=!0){let t=zp.load(n+".jpg");return e&&(t.colorSpace=Lt),t.wrapS=t.wrapT=Hi,t}var Mx=Hr(16777215,.38,.55);Mx.vertexColors=!0;function k2(n){let e=[];for(let t of n.children){t.updateMatrix();let i=t.geometry.clone().applyMatrix4(t.matrix),s=new lt(new Float32Array(i.attributes.position.count*3),3);for(let r=0;r<s.count;r++)t.material.color.toArray(s.array,r*3);i.setAttribute("color",s),e.push(i)}return n.clear(),Cs(n,uh(e),Mx),e.forEach(t=>t.dispose()),n}var Ah=Ai.position.clone().normalize(),bx=new Float32Array(256*128*4);for(let n=0;n<128;n++)for(let e=0;e<256;e++){let t=tr*((e+.5)/256-.5),i=On*((n+.5)/128-.5),s=Ye(i),r=Zt(i),o=li(0,1-r*Zt(t)*Ah.x-s*Ah.y-r*Ye(t)*Ah.z),a=s>.16+.105*Ye(6*t)+.045*Ye(17*t)+.012*Ye(65*t),c=a?.34+1.18*Fp(-2.3*s):.19+.07*Ye(24*t+3*Ye(s*13))+.042*Zt(155*s),l=a?.64*Fp(-17*o)+32*Fp(-1350*o):0;bx.set([c+l,c*(a?.75:.51)+l,c*(a?.61:.32)+l,1],4*(n*256+e))}var Wp=new Sr(Uint16Array.from(bx,Va.toHalfFloat),256,128,In,$s);Wp.mapping=Go;Wp.needsUpdate=!0;kt.environment=Wp;kt.environmentIntensity=.73;var Sx=Cs(kt,new Zs(169,36,22),new xn({side:fn,depthWrite:!1,uniforms:{key:{value:Ah},sector:{value:0}},vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;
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
 }`})),Nc=new $t({map:Vp("rock"),normalMap:Vp("cliffs",!1),vertexColors:!0,roughness:.96});Nc.normalScale.set(.77,-.77);var Xp=new Vo({map:Vp("sand"),vertexColors:!0}),Rh=[],As=168;function Tx(n,e){let t=Pt.smoothstep(Vr(n),17,26);return-18.8-4.65*Pt.smoothstep(Vr(n),3,7)+t*(3.3+.92*Ye(7*e+n*.3)+.71*Zt(13*e-.24*n)+.28*Ye(49*e+n))+.063*Ye(2.2*n+14*e+1.4*Ye(e*7))+.035*Zt(4*n-26*e)}for(let n=0;n<8;n++){let e=Ih();Rh.push(e);let t=new qn(52,21,48,24),i=t.attributes,s=new lt(new Float32Array(i.position.count*3),3);for(let u=0;u<i.position.count;u++){let h=i.position.getX(u),f=(n*21+10.5-i.position.getY(u))/As,d=tr*f,g=(.76+.13*Ye(h*.52+5*d)+.081*Zt(h*.91-13*d))*(1-.61*Pt.smoothstep(Vr(h),3,12));i.position.setZ(u,Tx(h,d)),i.uv.setXY(u,h*.091+.08*Ye(d*5),f*15+.11*Ye(h*.47)),s.setXYZ(u,.6*g,.253*g,.13*g)}t.setAttribute("color",s),t.computeVertexNormals(),Cs(e,t,Xp).rotation.x=-On/2;let r=[],o=[],a=[],c=[];for(let u of[-1,1])for(let h=0;h<=46;h++)for(let f=0;f<=42;f++){let d=(n*21+f*.5)/As,m=tr*d+1.7*u,g=h*1.06-24,x=Ye(4*m+g*.03)+.45*Ye(9*m+.4)+.27*Ye(19*m-g*.084)+.083*Zt(55*m+.27*g),p=g+Ch(1,h*.13)*(4.3*Zt(6*m)+2.4*Ye(11*m)+.73*Ye(42*m)+.27*Ye(97*m)),S=p+.6*Ye(m*5)+.43*Zt(8*m+.4*p),b=.48*Ye(S*1.76)+.16*Ye(S*4.27)+.095*Zt(S*9.2),_=13.2+5*x+2.8*Ye(3*m)+b+g*.16+li(0,g-4)*.45,E=Vr(Ye(37*m+.055*p+.28*Ye(9*m)))**.32,C=li(18.7,_+11.6)+.18*Zt(131*m+p*.35)+.93*(1-E),w=r.length/3;r.push(u*C,p,f*.5-10.5);let R=li(.13,(.94+.13*Ye(3*S)+.071*Ye(9*S)+.2*Zt(7*m)-.25*li(0,x))*(.39+.61*Ch(1,h*.062))*(.65+.35*E)),v=.5+.5*Ye(S*.7+.95*Ye(m*9));o.push((1.01-.34*v)*R,(.436-.084*v)*R,.242*R),a.push(15*d+.114*Ye(m*6)+.019*p,S*.089+.05*Ye(m*4)),h&&f&&(u<0?c.push(w-44,w-1,w,w-44,w,w-43):c.push(w-44,w,w-1,w-44,w-43,w))}let l=new Dt;for(let[u,h,f]of[["position",r,3],["color",o,3],["uv",a,2]])l.setAttribute(u,new gt(h,f));l.setIndex(c),l.computeVertexNormals(),Cs(e,l,Nc)}var wh=new L,z2=new L;Rh.forEach((n,e)=>{let t=n.children[1].geometry.attributes.normal,i=Rh[(e+1)%8].children[1].geometry.attributes.normal;for(let s=0;s<94;s++){let r=43*s;wh.fromBufferAttribute(t,r+42).add(z2.fromBufferAttribute(i,r)).normalize();for(let[o,a]of[[t,r+42],[i,r]])o.setXYZ(a,wh.x,wh.y,wh.z)}});var qp=new qn(1,1,320,12),V2=qp.attributes.position;for(let n=0;n<=12;n++)for(let e=0;e<=320;e++){let t=tr*e/320,i=n/12,s=65+59*i+4*Ye(7*t+.8*i),r=-22+i*(39+8*Ye(t*5)+6*Ye(13*t+i)+3*Ye(39*t)+.82*Zt(113*t))+3*Ye(i*13+3*t);V2.setXYZ(n*321+e,s*Zt(t),r,s*Ye(t))}qp.computeVertexNormals();Cs(kt,qp,new Vo({color:9589816,side:on}));var Ln=n=>(n-1.5)*1.76,wx=[],ia=23.5,Yn=Ih();for(let n of[-.47,-.25,-.12])Qi(Yn,Dc,0,n,0,8.35,n===-.25?.38:.055,.49);for(let n=0;n<4;n++){let e=Ln(n);Qi(Yn,kp,e,-.083,0,.45,.09,.52);for(let t of[-1,1])Qi(Yn,O2,e+t*.136,-.039,0,.06,.14,.21),Qi(Yn,vx,e+t*.14,-.3,.255,.065,.27,.017).rotation.z=.43}for(let n of[-1,1]){Qi(Yn,Dc,1.9*n,-10,0,.21,20,.31),Qi(Yn,Dc,2.87*n,-1.52,0,.15,3.01,.21).rotation.z=-n*.73,Qi(Yn,vx,4*n,-.3,0,.41,.45,.54),Qi(Yn,Dc,4*n,.14,0,.05,.52,.05),Qi(Yn,B2,4*n,.42,0,.082,.12,.082);for(let e=0;e<4;e++)Qi(Yn,Dc,0,-2.34-4*e,0,.109,5.48,.12).rotation.z=n*.75}k2(Yn);for(let n=0;n<6;n++){let e=Yn.clone();kt.add(e),wx.push(e)}Yn.removeFromParent();var H2=[0,1,2,3,1,0].map((n,e)=>{let t=q1(n),i=e%2===0;return t.position.x=i?-13.5:13.5,t.rotation.y=i?0:On,kt.add(t),t}),Yp=[],Ex=Hr(8947587,.73,.29),Ax={value:0};Ex.onBeforeCompile=n=>{n.uniforms.lay=Ax,n.vertexShader=`varying vec2 cableUV;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   cableUV=uv;`),n.fragmentShader=`uniform float lay;varying vec2 cableUV;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   float a=6.2831853*(cableUV.x*8.+cableUV.y*1560.+lay);
   float strand=(1.-smoothstep(.44,3.3,fwidth(a)))*(.55*cos(a)+.15*sin(2.*a));
   diffuseColor.rgb*=.88+strand;`)};for(let n=0;n<4;n++){let e=new Wi(.032,.032,117,10,234,!0);e.rotateX(-On/2),e.translate(0,0,-49.5);let t=Cs(kt,e,Ex,Ln(n),0,0);Yp.push(t)}var Kp=1,Cx=!0,dx=!1,Rx=()=>!1,Ix=n=>{Kp=n?0:1},Px=n=>{Cx=n},Lx=n=>{Rx=n},an=n=>Kp*-.39*Zt(On*n/ia)**2;function Dx(n,e,t,i){Ax.value=n/.075%1,Rh.forEach((r,o)=>r.position.z=((o*21+n+147)%As+As)%As-147),wx.forEach((r,o)=>r.position.z=((n+ia/2+o*ia+110)%(6*ia)+6*ia)%(6*ia)-110),H2.forEach((r,o)=>{let a=r.position.z=((n+o*28+150)%As+As)%As-150;r.visible=Cx&&!Rx(n-a)});let s=!Kp&&!t;if(!s||!dx)for(let r of Yp){let o=r.geometry.attributes.position;for(let a=0;a<=234;a++){let c=o.getZ(a*11),l=an(n-c)-t*li(0,1-Vr(r.position.x-e))*li(0,1-Vr(c)/8);for(let u=0;u<11;u++)o.setY(a*11+u,l+.032*Zt(tr*u/10))}o.needsUpdate=!0}dx=s,Sx.position.copy(We.position)}var ut=Ih(),Vt={},G2=[14604490,13780772,3437995,14002791,4277578],Hp;function Ph(n){if(!Hp)return;let e=Hp.color.setHex(G2[n]);ut.traverse(t=>{if(!t.isSkinnedMesh)return;let{color:i,uv1:s}=t.geometry.attributes;for(let r=0;r<i.count;r++){let o=Pt.smoothstep(s.getX(r),.39,.58);i.setXYZ(r,e.r*(1-o)+.055*o,e.g*(1-o)+.06*o,e.b*(1-o)+.068*o)}i.needsUpdate=!0})}async function Nx(){let[n,e,t]=await Promise.all([new bh().loadAsync("Automaton.gltf"),zp.loadAsync("shell.jpg"),zp.loadAsync("normal.jpg")]),i=n.scene;ut.add(i),e.flipY=t.flipY=!1,e.colorSpace=Lt,i.traverse(o=>{if(o.isBone&&(Vt[o.name]=o),o.isSkinnedMesh){o.frustumCulled=!1;let a=o.geometry,c=a.attributes.uv1,l=new lt(new Float32Array(c.count*3),3);for(let u=0;u<c.count;u++){let h=Pt.smoothstep(c.getX(u),.39,.58);l.setXYZ(u,1-.94*h,.77-.704*h,.51-.43*h)}a.setAttribute("color",l),o.material=new $t({map:e,normalMap:t,vertexColors:!0,metalness:.39,roughness:.36})}});let{Chest:s,Skull:r}=Vt;s.attach(r);for(let o=0;o<2;o++){s.attach(Vt["Upper"+o]);for(let a of[["Thigh","Shin","Shoe"],["Upper","Lower","Wrist","Grip"]])for(let c=1;c<a.length;c++)Vt[a[c-1]+o].attach(Vt[a[c]+o])}for(let o=0;o<2;o++)Cs(Vt["Upper"+o],fx,kp,0,-.01,0).scale.set(.057,.058,.053),Cs(s,fx,kp,-.01,.4,(o*2-1)*.13).scale.set(.068,.082,.04);Hp=F2.clone(),await nx(kt,ut,Vt,sa)}var W2=Pt.clamp,px=new L(0,-1,0),Eh=new L,mx=new L,Lc=new L,X2=new L,Bp=new Mt;function Ux({x:n,travel:e,down:t,h:i,lift:s,lean:r,clock:o,load:a,menu:c,impact:l,compress:u,drive:h,tilt:f,direction:d,stride:m,phase:g}){ut.visible=!0;let x=an(e)-a,p=On*g,S=c?0:1,b=.032*Ye(p)+.068*r+.04*f,_=(.21*u+.15*l)*(1-.85*t),E=S*(1-t)*(1-s)*(1-u),C=.85-.37*t-.06*s-_-(.018*Zt(tr*g)*(1-E)+.035*Zt(tr*(g-.36))*E)+.03*h-.02*E,w=[];for(let v=0;v<2;v++){let M=v*2-1,P=((g+v)%2+2)%2,O=li(0,P-1),W=Ye(On*O)**2*(1-.78*u),D=m*(.5-P+2*Pt.smoothstep(O,0,1)),V=.159*W,F=-.28*W;if(E>0){let Ie=li(0,(P-.72)/1.28),Je=Pt.lerp,X=Ie>0?-.42+.72*Pt.smoothstep(Ie,.12,.95):.3-.72*P/.72,k=.36*Ye(On*Ie**.62)**1.6,j=Ie>0?-.5*(1-Pt.smoothstep(Ie,.3,.8))-.4*Ye(On*Ch(1,Ie*1.6))+.25*Ye(On*li(0,Ie*2-1)):-.5*Pt.smoothstep(P,.72*.6,.72);D=Je(D,X,E),V=Je(V,k,E),F=Je(F,j,E),W=Je(W,.35*Ye(On*Ie),E)}let ne=Pt.lerp(D,M*(d?d*.19:.22),s),q=e+(c?-ne:ne),ae=.092+(an(q)-an(e)+a*Vr(ne)/8)*(1-s)+V*(1-s)+s*(d?.14+M*d*.07:.21+M*.08),ve=M*(.1*W*(1-s)+.11*s-.1032)-b;C=Ch(C,ae+Math.sqrt(li(.01,.829**2-ne**2-ve**2))),w.push({forward:ne,z:ae,s:M,swing:W,across:ve,station:q,pitch:F})}ut.position.set(n+(c?-b:b),x+C+i,0),ut.rotation.set(0,c?-On/2:On/2,0,"YXZ");let R=-.068-.085*S-.06*E-.5*t-.9*_+.11*h+.02*Ye(2*p-.5);Vt.Chest.rotation.set(r,(.08+.08*E)*Zt(p-.25),R),Vt.Skull.rotation.set(-r*.86,.08*Ye(o*1.1)+.22*f,-R*.83-.09),w.forEach(({forward:v,z:M,s:P,swing:O,across:W,station:D,pitch:V},F)=>{Eh.set(v,M-C,W);let ne=W2(Eh.length(),.04,.8299),q=(ne*ne+.42**2-.41**2)/(2*ne);Lc.copy(Eh).normalize(),mx.set(1,0,.22*P).projectOnPlane(Lc).normalize(),Lc.multiplyScalar(q).addScaledVector(mx,Math.sqrt(li(0,.42**2-q**2)));let ue=Vt["Thigh"+F].quaternion.setFromUnitVectors(px,X2.copy(Lc).normalize());Bp.setFromUnitVectors(px,Eh.sub(Lc).normalize()),Vt["Shin"+F].quaternion.copy(ue).invert().multiply(Bp);let ae=Vt["Shoe"+F];ae.quaternion.copy(Bp).invert(),ae.rotateZ((c?-1:1)*Math.atan2(an(D+.08)-an(D-.08),.16)+V-.32*s);let ve=(.88-.3*S-.4*E-.31*t+.09*(1-E)*Ye(o*2.6+F)+.38*s+.49*l)*(1-.55*u-.64*h)-P*.23*f,Be=P*Zt(p-.2*E-.38*(1-E)),Je=(.14-.2*E+(.23+.36*S+.08*E)*Be)*(1-s)*(1-h)*(1-u)-.925*u+h*(d?1.33-.45*P*d:1.76)+.19*t+.14*s;Vt["Upper"+F].rotation.set(-P*ve-r,-P*(.14+.12*E),Je,"ZYX"),Vt["Lower"+F].rotation.set(-P*.17*(1-E),0,.46+.22*S+.8*E+.18*Be-.3*h-.31*u+.32*t),Vt["Wrist"+F].rotation.set(P*(.13+.17*s+.19*l)+r,0,.08*P*Ye(p-.65)+.14*l),Vt["Grip"+F].rotation.x=P*(.12+.24*t+.16*s+.19*u-.1*h)})}var q2=[fh(.45,1),dh(1.34,2.1,.3),ph(2.6,.4)].map(n=>(n.translate(0,0,.2),oi(n))),Y2=oi(xh().scale(.68,.68,.68)),K2=[yh(1).scale(.55,.55,.55),z1()],sa=Array.from({length:9},()=>{let n=Ih(),e=[],t=[];for(let s=0;s<3;s++){let r=Y2.clone();n.add(r),e.push(r)}for(let s=0;s<2;s++){let r=q2.map(o=>o.clone());n.add(...r),t.push(r)}let i=K2.map(s=>{let r=oi(s);return n.add(r),r.visible=!1,r});return{g:n,items:e,models:t,specials:i}});function Zp(n){Sx.material.uniforms.sector.value=n,kt.fog.color.setHex([15381911,12428970,3749174][n]),kt.fog.density=[.0168,.024,.005][n],Ai.color.setHex([16771278,16761488,16382719][n]),Ai.intensity=[3.02,2.26,4.26][n],kt.environmentIntensity=[.73,.59,.36][n];for(let e of[Nc,Xp])e.color.setRGB(...[[1,1,1],[.85,.91,1.05],[.57,1.18,2.02]][n])}function Fx(n,e){return Tx(n,tr*(10.5-e)/As)}var At={schema:2,rulesVersion:8,devSwitchDefault:!1,webDefault:!0,devSeed:62,tickHz:120,leadInMs:2e3,readMs:[1100,900,750],minWindowMs:[300,230,180],kinds:["jump","duck","either","block","deck","gap","trip"],motions:["static","oncoming","slide","fold","piston"],powers:["coin","magnet","amplifier","servos","thruster","sky"],hazards:[{id:"crate",kind:0,motion:0,lengthCm:50,lowCm:0,highCm:45},{id:"scanner",kind:1,motion:0,lengthCm:40,lowCm:125,highCm:270},{id:"array",kind:3,motion:0,lengthCm:40,lowCm:0,highCm:420},{id:"hauler",kind:4,motion:0,lengthCm:0,lowCm:0,highCm:230},{id:"ramp",kind:4,motion:0,lengthCm:0,lowCm:0,highCm:230},{id:"shuttle",kind:4,motion:1,lengthCm:0,lowCm:0,highCm:230},{id:"pulse",kind:0,motion:0,lengthCm:20,lowCm:0,highCm:45},{id:"split",kind:5,motion:0,lengthCm:260,lowCm:0,highCm:0},{id:"clamp",kind:3,motion:2,lengthCm:80,lowCm:0,highCm:420},{id:"duct",kind:1,motion:0,lengthCm:0,lowCm:125,highCm:270},{id:"wings",kind:3,motion:3,lengthCm:60,lowCm:0,highCm:420},{id:"piston",kind:3,motion:4,lengthCm:90,lowCm:0,highCm:420},{id:"broken",kind:5,motion:0,lengthCm:0,lowCm:0,highCm:0},{id:"beam",kind:2,motion:0,lengthCm:40,lowCm:120,highCm:135},{id:"sensor",kind:6,motion:0,lengthCm:50,lowCm:0,highCm:40}],bands:[[[0,0,850,1500],[2e4,18100,960,1337],[45e3,44225,1130,1162],[75e3,80930,1317,1025],[12e4,144605,1513,975],[18e4,241505,1717,931],[3e5,461825,1955,900]],[[0,0,1e3,1200],[2e4,21300,1130,1070],[45e3,52050,1330,930],[75e3,95250,1550,820],[12e4,170175,1780,780],[18e4,284175,2020,745],[3e5,543375,2300,720]],[[0,0,1200,1050],[2e4,25500,1350,930],[45e3,61750,1550,840],[75e3,111700,1780,780],[12e4,196750,2e3,750],[18e4,322750,2200,730],[3e5,598750,2400,715]]],mix:[[[0,10,0,0,0,0],[25e3,8,3,0,0,0],[5e4,3,6,2,0,0],[9e4,1,4,5,1,0],[15e4,0,2,5,3,0],[24e4,0,1,4,5,1]],[[0,10,0,0,0,0],[12e3,8,4,0,0,0],[28e3,2,6,4,0,0],[45e3,0,2,6,3,0],[75e3,0,0,5,6,0],[13e4,0,0,3,7,4],[2e5,0,0,2,7,10],[3e5,0,0,1,6,14]],[[0,6,4,0,0,0],[12e3,2,5,4,0,0],[3e4,0,2,6,3,0],[6e4,0,0,5,6,1],[12e4,0,0,2,7,10],[24e4,0,0,1,6,14]]],chunks:[{id:"yard_gate",tier:0,weight:3,beats:[[100,0,-1],[80,0,-1],[110,0,-1],[110,0,-1],[100,1,-1],[100,1,-1],[100,2,-1]],objects:[[3,1,1,0,1,0,0],[3,2,2,0,1,0,0],[0,0,0,2,2,0,0],[0,1,1,2,2,0,0],[1,2,2,2,2,0,0],[0,3,3,2,2,0,0],[1,0,0,3,3,0,0],[0,1,1,3,3,0,0],[0,2,2,3,3,0,0],[1,3,3,3,3,0,0],[3,0,0,4,5,0,0],[0,2,2,4,4,0,0],[3,3,3,4,5,0,0],[1,2,2,5,5,0,0],[3,0,0,6,6,0,0],[3,1,1,6,6,0,0],[0,3,3,6,6,0,0]]},{id:"first_climb",tier:0,weight:3,beats:[[100,1,-1],[90,1,-1],[100,1,-1],[70,1,-1],[120,1,-1]],objects:[[3,0,0,0,3,0,0],[4,1,1,0,3,0,0],[3,2,2,0,3,0,0],[3,3,3,0,3,0,0],[0,1,1,2,2,1,0],[1,0,0,4,4,0,0],[0,1,1,4,4,0,0],[1,2,2,4,4,0,0],[0,3,3,4,4,0,0]]},{id:"slalom_start",tier:0,weight:3,beats:[[100,0,-1],[100,1,-1],[100,2,-1],[100,2,-1]],objects:[[2,1,1,0,0,0,0],[11,2,2,0,0,0,0],[2,3,3,0,0,0,0],[2,0,0,1,1,0,0],[0,2,2,1,1,0,0],[2,3,3,1,1,0,0],[2,0,0,2,2,0,0],[2,1,1,2,2,0,0],[1,3,3,2,2,0,0],[0,0,0,3,3,0,0],[1,1,1,3,3,0,0],[2,3,3,3,3,0,0]]},{id:"split_yard",tier:0,weight:3,beats:[[100,1,3],[90,1,3],[100,1,3],[70,1,3],[120,1,-1]],objects:[[3,0,0,0,3,0,0],[4,1,1,0,3,0,0],[3,2,2,0,3,0,0],[0,3,3,2,2,0,0],[0,1,1,2,2,1,0],[0,0,0,4,4,0,0],[1,1,1,4,4,0,0],[1,2,2,4,4,0,0],[0,3,3,4,4,0,0]]},{id:"shuttle_warning",tier:1,weight:3,beats:[[100,2,-1],[100,2,-1],[100,1,-1],[100,0,-1],[80,0,-1],[110,0,-1]],objects:[[3,0,0,0,1,0,0],[5,1,1,0,1,0,0],[0,2,2,0,0,0,0],[3,3,3,0,1,0,0],[1,2,2,1,1,0,0],[0,0,0,2,2,0,0],[0,2,2,2,2,0,0],[0,3,3,2,2,0,0],[5,1,1,3,4,0,0],[5,2,2,3,4,0,0],[0,0,0,4,4,0,0],[1,0,0,5,5,0,0],[1,1,1,5,5,0,0],[0,2,2,5,5,0,0],[1,3,3,5,5,0,0]]},{id:"roof_hop",tier:1,weight:3,beats:[[100,0,-1],[100,0,-1],[100,0,-1],[90,1,-1],[90,1,-1],[80,1,-1],[120,1,-1],[105,1,-1]],objects:[[4,0,0,0,5,0,0],[3,1,1,0,4,0,0],[0,2,2,0,0,0,0],[3,3,3,0,5,0,0],[1,2,2,1,1,0,0],[3,2,2,2,5,0,0],[0,1,1,2,2,1,0],[0,2,2,4,4,1,0],[0,0,0,6,6,0,0],[0,1,1,6,6,0,0],[0,2,2,6,6,0,0],[0,3,3,6,6,0,0],[1,0,0,7,7,0,0],[1,1,1,7,7,0,0],[1,2,2,7,7,0,0],[1,3,3,7,7,0,0]]},{id:"zigzag_yard",tier:1,weight:3,beats:[[100,2,-1],[100,2,-1],[100,1,-1],[80,1,-1],[100,0,-1],[80,0,-1]],objects:[[3,0,0,0,1,0,0],[3,1,1,0,1,0,0],[0,3,3,0,0,0,0],[1,2,2,1,1,0,0],[3,0,0,2,3,0,0],[3,2,2,2,3,0,0],[3,3,3,2,3,0,0],[3,1,1,4,5,0,0],[3,2,2,4,5,0,0],[3,3,3,4,5,0,0],[0,0,0,5,5,0,0]]},{id:"rhythm",tier:1,weight:3,beats:[[100,1,-1],[105,1,-1],[100,1,-1],[100,1,-1],[100,1,-1]],objects:[[0,0,0,0,0,0,0],[0,1,1,0,0,0,0],[0,2,2,0,0,0,0],[0,3,3,0,0,0,0],[1,0,0,1,1,0,0],[1,1,1,1,1,0,0],[1,2,2,1,1,0,0],[1,3,3,1,1,0,0],[13,0,0,2,2,0,0],[13,1,1,2,2,0,0],[13,2,2,2,2,0,0],[13,3,3,2,2,0,0],[3,0,0,3,4,0,0],[0,1,1,3,3,0,0],[3,2,2,3,4,0,0],[0,3,3,3,3,0,0],[1,1,1,4,4,0,0],[1,3,3,4,4,0,0]]},{id:"oncoming_pair",tier:1,weight:3,beats:[[100,1,-1],[100,1,-1],[100,2,-1],[100,2,-1],[110,2,-1]],objects:[[5,0,0,0,1,0,0],[0,2,2,0,0,0,0],[5,3,3,0,1,0,0],[1,2,2,1,1,0,0],[0,0,0,2,2,0,0],[5,1,1,2,3,0,0],[5,3,3,2,3,0,0],[1,0,0,3,3,0,0],[6,0,0,4,4,0,0],[6,1,1,4,4,0,0],[6,2,2,4,4,0,0],[6,3,3,4,4,0,0]]},{id:"coolant_run",tier:1,weight:3,beats:[[100,0,1],[100,0,1],[100,0,1],[90,0,1],[120,0,-1]],objects:[[4,0,0,0,3,0,0],[9,1,1,0,1,0,0],[3,3,3,0,3,0,0],[0,2,2,1,1,0,0],[1,2,2,2,2,0,0],[0,0,0,2,2,1,0],[0,1,1,3,3,0,0],[0,2,2,3,3,0,0],[1,0,0,4,4,0,0],[0,1,1,4,4,0,0],[0,2,2,4,4,0,0],[1,3,3,4,4,0,0]]},{id:"clamp_works",tier:1,weight:3,beats:[[100,0,-1],[100,1,-1],[100,2,-1],[100,2,-1],[100,2,-1]],objects:[[8,1,0,0,0,0,0],[2,3,3,0,0,0,0],[2,0,0,1,1,0,0],[0,1,1,1,1,0,0],[8,2,3,1,1,0,0],[10,0,0,2,2,0,0],[10,1,0,2,2,0,0],[0,3,3,2,2,0,0],[11,0,0,3,3,0,0],[2,1,1,3,3,0,0],[8,3,2,3,3,0,0],[0,0,0,4,4,0,0],[0,1,1,4,4,0,0],[1,2,2,4,4,0,0],[1,3,3,4,4,0,0]]},{id:"sensor_field",tier:1,weight:3,beats:[[100,1,-1],[100,2,-1],[100,2,-1],[100,1,-1],[110,1,-1]],objects:[[14,0,0,0,0,0,0],[0,1,1,0,0,0,0],[14,2,2,0,0,0,0],[0,3,3,0,0,0,0],[3,0,0,1,2,0,0],[14,1,1,1,1,0,0],[3,3,3,1,2,0,0],[14,2,2,2,2,0,0],[11,0,0,3,3,0,0],[1,2,2,3,3,0,0],[11,3,3,3,3,0,0],[7,0,0,4,4,0,0],[7,1,1,4,4,0,0],[7,2,2,4,4,0,0],[7,3,3,4,4,0,0]]},{id:"bridge_gap",tier:1,weight:3,beats:[[100,2,-1],[90,2,-1],[100,2,-1],[60,2,-1],[80,2,-1],[120,2,-1]],objects:[[3,0,0,0,2,0,1],[3,1,1,0,2,0,0],[4,2,2,0,2,0,1],[3,3,3,0,2,0,0],[0,2,2,2,2,1,0],[3,0,0,3,4,0,0],[3,2,2,3,4,0,0],[1,0,0,5,5,0,0],[0,1,1,5,5,0,0],[1,2,2,5,5,0,0],[0,3,3,5,5,0,0]]},{id:"broken_line",tier:1,weight:3,beats:[[100,2,-1],[100,2,-1],[100,1,-1],[100,1,-1]],objects:[[12,0,0,0,1,0,0],[12,1,1,0,1,0,0],[3,3,3,0,1,0,0],[1,2,2,1,1,0,0],[0,0,0,2,2,0,0],[12,2,2,2,3,0,0],[12,3,3,2,3,0,0],[1,0,0,3,3,0,0],[0,1,1,3,3,0,0]]},{id:"piston_stairs",tier:1,weight:3,beats:[[100,3,-1],[90,2,-1],[90,1,-1],[90,0,-1],[110,0,-1]],objects:[[11,0,0,0,0,0,0],[11,1,1,0,0,0,0],[11,2,2,0,0,0,0],[11,0,0,1,1,0,0],[11,1,1,1,1,0,0],[11,3,3,1,1,0,0],[11,0,0,2,2,0,0],[11,2,2,2,2,0,0],[11,3,3,2,2,0,0],[11,1,1,3,3,0,0],[11,2,2,3,3,0,0],[11,3,3,3,3,0,0],[0,0,0,4,4,0,0],[0,1,1,4,4,0,0],[0,2,2,4,4,0,0],[0,3,3,4,4,0,0]]},{id:"roof_fork",tier:1,weight:3,beats:[[100,1,0],[100,1,0],[100,1,0],[100,1,0],[60,1,0],[120,1,-1]],objects:[[4,1,1,0,4,0,0],[3,2,2,0,4,0,0],[3,3,3,0,4,0,0],[0,0,0,1,1,0,0],[1,0,0,2,2,0,0],[1,2,2,2,2,1,0],[0,0,0,3,3,0,0],[13,0,0,5,5,0,0],[13,1,1,5,5,0,0],[13,2,2,5,5,0,0],[13,3,3,5,5,0,0]]},{id:"weave_shuttles",tier:1,weight:3,beats:[[100,0,-1],[100,0,-1],[100,1,-1],[100,1,-1],[110,1,-1]],objects:[[5,1,1,0,1,0,0],[3,3,3,0,1,0,0],[0,0,0,1,1,0,0],[5,0,0,2,3,0,0],[3,2,2,2,3,0,0],[0,1,1,3,3,0,0],[1,0,0,4,4,0,0],[1,1,1,4,4,0,0],[1,2,2,4,4,0,0],[1,3,3,4,4,0,0]]},{id:"skyline",tier:2,weight:3,beats:[[100,1,-1],[90,1,-1],[100,1,-1],[100,0,-1],[60,0,-1],[80,0,-1],[120,0,-1]],objects:[[3,0,0,0,3,0,1],[4,1,1,0,3,0,0],[3,2,2,0,2,0,0],[3,3,3,0,3,0,0],[1,1,1,2,2,1,0],[0,0,0,3,3,1,0],[3,0,0,4,5,0,0],[3,2,2,4,5,0,0],[0,0,0,5,5,1,0],[0,0,0,6,6,0,0],[0,1,1,6,6,0,0],[0,2,2,6,6,0,0],[0,3,3,6,6,0,0]]},{id:"gauntlet",tier:2,weight:3,beats:[[100,1,-1],[90,1,-1],[100,1,-1],[100,2,-1],[90,2,-1],[100,2,-1]],objects:[[3,0,0,0,2,0,0],[3,2,2,0,2,0,0],[3,3,3,0,2,0,0],[0,1,1,1,1,0,0],[1,1,1,2,2,0,0],[3,0,0,3,5,0,0],[3,1,1,3,5,0,0],[3,3,3,3,5,0,0],[0,2,2,4,4,0,0],[1,2,2,5,5,0,0]]},{id:"rush_hour",tier:2,weight:3,beats:[[100,2,-1],[100,2,-1],[110,0,-1],[100,0,-1],[110,1,-1],[90,1,-1],[110,1,-1]],objects:[[5,0,0,0,1,0,0],[5,1,1,0,1,0,0],[5,3,3,0,1,0,0],[0,2,2,1,1,0,0],[5,1,1,2,3,0,0],[5,2,2,2,3,0,0],[5,3,3,2,3,0,0],[1,0,0,3,3,0,0],[5,0,0,4,5,0,0],[5,2,2,4,5,0,0],[5,3,3,4,5,0,0],[13,1,1,5,5,0,0],[6,0,0,6,6,0,0],[6,1,1,6,6,0,0],[6,2,2,6,6,0,0],[6,3,3,6,6,0,0]]},{id:"dive_drill",tier:2,weight:3,beats:[[100,1,-1],[95,1,-1],[95,1,-1],[95,1,-1],[50,1,-1],[100,1,-1]],objects:[[0,0,0,0,0,0,0],[0,1,1,0,0,0,0],[0,2,2,0,0,0,0],[0,3,3,0,0,0,0],[1,0,0,1,1,0,0],[1,1,1,1,1,0,0],[1,2,2,1,1,0,0],[1,3,3,1,1,0,0],[0,0,0,2,2,0,0],[0,1,1,2,2,0,0],[0,2,2,2,2,0,0],[0,3,3,2,2,0,0],[9,0,0,3,4,0,0],[9,1,1,3,4,0,0],[9,2,2,3,4,0,0],[9,3,3,3,4,0,0],[13,0,0,5,5,0,0],[13,1,1,5,5,0,0],[13,2,2,5,5,0,0],[13,3,3,5,5,0,0]]},{id:"machine_shop",tier:2,weight:3,beats:[[100,1,-1],[110,3,-1],[130,0,-1],[100,1,-1],[110,1,-1]],objects:[[8,0,1,0,0,0,0],[10,2,2,0,0,0,0],[10,3,2,0,0,0,0],[10,0,0,1,1,0,0],[10,1,0,1,1,0,0],[8,2,3,1,1,0,0],[8,1,0,2,2,0,0],[10,2,2,2,2,0,0],[10,3,2,2,2,0,0],[11,0,0,3,3,0,0],[11,2,2,3,3,0,0],[8,3,2,3,3,0,0],[7,0,0,4,4,0,0],[7,1,1,4,4,0,0],[7,2,2,4,4,0,0],[7,3,3,4,4,0,0]]},{id:"fracture",tier:2,weight:3,beats:[[100,1,-1],[100,1,-1],[100,2,-1],[100,2,-1],[100,1,-1],[80,1,-1]],objects:[[12,0,0,0,1,0,0],[12,2,2,0,1,0,0],[12,3,3,0,1,0,0],[0,1,1,1,1,0,0],[12,0,0,2,3,0,0],[12,1,1,2,3,0,0],[12,3,3,2,3,0,0],[1,2,2,3,3,0,0],[12,0,0,4,5,0,0],[12,2,2,4,5,0,0],[12,3,3,4,5,0,0],[0,1,1,5,5,0,0]]},{id:"high_road",tier:2,weight:3,beats:[[100,0,1],[100,0,1],[100,0,1],[100,0,1],[60,0,1],[90,0,1],[120,0,-1]],objects:[[4,0,0,0,3,0,1],[3,2,2,0,3,0,0],[3,3,3,0,3,0,0],[0,1,1,1,1,0,0],[1,1,1,2,2,0,0],[0,0,0,2,2,1,0],[0,1,1,3,3,0,0],[3,0,0,4,5,0,0],[3,2,2,4,5,0,0],[3,3,3,4,5,0,0],[1,1,1,5,5,0,0],[1,0,0,6,6,0,0],[1,1,1,6,6,0,0],[1,2,2,6,6,0,0],[1,3,3,6,6,0,0]]},{id:"crossfire",tier:2,weight:3,beats:[[100,2,-1],[100,2,-1],[100,0,-1],[90,0,-1],[100,1,-1],[100,1,-1]],objects:[[3,0,0,0,1,0,0],[5,1,1,0,1,0,0],[3,3,3,0,1,0,0],[0,2,2,1,1,0,0],[3,1,1,2,3,0,0],[5,2,2,2,3,0,0],[3,3,3,2,3,0,0],[0,0,0,3,3,0,0],[3,0,0,4,5,0,0],[5,2,2,4,5,0,0],[5,3,3,4,5,0,0],[1,1,1,5,5,0,0]]},{id:"stepping",tier:2,weight:3,beats:[[100,0,-1],[100,0,-1],[80,1,-1],[90,1,-1],[80,2,-1],[80,2,-1],[120,2,-1]],objects:[[4,0,0,0,1,0,0],[3,1,1,0,3,0,0],[3,2,2,0,5,0,0],[3,3,3,0,5,0,0],[0,1,1,3,3,1,0],[3,0,0,4,5,0,0],[0,0,0,6,6,0,0],[0,1,1,6,6,0,0],[0,2,2,6,6,0,0],[0,3,3,6,6,0,0]]},{id:"needle",tier:2,weight:3,beats:[[100,2,-1],[85,1,-1],[85,0,-1],[85,1,-1],[85,2,-1],[85,3,-1],[100,3,-1]],objects:[[2,0,0,0,0,0,0],[2,1,1,0,0,0,0],[2,3,3,0,0,0,0],[2,0,0,1,1,0,0],[2,2,2,1,1,0,0],[2,3,3,1,1,0,0],[2,1,1,2,2,0,0],[2,2,2,2,2,0,0],[2,3,3,2,2,0,0],[2,0,0,3,3,0,0],[2,2,2,3,3,0,0],[2,3,3,3,3,0,0],[2,0,0,4,4,0,0],[2,1,1,4,4,0,0],[2,3,3,4,4,0,0],[2,0,0,5,5,0,0],[2,1,1,5,5,0,0],[2,2,2,5,5,0,0],[1,0,0,6,6,0,0],[1,1,1,6,6,0,0],[1,2,2,6,6,0,0],[1,3,3,6,6,0,0]]},{id:"duct_maze",tier:2,weight:3,beats:[[100,1,-1],[70,1,-1],[100,2,-1],[90,2,-1],[100,2,-1]],objects:[[3,0,0,0,1,0,0],[9,1,1,0,1,0,0],[9,2,2,0,1,0,0],[3,3,3,0,1,0,0],[9,0,0,2,3,0,0],[3,1,1,2,3,0,0],[3,3,3,2,3,0,0],[0,2,2,3,3,0,0],[14,0,0,4,4,0,0],[14,1,1,4,4,0,0],[14,2,2,4,4,0,0],[14,3,3,4,4,0,0]]},{id:"switchback",tier:2,weight:3,beats:[[100,1,-1],[100,1,-1],[100,1,-1],[100,2,-1],[100,2,-1],[100,3,-1]],objects:[[2,0,0,0,0,0,0],[0,1,1,0,0,0,0],[0,2,2,0,0,0,0],[2,3,3,0,0,0,0],[3,0,0,1,2,0,0],[3,2,2,1,2,0,0],[2,3,3,1,1,0,0],[1,1,1,2,2,0,0],[3,0,0,3,4,0,0],[3,1,1,3,4,0,0],[2,3,3,3,3,0,0],[0,2,2,4,4,0,0],[2,0,0,5,5,0,0],[2,1,1,5,5,0,0],[2,2,2,5,5,0,0],[1,3,3,5,5,0,0]]},{id:"rooftop_run",tier:2,weight:3,beats:[[100,2,-1],[90,2,-1],[100,2,-1],[110,1,-1],[100,0,-1],[60,0,-1],[80,0,-1],[120,0,-1]],objects:[[3,0,0,0,4,0,1],[3,1,1,0,4,0,0],[4,2,2,0,4,0,1],[3,3,3,0,4,0,1],[0,2,2,2,2,1,0],[1,1,1,3,3,1,0],[0,0,0,4,4,1,0],[3,0,0,5,6,0,0],[3,2,2,5,6,0,0],[3,3,3,5,6,0,0],[0,0,0,7,7,0,0],[0,1,1,7,7,0,0],[0,2,2,7,7,0,0],[0,3,3,7,7,0,0]]},{id:"split_convoy",tier:1,weight:3,beats:[[100,2,1],[100,2,1],[100,2,1],[100,2,1],[100,2,1],[120,2,-1]],objects:[[5,0,0,0,1,0,0],[4,2,2,0,4,0,0],[5,3,3,0,1,0,0],[0,1,1,1,1,0,0],[1,1,1,2,2,0,0],[3,3,3,2,4,0,0],[3,0,0,3,4,0,0],[0,1,1,3,3,0,0],[1,1,1,4,4,0,0],[0,0,0,5,5,0,0],[0,1,1,5,5,0,0],[0,2,2,5,5,0,0],[0,3,3,5,5,0,0]]},{id:"breather",tier:9,weight:1,beats:[[100,1,-1],[90,2,-1],[90,2,-1],[90,1,-1]],objects:[[0,0,0,2,2,0,0],[0,3,3,2,2,0,0]]},{id:"warm_hops",tier:3,weight:3,beats:[[100,1,-1],[100,1,-1],[100,1,-1],[100,1,-1]],objects:[[0,1,1,0,0,0,0],[0,2,2,0,0,0,0],[1,1,1,2,2,0,0],[1,2,2,2,2,0,0],[0,1,1,3,3,0,0],[0,2,2,3,3,0,0]]},{id:"warm_side",tier:3,weight:3,beats:[[100,0,-1],[100,0,-1],[100,0,-1],[100,0,-1]],objects:[[2,1,1,0,0,0,0],[2,2,2,0,0,0,0],[0,0,0,1,1,0,0],[0,3,3,1,1,0,0],[1,0,0,3,3,0,0],[1,3,3,3,3,0,0]]},{id:"warm_semi",tier:3,weight:3,beats:[[100,0,-1],[100,0,-1],[110,0,-1],[100,0,-1]],objects:[[3,1,1,0,1,0,0],[3,2,2,0,1,0,0],[0,0,0,1,1,0,0],[0,3,3,1,1,0,0],[1,0,0,3,3,0,0],[1,3,3,3,3,0,0]]},{id:"warm_ramp",tier:3,weight:3,beats:[[100,1,-1],[100,1,-1],[120,1,-1],[100,1,-1]],objects:[[4,1,1,0,1,0,0],[4,2,2,0,1,0,0],[0,1,1,1,1,1,0],[0,2,2,1,1,1,0]]},{id:"warm_weave",tier:3,weight:3,beats:[[100,0,-1],[100,0,-1],[100,1,-1],[100,1,-1]],objects:[[2,1,1,0,0,0,0],[2,2,2,0,0,0,0],[2,0,0,2,2,0,0],[2,3,3,2,2,0,0]]},{id:"warm_duck",tier:3,weight:3,beats:[[100,1,-1],[100,1,-1],[100,1,-1],[100,1,-1]],objects:[[1,1,1,0,0,0,0],[1,2,2,0,0,0,0],[0,1,1,2,2,0,0],[0,2,2,2,2,0,0]]},{id:"warm_convoy",tier:3,weight:3,beats:[[100,0,-1],[100,0,-1],[110,0,-1],[100,0,-1]],objects:[[3,1,1,0,1,0,0],[3,2,2,0,1,0,0],[1,0,0,1,1,0,0],[1,3,3,1,1,0,0],[0,0,0,3,3,0,0],[0,3,3,3,3,0,0]]},{id:"warm_steps",tier:3,weight:3,beats:[[100,1,-1],[100,1,-1],[100,1,-1],[110,1,-1]],objects:[[1,1,1,0,0,0,0],[1,2,2,0,0,0,0],[3,0,0,1,2,0,0],[3,3,3,1,2,0,0],[0,1,1,2,2,0,0],[0,2,2,2,2,0,0]]},{id:"starbase_rush",tier:4,weight:3,beats:[[100,2,-1],[95,2,-1],[100,2,-1],[110,0,-1],[95,0,-1],[110,1,-1],[95,1,-1]],objects:[[5,0,0,0,2,0,0],[5,1,1,0,2,0,0],[5,3,3,0,2,0,0],[0,2,2,1,1,0,0],[1,2,2,2,2,0,0],[5,1,1,3,4,0,0],[5,2,2,3,4,0,0],[5,3,3,3,4,0,0],[0,0,0,4,4,0,0],[5,0,0,5,6,0,0],[5,2,2,5,6,0,0],[5,3,3,5,6,0,0],[1,1,1,6,6,0,0]]},{id:"giga_drill",tier:4,weight:3,beats:[[100,1,-1],[100,1,-1],[100,1,-1],[100,1,-1],[95,1,-1],[100,2,-1],[95,2,-1]],objects:[[0,0,0,0,0,0,0],[0,1,1,0,0,0,0],[0,2,2,0,0,0,0],[0,3,3,0,0,0,0],[1,0,0,1,1,0,0],[1,1,1,1,1,0,0],[1,2,2,1,1,0,0],[1,3,3,1,1,0,0],[0,0,0,2,2,0,0],[0,1,1,2,2,0,0],[0,2,2,2,2,0,0],[0,3,3,2,2,0,0],[3,0,0,3,4,0,0],[3,2,2,3,4,0,0],[3,3,3,3,4,0,0],[1,1,1,4,4,0,0],[3,0,0,5,6,0,0],[3,1,1,5,6,0,0],[3,3,3,5,6,0,0],[0,2,2,6,6,0,0]]},{id:"needle_run",tier:4,weight:3,beats:[[100,1,-1],[85,0,-1],[85,1,-1],[85,2,-1],[90,3,-1],[105,2,-1],[90,1,-1]],objects:[[2,0,0,0,0,0,0],[2,2,2,0,0,0,0],[2,3,3,0,0,0,0],[2,1,1,1,1,0,0],[2,2,2,1,1,0,0],[2,3,3,1,1,0,0],[2,0,0,2,2,0,0],[2,2,2,2,2,0,0],[2,3,3,2,2,0,0],[2,0,0,3,3,0,0],[2,1,1,3,3,0,0],[2,3,3,3,3,0,0],[2,0,0,4,4,0,0],[2,1,1,4,4,0,0],[2,2,2,4,4,0,0],[0,3,3,4,4,0,0],[2,0,0,5,5,0,0],[2,1,1,5,5,0,0],[1,2,2,5,5,0,0],[2,0,0,6,6,0,0],[2,2,2,6,6,0,0],[2,3,3,6,6,0,0]]},{id:"tower_lock",tier:4,weight:3,beats:[[100,1,-1],[100,2,-1],[100,3,-1],[120,1,-1],[110,1,-1],[100,0,-1]],objects:[[8,0,1,0,0,0,0],[10,2,2,0,0,0,0],[10,3,2,0,0,0,0],[10,0,0,1,1,0,0],[10,1,0,1,1,0,0],[8,3,2,1,1,0,0],[10,0,0,2,2,0,0],[10,1,0,2,2,0,0],[8,2,3,2,2,0,0],[11,0,0,3,3,0,0],[11,2,2,3,3,0,0],[11,3,3,3,3,0,0],[7,0,0,4,4,0,0],[7,1,1,4,4,0,0],[7,2,2,4,4,0,0],[7,3,3,4,4,0,0],[11,1,1,5,5,0,0],[11,2,2,5,5,0,0],[11,3,3,5,5,0,0]]},{id:"semi_slalom",tier:4,weight:3,beats:[[100,0,-1],[90,0,-1],[100,0,-1],[90,1,-1],[100,1,-1],[90,2,-1],[90,2,-1],[120,2,-1]],objects:[[4,0,0,0,2,0,0],[3,1,1,0,4,0,0],[3,2,2,0,6,0,0],[3,3,3,0,6,0,0],[0,0,0,2,2,1,0],[1,1,1,4,4,1,0],[0,2,2,6,6,1,0],[0,0,0,7,7,0,0],[0,1,1,7,7,0,0],[0,2,2,7,7,0,0],[0,3,3,7,7,0,0]]},{id:"trench_dash",tier:4,weight:3,beats:[[100,1,-1],[95,1,-1],[100,2,-1],[95,2,-1],[100,1,-1],[90,1,-1],[105,1,-1]],objects:[[12,0,0,0,1,0,0],[12,2,2,0,1,0,0],[12,3,3,0,1,0,0],[1,1,1,1,1,0,0],[12,0,0,2,3,0,0],[12,1,1,2,3,0,0],[12,3,3,2,3,0,0],[0,2,2,3,3,0,0],[12,0,0,4,5,0,0],[12,2,2,4,5,0,0],[12,3,3,4,5,0,0],[0,1,1,5,5,0,0],[1,0,0,6,6,0,0],[1,1,1,6,6,0,0],[1,2,2,6,6,0,0],[1,3,3,6,6,0,0]]}],curatedSeed:62,curated:[[32,33,35,37,2,0,1,6,8,15,10,7,12,11,13],[32,33,35,37,2,0,1,6,8,15,10,7,18,12,17,11,19,13,20,23,24,28],[32,35,37,2,1,6,8,15,10,7,18,12,17,11,19,13,20,23,24,28]]};var F3=At.devSwitchDefault,zx=At.webDefault,Z2=3,J2=[1,2,3,0,4],Nh=0,Gr=1,jp=2,Fc=3,Mn=4,hi=5,Oc=6;var $p=1,Vx=2,Hx=3;var ra=0,Dh=1,Qp=2,e0=3,t0=4,Gx=5,oa=230,Wx=180,Ox=4,tn=(n,e)=>Math.trunc(n/e);function j2(n){let e=n.seed>>>0;return e=(e^Math.imul(2654435769,n.rules))>>>0,e=(e^Math.imul(2246822507,n.difficulty+1))>>>0,e=(e^Math.imul(3266489909,n.sector+1))>>>0,e=(e^n.openingId>>>0)>>>0,e=(e^Math.imul(n.mode,668265261))>>>0,e||2738958700}function $2(n){return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),(n^n>>>16)>>>0}function Q2(n,e,t){let i=e[0]-n[0];return tn(2*n[2]*t*i+(e[2]-n[2])*t*t,2e3*i)}function Xx(n,e){let t=At.bands[n];if(e<=0)return 0;for(let s=0;s+1<t.length;s++)if(e<t[s+1][1]){let r=0,o=t[s+1][0]-t[s][0],a=e-t[s][1];for(;r<o;){let c=r+o+1>>1;Q2(t[s],t[s+1],c)<=a?r=c:o=c-1}return t[s][0]+r}let i=t[t.length-1];return i[0]+tn((e-i[1])*1e3,i[2])}function qx(n,e,t){let i=At.bands[n];for(let s=0;s+1<i.length;s++)if(e<i[s+1][0])return i[s][t]+tn((i[s+1][t]-i[s][t])*(e-i[s][0]),i[s+1][0]-i[s][0]);return i[i.length-1][t]}var aa=(n,e)=>qx(n,e,2),ew=(n,e)=>qx(n,e,3),Yx=(n,e)=>aa(n,Xx(n,e));function ca(n,e){return n.ramp>0&&e<n.start+n.ramp?e<=n.start?0:tn(n.high*(e-n.start),n.ramp):n.high}function Kx(n,e){return e>=n.lock?1e3:e<=n.wake?0:tn((e-n.wake)*1e3,n.lock-n.wake)}function Zx(n,e){return n.motion===$p?n.start+tn(n.start-e,2):n.start}function Jx(n){let e=n.difficulty;return{d:e,bits:j2(n),curated:n.seed>>>0===At.curatedSeed&&!n.openingId,count:0,cursor:tn(aa(e,0)*At.leadInMs,1e3),recent:[-1,-1,-1,-1,-1,-1],nextEvent:1,nextPick:1,nextGroup:1,exitLane:1,exitHigh:0,force:-1,forceMirror:0,events:[],picks:[],guides:[]}}function Jp(n){return n.bits=$2(n.bits),n.bits}function tw(n,e,t){let i=At.mix[n],s=1+J2[t];for(let r=0;r+1<i.length;r++)if(e<i[r+1][0])return i[r][s]*100+tn((i[r+1][s]-i[r][s])*100*(e-i[r][0]),i[r+1][0]-i[r][0]);return i[i.length-1][s]*100}function nw(n,e){if(n.force>=0)return n.force;let t=At.curated[n.d];if(n.curated&&n.count<t.length)return t[n.count];if(n.count>0&&n.count%5===4){for(let a=0;a<At.chunks.length;a++)if(At.chunks[a].tier===9)return a}let i=[0,1,2,3,4].map(a=>tw(n.d,e,a)),s=a=>{let c=At.chunks[a];return n.count===0?c.tier===Z2?c.weight:0:c.tier===9||n.recent.includes(a)?0:c.weight*i[c.tier]},r=0;for(let a=0;a<At.chunks.length;a++)r+=s(a);let o=Jp(n)%r;for(let a=0;a<At.chunks.length;a++){let c=s(a);if(o<c)return a;o-=c}return 0}function Bx(n,e,t,i,s,r,o){n.picks.push({id:n.nextPick++,at:e,lane:t,z:i,kind:s,group:r,branch:o,taken:0})}function n0(n){let e=n.d,t=Xx(e,n.cursor),i=aa(e,t),s=ew(e,t),r=R=>tn(i*R,1e3),o=nw(n,t),a=At.chunks[o],c=n.curated&&n.count<At.curated[e].length,l=Jp(n),u=n.force>=0?n.forceMirror:c?0:l&1,h=R=>R<0?-1:u?3-R:R,f=h(a.beats[0][1]),d=n.cursor,m=n.force<0&&n.count%3===2;if(n.count>0){let R=Math.abs(f-n.exitLane);d+=r(Math.max(s-200,600+R*150)+(n.exitHigh?350:0)+(m?300:0))}if(m){let R=c?[Dh,e0,t0,Qp,Dh][tn(n.count,3)%5]:1+Jp(n)%4,v=f===0?1:f===3?2:l&2?f+1:f-1;Bx(n,d-r(400),v,90,R,0,0)}let g=[d],x=a.beats.length;for(let R=1;R<x;R++){let v=tn(s*a.beats[R][0],100);for(let P of a.objects){let O=At.hazards[P[0]];P[3]===R-1&&P[0]===Ox&&(v=Math.max(v,750)),P[4]===R-1&&P[6]&&(v=Math.max(v,1050)),P[4]===R-1&&!P[6]&&O.lengthCm===0&&(v=Math.max(v,O.kind===Mn?1050:750))}let M=Math.abs(a.beats[R][1]-a.beats[R-1][1]);M>1&&(v=Math.max(v,700+M*200)),g.push(g[R-1]+r(v))}let p=n.events.length,S=g[x-1],b=r(At.readMs[e]+250);for(let R of a.objects){let[v,M,P,O,W,D,V]=R,F=At.hazards[v],ne=g[O],q=F.lengthCm?ne+F.lengthCm:V?g[W+1]-r(Wx):g[W]+r(220);F.kind===hi&&F.lengthCm&&(q=ne+Math.min(F.lengthCm+tn(i,10),r(260)));let ue=D?oa:0,ae=ne-b;n.events.push({id:n.nextEvent++,chunk:o,hazard:v,kind:F.kind,motion:F.motion,lane:h(M),src:h(P),start:ne,end:q,low:ue+F.lowCm,high:ue+F.highCm,base:ue,ramp:v===Ox?r(420):0,lock:ae,wake:ae-r(600),gone:0}),q>S&&(S=q)}let _=0,E=n.picks.length,C=r(190);for(let R=0;R<x;R++){let v=h(a.beats[R][1]),M=h(a.beats[R][2]),P=R?kx(n,p,g[R-1],h(a.beats[R-1][1]),v,g[R]):d-r(500);M>=0&&!_&&(_=n.nextGroup++);let O=R?kx(n,p,g[R-1],h(a.beats[R-1][2]>=0?a.beats[R-1][2]:a.beats[R-1][1]),M>=0?M:v,g[R]):P,W=R&&v!==h(a.beats[R-1][1])&&Lh(n,p,h(a.beats[R-1][1]),g[R-1])&&Lh(n,p,v,g[R])?1:0;n.guides.push({at:g[R],from:P,altFrom:O,hop:W,lane:v,alt:M,group:M>=0?_:0,chunk:n.count});let D=R+1<x?g[R+1]-r(260):g[R]+r(200);for(let V=0;V<2;V++){let F=V?M:v;if(!(F<0)&&!(R+1<x&&V===0&&M<0&&a.tier!==9&&(n.count+R)%4===3))for(let ne=g[R]-r(200);ne<=D;ne+=C){if(V&&tn(ne-g[R]+r(200),C)&1)continue;let q=iw(n,p,ne,F,i);q>=0&&Bx(n,ne,F,q,ra,M>=0?_:0,M>=0?V+1:0)}}}let w=n.picks.splice(E).sort((R,v)=>R.at-v.at||R.id-v.id);for(let R of w)R.id=n.nextPick-w.length+(n.picks.length-E),n.picks.push(R);n.recent[n.count%6]=o,n.exitLane=h(a.beats[x-1][1]),n.exitHigh=Lh(n,p,n.exitLane,g[x-1])?1:0,n.cursor=S,n.count++}function kx(n,e,t,i,s,r){let o=t;if(i===s)return o;for(let l=e;l<n.events.length;l++){let u=n.events[l];u.kind===Mn&&u.ramp&&u.lane===i&&u.start<=t&&u.end>=t&&(o=Math.max(o,u.start+u.ramp))}let a=Math.min(i,s),c=Math.max(i,s);for(let l=e;l<n.events.length;l++){let u=n.events[l];u.lane<a||u.lane>c||u.start>=r||u.end<t||u.kind===Mn&&u.lane===i||u.kind===Mn&&Lh(n,e,i,t)||u.end>o&&(o=u.end)}return o}function Lh(n,e,t,i){for(let s=e;s<n.events.length;s++){let r=n.events[s];if(r.kind===Mn&&r.lane===t&&r.start<=i&&r.end>=i)return!0}return!1}function iw(n,e,t,i,s){let r=0,o=85,a=tn(s*330,1e3);for(let c=e;c<n.events.length;c++){let l=n.events[c];if(l.lane!==i)continue;if(l.kind===Mn){if(t>=l.start&&t<=l.end)r=ca(l,t);else{if(t>l.end&&t<l.end+tn(s*400,1e3))return-1;if(t<l.start&&t>l.start-tn(s*Wx,1e3)-10&&!l.ramp)return-1}continue}let u=l.start+l.end>>1,h=Math.abs(t-u);l.kind===Gr?t>=l.start-tn(s,5)&&t<=l.end+tn(s,10)&&(o=50):h<a&&(o=Math.max(o,85+tn(130*(a*a-h*h),a*a)))}return r+o}var ot=(n,e)=>Math.trunc(n/e),ha=1,Bc=2,Oh=3,kc=4,r0=5,Bn=20,la=60,Bh=60,sw=170,rw=100,ow=18,aw=735,cw=1400,lw=30,jx=1500,$x=11,n_=78,uw=24,hw=12,zc=600,Wr=1200,o0=2400,ua=360,a0=30,Uh=650,fw=42,dw=36,pw=10,mw=160,gw=480,c0=1,Fh=2,l0=4,xw=8,u0=16,kh=32,zh=64,Vh=128,Hh=256,_w=512,Gh=1024,h0=2048,f0=4096,d0=8192,yw=16384,vw=32768,Kn=n=>(n*2-3)*88;function i_(n,e={}){let t={key:n,course:Jx(n),tick:0,x:0,frac:0,speed:aa(n.difficulty,0),nominal:aa(n.difficulty,0),lane:1,y:Kn(1),z:0,vz:0,high:0,air:0,coyote:0,duck:0,hold:0,dive:0,buffer:0,chase:0,grace:0,magnet:0,amp:0,servo:0,sled:0,sleds:1,drive:0,charge:0,fly:0,flyFrom:0,flyTo:0,sky:[],coins:0,score:0,scoreCm:0,base:e.base||1,noPick:e.noPick?1:0,boost:e.boost||0,group:0,branch:0,dead:0,cause:-1,caught:0,flags:0,lastPower:0,jumps:0,ducks:0,moves:0,roofCm:0,powers:0,stumbles:0,ei:0,pi:0,gi:0,slow:0,near:0,rivalX:1800,rivalLane:3,rivalPass:0,dareGot:0,dareDone:0,dareFail:0,lateId:0,forkKick:0};return e.force!==void 0&&(t.course.force=e.force,t.course.forceMirror=e.mirror||0),s_(t),t}function s_(n){let e=n.course;for(;e.cursor<n.x+16e3;)n0(e);n.ei>200&&(e.events.splice(0,n.ei),n.ei=0,e.picks.splice(0,n.pi),n.pi=0,e.guides.splice(0,n.gi),n.gi=0)}var Rs=n=>n.base*(n.amp>0||n.drive>0?2:1);function s0(n,e){if(!(n.grace>0)){if(n.sled>0){o_(n);return}if(n.stumbles++,n.charge=0,n.dareFail=1,n.lateId=0,n.chase>0){r_(n,e,1);return}n.chase=zc,n.grace=30,n.flags|=zh}}function r_(n,e,t=0){n.dead=1,n.cause=e,n.caught=t,n.buffer=0,n.lateId=0,n.flags|=_w}function o_(n){n.sled=0,n.grace=150,n.dareFail=1,n.lateId=0,n.flags|=Vh;let e=n.course.events,t=n.x+ot(n.speed*12,10);for(let i=n.ei;i<e.length&&e[i].start<t;i++)e[i].end>=n.x-Bn&&(e[i].gone=1)}function a_(n){n.high=n.servo>0?1:0,n.vz=n.high?cw:aw,n.air=1,n.coyote=0,n.duck=0,n.dive=0,n.buffer=0,n.jumps++,n.flags|=c0}function Wh(n,e){if(!n.dead){if(e===ha||e===Bc){let t=n.lane+(e===ha?-1:1);if(t<0||t>3){n.fly||s0(n,-2);return}let i=n.lane;n.lane=t,n.moves++,n.flags|=l0,Sw(n,i);return}n.fly||(e===Oh?!n.air||n.coyote>0?a_(n):n.buffer=uw:e===kc?(n.buffer=0,n.ducks++,n.flags|=xw,n.air?(n.dive=1,n.coyote=0,n.vz>-jx&&(n.vz=-jx)):n.duck=n_):e===r0&&n.sleds>0&&!n.sled&&(n.sleds--,n.sled=o0,n.flags|=Gh))}}function c_(n){n.buffer=0,n.hold=0}function Mw(n,e,t,i,s,r,o,a){let c=Kn(n.lane),l=n.kind===hi,u=l?n.start+15:n.start-Bn,h=l?n.end-15:n.end+Bn;if(t<u||e>h)return 0;let f=t-e,d=e<u?u:e,m=t>h?h:t,g=(R,v,M)=>f>0?R+ot((v-R)*(M-e),f):v,x=g(i,s,d),p=g(i,s,m);if(Math.max(x,p)<=c-la||Math.min(x,p)>=c+la)return 0;let S=g(r,o,d),b=g(r,o,m),_=Math.min(S,b),E=Math.max(S,b),C=E+(a?rw:sw),w;switch(n.kind){case Nh:case Oc:w=_<n.high;break;case hi:w=_<=0;break;case Gr:w=C>n.low&&_<n.high;break;case jp:w=C>n.low&&_<n.base+70;break;case Mn:w=E<ca(n,m)-Bh;break;default:w=_<n.high}return w?e>=u&&Math.abs(i-c)>=la?2:1:0}function Qx(n,e,t){let i=n.course.events,s=0;for(let r=n.ei;r<i.length&&i[r].start<=e;r++){let o=i[r];if(o.kind!==Mn||o.gone||e>o.end||Math.abs(n.y-Kn(o.lane))>=la+28)continue;let a=ca(o,e);a>s&&t>=a-Bh&&(s=a)}return s}function bw(n,e){let t=n.course.events,i=e+ot(n.speed*13,10);for(let s=n.ei;s<t.length&&t[s].start<i;s++)if(t[s].end>=e-100&&!t[s].gone)return!1;return!0}function l_(n){return!n.fly||n.speed<=0?0:Math.max(0,(n.flyTo-n.x)/n.speed)}function Sw(n,e){n.lateId=0;let t=n.course.events,i=Math.max(1,n.speed);for(let s=n.ei;s<t.length&&t[s].start<n.x+i;s++){let r=t[s];if(r.gone||r.end<n.x||r.lane!==e||r.lane===n.lane)continue;let o=ot((r.start-n.x)*1e3,i);if(o>=mw&&o<=gw){n.lateId=r.id;return}}}function Tw(n,e,t){let i=n.course;for(let s=0;s<5;s++)i.picks.push({id:i.nextPick++,at:t+40+s*36,lane:e,z:90,kind:ra,group:0,branch:0,taken:0});for(i.picks.sort((s,r)=>s.at-r.at||s.id-r.id),n.pi=0;n.pi<i.picks.length&&i.picks[n.pi].at<n.x-60;)n.pi++}function ww(n,e,t){if(e.seen)return;e.seen=1,!n.dareFail&&!n.dareDone&&(n.dareGot++,n.dareGot>=pw&&(n.dareDone=1,n.coins+=30,n.score+=80*Rs(n),n.flags|=f0)),e.hazard===0&&e.hopped&&(e.gone=1,Tw(n,e.lane,e.end+80),n.flags|=vw);let i=e.minZ??t;(e.kind===Nh||e.kind===Oc||e.kind===hi)&&i>=e.high&&i<e.high+42&&(n.near=dw,n.slow=fw,n.flags|=h0)}function e_(n){n.coins++,n.score+=2*Rs(n),n.flags|=u0,n.drive===0&&++n.charge>=a0&&(n.charge=0,n.drive=ua,n.magnet<ua&&(n.magnet=ua),n.flags|=Hh)}function Ew(n,e){if(n.powers++,n.lastPower=e,n.flags|=kh,n.score+=30*Rs(n),e===Dh)n.magnet=Wr;else if(e===Qp)n.amp=Wr;else if(e===e0)n.servo=Wr,n.chase=0;else if(e===t0){let t=n.speed,i=n.x+t*6;for(;n.course.cursor<i+t*4;)n0(n.course);for(;!bw(n,i);)i+=100;n.fly=1,n.flyFrom=n.x,n.flyTo=i,n.air=1,n.duck=n.dive=n.buffer=n.coyote=n.high=0,n.chase=0,n.vz=0,n.sky=[];let s=ot(t,8),r=n.lane,o=0;for(let a=n.x+ot(t*7,10);a<i-ot(t*8,10);a+=s,o++){if(o&&o%12===0){r+=r===0?1:r===3?-1:n.course.bits>>>o%24&1?1:-1,a+=ot(t,4);continue}n.sky.push({at:a,lane:r,z:Uh+85,kind:Gx,taken:0,id:o})}}}function u_(n){if(n.flags=0,n.dead)return;let e=n.course,t=e.events;n.tick++,(n.tick===1||n.tick%30===0)&&(n.nominal=Yx(e.d,n.x));let i=1e3;if(n.drive>0){let h=Math.min(n.drive,ua-n.drive,40);i+=ot(100*h,40)}n.slow>0&&(i=ot(i*82,100)),n.boost&&(i=n.boost),n.speed=ot(n.nominal*i,1e3);let s=n.x,r=n.y,o=ot(n.z,100);n.frac+=n.speed*10;let a=ot(n.frac,1200);for(n.frac-=a*1200,n.x+=a,n.scoreCm+=a,n.scoreCm>=100&&(n.score+=ot(n.scoreCm,100)*Rs(n),n.scoreCm%=100);n.ei<t.length&&t[n.ei].end<n.x-1500;)n.ei++;n.chase>0&&n.chase--,n.grace>0&&n.grace--,n.magnet>0&&n.magnet--,n.amp>0&&n.amp--,n.drive>0&&n.drive--,n.buffer>0&&n.buffer--,n.slow>0&&n.slow--,n.near>0&&n.near--,n.forkKick>0&&n.forkKick--,n.fly||(n.servo>0&&n.servo--,n.sled>0&&n.sled--),n.rivalX+=ot(ot(n.nominal*92,100),120),!n.rivalPass&&n.x>n.rivalX+180&&(n.rivalPass=1,n.coins+=20,n.score+=50*Rs(n),n.flags|=d0);let c=Kn(n.lane);if(n.y<c?n.y=Math.min(c,n.y+$x):n.y>c&&(n.y=Math.max(c,n.y-$x)),n.fly){let h=n.speed,f=ot(h*6,10),d=ot(h*7,10),m=Uh;n.x-n.flyFrom<f&&(m=ot(Uh*(n.x-n.flyFrom),f)),n.flyTo-n.x<d&&(m=ot(Uh*(n.flyTo-n.x),d)),n.z=n.x-n.flyFrom<f?Math.max(m*100,n.z):Math.max(0,m)*100,n.x>=n.flyTo&&(n.fly=0,n.z=0,n.air=0,n.sky=[],n.flags|=Fh)}else{if(n.duck>0&&!(n.hold&&n.duck<10)&&n.duck--,n.hold&&!n.air&&n.duck===0&&(n.duck=10),n.air){n.coyote>0&&n.coyote--,n.vz-=n.high?lw:ow,n.z+=n.vz;let f=Qx(n,n.x,Math.max(o,ot(n.z,100)));n.z<=f*100&&(n.vz<=0||f>0)&&(n.z=f*100,n.vz=0,n.air=0,n.high=0,n.coyote=0,n.flags|=Fh,n.dive&&(n.dive=0,n.duck=n_),n.buffer>0&&a_(n))}else{let f=Qx(n,n.x,o);f*100>=n.z-Bh*100?n.z=f*100:(n.air=1,n.vz=0,n.coyote=hw,n.duck=0)}!n.air&&n.z>=oa*100&&(n.roofCm+=a);let h=ot(n.z,100);for(let f=n.ei;f<t.length&&t[f].start<=n.x+Bn;f++){let d=t[f];if(d.gone||d.end<s-Bn)continue;let m=Mw(d,s,n.x,r,n.y,o,h,n.duck>0);if(!m){if(d.start<=n.x+Bn&&d.end>=n.x-Bn&&(d.minZ=d.minZ===void 0?h:Math.min(d.minZ,h),d.hazard===0&&n.air&&(d.hopped=1)),d.end<n.x-Bn){if(n.lateId&&d.id===n.lateId){let g=!n.dead&&n.lane!==d.lane&&Math.abs(n.y-Kn(d.lane))>=la;n.lateId=0,g&&(n.coins+=8,n.score+=24*Rs(n),n.flags|=yw)}Math.abs(n.y-Kn(d.lane))<la+10&&ww(n,d,h)}continue}if(m===2){if(d.kind===hi)continue;if(n.lane=d.lane+(r<Kn(d.lane)?-1:1),n.y=r,s0(n,d.hazard),n.dead)return;continue}if(d.kind===Oc){if(d.gone=1,s0(n,d.hazard),n.dead)return;continue}if(n.sled>0){o_(n);continue}r_(n,d.hazard);return}}let l=e.guides;for(;n.gi<l.length&&l[n.gi].at<n.x-3e3;)n.gi++;for(let h=n.gi;h<l.length&&l[h].at-400<=n.x;h++){let f=l[h];f.group&&f.group!==n.group&&(n.group=f.group,n.branch=Math.abs(n.y-Kn(f.alt))<Math.abs(n.y-Kn(f.lane))?2:1,n.branch===2&&(n.forkKick=48))}let u=e.picks;for(;n.pi<u.length&&u[n.pi].at<n.x-60;)n.pi++;if(!n.noPick){let h=ot(n.z,100);for(let f=n.pi;f<u.length&&u[f].at<=n.x+60;f++){let d=u[f];if(d.taken||d.group&&(d.group!==n.group||d.branch!==n.branch))continue;let m=Math.abs(n.y-Kn(d.lane))<80;if(d.kind===ra){if(n.fly&&n.x-n.flyFrom>200)continue;(n.magnet>0||m&&d.z<=h+200&&(d.z>=h-40||n.servo>0))&&(d.taken=1,e_(n))}else m&&!n.fly&&d.z<=h+200&&(d.taken=1,Ew(n,d.kind))}for(let f of n.sky)f.taken||f.at>n.x+60||f.at<n.x-60||(n.magnet>0||Math.abs(n.y-Kn(f.lane))<80)&&(f.taken=1,e_(n))}e.cursor<n.x+16e3&&s_(n)}function h_(n,e=0,t=0){if(n.dead)return 0;let i=n.course,s=i.guides,r=i.events,o=n.speed,a=n.gi;for(;a<s.length&&s[a].at<n.x;)a++;if(a>=s.length)return 0;let c=s[a],l=e&&c.alt>=0?c.alt:c.lane;if(n.fly){for(let u of n.sky)if(u.at>n.x+ot(o,5)){l=u.lane;break}return l<n.lane?ha:l>n.lane?Bc:0}if(l!==n.lane){let u=(e?c.altFrom:c.from)+Bn+5,h=c.hop?u+ot(o,10)+ot(t,2):Math.max(u,c.at-ot(o*(450+150*Math.abs(l-n.lane)),1e3)+t);if(n.x>=h)return l<n.lane?ha:Bc}for(let u=n.ei;u<r.length&&r[u].start<n.x+o;u++){let h=r[u];if(h.lane!==n.lane||h.gone||h.end<n.x-Bn)continue;let f=ot(n.z,100);if(h.kind!==Mn&&h.kind!==hi&&Math.abs(h.base-f)>120&&!n.air)continue;let d=h.start-n.x;if(h.kind===Gr){if(d<ot(o*22,100)+t&&n.duck<30&&!n.dive)return kc;continue}let m=-1;if(h.kind===Nh||h.kind===jp||h.kind===Oc||h.kind===hi?m=ot(o*34,100)-ot(h.end-h.start,2):h.kind===Mn&&!h.ramp&&f>=oa-10&&d>0&&(m=ot(o*32,100)),m>=0&&d<=m+t&&d>-Bn&&!n.air)return Oh;if(m>=0&&n.air&&n.high&&!n.dive&&d>m&&h.kind!==Mn&&n.vz<300)return kc}return 0}function Xh(n){if(n.dead||n.fly)return 0;let e=n.course.events,t=n.speed,i=ot(n.z,100);for(let s=n.ei;s<e.length&&e[s].start<n.x+ot(t*13,10);s++){let r=e[s];if(r.lane!==n.lane||r.gone||r.start<n.x-Bn)continue;let o=ot((r.start-n.x)*1e3,t);if(r.kind===Mn){if(r.ramp||i>=r.high-Bh)continue;return t_(n,r)}if(r.kind===Fc||r.kind===hi&&r.end-r.start>t)return t_(n,r);if(Math.abs(r.base-i)>100)continue;if(r.kind===Gr)return n.duck>0||n.dive?0:o<800?3:0;if(n.air)return 0;let a=ot((r.end-r.start)*500,t);return o+a<=500&&o+a>=170?2:o+a>500?1:0}return 0}function t_(n,e){let t=n.course.events,i=s=>{if(s<0||s>3)return!1;for(let r=n.ei;r<t.length&&t[r].start<e.start+ot(n.speed,2);r++){let o=t[r];if(o.lane===s&&!o.gone&&o.end>n.x&&(o.kind===Fc||o.kind===hi&&o.end-o.start>n.speed||o.kind===Mn&&!o.ramp))return!1}return!0};for(let s=1;s<4;s++){if(i(n.lane-s))return 4;if(i(n.lane+s))return 5}return 0}var{sin:Ci,cos:V3,min:Xr,max:nr,abs:qh,PI:qr}=Math,bn=Object.fromEntries(At.hazards.map((n,e)=>[n.id,e])),p0=95,Vc=n=>Math.floor(Math.max(0,n)/400)%3;function d_(n){let e=new wt;n.add(e),e.visible=!1;let t=new Ze,i=new Mt,s=new L,r=new L,o=new rn,a=new ke,c=[];function l(X,k,j,Y=!1){let re=new Tr(X,k,j);re.frustumCulled=!1,re.count=0,re.instanceMatrix.setUsage(Sd),Y&&re.setColorAt(0,a.set(16777215)),e.add(re);let le={m:re,n:j,k:0};return c.push(le),le}let u=(X,k)=>l(X,hh,k),h=l(new Kt,new $t({roughness:.55,metalness:.25}),1500,!0),f=l(new Kt,new Yt({toneMapped:!1}),1500,!0),d=new Map;function m(X,k,j,Y,re=1,le=1,xe=1,Ee=0,I=0,Q=0){return X.k>=X.n?!1:(o.set(Ee,I,Q),i.setFromEuler(o),t.compose(s.set(k,j,Y),i,r.set(re,le,xe)),X.m.setMatrixAt(X.k++,t),!0)}function g(X,k,...j){if(!m(X,...j))return;let Y=d.get(k);Y||(Y=new ke(k),d.set(k,Y)),X.m.setColorAt(X.k-1,Y)}let x=(...X)=>g(h,...X),p=(...X)=>g(f,...X),S=3817287,b=1842980,_=12172480,E=15754266,C=16722458,w={pack:u(fh(),80),arch:u(dh(),60),booster:u(ph(),50),cabs:[N.white,N.red,N.steel].map(X=>u(E1(X),30)),trailer:u(mh(),60),carrier:u(mh(N.grey,N.dark),20),tow:u(mh(N.steel,N.hot),30),axle:u(A1(),160),end:u(C1(),60),badge:u(R1(),30),cyber:u(Zd(),30),post:u(gh(),40),capA:u(Jd(16765466),20),capR:u(Jd(C),30),tower:u(I1(),20),capsule:u(P1(),12),wing:u(L1(),12),press:u(D1(),30),arm:u(N1(),30),reel:u(U1(),30),nose:u(F1(),16),body:u(O1(),16),cradle:u(B1(),80),coin:u(xh(),300),glider:u(V1(),1),flame:u(H1(),2),field:u(G1(),3),road:u(W1(),26),convoy:u(Zd(),14),gantry:u(X1(),8),halo:[null,1,2,3,4].map(X=>X&&u(k1(_h[X]),6)),power:[null,1,2,3,4].map(X=>X&&u(yh(X),6))},R=new wt,v=[];R.add(oi(jd())),e.add(R);let M=new wt,P=[];M.add(oi(jd())),e.add(M);let O=null,W=null,D=0;vh("rocket").then(X=>{let k=X.clone();k.computeBoundingBox();let j=k.boundingBox,Y=j.getCenter(new L),re=j.getSize(new L);k.translate(-Y.x,-Y.y,-Y.z);let le=new pt(k,Mh());le.scale.setScalar(8.4/(Math.max(re.x,re.y,re.z)||1)),re.y>=re.x&&re.y>=re.z?le.rotation.x=-qr/2:re.x>=re.z&&(le.rotation.y=qr/2),O=le,O.visible=!1,e.add(O)}).catch(()=>{});let V=$d(!0),F=$d(!1);for(let X of[-1,1]){let k=oi(V),j=oi(F);k.position.set(X*.1,.93,0),j.position.set(X*.24,1.44,0),R.add(k,j),v.push([k,j,X]);let Y=k.clone(),re=j.clone();M.add(Y,re),P.push([Y,re,X])}function ne(X,k,j,Y,re,le){let xe=oa/100,Ee=j-Y,I=k-Y,Q=0;re?(Q=Xr(4.6,Ee),m(w.cyber,X,0,I,1,1,Q/4.6)):Y?m(w.end,X,0,I):(Q=Xr(2.4,Ee),m(w.cabs[le%3],X,0,I,1,1,Q/2.4));let H=Ee-Q;if(H>.05){m(re?w.tow:Y?w.carrier:w.trailer,X,0,I-Q,1,1,H);for(let $=I-Q-1.2;$>k-j+.4;$-=nr(5,H/3))m(w.axle,X,0,$);H>1.5&&m(w.axle,X,0,k-j+.8),Y&&H>3.5&&m(w.badge,X,1.5,I-H/2)}if(Y>0){let $=Math.atan2(xe,Y),te=Math.hypot(xe,Y);x(5857386,X,xe/2-.06,k-Y/2,1.5,.12,te,$);for(let Z of[-1,1])p(7208858,X+Z*.74,xe/2+.02,k-Y/2,.07,.07,te,$);for(let Z=1;Z<6;Z++){let se=Z/6;x(b,X,xe*se/2,k-Y*se,1.3,xe*se,.15),p(7208858,X,xe*se+.03,k-Y*se,.7,.04,.14,$)}}}function q(X,k,j){let Y=ae(X.lane),re=X.base/100,le=X.start,xe=(X.end-X.start)/100;X.motion===$p&&(le=Zx(X,k),xe*=1.5);let Ee=(k-le)/100;if(Ee-xe>12||Ee<-p0)return;let I=Kx(X,k)/1e3,Q=Ee-xe/2;switch(X.hazard){case bn.crate:m(w.pack,Y,re,Ee);break;case bn.scanner:m(w.arch,Y,re,Ee);break;case bn.array:m(w.booster,Y,re,Ee);break;case bn.hauler:case bn.ramp:ne(Y,Ee,xe,X.ramp/100,!1,X.id);break;case bn.shuttle:{ne(Y,Ee,xe,0,!0,X.id),Ci(j*16)>0&&p(C,Y,.85,Ee+.03,1.2,.1,.05);let H=(k-X.start)/100;if(H<0){let $=Xr(30,-H);p(C,Y,.02,H+$/2,.12,.04,$)}break}case bn.pulse:p(C,Y,.42,Q,1.76,.08,.12),p(E,Y,.22,Q,1.76,.05,.08),m(w.post,Y,0,Q);break;case bn.split:case bn.broken:{let H=X.hazard===bn.split,$=H?16765466:C;x(1182730,Y,0,Q,.16,.16,xe),m(H?w.capA:w.capR,Y,0,Ee),m(H?w.capA:w.capR,Y,0,Ee-xe);for(let te=.6;te<xe-.3;te+=H?1.2:2)for(let Z of[-1,1])p($,Y,.05,Ee-te,.9,.04,.08,0,Z*.8);break}case bn.clamp:{ue(Y,Q,I<1),x(S,(Y+ae(X.src))/2,-.15,Q,qh(Y-ae(X.src))+1.4,.15,xe),m(w.tower,ae(X.src)+(Y-ae(X.src))*I,0,Ee);break}case bn.wings:X.src===X.lane?m(w.capsule,Y,0,Ee):(ue(Y,Q,I<1),m(w.wing,ae(X.src)+(Y-ae(X.src))*I,0,Q,1,1,1,0,(1-I)*1.4));break;case bn.duct:{let H=Xr(1.9,xe*.6);m(w.nose,Y,0,Ee,1,1,H/1.9),m(w.body,Y,0,Ee-H,1,1,xe-H);for(let $=H;$<=xe;$+=3)m(w.cradle,Y,0,Ee-$);m(w.cradle,Y,0,Ee-xe);break}case bn.piston:{let H=(1-I)*3;x(S,Y,8.2,Q,1.6,.4,xe),x(_,Y,6.1+H/2,Q,.4,3.8-H,.4),m(w.press,Y,H,Ee),I<1&&ue(Y,Q,!0);break}case bn.beam:m(w.arm,Y,0,Ee);break;case bn.sensor:m(w.reel,Y,0,Ee),p(Ci(j*8)>0?16769354:16747034,Y,.4,Q,.2,.08,.2);break}}function ue(X,k,j){if(j)for(let Y of[-1,1])p(16777215,X+Y*.75,.05,k,.08,.06,1.4),p(16777215,X+Y*.75,1,k,.06,2,.06)}function ae(X){return Kn(X)/100}function ve(X,k){let j=Math.floor(X/100);for(let re=Math.floor(j/10)-1;re<=(j+130)/10;re++){let le=re*10,xe=Vc(le),Ee=X/100-le;if(xe===0)for(let I of[-1,1])m(w.road,I*7,-1.5,Ee);if(xe===1&&re%5===0)for(let I of[-1,1])m(w.gantry,I*7.4,-21,Ee,1,1,1,0,I>0?qr:0)}let Y=X*.55;for(let re=Math.floor((X-Y)/2600)-1,le=0;le<7;le++,re++)for(let xe of[-1,1]){let Ee=re*2600+Y+(xe>0?1300:0);Vc((Ee-300)/100)===0&&Vc((Ee+300)/100)===0&&m(w.convoy,xe*7,-1.42,(X-Ee)/100-4.6,1,1,1,0,qr)}}function Be(X,k,j){let Y=.12+j*.022;for(let re=0;re<34;re++){let le=re*.618034%1,xe=re*.754878%1,I=6-(re*.56984%1*46+736-(X/100*1.25+k*2)%46)%46,Q=(le-.5)*15,H=-.6+xe*5.2+.3*Ci(k*.9+re);qh(Q)<1.1||p(15319968,Q,H,I,.012,.012,Y)}}function Ie(X,k,j){let Y=X.rivalX,re=(k-Y)/100;if(M.visible=!X.rivalPass&&re<12&&re>-p0,!M.visible){W=null;return}let le=ae(X.rivalLane),xe=0,Ee=0,I=0;for(let H of X.course.events){if(H.start>Y+900)break;if(!(H.end<Y-200)){if(H.lane!==X.rivalLane){H.lane===X.rivalLane-1&&H.end>Y-250&&H.start<Y+500&&(I=1);continue}if(H.kind===Mn)H.end>Y&&H.start<Y+400&&(xe=nr(xe,ca(H,nr(Y,H.start))/100));else if(H.kind===Gr)H.start<Y+120&&H.end>Y-60&&(Ee=1);else if(H.kind===Fc||H.kind===hi&&H.end-H.start>700)H.start<Y+500&&H.end>Y-60&&(le=null);else{let $=(H.start+H.end)/2,te=(Y-$)/330;qh(te)<1&&(xe=nr(xe,(H.base+150*(1-te*te))/100))}}}le===null&&(le=I?ae(X.rivalLane)+1.5:ae(X.rivalLane-1)),W===null&&(W=le,D=xe),W=Pt.damp(W,le,11,j),D=Pt.damp(D,xe,14,j),M.position.set(W,D-.3*Ee,re),M.rotation.x=Ee?-.75:-.14;let Q=Ci(Y*.0033*qr);for(let[H,$,te]of P)H.rotation.x=te*Q*.75,$.rotation.x=-te*Q*.85}function Je(X,k,j,Y,re,le,xe=X?.x){if(e.visible=Y,!Y){O&&(O.visible=!1),M.visible=!1,W=null;return}for(let Z of c)Z.k=0;let Ee=X.course.events;for(let Z=nr(0,X.ei-4);Z<Ee.length;Z++){let se=Ee[Z];if(se.start>xe+p0*100)break;se.gone||q(se,xe,k)}let I=xe%400;for(let Z=-800;Z<6e3;Z+=400)x(2894378,0,-.12,(I-Z)/100,6.2,.04,.08);let Q=Z=>{if(Z.taken)return;let se=ae(Z.lane),me=Z.z/100,ze=(xe-Z.at)/100,He=X.course.guides;for(let A=X.gi;A<He.length&&He[A].at<Z.at+400;A++){let y=He[A];if(y.alt>=0&&Z.lane===y.alt&&Z.at>=y.at-200&&Z.at<=y.at+2200){let G=Xr(1,nr(0,(Z.at-xe)/1600));se=ae(y.alt)+(ae(y.lane)-ae(y.alt))*G*.62}}if(X.magnet>0&&ze>-6){let A=1+ze/6;se+=(re-se)*A,me+=(le+1-me)*A}m(w.coin,se,me,ze,1,1,1,0,1.1*Ci(k*3+Z.at*.004))},H=X.course.picks;for(let Z=X.pi;Z<H.length&&H[Z].at<xe+7e3;++Z){let se=H[Z];if(!se.taken&&!(se.group&&se.group===X.group&&se.branch!==X.branch))if(se.kind===ra)X.fly||Q(se);else{let me=ae(se.lane),ze=se.z/100+.2+.1*Ci(k*4),He=(xe-se.at)/100;m(w.halo[se.kind],me,ze,He),m(w.power[se.kind],me,ze,He,1.15,1.15,1.15,0,.7*Ci(k*2.5))}}for(let Z of X.sky)Q(Z);if(X.sled>0&&(X.sled>240||Ci(k*20)>0)&&m(w.glider,re,le-.04,0),O){if(O.visible=!!X.fly,X.fly){O.position.set(re,le,.15),O.rotation.z=.05*Ci(k*2),p(10148095,re,le+.15,.55,.18,.18,.22);for(let Z of[-1,1])p(8308991,re+Z*.28,le-.15,3.4,.16,.16,.7)}}else X.fly&&(x(14212579,re,le,0,1.1,1.1,6.4),p(10148095,re,le+.2,.4,.2,.2,.3));if(X.servo>0)for(let Z of[-1,1])m(w.flame,re+Z*.12,le+.06,.06,1,.75+.35*Ci(k*47+Z),1);if(X.magnet>0)for(let Z=0;Z<3;Z++){let se=(k*1.1+Z/3)%1;m(w.field,re,le+.25+se*1.35,0,1.35-.75*se,1.35-.75*se,1,qr/2)}ve(xe,k),Be(xe,k,X.speed/100),Ie(X,xe,j);let $=nr(X.chase,360-X.tick),te=X.chase>0?Xr(1,(zc-X.chase)/40,X.chase/60):nr(0,Xr(1,$/80));if(R.visible=te>0,te>0){let Z=Ci(X.tick/120*3.3*qr);R.position.set(re-(re<-2?-.95:.95),le+.04*qh(Z),1.9+(1-te)*4),R.rotation.x=-.15;for(let[se,me,ze]of v)se.rotation.x=ze*Z*.7,me.rotation.x=-ze*Z*.8}for(let Z of c)Z.m.count=Z.k,Z.m.visible=Z.k>0,Z.k&&(Z.m.instanceMatrix.needsUpdate=!0,Z.m.instanceColor&&(Z.m.instanceColor.needsUpdate=!0))}return{draw:Je}}var ye=n=>document.getElementById(n),dn=(n,e)=>{let t=ye(n);t.textContent!==e&&(t.textContent=e)},Ct=n=>Math.round(n).toLocaleString("en-US"),x0=matchMedia("(pointer:coarse)").matches,_0=matchMedia("(prefers-reduced-motion:reduce)"),m0=window.webkit?.messageHandlers?.farstride,g_=!!m0,x_=!0,y0=n=>{x_=n},Yr=n=>{x_&&m0&&m0.postMessage(n)},Ri=(n,e)=>'<svg viewBox="0 0 24 24" aria-hidden=true class='+(e?"fill":"line")+">"+n+"</svg>",fa={pause:Ri('<path d="M7 5h3.4v14H7zM13.6 5H17v14h-3.4z"/>',1),magnet:Ri('<path d="M5 4v7.5a7 7 0 0 0 14 0V4h-4.2v7.3a2.8 2.8 0 0 1-5.6 0V4z"/><path d="M5 8h4.2M14.8 8H19"/>'),double:Ri('<path d="M4 9l6 7M10 9l-6 7M13.5 10a3 3 0 1 1 5.4 1.9L13.4 18H20"/>'),boost:Ri('<path d="M5 12l7-7 7 7M5 19l7-7 7 7"/>'),ship:Ri('<path d="M12 2.5c3 2.6 4.2 6 4.2 9.5v5H7.8v-5c0-3.500 1.200-6.900 4.200-9.500zM7.800 13L4.500 17.500V20h3.300M16.200 13l3.300 4.500V20h-3.300M12 17v4.500"/>'),glider:Ri('<path d="M2.500 13.500l5-3h11l3 3-3 1.500h-13zM7 18.500h10"/>'),shield:Ri('<path d="M12 3l7.500 2.800v5.700c0 4.500-3 7.700-7.500 9.500-4.500-1.800-7.500-5-7.500-9.500V5.800z"/>'),sentry:Ri('<path d="M12 3.500L21.500 20h-19zM12 10v4.500M12 17v.500"/>'),star:Ri('<path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/>',1),left:Ri('<path d="M15 5l-7 7 7 7"/>'),right:Ri('<path d="M9 5l7 7-7 7"/>')};function Kh(n,e){let t=ye(n),i=Math.max(0,Math.min(1,e)).toFixed(3);t.dataset.at!==i&&(t.dataset.at=i,t.style.setProperty("--at",i))}var Yh=new Map,p_="";function Hc(n){let e=n.map(t=>t.id+Math.ceil(t.p*48)).join();if(e!==p_){p_=e;for(let[t,i]of Yh)n.some(s=>s.id===t)||(i.remove(),Yh.delete(t));for(let{id:t,p:i,name:s}of n){let r=Yh.get(t);r||(r=document.createElement("div"),r.className="gauge "+t,r.innerHTML=fa[t],r.setAttribute("role","img"),r.setAttribute("aria-label",s),Yh.set(t,r),ye("gauges").append(r)),r.style.setProperty("--left",Math.max(0,Math.min(1,i)).toFixed(3))}}}function Zh(n,e,t=0,i=!1){dn("score",n),dn("stats",e);let s=ye("charge"),r=t.toFixed(2);s.dataset.v!==r&&(s.dataset.v=r,s.style.setProperty("--left",r)),s.classList.toggle("on",i)}var g0;function Zn(n,e=!1){let t=ye("spark");t.textContent=n,t.classList.toggle("big",e),g0?.cancel(),g0=t.animate(_0.matches?[{opacity:1},{opacity:1,offset:.7},{opacity:0}]:[{opacity:0,transform:"translate(-50%,8px) scale(.86)"},{opacity:1,transform:"translate(-50%,0) scale(1)",offset:.14},{opacity:1,transform:"translate(-50%,0) scale(1)",offset:.72},{opacity:0,transform:"translate(-50%,-10px) scale(1)"}],{duration:e?1300:800,easing:"ease-out"})}var __=()=>g0?.cancel(),Aw={jump:["Jump","Swipe up to jump","Press \u2191 to jump"],duck:["Duck","Swipe down to duck","Press \u2193 to duck"],left:["Left","Swipe left to change wire","Press \u2190 to change wire"],right:["Right","Swipe right to change wire","Press \u2192 to change wire"]},m_="";function Gc(n="",e=!1){let t=n+(e?"!":"");if(t===m_)return;m_=t;let i=ye("cue");i.className=n?"on "+n+(e?" teach":""):"",dn("cueText",n?Aw[n][e?x0?1:2:0]:"")}function v0(){_0.matches||ye("veil").animate([{opacity:1},{opacity:0}],{duration:320,easing:"ease-out"})}function M0(n){let e=ye("count"),t=n>0?String(Math.ceil(n/.55)):"";e.textContent!==t&&(e.textContent=t,t&&!_0.matches&&e.animate([{opacity:0,transform:"translate(-50%,-50%) scale(1.35)"},{opacity:1,transform:"translate(-50%,-50%) scale(1)"}],{duration:180,easing:"ease-out"}))}function Kr(n,e,t,i,s=[]){let r=ye(n);(r.children.length!==e.length||[...r.children].some((o,a)=>o.textContent!==e[a]))&&r.replaceChildren(...e.map((o,a)=>{let c=document.createElement("button");return c.textContent=o,c.onclick=()=>r.pick(a),c})),r.pick=i,[...r.children].forEach((o,a)=>{o.setAttribute("aria-pressed",a===t),o.disabled=s.includes(a)})}var y_=10,b0=["","","jump","duck","left","right"],Cw=3,v_={left:ha,right:Bc,jump:Oh,duck:kc,sled:r0},Rw={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"jump",KeyW:"jump",Space:"jump",ArrowDown:"duck",KeyS:"duck",KeyE:"sled",ShiftLeft:"sled",ShiftRight:"sled"},M_=[["coins","Collect % coins",150],["jumps","Jump % times",15],["ducks","Duck % times",10],["moves","Change wire % times",20],["roof","Run % m on truck roofs",80],["powers","Grab % power-ups",2],["dist","Run % m",800]];function b_({scene:n,cue:e,learn:t,learned:i}){let s=new URLSearchParams(location.search),r=s.has("seed")?Number(s.get("seed"))>>>0:null,o={best:[0,0,0],level:1,set:0,prog:[0,0,0],carry:0,seen:{}},a=0,c=!1,l=!1;try{if(localStorage.hwSolo8)Object.assign(o,JSON.parse(localStorage.hwSolo8));else if(localStorage.hwSolo7){let D=JSON.parse(localStorage.hwSolo7);Object.assign(o,{level:D.level||1,set:D.set||0,prog:D.prog||[0,0,0]})}}catch{}let u=()=>{try{localStorage.hwSolo8=JSON.stringify(o)}catch{}},h=D=>{let[V,F,ne]=M_[(o.set*3+D)%M_.length],q=Math.round(ne*(1+o.set*.25));return{k:V,goal:q,text:F.replace("%",q)}},f=(D,V)=>V==="roof"?Math.floor(D.roofCm/100):V==="dist"?Math.floor(D.x/100):D[V],d=d_(n);Lx(D=>b&&Vc(D)===2);let m=ye("sled");m.innerHTML=fa.glider;let g=null,x=0,p=1,S=0,b=!1,_=!1,E=null,C=null,w=-1,R=!1,v=!0,M=()=>g.course.events.find(D=>D.end>=g.x-Bn&&D.lane===g.lane&&!D.gone&&D.start<g.x+g.speed*1.3),P=null;function O(){!P||g.dead||P.end>g.x||(o.seen[P.hazard]=(o.seen[P.hazard]||0)+1,P=null)}let W={get run(){return g},best:D=>o.best[D]||0,start(D){p=D;let V=r??(x===0&&!o.best.some(Boolean)?At.devSeed:Math.random()*4294967296>>>0);x++,g=i_({rules:At.rulesVersion,mode:1,seed:V,difficulty:D,sector:0,openingId:0},{base:o.level}),S=0,v=!1,C=null,w=-1,_=!1,c=l=!1,E=P=null},act(D){g&&v_[D]&&(b0[Xh(g)]===D&&t(D),Wh(g,v_[D]),W.feedback())},key(D,V){let F=Rw[D];return!F||!g?!1:(F==="duck"&&(g.hold=V?1:0),V&&W.act(F),!0)},release(){g&&c_(g)},feedback(){let D=g.flags;D&&(g.flags=0,R||(D&d0&&Zn("Rival passed"),D&f0&&Zn("No-hit bonus"),D&h0&&Zn("Close!"),D&kh&&Zn(xt.power[g.lastPower],!0),D&Hh&&Zn(xt.streak,!0),D&Gh&&Zn(xt.glider,!0),D&Vh&&Zn(xt.glider+" lost",!0),D&zh&&(_=!0,Zn("Stumble! One more ends the run",!0))),!R&&(D&c0&&e("launch"),D&l0&&e("load"),D&Fh&&e("land",2),D&u0&&e("coin",g.coins),D&(kh|Hh|Gh)&&e("boost"),D&(zh|Vh)&&e("hit",1)))},step(){if(E={x:g.x,y:g.y,z:g.z},C)for(;C.i<C.log.length&&C.log[C.i][0]<=g.tick;)Wh(g,C.log[C.i++][1]),W.feedback();else if(w>=0){let D=h_(g,w);D&&(Wh(g,D),W.feedback())}u_(g),W.feedback(),O(),g.air?(g.fly||g.z/1e4<S)&&(S=g.z/1e4):S=g.z/1e4},get ground(){return S},reason(){let D=At.hazards[g.cause];return g.caught?"Two stumbles in a row and the Sentry caught you":D?ao[D.id]:"Run over"},settle(){if(v||!g||(v=!0,s.has("replay")))return 0;c=g.score>(o.best[p]||0),o.best[p]=Math.max(o.best[p]||0,g.score);for(let V=0;V<3;V++){let F=h(V);o.prog[V]=Math.min(F.goal,o.prog[V]+f(g,F.k))}[0,1,2].every(V=>o.prog[V]>=h(V).goal)&&(o.level=Math.min(30,o.level+1),o.set++,o.prog=[0,0,0],l=!0);let D=(o.carry||0)+g.coins;return a=Math.floor(D/y_),o.carry=D%y_,u(),a},goals:D=>[0,1,2].map(V=>{let F=h(V);return{text:F.text,goal:F.goal,now:Math.min(F.goal,o.prog[V]+(D&&g?f(g,F.k):0))}}),get level(){return o.level},result:()=>({score:g.score,best:o.best[p],record:c,promoted:l,level:o.level,metres:Math.floor(g.x/100),coins:g.coins,banked:a}),hide(){b=!1,m.hidden=!0,d.draw(null,0,0,!1)},draw(D,V,F,ne,q=1){b=F&&!!g;let ue=(X,k)=>E&&Math.abs(k-E[X])<200?E[X]+(k-E[X])*q:k,ae=E&&Math.abs(g.z-E.z)<2e4?E.z+(g.z-E.z)*q:g?.z;if(d.draw(g,D,V,b,g?ue("y",g.y)/100:0,g?ae/1e4:0,g?ue("x",g.x):0),m.hidden=!ne||!g.sleds||g.sled>0||!!g.fly,!ne)return;m.classList.toggle("call",_&&g.chase>0),Zh(Ct(g.score),`${Ct(g.x/100)} m   ${Ct(g.coins)} coins${Rs(g)>1?"   \xD7"+Rs(g):""}`,g.drive>0?g.drive/ua:g.charge/a0,g.drive>0);let ve=[];g.chase>0&&ve.push({id:"sentry",p:g.chase/zc,name:"Sentry close behind"}),g.fly&&ve.push({id:"ship",p:(g.flyTo-g.x)/Math.max(1,g.flyTo-g.flyFrom),name:xt.power[4]}),g.magnet>0&&!g.drive&&ve.push({id:"magnet",p:g.magnet/Wr,name:xt.power[1]}),g.amp>0&&ve.push({id:"double",p:g.amp/Wr,name:xt.power[2]}),g.servo>0&&ve.push({id:"boost",p:g.servo/Wr,name:xt.power[3]}),g.sled>0&&ve.push({id:"glider",p:g.sled/o0,name:xt.glider}),Hc(ve);let Be=b0[Xh(g)],Ie=Be&&M(),Je=Ie&&(o.seen[Ie.hazard]||0)<Cw;Je&&(P=Ie),Gc(Ie&&(Je||!i(Be))?Be:"",Ie&&!i(Be))},get teaching(){let D=g&&b0[Xh(g)];return!!D&&!i(D)},hook:{setAuto(D){w=D},stage(D,V=[]){let F=g.course;F.cursor=1e9,F.guides=[],g.ei=g.pi=g.gi=0,F.events=D.map(([ne,q,ue,ae=0],ve)=>{let Be=At.hazards.findIndex(X=>X.id===ne),Ie=At.hazards[Be],Je=g.x+ue;return{id:ve+1,chunk:0,hazard:Be,kind:Ie.kind,motion:Ie.motion,lane:q,src:Ie.motion===Vx||Ie.motion===Hx&&ve&&D[ve-1][0]===ne?q-1:q,start:Je,end:Je+(ae||Ie.lengthCm),low:Ie.lowCm,high:Ie.highCm,base:0,ramp:ne==="ramp"?400:0,lock:0,wake:-1,gone:0}}),F.picks=V.map(([ne,q,ue],ae)=>({id:ae,at:g.x+ue,lane:q,z:90,kind:ne,group:0,branch:0,taken:0}))},setLog(D){C={log:D,i:0}},quiet(D){R=D},power(D){g.course.picks.unshift({id:0,at:g.x+20,lane:g.lane,z:g.z/100+90,kind:D,group:0,branch:0,taken:0}),g.pi=0},state:()=>({tick:g.tick,x:g.x,lane:g.lane,z:g.z,coins:g.coins,score:g.score,dead:g.dead,fly:g.fly,flyLeft:l_(g),magnet:g.magnet,chase:g.chase,air:g.air,duck:g.duck,seed:g.key.seed,jumps:g.jumps,moves:g.moves,ducks:g.ducks,near:g.near,dareGot:g.dareGot,dareDone:g.dareDone,rivalPass:g.rivalPass,forkKick:g.forkKick})}};return W}function S_(n){let e=new Map,t=new Map,i=n.clone();return T_(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function T_(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)T_(n.children[i],e.children[i],t)}var Xc=[],Jn,S0,qc=0,Wc=0,ir=0,T0=0,da=[],Zr=!1;function sr(){clearTimeout(S0),Jn&&(Jn.onclose=Jn.onmessage=Jn.onopen=null,Jn.close(),Jn=null);for(let n of Xc)n.actor.visible=!1;da=[],Wc=T0=qc=0,Zr=!1}function Iw(){let n=S_(ut),e={};return n.traverse(t=>{t.isBone&&(e[t.name]=t)}),kt.add(n),n.visible=!1,{actor:n,joints:e}}function w_(n,e,t,i){sr();let s;try{if(s=new URL(n),!(location.hostname==="127.0.0.1"&&s.hostname==="127.0.0.1"&&s.protocol==="ws:")&&s.protocol!=="wss:"||s.username||s.password||s.hash)throw Error();Jn=new WebSocket(s.href)}catch{i("Enter a secure wss:// race address.");return}for(;Xc.length<3;)Xc.push(Iw());function r(){let a=!Zr;sr(),a&&i("Race disconnected. Check the host address.")}function o(){clearTimeout(S0),S0=setTimeout(r,12e3)}o(),e("Connecting\u2026"),Jn.onopen=()=>Jn.send(JSON.stringify({v:3})),Jn.onclose=r,Jn.onmessage=a=>{let c;try{if(typeof a.data!="string"||a.data.length>4096||(c=JSON.parse(a.data),c.v!==3||!Number.isInteger(c.id)||c.id<0||c.id>3||!Number.isInteger(c.seed)||c.seed<1||Wc&&(Wc!==c.seed||ir!==c.id)||!Number.isFinite(c.wait)||!Array.isArray(c.players)||c.players.length!==4))throw Error();for(let l of c.players)if(l&&(!Number.isFinite(l.x)||l.x<0||l.x>16e3||!Number.isInteger(l.lane)||l.lane<0||l.lane>3||!Number.isFinite(l.z)||l.z<0||l.z>250||!Number.isFinite(l.duck)||l.duck<0||l.duck>1))throw Error();if(!c.players[c.id])throw Error()}catch{r();return}if(o(),ir=c.id,Wc=c.seed,da=c.players,c.phase==="wait"&&e(da.filter(Boolean).length+" / 4 runners connected"),(c.phase==="countdown"||c.phase==="live")&&(qc||(e("P"+(ir+1)+"   \xB7   Start in "+Math.ceil(c.wait)),c.wait<=.01&&(qc=performance.now()||1,t(Wc)))),Zr&&da[ir].place&&e("P"+(ir+1)+"   \xB7   Finished "+da[ir].place+" / 4"),c.phase==="done"){let l=!Zr;sr(),l&&i("Race ended")}}}function Jh(n,e,t,i,s,r=!1,o=!1){if(!qc||Zr||Jn?.readyState!==1)return;let a=performance.now();if(!(!r&&!o&&a-T0<1e3/15)){if(T0=a,Zr=r||o,Zr)for(let c of Xc)c.actor.visible=!1;Jn.send(JSON.stringify({x:Math.min(16e3,n*100),lane:e,z:Math.min(250,Math.max(0,t*100)),duck:i,coins:s,fallen:r,finish:o}))}}function E_(n,e,t){if(!qc)return"";let i=da.filter((r,o)=>o!==ir),s=1;return Xc.forEach(({actor:r,joints:o},a)=>{let c=i[a];if(!c||c.fallen){r.visible=!1;return}let l=c.x*.01,u=l-e;(u>0||c.place)&&s++;let h=Ln(c.lane);if(!(!c.place&&u>-5&&u<36&&(Math.abs(u)>.92||Math.abs(h-t)>.68))){r.visible=!1;return}let d=r.visible?1-Math.exp(-n*17):1;r.visible=!0;let m=an(l)+.69-.34*c.duck+c.z*.01;r.position.x+=(h-r.position.x)*d,r.position.y+=(m-r.position.y)*d,r.position.z+=(-u-r.position.z)*d,r.rotation.set(0,Math.PI/2,0);let g=l/1.8*Math.PI;o.Chest.rotation.set(.05*Math.sin(g),0,-.13-.51*c.duck),o.Skull.rotation.set(0,0,.36*c.duck);for(let x=0;x<2;x++){let p=2*x-1,S=p*Math.cos(g),b=.6+.14*S+1.25*c.duck;o["Thigh"+x].rotation.set(.1*p,0,.42*S+b*.5),o["Shin"+x].rotation.z=-b,o["Shoe"+x].rotation.z=b*.5-.42*S,o["Upper"+x].rotation.set(-p*.62,0,-.47*S),o["Lower"+x].rotation.z=.57}}),"P"+(ir+1)+" \xB7 "+s+"/4"}function A_(n,e=1){let t=.38*(1-Math.exp(-n/23))+.43*Math.log(n)/Math.log(1e6),s=Math.min(1,Math.max(0,t+[-.07,-.03,.01,.04,.11,-.04,.03,.09,.13,.16][(n-1)%10]+(e-1)*.13));return{seed:Math.imul(n,2654435761),level:n,count:6+Math.floor(16*t)+(n%10===0?6:n%4),pressure:s,speed:5.2+3*s}}function w0(n,e,t){let i=n.seed+Math.imul(2654435769,e+1)>>>0,s=()=>(i=Math.imul(i^i>>>16,2146121005),i=Math.imul(i^i>>>15,2221713035),i=(i^i>>>16)>>>0),{pressure:r,level:o,speed:a}=n,c=s()%3-1;(t+c<0||t+c>3)&&(c=-c);let l=t+c,u=s()%4;s()%100<42+Math.floor(44*r)&&(u=t);let h=[u,(u+1+s()%3)%4],f=h.map(()=>{let x=s()%100;return o===1&&e<2?0:x<23*r?2:x<46?1:0});o<=3&&!e&&(h[0]=1,h[1]=3,f[0]=o-1,l=o===3?2:1),o===1&&(e===1||e===2)&&(h[0]=1,h[1]=0,l=e,f[0]=e);for(let x=0;x<2;x++)if(h[x]===l&&l!==t)do h[x]=(h[x]+1)%4;while(h[x]===h[1-x]);for(let x=0;x<2;x++){let p=h[x],S=h[1-x];f[x]===2&&(p===l||p===0&&S===1||p===3&&S===2)&&(f[x]=0)}let d=e%6===2,m=e%6===4;(d||m)&&(h[0]=t,h[1]=(t+2)%4,d?(l===t&&(l+=t<2?1:-1),f[0]=2,f[1]=1):(l=t,f[0]=f[1]=0));let g=a*(2.08-.68*r+(e%6===4?.22:e%6===1?.13:0)+.2*(s()%1e3)/1e3);return{lanes:h,types:f,trail:l,gap:g,convoy:d,surge:m,prize:e%5===3?1+Math.floor(e/5)%2:0}}var Pw=Math.PI*2,{sin:jh,cos:Lw,exp:R0,min:Jr,max:P0}=Math,E0=n=>P0(0,Jr(1,n)),R_={start:.32,coin:.48,step:.39,load:.29,launch:.43,land:.73,hit:.88,boost:1.22,clear:1.07,pause:.19},Dw=[1,1.125,1.25,1.5,1.6875,2],Nt,rr,Is,C_=-1,L0=!1,I0=!1,A0=new Map,C0=25839;function D0(){return C0=Math.imul(1664525,C0)+1013904223>>>0,C0/2147483648-1}function Nw(n){let e=Nt.createBuffer(1,Math.ceil(R_[n]*24e3),24e3),t=e.getChannelData(0);function i(a,c,l,u,h=c,f=.08,d=.001){let m=0,g=Math.floor(a*24e3),x=Jr(t.length,g+Math.ceil(7*u*24e3));for(let p=g;p<x;p++){let S=(p-g)/24e3;m+=Pw/24e3*(c+(h-c)*Jr(1,S/f)),t[p]+=l*Jr(1,S/d)*R0(-S/u)*jh(m)}}function s(a,c,l,u,h=.001){let f=0,d=0,m=Math.floor(a*24e3);for(let g=m;g<t.length;g++){let x=(g-m)/24e3;f+=u*(D0()-f),d+=.016*(f-d),t[g]+=(f-d)*c*Jr(1,x/h)*R0(-x/l)}}function r(a,c){s(a,.31*c,.009,.88),i(a,1790,.08*c,.015),i(a+.014,833,.081*c,.02)}function o(a,c,l){i(a,c,.118*l,.111),i(a,2.71*c,.039*l,.055),i(a+.008,1.006*c,.057*l,.098),s(a,.093*l,.009,.7)}switch(n){case"step":case"land":{let a=n==="step"?.52:1;i(0,171,.35*a,.064,63,.055),s(0,.58*a,.043,.41),i(.005,286,.136*a,.073),i(.009,473,.061*a,.12,461,.26),i(.016,716,.041*a,.095),r(.044,.72*a),n==="land"&&(s(.054,.44,.074,.24),i(.062,153,.146,.133,129,.21),i(.053,309,.089,.18),r(.128,.39));break}case"load":i(0,356,.104,.126,187,.19,.019),i(0,697,.046,.11,396,.19,.017),s(0,.25,.11,.24,.03),r(.06,.38);break;case"launch":s(0,.53,.098,.35,.015),i(.002,149,.193,.09,77,.069),i(0,324,.117,.081,924,.138,.013),i(.021,656,.068,.065,1784,.12,.012),i(.035,237,.086,.119),r(.017,.56);break;case"hit":i(0,183,.39,.099,48,.071),s(0,.79,.073,.69),s(.037,.49,.17,.18);for(let a=0;a<4;a++){let c=.017+a*a*.021;i(c,[341,901,532,1308][a],.106/(1+a*.36),.119),r(c,.68/(1+a*.45))}break;case"boost":i(0,132,.274,.21,43,.188),i(.035,261,.168,.22,472,.36,.076),s(0,.48,.15,.7,.027),s(.02,.92,.39,.38,.068);break;case"coin":o(0,988,1);break;case"clear":[440,660,880,1100].forEach((a,c)=>o(c*.117,a,1.01)),i(.215,220,.108,.244,220,.1,.051);break;case"start":r(0,.7),i(.031,396,.084,.071,668,.085);break;case"pause":r(0,.4),i(0,580,.065,.055,311,.05);break}for(let a=0;a<t.length;a++)t[a]*=Jr(1,(t.length-a-1)/320);return e}function Uw(){let n=Nt.createBuffer(1,96e3,24e3),e=n.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=D0();function t(i,s,r){let o=Nt.createGain();o.gain.value=0,o.connect(rr);let a,c;if(s==="sine")a=Nt.createOscillator(),a.type=s,a.frequency.value=i,c=a.frequency,a.connect(o);else{a=Nt.createBufferSource(),a.buffer=n,a.loop=!0;let l=Nt.createBiquadFilter();l.type=s,l.Q.value=r,l.frequency.value=i,c=l.frequency,a.connect(l).connect(o)}return a.start(),(l,u=i)=>{let h=Nt.currentTime;o.gain.setTargetAtTime(l,h,.044),c.setTargetAtTime(u,h,.062)}}return{gust:t(243,"lowpass",0),rush:t(757,"bandpass",.83),servo:t(193,"sine"),tooth:t(586,"sine"),jet:t(154,"bandpass",.61),fan:t(1272,"bandpass",.5)}}function I_(){rr&&rr.gain.setTargetAtTime(L0?0:.78,Nt.currentTime,.015)}function N0(n){L0=!!n,I_()}function pa(){if(!Nt){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{Nt=new n({latencyHint:"interactive"})}catch{try{Nt=new n}catch{return}}rr=Nt.createGain(),rr.gain.value=0;let e=Nt.createDynamicsCompressor();e.threshold.value=-10,e.knee.value=6,e.ratio.value=9,e.attack.value=.003,e.release.value=.117,rr.connect(e).connect(Nt.destination),Is=Uw(),I_()}Nt.state!=="running"&&Nt.resume().catch(()=>{})}function $h(n,e=0){if(n==="pause"&&(I0=!0,Is))for(let s of Object.values(Is))s(0);if(n==="start"&&(I0=!1),!Nt||L0||!Object.prototype.hasOwnProperty.call(R_,n))return;A0.has(n)||A0.set(n,Nw(n));let t=Nt.createBufferSource();t.buffer=A0.get(n),t.playbackRate.value=n==="coin"?Dw[P0(0,Math.floor(e)-1)%6]:n==="step"?(e%2?.943:1.025)+D0()*.019:n==="hit"&&e?.72:1;let i=Nt.createGain();if(i.gain.value=n==="land"&&e?Jr(1.08,.6+.16*Math.abs(e)):1,t.connect(i),n==="step"&&Nt.createStereoPanner){let s=Nt.createStereoPanner();s.pan.value=e%2?-.113:.113,i.connect(s).connect(rr)}else i.connect(rr);t.start()}function P_(n=0,e=0,t=0,i=0,s=-1){if(!Nt||Nt.state!=="running")return;let r=Nt.currentTime;if(r-C_<.04)return;C_=r;let o=E0(n*.122),a=E0(i*.54),c=s<0?0:E0(s*4)*R0(-P0(0,s-.93)*.64),l=.89+.14*jh(1.17*r)+.13*Lw(.57*r),u=o*(1-.76*e)*(1-.85*a),h=182+35*o+91*t+15*jh(15*r),f=I0||document.hidden?0:1;Is.gust(f*l*(.121+.082*o+.33*a),225+157*a),Is.rush(f*(.019+.13*a+.051*e),680+290*a),Is.servo(f*u*(.008+.004*jh(21*r)),h),Is.tooth(f*u*.003,h*3.066),Is.jet(f*c*.73,165+53*c),Is.fan(f*c*.255,981+600*c)}var{min:Fw,max:L_,exp:Qh,sin:Yc,cos:Ow,PI:D_,sqrt:Bw}=Math,{smoothstep:Kc}=Pt,Zc=new L,ef=new L,F0=new Mt,ts=new Mt,U_=new Mt,Ii=new L,N_=new L,U0=new rn,F_={},jr=0,ma=1,O0=-18.8,B0=0,k0=0,ns;function kw(){let n=new wt;kt.add(n);let e=new pt(new qn(19,19),new xn({side:on,transparent:!0,depthWrite:!1,uniforms:{clock:{value:0}},vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;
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
  }`}));n.add(e);let t=new wt,i=new tc(new Kt(1,1,1));for(let s=0;s<18;s++){let r=new Er(i,new Ks({color:s%3===0?16765066:8508159,transparent:!0,opacity:.74}));t.add(r)}return n.add(t),{node:n,disc:e,lattice:t}}function O_(){ns&&(ns.node.visible=!1)}function B_(n,e,t,i){jr=n,ma=e<2?-1:1,B0=t,Zc.copy(ut.position),U_.copy(ut.quaternion),ef.copy(We.position),F0.copy(We.quaternion),O0=Fx(Zc.x+ma*1.44,i+B0*1.48),k0=Bw(2*(Zc.y-O0-.25)/3.71);for(let[s,r]of Object.entries(Vt))F_[s]=r.quaternion.clone();jr&&(ns??=kw(),ns.node.visible=!0,ns.disc.visible=jr===1,ns.lattice.visible=jr===2)}function k_(n,e){let t=jr?n*.63:Fw(n,k0),i=jr?0:L_(0,n-k0),s=Kc(n,0,.82),r=1-Qh(-i*8),o=i>0?.34*Qh(-i*4.8)*Math.abs(Yc(13*i)):0,a=B0*1.67*(1-Qh(-t*.61));ut.position.copy(Zc),ut.position.y+=-1.855*t*t+o,ut.position.x+=ma*(1.53*(1-Qh(-t))+.18*r),ut.position.z-=a+.21*r,ts.setFromEuler(U0.set(-1.21*t,ma*.45*t,ma*.92*t,"YXZ")),ut.quaternion.copy(U_).multiply(ts),ts.setFromEuler(U0.set(0,D_/2+ma*.6,D_/2,"YXZ")),ut.quaternion.slerp(ts,r);for(let c=0;c<2;c++){let u=function(h,f,d,m){let g=h+c;ts.setFromEuler(U0.set(f,d,m)),Vt[g].quaternion.slerpQuaternions(F_[g],ts,s)},l=c*2-1;u("Upper",-l*(1.19+.76*Yc(t*3.3+l))*(1-.43*r),l*.12,.63+.61*Yc(l+t*4)),u("Lower",0,0,.69+.31*Ow(t*5+l)),u("Thigh",-.13*l,0,.54+.41*Yc(4*t+l)),u("Shin",0,0,-1.04-.54*Yc(4*t+l))}if(e===1)Ii.set(.24,.43,0).applyQuaternion(ut.quaternion).add(ut.position),Ii.y=L_(Ii.y,O0+.14),N_.set(1,-.37,0).applyQuaternion(ut.quaternion).add(Ii),We.position.copy(Ii),We.up.set(0,1,0).applyQuaternion(ut.quaternion),We.lookAt(N_),We.up.set(0,1,0),ts.copy(We.quaternion),We.quaternion.slerpQuaternions(F0,ts,Kc(n,0,.38)),We.position.lerpVectors(ef,Ii,Kc(n,0,.28));else{let c=Kc(n,0,.94);Ii.copy(ef).sub(Zc).add(ut.position),Ii.y+=.34*s,We.position.lerpVectors(ef,Ii,c),We.lookAt(ut.position),ts.copy(We.quaternion),We.quaternion.slerpQuaternions(F0,ts,c)}if(jr){let c=Kc(n,0,5);We.getWorldDirection(Ii),ns.node.position.copy(e===1?We.position:ut.position).addScaledVector(Ii,13-12.6*c),ns.node.quaternion.copy(We.quaternion),ns.disc.material.uniforms.clock.value=n,ns.lattice.children.forEach((l,u)=>{let h=.36*1.32**((u+5*n)%18);l.scale.setScalar(h),l.rotation.set(.27*n+u*.072,n*.39,.66*n+u*.12)})}return i>0}var{sin:rs,cos:nl,exp:zw,max:ln,min:cr,abs:Ni,PI:eo,floor:di}=Math,{damp:pi,clamp:il,smoothstep:cn}=Pt,G_=xt.coats,uf=[0,15,45,90,150],it="menu",Fe=0,Jt=1,ks=1,Ma=0,Qn=0,Ut=0,En=1,Ui=Ln(1),Ns=0,ba=!1,wn=0,no=0,mi=1/0,Gt,$c,hf,ff,W0=0,Ls=0,$r=0,Oi=0,is=10,ar=0,Qc=0,W_="",df=0,jn=null,kn=0,Us=0,Li=0,xa=0,el=!1,ss=0,mf=!1,X0=!0,Tn=0,Z0=!1,J0="",to=0,Qr=0,Ps=0,Di=0,fi=0,Fi=0,Ht=0,X_=.72,pn=0,$n=-1,sf=!1,rf=0,Sn=0,Pi=0,Sa=!0,Os=-1;function q_(){Os<0&&(Os=0,nn("launch"))}var z_={load:"light",launch:"light",land:"soft",hit:"heavy",boost:"medium",clear:"success",step:""};function nn(n,e){$h(n,e),n!=="step"&&n!=="coin"&&z_[n]&&Yr(z_[n])}var q0=new URLSearchParams(location.search).get("solo"),V_=n=>il(3+(n-6)*.055,3,3.9),bt=()=>!!st&&Fe===1,of=0,sl=!1,Bs=0,af=1,os="",tl=null,io=1,Fs=0,cf=Ln(1),H_=0,tf=(n,e)=>tl?tl[n]+(e-tl[n])*io:e,so=()=>bt()&&Oe.cam===2?0:Oe.cam,j0=n=>!!Oe.learned[n==="right"?"left":n];function $0(n){let e=n==="right"?"left":n;e!=="sled"&&!Oe.learned[e]&&(Oe.learned[e]=1,as())}var Oe={wallet:0,owned:1,finish:0,difficulty:1,sound:!0,quality:1,region:0,falls:0,hole:10+di(21*Math.random()),cam:0,haptics:!0,mode:0,learned:{},medals:{},launched:0};try{Jt=ks=il(parseInt(localStorage.hwStage)||1,1,1e6),Ma=+localStorage.hwBest||0,Object.assign(Oe,JSON.parse(localStorage.hwRunner||"{}"))}catch{}var st=q0==="1"||zx&&q0!=="0"?b_({scene:kt,cue:nn,learn:$0,learned:j0}):null;function as(){try{localStorage.hwStage=ks,localStorage.hwBest=Ma,localStorage.hwRunner=JSON.stringify(Oe)}catch{}}function ol(){if(!X0){if(X0=!0,bt()){let n=st.settle();n&&(Oe.wallet+=n,as());return}Oe.wallet+=Qn,Fe===1&&(Ma=ln(Ma,di(Ut))),as()}}var Q0=()=>Fe===2?0:Fe?Oe.region:di((Jt-1)/5)%3,Y_=n=>'<span class=stars aria-label="'+n+' of 3 medals">'+[1,2,3].map(e=>fa.star.replace("class=fill",'class="fill'+(e<=n?" won":"")+'"')).join("")+"</span>";function em(){for(let[n,e]of[["campaign",0],["endless",1],["race",2]])ye(n).setAttribute("aria-pressed",Fe===e);Zp(Q0()),dn("shop","Garage"),ye("stage").hidden=it!=="menu"||Fe!==0||ks<2,dn("stageName","Mission "+Ct(Jt)),ye("stageMedals").innerHTML=Y_(Oe.medals[Jt]||0),ye("backstage").disabled=Jt<=1,ye("forwardstage").disabled=Jt>=ks,Z0&&dn("go",it==="pause"?"Resume":Fe===2?"New race":it==="lost"?"Try again":it==="win"?"Next mission":Fe===0&&ks<2?"Play mission 1":"Play")}var or=(n,e)=>"<div><dd>"+e+"</dd><dt>"+n+"</dt></div>";function ei(n){let e=it;it=n,document.body.dataset.phase=n,document.body.dataset.mode=["missions","endless","race"][Fe];let t=["run","fall","extract"].includes(n),i=n==="lost"||n==="win";if(ye("menu").hidden=t,ye("top").hidden=n!=="run",ye("pause").hidden=n!=="run",ye("pause").innerHTML=Fe===2?"Exit":fa.pause,ye("pause").setAttribute("aria-label",Fe===2?"Leave race":"Pause"),ye("modes").hidden=n!=="menu",ye("home").hidden=n==="menu",ye("shop").hidden=n==="pause",ye("restart").hidden=n!=="pause",ye("meter").hidden=n!=="run"||Fe===1,ye("wordmark").hidden=n!=="menu",ye("title").hidden=n==="menu",n!=="run"&&(Gc(),Hc([]),__(),M0(0),ye("sled").hidden=!0),ye("skip").hidden=n!=="extract"||!Oe.launched,jn=null,!t){let s="",r="",o="",a="";if(n==="menu")s=xt.title,r=Fe?bt()?st.best(Oe.difficulty)?"Best "+Ct(st.best(Oe.difficulty)):"Run as far as you can.":Ma?"Best "+Ct(Ma)+" m":"Run as far as you can.":ks<2?`Get ${xt.robot} to ${xt.rocket}.`:xt.worlds[Q0()];else if(bt()){let l=st.result();s=n==="pause"?"Paused":Ct(l.score),i&&(r=st.reason(),a=l.promoted?"Goals complete. Every point now counts \xD7"+l.level:l.record?"New best":l.best>l.score?Ct(l.best-l.score)+" short of your best":""),o=(n==="pause"?or("Score",Ct(l.score)):"")+or("Metres",Ct(l.metres))+or("Coins",Ct(l.coins))+(i?or("Banked","+"+l.banked):"")}else{let l=n==="win"&&Fe!==2;if(s=n==="pause"?"Paused":Fe===2?"Finished":l?"Liftoff":Fe?Ct(Ut)+" m":"So close",n==="lost"&&(r=J0,!Fe&&Ut<mi*.75&&(s="Try again")),l){let u=[!0,Qn>=Gt.count,Qn>=Gt.count*2&&!mf];r=u[2]?"All three medals.":"For the next medal, collect "+(u[1]?Gt.count*2+" coins without losing a shield.":Gt.count+" coins."),a=Y_(u.filter(Boolean).length)}o=(Fe?"":or("Mission",Ct(l?Jt-1:Jt)))+(l?"":or("Metres",Ct(Ut)+(Fe?"":" of "+Ct(mi))))+or("Coins",Ct(Qn))+or("Points",Ct(xa))}dn("title",s),dn("info",r),ye("facts").innerHTML=o,ye("facts").hidden=!o,ye("badge").innerHTML=a,ye("badge").hidden=!a,ye("badge").classList.toggle("cheer",i&&bt()&&(st.result().record||st.result().promoted));let c=bt()?st.goals(n==="pause"):[];ye("goals").hidden=!c.length,ye("goals").replaceChildren(...c.map(({text:l,now:u,goal:h})=>{let f=document.createElement("li"),d=document.createElement("b");return f.textContent=l,d.textContent=u>=h?"Done":Ct(u)+" / "+Ct(h),f.style.setProperty("--at",u/h),f.classList.toggle("done",u>=h),f.append(d),f})),em()}((e==="menu"||e==="lost"||e==="win")&&n==="run"||n==="lost"||n==="win")&&v0(),st&&(st.release(),Fe!==1&&st.hide(),Ix(Fe===1&&(t||n==="pause")))}function tm(){Ph(Tn);let n=Oe.owned&1<<Tn,e=uf[Tn]-Oe.wallet;[...ye("swatches").children].forEach((t,i)=>{t.setAttribute("aria-pressed",i===Tn),t.classList.toggle("locked",!(Oe.owned&1<<i))}),dn("coat",G_[Tn]),dn("coins",Ct(Oe.wallet)+" coins"),dn("buy",Tn===Oe.finish?"Wearing this":n?"Wear this":e>0?Ct(e)+" more coins needed":"Buy for "+uf[Tn]),ye("buy").disabled=Tn===Oe.finish||!n&&e>0}ye("swatches").replaceChildren(...["#ded8ca","#d24724","#3475ab","#d5aa67","#41454a"].map((n,e)=>{let t=document.createElement("button");return t.style.setProperty("--paint",n),t.setAttribute("aria-label",G_[e]),t.onclick=()=>{Tn=e,tm(),Yr("light"),$h("step",e)},t}));var ro=(n,e)=>{ye("menu").hidden=e,ye(n).hidden=!e,document.body.dataset.panel=e?n:""};ye("shop").onclick=()=>{pa(),Tn=Oe.finish,ro("workshop",!0),tm()};ye("close").onclick=()=>{ro("workshop",!1),Ph(Oe.finish),em()};ye("buy").onclick=()=>{if(!(Oe.owned&1<<Tn)){if(Oe.wallet<uf[Tn])return;Oe.wallet-=uf[Tn],Oe.owned|=1<<Tn}Oe.finish=Tn,as(),tm(),nn("coin",Tn),Yr("success")};function lf(){let n=it==="pause",e=(t,i)=>s=>{Oe[t]=s,i?.(s),as(),lf(),Yr("light")};Kr("diff",xt.difficulty,Oe.difficulty,e("difficulty"),n?[0,1,2]:[]),Kr("quality",["Battery","Balanced","Best"],Oe.quality,e("quality",Gp)),Kr("view",["Chase",xt.robot,"Trackside"],so(),e("cam",()=>{Sa=!0}),Fe===1?[2]:[]),Kr("region",xt.worlds,Oe.region,e("region"),n?[0,1,2]:[]),Kr("sound",["On","Off"],Oe.sound?0:1,t=>{pa(),Oe.sound=!t,N0(!!t),!t&&it!=="pause"&&$h("start"),as(),lf()}),Kr("buzz",["On","Off"],Oe.haptics?0:1,t=>{Oe.haptics=!t,y0(!t),Yr("medium"),as(),lf()}),ye("worldRow").hidden=Fe!==1,ye("buzzRow").hidden=!g_,em()}ye("backstage").onclick=()=>{Jt=ln(1,Jt-1),ei("menu")};ye("forwardstage").onclick=()=>{Jt=cr(ks,Jt+1),ei("menu")};ye("settings").onclick=()=>{ro("options",!0),lf()};ye("done").onclick=()=>{ro("options",!1),ye("credits").hidden=!0};ye("about").onclick=()=>{ye("credits").hidden=!ye("credits").hidden};function K_(n){if(bt()){n.active=!1,n.g.visible=!1;return}if(n.active=Fe===2?$c<156:hf<Gt.count,!n.active)return;let e=w0(Gt,hf++,ff);Object.assign(n,e),ff=n.trail,n.at=$c,$c+=n.gap,n.done=!1,n.models.forEach((i,s)=>i.forEach((r,o)=>{r.visible=o===n.types[s],r.position.set(Ln(n.lanes[s]),an(n.at),0)})),n.deck.visible=n.convoy,n.pulse.visible=n.surge,(n.convoy||n.surge)&&(n.models[0][n.types[0]].visible=!1),n.surge&&(n.models[1][n.types[1]].visible=!1);let t=n.types[n.lanes.indexOf(n.trail)];n.specials.forEach(i=>i.visible=!1),n.tokens=n.items.map((i,s)=>{let r=1.98-.89*s,o=s===1?n.prize:0,a=o?n.specials[o-1]:i;return i.visible=!1,a.visible=!0,a.scale.setScalar(1),a.position.set(Ln(n.trail),an(n.at-r)+(t===0?.72+.35*s:t===1?.76-.09*s:.78),r),{c:a,prize:o,base:a.position.clone(),time:-1}})}function Z_(n){let e=Oe.difficulty,t=.04+.135*e;return t+(.78+.11*e-t)*(1-zw(-n/57))}function nm(){sr(),pa(),ro("lobby",!0),ye("join").disabled=ye("address").disabled=!1,dn("status","Enter the address from your race host.")}ye("race").onclick=nm;ye("cancel").onclick=()=>{sr(),ro("lobby",!1),Fe=0,ei("menu")};ye("join").onclick=()=>{pa(),ye("join").disabled=ye("address").disabled=!0,w_(ye("address").value.trim(),n=>dn(ye("lobby").hidden?"info":"status",n),n=>{ro("lobby",!1),Fe=2,rl(n)},n=>{it==="run"?(J0=n,_a(!1)):dn("status",n),ye("join").disabled=ye("address").disabled=!1})};function rl(n){if(pa(),nn("start"),it==="pause"){ei("run"),Bs=1.65;return}Bs=0,af=1;let e=Z_(0);if(Gt=Fe===2?{speed:5.6,level:999,pressure:.64,count:1/0,seed:n}:Fe?{speed:5.35+3*e,level:999,pressure:e,count:1/0,seed:Math.random()*1e9|0}:A_(Jt,Oe.difficulty),bt()&&(st.start(Oe.difficulty),ye("go").blur(),Gt.speed=st.run.speed/100,Ds=0),Us=Gt.speed,$c=Gt.speed*2.55,mi=Fe===2?160:1/0,En=ff=1,Ui=Ln(1),X_=.72,hf=Ut=Qn=wn=no=ar=Qc=Oi=pn=Fi=Ht=df=0,kn=to=Qr=Ps=Di=fi=$r=Li=xa=ss=0,ba=el=mf=X0=sf=!1,is=10,Ls=.2,tl=null,os="",$n=-1,Sa=!0,Os=-1,sa.forEach(K_),!Fe){mi=$c+10.8;let t=ff;for(let i=hf;i<Gt.count;i++){let s=w0(Gt,i,t);mi+=s.gap,t=s.trail}}Zp(Q0()),ei("run")}function _a(n){if(n&&!Fe){let e=1+ +(Qn>=Gt.count)+ +(Qn>=Gt.count*2&&!mf);Oe.medals[Jt]=ln(Oe.medals[Jt]||0,e),Oe.launched=1}n&&Fe===2?(Jh(Ut,En,va(),wn,Qn,!1,!0),nn("clear")):n&&(Jt=cr(1e6,Jt+1),ks=ln(ks,Jt),nn("clear")),ol(),bt()||as(),O_(),ei(n?"win":"lost")}function z0(n){if(J0=n,no=0,ei("fall"),nn("hit"),Fe===2&&Jh(Ut,En,va(),wn,Qn,!0,!1),bt())rf=0;else{Oe.falls++;let e=Oe.falls>=Oe.hole;rf=Oe.falls%100===0?2:e?1:0,e&&(Oe.hole=Oe.falls+10+di(Math.random()*21))}ol(),B_(rf,En,bt()?6:Gt.speed,Ut)}function ya(n){if(it!=="run"||!n||Bs>0)return;if(bt()){st.act(n);return}if(os===n&&$0(n),n==="duck"){ba=!0;return}if(Di)return;if(Ht){Ht-Fi<.21&&(Qc=.23,W_=n);return}let e=n==="jump"?0:n==="left"?-1:1;if(!(En+e<0||En+e>3)){if(Fe===0&&!e&&mi-Ut<=7){q_();return}W0=Ui,fi=e,En+=e,Di=.1,$r+=.34,nn("load")}}ye("go").onclick=()=>Fe===2?nm():rl();ye("restart").onclick=()=>{ol(),it="menu",rl()};ye("pause").onclick=()=>{if(Fe===2){sr(),ol(),Fe=0,ei("menu");return}ba=!1,Bs=0,nn("pause"),ei("pause")};ye("home").onclick=()=>{ol(),ei("menu")};var im=()=>{Fe!==2&&it==="run"&&!sl&&ye("pause").onclick()};document.onvisibilitychange=()=>{document.hidden&&im()};window.addEventListener("blur",im);screen.orientation?.addEventListener?.("change",im);for(let n of[0,1])ye(n?"endless":"campaign").onclick=()=>{sr(),Fe=Oe.mode=n,as(),ei("menu"),Yr("light")};function J_(){it==="fall"&&no>.5?_a(!1):it==="extract"&&Oe.launched&&$n>.5&&_a(!0)}document.addEventListener("pointerdown",n=>{J_();let e=n.target.closest("#sled");it==="run"&&(e||!n.target.closest("button"))&&(jn={x:n.clientX,y:n.clientY,id:n.pointerId,used:!1,t:n.timeStamp,sled:!!e})});document.addEventListener("pointermove",n=>{if(!jn||jn.id!==n.pointerId||jn.used)return;let e=n.clientX-jn.x,t=n.clientY-jn.y;if(!(ln(Ni(e),Ni(t))<18)){if(jn.used=!0,of=0,bt()){ya(Ni(e)>Ni(t)?e>0?"right":"left":t<0?"jump":"duck");return}Ni(e)>Ni(t)?ya(e>0?"right":"left"):t<0?ya("jump"):(os==="duck"&&$0("duck"),df=ar+(Ht?.59:1.43))}});document.addEventListener("pointerup",n=>{jn&&!jn.used&&bt()&&it==="run"&&(jn.sled||n.timeStamp-of<300?(ya("sled"),of=0):of=n.timeStamp),jn=null});document.addEventListener("pointercancel",()=>jn=null);var Y0={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"jump",KeyW:"jump",Space:"jump",ArrowDown:"duck",KeyS:"duck"};window.onkeydown=n=>{if(!(n.target.closest?.("input")||n.metaKey||n.ctrlKey||n.altKey)){if((n.code==="Escape"||n.code==="KeyP")&&Fe!==2){if(n.repeat)return;it==="run"?ye("pause").onclick():it==="pause"&&!ye("menu").hidden&&rl();return}if(it==="run"){if(n.code==="KeyV"){n.repeat||(Oe.cam=(so()+1)%(Fe===1?2:3),Sa=!0,as());return}if(!Y0[n.code]&&!(bt()&&/^(KeyE|Shift)/.test(n.code))||(n.preventDefault(),n.repeat))return;bt()?st.key(n.code,!0):ya(Y0[n.code]);return}if(!(n.code!=="Enter"&&n.code!=="Space"||n.repeat)){if(it==="fall"||it==="extract"){n.preventDefault(),J_();return}Z0&&!ye("menu").hidden&&!n.target.closest?.("button")&&(n.preventDefault(),Fe===2?nm():rl())}}};window.onkeyup=n=>{if(bt()){st.key(n.code,!1);return}Y0[n.code]==="duck"&&(ba=!1)};var va=()=>bt()&&st.run?st.run.z/1e4:Ht?(fi?5.75:4.28)*Fi*(Ht-Fi):0,j_=()=>cn(is,0,.095)*(1-cn(is,.095,.335));function $_(n){if(it==="pause")return;if(tl={dist:Ut,x:Ui,h:va(),steps:pn},Ns+=n,it==="extract"){$n<1.58&&$n+n>=1.58&&nn("boost"),$n+=n,$n>=5&&_a(!0);return}if(it==="fall"){no+=n,no>=(bt()?2.2:rf?5:4.15)&&_a(!1);return}if(it!=="run")return;if(ar+=n,bt()){st.step();let i=st.run,s=Ht;Us=Gt.speed=i.speed/100,Ut=i.x/100,En=i.lane,Ui=i.y/100,Qn=i.coins,xa=i.score,is+=n,i.air?(Ht=1,Fi=i.fly?.5:il(.5-i.vz/1600,.12,.88)):(Ht=Fi=0,s&&(is=0));let r=il(((i.lane-1.5)*176-i.y)/120,-1,1);r?fi=Math.sign(r):i.air||(fi=0),Ps=pi(Ps,r,18,n),Oi=pi(Oi,.04*rs(pn*eo)+.3*Ps,14,n),wn=pi(wn,i.duck>0?1:0,28,n),Ls=0,Qr=pi(Qr,i.air&&i.vz>0?.6:0,12,n);let o=di(pn);pn+=n*V_(Us),o!==di(pn)&&!i.air&&!i.sled&&is>.12&&nn("step",di(pn)),i.dead&&z0(st.reason());return}Fe===1&&(Gt.pressure=Z_(ar),Gt.speed=5.35+3*Gt.pressure),kn=ln(0,kn-n),Us=(Fe===2?5.6+.08*cr(12,Li):Gt.speed)*(1+.19*cn(kn,0,.32)*cn(3-kn,0,.32)),Ut+=n*Us,is+=n,Qc-=n,ss=ln(0,ss-n);let e=di(pn);if(pn+=n*V_(Us),e!==di(pn)&&!Ht&&!Di&&is>.12&&nn("step",di(pn)),Di>0){Di=ln(0,Di-n);let i=1-Di/.1;to=cn(i,0,.55)*(1-cn(i,.55,1)),Qr=cn(i,.48,1),Ps=fi*cn(i,0,.82),Di||(Ht=fi?.5:.96,$r-=.8,nn("launch"))}else if(Ht){Fi+=n*((ba||df>ar)&&!fi&&Fi>Ht*.5?2.25:1);let i=cr(1,Fi/Ht);Qr=1-cn(i,.12,.74),Ps=fi*(1-1.27*cn(i,.12,.91)),Ui=W0+(Ln(En)-W0)*i,i>=1&&(is=Fi=Ht=0,$r+=fi?1.49:2.12,nn("land",Gt.speed),Qc>0&&(Qc=0,ya(W_)))}else Ps=-fi*.27*(1-cn(is,0,.33));wn=pi(wn,(ba||df>ar)&&!Ht&&!Di?1:0,16,n);let t=.215+.08*to+.05*j_()+.018*nl(2*eo*pn);if($r+=((Ht?-Ls:t-Ls)*205-$r*11)*n,Ls+=$r*n,Oi=pi(Oi,.039*rs(pn*eo)+.061*nl(Ut*.65)+.28*Ps,14,n),Fe===2&&Ut>=160){Ut=160,_a(!0);return}if(!Fe&&mi-Ut<=7&&q_(),Os>=0&&(Os+=n,Os>=1.25)){$n=0,nn("launch"),ei("extract");return}if(Ut>=mi&&Os<0){z0(xt.rocket+" left without you. Jump at the launch signal");return}for(let i of sa){if(!i.active)continue;let s=Ut-i.at;if(s>6.2){K_(i);continue}if(!(i.done||s<-2.4)){for(let r of i.tokens){let{base:o,c:a,prize:c}=r;if(!(r.time>=0||!a.visible||s+o.z<-.31)){if(s+o.z>.31){Li=0,a.visible=!1;continue}(Ni(Ui-o.x)>=.66||o.y<an(Ut)-Ls+va()-.18)&&!(ss>0&&!c)||(r.time=ar,c===1?ss=8:c===2?el=!0:(Qn++,Li++,Li%12===0&&(kn=3,ss=ln(3,ss),nn("launch")),xa+=(kn?20:10)*cr(5,1+di(Li/6))),c?Zn(c===1?xt.power[1]:xt.shield,!0):Li%12===0&&Zn(xt.streak,!0),nn("coin",c?12:Li))}}if(s>.43){i.done=!0,xa+=50;continue}if(!(Ni(s)>.38))for(let r=0;r<2;r++){let o=i.types[r],a=i.models[r][o];if(!(i.surge?r||!i.pulse.visible:i.convoy&&r===0?!i.deck.visible||Ni(Ui-Ln(i.lanes[r]))>.63:!a.visible||Ni(Ui-Ln(i.lanes[r]))>.63)&&(o===2||(o===1?wn<.78||Ht:va()-Ls+an(Ut)-an(i.at)<=.47))){if(el){el=!1,mf=!0,Li=0,a.visible=!1,i.surge&&(i.pulse.visible=!1),i.convoy&&r===0&&(i.deck.visible=!1),nn("hit"),Zn("Shield lost",!0);continue}z0(i.surge?ao.pulse:i.convoy&&r===0?"Dodge the "+xt.truck:[ao.crate,ao.scanner,"Change wire to pass the booster"][o]);return}}}}}function Vw(n,e,t){if(bt()){sa.forEach(r=>r.g.visible=!1),st.draw(Ns,ey,!n,e,io);return}let i="",s=1.3;for(let r of sa){if(r.g.visible=!n&&!!r.active&&r.at-Fs<40&&$n<0,!r.g.visible)continue;let o=r.g.position.z=Fs-r.at;r.convoy&&r.deck.position.set(Ln(r.lanes[0]),an(r.at),-2.3*cn(-o,2.1,12.6)),r.surge&&(r.pulse.position.y=an(r.at)+.06*rs(Ns*11));for(let{c:u,prize:h,base:f,time:d}of r.tokens){if(!u.visible)continue;let m=d<0?0:(ar-d)/.32;if(m>=1){u.visible=!1;continue}let g=ss>0&&!h?1-cn(-o-f.z,.3,1.48):0,x=ln(g,cn(m,0,1)),p=rs(eo*m);u.position.set(f.x+(cf-f.x)*x+.29*p*nl(f.z*3),f.y+(an(Fs)+t+1.02-.34*wn-f.y)*x+.39*p+.023*rs(Ns*2.7+f.z),f.z-(o+f.z)*x),u.rotation.set(m*3,.79*rs(Ns*2.6+f.z)+m*6.72,.06*nl(Ns*2.1));let S=so()===1?cn(-o-u.position.z,.32,1.24):1;u.scale.setScalar(S*(1+.22*p)*(1-cn(m,.32,1)))}let a=r.lanes.indexOf(En),c=-o/Us,l=r.trail===En?En?"left":"right":r.trail>En?"right":"left";if(!(r.done||!e||Ht||Di||c>=s)){if(r.surge){r.pulse.visible&&(s=c,i=c<.78?"jump":"");continue}if(a===0&&r.convoy){r.deck.visible&&(s=c,i=l);continue}a<0||!r.models[a][r.types[a]].visible||(s=c,i=r.types[a]===2?l:r.types[a]===1?c<.95&&wn<.5?"duck":"":c<.78?"jump":"")}}if(os=e&&Fe!==2&&Os<0?i:"",e){let r=!!os&&!j0(os);Gc(Jt<=3||r?os:"",r);let o=cr(5,1+di(Li/6))*(kn?2:1);Zh(Fe===2?Q_:Ct(xa),(Fe?"":"Mission "+Ct(Jt)+"   ")+Ct(Fs)+" m   "+Ct(Qn)+" coins"+(o>1?"   \xD7"+o:""),kn?kn/3:Li%12/12,kn>0);let a=[];el&&a.push({id:"shield",p:1,name:xt.shield}),ss>0&&!kn&&a.push({id:"magnet",p:ss/8,name:xt.power[1]}),Hc(a),Fe!==1&&Kh("meter",Fs/(Fe===2?160:mi))}}function Hw(n,e,t,i,s,r,o){let a=so(),c=We.aspect>1,l=an(s)-(t?.14:Ls);if(We.fov=e?c?95:106:t?44:a===2?c?49:54:(c?58:64)+6*cn(kn,0,.32)*cn(3-kn,0,.32),We.updateProjectionMatrix(),(Sa||t)&&(Sn=i,Pi=l,Sa=!1),Sn=pi(Sn,i,e?32:8.5,n),Pi=pi(Pi,l,e?20:8,n),bt()&&!t&&!e&&a===0){let u=st.ground,h=r-u,f=!!st.run?.fly;n>0&&(Ds=pi(Ds,u,6,n)),We.fov=(c?60:74)+il((Us-11)*.6,0,6)+(f?6:0),We.updateProjectionMatrix(),f?(We.position.set(Sn+3.4,Ds+2.4,c?8.4:9.6),We.lookAt(Sn,Ds+.2,-2.4)):(We.position.set(Sn*.8,ln(3.6,Ds+3.5)+.3*h,c?5.2:6.6),We.lookAt(Sn*.7,Ds+.6+.3*h,-6)),We.rotateZ(.02*Oi);return}if(t)We.position.set(i+.92+.44*rs(Ns*.41),l+1.24,c?3.32:4.2),We.lookAt(i-(c?1.17:0),l+(c?.94:.39),0);else if(e){let u=rs(pn*eo-.41);We.position.set(Sn+.04*u+.2*Oi,Pi+1.33+r-.52*wn-.14*o-.21*to+.026*nl(pn*2*eo)-.02*Qr,-.225-.25*wn-.117*to),We.lookAt(i+Oi*.53+.07*u,Pi+.14+r*.58+(bt()?st.ground*.42:0)-.2*wn-.08*to,-3.83),We.rotateZ(Oi*.69+.014*u+.024*o)}else if(a===2){let u=bt()&&st.run?.fly,h=bt()?st.ground*(u?1:.7):0;u?(We.position.set(Sn+5.6,Pi+2.2+h,c?7.2:8.4),We.lookAt(Sn,Pi+.4+h,-1.6)):(We.position.set(Sn+4.43,Pi+1.51+.26*r+h,c?2.08:3.4),We.lookAt(Sn,Pi+.83+.37*r+h,-.68))}else{let u=bt()&&st.run?st.run.forkKick/48:0;We.position.set(Sn*.84-.31,Pi+2.52+.27*r-.07*o,c?3.73:4.37),We.lookAt(Sn*.73,Pi+.67+.25*r,-2.09),We.rotateZ(.036*Oi+.08*u),u&&(We.position.y+=.18*u)}}var Q_="",Ds=0,ey=0,K0=performance.now(),ga=0,Jc=1,nf=0,V0=0,jc=0,H0=!1;function ty(n){requestAnimationFrame(ty);let e=cr(.1,ln(0,(n-K0)/1e3));if(K0=n,sl){ga=0;return}if(Bs>0){Bs=ln(0,Bs-e),M0(Bs),ga=0,io=1,pf(e);return}let t=it==="run"&&Fe!==2&&(bt()?st.teaching:!!os&&!j0(os));for(af=pi(af,t?.3:1,14,e),ga+=e*af;ga>=1/120;)$_(1/120),ga-=1/120;io=it==="pause"?1:ga*120,pf(e)}function Gw(n){let e=Jc;H0?H0=n<45:n<42?jc&&n<jc*1.08?(H0=!0,jc=0,e=1):(jc=n,e=ln(.62,Jc-.14)):(jc=0,n>56&&(e=cr(1,Jc+.05))),e!==Jc&&Uc(Jc=e)}function pf(n){let e=it==="run",t=["menu","lost","win"].includes(it),i=so()===1&&!t,s=(1-io)/120,r=Ns-s;Fs=tf("dist",Ut),cf=tf("x",Ui),H_=tf("h",va());let o=t?-r*.81:Fs,a=t?Ln(2):cf,c=t?0:H_,l=t?0:j_(),u=Ht?rs(eo*Fi/Ht):0,h=t?.14:Ls;Fe===2&&e&&(Jh(Ut,En,c,wn,Qn),Q_=E_(n,Ut,Ui)),ey=n,Vw(t,e,c),it==="fall"?k_(ln(0,no-s),so())&&!sf&&(sf=!0,nn("hit",1)):it!=="extract"&&(Ux({x:a,travel:o,down:t?0:wn,h:c,lift:t?0:u,lean:t?.055*rs(r*1.8):Oi,clock:r,load:h,menu:t,impact:l,compress:t?0:to,drive:t?0:Qr,tilt:t?0:Ps,direction:fi,stride:t?.56:X_,phase:t?Ni(o)/.56:tf("steps",pn)}),ut.visible=!(bt()&&st.run?.fly),Hw(n,i,t,a,o,c,l)),Px(Fe!==0||t||it==="fall"||mi-Fs>110),ix({remaining:Fe!==0||t||it==="fall"?1/0:mi-Fs,elapsed:$n<0?$n:ln(0,$n-s),clock:r,body:i,camera:We,lane:En,x:cf}),Dx(o,a,h,r),P_(e&&!Bs?Us:0,t?0:u,wn,it==="fall"&&!sf?no:0,it==="extract"?$n-1.58:-1),yx(r,i,n),n>0&&e&&!sl&&(nf+=n,V0++,nf>2.5&&(Gw(V0/nf),V0=nf=0))}st&&new URLSearchParams(location.search).has("replay")&&(window.soloTest={...st.hook,hold(){sl=!0,io=1,pf(0)},resume(){sl=!1},advance(n){st.hook.quiet(!0);for(let e=0;e<n;e++)$_(1/120),e%8===0&&it==="run"&&(Sn=pi(Sn,Ui,8.5,8/120),Ds=pi(Ds,st.ground,6,8/120));st.hook.quiet(!1),io=1,pf(1/60)},view(n){return Oe.cam=n,Sa=!0,so()},framed(){ut.updateMatrixWorld();let n=ut.position.clone().project(We);return[n.x,n.y,n.z]},learn(){for(let n of["jump","duck","left"])Oe.learned[n]=1},mission:()=>({dist:Ut,goal:mi,lane:En,lap:Os,escape:$n,asking:os}),phase:()=>it,robotVisible:()=>ut.visible,gait:()=>({steps:pn,t:Ns,feet:[0,1].map(n=>Vt["Shoe"+n].getWorldPosition(new L).toArray())})});var G0=.04;Zo.onProgress=(n,e,t)=>{G0=ln(G0,e/ln(t,10)),Kh("loading",G0)};Nx().then(()=>{Ph(Oe.finish),N0(!Oe.sound),y0(Oe.haptics),Gp(Oe.quality);for(let n of["go","race","shop","settings"])ye(n).disabled=!1;ye("race").hidden=!new URLSearchParams(location.search).has("race"),ye("keysHint").hidden=x0,(st&&q0==="1"||Oe.mode===1)&&(Fe=1),Z0=!0,ei("menu"),requestAnimationFrame(n=>{K0=n,ty(n),Kh("loading",1),document.body.classList.remove("loading"),v0()})}).catch(n=>{console.error(n),document.body.classList.add("failed"),ye("go").disabled=!1,dn("go","Load again"),ye("go").onclick=()=>location.reload(),dn("info","The game files did not finish loading. Check your connection.")});if("serviceWorker"in navigator){let n=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{n&&it==="menu"&&!ye("menu").hidden&&location.reload()}),navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(()=>{})}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
