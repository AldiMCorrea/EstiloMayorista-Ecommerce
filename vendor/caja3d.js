var Qh=0,Dl=1,tu=2;var _o=1,eu=2,Si=3,Ni=0,cn=1,le=2,zi=0,gs=1,Ts=2,Ll=3,Ul=4,nu=5,Ki=100,iu=101,su=102,ru=103,ou=104,au=200,cu=201,lu=202,hu=203,aa=204,ca=205,uu=206,fu=207,du=208,pu=209,mu=210,gu=211,_u=212,yu=213,xu=214,Oa=0,Ba=1,za=2,_s=3,Ga=4,ka=5,Va=6,Ha=7,Wa=0,vu=1,Mu=2,Gi=0,Su=1,bu=2,Tu=3,wu=4,Eu=5,Au=6,Xa=7;var Nl=300,ws=301,Es=302,qa=303,Ya=304,yo=306,$e=1e3,Ji=1001,la=1002,yn=1003,Cu=1004;var xo=1005;var hi=1006,Za=1007;var ts=1008;var fi=1009,Fl=1010,Ol=1011,ur=1012,$a=1013,es=1014,di=1015,fr=1016,Ja=1017,Ka=1018,dr=1020,Bl=35902,zl=35899,Gl=1021,kl=1022,Qn=1023,Qs=1026,pr=1027,ja=1028,Qa=1029,Vl=1030,tc=1031;var ec=1033,vo=33776,Mo=33777,So=33778,bo=33779,nc=35840,ic=35841,sc=35842,rc=35843,oc=36196,ac=37492,cc=37496,lc=37808,hc=37809,uc=37810,fc=37811,dc=37812,pc=37813,mc=37814,gc=37815,_c=37816,yc=37817,xc=37818,vc=37819,Mc=37820,Sc=37821,bc=36492,Tc=36494,wc=36495,Ec=36283,Ac=36284,Cc=36285,Rc=36286;var kr=2300,ha=2301,oa=2302,Ml=2400,Sl=2401,bl=2402;var Ru=3200,Iu=3201;var Ic=0,Pu=1,qn="",on="srgb",ys="srgb-linear",Vr="linear",Ne="srgb";var ms=7680;var Tl=519,Du=512,Lu=513,Uu=514,Hl=515,Nu=516,Fu=517,Ou=518,Bu=519,ua=35044;var Wl="300 es",li=2e3,Hr=2001;var Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qc=Math.PI/180,fa=180/Math.PI;function Li(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function Qf(i,t){return(i%t+t)%t}function Yc(i,t,e){return(1-e)*i+e*t}function yi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var yt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],y=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=y,t[e+3]=_;return}if(u!==_||c!==f||l!==d||h!==y){let m=1-a,p=c*f+l*d+h*y+u*_,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let E=Math.sqrt(M),w=Math.atan2(E,p*x);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}let v=a*x;if(c=c*m+f*v,l=l*m+d*v,h=h*m+y*v,u=u*m+_*v,m===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],y=r[o+3];return t[e]=a*y+h*u+c*d-l*f,t[e+1]=c*y+h*f+l*u-a*d,t[e+2]=l*y+h*d+a*f-c*u,t[e+3]=h*y-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),y=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*y,this._y=l*d*u-f*h*y,this._z=l*h*y+f*d*u,this._w=l*h*u-f*d*y;break;case"YXZ":this._x=f*h*u+l*d*y,this._y=l*d*u-f*h*y,this._z=l*h*y-f*d*u,this._w=l*h*u+f*d*y;break;case"ZXY":this._x=f*h*u-l*d*y,this._y=l*d*u+f*h*y,this._z=l*h*y+f*d*u,this._w=l*h*u-f*d*y;break;case"ZYX":this._x=f*h*u-l*d*y,this._y=l*d*u+f*h*y,this._z=l*h*y-f*d*u,this._w=l*h*u+f*d*y;break;case"YZX":this._x=f*h*u+l*d*y,this._y=l*d*u+f*h*y,this._z=l*h*y-f*d*u,this._w=l*h*u-f*d*y;break;case"XZY":this._x=f*h*u-l*d*y,this._y=l*d*u-f*h*y,this._z=l*h*y+f*d*u,this._w=l*h*u+f*d*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zc.copy(this).projectOnVector(t),this.sub(Zc)}reflect(t){return this.sub(Zc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zc=new L,bh=new Dn,pe=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],y=n[8],_=s[0],m=s[3],p=s[6],x=s[1],M=s[4],v=s[7],E=s[2],w=s[5],I=s[8];return r[0]=o*_+a*x+c*E,r[3]=o*m+a*M+c*w,r[6]=o*p+a*v+c*I,r[1]=l*_+h*x+u*E,r[4]=l*m+h*M+u*w,r[7]=l*p+h*v+u*I,r[2]=f*_+d*x+y*E,r[5]=f*m+d*M+y*w,r[8]=f*p+d*v+y*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,y=e*u+n*f+s*d;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/y;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply($c.makeScale(t,e)),this}rotate(t){return this.premultiply($c.makeRotation(-t)),this}translate(t,e){return this.premultiply($c.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$c=new pe;function Xl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zu(){let i=Wr("canvas");return i.style.display="block",i}var Th={};function tr(i){i in Th||(Th[i]=!0,console.warn(i))}function Gu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var wh=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eh=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function td(){let i={enabled:!0,workingColorSpace:ys,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ne&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qn?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return tr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return tr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ys]:{primaries:t,whitePoint:n,transfer:Vr,toXYZ:wh,fromXYZ:Eh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:wh,fromXYZ:Eh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var Me=td();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ns,da=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ns===void 0&&(Ns=Wr("canvas")),Ns.width=t.width,Ns.height=t.height;let s=Ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ns}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ui(e[n]/255)*255):e[n]=Ui(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ed=0,er=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Li(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Jc(s[o].image)):r.push(Jc(s[o]))}else r=Jc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Jc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?da.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var nd=0,Kc=new L,En=class i extends Fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ji,s=Ji,r=hi,o=ts,a=Qn,c=fi,l=i.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=Li(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Kc).x}get height(){return this.source.getSize(Kc).y}get depth(){return this.source.getSize(Kc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $e:t.x=t.x-Math.floor(t.x);break;case Ji:t.x=t.x<0?0:1;break;case la:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $e:t.y=t.y-Math.floor(t.y);break;case Ji:t.y=t.y<0?0:1;break;case la:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Nl;En.DEFAULT_ANISOTROPY=1;var Ue=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],y=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(y-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(y+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,v=(d+1)/2,E=(p+1)/2,w=(h+f)/4,I=(u+_)/4,P=(y+m)/4;return M>v&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=I/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=P/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=I/r,s=P/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-y)*(m-y)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-y)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pa=class extends Fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new En(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:hi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new er(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends pa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xr=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ma=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lo.copy(n.boundingBox)),Lo.applyMatrix4(t.matrixWorld),this.union(Lo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cr),Uo.subVectors(this.max,Cr),Fs.subVectors(t.a,Cr),Os.subVectors(t.b,Cr),Bs.subVectors(t.c,Cr),Wi.subVectors(Os,Fs),Xi.subVectors(Bs,Os),us.subVectors(Fs,Bs);let e=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-us.z,us.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,us.z,0,-us.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-us.y,us.x,0];return!jc(e,Fs,Os,Bs,Uo)||(e=[1,0,0,0,1,0,0,0,1],!jc(e,Fs,Os,Bs,Uo))?!1:(No.crossVectors(Wi,Xi),e=[No.x,No.y,No.z],jc(e,Fs,Os,Bs,Uo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ai=[new L,new L,new L,new L,new L,new L,new L,new L],oi=new L,Lo=new An,Fs=new L,Os=new L,Bs=new L,Wi=new L,Xi=new L,us=new L,Cr=new L,Uo=new L,No=new L,fs=new L;function jc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fs.fromArray(i,r);let a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),c=t.dot(fs),l=e.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var id=new An,Rr=new L,Qc=new L,Oi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):id.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);let e=Rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(Qc)),this.expandByPoint(Rr.copy(t.center).sub(Qc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ci=new L,tl=new L,Fo=new L,qi=new L,el=new L,Oo=new L,nl=new L,qr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){tl.copy(t).add(e).multiplyScalar(.5),Fo.copy(e).sub(t).normalize(),qi.copy(this.origin).sub(tl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Fo),a=qi.dot(this.direction),c=-qi.dot(Fo),l=qi.lengthSq(),h=Math.abs(1-o*o),u,f,d,y;if(h>0)if(u=o*c-a,f=o*a-c,y=r*h,u>=0)if(f>=-y)if(f<=y){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-y?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=y?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(tl).addScaledVector(Fo,f),d}intersectSphere(t,e){Ci.subVectors(t.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,s,r){el.subVectors(e,t),Oo.subVectors(n,t),nl.crossVectors(el,Oo);let o=this.direction.dot(nl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qi.subVectors(this.origin,t);let c=a*this.direction.dot(Oo.crossVectors(qi,Oo));if(c<0)return null;let l=a*this.direction.dot(el.cross(qi));if(l<0||c+l>o)return null;let h=-a*qi.dot(nl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,y,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,y,_,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,y,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=y,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/zs.setFromMatrixColumn(t,0).length(),r=1/zs.setFromMatrixColumn(t,1).length(),o=1/zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,y=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+y*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=y+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,y=l*h,_=l*u;e[0]=f+_*a,e[4]=y*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-y,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,y=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=y+d*a,e[1]=d+y*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,y=a*h,_=a*u;e[0]=c*h,e[4]=y*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-y,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,y=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=y*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+y,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*c,d=o*l,y=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-y,e[2]=y*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sd,t,rd)}lookAt(t,e,n){let s=this.elements;return Gn.subVectors(t,e),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),Yi.crossVectors(n,Gn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),Yi.crossVectors(n,Gn)),Yi.normalize(),Bo.crossVectors(Gn,Yi),s[0]=Yi.x,s[4]=Bo.x,s[8]=Gn.x,s[1]=Yi.y,s[5]=Bo.y,s[9]=Gn.y,s[2]=Yi.z,s[6]=Bo.z,s[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],y=n[2],_=n[6],m=n[10],p=n[14],x=n[3],M=n[7],v=n[11],E=n[15],w=s[0],I=s[4],P=s[8],T=s[12],S=s[1],A=s[5],U=s[9],N=s[13],k=s[2],z=s[6],X=s[10],K=s[14],V=s[3],xt=s[7],_t=s[11],Tt=s[15];return r[0]=o*w+a*S+c*k+l*V,r[4]=o*I+a*A+c*z+l*xt,r[8]=o*P+a*U+c*X+l*_t,r[12]=o*T+a*N+c*K+l*Tt,r[1]=h*w+u*S+f*k+d*V,r[5]=h*I+u*A+f*z+d*xt,r[9]=h*P+u*U+f*X+d*_t,r[13]=h*T+u*N+f*K+d*Tt,r[2]=y*w+_*S+m*k+p*V,r[6]=y*I+_*A+m*z+p*xt,r[10]=y*P+_*U+m*X+p*_t,r[14]=y*T+_*N+m*K+p*Tt,r[3]=x*w+M*S+v*k+E*V,r[7]=x*I+M*A+v*z+E*xt,r[11]=x*P+M*U+v*X+E*_t,r[15]=x*T+M*N+v*K+E*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],y=t[3],_=t[7],m=t[11],p=t[15];return y*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+_*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],y=t[12],_=t[13],m=t[14],p=t[15],x=u*m*l-_*f*l+_*c*d-a*m*d-u*c*p+a*f*p,M=y*f*l-h*m*l-y*c*d+o*m*d+h*c*p-o*f*p,v=h*_*l-y*u*l+y*a*d-o*_*d-h*a*p+o*u*p,E=y*u*c-h*_*c-y*a*f+o*_*f+h*a*m-o*u*m,w=e*x+n*M+s*v+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/w;return t[0]=x*I,t[1]=(_*f*r-u*m*r-_*s*d+n*m*d+u*s*p-n*f*p)*I,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*I,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*I,t[4]=M*I,t[5]=(h*m*r-y*f*r+y*s*d-e*m*d-h*s*p+e*f*p)*I,t[6]=(y*c*r-o*m*r-y*s*l+e*m*l+o*s*p-e*c*p)*I,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*I,t[8]=v*I,t[9]=(y*u*r-h*_*r-y*n*d+e*_*d+h*n*p-e*u*p)*I,t[10]=(o*_*r-y*a*r+y*n*l-e*_*l-o*n*p+e*a*p)*I,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*I,t[12]=E*I,t[13]=(h*_*s-y*u*s+y*n*f-e*_*f-h*n*m+e*u*m)*I,t[14]=(y*a*s-o*_*s-y*n*c+e*_*c+o*n*m-e*a*m)*I,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,y=r*u,_=o*h,m=o*u,p=a*u,x=c*l,M=c*h,v=c*u,E=n.x,w=n.y,I=n.z;return s[0]=(1-(_+p))*E,s[1]=(d+v)*E,s[2]=(y-M)*E,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(f+p))*w,s[6]=(m+x)*w,s[7]=0,s[8]=(y+M)*I,s[9]=(m-x)*I,s[10]=(1-(f+_))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=zs.set(s[0],s[1],s[2]).length(),o=zs.set(s[4],s[5],s[6]).length(),a=zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ai.copy(this);let l=1/r,h=1/o,u=1/a;return ai.elements[0]*=l,ai.elements[1]*=l,ai.elements[2]*=l,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,e.setFromRotationMatrix(ai),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=li,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),y,_;if(c)y=r/(o-r),_=o*r/(o-r);else if(a===li)y=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Hr)y=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=y,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=li,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),y,_;if(c)y=1/(o-r),_=o/(o-r);else if(a===li)y=-2/(o-r),_=-(o+r)/(o-r);else if(a===Hr)y=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=y,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},zs=new L,ai=new Se,sd=new L(0,0,0),rd=new L(1,1,1),Yi=new L,Bo=new L,Gn=new L,Ah=new Se,Ch=new Dn,xn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(_e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ah.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ah,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ch.setFromEuler(this),this.setFromQuaternion(Ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},od=0,Rh=new L,Gs=new Dn,Ri=new Se,zo=new L,Ir=new L,ad=new L,cd=new Dn,Ih=new L(1,0,0),Ph=new L(0,1,0),Dh=new L(0,0,1),Lh={type:"added"},ld={type:"removed"},ks={type:"childadded",child:null},il={type:"childremoved",child:null},Qe=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new xn,n=new Dn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new pe}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(Ih,t)}rotateY(t){return this.rotateOnAxis(Ph,t)}rotateZ(t){return this.rotateOnAxis(Dh,t)}translateOnAxis(t,e){return Rh.copy(t).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ih,t)}translateY(t){return this.translateOnAxis(Ph,t)}translateZ(t){return this.translateOnAxis(Dh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zo.copy(t):zo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Ir,zo,this.up):Ri.lookAt(zo,Ir,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Ri),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lh),ks.child=t,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ld),il.child=t,this.dispatchEvent(il),il.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lh),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,t,ad),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,cd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),y=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),y.length>0&&(n.nodes=y)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Qe.DEFAULT_UP=new L(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new L,Ii=new L,sl=new L,Pi=new L,Vs=new L,Hs=new L,Uh=new L,rl=new L,ol=new L,al=new L,cl=new Ue,ll=new Ue,hl=new Ue,Di=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ci.subVectors(t,e),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ci.subVectors(s,e),Ii.subVectors(n,e),sl.subVectors(t,e);let o=ci.dot(ci),a=ci.dot(Ii),c=ci.dot(sl),l=Ii.dot(Ii),h=Ii.dot(sl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,y=(o*h-a*c)*f;return r.set(1-d-y,y,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Pi.x),c.addScaledVector(o,Pi.y),c.addScaledVector(a,Pi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return cl.setScalar(0),ll.setScalar(0),hl.setScalar(0),cl.fromBufferAttribute(t,e),ll.fromBufferAttribute(t,n),hl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(cl,r.x),o.addScaledVector(ll,r.y),o.addScaledVector(hl,r.z),o}static isFrontFacing(t,e,n,s){return ci.subVectors(n,e),Ii.subVectors(t,e),ci.cross(Ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ci.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Vs.subVectors(s,n),Hs.subVectors(r,n),rl.subVectors(t,n);let c=Vs.dot(rl),l=Hs.dot(rl);if(c<=0&&l<=0)return e.copy(n);ol.subVectors(t,s);let h=Vs.dot(ol),u=Hs.dot(ol);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Vs,o);al.subVectors(t,r);let d=Vs.dot(al),y=Hs.dot(al);if(y>=0&&d<=y)return e.copy(r);let _=d*l-c*y;if(_<=0&&l>=0&&y<=0)return a=l/(l-y),e.copy(n).addScaledVector(Hs,a);let m=h*y-d*u;if(m<=0&&u-h>=0&&d-y>=0)return Uh.subVectors(r,s),a=(u-h)/(u-h+(d-y)),e.copy(s).addScaledVector(Uh,a);let p=1/(m+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(Vs,o).addScaledVector(Hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},Go={h:0,s:0,l:0};function ul(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=Qf(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ul(o,r,t+1/3),this.g=ul(o,r,t),this.b=ul(o,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=ku[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return Me.workingToColorSpace(_n.copy(this),t),Math.round(_e(_n.r*255,0,255))*65536+Math.round(_e(_n.g*255,0,255))*256+Math.round(_e(_n.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(_n.copy(this),e);let n=_n.r,s=_n.g,r=_n.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=on){Me.workingToColorSpace(_n.copy(this),t);let e=_n.r,n=_n.g,s=_n.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zi),this.setHSL(Zi.h+t,Zi.s+e,Zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zi),t.getHSL(Go);let n=Yc(Zi.h,Go.h,e),s=Yc(Zi.s,Go.s,e),r=Yc(Zi.l,Go.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Yt;Yt.NAMES=ku;var hd=0,jn=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=gs,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=aa,this.blendDst=ca,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(n.blending=this.blending),this.side!==Ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==aa&&(n.blendSrc=this.blendSrc),this.blendDst!==ca&&(n.blendDst=this.blendDst),this.blendEquation!==Ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ge=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var rn=new L,ko=new yt,ud=0,nn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ud++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ua,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ko.fromBufferAttribute(this,e),ko.applyMatrix3(t),this.setXY(e,ko.x,ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=yi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=yi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=yi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=yi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=yi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),r=ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ua&&(t.usage=this.usage),t}};var Zr=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $r=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},fd=0,Kn=new Se,fl=new Qe,Ws=new L,kn=new An,Pr=new An,un=new L,be=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xl(t)?$r:Zr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return fl.lookAt(t),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Pr.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(kn.min,Pr.min),kn.expandByPoint(un),un.addVectors(kn.max,Pr.max),kn.expandByPoint(un)):(kn.expandByPoint(Pr.min),kn.expandByPoint(Pr.max))}kn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)un.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(un));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)un.fromBufferAttribute(a,l),c&&(Ws.fromBufferAttribute(t,l),un.add(Ws)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new L,c[P]=new L;let l=new L,h=new L,u=new L,f=new yt,d=new yt,y=new yt,_=new L,m=new L;function p(P,T,S){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,T),y.fromBufferAttribute(r,S),h.sub(l),u.sub(l),d.sub(f),y.sub(f);let A=1/(d.x*y.y-y.x*d.y);isFinite(A)&&(_.copy(h).multiplyScalar(y.y).addScaledVector(u,-d.y).multiplyScalar(A),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-y.x).multiplyScalar(A),a[P].add(_),a[T].add(_),a[S].add(_),c[P].add(m),c[T].add(m),c[S].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let P=0,T=x.length;P<T;++P){let S=x[P],A=S.start,U=S.count;for(let N=A,k=A+U;N<k;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new L,v=new L,E=new L,w=new L;function I(P){E.fromBufferAttribute(s,P),w.copy(E);let T=a[P];M.copy(T),M.sub(E.multiplyScalar(E.dot(T))).normalize(),v.crossVectors(w,T);let A=v.dot(c[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,A)}for(let P=0,T=x.length;P<T;++P){let S=x[P],A=S.start,U=S.count;for(let N=A,k=A+U;N<k;N+=3)I(t.getX(N+0)),I(t.getX(N+1)),I(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let y=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,y),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,y=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let p=0;p<h;p++)f[y++]=l[d++]}return new nn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nh=new Se,ds=new qr,Vo=new Oi,Fh=new L,Ho=new L,Wo=new L,Xo=new L,dl=new L,qo=new L,Oh=new L,Yo=new L,Zt=class extends Qe{constructor(t=new be,e=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){qo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(dl.fromBufferAttribute(u,t),o?qo.addScaledVector(dl,h):qo.addScaledVector(dl.sub(e),h))}e.add(qo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(r),ds.copy(t.ray).recast(t.near),!(Vo.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Vo,Fh)===null||ds.origin.distanceToSquared(Fh)>(t.far-t.near)**2))&&(Nh.copy(r).invert(),ds.copy(t.ray).applyMatrix4(Nh),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,_=f.length;y<_;y++){let m=f[y],p=o[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,E=M;v<E;v+=3){let w=a.getX(v),I=a.getX(v+1),P=a.getX(v+2);s=Zo(this,p,t,n,l,h,u,w,I,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=y,p=_;m<p;m+=3){let x=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=Zo(this,o,t,n,l,h,u,x,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let y=0,_=f.length;y<_;y++){let m=f[y],p=o[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,E=M;v<E;v+=3){let w=v,I=v+1,P=v+2;s=Zo(this,p,t,n,l,h,u,w,I,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=y,p=_;m<p;m+=3){let x=m,M=m+1,v=m+2;s=Zo(this,o,t,n,l,h,u,x,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function dd(i,t,e,n,s,r,o,a){let c;if(t.side===cn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ni,a),c===null)return null;Yo.copy(a),Yo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Yo);return l<e.near||l>e.far?null:{distance:l,point:Yo.clone(),object:i}}function Zo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ho),i.getVertexPosition(c,Wo),i.getVertexPosition(l,Xo);let h=dd(i,t,e,n,Ho,Wo,Xo,Oh);if(h){let u=new L;Di.getBarycoord(Oh,Ho,Wo,Xo,u),s&&(h.uv=Di.getInterpolatedAttribute(s,a,c,l,u,new yt)),r&&(h.uv1=Di.getInterpolatedAttribute(r,a,c,l,u,new yt)),o&&(h.normal=Di.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new L,materialIndex:0};Di.getNormal(Ho,Wo,Xo,f.normal),h.face=f,h.barycoord=u}return h}var Fe=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;y("z","y","x",-1,-1,n,e,t,o,r,0),y("z","y","x",1,-1,n,e,-t,o,r,1),y("x","z","y",1,1,t,n,e,s,o,2),y("x","z","y",1,-1,t,n,-e,s,o,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function y(_,m,p,x,M,v,E,w,I,P,T){let S=v/I,A=E/P,U=v/2,N=E/2,k=w/2,z=I+1,X=P+1,K=0,V=0,xt=new L;for(let _t=0;_t<X;_t++){let Tt=_t*A-N;for(let Vt=0;Vt<z;Vt++){let ee=Vt*S-U;xt[_]=ee*x,xt[m]=Tt*M,xt[p]=k,l.push(xt.x,xt.y,xt.z),xt[_]=0,xt[m]=0,xt[p]=w>0?1:-1,h.push(xt.x,xt.y,xt.z),u.push(Vt/I),u.push(1-_t/P),K+=1}}for(let _t=0;_t<P;_t++)for(let Tt=0;Tt<I;Tt++){let Vt=f+Tt+z*_t,ee=f+Tt+z*(_t+1),se=f+(Tt+1)+z*(_t+1),$t=f+(Tt+1)+z*_t;c.push(Vt,ee,$t),c.push(ee,se,$t),V+=6}a.addGroup(d,V,T),d+=V,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function As(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function bn(i){let t={};for(let e=0;e<i.length;e++){let n=As(i[e]);for(let s in n)t[s]=n[s]}return t}function pd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ql(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var Vu={clone:As,merge:bn},md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=md,this.fragmentShader=gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=pd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Jr=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$i=new L,Bh=new yt,zh=new yt,Ze=class extends Jr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fa*2*Math.atan(Math.tan(qc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,Bh,zh),e.subVectors(zh,Bh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Xs=-90,qs=1,ga=class extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(Xs,qs,t,e);s.layers=this.layers,this.add(s);let r=new Ze(Xs,qs,t,e);r.layers=this.layers,this.add(r);let o=new Ze(Xs,qs,t,e);o.layers=this.layers,this.add(o);let a=new Ze(Xs,qs,t,e);a.layers=this.layers,this.add(a);let c=new Ze(Xs,qs,t,e);c.layers=this.layers,this.add(c);let l=new Ze(Xs,qs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Kr=class extends En{constructor(t=[],e=ws,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_a=class extends vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Kr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fe(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:zi});r.uniforms.tEquirect.value=e;let o=new Zt(s,r),a=e.minFilter;return e.minFilter===ts&&(e.minFilter=hi),new ga(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},fn=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},_d={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,y=.005;l.inputState.pinching&&f>d+y?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-y&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_d)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Vn=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ln=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},jr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ua,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},wn=new L,ir=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=yi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=yi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=yi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=yi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=yi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),r=ze(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Cn=class extends jn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ys,Dr=new L,Zs=new L,$s=new L,Js=new yt,Lr=new yt,Hu=new Se,$o=new L,Ur=new L,Jo=new L,Gh=new yt,pl=new yt,kh=new yt,Un=class extends Qe{constructor(t=new Cn){if(super(),this.isSprite=!0,this.type="Sprite",Ys===void 0){Ys=new be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jr(e,5);Ys.setIndex([0,1,2,0,2,3]),Ys.setAttribute("position",new ir(n,3,0,!1)),Ys.setAttribute("uv",new ir(n,2,3,!1))}this.geometry=Ys,this.material=t,this.center=new yt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zs.setFromMatrixScale(this.matrixWorld),Hu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$s.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zs.multiplyScalar(-$s.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ko($o.set(-.5,-.5,0),$s,o,Zs,s,r),Ko(Ur.set(.5,-.5,0),$s,o,Zs,s,r),Ko(Jo.set(.5,.5,0),$s,o,Zs,s,r),Gh.set(0,0),pl.set(1,0),kh.set(1,1);let a=t.ray.intersectTriangle($o,Ur,Jo,!1,Dr);if(a===null&&(Ko(Ur.set(-.5,.5,0),$s,o,Zs,s,r),pl.set(0,1),a=t.ray.intersectTriangle($o,Jo,Ur,!1,Dr),a===null))return;let c=t.ray.origin.distanceTo(Dr);c<t.near||c>t.far||e.push({distance:c,point:Dr.clone(),uv:Di.getInterpolation(Dr,$o,Ur,Jo,Gh,pl,kh,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ko(i,t,e,n,s,r){Js.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Lr.x=r*Js.x-s*Js.y,Lr.y=s*Js.x+r*Js.y):Lr.copy(Js),i.copy(t),i.x+=Lr.x,i.y+=Lr.y,i.applyMatrix4(Hu)}var sr=class extends En{constructor(t=null,e=1,n=1,s,r,o,a,c,l=yn,h=yn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rr=class extends nn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ks=new Se,Vh=new Se,jo=[],Hh=new An,yd=new Se,Nr=new Zt,Fr=new Oi,Rn=class extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new An),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),Hh.copy(t.boundingBox).applyMatrix4(Ks),this.boundingBox.union(Hh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),Fr.copy(t.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),t.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),Vh.multiplyMatrices(n,Ks),Nr.matrixWorld=Vh,Nr.raycast(t,jo);for(let o=0,a=jo.length;o<a;o++){let c=jo[o];c.instanceId=r,c.object=this,e.push(c)}jo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new sr(new Float32Array(s*this.count),s,this.count,ja,di));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ml=new L,xd=new L,vd=new pe,_i=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ml.subVectors(n,e).cross(xd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ml),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vd.getNormalMatrix(t),s=this.coplanarPoint(ml).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new Oi,Md=new yt(.5,.5),Qo=new L,or=class{constructor(t=new _i,e=new _i,n=new _i,s=new _i,r=new _i,o=new _i){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=li,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],y=r[8],_=r[9],m=r[10],p=r[11],x=r[12],M=r[13],v=r[14],E=r[15];if(s[0].setComponents(l-o,d-h,p-y,E-x).normalize(),s[1].setComponents(l+o,d+h,p+y,E+x).normalize(),s[2].setComponents(l+a,d+u,p+_,E+M).normalize(),s[3].setComponents(l-a,d-u,p-_,E-M).normalize(),n)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(l-c,d-f,p-m,E-v).normalize();else if(s[4].setComponents(l-c,d-f,p-m,E-v).normalize(),e===li)s[5].setComponents(l+c,d+f,p+m,E+v).normalize();else if(e===Hr)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){ps.center.set(0,0,0);let e=Md.distanceTo(t.center);return ps.radius=.7071067811865476+e,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Qo.x=s.normal.x>0?t.max.x:t.min.x,Qo.y=s.normal.y>0?t.max.y:t.min.y,Qo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ar=class extends jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Wh=new Se,wl=new qr,ta=new Oi,ea=new L,Qr=class extends Qe{constructor(t=new be,e=new ar){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,t.ray.intersectsSphere(ta)===!1)return;Wh.copy(s).invert(),wl.copy(t.ray).applyMatrix4(Wh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let y=f,_=d;y<_;y++){let m=l.getX(y);ea.fromBufferAttribute(u,m),Xh(ea,m,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let y=f,_=d;y<_;y++)ea.fromBufferAttribute(u,y),Xh(ea,y,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xh(i,t,e,n,s,r,o){let a=wl.distanceSqToPoint(i);if(a<e){let c=new L;wl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Hn=class extends En{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},to=class extends En{constructor(t,e,n=es,s,r,o,a=yn,c=yn,l,h=Qs,u=1){if(h!==Qs&&h!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},eo=class extends En{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ve=class i extends be{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,y=n*2+r,_=s+1,m=new L,p=new L;for(let x=0;x<=y;x++){let M=0,v=0,E=0,w=0;if(x<=n){let T=x/n,S=T*Math.PI/2;v=-h-t*Math.cos(S),E=t*Math.sin(S),w=-t*Math.cos(S),M=T*u}else if(x<=n+r){let T=(x-n)/r;v=-h+T*e,E=t,w=0,M=u+T*f}else{let T=(x-n-r)/n,S=T*Math.PI/2;v=h+t*Math.sin(S),E=t*Math.cos(S),w=t*Math.sin(S),M=u+f+T*u}let I=Math.max(0,Math.min(1,M/d)),P=0;x===0?P=.5/s:x===y&&(P=-.5/s);for(let T=0;T<=s;T++){let S=T/s,A=S*Math.PI*2,U=Math.sin(A),N=Math.cos(A);p.x=-E*N,p.y=v,p.z=E*U,a.push(p.x,p.y,p.z),m.set(-E*N,w,E*U),m.normalize(),c.push(m.x,m.y,m.z),l.push(S+P,I)}if(x>0){let T=(x-1)*_;for(let S=0;S<s;S++){let A=T+S,U=T+S+1,N=x*_+S,k=x*_+S+1;o.push(A,U,N),o.push(U,k,N)}}}this.setIndex(o),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},an=class i extends be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new L,h=new yt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(a,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},vn=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],y=0,_=[],m=n/2,p=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(d,2));function x(){let v=new L,E=new L,w=0,I=(e-t)/n;for(let P=0;P<=r;P++){let T=[],S=P/r,A=S*(e-t)+t;for(let U=0;U<=s;U++){let N=U/s,k=N*c+a,z=Math.sin(k),X=Math.cos(k);E.x=A*z,E.y=-S*n+m,E.z=A*X,u.push(E.x,E.y,E.z),v.set(z,I,X).normalize(),f.push(v.x,v.y,v.z),d.push(N,1-S),T.push(y++)}_.push(T)}for(let P=0;P<s;P++)for(let T=0;T<r;T++){let S=_[T][P],A=_[T+1][P],U=_[T+1][P+1],N=_[T][P+1];(t>0||T!==0)&&(h.push(S,A,N),w+=3),(e>0||T!==r-1)&&(h.push(A,U,N),w+=3)}l.addGroup(p,w,0),p+=w}function M(v){let E=y,w=new yt,I=new L,P=0,T=v===!0?t:e,S=v===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),y++;let A=y;for(let U=0;U<=s;U++){let k=U/s*c+a,z=Math.cos(k),X=Math.sin(k);I.x=T*X,I.y=m*S,I.z=T*z,u.push(I.x,I.y,I.z),f.push(0,S,0),w.x=z*.5+.5,w.y=X*.5*S+.5,d.push(w.x,w.y),y++}for(let U=0;U<s;U++){let N=E+U,k=A+U;v===!0?h.push(k,k+1,N):h.push(k+1,k,N),P+=3}l.addGroup(p,P,v===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sn=class i extends vn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ya=class i extends be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let M=new L,v=new L,E=new L;for(let w=0;w<e.length;w+=3)d(e[w+0],M),d(e[w+1],v),d(e[w+2],E),c(M,v,E,x)}function c(x,M,v,E){let w=E+1,I=[];for(let P=0;P<=w;P++){I[P]=[];let T=x.clone().lerp(v,P/w),S=M.clone().lerp(v,P/w),A=w-P;for(let U=0;U<=A;U++)U===0&&P===w?I[P][U]=T:I[P][U]=T.clone().lerp(S,U/A)}for(let P=0;P<w;P++)for(let T=0;T<2*(w-P)-1;T++){let S=Math.floor(T/2);T%2===0?(f(I[P][S+1]),f(I[P+1][S]),f(I[P][S])):(f(I[P][S+1]),f(I[P+1][S+1]),f(I[P+1][S]))}}function l(x){let M=new L;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(x),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let x=new L;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let v=m(x)/2/Math.PI+.5,E=p(x)/Math.PI+.5;o.push(v,1-E)}y(),u()}function u(){for(let x=0;x<o.length;x+=6){let M=o[x+0],v=o[x+2],E=o[x+4],w=Math.max(M,v,E),I=Math.min(M,v,E);w>.9&&I<.1&&(M<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),E<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,M){let v=x*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function y(){let x=new L,M=new L,v=new L,E=new L,w=new yt,I=new yt,P=new yt;for(let T=0,S=0;T<r.length;T+=9,S+=6){x.set(r[T+0],r[T+1],r[T+2]),M.set(r[T+3],r[T+4],r[T+5]),v.set(r[T+6],r[T+7],r[T+8]),w.set(o[S+0],o[S+1]),I.set(o[S+2],o[S+3]),P.set(o[S+4],o[S+5]),E.copy(x).add(M).add(v).divideScalar(3);let A=m(E);_(w,S+0,x,A),_(I,S+2,M,A),_(P,S+4,v,A)}}function _(x,M,v,E){E<0&&x.x===1&&(o[M]=x.x-1),v.x===0&&v.z===0&&(o[M]=E/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},cr=class i extends ya{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new yt:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,c=new Se;for(let d=0;d<=t;d++){let y=d/t;s[d]=this.getTangentAt(y,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let y=Math.acos(_e(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,y))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(_e(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let y=1;y<=t;y++)r[y].applyMatrix4(c.makeRotationAxis(s[y],d*y)),o[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},lr=class extends Wn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xa=class extends lr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var na=new L,gl=new Yl,_l=new Yl,yl=new Yl,Bi=class extends Wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(na.subVectors(s[0],s[1]).add(s[0]),l=na);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(na.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=na),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,y=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),y<1e-4&&(y=_),m<1e-4&&(m=_),gl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,y,_,m),_l.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,y,_,m),yl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,y,_,m)}else this.curveType==="catmullrom"&&(gl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),_l.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),yl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(gl.calc(c),_l.calc(c),yl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function qh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Sd(i,t){let e=1-i;return e*e*t}function bd(i,t){return 2*(1-i)*i*t}function Td(i,t){return i*i*t}function zr(i,t,e,n){return Sd(i,t)+bd(i,e)+Td(i,n)}function wd(i,t){let e=1-i;return e*e*e*t}function Ed(i,t){let e=1-i;return 3*e*e*i*t}function Ad(i,t){return 3*(1-i)*i*i*t}function Cd(i,t){return i*i*i*t}function Gr(i,t,e,n,s){return wd(i,t)+Ed(i,e)+Ad(i,n)+Cd(i,s)}var no=class extends Wn{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gr(t,s.x,r.x,o.x,a.x),Gr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},va=class extends Wn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gr(t,s.x,r.x,o.x,a.x),Gr(t,s.y,r.y,o.y,a.y),Gr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},io=class extends Wn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends Wn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends Wn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(zr(t,s.x,r.x,o.x),zr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends Wn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(zr(t,s.x,r.x,o.x),zr(t,s.y,r.y,o.y),zr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oo=class extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(qh(a,c.x,l.x,h.x,u.x),qh(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},Sa=Object.freeze({__proto__:null,ArcCurve:xa,CatmullRomCurve3:Bi,CubicBezierCurve:no,CubicBezierCurve3:va,EllipseCurve:lr,LineCurve:io,LineCurve3:Ma,QuadraticBezierCurve:so,QuadraticBezierCurve3:ro,SplineCurve:oo}),ba=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Sa[s.type]().fromJSON(s))}return this}},Mi=class extends ba{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new io(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new so(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new no(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new oo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new lr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Re=class extends Mi{constructor(t){super(t),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Mi().fromJSON(s))}return this}};function Rd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Wu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Ud(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let d=i[f],y=i[f+1];d<a&&(a=d),y<c&&(c=y),d>h&&(h=d),y>u&&(u=y)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ao(r,o,e,a,c,l,0),o}function Wu(i,t,e,n,s){let r;if(s===Xd(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Yh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Yh(o/n|0,i[o],i[o+1],r);return r&&hr(r,r.next)&&(lo(r),r=r.next),r}function xs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(hr(e,e.next)||je(e.prev,e,e.next)===0)){if(lo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ao(i,t,e,n,s,r,o){if(!i)return;!o&&r&&zd(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Pd(i,n,s,r):Id(i)){t.push(c.i,i.i,l.i),lo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Dd(xs(i),t),ao(i,t,e,n,s,r,2)):o===2&&Ld(i,t,e,n,s,r):ao(xs(i),t,e,n,s,r,1);break}}}function Id(i){let t=i.prev,e=i,n=i.next;if(je(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),y=n.next;for(;y!==t;){if(y.x>=h&&y.x<=f&&y.y>=u&&y.y<=d&&Br(s,a,r,c,o,l,y.x,y.y)&&je(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function Pd(i,t,e,n){let s=i.prev,r=i,o=i.next;if(je(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),y=Math.min(h,u,f),_=Math.max(a,c,l),m=Math.max(h,u,f),p=El(d,y,t,e,n),x=El(_,m,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=x;){if(M.x>=d&&M.x<=_&&M.y>=y&&M.y<=m&&M!==s&&M!==o&&Br(a,h,c,u,l,f,M.x,M.y)&&je(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=_&&v.y>=y&&v.y<=m&&v!==s&&v!==o&&Br(a,h,c,u,l,f,v.x,v.y)&&je(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=_&&M.y>=y&&M.y<=m&&M!==s&&M!==o&&Br(a,h,c,u,l,f,M.x,M.y)&&je(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=x;){if(v.x>=d&&v.x<=_&&v.y>=y&&v.y<=m&&v!==s&&v!==o&&Br(a,h,c,u,l,f,v.x,v.y)&&je(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Dd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!hr(n,s)&&qu(n,e,e.next,s)&&co(n,s)&&co(s,n)&&(t.push(n.i,e.i,s.i),lo(e),lo(e.next),e=i=s),e=e.next}while(e!==i);return xs(e)}function Ld(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Vd(o,a)){let c=Yu(o,a);o=xs(o,o.next),c=xs(c,c.next),ao(o,t,e,n,s,r,0),ao(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ud(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Wu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(kd(l))}s.sort(Nd);for(let r=0;r<s.length;r++)e=Fd(s[r],e);return e}function Nd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Fd(i,t){let e=Od(i,t);if(!e)return t;let n=Yu(e,i);return xs(n,n.next),xs(e,e.next)}function Od(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(hr(i,e))return e;do{if(hr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Xu(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);co(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Bd(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Bd(i,t){return je(i.prev,i,t.prev)<0&&je(t.next,i,i.next)<0}function zd(i,t,e,n){let s=i;do s.z===0&&(s.z=El(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Gd(s)}function Gd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function El(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function kd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Br(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Xu(i,t,e,n,s,r,o,a)}function Vd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Hd(i,t)&&(co(i,t)&&co(t,i)&&Wd(i,t)&&(je(i.prev,i,t.prev)||je(i,t.prev,t))||hr(i,t)&&je(i.prev,i,i.next)>0&&je(t.prev,t,t.next)>0)}function je(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function hr(i,t){return i.x===t.x&&i.y===t.y}function qu(i,t,e,n){let s=sa(je(i,t,e)),r=sa(je(i,t,n)),o=sa(je(e,n,i)),a=sa(je(e,n,t));return!!(s!==r&&o!==a||s===0&&ia(i,e,t)||r===0&&ia(i,n,t)||o===0&&ia(e,i,n)||a===0&&ia(e,t,n))}function ia(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function sa(i){return i>0?1:i<0?-1:0}function Hd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&qu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function co(i,t){return je(i.prev,i,i.next)<0?je(i,t,i.next)>=0&&je(i,i.prev,t)>=0:je(i,t,i.prev)<0||je(i,i.next,t)<0}function Wd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Yu(i,t){let e=Al(i.i,i.x,i.y),n=Al(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Yh(i,t,e,n){let s=Al(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function lo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Al(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xd(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Cl=class{static triangulate(t,e,n=2){return Rd(t,e,n)}},xi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Zh(t),$h(n,t);let o=t.length;e.forEach(Zh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,$h(n,e[c]);let a=Cl.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Zh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function $h(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ho=class i extends be{constructor(t=new Re([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new jt(s,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:qd,M,v=!1,E,w,I,P;p&&(M=p.getSpacedPoints(h),v=!0,f=!1,E=p.computeFrenetFrames(h,!1),w=new L,I=new L,P=new L),f||(m=0,d=0,y=0,_=0);let T=a.extractPoints(l),S=T.shape,A=T.holes;if(!xi.isClockWise(S)){S=S.reverse();for(let ht=0,H=A.length;ht<H;ht++){let q=A[ht];xi.isClockWise(q)&&(A[ht]=q.reverse())}}function N(ht){let q=10000000000000001e-36,$=ht[0];for(let ot=1;ot<=ht.length;ot++){let ct=ot%ht.length,W=ht[ct],dt=W.x-$.x,gt=W.y-$.y,R=dt*dt+gt*gt,b=Math.max(Math.abs(W.x),Math.abs(W.y),Math.abs($.x),Math.abs($.y)),G=q*b*b;if(R<=G){ht.splice(ct,1),ot--;continue}$=W}}N(S),A.forEach(N);let k=A.length,z=S;for(let ht=0;ht<k;ht++){let H=A[ht];S=S.concat(H)}function X(ht,H,q){return H||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(H,q)}let K=S.length;function V(ht,H,q){let $,ot,ct,W=ht.x-H.x,dt=ht.y-H.y,gt=q.x-ht.x,R=q.y-ht.y,b=W*W+dt*dt,G=W*R-dt*gt;if(Math.abs(G)>Number.EPSILON){let j=Math.sqrt(b),ut=Math.sqrt(gt*gt+R*R),st=H.x-dt/j,Lt=H.y+W/j,wt=q.x-R/ut,zt=q.y+gt/ut,J=((wt-st)*R-(zt-Lt)*gt)/(W*R-dt*gt);$=st+W*J-ht.x,ot=Lt+dt*J-ht.y;let Q=$*$+ot*ot;if(Q<=2)return new yt($,ot);ct=Math.sqrt(Q/2)}else{let j=!1;W>Number.EPSILON?gt>Number.EPSILON&&(j=!0):W<-Number.EPSILON?gt<-Number.EPSILON&&(j=!0):Math.sign(dt)===Math.sign(R)&&(j=!0),j?($=-dt,ot=W,ct=Math.sqrt(b)):($=W,ot=dt,ct=Math.sqrt(b/2))}return new yt($/ct,ot/ct)}let xt=[];for(let ht=0,H=z.length,q=H-1,$=ht+1;ht<H;ht++,q++,$++)q===H&&(q=0),$===H&&($=0),xt[ht]=V(z[ht],z[q],z[$]);let _t=[],Tt,Vt=xt.concat();for(let ht=0,H=k;ht<H;ht++){let q=A[ht];Tt=[];for(let $=0,ot=q.length,ct=ot-1,W=$+1;$<ot;$++,ct++,W++)ct===ot&&(ct=0),W===ot&&(W=0),Tt[$]=V(q[$],q[ct],q[W]);_t.push(Tt),Vt=Vt.concat(Tt)}let ee;if(m===0)ee=xi.triangulateShape(z,A);else{let ht=[],H=[];for(let q=0;q<m;q++){let $=q/m,ot=d*Math.cos($*Math.PI/2),ct=y*Math.sin($*Math.PI/2)+_;for(let W=0,dt=z.length;W<dt;W++){let gt=X(z[W],xt[W],ct);vt(gt.x,gt.y,-ot),$===0&&ht.push(gt)}for(let W=0,dt=k;W<dt;W++){let gt=A[W];Tt=_t[W];let R=[];for(let b=0,G=gt.length;b<G;b++){let j=X(gt[b],Tt[b],ct);vt(j.x,j.y,-ot),$===0&&R.push(j)}$===0&&H.push(R)}}ee=xi.triangulateShape(ht,H)}let se=ee.length,$t=y+_;for(let ht=0;ht<K;ht++){let H=f?X(S[ht],Vt[ht],$t):S[ht];v?(I.copy(E.normals[0]).multiplyScalar(H.x),w.copy(E.binormals[0]).multiplyScalar(H.y),P.copy(M[0]).add(I).add(w),vt(P.x,P.y,P.z)):vt(H.x,H.y,0)}for(let ht=1;ht<=h;ht++)for(let H=0;H<K;H++){let q=f?X(S[H],Vt[H],$t):S[H];v?(I.copy(E.normals[ht]).multiplyScalar(q.x),w.copy(E.binormals[ht]).multiplyScalar(q.y),P.copy(M[ht]).add(I).add(w),vt(P.x,P.y,P.z)):vt(q.x,q.y,u/h*ht)}for(let ht=m-1;ht>=0;ht--){let H=ht/m,q=d*Math.cos(H*Math.PI/2),$=y*Math.sin(H*Math.PI/2)+_;for(let ot=0,ct=z.length;ot<ct;ot++){let W=X(z[ot],xt[ot],$);vt(W.x,W.y,u+q)}for(let ot=0,ct=A.length;ot<ct;ot++){let W=A[ot];Tt=_t[ot];for(let dt=0,gt=W.length;dt<gt;dt++){let R=X(W[dt],Tt[dt],$);v?vt(R.x,R.y+M[h-1].y,M[h-1].x+q):vt(R.x,R.y,u+q)}}}F(),tt();function F(){let ht=s.length/3;if(f){let H=0,q=K*H;for(let $=0;$<se;$++){let ot=ee[$];Et(ot[2]+q,ot[1]+q,ot[0]+q)}H=h+m*2,q=K*H;for(let $=0;$<se;$++){let ot=ee[$];Et(ot[0]+q,ot[1]+q,ot[2]+q)}}else{for(let H=0;H<se;H++){let q=ee[H];Et(q[2],q[1],q[0])}for(let H=0;H<se;H++){let q=ee[H];Et(q[0]+K*h,q[1]+K*h,q[2]+K*h)}}n.addGroup(ht,s.length/3-ht,0)}function tt(){let ht=s.length/3,H=0;ft(z,H),H+=z.length;for(let q=0,$=A.length;q<$;q++){let ot=A[q];ft(ot,H),H+=ot.length}n.addGroup(ht,s.length/3-ht,1)}function ft(ht,H){let q=ht.length;for(;--q>=0;){let $=q,ot=q-1;ot<0&&(ot=ht.length-1);for(let ct=0,W=h+m*2;ct<W;ct++){let dt=K*ct,gt=K*(ct+1),R=H+$+dt,b=H+ot+dt,G=H+ot+gt,j=H+$+gt;Xt(R,b,G,j)}}}function vt(ht,H,q){c.push(ht),c.push(H),c.push(q)}function Et(ht,H,q){fe(ht),fe(H),fe(q);let $=s.length/3,ot=x.generateTopUV(n,s,$-3,$-2,$-1);D(ot[0]),D(ot[1]),D(ot[2])}function Xt(ht,H,q,$){fe(ht),fe(H),fe($),fe(H),fe(q),fe($);let ot=s.length/3,ct=x.generateSideWallUV(n,s,ot-6,ot-3,ot-2,ot-1);D(ct[0]),D(ct[1]),D(ct[3]),D(ct[1]),D(ct[2]),D(ct[3])}function fe(ht){s.push(c[ht*3+0]),s.push(c[ht*3+1]),s.push(c[ht*3+2])}function D(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Yd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Sa[s.type]().fromJSON(s)),new i(n,t.options)}},qd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new yt(r,o),new yt(a,c),new yt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],y=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new yt(o,1-c),new yt(l,1-u),new yt(f,1-y),new yt(_,1-p)]:[new yt(a,1-c),new yt(h,1-u),new yt(d,1-y),new yt(m,1-p)]}};function Yd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var vs=class i extends be{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=_e(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new L,f=new yt,d=new L,y=new L,_=new L,m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-m,d.z=p*0,y.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(y)}for(let x=0;x<=e;x++){let M=n+x*h*s,v=Math.sin(M),E=Math.cos(M);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*v,u.y=t[w].y,u.z=t[w].x*E,o.push(u.x,u.y,u.z),f.x=x/e,f.y=w/(t.length-1),a.push(f.x,f.y);let I=c[3*w+0]*v,P=c[3*w+1],T=c[3*w+0]*E;l.push(I,P,T)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){let v=M+x*t.length,E=v,w=v+t.length,I=v+t.length+1,P=v+1;r.push(E,w,P),r.push(I,P,w)}this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("uv",new jt(a,2)),this.setAttribute("normal",new jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ee=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],y=[],_=[],m=[];for(let p=0;p<h;p++){let x=p*f-o;for(let M=0;M<l;M++){let v=M*u-r;y.push(v,-x,0),_.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let M=x+l*p,v=x+l*(p+1),E=x+1+l*(p+1),w=x+1+l*p;d.push(M,v,w),d.push(v,E,w)}this.setIndex(d),this.setAttribute("position",new jt(y,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ms=class i extends be{constructor(t=new Re([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new jt(s,3)),this.setAttribute("normal",new jt(r,3)),this.setAttribute("uv",new jt(o,2));function l(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,y=f.holes;xi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=y.length;m<p;m++){let x=y[m];xi.isClockWise(x)===!0&&(y[m]=x.reverse())}let _=xi.triangulateShape(d,y);for(let m=0,p=y.length;m<p;m++){let x=y[m];d=d.concat(x)}for(let m=0,p=d.length;m<p;m++){let x=d[m];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let m=0,p=_.length;m<p;m++){let x=_[m],M=x[0]+u,v=x[1]+u,E=x[2]+u;n.push(M,v,E),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Zd(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Zd(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var De=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,f=new L,d=[],y=[],_=[],m=[];for(let p=0;p<=n;p++){let x=[],M=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let w=E/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+M*a),y.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(w+v,1-M),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){let M=h[p][x+1],v=h[p][x],E=h[p+1][x],w=h[p+1][x+1];(p!==0||o>0)&&d.push(M,v,w),(p!==n-1||c<Math.PI)&&d.push(v,E,w)}this.setIndex(d),this.setAttribute("position",new jt(y,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Jt=class i extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let y=0;y<=s;y++){let _=y/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(y/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let y=1;y<=s;y++){let _=(s+1)*d+y-1,m=(s+1)*(d-1)+y-1,p=(s+1)*(d-1)+y,x=(s+1)*d+y;o.push(_,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var uo=class i extends be{constructor(t=new ro(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new yt,h=new L,u=[],f=[],d=[],y=[];_(),this.setIndex(y),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(d,2));function _(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),x(),p()}function m(M){h=t.getPointAt(M/e,h);let v=o.normals[M],E=o.binormals[M];for(let w=0;w<=s;w++){let I=w/s*Math.PI*2,P=Math.sin(I),T=-Math.cos(I);c.x=T*v.x+P*E.x,c.y=T*v.y+P*E.y,c.z=T*v.z+P*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){let E=(s+1)*(M-1)+(v-1),w=(s+1)*M+(v-1),I=(s+1)*M+v,P=(s+1)*(M-1)+v;y.push(E,w,P),y.push(w,I,P)}}function x(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)l.x=M/e,l.y=v/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Sa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ss=class extends jn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Yt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var ce=class extends jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},te=class extends ce{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new yt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var fo=class extends jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ta=class extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ru,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wa=class extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ra(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function $d(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var bs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ea=class extends bs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ml,endingEnd:Ml}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sl:r=t,a=2*e-n;break;case bl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Sl:o=t,c=2*n-e;break;case bl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,y=(n-e)/(s-e),_=y*y,m=_*y,p=-f*m+2*f*_-f*y,x=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*y+1,M=(-1-d)*m+(1.5+d)*_+.5*y,v=d*m-d*_;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+x*o[l+E]+M*o[c+E]+v*o[u+E];return r}},Aa=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Ca=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ra(e,this.TimeBufferType),this.values=ra(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ra(t.times,Array),values:ra(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ea(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case kr:e=this.InterpolantFactoryMethodDiscrete;break;case ha:e=this.InterpolantFactoryMethodLinear;break;case oa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return ha;case this.InterpolantFactoryMethodSmooth:return oa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&$d(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let y=0;y!==n;++y){let _=e[u+y];if(_!==e[f+y]||_!==e[d+y]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=ha;var ji=class extends Xn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=kr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};Ra.prototype.ValueTypeName="color";var Ia=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};Ia.prototype.ValueTypeName="number";var Pa=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Dn.slerpFlat(r,0,o,l-a,o,l,c);return r}},po=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Pa(this.times,this.values,this.getValueSize(),t)}};po.prototype.ValueTypeName="quaternion";po.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Xn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=kr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};Da.prototype.ValueTypeName="vector";var La=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],y=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return y}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Zu=new La,Ua=class{constructor(t){this.manager=t!==void 0?t:Zu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var mo=class extends Qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var xl=new Se,Jh=new L,Kh=new L,Na=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Jh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jh),Kh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kh),e.updateMatrixWorld(),xl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var jh=new Se,Or=new L,vl=new L,Rl=class extends Na{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new yt(4,2),this._viewportCount=6,this._viewports=[new Ue(2,1,1,1),new Ue(0,1,1,1),new Ue(3,1,1,1),new Ue(1,1,1,1),new Ue(3,0,1,1),new Ue(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Or.setFromMatrixPosition(t.matrixWorld),n.position.copy(Or),vl.copy(n.position),vl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(vl),n.updateMatrixWorld(),s.makeTranslation(-Or.x,-Or.y,-Or.z),jh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jh,n.coordinateSystem,n.reversedDepth)}},Mn=class extends mo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Rl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},go=class extends Jr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Il=class extends Na{constructor(){super(new go(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sn=class extends mo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new Il}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Fa=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Zl="\\[\\]\\.:\\/",Jd=new RegExp("["+Zl+"]","g"),$l="[^"+Zl+"]",Kd="[^"+Zl.replace("\\.","")+"]",jd=/((?:WC+[\/:])*)/.source.replace("WC",$l),Qd=/(WCOD+)?/.source.replace("WCOD",Kd),tp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$l),ep=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$l),np=new RegExp("^"+jd+Qd+tp+ep+"$"),ip=["material","materials","bones","map"],Pl=class{constructor(t,e,n){let s=n||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jd,"")}static parseTrackName(t){let e=np.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ip.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=Pl;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v2=new Float32Array(1);function Jl(i,t,e,n){let s=sp(n);switch(e){case Gl:return i*t;case ja:return i*t/s.components*s.byteLength;case Qa:return i*t/s.components*s.byteLength;case Vl:return i*t*2/s.components*s.byteLength;case tc:return i*t*2/s.components*s.byteLength;case kl:return i*t*3/s.components*s.byteLength;case Qn:return i*t*4/s.components*s.byteLength;case ec:return i*t*4/s.components*s.byteLength;case vo:case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case So:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ic:case rc:return Math.max(i,16)*Math.max(t,8)/4;case nc:case sc:return Math.max(i,8)*Math.max(t,8)/2;case oc:case ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case bc:case Tc:case wc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ec:case Ac:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Cc:case Rc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sp(i){switch(i){case fi:case Fl:return{byteLength:1,components:1};case ur:case Ol:case fr:return{byteLength:2,components:1};case Ja:case Ka:return{byteLength:2,components:4};case es:case $a:case di:return{byteLength:4,components:1};case Bl:case zl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function xf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function lp(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,y)=>d.start-y.start);let f=0;for(let d=1;d<u.length;d++){let y=u[f],_=u[d];_.start<=y.start+y.count+1?y.count=Math.max(y.count,_.start+_.count-y.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,y=u.length;d<y;d++){let _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,up=`#ifdef USE_ALPHAHASH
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
#endif`,fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gp=`#ifdef USE_AOMAP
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
#endif`,_p=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yp=`#ifdef USE_BATCHING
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
#endif`,xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bp=`#ifdef USE_IRIDESCENCE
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
#endif`,Tp=`#ifdef USE_BUMPMAP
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
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lp=`#define PI 3.141592653589793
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
} // validated`,Up=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Np=`vec3 transformedNormal = objectNormal;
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
#endif`,Fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Op=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$p=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kp=`#ifdef USE_GRADIENTMAP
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
}`,jp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e0=`uniform bool receiveShadow;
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
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a0=`PhysicalMaterial material;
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
#endif`,c0=`struct PhysicalMaterial {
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
}`,l0=`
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,T0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`#ifdef USE_MORPHTARGETS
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
#endif`,A0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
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
#endif`,L0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V0=`#ifdef DITHERING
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
#endif`,W0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z0=`float getShadowMask() {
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
}`,$0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,K0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,Q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,im=`#ifdef USE_TRANSMISSION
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
#endif`,sm=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hm=`uniform sampler2D t2D;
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`#include <common>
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
}`,gm=`#if DEPTH_PACKING == 3200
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
}`,_m=`#define DISTANCE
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
}`,ym=`#define DISTANCE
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`uniform float scale;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,Tm=`uniform vec3 diffuse;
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
}`,wm=`#define LAMBERT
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
}`,Em=`#define LAMBERT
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
}`,Am=`#define MATCAP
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
}`,Cm=`#define MATCAP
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
}`,Rm=`#define NORMAL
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
}`,Im=`#define NORMAL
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
}`,Pm=`#define PHONG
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
}`,Dm=`#define PHONG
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
}`,Lm=`#define STANDARD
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
}`,Um=`#define STANDARD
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
}`,Nm=`#define TOON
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
}`,Fm=`#define TOON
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
}`,Om=`uniform float size;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,zm=`#include <common>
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
}`,Gm=`uniform vec3 color;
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
}`,km=`uniform float rotation;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:hp,alphahash_pars_fragment:up,alphamap_fragment:fp,alphamap_pars_fragment:dp,alphatest_fragment:pp,alphatest_pars_fragment:mp,aomap_fragment:gp,aomap_pars_fragment:_p,batching_pars_vertex:yp,batching_vertex:xp,begin_vertex:vp,beginnormal_vertex:Mp,bsdfs:Sp,iridescence_fragment:bp,bumpmap_pars_fragment:Tp,clipping_planes_fragment:wp,clipping_planes_pars_fragment:Ep,clipping_planes_pars_vertex:Ap,clipping_planes_vertex:Cp,color_fragment:Rp,color_pars_fragment:Ip,color_pars_vertex:Pp,color_vertex:Dp,common:Lp,cube_uv_reflection_fragment:Up,defaultnormal_vertex:Np,displacementmap_pars_vertex:Fp,displacementmap_vertex:Op,emissivemap_fragment:Bp,emissivemap_pars_fragment:zp,colorspace_fragment:Gp,colorspace_pars_fragment:kp,envmap_fragment:Vp,envmap_common_pars_fragment:Hp,envmap_pars_fragment:Wp,envmap_pars_vertex:Xp,envmap_physical_pars_fragment:n0,envmap_vertex:qp,fog_vertex:Yp,fog_pars_vertex:Zp,fog_fragment:$p,fog_pars_fragment:Jp,gradientmap_pars_fragment:Kp,lightmap_pars_fragment:jp,lights_lambert_fragment:Qp,lights_lambert_pars_fragment:t0,lights_pars_begin:e0,lights_toon_fragment:i0,lights_toon_pars_fragment:s0,lights_phong_fragment:r0,lights_phong_pars_fragment:o0,lights_physical_fragment:a0,lights_physical_pars_fragment:c0,lights_fragment_begin:l0,lights_fragment_maps:h0,lights_fragment_end:u0,logdepthbuf_fragment:f0,logdepthbuf_pars_fragment:d0,logdepthbuf_pars_vertex:p0,logdepthbuf_vertex:m0,map_fragment:g0,map_pars_fragment:_0,map_particle_fragment:y0,map_particle_pars_fragment:x0,metalnessmap_fragment:v0,metalnessmap_pars_fragment:M0,morphinstance_vertex:S0,morphcolor_vertex:b0,morphnormal_vertex:T0,morphtarget_pars_vertex:w0,morphtarget_vertex:E0,normal_fragment_begin:A0,normal_fragment_maps:C0,normal_pars_fragment:R0,normal_pars_vertex:I0,normal_vertex:P0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:L0,clearcoat_normal_fragment_maps:U0,clearcoat_pars_fragment:N0,iridescence_pars_fragment:F0,opaque_fragment:O0,packing:B0,premultiplied_alpha_fragment:z0,project_vertex:G0,dithering_fragment:k0,dithering_pars_fragment:V0,roughnessmap_fragment:H0,roughnessmap_pars_fragment:W0,shadowmap_pars_fragment:X0,shadowmap_pars_vertex:q0,shadowmap_vertex:Y0,shadowmask_pars_fragment:Z0,skinbase_vertex:$0,skinning_pars_vertex:J0,skinning_vertex:K0,skinnormal_vertex:j0,specularmap_fragment:Q0,specularmap_pars_fragment:tm,tonemapping_fragment:em,tonemapping_pars_fragment:nm,transmission_fragment:im,transmission_pars_fragment:sm,uv_pars_fragment:rm,uv_pars_vertex:om,uv_vertex:am,worldpos_vertex:cm,background_vert:lm,background_frag:hm,backgroundCube_vert:um,backgroundCube_frag:fm,cube_vert:dm,cube_frag:pm,depth_vert:mm,depth_frag:gm,distanceRGBA_vert:_m,distanceRGBA_frag:ym,equirect_vert:xm,equirect_frag:vm,linedashed_vert:Mm,linedashed_frag:Sm,meshbasic_vert:bm,meshbasic_frag:Tm,meshlambert_vert:wm,meshlambert_frag:Em,meshmatcap_vert:Am,meshmatcap_frag:Cm,meshnormal_vert:Rm,meshnormal_frag:Im,meshphong_vert:Pm,meshphong_frag:Dm,meshphysical_vert:Lm,meshphysical_frag:Um,meshtoon_vert:Nm,meshtoon_frag:Fm,points_vert:Om,points_frag:Bm,shadow_vert:zm,shadow_frag:Gm,sprite_vert:km,sprite_frag:Vm},Nt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},bi={basic:{uniforms:bn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:bn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:bn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:bn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:bn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:bn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:bn([Nt.points,Nt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:bn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:bn([Nt.common,Nt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:bn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:bn([Nt.sprite,Nt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:bn([Nt.common,Nt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:bn([Nt.lights,Nt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};bi.physical={uniforms:bn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var Pc={r:0,b:0,g:0},Cs=new xn,Hm=new Se;function Wm(i,t,e,n,s,r,o){let a=new Yt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function y(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1,E=y(M);E===null?p(a,c):E&&E.isColor&&(p(E,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){let E=y(v);E&&(E.isCubeTexture||E.mapping===yo)?(h===void 0&&(h=new Zt(new Fe(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:As(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Cs.copy(v.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hm.makeRotationFromEuler(Cs)),h.material.toneMapped=Me.getTransfer(E.colorSpace)!==Ne,(u!==E||f!==E.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Zt(new Ee(2,2),new ui({name:"BackgroundMaterial",uniforms:As(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Me.getTransfer(E.colorSpace)!==Ne,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,v){M.getRGB(Pc,ql(i)),n.buffers.color.setClear(Pc.r,Pc.g,Pc.b,v,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:_,addToRenderList:m,dispose:x}}function Xm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,A,U,N,k){let z=!1,X=u(N,U,A);r!==X&&(r=X,l(r.object)),z=d(S,N,U,k),z&&y(S,N,U,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,v(S,A,U,N),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,A,U){let N=U.wireframe===!0,k=n[S.id];k===void 0&&(k={},n[S.id]=k);let z=k[A.id];z===void 0&&(z={},k[A.id]=z);let X=z[N];return X===void 0&&(X=f(c()),z[N]=X),X}function f(S){let A=[],U=[],N=[];for(let k=0;k<e;k++)A[k]=0,U[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:U,attributeDivisors:N,object:S,attributes:{},index:null}}function d(S,A,U,N){let k=r.attributes,z=A.attributes,X=0,K=U.getAttributes();for(let V in K)if(K[V].location>=0){let _t=k[V],Tt=z[V];if(Tt===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(Tt=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(Tt=S.instanceColor)),_t===void 0||_t.attribute!==Tt||Tt&&_t.data!==Tt.data)return!0;X++}return r.attributesNum!==X||r.index!==N}function y(S,A,U,N){let k={},z=A.attributes,X=0,K=U.getAttributes();for(let V in K)if(K[V].location>=0){let _t=z[V];_t===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(_t=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(_t=S.instanceColor));let Tt={};Tt.attribute=_t,_t&&_t.data&&(Tt.data=_t.data),k[V]=Tt,X++}r.attributes=k,r.attributesNum=X,r.index=N}function _(){let S=r.newAttributes;for(let A=0,U=S.length;A<U;A++)S[A]=0}function m(S){p(S,0)}function p(S,A){let U=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;U[S]=1,N[S]===0&&(i.enableVertexAttribArray(S),N[S]=1),k[S]!==A&&(i.vertexAttribDivisor(S,A),k[S]=A)}function x(){let S=r.newAttributes,A=r.enabledAttributes;for(let U=0,N=A.length;U<N;U++)A[U]!==S[U]&&(i.disableVertexAttribArray(U),A[U]=0)}function M(S,A,U,N,k,z,X){X===!0?i.vertexAttribIPointer(S,A,U,k,z):i.vertexAttribPointer(S,A,U,N,k,z)}function v(S,A,U,N){_();let k=N.attributes,z=U.getAttributes(),X=A.defaultAttributeValues;for(let K in z){let V=z[K];if(V.location>=0){let xt=k[K];if(xt===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(xt=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(xt=S.instanceColor)),xt!==void 0){let _t=xt.normalized,Tt=xt.itemSize,Vt=t.get(xt);if(Vt===void 0)continue;let ee=Vt.buffer,se=Vt.type,$t=Vt.bytesPerElement,F=se===i.INT||se===i.UNSIGNED_INT||xt.gpuType===$a;if(xt.isInterleavedBufferAttribute){let tt=xt.data,ft=tt.stride,vt=xt.offset;if(tt.isInstancedInterleavedBuffer){for(let Et=0;Et<V.locationSize;Et++)p(V.location+Et,tt.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Et=0;Et<V.locationSize;Et++)m(V.location+Et);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Et=0;Et<V.locationSize;Et++)M(V.location+Et,Tt/V.locationSize,se,_t,ft*$t,(vt+Tt/V.locationSize*Et)*$t,F)}else{if(xt.isInstancedBufferAttribute){for(let tt=0;tt<V.locationSize;tt++)p(V.location+tt,xt.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let tt=0;tt<V.locationSize;tt++)m(V.location+tt);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let tt=0;tt<V.locationSize;tt++)M(V.location+tt,Tt/V.locationSize,se,_t,Tt*$t,Tt/V.locationSize*tt*$t,F)}}else if(X!==void 0){let _t=X[K];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(V.location,_t);break;case 3:i.vertexAttrib3fv(V.location,_t);break;case 4:i.vertexAttrib4fv(V.location,_t);break;default:i.vertexAttrib1fv(V.location,_t)}}}}x()}function E(){P();for(let S in n){let A=n[S];for(let U in A){let N=A[U];for(let k in N)h(N[k].object),delete N[k];delete A[U]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;let A=n[S.id];for(let U in A){let N=A[U];for(let k in N)h(N[k].object),delete N[k];delete A[U]}delete n[S.id]}function I(S){for(let A in n){let U=n[A];if(U[S.id]===void 0)continue;let N=U[S.id];for(let k in N)h(N[k].object),delete N[k];delete U[S.id]}}function P(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function qm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let y=0;y<u;y++)d+=h[y];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let y=0;y<l.length;y++)o(l[y],h[y],f[y]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let y=0;for(let _=0;_<u;_++)y+=h[_]*f[_];e.update(y,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ym(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Qn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let P=I===fr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==fi&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==di&&!P)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=y>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:y,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:E,maxSamples:w}}function Zm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new _i,a=new pe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let y=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||y===null||y.length===0||r&&!m)r?h(null):l();else{let x=r?0:n,M=x*4,v=p.clippingState||null;c.value=v,v=h(y,f,M,d);for(let E=0;E!==M;++E)v[E]=e[E];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,y){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,y!==!0||m===null){let p=d+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=d;M!==_;++M,v+=4)o.copy(u[M]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function $m(i){let t=new WeakMap;function e(o,a){return a===qa?o.mapping=ws:a===Ya&&(o.mapping=Es),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===qa||a===Ya)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new _a(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var gr=4,$u=[.125,.215,.35,.446,.526,.582],Ps=20,Kl=new go,Ju=new Yt,jl=null,Ql=0,th=0,eh=!1,Is=(1+Math.sqrt(5))/2,mr=1/Is,Ku=[new L(-Is,mr,0),new L(Is,mr,0),new L(-mr,0,Is),new L(mr,0,Is),new L(0,Is,-mr),new L(0,Is,mr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Jm=new L,yr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Jm}=r;jl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jl,Ql,th),this._renderer.xr.enabled=eh,t.scissorTest=!1,Dc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ws||t.mapping===Es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:hi,minFilter:hi,generateMipmaps:!1,type:fr,format:Qn,colorSpace:ys,depthBuffer:!1},s=ju(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ju(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Km(r)),this._blurMaterial=jm(r,t,e)}return s}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,Kl)}_sceneToCubeUV(t,e,n,s,r){let c=new Ze(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Ju),u.toneMapping=Gi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new Ge({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),m=new Zt(new Fe,_),p=!1,x=t.background;x?x.isColor&&(_.color.copy(x),t.background=null,p=!0):(_.color.copy(Ju),p=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));let E=this._cubeSize;Dc(s,v*E,M>2?E:0,E,E),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ws||t.mapping===Es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Dc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Kl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ku[(s-r-1)%Ku.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Zt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ps-1),_=r/y,m=isFinite(r)?1+Math.floor(h*_):Ps;m>Ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ps}`);let p=[],x=0;for(let I=0;I<Ps;++I){let P=I/_,T=Math.exp(-P*P/2);p.push(T),I===0?x+=T:I<m&&(x+=2*T)}for(let I=0;I<p.length;I++)p[I]=p[I]/x;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=y,f.mipInt.value=M-n;let v=this._sizeLods[s],E=3*v*(s>M-gr?s-M+gr:0),w=4*(this._cubeSize-v);Dc(e,E,w,3*v,2*v),c.setRenderTarget(e),c.render(u,Kl)}};function Km(i){let t=[],e=[],n=[],s=i,r=i-gr+1+$u.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-gr?c=$u[o-i+gr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,y=6,_=3,m=2,p=1,x=new Float32Array(_*y*d),M=new Float32Array(m*y*d),v=new Float32Array(p*y*d);for(let w=0;w<d;w++){let I=w%3*2/3-1,P=w>2?0:-1,T=[I,P,0,I+2/3,P,0,I+2/3,P+1,0,I,P,0,I+2/3,P+1,0,I,P+1,0];x.set(T,_*y*w),M.set(f,m*y*w);let S=[w,w,w,w,w,w];v.set(S,p*y*w)}let E=new be;E.setAttribute("position",new nn(x,_)),E.setAttribute("uv",new nn(M,m)),E.setAttribute("faceIndex",new nn(v,p)),t.push(E),s>gr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ju(i,t,e){let n=new vi(i,t,e);return n.texture.mapping=yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Dc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function jm(i,t,e){let n=new Float32Array(Ps),s=new L(0,1,0);return new ui({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uh(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Qu(){return new ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uh(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function tf(){return new ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function uh(){return`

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
	`}function Qm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===qa||c===Ya,h=c===ws||c===Es;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new yr(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new yr(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function tg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&tr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function eg(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let y in f.attributes)t.remove(f.attributes[y]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,y=u.attributes.position,_=0;if(d!==null){let x=d.array;_=d.version;for(let M=0,v=x.length;M<v;M+=3){let E=x[M+0],w=x[M+1],I=x[M+2];f.push(E,w,w,I,I,E)}}else if(y!==void 0){let x=y.array;_=y.version;for(let M=0,v=x.length/3-1;M<v;M+=3){let E=M+0,w=M+1,I=M+2;f.push(E,w,w,I,I,E)}}else return;let m=new(Xl(f)?$r:Zr)(f,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function ng(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,y){y!==0&&(i.drawElementsInstanced(n,d,r,f*o,y),e.update(d,n,y))}function h(f,d,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,y);let m=0;for(let p=0;p<y;p++)m+=d[p];e.update(m,n,1)}function u(f,d,y,_){if(y===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,y);let p=0;for(let x=0;x<y;x++)p+=d[x]*_[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ig(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function sg(i,t,e){let n=new WeakMap,s=new Ue;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let T=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],M=0;d===!0&&(M=1),y===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*E*4*u),I=new Xr(w,v,E,u);I.type=di,I.needsUpdate=!0;let P=M*4;for(let S=0;S<u;S++){let A=m[S],U=p[S],N=x[S],k=v*E*4*S;for(let z=0;z<A.count;z++){let X=z*P;d===!0&&(s.fromBufferAttribute(A,z),w[k+X+0]=s.x,w[k+X+1]=s.y,w[k+X+2]=s.z,w[k+X+3]=0),y===!0&&(s.fromBufferAttribute(U,z),w[k+X+4]=s.x,w[k+X+5]=s.y,w[k+X+6]=s.z,w[k+X+7]=0),_===!0&&(s.fromBufferAttribute(N,z),w[k+X+8]=s.x,w[k+X+9]=s.y,w[k+X+10]=s.z,w[k+X+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new yt(v,E)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let y=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",y),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function rg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var vf=new En,ef=new to(1,1),Mf=new Xr,Sf=new ma,bf=new Kr,nf=[],sf=[],rf=new Float32Array(16),of=new Float32Array(9),af=new Float32Array(4);function xr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nf[s];if(r===void 0&&(r=new Float32Array(s),nf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Nc(i,t){let e=sf[t];e===void 0&&(e=new Int32Array(t),sf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function og(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2fv(this.addr,t),hn(e,t)}}function cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;i.uniform3fv(this.addr,t),hn(e,t)}}function lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4fv(this.addr,t),hn(e,t)}}function hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,n))return;af.set(n),i.uniformMatrix2fv(this.addr,!1,af),hn(e,n)}}function ug(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,n))return;of.set(n),i.uniformMatrix3fv(this.addr,!1,of),hn(e,n)}}function fg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,n))return;rf.set(n),i.uniformMatrix4fv(this.addr,!1,rf),hn(e,n)}}function dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2iv(this.addr,t),hn(e,t)}}function mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3iv(this.addr,t),hn(e,t)}}function gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4iv(this.addr,t),hn(e,t)}}function _g(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2uiv(this.addr,t),hn(e,t)}}function xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3uiv(this.addr,t),hn(e,t)}}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4uiv(this.addr,t),hn(e,t)}}function Mg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ef.compareFunction=Hl,r=ef):r=vf,e.setTexture2D(t||r,s)}function Sg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Sf,s)}function bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||bf,s)}function Tg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Mf,s)}function wg(i){switch(i){case 5126:return og;case 35664:return ag;case 35665:return cg;case 35666:return lg;case 35674:return hg;case 35675:return ug;case 35676:return fg;case 5124:case 35670:return dg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return _g;case 36294:return yg;case 36295:return xg;case 36296:return vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return Tg}}function Eg(i,t){i.uniform1fv(this.addr,t)}function Ag(i,t){let e=xr(t,this.size,2);i.uniform2fv(this.addr,e)}function Cg(i,t){let e=xr(t,this.size,3);i.uniform3fv(this.addr,e)}function Rg(i,t){let e=xr(t,this.size,4);i.uniform4fv(this.addr,e)}function Ig(i,t){let e=xr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Pg(i,t){let e=xr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Dg(i,t){let e=xr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Lg(i,t){i.uniform1iv(this.addr,t)}function Ug(i,t){i.uniform2iv(this.addr,t)}function Ng(i,t){i.uniform3iv(this.addr,t)}function Fg(i,t){i.uniform4iv(this.addr,t)}function Og(i,t){i.uniform1uiv(this.addr,t)}function Bg(i,t){i.uniform2uiv(this.addr,t)}function zg(i,t){i.uniform3uiv(this.addr,t)}function Gg(i,t){i.uniform4uiv(this.addr,t)}function kg(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||vf,r[o])}function Vg(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Sf,r[o])}function Hg(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||bf,r[o])}function Wg(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Mf,r[o])}function Xg(i){switch(i){case 5126:return Eg;case 35664:return Ag;case 35665:return Cg;case 35666:return Rg;case 35674:return Ig;case 35675:return Pg;case 35676:return Dg;case 5124:case 35670:return Lg;case 35667:case 35671:return Ug;case 35668:case 35672:return Ng;case 35669:case 35673:return Fg;case 5125:return Og;case 36294:return Bg;case 36295:return zg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Wg}}var ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wg(e.type)}},sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xg(e.type)}},rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},nh=/(\w+)(\])?(\[|\.)?/g;function cf(i,t){i.seq.push(t),i.map[t.id]=t}function qg(i,t,e){let n=i.name,s=n.length;for(nh.lastIndex=0;;){let r=nh.exec(n),o=nh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){cf(e,l===void 0?new ih(a,i,t):new sh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new rh(a),cf(e,u)),e=u}}}var _r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);qg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function lf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Yg=37297,Zg=0;function $g(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var hf=new pe;function Jg(i){Me._getMatrix(hf,Me.workingColorSpace,i);let t=`mat3( ${hf.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case Vr:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function uf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+$g(i.getShaderSource(t),a)}else return r}function Kg(i,t){let e=Jg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function jg(i,t){let e;switch(t){case Su:e="Linear";break;case bu:e="Reinhard";break;case Tu:e="Cineon";break;case wu:e="ACESFilmic";break;case Au:e="AgX";break;case Xa:e="Neutral";break;case Eu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Lc=new L;function Qg(){Me.getLuminanceCoefficients(Lc);let i=Lc.x.toFixed(4),t=Lc.y.toFixed(4),e=Lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function e1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function n1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function To(i){return i!==""}function ff(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function df(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i1=/^[ \t]*#include +<([\w\d./]+)>/gm;function oh(i){return i.replace(i1,r1)}var s1=new Map;function r1(i,t){let e=ge[t];if(e===void 0){let n=s1.get(t);if(n!==void 0)e=ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return oh(e)}var o1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pf(i){return i.replace(o1,a1)}function a1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function c1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_o?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===eu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Si&&(t="SHADOWMAP_TYPE_VSM"),t}function l1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ws:case Es:t="ENVMAP_TYPE_CUBE";break;case yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function h1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Es:t="ENVMAP_MODE_REFRACTION";break}return t}function u1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wa:t="ENVMAP_BLENDING_MULTIPLY";break;case vu:t="ENVMAP_BLENDING_MIX";break;case Mu:t="ENVMAP_BLENDING_ADD";break}return t}function f1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function d1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=c1(e),l=l1(e),h=h1(e),u=u1(e),f=f1(e),d=t1(e),y=e1(r),_=s.createProgram(),m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(To).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(To).join(`
`),p.length>0&&(p+=`
`)):(m=[mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),p=[mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gi?"#define TONE_MAPPING":"",e.toneMapping!==Gi?ge.tonemapping_pars_fragment:"",e.toneMapping!==Gi?jg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,Kg("linearToOutputTexel",e.outputColorSpace),Qg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(To).join(`
`)),o=oh(o),o=ff(o,e),o=df(o,e),a=oh(a),a=ff(a,e),a=df(a,e),o=pf(o),a=pf(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=x+m+o,v=x+p+a,E=lf(s,s.VERTEX_SHADER,M),w=lf(s,s.FRAGMENT_SHADER,v);s.attachShader(_,E),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function I(A){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(_)||"",N=s.getShaderInfoLog(E)||"",k=s.getShaderInfoLog(w)||"",z=U.trim(),X=N.trim(),K=k.trim(),V=!0,xt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,w);else{let _t=uf(s,E,"vertex"),Tt=uf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+_t+`
`+Tt)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(X===""||K==="")&&(xt=!1);xt&&(A.diagnostics={runnable:V,programLog:z,vertexShader:{log:X,prefix:m},fragmentShader:{log:K,prefix:p}})}s.deleteShader(E),s.deleteShader(w),P=new _r(s,_),T=n1(s,_)}let P;this.getUniforms=function(){return P===void 0&&I(this),P};let T;this.getAttributes=function(){return T===void 0&&I(this),T};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,Yg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=w,this}var p1=0,ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ch(t),e.set(t,n)),n}},ch=class{constructor(t){this.id=p1++,this.code=t,this.usedTimes=0}};function m1(i,t,e,n,s,r,o){let a=new Yr,c=new ah,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,S,A,U,N){let k=U.fog,z=N.geometry,X=T.isMeshStandardMaterial?U.environment:null,K=(T.isMeshStandardMaterial?e:t).get(T.envMap||X),V=K&&K.mapping===yo?K.image.height:null,xt=y[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));let _t=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Tt=_t!==void 0?_t.length:0,Vt=0;z.morphAttributes.position!==void 0&&(Vt=1),z.morphAttributes.normal!==void 0&&(Vt=2),z.morphAttributes.color!==void 0&&(Vt=3);let ee,se,$t,F;if(xt){let Te=bi[xt];ee=Te.vertexShader,se=Te.fragmentShader}else ee=T.vertexShader,se=T.fragmentShader,c.update(T),$t=c.getVertexShaderID(T),F=c.getFragmentShaderID(T);let tt=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),vt=N.isInstancedMesh===!0,Et=N.isBatchedMesh===!0,Xt=!!T.map,fe=!!T.matcap,D=!!K,ht=!!T.aoMap,H=!!T.lightMap,q=!!T.bumpMap,$=!!T.normalMap,ot=!!T.displacementMap,ct=!!T.emissiveMap,W=!!T.metalnessMap,dt=!!T.roughnessMap,gt=T.anisotropy>0,R=T.clearcoat>0,b=T.dispersion>0,G=T.iridescence>0,j=T.sheen>0,ut=T.transmission>0,st=gt&&!!T.anisotropyMap,Lt=R&&!!T.clearcoatMap,wt=R&&!!T.clearcoatNormalMap,zt=R&&!!T.clearcoatRoughnessMap,J=G&&!!T.iridescenceMap,Q=G&&!!T.iridescenceThicknessMap,lt=j&&!!T.sheenColorMap,It=j&&!!T.sheenRoughnessMap,Pt=!!T.specularMap,At=!!T.specularColorMap,Ht=!!T.specularIntensityMap,O=ut&&!!T.transmissionMap,St=ut&&!!T.thicknessMap,Rt=!!T.gradientMap,Ft=!!T.alphaMap,Mt=T.alphaTest>0,mt=!!T.alphaHash,Wt=!!T.extensions,oe=Gi;T.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(oe=i.toneMapping);let Pe={shaderID:xt,shaderType:T.type,shaderName:T.name,vertexShader:ee,fragmentShader:se,defines:T.defines,customVertexShaderID:$t,customFragmentShaderID:F,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:Et,batchingColor:Et&&N._colorsTexture!==null,instancing:vt,instancingColor:vt&&N.instanceColor!==null,instancingMorph:vt&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ys,alphaToCoverage:!!T.alphaToCoverage,map:Xt,matcap:fe,envMap:D,envMapMode:D&&K.mapping,envMapCubeUVHeight:V,aoMap:ht,lightMap:H,bumpMap:q,normalMap:$,displacementMap:f&&ot,emissiveMap:ct,normalMapObjectSpace:$&&T.normalMapType===Pu,normalMapTangentSpace:$&&T.normalMapType===Ic,metalnessMap:W,roughnessMap:dt,anisotropy:gt,anisotropyMap:st,clearcoat:R,clearcoatMap:Lt,clearcoatNormalMap:wt,clearcoatRoughnessMap:zt,dispersion:b,iridescence:G,iridescenceMap:J,iridescenceThicknessMap:Q,sheen:j,sheenColorMap:lt,sheenRoughnessMap:It,specularMap:Pt,specularColorMap:At,specularIntensityMap:Ht,transmission:ut,transmissionMap:O,thicknessMap:St,gradientMap:Rt,opaque:T.transparent===!1&&T.blending===gs&&T.alphaToCoverage===!1,alphaMap:Ft,alphaTest:Mt,alphaHash:mt,combine:T.combine,mapUv:Xt&&_(T.map.channel),aoMapUv:ht&&_(T.aoMap.channel),lightMapUv:H&&_(T.lightMap.channel),bumpMapUv:q&&_(T.bumpMap.channel),normalMapUv:$&&_(T.normalMap.channel),displacementMapUv:ot&&_(T.displacementMap.channel),emissiveMapUv:ct&&_(T.emissiveMap.channel),metalnessMapUv:W&&_(T.metalnessMap.channel),roughnessMapUv:dt&&_(T.roughnessMap.channel),anisotropyMapUv:st&&_(T.anisotropyMap.channel),clearcoatMapUv:Lt&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:wt&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:zt&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:It&&_(T.sheenRoughnessMap.channel),specularMapUv:Pt&&_(T.specularMap.channel),specularColorMapUv:At&&_(T.specularColorMap.channel),specularIntensityMapUv:Ht&&_(T.specularIntensityMap.channel),transmissionMapUv:O&&_(T.transmissionMap.channel),thicknessMapUv:St&&_(T.thicknessMap.channel),alphaMapUv:Ft&&_(T.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&($||gt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(Xt||Ft),fog:!!k,useFog:T.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:N.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Vt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:Xt&&T.map.isVideoTexture===!0&&Me.getTransfer(T.map.colorSpace)===Ne,decodeVideoTextureEmissive:ct&&T.emissiveMap.isVideoTexture===!0&&Me.getTransfer(T.emissiveMap.colorSpace)===Ne,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===le,flipSided:T.side===cn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Wt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&T.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function p(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let A in T.defines)S.push(A),S.push(T.defines[A]);return T.isRawShaderMaterial===!1&&(x(S,T),M(S,T),S.push(i.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function x(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function M(T,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),T.push(a.mask)}function v(T){let S=y[T.type],A;if(S){let U=bi[S];A=Vu.clone(U.uniforms)}else A=T.uniforms;return A}function E(T,S){let A;for(let U=0,N=h.length;U<N;U++){let k=h[U];if(k.cacheKey===S){A=k,++A.usedTimes;break}}return A===void 0&&(A=new d1(i,S,T,r),h.push(A)),A}function w(T){if(--T.usedTimes===0){let S=h.indexOf(T);h[S]=h[h.length-1],h.pop(),T.destroy()}}function I(T){c.remove(T)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:w,releaseShaderCache:I,programs:h,dispose:P}}function g1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function gf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _f(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,y,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:y,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=y,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,f,d,y,_,m){let p=o(u,f,d,y,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,y,_,m){let p=o(u,f,d,y,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||_1),n.length>1&&n.sort(f||gf),s.length>1&&s.sort(f||gf)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function y1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new _f,i.set(n,[o])):s>=r.length?(o=new _f,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function x1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Yt};break;case"SpotLight":e={position:new L,direction:new L,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function v1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var M1=0;function S1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function b1(i){let t=new x1,e=v1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new Se,o=new Se;function a(l){let h=0,u=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,y=0,_=0,m=0,p=0,x=0,M=0,v=0,E=0,w=0,I=0;l.sort(S1);for(let T=0,S=l.length;T<S;T++){let A=l[T],U=A.color,N=A.intensity,k=A.distance,z=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=U.r*N,u+=U.g*N,f+=U.b*N;else if(A.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(A.sh.coefficients[X],N);I++}else if(A.isDirectionalLight){let X=t.get(A);if(X.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let K=A.shadow,V=e.get(A);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=A.shadow.matrix,x++}n.directional[d]=X,d++}else if(A.isSpotLight){let X=t.get(A);X.position.setFromMatrixPosition(A.matrixWorld),X.color.copy(U).multiplyScalar(N),X.distance=k,X.coneCos=Math.cos(A.angle),X.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),X.decay=A.decay,n.spot[_]=X;let K=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,K.updateMatrices(A),A.castShadow&&w++),n.spotLightMatrix[_]=K.matrix,A.castShadow){let V=e.get(A);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=z,v++}_++}else if(A.isRectAreaLight){let X=t.get(A);X.color.copy(U).multiplyScalar(N),X.halfWidth.set(A.width*.5,0,0),X.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=X,m++}else if(A.isPointLight){let X=t.get(A);if(X.color.copy(A.color).multiplyScalar(A.intensity),X.distance=A.distance,X.decay=A.decay,A.castShadow){let K=A.shadow,V=e.get(A);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,n.pointShadow[y]=V,n.pointShadowMap[y]=z,n.pointShadowMatrix[y]=A.shadow.matrix,M++}n.point[y]=X,y++}else if(A.isHemisphereLight){let X=t.get(A);X.skyColor.copy(A.color).multiplyScalar(N),X.groundColor.copy(A.groundColor).multiplyScalar(N),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==d||P.pointLength!==y||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==x||P.numPointShadows!==M||P.numSpotShadows!==v||P.numSpotMaps!==E||P.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=y,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=I,P.directionalLength=d,P.pointLength=y,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=x,P.numPointShadows=M,P.numSpotShadows=v,P.numSpotMaps=E,P.numLightProbes=I,n.version=M1++)}function c(l,h){let u=0,f=0,d=0,y=0,_=0,m=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let M=l[p];if(M.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(M.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let v=n.rectArea[y];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function yf(i){let t=new b1(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function T1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new yf(i),t.set(s,[a])):r>=o.length?(a=new yf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var w1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E1=`uniform sampler2D shadow_pass;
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
}`;function A1(i,t,e){let n=new or,s=new yt,r=new yt,o=new Ue,a=new Ta({depthPacking:Iu}),c=new wa,l={},h=e.maxTextureSize,u={[Ni]:cn,[cn]:Ni,[le]:le},f=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:w1,fragmentShader:E1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let y=new be;y.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Zt(y,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_o;let p=this.type;this.render=function(w,I,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let T=i.getRenderTarget(),S=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),U=i.state;U.setBlending(zi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=p!==Si&&this.type===Si,k=p===Si&&this.type!==Si;for(let z=0,X=w.length;z<X;z++){let K=w[z],V=K.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let xt=V.getFrameExtents();if(s.multiply(xt),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/xt.x),s.x=r.x*xt.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/xt.y),s.y=r.y*xt.y,V.mapSize.y=r.y)),V.map===null||N===!0||k===!0){let Tt=this.type!==Si?{minFilter:yn,magFilter:yn}:{};V.map!==null&&V.map.dispose(),V.map=new vi(s.x,s.y,Tt),V.map.texture.name=K.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let _t=V.getViewportCount();for(let Tt=0;Tt<_t;Tt++){let Vt=V.getViewport(Tt);o.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),U.viewport(o),V.updateMatrices(K,Tt),n=V.getFrustum(),v(I,P,V.camera,K,this.type)}V.isPointLightShadow!==!0&&this.type===Si&&x(V,P),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(T,S,A)};function x(w,I){let P=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new vi(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(I,null,P,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(I,null,P,d,_,null)}function M(w,I,P,T){let S=null,A=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)S=A;else if(S=P.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let U=S.uuid,N=I.uuid,k=l[U];k===void 0&&(k={},l[U]=k);let z=k[N];z===void 0&&(z=S.clone(),k[N]=z,I.addEventListener("dispose",E)),S=z}if(S.visible=I.visible,S.wireframe=I.wireframe,T===Si?S.side=I.shadowSide!==null?I.shadowSide:I.side:S.side=I.shadowSide!==null?I.shadowSide:u[I.side],S.alphaMap=I.alphaMap,S.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,S.map=I.map,S.clipShadows=I.clipShadows,S.clippingPlanes=I.clippingPlanes,S.clipIntersection=I.clipIntersection,S.displacementMap=I.displacementMap,S.displacementScale=I.displacementScale,S.displacementBias=I.displacementBias,S.wireframeLinewidth=I.wireframeLinewidth,S.linewidth=I.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let U=i.properties.get(S);U.light=P}return S}function v(w,I,P,T,S){if(w.visible===!1)return;if(w.layers.test(I.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Si)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);let N=t.update(w),k=w.material;if(Array.isArray(k)){let z=N.groups;for(let X=0,K=z.length;X<K;X++){let V=z[X],xt=k[V.materialIndex];if(xt&&xt.visible){let _t=M(w,xt,T,S);w.onBeforeShadow(i,w,I,P,N,_t,V),i.renderBufferDirect(P,null,N,_t,w,V),w.onAfterShadow(i,w,I,P,N,_t,V)}}}else if(k.visible){let z=M(w,k,T,S);w.onBeforeShadow(i,w,I,P,N,z,null),i.renderBufferDirect(P,null,N,z,w,null),w.onAfterShadow(i,w,I,P,N,z,null)}}let U=w.children;for(let N=0,k=U.length;N<k;N++)v(U[N],I,P,T,S)}function E(w){w.target.removeEventListener("dispose",E);for(let P in l){let T=l[P],S=w.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}var C1={[Oa]:Ba,[za]:Va,[Ga]:Ha,[_s]:ka,[Ba]:Oa,[Va]:za,[Ha]:Ga,[ka]:_s};function R1(i,t){function e(){let O=!1,St=new Ue,Rt=null,Ft=new Ue(0,0,0,0);return{setMask:function(Mt){Rt!==Mt&&!O&&(i.colorMask(Mt,Mt,Mt,Mt),Rt=Mt)},setLocked:function(Mt){O=Mt},setClear:function(Mt,mt,Wt,oe,Pe){Pe===!0&&(Mt*=oe,mt*=oe,Wt*=oe),St.set(Mt,mt,Wt,oe),Ft.equals(St)===!1&&(i.clearColor(Mt,mt,Wt,oe),Ft.copy(St))},reset:function(){O=!1,Rt=null,Ft.set(-1,0,0,0)}}}function n(){let O=!1,St=!1,Rt=null,Ft=null,Mt=null;return{setReversed:function(mt){if(St!==mt){let Wt=t.get("EXT_clip_control");mt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),St=mt;let oe=Mt;Mt=null,this.setClear(oe)}},getReversed:function(){return St},setTest:function(mt){mt?tt(i.DEPTH_TEST):ft(i.DEPTH_TEST)},setMask:function(mt){Rt!==mt&&!O&&(i.depthMask(mt),Rt=mt)},setFunc:function(mt){if(St&&(mt=C1[mt]),Ft!==mt){switch(mt){case Oa:i.depthFunc(i.NEVER);break;case Ba:i.depthFunc(i.ALWAYS);break;case za:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case Ga:i.depthFunc(i.EQUAL);break;case ka:i.depthFunc(i.GEQUAL);break;case Va:i.depthFunc(i.GREATER);break;case Ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ft=mt}},setLocked:function(mt){O=mt},setClear:function(mt){Mt!==mt&&(St&&(mt=1-mt),i.clearDepth(mt),Mt=mt)},reset:function(){O=!1,Rt=null,Ft=null,Mt=null,St=!1}}}function s(){let O=!1,St=null,Rt=null,Ft=null,Mt=null,mt=null,Wt=null,oe=null,Pe=null;return{setTest:function(Te){O||(Te?tt(i.STENCIL_TEST):ft(i.STENCIL_TEST))},setMask:function(Te){St!==Te&&!O&&(i.stencilMask(Te),St=Te)},setFunc:function(Te,ii,On){(Rt!==Te||Ft!==ii||Mt!==On)&&(i.stencilFunc(Te,ii,On),Rt=Te,Ft=ii,Mt=On)},setOp:function(Te,ii,On){(mt!==Te||Wt!==ii||oe!==On)&&(i.stencilOp(Te,ii,On),mt=Te,Wt=ii,oe=On)},setLocked:function(Te){O=Te},setClear:function(Te){Pe!==Te&&(i.clearStencil(Te),Pe=Te)},reset:function(){O=!1,St=null,Rt=null,Ft=null,Mt=null,mt=null,Wt=null,oe=null,Pe=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],y=null,_=!1,m=null,p=null,x=null,M=null,v=null,E=null,w=null,I=new Yt(0,0,0),P=0,T=!1,S=null,A=null,U=null,N=null,k=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,K=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=K>=2);let xt=null,_t={},Tt=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),ee=new Ue().fromArray(Tt),se=new Ue().fromArray(Vt);function $t(O,St,Rt,Ft){let Mt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(O,mt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<Rt;Wt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,Ft,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(St+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return mt}let F={};F[i.TEXTURE_2D]=$t(i.TEXTURE_2D,i.TEXTURE_2D,1),F[i.TEXTURE_CUBE_MAP]=$t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[i.TEXTURE_2D_ARRAY]=$t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),F[i.TEXTURE_3D]=$t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),o.setFunc(_s),q(!1),$(Dl),tt(i.CULL_FACE),ht(zi);function tt(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function ft(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function vt(O,St){return u[O]!==St?(i.bindFramebuffer(O,St),u[O]=St,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=St),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=St),!0):!1}function Et(O,St){let Rt=d,Ft=!1;if(O){Rt=f.get(St),Rt===void 0&&(Rt=[],f.set(St,Rt));let Mt=O.textures;if(Rt.length!==Mt.length||Rt[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Wt=Mt.length;mt<Wt;mt++)Rt[mt]=i.COLOR_ATTACHMENT0+mt;Rt.length=Mt.length,Ft=!0}}else Rt[0]!==i.BACK&&(Rt[0]=i.BACK,Ft=!0);Ft&&i.drawBuffers(Rt)}function Xt(O){return y!==O?(i.useProgram(O),y=O,!0):!1}let fe={[Ki]:i.FUNC_ADD,[iu]:i.FUNC_SUBTRACT,[su]:i.FUNC_REVERSE_SUBTRACT};fe[ru]=i.MIN,fe[ou]=i.MAX;let D={[au]:i.ZERO,[cu]:i.ONE,[lu]:i.SRC_COLOR,[aa]:i.SRC_ALPHA,[mu]:i.SRC_ALPHA_SATURATE,[du]:i.DST_COLOR,[uu]:i.DST_ALPHA,[hu]:i.ONE_MINUS_SRC_COLOR,[ca]:i.ONE_MINUS_SRC_ALPHA,[pu]:i.ONE_MINUS_DST_COLOR,[fu]:i.ONE_MINUS_DST_ALPHA,[gu]:i.CONSTANT_COLOR,[_u]:i.ONE_MINUS_CONSTANT_COLOR,[yu]:i.CONSTANT_ALPHA,[xu]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(O,St,Rt,Ft,Mt,mt,Wt,oe,Pe,Te){if(O===zi){_===!0&&(ft(i.BLEND),_=!1);return}if(_===!1&&(tt(i.BLEND),_=!0),O!==nu){if(O!==m||Te!==T){if((p!==Ki||v!==Ki)&&(i.blendEquation(i.FUNC_ADD),p=Ki,v=Ki),Te)switch(O){case gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ts:i.blendFunc(i.ONE,i.ONE);break;case Ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ll:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ul:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}x=null,M=null,E=null,w=null,I.set(0,0,0),P=0,m=O,T=Te}return}Mt=Mt||St,mt=mt||Rt,Wt=Wt||Ft,(St!==p||Mt!==v)&&(i.blendEquationSeparate(fe[St],fe[Mt]),p=St,v=Mt),(Rt!==x||Ft!==M||mt!==E||Wt!==w)&&(i.blendFuncSeparate(D[Rt],D[Ft],D[mt],D[Wt]),x=Rt,M=Ft,E=mt,w=Wt),(oe.equals(I)===!1||Pe!==P)&&(i.blendColor(oe.r,oe.g,oe.b,Pe),I.copy(oe),P=Pe),m=O,T=!1}function H(O,St){O.side===le?ft(i.CULL_FACE):tt(i.CULL_FACE);let Rt=O.side===cn;St&&(Rt=!Rt),q(Rt),O.blending===gs&&O.transparent===!1?ht(zi):ht(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Ft=O.stencilWrite;a.setTest(Ft),Ft&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ct(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function q(O){S!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),S=O)}function $(O){O!==Qh?(tt(i.CULL_FACE),O!==A&&(O===Dl?i.cullFace(i.BACK):O===tu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ft(i.CULL_FACE),A=O}function ot(O){O!==U&&(X&&i.lineWidth(O),U=O)}function ct(O,St,Rt){O?(tt(i.POLYGON_OFFSET_FILL),(N!==St||k!==Rt)&&(i.polygonOffset(St,Rt),N=St,k=Rt)):ft(i.POLYGON_OFFSET_FILL)}function W(O){O?tt(i.SCISSOR_TEST):ft(i.SCISSOR_TEST)}function dt(O){O===void 0&&(O=i.TEXTURE0+z-1),xt!==O&&(i.activeTexture(O),xt=O)}function gt(O,St,Rt){Rt===void 0&&(xt===null?Rt=i.TEXTURE0+z-1:Rt=xt);let Ft=_t[Rt];Ft===void 0&&(Ft={type:void 0,texture:void 0},_t[Rt]=Ft),(Ft.type!==O||Ft.texture!==St)&&(xt!==Rt&&(i.activeTexture(Rt),xt=Rt),i.bindTexture(O,St||F[O]),Ft.type=O,Ft.texture=St)}function R(){let O=_t[xt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Lt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(O){ee.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ee.copy(O))}function It(O){se.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),se.copy(O))}function Pt(O,St){let Rt=l.get(St);Rt===void 0&&(Rt=new WeakMap,l.set(St,Rt));let Ft=Rt.get(O);Ft===void 0&&(Ft=i.getUniformBlockIndex(St,O.name),Rt.set(O,Ft))}function At(O,St){let Ft=l.get(St).get(O);c.get(St)!==Ft&&(i.uniformBlockBinding(St,Ft,O.__bindingPointIndex),c.set(St,Ft))}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},xt=null,_t={},u={},f=new WeakMap,d=[],y=null,_=!1,m=null,p=null,x=null,M=null,v=null,E=null,w=null,I=new Yt(0,0,0),P=0,T=!1,S=null,A=null,U=null,N=null,k=null,ee.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:ft,bindFramebuffer:vt,drawBuffers:Et,useProgram:Xt,setBlending:ht,setMaterial:H,setFlipSided:q,setCullFace:$,setLineWidth:ot,setPolygonOffset:ct,setScissorTest:W,activeTexture:dt,bindTexture:gt,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:G,texImage2D:J,texImage3D:Q,updateUBOMapping:Pt,uniformBlockBinding:At,texStorage2D:wt,texStorage3D:zt,texSubImage2D:j,texSubImage3D:ut,compressedTexSubImage2D:st,compressedTexSubImage3D:Lt,scissor:lt,viewport:It,reset:Ht}}function I1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(R,b){return d?new OffscreenCanvas(R,b):Wr("canvas")}function _(R,b,G){let j=1,ut=gt(R);if((ut.width>G||ut.height>G)&&(j=G/Math.max(ut.width,ut.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let st=Math.floor(j*ut.width),Lt=Math.floor(j*ut.height);u===void 0&&(u=y(st,Lt));let wt=b?y(st,Lt):u;return wt.width=st,wt.height=Lt,wt.getContext("2d").drawImage(R,0,0,st,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+st+"x"+Lt+")."),wt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,b,G,j,ut=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let st=b;if(b===i.RED&&(G===i.FLOAT&&(st=i.R32F),G===i.HALF_FLOAT&&(st=i.R16F),G===i.UNSIGNED_BYTE&&(st=i.R8)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(st=i.R8UI),G===i.UNSIGNED_SHORT&&(st=i.R16UI),G===i.UNSIGNED_INT&&(st=i.R32UI),G===i.BYTE&&(st=i.R8I),G===i.SHORT&&(st=i.R16I),G===i.INT&&(st=i.R32I)),b===i.RG&&(G===i.FLOAT&&(st=i.RG32F),G===i.HALF_FLOAT&&(st=i.RG16F),G===i.UNSIGNED_BYTE&&(st=i.RG8)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(st=i.RG8UI),G===i.UNSIGNED_SHORT&&(st=i.RG16UI),G===i.UNSIGNED_INT&&(st=i.RG32UI),G===i.BYTE&&(st=i.RG8I),G===i.SHORT&&(st=i.RG16I),G===i.INT&&(st=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(st=i.RGB8UI),G===i.UNSIGNED_SHORT&&(st=i.RGB16UI),G===i.UNSIGNED_INT&&(st=i.RGB32UI),G===i.BYTE&&(st=i.RGB8I),G===i.SHORT&&(st=i.RGB16I),G===i.INT&&(st=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),G===i.UNSIGNED_INT&&(st=i.RGBA32UI),G===i.BYTE&&(st=i.RGBA8I),G===i.SHORT&&(st=i.RGBA16I),G===i.INT&&(st=i.RGBA32I)),b===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),b===i.RGBA){let Lt=ut?Vr:Me.getTransfer(j);G===i.FLOAT&&(st=i.RGBA32F),G===i.HALF_FLOAT&&(st=i.RGBA16F),G===i.UNSIGNED_BYTE&&(st=Lt===Ne?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function v(R,b){let G;return R?b===null||b===es||b===dr?G=i.DEPTH24_STENCIL8:b===di?G=i.DEPTH32F_STENCIL8:b===ur&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===es||b===dr?G=i.DEPTH_COMPONENT24:b===di?G=i.DEPTH_COMPONENT32F:b===ur&&(G=i.DEPTH_COMPONENT16),G}function E(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==yn&&R.minFilter!==hi?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function w(R){let b=R.target;b.removeEventListener("dispose",w),P(b),b.isVideoTexture&&h.delete(b)}function I(R){let b=R.target;b.removeEventListener("dispose",I),S(b)}function P(R){let b=n.get(R);if(b.__webglInit===void 0)return;let G=R.source,j=f.get(G);if(j){let ut=j[b.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&T(R),Object.keys(j).length===0&&f.delete(G)}n.remove(R)}function T(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let G=R.source,j=f.get(G);delete j[b.__cacheKey],o.memory.textures--}function S(R){let b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let ut=0;ut<b.__webglFramebuffer[j].length;ut++)i.deleteFramebuffer(b.__webglFramebuffer[j][ut]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let G=R.textures;for(let j=0,ut=G.length;j<ut;j++){let st=n.get(G[j]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),o.memory.textures--),n.remove(G[j])}n.remove(R)}let A=0;function U(){A=0}function N(){let R=A;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),A+=1,R}function k(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function z(R,b){let G=n.get(R);if(R.isVideoTexture&&W(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(G,R,b);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function X(R,b){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){F(G,R,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function K(R,b){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){F(G,R,b);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function V(R,b){let G=n.get(R);if(R.version>0&&G.__version!==R.version){tt(G,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}let xt={[$e]:i.REPEAT,[Ji]:i.CLAMP_TO_EDGE,[la]:i.MIRRORED_REPEAT},_t={[yn]:i.NEAREST,[Cu]:i.NEAREST_MIPMAP_NEAREST,[xo]:i.NEAREST_MIPMAP_LINEAR,[hi]:i.LINEAR,[Za]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},Tt={[Du]:i.NEVER,[Bu]:i.ALWAYS,[Lu]:i.LESS,[Hl]:i.LEQUAL,[Uu]:i.EQUAL,[Ou]:i.GEQUAL,[Nu]:i.GREATER,[Fu]:i.NOTEQUAL};function Vt(R,b){if(b.type===di&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===hi||b.magFilter===Za||b.magFilter===xo||b.magFilter===ts||b.minFilter===hi||b.minFilter===Za||b.minFilter===xo||b.minFilter===ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,xt[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,xt[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,xt[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,_t[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,_t[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Tt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===yn||b.minFilter!==xo&&b.minFilter!==ts||b.type===di&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ee(R,b){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",w));let j=b.source,ut=f.get(j);ut===void 0&&(ut={},f.set(j,ut));let st=k(b);if(st!==R.__cacheKey){ut[st]===void 0&&(ut[st]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ut[st].usedTimes++;let Lt=ut[R.__cacheKey];Lt!==void 0&&(ut[R.__cacheKey].usedTimes--,Lt.usedTimes===0&&T(b)),R.__cacheKey=st,R.__webglTexture=ut[st].texture}return G}function se(R,b,G){return Math.floor(Math.floor(R/G)/b)}function $t(R,b,G,j){let st=R.updateRanges;if(st.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,G,j,b.data);else{st.sort((Q,lt)=>Q.start-lt.start);let Lt=0;for(let Q=1;Q<st.length;Q++){let lt=st[Lt],It=st[Q],Pt=lt.start+lt.count,At=se(It.start,b.width,4),Ht=se(lt.start,b.width,4);It.start<=Pt+1&&At===Ht&&se(It.start+It.count-1,b.width,4)===At?lt.count=Math.max(lt.count,It.start+It.count-lt.start):(++Lt,st[Lt]=It)}st.length=Lt+1;let wt=i.getParameter(i.UNPACK_ROW_LENGTH),zt=i.getParameter(i.UNPACK_SKIP_PIXELS),J=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Q=0,lt=st.length;Q<lt;Q++){let It=st[Q],Pt=Math.floor(It.start/4),At=Math.ceil(It.count/4),Ht=Pt%b.width,O=Math.floor(Pt/b.width),St=At,Rt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ht),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,Ht,O,St,Rt,G,j,b.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,wt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,zt),i.pixelStorei(i.UNPACK_SKIP_ROWS,J)}}function F(R,b,G){let j=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=i.TEXTURE_3D);let ut=ee(R,b),st=b.source;e.bindTexture(j,R.__webglTexture,i.TEXTURE0+G);let Lt=n.get(st);if(st.version!==Lt.__version||ut===!0){e.activeTexture(i.TEXTURE0+G);let wt=Me.getPrimaries(Me.workingColorSpace),zt=b.colorSpace===qn?null:Me.getPrimaries(b.colorSpace),J=b.colorSpace===qn||wt===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let Q=_(b.image,!1,s.maxTextureSize);Q=dt(b,Q);let lt=r.convert(b.format,b.colorSpace),It=r.convert(b.type),Pt=M(b.internalFormat,lt,It,b.colorSpace,b.isVideoTexture);Vt(j,b);let At,Ht=b.mipmaps,O=b.isVideoTexture!==!0,St=Lt.__version===void 0||ut===!0,Rt=st.dataReady,Ft=E(b,Q);if(b.isDepthTexture)Pt=v(b.format===pr,b.type),St&&(O?e.texStorage2D(i.TEXTURE_2D,1,Pt,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,Pt,Q.width,Q.height,0,lt,It,null));else if(b.isDataTexture)if(Ht.length>0){O&&St&&e.texStorage2D(i.TEXTURE_2D,Ft,Pt,Ht[0].width,Ht[0].height);for(let Mt=0,mt=Ht.length;Mt<mt;Mt++)At=Ht[Mt],O?Rt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,At.width,At.height,lt,It,At.data):e.texImage2D(i.TEXTURE_2D,Mt,Pt,At.width,At.height,0,lt,It,At.data);b.generateMipmaps=!1}else O?(St&&e.texStorage2D(i.TEXTURE_2D,Ft,Pt,Q.width,Q.height),Rt&&$t(b,Q,lt,It)):e.texImage2D(i.TEXTURE_2D,0,Pt,Q.width,Q.height,0,lt,It,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){O&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,Pt,Ht[0].width,Ht[0].height,Q.depth);for(let Mt=0,mt=Ht.length;Mt<mt;Mt++)if(At=Ht[Mt],b.format!==Qn)if(lt!==null)if(O){if(Rt)if(b.layerUpdates.size>0){let Wt=Jl(At.width,At.height,b.format,b.type);for(let oe of b.layerUpdates){let Pe=At.data.subarray(oe*Wt/At.data.BYTES_PER_ELEMENT,(oe+1)*Wt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,oe,At.width,At.height,1,lt,Pe)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,At.width,At.height,Q.depth,lt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,Pt,At.width,At.height,Q.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?Rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,At.width,At.height,Q.depth,lt,It,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,Pt,At.width,At.height,Q.depth,0,lt,It,At.data)}else{O&&St&&e.texStorage2D(i.TEXTURE_2D,Ft,Pt,Ht[0].width,Ht[0].height);for(let Mt=0,mt=Ht.length;Mt<mt;Mt++)At=Ht[Mt],b.format!==Qn?lt!==null?O?Rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,At.width,At.height,lt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,Pt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?Rt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,At.width,At.height,lt,It,At.data):e.texImage2D(i.TEXTURE_2D,Mt,Pt,At.width,At.height,0,lt,It,At.data)}else if(b.isDataArrayTexture)if(O){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,Pt,Q.width,Q.height,Q.depth),Rt)if(b.layerUpdates.size>0){let Mt=Jl(Q.width,Q.height,b.format,b.type);for(let mt of b.layerUpdates){let Wt=Q.data.subarray(mt*Mt/Q.data.BYTES_PER_ELEMENT,(mt+1)*Mt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,Q.width,Q.height,1,lt,It,Wt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,lt,It,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,Q.width,Q.height,Q.depth,0,lt,It,Q.data);else if(b.isData3DTexture)O?(St&&e.texStorage3D(i.TEXTURE_3D,Ft,Pt,Q.width,Q.height,Q.depth),Rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,lt,It,Q.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,Q.width,Q.height,Q.depth,0,lt,It,Q.data);else if(b.isFramebufferTexture){if(St)if(O)e.texStorage2D(i.TEXTURE_2D,Ft,Pt,Q.width,Q.height);else{let Mt=Q.width,mt=Q.height;for(let Wt=0;Wt<Ft;Wt++)e.texImage2D(i.TEXTURE_2D,Wt,Pt,Mt,mt,0,lt,It,null),Mt>>=1,mt>>=1}}else if(Ht.length>0){if(O&&St){let Mt=gt(Ht[0]);e.texStorage2D(i.TEXTURE_2D,Ft,Pt,Mt.width,Mt.height)}for(let Mt=0,mt=Ht.length;Mt<mt;Mt++)At=Ht[Mt],O?Rt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,lt,It,At):e.texImage2D(i.TEXTURE_2D,Mt,Pt,lt,It,At);b.generateMipmaps=!1}else if(O){if(St){let Mt=gt(Q);e.texStorage2D(i.TEXTURE_2D,Ft,Pt,Mt.width,Mt.height)}Rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,It,Q)}else e.texImage2D(i.TEXTURE_2D,0,Pt,lt,It,Q);m(b)&&p(j),Lt.__version=st.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function tt(R,b,G){if(b.image.length!==6)return;let j=ee(R,b),ut=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);let st=n.get(ut);if(ut.version!==st.__version||j===!0){e.activeTexture(i.TEXTURE0+G);let Lt=Me.getPrimaries(Me.workingColorSpace),wt=b.colorSpace===qn?null:Me.getPrimaries(b.colorSpace),zt=b.colorSpace===qn||Lt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let J=b.isCompressedTexture||b.image[0].isCompressedTexture,Q=b.image[0]&&b.image[0].isDataTexture,lt=[];for(let mt=0;mt<6;mt++)!J&&!Q?lt[mt]=_(b.image[mt],!0,s.maxCubemapSize):lt[mt]=Q?b.image[mt].image:b.image[mt],lt[mt]=dt(b,lt[mt]);let It=lt[0],Pt=r.convert(b.format,b.colorSpace),At=r.convert(b.type),Ht=M(b.internalFormat,Pt,At,b.colorSpace),O=b.isVideoTexture!==!0,St=st.__version===void 0||j===!0,Rt=ut.dataReady,Ft=E(b,It);Vt(i.TEXTURE_CUBE_MAP,b);let Mt;if(J){O&&St&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,Ht,It.width,It.height);for(let mt=0;mt<6;mt++){Mt=lt[mt].mipmaps;for(let Wt=0;Wt<Mt.length;Wt++){let oe=Mt[Wt];b.format!==Qn?Pt!==null?O?Rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Wt,0,0,oe.width,oe.height,Pt,oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Wt,Ht,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Wt,0,0,oe.width,oe.height,Pt,At,oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Wt,Ht,oe.width,oe.height,0,Pt,At,oe.data)}}}else{if(Mt=b.mipmaps,O&&St){Mt.length>0&&Ft++;let mt=gt(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,Ht,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(Q){O?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,lt[mt].width,lt[mt].height,Pt,At,lt[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Ht,lt[mt].width,lt[mt].height,0,Pt,At,lt[mt].data);for(let Wt=0;Wt<Mt.length;Wt++){let Pe=Mt[Wt].image[mt].image;O?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Wt+1,0,0,Pe.width,Pe.height,Pt,At,Pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Wt+1,Ht,Pe.width,Pe.height,0,Pt,At,Pe.data)}}else{O?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Pt,At,lt[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Ht,Pt,At,lt[mt]);for(let Wt=0;Wt<Mt.length;Wt++){let oe=Mt[Wt];O?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Wt+1,0,0,Pt,At,oe.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Wt+1,Ht,Pt,At,oe.image[mt])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),st.__version=ut.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ft(R,b,G,j,ut,st){let Lt=r.convert(G.format,G.colorSpace),wt=r.convert(G.type),zt=M(G.internalFormat,Lt,wt,G.colorSpace),J=n.get(b),Q=n.get(G);if(Q.__renderTarget=b,!J.__hasExternalTextures){let lt=Math.max(1,b.width>>st),It=Math.max(1,b.height>>st);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,st,zt,lt,It,b.depth,0,Lt,wt,null):e.texImage2D(ut,st,zt,lt,It,0,Lt,wt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ct(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,ut,Q.__webglTexture,0,ot(b)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,ut,Q.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(R,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let j=b.depthTexture,ut=j&&j.isDepthTexture?j.type:null,st=v(b.stencilBuffer,ut),Lt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=ot(b);ct(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,st,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,st,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,st,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,R)}else{let j=b.textures;for(let ut=0;ut<j.length;ut++){let st=j[ut],Lt=r.convert(st.format,st.colorSpace),wt=r.convert(st.type),zt=M(st.internalFormat,Lt,wt,st.colorSpace),J=ot(b);G&&ct(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,J,zt,b.width,b.height):ct(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J,zt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,zt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),z(b.depthTexture,0);let ut=j.__webglTexture,st=ot(b);if(b.depthTexture.format===Qs)ct(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(b.depthTexture.format===pr)ct(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function Xt(R){let b=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let j=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){let ut=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",ut)};j.addEventListener("dispose",ut),b.__depthDisposeCallback=ut}b.__boundDepthTexture=j}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let j=R.texture.mipmaps;j&&j.length>0?Et(b.__webglFramebuffer[0],R):Et(b.__webglFramebuffer,R)}else if(G){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=i.createRenderbuffer(),vt(b.__webglDepthbuffer[j],R,!1);else{let ut=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=b.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,st)}}else{let j=R.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),vt(b.__webglDepthbuffer,R,!1);else{let ut=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,st)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(R,b,G){let j=n.get(R);b!==void 0&&ft(j.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Xt(R)}function D(R){let b=R.texture,G=n.get(R),j=n.get(b);R.addEventListener("dispose",I);let ut=R.textures,st=R.isWebGLCubeRenderTarget===!0,Lt=ut.length>1;if(Lt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=b.version,o.memory.textures++),st){G.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[wt]=[];for(let zt=0;zt<b.mipmaps.length;zt++)G.__webglFramebuffer[wt][zt]=i.createFramebuffer()}else G.__webglFramebuffer[wt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let wt=0;wt<b.mipmaps.length;wt++)G.__webglFramebuffer[wt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let wt=0,zt=ut.length;wt<zt;wt++){let J=n.get(ut[wt]);J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ct(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let wt=0;wt<ut.length;wt++){let zt=ut[wt];G.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[wt]);let J=r.convert(zt.format,zt.colorSpace),Q=r.convert(zt.type),lt=M(zt.internalFormat,J,Q,zt.colorSpace,R.isXRRenderTarget===!0),It=ot(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,lt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,G.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),vt(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,b);for(let wt=0;wt<6;wt++)if(b.mipmaps&&b.mipmaps.length>0)for(let zt=0;zt<b.mipmaps.length;zt++)ft(G.__webglFramebuffer[wt][zt],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,zt);else ft(G.__webglFramebuffer[wt],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let wt=0,zt=ut.length;wt<zt;wt++){let J=ut[wt],Q=n.get(J),lt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(lt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,Q.__webglTexture),Vt(lt,J),ft(G.__webglFramebuffer,R,J,i.COLOR_ATTACHMENT0+wt,lt,0),m(J)&&p(lt)}e.unbindTexture()}else{let wt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(wt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,j.__webglTexture),Vt(wt,b),b.mipmaps&&b.mipmaps.length>0)for(let zt=0;zt<b.mipmaps.length;zt++)ft(G.__webglFramebuffer[zt],R,b,i.COLOR_ATTACHMENT0,wt,zt);else ft(G.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,wt,0);m(b)&&p(wt),e.unbindTexture()}R.depthBuffer&&Xt(R)}function ht(R){let b=R.textures;for(let G=0,j=b.length;G<j;G++){let ut=b[G];if(m(ut)){let st=x(R),Lt=n.get(ut).__webglTexture;e.bindTexture(st,Lt),p(st),e.unbindTexture()}}}let H=[],q=[];function $(R){if(R.samples>0){if(ct(R)===!1){let b=R.textures,G=R.width,j=R.height,ut=i.COLOR_BUFFER_BIT,st=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(R),wt=b.length>1;if(wt)for(let J=0;J<b.length;J++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);let zt=R.texture.mipmaps;zt&&zt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let J=0;J<b.length;J++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),wt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[J]);let Q=n.get(b[J]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Q,0)}i.blitFramebuffer(0,0,G,j,0,0,G,j,ut,i.NEAREST),c===!0&&(H.length=0,q.length=0,H.push(i.COLOR_ATTACHMENT0+J),R.depthBuffer&&R.resolveDepthBuffer===!1&&(H.push(st),q.push(st),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,H))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let J=0;J<b.length;J++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[J]);let Q=n.get(b[J]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,Q,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ot(R){return Math.min(s.maxSamples,R.samples)}function ct(R){let b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function W(R){let b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function dt(R,b){let G=R.colorSpace,j=R.format,ut=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==ys&&G!==qn&&(Me.getTransfer(G)===Ne?(j!==Qn||ut!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function gt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=z,this.setTexture2DArray=X,this.setTexture3D=K,this.setTextureCube=V,this.rebindTextures=fe,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=ct}function P1(i,t){function e(n,s=qn){let r,o=Me.getTransfer(s);if(n===fi)return i.UNSIGNED_BYTE;if(n===Ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fl)return i.BYTE;if(n===Ol)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===$a)return i.INT;if(n===es)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===fr)return i.HALF_FLOAT;if(n===Gl)return i.ALPHA;if(n===kl)return i.RGB;if(n===Qn)return i.RGBA;if(n===Qs)return i.DEPTH_COMPONENT;if(n===pr)return i.DEPTH_STENCIL;if(n===ja)return i.RED;if(n===Qa)return i.RED_INTEGER;if(n===Vl)return i.RG;if(n===tc)return i.RG_INTEGER;if(n===ec)return i.RGBA_INTEGER;if(n===vo||n===Mo||n===So||n===bo)if(o===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nc||n===ic||n===sc||n===rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oc||n===ac||n===cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oc||n===ac)return o===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===_c||n===yc||n===xc||n===vc||n===Mc||n===Sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bc||n===Tc||n===wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===bc)return o===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ec||n===Ac||n===Cc||n===Rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var D1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L1=`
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

}`,lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new eo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ui({vertexShader:D1,fragmentShader:L1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new Ee(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hh=class extends Fi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,y=null,_=typeof XRWebGLBinding<"u",m=new lh,p={},x=e.getContextAttributes(),M=null,v=null,E=[],w=[],I=new yt,P=null,T=new Ze;T.viewport=new Ue;let S=new Ze;S.viewport=new Ue;let A=[T,S],U=new Fa,N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let tt=E[F];return tt===void 0&&(tt=new nr,E[F]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(F){let tt=E[F];return tt===void 0&&(tt=new nr,E[F]=tt),tt.getGripSpace()},this.getHand=function(F){let tt=E[F];return tt===void 0&&(tt=new nr,E[F]=tt),tt.getHandSpace()};function z(F){let tt=w.indexOf(F.inputSource);if(tt===-1)return;let ft=E[tt];ft!==void 0&&(ft.update(F.inputSource,F.frame,l||o),ft.dispatchEvent({type:F.type,data:F.inputSource}))}function X(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",K);for(let F=0;F<E.length;F++){let tt=w[F];tt!==null&&(w[F]=null,E[F].disconnect(tt))}N=null,k=null,m.reset();for(let F in p)delete p[F];t.setRenderTarget(M),d=null,f=null,u=null,s=null,v=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",K),x.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(I),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,vt=null,Et=null;x.depth&&(Et=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=x.stencil?pr:Qs,vt=x.stencil?dr:es);let Xt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Xt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new vi(f.textureWidth,f.textureHeight,{format:Qn,type:fi,depthTexture:new to(f.textureWidth,f.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ft={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new vi(d.framebufferWidth,d.framebufferHeight,{format:Qn,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(F){for(let tt=0;tt<F.removed.length;tt++){let ft=F.removed[tt],vt=w.indexOf(ft);vt>=0&&(w[vt]=null,E[vt].disconnect(ft))}for(let tt=0;tt<F.added.length;tt++){let ft=F.added[tt],vt=w.indexOf(ft);if(vt===-1){for(let Xt=0;Xt<E.length;Xt++)if(Xt>=w.length){w.push(ft),vt=Xt;break}else if(w[Xt]===null){w[Xt]=ft,vt=Xt;break}if(vt===-1)break}let Et=E[vt];Et&&Et.connect(ft)}}let V=new L,xt=new L;function _t(F,tt,ft){V.setFromMatrixPosition(tt.matrixWorld),xt.setFromMatrixPosition(ft.matrixWorld);let vt=V.distanceTo(xt),Et=tt.projectionMatrix.elements,Xt=ft.projectionMatrix.elements,fe=Et[14]/(Et[10]-1),D=Et[14]/(Et[10]+1),ht=(Et[9]+1)/Et[5],H=(Et[9]-1)/Et[5],q=(Et[8]-1)/Et[0],$=(Xt[8]+1)/Xt[0],ot=fe*q,ct=fe*$,W=vt/(-q+$),dt=W*-q;if(tt.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(dt),F.translateZ(W),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),Et[10]===-1)F.projectionMatrix.copy(tt.projectionMatrix),F.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let gt=fe+W,R=D+W,b=ot-dt,G=ct+(vt-dt),j=ht*D/R*gt,ut=H*D/R*gt;F.projectionMatrix.makePerspective(b,G,j,ut,gt,R),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function Tt(F,tt){tt===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(tt.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let tt=F.near,ft=F.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),U.near=S.near=T.near=tt,U.far=S.far=T.far=ft,(N!==U.near||k!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),N=U.near,k=U.far),U.layers.mask=F.layers.mask|6,T.layers.mask=U.layers.mask&3,S.layers.mask=U.layers.mask&5;let vt=F.parent,Et=U.cameras;Tt(U,vt);for(let Xt=0;Xt<Et.length;Xt++)Tt(Et[Xt],vt);Et.length===2?_t(U,T,S):U.projectionMatrix.copy(T.projectionMatrix),Vt(F,U,vt)};function Vt(F,tt,ft){ft===null?F.matrix.copy(tt.matrixWorld):(F.matrix.copy(ft.matrixWorld),F.matrix.invert(),F.matrix.multiply(tt.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(tt.projectionMatrix),F.projectionMatrixInverse.copy(tt.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=fa*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(F){c=F,f!==null&&(f.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(F){return p[F]};let ee=null;function se(F,tt){if(h=tt.getViewerPose(l||o),y=tt,h!==null){let ft=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let vt=!1;ft.length!==U.cameras.length&&(U.cameras.length=0,vt=!0);for(let D=0;D<ft.length;D++){let ht=ft[D],H=null;if(d!==null)H=d.getViewport(ht);else{let $=u.getViewSubImage(f,ht);H=$.viewport,D===0&&(t.setRenderTargetTextures(v,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(v))}let q=A[D];q===void 0&&(q=new Ze,q.layers.enable(D),q.viewport=new Ue,A[D]=q),q.matrix.fromArray(ht.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(ht.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(H.x,H.y,H.width,H.height),D===0&&(U.matrix.copy(q.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),vt===!0&&U.cameras.push(q)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let D=u.getDepthInformation(ft[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(Et&&Et.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let D=0;D<ft.length;D++){let ht=ft[D].camera;if(ht){let H=p[ht];H||(H=new eo,p[ht]=H);let q=u.getCameraImage(ht);H.sourceTexture=q}}}}for(let ft=0;ft<E.length;ft++){let vt=w[ft],Et=E[ft];vt!==null&&Et!==void 0&&Et.update(vt,tt,l||o)}ee&&ee(F,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),y=null}let $t=new xf;$t.setAnimationLoop(se),this.setAnimationLoop=function(F){ee=F},this.dispose=function(){}}},Rs=new xn,U1=new Se;function N1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ql(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),y(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),M=x.envMap,v=x.envMapRotation;M&&(m.envMap.value=M,Rs.copy(v),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),m.envMapRotation.value.setFromMatrix4(U1.makeRotationFromEuler(Rs)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function y(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function F1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){let v=M.program;n.uniformBlockBinding(x,v)}function l(x,M){let v=s[x.id];v===void 0&&(y(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",m));let E=M.program;n.updateUBOMapping(x,E);let w=t.render.frame;r[x.id]!==w&&(f(x),r[x.id]=w)}function h(x){let M=u();x.__bindingPointIndex=M;let v=i.createBuffer(),E=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let M=s[x.id],v=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,I=v.length;w<I;w++){let P=Array.isArray(v[w])?v[w]:[v[w]];for(let T=0,S=P.length;T<S;T++){let A=P[T];if(d(A,w,T,E)===!0){let U=A.__offset,N=Array.isArray(A.value)?A.value:[A.value],k=0;for(let z=0;z<N.length;z++){let X=N[z],K=_(X);typeof X=="number"||typeof X=="boolean"?(A.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,U+k,A.__data)):X.isMatrix3?(A.__data[0]=X.elements[0],A.__data[1]=X.elements[1],A.__data[2]=X.elements[2],A.__data[3]=0,A.__data[4]=X.elements[3],A.__data[5]=X.elements[4],A.__data[6]=X.elements[5],A.__data[7]=0,A.__data[8]=X.elements[6],A.__data[9]=X.elements[7],A.__data[10]=X.elements[8],A.__data[11]=0):(X.toArray(A.__data,k),k+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,M,v,E){let w=x.value,I=M+"_"+v;if(E[I]===void 0)return typeof w=="number"||typeof w=="boolean"?E[I]=w:E[I]=w.clone(),!0;{let P=E[I];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return E[I]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function y(x){let M=x.uniforms,v=0,E=16;for(let I=0,P=M.length;I<P;I++){let T=Array.isArray(M[I])?M[I]:[M[I]];for(let S=0,A=T.length;S<A;S++){let U=T[S],N=Array.isArray(U.value)?U.value:[U.value];for(let k=0,z=N.length;k<z;k++){let X=N[k],K=_(X),V=v%E,xt=V%K.boundary,_t=V+xt;v+=xt,_t!==0&&E-_t<K.storage&&(v+=E-_t),U.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=K.storage}}}let w=v%E;return w>0&&(v+=E-w),x.__size=v,x.__cache={},this}function _(x){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){let M=x.target;M.removeEventListener("dispose",m);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Uc=class{constructor(t={}){let{canvas:e=zu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let y=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,E=!1;this._outputColorSpace=on;let w=0,I=0,P=null,T=-1,S=null,A=new Ue,U=new Ue,N=null,k=new Yt(0),z=0,X=e.width,K=e.height,V=1,xt=null,_t=null,Tt=new Ue(0,0,X,K),Vt=new Ue(0,0,X,K),ee=!1,se=new or,$t=!1,F=!1,tt=new Se,ft=new L,vt=new Ue,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function fe(){return P===null?V:1}let D=n;function ht(C,Y){return e.getContext(C,Y)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),D===null){let Y="webgl2";if(D=ht(Y,C),D===null)throw ht(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let H,q,$,ot,ct,W,dt,gt,R,b,G,j,ut,st,Lt,wt,zt,J,Q,lt,It,Pt,At,Ht;function O(){H=new tg(D),H.init(),Pt=new P1(D,H),q=new Ym(D,H,t,Pt),$=new R1(D,H),q.reversedDepthBuffer&&f&&$.buffers.depth.setReversed(!0),ot=new ig(D),ct=new g1,W=new I1(D,H,$,ct,q,Pt,ot),dt=new $m(v),gt=new Qm(v),R=new lp(D),At=new Xm(D,R),b=new eg(D,R,ot,At),G=new rg(D,b,R,ot),Q=new sg(D,q,W),wt=new Zm(ct),j=new m1(v,dt,gt,H,q,At,wt),ut=new N1(v,ct),st=new y1,Lt=new T1(H),J=new Wm(v,dt,gt,$,G,d,c),zt=new A1(v,G,q),Ht=new F1(D,ot,q,$),lt=new qm(D,H,ot),It=new ng(D,H,ot),ot.programs=j.programs,v.capabilities=q,v.extensions=H,v.properties=ct,v.renderLists=st,v.shadowMap=zt,v.state=$,v.info=ot}O();let St=new hh(v,D);this.xr=St,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let C=H.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=H.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(X,K,!1))},this.getSize=function(C){return C.set(X,K)},this.setSize=function(C,Y,nt=!0){if(St.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=C,K=Y,e.width=Math.floor(C*V),e.height=Math.floor(Y*V),nt===!0&&(e.style.width=C+"px",e.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(X*V,K*V).floor()},this.setDrawingBufferSize=function(C,Y,nt){X=C,K=Y,V=nt,e.width=Math.floor(C*nt),e.height=Math.floor(Y*nt),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(Tt)},this.setViewport=function(C,Y,nt,it){C.isVector4?Tt.set(C.x,C.y,C.z,C.w):Tt.set(C,Y,nt,it),$.viewport(A.copy(Tt).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(Vt)},this.setScissor=function(C,Y,nt,it){C.isVector4?Vt.set(C.x,C.y,C.z,C.w):Vt.set(C,Y,nt,it),$.scissor(U.copy(Vt).multiplyScalar(V).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(C){$.setScissorTest(ee=C)},this.setOpaqueSort=function(C){xt=C},this.setTransparentSort=function(C){_t=C},this.getClearColor=function(C){return C.copy(J.getClearColor())},this.setClearColor=function(){J.setClearColor(...arguments)},this.getClearAlpha=function(){return J.getClearAlpha()},this.setClearAlpha=function(){J.setClearAlpha(...arguments)},this.clear=function(C=!0,Y=!0,nt=!0){let it=0;if(C){let Z=!1;if(P!==null){let Ct=P.texture.format;Z=Ct===ec||Ct===tc||Ct===Qa}if(Z){let Ct=P.texture.type,Ot=Ct===fi||Ct===es||Ct===ur||Ct===dr||Ct===Ja||Ct===Ka,qt=J.getClearColor(),Gt=J.getClearAlpha(),re=qt.r,ae=qt.g,Kt=qt.b;Ot?(y[0]=re,y[1]=ae,y[2]=Kt,y[3]=Gt,D.clearBufferuiv(D.COLOR,0,y)):(_[0]=re,_[1]=ae,_[2]=Kt,_[3]=Gt,D.clearBufferiv(D.COLOR,0,_))}else it|=D.COLOR_BUFFER_BIT}Y&&(it|=D.DEPTH_BUFFER_BIT),nt&&(it|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),J.dispose(),st.dispose(),Lt.dispose(),ct.dispose(),dt.dispose(),gt.dispose(),G.dispose(),At.dispose(),Ht.dispose(),j.dispose(),St.dispose(),St.removeEventListener("sessionstart",On),St.removeEventListener("sessionend",Er),si.stop()};function Rt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let C=ot.autoReset,Y=zt.enabled,nt=zt.autoUpdate,it=zt.needsUpdate,Z=zt.type;O(),ot.autoReset=C,zt.enabled=Y,zt.autoUpdate=nt,zt.needsUpdate=it,zt.type=Z}function Mt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function mt(C){let Y=C.target;Y.removeEventListener("dispose",mt),Wt(Y)}function Wt(C){oe(C),ct.remove(C)}function oe(C){let Y=ct.get(C).programs;Y!==void 0&&(Y.forEach(function(nt){j.releaseProgram(nt)}),C.isShaderMaterial&&j.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,nt,it,Z,Ct){Y===null&&(Y=Et);let Ot=Z.isMesh&&Z.matrixWorld.determinant()<0,qt=Xe(C,Y,nt,it,Z);$.setMaterial(it,Ot);let Gt=nt.index,re=1;if(it.wireframe===!0){if(Gt=b.getWireframeAttribute(nt),Gt===void 0)return;re=2}let ae=nt.drawRange,Kt=nt.attributes.position,xe=ae.start*re,Be=(ae.start+ae.count)*re;Ct!==null&&(xe=Math.max(xe,Ct.start*re),Be=Math.min(Be,(Ct.start+Ct.count)*re)),Gt!==null?(xe=Math.max(xe,0),Be=Math.min(Be,Gt.count)):Kt!=null&&(xe=Math.max(xe,0),Be=Math.min(Be,Kt.count));let tn=Be-xe;if(tn<0||tn===1/0)return;At.setup(Z,it,qt,nt,Gt);let qe,ke=lt;if(Gt!==null&&(qe=R.get(Gt),ke=It,ke.setIndex(qe)),Z.isMesh)it.wireframe===!0?($.setLineWidth(it.wireframeLinewidth*fe()),ke.setMode(D.LINES)):ke.setMode(D.TRIANGLES);else if(Z.isLine){let ne=it.linewidth;ne===void 0&&(ne=1),$.setLineWidth(ne*fe()),Z.isLineSegments?ke.setMode(D.LINES):Z.isLineLoop?ke.setMode(D.LINE_LOOP):ke.setMode(D.LINE_STRIP)}else Z.isPoints?ke.setMode(D.POINTS):Z.isSprite&&ke.setMode(D.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ke.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(H.get("WEBGL_multi_draw"))ke.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let ne=Z._multiDrawStarts,Je=Z._multiDrawCounts,we=Z._multiDrawCount,Bn=Gt?R.get(Gt).bytesPerElement:1,Us=ct.get(it).currentProgram.getUniforms();for(let zn=0;zn<we;zn++)Us.setValue(D,"_gl_DrawID",zn),ke.render(ne[zn]/Bn,Je[zn])}else if(Z.isInstancedMesh)ke.renderInstances(xe,tn,Z.count);else if(nt.isInstancedBufferGeometry){let ne=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Je=Math.min(nt.instanceCount,ne);ke.renderInstances(xe,tn,Je)}else ke.render(xe,tn)};function Pe(C,Y,nt){C.transparent===!0&&C.side===le&&C.forceSinglePass===!1?(C.side=cn,C.needsUpdate=!0,We(C,Y,nt),C.side=Ni,C.needsUpdate=!0,We(C,Y,nt),C.side=le):We(C,Y,nt)}this.compile=function(C,Y,nt=null){nt===null&&(nt=C),p=Lt.get(nt),p.init(Y),M.push(p),nt.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),C!==nt&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();let it=new Set;return C.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ct=Z.material;if(Ct)if(Array.isArray(Ct))for(let Ot=0;Ot<Ct.length;Ot++){let qt=Ct[Ot];Pe(qt,nt,Z),it.add(qt)}else Pe(Ct,nt,Z),it.add(Ct)}),p=M.pop(),it},this.compileAsync=function(C,Y,nt=null){let it=this.compile(C,Y,nt);return new Promise(Z=>{function Ct(){if(it.forEach(function(Ot){ct.get(Ot).currentProgram.isReady()&&it.delete(Ot)}),it.size===0){Z(C);return}setTimeout(Ct,10)}H.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Te=null;function ii(C){Te&&Te(C)}function On(){si.stop()}function Er(){si.start()}let si=new xf;si.setAnimationLoop(ii),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(C){Te=C,St.setAnimationLoop(C),C===null?si.stop():si.start()},St.addEventListener("sessionstart",On),St.addEventListener("sessionend",Er),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(Y),Y=St.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,Y,P),p=Lt.get(C,M.length),p.init(Y),M.push(p),tt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),se.setFromProjectionMatrix(tt,li,Y.reversedDepth),F=this.localClippingEnabled,$t=wt.init(this.clippingPlanes,F),m=st.get(C,x.length),m.init(),x.push(m),St.enabled===!0&&St.isPresenting===!0){let Ct=v.xr.getDepthSensingMesh();Ct!==null&&at(Ct,Y,-1/0,v.sortObjects)}at(C,Y,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(xt,_t),Xt=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,Xt&&J.addToRenderList(m,C),this.info.render.frame++,$t===!0&&wt.beginShadows();let nt=p.state.shadowsArray;zt.render(nt,C,Y),$t===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=m.opaque,Z=m.transmissive;if(p.setupLights(),Y.isArrayCamera){let Ct=Y.cameras;if(Z.length>0)for(let Ot=0,qt=Ct.length;Ot<qt;Ot++){let Gt=Ct[Ot];Ut(it,Z,C,Gt)}Xt&&J.render(C);for(let Ot=0,qt=Ct.length;Ot<qt;Ot++){let Gt=Ct[Ot];bt(m,C,Gt,Gt.viewport)}}else Z.length>0&&Ut(it,Z,C,Y),Xt&&J.render(C),bt(m,C,Y);P!==null&&I===0&&(W.updateMultisampleRenderTarget(P),W.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(v,C,Y),At.resetDefaultState(),T=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],$t===!0&&wt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function at(C,Y,nt,it){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)nt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||se.intersectsSprite(C)){it&&vt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(tt);let Ot=G.update(C),qt=C.material;qt.visible&&m.push(C,Ot,qt,nt,vt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||se.intersectsObject(C))){let Ot=G.update(C),qt=C.material;if(it&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),vt.copy(C.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),vt.copy(Ot.boundingSphere.center)),vt.applyMatrix4(C.matrixWorld).applyMatrix4(tt)),Array.isArray(qt)){let Gt=Ot.groups;for(let re=0,ae=Gt.length;re<ae;re++){let Kt=Gt[re],xe=qt[Kt.materialIndex];xe&&xe.visible&&m.push(C,Ot,xe,nt,vt.z,Kt)}}else qt.visible&&m.push(C,Ot,qt,nt,vt.z,null)}}let Ct=C.children;for(let Ot=0,qt=Ct.length;Ot<qt;Ot++)at(Ct[Ot],Y,nt,it)}function bt(C,Y,nt,it){let Z=C.opaque,Ct=C.transmissive,Ot=C.transparent;p.setupLightsView(nt),$t===!0&&wt.setGlobalState(v.clippingPlanes,nt),it&&$.viewport(A.copy(it)),Z.length>0&&Dt(Z,Y,nt),Ct.length>0&&Dt(Ct,Y,nt),Ot.length>0&&Dt(Ot,Y,nt),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Ut(C,Y,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[it.id]===void 0&&(p.state.transmissionRenderTarget[it.id]=new vi(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float")?fr:fi,minFilter:ts,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace}));let Ct=p.state.transmissionRenderTarget[it.id],Ot=it.viewport||A;Ct.setSize(Ot.z*v.transmissionResolutionScale,Ot.w*v.transmissionResolutionScale);let qt=v.getRenderTarget(),Gt=v.getActiveCubeFace(),re=v.getActiveMipmapLevel();v.setRenderTarget(Ct),v.getClearColor(k),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),Xt&&J.render(nt);let ae=v.toneMapping;v.toneMapping=Gi;let Kt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),p.setupLightsView(it),$t===!0&&wt.setGlobalState(v.clippingPlanes,it),Dt(C,nt,it),W.updateMultisampleRenderTarget(Ct),W.updateRenderTargetMipmap(Ct),H.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Be=0,tn=Y.length;Be<tn;Be++){let qe=Y[Be],ke=qe.object,ne=qe.geometry,Je=qe.material,we=qe.group;if(Je.side===le&&ke.layers.test(it.layers)){let Bn=Je.side;Je.side=cn,Je.needsUpdate=!0,me(ke,nt,it,ne,Je,we),Je.side=Bn,Je.needsUpdate=!0,xe=!0}}xe===!0&&(W.updateMultisampleRenderTarget(Ct),W.updateRenderTargetMipmap(Ct))}v.setRenderTarget(qt,Gt,re),v.setClearColor(k,z),Kt!==void 0&&(it.viewport=Kt),v.toneMapping=ae}function Dt(C,Y,nt){let it=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,Ct=C.length;Z<Ct;Z++){let Ot=C[Z],qt=Ot.object,Gt=Ot.geometry,re=Ot.group,ae=Ot.material;ae.allowOverride===!0&&it!==null&&(ae=it),qt.layers.test(nt.layers)&&me(qt,Y,nt,Gt,ae,re)}}function me(C,Y,nt,it,Z,Ct){C.onBeforeRender(v,Y,nt,it,Z,Ct),C.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(v,Y,nt,it,C,Ct),Z.transparent===!0&&Z.side===le&&Z.forceSinglePass===!1?(Z.side=cn,Z.needsUpdate=!0,v.renderBufferDirect(nt,Y,it,Z,C,Ct),Z.side=Ni,Z.needsUpdate=!0,v.renderBufferDirect(nt,Y,it,Z,C,Ct),Z.side=le):v.renderBufferDirect(nt,Y,it,Z,C,Ct),C.onAfterRender(v,Y,nt,it,Z,Ct)}function We(C,Y,nt){Y.isScene!==!0&&(Y=Et);let it=ct.get(C),Z=p.state.lights,Ct=p.state.shadowsArray,Ot=Z.state.version,qt=j.getParameters(C,Z.state,Ct,Y,nt),Gt=j.getProgramCacheKey(qt),re=it.programs;it.environment=C.isMeshStandardMaterial?Y.environment:null,it.fog=Y.fog,it.envMap=(C.isMeshStandardMaterial?gt:dt).get(C.envMap||it.environment),it.envMapRotation=it.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,re===void 0&&(C.addEventListener("dispose",mt),re=new Map,it.programs=re);let ae=re.get(Gt);if(ae!==void 0){if(it.currentProgram===ae&&it.lightsStateVersion===Ot)return Ce(C,qt),ae}else qt.uniforms=j.getUniforms(C),C.onBeforeCompile(qt,v),ae=j.acquireProgram(qt,Gt),re.set(Gt,ae),it.uniforms=qt.uniforms;let Kt=it.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Kt.clippingPlanes=wt.uniform),Ce(C,qt),it.needsLights=ls(C),it.lightsStateVersion=Ot,it.needsLights&&(Kt.ambientLightColor.value=Z.state.ambient,Kt.lightProbe.value=Z.state.probe,Kt.directionalLights.value=Z.state.directional,Kt.directionalLightShadows.value=Z.state.directionalShadow,Kt.spotLights.value=Z.state.spot,Kt.spotLightShadows.value=Z.state.spotShadow,Kt.rectAreaLights.value=Z.state.rectArea,Kt.ltc_1.value=Z.state.rectAreaLTC1,Kt.ltc_2.value=Z.state.rectAreaLTC2,Kt.pointLights.value=Z.state.point,Kt.pointLightShadows.value=Z.state.pointShadow,Kt.hemisphereLights.value=Z.state.hemi,Kt.directionalShadowMap.value=Z.state.directionalShadowMap,Kt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Kt.spotShadowMap.value=Z.state.spotShadowMap,Kt.spotLightMatrix.value=Z.state.spotLightMatrix,Kt.spotLightMap.value=Z.state.spotLightMap,Kt.pointShadowMap.value=Z.state.pointShadowMap,Kt.pointShadowMatrix.value=Z.state.pointShadowMatrix),it.currentProgram=ae,it.uniformsList=null,ae}function Ae(C){if(C.uniformsList===null){let Y=C.currentProgram.getUniforms();C.uniformsList=_r.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function Ce(C,Y){let nt=ct.get(C);nt.outputColorSpace=Y.outputColorSpace,nt.batching=Y.batching,nt.batchingColor=Y.batchingColor,nt.instancing=Y.instancing,nt.instancingColor=Y.instancingColor,nt.instancingMorph=Y.instancingMorph,nt.skinning=Y.skinning,nt.morphTargets=Y.morphTargets,nt.morphNormals=Y.morphNormals,nt.morphColors=Y.morphColors,nt.morphTargetsCount=Y.morphTargetsCount,nt.numClippingPlanes=Y.numClippingPlanes,nt.numIntersection=Y.numClipIntersection,nt.vertexAlphas=Y.vertexAlphas,nt.vertexTangents=Y.vertexTangents,nt.toneMapping=Y.toneMapping}function Xe(C,Y,nt,it,Z){Y.isScene!==!0&&(Y=Et),W.resetTextureUnits();let Ct=Y.fog,Ot=it.isMeshStandardMaterial?Y.environment:null,qt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ys,Gt=(it.isMeshStandardMaterial?gt:dt).get(it.envMap||Ot),re=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,ae=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Kt=!!nt.morphAttributes.position,xe=!!nt.morphAttributes.normal,Be=!!nt.morphAttributes.color,tn=Gi;it.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(tn=v.toneMapping);let qe=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,ke=qe!==void 0?qe.length:0,ne=ct.get(it),Je=p.state.lights;if($t===!0&&(F===!0||C!==S)){let Tn=C===S&&it.id===T;wt.setState(it,C,Tn)}let we=!1;it.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Je.state.version||ne.outputColorSpace!==qt||Z.isBatchedMesh&&ne.batching===!1||!Z.isBatchedMesh&&ne.batching===!0||Z.isBatchedMesh&&ne.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&ne.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&ne.instancing===!1||!Z.isInstancedMesh&&ne.instancing===!0||Z.isSkinnedMesh&&ne.skinning===!1||!Z.isSkinnedMesh&&ne.skinning===!0||Z.isInstancedMesh&&ne.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&ne.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&ne.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&ne.instancingMorph===!1&&Z.morphTexture!==null||ne.envMap!==Gt||it.fog===!0&&ne.fog!==Ct||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==wt.numPlanes||ne.numIntersection!==wt.numIntersection)||ne.vertexAlphas!==re||ne.vertexTangents!==ae||ne.morphTargets!==Kt||ne.morphNormals!==xe||ne.morphColors!==Be||ne.toneMapping!==tn||ne.morphTargetsCount!==ke)&&(we=!0):(we=!0,ne.__version=it.version);let Bn=ne.currentProgram;we===!0&&(Bn=We(it,Y,Z));let Us=!1,zn=!1,Ar=!1,Ke=Bn.getUniforms(),$n=ne.uniforms;if($.useProgram(Bn.program)&&(Us=!0,zn=!0,Ar=!0),it.id!==T&&(T=it.id,zn=!0),Us||S!==C){$.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ke.setValue(D,"projectionMatrix",C.projectionMatrix),Ke.setValue(D,"viewMatrix",C.matrixWorldInverse);let Pn=Ke.map.cameraPosition;Pn!==void 0&&Pn.setValue(D,ft.setFromMatrixPosition(C.matrixWorld)),q.logarithmicDepthBuffer&&Ke.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Ke.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,zn=!0,Ar=!0)}if(Z.isSkinnedMesh){Ke.setOptional(D,Z,"bindMatrix"),Ke.setOptional(D,Z,"bindMatrixInverse");let Tn=Z.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Ke.setValue(D,"boneTexture",Tn.boneTexture,W))}Z.isBatchedMesh&&(Ke.setOptional(D,Z,"batchingTexture"),Ke.setValue(D,"batchingTexture",Z._matricesTexture,W),Ke.setOptional(D,Z,"batchingIdTexture"),Ke.setValue(D,"batchingIdTexture",Z._indirectTexture,W),Ke.setOptional(D,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ke.setValue(D,"batchingColorTexture",Z._colorsTexture,W));let Jn=nt.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&Q.update(Z,nt,Bn),(zn||ne.receiveShadow!==Z.receiveShadow)&&(ne.receiveShadow=Z.receiveShadow,Ke.setValue(D,"receiveShadow",Z.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&($n.envMap.value=Gt,$n.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&Y.environment!==null&&($n.envMapIntensity.value=Y.environmentIntensity),zn&&(Ke.setValue(D,"toneMappingExposure",v.toneMappingExposure),ne.needsLights&&Zn($n,Ar),Ct&&it.fog===!0&&ut.refreshFogUniforms($n,Ct),ut.refreshMaterialUniforms($n,it,V,K,p.state.transmissionRenderTarget[C.id]),_r.upload(D,Ae(ne),$n,W)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(_r.upload(D,Ae(ne),$n,W),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Ke.setValue(D,"center",Z.center),Ke.setValue(D,"modelViewMatrix",Z.modelViewMatrix),Ke.setValue(D,"normalMatrix",Z.normalMatrix),Ke.setValue(D,"modelMatrix",Z.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let Tn=it.uniformsGroups;for(let Pn=0,Xc=Tn.length;Pn<Xc;Pn++){let hs=Tn[Pn];Ht.update(hs,Bn),Ht.bind(hs,Bn)}}return Bn}function Zn(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function ls(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,Y,nt){let it=ct.get(C);it.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),ct.get(C.texture).__webglTexture=Y,ct.get(C.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:nt,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Y){let nt=ct.get(C);nt.__webglFramebuffer=Y,nt.__useDefaultFramebuffer=Y===void 0};let Ei=D.createFramebuffer();this.setRenderTarget=function(C,Y=0,nt=0){P=C,w=Y,I=nt;let it=!0,Z=null,Ct=!1,Ot=!1;if(C){let Gt=ct.get(C);if(Gt.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(D.FRAMEBUFFER,null),it=!1;else if(Gt.__webglFramebuffer===void 0)W.setupRenderTarget(C);else if(Gt.__hasExternalTextures)W.rebindTextures(C,ct.get(C.texture).__webglTexture,ct.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Kt=C.depthTexture;if(Gt.__boundDepthTexture!==Kt){if(Kt!==null&&ct.has(Kt)&&(C.width!==Kt.image.width||C.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(C)}}let re=C.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Ot=!0);let ae=ct.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ae[Y])?Z=ae[Y][nt]:Z=ae[Y],Ct=!0):C.samples>0&&W.useMultisampledRTT(C)===!1?Z=ct.get(C).__webglMultisampledFramebuffer:Array.isArray(ae)?Z=ae[nt]:Z=ae,A.copy(C.viewport),U.copy(C.scissor),N=C.scissorTest}else A.copy(Tt).multiplyScalar(V).floor(),U.copy(Vt).multiplyScalar(V).floor(),N=ee;if(nt!==0&&(Z=Ei),$.bindFramebuffer(D.FRAMEBUFFER,Z)&&it&&$.drawBuffers(C,Z),$.viewport(A),$.scissor(U),$.setScissorTest(N),Ct){let Gt=ct.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Gt.__webglTexture,nt)}else if(Ot){let Gt=Y;for(let re=0;re<C.textures.length;re++){let ae=ct.get(C.textures[re]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+re,ae.__webglTexture,nt,Gt)}}else if(C!==null&&nt!==0){let Gt=ct.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Gt.__webglTexture,nt)}T=-1},this.readRenderTargetPixels=function(C,Y,nt,it,Z,Ct,Ot,qt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=ct.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ot!==void 0&&(Gt=Gt[Ot]),Gt){$.bindFramebuffer(D.FRAMEBUFFER,Gt);try{let re=C.textures[qt],ae=re.format,Kt=re.type;if(!q.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!q.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-it&&nt>=0&&nt<=C.height-Z&&(C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+qt),D.readPixels(Y,nt,it,Z,Pt.convert(ae),Pt.convert(Kt),Ct))}finally{let re=P!==null?ct.get(P).__webglFramebuffer:null;$.bindFramebuffer(D.FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(C,Y,nt,it,Z,Ct,Ot,qt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=ct.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ot!==void 0&&(Gt=Gt[Ot]),Gt)if(Y>=0&&Y<=C.width-it&&nt>=0&&nt<=C.height-Z){$.bindFramebuffer(D.FRAMEBUFFER,Gt);let re=C.textures[qt],ae=re.format,Kt=re.type;if(!q.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!q.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,xe),D.bufferData(D.PIXEL_PACK_BUFFER,Ct.byteLength,D.STREAM_READ),C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+qt),D.readPixels(Y,nt,it,Z,Pt.convert(ae),Pt.convert(Kt),0);let Be=P!==null?ct.get(P).__webglFramebuffer:null;$.bindFramebuffer(D.FRAMEBUFFER,Be);let tn=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Gu(D,tn,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,xe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Ct),D.deleteBuffer(xe),D.deleteSync(tn),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Y=null,nt=0){let it=Math.pow(2,-nt),Z=Math.floor(C.image.width*it),Ct=Math.floor(C.image.height*it),Ot=Y!==null?Y.x:0,qt=Y!==null?Y.y:0;W.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,nt,0,0,Ot,qt,Z,Ct),$.unbindTexture()};let gi=D.createFramebuffer(),ri=D.createFramebuffer();this.copyTextureToTexture=function(C,Y,nt=null,it=null,Z=0,Ct=null){Ct===null&&(Z!==0?(tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ct=Z,Z=0):Ct=0);let Ot,qt,Gt,re,ae,Kt,xe,Be,tn,qe=C.isCompressedTexture?C.mipmaps[Ct]:C.image;if(nt!==null)Ot=nt.max.x-nt.min.x,qt=nt.max.y-nt.min.y,Gt=nt.isBox3?nt.max.z-nt.min.z:1,re=nt.min.x,ae=nt.min.y,Kt=nt.isBox3?nt.min.z:0;else{let Jn=Math.pow(2,-Z);Ot=Math.floor(qe.width*Jn),qt=Math.floor(qe.height*Jn),C.isDataArrayTexture?Gt=qe.depth:C.isData3DTexture?Gt=Math.floor(qe.depth*Jn):Gt=1,re=0,ae=0,Kt=0}it!==null?(xe=it.x,Be=it.y,tn=it.z):(xe=0,Be=0,tn=0);let ke=Pt.convert(Y.format),ne=Pt.convert(Y.type),Je;Y.isData3DTexture?(W.setTexture3D(Y,0),Je=D.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(W.setTexture2DArray(Y,0),Je=D.TEXTURE_2D_ARRAY):(W.setTexture2D(Y,0),Je=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,Y.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,Y.unpackAlignment);let we=D.getParameter(D.UNPACK_ROW_LENGTH),Bn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Us=D.getParameter(D.UNPACK_SKIP_PIXELS),zn=D.getParameter(D.UNPACK_SKIP_ROWS),Ar=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,qe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,qe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,re),D.pixelStorei(D.UNPACK_SKIP_ROWS,ae),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Kt);let Ke=C.isDataArrayTexture||C.isData3DTexture,$n=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isDepthTexture){let Jn=ct.get(C),Tn=ct.get(Y),Pn=ct.get(Jn.__renderTarget),Xc=ct.get(Tn.__renderTarget);$.bindFramebuffer(D.READ_FRAMEBUFFER,Pn.__webglFramebuffer),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,Xc.__webglFramebuffer);for(let hs=0;hs<Gt;hs++)Ke&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ct.get(C).__webglTexture,Z,Kt+hs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ct.get(Y).__webglTexture,Ct,tn+hs)),D.blitFramebuffer(re,ae,Ot,qt,xe,Be,Ot,qt,D.DEPTH_BUFFER_BIT,D.NEAREST);$.bindFramebuffer(D.READ_FRAMEBUFFER,null),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Z!==0||C.isRenderTargetTexture||ct.has(C)){let Jn=ct.get(C),Tn=ct.get(Y);$.bindFramebuffer(D.READ_FRAMEBUFFER,gi),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,ri);for(let Pn=0;Pn<Gt;Pn++)Ke?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Jn.__webglTexture,Z,Kt+Pn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Jn.__webglTexture,Z),$n?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tn.__webglTexture,Ct,tn+Pn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Tn.__webglTexture,Ct),Z!==0?D.blitFramebuffer(re,ae,Ot,qt,xe,Be,Ot,qt,D.COLOR_BUFFER_BIT,D.NEAREST):$n?D.copyTexSubImage3D(Je,Ct,xe,Be,tn+Pn,re,ae,Ot,qt):D.copyTexSubImage2D(Je,Ct,xe,Be,re,ae,Ot,qt);$.bindFramebuffer(D.READ_FRAMEBUFFER,null),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else $n?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(Je,Ct,xe,Be,tn,Ot,qt,Gt,ke,ne,qe.data):Y.isCompressedArrayTexture?D.compressedTexSubImage3D(Je,Ct,xe,Be,tn,Ot,qt,Gt,ke,qe.data):D.texSubImage3D(Je,Ct,xe,Be,tn,Ot,qt,Gt,ke,ne,qe):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Ct,xe,Be,Ot,qt,ke,ne,qe.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Ct,xe,Be,qe.width,qe.height,ke,qe.data):D.texSubImage2D(D.TEXTURE_2D,Ct,xe,Be,Ot,qt,ke,ne,qe);D.pixelStorei(D.UNPACK_ROW_LENGTH,we),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Bn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Us),D.pixelStorei(D.UNPACK_SKIP_ROWS,zn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ar),Ct===0&&Y.generateMipmaps&&D.generateMipmap(Je),$.unbindTexture()},this.initRenderTarget=function(C){ct.get(C).__webglFramebuffer===void 0&&W.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?W.setTextureCube(C,0):C.isData3DTexture?W.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?W.setTexture2DArray(C,0):W.setTexture2D(C,0),$.unbindTexture()},this.resetState=function(){w=0,I=0,P=null,$.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var Fc=class extends Ln{constructor(){super();let t=new Fe;t.deleteAttribute("uv");let e=new ce({side:cn}),n=new ce,s=new Mn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Zt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Rn(t,n,6),a=new Qe;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Zt(t,vr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Zt(t,vr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Zt(t,vr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Zt(t,vr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new Zt(t,vr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Zt(t,vr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function vr(i){return new fo({color:0,emissive:16777215,emissiveIntensity:i})}var Ef=/^Apple/.test(navigator.vendor||""),O1=1.1,B1=.7,pi=null,Af=null,Oc=0,wo=0;function z1(){let i=new Fc;return Ef&&i.traverse(t=>{let e=t.material;e&&(t.material=new Ge({side:e.side,color:new Yt().setScalar(e.emissive?.r?e.emissiveIntensity:e.side===cn?O1:B1)}))}),i}function Cf(){if(pi)return pi;pi=new Uc({antialias:!0,alpha:!0,powerPreference:"low-power"}),pi.setPixelRatio(1),pi.shadowMap.enabled=!0,pi.shadowMap.type=_o,pi.toneMapping=Xa,pi.setScissorTest(!0),pi.debug.checkShaderErrors=!1;let i=new yr(pi);return Af=i.fromScene(z1(),.04).texture,i.dispose(),pi}var Tf=null;function wf(i){if(!Ef)return i;Tf??=(()=>{let e=new sr(new Uint8Array([255,255,255,255]),1,1);return e.needsUpdate=!0,e})();let t=[];return i.traverse(e=>e.isPointLight&&t.push(e)),i.userData.lamparas||t.forEach(e=>e.removeFromParent()),i.traverse(e=>[e.material].flat().forEach(n=>{!n?.isMeshStandardMaterial||n.userData.leve||(n.userData.leve=!0,n.roughness=Math.max(.12,n.roughness*(1-.45*(n.clearcoat||0))),n.isMeshPhysicalMaterial&&(n.clearcoat=n.sheen=n.iridescence=0,n.defines={STANDARD:""}),n.userData.relieve||(n.bumpMap=null),n.map??=Tf,n.transparent&&(n.forceSinglePass=!0),n.needsUpdate=!0)})),i}function G1(i){let t=0;for(i.traverse(e=>{e.isDirectionalLight&&t++});t<2;t++)i.add(new Sn("#fff",0));for(let e=0,n=(i.traverse(s=>{s.isPointLight&&e++}),e);n<(i.userData.lamparas||0);n++)i.add(new Mn("#fff",0));i.fog??=new Vn("#fff",1e4,2e4)}var ns=()=>(Cf(),Af);function is(i=1.08,t=1.25,e=2){let n=Cf(),s=document.createElement("canvas"),r=s.getContext("2d"),o=0,a=0,c=!1,l=!1,h,u=new Promise(f=>h=f);return{domElement:s,lista:u,preparar:(f,d,y)=>n.compileAsync(wf(f),d,y).catch(()=>{}),initTexture:f=>n.initTexture(f),setSize(f,d){let y=Math.min(Math.max(devicePixelRatio||1,t),e);o=Math.round(f*y),a=Math.round(d*y),s.width=o,s.height=a},render(f,d){if(!l){c||(c=!0,G1(f),wf(f),n.compileAsync(f,d).catch(()=>{}).then(()=>{l=!0,h()}));return}o&&((o>Oc||a>wo)&&(Oc=Math.max(Oc,o),wo=Math.max(wo,a),n.setSize(Oc,wo,!1)),n.toneMappingExposure=i,n.setViewport(0,0,o,a),n.setScissor(0,0,o,a),n.render(f,d),r.clearRect(0,0,o,a),r.drawImage(n.domElement,0,wo-a,o,a,0,0,o,a))}}}function ss(i,{quieta:t=!1,expo:e,env:n=.5,sol:s=[-4,6.5,5],fuerza:r=2.5,camY:o=2.4,dur:a=3,vista:c},l){let h=is(e),u=h.domElement;u.setAttribute("aria-hidden","true"),i.prepend(u);let f=new Ln,d=new Ze(24,1,.1,90);f.environment=ns(),f.environmentIntensity=n;let y=new Sn("#fff1d8",r);y.position.set(...s),y.castShadow=!0,y.shadow.mapSize.set(2048,2048),y.shadow.radius=5,y.shadow.normalBias=.02,Object.assign(y.shadow.camera,{left:-5,right:5,top:5,bottom:-3,near:.5,far:20}),f.add(y);let{pose:_,cosas:m={}}=l(f),p=0,x=!0,M=!0,v=0,E=0,w=0,I=0,P=0,T=-1,S=[],A={ly:1},U=new L,N=()=>{p||(p=requestAnimationFrame(z))};function k(K){let V=T>=0?(K-T)/a:-1;V>=1&&(T=-1,V=-1),_(K,V),d.position.set(I*.5,o-P*.15,12),d.lookAt(0,A.ly,0),h.render(f,d);let xt=i.clientWidth,_t=i.clientHeight;for(let{id:Tt,el:Vt}of S){let ee=m[Tt];ee&&(U.set(...ee.a),ee.o.localToWorld(U).project(d),Vt.style.transform=`translate(${(U.x+1)/2*xt}px,${(1-U.y)/2*_t}px) translate(-50%,-50%)`)}}function z(K){if(p=0,!!x){if(K-v<30&&!M){N();return}v=K,M=!1,I+=(E-I)*.1,P+=(w-P)*.1,k(t?0:K/1e3),t||N()}}function X(){let K=i.clientWidth,V=i.clientHeight;!K||!V||(h.setSize(K,V),d.aspect=K/V,A=c(K/V,K),d.fov=2*Math.atan(A.alto/24)*180/Math.PI,d.setViewOffset(K,V,(.5-A.fx)*K+A.cx*V/A.alto,(.5-A.fy)*V,K,V),d.updateProjectionMatrix(),M=!0,N())}return new ResizeObserver(X).observe(i),X(),h.render(f,d),h.lista.then(()=>{M=!0,N()}),new IntersectionObserver(([K])=>{x=K.isIntersecting,x&&(M=!0,N())}).observe(i),{canvas:u,lista:h.lista,seguir(K){S=K,M=!0,N()},mouse(K,V){E=K,w=V,M=!0,N()},saltar(){T<0&&!t&&(T=performance.now()/1e3)},foto(){return k(0),u.toDataURL("image/webp",.84)}}}function rs(i,t,e,n,s=5,r=1){let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),c=a.createRadialGradient(32,32,0,32,32,32);c.addColorStop(0,"rgba(255,255,255,.75)"),c.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=c,a.fillRect(0,0,64,64);let l=new Hn(o),h=[];for(let u=0;u<s;u++){let f=new Un(new Cn({map:l,transparent:!0,depthWrite:!1,fog:!1}));i.add(f),h.push(f)}return u=>h.forEach((f,d)=>{let y=(u*.28+d/s)%1;f.position.set(t+Math.sin(y*5+d)*.06*r,e+y*.75*r,n),f.scale.setScalar((.14+y*.34)*r),f.material.opacity=Math.sin(y*Math.PI)*.5})}var Eo=new L;function ti(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Eo.copy(t),Eo[n]=0,Eo.normalize();let l=.5*o/(o+a),h=1-Eo.angleTo(i)/c;return Math.sign(Eo[e])===1?h*l:a/(o+a)+l+l*(1-h)}var os=class i extends Fe{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new L,l=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,y=u.length/6,_=new L,m=.5/o;for(let p=0,x=0;p<u.length;p+=3,x+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/y)){case 0:_.set(1,0,0),d[x+0]=ti(_,l,"z","y",r,n),d[x+1]=1-ti(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),d[x+0]=1-ti(_,l,"z","y",r,n),d[x+1]=1-ti(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),d[x+0]=1-ti(_,l,"x","z",r,t),d[x+1]=ti(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[x+0]=1-ti(_,l,"x","z",r,t),d[x+1]=1-ti(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[x+0]=1-ti(_,l,"x","y",r,t),d[x+1]=1-ti(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),d[x+0]=ti(_,l,"x","y",r,t),d[x+1]=1-ti(_,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var k1=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},he=(i,t,e,n)=>{let[s,r]=k1(i,t);e(r,i,t);let o=new Hn(s);return o.colorSpace=on,o.anisotropy=8,n&&(o.magFilter=yn),o},B=(i,t=.45,e={})=>new te({color:i,roughness:t,...e}),He=(i,t=.35)=>B(i,t,{clearcoat:.45,clearcoatRoughness:.3}),Ao=()=>B("#17171a",.42,{clearcoat:.3,clearcoatRoughness:.4});function Oe(i,t=.3){let e=he(8,512,(n,s,r)=>{for(let o=0;o<r;o++){let a=120+Math.random()*60|0;n.fillStyle=`rgb(${a},${a},${a})`,n.fillRect(0,o,s,1)}});return e.colorSpace=qn,e.wrapS=e.wrapT=$e,new te({color:i,metalness:.58,roughness:t,bumpMap:e,bumpScale:.2,envMapIntensity:2.6})}var et=()=>new fn;function g(i,t,e,n=0,s=0,r=0,o=0,a=0,c=0){let l=new Zt(t,e);return l.position.set(n,s,r),l.rotation.set(o,a,c),l.castShadow=l.receiveShadow=!0,i.add(l),l}var Bt=(i,t=72)=>new vs((i[0][1]>i.at(-1)[1]?[...i].reverse():i).map(e=>new yt(...e)),t),pt=(i,t,e,n=48)=>new vn(i,t,e,n),rt=(i,t,e,n=.03,s=5)=>new os(i,t,e,s,Math.min(n,i/2-.001,t/2-.001,e/2-.001)),ie=(i,t,e=60)=>new uo(new Bi(i.map(n=>new L(...n)),!1,"centripetal"),e,t,14);function dn(i,t,e){let n=new Re,s=i/2,r=t/2;return n.moveTo(-s+e,-r),n.lineTo(s-e,-r),n.quadraticCurveTo(s,-r,s,-r+e),n.lineTo(s,r-e),n.quadraticCurveTo(s,r,s-e,r),n.lineTo(-s+e,r),n.quadraticCurveTo(-s,r,-s,r-e),n.lineTo(-s,-r+e),n.quadraticCurveTo(-s,-r,-s+e,-r),n}var de=(i,t,e=.015)=>{let n=new ho(i,{depth:t-2*e,bevelEnabled:!0,bevelThickness:e,bevelSize:e,bevelSegments:4,curveSegments:40});return n.translate(0,0,-(t-2*e)/2),n},Rf=(i,t)=>new Ee(i,t),dh=(i,t={})=>new te({map:i,roughness:.4,...t});function V1(){let i=et(),t=Oe("#c9c9cc",.28),e=B("#b79be0",.5,{clearcoat:.15,clearcoatRoughness:.6}),n=He("#6d7286",.5);g(i,Bt([[0,-.6],[.29,-.6],[.305,-.585],[.31,-.48]]),t),g(i,Bt([[.316,-.485],[.318,-.47],[.33,-.2],[.35,.1],[.375,.3],[.378,.315],[.372,.32]]),e),g(i,Bt([[.37,.31],[.392,.45],[.4,.505],[.39,.515],[.375,.5],[.36,.42]]),t),g(i,Bt([[0,.55],[.33,.55],[.4,.545],[.412,.53],[.41,.505],[.37,.5]]),B("#dfe3f2",.12,{transparent:!0,opacity:.72,clearcoat:1})),g(i,rt(.2,.035,.12,.015),B("#cfd5ea",.2,{clearcoat:1}),-.08,.567,.1);let s=g(i,ie([[.36,.43,0],[.5,.46,0],[.63,.42,0],[.665,.28,0],[.65,0,0],[.585,-.14,0],[.44,-.2,0],[.33,-.22,0]],.042),n);return s.scale.z=1.5,i.position.x=-.12,i}function H1(){let i=et(),t=Ao(),e=Oe("#c4c6ca",.3),n=he(512,420,(s,r,o)=>{s.fillStyle="#eceef0",s.fillRect(0,0,r,o),s.fillStyle="#2c2d31",s.font="700 74px Outfit, Arial",s.fillText("HD",62,300),s.font="600 38px Outfit, Arial",s.fillText("1080P",62,346)});g(i,rt(.92,.72,.4,.06),B("#e6e8ea",.35,{clearcoat:.6}),0,.16,0),g(i,Rf(.86,.66),dh(n),0,.16,.2015),g(i,rt(1.02,.82,.44,.09),new te({color:"#f4f9ff",roughness:.05,transparent:!0,opacity:.2,clearcoat:1,envMapIntensity:1.6,depthWrite:!1}),0,.16,0).castShadow=!1,g(i,rt(.52,.54,.14,.05),t,.2,.22,.25);for(let[s,r,o]of[[.225,.325,e],[.2,.335,t],[.165,.345,t]])g(i,new Jt(s,.018,14,64),o,.2,.22,r);g(i,pt(.21,.21,.03),B("#0c0c10",.3),.2,.22,.315,Math.PI/2),g(i,new De(.17,40,24,0,Math.PI*2,0,.75),B("#0a1030",.04,{clearcoat:1,envMapIntensity:2.2,iridescence:.8,iridescenceIOR:1.6}),.2,.22,.22,Math.PI/2);for(let[s,r]of[[-.22,.23],[.22,.23],[-.22,-.23],[.22,-.23]])g(i,pt(.018,.018,.02,16),e,.2+s,.22+r,.325,Math.PI/2);g(i,pt(.075,.075,.05),e,-.25,.27,.215,Math.PI/2),g(i,pt(.05,.05,.02),e,-.25,.27,.25,Math.PI/2),g(i,rt(.5,.08,.2,.025),t,.08,.6,0),g(i,pt(.06,.06,.05),e,-.3,.6,0);for(let s of[.26,.05])g(i,pt(.045,.045,.1),e,-.555,s,0,0,0,Math.PI/2);for(let s of[-.12,-.04,.04,.12])g(i,rt(.045,.24,.16,.02),t,s,-.36,0);return g(i,pt(.05,.05,.3),t,.28,-.38,0,0,0,Math.PI/2),g(i,pt(.09,.06,.16,10),t,.44,-.38,0,0,0,-Math.PI/2),g(i,rt(.46,.09,.34,.03),t,0,-.5,0),i}var fh=null;function W1(){if(fh)return fh;let i=(1+Math.sqrt(5))/2,t=[],e=[];for(let a of[-1,1])for(let c of[-i,i])t.push([0,a,c],[a,c,0],[c,0,a]);let n=a=>{let c=Math.hypot(...a);return a.map(l=>l/c)},s=(a,c)=>Math.hypot(a[0]-c[0],a[1]-c[1],a[2]-c[2]);t.forEach(a=>e.push([...n(a),2.327,1]));for(let a=0;a<12;a++)for(let c=a+1;c<12;c++)for(let l=c+1;l<12;l++)[[a,c],[c,l],[a,l]].every(([h,u])=>Math.abs(s(t[h],t[u])-2)<.01)&&e.push([...n([0,1,2].map(h=>t[a][h]+t[c][h]+t[l][h])),2.267,0]);let r=768,o=384;return fh=he(r,o,a=>{let c=a.createImageData(r,o);for(let l=0;l<o;l++){let h=(l+.5)/o*Math.PI,u=Math.sin(h),f=Math.cos(h);for(let d=0;d<r;d++){let y=d/r*2*Math.PI,_=-Math.cos(y)*u,m=Math.sin(y)*u,p=-9,x=-9,M=0;for(let w of e){let I=(_*w[0]+f*w[1]+m*w[2])/w[3];I>p?(x=p,p=I,M=w[4]):I>x&&(x=I)}let v=p-x<.0045?120:M?22:246,E=(l*r+d)*4;c.data[E]=c.data[E+1]=v,c.data[E+2]=v+3,c.data[E+3]=255}}a.putImageData(c,0,0)})}function X1(){let i=et(),t=Ao(),e=new te({map:W1(),roughness:.5,clearcoat:.2}),n=Oe("#d5d7dc",.25);g(i,new De(.33,56,32,0,Math.PI*2,0,Math.PI*.56),e,0,.1,0).scale.y=.82,g(i,new De(.33,56,32,0,Math.PI*2,Math.PI*.44,Math.PI*.56),e,0,-.33,0).scale.y=.82;let s=he(1024,220,(o,a,c)=>{for(let l=0;l<16;l++)o.fillStyle=l%2?"#3fae2f":"#58c93f",o.fillRect(l*a/16,0,a/16,c);o.strokeStyle="#f2fff0",o.lineWidth=5;for(let l=0;l<4;l++){let h=l*a/4;o.strokeRect(h+14,22,a/4-28,c-44),o.beginPath(),o.moveTo(h+a/8,22),o.lineTo(h+a/8,c-22),o.stroke(),o.beginPath(),o.arc(h+a/8,c/2,32,0,7),o.stroke(),o.strokeRect(h+14,70,32,80),o.strokeRect(h+a/4-46,70,32,80)}});g(i,pt(.285,.285,.27,64),dh(s,{clearcoat:.7}),0,-.115,0);for(let o of[.035,-.265])g(i,new Jt(.285,.028,14,64),t,0,o,0,Math.PI/2);g(i,pt(.19,.22,.08),t,0,.37,0),g(i,Bt([[0,.56],[.15,.56],[.19,.545],[.205,.52],[.205,.4],[.19,.385]]),t);for(let o=0;o<26;o++){let a=o/26*Math.PI*2;g(i,rt(.018,.1,.018,.006,2),t,Math.cos(a)*.205,.46,Math.sin(a)*.205)}g(i,rt(.1,.12,.1,.03),t,-.02,.6,0),g(i,rt(.09,.22,.07,.03),t,-.05,.68,0,0,0,.5),g(i,new Jt(.05,.014,10,30),t,.235,.44,.02);let r=g(i,new Jt(.085,.013,10,40),n,.3,.28,.08,0,.4,.2);return r.scale.y=1.7,i.position.y=-.04,i}function q1(){let i=et(),t=B("#101013",.35,{clearcoat:.5}),e={x1:"#e23b33",x0:"#ff8a1e",y1:"#fbfbfb",y0:"#ffd21f",z1:"#1c7fe0",z0:"#1fa84c"},n={},s=.3,r=rt(s-.008,s-.008,s-.008,.03,4),o=de(dn(.245,.245,.04),.012,.004);for(let c in e)n[c]=He(e[c],.28);let a=[et(),et(),et()];a.forEach(c=>i.add(c));for(let c=-1;c<2;c++)for(let l=-1;l<2;l++)for(let h=-1;h<2;h++){let u=a[c+1];g(u,r,t,l*s,c*s,h*s);let f=s*1.5-.002;l&&g(u,o,n[l>0?"x1":"x0"],l*f,c*s,h*s,0,Math.PI/2),c&&g(u,o,n[c>0?"y1":"y0"],l*s,c*f,h*s,Math.PI/2),h&&g(u,o,n[h>0?"z1":"z0"],l*s,c*s,h*f)}return a[2].rotation.y=-.5,i.scale.setScalar(.98),i}function Y1(){let i=et(),t=He("#1767ea",.3),e=Ao();g(i,de(dn(.78,1.16,.07),.2,.025),t);let n=he(96,72,r=>{let o=(a,...c)=>{r.fillStyle=a,r.fillRect(...c)};o("#5ba0f7",0,0,96,72);for(let[a,c]of[[12,16],[58,11],[78,20]])o("#fff",a,c,13,4),o("#fff",a+3,c-3,7,3);o("#2f9e44",4,50,20,10),o("#2f9e44",8,46,12,4),o("#c8641d",0,60,96,12);for(let a=0;a<96;a+=8)o("#7a3510",a,60,1,12),o("#f0a35c",a+1,60,7,1);o("#7a3510",0,66,96,1);for(let a=0;a<4;a++)o(a===2?"#ffc93c":"#c8641d",34+a*7,34,6,6),o("#7a3510",34+a*7,39,6,1);o("#28b04a",72,44,14,16),o("#5fe07a",74,44,3,16),o("#28b04a",70,42,18,5),o("#5fe07a",72,42,3,5),o("#8a5cf6",44,52,6,5),o("#ffd9b0",45,48,5,4),o("#8a5cf6",44,46,7,2),o("#3b2a6b",44,57,2,3),o("#3b2a6b",48,57,2,3),o("#fff",4,4,14,2),o("#fff",40,4,10,2),o("#fff",76,4,12,2)},!0);g(i,de(dn(.66,.52,.05),.02,.006),B("#0b0b0f",.1,{clearcoat:1}),0,.27,.104),g(i,Rf(.58,.435),new Ge({map:n,toneMapped:!1}),0,.27,.1155).castShadow=!1;let s=He("#f4f6ff",.4);g(i,de(dn(.7,.1,.05),.012,.004),s,0,-.41,.102,0,0,.16),g(i,rt(.24,.08,.06,.015),e,-.2,-.14,.115),g(i,rt(.08,.24,.06,.015),e,-.2,-.14,.115);for(let[r,o]of[[.2,-.04],[.2,-.24],[.1,-.14],[.3,-.14]])g(i,new ve(.046,.015,8,24),e,r,o,.11,Math.PI/2);for(let r of[-.1,.06])g(i,new ve(.018,.06,6,14),e,r,-.32,.105,0,0,Math.PI/2+.5);for(let r=0;r<5;r++)g(i,new ve(.008,.09,4,10),e,.19+r*.035,-.47,.108,0,0,-.25);return i}function Z1(){let i=et(),t=Oe("#f0bd55",.34),e=new Ge({color:"#ffe9b0",toneMapped:!1});g(i,Bt([[0,-.6],[.35,-.6],[.365,-.585],[.365,-.22],[.35,-.14],[.3,-.08],[.22,-.05],[.13,-.045]]),t),g(i,pt(.36,.36,.03),Ao(),0,-.605,0),g(i,pt(.12,.12,.16),e,0,.01,0).castShadow=!1;let n=[];for(let r=0;r<=26;r++){let o=r/26*Math.PI/2;n.push([Math.cos(o)*.52,.06+Math.sin(o)*.5])}n[26][0]=0,g(i,Bt([[.49,.06],[.51,.05],...n]),t),g(i,new an(.5,48),new Ge({color:"#ffdf94",side:le,toneMapped:!1}),0,.065,0,Math.PI/2).castShadow=!1;let s=new Mn("#ffc55c",1.1,1.5,1.8);return s.position.set(0,.02,.3),i.add(s),i}function $1(){return he(512,320,(i,t,e)=>{i.fillStyle="#b5652a",i.fillRect(0,0,t,e);for(let n=0;n<150;n++){let s=Math.random()*e,r=Math.random()*7;i.strokeStyle=Math.random()>.5?`rgba(92,42,12,${.1+Math.random()*.25})`:`rgba(232,160,95,${.08+Math.random()*.2})`,i.lineWidth=.8+Math.random()*2.4,i.beginPath();for(let o=0;o<=t;o+=16)i.lineTo(o,s+Math.sin(o/90+r)*6);i.stroke()}})}function J1(){let i=et(),t=$1();t.wrapS=t.wrapT=$e,t.repeat.set(.85,1.3),t.offset.set(.5,.5);let e=new te({map:t,roughness:.38,clearcoat:.5,clearcoatRoughness:.25}),n=Ao(),s=Oe("#e2e2e4",.22);g(i,de(dn(1.2,.78,.13),.42,.03),e);let r=he(512,512,a=>{a.fillStyle="#141416",a.fillRect(0,0,512,512);for(let c=92;c<250;c+=5)a.strokeStyle=c%3?"#2b2b30":"#0a0a0b",a.lineWidth=2,a.beginPath(),a.arc(256,256,c,0,7),a.stroke();a.fillStyle="rgba(255,255,255,.10)";for(let c of[.4,3.54])a.beginPath(),a.moveTo(256,256),a.arc(256,256,248,c,c+.42),a.fill();a.fillStyle="#e02a3f",a.beginPath(),a.arc(256,256,80,0,7),a.fill(),a.fillStyle="#fff",a.beginPath(),a.arc(256,256,12,0,7),a.fill()}),o=g(i,pt(.31,.31,.03,72),[n,dh(r,{roughness:.3,clearcoat:.6}),n],-.16,0,.222,Math.PI/2);o.rotation.y=0,g(i,new Jt(.315,.012,10,72),s,-.16,0,.225),g(i,pt(.06,.06,.05),s,-.47,.24,.23,Math.PI/2),g(i,ie([[-.47,.24,.27],[-.43,.08,.275],[-.36,-.08,.275],[-.31,-.14,.265]],.014),s),g(i,rt(.06,.1,.03,.01),s,-.3,-.16,.26,0,0,.6);for(let a=0;a<4;a++)g(i,pt(.036,.036,.04,28),s,.25,.19-a*.115,.225,Math.PI/2);g(i,de(dn(.13,.54,.03),.02,.005),n,.44,.02,.215);for(let a of[.415,.465])g(i,rt(.012,.4,.01,.004,2),B("#3b6ff0",.3),a,.02,.228);g(i,rt(.15,.05,.05,.015),s,.44,.05,.235),g(i,rt(.5,.02,.16,.01),n,0,.39,0);for(let a of[-.42,.42])for(let c of[-.12,.12])g(i,pt(.05,.045,.07),n,a,-.42,c);return i}function K1(){let i=et(),t=B("#f2a99c",.52,{clearcoat:.12}),e=B("#ea9a8d",.5),n=84,s=Bt([[0,-.6],[.23,-.6],[.25,-.58],[.262,-.5],[.275,-.36],[.29,-.2],[.3,-.12],[.312,-.1],[.318,-.06],[.33,.18],[.34,.34],[.33,.35]],n),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getY(o);if(a<-.15&&a>-.56){let c=Math.atan2(r.getZ(o),r.getX(o)),l=1-.035*(Math.cos(c*14)>.1?1:0);r.setX(o,r.getX(o)*l),r.setZ(o,r.getZ(o)*l)}}return s.computeVertexNormals(),g(i,s,t),g(i,Bt([[.335,.35],[.36,.36],[.362,.44],[.35,.46],[.33,.47],[.32,.52],[.3,.535],[0,.535]]),e),g(i,rt(.2,.07,.16,.025),t,0,.56,.2),g(i,rt(.24,.05,.3,.02),e,0,.55,.05),g(i,ie([[.33,.42,0],[.42,.44,0],[.45,.36,0],[.45,.26,0]],.022),t),g(i,rt(.12,.13,.04,.02),e,.45,.22,0),g(i,ie([[.42,.18,0],[.4,-.1,0],[.41,-.34,0],[.45,-.4,0],[.49,-.34,0],[.5,-.1,0],[.48,.18,0]],.024),t).scale.z=1.9,i.position.x=-.06,i}function j1(){let i=et(),t=B("#1e7f5c",.5,{clearcoat:.25,clearcoatRoughness:.5}),e=Oe("#cfd0d3",.25);g(i,Bt([[0,-.64],[.2,-.64],[.215,-.625],[.215,.2],[.205,.235],[.18,.25]]),t),g(i,pt(.178,.178,.05),e,0,.27,0);for(let n of[.262,.285])g(i,new Jt(.178,.01,8,56),e,0,n,0,Math.PI/2);return g(i,Bt([[.17,.3],[.2,.305],[.2,.44],[.19,.455],[0,.455]]),e),g(i,ie([[.02,.44,0],[.03,.62,0],[.05,.7,0],[.14,.83,0]],.024),e),i.position.y=-.08,i}function Q1(){let i=et(),t=B("#1b1b1f",.55,{clearcoat:.2}),e=He("#c9ccd3",.4),n=B("#c9955c",.7);function s(r,o){let a=et(),c=new Re;c.moveTo(-.055,-.72),c.quadraticCurveTo(0,-.78,.055,-.72),c.lineTo(.065,-.34),c.bezierCurveTo(.1,-.2,.36,-.12,.36,.2),c.bezierCurveTo(.36,.44,.2,.56,0,.56),c.bezierCurveTo(-.2,.56,-.36,.44,-.36,.2),c.bezierCurveTo(-.36,-.12,-.1,-.2,-.065,-.34),c.closePath(),g(a,de(c,.05,.012),n);let l=de(c,.012,.004);for(let h of[-1,1])g(a,l,t,0,.012,h*.028).scale.set(.96,.965,1);g(a,de(dn(.15,.4,.07),.012,.004),e,0,-.53,.034),g(a,de(dn(.18,.44,.085),.01,.003),e,.03,.31,.037,0,0,-.12),a.position.z=r,a.rotation.z=o,i.add(a)}return s(-.05,.34),s(.05,-.3),g(i,new De(.11,36,24),B("#ff6a1f",.55),.02,-.42,.12),i.scale.setScalar(.92),i.position.y=.06,i}function t_(){let i=et(),t=He("#f6f7f9",.28),e=Oe("#c9cacd",.28),n=B("#0c0c10",.14,{clearcoat:1});g(i,pt(.09,.1,.16),e,0,.56,0);for(let o=0;o<4;o++)g(i,new Jt(.1,.014,8,40),e,0,.5+o*.042,0,Math.PI/2+.06);g(i,pt(.035,.06,.05),e,0,.665,0),g(i,Bt([[.1,.48],[.13,.47],[.16,.42],[.22,.33],[.31,.22],[.335,.12],[.34,.02],[.33,-.02],[0,-.02]]),t),g(i,new Jt(.332,.008,8,64),n,0,-.005,0,Math.PI/2),g(i,new De(.31,56,36),t,0,-.27,0);for(let o of[-1,1])g(i,rt(.07,.4,.26,.03),t,o*.315,-.16,0);let s=g(i,new De(.318,56,24,0,Math.PI*2,0,.82),n,0,-.27,.012,Math.PI/2);s.castShadow=!1,g(i,pt(.075,.075,.03),B("#23232a",.2,{clearcoat:1}),0,-.27,.325,Math.PI/2),g(i,new De(.055,28,18),B("#101a4a",.03,{clearcoat:1,iridescence:.9,envMapIntensity:2}),0,-.27,.33);let r=new ce({color:"#fff3c4",emissive:"#ffe9a0",emissiveIntensity:.7});for(let o=0;o<8;o++){let a=o/8*Math.PI*2+.39;g(i,rt(.042,.042,.02,.008,2),r,Math.cos(a)*.15,-.27+Math.sin(a)*.15,.292,-Math.sin(a)*.45,Math.cos(a)*.45)}return i}function e_(){let i=et(),t=He("#f2521b",.35),e=He("#a4dd5a",.4),n=He("#2490ea",.35),s=new te({color:"#e8f3fb",roughness:.06,transparent:!0,opacity:.34,clearcoat:1,side:le,envMapIntensity:1.6,depthWrite:!1});g(i,Bt([[0,-.55],[.35,-.55],[.37,-.53],[.44,.2]]),s),g(i,new Jt(.36,.012,8,60),B("#d6e8f4",.15),0,-.54,0,Math.PI/2),g(i,Bt([[.27,.25],[.27,.215],[.46,.2],[.485,.21],[.485,.25],[.46,.27],[.27,.25]]),t),g(i,de((()=>{let r=new Re;return r.absellipse(0,.27,.25,.28,0,Math.PI*2),r})(),.035,.012),e,.06,.26,-.24,-.3,0,-.12);for(let r=-2;r<3;r++)g(i,rt(.34,.012,.01,.004,2),B("#c9f08d",.4),.1,.5+r*.07,-.27-r*.0205,-.3,0,-.12);return g(i,ie([[-.45,.18,.1],[-.36,0,.38],[-.05,-.14,.52],[.28,0,.42],[.45,.18,.1]],.009),B("#55565c",.35,{metalness:.8})),g(i,pt(.03,.03,.2),He("#e0263c"),-.06,-.138,.515,0,0,Math.PI/2+.05),g(i,new De(.14,32,18,0,Math.PI*2,Math.PI/2,Math.PI/2),(n.side=le,n),.3,-.42,.44,.3),g(i,ie([[.36,-.42,.4],[.42,-.2,.42],[.48,.06,.4],[.5,.12,.36]],.022),n),i}var In={744:V1,905:H1,212:X1,302:q1,2032:Y1,1705:Z1,2049:J1,1393:K1,1428:j1,207:Q1,806:t_,762:e_};function Pf(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new be,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let y=0;y<d.count;++y)u.push(d.getX(y)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=If(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);let y=If(d);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(y)}}return c}function If(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new nn(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let y=0;y<e;y++){let _=h.getComponent(f,y);a.setComponent(f+u,y,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var zc=(i,t=28)=>new De(i,t,Math.round(t*.7)),ue=Math.PI,n_=(i,t)=>new yt(i,t),Bc=i=>()=>(i=i*16807%2147483647)/2147483647,Nn=(i,t={})=>B(i,.95,{sheen:1,sheenRoughness:.5,sheenColor:new Yt("#ffffff").multiplyScalar(.35),...t}),Qt=i=>He(i,.32),br=()=>B("#1b1a22",.35,{clearcoat:.6}),kt=(i,t,e,n,s,r,o=1,a=1,c=1,l=t<.03?10:t<.07?16:26)=>{let h=g(i,zc(t,l),e,n,s,r);return h.scale.set(o,a,c),h},Fn=(i,t,e=60,n=ue*2)=>new Jt(i,t,t<.02?8:12,Math.min(e,40),n),Sr=(i,t=.5,e=5)=>{let n=[];for(let s=0;s<e*2;s++){let r=s/e*ue+ue/2,o=s%2?i*t:i;n.push(n_(Math.cos(r)*o,Math.sin(r)*o))}return new Re(n)},Uf=i=>{let t=new Re;return t.moveTo(0,-.9*i),t.bezierCurveTo(-1.5*i,.1*i,-.8*i,1.1*i,0,.45*i),t.bezierCurveTo(.8*i,1.1*i,1.5*i,.1*i,0,-.9*i),t},Tr=(i,t,e,n,s=.012)=>{for(let r of[-1,1])kt(i,s,br(),r*t,e,n,1,1.15,.6,12)},as=["#ff4f5e","#ffc42e","#38b6ff","#5ccb5f","#ff7ab8","#a57bf0","#ff8f2e"];function Nf(i,t=1){let e=et(),n=Qt(i);kt(e,.09,n,0,.12,0,1,.92,.9),kt(e,.1,n,0,-.03,0,1,1,.8);for(let r of[-1,1])kt(e,.032,n,r*.07,.195,0),kt(e,.04,n,r*.11,.01,.01,1.5,.8,.8),kt(e,.042,n,r*.06,-.12,.03,1,.8,1.1);kt(e,.036,B("#fff1dc",.5),0,.1,.075,1.1,.8,.7),kt(e,.013,br(),0,.112,.1,1.2,.8,.7,12),Tr(e,.034,.145,.079);let s=g(e,de(Uf(.034),.02,.006),B("#ffd94a",.4),0,-.02,.082);return s.castShadow=!1,e.scale.setScalar(t),e}function i_(){let i=et(),t=B("#fffaf2",.45,{clearcoat:.3}),e=B("#d9a066",.55),n=2.1,s=1;for(let o of[-1,1]){for(let c of[-1,1])g(i,pt(.045,.038,1.32),t,o*n/2,.66,c*s/2),g(i,zc(.062),e,o*n/2,1.36,c*s/2);let a=new Re;a.moveTo(-s/2,0),a.lineTo(s/2,0),a.lineTo(s/2,.72),a.quadraticCurveTo(0,1.02,-s/2,.72),a.lineTo(-s/2,0),g(i,de(a,.05,.015),t,o*n/2,.36,0,0,ue/2),g(i,de(Uf(.085),.07,.01),e,o*n/2,.92,0,0,ue/2)}for(let o of[-1,1]){for(let a of[.36,1.1])g(i,rt(n,.07,.06,.025),a>1?e:t,0,a,o*s/2);for(let a=1;a<13;a++)g(i,pt(.017,.017,.74,12),t,-n/2+a*n/13,.73,o*s/2)}let r=he(256,128,(o,a,c)=>{o.fillStyle="#f7f4ff",o.fillRect(0,0,a,c),o.fillStyle="#c9b8f7";for(let l=0;l<40;l++)o.beginPath(),o.arc(l*53%a,l*31%c,4,0,7),o.fill()});return g(i,rt(n-.1,.2,s-.08,.07),B("#fff",.95,{map:r}),0,.5,0),i}function s_(){let i=et(),t=[],e=["#57c46a","#ff8a70","#57b5ee","#ffd445","#b58cf2"],n=s=>.16*s*s;return i.userData.o=t,g(i,ie([-1,-.5,0,.5,1].map(s=>[s,n(s)+.02,0]),.012,30),B("#ffffff",.5)),e.forEach((s,r)=>{let o=(r-2)*.4,a=Nf(s,.92);a.position.set(o,n(o),.02),i.add(a),t.push(a),r<4&&kt(i,.04,Qt(as[r]),o+.2,n(o+.2)+.02,0)}),i}function Ff(i,t,e,n=14){let s=et(),r=e.map(o=>B(o,.8));for(let o=0;o<n;o++)g(s,new Jt(i,t,14,8,ue/n+.006),r[o%r.length],0,0,0,0,0,o/n*ue);return s}function Of(i,t,e=as[i%7]){let n=et();g(n,pt(.006,.006,.13,6),B("#fff",.6),0,-.065,0),g(n,Fn(.032,.009,24),Qt(as[(i+3)%7]),0,-.15,0);let s=Nf(e,.62);return s.position.y=-.31,n.add(s),n.position.y=t,n}function r_(){let i=et(),t=[],e=he(512,512,(o,a)=>{o.fillStyle="#ffb3d6",o.fillRect(0,0,a,a),["#ff6f91","#ffc75f","#8fd694","#7cc6fe","#b39cf5"].forEach((c,l)=>{o.strokeStyle=c,o.lineWidth=22,o.beginPath(),o.arc(256,330,205-l*22,ue,0),o.stroke()}),o.fillStyle="#fff",o.beginPath(),o.ellipse(256,310,96,84,0,0,7),o.fill(),o.beginPath(),o.ellipse(256,372,62,44,0,0,7),o.fill(),o.fillStyle="#ffd34d",o.beginPath(),o.moveTo(236,232),o.lineTo(276,232),o.lineTo(256,150),o.fill(),o.fillStyle="#b77df0";for(let c of[178,200,330])o.beginPath(),o.arc(c,262,34,0,7),o.fill();o.fillStyle="#33223f";for(let c of[216,296])o.beginPath(),o.arc(c,312,11,0,7),o.fill();o.fillStyle="#ff9cc3";for(let c of[196,316])o.beginPath(),o.arc(c,344,13,0,7),o.fill();o.fillStyle="#ffe14d";for(let[c,l]of[[70,440],[440,440],[60,90],[450,80]]){o.save(),o.translate(c,l),o.beginPath();for(let h=0;h<10;h++){let u=h/5*ue,f=h%2?14:32;o.lineTo(Math.sin(u)*f,-Math.cos(u)*f)}o.fill(),o.restore()}}),n=g(i,de(dn(1.35,1.05,.34),.05,.02),B("#ff5fa5",.8),0,.03,.1,-ue/2),s=g(i,new Ee(1.22,.94),B("#fff",.85,{map:e}),0,.061,.1,-ue/2);s.castShadow=!1;let r=Ff(.62,.05,["#ff4f9d","#ffffff"]);r.position.set(0,.12,.12),r.scale.y=1.45,i.add(r);for(let o of[-1,1])g(i,rt(.17,.16,.3,.05),Qt("#ff4f9d"),o*.64,.08,.12);for(let o=0;o<5;o++){let a=(o-2)*.22,c=Of(o,.12+1.45*Math.sqrt(.384-a*a)-.04);c.position.x=a,c.position.z=.12,i.add(c),t.push(c)}g(i,rt(.95,.34,.12,.06),Qt("#ff8cc0"),0,.24,-.45),["#ff5a5a","#ffb52e","#ffe14d","#5ccb5f","#46a8f5"].forEach((o,a)=>g(i,rt(.13,.24,.06,.025),Qt(o),(a-2)*.155,.22,-.38));for(let[o,a]of[[-.25,.13],[0,.17],[.25,.13]])kt(i,a,Qt("#ff4f9d"),o,.42,-.45,1.25,.7,.5);return i.userData.cu=t,i}function o_(){let i=et(),t=[],e=he(512,512,(s,r)=>{s.fillStyle="#f6e6bd",s.fillRect(0,0,r,r),s.fillStyle="#8fcf74";for(let[o,a,c]of[[150,170,80],[250,130,95],[360,170,80],[400,260,60],[110,260,60]])s.beginPath(),s.arc(o,a,c,0,7),s.fill();s.fillStyle="#d9782c";for(let o=0;o<12;o++){let a=o/6*ue;s.beginPath(),s.arc(256+Math.cos(a)*88,290+Math.sin(a)*88,36,0,7),s.fill()}s.fillStyle="#ffc65c",s.beginPath(),s.arc(256,290,92,0,7),s.fill(),s.fillStyle="#4b2a18";for(let o of[222,290])s.beginPath(),s.arc(o,275,10,0,7),s.fill();s.beginPath(),s.ellipse(256,305,17,12,0,0,7),s.fill(),s.lineWidth=6,s.strokeStyle="#4b2a18",s.beginPath(),s.arc(240,318,16,0,ue*.9),s.stroke(),s.beginPath(),s.arc(272,318,16,.3,ue),s.stroke()});g(i,pt(.74,.74,.05,72),B("#2fb7a4",.8),0,.03,0);let n=g(i,new an(.7,72),B("#fff",.85,{map:e}),0,.057,0,-ue/2);n.castShadow=!1;for(let s of[.7,-.7]){let r=Ff(.68,.04,["#ffe9ad","#ffd98a"],18);r.position.y=.05,r.rotation.y=s,r.scale.y=1.35,i.add(r)}return[["#36bfae",-.34,.3],["#ff6d7f",-.17,.12],["#ff5a4a",0,0],["#4db3f2",.18,.12],["#ffc42e",.36,.3]].forEach(([s,r,o],a)=>{let c=Of(a,.05+1.35*(.68-o*.55),s);c.position.x=r,c.position.z=Math.abs(r)*.84,i.add(c),t.push(c)}),i.userData.cu=t,i}function a_(){let i=et(),t=Qt("#f8f9fc"),e=Qt("#2453c9"),n=Qt("#ffc21f"),s=Qt("#ec3340"),r=[];for(let o of[-1,1])for(let a of[-1,1]){let c=new L(o*.46,1.12,a*.03),l=new L(o*.62,.05,a*.34),h=l.clone().sub(c),u=new Dn().setFromUnitVectors(new L(0,-1,0),h.clone().normalize()),f=h.length();for(let[d,y,_,m]of[[t,.034,.5,1],[s,.038,.58,.16],[e,.042,.06,.16],[n,.044,.98,.07]]){let p=c.clone().addScaledVector(h,_);g(i,pt(y,y,f*m,24),d,p.x,p.y,p.z).quaternion.copy(u)}}for(let o of[-1,1])kt(i,.085,e,o*.46,1.13,0);return g(i,pt(.042,.042,.92),n,0,1.13,0,0,0,ue/2),[-.27,0,.27].forEach((o,a)=>{let c=et();if(c.position.set(o,1.1,0),i.add(c),r.push(c),g(c,pt(.007,.007,.2,6),t,0,-.1,0),a===1){kt(c,.085,Qt("#ffd445"),0,-.29,0);for(let l=0;l<4;l++)g(c,Fn(.1,.013,36),e,0,-.29,0,0,l/4*ue);g(c,Fn(.1,.013,36),s,0,-.29,0,ue/2)}else g(c,Fn(.07,.02,36),Qt(a?"#5ccb5f":"#ff7ab8"),0,-.28,0),kt(c,.045,Qt(a?"#46a8f5":"#a57bf0"),0,-.37,0)}),i.userData.cu=r,i}function c_(){let i=et(),t=Qt("#fdf1d3"),e=Qt("#1fae9b"),n=Qt("#e8404b"),s=et();s.position.set(0,.18,.12),s.rotation.x=-.28,i.add(s);let r=new Re;r.moveTo(-.3,0),r.quadraticCurveTo(-.4,.32,-.24,.5),r.quadraticCurveTo(-.22,.72,0,.74),r.quadraticCurveTo(.22,.72,.24,.5),r.quadraticCurveTo(.4,.32,.3,0),r.quadraticCurveTo(0,-.08,-.3,0),g(s,de(r,.14,.04),t,0,0,0),g(s,rt(.1,.2,.1,.03),e,0,.82,-.02),g(s,new ve(.05,.56,8,18),e,0,.94,-.02,0,0,ue/2),g(s,pt(.1,.1,.05),B("#fff8dd",.4),0,.8,.06,ue/2);for(let[o,a,c,l]of[[-.17,.52,"#ffc42e",.085],[-.07,.38,"#ff8f2e",.075],[-.22,.33,"#5ccb5f",.07]])g(s,de(Sr(l,.78,9),.05,.01),Qt(c),o,a,.1);[["#ff4f5e",.06,.5],["#46a8f5",.18,.52],["#5ccb5f",.1,.35],["#ffc42e",.22,.34],["#ff7ab8",-.12,.17],["#38b6ff",.02,.18],["#ff8f2e",.16,.17]].forEach(([o,a,c],l)=>g(s,l%2?pt(.045,.045,.05,24):rt(.085,.085,.05,.02),Qt(o),a,c,.09,l%2?ue/2:0));for(let o of[-1,1]){g(i,ie([[o*.3,.28,.1],[o*.4,.3,-.15],[o*.42,.14,-.42]],.045,20),n);for(let[a,c]of[[.2,.13],[-.44,.12]])g(i,pt(c,c,.09,40),e,o*.4,c,a,0,0,ue/2),g(i,pt(c*.5,c*.5,.1,30),B("#fff",.4),o*.4,c,a,0,0,ue/2)}return i}function l_(){let t=n=>{let s=new Re,r=5,o=.74/r,a=[[-.74/2,-.74/2,1,0],[.74/2,-.74/2,0,1],[.74/2,.74/2,-1,0],[-.74/2,.74/2,0,-1]];return s.moveTo(-.37,-.37),a.forEach(([c,l,h,u],f)=>{for(let d=0;d<r;d++){let y=c+h*o*d,_=l+u*o*d,m=d%2?f<2?.045:-.045:0,p=u*m,x=-h*m;m&&(s.lineTo(y+h*o*.12+p,_+u*o*.12+x),s.lineTo(y+h*o*.88+p,_+u*o*.88+x)),s.lineTo(y+h*o,_+u*o)}}),new Zt(de(s,.04,.006),B(n,.95))},e=et();return[["#8c8178",-1,-1],["#6fe0cc",1,-1],["#fbfaf6",-1,1],["#7a7f88",1,1]].forEach(([n,s,r])=>{let o=t(n);o.rotation.x=-ue/2,o.position.set(s*.74/2,.022,r*.74/2),o.receiveShadow=o.castShadow=!0,e.add(o)}),e}function h_(){let i=et(),t=Bc(41);return[["#ff4fa8","#4b1386",-1,-1],["#1f62f0","#e13ba6",1,-1],["#c9d334","#1d7a4a",-1,1],["#35b1ff","#ffffff",1,1],["#ff8a1c","#e02a1c",3,0],["#7a2bd0","#ff5a3c",-3,0]].forEach(([e,n,s,r],o)=>{let a=he(256,256,(h,u)=>{h.fillStyle=e,h.fillRect(0,0,u,u),h.fillStyle=n;for(let f=0;f<46;f++){let d=60*t()**2+4;h.beginPath(),h.ellipse(60+t()*140,60+t()*140,d,d*(.6+t()*.5),t()*3,0,7),h.fill()}}),c=et();c.position.set(s*.235,0,r*.205),i.add(c),g(c,new vn(.262,.262,.04,6),B("#fbfaff",.5),0,.02,0);let l=g(c,new an(.238,6),new te({map:a,roughness:.12,clearcoat:1}),0,.042,0,-ue/2,0,ue/2);l.castShadow=!1}),i}var u_=(i="#eefaff",t=.24)=>new te({color:i,roughness:.05,transparent:!0,opacity:t,clearcoat:1,side:le,depthWrite:!1});function Mr(i,t=5,e=26){let n=et(),s=Bc(t);for(let o=0;o<e;o++){let a=s()*6.28,c=.07+s()*.5,l=Math.sqrt(s())*.125;o%4===1?g(n,Fn(.05,.015,20),Qt(as[o%7]),Math.cos(a)*l,c,Math.sin(a)*l,s()*3,s()*3):kt(n,.042+s()*.02,Qt(as[o%7]),Math.cos(a)*l,c,Math.sin(a)*l,1,1,1,14)}let r=g(n,Bt([[0,0],[.17,0],[.205,.03],[.21,.2],[.19,.32],[.205,.46],[.2,.6],[.17,.66]]),u_());return r.castShadow=!1,g(n,Bt([[0,.64],[.215,.64],[.22,.66],[.22,.76],[.2,.79],[0,.79]]),Qt(i)),g(n,Bt([[.12,.785],[.11,.85],[.06,.9],[.052,.99],[.03,1.03],[0,1.035]]),B("#fdfdff",.35)),n}function Df(i,t){let e=et(),n=Qt(i),s=Qt(t);kt(e,.1,n,0,.17,0,1.35,.95,.85),kt(e,.075,n,.17,.32,0,1.15,.95,.95),g(e,rt(.14,.05,.1,.022),n,.25,.325,0),g(e,rt(.12,.025,.085,.01),n,.24,.272,0,0,0,-.25),g(e,ie([[.08,.2,0],[.13,.26,0],[.16,.3,0]],.05,10),n),g(e,new sn(.06,.3,18),n,-.22,.19,0,0,0,ue/2+.25);for(let r of[-1,1])g(e,new ve(.032,.08,6,12),n,-.01,.07,r*.055),kt(e,.035,n,.02,.02,r*.055,1.4,.6,1),kt(e,.013,br(),.2,.36,r*.058,1,1,1,10);for(let r=0;r<5;r++)g(e,new sn(.02,.06,8),s,-.12+r*.055,.27+Math.sin(r/4*ue)*.015,0);return e}function f_(){let i=et();return g(i,rt(.95,.05,.2,.025),Qt("#e5323c"),0,.03,0),["#ff4f5e","#8fd13f","#ffc42e","#38b6ff","#a57bf0","#ff8f2e","#ff8cc0"].forEach((t,e)=>{let n=.46-e*.035;g(i,rt(.105,.03,n,.013),Qt(t),(e-3)*.128,.075,0);for(let s of[-1,1])g(i,pt(.017,.017,.02,14),B("#fff",.4),(e-3)*.128,.095,s*n*.36)}),g(i,pt(.012,.012,.42,10),B("#ffd445",.5),.1,.125,.06,0,.5,ue/2),kt(i,.035,Qt("#ff4f9d"),-.09,.13,-.045),i}function d_(){let i=et(),t=Qt("#ff6fb1"),e=new Re;e.moveTo(-.02,0),e.bezierCurveTo(-.34,.08,-.36,.5,-.1,.46),e.bezierCurveTo(0,.44,.04,.34,.08,.3),e.bezierCurveTo(.2,.46,.4,.4,.36,.2),e.bezierCurveTo(.36,.06,.2,0,-.02,0),g(i,de(e,.1,.03),t,0,.06,0),kt(i,.11,Qt("#ff9acb"),-.27,.13,.05,1,1,.8);let n=et();n.position.set(-.27,.15,.135),i.add(n),Tr(n,.036,0,0,.017);for(let s of[-.05,.05])g(i,pt(.007,.007,.1,8),t,-.27+s,.26,.05,0,0,-s*5),kt(i,.02,Qt("#ffd445"),-.27+s*1.5,.31,.05);return g(i,rt(.36,.13,.06,.02),B("#fff",.4),.13,.14,.06),as.slice(0,5).forEach((s,r)=>g(i,rt(.058,.1,.03,.01),Qt(s),.13+(r-2)*.066,.135,.09)),i}function Lf(){let i=et(),t=he(256,128,(e,n,s)=>{for(let r=0;r<8;r++)e.fillStyle=r%2?"#ff6a1f":"#ffd21f",e.fillRect(r*n/8,0,n/8+1,s),e.fillStyle="rgba(120,40,0,.55)",e.beginPath(),e.ellipse((r+.5)*n/8,62,7,24,0,0,7),e.fill()});g(i,zc(.17,40),new te({map:t,roughness:.35,clearcoat:.5}),0,.6,0),g(i,pt(.035,.03,.4,20),Qt("#ff3fa4"),0,.27,0);for(let e=0;e<5;e++)g(i,Fn(.036,.01,24),Qt("#ff3fa4"),0,.16+e*.055,0,ue/2);return kt(i,.062,Qt("#ff3fa4"),0,.05,0),i}function p_(){let i=et(),t=Qt("#ec2f36"),e=Qt("#ffc21f");g(i,Bt([[.02,.3],[.06,.29],[.09,.2],[.14,.04],[.15,0],[.13,0]]),t,-.2,0,.02),g(i,Fn(.07,.02,36),e,-.2,.36,.02);let n=et();return n.position.set(.2,.1,.02),n.rotation.z=-1.25,i.add(n),kt(n,.1,e,0,.05,0,1,1.1,.8),g(n,pt(.028,.034,.24,18),e,0,.24,0),kt(n,.042,e,0,.37,0),[[-.02,.05,.16,2],[.06,.05,-.12,3],[-.38,.05,.12,6],[.02,.13,.02,0]].forEach(([s,r,o,a])=>kt(i,.052,Qt(as[a]),s,r,o)),i}function m_(){let i=et(),t=Qt("#ff8fbd");g(i,pt(.15,.15,.07,48),t,0,.24,0,ue/2);for(let r of[-1,1])kt(i,.05,t,r*.1,.37,0,1,1,.7);g(i,Fn(.105,.026,40),t,0,.09,0);let e=et();e.position.set(0,.25,.04),i.add(e),Tr(e,.055,.02,0,.018);let n=g(e,Fn(.035,.008,20,ue),br(),0,-.02,0,0,0,ue);n.castShadow=!1;let s=Qt("#e93a34");g(i,Fn(.085,.028,40),s,.3,.11,-.02),g(i,new ve(.03,.2,8,16),s,.36,.27,-.02,0,0,-.25),kt(i,.055,s,.42,.4,-.02,1.4,.8,.8);for(let r=0;r<4;r++)kt(i,.055,Qt("#e9dd2d"),-.3+r*.015,.055+r*.085,-.03+r*.008);return i}function g_(){let i=et(),t=Qt("#ff9f1c"),e=Qt("#e92fa8");g(i,new ve(.036,.3,8,18),t,0,.2,0);for(let n of[-1,1])g(i,de(Sr(.125,.9,14),.06,.012),t,n*.14,.46,0),g(i,pt(.075,.075,.07,30),n<0?B("#fff6e8",.3):Qt("#e8262b"),n*.14,.46,.005,ue/2),kt(i,.09,e,n*.07,.67,.01,.85,1.1,.25),kt(i,.055,Qt("#ff77cf"),n*.06,.57,.015,1,.9,.25);return g(i,new ve(.018,.16,6,12),Qt("#5b2ea6"),0,.63,.03),i}function __(){let i=he(256,256,(n,s)=>{n.fillStyle="#7fd0f3",n.fillRect(0,0,s,s),n.fillStyle="#a6dc6a",n.fillRect(0,160,s,96),n.fillStyle="#e0792b",n.beginPath(),n.arc(118,140,56,0,7),n.fill(),n.fillStyle="#ffc75a",n.beginPath(),n.arc(118,140,38,0,7),n.fill(),n.fillStyle="#4b2a18";for(let r of[104,132])n.beginPath(),n.arc(r,134,5,0,7),n.fill();n.beginPath(),n.arc(118,147,6,0,7),n.fill(),n.fillStyle="#8b3fd1",n.font="800 34px Outfit, Arial",n.fillText("MUSIC",128,220)}),t=et(),e=B("#fff",.5,{map:i});g(t,pt(.27,.27,.1,64),Qt("#ff8745"),0,.27,0,ue/2),g(t,new an(.235,60),e,0,.27,.052);for(let n=0;n<6;n++){let s=n/6*6.28+.3;g(t,pt(.03,.03,.03,20),B("#e9e9ef",.2,{metalness:.7}),Math.cos(s)*.275,.27+Math.sin(s)*.275,0,ue/2)}return t}function y_(){let i=et(),t=Nn("#2f6ff0");kt(i,.2,t,0,.2,0,1.05,.98,.8),g(i,ie([[-.08,.3,0],[-.18,.44,0],[-.14,.58,0],[-.04,.62,0]],.055,20),t);for(let n of[-1,1])kt(i,.07,t,-.02+n*.06,.66,0,1.2,.5,.6).rotation.z=n*.5;kt(i,.055,Nn("#ff9ccd"),.06,.16,.145,1,1,.35),kt(i,.024,br(),-.03,.22,.155,1,1.1,.5),kt(i,.03,B("#fff",.5),-.03,.22,.148,1.2,1.2,.4);let e=new te({color:"#ff9a7a",roughness:.1,transparent:!0,opacity:.75,clearcoat:1});g(i,pt(.05,.06,.09,20),e,.25,.22,0,0,0,ue/2),g(i,Fn(.12,.028,48),e,.41,.22,0);for(let n=0;n<6;n++)kt(i,.016,Qt(as[n]),.41+Math.cos(n)*.12,.22+Math.sin(n)*.12,.02,1,1,1,10);return i}function x_(){let i=et(),t=Qt("#1f86e8"),e=Qt("#f7f9ff"),n=Qt("#ffc91f");return g(i,de(dn(.27,.42,.12),.1,.03),t,0,.22,0),g(i,de(dn(.21,.34,.1),.04,.012),e,0,.21,.05),g(i,pt(.16,.16,.1,48),n,0,.52,0,ue/2),g(i,new an(.11,40),B("#cfdcea",.05,{metalness:.9,envMapIntensity:1.6}),0,.52,.052),g(i,pt(.014,.014,.12,10),t,.13,.66,0,0,0,-.4),kt(i,.042,Qt("#ec2f36"),.16,.73,0),[["#1f86e8",-.05,.26],["#5ccb5f",.05,.26],["#ec2f36",-.05,.15],["#ffc42e",.05,.15]].forEach(([s,r,o])=>g(i,rt(.075,.075,.04,.025),Qt(s),r,o,.08)),i}function v_(){let i=et(),t=B("#38b9e6",.7),e=B("#a5e4f7",.8),n=Qt("#69cdf2"),s=B("#fff",.5);for(let r of[-1,1]){let o=et();o.position.set(r*.02,0,0),o.rotation.y=-r*.32,i.add(o);let a=r*.2;g(o,de(dn(.37,.5,.07),.08,.02),t,a,.27,-.03),g(o,de(dn(.31,.44,.05),.02,.005),e,a,.27,.02),g(o,rt(.31,.15,.035,.02),n,a,.12,.035),[-.1,-.035,.035,.1].forEach((c,l)=>{g(o,new ve(.013,.14,6,12),l%2?s:n,a+c,.3,.045),kt(o,l%2?.03:.024,l===1?s:n,a+c,.41,.045,1,1.4,.6)})}return i}function M_(){let i=et(),t=Nn("#a9adb8"),e=Nn("#d5d6de");kt(i,.27,t,0,.27,0,1,1,.85),kt(i,.22,t,0,.66,.03,1.05,.95,.9);for(let r of[-1,1])kt(i,.17,t,r*.26,.68,-.02,.95,1.1,.28).rotation.y=-r*.3,kt(i,.12,e,r*.262,.68,.022,.9,1.1,.2).rotation.y=-r*.3,kt(i,.095,t,r*.25,.35,.1,.8,1.35,.8).rotation.z=r*.5,kt(i,.11,t,r*.17,.09,.2,.9,.8,1.15),kt(i,.06,e,r*.17,.09,.32,1,1,.3);g(i,ie([[0,.64,.2],[0,.56,.29],[0,.45,.33],[0,.37,.38]],.055,20),t),Tr(i,.09,.71,.205,.024);let n=new ce({color:"#fff6df",emissive:"#ffd98a",emissiveIntensity:.2,roughness:.6}),s=g(i,pt(.15,.15,.03,40),n,0,.25,.235,ue/2-.08);s.castShadow=!1;for(let r=0;r<7;r++)g(i,de(Sr(.018),.01,.002),B("#3a3c55",.5),Math.cos(r*2.4)*(.03+r*.013),.25+Math.sin(r*2.4)*(.03+r*.013),.256).castShadow=!1;return i.userData.l=n,i}function S_(){let i=et(),t=new te({color:"#ffd45e",emissive:"#ffad1f",emissiveIntensity:.25,roughness:.5});g(i,Bt([[0,0],[.25,0],[.27,.03],[.27,.25],[.235,.48],[.17,.6],[.08,.65],[0,.655]]),t);for(let n of[-1,1])kt(i,.05,t,n*.15,.61,0,1,1,.7),kt(i,.075,t,n*.19,.2,.17,.9,1.2,.8),g(i,Fn(.017,.005,14,ue),br(),n*.125,.47,.2);let e=kt(i,.13,B("#b98847",.7),0,.39,.185,1.05,.9,.55);return e.castShadow=!1,kt(i,.028,B("#6d4a22",.6),0,.43,.253,1.4,.8,.5),i.userData.l=t,i}function b_(){let i=et(),t=B("#b9b0cf",.95),e=Nn("#f3b9bf");g(i,Bt([[.31,0],[.29,.03],[.2,.05],[.195,.12],[.16,.21],[.08,.26],[0,.27]]),new te({color:"#b9b0cf",roughness:.95,side:le}));for(let n of[-1,1])kt(i,.085,e,n*.09,.28,.02,1.1,.8,.5).rotation.z=n*.5;return kt(i,.035,e,0,.265,.04),kt(i,.035,B("#fff",.6),.02,.12,.19,1.3,.9,.2),i}function T_(){let i=et(),t=Nn("#d9b88c"),e=Nn("#fff0d8");kt(i,.2,t,0,.16,0,1,1.05,.9),g(i,Fn(.185,.045,48),e,0,.07,0,ue/2);for(let n of[-1,1])kt(i,.06,t,n*.13,.33,0,1,1,.6),kt(i,.035,e,n*.13,.33,.03,1,1,.4);kt(i,.03,B("#7a4b2a",.6),0,.17,.185,1.2,.8,.5),Tr(i,.07,.22,.165,.014);for(let n of[0,1]){let s=Nn("#2e6bc4");g(i,new ve(.045,.1,6,14),s,.3+n*.1,.1,.03),kt(i,.048,Nn("#ffa62e"),.3+n*.1,.045,.06,1,.8,1.5),g(i,Fn(.046,.012,20),B("#fff",.8),.3+n*.1,.16,.03,ue/2)}return i}function w_(){let i=et(),t=B("#ffffff",.95,{side:le}),e=Sr(.24,.9,15);e.holes.push(new Mi().absarc(0,.03,.085,0,7)),g(i,de(e,.02,.006),t,0,0,0);let n=Sr(.17,.9,13);n.holes.push(new Mi().absarc(0,.03,.084,0,7)),g(i,de(n,.02,.006),B("#eef1ff",.95),0,0,.02);let s=B("#6fa0ee",.6);for(let r of[-1,1])kt(i,.05,s,r*.048,-.08,.04,1.1,.7,.4).rotation.z=r*.4;return kt(i,.02,s,0,-.08,.05),i}function E_(){let i=et(),t=Nn("#fff8ee"),e=Nn("#b3b1b8"),n=Nn("#ff9fb8");g(i,new ve(.2,.42,12,28),t,0,.42,0),kt(i,.12,e,0,.36,.15,1,1.3,.5),kt(i,.22,t,0,.93,.02,1.12,.9,.9),kt(i,.2,e,0,1,-.01,1.14,.75,.95);for(let s of[-1,1])g(i,new sn(.075,.13,20),e,s*.14,1.16,0,0,0,-s*.3),g(i,new sn(.042,.08,16),n,s*.137,1.15,.035,0,0,-s*.3),g(i,new ve(.075,.3,8,18),t,s*.24,.55,.07,-.2,0,s*.35),g(i,new ve(.09,.28,8,18),t,s*.13,.1,.26,ue/2-.1),kt(i,.055,n,s*.13,.1,.485,1,1,.3);return Tr(i,.08,.93,.205,.022),kt(i,.02,n,0,.885,.225),i}function A_(){let i=et(),t=B("#8d8f9b",.9),e=B("#6d6f7c",.9),n=B("#c79a6b",.7);g(i,rt(.62,.78,.32,.1),t,0,.4,0),g(i,rt(.5,.36,.12,.06),t,0,.25,.18),g(i,rt(.52,.02,.02,.008),e,0,.43,.245),g(i,rt(.64,.025,.33,.01),e,0,.62,0),g(i,rt(.16,.09,.01,.004),B("#fff",.7),0,.56,.165);for(let s of[-1,1])g(i,ie([[s*.1,.77,0],[s*.08,.9,0],[0,.94,0]],.02,14),n);for(let s of[-1,1])g(i,ie([[s*.3,.1,.02],[s*.36,.3,.02],[s*.31,.5,.02]],.03,14),e);return i}function Ti(i){let t=[];i.traverse(a=>{a!==i&&a.userData.viva&&t.push(a)});let e=a=>{for(let c=a;c&&c!==i;c=c.parent)if(c.userData.viva)return!0;return!1};i.updateMatrixWorld(!0);let n=i.matrixWorld.clone().invert(),s=new Map,r=new Se,o=[];i.traverse(a=>{let c=a.material;if(!a.isMesh||a.isInstancedMesh||a===i||e(a)||c.map||c.transparent||c.bumpMap||c.emissive&&c.emissive.getHex())return;let l=[c.roughness,c.clearcoat,c.clearcoatRoughness,c.metalness,c.sheen,c.envMapIntensity,c.side,a.castShadow].join(),h=s.get(l);h||s.set(l,h={m:c,s:a.castShadow,g:[]});let u=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();for(let y of Object.keys(u.attributes))y!=="position"&&y!=="normal"&&u.deleteAttribute(y);u.morphAttributes={},u.clearGroups(),r.multiplyMatrices(n,a.matrixWorld),u.applyMatrix4(r);let f=u.attributes.position.count,d=new Float32Array(f*3);for(let y=0;y<f;y++)d[y*3]=c.color.r,d[y*3+1]=c.color.g,d[y*3+2]=c.color.b;u.setAttribute("color",new nn(d,3)),h.g.push(u),o.push(a)}),o.forEach(a=>a.removeFromParent());for(let{m:a,s:c,g:l}of s.values()){let h=a.clone();h.color.set("#ffffff"),h.vertexColors=!0;let u=new Zt(Pf(l),h);u.castShadow=c,u.receiveShadow=!0,i.add(u),l.forEach(f=>f.dispose())}t.filter(a=>{for(let c=a.parent;c&&c!==i;c=c.parent)if(c.userData.viva)return!1;return!0}).forEach(Ti)}var C_={cuna:i_,movil:s_,gimnasio:r_,domo:o_,barra:a_,andador:c_,puzzle:l_,hexagonos:h_,xilofon:f_,sonajeros:p_,kit:m_,pandero:__,ballena:y_,telefono:x_,mariposaSon:g_,maraca:Lf,maraca2:Lf,gato:E_,mochila:A_,chulito:T_,mariposa:d_,gorro:b_,panuelo:w_,elefante:M_,capibara:S_,higiene:v_,mam1:()=>Mr("#2fa4ee",5),mam2:()=>Mr("#ff6fb1",21),mam3:()=>Mr("#46b4f0",33),mini0:()=>Mr("#ff6fb1",9,14),mini1:()=>Mr("#ff6fb1",10,14),mini2:()=>Mr("#ff6fb1",11,14),dino1:()=>Df("#c0392f","#ffb52e"),dino2:()=>Df("#3c76b8","#ffd445")};async function R_(i,t={}){let e={},n=performance.now();for(let[c,l]of Object.entries(C_)){let h=e[c]=l();[...h.userData.o||[],...h.userData.cu||[]].forEach(u=>u.userData.viva=!0),Ti(h),performance.now()-n>10&&(await new Promise(u=>setTimeout(u)),n=performance.now())}let s=1,r=1,o=()=>{},a=ss(i,{...t,expo:1.05,env:.55,fuerza:2.1,sol:[-3.6,7,6.5],camY:3.5,dur:1.6,vista:(c,l)=>{let h=l>900;return o(h),h?{alto:Math.max(4.75,10.6/c),cx:0,ly:1.6,fx:.5,fy:.5}:{alto:5.6/c,cx:0,ly:5.6/c/2-2.62,fx:.5,fy:.5}}},c=>{let l={},h=c.children.find(W=>W.isDirectionalLight);Object.assign(h.shadow.camera,{left:-7,right:7,top:6,bottom:-5,far:26}),h.shadow.camera.updateProjectionMatrix();let u=new Yt("#fff1d8"),f=new Yt("#8796ff"),d=B("#b9b2ee",.95);g(c,new Ee(34,18),d,0,8,-1.95).castShadow=!1;let y=B("#fbf8ff",.6);g(c,new Fe(34,1,.06),y,0,.5,-1.92).castShadow=!1,g(c,new Fe(34,.06,.1),y,0,1.02,-1.9),g(c,new Fe(34,.12,.1),y,0,.06,-1.88);for(let W=-14;W<15;W++)g(c,new Fe(.018,.84,.02),B("#d9d2ee",.8),W*.62,.56,-1.885).castShadow=!1;let _=he(1024,512,(W,dt,gt)=>{let R=Bc(23),b=["#e2bb8c","#dcb283","#e8c497","#d8ab7a"];for(let G=0;G<6;G++){W.fillStyle=b[G%4],W.fillRect(0,G*gt/6,dt,gt/6);for(let j=0;j<14;j++){W.strokeStyle=`rgba(130,80,36,${.06+R()*.1})`,W.lineWidth=1+R()*2;let ut=G*gt/6+R()*gt/6;W.beginPath(),W.moveTo(0,ut),W.bezierCurveTo(300,ut+5,700,ut-5,dt,ut),W.stroke()}W.fillStyle="rgba(110,66,28,.4)",W.fillRect(0,G*gt/6,dt,2),W.fillRect(R()*dt,G*gt/6,3,gt/6)}});_.wrapS=_.wrapT=$e,_.repeat.set(5,4),g(c,new Ee(34,14),B("#fff",.7,{map:_}),0,0,5,-ue/2).castShadow=!1;let m=g(c,pt(1.75,1.75,.02,90),Nn("#efe6ff"),0,.008,.9);m.castShadow=!1;let p=g(c,new Jt(1.7,.028,8,90),Nn("#c3a8ff"),0,.02,.9,ue/2);p.castShadow=!1;let x=Bc(815),M=[],v=["#b9ff8a","#8affdc","#ffb0dd","#fff59a"];for(let W=0;W<6e3&&M.length<150;W++){let dt=-7+x()*14,gt=1.35+x()*7,R=.055+x()**2*.1;M.every(b=>Math.hypot(b.x-dt,b.y-gt)>.3+R+b.r)&&M.push({x:dt,y:gt,r:R,a:x()*6,c:M.length%4})}let E=de(Sr(1),.16,.06),w=he(64,64,W=>{let dt=W.createRadialGradient(32,32,0,32,32,32);dt.addColorStop(0,"rgba(255,255,255,.75)"),dt.addColorStop(.35,"rgba(255,255,255,.25)"),dt.addColorStop(1,"rgba(255,255,255,0)"),W.fillStyle=dt,W.fillRect(0,0,64,64)}),I=v.map((W,dt)=>{let gt=M.filter(ut=>ut.c===dt),R=new te({color:W,emissive:W,emissiveIntensity:.1,roughness:.5}),b=new Ge({color:W,map:w,transparent:!0,opacity:0,depthWrite:!1,blending:Ts,toneMapped:!1}),G=new Rn(E,R,gt.length),j=new Rn(new Ee(1,1),b,gt.length);return c.add(G,j),{l:gt,m:R,h:b,a:G,b:j}}),P=new Se,T=new Dn,S=new xn,A=new L,U=new L;function N(W){for(let dt of I)dt.l.forEach((gt,R)=>{let b=W(gt)?gt.r:1e-4;T.setFromEuler(S.set(0,0,gt.a)),dt.a.setMatrixAt(R,P.compose(U.set(gt.x,gt.y,-1.92),T,A.set(b,b,b*.6))),dt.b.setMatrixAt(R,P.compose(U.set(gt.x,gt.y,-1.88),T,A.setScalar(b*5.5)))}),dt.a.instanceMatrix.needsUpdate=dt.b.instanceMatrix.needsUpdate=!0,dt.a.frustumCulled=dt.b.frustumCulled=!1}let k=e.cuna,z=e.movil;c.add(k),z.position.set(0,1,.58),k.add(z),l[845]={o:z,a:[-.4,-.02,.12]};let X=B("#d9a066",.55),K=B("#fffaf2",.45,{clearcoat:.3}),V=(W,dt)=>{let gt=et();g(gt,rt(W,.06,.46,.02),X,0,-.03,0);for(let R of[-1,1])g(gt,rt(.05,.16,.3,.02),K,R*(W/2-.25),-.13,-.05);return dt.forEach(([R,b,G,j,ut,st=0])=>{b.position.set(G,0,.02),b.rotation.y=st,b.scale.multiplyScalar(j),gt.add(b),R&&(l[R]={o:b,a:ut})}),c.add(gt),gt},xt=et(),_t=e.dino1,Tt=e.dino2;_t.position.x=-.24,Tt.position.set(.24,0,.06),xt.add(_t,Tt);let Vt=et();[-.17,0,.17].forEach((W,dt)=>{let gt=e["mini"+dt];gt.scale.setScalar(.36),gt.position.set(W,0,dt%2?.08:0),Vt.add(gt)});let ee=et(),se=e.mam2,$t=e.mam3;se.position.x=.25,$t.position.x=-.25,ee.add(se,$t);let F=V(2.5,[[23,e.mam1,-.92,.82,[0,.3,.22]],[184,ee,-.1,.82,[0,.3,.22]],[33,Vt,.78,1.05,[0,.12,.1]]]),tt=V(2.5,[[28,xt,-.7,1,[0,.1,.12],-.1],[186,e.mariposa,.12,1,[0,.1,.1]],[840,e.gorro,.86,.95,[0,.04,.25]]]),ft=e.panuelo;c.add(ft),l[1029]={o:ft,a:[0,-.14,.05]};let vt=et();c.add(vt),g(vt,rt(2.1,.82,.78,.05),K,0,.53,0),g(vt,rt(2.18,.07,.84,.025),X,0,.96,0);for(let W of[.33,.72])for(let dt of[-1,1])g(vt,rt(.96,.34,.04,.02),B("#efe9ff",.5),dt*.51,W,.39),g(vt,zc(.035),X,dt*.51,W,.43);for(let W of[-1,1])for(let dt of[-1,1])g(vt,pt(.04,.03,.14),X,W*.92,.07,dt*.28);let Et=e.capibara,Xt=e.elefante,fe=e.higiene;[[2263,Et,-.72,.92,[0,.12,.27]],[2219,Xt,.02,.8,[0,.08,.3]],[2829,fe,.72,.95,[0,.1,.12]]].forEach(([W,dt,gt,R,b])=>{dt.position.set(gt,.995,.02),dt.scale.setScalar(R),vt.add(dt),l[W]={o:dt,a:b}}),c.userData.lamparas=2;let D=new Mn("#ffb347",0,7,1.6);D.position.set(-.72,1.6,.75),vt.add(D);let ht={gi:e.gimnasio,do:e.domo,ba:e.barra},H=W=>{let dt=et();return W.rotation.z=-1.32,W.position.y=.07,dt.add(W),dt},q=[[2186,ht.gi,[0,.04,.62],[-4,-.55,.3,1.02],[-1.6,.95,.3,.9]],[2272,ht.do,[0,.02,.72],[-2.35,-.75,0,1.05],[.05,1.25,0,.92]],[2271,ht.ba,[0,1.13,.05],[-.75,-1.05,.1,1.08],[1.55,1.3,-.25,.86]],[2265,e.andador,[0,.2,.28],[-1.42,.95,.3,.88],[-1.45,2.45,.35,.78]],[2264,e.puzzle,[-.35,.02,.74],[-3.55,1.25,.12,.92],[-.95,3.95,.06,.68]],[2152,e.hexagonos,[0,.02,.42],[2.3,1.35,.1,.95],[1.42,3,0,.58]],[169,e.xilofon,[0,.02,.26],[.75,1.45,-.12,.95],[.2,2.55,.1,.8]],[24,e.sonajeros,[0,.02,.18],[-3.95,1.12,.1,.95],[-1.25,3.75,.1,.74]],[459,e.kit,[.05,.02,.08],[-3.2,1,0,1],[-.68,3.7,0,.74]],[646,e.pandero,[0,.02,.06],[1.45,.55,-.1,1],[.05,3.65,.1,.78]],[947,e.ballena,[.05,.04,.17],[3.6,.75,-.15,1],[.62,4.05,-.1,.74]],[2258,e.telefono,[0,.02,.1],[3.02,.5,.05,.95],[1.45,4,-.2,.74]],[561,e.mariposaSon,[0,.02,.06],[-.35,.75,.1,.95],[-.7,2.5,.1,.76]],[932,e.maraca,[0,.02,.08],[4.62,.75,0,.92],[.95,2.45,0,.68]],[661,H(e.maraca2),[.3,0,.16],[-2.35,1.5,.25,.9],[.1,4.95,.2,.66]],[2709,e.gato,[0,.15,.5],[2.42,-.55,-.15,.95],[.85,.35,-.1,.78]],[1597,e.mochila,[0,.06,.24],[4.72,-.35,-.35,1.05],[2.25,.1,-.3,.78]],[591,e.chulito,[.05,.02,.16],[3.75,1.45,-.1,.95],[-.95,4.95,0,.68]]];q.forEach(([W,dt,gt])=>{c.add(dt),l[W]={o:dt,a:gt}});let $=et();c.add($),l[268]={o:$,a:[0,0,0]},o=W=>{h.shadow.autoUpdate=!1,h.shadow.needsUpdate=!0,k.position.set(W?1:-1.1,0,-1.05),k.scale.setScalar(W?1:.98),vt.position.set(W?3.85:1.55,0,-1.4),vt.scale.setScalar(W?1:.86),F.position.set(W?3.85:1.5,W?2.12:2.42,-1.68),tt.position.set(W?3.85:1.5,W?3.08:3.42,-1.68);for(let b of[F,tt])b.scale.setScalar(W?1:.88);ft.position.set(W?2.2:-.15,2.35,-1.84),q.forEach(([,b,,G,j])=>{let[ut,st,Lt,wt]=W?G:j;b.position.set(ut,b.userData.y||0,st),b.rotation.y=Lt,b.scale.setScalar(wt)}),m.position.set(W?.9:0,.008,W?.75:2.6),p.position.set(W?.9:0,.02,W?.75:2.6),m.scale.set(W?1:1.35,1,W?.7:1.1),p.scale.set(W?1:1.35,W?.7:1.1,1),$.position.set(W?.55:-1.2,W?2.72:2.75,-1.85);let dt=W?3.85:1.5,gt=W?2:2.3,R=W?4.1:4.4;N(b=>!(Math.abs(b.x-dt)<(W?1.45:1.3)&&b.y>gt-.15&&b.y<R)&&!(Math.hypot(b.x-ft.position.x,b.y-ft.position.y)<.42)&&!(W&&b.x<-1.5&&b.y>2.05)&&!(!W&&b.y>3.7&&b.x<1.75))};let ot=[...ht.gi.userData.cu,...ht.do.userData.cu,...ht.ba.userData.cu],ct=z.userData.o;return{cosas:l,pose(W,dt){r+=(s-r)*(t.quieta?1:.055),Math.abs(s-r)<.002&&(r=s);let gt=1-r;c.environmentIntensity=.17+.4*gt,h.intensity=.42+1.75*gt,h.color.copy(f).lerp(u,gt),D.intensity=.6+6.4*r,Et.userData.l.emissiveIntensity=.12+1.05*r,Xt.userData.l.emissiveIntensity=.1+.9*r,I.forEach((b,G)=>{let j=.85+.15*Math.sin(W*1.3+G*1.7);b.m.emissiveIntensity=.08+1.25*r*j,b.h.opacity=.62*r*j}),ct.forEach((b,G)=>{b.rotation.z=Math.sin(W*1.5+G*.7)*.09}),ot.forEach((b,G)=>{b.rotation.z=Math.sin(W*1.25+G*.9)*.11,b.rotation.x=Math.sin(W*.9+G)*.06}),Xt.scale.set(.8,.8*(1+Math.sin(W*1.6)*.012),.8);let R=dt>=0?Math.abs(Math.sin(dt*ue*3))*(1-dt):0;z.position.y=1+R*.05,Xt.position.y=.995+R*.12,l[2709].o.position.y=R*.12}}});return a.luz=c=>{s=c?0:1,a.mouse(0,0)},a}var pn=Math.PI,I_=(i,t=i<.03?10:i<.07?16:26)=>new De(i,t,Math.round(t*.7)),mh=i=>He(i,.32),cs=()=>B("#1b1a22",.35,{clearcoat:.6}),Co=i=>B(i,.95,{sheen:1,sheenRoughness:.5,sheenColor:new Yt("#5a5a5a")}),Ve=(i,t,e,n,s,r,o=1,a=1,c=1)=>{let l=g(i,I_(t),e,n,s,r);return l.scale.set(o,a,c),l},zf=i=>()=>(i=i*16807%2147483647)/2147483647;function P_(){let i=et(),t=Co("#3f9b46"),e=Co("#58b557"),n=B("#b5622f",.7),s=B("#fff",.35,{clearcoat:.6});g(i,Bt([[0,0],[.2,0],[.22,.02],[.25,.26],[.27,.27],[.27,.34],[.24,.35],[0,.33]]),n),g(i,new Jt(.262,.02,10,50),B("#8f4a20",.7),0,.3,0,pn/2),Ve(i,.03,mh("#e8302a"),0,.16,.235,1,1,.4);let r=et();r.position.y=.33,i.add(r),r.userData.viva=!0,i.userData.baila=r,g(r,new ve(.155,.62,12,30),t,0,.42,0);for(let a=0;a<12;a++){let c=a/12*pn*2;g(r,new ve(.016,.6,4,8),e,Math.cos(c)*.148,.42,Math.sin(c)*.148)}for(let a of[-1,1]){let c=a>0?.5:.36;g(r,ie([[a*.12,c,0],[a*.29,c,0],[a*.34,c+.06,0],[a*.34,c+.22,0]],.068,24),t),Ve(r,.069,t,a*.34,c+.22,0),Ve(r,.062,s,a*.062,.72,.125,1,1.1,.7),Ve(r,.03,cs(),a*.055,.715,.168,1,1.1,.5)}g(r,new Jt(.052,.014,10,24,pn),cs(),0,.61,.152,0,0,pn);for(let a=0;a<5;a++)Ve(r,.035,mh(["#ff5fa5","#ffc42e"][a%2]),Math.cos(a*1.26)*.05,.9,Math.sin(a*1.26)*.05,1,.7,1);let o=["#ff4f5e","#ffe14d","#4db8ff","#c07bff"].map(a=>new ce({color:a,emissive:a,emissiveIntensity:1}));i.userData.luces=o;for(let a=0;a<12;a++){let c=Ve(r,.02,o[a%4],Math.sin((a%3-1)*.7)*.165,.12+(a/3|0)*.11,Math.cos((a%3-1)*.7)*.165);c.castShadow=!1}return i}var ph=(i,t)=>B("#fff",.5,{clearcoat:.35,map:he(512,384,(e,n,s)=>{e.fillStyle=i,e.fillRect(0,0,n,s),t(e,n,s)})});function D_(){let i=et(),t=(o,a,c,l,h,u,f,d)=>{let y=et();y.position.y=u,y.rotation.y=f,i.add(y),g(y,rt(o,a,c,.012),B(l,.5,{clearcoat:.3}),0,a/2,0),g(y,new Ee(o*.97,c*.97),h,0,a+.002,0,-pn/2).castShadow=!1,g(y,new Ee(o*.94,a*.84),d,0,a/2,c/2+.002).castShadow=!1},e=(o,a,c="#fff")=>B("#fff",.5,{map:he(512,96,(l,h,u)=>{l.fillStyle=o,l.fillRect(0,0,h,u),l.fillStyle=c,l.font="800 62px Outfit, Arial",l.textAlign="center",l.fillText(a,h/2,70)})});t(.86,.15,.6,"#1f6fd0",ph("#1f6fd0",()=>{}),0,.06,e("#1f6fd0","BATALLA NAVAL")),t(.76,.13,.54,"#e2352f",ph("#e2352f",()=>{}),.15,-.12,e("#e2352f","BINGO","#ffe14d")),t(.66,.12,.5,"#ffc42e",ph("#ffc42e",o=>{o.fillStyle="#e2352f",o.beginPath(),o.arc(256,192,110,0,7),o.fill()}),.28,.1,e("#ffc42e","LUDO","#7a1d1d"));let n=he(256,256,(o,a)=>{o.fillStyle="#f3dfb8",o.fillRect(0,0,a,a),o.fillStyle="#8a4b26";for(let c=0;c<64;c++)(c+(c/8|0))%2&&o.fillRect(c%8*32,(c/8|0)*32,32,32)}),s=et();s.position.set(0,.4,0),s.rotation.set(0,.35,0),i.add(s),g(s,rt(.46,.03,.46,.008),B("#6e3a1c",.6),0,.015,0),g(s,new Ee(.43,.43),B("#fff",.5,{map:n}),0,.032,0,-pn/2).castShadow=!1;for(let o=0;o<9;o++)g(s,pt(.022,.022,.016,18),B(o%2?"#f6f2ea":"#c92c2c",.35),(o%3-1)*.108,.042,((o/3|0)-1)*.108);for(let[o,a,c,l]of[[-.56,.2,.3,"#e2352f"],[-.5,.34,-.5,"#2f8fe0"]])g(i,rt(.16,.012,.24,.005),B(l,.4),o,.012,a,0,c);let r=g(i,rt(.1,.1,.1,.018),B("#fff",.3),.56,.05,.26,0,.5);r.castShadow=!0;for(let[o,a]of[[-.022,.022],[.022,-.022],[0,0]])Ve(i,.009,cs(),.56+o,.101,.26+a,1,.3,1);return i}function L_(){let i=et(),t=zf(31),e=["#e8c48d","#dcb377","#eed0a0","#d7ab6e"].map(n=>B(n,.75));for(let n=0;n<14;n++)for(let s=0;s<3;s++){if(n>2&&(n*3+s)%11===0)continue;let r=(t()-.5)*.025+((n*3+s)%13===5?.07:0),o=n%2;g(i,rt(.31,.052,.1,.006,2),e[(n+s)%4],o?(s-1)*.104:r,.027+n*.054,o?r:(s-1)*.104,0,o?pn/2:0)}return g(i,rt(.31,.052,.1,.006,2),e[0],.33,.027,.14,0,.6),g(i,rt(.31,.052,.1,.006,2),e[2],-.3,.027,.2,0,-.4),i}function U_(){let i=et(),t=mh("#ffb71b"),e=cs();g(i,rt(1,.08,.34,.02),e,0,.2,0);let n=et();n.position.set(.3,.24,0),i.add(n),g(n,rt(.34,.34,.4,.05),t,0,.17,0),g(n,rt(.02,.15,.32,.01),B("#bfe3f5",.08,{clearcoat:1}),.172,.22,0);for(let o of[-1,1])g(n,rt(.2,.14,.02,.01),B("#bfe3f5",.08,{clearcoat:1}),.02,.23,o*.2),Ve(n,.035,B("#fff7d0",.2),.175,.07,o*.13,.5,1,1);g(n,rt(.12,.06,.42,.02),e,.16,-.02,0);let s=new Re;s.moveTo(-.36,0),s.lineTo(.26,0),s.lineTo(.36,.3),s.lineTo(-.46,.24),s.closePath();let r=et();r.position.set(-.22,.27,0),r.rotation.z=.12,i.add(r),g(r,de(s,.46,.015),t,0,0,0),g(r,rt(.74,.03,.38,.01),B("#c98500",.5),-.04,.27,0,0,0,.075),g(r,rt(.3,.03,.48,.01),t,.45,.31,0);for(let o=0;o<4;o++)g(r,rt(.03,.22,.49,.008),t,-.3+o*.17,.13,0);for(let o of[.32,-.1,-.38])for(let a of[-1,1]){g(i,pt(.13,.13,.11,26),e,o,.13,a*.2,pn/2);for(let c=0;c<9;c++){let l=c/9*pn*2;g(i,rt(.04,.03,.115,.005,1),e,o+Math.cos(l)*.13,.13+Math.sin(l)*.13,a*.2,0,0,l)}g(i,pt(.06,.06,.115,18),t,o,.13,a*.203,pn/2)}return i}function Bf(i,t,e){let n=et(),s=Co(i),r=Co(t),o=Co("#ff9fb8");Ve(n,.2,s,0,.27,-.03,.95,.9,1.2);for(let a of[-1,1])for(let c of[-1,1])g(n,new ve(.055,.1,6,14),s,a*.11,.1,c*.14-.02),Ve(n,.058,r,a*.11,.045,c*.14+.015,1,.7,1.2);Ve(n,.19,s,0,.5,.16,1.08,.95,.9);for(let a of[-1,1])if(Ve(n,.03,cs(),a*.078,.53,.318,1,1.15,.6),Ve(n,.009,B("#fff",.2),a*.078+.01,.542,.336),e==="gato")g(n,new sn(.068,.13,18),s,a*.12,.69,.12,0,0,-a*.3),g(n,new sn(.038,.08,14),o,a*.118,.682,.155,0,0,-a*.3);else{let c=g(n,new sn(.07,.13,16),s,a*.13,.66,.17,.9,0,-a*.5);c.scale.z=.5}if(e==="gato"){Ve(n,.075,r,0,.455,.295,1.2,.8,.7),Ve(n,.019,o,0,.485,.347,1.3,.8,.6);for(let a=0;a<3;a++)g(n,rt(.03,.012,.09,.005),B("#c97a35",.95),(a-1)*.05,.665-Math.abs(a-1)*.012,.2,-.6);g(n,ie([[0,.32,-.24],[0,.42,-.36],[0,.58,-.36],[0,.66,-.29]],.038,18),s),g(n,new Jt(.13,.035,8,40),B("#ffb8d4",.8),0,.375,.1,pn/2-.35)}else{g(n,pt(.075,.08,.07,28),B("#ff8fb0",.8),0,.47,.33,pn/2);for(let a of[-1,1])Ve(n,.017,B("#b8476b",.7),a*.028,.47,.366,1,1.3,.4);g(n,ie([[0,.32,-.25],[.03,.37,-.29],[-.02,.39,-.3],[.02,.43,-.29]],.014,16),s)}return n}function N_(){let i=et(),t=B("#dba566",.55,{clearcoat:.15}),e=B("#7a5a48",.6);Ve(i,.2,t,0,.2,0,.95,1,.95),Ve(i,.15,t,0,.4,.06,1,.95,1.1),Ve(i,.1,e,0,.38,.17,1,.95,.75);for(let n of[-1,1])Ve(i,.03,t,n*.09,.53,0,1,1,.7),Ve(i,.017,cs(),n*.105,.44,.155),Ve(i,.04,e,n*.08,.03,.16,1,.5,1.4),Ve(i,.008,cs(),n*.03,.4,.243);return i}function F_(){let i=et(),t=cs(),e=B("#ffc21f",.4,{clearcoat:.5});g(i,rt(.62,.05,.42,.02),t,0,.025,.04);for(let r of[-1,1])g(i,ie([[r*.25,.04,-.12],[r*.22,.36,-.04],[r*.25,.04,.06]],.022,20),t);let n=et();n.position.set(0,.37,-.04),n.userData.viva=!0,i.add(n),i.userData.gira=n;for(let r=0;r<9;r++)g(n,new Jt(.19,.0085,6,36),e,0,0,0,r/9*pn);for(let r of[-.12,-.06,0,.06,.12])g(n,new Jt(Math.sqrt(.0361-r*r),.0085,6,36),e,r,0,0,0,pn/2);g(n,pt(.012,.012,.56,10),t,0,0,0,0,0,pn/2),g(n,rt(.02,.1,.03,.006),t,.28,-.04,0),Ve(n,.026,e,.3,-.09,0);let s=zf(8);for(let r=0;r<13;r++)Ve(n,.03,B(["#fff","#ff6b6b","#6fc3ff"][r%3],.35),(s()-.5)*.2,-.09+s()*.06,(s()-.5)*.16);for(let r=0;r<18;r++)r%4&&Ve(i,.02,B("#fff",.35),(r%6-2.5)*.085,.06,.12+(r/6|0)*.055,1,.6,1);return i}function O_(){let i=et(),t=B("#ff9a3d",.6),e=new ce({color:"#ff7ad0",emissive:"#ff3fae",emissiveIntensity:1.1}),n=g(i,new ve(.055,.72,10,20),t,0,0,0,0,0,pn/2);n.scale.z=.8,Ve(i,.062,e,.4,0,0,1.7,1,.85).castShadow=!1;let s=(o,a,c,l)=>{let h=new Re;h.moveTo(a/2,0),h.quadraticCurveTo(a/2,o*.5,a*.1,o/2),h.lineTo(-a*.4,o/2),h.quadraticCurveTo(-a/2,0,-a*.4,-o/2),h.lineTo(a*.1,-o/2),h.quadraticCurveTo(a/2,-o*.5,a/2,0),g(i,de(h,.022,.008),t,c,l,0,pn/2)};s(1.15,.26,.06,.02),s(.46,.16,-.38,.03);let r=new Re;return r.moveTo(-.1,0),r.lineTo(.1,0),r.lineTo(-.04,.2),r.lineTo(-.12,.2),r.closePath(),g(i,de(r,.02,.006),t,-.36,.04,0),i}var Gf={422:P_,540:D_,301:L_,4:U_,200:()=>Bf("#f0a85c","#fff3e2","gato"),87:()=>Bf("#ff9fbe","#ff8fb0","chancho"),146:N_,187:F_,181:O_};var yh=(i,t=40)=>new De(i,t,Math.round(t*.7)),kf=(i,t=.9)=>new te({color:i,roughness:t,sheen:.6,sheenRoughness:.6,sheenColor:new Yt("#fff2dc")}),en=(i,t,e,n,s,r,o=1,a=1,c=1)=>{let l=g(i,yh(e),t,n,s,r);return l.scale.set(o,a,c),l};function gh(i,t,e=.2){let n=et(),s=5,r=[],o=e*.95,a=new be,c=[],l=[],h=120;for(let f=0;f<=h;f++){let d=f/h*Math.PI*2,y=f/h*s%1,_=1-Math.abs(y-.5)*2,m=o*(.42+.58*_**1.3),p=1+.16*m/o;for(let[x,M]of[[1,0],[p,m],[p*.94,m],[.94,0]])c.push(Math.cos(d)*e*x,M,Math.sin(d)*e*x)}for(let f=0;f<h;f++)for(let d=0;d<4;d++){let y=f*4+d,_=f*4+(d+1)%4;l.push(y,_,y+4,_,_+4,y+4)}a.setAttribute("position",new jt(c,3)),a.setIndex(l),a.computeVertexNormals();let u=i.clone();u.side=le,u.bumpMap=null,g(n,a,u),g(n,new Jt(e*1,e*.09,12,60),i,0,e*.08,0,Math.PI/2);for(let f=0;f<s;f++){let d=(f+.5)/s*Math.PI*2;en(n,i,e*.1,Math.cos(d)*e*1.13,o*1.04,Math.sin(d)*e*1.13),en(n,t,e*.1,Math.cos(d)*e*1.04,o*.36,Math.sin(d)*e*1.04,1,1.25,1)}return n}function Gc(i,t,e,n,s){let r=et();return g(r,rt(i,t,e,.025),n,0,t/2,0),g(r,rt(i+.035,t*.2,e+.035,.018),n,0,t*.9,0),g(r,rt(i*.16,t+.012,e+.045,.01),s,0,t/2+.004,0),g(r,rt(i+.045,t+.012,e*.16,.01),s,0,t/2+.004,0),r}function _h(i,t,e,n=1){for(let s of[-1,1])g(i,new Jt(.075*n,.026*n,12,36),t,s*.08*n,e+.05*n,0,0,.5,s*.5).scale.set(1.25,.8,1.5);en(i,t,.04*n,0,e+.03*n,0)}function Vf({pelo:i,manta:t,oro:e,rojo:n,carga:s}){let r=et(),o=[],a=i.clone();a.color.multiplyScalar(.82),en(r,i,.42,0,1.12,0,1.38,.86,.82),en(r,i,.29,.04,1.44,0,1.12,1,.8),en(r,i,.3,-.36,1.1,0,1,1,.85),en(r,i,.3,.36,1.1,0,1,1.02,.85),g(r,ie([[-.45,1.06,0],[-.68,1.02,0],[-.86,1.16,0],[-.93,1.42,0],[-.97,1.72,0]],.135),i),en(r,i,.15,-.5,1.08,0,1.3,1.1,1);let c=et();c.position.set(-1,1.78,0),r.add(c),en(c,i,.175,0,0,0,1.15,1,.95),en(c,i,.125,-.2,-.055,0,1.25,.86,.95),en(c,a,.1,-.27,-.085,0,1,.72,1.02),en(c,i,.09,.04,.15,0,1.2,.8,1);let l=B("#2a1a12",.25,{clearcoat:1}),h=B("#ffffff",.3);for(let M of[-1,1]){en(c,l,.034,-.105,.035,M*.142,.85,1.2,.7),en(c,h,.01,-.122,.055,M*.163),g(c,new Jt(.043,.009,8,20,Math.PI),l,-.105,.045,M*.15,0,0,0),en(c,l,.011,-.35,-.05,M*.045);let v=en(c,i,.055,.1,.13,M*.13,.6,1.25,.45);v.rotation.x=M*.55}g(c,new Jt(.128,.014,10,44),n,-.15,-.03,0,0,Math.PI/2),g(c,ie([[-.15,.07,.115],[0,.1,.165],[.13,.02,.15]],.012),n),g(r,ie([[-1.12,1.7,.13],[-.9,1.32,.22],[-.5,1.3,.36],[-.12,1.42,.35]],.014),n);for(let[M,v,E]of[[-.4,.2,0],[-.34,-.2,2],[.38,.2,3],[.44,-.2,1]]){let w=et();w.position.set(M,1,v),r.add(w),g(w,Bt([[.062,-.93],[.07,-.7],[.082,-.52],[.075,-.44],[.11,-.2],[.15,.05]],28),i),en(w,i,.085,0,-.5,0),en(w,a,.1,-.02,-.95,0,1.2,.55,1.05),o.push([w,E])}let u=g(r,ie([[.74,1.2,0],[.86,1.08,0],[.88,.86,0]],.025),i);en(r,a,.055,.88,.8,0,.8,1.7,.8);let f=Math.PI,d=g(r,new vn(.435,.435,.66,60,1,!0,-f/2-.15,f+.3),t,.03,1.13,0,0,0,Math.PI/2);d.rotation.set(Math.PI/2,Math.PI/2,0,"YXZ"),r.remove(d);let y=[];for(let M=0;M<=40;M++){let v=-1.75+M/40*3.5,E=Math.sin(v),w=Math.cos(v);y.push([E*.362,1.1+w*(Math.abs(v)<1.2?.42+.25*Math.max(0,Math.cos(v*1.3)):.42),v])}let _=[],m=[],p=[];y.forEach(([M,v],E)=>{for(let[w,I]of[[0,-.21],[1,.31]])_.push(I,v,M),m.push(w,E/40);if(E<40){let w=E*2;p.push(w,w+2,w+1,w+1,w+2,w+3)}});let x=new be;x.setAttribute("position",new jt(_,3)),x.setAttribute("uv",new jt(m,2)),x.setIndex(p),x.computeVertexNormals(),g(r,x,t);for(let M of[0,40])for(let v=0;v<10;v++)en(r,e,.02,-.19+v*.053,y[M][1]-.02,y[M][0],1,1.7,1);return s&&s(r),{g:r,cab:c,patas:o}}function Hf(i,t){let e=et(),n=new Re;n.moveTo(-.3,.06),n.lineTo(.27,.06),n.quadraticCurveTo(.31,.2,.29,.36),n.quadraticCurveTo(.2,.33,.1,.36),n.quadraticCurveTo(0,.24,-.14,.2),n.quadraticCurveTo(-.32,.17,-.3,.06),g(e,de(n,.23,.05),i);let s=new Re;s.absellipse(0,0,.37,.15,0,Math.PI*2),g(e,de(s,.085,.025),t,-.01,.04,0,Math.PI/2),en(e,t,.125,-.24,.105,0,1,.72,1.02);for(let r=0;r<4;r++)g(e,new ve(.013,.13,6,12),t,-.1+r*.055,.255+r*.038,0,Math.PI/2,0,r%2?.22:-.22);return g(e,new vn(.095,.095,.02,30),B("#2b2140",.9),.19,.4,0).scale.set(1,1,.95),e}function Wf(i,t,e,n=1){let s=new sn(.012,1,4),r=new Rn(s,new ce({roughness:.8}),i),o=new Qe,a=new Yt,c=n*7919,l=()=>(c=c*16807%2147483647)/2147483647;for(let h=0;h<i;h++){let u=l()*6.28,f=Math.sqrt(l())*t,d=e*(.6+l()*.7);o.position.set(Math.cos(u)*f,d/2,Math.sin(u)*f),o.rotation.set((l()-.5)*.9,0,(l()-.5)*.9),o.scale.set(1,d,1),o.updateMatrix(),r.setMatrixAt(h,o.matrix),r.setColorAt(h,a.set(["#6fbf4a","#8bd35f","#4f9f3d"][h%3]))}return r.castShadow=!0,r}function B_(){let i=et(),t=new Re;for(let o=0;o<16;o++){let a=o/16*Math.PI*2+Math.PI/2,c=o%2?.1:o%4?.2:.36;t[o?"lineTo":"moveTo"](Math.cos(a)*c,Math.sin(a)*c)}let e=new Ge({color:"#ffe9a6",toneMapped:!1,fog:!1}),n=new Zt(de(t,.07,.02),e);i.add(n);let s=he(256,256,o=>{let a=o.createRadialGradient(128,128,0,128,128,128);a.addColorStop(0,"rgba(255,226,150,.85)"),a.addColorStop(.25,"rgba(255,210,120,.32)"),a.addColorStop(1,"rgba(255,200,110,0)"),o.fillStyle=a,o.fillRect(0,0,256,256)}),r=new Un(new Cn({map:s,transparent:!0,depthWrite:!1,blending:Ts,fog:!1}));return r.scale.setScalar(2.1),r.position.z=-.1,i.add(r),{g:i,e:n,halo:r}}function z_(i,{quieta:t=!1}={}){let e=is(1.08),n=e.domElement;n.setAttribute("aria-hidden","true"),i.append(n);let s=new Ln,r=new Ze(24,1,.1,80);s.fog=new Vn("#54399c",11.5,24),s.environment=ns(),s.environmentIntensity=.42;let o=new Sn("#ffe6bd",2.5);o.position.set(-3.5,6,6),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.radius=6,o.shadow.normalBias=.02,Object.assign(o.shadow.camera,{left:-5,right:5,top:4.5,bottom:-3,near:1,far:20}),s.add(o);let a=new Sn("#8f78ff",2.2);a.position.set(4,4,-5),s.add(a);let c=new ce({color:"#f0c39a",roughness:1}),l=(J,Q,lt,It,Pt,At)=>{let Ht=new Zt(yh(1,96),c);return Ht.position.set(J,Q,lt),Ht.scale.set(It,Pt,At),Ht.receiveShadow=!0,s.add(Ht),Ht};l(.4,-3,-.4,15,3,7),l(-7,-2.4,-8,9,3.3,4),l(6.5,-2.6,-9,10,4.2,4),l(0,-3.4,-13,16,4.9,4);let h=Oe("#ffc94f",.26),u=Oe("#e4e6ee",.22),f=Oe("#e79a6a",.26),d=He("#e8305a",.15),y=He("#3f7cff",.15),_=He("#22b573",.15),m=B("#8f66f2",.45,{clearcoat:.4}),p=B("#efe8ff",.5,{clearcoat:.3}),x=B("#ffd84d",.45,{clearcoat:.4}),M=kf("#e0315a"),v=B("#ff8fb4",.45,{clearcoat:.4}),E=B("#3fbf8a",.45,{clearcoat:.4}),w=et();s.add(w);let I=new te({side:le,roughness:.85,map:he(256,512,(J,Q,lt)=>{J.fillStyle="#7446e6",J.fillRect(0,0,Q,lt),J.fillStyle="#ffce54",J.fillRect(0,0,14,lt),J.fillRect(Q-14,0,14,lt),J.fillRect(0,0,Q,16),J.fillRect(0,lt-16,Q,16),J.fillStyle="#e0315a",J.fillRect(26,0,10,lt),J.fillRect(Q-36,0,10,lt);for(let It=40;It<lt;It+=54)J.fillStyle="#ffce54",J.save(),J.translate(Q/2,It),J.rotate(Math.PI/4),J.fillRect(-15,-15,30,30),J.fillStyle="#fff",J.fillRect(-6,-6,12,12),J.restore()})}),P=Vf({pelo:kf("#dca868"),manta:I,oro:h,rojo:M,carga(J){let Q=Gc(.4,.34,.34,x,m);Q.position.set(.03,1.68,0),Q.rotation.y=.3,_h(Q,m,.35,1.1),J.add(Q);let lt=Gc(.3,.3,.24,v,p);lt.position.set(.2,1,.46),lt.rotation.set(-.08,-.1,.06),_h(lt,p,.31,.8),J.add(lt);let It=Gc(.26,.24,.22,E,x);It.position.set(-.13,1.03,.46),It.rotation.set(-.08,.1,-.05),_h(It,x,.25,.7),J.add(It)}});P.g.scale.setScalar(1.16),P.g.rotation.y=.32,P.g.position.set(.5,-.06,-.55),w.add(P.g);let T=gh(h,d,.15);T.position.set(.03,.13,0),T.rotation.z=-.12,P.cab.add(T);let S=[];[[2.02,.1,.66,.62,.6,m,x,h,d,.2],[2.72,-.35,.56,.92,.54,p,m,u,y,-.25],[2.78,.52,.5,.42,.5,x,v,f,_,-.1]].forEach(([J,Q,lt,It,Pt,At,Ht,O,St,Rt])=>{let Ft=Gc(lt,It,Pt,At,Ht);Ft.position.set(J,-.03,Q),Ft.rotation.y=Rt;let Mt=gh(O,St,.19);Mt.position.y=It+.03,Ft.add(Mt),S.push(Mt),w.add(Ft)});let A=Hf(B("#ff5f7e",.6,{clearcoat:.2}),p),U=Hf(B("#ff5f7e",.6,{clearcoat:.2}),p);A.position.set(-.78,.03,1.02),A.rotation.y=.55,U.position.set(-.4,.02,1.22),U.rotation.y=.35,w.add(A,U);for(let[J,Q]of[[A,1],[U,2]]){let lt=Wf(46,.08,.26,Q);lt.position.set(.19,.36,0),J.add(lt)}let N=Wf(240,.26,.24,5);N.position.set(-1.32,-.02,.72),w.add(N);let k=et();g(k,Bt([[0,0],[.17,0],[.18,.01],[.24,.3],[.25,.31],[.235,.31],[.17,.03]]),He("#4aa8ff",.3)),g(k,new an(.226,40),new te({color:"#a8e4ff",roughness:.04,clearcoat:1,envMapIntensity:2}),0,.262,0,-Math.PI/2),g(k,new Jt(.243,.014,10,50),p,0,.31,0,Math.PI/2),k.position.set(-1.05,-.02,1.32),w.add(k);let z=In[302]();z.scale.multiplyScalar(.46),z.position.set(-.32,.22,1.62),z.rotation.y=.55,w.add(z);let X={302:[z,[0,.62,0]]},K=In[2032]();K.scale.multiplyScalar(.6),K.position.set(1.98,.36,.92),K.rotation.set(-.24,-.12,.05),w.add(K),X[2032]=[K,[0,.1,.16]];let V=g(w,yh(.21,48),new te({map:null,color:"#fff",roughness:.45,clearcoat:.3}),.98,.18,1.12);In[212]().traverse(Q=>{!V.material.map&&Q.material?.map&&Q.geometry.type==="SphereGeometry"&&(V.material.map=Q.material.map)}),V.rotation.set(.4,.7,.2);let xt=(J,Q)=>-3+3*Math.sqrt(Math.max(0,1-((J-.4)/15)**2-((Q+.4)/7)**2))-.01,_t={};for(let[J,Q,lt,It,Pt,At]of[[422,3.5,.62,-.25,.98,[0,.12,.3]],[540,2.18,2,-.12,.84,[0,.1,.36]],[301,3.72,1.62,.35,.92,[0,.3,.2]],[4,1.18,2.05,.3,.74,[0,.1,.3]],[200,.1,2.2,.3,.72,[0,.08,.3]],[87,.62,1.75,-.1,.66,[0,.08,.3]],[146,2.8,1.45,-.2,.78,[0,.7,.1]],[187,3.06,2.1,-.25,.74,[0,.02,.34]],[181,2.35,3.05,0,.82,[0,-.2,0]]]){let Ht=_t[J]=Gf[J]();Ti(Ht),Ht.scale.setScalar(Pt),Ht.rotation.y=It,J===181?Ht.position.set(Q,2.75,-.6):Ht.position.set(Q,xt(Q,lt),lt),w.add(Ht),X[J]=[Ht,At]}let Tt=new ce({color:"#21124f",roughness:1,fog:!1}),Vt=et();s.add(Vt);let ee=[];for(let J=0;J<3;J++){let Q=Vf({pelo:Tt,manta:Tt,oro:Tt,rojo:Tt,carga(lt){g(lt,new ve(.17,.42,8,20),Tt,.03,1.95,0),en(lt,Tt,.15,.02,2.42,0);let It=gh(Tt,Tt,.13);It.position.set(.02,2.52,0),lt.add(It)}});Q.g.scale.setScalar(.44),Q.g.position.x=J*1.35,Vt.add(Q.g),ee.push(Q)}Vt.traverse(J=>{J.castShadow=J.receiveShadow=!1}),Vt.position.set(-2.6,.93,-8.2);let se=B_();se.g.position.set(-1.62,2.62,-2.5),s.add(se.g);let $t=170,F=new Float32Array($t*3),tt=4242,ft=()=>(tt=tt*16807%2147483647)/2147483647;for(let J=0;J<$t;J++)F.set([(ft()-.5)*34,1.6+ft()*9,-17-ft()*3],J*3);let vt=new be;vt.setAttribute("position",new nn(F,3));let Et=[0,1].map(J=>{let Q=vt.clone();Q.setDrawRange(J*$t/2,$t/2);let lt=new Qr(Q,new ar({color:"#fff",size:J?.13:.085,transparent:!0,opacity:.9,fog:!1}));return s.add(lt),lt}),Xt=0,fe=!0,D=!0,ht=0,H=0,q=0,$=0,ot=0,ct=-1,W=[],dt=new L,gt=()=>{Xt||(Xt=requestAnimationFrame(ut))};function R(J){P.cab.rotation.z=Math.sin(J*.8)*.06,P.cab.rotation.y=Math.sin(J*.5)*.16,P.g.position.y=-.06+Math.abs(Math.sin(J*.9))*.012,S.forEach((lt,It)=>{lt.position.y=[.62,.92,.42][It]+.06+Math.max(0,Math.sin(J*1.1-It*.9))*.1,lt.rotation.y=J*.35+It});let Q=1+Math.sin(J*1.6)*.06;se.e.rotation.z=Math.sin(J*.4)*.1,se.halo.scale.setScalar(2.1*Q),Et[0].material.opacity=.6+Math.sin(J*1.3)*.35,Et[1].material.opacity=.65-Math.sin(J*1.3)*.3,Vt.position.x=1.2-(J*.09+2.6)%9,ee.forEach((lt,It)=>{lt.g.position.y=Math.abs(Math.sin(J*1.5+It))*.03,lt.patas.forEach(([Pt,At])=>Pt.rotation.z=Math.sin(J*1.5+It+At*1.57)*.22)}),V.position.y=.18+(ct>=0?Math.abs(Math.sin((J-ct)*5))*Math.max(0,.5-(J-ct)*.3):0),ct>=0&&J-ct>1.7&&(ct=-1)}function b(J){let Q=_t[422].userData.baila;Q.rotation.z=Math.sin(J*4.2)*.2,Q.rotation.x=Math.cos(J*2.1)*.07,Q.scale.y=1+Math.sin(J*8.4)*.025,_t[422].userData.luces.forEach((It,Pt)=>It.emissiveIntensity=.25+1.6*Math.max(0,Math.sin(J*5+Pt*1.6))),_t[187].userData.gira.rotation.x=J*.9;let lt=_t[181];lt.position.set((wt?1.9:2.45)+Math.sin(J*.5)*.75,(wt?2.72:2.42)+Math.sin(J*1.1)*.1,-.6),lt.rotation.set(.32,Math.cos(J*.5)>0?.25:G+-.25,Math.sin(J*1.1)*.08)}let G=Math.PI;function j(J){R(J),b(J),r.position.set($*.45,2.15-ot*.16,12),r.lookAt(0,1.18,0),e.render(s,r);let Q=i.clientWidth,lt=i.clientHeight;for(let{id:It,el:Pt}of W){let At=X[It];At&&(dt.set(...At[1]),At[0].localToWorld(dt).project(r),Pt.style.transform=`translate(${(dt.x+1)/2*Q}px,${(1-dt.y)/2*lt}px) translate(-50%,-50%)`)}}function ut(J){if(Xt=0,!!fe){if(J-ht<30&&!D){gt();return}ht=J,D=!1,$+=(H-$)*.1,ot+=(q-ot)*.1,j(t?0:J/1e3),t||gt()}}let st={422:[2.72,.75],540:[1.12,3.1],301:[1.78,2.2],4:[-.02,3.05],200:[-.9,2.7],87:[.28,1.8],146:[1.12,1.8],187:[2,3.15]},Lt={};for(let J in st)Lt[J]=[_t[J].position.x,_t[J].position.z];let wt=!1;function zt(){let J=i.clientWidth,Q=i.clientHeight;if(!J||!Q)return;e.setSize(J,Q),r.aspect=J/Q;let lt=J/Q>2.1,It=lt?Math.max(3.85,9.6/r.aspect):Math.max(4.1,4.95/r.aspect);wt=!lt;for(let O in st){let[St,Rt]=(lt?Lt:st)[O];_t[O].position.set(St,xt(St,Rt),Rt)}r.fov=2*Math.atan(It/2/12)*180/Math.PI;let Pt=Q/It,At=lt?.66:.5,Ht=lt?1.35:.92;r.setViewOffset(J,Q,(.5-At)*J+Ht*Pt,lt?.058*Q:.02*Q,J,Q),se.g.position.set(lt?-1.62:-1.25,lt?2.62:2.95,-2.5),r.updateProjectionMatrix(),D=!0,gt()}return new ResizeObserver(zt).observe(i),zt(),e.render(s,r),e.lista.then(()=>{D=!0,gt()}),new IntersectionObserver(([J])=>{fe=J.isIntersecting,fe&&(D=!0,gt())}).observe(i),{canvas:n,lista:e.lista,seguir(J){W=J,D=!0,gt()},mouse(J,Q){H=J,q=Q,D=!0,gt()},saltar(){ct<0&&!t&&(ct=performance.now()/1e3)},foto(){return j(0),n.toDataURL("image/webp",.86)}}}function kc(){let i=et(),t=B("#14724f",.42,{clearcoat:.5,clearcoatRoughness:.35}),e=B("#e9ebf0",.38,{clearcoat:.5});g(i,Bt([[0,0],[.3,0],[.335,.02],[.345,.06],[.34,.12],[.325,.125],[0,.125]],64),e),g(i,Bt([[.325,.12],[.322,.2],[.24,.76],[.235,.79],[0,.79]],64),t),g(i,Bt([[.235,.775],[.262,.785],[.268,.83],[.26,.88],[.22,.9],[.1,.915],[0,.915]],64),e);for(let r=0;r<36;r++){let o=r/36*Math.PI*2;g(i,pt(.007,.007,.075,6),e,Math.cos(o)*.267,.833,Math.sin(o)*.267)}g(i,pt(.085,.1,.05,28),e,-.06,.93,0),g(i,pt(.042,.05,.2,20),e,-.13,1.03,0,0,0,.55),g(i,pt(.026,.034,.07,16),e,-.2,1.14,0,0,0,.55),g(i,ie([[.255,.66,0],[.43,.665,0],[.5,.62,0],[.475,.4,0],[.44,.25,0],[.31,.24,0]],.036,40),t);let n=[];for(let r=0;r<=12;r++){let o=r/12*Math.PI;n.push([-Math.sin(o)*.37-.02,.69-Math.sin(o)*.25,Math.cos(o)*.285])}let s=g(i,ie(n,.024,50),e);s.scale.y=1;for(let r of[-1,1])g(i,pt(.045,.045,.035,20),e,-.02,.69,r*.272,Math.PI/2);return i}var Ro=(i,t=40)=>new De(i,t,Math.round(t*.7)),Ds=(i,t={})=>new te({color:i,roughness:.24,clearcoat:.8,clearcoatRoughness:.18,...t}),Xf=()=>B("#1d1f24",.5);function G_(){let i=et(),t=8,e=1.5,n=.56,s=10,r=160,o=[],a=[],c=[];for(let _=0;_<=s;_++)for(let m=0;m<=r;m++){let p=_/s,x=m/r*Math.PI*2,M=m/r*t%1,v=Math.sin(M*Math.PI),E=e*p*(1-.045*v*p);o.push(Math.cos(x)*E,n*(1-p**1.75)+.05*v*p*p,Math.sin(x)*E),a.push(m/r,1-p*.82)}let l=(s+1)*(r+1);for(let _=0;_<=r;_++)for(let m of[0,1]){let p=_/r*Math.PI*2,x=_/r*t%1,M=Math.sin(x*Math.PI),v=e*(1-.045*M)+m*.015;o.push(Math.cos(p)*v,.05*M-m*(.15+.05*M),Math.sin(p)*v),a.push(_/r,m?0:.18)}for(let _=0;_<s;_++)for(let m=0;m<r;m++){let p=_*(r+1)+m;c.push(p,p+1,p+r+1,p+1,p+r+2,p+r+1)}for(let _=0;_<r;_++){let m=l+_*2;c.push(m,m+2,m+1,m+2,m+3,m+1)}let h=new be;h.setAttribute("position",new jt(o,3)),h.setAttribute("uv",new jt(a,2)),h.setIndex(c),h.computeVertexNormals();let u=(_,m,p,x)=>{_.save(),_.translate(m,p),_.scale(x,x),_.lineWidth=5,_.beginPath(),_.moveTo(0,0),_.quadraticCurveTo(6,-26,-2,-52),_.stroke(),_.lineWidth=6;for(let M of[-2.9,-2.4,-1.7,-1,-.4,.1])_.beginPath(),_.moveTo(-2,-52),_.quadraticCurveTo(-2+Math.cos(M)*20,-52+Math.sin(M)*22-5,-2+Math.cos(M)*34,-52+Math.sin(M)*20+14),_.stroke();_.restore()},f=he(2048,512,(_,m,p)=>{let x=_.createLinearGradient(0,0,0,p);x.addColorStop(0,"#0f5fd6"),x.addColorStop(.45,"#1590ea"),x.addColorStop(.72,"#22c3dd"),x.addColorStop(1,"#17b3c9"),_.fillStyle=x,_.fillRect(0,0,m,p),_.strokeStyle=_.fillStyle="#0b2c50",_.lineCap="round";for(let M=0;M<32;M++)u(_,M*64+32,378,.95+M%3*.14);_.fillRect(0,374,m,9);for(let M=0;M<32;M++)u(_,M*64+10,484,.7+M%2*.16);for(let M=0;M<8;M++)_.fillStyle="rgba(255,255,255,.35)",_.fillRect(M*m/8,0,3,p);_.fillStyle="#fff",_.fillRect(0,p-14,m,14)});f.wrapS=$e;let d=et();d.position.y=2.35,i.add(d),g(d,h,new te({map:f,roughness:.7,side:le,sheen:.3}));let y=B("#f7f8fa",.35,{clearcoat:.5});g(d,Ro(.05),y,0,n+.03,0);for(let _=0;_<t;_++){let m=_/t*Math.PI*2;g(d,ie([[0,n-.06,0],[Math.cos(m)*.8,n*.6,Math.sin(m)*.8],[Math.cos(m)*1.46,.02,Math.sin(m)*1.46]],.011,16),y)}return g(i,pt(.036,.036,2.95),y,0,1.42,0),g(i,pt(.05,.05,.16),y,0,1.15,0),i}function k_(){let i=et(),t=He("#1f7a55",.42),e=B("#f5f6f4",.5,{clearcoat:.2}),n=Xf();g(i,rt(1,.6,.62,.07),t,0,.32,0),g(i,rt(1.04,.08,.66,.03),n,0,.63,0),g(i,rt(1.04,.15,.66,.06),e,0,.73,0);for(let s of[-.3,0,.3])g(i,rt(.24,.06,.56,.028),e,s,.81,0);g(i,ie([[-.54,.62,0],[-.55,.85,0],[-.5,1.12,0],[-.38,1.19,0],[0,1.2,0],[.38,1.19,0],[.5,1.12,0],[.55,.85,0],[.54,.62,0]],.032),n),g(i,pt(.045,.045,.34),n,0,1.2,0,0,0,Math.PI/2);for(let s of[-1,1])g(i,pt(.07,.07,.05),n,s*.54,.62,0,0,0,Math.PI/2);return g(i,rt(.3,.035,.03,.012),B("#3a3d44",.3),0,.63,.335),g(i,rt(.14,.1,.03,.012),B("#155a3e",.5),-.34,.08,.305),i}function V_(){let i=et(),t=Xf(),e=new te({color:"#4fa8ee",roughness:.75,side:le,sheen:.5,sheenColor:new Yt("#d6efff")}),n=(r,o,a=.022)=>g(i,ie([r,r.map((c,l)=>(c+o[l])/2),o],a,8),t);for(let r of[-1,1])n([r*.42,0,.36],[r*.4,.62,-.18]),n([r*.42,0,-.36],[r*.42,.66,.34]),n([r*.4,.5,-.22],[r*.42,1.32,-.5]),n([r*.42,.66,.34],[r*.42,.78,-.3]);n([-.42,.02,.36],[.42,.42,.33]),n([.42,.02,.36],[-.42,.42,.33]),n([-.42,.02,-.36],[.42,.42,-.3]),n([.42,.02,-.36],[-.42,.42,-.3]),((r,o,a,c)=>{let l=[],h=[],u=[],y=new Bi(a.map(m=>new L(...m)));for(let m=0;m<=14;m++){let p=m/14,x=y.getPoint(p),M=r+(o-r)*p;for(let v=0;v<=14;v++){let E=v/14*2-1;l.push(E*M,x.y-(1-E*E)*c,x.z-(1-E*E)*c*.6),h.push(v/14,p)}}for(let m=0;m<14;m++)for(let p=0;p<14;p++){let x=m*15+p;u.push(x,x+1,x+14+1,x+1,x+14+2,x+14+1)}let _=new be;_.setAttribute("position",new jt(l,3)),_.setAttribute("uv",new jt(h,2)),_.setIndex(u),_.computeVertexNormals(),g(i,_,e)})(.4,.41,[[0,.47,.4],[0,.45,.1],[0,.46,-.16],[0,.62,-.26],[0,.95,-.38],[0,1.34,-.51]],.05);for(let r of[-1,1])g(i,rt(.15,.022,.66,.01),e,r*.43,.75,.02,.19);return g(i,new Jt(.062,.012,10,30),t,.43,.71,.24,Math.PI/2+.19),g(i,pt(.05,.045,.14),B("#ffcf3a",.3,{clearcoat:.8}),.43,.73,.24),i}function xh(i){let t=et(),e=.3,n=.125,s=new Jt(e,n,28,96),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),c=r.getY(o),l=r.getZ(o),h=Math.atan2(c,a),u=Math.hypot(a,c),f=1-.012*Math.max(0,Math.cos(h*22))*(u<e?2.2:1);r.setXYZ(o,a*f,c*f,l)}return s.computeVertexNormals(),g(t,s,Ds(i)),g(t,new Jt(e+n-.002,.006,6,96),Ds(i)),g(t,pt(.018,.022,.035),Ds("#ffffff"),.3,.08,n),t}function H_(i){let t=et(),e=Ds(i),n=1.75,s=5;for(let o=0;o<s;o++)g(t,new ve(.074,n-.5,10,24),e,.13,0,(o-(s-1)/2)*.128,0,0,Math.PI/2);let r=g(t,new ve(.11,.44,12,28),e,-.73,.03,0,Math.PI/2);return r.scale.x=1.45,g(t,rt(n,.03,.7,.014),e,0,-.02,0),g(t,new ve(.05,.54,8,20),e,.82,0,0,Math.PI/2),t}function W_(i,t){let e=he(768,384,(n,s,r)=>{for(let o=0;o<6;o++)n.fillStyle=o%2?"#fdfdfd":Array.isArray(i)?i[o/2]:i,n.fillRect(o*s/6,0,s/6+1,r);n.fillStyle="#fff",n.fillRect(0,0,s,26),n.fillRect(0,r-26,s,26)});return new Zt(Ro(t,56),new te({map:e,roughness:.24,clearcoat:.8,clearcoatRoughness:.2}))}function X_(){let i=et(),t=.5,e=.112;for(let[s,r]of[["#f0189a",.1],["#ffe61c",.27],["#1a86e0",.44]])g(i,new Jt(t,e,28,110),Ds(s),0,r,0,Math.PI/2),g(i,new Jt(t+e-.002,.005,6,110),Ds(s),0,r,0,Math.PI/2);g(i,pt(t,t,.04,72),Ds("#f0189a",{roughness:.45}),0,.05,0);let n=new Zt(new an(t-.02,72),new te({color:"#5fd8f2",transparent:!0,opacity:.72,roughness:.06,clearcoat:1}));return n.rotation.x=-Math.PI/2,n.position.y=.33,n.receiveShadow=!0,i.add(n),i}function q_(){let i=et(),t=he(256,256,n=>{n.fillStyle="#ecdcb6",n.fillRect(0,0,256,256);for(let s=0;s<256;s+=6)for(let r=0;r<256;r+=10)n.fillStyle=(s/6+r/10)%2?"rgba(150,115,60,.2)":"rgba(255,255,255,.35)",n.fillRect(r,s,8,3)});t.wrapS=t.wrapT=$e,t.repeat.set(9,3);let e=new te({map:t,roughness:.85,side:le});return g(i,Bt([[.44,-.035],[.4,-.005],[.3,.012],[.2,.02],[.19,.06],[.18,.15],[.14,.21],[.07,.235],[0,.238]],72),e),g(i,new vn(.187,.197,.055,60,1,!0),B("#1d1b22",.7,{side:le}),0,.058,0),g(i,new Jt(.425,.008,8,80),B("#1d1b22",.7),0,-.022,0,Math.PI/2),i}function Y_(){let i=et(),t=B("#a77a4b",.9),e=B("#8d6239",.95),n=new ce({color:"#35a853",roughness:.65,side:le}),s=new ce({color:"#5cc45e",roughness:.65,side:le}),r=new Bi([[0,-.2,0],[.12,.8,0],[-.02,1.9,0],[-.42,3,0]].map(c=>new L(...c)));for(let c=0;c<17;c++){let l=r.getPoint(c/17),h=r.getTangent(c/17);g(i,pt(.125-c*.0028,.1-c*.0028,.215,20),c%2?t:e,l.x,l.y,l.z).quaternion.setFromUnitVectors(new L(0,1,0),h)}let o=et();o.position.set(-.45,3.05,0),i.add(o);let a=[];for(let c=0;c<9;c++){let h=[],u=[];for(let m=0;m<=26;m++){let p=m/26,x=Math.sin(Math.min(1,p*1.15+.06)*Math.PI)*.2*(m%2?.62:1)+.012,M=.42*Math.sin(p*1.5)-1.05*p*p;if(h.push(p*1.35,M-x*.55,-x,p*1.35,M,0,p*1.35,M-x*.55,x),m<26){let v=m*3;u.push(v,v+3,v+1,v+1,v+3,v+4,v+1,v+4,v+2,v+2,v+4,v+5)}}let d=new be;d.setAttribute("position",new jt(h,3)),d.setIndex(u),d.computeVertexNormals();let y=et();y.rotation.y=c/9*Math.PI*2+.3;let _=g(y,d,c%2?n:s);_.rotation.z=c%3*.16,o.add(y),a.push(_)}for(let c of[0,2.1,4.2])g(o,Ro(.1),B("#6b4526",.7),Math.cos(c)*.13,-.1,Math.sin(c)*.13);return{g:i,hojas:a}}function Z_(){let i=he(512,512,t=>{t.fillStyle="#808080",t.fillRect(0,0,512,512);for(let e=0;e<420;e++){let n=Math.random()*512,s=Math.random()*512,r=26+Math.random()*80,o=Math.random()>.5?255:0;for(let a of[0,-512])for(let c of[0,-512])t.strokeStyle=`rgba(${o},${o},${o},.12)`,t.lineWidth=3+Math.random()*6,t.beginPath(),t.moveTo(n+a,s+c),t.quadraticCurveTo(n+r/2+a,s-9+c,n+r+a,s+c),t.stroke()}});return i.colorSpace=qn,i.wrapS=i.wrapT=$e,i}function $_(i,{quieta:t=!1}={}){let e=is(1.1),n=e.domElement;n.setAttribute("aria-hidden","true"),i.prepend(n);let s=new Ln,r=new Ze(24,1,.1,90);s.fog=new Vn("#c9f1fb",15,46),s.environment=ns(),s.environmentIntensity=.62;let o=new Sn("#fff0cf",2.9);o.position.set(-5.6,6.6,.9),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.radius=5,o.shadow.normalBias=.02,Object.assign(o.shadow.camera,{left:-6,right:6,top:5,bottom:-4,near:1,far:20}),s.add(o);let a=new Sn("#fff7e6",1.15);a.position.set(1,3,8),s.add(a);let c=he(512,512,H=>{H.fillStyle="#fbe0a6",H.fillRect(0,0,512,512);for(let q=0;q<9e3;q++)H.fillStyle=`rgba(${Math.random()>.5?"196,146,78":"255,250,226"},${Math.random()*.3})`,H.fillRect(Math.random()*512,Math.random()*512,2,2)});c.wrapS=c.wrapT=$e,c.repeat.set(70,14);let l=new Zt(Ro(1,160),new ce({map:c,roughness:1}));l.position.set(0,-3,-.4),l.scale.set(40,3,7),l.receiveShadow=!0,l.material.envMap=s.environment,l.material.envMapIntensity=.26,l.material.color.setScalar(1.42),s.add(l);let h=Z_();h.repeat.set(16,12);let u=he(8,256,(H,q,$)=>{let ot=H.createLinearGradient(0,0,0,$);ot.addColorStop(0,"#0f86c4"),ot.addColorStop(.5,"#16a5cf"),ot.addColorStop(.86,"#3fd0d8"),ot.addColorStop(1,"#a5f0e4"),H.fillStyle=ot,H.fillRect(0,0,q,$)}),f=new Zt(new Ee(90,34),new te({map:u,bumpMap:h,bumpScale:2.6,roughness:.16,clearcoat:.6,envMapIntensity:.9}));f.material.userData.relieve=!0,f.rotation.x=-Math.PI/2,f.position.set(0,-.14,-19),f.receiveShadow=!0,s.add(f);let d=[0,1].map(H=>{let q=[],$=[];for(let dt=0;dt<=150;dt++){let gt=-11+dt/150*22,R=-.4-7*.295*Math.sqrt(Math.max(0,1-(gt/11.9)**2))+Math.sin(gt*1.7+H*2)*.07+Math.sin(gt*3.9+H)*.03,b=.07+.05*Math.sin(gt*5+H*3);q.push(gt,0,R-b-H*.06,gt,0,R+b),dt<150&&$.push(dt*2,dt*2+1,dt*2+2,dt*2+1,dt*2+3,dt*2+2)}let ct=new be;ct.setAttribute("position",new jt(q,3)),ct.setIndex($);let W=new Zt(ct,new Ge({color:"#fff",transparent:!0,opacity:.9,side:le,depthWrite:!1}));return W.position.y=-.12,s.add(W),W}),y=he(256,256,H=>{let q=H.createRadialGradient(128,128,0,128,128,128);q.addColorStop(0,"rgba(255,250,214,1)"),q.addColorStop(.23,"rgba(255,243,180,1)"),q.addColorStop(.26,"rgba(255,240,170,.45)"),q.addColorStop(1,"rgba(255,240,170,0)"),H.fillStyle=q,H.fillRect(0,0,256,256)}),_=new Un(new Cn({map:y,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}));s.add(_);let m=new ce({color:"#fff",emissive:"#dff4ff",emissiveIntensity:.45,roughness:1,fog:!1}),p=[[-21,2.2,-22,1],[3.2,3.9,-24,.75],[11,2.7,-22,1.15],[-.4,1.9,-26,.55]].map(([H,q,$,ot])=>{let ct=et();for(let[W,dt,gt]of[[0,0,.8],[.85,-.1,.6],[-.85,-.12,.58],[.35,.35,.55],[1.45,-.22,.36],[-1.4,-.25,.34]]){let R=new Zt(Ro(gt,24),m);R.position.set(W,dt,0),R.scale.y=.72,ct.add(R)}return ct.position.set(H,q,$),ct.scale.setScalar(ot),ct.userData.x=H,s.add(ct),ct}),x=et(),M=(H,q)=>{let $=new Re(H.map(ot=>new yt(...ot)));x.add(new Zt(new Ms($),new Ge({color:q,side:le})))};M([[-.55,0],[.6,0],[.42,-.2],[-.4,-.2]],"#e8433f"),M([[.03,.08],[.03,1.35],[.62,.08]],"#ffffff"),M([[-.03,.08],[-.03,1.15],[-.45,.08]],"#ffd84d"),x.position.set(5.5,.02,-17),s.add(x);let v=Y_();v.g.position.set(3.75,-.15,-1.5),v.g.scale.setScalar(.98),s.add(v.g);let E=.5,w={},I=(H,q,$,ot,ct,W=0,dt=1,gt=0,R=0)=>(q.position.set($,ot,ct),q.rotation.set(gt,W,R),q.scale.multiplyScalar(dt),s.add(q),H&&(w[H]={o:q,y:ot}),q);I(1733,G_(),1,-.05,-.75,.3,.93,.05,.13),I(972,V_(),.62,0,.1,.42,.9);let P=q_();P.position.set(.02,1.36,-.5),P.rotation.set(-.32,0,.14),P.scale.setScalar(.82),w[972].o.add(P),I(1709,k_(),1.78,-.03,.42,-.32,.78);let T=et();for(let[H,q,$]of[["#17b4e8",.12,0],["#c5e01c",.345,.05]]){let ot=xh(H);ot.rotation.x=Math.PI/2,ot.position.set($,q,0),T.add(ot)}let S=xh("#ff5a1f");S.rotation.set(-.32,.1,0),S.position.set(.06,.8,-.06),T.add(S),I(862,T,2.86,-.05,.38,-.3,.95);let A=I(1708,H_("#ff3f97"),-1.15,-.03,-3.6,.5,1.05);I(null,xh("#ffd21f"),4.4,-.06,-4.6,0,.8,Math.PI/2);let U=I(2838,X_(),-.52,-.02,.8,0,1.12),N=I(868,W_("#ff8a1e",.3),-.5,E,.76,0,.8);N.rotation.set(.5,.4,.35);let k=In[207]();I(207,k,1.2,.24,1.12,.1,.52,-1.02,.2);let z=In[762]();I(762,z,2.42,.24,1.12,-.35,.48);let X=I(198,kc(),3.38,-.06,1.12,.3,.62),K=new Re;for(let H=0;H<10;H++){let q=H/10*Math.PI*2,$=H%2?.05:.125;K[H?"lineTo":"moveTo"](Math.cos(q)*$,Math.sin(q)*$)}g(s,de(K,.05,.018),B("#ff7f5c",.8),.25,-.01,1.42,-Math.PI/2,0,.4);let V=0,xt=!0,_t=!0,Tt=0,Vt=0,ee=0,se=0,$t=0,F=-1,tt=[],ft=()=>{V||(V=requestAnimationFrame(D))},vt=new L,Et={1733:[0,2.62,.9],1709:[0,1.3,0],972:[0,1.75,-.5],862:[.1,1.3,0],1708:[0,.35,0],868:[0,0,0],2838:[0,.1,.62],207:[0,.3,0],762:[0,.9,0],198:[.05,.4,.4]};function Xt(H){h.offset.set(H*.006,-H*.016),d.forEach(($,ot)=>{let ct=Math.sin(H*.75+ot*1.9);$.position.z=ct*.13,$.material.opacity=.5+ct*.35}),A.position.y=-.03+Math.sin(H*1.1)*.035,A.rotation.z=Math.sin(H*.9)*.035,A.rotation.x=Math.cos(H*.8)*.04,A.rotation.y=.5+Math.sin(H*.25)*.12,p.forEach(($,ot)=>$.position.x=$.userData.x+Math.sin(H*.03+ot)*1.6),x.position.x=5.5+Math.sin(H*.045)*2.4,x.rotation.z=Math.sin(H*.8)*.04,v.hojas.forEach(($,ot)=>$.rotation.x=Math.sin(H*1.1+ot)*.05),w[1733].o.rotation.x=.05+Math.sin(H*.8)*.008;let q=F>=0?H-F:-1;N.position.y=E+(q<0?Math.sin(H*1.3)*.018:0)+(q>=0?Math.abs(Math.sin(q*4.4))*Math.max(0,1-q*.5):0),q>=0&&(N.rotation.y=.4+q*2.4*Math.max(0,1-q*.25)),q>2.1&&(F=-1)}function fe(H){Xt(H),r.position.set(se*.5,3-$t*.15,12),r.lookAt(0,1.2,0),e.render(s,r);let q=i.clientWidth,$=i.clientHeight;for(let{id:ot,el:ct}of tt){let W=Et[ot];vt.set(...W),ot===868?vt.set(0,0,0).add(N.position).add(new L(0,.36,0)):w[ot].o.localToWorld(vt),vt.project(r),ct.style.transform=`translate(${(vt.x+1)/2*q}px,${(1-vt.y)/2*$}px) translate(-50%,-50%)`}}function D(H){if(V=0,!!xt){if(H-Tt<30&&!_t){ft();return}Tt=H,_t=!1,se+=(Vt-se)*.1,$t+=(ee-$t)*.1,fe(t?0:H/1e3),t||ft()}}function ht(){let H=i.clientWidth,q=i.clientHeight;if(!H||!q)return;e.setSize(H,q),r.aspect=H/q;let $=H/q>1.9,ot=$?Math.max(3.95,9/r.aspect):Math.max(3.9,5.5/r.aspect);r.fov=2*Math.atan(ot/2/12)*180/Math.PI;let ct=q/ot;r.setViewOffset(H,q,(.5-($?.67:.5))*H+1.35*ct,-.045*q,H,q),r.updateProjectionMatrix(),_.position.set($?-3.6:-2.6,$?3.5:3.4,-24),_.scale.setScalar($?5.4:4.6),A.position.x=$?-1.15:-.75,X.position.set($?3.38:.98,$?-.06:-.14,$?1.12:1.95),_t=!0,ft()}return new ResizeObserver(ht).observe(i),ht(),e.render(s,r),e.lista.then(()=>{_t=!0,ft()}),new IntersectionObserver(([H])=>{xt=H.isIntersecting,xt&&(_t=!0,ft())}).observe(i),{canvas:n,lista:e.lista,seguir(H){tt=H,_t=!0,ft()},mouse(H,q){Vt=H,ee=q,_t=!0,ft()},saltar(){F<0&&!t&&(F=performance.now()/1e3)},foto(){return fe(0),n.toDataURL("image/webp",.84)}}}var mi=(i,t=32)=>new De(i,t,Math.round(t*.7)),Io=()=>B("#18181b",.4,{clearcoat:.35}),Ls=i=>()=>(i=i*16807%2147483647)/2147483647,Vi=(i="#f2fbff",t=.26)=>new te({color:i,roughness:.05,transparent:!0,opacity:t,clearcoat:1,side:le,envMapIntensity:1.6,depthWrite:!1}),Zf=(i,t,e,n=1024,s=512)=>he(n,s,r=>{let o=Ls(99);for(let a=0;a<e;a++){let c=a*s/e;r.fillStyle=i[a%i.length],r.fillRect(0,c,n,s/e);for(let l=0;l<26;l++){r.strokeStyle=t[l%t.length],r.lineWidth=.8+o()*2;let h=c+o()*s/e;r.beginPath();for(let u=0;u<=n;u+=32)r.lineTo(u,Math.min(c+s/e-3,Math.max(c+3,h+Math.sin(u/120+l)*4)));r.stroke()}r.fillStyle="rgba(40,18,6,.55)",r.fillRect(0,c,n,3)}});function J_(){let i=et(),t=B("#f4f5f6",.35,{clearcoat:.35}),e=Oe("#d3d4d8",.25),n=Io();g(i,Bt([[0,0],[.23,0],[.24,.015],[.24,.16]]),e),g(i,Bt([[.243,.16],[.246,.18],[.246,1.05],[.235,1.13],[.19,1.2]]),t),g(i,Bt([[.185,1.19],[.2,1.2],[.2,1.29],[.18,1.3]]),n),g(i,Bt([[.178,1.3],[.185,1.31],[.182,1.56],[.165,1.6],[0,1.605]]),e);for(let r of[.42,1])g(i,new Jt(.246,.02,10,60),n,0,r,0,Math.PI/2),g(i,rt(.14,.1,.09,.02),n,-.3,r,0);let s=g(i,ie([[-.35,1.06,0],[-.42,1,0],[-.42,.44,0],[-.35,.37,0]],.042),n);return s.scale.z=1.25,i}function vh(i,t){let e=et(),n=Oe("#d8d9dc",.22);if(g(e,Bt([[0,0],[.13,0],[.16,.02],[.185,.11],[.18,.22],[.158,.32],[.165,.39]]),B(i,.4,{clearcoat:.35})),g(e,Bt([[.166,.385],[.182,.42],[.18,.435],[.168,.43],[.15,.36],[.14,.3]]),n),t){let s=he(128,128,r=>{r.fillStyle="#6f8f2c",r.fillRect(0,0,128,128);let o=Ls(7);for(let a=0;a<900;a++)r.fillStyle=["#8fae3f","#4f6a1c","#a9bf5c"][a%3],r.fillRect(o()*128,o()*128,3,2)});g(e,new an(.158,32),new ce({map:s,roughness:1}),0,.385,0,-Math.PI/2+.1),g(e,ie([[-.02,.2,0],[.05,.5,.02],[.1,.66,.03],[.2,.74,.05]],.015),n),g(e,rt(.05,.018,.03,.008),n,.21,.747,.053,0,0,.35)}return e}function K_(){let i=et(),t=Oe("#d2d3d6",.24),e=Io();g(i,Bt([[0,0],[.33,0],[.345,.02],[.34,.1],[.32,.13]]),e),g(i,Bt([[.325,.13],[.322,.16],[.3,.5],[.255,.82],[.22,.93]]),t),g(i,Bt([[.225,.925],[.215,.96],[.12,1],[0,1.005]]),e),g(i,rt(.12,.03,.07,.012),e,.1,1,0);let n=g(i,new sn(.1,.2,24,1),t,-.27,.85,0,0,0,.95);n.scale.z=.75;let s=g(i,ie([[.18,.95,0],[.36,1,0],[.5,.92,0],[.54,.7,0],[.5,.42,0],[.4,.2,0],[.32,.14,0]],.045),e);return s.scale.z=1.3,g(i,rt(.09,.035,.02,.008),B("#e02a2a",.3,{emissive:"#c01010",emissiveIntensity:.6}),-.03,.06,.335),g(i,pt(.03,.03,.03),t,.13,.06,.32,Math.PI/2),i}function j_(){let i=et(),t=B("#e0bd7c",.6),e=B("#8d5332",.6),n=rt(.115,.035,.115,.015,3);for(let s=-3;s<4;s++)for(let r=-3;r<4;r++)Math.abs(s)+Math.abs(r)<5&&g(i,n,(s+r)%2?t:e,s*.122,.018,r*.122);return i.rotation.y=.78,i}function Q_(){let i=et(),t=B("#d98a34",.35,{clearcoat:.5});for(let e=0;e<9;e++){let n=e/8*2.7-1.35,s=Math.cos(n*.95)*.062+.022,r=g(i,mi(s,20),t,Math.sin(n)*.15,s*.9,-Math.cos(n)*.15);r.scale.set(1.05,1,.8),r.rotation.y=-n}return i}var $f=(i,t)=>{let e=he(512,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);let o=Ls(31);for(let a=0;a<1500;a++){n.fillStyle=o()>.35?t:"rgba(255,255,255,.5)";let c=.5+o()*1.5;n.fillRect(o()*s,o()*r,c,c)}});return e.wrapS=e.wrapT=$e,e.repeat.set(3,1),new te({map:e,roughness:.5,clearcoat:.25,side:le})};function t2(){let i=et(),t=$f("#5c7743","#a9bd8a"),e=Oe("#d6d7da",.22);g(i,Bt([[0,0],[.36,0],[.44,.03],[.54,.16],[.575,.27],[.58,.285]]),t),g(i,new Jt(.578,.012,8,80),e,0,.285,0,Math.PI/2);for(let s of[-1,1]){let r=g(i,de(dn(.18,.14,.04),.05,.014),t,s*.69,.25,0,Math.PI/2);g(i,rt(.08,.035,.07,.01),e,s*.595,.25,0)}let n=et();return n.position.y=.29,i.add(n),g(n,Bt([[.565,0],[.48,.07],[.3,.125],[0,.145]]),Vi("#dfeee0",.34)),g(n,new Jt(.562,.014,8,80),e,0,.004,0,Math.PI/2),g(n,pt(.05,.06,.04),t,0,.16,0),g(n,new Jt(.075,.024,10,30),t,0,.235,0).scale.x=1.35,{g:i,t:n}}function e2(){let i=et(),t=$f("#3b5135","#8ea583");g(i,Bt([[0,.01],[.24,.01],[.34,.05],[.46,.17],[.52,.29]]),t),g(i,new Jt(.52,.012,8,80),Oe("#cfd0d3",.25),0,.29,0,Math.PI/2);let e=g(i,ie([[-.5,.27,0],[-.68,.34,0],[-1,.42,0],[-1.16,.43,0]],.042),t);return e.scale.z=1.35,i}function n2(){let i=et(),t=Bt([[0,.03],[.27,.03],[.29,.05],[.3,.4],[.285,.56],[.25,.64]],96),e=t.attributes.position,n=Oe("#d5d6d9",.22),s=B("#f6f6f4",.5,{clearcoat:.2}),r=Oe("#e29a68",.25);for(let c=0;c<e.count;c++){let l=e.getY(c);if(l>.06&&l<.6){let h=1-.016*(c/9|0)%2,u=Math.atan2(e.getZ(c),e.getX(c)),f=1-.018*(Math.cos(u*32)>0?1:0);e.setX(c,e.getX(c)*f),e.setZ(c,e.getZ(c)*f)}}t.computeVertexNormals(),g(i,t,s),g(i,pt(.27,.27,.04,60),Io(),0,.015,0),g(i,Bt([[.25,.64],[.24,.66],[.225,.84],[.21,.85]]),n),g(i,Bt([[.215,.85],[.2,.89],[.1,.91],[0,.912]]),s),g(i,pt(.055,.065,.035),r,0,.925,0);let o=g(i,new sn(.1,.17,24),n,-.215,.78,0,0,0,.9);o.scale.z=.7;let a=g(i,ie([[.2,.84,0],[.34,.9,0],[.45,.82,0],[.46,.6,0],[.4,.36,0],[.29,.24,0]],.044),s);return a.scale.z=1.25,g(i,pt(.082,.082,.02,40),B("#0f0f12",.15,{clearcoat:1}),0,.24,.292,Math.PI/2),g(i,new Jt(.085,.013,10,44),r,0,.24,.3),i}function i2(){let i=et(),t=Io(),e=Vi("#ffffff",.3);g(i,Bt([[0,0],[.36,0],[.38,.02],[.37,.06],[.12,.09],[0,.09]]),t),g(i,pt(.03,.03,.5),Oe("#d0d1d4",.2),0,.32,0),g(i,Bt([[0,.52],[.05,.52],[.075,.72],[.07,.735],[0,.735]]),t);let n=et();return i.add(n),["#c98a2b","#8f5a34","#5d6b2f","#b5371f","#d9b05a","#3f5a2a"].forEach((s,r)=>{let o=r/6*Math.PI*2,a=et();a.position.set(Math.cos(o)*.235,.08,Math.sin(o)*.235),a.rotation.y=-o,n.add(a),g(a,pt(.085,.085,.27,28),e,0,.14,0),g(a,pt(.076,.076,.2,28),B(s,.95),0,.11,0);let c=g(a,pt(.092,.092,.13,28),t,0,.33,0);c.geometry=c.geometry.clone();let l=c.geometry.attributes.position;for(let h=0;h<l.count;h++)l.getY(h)>0&&l.setY(h,l.getY(h)+l.getX(h)*-.45);c.geometry.computeVertexNormals(),g(a,rt(.05,.22,.03,.01),t,.095,.08,0)}),{g:i,gira:n}}function s2(){let i=et(),t=B("#23252d",.55,{clearcoat:.15});g(i,Bt([[0,0],[.2,0],[.215,.02],[.23,.46],[.222,.47],[.2,.05]]),B("#fdf7ec",.45,{clearcoat:.5})),g(i,new Jt(.226,.012,8,60),B("#8f66f2",.4),0,.38,0,Math.PI/2);let e=(s,r,o,a,c)=>{let l=et();l.position.set(a,.1,c),l.rotation.set(s,0,r),i.add(l),g(l,pt(.017,.021,.72,14),t,0,.36,0),o(l)};e(-.1,.3,s=>{let r=dn(.17,.25,.04);for(let o of[-.045,0,.045]){let a=new Mi;a.absellipse(o,.01,.011,.075,0,Math.PI*2),r.holes.push(a)}g(s,de(r,.024,.006),t,0,.84,0)},-.07,0),e(-.06,.02,s=>{let r=g(s,new De(.11,28,16,0,Math.PI*2,Math.PI/2,Math.PI/2),(()=>{let o=t.clone();return o.side=le,o})(),0,.84,.04,-.9)},0,-.07),e(-.05,-.27,s=>{g(s,mi(.09),t,0,.82,0).scale.set(.9,1.5,.28)},.07,0);let n=Oe("#d9dadd",.2);return e(.12,-.52,s=>{for(let r=0;r<5;r++){let o=r/5*Math.PI,a=g(s,ie([[0,.7,0],[.07,.82,0],[.075,.95,0],[0,1.04,0],[-.075,.95,0],[-.07,.82,0],[0,.7,0]],.006,40),n);a.rotation.y=o}},.1,.06),e(.1,.52,s=>{g(s,mi(.085),t,0,.8,0).scale.set(.95,1.35,.3)},-.1,.05),i}function qf(i){let t=et(),e=Bt([[0,.012],[.13,.012],[.14,.03],[.152,.12],[.172,.36],[.176,.42],[.166,.42],[.16,.36],[.138,.06],[0,.05]],96),n=e.attributes.position;for(let s=0;s<n.count;s++){let r=n.getY(s),o=Math.atan2(n.getZ(s),n.getX(s));if(Math.hypot(n.getX(s),n.getZ(s))>.13&&r>.02&&r<.4){let c=1+.02*Math.cos(o*24);n.setX(s,n.getX(s)*c),n.setZ(s,n.getZ(s)*c)}}e.computeVertexNormals(),g(t,e,Vi("#3f86e6",.5)),g(t,pt(.157,.135,.27,40),new te({color:"#bfe3ff",transparent:!0,opacity:.4,roughness:.05,depthWrite:!1}),0,.19,0);for(let[s,r,o,a]of[[-.05,.32,.03,.3],[.05,.3,-.03,.8],[0,.36,-.05,1.3]])g(t,rt(.095,.095,.095,.02),Vi("#ffffff",.5),s,r,o,a,a,0);if(i){let s=g(t,pt(.095,.095,.02,36),[B("#4f9f2a",.5),new ce({map:Yf()}),new ce({map:Yf()})],.12,.44,.06,1.35,.3,.3)}return t}var r2=null,Yf=()=>r2||=he(128,128,i=>{i.fillStyle="#eaf7c4",i.fillRect(0,0,128,128);for(let t=0;t<8;t++)i.fillStyle="#a6d84a",i.beginPath(),i.moveTo(64,64),i.arc(64,64,52,t*.785+.07,t*.785+.71),i.fill()});function o2(){let i=et(),t=B("#f7f7f5",.35,{clearcoat:.5}),e=Oe("#d6d7da",.22),n=Io();g(i,Bt([[0,1.32],[.07,1.31],[.085,1.27],[.08,.9],[.07,.72],[.05,.6]].reverse()),t),g(i,new Jt(.066,.007,8,40),n,0,.7,0,Math.PI/2),g(i,pt(.036,.036,.42),e,0,.4,0),g(i,Bt([[.095,0],[.1,.02],[.075,.12],[.04,.2]]),e);for(let s of[1.14,1.03])g(i,rt(.055,.075,.025,.012),n,0,s,.078);return i}function a2(i,t){let e=et();g(e,Bt([[0,0],[.17,0],[.19,.03],[.19,.32],[.16,.38],[.16,.41]]),Vi("#f2fbff",.28)),g(e,new Jt(.163,.014,8,50),B(t,.5),0,.415,0,Math.PI/2),g(e,Bt([[.165,.425],[.17,.45],[.1,.48],[0,.485]]),Vi("#f2fbff",.4)),g(e,ie([[.17,.36,0],[.21,.4,0],[.19,.47,0]],.007),Oe("#ccc",.2));let n=Ls(t.length*5+3);return i(e,n),e}var c2=(i,t={})=>ss(i,{...t,env:.55,fuerza:2.7,sol:[-3.5,7,6],camY:4.6,dur:1.6,vista:(e,n)=>e>1.2?{alto:Math.max(4.35,4.7/e),cx:0,ly:1.13,fx:.5,fy:.5}:{alto:Math.max(6.5,4.9/e),cx:0,ly:1.32,fx:.5,fy:.28}},e=>{let n=et();n.rotation.y=-.5,e.add(n);let s=He("#8f66f2",.4),r=B("#fbf7ff",.7),o=B("#2c1f57",.5,{clearcoat:.3}),a=new te({map:Zf(["#c98a4e","#c08044","#d0945a"],["rgba(110,58,20,.25)","rgba(240,190,130,.2)"],5),roughness:.55}),c=new Zt(new Ee(16,16),new Ss({color:"#2b2140",opacity:.22}));c.rotation.x=-Math.PI/2,c.position.y=-.2,c.receiveShadow=!0,e.add(c),g(n,rt(3.75,.2,3.05,.09),B("#d9d4e6",.8),0,-.1,.1);for(let w=-4;w<5;w++)g(n,rt(.012,.01,.95,.004,2),B("#bcb5cf",.9),w*.42,.001,1.1);g(n,rt(3.1,.06,1.7,.02),a,0,.03,-.3),g(n,rt(3.1,2.3,.1,.03),r,0,1.15,-1.12),g(n,rt(.1,2.3,1.75,.03),r,-1.5,1.15,-.3),g(n,rt(.1,2.3,1.75,.03),B("#e6d9ff",.6,{emissive:"#b9a0f0",emissiveIntensity:.28}),1.5,1.15,-.3),g(n,rt(3.3,.12,1.98,.04),o,0,2.36,-.3),g(n,rt(3.1,.5,.12,.03),o,0,2.12,.53),g(n,rt(.12,1.9,.12,.02),s,.5,.95,.53),g(n,rt(.14,1.9,.12,.02),s,-1.48,.95,.53),g(n,rt(.14,1.9,.12,.02),s,1.48,.95,.53),g(n,rt(1.95,.42,.12,.03),s,-.48,.21,.53);let l=he(1024,220,(w,I,P)=>{w.fillStyle="#ffd84d",w.fillRect(0,0,I,P),w.fillStyle="#2c1f57",w.textAlign="center",w.textBaseline="middle",w.letterSpacing="-3px",w.font="700 150px Outfit, Arial",w.fillText("Tu negocio",I/2,P/2+8)});g(n,rt(2.3,.52,.1,.04),B("#ffd84d",.5,{clearcoat:.4}),0,2.76,.5),g(n,new Ee(2.2,.47),new ce({map:l,roughness:.6}),0,2.76,.552);for(let w of[-.8,.8])g(n,pt(.025,.025,.3),o,w,2.5,.48);let h=13,u=et();u.position.set(0,2.04,.58),n.add(u);for(let w=0;w<h;w++){let I=w%2?r:s,P=3.2/h,T=(w-(h-1)/2)*P;g(u,rt(P+.002,.03,.78,.008,2),I,T,-.17,.35,.46);let S=new Re;S.moveTo(-P/2,0),S.lineTo(P/2,0),S.lineTo(P/2,-.08),S.absarc(0,-.08,P/2,0,Math.PI,!0),S.lineTo(-P/2,0),g(u,de(S,.03,.006),I,T,-.33,.7)}let f=B("#e7dcff",.5);for(let w of[.62,1.24])g(n,rt(1.8,.05,.42,.015),f,-.48,w,.1);g(n,rt(2.9,.05,.34,.015),f,0,1.24,-.88),g(n,rt(2.9,.05,.34,.015),f,0,.62,-.88);let d=(w,I,P,T,S,A=.3)=>{let U=et(),N=In[w]();U.add(N),U.scale.setScalar(S);let k=new An().setFromObject(U);return U.position.set(I,P-k.min.y,T),U.rotation.y=A,n.add(U),U};d(744,-1.12,.645,.12,.4),d(2032,-.66,.645,.14,.42,.2),d(212,-.27,.645,.12,.4),d(1393,.12,.645,.12,.4),d(1705,-1.1,1.265,.12,.4),d(302,-.68,1.265,.14,.36,.5),d(2049,-.2,1.265,.12,.4,.2),d(905,.2,1.265,.14,.33,.2),d(1428,1.12,1.265,-.86,.4),d(806,.75,1.265,-.86,.4),d(207,1.1,.645,-.86,.4),d(762,.78,.645,-.86,.38),g(n,new Ee(1.84,1.5),Vi("#dff2ff",.13),-.48,1.17,.56).castShadow=!1;let y=new Mn("#ffe2a8",5,4,1.6);y.position.set(-.2,1.85,-.05),n.add(y);for(let w of[-1,-.4,.2])g(n,mi(.05),new Ge({color:"#fff0c0",toneMapped:!1}),w,1.8,.1).castShadow=!1;let _=et();_.position.set(1.41,0,.56),n.add(_),g(_,rt(.07,1.82,.05,.015),o,-.82,.93,0),g(_,rt(.07,1.82,.05,.015),o,-.035,.93,0),g(_,rt(.8,.08,.05,.015),o,-.42,1.8,0),g(_,rt(.8,.34,.05,.015),o,-.42,.19,0),g(_,new Ee(.74,1.45),Vi("#dff2ff",.16),-.42,1.06,0).castShadow=!1,g(_,pt(.018,.018,.3),Oe("#e6c26a",.2),-.74,.95,.06);let m=he(256,128,(w,I,P)=>{w.fillStyle="#1f9d57",w.fillRect(0,0,I,P),w.fillStyle="#fff",w.textAlign="center",w.textBaseline="middle",w.font="700 54px Outfit, Arial",w.fillText("Abierto",I/2,P/2+3)}),p=et();p.position.set(-.42,1.5,.05),_.add(p),g(p,rt(.42,.22,.025,.01),[1,1,1,1,0,1].map(w=>w?B("#1f9d57",.5):new ce({map:m})),0,-.13,0);let x=new ce({map:wi(1024,654,"#cdaa81",{dibujo:Mh}),roughness:.9}),M=new ce({map:wi(512,330,"#cdaa81"),roughness:.9}),v=He("#8a63f5",.3),E=[];for(let[w,I,P,T,S]of[[-1.18,0,1.22,.74,.22],[-.36,0,1.3,.66,-.1],[-.86,.475,1.23,.62,.1]]){let A=et();A.position.set(w,I,P),A.rotation.y=S,g(A,new Fe(T,T*.64,T*.72),[M,M,M,M,x,M],0,T*.32,0),g(A,rt(T+.006,.006,.07,.003,1),v,0,T*.64+.002,0),n.add(A),E.push(A)}for(let w of[1.62,.46]){let I=et();I.position.set(w,0,.98),n.add(I),g(I,Bt([[0,0],[.12,0],[.16,.26],[.15,.27],[.13,.24]]),B("#ff8a5c",.6));let P=[B("#3fae5a",.7),B("#5cc873",.7)];for(let T=0;T<16;T++){let S=T*2.4,A=.03+T%4*.035;g(I,mi(.075,14),P[T%2],Math.cos(S)*A*1.3,.32+T%5*.055,Math.sin(S)*A*1.3).scale.set(.8,1.2,.8)}}return{pose(w,I){p.rotation.z=Math.sin(w*1.4)*.07,u.rotation.x=Math.sin(w*.9)*.012,n.rotation.y=-.5+Math.sin(w*.35)*.07,E.forEach((P,T)=>{let S=I>=0?Math.max(0,Math.sin(Math.min(1,Math.max(0,I*1.7-T*.3))*Math.PI)):0;P.position.y=[0,0,.475][T]+S*.4,P.scale.set(1+S*.03,1+S*.05,1+S*.03)})}}}),Jf=(i,t)=>e=>e>1.25?{alto:Math.max(3.5,i/e),cx:0,ly:t,fx:.5,fy:.74}:{alto:Math.max(3.3,(i-.1)/e),cx:0,ly:t,fx:.5,fy:.73},l2=(i,t={})=>ss(i,{...t,env:.5,fuerza:2.9,sol:[4.5,4.6,3.4],camY:2.6,dur:4.2,vista:Jf(5.2,.55)},e=>{e.fog=new Vn("#ffc98f",16,42);let n={},s=Ls(12),r=(A,U,N,k,z,X,K)=>{let V=new Zt(mi(1,80),new ce({color:A,roughness:1}));return V.position.set(U,N,k),V.scale.set(z,X,K),e.add(V),V};r("#8fbf4d",-3,-4.2,-14,15,4.5,5),r("#74ab45",7,-4.4,-12,13,4.7,4),r("#a9cc5c",0,-5,-19,26,6.1,5);let o=B("#7b4e2c",.9);for(let A=0;A<9;A++)g(e,pt(.05,.06,1.1,10),o,-6.4+A*1.6,.2+Math.sin(A)*.04,-9.6,0,0,Math.sin(A*3)*.04).castShadow=!1;for(let A of[.35,.58])g(e,pt(.011,.011,15,6),B("#6d6459",.6),0,A,-9.6,0,0,Math.PI/2).castShadow=!1;let a=et();a.position.set(3.9,.15,-11),e.add(a),g(a,Bt([[.45,-.3],[.26,.1],[.2,.6],[.3,1]],20),o);for(let[A,U,N]of[[0,1.7,.85],[-.8,1.45,.62],[.8,1.5,.66],[-.35,2.15,.6],[.45,2.1,.58]]){let k=g(a,mi(N,24),B("#4f8f3a",.95),A,U,0);k.scale.y=.72}let c=he(256,256,A=>{let U=A.createRadialGradient(128,128,0,128,128,128);U.addColorStop(0,"rgba(255,246,205,1)"),U.addColorStop(.2,"rgba(255,232,160,1)"),U.addColorStop(.23,"rgba(255,214,130,.5)"),U.addColorStop(1,"rgba(255,200,110,0)"),A.fillStyle=U,A.fillRect(0,0,256,256)}),l=new Un(new Cn({map:c,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}));l.position.set(1.7,2.5,-23),l.scale.setScalar(6.5),e.add(l);let h=Zf(["#b9763f","#ad6b36","#c4834a","#b27040"],["rgba(92,44,14,.28)","rgba(238,184,124,.2)","rgba(70,32,10,.18)"],5);h.wrapS=$e,h.repeat.set(2,1);let u=new te({map:h,roughness:.5,clearcoat:.2});g(e,new Fe(12,.16,3),[u,u,u,u,B("#96592d",.6),u],0,-.08,.1);let f=(A,U,N,k,z,X,K=0)=>(U.position.set(N,0,k),U.rotation.y=K,U.scale.multiplyScalar(z),e.add(U),n[A]={o:U,a:X},U),d=f(1438,J_(),-1.02,.02,.92,[0,1.76,0]),y=f(1426,vh("#a884ec",!0),-.3,.62,.95,[-.02,-0,.3]);n[1426].a=[0,.1,.32];let _=vh("#ff3f86"),m=vh("#f5f6f7");_.position.set(.18,0,.3),m.position.set(-.62,0,.82),_.scale.setScalar(.9),m.scale.setScalar(.9),e.add(_,m);let p=f(414,j_(),1.02,.05,.95,[.35,.05,.5],.78),x=f(1362,K_(),1.02,.03,1,[0,1.17,0],.25);x.position.y=.036;let M=In[744]();f(744,M,1.98,-.12,.84,[0,.78,0],.1),M.position.set(1.98,.505,-.12);let v=In[1428]();f(1428,v,-1.86,-.05,.92,[0,.02,.25]),v.position.y=.665;let E=et();E.position.set(1.72,0,.86),e.add(E),g(E,Bt([[0,.01],[.24,.01],[.36,.05],[.37,.06],[.25,.035],[0,.03]]),B("#fffaf0",.3,{clearcoat:.7})),[[-.12,.05,.06,.3],[.13,.05,0,2.2],[0,.13,.06,1.1]].forEach(([A,U,N,k])=>{let z=Q_();z.position.set(A,U,N),z.rotation.y=k,E.add(z)});let w=g(e,rt(.34,.02,.5,.008),B("#f7f2ff",.9),-1.72,.011,.84,0,.3);g(e,rt(.05,.022,.5,.008),B("#8f66f2",.9),-1.72,.012,.84,0,.3);let I=rs(e,-.3,.5,.6,5,.8),P=rs(e,.74,.98,.03,4,.8),T=g(e,pt(.014,.01,1,10),new te({color:"#d8f2ff",transparent:!0,opacity:.75,roughness:.05}),0,0,0);T.castShadow=!1,T.visible=!1;let S=A=>(A=Math.min(1,Math.max(0,A)),A*A*(3-2*A));return{cosas:n,pose(A,U){I(A),P(A);let N=U<0?0:S(U/.24)*(1-S((U-.76)/.24)),k=U<0?0:S((U-.2)/.14)*(1-S((U-.66)/.12));if(d.position.set(-1.02-.16*N,.62*N,.02+.58*N),d.rotation.z=-1.38*k,d.position.y+=.28*k,d.position.x+=-.28*k,T.visible=k>.96,T.visible){let z=d.localToWorld(new L(.05,1.6,0)),X=.37;T.position.set(z.x,(z.y+X)/2,z.z),T.scale.y=Math.max(.01,z.y-X)}}}}),h2=(i,t={})=>ss(i,{...t,env:.6,fuerza:2.5,sol:[-4.2,5.6,5],camY:2.5,dur:1.9,vista:Jf(5.3,.6)},e=>{let n={},s=he(1024,1024,(S,A)=>{S.fillStyle="#ffc9b8",S.fillRect(0,0,A,A);let U=6,N=A/U;for(let k=0;k<U*2;k++)for(let z=-1;z<U;z++){let X=z*N+k%2*N/2;S.fillStyle=["#ffb9a4","#ffb39d","#ffbda9","#ffb6a0"][(z*7+k*3+8)%4],S.beginPath(),S.roundRect(X+4,k*N/2+4,N-8,N/2-8,6),S.fill(),S.fillStyle="rgba(255,255,255,.14)",S.fillRect(X+8,k*N/2+7,N-16,5)}});s.wrapS=s.wrapT=$e,s.repeat.set(4.2,1.9);let r=g(e,new Ee(16,7),new te({map:s,roughness:.35,clearcoat:.4}),0,2.9,-1.35);r.castShadow=!1;let o=he(1024,256,(S,A,U)=>{S.fillStyle="#f7f4f1",S.fillRect(0,0,A,U);let N=Ls(5);for(let k=0;k<26;k++){S.strokeStyle=`rgba(150,140,150,${.08+N()*.16})`,S.lineWidth=1+N()*3;let z=N()*A,X=N()*U;S.beginPath(),S.moveTo(z,X);for(let K=0;K<7;K++)S.lineTo(z+=20+N()*60,X+=(N()-.5)*60);S.stroke()}});o.wrapS=$e,o.repeat.x=2;let a=new te({map:o,roughness:.2,clearcoat:.5});g(e,new Fe(14,.14,2.9),a,0,-.07,.1),g(e,new Fe(14,2,2.7),B("#3d7a6b",.55),0,-1.14,.06);let c=(S,A,U,N,k,z,X=0)=>(A.position.set(U,0,N),A.rotation.y=X,A.scale.multiplyScalar(k),e.add(A),S&&(n[S]={o:A,a:z}),A);g(e,rt(1.35,.05,1.05,.03),B("#141417",.12,{clearcoat:1}),.2,.02,.38);for(let S of[.3,.2])g(e,new Jt(S,.008,8,60),new Ge({color:"#ff5a2a",toneMapped:!1}),.2,.049,.38,Math.PI/2).castShadow=!1;let l=c(1368,e2(),.2,.38,.98,[.05,.06,.56],.5);l.position.y=.06;let h=["#ff8a1e","#e8352e","#57b947","#ffd23a","#7cc95a"].map(S=>B(S,.45,{clearcoat:.4})),u=Ls(77),f=[];for(let S=0;S<34;S++){let A=u()*6.28,U=Math.sqrt(u())*.3,N=g(l,S%5===0?pt(.05,.05,.022,20):S%5===2?mi(.042,16):rt(.085,.05,.05,.014,2),h[S%5],Math.cos(A)*U,.1+U*.3+u()*.06,Math.sin(A)*U,u()*3,u()*3,u()*3);f.push({m:N,y:N.position.y,x:N.position.x,h:.55+u()*.5,d:u()*.12,g:u()*9})}let d=t2();c(1350,d.g,-1.38,.5,.9,[0,.66,0],.25);let y=c(1363,n2(),-.72,-.42,1.06,[0,1.03,0],.35),_=i2();c(914,_.g,1.4,-.28,.98,[0,.86,0]),c(909,s2(),-1.86,-.5,1,[0,1.27,0]);let m=c(103,qf(!0),1.28,.78,.95,[.2,.02,.24]),p=qf();p.position.set(1.68,0,.62),p.scale.setScalar(.95),e.add(p);let x=c(1346,o2(),2.16,-.2,.92,[0,1.42,0]);g(e,Bt([[0,.01],[.12,.01],[.15,.34],[.145,.34],[.115,.02]]),Vi("#eef8ff",.3),2.16,0,-.2),g(e,rt(2.5,.07,.4,.02),B("#c98a4e",.6),1.1,1.72,-1.12);let M=(S,A,U)=>{let N=a2(A,U);return N.position.set(S,1.755,-1.1),N.scale.setScalar(.9),e.add(N),N},v=M(.25,(S,A)=>{let U=B("#f0cf85",.7);for(let N=0;N<46;N++)g(S,new Jt(.03,.013,6,12,4),U,(A()-.5)*.22,.04+A()*.26,(A()-.5)*.22,A()*6,A()*6,0)},"#e23b33");M(.72,(S,A)=>{let U=B("#6b3a1e",.5,{clearcoat:.4});for(let N=0;N<80;N++){let k=g(S,mi(.024,10),U,(A()-.5)*.24,.03+A()*.24,(A()-.5)*.24);k.scale.x=1.4}},"#2f6fe0"),n[968]={o:v,a:[0,.62,0]};let E=et();E.position.set(1.95,1.755,-1.1),e.add(E),g(E,Bt([[0,0],[.12,0],[.16,.22],[.15,.23]]),B("#fff7ea",.5));let w=[];for(let S=0;S<16;S++){let A=S*2.4,U=.28+S%4*.1,N=g(E,ie([[0,.2,0],[Math.cos(A)*.14,.34,Math.sin(A)*.08],[Math.cos(A)*(.14+U*.4),.3-U*.5,Math.sin(A)*.1+.06]],.008,12),B("#4fa35a",.8));for(let k of[.35,.6,.85,1])g(E,mi(.05,12),B(S%2?"#4fb567":"#6fcf7f",.6),Math.cos(A)*(.14+U*.4)*k,.34-(U*.5+.04)*k*k,(Math.sin(A)*.1+.06)*k+.02).scale.set(1,.75,.35)}let I=g(e,mi(.1),B("#7cc13c",.4,{clearcoat:.3}),.98,.09,1.02);I.scale.x=1.2;let P=rs(e,.2,.5,.38,5,1.1),T=S=>(S=Math.min(1,Math.max(0,S)),S*S*(3-2*S));return{cosas:n,pose(S,A){_.gira.rotation.y=S*.3,P(S);let U=A<0?0:Math.sin(Math.min(1,A*3.2)*Math.PI);l.position.y=.06+U*.2,l.rotation.z=-U*.22,f.forEach(N=>{let k=A<0?0:Math.min(1,Math.max(0,(A-.12-N.d)/.62));N.m.position.y=N.y+Math.sin(k*Math.PI)*N.h*1.15,k>0&&k<1&&(N.m.rotation.x+=.18,N.m.rotation.z+=.13)}),d.t.position.y=.29+Math.max(0,Math.sin(S*7))*.006}}});var Po=(i,t=24)=>new De(i,t,Math.round(t*.7)),ye=Math.PI,Hc=i=>()=>(i=i*16807%2147483647)/2147483647,Hi=()=>B("#1c1d22",.5),wr=(i,t={})=>B(i,.78,{sheen:.4,side:le,...t}),Yn=(i,t,e)=>{let n=[],s=[];for(let o=0;o<=e;o++)for(let a=0;a<=t;a++)n.push(...i(a/t,o/e));for(let o=0;o<e;o++)for(let a=0;a<t;a++){let c=o*(t+1)+a;s.push(c,c+1,c+t+1,c+1,c+t+2,c+t+1)}let r=new be;return r.setAttribute("position",new jt(n,3)),r.setIndex(s),r.computeVertexNormals(),r};function u2(){let i=et(),t=3.1,e=2.3,n=1.95,s=wr("#50545f"),r=wr("#3d414b"),o=Oe("#cfd2d8",.3);for(let h of[-1,1])for(let u of[-1,1])g(i,rt(.075,n,.075,.01),o,h*t/2,n/2,u*e/2),g(i,rt(.17,.03,.17,.01),o,h*t/2,.015,u*e/2);g(i,Yn((h,u)=>{let f=h*2-1,d=u*2-1,y=Math.max(Math.abs(f),Math.abs(d));return[f*(t/2+.08),n+.2+.78*(1-y)**1.12,d*(e/2+.08)]},40,40),s);let a=(h,u,f,d)=>{let y=g(i,Yn((_,m)=>[(_-.5)*h,-.24*m-.025*m*Math.abs(Math.sin(_*ye*6)),.012*Math.sin(_*ye*6)*m],48,3),s,u,n+.205,f);y.rotation.y=d};for(let h of[-1,1])a(t+.16,0,h*(e/2+.08),0),a(e+.16,h*(t/2+.08),0,ye/2);let c=new te({color:"#d9e6e4",roughness:.1,transparent:!0,opacity:.3,clearcoat:1,side:le,depthWrite:!1}),l=(h,u,f,d,y)=>{let _=et();_.position.set(u,0,f),_.rotation.y=d,i.add(_);let m=y?.5:0,p=.55,x=.62,M=1.45,v=(E,w)=>.02*Math.sin(E*w);if(!y){g(_,Yn((E,w)=>[(E-.5)*h,w*(n+.1),v(E,26)],60,2),r);return}g(_,Yn((E,w)=>[-h/2+E*(h/2-p),w*(n+.1),v(E,9)],16,2),r),g(_,Yn((E,w)=>[p+E*(h/2-p),w*(n+.1),v(E,9)],16,2),r),g(_,Yn((E,w)=>[-p+E*2*p,w*x,0],2,2),r),g(_,Yn((E,w)=>[-p+E*2*p,M+w*(n+.1-M),0],2,2),r),g(_,Yn((E,w)=>[-p+E*2*p,x+w*(M-x),0],1,1),c).castShadow=!1;for(let E of[-1,1])g(_,rt(.025,M-x,.02,.005),Hi(),E*p,(x+M)/2,0)};return l(t,0,-e/2,0,!1),l(e,-t/2,0,ye/2,!0),l(e,t/2,0,ye/2,!0),i}function Kf(i,t){let e=et(),n=1.02,s=1.22,r=x=>Math.cos(x*ye/2)**.72,o=x=>Math.sin(x*ye/2)**.92*s,a=x=>1/(Math.abs(Math.cos(x))**3.4+Math.abs(Math.sin(x))**3.4)**(1/3.4),c=(x,M,v=1)=>{let E=n*r(M)*(1+(a(x)-1)*(1-M*.8))*v;return[Math.sin(x)*E,o(M)*(v>1?1+(v-1)*.5:1),Math.cos(x)*E]},l=[wr(i),wr(t)],h=wr("#24262d");for(let x=0;x<4;x++)g(e,Yn((M,v)=>c((x-.5+M)*ye/2,v*.985),22,22),l[x%2]);g(e,Yn((x,M)=>c(x*ye*2,M*.11,1.012),90,3),h);let u=.7,f=x=>.56*Math.sqrt(Math.max(0,1-(x/u)**2.6)),d=(x,M,v)=>c((x*2-1)*f(M*u),.06+M*(u-.06),v),y=new ce({color:"#1a2030",emissive:"#ff9d3c",emissiveIntensity:.07,roughness:1,side:le});g(e,Yn((x,M)=>d(x,M,1.02),24,24),y).castShadow=!1,e.userData.den=y;let _=[];for(let x=0;x<=14;x++)_.push(d(0,x/14,1.03));for(let x=13;x>=0;x--)_.push(d(1,x/14,1.03));g(e,ie(_,.018,70),B("#f1ead9",.6));let m=g(e,pt(.05,.05,.5,16),l[0],0,0,0,0,0,ye/2),p=c(0,u+.04,1.06);m.position.set(...p);for(let x=0;x<4;x++){let M=[];for(let v=0;v<=16;v++)M.push(c((x+.5)*ye/2,v/16*.97,1.025));g(e,ie(M,.016,40),Hi());for(let v of[.25,.5,.75])g(e,rt(.05,.05,.05,.012),Hi(),...c((x+.5)*ye/2,v,1.03))}g(e,pt(.09,.11,.06,24),Hi(),0,s+.02,0);for(let x=0;x<4;x++){let M=c((x+.5)*ye/2,0,1),v=M[0]*1.32,E=M[2]*1.32;g(e,ie([[M[0],.2,M[2]],[v,.01,E]],.006,4),B("#f2f2ee",.6)),g(e,pt(.012,.012,.1,8),B("#ffb52e",.5),v,.03,E,.3)}return e}function Sh(i,t){let e=et(),n=t==="beige"?B("#cdb894",.45):Hi(),s=wr(i),r=(c,l)=>g(e,ie([c,c.map((h,u)=>(h+l[u])/2),l],.015,6),n),o=.27,a=.24;for(let c of[-1,1]){r([-o,.02,c*a],[o,.5,c*a]),r([o,.02,c*a],[-o,.5,c*a]),r([c*o,.02,-a],[c*o,.5,a]),r([c*o,.02,a],[c*o,.5,-a]),r([c*o,.48,-a],[c*o*.96,1.1,-a-.13]);for(let l of[-1,1])g(e,pt(.028,.032,.035,14),Hi(),c*o,.018,l*a)}if(g(e,Yn((c,l)=>[(c-.5)*2*o,.51-.05*Math.sin(c*ye)*Math.sin(l*ye),a-l*2*a],12,10),s),g(e,Yn((c,l)=>{let h=c*2-1;return[h*o,.5+l*.62,-a-l*.13-.045*(1-h*h)*Math.sin(Math.min(1,l*1.2)*ye*.8)]},14,12),s),g(e,rt(.02,.3,.3,.01),s,-o-.03,.36,0),t==="flor"){let c=Hc(12);for(let l=0;l<26;l++){let h=c()*2-1,u=c()*.5,f=g(e,new an(.026,5),B(["#f6e8c9","#e6b04c","#7fb08a"][l%3],.9,{side:le}),h*o*.9,.53+u,-a-u*.21+.004);f.castShadow=!1}}return e}function f2(){let i=et(),t=B("#f6f7fb",.35,{clearcoat:.4}),e=new ce({color:"#fffaf0",emissive:"#ffd48a",emissiveIntensity:1.5,roughness:.6});i.userData.l=e,g(i,ie([[0,0,0],[.05,-.05,0],[.03,-.11,0],[0,-.14,0],[0,-.2,0]],.009,24),Oe("#c9ccd2",.25)),g(i,pt(.05,.06,.12,24),t,0,-.25,0),g(i,Bt([[0,-.31],[.13,-.32],[.16,-.36],[.13,-.4],[0,-.41]]),t),g(i,pt(.11,.11,.01,30),B("#23304f",.2,{clearcoat:1}),0,-.318,0);for(let s=0;s<4;s++){let r=et();r.rotation.y=s*ye/2+.4,i.add(r),g(r,Po(.13,26),t,.15,-.47,0,0,0,.75).scale.set(1,.22,.95);let a=g(r,Po(.118,26),e,.142,-.486,0,0,0,.75);a.scale.set(1,.22,.95),a.castShadow=!1}let n=g(i,Po(.075),e,0,-.5,0);return n.castShadow=!1,i}function d2(){let i=et(),t=Oe("#d4d6da",.22),e=Hi(),n=He("#ff8a1e",.35),s=he(256,256,(c,l)=>{c.fillStyle="#d9b27a",c.fillRect(0,0,l,l);for(let h=1;h<11;h++)c.strokeStyle=`rgba(120,72,30,${.25+h%3*.12})`,c.lineWidth=3,c.beginPath(),c.ellipse(128,128,h*11.5,h*11,h,0,7),c.stroke()});g(i,pt(.43,.48,.62,40),B("#7a5233",.95),0,.31,0),g(i,new an(.425,40),B("#fff",.85,{map:s}),0,.622,0,-ye/2);for(let c=0;c<22;c++){let l=c/22*ye*2;g(i,rt(.04,.6,.03,.01),B(c%2?"#66422a":"#8a5f3c",.95),Math.cos(l)*.455,.31,Math.sin(l)*.455,0,-l)}let r=et();r.position.y=.62,i.add(r);for(let c=0;c<4;c++){let l=c*ye/2+ye/4;g(r,ie([[Math.cos(l)*.11,.12,Math.sin(l)*.11],[Math.cos(l)*.2,.06,Math.sin(l)*.2],[Math.cos(l)*.23,.005,Math.sin(l)*.23]],.014,10),t);let h=g(r,rt(.2,.05,.012,.004),t,Math.cos(l)*.16,.2,Math.sin(l)*.16);h.rotation.y=-l}g(r,pt(.12,.12,.08,36),t,0,.12,0),g(r,pt(.07,.08,.05,30),e,0,.18,0),g(r,pt(.042,.042,.03,24),e,.02,.12,.125,ye/2),g(r,pt(.022,.022,.14,14),B("#d8a93d",.35),.17,.12,.06,0,0,ye/2),g(r,pt(.038,.038,.09,10),n,.27,.12,.06,0,0,ye/2);let o=et();o.position.y=.23,r.add(o),g(o,Bt([[0,0],[.2,0],[.235,.03],[.24,.22],[.25,.235],[.23,.235]]),t);let a=g(o,Bt([[.235,.235],[.18,.3],[.09,.33],[0,.335]]),new te({color:"#e9f3f3",roughness:.05,transparent:!0,opacity:.4,clearcoat:1,side:le,depthWrite:!1}));a.castShadow=!1,g(o,new Jt(.237,.008,8,50),t,0,.237,0,ye/2),g(o,pt(.035,.02,.05,20),e,0,.36,0);for(let c of[-1,1])g(o,ie([[c*.235,.19,-.06],[c*.33,.23,-.05],[c*.33,.23,.05],[c*.235,.19,.06]],.018,16),e);return i}function p2(){let i=et(),t=B("#17181c",.22,{clearcoat:1,clearcoatRoughness:.12,side:le}),e=Oe("#cfd2d8",.22),n=Hi(),s=.47,r=.98,o=1;g(i,Bt([[0,-.3],[.16,-.295],[.3,-.24],[.41,-.13],[s,0],[s+.012,.01],[s-.012,.012],[.4,-.12],[.29,-.22],[0,-.27]],72),t,0,r,0);for(let _ of[-1,1])g(i,rt(.13,.03,.16,.012),n,_*(s+.05),r-.02,0),g(i,rt(.03,.05,.16,.012),n,_*(s+.11),r-.03,0);let a=et();a.position.set(.05,r-.4,-s-.13),a.rotation.x=-1.32,i.add(a),g(a,Bt([[s+.008,0],[s,.05],[.42,.17],[.29,.26],[.12,.3],[0,.305]],72),t,0,0,s),g(a,ie([[-.13,.28,s],[-.09,.36,s],[.09,.36,s],[.13,.28,s]],.017,20),n),g(a,pt(.05,.05,.012,24),e,.22,.285,s,0,0,-.45);for(let _ of[-1,1]){for(let m of[-1,1])g(i,ie([[_*.2,r-.24,m*.16],[_*.3,.5,m*.24],[_*.4,.03,m*.32]],.023,12),e),g(i,pt(.035,.035,.05,16),n,_*.2,r-.25,m*.16);g(i,pt(.026,.026,.05,14),n,_*.402,.03,.322),g(i,pt(.12,.12,.055,30),n,_*.45,.12,-.33,0,0,ye/2),g(i,pt(.05,.05,.06,20),e,_*.45,.12,-.33,0,0,ye/2)}g(i,pt(.012,.012,.9,10),e,0,.12,-.33,0,0,ye/2);for(let _ of[-1,1])g(i,pt(.008,.008,.7,8),e,0,.34,_*.27,0,0,ye/2);for(let _=0;_<9;_++)g(i,pt(.005,.005,.54,6),e,(_-4)*.08,.34,0,ye/2);g(i,Bt([[0,0],[.12,0],[.24,.05],[.25,.06],[.12,.015],[0,.015]],40),B("#c3c9d3",.4,{metalness:.4}),0,.35,0);let c=new ce({color:"#3a1208",emissive:"#ff4a12",emissiveIntensity:1.3,roughness:1});i.userData.br=c;let l=Hc(61);for(let _=0;_<46;_++){let m=l()*6.28,p=Math.sqrt(l())*.33,x=g(i,new cr(.032+l()*.026),_%4?c:B("#2a2524",1),Math.cos(m)*p,r-.15+l()*.04,Math.sin(m)*p,l()*3,l()*3);x.castShadow=!1}for(let _=0;_<17;_++){let m=(_/16-.5)*.84,p=Math.sqrt(.198-m*m)*2;g(i,pt(.0055,.0055,p,6),e,m,r+.005,0,ye/2)}g(i,new Jt(.445,.008,8,60),e,0,r+.005,0,ye/2);let h=B("#a8472a",.5,{clearcoat:.5}),u=B("#7b3a20",.6,{clearcoat:.35}),f=B("#f0dfc0",.7);for(let _=0;_<4;_++)g(i,new ve(.032,.15,8,16),h,-.32+_*.082,r+.045,.1,ye/2,0,.12);for(let _ of[-.08,.1]){g(i,rt(.36,.05,.14,.022),u,.17,r+.04,_+.03);for(let m=0;m<5;m++)g(i,pt(.011,.011,.152,10),f,.04+m*.066,r+.05,_+.03,ye/2)}let d=g(i,Po(.043),B("#d13b2c",.4,{clearcoat:.6}),-.2,r+.04,-.17);d.scale.y=.7;let y=g(i,Po(.043),B("#5a9e3a",.4,{clearcoat:.6}),-.06,r+.04,-.22);return y.scale.y=.8,i}function Vc(i,t){let e=et();g(e,pt(.05,.08,.5,10),B("#5a3d28",.95),0,.2,0);let n=B(t,.95);for(let s=0;s<5;s++){let r=g(e,new sn(.62-s*.105,.72,11),n,0,.62+s*.38,0,0,s*1.3);r.castShadow=s<3}return e.scale.setScalar(i),e}var m2={gazebo:u2,carpa1:()=>Kf("#ff7a1c","#e8640c"),carpa2:()=>Kf("#2f7d5a","#276a4d"),silla1:()=>Sh("#2c2e35"),silla2:()=>Sh("#eadfc6","beige"),silla3:()=>Sh("#263a78","flor"),lampara:f2,anafe:d2,chulengo:p2};async function g2(i,t={}){let e={},n=performance.now();for(let[r,o]of Object.entries(m2))Ti(e[r]=o()),performance.now()-n>10&&(await new Promise(a=>setTimeout(a)),n=performance.now());let s=()=>{};return ss(i,{...t,expo:1.08,env:.5,fuerza:2.1,sol:[-5.5,5.2,5.5],camY:3,dur:1.6,vista:(r,o)=>{let a=o>900;return s(a),a?{alto:Math.max(4.75,10.6/r),cx:0,ly:1.62,fx:.5,fy:.5}:{alto:5.6/r,cx:0,ly:5.6/r/2-2.35,fx:.5,fy:.5}}},r=>{let o={},a=r.children.find(F=>F.isDirectionalLight);a.color.set("#ffd2a0"),Object.assign(a.shadow.camera,{left:-7,right:7,top:6,bottom:-5,far:26}),a.shadow.camera.updateProjectionMatrix(),r.fog=new Vn("#e9a987",16,60);let c=he(16,1024,(F,tt,ft)=>{let vt=F.createLinearGradient(0,0,0,ft);[[0,"#0f3346"],[.4,"#17495d"],[.62,"#3b7480"],[.76,"#c08d7c"],[.86,"#f7b483"],[1,"#ffd9a0"]].forEach(([Et,Xt])=>vt.addColorStop(Et,Xt)),F.fillStyle=vt,F.fillRect(0,0,tt,ft)}),l=new Zt(new Ee(120,34),new Ge({map:c,fog:!1,toneMapped:!1}));l.position.set(0,16.5,-34),r.add(l);let h=he(128,128,F=>{let tt=F.createRadialGradient(64,64,0,64,64,64);tt.addColorStop(0,"rgba(255,246,214,1)"),tt.addColorStop(.2,"rgba(255,226,160,.9)"),tt.addColorStop(.28,"rgba(255,196,120,.4)"),tt.addColorStop(1,"rgba(255,170,100,0)"),F.fillStyle=tt,F.fillRect(0,0,128,128)}),u=new Un(new Cn({map:h,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}));r.add(u);let f=Hc(77),d=(F,tt,ft,vt,Et,Xt)=>{let fe=Hc(Et),D=[fe()*6,fe()*6,fe()*6,fe()*6],ht=new Re;ht.moveTo(-45,-3);for(let q=0;q<=240;q++){let $=-45+q/240*90;ht.lineTo($,tt+ft*(.5+.28*Math.sin($*.19*Xt+D[0])+.17*Math.sin($*.47*Xt+D[1])+.07*Math.sin($*1.3*Xt+D[2])+.03*Math.sin($*3.1*Xt+D[3])))}ht.lineTo(45,-3);let H=new Zt(new Ms(ht),new Ge({color:vt,fog:!1,toneMapped:!1}));H.position.z=F,r.add(H)};d(-30,1.1,5.2,"#75687f",91,1),d(-26,.4,4,"#4c5e6e",17,1.2),d(-22,-.2,2.8,"#2b4c51",53,1.5);let y=he(512,512,(F,tt)=>{F.fillStyle="#6f9a4a",F.fillRect(0,0,tt,tt);for(let ft=0;ft<7e3;ft++){F.strokeStyle=["rgba(58,98,42,.5)","rgba(150,186,86,.4)","rgba(92,134,58,.5)","rgba(214,190,104,.22)"][ft%4],F.lineWidth=1.4;let vt=f()*tt,Et=f()*tt;F.beginPath(),F.moveTo(vt,Et),F.lineTo(vt+(f()-.5)*5,Et-5-f()*8),F.stroke()}});y.wrapS=y.wrapT=$e,y.repeat.set(26,12);let _=new Zt(new Ee(80,32),new ce({map:y,roughness:1}));_.rotation.x=-ye/2,_.position.z=-7,_.receiveShadow=!0,r.add(_);let m=et();for(let F=0;F<34;F++){let tt=-17+F*1.04+f()*.5,ft=Vc(.8+f()*.75,["#1f4a3a","#2a5c44","#25533f"][F%3]);ft.position.set(tt,-.1,-10.5-f()*4.5),m.add(ft)}Ti(m),r.add(m);let p=[Vc(1.5,"#2b6247"),Vc(1.15,"#34704f"),Vc(1.35,"#2b6247")];p.forEach(F=>{Ti(F),r.add(F)});let x=[],M=new ce({color:"#7fae50",roughness:1,side:le}),v=new Rn(new sn(.014,.17,4),M,520),E=new Se,w=new Dn,I=new xn;for(let F=0;F<520;F++){let tt=F%5,ft=tt?x[F-tt][0]+(f()-.5)*.16:-7+f()*14,vt=tt?x[F-tt][1]+(f()-.5)*.12:-3+f()*8.5;x.push([ft,vt]),v.setMatrixAt(F,E.compose(new L(ft,.06,vt),w.setFromEuler(I.set((f()-.5)*.5,f()*3,(f()-.5)*.6)),new L(1,.6+f()*.7,1)))}v.receiveShadow=!0,r.add(v);let P=et();for(let F=0;F<16;F++){let tt=g(P,new cr(.06+f()*.09,1),B(["#8c8a88","#a39c94","#77787c"][F%3],.95),-6+f()*12,.03,2.1+f()*2.8,f()*3,f()*3);tt.scale.y=.6}Ti(P),r.add(P);let T=e.gazebo,S=e.lampara;r.add(T),S.position.set(.46,2.16,.55),S.scale.setScalar(1.25),T.add(S),g(T,pt(.006,.006,.34,6),Hi(),.46,2.33,.55),o[2810]={o:T,a:[0,2.12,1.25]},o[2508]={o:S,a:[0,-.76,.1]};let A=g(T,rt(2.7,.02,1.9,.008),B("#c8553d",.95),0,.012,0);A.castShadow=!1;for(let F of[-1,1])g(T,rt(2.7,.022,.1,.004),B("#f3dfb8",.95),0,.013,F*.75).castShadow=!1;[[e.silla1,-.92,.05,.5],[e.silla2,0,-.3,0],[e.silla3,.92,.05,-.5]].forEach(([F,tt,ft,vt])=>{F.position.set(tt,.02,ft),F.rotation.y=vt,T.add(F)}),o[2842]={o:e.silla2,a:[0,.38,.3]},r.userData.lamparas=2;let U=new Mn("#ffbe6b",7,6,1.5);U.position.set(.46,1.45,.75),T.add(U);let N=e.carpa1,k=e.carpa2,z=e.anafe,X=e.chulengo,K=kc();Ti(K),r.add(N,k,z,X,K),o[198]={o:K,a:[.05,.38,.4]},o[2611]={o:N,a:[0,.32,1.15]},o[2279]={o:z,a:[0,.3,.5]},o[2921]={o:X,a:[0,.62,.45]};let V=new Ge({color:"#5aa8ff",transparent:!0,opacity:.85,depthWrite:!1,toneMapped:!1}),xt=[];for(let F=0;F<9;F++){let tt=F/9*ye*2,ft=g(z,new sn(.013,.055,8),V,Math.cos(tt)*.065,.845,Math.sin(tt)*.065);ft.castShadow=ft.receiveShadow=!1,xt.push(ft)}let _t=new Mn("#ff6a2a",2.2,2.4,1.8);_t.position.set(0,1.1,.1),X.add(_t);let Tt=rs(X,-.1,1.08,0,7,1.6),Vt=rs(X,.15,1.05,0,4,1.2),ee=rs(z,0,1.22,0,3,.7),se=Array.from({length:14},(F,tt)=>{let ft=new Un(new Cn({map:h,color:"#fff2a0",transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}));return ft.scale.setScalar(.11),ft.userData.p=[-5+f()*10,.4+f()*1.3,.5+f()*2,f()*6],r.add(ft),ft}),$t=(F,[tt,ft,vt,Et])=>{F.position.set(tt,0,ft),F.rotation.y=vt,F.scale.setScalar(Et)};return s=F=>{a.shadow.autoUpdate=!1,a.shadow.needsUpdate=!0,$t(T,F?[2.05,-.75,-.12,1]:[.55,-.6,-.1,1]),$t(N,F?[-3.25,.1,.32,1.12]:[-1.45,1.75,.32,.8]),$t(k,F?[-1.35,-2.1,.15,1.05]:[-2.3,-2.6,.3,1.05]),$t(X,F?[-.62,.85,.28,1]:[1.38,3.1,-.25,.76]),$t(K,F?[.62,1.5,.3,.62]:[.42,4.3,.3,.5]),$t(z,F?[4.45,.75,-.35,1.02]:[-.55,4.25,.2,.66]),[[F?4.95:2.9,-2.8],[F?-5.2:-3.6,-2.7],[F?6:3.9,-3.6]].forEach(([tt,ft],vt)=>p[vt].position.set(tt,-.05,ft)),l.scale.y=F?.36:1,l.position.y=F?5.6:16.5,u.position.set(F?.1:-5.5,F?5.3:5.6,-31),u.scale.setScalar(F?7:6)},{cosas:o,pose(F,tt){Tt(F),Vt(F),ee(F),S.rotation.z=Math.sin(F*1.1)*.07,S.rotation.x=Math.sin(F*.8)*.04,U.intensity=7+Math.sin(F*5)*.15;let ft=.85+.15*Math.sin(F*6.1)*Math.sin(F*2.7);X.userData.br.emissiveIntensity=1.4*ft,_t.intensity=2.4*ft,xt.forEach((Et,Xt)=>Et.scale.y=1+Math.sin(F*17+Xt*2)*.22),se.forEach(Et=>{let[Xt,fe,D,ht]=Et.userData.p;Et.position.set(Xt+Math.sin(F*.5+ht)*.5,fe+Math.sin(F*.8+ht*2)*.25,D),Et.material.opacity=Math.max(0,Math.sin(F*1.4+ht*3))*.9});let vt=tt>=0?Math.sin(tt*ye*4)*(1-tt)*.03:0;N.rotation.z=vt+Math.sin(F*.9)*.003,k.rotation.z=-vt}}})}var ei=2.3,ni=1.7,mn=1.42,Ie=.05,Wc={f:3.3,b:2.3,i:3.34,d:3.5},Le=(i=>()=>(i=i*16807%2147483647)/2147483647)(77),Do=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]};function wi(i,t,e,{sombra:n=0,dibujo:s}={}){let[r,o]=Do(i,t);o.fillStyle=e,o.fillRect(0,0,i,t);for(let c=0;c<i*t/2600;c++){let l=30+Le()*110,h=Le()*i,u=Le()*t,f=o.createRadialGradient(h,u,0,h,u,l);f.addColorStop(0,Le()>.5?"rgba(255,236,205,.016)":"rgba(90,60,30,.014)"),f.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=f,o.fillRect(h-l,u-l,2*l,2*l)}for(let c=0;c<i;c+=9)o.fillStyle=`rgba(80,45,12,${.03+Le()*.035})`,o.fillRect(c,0,3,t);for(let c=0;c<i*t/190;c++){o.strokeStyle=Le()>.45?`rgba(70,38,10,${Le()*.2})`:`rgba(255,232,196,${Le()*.22})`,o.lineWidth=.6+Le()*.7;let l=Le()*i,h=Le()*t,u=3+Le()*13,f=Le()*.7-.35;o.beginPath(),o.moveTo(l,h),o.lineTo(l+u,h+u*f),o.stroke()}if(s&&s(o,i,t),n){let c=o.createLinearGradient(0,0,0,t);c.addColorStop(0,`rgba(28,14,4,${n*.25})`),c.addColorStop(1,`rgba(28,14,4,${n})`),o.fillStyle=c,o.fillRect(0,0,i,t)}let a=new Hn(r);return a.colorSpace=on,a.anisotropy=8,a}function _2(){let[i,t]=Do(256,32);t.fillStyle="#80603d",t.fillRect(0,0,256,32),t.strokeStyle="#cdaa80",t.lineWidth=4,t.beginPath();for(let n=0;n<=256;n++)t.lineTo(n,16+Math.sin(n/256*Math.PI*16)*10);t.stroke(),t.fillStyle="#cfac83",t.fillRect(0,0,256,6),t.fillRect(0,26,256,6);let e=new Hn(i);return e.colorSpace=on,e.wrapS=$e,e.anisotropy=8,e}function y2(){let[i,t]=Do(512,512);t.fillStyle="#808080",t.fillRect(0,0,512,512);for(let n=0;n<512;n+=9)t.fillStyle="rgba(0,0,0,.2)",t.fillRect(n,0,3,512);for(let n=0;n<9e3;n++)t.fillStyle=`rgba(${Le()>.5?"255,255,255":"0,0,0"},.13)`,t.fillRect(Le()*512,Le()*512,2,1);let e=new Hn(i);return e.wrapS=e.wrapT=$e,e}var jf="rgba(38,22,14,.86)";function Mh(i,t,e){i.fillStyle=i.strokeStyle=jf,i.lineJoin=i.lineCap="round";let n=t/1024,s=300*n,r=e*.7,o=78*n,a=(l,h)=>[s+l*o,r+h*o],c=(...l)=>{i.beginPath(),l.forEach(h=>i.lineTo(...a(...h))),i.closePath()};i.lineWidth=8*n,c([0,-1],[.9,-.5],[.9,.5],[0,1],[-.9,.5],[-.9,-.5]),i.stroke(),i.beginPath(),i.moveTo(...a(-.9,-.5)),i.lineTo(...a(0,0)),i.lineTo(...a(.9,-.5)),i.moveTo(...a(0,0)),i.lineTo(...a(0,1)),i.stroke(),c([-.54,-.7],[-.36,-.8],[.54,-.3],[.36,-.2]),i.fill(),c([.36,-.2],[.54,-.3],[.54,.7],[.36,.8]),i.fill(),i.textBaseline="alphabetic",i.font=`600 ${152*n}px Outfit, sans-serif`,i.letterSpacing=`${-6*n}px`,i.fillText("estilo",s+108*n,r+26*n),i.font=`500 ${41*n}px Outfit, sans-serif`,i.letterSpacing=`${15*n}px`,i.fillText("MAYORISTA",s+114*n,r+82*n),i.letterSpacing="0px"}function x2(i,t,e){i.strokeStyle=i.fillStyle=jf,i.lineWidth=9,i.lineJoin=i.lineCap="round";let n=e*.7;for(let r of[t*.26,t*.37])i.beginPath(),i.moveTo(r,n+46),i.lineTo(r,n-40),i.moveTo(r-24,n-12),i.lineTo(r,n-42),i.lineTo(r+24,n-12),i.stroke();i.fillRect(t*.26-34,n+62,t*.11+68,9);let s=t*.64;i.beginPath(),i.moveTo(s-34,n-46),i.lineTo(s+34,n-46),i.quadraticCurveTo(s+34,n+12,s,n+16),i.quadraticCurveTo(s-34,n+12,s-34,n-46),i.fill(),i.beginPath(),i.moveTo(s,n+14),i.lineTo(s,n+62),i.moveTo(s-26,n+66),i.lineTo(s+26,n+66),i.stroke()}async function Qv(i,{quieta:t=!1}={}){try{await Promise.all([document.fonts.load("600 100px Outfit","estilo"),document.fonts.load("500 40px Outfit","MAYORISTA")])}catch{}let e=is(1.06,1.5,2),n=e.domElement;n.setAttribute("aria-hidden","true"),i.prepend(n);let s=new Ln,r=new Ze(25,1,.1,60);s.environment=ns(),s.environmentIntensity=.55;let o=new Sn("#fff3e2",2.5);o.position.set(-3.4,6.2,4.2),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.radius=7,o.shadow.bias=-4e-4,o.shadow.normalBias=.02,Object.assign(o.shadow.camera,{left:-3.6,right:3.6,top:4,bottom:-3,near:1,far:16}),s.add(o);let a=new Sn("#cdbcff",.55);a.position.set(5,2.5,1.5),s.add(a);let c=new Zt(new Ee(16,16),new Ss({color:"#2b2140",opacity:.24}));c.rotation.x=-Math.PI/2,c.position.y=-.16,c.receiveShadow=!0,s.add(c);let l=1.8,h=new te({roughness:.42,clearcoat:.35,clearcoatRoughness:.35,envMapIntensity:.9}),u=new Zt(new vs([[0,-.16],[l-.03,-.16],[l,-.13],[l,-.035],[l-.012,-.01],[l-.04,0],[0,0]].map(at=>new yt(...at)),128),h);u.castShadow=u.receiveShadow=!0,s.add(u);let f=new te({color:"#9a78f7",roughness:.3,clearcoat:.6}),d=new Zt(new Jt(l+.002,.013,10,160),f);d.rotation.x=Math.PI/2,d.position.y=-.085,s.add(d);let[y,_]=Do(256,256);_.filter="blur(15px)",_.fillStyle="#1d1430",_.fillRect(52,52,152,152);let m=new Zt(new Ee(ei*1.62,ni*1.62),new Ge({map:new Hn(y),transparent:!0,opacity:.62,depthWrite:!1}));m.rotation.x=-Math.PI/2,m.position.y=.004;let p=new fn;p.rotation.y=-.52,s.add(p),p.add(m);let x=new fn;p.add(x);let M=y2(),v=_2(),E=(at,bt)=>new ce({map:at,bumpMap:M,bumpScale:.55,roughness:.9,metalness:0,envMapIntensity:.8,...bt}),w="#cdaa81",I="#bd9a70",T=(at=>{let bt=v.clone();return bt.repeat.x=at,new ce({map:bt,roughness:.95})})(9),S=new ce({color:"#bd9a6f",roughness:.95}),A=(at,bt)=>E(wi(at,bt,I,{sombra:.62})),U=(at,bt)=>{let Ut=new Zt(at,bt);return Ut.castShadow=Ut.receiveShadow=!0,x.add(Ut),Ut},N=E(wi(1024,654,w,{dibujo:Mh})),k=E(wi(757,632,w,{dibujo:x2})),z=E(wi(1024,654,w)),X=A(1024,654),K=A(757,632),V=S;U(new Fe(ei,mn+Ie,Ie),[V,V,T,V,N,X]).position.set(0,(mn+Ie)/2,ni/2-Ie/2),U(new Fe(ei,mn+Ie,Ie),[V,V,T,V,X,z]).position.set(0,(mn+Ie)/2,-ni/2+Ie/2),U(new Fe(Ie,mn,ni-2*Ie),[k,K,V,V,V,V]).position.set(ei/2-Ie/2,mn/2,0),U(new Fe(Ie,mn,ni-2*Ie),[K,k,V,V,V,V]).position.set(-ei/2+Ie/2,mn/2,0),U(new Fe(ei-2*Ie,Ie,ni-2*Ie),E(wi(512,400,"#80623f"))).position.set(0,Ie/2,0);let xt=new te({color:"#8a63f5",roughness:.28,clearcoat:.7,clearcoatRoughness:.25,transparent:!0,opacity:.93,side:le,bumpMap:M,bumpScale:.12}),_t={},Tt=ni/2-.004;function Vt(at,bt,Ut,Dt,me,We){let Ae=new fn;Ae.position.set(...bt),Ae.position.y+=We;let Ce=Dt==="z",Xe=me,Zn=E(wi(1024,400,w)),ls=E(wi(1024,400,I,{sombra:.1})),Ei=new Zt(Ce?new Fe(Tt,Ie,Ut):new Fe(Ut,Ie,Tt),Ce?[T,T,Zn,ls,V,V]:[V,V,Zn,ls,T,T]);if(Ei.castShadow=Ei.receiveShadow=!0,Ei.position.set(Ce?Xe*Tt/2:0,0,Ce?0:Xe*Tt/2),Ae.add(Ei),!Ce){let ri=new Zt(new Fe(Ut+.006,.006,.17),xt);ri.position.set(0,Ie/2+.003,Xe*(Tt-.085)),ri.receiveShadow=!0,Ae.add(ri)}let gi=new Zt(new vn(Ie/2,Ie/2,Ut,14),V);gi.rotation[Ce?"x":"z"]=Math.PI/2,gi.castShadow=gi.receiveShadow=!0,Ae.add(gi),x.add(Ae),_t[at]=ri=>{Ae.rotation[Dt]=(Ce?Xe:-Xe)*ri}}Vt("i",[-ei/2+Ie/2,mn,0],ni-2*Ie-.02,"z",1,Ie*.45),Vt("d",[ei/2-Ie/2,mn,0],ni-2*Ie-.02,"z",-1,Ie*.45),Vt("b",[0,mn,-ni/2],ei-.01,"x",1,Ie*1.5),Vt("f",[0,mn,ni/2],ei-.01,"x",-1,Ie*1.5);for(let at of[-1,1]){let bt=new Zt(new Ee(.34,.26),xt);bt.position.set(at*(ei/2+.004),mn-.1,0),bt.rotation.y=at*Math.PI/2,x.add(bt)}let ee=0,se=at=>{ee=at;let bt=(Ut,Dt)=>Math.max(0,Math.min(1.06,(at-Ut)/Dt));_t.f(Wc.f*bt(0,.8)),_t.b(Wc.b*bt(.06,.8)),_t.i(Wc.i*bt(.2,.8)),_t.d(Wc.d*bt(.16,.84))};se(0);let $t=["#b79cff","#d9caff","#ffffff","#e3e1ea","#dcb98d"],F=new Qe,tt=new Yt,ft=new Rn(new Jt(.13,.014,4,10,2.5).scale(1,1,1.9),new ce({roughness:.75,side:le}),230);for(let at=0;at<230;at++)F.position.set((Le()-.5)*(ei-.42),1+Le()*.2,(Le()-.5)*(ni-.4)),F.rotation.set(Le()*6.3,Le()*6.3,Le()*6.3),F.scale.setScalar(.7+Le()*.6),F.updateMatrix(),ft.setMatrixAt(at,F.matrix),ft.setColorAt(at,tt.set($t[at%5]));ft.castShadow=ft.receiveShadow=!0,x.add(ft);let vt=64,Et=new Rn(new Ee(.085,.045),new ce({roughness:.5,side:le}),vt),Xt=[];for(let at=0;at<vt;at++){let bt=Le()*6.3,Ut=.35+Le()*1.05;Xt.push({x:Math.cos(bt)*Ut,z:Math.sin(bt)*Ut*.8,y:3.1+Le()*1.9,r:[Le()*9,Le()*9,Le()*9],d:Le()*.12}),Et.setColorAt(at,tt.set($t[at%4]))}Et.visible=!1,Et.frustumCulled=!1,p.add(Et);let fe=()=>(Et.visible=!0,Pt(2300,at=>{Xt.forEach((bt,Ut)=>{let Dt=Math.max(0,at*2.3-bt.d);F.position.set(bt.x*Dt*1.15,1.2+bt.y*Dt-2.35*Dt*Dt,bt.z*Dt*1.15),F.rotation.set(bt.r[0]*Dt,bt.r[1]*Dt,bt.r[2]*Dt),F.scale.setScalar(Math.min(1,Dt*6)*Math.max(0,Math.min(1,(F.position.y+.05)*2.5,(1-at)*6))),F.updateMatrix(),Et.setMatrixAt(Ut,F.matrix)}),Et.instanceMatrix.needsUpdate=!0,at>=1&&(Et.visible=!1)})),D=.88,ht=new os(D,D,.2,3,.022),H=new ce({color:"#f3f1f6",roughness:.55}),q=[{x:-.74,y:mn+.98,z:-.42,r:[-.04,.34,.2]},{x:.6,y:mn+1.06,z:-.42,r:[-.05,.32,-.15]},{x:-.5,y:mn+.24,z:.3,r:[-.12,.42,-.06]},{x:.68,y:mn+.22,z:.26,r:[-.1,.42,.08]}],$=.94,ot=[null,null,null,null],ct=[null,null,null,null],W={},dt=at=>new Promise((bt,Ut)=>{let Dt=new Image;Dt.crossOrigin="anonymous",Dt.onload=()=>bt(Dt),Dt.onerror=Ut,Dt.src=at});function gt(at){if(W[at])return W[at];let bt=new fn,Ut=new fn,Dt=In[at]();Dt.scale.multiplyScalar($),Dt.position.multiplyScalar($),Ut.add(Dt),bt.add(Ut),bt.updateMatrixWorld(!0);let me=new An().setFromObject(Ut,!0);return bt.userData={vivo:Ut,b:me},W[at]=bt}async function R(at,bt){if(In[at.id]){let Xe=gt(at.id);return G(Xe,bt,0),Xe}let[Ut,Dt]=Do(512,512);Dt.fillStyle="#fff",Dt.fillRect(0,0,512,512);try{let Xe=await dt(at.mini).catch(()=>dt(at.full)),Zn=Math.min(Xe.naturalWidth,Xe.naturalHeight);Dt.drawImage(Xe,(Xe.naturalWidth-Zn)/2,(Xe.naturalHeight-Zn)/2,Zn,Zn,12,12,488,488)}catch{}let me=new Hn(Ut);me.colorSpace=on,me.anisotropy=8;let We=new te({map:me,roughness:.5,clearcoat:.25,clearcoatRoughness:.4}),Ae=new Zt(ht,[H,H,H,H,We,H]),Ce=new fn;return Ce.add(Ae),Ae.castShadow=Ae.receiveShadow=!0,Ce.userData={f:We,t:me,vivo:Ae,b:new An(new L(-D/2,-D/2,-.1),new L(D/2,D/2,.1))},G(Ce,bt,0),Ce}let b=at=>({x:q[at].x*.86,y:.68,z:q[at].z*.8});function G(at,bt,Ut){let Dt=b(bt),me=q[bt],We=1-(1-Ut)**2.2,Ae=Math.sin(Math.min(1,Ut)*Math.PI)*.62,Ce=Math.sin(Math.min(1,Ut)*Math.PI),Xe=bt%2?1:-1;at.position.set(Dt.x+(me.x-Dt.x)*Ut+Ce*Xe*.16,Dt.y+(me.y-Dt.y)*We+Ae,Dt.z+(me.z-Dt.z)*Ut+Ce*.1),at.rotation.set(me.r[0]*Ut-Ce*.3,me.r[1]*Ut+Ce*Xe*.75,me.r[2]*Ut-Ce*Xe*.3)}let j=at=>{let bt=ot[at];bt&&(p.remove(bt),bt.userData.f?.dispose(),bt.userData.t?.dispose(),ot[at]=null)},ut=new Set,st=0,Lt=!0,wt=0,zt=0,J=0,Q=0,lt=!0,It=!1,Pt=(at,bt,Ut=me=>me,Dt=0)=>new Promise(me=>{ut.add({t0:performance.now()+Dt,ms:at,fn:bt,curva:Ut,ok:me}),O()}),At=at=>at<.5?4*at*at*at:1-(-2*at+2)**3/2,Ht=at=>1-(1-at)**3,O=()=>{st||(st=requestAnimationFrame(Wt))};function St(){let at=J*.16,bt=.385+Q*.05,Ut=Rt;r.position.set(Math.sin(at)*Math.cos(bt)*Ut,1.12+Math.sin(bt)*Ut,Math.cos(at)*Math.cos(bt)*Ut),r.lookAt(.06,1.36,0)}let Rt=11.2,Ft=new L;function Mt(at,bt,Ut,Dt){return Ft.set(bt,Ut,Dt),at.localToWorld(Ft),Ft.project(r),[(Ft.x+1)/2*i.clientWidth,(1-Ft.y)/2*i.clientHeight]}let mt=0;function Wt(at){if(st=0,!ut.size&&!Lt&&at-mt<30){O();return}mt=at,Lt=!1,t||ot.forEach((Dt,me)=>{if(!Dt)return;let We=Dt.userData.vivo,Ae=at/1e3;We.position.y=Math.sin(Ae*1.25+me*1.7)*.028,We.rotation.y=Math.sin(Ae*.7+me*2.1)*.16,We.rotation.z=Math.sin(Ae*.9+me)*.02});for(let Dt of[...ut]){let me=(at-Dt.t0)/Dt.ms;me<0||(Dt.fn(Dt.curva(Math.min(1,me))),me>=1&&(ut.delete(Dt),Dt.ok()))}let bt=wt-J,Ut=zt-Q;J+=bt*.09,Q+=Ut*.09,Math.abs(bt)+Math.abs(Ut)>.002&&(Lt=!0),St(),lt&&It&&e.render(s,r),ot.forEach((Dt,me)=>{let We=ct[me];if(!Dt||!We)return;let{min:Ae,max:Ce}=Dt.userData.b,Xe=(Ae.z+Ce.z)/2,Zn=[[Ae.x,Ae.y],[Ce.x,Ae.y],[Ce.x,Ce.y],[Ae.x,Ce.y]].map(([nt,it])=>Mt(Dt,nt,it,Xe)),ls=Zn.map(nt=>nt[0]),Ei=Zn.map(nt=>nt[1]),gi=Math.min(...ls),ri=Math.min(...Ei),[C,Y]=me<2?Mt(Dt,(Ae.x+Ce.x)/2,Ce.y+.05,Xe):Mt(Dt,me===2?Ae.x:Ce.x,Ae.y+(Ce.y-Ae.y)*.62,Xe);Object.assign(We.style,{left:gi+"px",top:ri+"px",width:Math.max(...ls)-gi+"px",height:Math.max(...Ei)-ri+"px"}),We.style.setProperty("--px",C-gi+"px"),We.style.setProperty("--py",Y-ri+"px")}),(lt&&(ut.size||Lt||!t)||ut.size)&&O()}function oe(){let at=i.clientWidth,bt=i.clientHeight;!at||!bt||(e.setSize(at,bt),r.aspect=at/bt,Rt=11.2*Math.max(1,1.06/r.aspect),r.updateProjectionMatrix(),Lt=!0,O())}new ResizeObserver(oe).observe(i),oe();let Pe=()=>{h.color.set(getComputedStyle(document.documentElement).getPropertyValue("--podio").trim()||"#f1eff7"),Lt=!0,O()};Pe(),new MutationObserver(Pe).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme","class"]}),matchMedia("(prefers-color-scheme:dark)").addEventListener("change",Pe);let Te=()=>Pt(560,at=>{let bt=Math.sin(at*Math.PI),Ut=Math.sin(at*Math.PI*6);x.rotation.z=Ut*.028*bt,x.rotation.x=Math.cos(at*Math.PI*5)*.014*bt,x.position.y=Math.abs(Ut)*.045*bt}),ii=at=>at<.78?Ht(at/.78)*.985:.985+(at-.78)/.22*.015*1.12/1.12,On=(at,bt=0)=>Pt(1050,Ut=>G(ot[at],at,Ut),ii,bt),Er=(at,bt=0)=>Pt(620,Ut=>G(ot[at],at,1-Ut),At,bt),si=at=>e.preparar(at,r,s);return St(),e.render(s,r),await e.lista,It=!0,Lt=!0,O(),{canvas:n,medir:oe,foto(){return St(),e.render(s,r),n.toDataURL("image/webp",.86)},ver(at){lt=at,at&&(Lt=!0,O())},mouse(at,bt){wt=at,zt=bt,Lt=!0,O()},async preparar(at){let bt=await Promise.all(at.map(R));for(let Ut of bt)await si(Ut);[0,1,2,3].forEach(j),bt.forEach((Ut,Dt)=>{ot[Dt]=Ut,p.add(Ut)}),Lt=!0,O()},async calentar(at){for(let bt of at)if(In[bt]&&!W[bt]){for(await new Promise(Dt=>window.requestIdleCallback?requestIdleCallback(Dt,{timeout:1500}):setTimeout(Dt,200));ut.size;)await new Promise(Dt=>setTimeout(Dt,120));let Ut=gt(bt);await si(Ut),Ut.traverse(Dt=>[Dt.material].flat().forEach(me=>me&&["map","bumpMap"].forEach(We=>me[We]&&e.initTexture(me[We]))))}},botones(at){at.forEach((bt,Ut)=>ct[Ut]=bt),Lt=!0,O()},quieta(){se(1),ot.forEach((at,bt)=>at&&G(at,bt,1)),Lt=!0,O()},async abrir(at=()=>{}){await Te();let bt=Pt(1050,se,Ut=>Ht(Ut));setTimeout(fe,260),await Promise.all([bt,...[0,1,2,3].map(async Ut=>{let Dt=330+Ut*130;setTimeout(()=>at(Ut),Dt+900),await On(Ut,Dt)})])},async cerrar(){await Promise.all([0,1,2,3].map(at=>Er(3-at,at*80))),await Pt(620,at=>se(1-at),At)},async cambiar(at,bt,Ut){let Dt=await R(bt,at);await si(Dt),await Er(at),j(at),ot[at]=Dt,p.add(Dt),Ut(),await On(at)},destacar(at,bt){let Ut=ot[at];if(!Ut)return;let Dt=Ut.scale.x,me=bt?1.09:1;Pt(220,We=>Ut.scale.setScalar(Dt+(me-Dt)*We),Ht)}}}async function tM(i,{quieta:t=!1}={}){let e=is(1.1,2,3),n=e.domElement;n.className="lila3d",n.setAttribute("aria-hidden","true");let s=new Ln,r=new Ze(24,1,.1,20);r.position.set(0,.5,3.05),r.lookAt(.02,.335,0),s.environment=ns(),s.environmentIntensity=.75;let o=new Sn("#fff6ea",2.3);o.position.set(-1.6,2.6,3),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.radius=4,o.shadow.normalBias=.01,Object.assign(o.shadow.camera,{left:-1,right:1,top:1.2,bottom:-1,near:.5,far:8}),s.add(o);let a=new fn,c=[];s.add(a);let l=new te({color:"#bda4ff",roughness:.28,clearcoat:.8,clearcoatRoughness:.18}),h=new te({color:"#140d26",roughness:.14,clearcoat:1}),u=new Ge({color:"#e2d6ff"}),f=new te({color:"#7d55f0",roughness:.3,clearcoat:.6}),d=new ce({color:"#8ff0b4",emissive:"#3fd07a",emissiveIntensity:.8}),y=(z,X,K,V,xt,_t=a)=>{let Tt=new Zt(z,X);return Tt.position.set(K,V,xt),Tt.castShadow=Tt.receiveShadow=!0,_t.add(Tt),Tt};y(new os(.72,.58,.5,8,.2),l,0,.29,0),y(new os(.56,.31,.1,6,.049),h,0,.34,.225);for(let z of[-1,1]){let X=y(new ve(.037,.05,8,16),u,z*.115,.35,.276);X.castShadow=!1,c.push(X)}y(new Jt(.085,.013,10,24,Math.PI),f,0,.15,.247).rotation.z=Math.PI,y(new De(.075,24,18),f,-.37,.3,0),y(new vn(.015,.015,.16,12),f,0,.64,0),y(new De(.05,24,18),d,0,.74,0);let _=new fn;_.position.set(.35,.27,0),a.add(_),y(new De(.07,20,16),f,0,0,0,_);let m=y(new ve(.032,.15,8,14),f,.055,.1,.03,_);m.rotation.z=-.5,y(new De(.062,22,16),l,.115,.22,.05,_),i.append(n);let p=0,x=0,M=0,v=0,E=0,w=!1,I=!1,P=[],T=()=>{!p&&!w&&I&&(p=requestAnimationFrame(S))};function S(z){p=0;for(let V=P.length;V--;){let xt=Math.min(1,Math.max(0,(z-P[V].t0)/P[V].ms));P[V].fn(xt),xt>=1&&P.splice(V,1)}let X=x-v,K=M-E;v+=X*.12,E+=K*.12,a.rotation.y=v*.5,a.rotation.x=E*.22,e.render(s,r),(P.length||Math.abs(X)+Math.abs(K)>.003)&&T()}let A=(z,X)=>{P.push({t0:performance.now(),ms:z,fn:X}),T()},U=()=>A(180,z=>c.forEach(X=>X.scale.y=1-Math.sin(z*Math.PI)*.9)),N=()=>A(1300,z=>{_.rotation.z=Math.sin(z*Math.PI*5)*.42*Math.sin(z*Math.PI),a.rotation.z=Math.sin(z*Math.PI)*.09,a.position.y=Math.abs(Math.sin(z*Math.PI*2))*.035}),k=()=>{let z=n.clientWidth||66;e.setSize(z,z),T()};if(new ResizeObserver(k).observe(n),k(),new IntersectionObserver(([z])=>{w=!z.isIntersecting,T()}).observe(n),e.render(s,r),await e.lista,I=!0,T(),!t){let z=0;setInterval(()=>{document.hidden||w||(U(),++z%3===0&&N())},3600),setTimeout(N,900),matchMedia("(pointer:fine)").matches&&addEventListener("pointermove",X=>{let K=n.getBoundingClientRect();x=Math.max(-1,Math.min(1,(X.clientX-K.left-K.width/2)/500)),M=Math.max(-1,Math.min(1,(X.clientY-K.top-K.height/2)/500)),T()},{passive:!0})}return{saludar:N,foto(){return e.render(s,r),n.toDataURL("image/webp",.92)}}}export{wi as carton,R_ as crearBebe,Qv as crearCaja,g2 as crearCamping,h2 as crearCocina,tM as crearLila,c2 as crearLocal,l2 as crearMates,z_ as crearReyes,$_ as crearVerano,Mh as impresion};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
