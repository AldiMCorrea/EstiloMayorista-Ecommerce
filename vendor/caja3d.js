var Nh=0,_l=1,Fh=2;var Yi=1,Oh=2,mi=3,Ci=0,cn=1,de=2,Li=0,rs=1,fs=2,yl=3,xl=4,Bh=5,Wi=100,zh=101,Gh=102,kh=103,Vh=104,Hh=200,Wh=201,Xh=202,qh=203,Jo=204,Ko=205,Yh=206,Zh=207,$h=208,Jh=209,Kh=210,jh=211,Qh=212,tu=213,eu=214,Ea=0,Aa=1,Ca=2,os=3,Ra=4,Ia=5,Pa=6,Da=7,La=0,nu=1,iu=2,Ui=0,su=1,ru=2,ou=3,au=4,cu=5,lu=6,ds=7;var vl=300,ps=301,ms=302,Ua=303,Na=304,oo=306,Je=1e3,Hi=1001,jo=1002,dn=1003,hu=1004;var ao=1005;var ni=1006,Fa=1007;var Zi=1008;var oi=1009,Ml=1010,Sl=1011,er=1012,Oa=1013,$i=1014,ai=1015,nr=1016,Ba=1017,za=1018,ir=1020,bl=35902,Tl=35899,wl=1021,El=1022,qn=1023,Xs=1026,sr=1027,Ga=1028,ka=1029,Al=1030,Va=1031;var Ha=1033,co=33776,lo=33777,ho=33778,uo=33779,Wa=35840,Xa=35841,qa=35842,Ya=35843,Za=36196,$a=37492,Ja=37496,Ka=37808,ja=37809,Qa=37810,tc=37811,ec=37812,nc=37813,ic=37814,sc=37815,rc=37816,oc=37817,ac=37818,cc=37819,lc=37820,hc=37821,uc=36492,fc=36494,dc=36495,pc=36283,mc=36284,gc=36285,_c=36286;var Ir=2300,Qo=2301,$o=2302,ol=2400,al=2401,cl=2402;var uu=3200,fu=3201;var yc=0,du=1,Bn="",nn="srgb",as="srgb-linear",Pr="linear",Ie="srgb";var ss=7680;var ll=519,pu=512,mu=513,gu=514,Cl=515,_u=516,yu=517,xu=518,vu=519,ta=35044;var Rl="300 es",ei=2e3,Dr=2001;var Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pc=Math.PI/180,ea=180/Math.PI;function Ei(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function Rf(i,t){return(i%t+t)%t}function Dc(i,t,e){return(1-e)*i+e*t}function ui(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Le(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*_,b=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let R=Math.sqrt(S),E=Math.atan2(R,p*b);m=Math.sin(m*E)/R,a=Math.sin(a*E)/R}let M=a*b;if(c=c*m+d*M,l=l*m+f*M,h=h*m+g*M,u=u*m+_*M,m===1-a){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lc.copy(this).projectOnVector(t),this.sub(Lc)}reflect(t){return this.sub(Lc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lc=new L,rh=new Hn,ce=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],b=s[1],S=s[4],M=s[7],R=s[2],E=s[5],I=s[8];return r[0]=o*_+a*b+c*R,r[3]=o*m+a*S+c*E,r[6]=o*p+a*M+c*I,r[1]=l*_+h*b+u*R,r[4]=l*m+h*S+u*E,r[7]=l*p+h*M+u*I,r[2]=d*_+f*b+g*R,r[5]=d*m+f*S+g*E,r[8]=d*p+f*M+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Uc.makeScale(t,e)),this}rotate(t){return this.premultiply(Uc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Uc=new ce;function Il(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mu(){let i=Lr("canvas");return i.style.display="block",i}var oh={};function qs(i){i in oh||(oh[i]=!0,console.warn(i))}function Su(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ah=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function If(){let i={enabled:!0,workingColorSpace:as,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ie&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bn?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[as]:{primaries:t,whitePoint:n,transfer:Pr,toXYZ:ah,fromXYZ:ch,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:ah,fromXYZ:ch,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var xe=If();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var As,na=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{As===void 0&&(As=Lr("canvas")),As.width=t.width,As.height=t.height;let s=As.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=As}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pf=0,Ys=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Ei(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nc(s[o].image)):r.push(Nc(s[o]))}else r=Nc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Nc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Df=0,Fc=new L,xn=class i extends Ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hi,s=Hi,r=ni,o=Zi,a=qn,c=oi,l=i.DEFAULT_ANISOTROPY,h=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Ei(),this.name="",this.source=new Ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Je:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Je:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=vl;xn.DEFAULT_ANISOTROPY=1;var Re=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,M=(f+1)/2,R=(p+1)/2,E=(h+d)/4,I=(u+_)/4,P=(g+m)/4;return S>M&&S>R?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=I/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=P/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=I/r,s=P/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ia=class extends Ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new xn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ys(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends ia{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ur=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sa=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),So.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),So.copy(n.boundingBox)),So.applyMatrix4(t.matrixWorld),this.union(So)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),bo.subVectors(this.max,_r),Cs.subVectors(t.a,_r),Rs.subVectors(t.b,_r),Is.subVectors(t.c,_r),Oi.subVectors(Rs,Cs),Bi.subVectors(Is,Rs),ts.subVectors(Cs,Is);let e=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-ts.z,ts.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,ts.z,0,-ts.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-ts.y,ts.x,0];return!Oc(e,Cs,Rs,Is,bo)||(e=[1,0,0,0,1,0,0,0,1],!Oc(e,Cs,Rs,Is,bo))?!1:(To.crossVectors(Oi,Bi),e=[To.x,To.y,To.z],Oc(e,Cs,Rs,Is,bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},vi=[new L,new L,new L,new L,new L,new L,new L,new L],jn=new L,So=new vn,Cs=new L,Rs=new L,Is=new L,Oi=new L,Bi=new L,ts=new L,_r=new L,bo=new L,To=new L,es=new L;function Oc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){es.fromArray(i,r);let a=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),c=t.dot(es),l=e.dot(es),h=n.dot(es);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Lf=new vn,yr=new L,Bc=new L,Ii=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Lf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(Bc)),this.expandByPoint(yr.copy(t.center).sub(Bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Mi=new L,zc=new L,wo=new L,zi=new L,Gc=new L,Eo=new L,kc=new L,Nr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zc.copy(t).add(e).multiplyScalar(.5),wo.copy(e).sub(t).normalize(),zi.copy(this.origin).sub(zc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(wo),a=zi.dot(this.direction),c=-zi.dot(wo),l=zi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zc).addScaledVector(wo,d),f}intersectSphere(t,e){Mi.subVectors(t.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,n,s,r){Gc.subVectors(e,t),Eo.subVectors(n,t),kc.crossVectors(Gc,Eo);let o=this.direction.dot(kc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zi.subVectors(this.origin,t);let c=a*this.direction.dot(Eo.crossVectors(zi,Eo));if(c<0)return null;let l=a*this.direction.dot(Gc.cross(zi));if(l<0||c+l>o)return null;let h=-a*zi.dot(kc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Te=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),o=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Uf,t,Nf)}lookAt(t,e,n){let s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Gi.crossVectors(n,Pn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Gi.crossVectors(n,Pn)),Gi.normalize(),Ao.crossVectors(Pn,Gi),s[0]=Gi.x,s[4]=Ao.x,s[8]=Pn.x,s[1]=Gi.y,s[5]=Ao.y,s[9]=Pn.y,s[2]=Gi.z,s[6]=Ao.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],b=n[3],S=n[7],M=n[11],R=n[15],E=s[0],I=s[4],P=s[8],T=s[12],x=s[1],C=s[5],U=s[9],N=s[13],B=s[2],z=s[6],X=s[10],K=s[14],W=s[3],ot=s[7],Mt=s[11],vt=s[15];return r[0]=o*E+a*x+c*B+l*W,r[4]=o*I+a*C+c*z+l*ot,r[8]=o*P+a*U+c*X+l*Mt,r[12]=o*T+a*N+c*K+l*vt,r[1]=h*E+u*x+d*B+f*W,r[5]=h*I+u*C+d*z+f*ot,r[9]=h*P+u*U+d*X+f*Mt,r[13]=h*T+u*N+d*K+f*vt,r[2]=g*E+_*x+m*B+p*W,r[6]=g*I+_*C+m*z+p*ot,r[10]=g*P+_*U+m*X+p*Mt,r[14]=g*T+_*N+m*K+p*vt,r[3]=b*E+S*x+M*B+R*W,r[7]=b*I+S*C+M*z+R*ot,r[11]=b*P+S*U+M*X+R*Mt,r[15]=b*T+S*N+M*K+R*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+_*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],b=u*m*l-_*d*l+_*c*f-a*m*f-u*c*p+a*d*p,S=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,M=h*_*l-g*u*l+g*a*f-o*_*f-h*a*p+o*u*p,R=g*u*c-h*_*c-g*a*d+o*_*d+h*a*m-o*u*m,E=e*b+n*S+s*M+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/E;return t[0]=b*I,t[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*I,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*I,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*I,t[4]=S*I,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*I,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*I,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*I,t[8]=M*I,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*p-e*u*p)*I,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*p+e*a*p)*I,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*I,t[12]=R*I,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*I,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*I,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,b=c*l,S=c*h,M=c*u,R=n.x,E=n.y,I=n.z;return s[0]=(1-(_+p))*R,s[1]=(f+M)*R,s[2]=(g-S)*R,s[3]=0,s[4]=(f-M)*E,s[5]=(1-(d+p))*E,s[6]=(m+b)*E,s[7]=0,s[8]=(g+S)*I,s[9]=(m-b)*I,s[10]=(1-(d+_))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ps.set(s[0],s[1],s[2]).length(),o=Ps.set(s[4],s[5],s[6]).length(),a=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Qn.copy(this);let l=1/r,h=1/o,u=1/a;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,e.setFromRotationMatrix(Qn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ei,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===ei)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Dr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ei,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===ei)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Dr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ps=new L,Qn=new Te,Uf=new L(0,0,0),Nf=new L(1,1,1),Gi=new L,Ao=new L,Pn=new L,lh=new Te,hh=new Hn,Tn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hh.setFromEuler(this),this.setFromQuaternion(hh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ff=0,uh=new L,Ds=new Hn,Si=new Te,Co=new L,xr=new L,Of=new L,Bf=new Hn,fh=new L(1,0,0),dh=new L(0,1,0),ph=new L(0,0,1),mh={type:"added"},zf={type:"removed"},Ls={type:"childadded",child:null},Vc={type:"childremoved",child:null},Ze=class i extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Tn,n=new Hn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new ce}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(fh,t)}rotateY(t){return this.rotateOnAxis(dh,t)}rotateZ(t){return this.rotateOnAxis(ph,t)}translateOnAxis(t,e){return uh.copy(t).applyQuaternion(this.quaternion),this.position.add(uh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fh,t)}translateY(t){return this.translateOnAxis(dh,t)}translateZ(t){return this.translateOnAxis(ph,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Co.copy(t):Co.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(xr,Co,this.up):Si.lookAt(Co,xr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(Si),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mh),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zf),Vc.child=t,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mh),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,Of),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Bf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ze.DEFAULT_UP=new L(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new L,bi=new L,Hc=new L,Ti=new L,Us=new L,Ns=new L,gh=new L,Wc=new L,Xc=new L,qc=new L,Yc=new Re,Zc=new Re,$c=new Re,wi=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ti.subVectors(t,e),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ti.subVectors(s,e),bi.subVectors(n,e),Hc.subVectors(t,e);let o=ti.dot(ti),a=ti.dot(bi),c=ti.dot(Hc),l=bi.dot(bi),h=bi.dot(Hc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ti.x),c.addScaledVector(o,Ti.y),c.addScaledVector(a,Ti.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Yc.setScalar(0),Zc.setScalar(0),$c.setScalar(0),Yc.fromBufferAttribute(t,e),Zc.fromBufferAttribute(t,n),$c.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Yc,r.x),o.addScaledVector(Zc,r.y),o.addScaledVector($c,r.z),o}static isFrontFacing(t,e,n,s){return ti.subVectors(n,e),bi.subVectors(t,e),ti.cross(bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),ti.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Us.subVectors(s,n),Ns.subVectors(r,n),Wc.subVectors(t,n);let c=Us.dot(Wc),l=Ns.dot(Wc);if(c<=0&&l<=0)return e.copy(n);Xc.subVectors(t,s);let h=Us.dot(Xc),u=Ns.dot(Xc);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Us,o);qc.subVectors(t,r);let f=Us.dot(qc),g=Ns.dot(qc);if(g>=0&&f<=g)return e.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ns,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return gh.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(gh,a);let p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(Us,o).addScaledVector(Ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function Jc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=Rf(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Jc(o,r,t+1/3),this.g=Jc(o,r,t),this.b=Jc(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=bu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return xe.workingToColorSpace(fn.copy(this),t),Math.round(ue(fn.r*255,0,255))*65536+Math.round(ue(fn.g*255,0,255))*256+Math.round(ue(fn.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(fn.copy(this),e);let n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=nn){xe.workingToColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,s=fn.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ki),this.setHSL(ki.h+t,ki.s+e,ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ki),t.getHSL(Ro);let n=Dc(ki.h,Ro.h,e),s=Dc(ki.s,Ro.s,e),r=Dc(ki.l,Ro.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Xt;Xt.NAMES=bu;var Gf=0,Wn=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=rs,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jo,this.blendDst=Ko,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rs&&(n.blending=this.blending),this.side!==Ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ko&&(n.blendDst=this.blendDst),this.blendEquation!==Wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ke=class extends Wn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=La,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var en=new L,Io=new ft,kf=0,tn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ta,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Io.fromBufferAttribute(this,e),Io.applyMatrix3(t),this.setXY(e,Io.x,Io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ta&&(t.usage=this.usage),t}};var Or=class extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Br=class extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vf=0,Vn=new Te,Kc=new Ze,Fs=new L,Dn=new vn,vr=new vn,on=new L,Ae=class i extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Il(t)?Br:Or)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return Kc.lookAt(t),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Dn.min,vr.min),Dn.expandByPoint(on),on.addVectors(Dn.max,vr.max),Dn.expandByPoint(on)):(Dn.expandByPoint(vr.min),Dn.expandByPoint(vr.max))}Dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)on.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(on));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)on.fromBufferAttribute(a,l),c&&(Fs.fromBufferAttribute(t,l),on.add(Fs)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new L,c[P]=new L;let l=new L,h=new L,u=new L,d=new ft,f=new ft,g=new ft,_=new L,m=new L;function p(P,T,x){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,x),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,x),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[P].add(_),a[T].add(_),a[x].add(_),c[P].add(m),c[T].add(m),c[x].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,T=b.length;P<T;++P){let x=b[P],C=x.start,U=x.count;for(let N=C,B=C+U;N<B;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let S=new L,M=new L,R=new L,E=new L;function I(P){R.fromBufferAttribute(s,P),E.copy(R);let T=a[P];S.copy(T),S.sub(R.multiplyScalar(R.dot(T))).normalize(),M.crossVectors(E,T);let C=M.dot(c[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,C)}for(let P=0,T=b.length;P<T;++P){let x=b[P],C=x.start,U=x.count;for(let N=C,B=C+U;N<B;N+=3)I(t.getX(N+0)),I(t.getX(N+1)),I(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new tn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_h=new Te,ns=new Nr,Po=new Ii,yh=new L,Do=new L,Lo=new L,Uo=new L,jc=new L,No=new L,xh=new L,Fo=new L,Zt=class extends Ze{constructor(t=new Ae,e=new Ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){No.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(jc.fromBufferAttribute(u,t),o?No.addScaledVector(jc,h):No.addScaledVector(jc.sub(e),h))}e.add(No)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!(Po.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Po,yh)===null||ns.origin.distanceToSquared(yh)>(t.far-t.near)**2))&&(_h.copy(r).invert(),ns.copy(t.ray).applyMatrix4(_h),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,R=S;M<R;M+=3){let E=a.getX(M),I=a.getX(M+1),P=a.getX(M+2);s=Oo(this,p,t,n,l,h,u,E,I,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let b=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);s=Oo(this,o,t,n,l,h,u,b,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),S=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,R=S;M<R;M+=3){let E=M,I=M+1,P=M+2;s=Oo(this,p,t,n,l,h,u,E,I,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let b=m,S=m+1,M=m+2;s=Oo(this,o,t,n,l,h,u,b,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Hf(i,t,e,n,s,r,o,a){let c;if(t.side===cn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ci,a),c===null)return null;Fo.copy(a),Fo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Fo);return l<e.near||l>e.far?null:{distance:l,point:Fo.clone(),object:i}}function Oo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Do),i.getVertexPosition(c,Lo),i.getVertexPosition(l,Uo);let h=Hf(i,t,e,n,Do,Lo,Uo,xh);if(h){let u=new L;wi.getBarycoord(xh,Do,Lo,Uo,u),s&&(h.uv=wi.getInterpolatedAttribute(s,a,c,l,u,new ft)),r&&(h.uv1=wi.getInterpolatedAttribute(r,a,c,l,u,new ft)),o&&(h.normal=wi.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new L,materialIndex:0};wi.getNormal(Do,Lo,Uo,d.normal),h.face=d,h.barycoord=u}return h}var Pe=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function g(_,m,p,b,S,M,R,E,I,P,T){let x=M/I,C=R/P,U=M/2,N=R/2,B=E/2,z=I+1,X=P+1,K=0,W=0,ot=new L;for(let Mt=0;Mt<X;Mt++){let vt=Mt*C-N;for(let kt=0;kt<z;kt++){let qt=kt*x-U;ot[_]=qt*b,ot[m]=vt*S,ot[p]=B,l.push(ot.x,ot.y,ot.z),ot[_]=0,ot[m]=0,ot[p]=E>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(kt/I),u.push(1-Mt/P),K+=1}}for(let Mt=0;Mt<P;Mt++)for(let vt=0;vt<I;vt++){let kt=d+vt+z*Mt,qt=d+vt+z*(Mt+1),le=d+(vt+1)+z*(Mt+1),Kt=d+(vt+1)+z*Mt;c.push(kt,qt,Kt),c.push(qt,le,Kt),W+=6}a.addGroup(f,W,T),f+=W,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function gs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=gs(i[e]);for(let s in n)t[s]=n[s]}return t}function Wf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Pl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Tu={clone:gs,merge:gn},Xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends Wn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xf,this.fragmentShader=qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=Wf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},zr=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vi=new L,vh=new ft,Mh=new ft,Ve=class extends zr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ea*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ea*2*Math.atan(Math.tan(Pc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,vh,Mh),e.subVectors(Mh,vh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Pc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Os=-90,Bs=1,ra=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ve(Os,Bs,t,e);s.layers=this.layers,this.add(s);let r=new Ve(Os,Bs,t,e);r.layers=this.layers,this.add(r);let o=new Ve(Os,Bs,t,e);o.layers=this.layers,this.add(o);let a=new Ve(Os,Bs,t,e);a.layers=this.layers,this.add(a);let c=new Ve(Os,Bs,t,e);c.layers=this.layers,this.add(c);let l=new Ve(Os,Bs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Gr=class extends xn{constructor(t=[],e=ps,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oa=class extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Gr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pe(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Li});r.uniforms.tEquirect.value=e;let o=new Zt(s,r),a=e.minFilter;return e.minFilter===Zi&&(e.minFilter=ni),new ra(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},an=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yf={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yf)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new an;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Pi=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},wn=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},kr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ta,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},yn=new L,$s=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Le(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ui(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ui(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ui(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ui(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Xn=class extends Wn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zs,Mr=new L,Gs=new L,ks=new L,Vs=new ft,Sr=new ft,wu=new Te,Bo=new L,br=new L,zo=new L,Sh=new ft,Qc=new ft,bh=new ft,si=class extends Ze{constructor(t=new Xn){if(super(),this.isSprite=!0,this.type="Sprite",zs===void 0){zs=new Ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new kr(e,5);zs.setIndex([0,1,2,0,2,3]),zs.setAttribute("position",new $s(n,3,0,!1)),zs.setAttribute("uv",new $s(n,2,3,!1))}this.geometry=zs,this.material=t,this.center=new ft(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),wu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-ks.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Go(Bo.set(-.5,-.5,0),ks,o,Gs,s,r),Go(br.set(.5,-.5,0),ks,o,Gs,s,r),Go(zo.set(.5,.5,0),ks,o,Gs,s,r),Sh.set(0,0),Qc.set(1,0),bh.set(1,1);let a=t.ray.intersectTriangle(Bo,br,zo,!1,Mr);if(a===null&&(Go(br.set(-.5,.5,0),ks,o,Gs,s,r),Qc.set(0,1),a=t.ray.intersectTriangle(Bo,zo,br,!1,Mr),a===null))return;let c=t.ray.origin.distanceTo(Mr);c<t.near||c>t.far||e.push({distance:c,point:Mr.clone(),uv:wi.getInterpolation(Mr,Bo,br,zo,Sh,Qc,bh,new ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Go(i,t,e,n,s,r){Vs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Sr.x=r*Vs.x-s*Vs.y,Sr.y=s*Vs.x+r*Vs.y):Sr.copy(Vs),i.copy(t),i.x+=Sr.x,i.y+=Sr.y,i.applyMatrix4(wu)}var aa=class extends xn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=dn,h=dn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Js=class extends tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Hs=new Te,Th=new Te,ko=[],wh=new vn,Zf=new Te,Tr=new Zt,wr=new Ii,Ln=class extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Js(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hs),wh.copy(t.boundingBox).applyMatrix4(Hs),this.boundingBox.union(wh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hs),wr.copy(t.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(n),t.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hs),Th.multiplyMatrices(n,Hs),Tr.matrixWorld=Th,Tr.raycast(t,ko);for(let o=0,a=ko.length;o<a;o++){let c=ko[o];c.instanceId=r,c.object=this,e.push(c)}ko.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new aa(new Float32Array(s*this.count),s,this.count,Ga,ai));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},tl=new L,$f=new L,Jf=new ce,hi=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=tl.subVectors(n,e).cross($f.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(tl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Jf.getNormalMatrix(t),s=this.coplanarPoint(tl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},is=new Ii,Kf=new ft(.5,.5),Vo=new L,Ks=class{constructor(t=new hi,e=new hi,n=new hi,s=new hi,r=new hi,o=new hi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],b=r[12],S=r[13],M=r[14],R=r[15];if(s[0].setComponents(l-o,f-h,p-g,R-b).normalize(),s[1].setComponents(l+o,f+h,p+g,R+b).normalize(),s[2].setComponents(l+a,f+u,p+_,R+S).normalize(),s[3].setComponents(l-a,f-u,p-_,R-S).normalize(),n)s[4].setComponents(c,d,m,M).normalize(),s[5].setComponents(l-c,f-d,p-m,R-M).normalize();else if(s[4].setComponents(l-c,f-d,p-m,R-M).normalize(),e===ei)s[5].setComponents(l+c,f+d,p+m,R+M).normalize();else if(e===Dr)s[5].setComponents(c,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);let e=Kf.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Vo.x=s.normal.x>0?t.max.x:t.min.x,Vo.y=s.normal.y>0?t.max.y:t.min.y,Vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var js=class extends Wn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Eh=new Te,hl=new Nr,Ho=new Ii,Wo=new L,Vr=class extends Ze{constructor(t=new Ae,e=new js){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(s),Ho.radius+=r,t.ray.intersectsSphere(Ho)===!1)return;Eh.copy(s).invert(),hl.copy(t.ray).applyMatrix4(Eh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let m=l.getX(g);Wo.fromBufferAttribute(u,m),Ah(Wo,m,c,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Wo.fromBufferAttribute(u,g),Ah(Wo,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ah(i,t,e,n,s,r,o){let a=hl.distanceSqToPoint(i);if(a<e){let c=new L;hl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Un=class extends xn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hr=class extends xn{constructor(t,e,n=$i,s,r,o,a=dn,c=dn,l,h=Xs,u=1){if(h!==Xs&&h!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Wr=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ue=class i extends Ae{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,g=n*2+r,_=s+1,m=new L,p=new L;for(let b=0;b<=g;b++){let S=0,M=0,R=0,E=0;if(b<=n){let T=b/n,x=T*Math.PI/2;M=-h-t*Math.cos(x),R=t*Math.sin(x),E=-t*Math.cos(x),S=T*u}else if(b<=n+r){let T=(b-n)/r;M=-h+T*e,R=t,E=0,S=u+T*d}else{let T=(b-n-r)/n,x=T*Math.PI/2;M=h+t*Math.sin(x),R=t*Math.cos(x),E=t*Math.sin(x),S=u+d+T*u}let I=Math.max(0,Math.min(1,S/f)),P=0;b===0?P=.5/s:b===g&&(P=-.5/s);for(let T=0;T<=s;T++){let x=T/s,C=x*Math.PI*2,U=Math.sin(C),N=Math.cos(C);p.x=-R*N,p.y=M,p.z=R*U,a.push(p.x,p.y,p.z),m.set(-R*N,E,R*U),m.normalize(),c.push(m.x,m.y,m.z),l.push(x+P,I)}if(b>0){let T=(b-1)*_;for(let x=0;x<s;x++){let C=T+x,U=T+x+1,N=b*_+x,B=b*_+x+1;o.push(C,U,N),o.push(U,B,N)}}}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},pn=class i extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new L,h=new ft;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mn=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;b(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(f,2));function b(){let M=new L,R=new L,E=0,I=(e-t)/n;for(let P=0;P<=r;P++){let T=[],x=P/r,C=x*(e-t)+t;for(let U=0;U<=s;U++){let N=U/s,B=N*c+a,z=Math.sin(B),X=Math.cos(B);R.x=C*z,R.y=-x*n+m,R.z=C*X,u.push(R.x,R.y,R.z),M.set(z,I,X).normalize(),d.push(M.x,M.y,M.z),f.push(N,1-x),T.push(g++)}_.push(T)}for(let P=0;P<s;P++)for(let T=0;T<r;T++){let x=_[T][P],C=_[T+1][P],U=_[T+1][P+1],N=_[T][P+1];(t>0||T!==0)&&(h.push(x,C,N),E+=3),(e>0||T!==r-1)&&(h.push(C,U,N),E+=3)}l.addGroup(p,E,0),p+=E}function S(M){let R=g,E=new ft,I=new L,P=0,T=M===!0?t:e,x=M===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*x,0),d.push(0,x,0),f.push(.5,.5),g++;let C=g;for(let U=0;U<=s;U++){let B=U/s*c+a,z=Math.cos(B),X=Math.sin(B);I.x=T*X,I.y=m*x,I.z=T*z,u.push(I.x,I.y,I.z),d.push(0,x,0),E.x=z*.5+.5,E.y=X*.5*x+.5,f.push(E.x,E.y),g++}for(let U=0;U<s;U++){let N=R+U,B=C+U;M===!0?h.push(B,B+1,N):h.push(B+1,B,N),P+=3}l.addGroup(p,P,M===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Nn=class i extends mn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ft:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,c=new Te;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ue(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ue(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Qs=class extends Fn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ca=class extends Qs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Dl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Xo=new L,el=new Dl,nl=new Dl,il=new Dl,Di=class extends Fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Xo.subVectors(s[0],s[1]).add(s[0]),l=Xo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),el.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,m),nl.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,m),il.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(el.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),nl.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),il.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(el.calc(c),nl.calc(c),il.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ch(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function jf(i,t){let e=1-i;return e*e*t}function Qf(i,t){return 2*(1-i)*i*t}function td(i,t){return i*i*t}function Cr(i,t,e,n){return jf(i,t)+Qf(i,e)+td(i,n)}function ed(i,t){let e=1-i;return e*e*e*t}function nd(i,t){let e=1-i;return 3*e*e*i*t}function id(i,t){return 3*(1-i)*i*i*t}function sd(i,t){return i*i*i*t}function Rr(i,t,e,n,s){return ed(i,t)+nd(i,e)+id(i,n)+sd(i,s)}var Xr=class extends Fn{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(t,s.x,r.x,o.x,a.x),Rr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},la=class extends Fn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(t,s.x,r.x,o.x,a.x),Rr(t,s.y,r.y,o.y,a.y),Rr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qr=class extends Fn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends Fn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends Fn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Cr(t,s.x,r.x,o.x),Cr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends Fn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Cr(t,s.x,r.x,o.x),Cr(t,s.y,r.y,o.y),Cr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Ch(a,c.x,l.x,h.x,u.x),Ch(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},ua=Object.freeze({__proto__:null,ArcCurve:ca,CatmullRomCurve3:Di,CubicBezierCurve:Xr,CubicBezierCurve3:la,EllipseCurve:Qs,LineCurve:qr,LineCurve3:ha,QuadraticBezierCurve:Yr,QuadraticBezierCurve3:Zr,SplineCurve:$r}),fa=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ua[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ua[s.type]().fromJSON(s))}return this}},pi=class extends fa{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new qr(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Yr(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Xr(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new $r(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Qs(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ge=class extends pi{constructor(t){super(t),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new pi().fromJSON(s))}return this}};function rd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Eu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=hd(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){let f=i[d],g=i[d+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Jr(r,o,e,a,c,l,0),o}function Eu(i,t,e,n,s){let r;if(s===Md(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Rh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Rh(o/n|0,i[o],i[o+1],r);return r&&tr(r,r.next)&&(jr(r),r=r.next),r}function cs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(tr(e,e.next)||Ye(e.prev,e,e.next)===0)){if(jr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Jr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&md(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?ad(i,n,s,r):od(i)){t.push(c.i,i.i,l.i),jr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=cd(cs(i),t),Jr(i,t,e,n,s,r,2)):o===2&&ld(i,t,e,n,s,r):Jr(cs(i),t,e,n,s,r,1);break}}}function od(i){let t=i.prev,e=i,n=i.next;if(Ye(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ar(s,a,r,c,o,l,g.x,g.y)&&Ye(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ad(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ye(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),g=Math.min(h,u,d),_=Math.max(a,c,l),m=Math.max(h,u,d),p=ul(f,g,t,e,n),b=ul(_,m,t,e,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=p&&M&&M.z<=b;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&Ar(a,h,c,u,l,d,S.x,S.y)&&Ye(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Ar(a,h,c,u,l,d,M.x,M.y)&&Ye(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=p;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&Ar(a,h,c,u,l,d,S.x,S.y)&&Ye(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=b;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Ar(a,h,c,u,l,d,M.x,M.y)&&Ye(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function cd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!tr(n,s)&&Cu(n,e,e.next,s)&&Kr(n,s)&&Kr(s,n)&&(t.push(n.i,e.i,s.i),jr(e),jr(e.next),e=i=s),e=e.next}while(e!==i);return cs(e)}function ld(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&yd(o,a)){let c=Ru(o,a);o=cs(o,o.next),c=cs(c,c.next),Jr(o,t,e,n,s,r,0),Jr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function hd(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Eu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(_d(l))}s.sort(ud);for(let r=0;r<s.length;r++)e=fd(s[r],e);return e}function ud(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function fd(i,t){let e=dd(i,t);if(!e)return t;let n=Ru(e,i);return cs(n,n.next),cs(e,e.next)}function dd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(tr(i,e))return e;do{if(tr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Au(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Kr(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&pd(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function pd(i,t){return Ye(i.prev,i,t.prev)<0&&Ye(t.next,i,i.next)<0}function md(i,t,e,n){let s=i;do s.z===0&&(s.z=ul(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gd(s)}function gd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function ul(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function _d(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Au(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ar(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Au(i,t,e,n,s,r,o,a)}function yd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!xd(i,t)&&(Kr(i,t)&&Kr(t,i)&&vd(i,t)&&(Ye(i.prev,i,t.prev)||Ye(i,t.prev,t))||tr(i,t)&&Ye(i.prev,i,i.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function tr(i,t){return i.x===t.x&&i.y===t.y}function Cu(i,t,e,n){let s=Yo(Ye(i,t,e)),r=Yo(Ye(i,t,n)),o=Yo(Ye(e,n,i)),a=Yo(Ye(e,n,t));return!!(s!==r&&o!==a||s===0&&qo(i,e,t)||r===0&&qo(i,n,t)||o===0&&qo(e,i,n)||a===0&&qo(e,t,n))}function qo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Yo(i){return i>0?1:i<0?-1:0}function xd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Cu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Kr(i,t){return Ye(i.prev,i,i.next)<0?Ye(i,t,i.next)>=0&&Ye(i,i.prev,t)>=0:Ye(i,t,i.prev)<0||Ye(i,i.next,t)<0}function vd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ru(i,t){let e=fl(i.i,i.x,i.y),n=fl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Rh(i,t,e,n){let s=fl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Md(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var dl=class{static triangulate(t,e,n=2){return rd(t,e,n)}},fi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ih(t),Ph(n,t);let o=t.length;e.forEach(Ih);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Ph(n,e[c]);let a=dl.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Ih(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ph(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Qr=class i extends Ae{constructor(t=new Ge([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Sd,S,M=!1,R,E,I,P;p&&(S=p.getSpacedPoints(h),M=!0,d=!1,R=p.computeFrenetFrames(h,!1),E=new L,I=new L,P=new L),d||(m=0,f=0,g=0,_=0);let T=a.extractPoints(l),x=T.shape,C=T.holes;if(!fi.isClockWise(x)){x=x.reverse();for(let G=0,Y=C.length;G<Y;G++){let Z=C[G];fi.isClockWise(Z)&&(C[G]=Z.reverse())}}function N(G){let Z=10000000000000001e-36,J=G[0];for(let ut=1;ut<=G.length;ut++){let at=ut%G.length,k=G[at],lt=k.x-J.x,H=k.y-J.y,w=lt*lt+H*H,y=Math.max(Math.abs(k.x),Math.abs(k.y),Math.abs(J.x),Math.abs(J.y)),F=Z*y*y;if(w<=F){G.splice(at,1),ut--;continue}J=k}}N(x),C.forEach(N);let B=C.length,z=x;for(let G=0;G<B;G++){let Y=C[G];x=x.concat(Y)}function X(G,Y,Z){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(Y,Z)}let K=x.length;function W(G,Y,Z){let J,ut,at,k=G.x-Y.x,lt=G.y-Y.y,H=Z.x-G.x,w=Z.y-G.y,y=k*k+lt*lt,F=k*w-lt*H;if(Math.abs(F)>Number.EPSILON){let $=Math.sqrt(y),rt=Math.sqrt(H*H+w*w),j=Y.x-lt/$,Nt=Y.y+k/$,pt=Z.x-w/rt,Ft=Z.y+H/rt,Ut=((pt-j)*w-(Ft-Nt)*H)/(k*w-lt*H);J=j+k*Ut-G.x,ut=Nt+lt*Ut-G.y;let mt=J*J+ut*ut;if(mt<=2)return new ft(J,ut);at=Math.sqrt(mt/2)}else{let $=!1;k>Number.EPSILON?H>Number.EPSILON&&($=!0):k<-Number.EPSILON?H<-Number.EPSILON&&($=!0):Math.sign(lt)===Math.sign(w)&&($=!0),$?(J=-lt,ut=k,at=Math.sqrt(y)):(J=k,ut=lt,at=Math.sqrt(y/2))}return new ft(J/at,ut/at)}let ot=[];for(let G=0,Y=z.length,Z=Y-1,J=G+1;G<Y;G++,Z++,J++)Z===Y&&(Z=0),J===Y&&(J=0),ot[G]=W(z[G],z[Z],z[J]);let Mt=[],vt,kt=ot.concat();for(let G=0,Y=B;G<Y;G++){let Z=C[G];vt=[];for(let J=0,ut=Z.length,at=ut-1,k=J+1;J<ut;J++,at++,k++)at===ut&&(at=0),k===ut&&(k=0),vt[J]=W(Z[J],Z[at],Z[k]);Mt.push(vt),kt=kt.concat(vt)}let qt;if(m===0)qt=fi.triangulateShape(z,C);else{let G=[],Y=[];for(let Z=0;Z<m;Z++){let J=Z/m,ut=f*Math.cos(J*Math.PI/2),at=g*Math.sin(J*Math.PI/2)+_;for(let k=0,lt=z.length;k<lt;k++){let H=X(z[k],ot[k],at);Tt(H.x,H.y,-ut),J===0&&G.push(H)}for(let k=0,lt=B;k<lt;k++){let H=C[k];vt=Mt[k];let w=[];for(let y=0,F=H.length;y<F;y++){let $=X(H[y],vt[y],at);Tt($.x,$.y,-ut),J===0&&w.push($)}J===0&&Y.push(w)}}qt=fi.triangulateShape(G,Y)}let le=qt.length,Kt=g+_;for(let G=0;G<K;G++){let Y=d?X(x[G],kt[G],Kt):x[G];M?(I.copy(R.normals[0]).multiplyScalar(Y.x),E.copy(R.binormals[0]).multiplyScalar(Y.y),P.copy(S[0]).add(I).add(E),Tt(P.x,P.y,P.z)):Tt(Y.x,Y.y,0)}for(let G=1;G<=h;G++)for(let Y=0;Y<K;Y++){let Z=d?X(x[Y],kt[Y],Kt):x[Y];M?(I.copy(R.normals[G]).multiplyScalar(Z.x),E.copy(R.binormals[G]).multiplyScalar(Z.y),P.copy(S[G]).add(I).add(E),Tt(P.x,P.y,P.z)):Tt(Z.x,Z.y,u/h*G)}for(let G=m-1;G>=0;G--){let Y=G/m,Z=f*Math.cos(Y*Math.PI/2),J=g*Math.sin(Y*Math.PI/2)+_;for(let ut=0,at=z.length;ut<at;ut++){let k=X(z[ut],ot[ut],J);Tt(k.x,k.y,u+Z)}for(let ut=0,at=C.length;ut<at;ut++){let k=C[ut];vt=Mt[ut];for(let lt=0,H=k.length;lt<H;lt++){let w=X(k[lt],vt[lt],J);M?Tt(w.x,w.y+S[h-1].y,S[h-1].x+Z):Tt(w.x,w.y,u+Z)}}}it(),st();function it(){let G=s.length/3;if(d){let Y=0,Z=K*Y;for(let J=0;J<le;J++){let ut=qt[J];Pt(ut[2]+Z,ut[1]+Z,ut[0]+Z)}Y=h+m*2,Z=K*Y;for(let J=0;J<le;J++){let ut=qt[J];Pt(ut[0]+Z,ut[1]+Z,ut[2]+Z)}}else{for(let Y=0;Y<le;Y++){let Z=qt[Y];Pt(Z[2],Z[1],Z[0])}for(let Y=0;Y<le;Y++){let Z=qt[Y];Pt(Z[0]+K*h,Z[1]+K*h,Z[2]+K*h)}}n.addGroup(G,s.length/3-G,0)}function st(){let G=s.length/3,Y=0;St(z,Y),Y+=z.length;for(let Z=0,J=C.length;Z<J;Z++){let ut=C[Z];St(ut,Y),Y+=ut.length}n.addGroup(G,s.length/3-G,1)}function St(G,Y){let Z=G.length;for(;--Z>=0;){let J=Z,ut=Z-1;ut<0&&(ut=G.length-1);for(let at=0,k=h+m*2;at<k;at++){let lt=K*at,H=K*(at+1),w=Y+J+lt,y=Y+ut+lt,F=Y+ut+H,$=Y+J+H;Ht(w,y,F,$)}}}function Tt(G,Y,Z){c.push(G),c.push(Y),c.push(Z)}function Pt(G,Y,Z){ge(G),ge(Y),ge(Z);let J=s.length/3,ut=b.generateTopUV(n,s,J-3,J-2,J-1);D(ut[0]),D(ut[1]),D(ut[2])}function Ht(G,Y,Z,J){ge(G),ge(Y),ge(J),ge(Y),ge(Z),ge(J);let ut=s.length/3,at=b.generateSideWallUV(n,s,ut-6,ut-3,ut-2,ut-1);D(at[0]),D(at[1]),D(at[3]),D(at[1]),D(at[2]),D(at[3])}function ge(G){s.push(c[G*3+0]),s.push(c[G*3+1]),s.push(c[G*3+2])}function D(G){r.push(G.x),r.push(G.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return bd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ua[s.type]().fromJSON(s)),new i(n,t.options)}},Sd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ft(r,o),new ft(a,c),new ft(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ft(o,1-c),new ft(l,1-u),new ft(d,1-g),new ft(_,1-p)]:[new ft(a,1-c),new ft(h,1-u),new ft(f,1-g),new ft(m,1-p)]}};function bd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ls=class i extends Ae{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ue(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new L,d=new ft,f=new L,g=new L,_=new L,m=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let b=0;b<=e;b++){let S=n+b*h*s,M=Math.sin(S),R=Math.cos(S);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*M,u.y=t[E].y,u.z=t[E].x*R,o.push(u.x,u.y,u.z),d.x=b/e,d.y=E/(t.length-1),a.push(d.x,d.y);let I=c[3*E+0]*M,P=c[3*E+1],T=c[3*E+0]*R;l.push(I,P,T)}}for(let b=0;b<e;b++)for(let S=0;S<t.length-1;S++){let M=S+b*t.length,R=M,E=M+t.length,I=M+t.length+1,P=M+1;r.push(R,E,P),r.push(I,P,E)}this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("uv",new ee(a,2)),this.setAttribute("normal",new ee(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ke=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let b=p*d-o;for(let S=0;S<l;S++){let M=S*u-r;g.push(M,-b,0),_.push(0,0,1),m.push(S/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let S=b+l*p,M=b+l*(p+1),R=b+1+l*(p+1),E=b+1+l*p;f.push(S,M,E),f.push(M,R,E)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var to=class i extends Ae{constructor(t=new Ge([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ee(s,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(o,2));function l(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;fi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let b=g[m];fi.isClockWise(b)===!0&&(g[m]=b.reverse())}let _=fi.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let b=g[m];f=f.concat(b)}for(let m=0,p=f.length;m<p;m++){let b=f[m];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let m=0,p=_.length;m<p;m++){let b=_[m],S=b[0]+u,M=b[1]+u,R=b[2]+u;n.push(S,M,R),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Td(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Td(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Oe=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,d=new L,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let b=[],S=p/n,M=0;p===0&&o===0?M=.5/e:p===n&&c===Math.PI&&(M=-.5/e);for(let R=0;R<=e;R++){let E=R/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(E+M,1-S),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let S=h[p][b+1],M=h[p][b],R=h[p+1][b],E=h[p+1][b+1];(p!==0||o>0)&&f.push(S,M,E),(p!==n-1||c<Math.PI)&&f.push(M,R,E)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var se=class i extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let _=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,b=(s+1)*f+g;o.push(_,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var eo=class i extends Ae{constructor(t=new Zr(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new ft,h=new L,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(f,2));function _(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),b(),p()}function m(S){h=t.getPointAt(S/e,h);let M=o.normals[S],R=o.binormals[S];for(let E=0;E<=s;E++){let I=E/s*Math.PI*2,P=Math.sin(I),T=-Math.cos(I);c.x=T*M.x+P*R.x,c.y=T*M.y+P*R.y,c.z=T*M.z+P*R.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=e;S++)for(let M=1;M<=s;M++){let R=(s+1)*(S-1)+(M-1),E=(s+1)*S+(M-1),I=(s+1)*S+M,P=(s+1)*(S-1)+M;g.push(R,E,P),g.push(E,I,P)}}function b(){for(let S=0;S<=e;S++)for(let M=0;M<=s;M++)l.x=S/e,l.y=M/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ua[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var hs=class extends Wn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Xt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var pe=class extends Wn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yc,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},te=class extends pe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ue(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var no=class extends Wn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yc,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=La,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},da=class extends Wn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pa=class extends Wn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Zo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var us=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ma=class extends us{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ol,endingEnd:ol}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case al:r=t,a=2*e-n;break;case cl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case al:o=t,c=2*n-e;break;case cl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,b=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,S=(-1-f)*m+(1.5+f)*_+.5*g,M=f*m-f*_;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+b*o[l+R]+S*o[c+R]+M*o[u+R];return r}},ga=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},_a=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},On=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zo(e,this.TimeBufferType),this.values=Zo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zo(t.times,Array),values:Zo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ma(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ir:e=this.InterpolantFactoryMethodDiscrete;break;case Qo:e=this.InterpolantFactoryMethodLinear;break;case $o:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return $o}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&wd(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$o,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Qo;var Xi=class extends On{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Ir;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};ya.prototype.ValueTypeName="color";var xa=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};xa.prototype.ValueTypeName="number";var va=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Hn.slerpFlat(r,0,o,l-a,o,l,c);return r}},io=class extends On{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new va(this.times,this.values,this.getValueSize(),t)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends On{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Ir;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};Ma.prototype.ValueTypeName="vector";var Sa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Iu=new Sa,ba=class{constructor(t){this.manager=t!==void 0?t:Iu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var so=class extends Ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var sl=new Te,Dh=new L,Lh=new L,Ta=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dh),Lh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lh),e.updateMatrixWorld(),sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Uh=new Te,Er=new L,rl=new L,pl=class extends Ta{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new Re(2,1,1,1),new Re(0,1,1,1),new Re(3,1,1,1),new Re(1,1,1,1),new Re(3,0,1,1),new Re(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Er.setFromMatrixPosition(t.matrixWorld),n.position.copy(Er),rl.copy(n.position),rl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(rl),n.updateMatrixWorld(),s.makeTranslation(-Er.x,-Er.y,-Er.z),Uh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uh,n.coordinateSystem,n.reversedDepth)}},ri=class extends so{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new pl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ro=class extends zr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ml=class extends Ta{constructor(){super(new ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mn=class extends so{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new ml}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var wa=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ll="\\[\\]\\.:\\/",Ed=new RegExp("["+Ll+"]","g"),Ul="[^"+Ll+"]",Ad="[^"+Ll.replace("\\.","")+"]",Cd=/((?:WC+[\/:])*)/.source.replace("WC",Ul),Rd=/(WCOD+)?/.source.replace("WCOD",Ad),Id=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ul),Pd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ul),Dd=new RegExp("^"+Cd+Rd+Id+Pd+"$"),Ld=["material","materials","bones","map"],gl=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ed,"")}static parseTrackName(t){let e=Dd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ld.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=gl;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var D1=new Float32Array(1);function Nl(i,t,e,n){let s=Ud(n);switch(e){case wl:return i*t;case Ga:return i*t/s.components*s.byteLength;case ka:return i*t/s.components*s.byteLength;case Al:return i*t*2/s.components*s.byteLength;case Va:return i*t*2/s.components*s.byteLength;case El:return i*t*3/s.components*s.byteLength;case qn:return i*t*4/s.components*s.byteLength;case Ha:return i*t*4/s.components*s.byteLength;case co:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xa:case Ya:return Math.max(i,16)*Math.max(t,8)/4;case Wa:case qa:return Math.max(i,8)*Math.max(t,8)/2;case Za:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ac:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case hc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case uc:case fc:case dc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pc:case mc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case gc:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ud(i){switch(i){case oi:case Ml:return{byteLength:1,components:1};case er:case Sl:case nr:return{byteLength:2,components:1};case Ba:case za:return{byteLength:2,components:4};case $i:case Oa:case ai:return{byteLength:4,components:1};case bl:case Tl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function tf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zd(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Gd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kd=`#ifdef USE_ALPHAHASH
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
#endif`,Vd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qd=`#ifdef USE_AOMAP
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
#endif`,Yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zd=`#ifdef USE_BATCHING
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
#endif`,$d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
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
#endif`,tp=`#ifdef USE_BUMPMAP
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lp=`#define PI 3.141592653589793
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
} // validated`,hp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,up=`vec3 transformedNormal = objectNormal;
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
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",_p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ap=`#ifdef USE_GRADIENTMAP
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
}`,Cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pp=`uniform bool receiveShadow;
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
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Op=`PhysicalMaterial material;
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
#endif`,Bp=`struct PhysicalMaterial {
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
}`,zp=`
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$p=`#if defined( USE_POINTS_UV )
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
#endif`,Jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`#ifdef USE_MORPHTARGETS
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
#endif`,nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cm=`#ifdef USE_NORMALMAP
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
#endif`,lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tm=`float getShadowMask() {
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
}`,wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gm=`uniform sampler2D t2D;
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`#include <common>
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
}`,qm=`#if DEPTH_PACKING == 3200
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
}`,Ym=`#define DISTANCE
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
}`,Zm=`#define DISTANCE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`uniform float scale;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#define LAMBERT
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define MATCAP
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
}`,s0=`#define MATCAP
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
}`,r0=`#define NORMAL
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
}`,o0=`#define NORMAL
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
}`,a0=`#define PHONG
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
}`,c0=`#define PHONG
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
}`,l0=`#define STANDARD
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
}`,h0=`#define STANDARD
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
}`,u0=`#define TOON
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
}`,f0=`#define TOON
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
}`,d0=`uniform float size;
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#include <common>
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
}`,g0=`uniform vec3 color;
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
}`,_0=`uniform float rotation;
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
}`,y0=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Gd,alphahash_pars_fragment:kd,alphamap_fragment:Vd,alphamap_pars_fragment:Hd,alphatest_fragment:Wd,alphatest_pars_fragment:Xd,aomap_fragment:qd,aomap_pars_fragment:Yd,batching_pars_vertex:Zd,batching_vertex:$d,begin_vertex:Jd,beginnormal_vertex:Kd,bsdfs:jd,iridescence_fragment:Qd,bumpmap_pars_fragment:tp,clipping_planes_fragment:ep,clipping_planes_pars_fragment:np,clipping_planes_pars_vertex:ip,clipping_planes_vertex:sp,color_fragment:rp,color_pars_fragment:op,color_pars_vertex:ap,color_vertex:cp,common:lp,cube_uv_reflection_fragment:hp,defaultnormal_vertex:up,displacementmap_pars_vertex:fp,displacementmap_vertex:dp,emissivemap_fragment:pp,emissivemap_pars_fragment:mp,colorspace_fragment:gp,colorspace_pars_fragment:_p,envmap_fragment:yp,envmap_common_pars_fragment:xp,envmap_pars_fragment:vp,envmap_pars_vertex:Mp,envmap_physical_pars_fragment:Dp,envmap_vertex:Sp,fog_vertex:bp,fog_pars_vertex:Tp,fog_fragment:wp,fog_pars_fragment:Ep,gradientmap_pars_fragment:Ap,lightmap_pars_fragment:Cp,lights_lambert_fragment:Rp,lights_lambert_pars_fragment:Ip,lights_pars_begin:Pp,lights_toon_fragment:Lp,lights_toon_pars_fragment:Up,lights_phong_fragment:Np,lights_phong_pars_fragment:Fp,lights_physical_fragment:Op,lights_physical_pars_fragment:Bp,lights_fragment_begin:zp,lights_fragment_maps:Gp,lights_fragment_end:kp,logdepthbuf_fragment:Vp,logdepthbuf_pars_fragment:Hp,logdepthbuf_pars_vertex:Wp,logdepthbuf_vertex:Xp,map_fragment:qp,map_pars_fragment:Yp,map_particle_fragment:Zp,map_particle_pars_fragment:$p,metalnessmap_fragment:Jp,metalnessmap_pars_fragment:Kp,morphinstance_vertex:jp,morphcolor_vertex:Qp,morphnormal_vertex:tm,morphtarget_pars_vertex:em,morphtarget_vertex:nm,normal_fragment_begin:im,normal_fragment_maps:sm,normal_pars_fragment:rm,normal_pars_vertex:om,normal_vertex:am,normalmap_pars_fragment:cm,clearcoat_normal_fragment_begin:lm,clearcoat_normal_fragment_maps:hm,clearcoat_pars_fragment:um,iridescence_pars_fragment:fm,opaque_fragment:dm,packing:pm,premultiplied_alpha_fragment:mm,project_vertex:gm,dithering_fragment:_m,dithering_pars_fragment:ym,roughnessmap_fragment:xm,roughnessmap_pars_fragment:vm,shadowmap_pars_fragment:Mm,shadowmap_pars_vertex:Sm,shadowmap_vertex:bm,shadowmask_pars_fragment:Tm,skinbase_vertex:wm,skinning_pars_vertex:Em,skinning_vertex:Am,skinnormal_vertex:Cm,specularmap_fragment:Rm,specularmap_pars_fragment:Im,tonemapping_fragment:Pm,tonemapping_pars_fragment:Dm,transmission_fragment:Lm,transmission_pars_fragment:Um,uv_pars_fragment:Nm,uv_pars_vertex:Fm,uv_vertex:Om,worldpos_vertex:Bm,background_vert:zm,background_frag:Gm,backgroundCube_vert:km,backgroundCube_frag:Vm,cube_vert:Hm,cube_frag:Wm,depth_vert:Xm,depth_frag:qm,distanceRGBA_vert:Ym,distanceRGBA_frag:Zm,equirect_vert:$m,equirect_frag:Jm,linedashed_vert:Km,linedashed_frag:jm,meshbasic_vert:Qm,meshbasic_frag:t0,meshlambert_vert:e0,meshlambert_frag:n0,meshmatcap_vert:i0,meshmatcap_frag:s0,meshnormal_vert:r0,meshnormal_frag:o0,meshphong_vert:a0,meshphong_frag:c0,meshphysical_vert:l0,meshphysical_frag:h0,meshtoon_vert:u0,meshtoon_frag:f0,points_vert:d0,points_frag:p0,shadow_vert:m0,shadow_frag:g0,sprite_vert:_0,sprite_frag:y0},It={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},gi={basic:{uniforms:gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Xt(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:gn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:gn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Xt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:gn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:gn([It.points,It.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:gn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:gn([It.common,It.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:gn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:gn([It.sprite,It.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:gn([It.common,It.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:gn([It.lights,It.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};gi.physical={uniforms:gn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var xc={r:0,b:0,g:0},_s=new Tn,x0=new Te;function v0(i,t,e,n,s,r,o){let a=new Xt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?e:t).get(M)),M}function _(S){let M=!1,R=g(S);R===null?p(a,c):R&&R.isColor&&(p(R,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,M){let R=g(M);R&&(R.isCubeTexture||R.mapping===oo)?(h===void 0&&(h=new Zt(new Pe(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:gs(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),_s.copy(M.backgroundRotation),_s.x*=-1,_s.y*=-1,_s.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(x0.makeRotationFromEuler(_s)),h.material.toneMapped=xe.getTransfer(R.colorSpace)!==Ie,(u!==R||d!==R.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Zt(new ke(2,2),new ii({name:"BackgroundMaterial",uniforms:gs(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=xe.getTransfer(R.colorSpace)!==Ie,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=R,d=R.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,M){S.getRGB(xc,Pl(i)),n.buffers.color.setClear(xc.r,xc.g,xc.b,M,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:_,addToRenderList:m,dispose:b}}function M0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(x,C,U,N,B){let z=!1,X=u(N,U,C);r!==X&&(r=X,l(r.object)),z=f(x,N,U,B),z&&g(x,N,U,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(x,C,U,N),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,C,U){let N=U.wireframe===!0,B=n[x.id];B===void 0&&(B={},n[x.id]=B);let z=B[C.id];z===void 0&&(z={},B[C.id]=z);let X=z[N];return X===void 0&&(X=d(c()),z[N]=X),X}function d(x){let C=[],U=[],N=[];for(let B=0;B<e;B++)C[B]=0,U[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:N,object:x,attributes:{},index:null}}function f(x,C,U,N){let B=r.attributes,z=C.attributes,X=0,K=U.getAttributes();for(let W in K)if(K[W].location>=0){let Mt=B[W],vt=z[W];if(vt===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(vt=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(vt=x.instanceColor)),Mt===void 0||Mt.attribute!==vt||vt&&Mt.data!==vt.data)return!0;X++}return r.attributesNum!==X||r.index!==N}function g(x,C,U,N){let B={},z=C.attributes,X=0,K=U.getAttributes();for(let W in K)if(K[W].location>=0){let Mt=z[W];Mt===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(Mt=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(Mt=x.instanceColor));let vt={};vt.attribute=Mt,Mt&&Mt.data&&(vt.data=Mt.data),B[W]=vt,X++}r.attributes=B,r.attributesNum=X,r.index=N}function _(){let x=r.newAttributes;for(let C=0,U=x.length;C<U;C++)x[C]=0}function m(x){p(x,0)}function p(x,C){let U=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;U[x]=1,N[x]===0&&(i.enableVertexAttribArray(x),N[x]=1),B[x]!==C&&(i.vertexAttribDivisor(x,C),B[x]=C)}function b(){let x=r.newAttributes,C=r.enabledAttributes;for(let U=0,N=C.length;U<N;U++)C[U]!==x[U]&&(i.disableVertexAttribArray(U),C[U]=0)}function S(x,C,U,N,B,z,X){X===!0?i.vertexAttribIPointer(x,C,U,B,z):i.vertexAttribPointer(x,C,U,N,B,z)}function M(x,C,U,N){_();let B=N.attributes,z=U.getAttributes(),X=C.defaultAttributeValues;for(let K in z){let W=z[K];if(W.location>=0){let ot=B[K];if(ot===void 0&&(K==="instanceMatrix"&&x.instanceMatrix&&(ot=x.instanceMatrix),K==="instanceColor"&&x.instanceColor&&(ot=x.instanceColor)),ot!==void 0){let Mt=ot.normalized,vt=ot.itemSize,kt=t.get(ot);if(kt===void 0)continue;let qt=kt.buffer,le=kt.type,Kt=kt.bytesPerElement,it=le===i.INT||le===i.UNSIGNED_INT||ot.gpuType===Oa;if(ot.isInterleavedBufferAttribute){let st=ot.data,St=st.stride,Tt=ot.offset;if(st.isInstancedInterleavedBuffer){for(let Pt=0;Pt<W.locationSize;Pt++)p(W.location+Pt,st.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Pt=0;Pt<W.locationSize;Pt++)m(W.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let Pt=0;Pt<W.locationSize;Pt++)S(W.location+Pt,vt/W.locationSize,le,Mt,St*Kt,(Tt+vt/W.locationSize*Pt)*Kt,it)}else{if(ot.isInstancedBufferAttribute){for(let st=0;st<W.locationSize;st++)p(W.location+st,ot.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let st=0;st<W.locationSize;st++)m(W.location+st);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let st=0;st<W.locationSize;st++)S(W.location+st,vt/W.locationSize,le,Mt,vt*Kt,vt/W.locationSize*st*Kt,it)}}else if(X!==void 0){let Mt=X[K];if(Mt!==void 0)switch(Mt.length){case 2:i.vertexAttrib2fv(W.location,Mt);break;case 3:i.vertexAttrib3fv(W.location,Mt);break;case 4:i.vertexAttrib4fv(W.location,Mt);break;default:i.vertexAttrib1fv(W.location,Mt)}}}}b()}function R(){P();for(let x in n){let C=n[x];for(let U in C){let N=C[U];for(let B in N)h(N[B].object),delete N[B];delete C[U]}delete n[x]}}function E(x){if(n[x.id]===void 0)return;let C=n[x.id];for(let U in C){let N=C[U];for(let B in N)h(N[B].object),delete N[B];delete C[U]}delete n[x.id]}function I(x){for(let C in n){let U=n[C];if(U[x.id]===void 0)continue;let N=U[x.id];for(let B in N)h(N[B].object),delete N[B];delete U[x.id]}}function P(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function S0(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function b0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==qn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let P=I===nr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==oi&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==ai&&!P)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:R,maxSamples:E}}function T0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new hi,a=new ce,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,S=b*4,M=p.clippingState||null;c.value=M,M=h(g,d,S,f);for(let R=0;R!==S;++R)M[R]=e[R];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,M=f;S!==_;++S,M+=4)o.copy(u[S]).applyMatrix4(b,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function w0(i){let t=new WeakMap;function e(o,a){return a===Ua?o.mapping=ps:a===Na&&(o.mapping=ms),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ua||a===Na)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new oa(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var or=4,Pu=[.125,.215,.35,.446,.526,.582],vs=20,Fl=new ro,Du=new Xt,Ol=null,Bl=0,zl=0,Gl=!1,xs=(1+Math.sqrt(5))/2,rr=1/xs,Lu=[new L(-xs,rr,0),new L(xs,rr,0),new L(-rr,0,xs),new L(rr,0,xs),new L(0,xs,-rr),new L(0,xs,rr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],E0=new L,Ni=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=E0}=r;Ol=this._renderer.getRenderTarget(),Bl=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ol,Bl,zl),this._renderer.xr.enabled=Gl,t.scissorTest=!1,vc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ps||t.mapping===ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ol=this._renderer.getRenderTarget(),Bl=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:nr,format:qn,colorSpace:as,depthBuffer:!1},s=Uu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=A0(r)),this._blurMaterial=C0(r,t,e)}return s}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,Fl)}_sceneToCubeUV(t,e,n,s,r){let c=new Ve(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Du),u.toneMapping=Ui,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new Ke({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),m=new Zt(new Pe,_),p=!1,b=t.background;b?b.isColor&&(_.color.copy(b),t.background=null,p=!0):(_.color.copy(Du),p=!0);for(let S=0;S<6;S++){let M=S%3;M===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):M===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));let R=this._cubeSize;vc(s,M*R,S>2?R:0,R,R),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ps||t.mapping===ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;vc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Fl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Lu[(s-r-1)%Lu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Zt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*vs-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):vs;m>vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vs}`);let p=[],b=0;for(let I=0;I<vs;++I){let P=I/_,T=Math.exp(-P*P/2);p.push(T),I===0?b+=T:I<m&&(b+=2*T)}for(let I=0;I<p.length;I++)p[I]=p[I]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;let M=this._sizeLods[s],R=3*M*(s>S-or?s-S+or:0),E=4*(this._cubeSize-M);vc(e,R,E,3*M,2*M),c.setRenderTarget(e),c.render(u,Fl)}};function A0(i){let t=[],e=[],n=[],s=i,r=i-or+1+Pu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-or?c=Pu[o-i+or-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*f),S=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let E=0;E<f;E++){let I=E%3*2/3-1,P=E>2?0:-1,T=[I,P,0,I+2/3,P,0,I+2/3,P+1,0,I,P,0,I+2/3,P+1,0,I,P+1,0];b.set(T,_*g*E),S.set(d,m*g*E);let x=[E,E,E,E,E,E];M.set(x,p*g*E)}let R=new Ae;R.setAttribute("position",new tn(b,_)),R.setAttribute("uv",new tn(S,m)),R.setAttribute("faceIndex",new tn(M,p)),t.push(R),s>or&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Uu(i,t,e){let n=new di(i,t,e);return n.texture.mapping=oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function C0(i,t,e){let n=new Float32Array(vs),s=new L(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Nu(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Fu(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Jl(){return`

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
	`}function R0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ua||c===Na,h=c===ps||c===ms;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ni(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Ni(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function I0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function P0(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let b=f.array;_=f.version;for(let S=0,M=b.length;S<M;S+=3){let R=b[S+0],E=b[S+1],I=b[S+2];d.push(R,E,E,I,I,R)}}else if(g!==void 0){let b=g.array;_=g.version;for(let S=0,M=b.length/3-1;S<M;S+=3){let R=S+0,E=S+1,I=S+2;d.push(R,E,E,I,I,R)}}else return;let m=new(Il(d)?Br:Or)(d,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function D0(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*_[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function L0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function U0(i,t,e){let n=new WeakMap,s=new Re;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let T=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let M=a.attributes.position.count*S,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*R*4*u),I=new Ur(E,M,R,u);I.type=ai,I.needsUpdate=!0;let P=S*4;for(let x=0;x<u;x++){let C=m[x],U=p[x],N=b[x],B=M*R*4*x;for(let z=0;z<C.count;z++){let X=z*P;f===!0&&(s.fromBufferAttribute(C,z),E[B+X+0]=s.x,E[B+X+1]=s.y,E[B+X+2]=s.z,E[B+X+3]=0),g===!0&&(s.fromBufferAttribute(U,z),E[B+X+4]=s.x,E[B+X+5]=s.y,E[B+X+6]=s.z,E[B+X+7]=0),_===!0&&(s.fromBufferAttribute(N,z),E[B+X+8]=s.x,E[B+X+9]=s.y,E[B+X+10]=s.z,E[B+X+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new ft(M,R)},n.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function N0(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var ef=new xn,Ou=new Hr(1,1),nf=new Ur,sf=new sa,rf=new Gr,Bu=[],zu=[],Gu=new Float32Array(16),ku=new Float32Array(9),Vu=new Float32Array(4);function cr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bu[s];if(r===void 0&&(r=new Float32Array(s),Bu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Sc(i,t){let e=zu[t];e===void 0&&(e=new Int32Array(t),zu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function F0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function O0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function B0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function G0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Vu.set(n),i.uniformMatrix2fv(this.addr,!1,Vu),rn(e,n)}}function k0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;ku.set(n),i.uniformMatrix3fv(this.addr,!1,ku),rn(e,n)}}function V0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Gu.set(n),i.uniformMatrix4fv(this.addr,!1,Gu),rn(e,n)}}function H0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function W0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function X0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function Y0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function K0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ou.compareFunction=Cl,r=Ou):r=ef,e.setTexture2D(t||r,s)}function j0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sf,s)}function Q0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||rf,s)}function tg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nf,s)}function eg(i){switch(i){case 5126:return F0;case 35664:return O0;case 35665:return B0;case 35666:return z0;case 35674:return G0;case 35675:return k0;case 35676:return V0;case 5124:case 35670:return H0;case 35667:case 35671:return W0;case 35668:case 35672:return X0;case 35669:case 35673:return q0;case 5125:return Y0;case 36294:return Z0;case 36295:return $0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return K0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return Q0;case 36289:case 36303:case 36311:case 36292:return tg}}function ng(i,t){i.uniform1fv(this.addr,t)}function ig(i,t){let e=cr(t,this.size,2);i.uniform2fv(this.addr,e)}function sg(i,t){let e=cr(t,this.size,3);i.uniform3fv(this.addr,e)}function rg(i,t){let e=cr(t,this.size,4);i.uniform4fv(this.addr,e)}function og(i,t){let e=cr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ag(i,t){let e=cr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cg(i,t){let e=cr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function lg(i,t){i.uniform1iv(this.addr,t)}function hg(i,t){i.uniform2iv(this.addr,t)}function ug(i,t){i.uniform3iv(this.addr,t)}function fg(i,t){i.uniform4iv(this.addr,t)}function dg(i,t){i.uniform1uiv(this.addr,t)}function pg(i,t){i.uniform2uiv(this.addr,t)}function mg(i,t){i.uniform3uiv(this.addr,t)}function gg(i,t){i.uniform4uiv(this.addr,t)}function _g(i,t,e){let n=this.cache,s=t.length,r=Sc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ef,r[o])}function yg(i,t,e){let n=this.cache,s=t.length,r=Sc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||sf,r[o])}function xg(i,t,e){let n=this.cache,s=t.length,r=Sc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||rf,r[o])}function vg(i,t,e){let n=this.cache,s=t.length,r=Sc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||nf,r[o])}function Mg(i){switch(i){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return og;case 35675:return ag;case 35676:return cg;case 5124:case 35670:return lg;case 35667:case 35671:return hg;case 35668:case 35672:return ug;case 35669:case 35673:return fg;case 5125:return dg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return vg}}var Vl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=eg(e.type)}},Hl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mg(e.type)}},Wl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},kl=/(\w+)(\])?(\[|\.)?/g;function Hu(i,t){i.seq.push(t),i.map[t.id]=t}function Sg(i,t,e){let n=i.name,s=n.length;for(kl.lastIndex=0;;){let r=kl.exec(n),o=kl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Hu(e,l===void 0?new Vl(a,i,t):new Hl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Wl(a),Hu(e,u)),e=u}}}var ar=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Sg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Wu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var bg=37297,Tg=0;function wg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Xu=new ce;function Eg(i){xe._getMatrix(Xu,xe.workingColorSpace,i);let t=`mat3( ${Xu.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case Pr:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+wg(i.getShaderSource(t),a)}else return r}function Ag(i,t){let e=Eg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Cg(i,t){let e;switch(t){case su:e="Linear";break;case ru:e="Reinhard";break;case ou:e="Cineon";break;case au:e="ACESFilmic";break;case lu:e="AgX";break;case ds:e="Neutral";break;case cu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mc=new L;function Rg(){xe.getLuminanceCoefficients(Mc);let i=Mc.x.toFixed(4),t=Mc.y.toFixed(4),e=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ig(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function Pg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Dg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function fo(i){return i!==""}function Yu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xl(i){return i.replace(Lg,Ng)}var Ug=new Map;function Ng(i,t){let e=he[t];if(e===void 0){let n=Ug.get(t);if(n!==void 0)e=he[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Xl(e)}var Fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $u(i){return i.replace(Fg,Og)}function Og(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ju(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Bg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yi?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Oh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mi&&(t="SHADOWMAP_TYPE_VSM"),t}function zg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ps:case ms:t="ENVMAP_TYPE_CUBE";break;case oo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ms:t="ENVMAP_MODE_REFRACTION";break}return t}function kg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case La:t="ENVMAP_BLENDING_MULTIPLY";break;case nu:t="ENVMAP_BLENDING_MIX";break;case iu:t="ENVMAP_BLENDING_ADD";break}return t}function Vg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Hg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Bg(e),l=zg(e),h=Gg(e),u=kg(e),d=Vg(e),f=Ig(e),g=Pg(r),_=s.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fo).join(`
`),p.length>0&&(p+=`
`)):(m=[Ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),p=[Ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?he.tonemapping_pars_fragment:"",e.toneMapping!==Ui?Cg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Ag("linearToOutputTexel",e.outputColorSpace),Rg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fo).join(`
`)),o=Xl(o),o=Yu(o,e),o=Zu(o,e),a=Xl(a),a=Yu(a,e),a=Zu(a,e),o=$u(o),a=$u(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=b+m+o,M=b+p+a,R=Wu(s,s.VERTEX_SHADER,S),E=Wu(s,s.FRAGMENT_SHADER,M);s.attachShader(_,R),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function I(C){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(_)||"",N=s.getShaderInfoLog(R)||"",B=s.getShaderInfoLog(E)||"",z=U.trim(),X=N.trim(),K=B.trim(),W=!0,ot=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,E);else{let Mt=qu(s,R,"vertex"),vt=qu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+Mt+`
`+vt)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(X===""||K==="")&&(ot=!1);ot&&(C.diagnostics={runnable:W,programLog:z,vertexShader:{log:X,prefix:m},fragmentShader:{log:K,prefix:p}})}s.deleteShader(R),s.deleteShader(E),P=new ar(s,_),T=Dg(s,_)}let P;this.getUniforms=function(){return P===void 0&&I(this),P};let T;this.getAttributes=function(){return T===void 0&&I(this),T};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,bg)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=E,this}var Wg=0,ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yl(t),e.set(t,n)),n}},Yl=class{constructor(t){this.id=Wg++,this.code=t,this.usedTimes=0}};function Xg(i,t,e,n,s,r,o){let a=new Fr,c=new ql,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,x,C,U,N){let B=U.fog,z=N.geometry,X=T.isMeshStandardMaterial?U.environment:null,K=(T.isMeshStandardMaterial?e:t).get(T.envMap||X),W=K&&K.mapping===oo?K.image.height:null,ot=g[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let Mt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,vt=Mt!==void 0?Mt.length:0,kt=0;z.morphAttributes.position!==void 0&&(kt=1),z.morphAttributes.normal!==void 0&&(kt=2),z.morphAttributes.color!==void 0&&(kt=3);let qt,le,Kt,it;if(ot){let Me=gi[ot];qt=Me.vertexShader,le=Me.fragmentShader}else qt=T.vertexShader,le=T.fragmentShader,c.update(T),Kt=c.getVertexShaderID(T),it=c.getFragmentShaderID(T);let st=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),Tt=N.isInstancedMesh===!0,Pt=N.isBatchedMesh===!0,Ht=!!T.map,ge=!!T.matcap,D=!!K,G=!!T.aoMap,Y=!!T.lightMap,Z=!!T.bumpMap,J=!!T.normalMap,ut=!!T.displacementMap,at=!!T.emissiveMap,k=!!T.metalnessMap,lt=!!T.roughnessMap,H=T.anisotropy>0,w=T.clearcoat>0,y=T.dispersion>0,F=T.iridescence>0,$=T.sheen>0,rt=T.transmission>0,j=H&&!!T.anisotropyMap,Nt=w&&!!T.clearcoatMap,pt=w&&!!T.clearcoatNormalMap,Ft=w&&!!T.clearcoatRoughnessMap,Ut=F&&!!T.iridescenceMap,mt=F&&!!T.iridescenceThicknessMap,Ct=$&&!!T.sheenColorMap,Jt=$&&!!T.sheenRoughnessMap,Ot=!!T.specularMap,Et=!!T.specularColorMap,oe=!!T.specularIntensityMap,O=rt&&!!T.transmissionMap,yt=rt&&!!T.thicknessMap,bt=!!T.gradientMap,Lt=!!T.alphaMap,gt=T.alphaTest>0,ht=!!T.alphaHash,Gt=!!T.extensions,ne=Ui;T.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ne=i.toneMapping);let Ee={shaderID:ot,shaderType:T.type,shaderName:T.name,vertexShader:qt,fragmentShader:le,defines:T.defines,customVertexShaderID:Kt,customFragmentShaderID:it,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:Pt,batchingColor:Pt&&N._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&N.instanceColor!==null,instancingMorph:Tt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:as,alphaToCoverage:!!T.alphaToCoverage,map:Ht,matcap:ge,envMap:D,envMapMode:D&&K.mapping,envMapCubeUVHeight:W,aoMap:G,lightMap:Y,bumpMap:Z,normalMap:J,displacementMap:d&&ut,emissiveMap:at,normalMapObjectSpace:J&&T.normalMapType===du,normalMapTangentSpace:J&&T.normalMapType===yc,metalnessMap:k,roughnessMap:lt,anisotropy:H,anisotropyMap:j,clearcoat:w,clearcoatMap:Nt,clearcoatNormalMap:pt,clearcoatRoughnessMap:Ft,dispersion:y,iridescence:F,iridescenceMap:Ut,iridescenceThicknessMap:mt,sheen:$,sheenColorMap:Ct,sheenRoughnessMap:Jt,specularMap:Ot,specularColorMap:Et,specularIntensityMap:oe,transmission:rt,transmissionMap:O,thicknessMap:yt,gradientMap:bt,opaque:T.transparent===!1&&T.blending===rs&&T.alphaToCoverage===!1,alphaMap:Lt,alphaTest:gt,alphaHash:ht,combine:T.combine,mapUv:Ht&&_(T.map.channel),aoMapUv:G&&_(T.aoMap.channel),lightMapUv:Y&&_(T.lightMap.channel),bumpMapUv:Z&&_(T.bumpMap.channel),normalMapUv:J&&_(T.normalMap.channel),displacementMapUv:ut&&_(T.displacementMap.channel),emissiveMapUv:at&&_(T.emissiveMap.channel),metalnessMapUv:k&&_(T.metalnessMap.channel),roughnessMapUv:lt&&_(T.roughnessMap.channel),anisotropyMapUv:j&&_(T.anisotropyMap.channel),clearcoatMapUv:Nt&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:pt&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ft&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&_(T.sheenRoughnessMap.channel),specularMapUv:Ot&&_(T.specularMap.channel),specularColorMapUv:Et&&_(T.specularColorMap.channel),specularIntensityMapUv:oe&&_(T.specularIntensityMap.channel),transmissionMapUv:O&&_(T.transmissionMap.channel),thicknessMapUv:yt&&_(T.thicknessMap.channel),alphaMapUv:Lt&&_(T.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(J||H),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(Ht||Lt),fog:!!B,useFog:T.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:N.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:kt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ht&&T.map.isVideoTexture===!0&&xe.getTransfer(T.map.colorSpace)===Ie,decodeVideoTextureEmissive:at&&T.emissiveMap.isVideoTexture===!0&&xe.getTransfer(T.emissiveMap.colorSpace)===Ie,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===de,flipSided:T.side===cn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Gt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&T.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function p(T){let x=[];if(T.shaderID?x.push(T.shaderID):(x.push(T.customVertexShaderID),x.push(T.customFragmentShaderID)),T.defines!==void 0)for(let C in T.defines)x.push(C),x.push(T.defines[C]);return T.isRawShaderMaterial===!1&&(b(x,T),S(x,T),x.push(i.outputColorSpace)),x.push(T.customProgramCacheKey),x.join()}function b(T,x){T.push(x.precision),T.push(x.outputColorSpace),T.push(x.envMapMode),T.push(x.envMapCubeUVHeight),T.push(x.mapUv),T.push(x.alphaMapUv),T.push(x.lightMapUv),T.push(x.aoMapUv),T.push(x.bumpMapUv),T.push(x.normalMapUv),T.push(x.displacementMapUv),T.push(x.emissiveMapUv),T.push(x.metalnessMapUv),T.push(x.roughnessMapUv),T.push(x.anisotropyMapUv),T.push(x.clearcoatMapUv),T.push(x.clearcoatNormalMapUv),T.push(x.clearcoatRoughnessMapUv),T.push(x.iridescenceMapUv),T.push(x.iridescenceThicknessMapUv),T.push(x.sheenColorMapUv),T.push(x.sheenRoughnessMapUv),T.push(x.specularMapUv),T.push(x.specularColorMapUv),T.push(x.specularIntensityMapUv),T.push(x.transmissionMapUv),T.push(x.thicknessMapUv),T.push(x.combine),T.push(x.fogExp2),T.push(x.sizeAttenuation),T.push(x.morphTargetsCount),T.push(x.morphAttributeCount),T.push(x.numDirLights),T.push(x.numPointLights),T.push(x.numSpotLights),T.push(x.numSpotLightMaps),T.push(x.numHemiLights),T.push(x.numRectAreaLights),T.push(x.numDirLightShadows),T.push(x.numPointLightShadows),T.push(x.numSpotLightShadows),T.push(x.numSpotLightShadowsWithMaps),T.push(x.numLightProbes),T.push(x.shadowMapType),T.push(x.toneMapping),T.push(x.numClippingPlanes),T.push(x.numClipIntersection),T.push(x.depthPacking)}function S(T,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),T.push(a.mask)}function M(T){let x=g[T.type],C;if(x){let U=gi[x];C=Tu.clone(U.uniforms)}else C=T.uniforms;return C}function R(T,x){let C;for(let U=0,N=h.length;U<N;U++){let B=h[U];if(B.cacheKey===x){C=B,++C.usedTimes;break}}return C===void 0&&(C=new Hg(i,x,T,r),h.push(C)),C}function E(T){if(--T.usedTimes===0){let x=h.indexOf(T);h[x]=h[h.length-1],h.pop(),T.destroy()}}function I(T){c.remove(T)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:R,releaseProgram:E,releaseShaderCache:I,programs:h,dispose:P}}function qg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Yg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ku(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ju(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||Yg),n.length>1&&n.sort(d||Ku),s.length>1&&s.sort(d||Ku)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Zg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ju,i.set(n,[o])):s>=r.length?(o=new ju,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function $g(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Xt};break;case"SpotLight":e={position:new L,direction:new L,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Jg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Kg=0;function jg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Qg(i){let t=new $g,e=Jg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new Te,o=new Te;function a(l){let h=0,u=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,b=0,S=0,M=0,R=0,E=0,I=0;l.sort(jg);for(let T=0,x=l.length;T<x;T++){let C=l[T],U=C.color,N=C.intensity,B=C.distance,z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=U.r*N,u+=U.g*N,d+=U.b*N;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],N);I++}else if(C.isDirectionalLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,W=e.get(C);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=C.shadow.matrix,b++}n.directional[f]=X,f++}else if(C.isSpotLight){let X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(U).multiplyScalar(N),X.distance=B,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[_]=X;let K=C.shadow;if(C.map&&(n.spotLightMap[R]=C.map,R++,K.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[_]=K.matrix,C.castShadow){let W=e.get(C);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=z,M++}_++}else if(C.isRectAreaLight){let X=t.get(C);X.color.copy(U).multiplyScalar(N),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=X,m++}else if(C.isPointLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let K=C.shadow,W=e.get(C);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,W.shadowCameraNear=K.camera.near,W.shadowCameraFar=K.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=C.shadow.matrix,S++}n.point[g]=X,g++}else if(C.isHemisphereLight){let X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(N),X.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==b||P.numPointShadows!==S||P.numSpotShadows!==M||P.numSpotMaps!==R||P.numLightProbes!==I)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=I,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=b,P.numPointShadows=S,P.numSpotShadows=M,P.numSpotMaps=R,P.numLightProbes=I,n.version=Kg++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let S=l[p];if(S.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(S.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(S.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Qu(i){let t=new Qg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function t_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Qu(i),t.set(s,[a])):r>=o.length?(a=new Qu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var e_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n_=`uniform sampler2D shadow_pass;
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
}`;function i_(i,t,e){let n=new Ks,s=new ft,r=new ft,o=new Re,a=new da({depthPacking:fu}),c=new pa,l={},h=e.maxTextureSize,u={[Ci]:cn,[cn]:Ci,[de]:de},d=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:e_,fragmentShader:n_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ae;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Zt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yi;let p=this.type;this.render=function(E,I,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let T=i.getRenderTarget(),x=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Li),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=p!==mi&&this.type===mi,B=p===mi&&this.type!==mi;for(let z=0,X=E.length;z<X;z++){let K=E[z],W=K.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ot=W.getFrameExtents();if(s.multiply(ot),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,W.mapSize.y=r.y)),W.map===null||N===!0||B===!0){let vt=this.type!==mi?{minFilter:dn,magFilter:dn}:{};W.map!==null&&W.map.dispose(),W.map=new di(s.x,s.y,vt),W.map.texture.name=K.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let Mt=W.getViewportCount();for(let vt=0;vt<Mt;vt++){let kt=W.getViewport(vt);o.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),U.viewport(o),W.updateMatrices(K,vt),n=W.getFrustum(),M(I,P,W.camera,K,this.type)}W.isPointLightShadow!==!0&&this.type===mi&&b(W,P),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(T,x,C)};function b(E,I){let P=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new di(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(I,null,P,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(I,null,P,f,_,null)}function S(E,I,P,T){let x=null,C=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)x=C;else if(x=P.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let U=x.uuid,N=I.uuid,B=l[U];B===void 0&&(B={},l[U]=B);let z=B[N];z===void 0&&(z=x.clone(),B[N]=z,I.addEventListener("dispose",R)),x=z}if(x.visible=I.visible,x.wireframe=I.wireframe,T===mi?x.side=I.shadowSide!==null?I.shadowSide:I.side:x.side=I.shadowSide!==null?I.shadowSide:u[I.side],x.alphaMap=I.alphaMap,x.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,x.map=I.map,x.clipShadows=I.clipShadows,x.clippingPlanes=I.clippingPlanes,x.clipIntersection=I.clipIntersection,x.displacementMap=I.displacementMap,x.displacementScale=I.displacementScale,x.displacementBias=I.displacementBias,x.wireframeLinewidth=I.wireframeLinewidth,x.linewidth=I.linewidth,P.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let U=i.properties.get(x);U.light=P}return x}function M(E,I,P,T,x){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===mi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let N=t.update(E),B=E.material;if(Array.isArray(B)){let z=N.groups;for(let X=0,K=z.length;X<K;X++){let W=z[X],ot=B[W.materialIndex];if(ot&&ot.visible){let Mt=S(E,ot,T,x);E.onBeforeShadow(i,E,I,P,N,Mt,W),i.renderBufferDirect(P,null,N,Mt,E,W),E.onAfterShadow(i,E,I,P,N,Mt,W)}}}else if(B.visible){let z=S(E,B,T,x);E.onBeforeShadow(i,E,I,P,N,z,null),i.renderBufferDirect(P,null,N,z,E,null),E.onAfterShadow(i,E,I,P,N,z,null)}}let U=E.children;for(let N=0,B=U.length;N<B;N++)M(U[N],I,P,T,x)}function R(E){E.target.removeEventListener("dispose",R);for(let P in l){let T=l[P],x=E.target.uuid;x in T&&(T[x].dispose(),delete T[x])}}}var s_={[Ea]:Aa,[Ca]:Pa,[Ra]:Da,[os]:Ia,[Aa]:Ea,[Pa]:Ca,[Da]:Ra,[Ia]:os};function r_(i,t){function e(){let O=!1,yt=new Re,bt=null,Lt=new Re(0,0,0,0);return{setMask:function(gt){bt!==gt&&!O&&(i.colorMask(gt,gt,gt,gt),bt=gt)},setLocked:function(gt){O=gt},setClear:function(gt,ht,Gt,ne,Ee){Ee===!0&&(gt*=ne,ht*=ne,Gt*=ne),yt.set(gt,ht,Gt,ne),Lt.equals(yt)===!1&&(i.clearColor(gt,ht,Gt,ne),Lt.copy(yt))},reset:function(){O=!1,bt=null,Lt.set(-1,0,0,0)}}}function n(){let O=!1,yt=!1,bt=null,Lt=null,gt=null;return{setReversed:function(ht){if(yt!==ht){let Gt=t.get("EXT_clip_control");ht?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),yt=ht;let ne=gt;gt=null,this.setClear(ne)}},getReversed:function(){return yt},setTest:function(ht){ht?st(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(ht){bt!==ht&&!O&&(i.depthMask(ht),bt=ht)},setFunc:function(ht){if(yt&&(ht=s_[ht]),Lt!==ht){switch(ht){case Ea:i.depthFunc(i.NEVER);break;case Aa:i.depthFunc(i.ALWAYS);break;case Ca:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case Ra:i.depthFunc(i.EQUAL);break;case Ia:i.depthFunc(i.GEQUAL);break;case Pa:i.depthFunc(i.GREATER);break;case Da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=ht}},setLocked:function(ht){O=ht},setClear:function(ht){gt!==ht&&(yt&&(ht=1-ht),i.clearDepth(ht),gt=ht)},reset:function(){O=!1,bt=null,Lt=null,gt=null,yt=!1}}}function s(){let O=!1,yt=null,bt=null,Lt=null,gt=null,ht=null,Gt=null,ne=null,Ee=null;return{setTest:function(Me){O||(Me?st(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(Me){yt!==Me&&!O&&(i.stencilMask(Me),yt=Me)},setFunc:function(Me,Jn,Cn){(bt!==Me||Lt!==Jn||gt!==Cn)&&(i.stencilFunc(Me,Jn,Cn),bt=Me,Lt=Jn,gt=Cn)},setOp:function(Me,Jn,Cn){(ht!==Me||Gt!==Jn||ne!==Cn)&&(i.stencilOp(Me,Jn,Cn),ht=Me,Gt=Jn,ne=Cn)},setLocked:function(Me){O=Me},setClear:function(Me){Ee!==Me&&(i.clearStencil(Me),Ee=Me)},reset:function(){O=!1,yt=null,bt=null,Lt=null,gt=null,ht=null,Gt=null,ne=null,Ee=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,S=null,M=null,R=null,E=null,I=new Xt(0,0,0),P=0,T=!1,x=null,C=null,U=null,N=null,B=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,K=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=K>=2);let ot=null,Mt={},vt=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),qt=new Re().fromArray(vt),le=new Re().fromArray(kt);function Kt(O,yt,bt,Lt){let gt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(O,ht),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<bt;Gt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(yt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return ht}let it={};it[i.TEXTURE_2D]=Kt(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=Kt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=Kt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=Kt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(os),Z(!1),J(_l),st(i.CULL_FACE),G(Li);function st(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function St(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Tt(O,yt){return u[O]!==yt?(i.bindFramebuffer(O,yt),u[O]=yt,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=yt),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function Pt(O,yt){let bt=f,Lt=!1;if(O){bt=d.get(yt),bt===void 0&&(bt=[],d.set(yt,bt));let gt=O.textures;if(bt.length!==gt.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Gt=gt.length;ht<Gt;ht++)bt[ht]=i.COLOR_ATTACHMENT0+ht;bt.length=gt.length,Lt=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(bt)}function Ht(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let ge={[Wi]:i.FUNC_ADD,[zh]:i.FUNC_SUBTRACT,[Gh]:i.FUNC_REVERSE_SUBTRACT};ge[kh]=i.MIN,ge[Vh]=i.MAX;let D={[Hh]:i.ZERO,[Wh]:i.ONE,[Xh]:i.SRC_COLOR,[Jo]:i.SRC_ALPHA,[Kh]:i.SRC_ALPHA_SATURATE,[$h]:i.DST_COLOR,[Yh]:i.DST_ALPHA,[qh]:i.ONE_MINUS_SRC_COLOR,[Ko]:i.ONE_MINUS_SRC_ALPHA,[Jh]:i.ONE_MINUS_DST_COLOR,[Zh]:i.ONE_MINUS_DST_ALPHA,[jh]:i.CONSTANT_COLOR,[Qh]:i.ONE_MINUS_CONSTANT_COLOR,[tu]:i.CONSTANT_ALPHA,[eu]:i.ONE_MINUS_CONSTANT_ALPHA};function G(O,yt,bt,Lt,gt,ht,Gt,ne,Ee,Me){if(O===Li){_===!0&&(St(i.BLEND),_=!1);return}if(_===!1&&(st(i.BLEND),_=!0),O!==Bh){if(O!==m||Me!==T){if((p!==Wi||M!==Wi)&&(i.blendEquation(i.FUNC_ADD),p=Wi,M=Wi),Me)switch(O){case rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fs:i.blendFunc(i.ONE,i.ONE);break;case yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,S=null,R=null,E=null,I.set(0,0,0),P=0,m=O,T=Me}return}gt=gt||yt,ht=ht||bt,Gt=Gt||Lt,(yt!==p||gt!==M)&&(i.blendEquationSeparate(ge[yt],ge[gt]),p=yt,M=gt),(bt!==b||Lt!==S||ht!==R||Gt!==E)&&(i.blendFuncSeparate(D[bt],D[Lt],D[ht],D[Gt]),b=bt,S=Lt,R=ht,E=Gt),(ne.equals(I)===!1||Ee!==P)&&(i.blendColor(ne.r,ne.g,ne.b,Ee),I.copy(ne),P=Ee),m=O,T=!1}function Y(O,yt){O.side===de?St(i.CULL_FACE):st(i.CULL_FACE);let bt=O.side===cn;yt&&(bt=!bt),Z(bt),O.blending===rs&&O.transparent===!1?G(Li):G(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Lt=O.stencilWrite;a.setTest(Lt),Lt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),at(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(O){x!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),x=O)}function J(O){O!==Nh?(st(i.CULL_FACE),O!==C&&(O===_l?i.cullFace(i.BACK):O===Fh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),C=O}function ut(O){O!==U&&(X&&i.lineWidth(O),U=O)}function at(O,yt,bt){O?(st(i.POLYGON_OFFSET_FILL),(N!==yt||B!==bt)&&(i.polygonOffset(yt,bt),N=yt,B=bt)):St(i.POLYGON_OFFSET_FILL)}function k(O){O?st(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function lt(O){O===void 0&&(O=i.TEXTURE0+z-1),ot!==O&&(i.activeTexture(O),ot=O)}function H(O,yt,bt){bt===void 0&&(ot===null?bt=i.TEXTURE0+z-1:bt=ot);let Lt=Mt[bt];Lt===void 0&&(Lt={type:void 0,texture:void 0},Mt[bt]=Lt),(Lt.type!==O||Lt.texture!==yt)&&(ot!==bt&&(i.activeTexture(bt),ot=bt),i.bindTexture(O,yt||it[O]),Lt.type=O,Lt.texture=yt)}function w(){let O=Mt[ot];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pt(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ft(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ut(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function mt(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(O){qt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),qt.copy(O))}function Jt(O){le.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),le.copy(O))}function Ot(O,yt){let bt=l.get(yt);bt===void 0&&(bt=new WeakMap,l.set(yt,bt));let Lt=bt.get(O);Lt===void 0&&(Lt=i.getUniformBlockIndex(yt,O.name),bt.set(O,Lt))}function Et(O,yt){let Lt=l.get(yt).get(O);c.get(yt)!==Lt&&(i.uniformBlockBinding(yt,Lt,O.__bindingPointIndex),c.set(yt,Lt))}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ot=null,Mt={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,S=null,M=null,R=null,E=null,I=new Xt(0,0,0),P=0,T=!1,x=null,C=null,U=null,N=null,B=null,qt.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:St,bindFramebuffer:Tt,drawBuffers:Pt,useProgram:Ht,setBlending:G,setMaterial:Y,setFlipSided:Z,setCullFace:J,setLineWidth:ut,setPolygonOffset:at,setScissorTest:k,activeTexture:lt,bindTexture:H,unbindTexture:w,compressedTexImage2D:y,compressedTexImage3D:F,texImage2D:Ut,texImage3D:mt,updateUBOMapping:Ot,uniformBlockBinding:Et,texStorage2D:pt,texStorage3D:Ft,texSubImage2D:$,texSubImage3D:rt,compressedTexSubImage2D:j,compressedTexSubImage3D:Nt,scissor:Ct,viewport:Jt,reset:oe}}function o_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ft,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,y){return f?new OffscreenCanvas(w,y):Lr("canvas")}function _(w,y,F){let $=1,rt=H(w);if((rt.width>F||rt.height>F)&&($=F/Math.max(rt.width,rt.height)),$<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let j=Math.floor($*rt.width),Nt=Math.floor($*rt.height);u===void 0&&(u=g(j,Nt));let pt=y?g(j,Nt):u;return pt.width=j,pt.height=Nt,pt.getContext("2d").drawImage(w,0,0,j,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+j+"x"+Nt+")."),pt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function b(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(w,y,F,$,rt=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let j=y;if(y===i.RED&&(F===i.FLOAT&&(j=i.R32F),F===i.HALF_FLOAT&&(j=i.R16F),F===i.UNSIGNED_BYTE&&(j=i.R8)),y===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(j=i.R8UI),F===i.UNSIGNED_SHORT&&(j=i.R16UI),F===i.UNSIGNED_INT&&(j=i.R32UI),F===i.BYTE&&(j=i.R8I),F===i.SHORT&&(j=i.R16I),F===i.INT&&(j=i.R32I)),y===i.RG&&(F===i.FLOAT&&(j=i.RG32F),F===i.HALF_FLOAT&&(j=i.RG16F),F===i.UNSIGNED_BYTE&&(j=i.RG8)),y===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(j=i.RG8UI),F===i.UNSIGNED_SHORT&&(j=i.RG16UI),F===i.UNSIGNED_INT&&(j=i.RG32UI),F===i.BYTE&&(j=i.RG8I),F===i.SHORT&&(j=i.RG16I),F===i.INT&&(j=i.RG32I)),y===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(j=i.RGB8UI),F===i.UNSIGNED_SHORT&&(j=i.RGB16UI),F===i.UNSIGNED_INT&&(j=i.RGB32UI),F===i.BYTE&&(j=i.RGB8I),F===i.SHORT&&(j=i.RGB16I),F===i.INT&&(j=i.RGB32I)),y===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),F===i.UNSIGNED_INT&&(j=i.RGBA32UI),F===i.BYTE&&(j=i.RGBA8I),F===i.SHORT&&(j=i.RGBA16I),F===i.INT&&(j=i.RGBA32I)),y===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),y===i.RGBA){let Nt=rt?Pr:xe.getTransfer($);F===i.FLOAT&&(j=i.RGBA32F),F===i.HALF_FLOAT&&(j=i.RGBA16F),F===i.UNSIGNED_BYTE&&(j=Nt===Ie?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function M(w,y){let F;return w?y===null||y===$i||y===ir?F=i.DEPTH24_STENCIL8:y===ai?F=i.DEPTH32F_STENCIL8:y===er&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===$i||y===ir?F=i.DEPTH_COMPONENT24:y===ai?F=i.DEPTH_COMPONENT32F:y===er&&(F=i.DEPTH_COMPONENT16),F}function R(w,y){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==dn&&w.minFilter!==ni?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function E(w){let y=w.target;y.removeEventListener("dispose",E),P(y),y.isVideoTexture&&h.delete(y)}function I(w){let y=w.target;y.removeEventListener("dispose",I),x(y)}function P(w){let y=n.get(w);if(y.__webglInit===void 0)return;let F=w.source,$=d.get(F);if($){let rt=$[y.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&T(w),Object.keys($).length===0&&d.delete(F)}n.remove(w)}function T(w){let y=n.get(w);i.deleteTexture(y.__webglTexture);let F=w.source,$=d.get(F);delete $[y.__cacheKey],o.memory.textures--}function x(w){let y=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(y.__webglFramebuffer[$]))for(let rt=0;rt<y.__webglFramebuffer[$].length;rt++)i.deleteFramebuffer(y.__webglFramebuffer[$][rt]);else i.deleteFramebuffer(y.__webglFramebuffer[$]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[$])}else{if(Array.isArray(y.__webglFramebuffer))for(let $=0;$<y.__webglFramebuffer.length;$++)i.deleteFramebuffer(y.__webglFramebuffer[$]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let $=0;$<y.__webglColorRenderbuffer.length;$++)y.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[$]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let F=w.textures;for(let $=0,rt=F.length;$<rt;$++){let j=n.get(F[$]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(F[$])}n.remove(w)}let C=0;function U(){C=0}function N(){let w=C;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),C+=1,w}function B(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function z(w,y){let F=n.get(w);if(w.isVideoTexture&&k(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&F.__version!==w.version){let $=w.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(F,w,y);return}}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+y)}function X(w,y){let F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){it(F,w,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+y)}function K(w,y){let F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){it(F,w,y);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+y)}function W(w,y){let F=n.get(w);if(w.version>0&&F.__version!==w.version){st(F,w,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+y)}let ot={[Je]:i.REPEAT,[Hi]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},Mt={[dn]:i.NEAREST,[hu]:i.NEAREST_MIPMAP_NEAREST,[ao]:i.NEAREST_MIPMAP_LINEAR,[ni]:i.LINEAR,[Fa]:i.LINEAR_MIPMAP_NEAREST,[Zi]:i.LINEAR_MIPMAP_LINEAR},vt={[pu]:i.NEVER,[vu]:i.ALWAYS,[mu]:i.LESS,[Cl]:i.LEQUAL,[gu]:i.EQUAL,[xu]:i.GEQUAL,[_u]:i.GREATER,[yu]:i.NOTEQUAL};function kt(w,y){if(y.type===ai&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===ni||y.magFilter===Fa||y.magFilter===ao||y.magFilter===Zi||y.minFilter===ni||y.minFilter===Fa||y.minFilter===ao||y.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ot[y.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ot[y.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ot[y.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Mt[y.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Mt[y.minFilter]),y.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,vt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===dn||y.minFilter!==ao&&y.minFilter!==Zi||y.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function qt(w,y){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",E));let $=y.source,rt=d.get($);rt===void 0&&(rt={},d.set($,rt));let j=B(y);if(j!==w.__cacheKey){rt[j]===void 0&&(rt[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),rt[j].usedTimes++;let Nt=rt[w.__cacheKey];Nt!==void 0&&(rt[w.__cacheKey].usedTimes--,Nt.usedTimes===0&&T(y)),w.__cacheKey=j,w.__webglTexture=rt[j].texture}return F}function le(w,y,F){return Math.floor(Math.floor(w/F)/y)}function Kt(w,y,F,$){let j=w.updateRanges;if(j.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,F,$,y.data);else{j.sort((mt,Ct)=>mt.start-Ct.start);let Nt=0;for(let mt=1;mt<j.length;mt++){let Ct=j[Nt],Jt=j[mt],Ot=Ct.start+Ct.count,Et=le(Jt.start,y.width,4),oe=le(Ct.start,y.width,4);Jt.start<=Ot+1&&Et===oe&&le(Jt.start+Jt.count-1,y.width,4)===Et?Ct.count=Math.max(Ct.count,Jt.start+Jt.count-Ct.start):(++Nt,j[Nt]=Jt)}j.length=Nt+1;let pt=i.getParameter(i.UNPACK_ROW_LENGTH),Ft=i.getParameter(i.UNPACK_SKIP_PIXELS),Ut=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let mt=0,Ct=j.length;mt<Ct;mt++){let Jt=j[mt],Ot=Math.floor(Jt.start/4),Et=Math.ceil(Jt.count/4),oe=Ot%y.width,O=Math.floor(Ot/y.width),yt=Et,bt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,oe,O,yt,bt,F,$,y.data)}w.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ut)}}function it(w,y,F){let $=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&($=i.TEXTURE_3D);let rt=qt(w,y),j=y.source;e.bindTexture($,w.__webglTexture,i.TEXTURE0+F);let Nt=n.get(j);if(j.version!==Nt.__version||rt===!0){e.activeTexture(i.TEXTURE0+F);let pt=xe.getPrimaries(xe.workingColorSpace),Ft=y.colorSpace===Bn?null:xe.getPrimaries(y.colorSpace),Ut=y.colorSpace===Bn||pt===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let mt=_(y.image,!1,s.maxTextureSize);mt=lt(y,mt);let Ct=r.convert(y.format,y.colorSpace),Jt=r.convert(y.type),Ot=S(y.internalFormat,Ct,Jt,y.colorSpace,y.isVideoTexture);kt($,y);let Et,oe=y.mipmaps,O=y.isVideoTexture!==!0,yt=Nt.__version===void 0||rt===!0,bt=j.dataReady,Lt=R(y,mt);if(y.isDepthTexture)Ot=M(y.format===sr,y.type),yt&&(O?e.texStorage2D(i.TEXTURE_2D,1,Ot,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,Ot,mt.width,mt.height,0,Ct,Jt,null));else if(y.isDataTexture)if(oe.length>0){O&&yt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ot,oe[0].width,oe[0].height);for(let gt=0,ht=oe.length;gt<ht;gt++)Et=oe[gt],O?bt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Et.width,Et.height,Ct,Jt,Et.data):e.texImage2D(i.TEXTURE_2D,gt,Ot,Et.width,Et.height,0,Ct,Jt,Et.data);y.generateMipmaps=!1}else O?(yt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ot,mt.width,mt.height),bt&&Kt(y,mt,Ct,Jt)):e.texImage2D(i.TEXTURE_2D,0,Ot,mt.width,mt.height,0,Ct,Jt,mt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){O&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Ot,oe[0].width,oe[0].height,mt.depth);for(let gt=0,ht=oe.length;gt<ht;gt++)if(Et=oe[gt],y.format!==qn)if(Ct!==null)if(O){if(bt)if(y.layerUpdates.size>0){let Gt=Nl(Et.width,Et.height,y.format,y.type);for(let ne of y.layerUpdates){let Ee=Et.data.subarray(ne*Gt/Et.data.BYTES_PER_ELEMENT,(ne+1)*Gt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,ne,Et.width,Et.height,1,Ct,Ee)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,Et.width,Et.height,mt.depth,Ct,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,Ot,Et.width,Et.height,mt.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,Et.width,Et.height,mt.depth,Ct,Jt,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,Ot,Et.width,Et.height,mt.depth,0,Ct,Jt,Et.data)}else{O&&yt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ot,oe[0].width,oe[0].height);for(let gt=0,ht=oe.length;gt<ht;gt++)Et=oe[gt],y.format!==qn?Ct!==null?O?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,Et.width,Et.height,Ct,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,Ot,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?bt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Et.width,Et.height,Ct,Jt,Et.data):e.texImage2D(i.TEXTURE_2D,gt,Ot,Et.width,Et.height,0,Ct,Jt,Et.data)}else if(y.isDataArrayTexture)if(O){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Ot,mt.width,mt.height,mt.depth),bt)if(y.layerUpdates.size>0){let gt=Nl(mt.width,mt.height,y.format,y.type);for(let ht of y.layerUpdates){let Gt=mt.data.subarray(ht*gt/mt.data.BYTES_PER_ELEMENT,(ht+1)*gt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,mt.width,mt.height,1,Ct,Jt,Gt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Ct,Jt,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,mt.width,mt.height,mt.depth,0,Ct,Jt,mt.data);else if(y.isData3DTexture)O?(yt&&e.texStorage3D(i.TEXTURE_3D,Lt,Ot,mt.width,mt.height,mt.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Ct,Jt,mt.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,mt.width,mt.height,mt.depth,0,Ct,Jt,mt.data);else if(y.isFramebufferTexture){if(yt)if(O)e.texStorage2D(i.TEXTURE_2D,Lt,Ot,mt.width,mt.height);else{let gt=mt.width,ht=mt.height;for(let Gt=0;Gt<Lt;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,Ot,gt,ht,0,Ct,Jt,null),gt>>=1,ht>>=1}}else if(oe.length>0){if(O&&yt){let gt=H(oe[0]);e.texStorage2D(i.TEXTURE_2D,Lt,Ot,gt.width,gt.height)}for(let gt=0,ht=oe.length;gt<ht;gt++)Et=oe[gt],O?bt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Ct,Jt,Et):e.texImage2D(i.TEXTURE_2D,gt,Ot,Ct,Jt,Et);y.generateMipmaps=!1}else if(O){if(yt){let gt=H(mt);e.texStorage2D(i.TEXTURE_2D,Lt,Ot,gt.width,gt.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Jt,mt)}else e.texImage2D(i.TEXTURE_2D,0,Ot,Ct,Jt,mt);m(y)&&p($),Nt.__version=j.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function st(w,y,F){if(y.image.length!==6)return;let $=qt(w,y),rt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+F);let j=n.get(rt);if(rt.version!==j.__version||$===!0){e.activeTexture(i.TEXTURE0+F);let Nt=xe.getPrimaries(xe.workingColorSpace),pt=y.colorSpace===Bn?null:xe.getPrimaries(y.colorSpace),Ft=y.colorSpace===Bn||Nt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let Ut=y.isCompressedTexture||y.image[0].isCompressedTexture,mt=y.image[0]&&y.image[0].isDataTexture,Ct=[];for(let ht=0;ht<6;ht++)!Ut&&!mt?Ct[ht]=_(y.image[ht],!0,s.maxCubemapSize):Ct[ht]=mt?y.image[ht].image:y.image[ht],Ct[ht]=lt(y,Ct[ht]);let Jt=Ct[0],Ot=r.convert(y.format,y.colorSpace),Et=r.convert(y.type),oe=S(y.internalFormat,Ot,Et,y.colorSpace),O=y.isVideoTexture!==!0,yt=j.__version===void 0||$===!0,bt=rt.dataReady,Lt=R(y,Jt);kt(i.TEXTURE_CUBE_MAP,y);let gt;if(Ut){O&&yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,oe,Jt.width,Jt.height);for(let ht=0;ht<6;ht++){gt=Ct[ht].mipmaps;for(let Gt=0;Gt<gt.length;Gt++){let ne=gt[Gt];y.format!==qn?Ot!==null?O?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Gt,0,0,ne.width,ne.height,Ot,ne.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Gt,oe,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Gt,0,0,ne.width,ne.height,Ot,Et,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Gt,oe,ne.width,ne.height,0,Ot,Et,ne.data)}}}else{if(gt=y.mipmaps,O&&yt){gt.length>0&&Lt++;let ht=H(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,oe,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(mt){O?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Ct[ht].width,Ct[ht].height,Ot,Et,Ct[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,oe,Ct[ht].width,Ct[ht].height,0,Ot,Et,Ct[ht].data);for(let Gt=0;Gt<gt.length;Gt++){let Ee=gt[Gt].image[ht].image;O?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Gt+1,0,0,Ee.width,Ee.height,Ot,Et,Ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Gt+1,oe,Ee.width,Ee.height,0,Ot,Et,Ee.data)}}else{O?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Ot,Et,Ct[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,oe,Ot,Et,Ct[ht]);for(let Gt=0;Gt<gt.length;Gt++){let ne=gt[Gt];O?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Gt+1,0,0,Ot,Et,ne.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Gt+1,oe,Ot,Et,ne.image[ht])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),j.__version=rt.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function St(w,y,F,$,rt,j){let Nt=r.convert(F.format,F.colorSpace),pt=r.convert(F.type),Ft=S(F.internalFormat,Nt,pt,F.colorSpace),Ut=n.get(y),mt=n.get(F);if(mt.__renderTarget=y,!Ut.__hasExternalTextures){let Ct=Math.max(1,y.width>>j),Jt=Math.max(1,y.height>>j);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,j,Ft,Ct,Jt,y.depth,0,Nt,pt,null):e.texImage2D(rt,j,Ft,Ct,Jt,0,Nt,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),at(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,rt,mt.__webglTexture,0,ut(y)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,rt,mt.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(w,y,F){if(i.bindRenderbuffer(i.RENDERBUFFER,w),y.depthBuffer){let $=y.depthTexture,rt=$&&$.isDepthTexture?$.type:null,j=M(y.stencilBuffer,rt),Nt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=ut(y);at(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,j,y.width,y.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,j,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,j,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,w)}else{let $=y.textures;for(let rt=0;rt<$.length;rt++){let j=$[rt],Nt=r.convert(j.format,j.colorSpace),pt=r.convert(j.type),Ft=S(j.internalFormat,Nt,pt,j.colorSpace),Ut=ut(y);F&&at(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,Ft,y.width,y.height):at(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut,Ft,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ft,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(y.depthTexture);$.__renderTarget=y,(!$.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),z(y.depthTexture,0);let rt=$.__webglTexture,j=ut(y);if(y.depthTexture.format===Xs)at(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(y.depthTexture.format===sr)at(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Ht(w){let y=n.get(w),F=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){let $=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),$){let rt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,$.removeEventListener("dispose",rt)};$.addEventListener("dispose",rt),y.__depthDisposeCallback=rt}y.__boundDepthTexture=$}if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let $=w.texture.mipmaps;$&&$.length>0?Pt(y.__webglFramebuffer[0],w):Pt(y.__webglFramebuffer,w)}else if(F){y.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[$]),y.__webglDepthbuffer[$]===void 0)y.__webglDepthbuffer[$]=i.createRenderbuffer(),Tt(y.__webglDepthbuffer[$],w,!1);else{let rt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,j)}}else{let $=w.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Tt(y.__webglDepthbuffer,w,!1);else{let rt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,j)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(w,y,F){let $=n.get(w);y!==void 0&&St($.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Ht(w)}function D(w){let y=w.texture,F=n.get(w),$=n.get(y);w.addEventListener("dispose",I);let rt=w.textures,j=w.isWebGLCubeRenderTarget===!0,Nt=rt.length>1;if(Nt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=y.version,o.memory.textures++),j){F.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer[pt]=[];for(let Ft=0;Ft<y.mipmaps.length;Ft++)F.__webglFramebuffer[pt][Ft]=i.createFramebuffer()}else F.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer=[];for(let pt=0;pt<y.mipmaps.length;pt++)F.__webglFramebuffer[pt]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let pt=0,Ft=rt.length;pt<Ft;pt++){let Ut=n.get(rt[pt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&at(w)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let pt=0;pt<rt.length;pt++){let Ft=rt[pt];F.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[pt]);let Ut=r.convert(Ft.format,Ft.colorSpace),mt=r.convert(Ft.type),Ct=S(Ft.internalFormat,Ut,mt,Ft.colorSpace,w.isXRRenderTarget===!0),Jt=ut(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Ct,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,F.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Tt(F.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),kt(i.TEXTURE_CUBE_MAP,y);for(let pt=0;pt<6;pt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ft=0;Ft<y.mipmaps.length;Ft++)St(F.__webglFramebuffer[pt][Ft],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ft);else St(F.__webglFramebuffer[pt],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let pt=0,Ft=rt.length;pt<Ft;pt++){let Ut=rt[pt],mt=n.get(Ut),Ct=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Ct=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,mt.__webglTexture),kt(Ct,Ut),St(F.__webglFramebuffer,w,Ut,i.COLOR_ATTACHMENT0+pt,Ct,0),m(Ut)&&p(Ct)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(pt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,$.__webglTexture),kt(pt,y),y.mipmaps&&y.mipmaps.length>0)for(let Ft=0;Ft<y.mipmaps.length;Ft++)St(F.__webglFramebuffer[Ft],w,y,i.COLOR_ATTACHMENT0,pt,Ft);else St(F.__webglFramebuffer,w,y,i.COLOR_ATTACHMENT0,pt,0);m(y)&&p(pt),e.unbindTexture()}w.depthBuffer&&Ht(w)}function G(w){let y=w.textures;for(let F=0,$=y.length;F<$;F++){let rt=y[F];if(m(rt)){let j=b(w),Nt=n.get(rt).__webglTexture;e.bindTexture(j,Nt),p(j),e.unbindTexture()}}}let Y=[],Z=[];function J(w){if(w.samples>0){if(at(w)===!1){let y=w.textures,F=w.width,$=w.height,rt=i.COLOR_BUFFER_BIT,j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(w),pt=y.length>1;if(pt)for(let Ut=0;Ut<y.length;Ut++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);let Ft=w.texture.mipmaps;Ft&&Ft.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Ut=0;Ut<y.length;Ut++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ut]);let mt=n.get(y[Ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,mt,0)}i.blitFramebuffer(0,0,F,$,0,0,F,$,rt,i.NEAREST),c===!0&&(Y.length=0,Z.length=0,Y.push(i.COLOR_ATTACHMENT0+Ut),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Y.push(j),Z.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Y))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let Ut=0;Ut<y.length;Ut++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ut]);let mt=n.get(y[Ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ut(w){return Math.min(s.maxSamples,w.samples)}function at(w){let y=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function k(w){let y=o.render.frame;h.get(w)!==y&&(h.set(w,y),w.update())}function lt(w,y){let F=w.colorSpace,$=w.format,rt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==as&&F!==Bn&&(xe.getTransfer(F)===Ie?($!==qn||rt!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),y}function H(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=z,this.setTexture2DArray=X,this.setTexture3D=K,this.setTextureCube=W,this.rebindTextures=ge,this.setupRenderTarget=D,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=St,this.useMultisampledRTT=at}function a_(i,t){function e(n,s=Bn){let r,o=xe.getTransfer(s);if(n===oi)return i.UNSIGNED_BYTE;if(n===Ba)return i.UNSIGNED_SHORT_4_4_4_4;if(n===za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ml)return i.BYTE;if(n===Sl)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===Oa)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===nr)return i.HALF_FLOAT;if(n===wl)return i.ALPHA;if(n===El)return i.RGB;if(n===qn)return i.RGBA;if(n===Xs)return i.DEPTH_COMPONENT;if(n===sr)return i.DEPTH_STENCIL;if(n===Ga)return i.RED;if(n===ka)return i.RED_INTEGER;if(n===Al)return i.RG;if(n===Va)return i.RG_INTEGER;if(n===Ha)return i.RGBA_INTEGER;if(n===co||n===lo||n===ho||n===uo)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wa||n===Xa||n===qa||n===Ya)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Za||n===$a||n===Ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Za||n===$a)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ja)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ka||n===ja||n===Qa||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ka)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ja)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qa)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ec)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ic)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ac)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uc||n===fc||n===dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===uc)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pc||n===mc||n===gc||n===_c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var c_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l_=`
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

}`,Zl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ii({vertexShader:c_,fragmentShader:l_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$l=class extends Ri{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Zl,p={},b=e.getContextAttributes(),S=null,M=null,R=[],E=[],I=new ft,P=null,T=new Ve;T.viewport=new Re;let x=new Ve;x.viewport=new Re;let C=[T,x],U=new wa,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let st=R[it];return st===void 0&&(st=new Zs,R[it]=st),st.getTargetRaySpace()},this.getControllerGrip=function(it){let st=R[it];return st===void 0&&(st=new Zs,R[it]=st),st.getGripSpace()},this.getHand=function(it){let st=R[it];return st===void 0&&(st=new Zs,R[it]=st),st.getHandSpace()};function z(it){let st=E.indexOf(it.inputSource);if(st===-1)return;let St=R[st];St!==void 0&&(St.update(it.inputSource,it.frame,l||o),St.dispatchEvent({type:it.type,data:it.inputSource}))}function X(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",K);for(let it=0;it<R.length;it++){let st=E[it];st!==null&&(E[it]=null,R[it].disconnect(st))}N=null,B=null,m.reset();for(let it in p)delete p[it];t.setRenderTarget(S),f=null,d=null,u=null,s=null,M=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(it){l=it},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",K),b.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(I),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Tt=null,Pt=null;b.depth&&(Pt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=b.stencil?sr:Xs,Tt=b.stencil?ir:$i);let Ht={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ht),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new di(d.textureWidth,d.textureHeight,{format:qn,type:oi,depthTexture:new Hr(d.textureWidth,d.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let St={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new di(f.framebufferWidth,f.framebufferHeight,{format:qn,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(it){for(let st=0;st<it.removed.length;st++){let St=it.removed[st],Tt=E.indexOf(St);Tt>=0&&(E[Tt]=null,R[Tt].disconnect(St))}for(let st=0;st<it.added.length;st++){let St=it.added[st],Tt=E.indexOf(St);if(Tt===-1){for(let Ht=0;Ht<R.length;Ht++)if(Ht>=E.length){E.push(St),Tt=Ht;break}else if(E[Ht]===null){E[Ht]=St,Tt=Ht;break}if(Tt===-1)break}let Pt=R[Tt];Pt&&Pt.connect(St)}}let W=new L,ot=new L;function Mt(it,st,St){W.setFromMatrixPosition(st.matrixWorld),ot.setFromMatrixPosition(St.matrixWorld);let Tt=W.distanceTo(ot),Pt=st.projectionMatrix.elements,Ht=St.projectionMatrix.elements,ge=Pt[14]/(Pt[10]-1),D=Pt[14]/(Pt[10]+1),G=(Pt[9]+1)/Pt[5],Y=(Pt[9]-1)/Pt[5],Z=(Pt[8]-1)/Pt[0],J=(Ht[8]+1)/Ht[0],ut=ge*Z,at=ge*J,k=Tt/(-Z+J),lt=k*-Z;if(st.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(lt),it.translateZ(k),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),Pt[10]===-1)it.projectionMatrix.copy(st.projectionMatrix),it.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let H=ge+k,w=D+k,y=ut-lt,F=at+(Tt-lt),$=G*D/w*H,rt=Y*D/w*H;it.projectionMatrix.makePerspective(y,F,$,rt,H,w),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function vt(it,st){st===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(st.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let st=it.near,St=it.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(St=m.depthFar)),U.near=x.near=T.near=st,U.far=x.far=T.far=St,(N!==U.near||B!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),N=U.near,B=U.far),U.layers.mask=it.layers.mask|6,T.layers.mask=U.layers.mask&3,x.layers.mask=U.layers.mask&5;let Tt=it.parent,Pt=U.cameras;vt(U,Tt);for(let Ht=0;Ht<Pt.length;Ht++)vt(Pt[Ht],Tt);Pt.length===2?Mt(U,T,x):U.projectionMatrix.copy(T.projectionMatrix),kt(it,U,Tt)};function kt(it,st,St){St===null?it.matrix.copy(st.matrixWorld):(it.matrix.copy(St.matrixWorld),it.matrix.invert(),it.matrix.multiply(st.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(st.projectionMatrix),it.projectionMatrixInverse.copy(st.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=ea*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(it){c=it,d!==null&&(d.fixedFoveation=it),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=it)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(it){return p[it]};let qt=null;function le(it,st){if(h=st.getViewerPose(l||o),g=st,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Tt=!1;St.length!==U.cameras.length&&(U.cameras.length=0,Tt=!0);for(let D=0;D<St.length;D++){let G=St[D],Y=null;if(f!==null)Y=f.getViewport(G);else{let J=u.getViewSubImage(d,G);Y=J.viewport,D===0&&(t.setRenderTargetTextures(M,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(M))}let Z=C[D];Z===void 0&&(Z=new Ve,Z.layers.enable(D),Z.viewport=new Re,C[D]=Z),Z.matrix.fromArray(G.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(G.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Y.x,Y.y,Y.width,Y.height),D===0&&(U.matrix.copy(Z.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Tt===!0&&U.cameras.push(Z)}let Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let D=u.getDepthInformation(St[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(Pt&&Pt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let D=0;D<St.length;D++){let G=St[D].camera;if(G){let Y=p[G];Y||(Y=new Wr,p[G]=Y);let Z=u.getCameraImage(G);Y.sourceTexture=Z}}}}for(let St=0;St<R.length;St++){let Tt=E[St],Pt=R[St];Tt!==null&&Pt!==void 0&&Pt.update(Tt,st,l||o)}qt&&qt(it,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let Kt=new tf;Kt.setAnimationLoop(le),this.setAnimationLoop=function(it){qt=it},this.dispose=function(){}}},ys=new Tn,h_=new Te;function u_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Pl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,S,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),S=b.envMap,M=b.envMapRotation;S&&(m.envMap.value=S,ys.copy(M),ys.x*=-1,ys.y*=-1,ys.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),m.envMapRotation.value.setFromMatrix4(h_.makeRotationFromEuler(ys)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,S){let M=S.program;n.uniformBlockBinding(b,M)}function l(b,S){let M=s[b.id];M===void 0&&(g(b),M=h(b),s[b.id]=M,b.addEventListener("dispose",m));let R=S.program;n.updateUBOMapping(b,R);let E=t.render.frame;r[b.id]!==E&&(d(b),r[b.id]=E)}function h(b){let S=u();b.__bindingPointIndex=S;let M=i.createBuffer(),R=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,R,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let S=s[b.id],M=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,I=M.length;E<I;E++){let P=Array.isArray(M[E])?M[E]:[M[E]];for(let T=0,x=P.length;T<x;T++){let C=P[T];if(f(C,E,T,R)===!0){let U=C.__offset,N=Array.isArray(C.value)?C.value:[C.value],B=0;for(let z=0;z<N.length;z++){let X=N[z],K=_(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,U+B,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,B),B+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,S,M,R){let E=b.value,I=S+"_"+M;if(R[I]===void 0)return typeof E=="number"||typeof E=="boolean"?R[I]=E:R[I]=E.clone(),!0;{let P=R[I];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return R[I]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(b){let S=b.uniforms,M=0,R=16;for(let I=0,P=S.length;I<P;I++){let T=Array.isArray(S[I])?S[I]:[S[I]];for(let x=0,C=T.length;x<C;x++){let U=T[x],N=Array.isArray(U.value)?U.value:[U.value];for(let B=0,z=N.length;B<z;B++){let X=N[B],K=_(X),W=M%R,ot=W%K.boundary,Mt=W+ot;M+=ot,Mt!==0&&R-Mt<K.storage&&(M+=R-Mt),U.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=K.storage}}}let E=M%R;return E>0&&(M+=R-E),b.__size=M,b.__cache={},this}function _(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function m(b){let S=b.target;S.removeEventListener("dispose",m);let M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Ms=class{constructor(t={}){let{canvas:e=Mu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,b=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,R=!1;this._outputColorSpace=nn;let E=0,I=0,P=null,T=-1,x=null,C=new Re,U=new Re,N=null,B=new Xt(0),z=0,X=e.width,K=e.height,W=1,ot=null,Mt=null,vt=new Re(0,0,X,K),kt=new Re(0,0,X,K),qt=!1,le=new Ks,Kt=!1,it=!1,st=new Te,St=new L,Tt=new Re,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function ge(){return P===null?W:1}let D=n;function G(A,V){return e.getContext(A,V)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),D===null){let V="webgl2";if(D=G(V,A),D===null)throw G(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Y,Z,J,ut,at,k,lt,H,w,y,F,$,rt,j,Nt,pt,Ft,Ut,mt,Ct,Jt,Ot,Et,oe;function O(){Y=new I0(D),Y.init(),Ot=new a_(D,Y),Z=new b0(D,Y,t,Ot),J=new r_(D,Y),Z.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),ut=new L0(D),at=new qg,k=new o_(D,Y,J,at,Z,Ot,ut),lt=new w0(M),H=new R0(M),w=new zd(D),Et=new M0(D,w),y=new P0(D,w,ut,Et),F=new N0(D,y,w,ut),mt=new U0(D,Z,k),pt=new T0(at),$=new Xg(M,lt,H,Y,Z,Et,pt),rt=new u_(M,at),j=new Zg,Nt=new t_(Y),Ut=new v0(M,lt,H,J,F,f,c),Ft=new i_(M,F,Z),oe=new f_(D,ut,Z,J),Ct=new S0(D,Y,ut),Jt=new D0(D,Y,ut),ut.programs=$.programs,M.capabilities=Z,M.extensions=Y,M.properties=at,M.renderLists=j,M.shadowMap=Ft,M.state=J,M.info=ut}O();let yt=new $l(M,D);this.xr=yt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=Y.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Y.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize(X,K,!1))},this.getSize=function(A){return A.set(X,K)},this.setSize=function(A,V,tt=!0){if(yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=A,K=V,e.width=Math.floor(A*W),e.height=Math.floor(V*W),tt===!0&&(e.style.width=A+"px",e.style.height=V+"px"),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(X*W,K*W).floor()},this.setDrawingBufferSize=function(A,V,tt){X=A,K=V,W=tt,e.width=Math.floor(A*tt),e.height=Math.floor(V*tt),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(vt)},this.setViewport=function(A,V,tt,et){A.isVector4?vt.set(A.x,A.y,A.z,A.w):vt.set(A,V,tt,et),J.viewport(C.copy(vt).multiplyScalar(W).round())},this.getScissor=function(A){return A.copy(kt)},this.setScissor=function(A,V,tt,et){A.isVector4?kt.set(A.x,A.y,A.z,A.w):kt.set(A,V,tt,et),J.scissor(U.copy(kt).multiplyScalar(W).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(A){J.setScissorTest(qt=A)},this.setOpaqueSort=function(A){ot=A},this.setTransparentSort=function(A){Mt=A},this.getClearColor=function(A){return A.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,tt=!0){let et=0;if(A){let q=!1;if(P!==null){let xt=P.texture.format;q=xt===Ha||xt===Va||xt===ka}if(q){let xt=P.texture.type,Dt=xt===oi||xt===$i||xt===er||xt===ir||xt===Ba||xt===za,Vt=Ut.getClearColor(),Bt=Ut.getClearAlpha(),Qt=Vt.r,ie=Vt.g,Yt=Vt.b;Dt?(g[0]=Qt,g[1]=ie,g[2]=Yt,g[3]=Bt,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Qt,_[1]=ie,_[2]=Yt,_[3]=Bt,D.clearBufferiv(D.COLOR,0,_))}else et|=D.COLOR_BUFFER_BIT}V&&(et|=D.DEPTH_BUFFER_BIT),tt&&(et|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Ut.dispose(),j.dispose(),Nt.dispose(),at.dispose(),lt.dispose(),H.dispose(),F.dispose(),Et.dispose(),oe.dispose(),$.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Cn),yt.removeEventListener("sessionend",mr),nt.stop()};function bt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let A=ut.autoReset,V=Ft.enabled,tt=Ft.autoUpdate,et=Ft.needsUpdate,q=Ft.type;O(),ut.autoReset=A,Ft.enabled=V,Ft.autoUpdate=tt,Ft.needsUpdate=et,Ft.type=q}function gt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ht(A){let V=A.target;V.removeEventListener("dispose",ht),Gt(V)}function Gt(A){ne(A),at.remove(A)}function ne(A){let V=at.get(A).programs;V!==void 0&&(V.forEach(function(tt){$.releaseProgram(tt)}),A.isShaderMaterial&&$.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,tt,et,q,xt){V===null&&(V=Pt);let Dt=q.isMesh&&q.matrixWorld.determinant()<0,Vt=zn(A,V,tt,et,q);J.setMaterial(et,Dt);let Bt=tt.index,Qt=1;if(et.wireframe===!0){if(Bt=y.getWireframeAttribute(tt),Bt===void 0)return;Qt=2}let ie=tt.drawRange,Yt=tt.attributes.position,_e=ie.start*Qt,De=(ie.start+ie.count)*Qt;xt!==null&&(_e=Math.max(_e,xt.start*Qt),De=Math.min(De,(xt.start+xt.count)*Qt)),Bt!==null?(_e=Math.max(_e,0),De=Math.min(De,Bt.count)):Yt!=null&&(_e=Math.max(_e,0),De=Math.min(De,Yt.count));let $e=De-_e;if($e<0||$e===1/0)return;Et.setup(q,et,Vt,tt,Bt);let Be,Ne=Ct;if(Bt!==null&&(Be=w.get(Bt),Ne=Jt,Ne.setIndex(Be)),q.isMesh)et.wireframe===!0?(J.setLineWidth(et.wireframeLinewidth*ge()),Ne.setMode(D.LINES)):Ne.setMode(D.TRIANGLES);else if(q.isLine){let jt=et.linewidth;jt===void 0&&(jt=1),J.setLineWidth(jt*ge()),q.isLineSegments?Ne.setMode(D.LINES):q.isLineLoop?Ne.setMode(D.LINE_LOOP):Ne.setMode(D.LINE_STRIP)}else q.isPoints?Ne.setMode(D.POINTS):q.isSprite&&Ne.setMode(D.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ne.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))Ne.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let jt=q._multiDrawStarts,Xe=q._multiDrawCounts,Se=q._multiDrawCount,Rn=Bt?w.get(Bt).bytesPerElement:1,Es=at.get(et).currentProgram.getUniforms();for(let In=0;In<Se;In++)Es.setValue(D,"_gl_DrawID",In),Ne.render(jt[In]/Rn,Xe[In])}else if(q.isInstancedMesh)Ne.renderInstances(_e,$e,q.count);else if(tt.isInstancedBufferGeometry){let jt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Xe=Math.min(tt.instanceCount,jt);Ne.renderInstances(_e,$e,Xe)}else Ne.render(_e,$e)};function Ee(A,V,tt){A.transparent===!0&&A.side===de&&A.forceSinglePass===!1?(A.side=cn,A.needsUpdate=!0,ye(A,V,tt),A.side=Ci,A.needsUpdate=!0,ye(A,V,tt),A.side=de):ye(A,V,tt)}this.compile=function(A,V,tt=null){tt===null&&(tt=A),p=Nt.get(tt),p.init(V),S.push(p),tt.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),A!==tt&&A.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let et=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let xt=q.material;if(xt)if(Array.isArray(xt))for(let Dt=0;Dt<xt.length;Dt++){let Vt=xt[Dt];Ee(Vt,tt,q),et.add(Vt)}else Ee(xt,tt,q),et.add(xt)}),p=S.pop(),et},this.compileAsync=function(A,V,tt=null){let et=this.compile(A,V,tt);return new Promise(q=>{function xt(){if(et.forEach(function(Dt){at.get(Dt).currentProgram.isReady()&&et.delete(Dt)}),et.size===0){q(A);return}setTimeout(xt,10)}Y.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Me=null;function Jn(A){Me&&Me(A)}function Cn(){nt.stop()}function mr(){nt.start()}let nt=new tf;nt.setAnimationLoop(Jn),typeof self<"u"&&nt.setContext(self),this.setAnimationLoop=function(A){Me=A,yt.setAnimationLoop(A),A===null?nt.stop():nt.start()},yt.addEventListener("sessionstart",Cn),yt.addEventListener("sessionend",mr),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(V),V=yt.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,V,P),p=Nt.get(A,S.length),p.init(V),S.push(p),st.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),le.setFromProjectionMatrix(st,ei,V.reversedDepth),it=this.localClippingEnabled,Kt=pt.init(this.clippingPlanes,it),m=j.get(A,b.length),m.init(),b.push(m),yt.enabled===!0&&yt.isPresenting===!0){let xt=M.xr.getDepthSensingMesh();xt!==null&&_t(xt,V,-1/0,M.sortObjects)}_t(A,V,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ot,Mt),Ht=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Ht&&Ut.addToRenderList(m,A),this.info.render.frame++,Kt===!0&&pt.beginShadows();let tt=p.state.shadowsArray;Ft.render(tt,A,V),Kt===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=m.opaque,q=m.transmissive;if(p.setupLights(),V.isArrayCamera){let xt=V.cameras;if(q.length>0)for(let Dt=0,Vt=xt.length;Dt<Vt;Dt++){let Bt=xt[Dt];At(et,q,A,Bt)}Ht&&Ut.render(A);for(let Dt=0,Vt=xt.length;Dt<Vt;Dt++){let Bt=xt[Dt];Rt(m,A,Bt,Bt.viewport)}}else q.length>0&&At(et,q,A,V),Ht&&Ut.render(A),Rt(m,A,V);P!==null&&I===0&&(k.updateMultisampleRenderTarget(P),k.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(M,A,V),Et.resetDefaultState(),T=-1,x=null,S.pop(),S.length>0?(p=S[S.length-1],Kt===!0&&pt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function _t(A,V,tt,et){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)tt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||le.intersectsSprite(A)){et&&Tt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(st);let Dt=F.update(A),Vt=A.material;Vt.visible&&m.push(A,Dt,Vt,tt,Tt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||le.intersectsObject(A))){let Dt=F.update(A),Vt=A.material;if(et&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Tt.copy(A.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Tt.copy(Dt.boundingSphere.center)),Tt.applyMatrix4(A.matrixWorld).applyMatrix4(st)),Array.isArray(Vt)){let Bt=Dt.groups;for(let Qt=0,ie=Bt.length;Qt<ie;Qt++){let Yt=Bt[Qt],_e=Vt[Yt.materialIndex];_e&&_e.visible&&m.push(A,Dt,_e,tt,Tt.z,Yt)}}else Vt.visible&&m.push(A,Dt,Vt,tt,Tt.z,null)}}let xt=A.children;for(let Dt=0,Vt=xt.length;Dt<Vt;Dt++)_t(xt[Dt],V,tt,et)}function Rt(A,V,tt,et){let q=A.opaque,xt=A.transmissive,Dt=A.transparent;p.setupLightsView(tt),Kt===!0&&pt.setGlobalState(M.clippingPlanes,tt),et&&J.viewport(C.copy(et)),q.length>0&&ae(q,V,tt),xt.length>0&&ae(xt,V,tt),Dt.length>0&&ae(Dt,V,tt),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function At(A,V,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[et.id]===void 0&&(p.state.transmissionRenderTarget[et.id]=new di(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?nr:oi,minFilter:Zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let xt=p.state.transmissionRenderTarget[et.id],Dt=et.viewport||C;xt.setSize(Dt.z*M.transmissionResolutionScale,Dt.w*M.transmissionResolutionScale);let Vt=M.getRenderTarget(),Bt=M.getActiveCubeFace(),Qt=M.getActiveMipmapLevel();M.setRenderTarget(xt),M.getClearColor(B),z=M.getClearAlpha(),z<1&&M.setClearColor(16777215,.5),M.clear(),Ht&&Ut.render(tt);let ie=M.toneMapping;M.toneMapping=Ui;let Yt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),p.setupLightsView(et),Kt===!0&&pt.setGlobalState(M.clippingPlanes,et),ae(A,tt,et),k.updateMultisampleRenderTarget(xt),k.updateRenderTargetMipmap(xt),Y.has("WEBGL_multisampled_render_to_texture")===!1){let _e=!1;for(let De=0,$e=V.length;De<$e;De++){let Be=V[De],Ne=Be.object,jt=Be.geometry,Xe=Be.material,Se=Be.group;if(Xe.side===de&&Ne.layers.test(et.layers)){let Rn=Xe.side;Xe.side=cn,Xe.needsUpdate=!0,We(Ne,tt,et,jt,Xe,Se),Xe.side=Rn,Xe.needsUpdate=!0,_e=!0}}_e===!0&&(k.updateMultisampleRenderTarget(xt),k.updateRenderTargetMipmap(xt))}M.setRenderTarget(Vt,Bt,Qt),M.setClearColor(B,z),Yt!==void 0&&(et.viewport=Yt),M.toneMapping=ie}function ae(A,V,tt){let et=V.isScene===!0?V.overrideMaterial:null;for(let q=0,xt=A.length;q<xt;q++){let Dt=A[q],Vt=Dt.object,Bt=Dt.geometry,Qt=Dt.group,ie=Dt.material;ie.allowOverride===!0&&et!==null&&(ie=et),Vt.layers.test(tt.layers)&&We(Vt,V,tt,Bt,ie,Qt)}}function We(A,V,tt,et,q,xt){A.onBeforeRender(M,V,tt,et,q,xt),A.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(M,V,tt,et,A,xt),q.transparent===!0&&q.side===de&&q.forceSinglePass===!1?(q.side=cn,q.needsUpdate=!0,M.renderBufferDirect(tt,V,et,q,A,xt),q.side=Ci,q.needsUpdate=!0,M.renderBufferDirect(tt,V,et,q,A,xt),q.side=de):M.renderBufferDirect(tt,V,et,q,A,xt),A.onAfterRender(M,V,tt,et,q,xt)}function ye(A,V,tt){V.isScene!==!0&&(V=Pt);let et=at.get(A),q=p.state.lights,xt=p.state.shadowsArray,Dt=q.state.version,Vt=$.getParameters(A,q.state,xt,V,tt),Bt=$.getProgramCacheKey(Vt),Qt=et.programs;et.environment=A.isMeshStandardMaterial?V.environment:null,et.fog=V.fog,et.envMap=(A.isMeshStandardMaterial?H:lt).get(A.envMap||et.environment),et.envMapRotation=et.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Qt===void 0&&(A.addEventListener("dispose",ht),Qt=new Map,et.programs=Qt);let ie=Qt.get(Bt);if(ie!==void 0){if(et.currentProgram===ie&&et.lightsStateVersion===Dt)return Fe(A,Vt),ie}else Vt.uniforms=$.getUniforms(A),A.onBeforeCompile(Vt,M),ie=$.acquireProgram(Vt,Bt),Qt.set(Bt,ie),et.uniforms=Vt.uniforms;let Yt=et.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Yt.clippingPlanes=pt.uniform),Fe(A,Vt),et.needsLights=xi(A),et.lightsStateVersion=Dt,et.needsLights&&(Yt.ambientLightColor.value=q.state.ambient,Yt.lightProbe.value=q.state.probe,Yt.directionalLights.value=q.state.directional,Yt.directionalLightShadows.value=q.state.directionalShadow,Yt.spotLights.value=q.state.spot,Yt.spotLightShadows.value=q.state.spotShadow,Yt.rectAreaLights.value=q.state.rectArea,Yt.ltc_1.value=q.state.rectAreaLTC1,Yt.ltc_2.value=q.state.rectAreaLTC2,Yt.pointLights.value=q.state.point,Yt.pointLightShadows.value=q.state.pointShadow,Yt.hemisphereLights.value=q.state.hemi,Yt.directionalShadowMap.value=q.state.directionalShadowMap,Yt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Yt.spotShadowMap.value=q.state.spotShadowMap,Yt.spotLightMatrix.value=q.state.spotLightMatrix,Yt.spotLightMap.value=q.state.spotLightMap,Yt.pointShadowMap.value=q.state.pointShadowMap,Yt.pointShadowMatrix.value=q.state.pointShadowMatrix),et.currentProgram=ie,et.uniformsList=null,ie}function be(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=ar.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Fe(A,V){let tt=at.get(A);tt.outputColorSpace=V.outputColorSpace,tt.batching=V.batching,tt.batchingColor=V.batchingColor,tt.instancing=V.instancing,tt.instancingColor=V.instancingColor,tt.instancingMorph=V.instancingMorph,tt.skinning=V.skinning,tt.morphTargets=V.morphTargets,tt.morphNormals=V.morphNormals,tt.morphColors=V.morphColors,tt.morphTargetsCount=V.morphTargetsCount,tt.numClippingPlanes=V.numClippingPlanes,tt.numIntersection=V.numClipIntersection,tt.vertexAlphas=V.vertexAlphas,tt.vertexTangents=V.vertexTangents,tt.toneMapping=V.toneMapping}function zn(A,V,tt,et,q){V.isScene!==!0&&(V=Pt),k.resetTextureUnits();let xt=V.fog,Dt=et.isMeshStandardMaterial?V.environment:null,Vt=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:as,Bt=(et.isMeshStandardMaterial?H:lt).get(et.envMap||Dt),Qt=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,ie=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Yt=!!tt.morphAttributes.position,_e=!!tt.morphAttributes.normal,De=!!tt.morphAttributes.color,$e=Ui;et.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&($e=M.toneMapping);let Be=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Ne=Be!==void 0?Be.length:0,jt=at.get(et),Xe=p.state.lights;if(Kt===!0&&(it===!0||A!==x)){let _n=A===x&&et.id===T;pt.setState(et,A,_n)}let Se=!1;et.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Xe.state.version||jt.outputColorSpace!==Vt||q.isBatchedMesh&&jt.batching===!1||!q.isBatchedMesh&&jt.batching===!0||q.isBatchedMesh&&jt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&jt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&jt.instancing===!1||!q.isInstancedMesh&&jt.instancing===!0||q.isSkinnedMesh&&jt.skinning===!1||!q.isSkinnedMesh&&jt.skinning===!0||q.isInstancedMesh&&jt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&jt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&jt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&jt.instancingMorph===!1&&q.morphTexture!==null||jt.envMap!==Bt||et.fog===!0&&jt.fog!==xt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==pt.numPlanes||jt.numIntersection!==pt.numIntersection)||jt.vertexAlphas!==Qt||jt.vertexTangents!==ie||jt.morphTargets!==Yt||jt.morphNormals!==_e||jt.morphColors!==De||jt.toneMapping!==$e||jt.morphTargetsCount!==Ne)&&(Se=!0):(Se=!0,jt.__version=et.version);let Rn=jt.currentProgram;Se===!0&&(Rn=ye(et,V,q));let Es=!1,In=!1,gr=!1,qe=Rn.getUniforms(),Gn=jt.uniforms;if(J.useProgram(Rn.program)&&(Es=!0,In=!0,gr=!0),et.id!==T&&(T=et.id,In=!0),Es||x!==A){J.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),qe.setValue(D,"projectionMatrix",A.projectionMatrix),qe.setValue(D,"viewMatrix",A.matrixWorldInverse);let bn=qe.map.cameraPosition;bn!==void 0&&bn.setValue(D,St.setFromMatrixPosition(A.matrixWorld)),Z.logarithmicDepthBuffer&&qe.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&qe.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),x!==A&&(x=A,In=!0,gr=!0)}if(q.isSkinnedMesh){qe.setOptional(D,q,"bindMatrix"),qe.setOptional(D,q,"bindMatrixInverse");let _n=q.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),qe.setValue(D,"boneTexture",_n.boneTexture,k))}q.isBatchedMesh&&(qe.setOptional(D,q,"batchingTexture"),qe.setValue(D,"batchingTexture",q._matricesTexture,k),qe.setOptional(D,q,"batchingIdTexture"),qe.setValue(D,"batchingIdTexture",q._indirectTexture,k),qe.setOptional(D,q,"batchingColorTexture"),q._colorsTexture!==null&&qe.setValue(D,"batchingColorTexture",q._colorsTexture,k));let kn=tt.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&mt.update(q,tt,Rn),(In||jt.receiveShadow!==q.receiveShadow)&&(jt.receiveShadow=q.receiveShadow,qe.setValue(D,"receiveShadow",q.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Gn.envMap.value=Bt,Gn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&V.environment!==null&&(Gn.envMapIntensity.value=V.environmentIntensity),In&&(qe.setValue(D,"toneMappingExposure",M.toneMappingExposure),jt.needsLights&&ji(Gn,gr),xt&&et.fog===!0&&rt.refreshFogUniforms(Gn,xt),rt.refreshMaterialUniforms(Gn,et,W,K,p.state.transmissionRenderTarget[A.id]),ar.upload(D,be(jt),Gn,k)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(ar.upload(D,be(jt),Gn,k),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&qe.setValue(D,"center",q.center),qe.setValue(D,"modelViewMatrix",q.modelViewMatrix),qe.setValue(D,"normalMatrix",q.normalMatrix),qe.setValue(D,"modelMatrix",q.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let _n=et.uniformsGroups;for(let bn=0,Ic=_n.length;bn<Ic;bn++){let Qi=_n[bn];oe.update(Qi,Rn),oe.bind(Qi,Rn)}}return Rn}function ji(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function xi(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,V,tt){let et=at.get(A);et.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),at.get(A.texture).__webglTexture=V,at.get(A.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:tt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let tt=at.get(A);tt.__webglFramebuffer=V,tt.__useDefaultFramebuffer=V===void 0};let li=D.createFramebuffer();this.setRenderTarget=function(A,V=0,tt=0){P=A,E=V,I=tt;let et=!0,q=null,xt=!1,Dt=!1;if(A){let Bt=at.get(A);if(Bt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(D.FRAMEBUFFER,null),et=!1;else if(Bt.__webglFramebuffer===void 0)k.setupRenderTarget(A);else if(Bt.__hasExternalTextures)k.rebindTextures(A,at.get(A.texture).__webglTexture,at.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Yt=A.depthTexture;if(Bt.__boundDepthTexture!==Yt){if(Yt!==null&&at.has(Yt)&&(A.width!==Yt.image.width||A.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(A)}}let Qt=A.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Dt=!0);let ie=at.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ie[V])?q=ie[V][tt]:q=ie[V],xt=!0):A.samples>0&&k.useMultisampledRTT(A)===!1?q=at.get(A).__webglMultisampledFramebuffer:Array.isArray(ie)?q=ie[tt]:q=ie,C.copy(A.viewport),U.copy(A.scissor),N=A.scissorTest}else C.copy(vt).multiplyScalar(W).floor(),U.copy(kt).multiplyScalar(W).floor(),N=qt;if(tt!==0&&(q=li),J.bindFramebuffer(D.FRAMEBUFFER,q)&&et&&J.drawBuffers(A,q),J.viewport(C),J.scissor(U),J.setScissorTest(N),xt){let Bt=at.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+V,Bt.__webglTexture,tt)}else if(Dt){let Bt=V;for(let Qt=0;Qt<A.textures.length;Qt++){let ie=at.get(A.textures[Qt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Qt,ie.__webglTexture,tt,Bt)}}else if(A!==null&&tt!==0){let Bt=at.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Bt.__webglTexture,tt)}T=-1},this.readRenderTargetPixels=function(A,V,tt,et,q,xt,Dt,Vt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=at.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Bt=Bt[Dt]),Bt){J.bindFramebuffer(D.FRAMEBUFFER,Bt);try{let Qt=A.textures[Vt],ie=Qt.format,Yt=Qt.type;if(!Z.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-et&&tt>=0&&tt<=A.height-q&&(A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Vt),D.readPixels(V,tt,et,q,Ot.convert(ie),Ot.convert(Yt),xt))}finally{let Qt=P!==null?at.get(P).__webglFramebuffer:null;J.bindFramebuffer(D.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(A,V,tt,et,q,xt,Dt,Vt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=at.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Bt=Bt[Dt]),Bt)if(V>=0&&V<=A.width-et&&tt>=0&&tt<=A.height-q){J.bindFramebuffer(D.FRAMEBUFFER,Bt);let Qt=A.textures[Vt],ie=Qt.format,Yt=Qt.type;if(!Z.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,_e),D.bufferData(D.PIXEL_PACK_BUFFER,xt.byteLength,D.STREAM_READ),A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Vt),D.readPixels(V,tt,et,q,Ot.convert(ie),Ot.convert(Yt),0);let De=P!==null?at.get(P).__webglFramebuffer:null;J.bindFramebuffer(D.FRAMEBUFFER,De);let $e=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Su(D,$e,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,_e),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,xt),D.deleteBuffer(_e),D.deleteSync($e),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,tt=0){let et=Math.pow(2,-tt),q=Math.floor(A.image.width*et),xt=Math.floor(A.image.height*et),Dt=V!==null?V.x:0,Vt=V!==null?V.y:0;k.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,tt,0,0,Dt,Vt,q,xt),J.unbindTexture()};let Kn=D.createFramebuffer(),Rc=D.createFramebuffer();this.copyTextureToTexture=function(A,V,tt=null,et=null,q=0,xt=null){xt===null&&(q!==0?(qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xt=q,q=0):xt=0);let Dt,Vt,Bt,Qt,ie,Yt,_e,De,$e,Be=A.isCompressedTexture?A.mipmaps[xt]:A.image;if(tt!==null)Dt=tt.max.x-tt.min.x,Vt=tt.max.y-tt.min.y,Bt=tt.isBox3?tt.max.z-tt.min.z:1,Qt=tt.min.x,ie=tt.min.y,Yt=tt.isBox3?tt.min.z:0;else{let kn=Math.pow(2,-q);Dt=Math.floor(Be.width*kn),Vt=Math.floor(Be.height*kn),A.isDataArrayTexture?Bt=Be.depth:A.isData3DTexture?Bt=Math.floor(Be.depth*kn):Bt=1,Qt=0,ie=0,Yt=0}et!==null?(_e=et.x,De=et.y,$e=et.z):(_e=0,De=0,$e=0);let Ne=Ot.convert(V.format),jt=Ot.convert(V.type),Xe;V.isData3DTexture?(k.setTexture3D(V,0),Xe=D.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(k.setTexture2DArray(V,0),Xe=D.TEXTURE_2D_ARRAY):(k.setTexture2D(V,0),Xe=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);let Se=D.getParameter(D.UNPACK_ROW_LENGTH),Rn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Es=D.getParameter(D.UNPACK_SKIP_PIXELS),In=D.getParameter(D.UNPACK_SKIP_ROWS),gr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Be.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Be.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Qt),D.pixelStorei(D.UNPACK_SKIP_ROWS,ie),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Yt);let qe=A.isDataArrayTexture||A.isData3DTexture,Gn=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let kn=at.get(A),_n=at.get(V),bn=at.get(kn.__renderTarget),Ic=at.get(_n.__renderTarget);J.bindFramebuffer(D.READ_FRAMEBUFFER,bn.__webglFramebuffer),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ic.__webglFramebuffer);for(let Qi=0;Qi<Bt;Qi++)qe&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,at.get(A).__webglTexture,q,Yt+Qi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,at.get(V).__webglTexture,xt,$e+Qi)),D.blitFramebuffer(Qt,ie,Dt,Vt,_e,De,Dt,Vt,D.DEPTH_BUFFER_BIT,D.NEAREST);J.bindFramebuffer(D.READ_FRAMEBUFFER,null),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||at.has(A)){let kn=at.get(A),_n=at.get(V);J.bindFramebuffer(D.READ_FRAMEBUFFER,Kn),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,Rc);for(let bn=0;bn<Bt;bn++)qe?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,kn.__webglTexture,q,Yt+bn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,kn.__webglTexture,q),Gn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_n.__webglTexture,xt,$e+bn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_n.__webglTexture,xt),q!==0?D.blitFramebuffer(Qt,ie,Dt,Vt,_e,De,Dt,Vt,D.COLOR_BUFFER_BIT,D.NEAREST):Gn?D.copyTexSubImage3D(Xe,xt,_e,De,$e+bn,Qt,ie,Dt,Vt):D.copyTexSubImage2D(Xe,xt,_e,De,Qt,ie,Dt,Vt);J.bindFramebuffer(D.READ_FRAMEBUFFER,null),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Gn?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Xe,xt,_e,De,$e,Dt,Vt,Bt,Ne,jt,Be.data):V.isCompressedArrayTexture?D.compressedTexSubImage3D(Xe,xt,_e,De,$e,Dt,Vt,Bt,Ne,Be.data):D.texSubImage3D(Xe,xt,_e,De,$e,Dt,Vt,Bt,Ne,jt,Be):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,xt,_e,De,Dt,Vt,Ne,jt,Be.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,xt,_e,De,Be.width,Be.height,Ne,Be.data):D.texSubImage2D(D.TEXTURE_2D,xt,_e,De,Dt,Vt,Ne,jt,Be);D.pixelStorei(D.UNPACK_ROW_LENGTH,Se),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Rn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Es),D.pixelStorei(D.UNPACK_SKIP_ROWS,In),D.pixelStorei(D.UNPACK_SKIP_IMAGES,gr),xt===0&&V.generateMipmaps&&D.generateMipmap(Xe),J.unbindTexture()},this.initRenderTarget=function(A){at.get(A).__webglFramebuffer===void 0&&k.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?k.setTextureCube(A,0):A.isData3DTexture?k.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?k.setTexture2DArray(A,0):k.setTexture2D(A,0),J.unbindTexture()},this.resetState=function(){E=0,I=0,P=null,J.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var po=new L;function Yn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;po.copy(t),po[n]=0,po.normalize();let l=.5*o/(o+a),h=1-po.angleTo(i)/c;return Math.sign(po[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Ji=class i extends Pe{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new L,l=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,_=new L,m=.5/o;for(let p=0,b=0;p<u.length;p+=3,b+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[b+0]=Yn(_,l,"z","y",r,n),f[b+1]=1-Yn(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),f[b+0]=1-Yn(_,l,"z","y",r,n),f[b+1]=1-Yn(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),f[b+0]=1-Yn(_,l,"x","z",r,t),f[b+1]=Yn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),f[b+0]=1-Yn(_,l,"x","z",r,t),f[b+1]=1-Yn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),f[b+0]=1-Yn(_,l,"x","y",r,t),f[b+1]=1-Yn(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),f[b+0]=Yn(_,l,"x","y",r,t),f[b+1]=1-Yn(_,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var bs=class extends wn{constructor(){super();let t=new Pe;t.deleteAttribute("uv");let e=new pe({side:cn}),n=new pe,s=new ri(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Zt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Ln(t,n,6),a=new Ze;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Zt(t,lr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Zt(t,lr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Zt(t,lr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Zt(t,lr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Zt(t,lr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Zt(t,lr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function lr(i){return new no({color:0,emissive:16777215,emissiveIntensity:i})}var d_=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},me=(i,t,e,n)=>{let[s,r]=d_(i,t);e(r,i,t);let o=new Un(s);return o.colorSpace=nn,o.anisotropy=8,n&&(o.magFilter=dn),o},Q=(i,t=.45,e={})=>new te({color:i,roughness:t,...e}),je=(i,t=.35)=>Q(i,t,{clearcoat:.45,clearcoatRoughness:.3}),mo=()=>Q("#17171a",.42,{clearcoat:.3,clearcoatRoughness:.4});function He(i,t=.3){let e=me(8,512,(n,s,r)=>{for(let o=0;o<r;o++){let a=120+Math.random()*60|0;n.fillStyle=`rgb(${a},${a},${a})`,n.fillRect(0,o,s,1)}});return e.colorSpace=Bn,e.wrapS=e.wrapT=Je,new te({color:i,metalness:.58,roughness:t,bumpMap:e,bumpScale:.2,envMapIntensity:2.6})}var ct=()=>new an;function v(i,t,e,n=0,s=0,r=0,o=0,a=0,c=0){let l=new Zt(t,e);return l.position.set(n,s,r),l.rotation.set(o,a,c),l.castShadow=l.receiveShadow=!0,i.add(l),l}var Wt=(i,t=72)=>new ls((i[0][1]>i.at(-1)[1]?[...i].reverse():i).map(e=>new ft(...e)),t),wt=(i,t,e,n=48)=>new mn(i,t,e,n),dt=(i,t,e,n=.03,s=5)=>new Ji(i,t,e,s,Math.min(n,i/2-.001,t/2-.001,e/2-.001)),ve=(i,t,e=60)=>new eo(new Di(i.map(n=>new L(...n)),!1,"centripetal"),e,t,14);function ln(i,t,e){let n=new Ge,s=i/2,r=t/2;return n.moveTo(-s+e,-r),n.lineTo(s-e,-r),n.quadraticCurveTo(s,-r,s,-r+e),n.lineTo(s,r-e),n.quadraticCurveTo(s,r,s-e,r),n.lineTo(-s+e,r),n.quadraticCurveTo(-s,r,-s,r-e),n.lineTo(-s,-r+e),n.quadraticCurveTo(-s,-r,-s+e,-r),n}var fe=(i,t,e=.015)=>{let n=new Qr(i,{depth:t-2*e,bevelEnabled:!0,bevelThickness:e,bevelSize:e,bevelSegments:4,curveSegments:40});return n.translate(0,0,-(t-2*e)/2),n},of=(i,t)=>new ke(i,t),jl=(i,t={})=>new te({map:i,roughness:.4,...t});function p_(){let i=ct(),t=He("#c9c9cc",.28),e=Q("#b79be0",.5,{clearcoat:.15,clearcoatRoughness:.6}),n=je("#6d7286",.5);v(i,Wt([[0,-.6],[.29,-.6],[.305,-.585],[.31,-.48]]),t),v(i,Wt([[.316,-.485],[.318,-.47],[.33,-.2],[.35,.1],[.375,.3],[.378,.315],[.372,.32]]),e),v(i,Wt([[.37,.31],[.392,.45],[.4,.505],[.39,.515],[.375,.5],[.36,.42]]),t),v(i,Wt([[0,.55],[.33,.55],[.4,.545],[.412,.53],[.41,.505],[.37,.5]]),Q("#dfe3f2",.12,{transparent:!0,opacity:.72,clearcoat:1})),v(i,dt(.2,.035,.12,.015),Q("#cfd5ea",.2,{clearcoat:1}),-.08,.567,.1);let s=v(i,ve([[.36,.43,0],[.5,.46,0],[.63,.42,0],[.665,.28,0],[.65,0,0],[.585,-.14,0],[.44,-.2,0],[.33,-.22,0]],.042),n);return s.scale.z=1.5,i.position.x=-.12,i}function m_(){let i=ct(),t=mo(),e=He("#c4c6ca",.3),n=me(512,420,(s,r,o)=>{s.fillStyle="#eceef0",s.fillRect(0,0,r,o),s.fillStyle="#2c2d31",s.font="700 74px Outfit, Arial",s.fillText("HD",62,300),s.font="600 38px Outfit, Arial",s.fillText("1080P",62,346)});v(i,dt(.92,.72,.4,.06),Q("#e6e8ea",.35,{clearcoat:.6}),0,.16,0),v(i,of(.86,.66),jl(n),0,.16,.2015),v(i,dt(1.02,.82,.44,.09),new te({color:"#f4f9ff",roughness:.05,transparent:!0,opacity:.2,clearcoat:1,envMapIntensity:1.6,depthWrite:!1}),0,.16,0).castShadow=!1,v(i,dt(.52,.54,.14,.05),t,.2,.22,.25);for(let[s,r,o]of[[.225,.325,e],[.2,.335,t],[.165,.345,t]])v(i,new se(s,.018,14,64),o,.2,.22,r);v(i,wt(.21,.21,.03),Q("#0c0c10",.3),.2,.22,.315,Math.PI/2),v(i,new Oe(.17,40,24,0,Math.PI*2,0,.75),Q("#0a1030",.04,{clearcoat:1,envMapIntensity:2.2,iridescence:.8,iridescenceIOR:1.6}),.2,.22,.22,Math.PI/2);for(let[s,r]of[[-.22,.23],[.22,.23],[-.22,-.23],[.22,-.23]])v(i,wt(.018,.018,.02,16),e,.2+s,.22+r,.325,Math.PI/2);v(i,wt(.075,.075,.05),e,-.25,.27,.215,Math.PI/2),v(i,wt(.05,.05,.02),e,-.25,.27,.25,Math.PI/2),v(i,dt(.5,.08,.2,.025),t,.08,.6,0),v(i,wt(.06,.06,.05),e,-.3,.6,0);for(let s of[.26,.05])v(i,wt(.045,.045,.1),e,-.555,s,0,0,0,Math.PI/2);for(let s of[-.12,-.04,.04,.12])v(i,dt(.045,.24,.16,.02),t,s,-.36,0);return v(i,wt(.05,.05,.3),t,.28,-.38,0,0,0,Math.PI/2),v(i,wt(.09,.06,.16,10),t,.44,-.38,0,0,0,-Math.PI/2),v(i,dt(.46,.09,.34,.03),t,0,-.5,0),i}var Kl=null;function g_(){if(Kl)return Kl;let i=(1+Math.sqrt(5))/2,t=[],e=[];for(let a of[-1,1])for(let c of[-i,i])t.push([0,a,c],[a,c,0],[c,0,a]);let n=a=>{let c=Math.hypot(...a);return a.map(l=>l/c)},s=(a,c)=>Math.hypot(a[0]-c[0],a[1]-c[1],a[2]-c[2]);t.forEach(a=>e.push([...n(a),2.327,1]));for(let a=0;a<12;a++)for(let c=a+1;c<12;c++)for(let l=c+1;l<12;l++)[[a,c],[c,l],[a,l]].every(([h,u])=>Math.abs(s(t[h],t[u])-2)<.01)&&e.push([...n([0,1,2].map(h=>t[a][h]+t[c][h]+t[l][h])),2.267,0]);let r=768,o=384;return Kl=me(r,o,a=>{let c=a.createImageData(r,o);for(let l=0;l<o;l++){let h=(l+.5)/o*Math.PI,u=Math.sin(h),d=Math.cos(h);for(let f=0;f<r;f++){let g=f/r*2*Math.PI,_=-Math.cos(g)*u,m=Math.sin(g)*u,p=-9,b=-9,S=0;for(let E of e){let I=(_*E[0]+d*E[1]+m*E[2])/E[3];I>p?(b=p,p=I,S=E[4]):I>b&&(b=I)}let M=p-b<.0045?120:S?22:246,R=(l*r+f)*4;c.data[R]=c.data[R+1]=M,c.data[R+2]=M+3,c.data[R+3]=255}}a.putImageData(c,0,0)})}function __(){let i=ct(),t=mo(),e=new te({map:g_(),roughness:.5,clearcoat:.2}),n=He("#d5d7dc",.25);v(i,new Oe(.33,56,32,0,Math.PI*2,0,Math.PI*.56),e,0,.1,0).scale.y=.82,v(i,new Oe(.33,56,32,0,Math.PI*2,Math.PI*.44,Math.PI*.56),e,0,-.33,0).scale.y=.82;let s=me(1024,220,(o,a,c)=>{for(let l=0;l<16;l++)o.fillStyle=l%2?"#3fae2f":"#58c93f",o.fillRect(l*a/16,0,a/16,c);o.strokeStyle="#f2fff0",o.lineWidth=5;for(let l=0;l<4;l++){let h=l*a/4;o.strokeRect(h+14,22,a/4-28,c-44),o.beginPath(),o.moveTo(h+a/8,22),o.lineTo(h+a/8,c-22),o.stroke(),o.beginPath(),o.arc(h+a/8,c/2,32,0,7),o.stroke(),o.strokeRect(h+14,70,32,80),o.strokeRect(h+a/4-46,70,32,80)}});v(i,wt(.285,.285,.27,64),jl(s,{clearcoat:.7}),0,-.115,0);for(let o of[.035,-.265])v(i,new se(.285,.028,14,64),t,0,o,0,Math.PI/2);v(i,wt(.19,.22,.08),t,0,.37,0),v(i,Wt([[0,.56],[.15,.56],[.19,.545],[.205,.52],[.205,.4],[.19,.385]]),t);for(let o=0;o<26;o++){let a=o/26*Math.PI*2;v(i,dt(.018,.1,.018,.006,2),t,Math.cos(a)*.205,.46,Math.sin(a)*.205)}v(i,dt(.1,.12,.1,.03),t,-.02,.6,0),v(i,dt(.09,.22,.07,.03),t,-.05,.68,0,0,0,.5),v(i,new se(.05,.014,10,30),t,.235,.44,.02);let r=v(i,new se(.085,.013,10,40),n,.3,.28,.08,0,.4,.2);return r.scale.y=1.7,i.position.y=-.04,i}function y_(){let i=ct(),t=Q("#101013",.35,{clearcoat:.5}),e={x1:"#e23b33",x0:"#ff8a1e",y1:"#fbfbfb",y0:"#ffd21f",z1:"#1c7fe0",z0:"#1fa84c"},n={},s=.3,r=dt(s-.008,s-.008,s-.008,.03,4),o=fe(ln(.245,.245,.04),.012,.004);for(let c in e)n[c]=je(e[c],.28);let a=[ct(),ct(),ct()];a.forEach(c=>i.add(c));for(let c=-1;c<2;c++)for(let l=-1;l<2;l++)for(let h=-1;h<2;h++){let u=a[c+1];v(u,r,t,l*s,c*s,h*s);let d=s*1.5-.002;l&&v(u,o,n[l>0?"x1":"x0"],l*d,c*s,h*s,0,Math.PI/2),c&&v(u,o,n[c>0?"y1":"y0"],l*s,c*d,h*s,Math.PI/2),h&&v(u,o,n[h>0?"z1":"z0"],l*s,c*s,h*d)}return a[2].rotation.y=-.5,i.scale.setScalar(.98),i}function x_(){let i=ct(),t=je("#1767ea",.3),e=mo();v(i,fe(ln(.78,1.16,.07),.2,.025),t);let n=me(96,72,r=>{let o=(a,...c)=>{r.fillStyle=a,r.fillRect(...c)};o("#5ba0f7",0,0,96,72);for(let[a,c]of[[12,16],[58,11],[78,20]])o("#fff",a,c,13,4),o("#fff",a+3,c-3,7,3);o("#2f9e44",4,50,20,10),o("#2f9e44",8,46,12,4),o("#c8641d",0,60,96,12);for(let a=0;a<96;a+=8)o("#7a3510",a,60,1,12),o("#f0a35c",a+1,60,7,1);o("#7a3510",0,66,96,1);for(let a=0;a<4;a++)o(a===2?"#ffc93c":"#c8641d",34+a*7,34,6,6),o("#7a3510",34+a*7,39,6,1);o("#28b04a",72,44,14,16),o("#5fe07a",74,44,3,16),o("#28b04a",70,42,18,5),o("#5fe07a",72,42,3,5),o("#8a5cf6",44,52,6,5),o("#ffd9b0",45,48,5,4),o("#8a5cf6",44,46,7,2),o("#3b2a6b",44,57,2,3),o("#3b2a6b",48,57,2,3),o("#fff",4,4,14,2),o("#fff",40,4,10,2),o("#fff",76,4,12,2)},!0);v(i,fe(ln(.66,.52,.05),.02,.006),Q("#0b0b0f",.1,{clearcoat:1}),0,.27,.104),v(i,of(.58,.435),new Ke({map:n,toneMapped:!1}),0,.27,.1155).castShadow=!1;let s=je("#f4f6ff",.4);v(i,fe(ln(.7,.1,.05),.012,.004),s,0,-.41,.102,0,0,.16),v(i,dt(.24,.08,.06,.015),e,-.2,-.14,.115),v(i,dt(.08,.24,.06,.015),e,-.2,-.14,.115);for(let[r,o]of[[.2,-.04],[.2,-.24],[.1,-.14],[.3,-.14]])v(i,new Ue(.046,.015,8,24),e,r,o,.11,Math.PI/2);for(let r of[-.1,.06])v(i,new Ue(.018,.06,6,14),e,r,-.32,.105,0,0,Math.PI/2+.5);for(let r=0;r<5;r++)v(i,new Ue(.008,.09,4,10),e,.19+r*.035,-.47,.108,0,0,-.25);return i}function v_(){let i=ct(),t=He("#f0bd55",.34),e=new Ke({color:"#ffe9b0",toneMapped:!1});v(i,Wt([[0,-.6],[.35,-.6],[.365,-.585],[.365,-.22],[.35,-.14],[.3,-.08],[.22,-.05],[.13,-.045]]),t),v(i,wt(.36,.36,.03),mo(),0,-.605,0),v(i,wt(.12,.12,.16),e,0,.01,0).castShadow=!1;let n=[];for(let r=0;r<=26;r++){let o=r/26*Math.PI/2;n.push([Math.cos(o)*.52,.06+Math.sin(o)*.5])}n[26][0]=0,v(i,Wt([[.49,.06],[.51,.05],...n]),t),v(i,new pn(.5,48),new Ke({color:"#ffdf94",side:de,toneMapped:!1}),0,.065,0,Math.PI/2).castShadow=!1;let s=new ri("#ffc55c",1.1,1.5,1.8);return s.position.set(0,.02,.3),i.add(s),i}function M_(){return me(512,320,(i,t,e)=>{i.fillStyle="#b5652a",i.fillRect(0,0,t,e);for(let n=0;n<150;n++){let s=Math.random()*e,r=Math.random()*7;i.strokeStyle=Math.random()>.5?`rgba(92,42,12,${.1+Math.random()*.25})`:`rgba(232,160,95,${.08+Math.random()*.2})`,i.lineWidth=.8+Math.random()*2.4,i.beginPath();for(let o=0;o<=t;o+=16)i.lineTo(o,s+Math.sin(o/90+r)*6);i.stroke()}})}function S_(){let i=ct(),t=M_();t.wrapS=t.wrapT=Je,t.repeat.set(.85,1.3),t.offset.set(.5,.5);let e=new te({map:t,roughness:.38,clearcoat:.5,clearcoatRoughness:.25}),n=mo(),s=He("#e2e2e4",.22);v(i,fe(ln(1.2,.78,.13),.42,.03),e);let r=me(512,512,a=>{a.fillStyle="#141416",a.fillRect(0,0,512,512);for(let c=92;c<250;c+=5)a.strokeStyle=c%3?"#2b2b30":"#0a0a0b",a.lineWidth=2,a.beginPath(),a.arc(256,256,c,0,7),a.stroke();a.fillStyle="rgba(255,255,255,.10)";for(let c of[.4,3.54])a.beginPath(),a.moveTo(256,256),a.arc(256,256,248,c,c+.42),a.fill();a.fillStyle="#e02a3f",a.beginPath(),a.arc(256,256,80,0,7),a.fill(),a.fillStyle="#fff",a.beginPath(),a.arc(256,256,12,0,7),a.fill()}),o=v(i,wt(.31,.31,.03,72),[n,jl(r,{roughness:.3,clearcoat:.6}),n],-.16,0,.222,Math.PI/2);o.rotation.y=0,v(i,new se(.315,.012,10,72),s,-.16,0,.225),v(i,wt(.06,.06,.05),s,-.47,.24,.23,Math.PI/2),v(i,ve([[-.47,.24,.27],[-.43,.08,.275],[-.36,-.08,.275],[-.31,-.14,.265]],.014),s),v(i,dt(.06,.1,.03,.01),s,-.3,-.16,.26,0,0,.6);for(let a=0;a<4;a++)v(i,wt(.036,.036,.04,28),s,.25,.19-a*.115,.225,Math.PI/2);v(i,fe(ln(.13,.54,.03),.02,.005),n,.44,.02,.215);for(let a of[.415,.465])v(i,dt(.012,.4,.01,.004,2),Q("#3b6ff0",.3),a,.02,.228);v(i,dt(.15,.05,.05,.015),s,.44,.05,.235),v(i,dt(.5,.02,.16,.01),n,0,.39,0);for(let a of[-.42,.42])for(let c of[-.12,.12])v(i,wt(.05,.045,.07),n,a,-.42,c);return i}function b_(){let i=ct(),t=Q("#f2a99c",.52,{clearcoat:.12}),e=Q("#ea9a8d",.5),n=84,s=Wt([[0,-.6],[.23,-.6],[.25,-.58],[.262,-.5],[.275,-.36],[.29,-.2],[.3,-.12],[.312,-.1],[.318,-.06],[.33,.18],[.34,.34],[.33,.35]],n),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getY(o);if(a<-.15&&a>-.56){let c=Math.atan2(r.getZ(o),r.getX(o)),l=1-.035*(Math.cos(c*14)>.1?1:0);r.setX(o,r.getX(o)*l),r.setZ(o,r.getZ(o)*l)}}return s.computeVertexNormals(),v(i,s,t),v(i,Wt([[.335,.35],[.36,.36],[.362,.44],[.35,.46],[.33,.47],[.32,.52],[.3,.535],[0,.535]]),e),v(i,dt(.2,.07,.16,.025),t,0,.56,.2),v(i,dt(.24,.05,.3,.02),e,0,.55,.05),v(i,ve([[.33,.42,0],[.42,.44,0],[.45,.36,0],[.45,.26,0]],.022),t),v(i,dt(.12,.13,.04,.02),e,.45,.22,0),v(i,ve([[.42,.18,0],[.4,-.1,0],[.41,-.34,0],[.45,-.4,0],[.49,-.34,0],[.5,-.1,0],[.48,.18,0]],.024),t).scale.z=1.9,i.position.x=-.06,i}function T_(){let i=ct(),t=Q("#1e7f5c",.5,{clearcoat:.25,clearcoatRoughness:.5}),e=He("#cfd0d3",.25);v(i,Wt([[0,-.64],[.2,-.64],[.215,-.625],[.215,.2],[.205,.235],[.18,.25]]),t),v(i,wt(.178,.178,.05),e,0,.27,0);for(let n of[.262,.285])v(i,new se(.178,.01,8,56),e,0,n,0,Math.PI/2);return v(i,Wt([[.17,.3],[.2,.305],[.2,.44],[.19,.455],[0,.455]]),e),v(i,ve([[.02,.44,0],[.03,.62,0],[.05,.7,0],[.14,.83,0]],.024),e),i.position.y=-.08,i}function w_(){let i=ct(),t=Q("#1b1b1f",.55,{clearcoat:.2}),e=je("#c9ccd3",.4),n=Q("#c9955c",.7);function s(r,o){let a=ct(),c=new Ge;c.moveTo(-.055,-.72),c.quadraticCurveTo(0,-.78,.055,-.72),c.lineTo(.065,-.34),c.bezierCurveTo(.1,-.2,.36,-.12,.36,.2),c.bezierCurveTo(.36,.44,.2,.56,0,.56),c.bezierCurveTo(-.2,.56,-.36,.44,-.36,.2),c.bezierCurveTo(-.36,-.12,-.1,-.2,-.065,-.34),c.closePath(),v(a,fe(c,.05,.012),n);let l=fe(c,.012,.004);for(let h of[-1,1])v(a,l,t,0,.012,h*.028).scale.set(.96,.965,1);v(a,fe(ln(.15,.4,.07),.012,.004),e,0,-.53,.034),v(a,fe(ln(.18,.44,.085),.01,.003),e,.03,.31,.037,0,0,-.12),a.position.z=r,a.rotation.z=o,i.add(a)}return s(-.05,.34),s(.05,-.3),v(i,new Oe(.11,36,24),Q("#ff6a1f",.55),.02,-.42,.12),i.scale.setScalar(.92),i.position.y=.06,i}function E_(){let i=ct(),t=je("#f6f7f9",.28),e=He("#c9cacd",.28),n=Q("#0c0c10",.14,{clearcoat:1});v(i,wt(.09,.1,.16),e,0,.56,0);for(let o=0;o<4;o++)v(i,new se(.1,.014,8,40),e,0,.5+o*.042,0,Math.PI/2+.06);v(i,wt(.035,.06,.05),e,0,.665,0),v(i,Wt([[.1,.48],[.13,.47],[.16,.42],[.22,.33],[.31,.22],[.335,.12],[.34,.02],[.33,-.02],[0,-.02]]),t),v(i,new se(.332,.008,8,64),n,0,-.005,0,Math.PI/2),v(i,new Oe(.31,56,36),t,0,-.27,0);for(let o of[-1,1])v(i,dt(.07,.4,.26,.03),t,o*.315,-.16,0);let s=v(i,new Oe(.318,56,24,0,Math.PI*2,0,.82),n,0,-.27,.012,Math.PI/2);s.castShadow=!1,v(i,wt(.075,.075,.03),Q("#23232a",.2,{clearcoat:1}),0,-.27,.325,Math.PI/2),v(i,new Oe(.055,28,18),Q("#101a4a",.03,{clearcoat:1,iridescence:.9,envMapIntensity:2}),0,-.27,.33);let r=new pe({color:"#fff3c4",emissive:"#ffe9a0",emissiveIntensity:.7});for(let o=0;o<8;o++){let a=o/8*Math.PI*2+.39;v(i,dt(.042,.042,.02,.008,2),r,Math.cos(a)*.15,-.27+Math.sin(a)*.15,.292,-Math.sin(a)*.45,Math.cos(a)*.45)}return i}function A_(){let i=ct(),t=je("#f2521b",.35),e=je("#a4dd5a",.4),n=je("#2490ea",.35),s=new te({color:"#e8f3fb",roughness:.06,transparent:!0,opacity:.34,clearcoat:1,side:de,envMapIntensity:1.6,depthWrite:!1});v(i,Wt([[0,-.55],[.35,-.55],[.37,-.53],[.44,.2]]),s),v(i,new se(.36,.012,8,60),Q("#d6e8f4",.15),0,-.54,0,Math.PI/2),v(i,Wt([[.27,.25],[.27,.215],[.46,.2],[.485,.21],[.485,.25],[.46,.27],[.27,.25]]),t),v(i,fe((()=>{let r=new Ge;return r.absellipse(0,.27,.25,.28,0,Math.PI*2),r})(),.035,.012),e,.06,.26,-.24,-.3,0,-.12);for(let r=-2;r<3;r++)v(i,dt(.34,.012,.01,.004,2),Q("#c9f08d",.4),.1,.5+r*.07,-.27-r*.0205,-.3,0,-.12);return v(i,ve([[-.45,.18,.1],[-.36,0,.38],[-.05,-.14,.52],[.28,0,.42],[.45,.18,.1]],.009),Q("#55565c",.35,{metalness:.8})),v(i,wt(.03,.03,.2),je("#e0263c"),-.06,-.138,.515,0,0,Math.PI/2+.05),v(i,new Oe(.14,32,18,0,Math.PI*2,Math.PI/2,Math.PI/2),(n.side=de,n),.3,-.42,.44,.3),v(i,ve([[.36,-.42,.4],[.42,-.2,.42],[.48,.06,.4],[.5,.12,.36]],.022),n),i}var Sn={744:p_,905:m_,212:__,302:y_,2032:x_,1705:v_,2049:S_,1393:b_,1428:T_,207:w_,806:E_,762:A_};var _i=null,af=null,bc=0,go=0;function cf(){if(_i)return _i;_i=new Ms({antialias:!0,alpha:!0,powerPreference:"low-power"}),_i.setPixelRatio(1),_i.shadowMap.enabled=!0,_i.shadowMap.type=Yi,_i.toneMapping=ds,_i.setScissorTest(!0);let i=new Ni(_i);return af=i.fromScene(new bs,.04).texture,i.dispose(),_i}var _o=()=>(cf(),af);function yo(i=1.08){let t=cf(),e=document.createElement("canvas"),n=e.getContext("2d"),s=0,r=0;return{domElement:e,setSize(o,a){let c=Math.min(Math.max(devicePixelRatio||1,1.25),2);s=Math.round(o*c),r=Math.round(a*c),e.width=s,e.height=r},render(o,a){s&&((s>bc||r>go)&&(bc=Math.max(bc,s),go=Math.max(go,r),t.setSize(bc,go,!1)),t.toneMappingExposure=i,t.setViewport(0,0,s,r),t.setScissor(0,0,s,r),t.render(o,a),n.clearRect(0,0,s,r),n.drawImage(t.domElement,0,go-r,s,r,0,0,s,r))}}}function hr(i,{quieta:t=!1,expo:e,env:n=.5,sol:s=[-4,6.5,5],fuerza:r=2.5,camY:o=2.4,dur:a=3,vista:c},l){let h=yo(e),u=h.domElement;u.setAttribute("aria-hidden","true"),i.prepend(u);let d=new wn,f=new Ve(24,1,.1,90);d.environment=_o(),d.environmentIntensity=n;let g=new Mn("#fff1d8",r);g.position.set(...s),g.castShadow=!0,g.shadow.mapSize.set(2048,2048),g.shadow.radius=5,g.shadow.normalBias=.02,Object.assign(g.shadow.camera,{left:-5,right:5,top:5,bottom:-3,near:.5,far:20}),d.add(g);let{pose:_,cosas:m={}}=l(d),p=0,b=!0,S=!0,M=0,R=0,E=0,I=0,P=0,T=-1,x=[],C={ly:1},U=new L,N=()=>{p||(p=requestAnimationFrame(z))};function B(K){let W=T>=0?(K-T)/a:-1;W>=1&&(T=-1,W=-1),_(K,W),f.position.set(I*.5,o-P*.15,12),f.lookAt(0,C.ly,0),h.render(d,f);let ot=i.clientWidth,Mt=i.clientHeight;for(let{id:vt,el:kt}of x){let qt=m[vt];qt&&(U.set(...qt.a),qt.o.localToWorld(U).project(f),kt.style.transform=`translate(${(U.x+1)/2*ot}px,${(1-U.y)/2*Mt}px) translate(-50%,-50%)`)}}function z(K){if(p=0,!!b){if(K-M<30&&!S){N();return}M=K,S=!1,I+=(R-I)*.1,P+=(E-P)*.1,B(t?0:K/1e3),t||N()}}function X(){let K=i.clientWidth,W=i.clientHeight;!K||!W||(h.setSize(K,W),f.aspect=K/W,C=c(K/W,K),f.fov=2*Math.atan(C.alto/24)*180/Math.PI,f.setViewOffset(K,W,(.5-C.fx)*K+C.cx*W/C.alto,(.5-C.fy)*W,K,W),f.updateProjectionMatrix(),S=!0,N())}return new ResizeObserver(X).observe(i),X(),new IntersectionObserver(([K])=>{b=K.isIntersecting,b&&(S=!0,N())}).observe(i),{canvas:u,seguir(K){x=K,S=!0,N()},mouse(K,W){R=K,E=W,S=!0,N()},saltar(){T<0&&!t&&(T=performance.now()/1e3)},foto(){return B(0),u.toDataURL("image/webp",.84)}}}function Tc(i,t,e,n,s=5,r=1){let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),c=a.createRadialGradient(32,32,0,32,32,32);c.addColorStop(0,"rgba(255,255,255,.75)"),c.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=c,a.fillRect(0,0,64,64);let l=new Un(o),h=[];for(let u=0;u<s;u++){let d=new si(new Xn({map:l,transparent:!0,depthWrite:!1,fog:!1}));i.add(d),h.push(d)}return u=>h.forEach((d,f)=>{let g=(u*.28+f/s)%1;d.position.set(t+Math.sin(g*5+f)*.06*r,e+g*.75*r,n),d.scale.setScalar((.14+g*.34)*r),d.material.opacity=Math.sin(g*Math.PI)*.5})}var eh=(i,t=40)=>new Oe(i,t,Math.round(t*.7)),lf=(i,t=.9)=>new te({color:i,roughness:t,sheen:.6,sheenRoughness:.6,sheenColor:new Xt("#fff2dc")}),Qe=(i,t,e,n,s,r,o=1,a=1,c=1)=>{let l=v(i,eh(e),t,n,s,r);return l.scale.set(o,a,c),l};function Ql(i,t,e=.2){let n=ct(),s=5,r=[],o=e*.95,a=new Ae,c=[],l=[],h=120;for(let d=0;d<=h;d++){let f=d/h*Math.PI*2,g=d/h*s%1,_=1-Math.abs(g-.5)*2,m=o*(.42+.58*_**1.3),p=1+.16*m/o;for(let[b,S]of[[1,0],[p,m],[p*.94,m],[.94,0]])c.push(Math.cos(f)*e*b,S,Math.sin(f)*e*b)}for(let d=0;d<h;d++)for(let f=0;f<4;f++){let g=d*4+f,_=d*4+(f+1)%4;l.push(g,_,g+4,_,_+4,g+4)}a.setAttribute("position",new ee(c,3)),a.setIndex(l),a.computeVertexNormals();let u=i.clone();u.side=de,u.bumpMap=null,v(n,a,u),v(n,new se(e*1,e*.09,12,60),i,0,e*.08,0,Math.PI/2);for(let d=0;d<s;d++){let f=(d+.5)/s*Math.PI*2;Qe(n,i,e*.1,Math.cos(f)*e*1.13,o*1.04,Math.sin(f)*e*1.13),Qe(n,t,e*.1,Math.cos(f)*e*1.04,o*.36,Math.sin(f)*e*1.04,1,1.25,1)}return n}function wc(i,t,e,n,s){let r=ct();return v(r,dt(i,t,e,.025),n,0,t/2,0),v(r,dt(i+.035,t*.2,e+.035,.018),n,0,t*.9,0),v(r,dt(i*.16,t+.012,e+.045,.01),s,0,t/2+.004,0),v(r,dt(i+.045,t+.012,e*.16,.01),s,0,t/2+.004,0),r}function th(i,t,e,n=1){for(let s of[-1,1])v(i,new se(.075*n,.026*n,12,36),t,s*.08*n,e+.05*n,0,0,.5,s*.5).scale.set(1.25,.8,1.5);Qe(i,t,.04*n,0,e+.03*n,0)}function hf({pelo:i,manta:t,oro:e,rojo:n,carga:s}){let r=ct(),o=[],a=i.clone();a.color.multiplyScalar(.82),Qe(r,i,.42,0,1.12,0,1.38,.86,.82),Qe(r,i,.29,.04,1.44,0,1.12,1,.8),Qe(r,i,.3,-.36,1.1,0,1,1,.85),Qe(r,i,.3,.36,1.1,0,1,1.02,.85),v(r,ve([[-.45,1.06,0],[-.68,1.02,0],[-.86,1.16,0],[-.93,1.42,0],[-.97,1.72,0]],.135),i),Qe(r,i,.15,-.5,1.08,0,1.3,1.1,1);let c=ct();c.position.set(-1,1.78,0),r.add(c),Qe(c,i,.175,0,0,0,1.15,1,.95),Qe(c,i,.125,-.2,-.055,0,1.25,.86,.95),Qe(c,a,.1,-.27,-.085,0,1,.72,1.02),Qe(c,i,.09,.04,.15,0,1.2,.8,1);let l=Q("#2a1a12",.25,{clearcoat:1}),h=Q("#ffffff",.3);for(let S of[-1,1]){Qe(c,l,.034,-.105,.035,S*.142,.85,1.2,.7),Qe(c,h,.01,-.122,.055,S*.163),v(c,new se(.043,.009,8,20,Math.PI),l,-.105,.045,S*.15,0,0,0),Qe(c,l,.011,-.35,-.05,S*.045);let M=Qe(c,i,.055,.1,.13,S*.13,.6,1.25,.45);M.rotation.x=S*.55}v(c,new se(.128,.014,10,44),n,-.15,-.03,0,0,Math.PI/2),v(c,ve([[-.15,.07,.115],[0,.1,.165],[.13,.02,.15]],.012),n),v(r,ve([[-1.12,1.7,.13],[-.9,1.32,.22],[-.5,1.3,.36],[-.12,1.42,.35]],.014),n);for(let[S,M,R]of[[-.4,.2,0],[-.34,-.2,2],[.38,.2,3],[.44,-.2,1]]){let E=ct();E.position.set(S,1,M),r.add(E),v(E,Wt([[.062,-.93],[.07,-.7],[.082,-.52],[.075,-.44],[.11,-.2],[.15,.05]],28),i),Qe(E,i,.085,0,-.5,0),Qe(E,a,.1,-.02,-.95,0,1.2,.55,1.05),o.push([E,R])}let u=v(r,ve([[.74,1.2,0],[.86,1.08,0],[.88,.86,0]],.025),i);Qe(r,a,.055,.88,.8,0,.8,1.7,.8);let d=Math.PI,f=v(r,new mn(.435,.435,.66,60,1,!0,-d/2-.15,d+.3),t,.03,1.13,0,0,0,Math.PI/2);f.rotation.set(Math.PI/2,Math.PI/2,0,"YXZ"),r.remove(f);let g=[];for(let S=0;S<=40;S++){let M=-1.75+S/40*3.5,R=Math.sin(M),E=Math.cos(M);g.push([R*.362,1.1+E*(Math.abs(M)<1.2?.42+.25*Math.max(0,Math.cos(M*1.3)):.42),M])}let _=[],m=[],p=[];g.forEach(([S,M],R)=>{for(let[E,I]of[[0,-.21],[1,.31]])_.push(I,M,S),m.push(E,R/40);if(R<40){let E=R*2;p.push(E,E+2,E+1,E+1,E+2,E+3)}});let b=new Ae;b.setAttribute("position",new ee(_,3)),b.setAttribute("uv",new ee(m,2)),b.setIndex(p),b.computeVertexNormals(),v(r,b,t);for(let S of[0,40])for(let M=0;M<10;M++)Qe(r,e,.02,-.19+M*.053,g[S][1]-.02,g[S][0],1,1.7,1);return s&&s(r),{g:r,cab:c,patas:o}}function uf(i,t){let e=ct(),n=new Ge;n.moveTo(-.3,.06),n.lineTo(.27,.06),n.quadraticCurveTo(.31,.2,.29,.36),n.quadraticCurveTo(.2,.33,.1,.36),n.quadraticCurveTo(0,.24,-.14,.2),n.quadraticCurveTo(-.32,.17,-.3,.06),v(e,fe(n,.23,.05),i);let s=new Ge;s.absellipse(0,0,.37,.15,0,Math.PI*2),v(e,fe(s,.085,.025),t,-.01,.04,0,Math.PI/2),Qe(e,t,.125,-.24,.105,0,1,.72,1.02);for(let r=0;r<4;r++)v(e,new Ue(.013,.13,6,12),t,-.1+r*.055,.255+r*.038,0,Math.PI/2,0,r%2?.22:-.22);return v(e,new mn(.095,.095,.02,30),Q("#2b2140",.9),.19,.4,0).scale.set(1,1,.95),e}function ff(i,t,e,n=1){let s=new Nn(.012,1,4),r=new Ln(s,new pe({roughness:.8}),i),o=new Ze,a=new Xt,c=n*7919,l=()=>(c=c*16807%2147483647)/2147483647;for(let h=0;h<i;h++){let u=l()*6.28,d=Math.sqrt(l())*t,f=e*(.6+l()*.7);o.position.set(Math.cos(u)*d,f/2,Math.sin(u)*d),o.rotation.set((l()-.5)*.9,0,(l()-.5)*.9),o.scale.set(1,f,1),o.updateMatrix(),r.setMatrixAt(h,o.matrix),r.setColorAt(h,a.set(["#6fbf4a","#8bd35f","#4f9f3d"][h%3]))}return r.castShadow=!0,r}function C_(){let i=ct(),t=new Ge;for(let o=0;o<16;o++){let a=o/16*Math.PI*2+Math.PI/2,c=o%2?.1:o%4?.2:.36;t[o?"lineTo":"moveTo"](Math.cos(a)*c,Math.sin(a)*c)}let e=new Ke({color:"#ffe9a6",toneMapped:!1,fog:!1}),n=new Zt(fe(t,.07,.02),e);i.add(n);let s=me(256,256,o=>{let a=o.createRadialGradient(128,128,0,128,128,128);a.addColorStop(0,"rgba(255,226,150,.85)"),a.addColorStop(.25,"rgba(255,210,120,.32)"),a.addColorStop(1,"rgba(255,200,110,0)"),o.fillStyle=a,o.fillRect(0,0,256,256)}),r=new si(new Xn({map:s,transparent:!0,depthWrite:!1,blending:fs,fog:!1}));return r.scale.setScalar(2.1),r.position.z=-.1,i.add(r),{g:i,e:n,halo:r}}function R_(i,{quieta:t=!1}={}){let e=yo(1.08),n=e.domElement;n.setAttribute("aria-hidden","true"),i.append(n);let s=new wn,r=new Ve(24,1,.1,80);s.fog=new Pi("#54399c",11.5,24),s.environment=_o(),s.environmentIntensity=.42;let o=new Mn("#ffe6bd",2.5);o.position.set(-3.5,6,6),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.radius=6,o.shadow.normalBias=.02,Object.assign(o.shadow.camera,{left:-5,right:5,top:4.5,bottom:-3,near:1,far:20}),s.add(o);let a=new Mn("#8f78ff",2.2);a.position.set(4,4,-5),s.add(a);let c=new pe({color:"#f0c39a",roughness:1}),l=(H,w,y,F,$,rt)=>{let j=new Zt(eh(1,96),c);return j.position.set(H,w,y),j.scale.set(F,$,rt),j.receiveShadow=!0,s.add(j),j};l(.4,-3,-.4,15,3,7),l(-7,-2.4,-8,9,3.3,4),l(6.5,-2.6,-9,10,4.2,4),l(0,-3.4,-13,16,4.9,4);let h=He("#ffc94f",.26),u=He("#e4e6ee",.22),d=He("#e79a6a",.26),f=je("#e8305a",.15),g=je("#3f7cff",.15),_=je("#22b573",.15),m=Q("#8f66f2",.45,{clearcoat:.4}),p=Q("#efe8ff",.5,{clearcoat:.3}),b=Q("#ffd84d",.45,{clearcoat:.4}),S=lf("#e0315a"),M=Q("#ff8fb4",.45,{clearcoat:.4}),R=Q("#3fbf8a",.45,{clearcoat:.4}),E=ct();s.add(E);let I=new te({side:de,roughness:.85,map:me(256,512,(H,w,y)=>{H.fillStyle="#7446e6",H.fillRect(0,0,w,y),H.fillStyle="#ffce54",H.fillRect(0,0,14,y),H.fillRect(w-14,0,14,y),H.fillRect(0,0,w,16),H.fillRect(0,y-16,w,16),H.fillStyle="#e0315a",H.fillRect(26,0,10,y),H.fillRect(w-36,0,10,y);for(let F=40;F<y;F+=54)H.fillStyle="#ffce54",H.save(),H.translate(w/2,F),H.rotate(Math.PI/4),H.fillRect(-15,-15,30,30),H.fillStyle="#fff",H.fillRect(-6,-6,12,12),H.restore()})}),P=hf({pelo:lf("#dca868"),manta:I,oro:h,rojo:S,carga(H){let w=wc(.4,.34,.34,b,m);w.position.set(.03,1.68,0),w.rotation.y=.3,th(w,m,.35,1.1),H.add(w);let y=wc(.3,.3,.24,M,p);y.position.set(.2,1,.46),y.rotation.set(-.08,-.1,.06),th(y,p,.31,.8),H.add(y);let F=wc(.26,.24,.22,R,b);F.position.set(-.13,1.03,.46),F.rotation.set(-.08,.1,-.05),th(F,b,.25,.7),H.add(F)}});P.g.scale.setScalar(1.16),P.g.rotation.y=.32,P.g.position.set(.5,-.06,-.55),E.add(P.g);let T=Ql(h,f,.15);T.position.set(.03,.13,0),T.rotation.z=-.12,P.cab.add(T);let x=[];[[2.02,.1,.66,.62,.6,m,b,h,f,.2],[2.72,-.35,.56,.92,.54,p,m,u,g,-.25],[2.78,.52,.5,.42,.5,b,M,d,_,-.1]].forEach(([H,w,y,F,$,rt,j,Nt,pt,Ft])=>{let Ut=wc(y,F,$,rt,j);Ut.position.set(H,-.03,w),Ut.rotation.y=Ft;let mt=Ql(Nt,pt,.19);mt.position.y=F+.03,Ut.add(mt),x.push(mt),E.add(Ut)});let C=uf(Q("#ff5f7e",.6,{clearcoat:.2}),p),U=uf(Q("#ff5f7e",.6,{clearcoat:.2}),p);C.position.set(-.78,.03,1.02),C.rotation.y=.55,U.position.set(-.4,.02,1.22),U.rotation.y=.35,E.add(C,U);for(let[H,w]of[[C,1],[U,2]]){let y=ff(46,.08,.26,w);y.position.set(.19,.36,0),H.add(y)}let N=ff(240,.26,.24,5);N.position.set(-1.32,-.02,.72),E.add(N);let B=ct();v(B,Wt([[0,0],[.17,0],[.18,.01],[.24,.3],[.25,.31],[.235,.31],[.17,.03]]),je("#4aa8ff",.3)),v(B,new pn(.226,40),new te({color:"#a8e4ff",roughness:.04,clearcoat:1,envMapIntensity:2}),0,.262,0,-Math.PI/2),v(B,new se(.243,.014,10,50),p,0,.31,0,Math.PI/2),B.position.set(-1.05,-.02,1.32),E.add(B);let z=Sn[302]();z.scale.multiplyScalar(.46),z.position.set(1.42,.2,1.02),z.rotation.y=.55,E.add(z);let X=Sn[2032]();X.scale.multiplyScalar(.6),X.position.set(2.14,.3,.72),X.rotation.set(-.24,-.12,.05),E.add(X);let K=v(E,eh(.21,48),new te({map:null,color:"#fff",roughness:.45,clearcoat:.3}),.82,.18,1.28);Sn[212]().traverse(w=>{!K.material.map&&w.material?.map&&w.geometry.type==="SphereGeometry"&&(K.material.map=w.material.map)}),K.rotation.set(.4,.7,.2);let W=new pe({color:"#21124f",roughness:1,fog:!1}),ot=ct();s.add(ot);let Mt=[];for(let H=0;H<3;H++){let w=hf({pelo:W,manta:W,oro:W,rojo:W,carga(y){v(y,new Ue(.17,.42,8,20),W,.03,1.95,0),Qe(y,W,.15,.02,2.42,0);let F=Ql(W,W,.13);F.position.set(.02,2.52,0),y.add(F)}});w.g.scale.setScalar(.44),w.g.position.x=H*1.35,ot.add(w.g),Mt.push(w)}ot.traverse(H=>{H.castShadow=H.receiveShadow=!1}),ot.position.set(-2.6,.93,-8.2);let vt=C_();vt.g.position.set(-1.62,2.62,-2.5),s.add(vt.g);let kt=170,qt=new Float32Array(kt*3),le=4242,Kt=()=>(le=le*16807%2147483647)/2147483647;for(let H=0;H<kt;H++)qt.set([(Kt()-.5)*34,1.6+Kt()*9,-17-Kt()*3],H*3);let it=new Ae;it.setAttribute("position",new tn(qt,3));let st=[0,1].map(H=>{let w=it.clone();w.setDrawRange(H*kt/2,kt/2);let y=new Vr(w,new js({color:"#fff",size:H?.13:.085,transparent:!0,opacity:.9,fog:!1}));return s.add(y),y}),St=0,Tt=!0,Pt=!0,Ht=0,ge=0,D=0,G=0,Y=0,Z=-1,J=()=>{St||(St=requestAnimationFrame(k))};function ut(H){P.cab.rotation.z=Math.sin(H*.8)*.06,P.cab.rotation.y=Math.sin(H*.5)*.16,P.g.position.y=-.06+Math.abs(Math.sin(H*.9))*.012,x.forEach((y,F)=>{y.position.y=[.62,.92,.42][F]+.06+Math.max(0,Math.sin(H*1.1-F*.9))*.1,y.rotation.y=H*.35+F});let w=1+Math.sin(H*1.6)*.06;vt.e.rotation.z=Math.sin(H*.4)*.1,vt.halo.scale.setScalar(2.1*w),st[0].material.opacity=.6+Math.sin(H*1.3)*.35,st[1].material.opacity=.65-Math.sin(H*1.3)*.3,ot.position.x=1.2-(H*.09+2.6)%9,Mt.forEach((y,F)=>{y.g.position.y=Math.abs(Math.sin(H*1.5+F))*.03,y.patas.forEach(([$,rt])=>$.rotation.z=Math.sin(H*1.5+F+rt*1.57)*.22)}),K.position.y=.18+(Z>=0?Math.abs(Math.sin((H-Z)*5))*Math.max(0,.5-(H-Z)*.3):0),Z>=0&&H-Z>1.7&&(Z=-1)}function at(H){ut(H),r.position.set(G*.45,1.55-Y*.16,12),r.lookAt(0,1.18,0),e.render(s,r)}function k(H){if(St=0,!!Tt){if(H-Ht<30&&!Pt){J();return}Ht=H,Pt=!1,G+=(ge-G)*.1,Y+=(D-Y)*.1,at(t?0:H/1e3),t||J()}}function lt(){let H=i.clientWidth,w=i.clientHeight;if(!H||!w)return;e.setSize(H,w),r.aspect=H/w;let y=H/w>2.1,F=y?Math.max(3.55,8.6/r.aspect):Math.max(3.6,5/r.aspect);r.fov=2*Math.atan(F/2/12)*180/Math.PI;let $=w/F,rt=y?.66:.5;r.setViewOffset(H,w,(.5-rt)*H+.95*$,y?0:-.02*w,H,w),vt.g.position.set(y?-1.62:-1.25,y?2.62:2.95,-2.5),r.updateProjectionMatrix(),Pt=!0,J()}return new ResizeObserver(lt).observe(i),lt(),new IntersectionObserver(([H])=>{Tt=H.isIntersecting,Tt&&(Pt=!0,J())}).observe(i),{canvas:n,mouse(H,w){ge=H,D=w,Pt=!0,J()},saltar(){Z<0&&!t&&(Z=performance.now()/1e3)},foto(){return at(0),n.toDataURL("image/webp",.86)}}}var xo=(i,t=40)=>new Oe(i,t,Math.round(t*.7)),Ts=(i,t={})=>new te({color:i,roughness:.24,clearcoat:.8,clearcoatRoughness:.18,...t}),df=()=>Q("#1d1f24",.5);function I_(){let i=ct(),t=8,e=1.5,n=.56,s=10,r=160,o=[],a=[],c=[];for(let _=0;_<=s;_++)for(let m=0;m<=r;m++){let p=_/s,b=m/r*Math.PI*2,S=m/r*t%1,M=Math.sin(S*Math.PI),R=e*p*(1-.045*M*p);o.push(Math.cos(b)*R,n*(1-p**1.75)+.05*M*p*p,Math.sin(b)*R),a.push(m/r,1-p*.82)}let l=(s+1)*(r+1);for(let _=0;_<=r;_++)for(let m of[0,1]){let p=_/r*Math.PI*2,b=_/r*t%1,S=Math.sin(b*Math.PI),M=e*(1-.045*S)+m*.015;o.push(Math.cos(p)*M,.05*S-m*(.15+.05*S),Math.sin(p)*M),a.push(_/r,m?0:.18)}for(let _=0;_<s;_++)for(let m=0;m<r;m++){let p=_*(r+1)+m;c.push(p,p+1,p+r+1,p+1,p+r+2,p+r+1)}for(let _=0;_<r;_++){let m=l+_*2;c.push(m,m+2,m+1,m+2,m+3,m+1)}let h=new Ae;h.setAttribute("position",new ee(o,3)),h.setAttribute("uv",new ee(a,2)),h.setIndex(c),h.computeVertexNormals();let u=(_,m,p,b)=>{_.save(),_.translate(m,p),_.scale(b,b),_.lineWidth=5,_.beginPath(),_.moveTo(0,0),_.quadraticCurveTo(6,-26,-2,-52),_.stroke(),_.lineWidth=6;for(let S of[-2.9,-2.4,-1.7,-1,-.4,.1])_.beginPath(),_.moveTo(-2,-52),_.quadraticCurveTo(-2+Math.cos(S)*20,-52+Math.sin(S)*22-5,-2+Math.cos(S)*34,-52+Math.sin(S)*20+14),_.stroke();_.restore()},d=me(2048,512,(_,m,p)=>{let b=_.createLinearGradient(0,0,0,p);b.addColorStop(0,"#0f5fd6"),b.addColorStop(.45,"#1590ea"),b.addColorStop(.72,"#22c3dd"),b.addColorStop(1,"#17b3c9"),_.fillStyle=b,_.fillRect(0,0,m,p),_.strokeStyle=_.fillStyle="#0b2c50",_.lineCap="round";for(let S=0;S<32;S++)u(_,S*64+32,378,.95+S%3*.14);_.fillRect(0,374,m,9);for(let S=0;S<32;S++)u(_,S*64+10,484,.7+S%2*.16);for(let S=0;S<8;S++)_.fillStyle="rgba(255,255,255,.35)",_.fillRect(S*m/8,0,3,p);_.fillStyle="#fff",_.fillRect(0,p-14,m,14)});d.wrapS=Je;let f=ct();f.position.y=2.35,i.add(f),v(f,h,new te({map:d,roughness:.7,side:de,sheen:.3}));let g=Q("#f7f8fa",.35,{clearcoat:.5});v(f,xo(.05),g,0,n+.03,0);for(let _=0;_<t;_++){let m=_/t*Math.PI*2;v(f,ve([[0,n-.06,0],[Math.cos(m)*.8,n*.6,Math.sin(m)*.8],[Math.cos(m)*1.46,.02,Math.sin(m)*1.46]],.011,16),g)}return v(i,wt(.036,.036,2.95),g,0,1.42,0),v(i,wt(.05,.05,.16),g,0,1.15,0),i}function P_(){let i=ct(),t=je("#1f7a55",.42),e=Q("#f5f6f4",.5,{clearcoat:.2}),n=df();v(i,dt(1,.6,.62,.07),t,0,.32,0),v(i,dt(1.04,.08,.66,.03),n,0,.63,0),v(i,dt(1.04,.15,.66,.06),e,0,.73,0);for(let s of[-.3,0,.3])v(i,dt(.24,.06,.56,.028),e,s,.81,0);v(i,ve([[-.54,.62,0],[-.55,.85,0],[-.5,1.12,0],[-.38,1.19,0],[0,1.2,0],[.38,1.19,0],[.5,1.12,0],[.55,.85,0],[.54,.62,0]],.032),n),v(i,wt(.045,.045,.34),n,0,1.2,0,0,0,Math.PI/2);for(let s of[-1,1])v(i,wt(.07,.07,.05),n,s*.54,.62,0,0,0,Math.PI/2);return v(i,dt(.3,.035,.03,.012),Q("#3a3d44",.3),0,.63,.335),v(i,dt(.14,.1,.03,.012),Q("#155a3e",.5),-.34,.08,.305),i}function D_(){let i=ct(),t=df(),e=new te({color:"#4fa8ee",roughness:.75,side:de,sheen:.5,sheenColor:new Xt("#d6efff")}),n=(r,o,a=.022)=>v(i,ve([r,r.map((c,l)=>(c+o[l])/2),o],a,8),t);for(let r of[-1,1])n([r*.42,0,.36],[r*.4,.62,-.18]),n([r*.42,0,-.36],[r*.42,.66,.34]),n([r*.4,.5,-.22],[r*.42,1.32,-.5]),n([r*.42,.66,.34],[r*.42,.78,-.3]);n([-.42,.02,.36],[.42,.42,.33]),n([.42,.02,.36],[-.42,.42,.33]),n([-.42,.02,-.36],[.42,.42,-.3]),n([.42,.02,-.36],[-.42,.42,-.3]),((r,o,a,c)=>{let l=[],h=[],u=[],g=new Di(a.map(m=>new L(...m)));for(let m=0;m<=14;m++){let p=m/14,b=g.getPoint(p),S=r+(o-r)*p;for(let M=0;M<=14;M++){let R=M/14*2-1;l.push(R*S,b.y-(1-R*R)*c,b.z-(1-R*R)*c*.6),h.push(M/14,p)}}for(let m=0;m<14;m++)for(let p=0;p<14;p++){let b=m*15+p;u.push(b,b+1,b+14+1,b+1,b+14+2,b+14+1)}let _=new Ae;_.setAttribute("position",new ee(l,3)),_.setAttribute("uv",new ee(h,2)),_.setIndex(u),_.computeVertexNormals(),v(i,_,e)})(.4,.41,[[0,.47,.4],[0,.45,.1],[0,.46,-.16],[0,.62,-.26],[0,.95,-.38],[0,1.34,-.51]],.05);for(let r of[-1,1])v(i,dt(.15,.022,.66,.01),e,r*.43,.75,.02,.19);return v(i,new se(.062,.012,10,30),t,.43,.71,.24,Math.PI/2+.19),v(i,wt(.05,.045,.14),Q("#ffcf3a",.3,{clearcoat:.8}),.43,.73,.24),i}function nh(i){let t=ct(),e=.3,n=.125,s=new se(e,n,28,96),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),c=r.getY(o),l=r.getZ(o),h=Math.atan2(c,a),u=Math.hypot(a,c),d=1-.012*Math.max(0,Math.cos(h*22))*(u<e?2.2:1);r.setXYZ(o,a*d,c*d,l)}return s.computeVertexNormals(),v(t,s,Ts(i)),v(t,new se(e+n-.002,.006,6,96),Ts(i)),v(t,wt(.018,.022,.035),Ts("#ffffff"),.3,.08,n),t}function L_(i){let t=ct(),e=Ts(i),n=1.75,s=5;for(let o=0;o<s;o++)v(t,new Ue(.074,n-.5,10,24),e,.13,0,(o-(s-1)/2)*.128,0,0,Math.PI/2);let r=v(t,new Ue(.11,.44,12,28),e,-.73,.03,0,Math.PI/2);return r.scale.x=1.45,v(t,dt(n,.03,.7,.014),e,0,-.02,0),v(t,new Ue(.05,.54,8,20),e,.82,0,0,Math.PI/2),t}function U_(i,t){let e=me(768,384,(n,s,r)=>{for(let o=0;o<6;o++)n.fillStyle=o%2?"#fdfdfd":Array.isArray(i)?i[o/2]:i,n.fillRect(o*s/6,0,s/6+1,r);n.fillStyle="#fff",n.fillRect(0,0,s,26),n.fillRect(0,r-26,s,26)});return new Zt(xo(t,56),new te({map:e,roughness:.24,clearcoat:.8,clearcoatRoughness:.2}))}function N_(){let i=ct(),t=.5,e=.112;for(let[s,r]of[["#f0189a",.1],["#ffe61c",.27],["#1a86e0",.44]])v(i,new se(t,e,28,110),Ts(s),0,r,0,Math.PI/2),v(i,new se(t+e-.002,.005,6,110),Ts(s),0,r,0,Math.PI/2);v(i,wt(t,t,.04,72),Ts("#f0189a",{roughness:.45}),0,.05,0);let n=new Zt(new pn(t-.02,72),new te({color:"#5fd8f2",transparent:!0,opacity:.72,roughness:.06,clearcoat:1}));return n.rotation.x=-Math.PI/2,n.position.y=.33,n.receiveShadow=!0,i.add(n),i}function F_(){let i=ct(),t=me(256,256,n=>{n.fillStyle="#ecdcb6",n.fillRect(0,0,256,256);for(let s=0;s<256;s+=6)for(let r=0;r<256;r+=10)n.fillStyle=(s/6+r/10)%2?"rgba(150,115,60,.2)":"rgba(255,255,255,.35)",n.fillRect(r,s,8,3)});t.wrapS=t.wrapT=Je,t.repeat.set(9,3);let e=new te({map:t,roughness:.85,side:de});return v(i,Wt([[.44,-.035],[.4,-.005],[.3,.012],[.2,.02],[.19,.06],[.18,.15],[.14,.21],[.07,.235],[0,.238]],72),e),v(i,new mn(.187,.197,.055,60,1,!0),Q("#1d1b22",.7,{side:de}),0,.058,0),v(i,new se(.425,.008,8,80),Q("#1d1b22",.7),0,-.022,0,Math.PI/2),i}function O_(){let i=ct(),t=Q("#a77a4b",.9),e=Q("#8d6239",.95),n=new pe({color:"#35a853",roughness:.65,side:de}),s=new pe({color:"#5cc45e",roughness:.65,side:de}),r=new Di([[0,-.2,0],[.12,.8,0],[-.02,1.9,0],[-.42,3,0]].map(c=>new L(...c)));for(let c=0;c<17;c++){let l=r.getPoint(c/17),h=r.getTangent(c/17);v(i,wt(.125-c*.0028,.1-c*.0028,.215,20),c%2?t:e,l.x,l.y,l.z).quaternion.setFromUnitVectors(new L(0,1,0),h)}let o=ct();o.position.set(-.45,3.05,0),i.add(o);let a=[];for(let c=0;c<9;c++){let h=[],u=[];for(let m=0;m<=26;m++){let p=m/26,b=Math.sin(Math.min(1,p*1.15+.06)*Math.PI)*.2*(m%2?.62:1)+.012,S=.42*Math.sin(p*1.5)-1.05*p*p;if(h.push(p*1.35,S-b*.55,-b,p*1.35,S,0,p*1.35,S-b*.55,b),m<26){let M=m*3;u.push(M,M+3,M+1,M+1,M+3,M+4,M+1,M+4,M+2,M+2,M+4,M+5)}}let f=new Ae;f.setAttribute("position",new ee(h,3)),f.setIndex(u),f.computeVertexNormals();let g=ct();g.rotation.y=c/9*Math.PI*2+.3;let _=v(g,f,c%2?n:s);_.rotation.z=c%3*.16,o.add(g),a.push(_)}for(let c of[0,2.1,4.2])v(o,xo(.1),Q("#6b4526",.7),Math.cos(c)*.13,-.1,Math.sin(c)*.13);return{g:i,hojas:a}}function B_(){let i=me(512,512,t=>{t.fillStyle="#808080",t.fillRect(0,0,512,512);for(let e=0;e<420;e++){let n=Math.random()*512,s=Math.random()*512,r=26+Math.random()*80,o=Math.random()>.5?255:0;for(let a of[0,-512])for(let c of[0,-512])t.strokeStyle=`rgba(${o},${o},${o},.12)`,t.lineWidth=3+Math.random()*6,t.beginPath(),t.moveTo(n+a,s+c),t.quadraticCurveTo(n+r/2+a,s-9+c,n+r+a,s+c),t.stroke()}});return i.colorSpace=Bn,i.wrapS=i.wrapT=Je,i}function z_(i,{quieta:t=!1}={}){let e=yo(1.1),n=e.domElement;n.setAttribute("aria-hidden","true"),i.prepend(n);let s=new wn,r=new Ve(24,1,.1,90);s.fog=new Pi("#c9f1fb",15,46),s.environment=_o(),s.environmentIntensity=.62;let o=new Mn("#fff0cf",2.9);o.position.set(-5.6,6.6,.9),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.radius=5,o.shadow.normalBias=.02,Object.assign(o.shadow.camera,{left:-6,right:6,top:5,bottom:-4,near:1,far:20}),s.add(o);let a=new Mn("#fff7e6",1.15);a.position.set(1,3,8),s.add(a);let c=me(512,512,G=>{G.fillStyle="#fbe0a6",G.fillRect(0,0,512,512);for(let Y=0;Y<9e3;Y++)G.fillStyle=`rgba(${Math.random()>.5?"196,146,78":"255,250,226"},${Math.random()*.3})`,G.fillRect(Math.random()*512,Math.random()*512,2,2)});c.wrapS=c.wrapT=Je,c.repeat.set(70,14);let l=new Zt(xo(1,160),new pe({map:c,roughness:1}));l.position.set(0,-3,-.4),l.scale.set(40,3,7),l.receiveShadow=!0,l.material.envMap=s.environment,l.material.envMapIntensity=.26,l.material.color.setScalar(1.42),s.add(l);let h=B_();h.repeat.set(16,12);let u=me(8,256,(G,Y,Z)=>{let J=G.createLinearGradient(0,0,0,Z);J.addColorStop(0,"#0f86c4"),J.addColorStop(.5,"#16a5cf"),J.addColorStop(.86,"#3fd0d8"),J.addColorStop(1,"#a5f0e4"),G.fillStyle=J,G.fillRect(0,0,Y,Z)}),d=new Zt(new ke(90,34),new te({map:u,bumpMap:h,bumpScale:2.6,roughness:.16,clearcoat:.6,envMapIntensity:.9}));d.rotation.x=-Math.PI/2,d.position.set(0,-.14,-19),d.receiveShadow=!0,s.add(d);let f=[0,1].map(G=>{let Y=[],Z=[];for(let k=0;k<=150;k++){let lt=-11+k/150*22,H=-.4-7*.295*Math.sqrt(Math.max(0,1-(lt/11.9)**2))+Math.sin(lt*1.7+G*2)*.07+Math.sin(lt*3.9+G)*.03,w=.07+.05*Math.sin(lt*5+G*3);Y.push(lt,0,H-w-G*.06,lt,0,H+w),k<150&&Z.push(k*2,k*2+1,k*2+2,k*2+1,k*2+3,k*2+2)}let ut=new Ae;ut.setAttribute("position",new ee(Y,3)),ut.setIndex(Z);let at=new Zt(ut,new Ke({color:"#fff",transparent:!0,opacity:.9,side:de,depthWrite:!1}));return at.position.y=-.12,s.add(at),at}),g=me(256,256,G=>{let Y=G.createRadialGradient(128,128,0,128,128,128);Y.addColorStop(0,"rgba(255,250,214,1)"),Y.addColorStop(.23,"rgba(255,243,180,1)"),Y.addColorStop(.26,"rgba(255,240,170,.45)"),Y.addColorStop(1,"rgba(255,240,170,0)"),G.fillStyle=Y,G.fillRect(0,0,256,256)}),_=new si(new Xn({map:g,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}));s.add(_);let m=new pe({color:"#fff",emissive:"#dff4ff",emissiveIntensity:.45,roughness:1,fog:!1}),p=[[-21,2.2,-22,1],[3.2,3.9,-24,.75],[11,2.7,-22,1.15],[-.4,1.9,-26,.55]].map(([G,Y,Z,J])=>{let ut=ct();for(let[at,k,lt]of[[0,0,.8],[.85,-.1,.6],[-.85,-.12,.58],[.35,.35,.55],[1.45,-.22,.36],[-1.4,-.25,.34]]){let H=new Zt(xo(lt,24),m);H.position.set(at,k,0),H.scale.y=.72,ut.add(H)}return ut.position.set(G,Y,Z),ut.scale.setScalar(J),ut.userData.x=G,s.add(ut),ut}),b=ct(),S=(G,Y)=>{let Z=new Ge(G.map(J=>new ft(...J)));b.add(new Zt(new to(Z),new Ke({color:Y,side:de})))};S([[-.55,0],[.6,0],[.42,-.2],[-.4,-.2]],"#e8433f"),S([[.03,.08],[.03,1.35],[.62,.08]],"#ffffff"),S([[-.03,.08],[-.03,1.15],[-.45,.08]],"#ffd84d"),b.position.set(5.5,.02,-17),s.add(b);let M=O_();M.g.position.set(3.75,-.15,-1.5),M.g.scale.setScalar(.98),s.add(M.g);let R=.5,E={},I=(G,Y,Z,J,ut,at=0,k=1,lt=0,H=0)=>(Y.position.set(Z,J,ut),Y.rotation.set(lt,at,H),Y.scale.multiplyScalar(k),s.add(Y),G&&(E[G]={o:Y,y:J}),Y);I(1733,I_(),1,-.05,-.75,.3,.93,.05,.13),I(972,D_(),.62,0,.1,.42,.9);let P=F_();P.position.set(.02,1.36,-.5),P.rotation.set(-.32,0,.14),P.scale.setScalar(.82),E[972].o.add(P),I(1709,P_(),1.78,-.03,.42,-.32,.78);let T=ct();for(let[G,Y,Z]of[["#17b4e8",.12,0],["#c5e01c",.345,.05]]){let J=nh(G);J.rotation.x=Math.PI/2,J.position.set(Z,Y,0),T.add(J)}let x=nh("#ff5a1f");x.rotation.set(-.32,.1,0),x.position.set(.06,.8,-.06),T.add(x),I(862,T,2.86,-.05,.38,-.3,.95);let C=I(1708,L_("#ff3f97"),-1.15,-.03,-3.6,.5,1.05);I(null,nh("#ffd21f"),4.4,-.06,-4.6,0,.8,Math.PI/2);let U=I(2838,N_(),-.52,-.02,.8,0,1.12),N=I(868,U_("#ff8a1e",.3),-.5,R,.76,0,.8);N.rotation.set(.5,.4,.35);let B=Sn[207]();I(207,B,1.2,.24,1.12,.1,.52,-1.02,.2);let z=Sn[762]();I(762,z,2.42,.24,1.12,-.35,.48);let X=new Ge;for(let G=0;G<10;G++){let Y=G/10*Math.PI*2,Z=G%2?.05:.125;X[G?"lineTo":"moveTo"](Math.cos(Y)*Z,Math.sin(Y)*Z)}v(s,fe(X,.05,.018),Q("#ff7f5c",.8),.25,-.01,1.42,-Math.PI/2,0,.4);let K=0,W=!0,ot=!0,Mt=0,vt=0,kt=0,qt=0,le=0,Kt=-1,it=[],st=()=>{K||(K=requestAnimationFrame(ge))},St=new L,Tt={1733:[0,2.62,.9],1709:[0,1.3,0],972:[0,1.75,-.5],862:[.1,1.3,0],1708:[0,.35,0],868:[0,0,0],2838:[0,.1,.62],207:[0,.3,0],762:[0,.9,0]};function Pt(G){h.offset.set(G*.006,-G*.016),f.forEach((Z,J)=>{let ut=Math.sin(G*.75+J*1.9);Z.position.z=ut*.13,Z.material.opacity=.5+ut*.35}),C.position.y=-.03+Math.sin(G*1.1)*.035,C.rotation.z=Math.sin(G*.9)*.035,C.rotation.x=Math.cos(G*.8)*.04,C.rotation.y=.5+Math.sin(G*.25)*.12,p.forEach((Z,J)=>Z.position.x=Z.userData.x+Math.sin(G*.03+J)*1.6),b.position.x=5.5+Math.sin(G*.045)*2.4,b.rotation.z=Math.sin(G*.8)*.04,M.hojas.forEach((Z,J)=>Z.rotation.x=Math.sin(G*1.1+J)*.05),E[1733].o.rotation.x=.05+Math.sin(G*.8)*.008;let Y=Kt>=0?G-Kt:-1;N.position.y=R+(Y<0?Math.sin(G*1.3)*.018:0)+(Y>=0?Math.abs(Math.sin(Y*4.4))*Math.max(0,1-Y*.5):0),Y>=0&&(N.rotation.y=.4+Y*2.4*Math.max(0,1-Y*.25)),Y>2.1&&(Kt=-1)}function Ht(G){Pt(G),r.position.set(qt*.5,3-le*.15,12),r.lookAt(0,1.2,0),e.render(s,r);let Y=i.clientWidth,Z=i.clientHeight;for(let{id:J,el:ut}of it){let at=Tt[J];St.set(...at),J===868?St.set(0,0,0).add(N.position).add(new L(0,.36,0)):E[J].o.localToWorld(St),St.project(r),ut.style.transform=`translate(${(St.x+1)/2*Y}px,${(1-St.y)/2*Z}px) translate(-50%,-50%)`}}function ge(G){if(K=0,!!W){if(G-Mt<30&&!ot){st();return}Mt=G,ot=!1,qt+=(vt-qt)*.1,le+=(kt-le)*.1,Ht(t?0:G/1e3),t||st()}}function D(){let G=i.clientWidth,Y=i.clientHeight;if(!G||!Y)return;e.setSize(G,Y),r.aspect=G/Y;let Z=G/Y>1.9,J=Z?Math.max(3.95,9/r.aspect):Math.max(3.9,5.5/r.aspect);r.fov=2*Math.atan(J/2/12)*180/Math.PI;let ut=Y/J;r.setViewOffset(G,Y,(.5-(Z?.67:.5))*G+1.35*ut,-.045*Y,G,Y),r.updateProjectionMatrix(),_.position.set(Z?-3.6:-2.6,Z?3.5:3.4,-24),_.scale.setScalar(Z?5.4:4.6),C.position.x=Z?-1.15:-.75,ot=!0,st()}return new ResizeObserver(D).observe(i),D(),new IntersectionObserver(([G])=>{W=G.isIntersecting,W&&(ot=!0,st())}).observe(i),{canvas:n,seguir(G){it=G,ot=!0,st()},mouse(G,Y){vt=G,kt=Y,ot=!0,st()},saltar(){Kt<0&&!t&&(Kt=performance.now()/1e3)},foto(){return Ht(0),n.toDataURL("image/webp",.84)}}}var ci=(i,t=32)=>new Oe(i,t,Math.round(t*.7)),vo=()=>Q("#18181b",.4,{clearcoat:.35}),ws=i=>()=>(i=i*16807%2147483647)/2147483647,Fi=(i="#f2fbff",t=.26)=>new te({color:i,roughness:.05,transparent:!0,opacity:t,clearcoat:1,side:de,envMapIntensity:1.6,depthWrite:!1}),gf=(i,t,e,n=1024,s=512)=>me(n,s,r=>{let o=ws(99);for(let a=0;a<e;a++){let c=a*s/e;r.fillStyle=i[a%i.length],r.fillRect(0,c,n,s/e);for(let l=0;l<26;l++){r.strokeStyle=t[l%t.length],r.lineWidth=.8+o()*2;let h=c+o()*s/e;r.beginPath();for(let u=0;u<=n;u+=32)r.lineTo(u,Math.min(c+s/e-3,Math.max(c+3,h+Math.sin(u/120+l)*4)));r.stroke()}r.fillStyle="rgba(40,18,6,.55)",r.fillRect(0,c,n,3)}});function G_(){let i=ct(),t=Q("#f4f5f6",.35,{clearcoat:.35}),e=He("#d3d4d8",.25),n=vo();v(i,Wt([[0,0],[.23,0],[.24,.015],[.24,.16]]),e),v(i,Wt([[.243,.16],[.246,.18],[.246,1.05],[.235,1.13],[.19,1.2]]),t),v(i,Wt([[.185,1.19],[.2,1.2],[.2,1.29],[.18,1.3]]),n),v(i,Wt([[.178,1.3],[.185,1.31],[.182,1.56],[.165,1.6],[0,1.605]]),e);for(let r of[.42,1])v(i,new se(.246,.02,10,60),n,0,r,0,Math.PI/2),v(i,dt(.14,.1,.09,.02),n,-.3,r,0);let s=v(i,ve([[-.35,1.06,0],[-.42,1,0],[-.42,.44,0],[-.35,.37,0]],.042),n);return s.scale.z=1.25,i}function ih(i,t){let e=ct(),n=He("#d8d9dc",.22);if(v(e,Wt([[0,0],[.13,0],[.16,.02],[.185,.11],[.18,.22],[.158,.32],[.165,.39]]),Q(i,.4,{clearcoat:.35})),v(e,Wt([[.166,.385],[.182,.42],[.18,.435],[.168,.43],[.15,.36],[.14,.3]]),n),t){let s=me(128,128,r=>{r.fillStyle="#6f8f2c",r.fillRect(0,0,128,128);let o=ws(7);for(let a=0;a<900;a++)r.fillStyle=["#8fae3f","#4f6a1c","#a9bf5c"][a%3],r.fillRect(o()*128,o()*128,3,2)});v(e,new pn(.158,32),new pe({map:s,roughness:1}),0,.385,0,-Math.PI/2+.1),v(e,ve([[-.02,.2,0],[.05,.5,.02],[.1,.66,.03],[.2,.74,.05]],.015),n),v(e,dt(.05,.018,.03,.008),n,.21,.747,.053,0,0,.35)}return e}function k_(){let i=ct(),t=He("#d2d3d6",.24),e=vo();v(i,Wt([[0,0],[.33,0],[.345,.02],[.34,.1],[.32,.13]]),e),v(i,Wt([[.325,.13],[.322,.16],[.3,.5],[.255,.82],[.22,.93]]),t),v(i,Wt([[.225,.925],[.215,.96],[.12,1],[0,1.005]]),e),v(i,dt(.12,.03,.07,.012),e,.1,1,0);let n=v(i,new Nn(.1,.2,24,1),t,-.27,.85,0,0,0,.95);n.scale.z=.75;let s=v(i,ve([[.18,.95,0],[.36,1,0],[.5,.92,0],[.54,.7,0],[.5,.42,0],[.4,.2,0],[.32,.14,0]],.045),e);return s.scale.z=1.3,v(i,dt(.09,.035,.02,.008),Q("#e02a2a",.3,{emissive:"#c01010",emissiveIntensity:.6}),-.03,.06,.335),v(i,wt(.03,.03,.03),t,.13,.06,.32,Math.PI/2),i}function V_(){let i=ct(),t=Q("#e0bd7c",.6),e=Q("#8d5332",.6),n=dt(.115,.035,.115,.015,3);for(let s=-3;s<4;s++)for(let r=-3;r<4;r++)Math.abs(s)+Math.abs(r)<5&&v(i,n,(s+r)%2?t:e,s*.122,.018,r*.122);return i.rotation.y=.78,i}function H_(){let i=ct(),t=Q("#d98a34",.35,{clearcoat:.5});for(let e=0;e<9;e++){let n=e/8*2.7-1.35,s=Math.cos(n*.95)*.062+.022,r=v(i,ci(s,20),t,Math.sin(n)*.15,s*.9,-Math.cos(n)*.15);r.scale.set(1.05,1,.8),r.rotation.y=-n}return i}var _f=(i,t)=>{let e=me(512,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);let o=ws(31);for(let a=0;a<1500;a++){n.fillStyle=o()>.35?t:"rgba(255,255,255,.5)";let c=.5+o()*1.5;n.fillRect(o()*s,o()*r,c,c)}});return e.wrapS=e.wrapT=Je,e.repeat.set(3,1),new te({map:e,roughness:.5,clearcoat:.25,side:de})};function W_(){let i=ct(),t=_f("#5c7743","#a9bd8a"),e=He("#d6d7da",.22);v(i,Wt([[0,0],[.36,0],[.44,.03],[.54,.16],[.575,.27],[.58,.285]]),t),v(i,new se(.578,.012,8,80),e,0,.285,0,Math.PI/2);for(let s of[-1,1]){let r=v(i,fe(ln(.18,.14,.04),.05,.014),t,s*.69,.25,0,Math.PI/2);v(i,dt(.08,.035,.07,.01),e,s*.595,.25,0)}let n=ct();return n.position.y=.29,i.add(n),v(n,Wt([[.565,0],[.48,.07],[.3,.125],[0,.145]]),Fi("#dfeee0",.34)),v(n,new se(.562,.014,8,80),e,0,.004,0,Math.PI/2),v(n,wt(.05,.06,.04),t,0,.16,0),v(n,new se(.075,.024,10,30),t,0,.235,0).scale.x=1.35,{g:i,t:n}}function X_(){let i=ct(),t=_f("#3b5135","#8ea583");v(i,Wt([[0,.01],[.24,.01],[.34,.05],[.46,.17],[.52,.29]]),t),v(i,new se(.52,.012,8,80),He("#cfd0d3",.25),0,.29,0,Math.PI/2);let e=v(i,ve([[-.5,.27,0],[-.68,.34,0],[-1,.42,0],[-1.16,.43,0]],.042),t);return e.scale.z=1.35,i}function q_(){let i=ct(),t=Wt([[0,.03],[.27,.03],[.29,.05],[.3,.4],[.285,.56],[.25,.64]],96),e=t.attributes.position,n=He("#d5d6d9",.22),s=Q("#f6f6f4",.5,{clearcoat:.2}),r=He("#e29a68",.25);for(let c=0;c<e.count;c++){let l=e.getY(c);if(l>.06&&l<.6){let h=1-.016*(c/9|0)%2,u=Math.atan2(e.getZ(c),e.getX(c)),d=1-.018*(Math.cos(u*32)>0?1:0);e.setX(c,e.getX(c)*d),e.setZ(c,e.getZ(c)*d)}}t.computeVertexNormals(),v(i,t,s),v(i,wt(.27,.27,.04,60),vo(),0,.015,0),v(i,Wt([[.25,.64],[.24,.66],[.225,.84],[.21,.85]]),n),v(i,Wt([[.215,.85],[.2,.89],[.1,.91],[0,.912]]),s),v(i,wt(.055,.065,.035),r,0,.925,0);let o=v(i,new Nn(.1,.17,24),n,-.215,.78,0,0,0,.9);o.scale.z=.7;let a=v(i,ve([[.2,.84,0],[.34,.9,0],[.45,.82,0],[.46,.6,0],[.4,.36,0],[.29,.24,0]],.044),s);return a.scale.z=1.25,v(i,wt(.082,.082,.02,40),Q("#0f0f12",.15,{clearcoat:1}),0,.24,.292,Math.PI/2),v(i,new se(.085,.013,10,44),r,0,.24,.3),i}function Y_(){let i=ct(),t=vo(),e=Fi("#ffffff",.3);v(i,Wt([[0,0],[.36,0],[.38,.02],[.37,.06],[.12,.09],[0,.09]]),t),v(i,wt(.03,.03,.5),He("#d0d1d4",.2),0,.32,0),v(i,Wt([[0,.52],[.05,.52],[.075,.72],[.07,.735],[0,.735]]),t);let n=ct();return i.add(n),["#c98a2b","#8f5a34","#5d6b2f","#b5371f","#d9b05a","#3f5a2a"].forEach((s,r)=>{let o=r/6*Math.PI*2,a=ct();a.position.set(Math.cos(o)*.235,.08,Math.sin(o)*.235),a.rotation.y=-o,n.add(a),v(a,wt(.085,.085,.27,28),e,0,.14,0),v(a,wt(.076,.076,.2,28),Q(s,.95),0,.11,0);let c=v(a,wt(.092,.092,.13,28),t,0,.33,0);c.geometry=c.geometry.clone();let l=c.geometry.attributes.position;for(let h=0;h<l.count;h++)l.getY(h)>0&&l.setY(h,l.getY(h)+l.getX(h)*-.45);c.geometry.computeVertexNormals(),v(a,dt(.05,.22,.03,.01),t,.095,.08,0)}),{g:i,gira:n}}function Z_(){let i=ct(),t=Q("#23252d",.55,{clearcoat:.15});v(i,Wt([[0,0],[.2,0],[.215,.02],[.23,.46],[.222,.47],[.2,.05]]),Q("#fdf7ec",.45,{clearcoat:.5})),v(i,new se(.226,.012,8,60),Q("#8f66f2",.4),0,.38,0,Math.PI/2);let e=(s,r,o,a,c)=>{let l=ct();l.position.set(a,.1,c),l.rotation.set(s,0,r),i.add(l),v(l,wt(.017,.021,.72,14),t,0,.36,0),o(l)};e(-.1,.3,s=>{let r=ln(.17,.25,.04);for(let o of[-.045,0,.045]){let a=new pi;a.absellipse(o,.01,.011,.075,0,Math.PI*2),r.holes.push(a)}v(s,fe(r,.024,.006),t,0,.84,0)},-.07,0),e(-.06,.02,s=>{let r=v(s,new Oe(.11,28,16,0,Math.PI*2,Math.PI/2,Math.PI/2),(()=>{let o=t.clone();return o.side=de,o})(),0,.84,.04,-.9)},0,-.07),e(-.05,-.27,s=>{v(s,ci(.09),t,0,.82,0).scale.set(.9,1.5,.28)},.07,0);let n=He("#d9dadd",.2);return e(.12,-.52,s=>{for(let r=0;r<5;r++){let o=r/5*Math.PI,a=v(s,ve([[0,.7,0],[.07,.82,0],[.075,.95,0],[0,1.04,0],[-.075,.95,0],[-.07,.82,0],[0,.7,0]],.006,40),n);a.rotation.y=o}},.1,.06),e(.1,.52,s=>{v(s,ci(.085),t,0,.8,0).scale.set(.95,1.35,.3)},-.1,.05),i}function pf(i){let t=ct(),e=Wt([[0,.012],[.13,.012],[.14,.03],[.152,.12],[.172,.36],[.176,.42],[.166,.42],[.16,.36],[.138,.06],[0,.05]],96),n=e.attributes.position;for(let s=0;s<n.count;s++){let r=n.getY(s),o=Math.atan2(n.getZ(s),n.getX(s));if(Math.hypot(n.getX(s),n.getZ(s))>.13&&r>.02&&r<.4){let c=1+.02*Math.cos(o*24);n.setX(s,n.getX(s)*c),n.setZ(s,n.getZ(s)*c)}}e.computeVertexNormals(),v(t,e,Fi("#3f86e6",.5)),v(t,wt(.157,.135,.27,40),new te({color:"#bfe3ff",transparent:!0,opacity:.4,roughness:.05,depthWrite:!1}),0,.19,0);for(let[s,r,o,a]of[[-.05,.32,.03,.3],[.05,.3,-.03,.8],[0,.36,-.05,1.3]])v(t,dt(.095,.095,.095,.02),Fi("#ffffff",.5),s,r,o,a,a,0);if(i){let s=v(t,wt(.095,.095,.02,36),[Q("#4f9f2a",.5),new pe({map:mf()}),new pe({map:mf()})],.12,.44,.06,1.35,.3,.3)}return t}var $_=null,mf=()=>$_||=me(128,128,i=>{i.fillStyle="#eaf7c4",i.fillRect(0,0,128,128);for(let t=0;t<8;t++)i.fillStyle="#a6d84a",i.beginPath(),i.moveTo(64,64),i.arc(64,64,52,t*.785+.07,t*.785+.71),i.fill()});function J_(){let i=ct(),t=Q("#f7f7f5",.35,{clearcoat:.5}),e=He("#d6d7da",.22),n=vo();v(i,Wt([[0,1.32],[.07,1.31],[.085,1.27],[.08,.9],[.07,.72],[.05,.6]].reverse()),t),v(i,new se(.066,.007,8,40),n,0,.7,0,Math.PI/2),v(i,wt(.036,.036,.42),e,0,.4,0),v(i,Wt([[.095,0],[.1,.02],[.075,.12],[.04,.2]]),e);for(let s of[1.14,1.03])v(i,dt(.055,.075,.025,.012),n,0,s,.078);return i}function K_(i,t){let e=ct();v(e,Wt([[0,0],[.17,0],[.19,.03],[.19,.32],[.16,.38],[.16,.41]]),Fi("#f2fbff",.28)),v(e,new se(.163,.014,8,50),Q(t,.5),0,.415,0,Math.PI/2),v(e,Wt([[.165,.425],[.17,.45],[.1,.48],[0,.485]]),Fi("#f2fbff",.4)),v(e,ve([[.17,.36,0],[.21,.4,0],[.19,.47,0]],.007),He("#ccc",.2));let n=ws(t.length*5+3);return i(e,n),e}var j_=(i,t={})=>hr(i,{...t,env:.55,fuerza:2.7,sol:[-3.5,7,6],camY:4.6,dur:1.6,vista:(e,n)=>e>1.2?{alto:Math.max(4.35,4.7/e),cx:0,ly:1.13,fx:.5,fy:.5}:{alto:Math.max(6.5,4.9/e),cx:0,ly:1.32,fx:.5,fy:.28}},e=>{let n=ct();n.rotation.y=-.5,e.add(n);let s=je("#8f66f2",.4),r=Q("#fbf7ff",.7),o=Q("#2c1f57",.5,{clearcoat:.3}),a=new te({map:gf(["#c98a4e","#c08044","#d0945a"],["rgba(110,58,20,.25)","rgba(240,190,130,.2)"],5),roughness:.55}),c=new Zt(new ke(16,16),new hs({color:"#2b2140",opacity:.22}));c.rotation.x=-Math.PI/2,c.position.y=-.2,c.receiveShadow=!0,e.add(c),v(n,dt(3.75,.2,3.05,.09),Q("#d9d4e6",.8),0,-.1,.1);for(let E=-4;E<5;E++)v(n,dt(.012,.01,.95,.004,2),Q("#bcb5cf",.9),E*.42,.001,1.1);v(n,dt(3.1,.06,1.7,.02),a,0,.03,-.3),v(n,dt(3.1,2.3,.1,.03),r,0,1.15,-1.12),v(n,dt(.1,2.3,1.75,.03),r,-1.5,1.15,-.3),v(n,dt(.1,2.3,1.75,.03),Q("#e6d9ff",.6,{emissive:"#b9a0f0",emissiveIntensity:.28}),1.5,1.15,-.3),v(n,dt(3.3,.12,1.98,.04),o,0,2.36,-.3),v(n,dt(3.1,.5,.12,.03),o,0,2.12,.53),v(n,dt(.12,1.9,.12,.02),s,.5,.95,.53),v(n,dt(.14,1.9,.12,.02),s,-1.48,.95,.53),v(n,dt(.14,1.9,.12,.02),s,1.48,.95,.53),v(n,dt(1.95,.42,.12,.03),s,-.48,.21,.53);let l=me(1024,220,(E,I,P)=>{E.fillStyle="#ffd84d",E.fillRect(0,0,I,P),E.fillStyle="#2c1f57",E.textAlign="center",E.textBaseline="middle",E.letterSpacing="-3px",E.font="700 150px Outfit, Arial",E.fillText("Tu negocio",I/2,P/2+8)});v(n,dt(2.3,.52,.1,.04),Q("#ffd84d",.5,{clearcoat:.4}),0,2.76,.5),v(n,new ke(2.2,.47),new pe({map:l,roughness:.6}),0,2.76,.552);for(let E of[-.8,.8])v(n,wt(.025,.025,.3),o,E,2.5,.48);let h=13,u=ct();u.position.set(0,2.04,.58),n.add(u);for(let E=0;E<h;E++){let I=E%2?r:s,P=3.2/h,T=(E-(h-1)/2)*P;v(u,dt(P+.002,.03,.78,.008,2),I,T,-.17,.35,.46);let x=new Ge;x.moveTo(-P/2,0),x.lineTo(P/2,0),x.lineTo(P/2,-.08),x.absarc(0,-.08,P/2,0,Math.PI,!0),x.lineTo(-P/2,0),v(u,fe(x,.03,.006),I,T,-.33,.7)}let d=Q("#e7dcff",.5);for(let E of[.62,1.24])v(n,dt(1.8,.05,.42,.015),d,-.48,E,.1);v(n,dt(2.9,.05,.34,.015),d,0,1.24,-.88),v(n,dt(2.9,.05,.34,.015),d,0,.62,-.88);let f=(E,I,P,T,x,C=.3)=>{let U=ct(),N=Sn[E]();U.add(N),U.scale.setScalar(x);let B=new vn().setFromObject(U);return U.position.set(I,P-B.min.y,T),U.rotation.y=C,n.add(U),U};f(744,-1.12,.645,.12,.4),f(2032,-.66,.645,.14,.42,.2),f(212,-.27,.645,.12,.4),f(1393,.12,.645,.12,.4),f(1705,-1.1,1.265,.12,.4),f(302,-.68,1.265,.14,.36,.5),f(2049,-.2,1.265,.12,.4,.2),f(905,.2,1.265,.14,.33,.2),f(1428,1.12,1.265,-.86,.4),f(806,.75,1.265,-.86,.4),f(207,1.1,.645,-.86,.4),f(762,.78,.645,-.86,.38),v(n,new ke(1.84,1.5),Fi("#dff2ff",.13),-.48,1.17,.56).castShadow=!1;let g=new ri("#ffe2a8",5,4,1.6);g.position.set(-.2,1.85,-.05),n.add(g);for(let E of[-1,-.4,.2])v(n,ci(.05),new Ke({color:"#fff0c0",toneMapped:!1}),E,1.8,.1).castShadow=!1;let _=ct();_.position.set(1.41,0,.56),n.add(_),v(_,dt(.07,1.82,.05,.015),o,-.82,.93,0),v(_,dt(.07,1.82,.05,.015),o,-.035,.93,0),v(_,dt(.8,.08,.05,.015),o,-.42,1.8,0),v(_,dt(.8,.34,.05,.015),o,-.42,.19,0),v(_,new ke(.74,1.45),Fi("#dff2ff",.16),-.42,1.06,0).castShadow=!1,v(_,wt(.018,.018,.3),He("#e6c26a",.2),-.74,.95,.06);let m=me(256,128,(E,I,P)=>{E.fillStyle="#1f9d57",E.fillRect(0,0,I,P),E.fillStyle="#fff",E.textAlign="center",E.textBaseline="middle",E.font="700 54px Outfit, Arial",E.fillText("Abierto",I/2,P/2+3)}),p=ct();p.position.set(-.42,1.5,.05),_.add(p),v(p,dt(.42,.22,.025,.01),[1,1,1,1,0,1].map(E=>E?Q("#1f9d57",.5):new pe({map:m})),0,-.13,0);let b=new pe({map:yi(1024,654,"#cdaa81",{dibujo:sh}),roughness:.9}),S=new pe({map:yi(512,330,"#cdaa81"),roughness:.9}),M=je("#8a63f5",.3),R=[];for(let[E,I,P,T,x]of[[-1.18,0,1.22,.74,.22],[-.36,0,1.3,.66,-.1],[-.86,.475,1.23,.62,.1]]){let C=ct();C.position.set(E,I,P),C.rotation.y=x,v(C,new Pe(T,T*.64,T*.72),[S,S,S,S,b,S],0,T*.32,0),v(C,dt(T+.006,.006,.07,.003,1),M,0,T*.64+.002,0),n.add(C),R.push(C)}for(let E of[1.62,.46]){let I=ct();I.position.set(E,0,.98),n.add(I),v(I,Wt([[0,0],[.12,0],[.16,.26],[.15,.27],[.13,.24]]),Q("#ff8a5c",.6));let P=[Q("#3fae5a",.7),Q("#5cc873",.7)];for(let T=0;T<16;T++){let x=T*2.4,C=.03+T%4*.035;v(I,ci(.075,14),P[T%2],Math.cos(x)*C*1.3,.32+T%5*.055,Math.sin(x)*C*1.3).scale.set(.8,1.2,.8)}}return{pose(E,I){p.rotation.z=Math.sin(E*1.4)*.07,u.rotation.x=Math.sin(E*.9)*.012,n.rotation.y=-.5+Math.sin(E*.35)*.07,R.forEach((P,T)=>{let x=I>=0?Math.max(0,Math.sin(Math.min(1,Math.max(0,I*1.7-T*.3))*Math.PI)):0;P.position.y=[0,0,.475][T]+x*.4,P.scale.set(1+x*.03,1+x*.05,1+x*.03)})}}}),yf=(i,t)=>e=>e>1.25?{alto:Math.max(3.5,i/e),cx:0,ly:t,fx:.5,fy:.74}:{alto:Math.max(3.3,(i-.1)/e),cx:0,ly:t,fx:.5,fy:.73},Q_=(i,t={})=>hr(i,{...t,env:.5,fuerza:2.9,sol:[4.5,4.6,3.4],camY:2.6,dur:4.2,vista:yf(5.2,.55)},e=>{e.fog=new Pi("#ffc98f",16,42);let n={},s=ws(12),r=(C,U,N,B,z,X,K)=>{let W=new Zt(ci(1,80),new pe({color:C,roughness:1}));return W.position.set(U,N,B),W.scale.set(z,X,K),e.add(W),W};r("#8fbf4d",-3,-4.2,-14,15,4.5,5),r("#74ab45",7,-4.4,-12,13,4.7,4),r("#a9cc5c",0,-5,-19,26,6.1,5);let o=Q("#7b4e2c",.9);for(let C=0;C<9;C++)v(e,wt(.05,.06,1.1,10),o,-6.4+C*1.6,.2+Math.sin(C)*.04,-9.6,0,0,Math.sin(C*3)*.04).castShadow=!1;for(let C of[.35,.58])v(e,wt(.011,.011,15,6),Q("#6d6459",.6),0,C,-9.6,0,0,Math.PI/2).castShadow=!1;let a=ct();a.position.set(3.9,.15,-11),e.add(a),v(a,Wt([[.45,-.3],[.26,.1],[.2,.6],[.3,1]],20),o);for(let[C,U,N]of[[0,1.7,.85],[-.8,1.45,.62],[.8,1.5,.66],[-.35,2.15,.6],[.45,2.1,.58]]){let B=v(a,ci(N,24),Q("#4f8f3a",.95),C,U,0);B.scale.y=.72}let c=me(256,256,C=>{let U=C.createRadialGradient(128,128,0,128,128,128);U.addColorStop(0,"rgba(255,246,205,1)"),U.addColorStop(.2,"rgba(255,232,160,1)"),U.addColorStop(.23,"rgba(255,214,130,.5)"),U.addColorStop(1,"rgba(255,200,110,0)"),C.fillStyle=U,C.fillRect(0,0,256,256)}),l=new si(new Xn({map:c,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}));l.position.set(1.7,2.5,-23),l.scale.setScalar(6.5),e.add(l);let h=gf(["#b9763f","#ad6b36","#c4834a","#b27040"],["rgba(92,44,14,.28)","rgba(238,184,124,.2)","rgba(70,32,10,.18)"],5);h.wrapS=Je,h.repeat.set(2,1);let u=new te({map:h,roughness:.5,clearcoat:.2});v(e,new Pe(12,.16,3),[u,u,u,u,Q("#96592d",.6),u],0,-.08,.1);let d=(C,U,N,B,z,X,K=0)=>(U.position.set(N,0,B),U.rotation.y=K,U.scale.multiplyScalar(z),e.add(U),n[C]={o:U,a:X},U),f=d(1438,G_(),-1.02,.02,.92,[0,1.76,0]),g=d(1426,ih("#a884ec",!0),-.3,.62,.95,[-.02,-0,.3]);n[1426].a=[0,.1,.32];let _=ih("#ff3f86"),m=ih("#f5f6f7");_.position.set(.18,0,.3),m.position.set(-.62,0,.82),_.scale.setScalar(.9),m.scale.setScalar(.9),e.add(_,m);let p=d(414,V_(),1.02,.05,.95,[.35,.05,.5],.78),b=d(1362,k_(),1.02,.03,1,[0,1.17,0],.25);b.position.y=.036;let S=Sn[744]();d(744,S,1.98,-.12,.84,[0,.78,0],.1),S.position.set(1.98,.505,-.12);let M=Sn[1428]();d(1428,M,-1.86,-.05,.92,[0,.02,.25]),M.position.y=.665;let R=ct();R.position.set(1.72,0,.86),e.add(R),v(R,Wt([[0,.01],[.24,.01],[.36,.05],[.37,.06],[.25,.035],[0,.03]]),Q("#fffaf0",.3,{clearcoat:.7})),[[-.12,.05,.06,.3],[.13,.05,0,2.2],[0,.13,.06,1.1]].forEach(([C,U,N,B])=>{let z=H_();z.position.set(C,U,N),z.rotation.y=B,R.add(z)});let E=v(e,dt(.34,.02,.5,.008),Q("#f7f2ff",.9),-1.72,.011,.84,0,.3);v(e,dt(.05,.022,.5,.008),Q("#8f66f2",.9),-1.72,.012,.84,0,.3);let I=Tc(e,-.3,.5,.6,5,.8),P=Tc(e,.74,.98,.03,4,.8),T=v(e,wt(.014,.01,1,10),new te({color:"#d8f2ff",transparent:!0,opacity:.75,roughness:.05}),0,0,0);T.castShadow=!1,T.visible=!1;let x=C=>(C=Math.min(1,Math.max(0,C)),C*C*(3-2*C));return{cosas:n,pose(C,U){I(C),P(C);let N=U<0?0:x(U/.24)*(1-x((U-.76)/.24)),B=U<0?0:x((U-.2)/.14)*(1-x((U-.66)/.12));if(f.position.set(-1.02-.16*N,.62*N,.02+.58*N),f.rotation.z=-1.38*B,f.position.y+=.28*B,f.position.x+=-.28*B,T.visible=B>.96,T.visible){let z=f.localToWorld(new L(.05,1.6,0)),X=.37;T.position.set(z.x,(z.y+X)/2,z.z),T.scale.y=Math.max(.01,z.y-X)}}}}),t1=(i,t={})=>hr(i,{...t,env:.6,fuerza:2.5,sol:[-4.2,5.6,5],camY:2.5,dur:1.9,vista:yf(5.3,.6)},e=>{let n={},s=me(1024,1024,(x,C)=>{x.fillStyle="#ffc9b8",x.fillRect(0,0,C,C);let U=6,N=C/U;for(let B=0;B<U*2;B++)for(let z=-1;z<U;z++){let X=z*N+B%2*N/2;x.fillStyle=["#ffb9a4","#ffb39d","#ffbda9","#ffb6a0"][(z*7+B*3+8)%4],x.beginPath(),x.roundRect(X+4,B*N/2+4,N-8,N/2-8,6),x.fill(),x.fillStyle="rgba(255,255,255,.14)",x.fillRect(X+8,B*N/2+7,N-16,5)}});s.wrapS=s.wrapT=Je,s.repeat.set(4.2,1.9);let r=v(e,new ke(16,7),new te({map:s,roughness:.35,clearcoat:.4}),0,2.9,-1.35);r.castShadow=!1;let o=me(1024,256,(x,C,U)=>{x.fillStyle="#f7f4f1",x.fillRect(0,0,C,U);let N=ws(5);for(let B=0;B<26;B++){x.strokeStyle=`rgba(150,140,150,${.08+N()*.16})`,x.lineWidth=1+N()*3;let z=N()*C,X=N()*U;x.beginPath(),x.moveTo(z,X);for(let K=0;K<7;K++)x.lineTo(z+=20+N()*60,X+=(N()-.5)*60);x.stroke()}});o.wrapS=Je,o.repeat.x=2;let a=new te({map:o,roughness:.2,clearcoat:.5});v(e,new Pe(14,.14,2.9),a,0,-.07,.1),v(e,new Pe(14,2,2.7),Q("#3d7a6b",.55),0,-1.14,.06);let c=(x,C,U,N,B,z,X=0)=>(C.position.set(U,0,N),C.rotation.y=X,C.scale.multiplyScalar(B),e.add(C),x&&(n[x]={o:C,a:z}),C);v(e,dt(1.35,.05,1.05,.03),Q("#141417",.12,{clearcoat:1}),.2,.02,.38);for(let x of[.3,.2])v(e,new se(x,.008,8,60),new Ke({color:"#ff5a2a",toneMapped:!1}),.2,.049,.38,Math.PI/2).castShadow=!1;let l=c(1368,X_(),.2,.38,.98,[.05,.06,.56],.5);l.position.y=.06;let h=["#ff8a1e","#e8352e","#57b947","#ffd23a","#7cc95a"].map(x=>Q(x,.45,{clearcoat:.4})),u=ws(77),d=[];for(let x=0;x<34;x++){let C=u()*6.28,U=Math.sqrt(u())*.3,N=v(l,x%5===0?wt(.05,.05,.022,20):x%5===2?ci(.042,16):dt(.085,.05,.05,.014,2),h[x%5],Math.cos(C)*U,.1+U*.3+u()*.06,Math.sin(C)*U,u()*3,u()*3,u()*3);d.push({m:N,y:N.position.y,x:N.position.x,h:.55+u()*.5,d:u()*.12,g:u()*9})}let f=W_();c(1350,f.g,-1.38,.5,.9,[0,.66,0],.25);let g=c(1363,q_(),-.72,-.42,1.06,[0,1.03,0],.35),_=Y_();c(914,_.g,1.4,-.28,.98,[0,.86,0]),c(909,Z_(),-1.86,-.5,1,[0,1.27,0]);let m=c(103,pf(!0),1.28,.78,.95,[.2,.02,.24]),p=pf();p.position.set(1.68,0,.62),p.scale.setScalar(.95),e.add(p);let b=c(1346,J_(),2.16,-.2,.92,[0,1.42,0]);v(e,Wt([[0,.01],[.12,.01],[.15,.34],[.145,.34],[.115,.02]]),Fi("#eef8ff",.3),2.16,0,-.2),v(e,dt(2.5,.07,.4,.02),Q("#c98a4e",.6),1.1,1.72,-1.12);let S=(x,C,U)=>{let N=K_(C,U);return N.position.set(x,1.755,-1.1),N.scale.setScalar(.9),e.add(N),N},M=S(.25,(x,C)=>{let U=Q("#f0cf85",.7);for(let N=0;N<46;N++)v(x,new se(.03,.013,6,12,4),U,(C()-.5)*.22,.04+C()*.26,(C()-.5)*.22,C()*6,C()*6,0)},"#e23b33");S(.72,(x,C)=>{let U=Q("#6b3a1e",.5,{clearcoat:.4});for(let N=0;N<80;N++){let B=v(x,ci(.024,10),U,(C()-.5)*.24,.03+C()*.24,(C()-.5)*.24);B.scale.x=1.4}},"#2f6fe0"),n[968]={o:M,a:[0,.62,0]};let R=ct();R.position.set(1.95,1.755,-1.1),e.add(R),v(R,Wt([[0,0],[.12,0],[.16,.22],[.15,.23]]),Q("#fff7ea",.5));let E=[];for(let x=0;x<16;x++){let C=x*2.4,U=.28+x%4*.1,N=v(R,ve([[0,.2,0],[Math.cos(C)*.14,.34,Math.sin(C)*.08],[Math.cos(C)*(.14+U*.4),.3-U*.5,Math.sin(C)*.1+.06]],.008,12),Q("#4fa35a",.8));for(let B of[.35,.6,.85,1])v(R,ci(.05,12),Q(x%2?"#4fb567":"#6fcf7f",.6),Math.cos(C)*(.14+U*.4)*B,.34-(U*.5+.04)*B*B,(Math.sin(C)*.1+.06)*B+.02).scale.set(1,.75,.35)}let I=v(e,ci(.1),Q("#7cc13c",.4,{clearcoat:.3}),.98,.09,1.02);I.scale.x=1.2;let P=Tc(e,.2,.5,.38,5,1.1),T=x=>(x=Math.min(1,Math.max(0,x)),x*x*(3-2*x));return{cosas:n,pose(x,C){_.gira.rotation.y=x*.3,P(x);let U=C<0?0:Math.sin(Math.min(1,C*3.2)*Math.PI);l.position.y=.06+U*.2,l.rotation.z=-U*.22,d.forEach(N=>{let B=C<0?0:Math.min(1,Math.max(0,(C-.12-N.d)/.62));N.m.position.y=N.y+Math.sin(B*Math.PI)*N.h*1.15,B>0&&B<1&&(N.m.rotation.x+=.18,N.m.rotation.z+=.13)}),f.t.position.y=.29+Math.max(0,Math.sin(x*7))*.006}}});function vf(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ae,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=xf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let g=xf(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function xf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new tn(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Ac=(i,t=28)=>new Oe(i,t,Math.round(t*.7)),re=Math.PI,e1=(i,t)=>new ft(i,t),Ec=i=>()=>(i=i*16807%2147483647)/2147483647,En=(i,t={})=>Q(i,.95,{sheen:1,sheenRoughness:.5,sheenColor:new Xt("#ffffff").multiplyScalar(.35),...t}),$t=i=>je(i,.32),dr=()=>Q("#1b1a22",.35,{clearcoat:.6}),zt=(i,t,e,n,s,r,o=1,a=1,c=1,l=t<.03?10:t<.07?16:26)=>{let h=v(i,Ac(t,l),e,n,s,r);return h.scale.set(o,a,c),h},An=(i,t,e=60,n=re*2)=>new se(i,t,t<.02?8:12,Math.min(e,40),n),fr=(i,t=.5,e=5)=>{let n=[];for(let s=0;s<e*2;s++){let r=s/e*re+re/2,o=s%2?i*t:i;n.push(e1(Math.cos(r)*o,Math.sin(r)*o))}return new Ge(n)},bf=i=>{let t=new Ge;return t.moveTo(0,-.9*i),t.bezierCurveTo(-1.5*i,.1*i,-.8*i,1.1*i,0,.45*i),t.bezierCurveTo(.8*i,1.1*i,1.5*i,.1*i,0,-.9*i),t},pr=(i,t,e,n,s=.012)=>{for(let r of[-1,1])zt(i,s,dr(),r*t,e,n,1,1.15,.6,12)},Ki=["#ff4f5e","#ffc42e","#38b6ff","#5ccb5f","#ff7ab8","#a57bf0","#ff8f2e"];function Tf(i,t=1){let e=ct(),n=$t(i);zt(e,.09,n,0,.12,0,1,.92,.9),zt(e,.1,n,0,-.03,0,1,1,.8);for(let r of[-1,1])zt(e,.032,n,r*.07,.195,0),zt(e,.04,n,r*.11,.01,.01,1.5,.8,.8),zt(e,.042,n,r*.06,-.12,.03,1,.8,1.1);zt(e,.036,Q("#fff1dc",.5),0,.1,.075,1.1,.8,.7),zt(e,.013,dr(),0,.112,.1,1.2,.8,.7,12),pr(e,.034,.145,.079);let s=v(e,fe(bf(.034),.02,.006),Q("#ffd94a",.4),0,-.02,.082);return s.castShadow=!1,e.scale.setScalar(t),e}function n1(){let i=ct(),t=Q("#fffaf2",.45,{clearcoat:.3}),e=Q("#d9a066",.55),n=2.1,s=1;for(let o of[-1,1]){for(let c of[-1,1])v(i,wt(.045,.038,1.32),t,o*n/2,.66,c*s/2),v(i,Ac(.062),e,o*n/2,1.36,c*s/2);let a=new Ge;a.moveTo(-s/2,0),a.lineTo(s/2,0),a.lineTo(s/2,.72),a.quadraticCurveTo(0,1.02,-s/2,.72),a.lineTo(-s/2,0),v(i,fe(a,.05,.015),t,o*n/2,.36,0,0,re/2),v(i,fe(bf(.085),.07,.01),e,o*n/2,.92,0,0,re/2)}for(let o of[-1,1]){for(let a of[.36,1.1])v(i,dt(n,.07,.06,.025),a>1?e:t,0,a,o*s/2);for(let a=1;a<13;a++)v(i,wt(.017,.017,.74,12),t,-n/2+a*n/13,.73,o*s/2)}let r=me(256,128,(o,a,c)=>{o.fillStyle="#f7f4ff",o.fillRect(0,0,a,c),o.fillStyle="#c9b8f7";for(let l=0;l<40;l++)o.beginPath(),o.arc(l*53%a,l*31%c,4,0,7),o.fill()});return v(i,dt(n-.1,.2,s-.08,.07),Q("#fff",.95,{map:r}),0,.5,0),i}function i1(){let i=ct(),t=[],e=["#57c46a","#ff8a70","#57b5ee","#ffd445","#b58cf2"],n=s=>.16*s*s;return i.userData.o=t,v(i,ve([-1,-.5,0,.5,1].map(s=>[s,n(s)+.02,0]),.012,30),Q("#ffffff",.5)),e.forEach((s,r)=>{let o=(r-2)*.4,a=Tf(s,.92);a.position.set(o,n(o),.02),i.add(a),t.push(a),r<4&&zt(i,.04,$t(Ki[r]),o+.2,n(o+.2)+.02,0)}),i}function wf(i,t,e,n=14){let s=ct(),r=e.map(o=>Q(o,.8));for(let o=0;o<n;o++)v(s,new se(i,t,14,8,re/n+.006),r[o%r.length],0,0,0,0,0,o/n*re);return s}function Ef(i,t,e=Ki[i%7]){let n=ct();v(n,wt(.006,.006,.13,6),Q("#fff",.6),0,-.065,0),v(n,An(.032,.009,24),$t(Ki[(i+3)%7]),0,-.15,0);let s=Tf(e,.62);return s.position.y=-.31,n.add(s),n.position.y=t,n}function s1(){let i=ct(),t=[],e=me(512,512,(o,a)=>{o.fillStyle="#ffb3d6",o.fillRect(0,0,a,a),["#ff6f91","#ffc75f","#8fd694","#7cc6fe","#b39cf5"].forEach((c,l)=>{o.strokeStyle=c,o.lineWidth=22,o.beginPath(),o.arc(256,330,205-l*22,re,0),o.stroke()}),o.fillStyle="#fff",o.beginPath(),o.ellipse(256,310,96,84,0,0,7),o.fill(),o.beginPath(),o.ellipse(256,372,62,44,0,0,7),o.fill(),o.fillStyle="#ffd34d",o.beginPath(),o.moveTo(236,232),o.lineTo(276,232),o.lineTo(256,150),o.fill(),o.fillStyle="#b77df0";for(let c of[178,200,330])o.beginPath(),o.arc(c,262,34,0,7),o.fill();o.fillStyle="#33223f";for(let c of[216,296])o.beginPath(),o.arc(c,312,11,0,7),o.fill();o.fillStyle="#ff9cc3";for(let c of[196,316])o.beginPath(),o.arc(c,344,13,0,7),o.fill();o.fillStyle="#ffe14d";for(let[c,l]of[[70,440],[440,440],[60,90],[450,80]]){o.save(),o.translate(c,l),o.beginPath();for(let h=0;h<10;h++){let u=h/5*re,d=h%2?14:32;o.lineTo(Math.sin(u)*d,-Math.cos(u)*d)}o.fill(),o.restore()}}),n=v(i,fe(ln(1.35,1.05,.34),.05,.02),Q("#ff5fa5",.8),0,.03,.1,-re/2),s=v(i,new ke(1.22,.94),Q("#fff",.85,{map:e}),0,.061,.1,-re/2);s.castShadow=!1;let r=wf(.62,.05,["#ff4f9d","#ffffff"]);r.position.set(0,.12,.12),r.scale.y=1.45,i.add(r);for(let o of[-1,1])v(i,dt(.17,.16,.3,.05),$t("#ff4f9d"),o*.64,.08,.12);for(let o=0;o<5;o++){let a=(o-2)*.22,c=Ef(o,.12+1.45*Math.sqrt(.384-a*a)-.04);c.position.x=a,c.position.z=.12,i.add(c),t.push(c)}v(i,dt(.95,.34,.12,.06),$t("#ff8cc0"),0,.24,-.45),["#ff5a5a","#ffb52e","#ffe14d","#5ccb5f","#46a8f5"].forEach((o,a)=>v(i,dt(.13,.24,.06,.025),$t(o),(a-2)*.155,.22,-.38));for(let[o,a]of[[-.25,.13],[0,.17],[.25,.13]])zt(i,a,$t("#ff4f9d"),o,.42,-.45,1.25,.7,.5);return i.userData.cu=t,i}function r1(){let i=ct(),t=[],e=me(512,512,(s,r)=>{s.fillStyle="#f6e6bd",s.fillRect(0,0,r,r),s.fillStyle="#8fcf74";for(let[o,a,c]of[[150,170,80],[250,130,95],[360,170,80],[400,260,60],[110,260,60]])s.beginPath(),s.arc(o,a,c,0,7),s.fill();s.fillStyle="#d9782c";for(let o=0;o<12;o++){let a=o/6*re;s.beginPath(),s.arc(256+Math.cos(a)*88,290+Math.sin(a)*88,36,0,7),s.fill()}s.fillStyle="#ffc65c",s.beginPath(),s.arc(256,290,92,0,7),s.fill(),s.fillStyle="#4b2a18";for(let o of[222,290])s.beginPath(),s.arc(o,275,10,0,7),s.fill();s.beginPath(),s.ellipse(256,305,17,12,0,0,7),s.fill(),s.lineWidth=6,s.strokeStyle="#4b2a18",s.beginPath(),s.arc(240,318,16,0,re*.9),s.stroke(),s.beginPath(),s.arc(272,318,16,.3,re),s.stroke()});v(i,wt(.74,.74,.05,72),Q("#2fb7a4",.8),0,.03,0);let n=v(i,new pn(.7,72),Q("#fff",.85,{map:e}),0,.057,0,-re/2);n.castShadow=!1;for(let s of[.7,-.7]){let r=wf(.68,.04,["#ffe9ad","#ffd98a"],18);r.position.y=.05,r.rotation.y=s,r.scale.y=1.35,i.add(r)}return[["#36bfae",-.34,.3],["#ff6d7f",-.17,.12],["#ff5a4a",0,0],["#4db3f2",.18,.12],["#ffc42e",.36,.3]].forEach(([s,r,o],a)=>{let c=Ef(a,.05+1.35*(.68-o*.55),s);c.position.x=r,c.position.z=Math.abs(r)*.84,i.add(c),t.push(c)}),i.userData.cu=t,i}function o1(){let i=ct(),t=$t("#f8f9fc"),e=$t("#2453c9"),n=$t("#ffc21f"),s=$t("#ec3340"),r=[];for(let o of[-1,1])for(let a of[-1,1]){let c=new L(o*.46,1.12,a*.03),l=new L(o*.62,.05,a*.34),h=l.clone().sub(c),u=new Hn().setFromUnitVectors(new L(0,-1,0),h.clone().normalize()),d=h.length();for(let[f,g,_,m]of[[t,.034,.5,1],[s,.038,.58,.16],[e,.042,.06,.16],[n,.044,.98,.07]]){let p=c.clone().addScaledVector(h,_);v(i,wt(g,g,d*m,24),f,p.x,p.y,p.z).quaternion.copy(u)}}for(let o of[-1,1])zt(i,.085,e,o*.46,1.13,0);return v(i,wt(.042,.042,.92),n,0,1.13,0,0,0,re/2),[-.27,0,.27].forEach((o,a)=>{let c=ct();if(c.position.set(o,1.1,0),i.add(c),r.push(c),v(c,wt(.007,.007,.2,6),t,0,-.1,0),a===1){zt(c,.085,$t("#ffd445"),0,-.29,0);for(let l=0;l<4;l++)v(c,An(.1,.013,36),e,0,-.29,0,0,l/4*re);v(c,An(.1,.013,36),s,0,-.29,0,re/2)}else v(c,An(.07,.02,36),$t(a?"#5ccb5f":"#ff7ab8"),0,-.28,0),zt(c,.045,$t(a?"#46a8f5":"#a57bf0"),0,-.37,0)}),i.userData.cu=r,i}function a1(){let i=ct(),t=$t("#fdf1d3"),e=$t("#1fae9b"),n=$t("#e8404b"),s=ct();s.position.set(0,.18,.12),s.rotation.x=-.28,i.add(s);let r=new Ge;r.moveTo(-.3,0),r.quadraticCurveTo(-.4,.32,-.24,.5),r.quadraticCurveTo(-.22,.72,0,.74),r.quadraticCurveTo(.22,.72,.24,.5),r.quadraticCurveTo(.4,.32,.3,0),r.quadraticCurveTo(0,-.08,-.3,0),v(s,fe(r,.14,.04),t,0,0,0),v(s,dt(.1,.2,.1,.03),e,0,.82,-.02),v(s,new Ue(.05,.56,8,18),e,0,.94,-.02,0,0,re/2),v(s,wt(.1,.1,.05),Q("#fff8dd",.4),0,.8,.06,re/2);for(let[o,a,c,l]of[[-.17,.52,"#ffc42e",.085],[-.07,.38,"#ff8f2e",.075],[-.22,.33,"#5ccb5f",.07]])v(s,fe(fr(l,.78,9),.05,.01),$t(c),o,a,.1);[["#ff4f5e",.06,.5],["#46a8f5",.18,.52],["#5ccb5f",.1,.35],["#ffc42e",.22,.34],["#ff7ab8",-.12,.17],["#38b6ff",.02,.18],["#ff8f2e",.16,.17]].forEach(([o,a,c],l)=>v(s,l%2?wt(.045,.045,.05,24):dt(.085,.085,.05,.02),$t(o),a,c,.09,l%2?re/2:0));for(let o of[-1,1]){v(i,ve([[o*.3,.28,.1],[o*.4,.3,-.15],[o*.42,.14,-.42]],.045,20),n);for(let[a,c]of[[.2,.13],[-.44,.12]])v(i,wt(c,c,.09,40),e,o*.4,c,a,0,0,re/2),v(i,wt(c*.5,c*.5,.1,30),Q("#fff",.4),o*.4,c,a,0,0,re/2)}return i}function c1(){let t=n=>{let s=new Ge,r=5,o=.74/r,a=[[-.74/2,-.74/2,1,0],[.74/2,-.74/2,0,1],[.74/2,.74/2,-1,0],[-.74/2,.74/2,0,-1]];return s.moveTo(-.37,-.37),a.forEach(([c,l,h,u],d)=>{for(let f=0;f<r;f++){let g=c+h*o*f,_=l+u*o*f,m=f%2?d<2?.045:-.045:0,p=u*m,b=-h*m;m&&(s.lineTo(g+h*o*.12+p,_+u*o*.12+b),s.lineTo(g+h*o*.88+p,_+u*o*.88+b)),s.lineTo(g+h*o,_+u*o)}}),new Zt(fe(s,.04,.006),Q(n,.95))},e=ct();return[["#8c8178",-1,-1],["#6fe0cc",1,-1],["#fbfaf6",-1,1],["#7a7f88",1,1]].forEach(([n,s,r])=>{let o=t(n);o.rotation.x=-re/2,o.position.set(s*.74/2,.022,r*.74/2),o.receiveShadow=o.castShadow=!0,e.add(o)}),e}function l1(){let i=ct(),t=Ec(41);return[["#ff4fa8","#4b1386",-1,-1],["#1f62f0","#e13ba6",1,-1],["#c9d334","#1d7a4a",-1,1],["#35b1ff","#ffffff",1,1],["#ff8a1c","#e02a1c",3,0],["#7a2bd0","#ff5a3c",-3,0]].forEach(([e,n,s,r],o)=>{let a=me(256,256,(h,u)=>{h.fillStyle=e,h.fillRect(0,0,u,u),h.fillStyle=n;for(let d=0;d<46;d++){let f=60*t()**2+4;h.beginPath(),h.ellipse(60+t()*140,60+t()*140,f,f*(.6+t()*.5),t()*3,0,7),h.fill()}}),c=ct();c.position.set(s*.235,0,r*.205),i.add(c),v(c,new mn(.262,.262,.04,6),Q("#fbfaff",.5),0,.02,0);let l=v(c,new pn(.238,6),new te({map:a,roughness:.12,clearcoat:1}),0,.042,0,-re/2,0,re/2);l.castShadow=!1}),i}var h1=(i="#eefaff",t=.24)=>new te({color:i,roughness:.05,transparent:!0,opacity:t,clearcoat:1,side:de,depthWrite:!1});function ur(i,t=5,e=26){let n=ct(),s=Ec(t);for(let o=0;o<e;o++){let a=s()*6.28,c=.07+s()*.5,l=Math.sqrt(s())*.125;o%4===1?v(n,An(.05,.015,20),$t(Ki[o%7]),Math.cos(a)*l,c,Math.sin(a)*l,s()*3,s()*3):zt(n,.042+s()*.02,$t(Ki[o%7]),Math.cos(a)*l,c,Math.sin(a)*l,1,1,1,14)}let r=v(n,Wt([[0,0],[.17,0],[.205,.03],[.21,.2],[.19,.32],[.205,.46],[.2,.6],[.17,.66]]),h1());return r.castShadow=!1,v(n,Wt([[0,.64],[.215,.64],[.22,.66],[.22,.76],[.2,.79],[0,.79]]),$t(i)),v(n,Wt([[.12,.785],[.11,.85],[.06,.9],[.052,.99],[.03,1.03],[0,1.035]]),Q("#fdfdff",.35)),n}function Mf(i,t){let e=ct(),n=$t(i),s=$t(t);zt(e,.1,n,0,.17,0,1.35,.95,.85),zt(e,.075,n,.17,.32,0,1.15,.95,.95),v(e,dt(.14,.05,.1,.022),n,.25,.325,0),v(e,dt(.12,.025,.085,.01),n,.24,.272,0,0,0,-.25),v(e,ve([[.08,.2,0],[.13,.26,0],[.16,.3,0]],.05,10),n),v(e,new Nn(.06,.3,18),n,-.22,.19,0,0,0,re/2+.25);for(let r of[-1,1])v(e,new Ue(.032,.08,6,12),n,-.01,.07,r*.055),zt(e,.035,n,.02,.02,r*.055,1.4,.6,1),zt(e,.013,dr(),.2,.36,r*.058,1,1,1,10);for(let r=0;r<5;r++)v(e,new Nn(.02,.06,8),s,-.12+r*.055,.27+Math.sin(r/4*re)*.015,0);return e}function u1(){let i=ct();return v(i,dt(.95,.05,.2,.025),$t("#e5323c"),0,.03,0),["#ff4f5e","#8fd13f","#ffc42e","#38b6ff","#a57bf0","#ff8f2e","#ff8cc0"].forEach((t,e)=>{let n=.46-e*.035;v(i,dt(.105,.03,n,.013),$t(t),(e-3)*.128,.075,0);for(let s of[-1,1])v(i,wt(.017,.017,.02,14),Q("#fff",.4),(e-3)*.128,.095,s*n*.36)}),v(i,wt(.012,.012,.42,10),Q("#ffd445",.5),.1,.125,.06,0,.5,re/2),zt(i,.035,$t("#ff4f9d"),-.09,.13,-.045),i}function f1(){let i=ct(),t=$t("#ff6fb1"),e=new Ge;e.moveTo(-.02,0),e.bezierCurveTo(-.34,.08,-.36,.5,-.1,.46),e.bezierCurveTo(0,.44,.04,.34,.08,.3),e.bezierCurveTo(.2,.46,.4,.4,.36,.2),e.bezierCurveTo(.36,.06,.2,0,-.02,0),v(i,fe(e,.1,.03),t,0,.06,0),zt(i,.11,$t("#ff9acb"),-.27,.13,.05,1,1,.8);let n=ct();n.position.set(-.27,.15,.135),i.add(n),pr(n,.036,0,0,.017);for(let s of[-.05,.05])v(i,wt(.007,.007,.1,8),t,-.27+s,.26,.05,0,0,-s*5),zt(i,.02,$t("#ffd445"),-.27+s*1.5,.31,.05);return v(i,dt(.36,.13,.06,.02),Q("#fff",.4),.13,.14,.06),Ki.slice(0,5).forEach((s,r)=>v(i,dt(.058,.1,.03,.01),$t(s),.13+(r-2)*.066,.135,.09)),i}function Sf(){let i=ct(),t=me(256,128,(e,n,s)=>{for(let r=0;r<8;r++)e.fillStyle=r%2?"#ff6a1f":"#ffd21f",e.fillRect(r*n/8,0,n/8+1,s),e.fillStyle="rgba(120,40,0,.55)",e.beginPath(),e.ellipse((r+.5)*n/8,62,7,24,0,0,7),e.fill()});v(i,Ac(.17,40),new te({map:t,roughness:.35,clearcoat:.5}),0,.6,0),v(i,wt(.035,.03,.4,20),$t("#ff3fa4"),0,.27,0);for(let e=0;e<5;e++)v(i,An(.036,.01,24),$t("#ff3fa4"),0,.16+e*.055,0,re/2);return zt(i,.062,$t("#ff3fa4"),0,.05,0),i}function d1(){let i=ct(),t=$t("#ec2f36"),e=$t("#ffc21f");v(i,Wt([[.02,.3],[.06,.29],[.09,.2],[.14,.04],[.15,0],[.13,0]]),t,-.2,0,.02),v(i,An(.07,.02,36),e,-.2,.36,.02);let n=ct();return n.position.set(.2,.1,.02),n.rotation.z=-1.25,i.add(n),zt(n,.1,e,0,.05,0,1,1.1,.8),v(n,wt(.028,.034,.24,18),e,0,.24,0),zt(n,.042,e,0,.37,0),[[-.02,.05,.16,2],[.06,.05,-.12,3],[-.38,.05,.12,6],[.02,.13,.02,0]].forEach(([s,r,o,a])=>zt(i,.052,$t(Ki[a]),s,r,o)),i}function p1(){let i=ct(),t=$t("#ff8fbd");v(i,wt(.15,.15,.07,48),t,0,.24,0,re/2);for(let r of[-1,1])zt(i,.05,t,r*.1,.37,0,1,1,.7);v(i,An(.105,.026,40),t,0,.09,0);let e=ct();e.position.set(0,.25,.04),i.add(e),pr(e,.055,.02,0,.018);let n=v(e,An(.035,.008,20,re),dr(),0,-.02,0,0,0,re);n.castShadow=!1;let s=$t("#e93a34");v(i,An(.085,.028,40),s,.3,.11,-.02),v(i,new Ue(.03,.2,8,16),s,.36,.27,-.02,0,0,-.25),zt(i,.055,s,.42,.4,-.02,1.4,.8,.8);for(let r=0;r<4;r++)zt(i,.055,$t("#e9dd2d"),-.3+r*.015,.055+r*.085,-.03+r*.008);return i}function m1(){let i=ct(),t=$t("#ff9f1c"),e=$t("#e92fa8");v(i,new Ue(.036,.3,8,18),t,0,.2,0);for(let n of[-1,1])v(i,fe(fr(.125,.9,14),.06,.012),t,n*.14,.46,0),v(i,wt(.075,.075,.07,30),n<0?Q("#fff6e8",.3):$t("#e8262b"),n*.14,.46,.005,re/2),zt(i,.09,e,n*.07,.67,.01,.85,1.1,.25),zt(i,.055,$t("#ff77cf"),n*.06,.57,.015,1,.9,.25);return v(i,new Ue(.018,.16,6,12),$t("#5b2ea6"),0,.63,.03),i}function g1(){let i=me(256,256,(n,s)=>{n.fillStyle="#7fd0f3",n.fillRect(0,0,s,s),n.fillStyle="#a6dc6a",n.fillRect(0,160,s,96),n.fillStyle="#e0792b",n.beginPath(),n.arc(118,140,56,0,7),n.fill(),n.fillStyle="#ffc75a",n.beginPath(),n.arc(118,140,38,0,7),n.fill(),n.fillStyle="#4b2a18";for(let r of[104,132])n.beginPath(),n.arc(r,134,5,0,7),n.fill();n.beginPath(),n.arc(118,147,6,0,7),n.fill(),n.fillStyle="#8b3fd1",n.font="800 34px Outfit, Arial",n.fillText("MUSIC",128,220)}),t=ct(),e=Q("#fff",.5,{map:i});v(t,wt(.27,.27,.1,64),$t("#ff8745"),0,.27,0,re/2),v(t,new pn(.235,60),e,0,.27,.052);for(let n=0;n<6;n++){let s=n/6*6.28+.3;v(t,wt(.03,.03,.03,20),Q("#e9e9ef",.2,{metalness:.7}),Math.cos(s)*.275,.27+Math.sin(s)*.275,0,re/2)}return t}function _1(){let i=ct(),t=En("#2f6ff0");zt(i,.2,t,0,.2,0,1.05,.98,.8),v(i,ve([[-.08,.3,0],[-.18,.44,0],[-.14,.58,0],[-.04,.62,0]],.055,20),t);for(let n of[-1,1])zt(i,.07,t,-.02+n*.06,.66,0,1.2,.5,.6).rotation.z=n*.5;zt(i,.055,En("#ff9ccd"),.06,.16,.145,1,1,.35),zt(i,.024,dr(),-.03,.22,.155,1,1.1,.5),zt(i,.03,Q("#fff",.5),-.03,.22,.148,1.2,1.2,.4);let e=new te({color:"#ff9a7a",roughness:.1,transparent:!0,opacity:.75,clearcoat:1});v(i,wt(.05,.06,.09,20),e,.25,.22,0,0,0,re/2),v(i,An(.12,.028,48),e,.41,.22,0);for(let n=0;n<6;n++)zt(i,.016,$t(Ki[n]),.41+Math.cos(n)*.12,.22+Math.sin(n)*.12,.02,1,1,1,10);return i}function y1(){let i=ct(),t=$t("#1f86e8"),e=$t("#f7f9ff"),n=$t("#ffc91f");return v(i,fe(ln(.27,.42,.12),.1,.03),t,0,.22,0),v(i,fe(ln(.21,.34,.1),.04,.012),e,0,.21,.05),v(i,wt(.16,.16,.1,48),n,0,.52,0,re/2),v(i,new pn(.11,40),Q("#cfdcea",.05,{metalness:.9,envMapIntensity:1.6}),0,.52,.052),v(i,wt(.014,.014,.12,10),t,.13,.66,0,0,0,-.4),zt(i,.042,$t("#ec2f36"),.16,.73,0),[["#1f86e8",-.05,.26],["#5ccb5f",.05,.26],["#ec2f36",-.05,.15],["#ffc42e",.05,.15]].forEach(([s,r,o])=>v(i,dt(.075,.075,.04,.025),$t(s),r,o,.08)),i}function x1(){let i=ct(),t=Q("#38b9e6",.7),e=Q("#a5e4f7",.8),n=$t("#69cdf2"),s=Q("#fff",.5);for(let r of[-1,1]){let o=ct();o.position.set(r*.02,0,0),o.rotation.y=-r*.32,i.add(o);let a=r*.2;v(o,fe(ln(.37,.5,.07),.08,.02),t,a,.27,-.03),v(o,fe(ln(.31,.44,.05),.02,.005),e,a,.27,.02),v(o,dt(.31,.15,.035,.02),n,a,.12,.035),[-.1,-.035,.035,.1].forEach((c,l)=>{v(o,new Ue(.013,.14,6,12),l%2?s:n,a+c,.3,.045),zt(o,l%2?.03:.024,l===1?s:n,a+c,.41,.045,1,1.4,.6)})}return i}function v1(){let i=ct(),t=En("#a9adb8"),e=En("#d5d6de");zt(i,.27,t,0,.27,0,1,1,.85),zt(i,.22,t,0,.66,.03,1.05,.95,.9);for(let r of[-1,1])zt(i,.17,t,r*.26,.68,-.02,.95,1.1,.28).rotation.y=-r*.3,zt(i,.12,e,r*.262,.68,.022,.9,1.1,.2).rotation.y=-r*.3,zt(i,.095,t,r*.25,.35,.1,.8,1.35,.8).rotation.z=r*.5,zt(i,.11,t,r*.17,.09,.2,.9,.8,1.15),zt(i,.06,e,r*.17,.09,.32,1,1,.3);v(i,ve([[0,.64,.2],[0,.56,.29],[0,.45,.33],[0,.37,.38]],.055,20),t),pr(i,.09,.71,.205,.024);let n=new pe({color:"#fff6df",emissive:"#ffd98a",emissiveIntensity:.2,roughness:.6}),s=v(i,wt(.15,.15,.03,40),n,0,.25,.235,re/2-.08);s.castShadow=!1;for(let r=0;r<7;r++)v(i,fe(fr(.018),.01,.002),Q("#3a3c55",.5),Math.cos(r*2.4)*(.03+r*.013),.25+Math.sin(r*2.4)*(.03+r*.013),.256).castShadow=!1;return i.userData.l=n,i}function M1(){let i=ct(),t=new te({color:"#ffd45e",emissive:"#ffad1f",emissiveIntensity:.25,roughness:.5});v(i,Wt([[0,0],[.25,0],[.27,.03],[.27,.25],[.235,.48],[.17,.6],[.08,.65],[0,.655]]),t);for(let n of[-1,1])zt(i,.05,t,n*.15,.61,0,1,1,.7),zt(i,.075,t,n*.19,.2,.17,.9,1.2,.8),v(i,An(.017,.005,14,re),dr(),n*.125,.47,.2);let e=zt(i,.13,Q("#b98847",.7),0,.39,.185,1.05,.9,.55);return e.castShadow=!1,zt(i,.028,Q("#6d4a22",.6),0,.43,.253,1.4,.8,.5),i.userData.l=t,i}function S1(){let i=ct(),t=Q("#b9b0cf",.95),e=En("#f3b9bf");v(i,Wt([[.31,0],[.29,.03],[.2,.05],[.195,.12],[.16,.21],[.08,.26],[0,.27]]),new te({color:"#b9b0cf",roughness:.95,side:de}));for(let n of[-1,1])zt(i,.085,e,n*.09,.28,.02,1.1,.8,.5).rotation.z=n*.5;return zt(i,.035,e,0,.265,.04),zt(i,.035,Q("#fff",.6),.02,.12,.19,1.3,.9,.2),i}function b1(){let i=ct(),t=En("#d9b88c"),e=En("#fff0d8");zt(i,.2,t,0,.16,0,1,1.05,.9),v(i,An(.185,.045,48),e,0,.07,0,re/2);for(let n of[-1,1])zt(i,.06,t,n*.13,.33,0,1,1,.6),zt(i,.035,e,n*.13,.33,.03,1,1,.4);zt(i,.03,Q("#7a4b2a",.6),0,.17,.185,1.2,.8,.5),pr(i,.07,.22,.165,.014);for(let n of[0,1]){let s=En("#2e6bc4");v(i,new Ue(.045,.1,6,14),s,.3+n*.1,.1,.03),zt(i,.048,En("#ffa62e"),.3+n*.1,.045,.06,1,.8,1.5),v(i,An(.046,.012,20),Q("#fff",.8),.3+n*.1,.16,.03,re/2)}return i}function T1(){let i=ct(),t=Q("#ffffff",.95,{side:de}),e=fr(.24,.9,15);e.holes.push(new pi().absarc(0,.03,.085,0,7)),v(i,fe(e,.02,.006),t,0,0,0);let n=fr(.17,.9,13);n.holes.push(new pi().absarc(0,.03,.084,0,7)),v(i,fe(n,.02,.006),Q("#eef1ff",.95),0,0,.02);let s=Q("#6fa0ee",.6);for(let r of[-1,1])zt(i,.05,s,r*.048,-.08,.04,1.1,.7,.4).rotation.z=r*.4;return zt(i,.02,s,0,-.08,.05),i}function w1(){let i=ct(),t=En("#fff8ee"),e=En("#b3b1b8"),n=En("#ff9fb8");v(i,new Ue(.2,.42,12,28),t,0,.42,0),zt(i,.12,e,0,.36,.15,1,1.3,.5),zt(i,.22,t,0,.93,.02,1.12,.9,.9),zt(i,.2,e,0,1,-.01,1.14,.75,.95);for(let s of[-1,1])v(i,new Nn(.075,.13,20),e,s*.14,1.16,0,0,0,-s*.3),v(i,new Nn(.042,.08,16),n,s*.137,1.15,.035,0,0,-s*.3),v(i,new Ue(.075,.3,8,18),t,s*.24,.55,.07,-.2,0,s*.35),v(i,new Ue(.09,.28,8,18),t,s*.13,.1,.26,re/2-.1),zt(i,.055,n,s*.13,.1,.485,1,1,.3);return pr(i,.08,.93,.205,.022),zt(i,.02,n,0,.885,.225),i}function E1(){let i=ct(),t=Q("#8d8f9b",.9),e=Q("#6d6f7c",.9),n=Q("#c79a6b",.7);v(i,dt(.62,.78,.32,.1),t,0,.4,0),v(i,dt(.5,.36,.12,.06),t,0,.25,.18),v(i,dt(.52,.02,.02,.008),e,0,.43,.245),v(i,dt(.64,.025,.33,.01),e,0,.62,0),v(i,dt(.16,.09,.01,.004),Q("#fff",.7),0,.56,.165);for(let s of[-1,1])v(i,ve([[s*.1,.77,0],[s*.08,.9,0],[0,.94,0]],.02,14),n);for(let s of[-1,1])v(i,ve([[s*.3,.1,.02],[s*.36,.3,.02],[s*.31,.5,.02]],.03,14),e);return i}function Af(i){let t=[];i.traverse(a=>{a!==i&&a.userData.viva&&t.push(a)});let e=a=>{for(let c=a;c&&c!==i;c=c.parent)if(c.userData.viva)return!0;return!1};i.updateMatrixWorld(!0);let n=i.matrixWorld.clone().invert(),s=new Map,r=new Te,o=[];i.traverse(a=>{let c=a.material;if(!a.isMesh||a.isInstancedMesh||a===i||e(a)||c.map||c.transparent||c.bumpMap||c.emissive&&c.emissive.getHex())return;let l=[c.roughness,c.clearcoat,c.clearcoatRoughness,c.metalness,c.sheen,c.envMapIntensity,c.side,a.castShadow].join(),h=s.get(l);h||s.set(l,h={m:c,s:a.castShadow,g:[]});let u=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();for(let g of Object.keys(u.attributes))g!=="position"&&g!=="normal"&&u.deleteAttribute(g);u.morphAttributes={},u.clearGroups(),r.multiplyMatrices(n,a.matrixWorld),u.applyMatrix4(r);let d=u.attributes.position.count,f=new Float32Array(d*3);for(let g=0;g<d;g++)f[g*3]=c.color.r,f[g*3+1]=c.color.g,f[g*3+2]=c.color.b;u.setAttribute("color",new tn(f,3)),h.g.push(u),o.push(a)}),o.forEach(a=>a.removeFromParent());for(let{m:a,s:c,g:l}of s.values()){let h=a.clone();h.color.set("#ffffff"),h.vertexColors=!0;let u=new Zt(vf(l),h);u.castShadow=c,u.receiveShadow=!0,i.add(u),l.forEach(d=>d.dispose())}t.filter(a=>{for(let c=a.parent;c&&c!==i;c=c.parent)if(c.userData.viva)return!1;return!0}).forEach(Af)}var A1={cuna:n1,movil:i1,gimnasio:s1,domo:r1,barra:o1,andador:a1,puzzle:c1,hexagonos:l1,xilofon:u1,sonajeros:d1,kit:p1,pandero:g1,ballena:_1,telefono:y1,mariposaSon:m1,maraca:Sf,maraca2:Sf,gato:w1,mochila:E1,chulito:b1,mariposa:f1,gorro:S1,panuelo:T1,elefante:v1,capibara:M1,higiene:x1,mam1:()=>ur("#2fa4ee",5),mam2:()=>ur("#ff6fb1",21),mam3:()=>ur("#46b4f0",33),mini0:()=>ur("#ff6fb1",9,14),mini1:()=>ur("#ff6fb1",10,14),mini2:()=>ur("#ff6fb1",11,14),dino1:()=>Mf("#c0392f","#ffb52e"),dino2:()=>Mf("#3c76b8","#ffd445")};async function C1(i,t={}){let e={},n=performance.now();for(let[c,l]of Object.entries(A1)){let h=e[c]=l();[...h.userData.o||[],...h.userData.cu||[]].forEach(u=>u.userData.viva=!0),Af(h),performance.now()-n>10&&(await new Promise(u=>setTimeout(u)),n=performance.now())}let s=1,r=1,o=()=>{},a=hr(i,{...t,expo:1.05,env:.55,fuerza:2.1,sol:[-3.6,7,6.5],camY:3.5,dur:1.6,vista:(c,l)=>{let h=l>900;return o(h),h?{alto:Math.max(4.75,10.6/c),cx:0,ly:1.6,fx:.5,fy:.5}:{alto:5.6/c,cx:0,ly:5.6/c/2-2.62,fx:.5,fy:.5}}},c=>{let l={},h=c.children.find(k=>k.isDirectionalLight);Object.assign(h.shadow.camera,{left:-7,right:7,top:6,bottom:-5,far:26}),h.shadow.camera.updateProjectionMatrix();let u=new Xt("#fff1d8"),d=new Xt("#8796ff"),f=Q("#b9b2ee",.95);v(c,new ke(34,18),f,0,8,-1.95).castShadow=!1;let g=Q("#fbf8ff",.6);v(c,new Pe(34,1,.06),g,0,.5,-1.92).castShadow=!1,v(c,new Pe(34,.06,.1),g,0,1.02,-1.9),v(c,new Pe(34,.12,.1),g,0,.06,-1.88);for(let k=-14;k<15;k++)v(c,new Pe(.018,.84,.02),Q("#d9d2ee",.8),k*.62,.56,-1.885).castShadow=!1;let _=me(1024,512,(k,lt,H)=>{let w=Ec(23),y=["#e2bb8c","#dcb283","#e8c497","#d8ab7a"];for(let F=0;F<6;F++){k.fillStyle=y[F%4],k.fillRect(0,F*H/6,lt,H/6);for(let $=0;$<14;$++){k.strokeStyle=`rgba(130,80,36,${.06+w()*.1})`,k.lineWidth=1+w()*2;let rt=F*H/6+w()*H/6;k.beginPath(),k.moveTo(0,rt),k.bezierCurveTo(300,rt+5,700,rt-5,lt,rt),k.stroke()}k.fillStyle="rgba(110,66,28,.4)",k.fillRect(0,F*H/6,lt,2),k.fillRect(w()*lt,F*H/6,3,H/6)}});_.wrapS=_.wrapT=Je,_.repeat.set(5,4),v(c,new ke(34,14),Q("#fff",.7,{map:_}),0,0,5,-re/2).castShadow=!1;let m=v(c,wt(1.75,1.75,.02,90),En("#efe6ff"),0,.008,.9);m.castShadow=!1;let p=v(c,new se(1.7,.028,8,90),En("#c3a8ff"),0,.02,.9,re/2);p.castShadow=!1;let b=Ec(815),S=[],M=["#b9ff8a","#8affdc","#ffb0dd","#fff59a"];for(let k=0;k<6e3&&S.length<150;k++){let lt=-7+b()*14,H=1.35+b()*7,w=.055+b()**2*.1;S.every(y=>Math.hypot(y.x-lt,y.y-H)>.3+w+y.r)&&S.push({x:lt,y:H,r:w,a:b()*6,c:S.length%4})}let R=fe(fr(1),.16,.06),E=me(64,64,k=>{let lt=k.createRadialGradient(32,32,0,32,32,32);lt.addColorStop(0,"rgba(255,255,255,.75)"),lt.addColorStop(.35,"rgba(255,255,255,.25)"),lt.addColorStop(1,"rgba(255,255,255,0)"),k.fillStyle=lt,k.fillRect(0,0,64,64)}),I=M.map((k,lt)=>{let H=S.filter(rt=>rt.c===lt),w=new te({color:k,emissive:k,emissiveIntensity:.1,roughness:.5}),y=new Ke({color:k,map:E,transparent:!0,opacity:0,depthWrite:!1,blending:fs,toneMapped:!1}),F=new Ln(R,w,H.length),$=new Ln(new ke(1,1),y,H.length);return c.add(F,$),{l:H,m:w,h:y,a:F,b:$}}),P=new Te,T=new Hn,x=new Tn,C=new L,U=new L;function N(k){for(let lt of I)lt.l.forEach((H,w)=>{let y=k(H)?H.r:1e-4;T.setFromEuler(x.set(0,0,H.a)),lt.a.setMatrixAt(w,P.compose(U.set(H.x,H.y,-1.92),T,C.set(y,y,y*.6))),lt.b.setMatrixAt(w,P.compose(U.set(H.x,H.y,-1.88),T,C.setScalar(y*5.5)))}),lt.a.instanceMatrix.needsUpdate=lt.b.instanceMatrix.needsUpdate=!0,lt.a.frustumCulled=lt.b.frustumCulled=!1}let B=e.cuna,z=e.movil;c.add(B),z.position.set(0,1,.58),B.add(z),l[845]={o:z,a:[-.4,-.02,.12]};let X=Q("#d9a066",.55),K=Q("#fffaf2",.45,{clearcoat:.3}),W=(k,lt)=>{let H=ct();v(H,dt(k,.06,.46,.02),X,0,-.03,0);for(let w of[-1,1])v(H,dt(.05,.16,.3,.02),K,w*(k/2-.25),-.13,-.05);return lt.forEach(([w,y,F,$,rt,j=0])=>{y.position.set(F,0,.02),y.rotation.y=j,y.scale.multiplyScalar($),H.add(y),w&&(l[w]={o:y,a:rt})}),c.add(H),H},ot=ct(),Mt=e.dino1,vt=e.dino2;Mt.position.x=-.24,vt.position.set(.24,0,.06),ot.add(Mt,vt);let kt=ct();[-.17,0,.17].forEach((k,lt)=>{let H=e["mini"+lt];H.scale.setScalar(.36),H.position.set(k,0,lt%2?.08:0),kt.add(H)});let qt=ct(),le=e.mam2,Kt=e.mam3;le.position.x=.25,Kt.position.x=-.25,qt.add(le,Kt);let it=W(2.5,[[23,e.mam1,-.92,.82,[0,.3,.22]],[184,qt,-.1,.82,[0,.3,.22]],[33,kt,.78,1.05,[0,.12,.1]]]),st=W(2.5,[[28,ot,-.7,1,[0,.1,.12],-.1],[186,e.mariposa,.12,1,[0,.1,.1]],[840,e.gorro,.86,.95,[0,.04,.25]]]),St=e.panuelo;c.add(St),l[1029]={o:St,a:[0,-.14,.05]};let Tt=ct();c.add(Tt),v(Tt,dt(2.1,.82,.78,.05),K,0,.53,0),v(Tt,dt(2.18,.07,.84,.025),X,0,.96,0);for(let k of[.33,.72])for(let lt of[-1,1])v(Tt,dt(.96,.34,.04,.02),Q("#efe9ff",.5),lt*.51,k,.39),v(Tt,Ac(.035),X,lt*.51,k,.43);for(let k of[-1,1])for(let lt of[-1,1])v(Tt,wt(.04,.03,.14),X,k*.92,.07,lt*.28);let Pt=e.capibara,Ht=e.elefante,ge=e.higiene;[[2263,Pt,-.72,.92,[0,.12,.27]],[2219,Ht,.02,.8,[0,.08,.3]],[2829,ge,.72,.95,[0,.1,.12]]].forEach(([k,lt,H,w,y])=>{lt.position.set(H,.995,.02),lt.scale.setScalar(w),Tt.add(lt),l[k]={o:lt,a:y}});let D=new ri("#ffb347",0,7,1.6);D.position.set(-.72,1.6,.75),Tt.add(D);let G={gi:e.gimnasio,do:e.domo,ba:e.barra},Y=k=>{let lt=ct();return k.rotation.z=-1.32,k.position.y=.07,lt.add(k),lt},Z=[[2186,G.gi,[0,.04,.62],[-4,-.55,.3,1.02],[-1.6,.95,.3,.9]],[2272,G.do,[0,.02,.72],[-2.35,-.75,0,1.05],[.05,1.25,0,.92]],[2271,G.ba,[0,1.13,.05],[-.75,-1.05,.1,1.08],[1.55,1.3,-.25,.86]],[2265,e.andador,[0,.2,.28],[-1.42,.95,.3,.88],[-1.45,2.45,.35,.78]],[2264,e.puzzle,[-.35,.02,.74],[-3.55,1.25,.12,.92],[-.95,3.95,.06,.68]],[2152,e.hexagonos,[0,.02,.42],[2.3,1.35,.1,.95],[1.42,3,0,.58]],[169,e.xilofon,[0,.02,.26],[.75,1.45,-.12,.95],[.2,2.55,.1,.8]],[24,e.sonajeros,[0,.02,.18],[-3.95,1.12,.1,.95],[-1.25,3.75,.1,.74]],[459,e.kit,[.05,.02,.08],[-3.2,1,0,1],[-.68,3.7,0,.74]],[646,e.pandero,[0,.02,.06],[1.45,.55,-.1,1],[.05,3.65,.1,.78]],[947,e.ballena,[.05,.04,.17],[3.6,.75,-.15,1],[.62,4.05,-.1,.74]],[2258,e.telefono,[0,.02,.1],[3.02,.5,.05,.95],[1.45,4,-.2,.74]],[561,e.mariposaSon,[0,.02,.06],[-.35,.75,.1,.95],[-.7,2.5,.1,.76]],[932,e.maraca,[0,.02,.08],[4.62,.75,0,.92],[.95,2.45,0,.68]],[661,Y(e.maraca2),[.3,0,.16],[-2.35,1.5,.25,.9],[.1,4.95,.2,.66]],[2709,e.gato,[0,.15,.5],[2.42,-.55,-.15,.95],[.85,.35,-.1,.78]],[1597,e.mochila,[0,.06,.24],[4.72,-.35,-.35,1.05],[2.25,.1,-.3,.78]],[591,e.chulito,[.05,.02,.16],[3.75,1.45,-.1,.95],[-.95,4.95,0,.68]]];Z.forEach(([k,lt,H])=>{c.add(lt),l[k]={o:lt,a:H}});let J=ct();c.add(J),l[268]={o:J,a:[0,0,0]},o=k=>{B.position.set(k?1:-1.1,0,-1.05),B.scale.setScalar(k?1:.98),Tt.position.set(k?3.85:1.55,0,-1.4),Tt.scale.setScalar(k?1:.86),it.position.set(k?3.85:1.5,k?2.12:2.42,-1.68),st.position.set(k?3.85:1.5,k?3.08:3.42,-1.68);for(let y of[it,st])y.scale.setScalar(k?1:.88);St.position.set(k?2.2:-.15,2.35,-1.84),Z.forEach(([,y,,F,$])=>{let[rt,j,Nt,pt]=k?F:$;y.position.set(rt,y.userData.y||0,j),y.rotation.y=Nt,y.scale.setScalar(pt)}),m.position.set(k?.9:0,.008,k?.75:2.6),p.position.set(k?.9:0,.02,k?.75:2.6),m.scale.set(k?1:1.35,1,k?.7:1.1),p.scale.set(k?1:1.35,k?.7:1.1,1),J.position.set(k?.55:-1.2,k?2.72:2.75,-1.85);let lt=k?3.85:1.5,H=k?2:2.3,w=k?4.1:4.4;N(y=>!(Math.abs(y.x-lt)<(k?1.45:1.3)&&y.y>H-.15&&y.y<w)&&!(Math.hypot(y.x-St.position.x,y.y-St.position.y)<.42)&&!(k&&y.x<-1.5&&y.y>2.05)&&!(!k&&y.y>3.7&&y.x<1.75))};let ut=[...G.gi.userData.cu,...G.do.userData.cu,...G.ba.userData.cu],at=z.userData.o;return{cosas:l,pose(k,lt){r+=(s-r)*(t.quieta?1:.055),Math.abs(s-r)<.002&&(r=s);let H=1-r;c.environmentIntensity=.17+.4*H,h.intensity=.42+1.75*H,h.color.copy(d).lerp(u,H),D.intensity=.6+6.4*r,Pt.userData.l.emissiveIntensity=.12+1.05*r,Ht.userData.l.emissiveIntensity=.1+.9*r,I.forEach((y,F)=>{let $=.85+.15*Math.sin(k*1.3+F*1.7);y.m.emissiveIntensity=.08+1.25*r*$,y.h.opacity=.62*r*$}),at.forEach((y,F)=>{y.rotation.z=Math.sin(k*1.5+F*.7)*.09}),ut.forEach((y,F)=>{y.rotation.z=Math.sin(k*1.25+F*.9)*.11,y.rotation.x=Math.sin(k*.9+F)*.06}),Ht.scale.set(.8,.8*(1+Math.sin(k*1.6)*.012),.8);let w=lt>=0?Math.abs(Math.sin(lt*re*3))*(1-lt):0;z.position.y=1+w*.05,Ht.position.y=.995+w*.12,l[2709].o.position.y=w*.12}}});return a.luz=c=>{s=c?0:1,a.mouse(0,0)},a}var Zn=2.3,$n=1.7,hn=1.42,we=.05,Cc={f:3.3,b:2.3,i:3.34,d:3.5},Ce=(i=>()=>(i=i*16807%2147483647)/2147483647)(77),Mo=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]};function yi(i,t,e,{sombra:n=0,dibujo:s}={}){let[r,o]=Mo(i,t);o.fillStyle=e,o.fillRect(0,0,i,t);for(let c=0;c<i*t/2600;c++){let l=30+Ce()*110,h=Ce()*i,u=Ce()*t,d=o.createRadialGradient(h,u,0,h,u,l);d.addColorStop(0,Ce()>.5?"rgba(255,236,205,.016)":"rgba(90,60,30,.014)"),d.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=d,o.fillRect(h-l,u-l,2*l,2*l)}for(let c=0;c<i;c+=9)o.fillStyle=`rgba(80,45,12,${.03+Ce()*.035})`,o.fillRect(c,0,3,t);for(let c=0;c<i*t/190;c++){o.strokeStyle=Ce()>.45?`rgba(70,38,10,${Ce()*.2})`:`rgba(255,232,196,${Ce()*.22})`,o.lineWidth=.6+Ce()*.7;let l=Ce()*i,h=Ce()*t,u=3+Ce()*13,d=Ce()*.7-.35;o.beginPath(),o.moveTo(l,h),o.lineTo(l+u,h+u*d),o.stroke()}if(s&&s(o,i,t),n){let c=o.createLinearGradient(0,0,0,t);c.addColorStop(0,`rgba(28,14,4,${n*.25})`),c.addColorStop(1,`rgba(28,14,4,${n})`),o.fillStyle=c,o.fillRect(0,0,i,t)}let a=new Un(r);return a.colorSpace=nn,a.anisotropy=8,a}function R1(){let[i,t]=Mo(256,32);t.fillStyle="#80603d",t.fillRect(0,0,256,32),t.strokeStyle="#cdaa80",t.lineWidth=4,t.beginPath();for(let n=0;n<=256;n++)t.lineTo(n,16+Math.sin(n/256*Math.PI*16)*10);t.stroke(),t.fillStyle="#cfac83",t.fillRect(0,0,256,6),t.fillRect(0,26,256,6);let e=new Un(i);return e.colorSpace=nn,e.wrapS=Je,e.anisotropy=8,e}function I1(){let[i,t]=Mo(512,512);t.fillStyle="#808080",t.fillRect(0,0,512,512);for(let n=0;n<512;n+=9)t.fillStyle="rgba(0,0,0,.2)",t.fillRect(n,0,3,512);for(let n=0;n<9e3;n++)t.fillStyle=`rgba(${Ce()>.5?"255,255,255":"0,0,0"},.13)`,t.fillRect(Ce()*512,Ce()*512,2,1);let e=new Un(i);return e.wrapS=e.wrapT=Je,e}var Cf="rgba(38,22,14,.86)";function sh(i,t,e){i.fillStyle=i.strokeStyle=Cf,i.lineJoin=i.lineCap="round";let n=t/1024,s=300*n,r=e*.7,o=78*n,a=(l,h)=>[s+l*o,r+h*o],c=(...l)=>{i.beginPath(),l.forEach(h=>i.lineTo(...a(...h))),i.closePath()};i.lineWidth=8*n,c([0,-1],[.9,-.5],[.9,.5],[0,1],[-.9,.5],[-.9,-.5]),i.stroke(),i.beginPath(),i.moveTo(...a(-.9,-.5)),i.lineTo(...a(0,0)),i.lineTo(...a(.9,-.5)),i.moveTo(...a(0,0)),i.lineTo(...a(0,1)),i.stroke(),c([-.54,-.7],[-.36,-.8],[.54,-.3],[.36,-.2]),i.fill(),c([.36,-.2],[.54,-.3],[.54,.7],[.36,.8]),i.fill(),i.textBaseline="alphabetic",i.font=`600 ${152*n}px Outfit, sans-serif`,i.letterSpacing=`${-6*n}px`,i.fillText("estilo",s+108*n,r+26*n),i.font=`500 ${41*n}px Outfit, sans-serif`,i.letterSpacing=`${15*n}px`,i.fillText("MAYORISTA",s+114*n,r+82*n),i.letterSpacing="0px"}function P1(i,t,e){i.strokeStyle=i.fillStyle=Cf,i.lineWidth=9,i.lineJoin=i.lineCap="round";let n=e*.7;for(let r of[t*.26,t*.37])i.beginPath(),i.moveTo(r,n+46),i.lineTo(r,n-40),i.moveTo(r-24,n-12),i.lineTo(r,n-42),i.lineTo(r+24,n-12),i.stroke();i.fillRect(t*.26-34,n+62,t*.11+68,9);let s=t*.64;i.beginPath(),i.moveTo(s-34,n-46),i.lineTo(s+34,n-46),i.quadraticCurveTo(s+34,n+12,s,n+16),i.quadraticCurveTo(s-34,n+12,s-34,n-46),i.fill(),i.beginPath(),i.moveTo(s,n+14),i.lineTo(s,n+62),i.moveTo(s-26,n+66),i.lineTo(s+26,n+66),i.stroke()}async function jv(i,{quieta:t=!1}={}){try{await Promise.all([document.fonts.load("600 100px Outfit","estilo"),document.fonts.load("500 40px Outfit","MAYORISTA")])}catch{}let e=new Ms({antialias:!0,alpha:!0,powerPreference:"low-power"});e.setPixelRatio(Math.min(Math.max(devicePixelRatio||1,1.5),2)),e.shadowMap.enabled=!0,e.shadowMap.type=Yi,e.toneMapping=ds,e.toneMappingExposure=1.06;let n=e.domElement;n.setAttribute("aria-hidden","true"),i.prepend(n);let s=new wn,r=new Ve(25,1,.1,60),o=new Ni(e);s.environment=o.fromScene(new bs,.04).texture,s.environmentIntensity=.55,o.dispose();let a=new Mn("#fff3e2",2.5);a.position.set(-3.4,6.2,4.2),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.radius=7,a.shadow.bias=-4e-4,a.shadow.normalBias=.02,Object.assign(a.shadow.camera,{left:-3.6,right:3.6,top:4,bottom:-3,near:1,far:16}),s.add(a);let c=new Mn("#cdbcff",.55);c.position.set(5,2.5,1.5),s.add(c);let l=new Zt(new ke(16,16),new hs({color:"#2b2140",opacity:.24}));l.rotation.x=-Math.PI/2,l.position.y=-.16,l.receiveShadow=!0,s.add(l);let h=1.8,u=new te({roughness:.42,clearcoat:.35,clearcoatRoughness:.35,envMapIntensity:.9}),d=new Zt(new ls([[0,-.16],[h-.03,-.16],[h,-.13],[h,-.035],[h-.012,-.01],[h-.04,0],[0,0]].map(nt=>new ft(...nt)),128),u);d.castShadow=d.receiveShadow=!0,s.add(d);let f=new te({color:"#9a78f7",roughness:.3,clearcoat:.6}),g=new Zt(new se(h+.002,.013,10,160),f);g.rotation.x=Math.PI/2,g.position.y=-.085,s.add(g);let[_,m]=Mo(256,256);m.filter="blur(15px)",m.fillStyle="#1d1430",m.fillRect(52,52,152,152);let p=new Zt(new ke(Zn*1.62,$n*1.62),new Ke({map:new Un(_),transparent:!0,opacity:.62,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.y=.004;let b=new an;b.rotation.y=-.52,s.add(b),b.add(p);let S=new an;b.add(S);let M=I1(),R=R1(),E=(nt,_t)=>new pe({map:nt,bumpMap:M,bumpScale:.55,roughness:.9,metalness:0,envMapIntensity:.8,..._t}),I="#cdaa81",P="#bd9a70",x=(nt=>{let _t=R.clone();return _t.repeat.x=nt,new pe({map:_t,roughness:.95})})(9),C=new pe({color:"#bd9a6f",roughness:.95}),U=(nt,_t)=>E(yi(nt,_t,P,{sombra:.62})),N=(nt,_t)=>{let Rt=new Zt(nt,_t);return Rt.castShadow=Rt.receiveShadow=!0,S.add(Rt),Rt},B=E(yi(1024,654,I,{dibujo:sh})),z=E(yi(757,632,I,{dibujo:P1})),X=E(yi(1024,654,I)),K=U(1024,654),W=U(757,632),ot=C;N(new Pe(Zn,hn+we,we),[ot,ot,x,ot,B,K]).position.set(0,(hn+we)/2,$n/2-we/2),N(new Pe(Zn,hn+we,we),[ot,ot,x,ot,K,X]).position.set(0,(hn+we)/2,-$n/2+we/2),N(new Pe(we,hn,$n-2*we),[z,W,ot,ot,ot,ot]).position.set(Zn/2-we/2,hn/2,0),N(new Pe(we,hn,$n-2*we),[W,z,ot,ot,ot,ot]).position.set(-Zn/2+we/2,hn/2,0),N(new Pe(Zn-2*we,we,$n-2*we),E(yi(512,400,"#80623f"))).position.set(0,we/2,0);let Mt=new te({color:"#8a63f5",roughness:.28,clearcoat:.7,clearcoatRoughness:.25,transparent:!0,opacity:.93,side:de,bumpMap:M,bumpScale:.12}),vt={},kt=$n/2-.004;function qt(nt,_t,Rt,At,ae,We){let ye=new an;ye.position.set(..._t),ye.position.y+=We;let be=At==="z",Fe=ae,zn=E(yi(1024,400,I)),ji=E(yi(1024,400,P,{sombra:.1})),xi=new Zt(be?new Pe(kt,we,Rt):new Pe(Rt,we,kt),be?[x,x,zn,ji,ot,ot]:[ot,ot,zn,ji,x,x]);if(xi.castShadow=xi.receiveShadow=!0,xi.position.set(be?Fe*kt/2:0,0,be?0:Fe*kt/2),ye.add(xi),!be){let Kn=new Zt(new Pe(Rt+.006,.006,.17),Mt);Kn.position.set(0,we/2+.003,Fe*(kt-.085)),Kn.receiveShadow=!0,ye.add(Kn)}let li=new Zt(new mn(we/2,we/2,Rt,14),ot);li.rotation[be?"x":"z"]=Math.PI/2,li.castShadow=li.receiveShadow=!0,ye.add(li),S.add(ye),vt[nt]=Kn=>{ye.rotation[At]=(be?Fe:-Fe)*Kn}}qt("i",[-Zn/2+we/2,hn,0],$n-2*we-.02,"z",1,we*.45),qt("d",[Zn/2-we/2,hn,0],$n-2*we-.02,"z",-1,we*.45),qt("b",[0,hn,-$n/2],Zn-.01,"x",1,we*1.5),qt("f",[0,hn,$n/2],Zn-.01,"x",-1,we*1.5);for(let nt of[-1,1]){let _t=new Zt(new ke(.34,.26),Mt);_t.position.set(nt*(Zn/2+.004),hn-.1,0),_t.rotation.y=nt*Math.PI/2,S.add(_t)}let le=0,Kt=nt=>{le=nt;let _t=(Rt,At)=>Math.max(0,Math.min(1.06,(nt-Rt)/At));vt.f(Cc.f*_t(0,.8)),vt.b(Cc.b*_t(.06,.8)),vt.i(Cc.i*_t(.2,.8)),vt.d(Cc.d*_t(.16,.84))};Kt(0);let it=["#b79cff","#d9caff","#ffffff","#e3e1ea","#dcb98d"],st=new Ze,St=new Xt,Tt=new Ln(new se(.13,.014,4,10,2.5).scale(1,1,1.9),new pe({roughness:.75,side:de}),230);for(let nt=0;nt<230;nt++)st.position.set((Ce()-.5)*(Zn-.42),1+Ce()*.2,(Ce()-.5)*($n-.4)),st.rotation.set(Ce()*6.3,Ce()*6.3,Ce()*6.3),st.scale.setScalar(.7+Ce()*.6),st.updateMatrix(),Tt.setMatrixAt(nt,st.matrix),Tt.setColorAt(nt,St.set(it[nt%5]));Tt.castShadow=Tt.receiveShadow=!0,S.add(Tt);let Pt=64,Ht=new Ln(new ke(.085,.045),new pe({roughness:.5,side:de}),Pt),ge=[];for(let nt=0;nt<Pt;nt++){let _t=Ce()*6.3,Rt=.35+Ce()*1.05;ge.push({x:Math.cos(_t)*Rt,z:Math.sin(_t)*Rt*.8,y:3.1+Ce()*1.9,r:[Ce()*9,Ce()*9,Ce()*9],d:Ce()*.12}),Ht.setColorAt(nt,St.set(it[nt%4]))}Ht.visible=!1,Ht.frustumCulled=!1,b.add(Ht);let D=()=>(Ht.visible=!0,Ot(2300,nt=>{ge.forEach((_t,Rt)=>{let At=Math.max(0,nt*2.3-_t.d);st.position.set(_t.x*At*1.15,1.2+_t.y*At-2.35*At*At,_t.z*At*1.15),st.rotation.set(_t.r[0]*At,_t.r[1]*At,_t.r[2]*At),st.scale.setScalar(Math.min(1,At*6)*Math.max(0,Math.min(1,(st.position.y+.05)*2.5,(1-nt)*6))),st.updateMatrix(),Ht.setMatrixAt(Rt,st.matrix)}),Ht.instanceMatrix.needsUpdate=!0,nt>=1&&(Ht.visible=!1)})),G=.88,Y=new Ji(G,G,.2,3,.022),Z=new pe({color:"#f3f1f6",roughness:.55}),J=[{x:-.74,y:hn+.98,z:-.42,r:[-.04,.34,.2]},{x:.6,y:hn+1.06,z:-.42,r:[-.05,.32,-.15]},{x:-.5,y:hn+.24,z:.3,r:[-.12,.42,-.06]},{x:.68,y:hn+.22,z:.26,r:[-.1,.42,.08]}],ut=.94,at=[null,null,null,null],k=[null,null,null,null],lt={},H=nt=>new Promise((_t,Rt)=>{let At=new Image;At.crossOrigin="anonymous",At.onload=()=>_t(At),At.onerror=Rt,At.src=nt});function w(nt){if(lt[nt])return lt[nt];let _t=new an,Rt=new an,At=Sn[nt]();At.scale.multiplyScalar(ut),At.position.multiplyScalar(ut),Rt.add(At),_t.add(Rt),_t.updateMatrixWorld(!0);let ae=new vn().setFromObject(Rt,!0);return _t.userData={vivo:Rt,b:ae},lt[nt]=_t}async function y(nt,_t){if(Sn[nt.id]){let Fe=w(nt.id);return $(Fe,_t,0),Fe}let[Rt,At]=Mo(512,512);At.fillStyle="#fff",At.fillRect(0,0,512,512);try{let Fe=await H(nt.mini).catch(()=>H(nt.full)),zn=Math.min(Fe.naturalWidth,Fe.naturalHeight);At.drawImage(Fe,(Fe.naturalWidth-zn)/2,(Fe.naturalHeight-zn)/2,zn,zn,12,12,488,488)}catch{}let ae=new Un(Rt);ae.colorSpace=nn,ae.anisotropy=8;let We=new te({map:ae,roughness:.5,clearcoat:.25,clearcoatRoughness:.4}),ye=new Zt(Y,[Z,Z,Z,Z,We,Z]),be=new an;return be.add(ye),ye.castShadow=ye.receiveShadow=!0,be.userData={f:We,t:ae,vivo:ye,b:new vn(new L(-G/2,-G/2,-.1),new L(G/2,G/2,.1))},$(be,_t,0),be}let F=nt=>({x:J[nt].x*.86,y:.68,z:J[nt].z*.8});function $(nt,_t,Rt){let At=F(_t),ae=J[_t],We=1-(1-Rt)**2.2,ye=Math.sin(Math.min(1,Rt)*Math.PI)*.62,be=Math.sin(Math.min(1,Rt)*Math.PI),Fe=_t%2?1:-1;nt.position.set(At.x+(ae.x-At.x)*Rt+be*Fe*.16,At.y+(ae.y-At.y)*We+ye,At.z+(ae.z-At.z)*Rt+be*.1),nt.rotation.set(ae.r[0]*Rt-be*.3,ae.r[1]*Rt+be*Fe*.75,ae.r[2]*Rt-be*Fe*.3)}let rt=nt=>{let _t=at[nt];_t&&(b.remove(_t),_t.userData.f?.dispose(),_t.userData.t?.dispose(),at[nt]=null)},j=new Set,Nt=0,pt=!0,Ft=0,Ut=0,mt=0,Ct=0,Jt=!0,Ot=(nt,_t,Rt=ae=>ae,At=0)=>new Promise(ae=>{j.add({t0:performance.now()+At,ms:nt,fn:_t,curva:Rt,ok:ae}),O()}),Et=nt=>nt<.5?4*nt*nt*nt:1-(-2*nt+2)**3/2,oe=nt=>1-(1-nt)**3,O=()=>{Nt||(Nt=requestAnimationFrame(Gt))};function yt(){let nt=mt*.16,_t=.385+Ct*.05,Rt=bt;r.position.set(Math.sin(nt)*Math.cos(_t)*Rt,1.12+Math.sin(_t)*Rt,Math.cos(nt)*Math.cos(_t)*Rt),r.lookAt(.06,1.36,0)}let bt=11.2,Lt=new L;function gt(nt,_t,Rt,At){return Lt.set(_t,Rt,At),nt.localToWorld(Lt),Lt.project(r),[(Lt.x+1)/2*i.clientWidth,(1-Lt.y)/2*i.clientHeight]}let ht=0;function Gt(nt){if(Nt=0,!j.size&&!pt&&nt-ht<30){O();return}ht=nt,pt=!1,t||at.forEach((At,ae)=>{if(!At)return;let We=At.userData.vivo,ye=nt/1e3;We.position.y=Math.sin(ye*1.25+ae*1.7)*.028,We.rotation.y=Math.sin(ye*.7+ae*2.1)*.16,We.rotation.z=Math.sin(ye*.9+ae)*.02});for(let At of[...j]){let ae=(nt-At.t0)/At.ms;ae<0||(At.fn(At.curva(Math.min(1,ae))),ae>=1&&(j.delete(At),At.ok()))}let _t=Ft-mt,Rt=Ut-Ct;mt+=_t*.09,Ct+=Rt*.09,Math.abs(_t)+Math.abs(Rt)>.002&&(pt=!0),yt(),Jt&&e.render(s,r),at.forEach((At,ae)=>{let We=k[ae];if(!At||!We)return;let{min:ye,max:be}=At.userData.b,Fe=(ye.z+be.z)/2,zn=[[ye.x,ye.y],[be.x,ye.y],[be.x,be.y],[ye.x,be.y]].map(([V,tt])=>gt(At,V,tt,Fe)),ji=zn.map(V=>V[0]),xi=zn.map(V=>V[1]),li=Math.min(...ji),Kn=Math.min(...xi),[Rc,A]=ae<2?gt(At,(ye.x+be.x)/2,be.y+.05,Fe):gt(At,ae===2?ye.x:be.x,ye.y+(be.y-ye.y)*.62,Fe);Object.assign(We.style,{left:li+"px",top:Kn+"px",width:Math.max(...ji)-li+"px",height:Math.max(...xi)-Kn+"px"}),We.style.setProperty("--px",Rc-li+"px"),We.style.setProperty("--py",A-Kn+"px")}),(Jt&&(j.size||pt||!t)||j.size)&&O()}function ne(){let nt=i.clientWidth,_t=i.clientHeight;!nt||!_t||(e.setSize(nt,_t,!1),r.aspect=nt/_t,bt=11.2*Math.max(1,1.06/r.aspect),r.updateProjectionMatrix(),pt=!0,O())}new ResizeObserver(ne).observe(i),ne();let Ee=()=>{u.color.set(getComputedStyle(document.documentElement).getPropertyValue("--podio").trim()||"#f1eff7"),pt=!0,O()};Ee(),new MutationObserver(Ee).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme","class"]}),matchMedia("(prefers-color-scheme:dark)").addEventListener("change",Ee);let Me=()=>Ot(560,nt=>{let _t=Math.sin(nt*Math.PI),Rt=Math.sin(nt*Math.PI*6);S.rotation.z=Rt*.028*_t,S.rotation.x=Math.cos(nt*Math.PI*5)*.014*_t,S.position.y=Math.abs(Rt)*.045*_t}),Jn=nt=>nt<.78?oe(nt/.78)*.985:.985+(nt-.78)/.22*.015*1.12/1.12,Cn=(nt,_t=0)=>Ot(1050,Rt=>$(at[nt],nt,Rt),Jn,_t),mr=(nt,_t=0)=>Ot(620,Rt=>$(at[nt],nt,1-Rt),Et,_t);return{canvas:n,medir:ne,foto(){return yt(),e.render(s,r),n.toDataURL("image/webp",.86)},ver(nt){Jt=nt,nt&&(pt=!0,O())},mouse(nt,_t){Ft=nt,Ut=_t,pt=!0,O()},async preparar(nt){let _t=await Promise.all(nt.map(y));[0,1,2,3].forEach(rt),_t.forEach((Rt,At)=>{at[At]=Rt,b.add(Rt)}),pt=!0,await e.compileAsync?.(s,r).catch(()=>{}),O()},async calentar(nt){for(let _t of nt)if(Sn[_t]&&!lt[_t]){for(await new Promise(At=>window.requestIdleCallback?requestIdleCallback(At,{timeout:1500}):setTimeout(At,200));j.size;)await new Promise(At=>setTimeout(At,120));let Rt=w(_t);await e.compileAsync(Rt,r,s).catch(()=>{}),Rt.traverse(At=>[At.material].flat().forEach(ae=>ae&&["map","bumpMap"].forEach(We=>ae[We]&&e.initTexture(ae[We]))))}},botones(nt){nt.forEach((_t,Rt)=>k[Rt]=_t),pt=!0,O()},quieta(){Kt(1),at.forEach((nt,_t)=>nt&&$(nt,_t,1)),pt=!0,O()},async abrir(nt=()=>{}){await Me();let _t=Ot(1050,Kt,Rt=>oe(Rt));setTimeout(D,260),await Promise.all([_t,...[0,1,2,3].map(async Rt=>{let At=330+Rt*130;setTimeout(()=>nt(Rt),At+900),await Cn(Rt,At)})])},async cerrar(){await Promise.all([0,1,2,3].map(nt=>mr(3-nt,nt*80))),await Ot(620,nt=>Kt(1-nt),Et)},async cambiar(nt,_t,Rt){let At=await y(_t,nt);await mr(nt),rt(nt),at[nt]=At,b.add(At),Rt(),await Cn(nt)},destacar(nt,_t){let Rt=at[nt];if(!Rt)return;let At=Rt.scale.x,ae=_t?1.09:1;Ot(220,We=>Rt.scale.setScalar(At+(ae-At)*We),oe)}}}function Qv(i,{quieta:t=!1}={}){let e=new Ms({antialias:!0,alpha:!0,powerPreference:"low-power"});e.setPixelRatio(Math.min(Math.max(devicePixelRatio||1,2),3)),e.toneMapping=ds,e.toneMappingExposure=1.1,e.shadowMap.enabled=!0,e.shadowMap.type=Yi;let n=e.domElement;n.className="lila3d",n.setAttribute("aria-hidden","true");let s=new wn,r=new Ve(24,1,.1,20);r.position.set(0,.5,3.05),r.lookAt(.02,.335,0);let o=new Ni(e);s.environment=o.fromScene(new bs,.04).texture,s.environmentIntensity=.75,o.dispose();let a=new Mn("#fff6ea",2.3);a.position.set(-1.6,2.6,3),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.radius=4,a.shadow.normalBias=.01,Object.assign(a.shadow.camera,{left:-1,right:1,top:1.2,bottom:-1,near:.5,far:8}),s.add(a);let c=new an,l=[];s.add(c);let h=new te({color:"#bda4ff",roughness:.28,clearcoat:.8,clearcoatRoughness:.18}),u=new te({color:"#140d26",roughness:.14,clearcoat:1}),d=new Ke({color:"#e2d6ff"}),f=new te({color:"#7d55f0",roughness:.3,clearcoat:.6}),g=new pe({color:"#8ff0b4",emissive:"#3fd07a",emissiveIntensity:.8}),_=(z,X,K,W,ot,Mt=c)=>{let vt=new Zt(z,X);return vt.position.set(K,W,ot),vt.castShadow=vt.receiveShadow=!0,Mt.add(vt),vt};_(new Ji(.72,.58,.5,8,.2),h,0,.29,0),_(new Ji(.56,.31,.1,6,.049),u,0,.34,.225);for(let z of[-1,1]){let X=_(new Ue(.037,.05,8,16),d,z*.115,.35,.276);X.castShadow=!1,l.push(X)}_(new se(.085,.013,10,24,Math.PI),f,0,.15,.247).rotation.z=Math.PI,_(new Oe(.075,24,18),f,-.37,.3,0),_(new mn(.015,.015,.16,12),f,0,.64,0),_(new Oe(.05,24,18),g,0,.74,0);let m=new an;m.position.set(.35,.27,0),c.add(m),_(new Oe(.07,20,16),f,0,0,0,m);let p=_(new Ue(.032,.15,8,14),f,.055,.1,.03,m);p.rotation.z=-.5,_(new Oe(.062,22,16),h,.115,.22,.05,m),i.append(n);let b=0,S=0,M=0,R=0,E=0,I=!1,P=[],T=()=>{!b&&!I&&(b=requestAnimationFrame(x))};function x(z){b=0;for(let W=P.length;W--;){let ot=Math.min(1,Math.max(0,(z-P[W].t0)/P[W].ms));P[W].fn(ot),ot>=1&&P.splice(W,1)}let X=S-R,K=M-E;R+=X*.12,E+=K*.12,c.rotation.y=R*.5,c.rotation.x=E*.22,e.render(s,r),(P.length||Math.abs(X)+Math.abs(K)>.003)&&T()}let C=(z,X)=>{P.push({t0:performance.now(),ms:z,fn:X}),T()},U=()=>C(180,z=>l.forEach(X=>X.scale.y=1-Math.sin(z*Math.PI)*.9)),N=()=>C(1300,z=>{m.rotation.z=Math.sin(z*Math.PI*5)*.42*Math.sin(z*Math.PI),c.rotation.z=Math.sin(z*Math.PI)*.09,c.position.y=Math.abs(Math.sin(z*Math.PI*2))*.035}),B=()=>{let z=n.clientWidth||66;e.setSize(z,z,!1),T()};if(new ResizeObserver(B).observe(n),B(),new IntersectionObserver(([z])=>{I=!z.isIntersecting,T()}).observe(n),!t){let z=0;setInterval(()=>{document.hidden||I||(U(),++z%3===0&&N())},3600),setTimeout(N,900),matchMedia("(pointer:fine)").matches&&addEventListener("pointermove",X=>{let K=n.getBoundingClientRect();S=Math.max(-1,Math.min(1,(X.clientX-K.left-K.width/2)/500)),M=Math.max(-1,Math.min(1,(X.clientY-K.top-K.height/2)/500)),T()},{passive:!0})}return{saludar:N,foto(){return e.render(s,r),n.toDataURL("image/webp",.92)}}}export{yi as carton,C1 as crearBebe,jv as crearCaja,t1 as crearCocina,Qv as crearLila,j_ as crearLocal,Q_ as crearMates,R_ as crearReyes,z_ as crearVerano,sh as impresion};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
