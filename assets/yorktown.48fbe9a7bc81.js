/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ku=0,Ec=1,Vu=2;var Dh=1,Yl=2,Li=3,$i=0,Ut=1,At=2,Ki=0,Qr=1,Mr=2,wc=3,Tc=4,Wu=5,mr=100,Xu=101,ju=102,qu=103,Yu=104,Zu=200,Ku=201,Ju=202,Qu=203,vo=204,yo=205,$u=206,ed=207,td=208,id=209,rd=210,nd=211,ad=212,sd=213,od=214,_o=0,xo=1,Mo=2,nn=3,bo=4,So=5,Eo=6,wo=7,Nh=0,ld=1,cd=2,Ji=0,hd=1,ud=2,dd=3,Zl=4,pd=5,fd=6,md=7;var Oh=300,an=301,sn=302,Ln=303,To=304,bs=306,qt=1e3,_r=1001,Ro=1002,jt=1003,gd=1004;var sa=1005;var gi=1006,Ds=1007;var xr=1008;var Oi=1009,Hh=1010,Bh=1011,Un=1012,Kl=1013,br=1014,bi=1015,Jn=1016,Jl=1017,Ql=1018,on=1020,Fh=35902,zh=1021,Gh=1022,yi=1023,kh=1024,Vh=1025,$r=1026,ln=1027,$l=1028,ec=1029,Wh=1030,tc=1031;var ic=1033,za=33776,Ga=33777,ka=33778,Va=33779,Ao=35840,Co=35841,Po=35842,Io=35843,Lo=36196,Uo=37492,Do=37496,No=37808,Oo=37809,Ho=37810,Bo=37811,Fo=37812,zo=37813,Go=37814,ko=37815,Vo=37816,Wo=37817,Xo=37818,jo=37819,qo=37820,Yo=37821,Wa=36492,Zo=36494,Ko=36495,Xh=36283,Jo=36284,Qo=36285,$o=36286;var ja=2300,el=2301,Ns=2302,Rc=2400,Ac=2401,Cc=2402;var vd=3200,yd=3201;var jh=0,_d=1,Zi="",gt="srgb",rr="srgb-linear",rc="display-p3",Ss="display-p3-linear",qa="linear",ut="srgb",Ya="rec709",Za="p3";var Ir=7680;var Pc=519,xd=512,Md=513,bd=514,qh=515,Sd=516,Ed=517,wd=518,Td=519,tl=35044,Qn=35048;var Ic="300 es",Ni=2e3,Ka=2001,er=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,a=i.length;n<a;n++)i[n].call(this,e);e.target=null}}},Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lc=1234567,en=Math.PI/180,Dn=180/Math.PI;function Si(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nt[r&255]+Nt[r>>8&255]+Nt[r>>16&255]+Nt[r>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]).toLowerCase()}function Rt(r,e,t){return Math.max(e,Math.min(t,r))}function nc(r,e){return(r%e+e)%e}function Rd(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)}function Ad(r,e,t){return r!==e?(t-r)/(e-r):0}function An(r,e,t){return(1-t)*r+t*e}function Cd(r,e,t,i){return An(r,e,1-Math.exp(-t*i))}function Pd(r,e=1){return e-Math.abs(nc(r,e*2)-e)}function Id(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Ld(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Ud(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Dd(r,e){return r+Math.random()*(e-r)}function Nd(r){return r*(.5-Math.random())}function Od(r){r!==void 0&&(Lc=r);let e=Lc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hd(r){return r*en}function Bd(r){return r*Dn}function Fd(r){return(r&r-1)===0&&r!==0}function zd(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Gd(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function kd(r,e,t,i,n){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+i)/2),h=s((e+i)/2),u=a((e-i)/2),d=s((e-i)/2),p=a((i-e)/2),g=s((i-e)/2);switch(n){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*g,l*p,o*c);break;case"YXY":r.set(l*p,o*h,l*g,o*c);break;case"ZYZ":r.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function vi(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function rt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Bt={DEG2RAD:en,RAD2DEG:Dn,generateUUID:Si,clamp:Rt,euclideanModulo:nc,mapLinear:Rd,inverseLerp:Ad,lerp:An,damp:Cd,pingpong:Pd,smoothstep:Id,smootherstep:Ld,randInt:Ud,randFloat:Dd,randFloatSpread:Nd,seededRandom:Od,degToRad:Hd,radToDeg:Bd,isPowerOfTwo:Fd,ceilPowerOfTwo:zd,floorPowerOfTwo:Gd,setQuaternionFromProperEuler:kd,normalize:rt,denormalize:vi},Y=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*n+e.x,this.y=a*n+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class r{constructor(e,t,i,n,a,s,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,s,o,l,c)}set(e,t,i,n,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],y=n[0],f=n[3],m=n[6],x=n[1],v=n[4],M=n[7],P=n[2],S=n[5],E=n[8];return a[0]=s*y+o*x+l*P,a[3]=s*f+o*v+l*S,a[6]=s*m+o*M+l*E,a[1]=c*y+h*x+u*P,a[4]=c*f+h*v+u*S,a[7]=c*m+h*M+u*E,a[2]=d*y+p*x+g*P,a[5]=d*f+p*v+g*S,a[8]=d*m+p*M+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*a*h+i*o*l+n*a*c-n*s*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,d=o*l-h*a,p=c*a-s*l,g=t*u+i*d+n*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(n*c-h*i)*y,e[2]=(o*i-n*s)*y,e[3]=d*y,e[4]=(h*t-n*l)*y,e[5]=(n*a-o*t)*y,e[6]=p*y,e[7]=(i*l-c*t)*y,e[8]=(s*t-i*a)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-n*c,n*l,-n*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Os.makeScale(e,t)),this}rotate(e){return this.premultiply(Os.makeRotation(-e)),this}translate(e,t){return this.premultiply(Os.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Os=new je;function Yh(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Nn(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Vd(){let r=Nn("canvas");return r.style.display="block",r}var Uc={};function Xa(r){r in Uc||(Uc[r]=!0,console.warn(r))}function Wd(r,e,t){return new Promise(function(i,n){function a(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function Xd(r){let e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function jd(r){let e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Dc=new je().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Nc=new je().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),gn={[rr]:{transfer:qa,primaries:Ya,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r,fromReference:r=>r},[gt]:{transfer:ut,primaries:Ya,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Ss]:{transfer:qa,primaries:Za,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.applyMatrix3(Nc),fromReference:r=>r.applyMatrix3(Dc)},[rc]:{transfer:ut,primaries:Za,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.convertSRGBToLinear().applyMatrix3(Nc),fromReference:r=>r.applyMatrix3(Dc).convertLinearToSRGB()}},qd=new Set([rr,Ss]),tt={enabled:!0,_workingColorSpace:rr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!qd.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let i=gn[e].toReference,n=gn[t].fromReference;return n(i(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return gn[r].primaries},getTransfer:function(r){return r===Zi?qa:gn[r].transfer},getLuminanceCoefficients:function(r,e=this._workingColorSpace){return r.fromArray(gn[e].luminanceCoefficients)}};function tn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Hs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Lr,il=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Lr===void 0&&(Lr=Nn("canvas")),Lr.width=e.width,Lr.height=e.height;let i=Lr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Lr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Nn("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),a=n.data;for(let s=0;s<a.length;s++)a[s]=tn(a[s]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(tn(t[i]/255)*255):t[i]=tn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yd=0,Ja=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Si(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let s=0,o=n.length;s<o;s++)n[s].isDataTexture?a.push(Bs(n[s].image)):a.push(Bs(n[s]))}else a=Bs(n);i.url=a}return t||(e.images[this.uuid]=i),i}};function Bs(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?il.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zd=0,kt=class r extends er{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=_r,n=_r,a=gi,s=xr,o=yi,l=Oi,c=r.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Si(),this.name="",this.source=new Ja(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Y(0,0),this.repeat=new Y(1,1),this.center=new Y(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qt:e.x=e.x-Math.floor(e.x);break;case _r:e.x=e.x<0?0:1;break;case Ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qt:e.y=e.y-Math.floor(e.y);break;case _r:e.y=e.y<0?0:1;break;case Ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null,kt.DEFAULT_MAPPING=Oh,kt.DEFAULT_ANISOTROPY=1;var it=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*n+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*n+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*n+s[15]*a,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,a,s=e.elements,o=s[0],l=s[4],c=s[8],h=s[1],u=s[5],d=s[9],p=s[2],g=s[6],y=s[10];if(Math.abs(l-h)<.01&&Math.abs(c-p)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+p)<.1&&Math.abs(d+g)<.1&&Math.abs(o+u+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let m=(o+1)/2,x=(u+1)/2,v=(y+1)/2,M=(l+h)/4,P=(c+p)/4,S=(d+g)/4;return m>x&&m>v?m<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(m),n=M/i,a=P/i):x>v?x<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(x),i=M/n,a=S/n):v<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(v),i=P/a,n=S/a),this.set(i,n,a,t),this}let f=Math.sqrt((g-d)*(g-d)+(c-p)*(c-p)+(h-l)*(h-l));return Math.abs(f)<.001&&(f=1),this.x=(g-d)/f,this.y=(c-p)/f,this.z=(h-l)/f,this.w=Math.acos((o+u+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rl=class extends er{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new kt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ja(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hi=class extends rl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Qa=class extends kt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=jt,this.minFilter=jt,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends kt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=jt,this.minFilter=jt,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qe=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,a,s,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=a[s+0],p=a[s+1],g=a[s+2],y=a[s+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(u!==y||l!==d||c!==p||h!==g){let f=1-o,m=l*d+c*p+h*g+u*y,x=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let P=Math.sqrt(v),S=Math.atan2(P,m*x);f=Math.sin(f*S)/P,o=Math.sin(o*S)/P}let M=o*x;if(l=l*f+d*M,c=c*f+p*M,h=h*f+g*M,u=u*f+y*M,f===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,a,s){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=a[s],d=a[s+1],p=a[s+2],g=a[s+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(a/2),d=l(i/2),p=l(n/2),g=l(a/2);switch(s){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(s-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(n+s)/p,this._z=(a+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(a-c)/p,this._x=(n+s)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(s-n)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*o+n*c-a*l,this._y=n*h+s*l+a*o-i*c,this._z=a*h+s*c+i*l-n*o,this._w=s*h-i*o-n*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+n*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=n,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=s*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Oc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Oc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*n,this.y=a[1]*t+a[4]*i+a[7]*n,this.z=a[2]*t+a[5]*i+a[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*n+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*n+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*n+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*n-o*i),h=2*(o*t-a*n),u=2*(a*i-s*t);return this.x=t+l*c+s*u-o*h,this.y=i+l*h+o*c-a*u,this.z=n+l*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n,this.y=a[1]*t+a[5]*i+a[9]*n,this.z=a[2]*t+a[6]*i+a[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=n*l-a*o,this.y=a*s-i*l,this.z=i*o-n*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fs.copy(this).projectOnVector(e),this.sub(Fs)}reflect(e){return this.sub(Fs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fs=new w,Oc=new qe,ti=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,pi):pi.fromBufferAttribute(a,s),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oa.copy(i.boundingBox)),oa.applyMatrix4(e.matrixWorld),this.union(oa)}let n=e.children;for(let a=0,s=n.length;a<s;a++)this.expandByObject(n[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vn),la.subVectors(this.max,vn),Ur.subVectors(e.a,vn),Dr.subVectors(e.b,vn),Nr.subVectors(e.c,vn),Vi.subVectors(Dr,Ur),Wi.subVectors(Nr,Dr),lr.subVectors(Ur,Nr);let t=[0,-Vi.z,Vi.y,0,-Wi.z,Wi.y,0,-lr.z,lr.y,Vi.z,0,-Vi.x,Wi.z,0,-Wi.x,lr.z,0,-lr.x,-Vi.y,Vi.x,0,-Wi.y,Wi.x,0,-lr.y,lr.x,0];return!zs(t,Ur,Dr,Nr,la)||(t=[1,0,0,0,1,0,0,0,1],!zs(t,Ur,Dr,Nr,la))?!1:(ca.crossVectors(Vi,Wi),t=[ca.x,ca.y,ca.z],zs(t,Ur,Dr,Nr,la))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ri=[new w,new w,new w,new w,new w,new w,new w,new w],pi=new w,oa=new ti,Ur=new w,Dr=new w,Nr=new w,Vi=new w,Wi=new w,lr=new w,vn=new w,la=new w,ca=new w,cr=new w;function zs(r,e,t,i,n){for(let a=0,s=r.length-3;a<=s;a+=3){cr.fromArray(r,a);let o=n.x*Math.abs(cr.x)+n.y*Math.abs(cr.y)+n.z*Math.abs(cr.z),l=e.dot(cr),c=t.dot(cr),h=i.dot(cr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Kd=new ti,yn=new w,Gs=new w,Yt=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Kd.setFromPoints(e).getCenter(i);let n=0;for(let a=0,s=e.length;a<s;a++)n=Math.max(n,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yn.subVectors(e,this.center);let t=yn.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(yn,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yn.copy(e.center).add(Gs)),this.expandByPoint(yn.copy(e.center).sub(Gs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ai=new w,ks=new w,ha=new w,Xi=new w,Vs=new w,ua=new w,Ws=new w,cn=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){ks.copy(e).add(t).multiplyScalar(.5),ha.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(ks);let a=e.distanceTo(t)*.5,s=-this.direction.dot(ha),o=Xi.dot(this.direction),l=-Xi.dot(ha),c=Xi.lengthSq(),h=Math.abs(1-s*s),u,d,p,g;if(h>0)if(u=s*l-o,d=s*o-l,g=a*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,p=u*(u+s*d+2*o)+d*(s*u+d+2*l)+c}else d=a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(ks).addScaledVector(ha,d),p}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);let i=Ai.dot(this.direction),n=Ai.dot(Ai)-i*i,a=e.radius*e.radius;if(n>a)return null;let s=Math.sqrt(a-n),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||a>n||((a>i||isNaN(i))&&(i=a),(s<n||isNaN(n))&&(n=s),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,i,n,a){Vs.subVectors(t,e),ua.subVectors(i,e),Ws.crossVectors(Vs,ua);let s=this.direction.dot(Ws),o;if(s>0){if(n)return null;o=1}else if(s<0)o=-1,s=-s;else return null;Xi.subVectors(this.origin,e);let l=o*this.direction.dot(ua.crossVectors(Xi,ua));if(l<0)return null;let c=o*this.direction.dot(Vs.cross(Xi));if(c<0||l+c>s)return null;let h=-o*Xi.dot(Ws);return h<0?null:this.at(h/s,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class r{constructor(e,t,i,n,a,s,o,l,c,h,u,d,p,g,y,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,s,o,l,c,h,u,d,p,g,y,f)}set(e,t,i,n,a,s,o,l,c,h,u,d,p,g,y,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=n,m[1]=a,m[5]=s,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=y,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/Or.setFromMatrixColumn(e,0).length(),a=1/Or.setFromMatrixColumn(e,1).length(),s=1/Or.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*h,p=s*u,g=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=g+p*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,y=c*u;t[0]=d+y*o,t[4]=g*o-p,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=p*o-g,t[6]=y+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,y=c*u;t[0]=d-y*o,t[4]=-s*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=s*h,t[9]=y-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*h,p=s*u,g=o*h,y=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,p=s*c,g=o*l,y=o*c;t[0]=l*h,t[4]=y-d*u,t[8]=g*u+p,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-y*u}else if(e.order==="XZY"){let d=s*l,p=s*c,g=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=s*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jd,e,Qd)}lookAt(e,t,i){let n=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),ji.crossVectors(i,$t),ji.lengthSq()===0&&(Math.abs(i.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),ji.crossVectors(i,$t)),ji.normalize(),da.crossVectors($t,ji),n[0]=ji.x,n[4]=da.x,n[8]=$t.x,n[1]=ji.y,n[5]=da.y,n[9]=$t.y,n[2]=ji.z,n[6]=da.z,n[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],y=i[6],f=i[10],m=i[14],x=i[3],v=i[7],M=i[11],P=i[15],S=n[0],E=n[4],A=n[8],U=n[12],_=n[1],b=n[5],L=n[9],D=n[13],N=n[2],H=n[6],B=n[10],K=n[14],V=n[3],re=n[7],ce=n[11],ye=n[15];return a[0]=s*S+o*_+l*N+c*V,a[4]=s*E+o*b+l*H+c*re,a[8]=s*A+o*L+l*B+c*ce,a[12]=s*U+o*D+l*K+c*ye,a[1]=h*S+u*_+d*N+p*V,a[5]=h*E+u*b+d*H+p*re,a[9]=h*A+u*L+d*B+p*ce,a[13]=h*U+u*D+d*K+p*ye,a[2]=g*S+y*_+f*N+m*V,a[6]=g*E+y*b+f*H+m*re,a[10]=g*A+y*L+f*B+m*ce,a[14]=g*U+y*D+f*K+m*ye,a[3]=x*S+v*_+M*N+P*V,a[7]=x*E+v*b+M*H+P*re,a[11]=x*A+v*L+M*B+P*ce,a[15]=x*U+v*D+M*K+P*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],y=e[7],f=e[11],m=e[15];return g*(+a*l*u-n*c*u-a*o*d+i*c*d+n*o*p-i*l*p)+y*(+t*l*p-t*c*d+a*s*d-n*s*p+n*c*h-a*l*h)+f*(+t*c*u-t*o*p-a*s*u+i*s*p+a*o*h-i*c*h)+m*(-n*o*h-t*l*u+t*o*d+n*s*u-i*s*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],y=e[13],f=e[14],m=e[15],x=u*f*c-y*d*c+y*l*p-o*f*p-u*l*m+o*d*m,v=g*d*c-h*f*c-g*l*p+s*f*p+h*l*m-s*d*m,M=h*y*c-g*u*c+g*o*p-s*y*p-h*o*m+s*u*m,P=g*u*l-h*y*l-g*o*d+s*y*d+h*o*f-s*u*f,S=t*x+i*v+n*M+a*P;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=x*E,e[1]=(y*d*a-u*f*a-y*n*p+i*f*p+u*n*m-i*d*m)*E,e[2]=(o*f*a-y*l*a+y*n*c-i*f*c-o*n*m+i*l*m)*E,e[3]=(u*l*a-o*d*a-u*n*c+i*d*c+o*n*p-i*l*p)*E,e[4]=v*E,e[5]=(h*f*a-g*d*a+g*n*p-t*f*p-h*n*m+t*d*m)*E,e[6]=(g*l*a-s*f*a-g*n*c+t*f*c+s*n*m-t*l*m)*E,e[7]=(s*d*a-h*l*a+h*n*c-t*d*c-s*n*p+t*l*p)*E,e[8]=M*E,e[9]=(g*u*a-h*y*a-g*i*p+t*y*p+h*i*m-t*u*m)*E,e[10]=(s*y*a-g*o*a+g*i*c-t*y*c-s*i*m+t*o*m)*E,e[11]=(h*o*a-s*u*a-h*i*c+t*u*c+s*i*p-t*o*p)*E,e[12]=P*E,e[13]=(h*y*n-g*u*n+g*i*d-t*y*d-h*i*f+t*u*f)*E,e[14]=(g*o*n-s*y*n-g*i*l+t*y*l+s*i*f-t*o*f)*E,e[15]=(s*u*n-h*o*n+h*i*l-t*u*l-s*i*d+t*o*d)*E,this}scale(e){let t=this.elements,i=e.x,n=e.y,a=e.z;return t[0]*=i,t[4]*=n,t[8]*=a,t[1]*=i,t[5]*=n,t[9]*=a,t[2]*=i,t[6]*=n,t[10]*=a,t[3]*=i,t[7]*=n,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*s,0,c*l-n*o,h*l+n*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,a,s){return this.set(1,i,a,0,e,1,s,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,d=a*c,p=a*h,g=a*u,y=s*h,f=s*u,m=o*u,x=l*c,v=l*h,M=l*u,P=i.x,S=i.y,E=i.z;return n[0]=(1-(y+m))*P,n[1]=(p+M)*P,n[2]=(g-v)*P,n[3]=0,n[4]=(p-M)*S,n[5]=(1-(d+m))*S,n[6]=(f+x)*S,n[7]=0,n[8]=(g+v)*E,n[9]=(f-x)*E,n[10]=(1-(d+y))*E,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,a=Or.set(n[0],n[1],n[2]).length(),s=Or.set(n[4],n[5],n[6]).length(),o=Or.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),e.x=n[12],e.y=n[13],e.z=n[14],fi.copy(this);let l=1/a,c=1/s,h=1/o;return fi.elements[0]*=l,fi.elements[1]*=l,fi.elements[2]*=l,fi.elements[4]*=c,fi.elements[5]*=c,fi.elements[6]*=c,fi.elements[8]*=h,fi.elements[9]*=h,fi.elements[10]*=h,t.setFromRotationMatrix(fi),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,n,a,s,o=Ni){let l=this.elements,c=2*a/(t-e),h=2*a/(i-n),u=(t+e)/(t-e),d=(i+n)/(i-n),p,g;if(o===Ni)p=-(s+a)/(s-a),g=-2*s*a/(s-a);else if(o===Ka)p=-s/(s-a),g=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,a,s,o=Ni){let l=this.elements,c=1/(t-e),h=1/(i-n),u=1/(s-a),d=(t+e)*c,p=(i+n)*h,g,y;if(o===Ni)g=(s+a)*u,y=-2*u;else if(o===Ka)g=a*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Or=new w,fi=new Ie,Jd=new w(0,0,0),Qd=new w(1,1,1),ji=new w,da=new w,$t=new w,Hc=new Ie,Bc=new qe,Ct=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,a=n[0],s=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Rt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Hc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bc.setFromEuler(this),this.setFromQuaternion(Bc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ct.DEFAULT_ORDER="XYZ";var $a=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$d=0,Fc=new w,Hr=new qe,Ci=new Ie,pa=new w,_n=new w,ep=new w,tp=new qe,zc=new w(1,0,0),Gc=new w(0,1,0),kc=new w(0,0,1),Vc={type:"added"},ip={type:"removed"},Br={type:"childadded",child:null},Xs={type:"childremoved",child:null},pt=class r extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new w,t=new Ct,i=new qe,n=new w(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ie},normalMatrix:{value:new je}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.premultiply(Hr),this}rotateX(e){return this.rotateOnAxis(zc,e)}rotateY(e){return this.rotateOnAxis(Gc,e)}rotateZ(e){return this.rotateOnAxis(kc,e)}translateOnAxis(e,t){return Fc.copy(e).applyQuaternion(this.quaternion),this.position.add(Fc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zc,e)}translateY(e){return this.translateOnAxis(Gc,e)}translateZ(e){return this.translateOnAxis(kc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?pa.copy(e):pa.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),_n.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(_n,pa,this.up):Ci.lookAt(pa,_n,this.up),this.quaternion.setFromRotationMatrix(Ci),n&&(Ci.extractRotation(n.matrixWorld),Hr.setFromRotationMatrix(Ci),this.quaternion.premultiply(Hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vc),Br.child=e,this.dispatchEvent(Br),Br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ip),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vc),Br.child=e,this.dispatchEvent(Br),Br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,e,ep),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,tp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));n.material=o}else n.material=a(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),p=s(e.animations),g=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=n,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};pt.DEFAULT_UP=new w(0,1,0),pt.DEFAULT_MATRIX_AUTO_UPDATE=!0,pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mi=new w,Pi=new w,js=new w,Ii=new w,Fr=new w,zr=new w,Wc=new w,qs=new w,Ys=new w,Zs=new w,Ks=new it,Js=new it,Qs=new it,Di=class r{constructor(e=new w,t=new w,i=new w){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),mi.subVectors(e,t),n.cross(mi);let a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(e,t,i,n,a){mi.subVectors(n,t),Pi.subVectors(i,t),js.subVectors(e,t);let s=mi.dot(mi),o=mi.dot(Pi),l=mi.dot(js),c=Pi.dot(Pi),h=Pi.dot(js),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(s*h-o*l)*d;return a.set(1-p-g,g,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,i,n,a,s,o,l){return this.getBarycoord(e,t,i,n,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ii.x),l.addScaledVector(s,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(e,t,i,n,a,s){return Ks.setScalar(0),Js.setScalar(0),Qs.setScalar(0),Ks.fromBufferAttribute(e,t),Js.fromBufferAttribute(e,i),Qs.fromBufferAttribute(e,n),s.setScalar(0),s.addScaledVector(Ks,a.x),s.addScaledVector(Js,a.y),s.addScaledVector(Qs,a.z),s}static isFrontFacing(e,t,i,n){return mi.subVectors(i,t),Pi.subVectors(e,t),mi.cross(Pi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),mi.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,a){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,a)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,a=this.c,s,o;Fr.subVectors(n,i),zr.subVectors(a,i),qs.subVectors(e,i);let l=Fr.dot(qs),c=zr.dot(qs);if(l<=0&&c<=0)return t.copy(i);Ys.subVectors(e,n);let h=Fr.dot(Ys),u=zr.dot(Ys);if(h>=0&&u<=h)return t.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(i).addScaledVector(Fr,s);Zs.subVectors(e,a);let p=Fr.dot(Zs),g=zr.dot(Zs);if(g>=0&&p<=g)return t.copy(a);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(zr,o);let f=h*g-p*u;if(f<=0&&u-h>=0&&p-g>=0)return Wc.subVectors(a,n),o=(u-h)/(u-h+(p-g)),t.copy(n).addScaledVector(Wc,o);let m=1/(f+y+d);return s=y*m,o=d*m,t.copy(i).addScaledVector(Fr,s).addScaledVector(zr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},fa={h:0,s:0,l:0};function $s(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var me=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=tt.workingColorSpace){if(e=nc(e,1),t=Rt(t,0,1),i=Rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=$s(s,a,e+1/3),this.g=$s(s,a,e),this.b=$s(s,a,e-1/3)}return tt.toWorkingColorSpace(this,n),this}setStyle(e,t=gt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=n[1],o=n[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=n[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let i=Zh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tn(e.r),this.g=tn(e.g),this.b=tn(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return tt.fromWorkingColorSpace(Ot.copy(this),e),Math.round(Rt(Ot.r*255,0,255))*65536+Math.round(Rt(Ot.g*255,0,255))*256+Math.round(Rt(Ot.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(Ot.copy(this),t);let i=Ot.r,n=Ot.g,a=Ot.b,s=Math.max(i,n,a),o=Math.min(i,n,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case i:l=(n-a)/u+(n<a?6:0);break;case n:l=(a-i)/u+2;break;case a:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=gt){tt.fromWorkingColorSpace(Ot.copy(this),e);let t=Ot.r,i=Ot.g,n=Ot.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(fa);let i=An(qi.h,fa.h,t),n=An(qi.s,fa.s,t),a=An(qi.l,fa.l,t);return this.setHSL(i,n,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*n,this.g=a[1]*t+a[4]*i+a[7]*n,this.b=a[2]*t+a[5]*i+a[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new me;me.NAMES=Zh;var rp=0,Bi=class extends er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=Qr,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vo,this.blendDst=yo,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=nn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ir,this.stencilZFail=Ir,this.stencilZPass=Ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qr&&(i.blending=this.blending),this.side!==$i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==vo&&(i.blendSrc=this.blendSrc),this.blendDst!==yo&&(i.blendDst=this.blendDst),this.blendEquation!==mr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==nn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ir&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ir&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ir&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(t){let a=n(e.textures),s=n(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Zt=class extends Bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ct,this.combine=Nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ty=np();function np(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:a,exponentTable:s,offsetTable:o}}var Et=new w,ma=new Y,_t=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=tl,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ma.fromBufferAttribute(this,t),ma.applyMatrix3(e),this.setXY(t,ma.x,ma.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=vi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),n=rt(n,this.array),a=rt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==tl&&(e.usage=this.usage),e}};var es=class extends _t{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ts=class extends _t{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var He=class extends _t{constructor(e,t,i){super(new Float32Array(e),t,i)}},ap=0,oi=new Ie,eo=new pt,Gr=new w,ei=new ti,xn=new ti,Lt=new w,$e=class r extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yh(e)?ts:es)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new je().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,i){return oi.makeTranslation(e,t,i),this.applyMatrix4(oi),this}scale(e,t,i){return oi.makeScale(e,t,i),this.applyMatrix4(oi),this}lookAt(e){return eo.lookAt(e),eo.updateMatrix(),this.applyMatrix4(eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){let t=[];for(let i=0,n=e.length;i<n;i++){let a=e[i];t.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new He(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let a=t[i];ei.setFromBufferAttribute(a),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(e){let i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];xn.setFromBufferAttribute(o),this.morphTargetsRelative?(Lt.addVectors(ei.min,xn.min),ei.expandByPoint(Lt),Lt.addVectors(ei.max,xn.max),ei.expandByPoint(Lt)):(ei.expandByPoint(xn.min),ei.expandByPoint(xn.max))}ei.getCenter(i);let n=0;for(let a=0,s=e.count;a<s;a++)Lt.fromBufferAttribute(e,a),n=Math.max(n,i.distanceToSquared(Lt));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Lt.fromBufferAttribute(o,c),l&&(Gr.fromBufferAttribute(e,c),Lt.add(Gr)),n=Math.max(n,i.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<i.count;A++)o[A]=new w,l[A]=new w;let c=new w,h=new w,u=new w,d=new Y,p=new Y,g=new Y,y=new w,f=new w;function m(A,U,_){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,U),u.fromBufferAttribute(i,_),d.fromBufferAttribute(a,A),p.fromBufferAttribute(a,U),g.fromBufferAttribute(a,_),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let b=1/(p.x*g.y-g.x*p.y);isFinite(b)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(b),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(b),o[A].add(y),o[U].add(y),o[_].add(y),l[A].add(f),l[U].add(f),l[_].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let A=0,U=x.length;A<U;++A){let _=x[A],b=_.start,L=_.count;for(let D=b,N=b+L;D<N;D+=3)m(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let v=new w,M=new w,P=new w,S=new w;function E(A){P.fromBufferAttribute(n,A),S.copy(P);let U=o[A];v.copy(U),v.sub(P.multiplyScalar(P.dot(U))).normalize(),M.crossVectors(S,U);let _=M.dot(l[A])<0?-1:1;s.setXYZW(A,v.x,v.y,v.z,_)}for(let A=0,U=x.length;A<U;++A){let _=x[A],b=_.start,L=_.count;for(let D=b,N=b+L;D<N;D+=3)E(e.getX(D+0)),E(e.getX(D+1)),E(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new w,a=new w,s=new w,o=new w,l=new w,c=new w,h=new w,u=new w;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),y=e.getX(d+1),f=e.getX(d+2);n.fromBufferAttribute(t,g),a.fromBufferAttribute(t,y),s.fromBufferAttribute(t,f),h.subVectors(s,a),u.subVectors(n,a),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)n.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.subVectors(n,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let y=0,f=l.length;y<f;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*h;for(let m=0;m<h;m++)d[g++]=c[p++]}return new _t(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=e(l,i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(n[l]=h,a=!0)}a&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xc=new Ie,hr=new cn,ga=new Yt,jc=new w,va=new w,ya=new w,_a=new w,to=new w,xa=new w,qc=new w,Ma=new w,De=class extends pt{constructor(e=new $e,t=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){let s=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(a&&o){xa.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(to.fromBufferAttribute(u,e),s?xa.addScaledVector(to,h):xa.addScaledVector(to.sub(t),h))}t.add(xa)}return t}raycast(e,t){let i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(a),hr.copy(e.ray).recast(e.near),!(ga.containsPoint(hr.origin)===!1&&(hr.intersectSphere(ga,jc)===null||hr.origin.distanceToSquared(jc)>(e.far-e.near)**2))&&(Xc.copy(a).invert(),hr.copy(e.ray).applyMatrix4(Xc),!(i.boundingBox!==null&&hr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,hr)))}_computeIntersections(e,t,i){let n,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let g=0,y=d.length;g<y;g++){let f=d[g],m=s[f.materialIndex],x=Math.max(f.start,p.start),v=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let M=x,P=v;M<P;M+=3){let S=o.getX(M),E=o.getX(M+1),A=o.getX(M+2);n=ba(this,m,e,i,c,h,u,S,E,A),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=f.materialIndex,t.push(n))}}else{let g=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let f=g,m=y;f<m;f+=3){let x=o.getX(f),v=o.getX(f+1),M=o.getX(f+2);n=ba(this,s,e,i,c,h,u,x,v,M),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(s))for(let g=0,y=d.length;g<y;g++){let f=d[g],m=s[f.materialIndex],x=Math.max(f.start,p.start),v=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let M=x,P=v;M<P;M+=3){let S=M,E=M+1,A=M+2;n=ba(this,m,e,i,c,h,u,S,E,A),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=f.materialIndex,t.push(n))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let f=g,m=y;f<m;f+=3){let x=f,v=f+1,M=f+2;n=ba(this,s,e,i,c,h,u,x,v,M),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}}}};function sp(r,e,t,i,n,a,s,o){let l;if(e.side===Ut?l=i.intersectTriangle(s,a,n,!0,o):l=i.intersectTriangle(n,a,s,e.side===$i,o),l===null)return null;Ma.copy(o),Ma.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Ma);return c<t.near||c>t.far?null:{distance:c,point:Ma.clone(),object:r}}function ba(r,e,t,i,n,a,s,o,l,c){r.getVertexPosition(o,va),r.getVertexPosition(l,ya),r.getVertexPosition(c,_a);let h=sp(r,e,t,i,va,ya,_a,qc);if(h){let u=new w;Di.getBarycoord(qc,va,ya,_a,u),n&&(h.uv=Di.getInterpolatedAttribute(n,o,l,c,u,new Y)),a&&(h.uv1=Di.getInterpolatedAttribute(a,o,l,c,u,new Y)),s&&(h.normal=Di.getInterpolatedAttribute(s,o,l,c,u,new w),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new w,materialIndex:0};Di.getNormal(va,ya,_a,d.normal),h.face=d,h.barycoord=u}return h}var Ce=class r extends $e{constructor(e=1,t=1,i=1,n=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:a,depthSegments:s};let o=this;n=Math.floor(n),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,s,a,0),g("z","y","x",1,-1,i,t,-e,s,a,1),g("x","z","y",1,1,e,i,t,n,s,2),g("x","z","y",1,-1,e,i,-t,n,s,3),g("x","y","z",1,-1,e,t,i,n,a,4),g("x","y","z",-1,-1,e,t,-i,n,a,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2));function g(y,f,m,x,v,M,P,S,E,A,U){let _=M/E,b=P/A,L=M/2,D=P/2,N=S/2,H=E+1,B=A+1,K=0,V=0,re=new w;for(let ce=0;ce<B;ce++){let ye=ce*b-D;for(let Ne=0;Ne<H;Ne++){let ue=Ne*_-L;re[y]=ue*x,re[f]=ye*v,re[m]=N,c.push(re.x,re.y,re.z),re[y]=0,re[f]=0,re[m]=S>0?1:-1,h.push(re.x,re.y,re.z),u.push(Ne/E),u.push(1-ce/A),K+=1}}for(let ce=0;ce<A;ce++)for(let ye=0;ye<E;ye++){let Ne=d+ye+H*ce,ue=d+ye+H*(ce+1),G=d+(ye+1)+H*(ce+1),q=d+(ye+1)+H*ce;l.push(Ne,ue,q),l.push(ue,G,q),V+=6}o.addGroup(p,V,U),p+=V,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function hn(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Gt(r){let e={};for(let t=0;t<r.length;t++){let i=hn(r[t]);for(let n in i)e[n]=i[n]}return e}function op(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Kh(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var lp={clone:hn,merge:Gt},cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends Bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cp,this.fragmentShader=hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hn(e.uniforms),this.uniformsGroups=op(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},On=class extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new w,Yc=new Y,Zc=new Y,Ht=class extends On{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Dn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(en*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dn*2*Math.atan(Math.tan(en*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,Yc,Zc),t.subVectors(Zc,Yc)}setViewOffset(e,t,i,n,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(en*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,a=-.5*n,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*n/l,t-=s.offsetY*i/c,n*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},kr=-90,Vr=1,al=class extends pt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ht(kr,Vr,e,t);n.layers=this.layers,this.add(n);let a=new Ht(kr,Vr,e,t);a.layers=this.layers,this.add(a);let s=new Ht(kr,Vr,e,t);s.layers=this.layers,this.add(s);let o=new Ht(kr,Vr,e,t);o.layers=this.layers,this.add(o);let l=new Ht(kr,Vr,e,t);l.layers=this.layers,this.add(l);let c=new Ht(kr,Vr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ka)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,a),e.setRenderTarget(i,1,n),e.render(t,s),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},is=class extends kt{constructor(e,t,i,n,a,s,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:an,super(e,t,i,n,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sl=class extends Hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new is(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:gi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ce(5,5,5),a=new ii({name:"CubemapFromEquirect",uniforms:hn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ut,blending:Ki});a.uniforms.tEquirect.value=t;let s=new De(n,a),o=t.minFilter;return t.minFilter===xr&&(t.minFilter=gi),new al(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,n){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,n);e.setRenderTarget(a)}},io=new w,up=new w,dp=new je,Ui=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=io.subVectors(i,t).cross(up.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(io),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/n;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||dp.getNormalMatrix(e),n=this.coplanarPoint(io).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ur=new Yt,Sa=new w,tr=class{constructor(e=new Ui,t=new Ui,i=new Ui,n=new Ui,a=new Ui,s=new Ui){this.planes=[e,t,i,n,a,s]}set(e,t,i,n,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ni){let i=this.planes,n=e.elements,a=n[0],s=n[1],o=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],p=n[8],g=n[9],y=n[10],f=n[11],m=n[12],x=n[13],v=n[14],M=n[15];if(i[0].setComponents(l-a,d-c,f-p,M-m).normalize(),i[1].setComponents(l+a,d+c,f+p,M+m).normalize(),i[2].setComponents(l+s,d+h,f+g,M+x).normalize(),i[3].setComponents(l-s,d-h,f-g,M-x).normalize(),i[4].setComponents(l-o,d-u,f-y,M-v).normalize(),t===Ni)i[5].setComponents(l+o,d+u,f+y,M+v).normalize();else if(t===Ka)i[5].setComponents(o,u,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){return ur.center.set(0,0,0),ur.radius=.7071067811865476,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Sa.x=n.normal.x>0?e.max.x:e.min.x,Sa.y=n.normal.y>0?e.max.y:e.min.y,Sa.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Jh(){let r=null,e=!1,t=null,i=null;function n(a,s){t(a,s),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){r=a}}}function pp(r){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=r.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],y=u[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,u[d]=y)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let y=u[p];r.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:a,update:s}}var Hn=class r extends $e{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],y=[],f=[];for(let m=0;m<h;m++){let x=m*d-s;for(let v=0;v<c;v++){let M=v*u-a;g.push(M,-x,0),y.push(0,0,1),f.push(v/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let v=x+c*m,M=x+c*(m+1),P=x+1+c*(m+1),S=x+1+c*m;p.push(v,M,S),p.push(M,P,S)}this.setIndex(p),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(y,3)),this.setAttribute("uv",new He(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mp=`#ifdef USE_ALPHAHASH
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
#endif`,gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xp=`#ifdef USE_AOMAP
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
#endif`,Mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bp=`#ifdef USE_BATCHING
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
#endif`,Sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ap=`#ifdef USE_BUMPMAP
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hp=`#define PI 3.141592653589793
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
} // validated`,Bp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fp=`vec3 transformedNormal = objectNormal;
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
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xp=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$p=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ef=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tf=`#ifdef USE_GRADIENTMAP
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
}`,rf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sf=`uniform bool receiveShadow;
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
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,lf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,df=`PhysicalMaterial material;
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
#endif`,pf=`struct PhysicalMaterial {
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
}`,ff=`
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
#endif`,mf=`#if defined( RE_IndirectDiffuse )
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
#endif`,gf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_f=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ef=`#if defined( USE_POINTS_UV )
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
#endif`,wf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Af=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pf=`#ifdef USE_MORPHTARGETS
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
#endif`,If=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Uf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Of=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hf=`#ifdef USE_NORMALMAP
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
#endif`,Bf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ff=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$f=`float getShadowMask() {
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
}`,em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,cm=`#ifdef USE_TRANSMISSION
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mm=`uniform sampler2D t2D;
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`#include <common>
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
}`,Mm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,bm=`#define DISTANCE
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
}`,Sm=`#define DISTANCE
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`uniform float scale;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Pm=`#define LAMBERT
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
}`,Im=`#define LAMBERT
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
}`,Lm=`#define MATCAP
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
}`,Um=`#define MATCAP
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
}`,Dm=`#define NORMAL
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
}`,Nm=`#define NORMAL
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
}`,Om=`#define PHONG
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
}`,Hm=`#define PHONG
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
}`,Bm=`#define STANDARD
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
}`,Fm=`#define STANDARD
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
}`,zm=`#define TOON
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
}`,Gm=`#define TOON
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
}`,km=`uniform float size;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,Xm=`uniform vec3 color;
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
}`,jm=`uniform float rotation;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:fp,alphahash_pars_fragment:mp,alphamap_fragment:gp,alphamap_pars_fragment:vp,alphatest_fragment:yp,alphatest_pars_fragment:_p,aomap_fragment:xp,aomap_pars_fragment:Mp,batching_pars_vertex:bp,batching_vertex:Sp,begin_vertex:Ep,beginnormal_vertex:wp,bsdfs:Tp,iridescence_fragment:Rp,bumpmap_pars_fragment:Ap,clipping_planes_fragment:Cp,clipping_planes_pars_fragment:Pp,clipping_planes_pars_vertex:Ip,clipping_planes_vertex:Lp,color_fragment:Up,color_pars_fragment:Dp,color_pars_vertex:Np,color_vertex:Op,common:Hp,cube_uv_reflection_fragment:Bp,defaultnormal_vertex:Fp,displacementmap_pars_vertex:zp,displacementmap_vertex:Gp,emissivemap_fragment:kp,emissivemap_pars_fragment:Vp,colorspace_fragment:Wp,colorspace_pars_fragment:Xp,envmap_fragment:jp,envmap_common_pars_fragment:qp,envmap_pars_fragment:Yp,envmap_pars_vertex:Zp,envmap_physical_pars_fragment:of,envmap_vertex:Kp,fog_vertex:Jp,fog_pars_vertex:Qp,fog_fragment:$p,fog_pars_fragment:ef,gradientmap_pars_fragment:tf,lightmap_pars_fragment:rf,lights_lambert_fragment:nf,lights_lambert_pars_fragment:af,lights_pars_begin:sf,lights_toon_fragment:lf,lights_toon_pars_fragment:cf,lights_phong_fragment:hf,lights_phong_pars_fragment:uf,lights_physical_fragment:df,lights_physical_pars_fragment:pf,lights_fragment_begin:ff,lights_fragment_maps:mf,lights_fragment_end:gf,logdepthbuf_fragment:vf,logdepthbuf_pars_fragment:yf,logdepthbuf_pars_vertex:_f,logdepthbuf_vertex:xf,map_fragment:Mf,map_pars_fragment:bf,map_particle_fragment:Sf,map_particle_pars_fragment:Ef,metalnessmap_fragment:wf,metalnessmap_pars_fragment:Tf,morphinstance_vertex:Rf,morphcolor_vertex:Af,morphnormal_vertex:Cf,morphtarget_pars_vertex:Pf,morphtarget_vertex:If,normal_fragment_begin:Lf,normal_fragment_maps:Uf,normal_pars_fragment:Df,normal_pars_vertex:Nf,normal_vertex:Of,normalmap_pars_fragment:Hf,clearcoat_normal_fragment_begin:Bf,clearcoat_normal_fragment_maps:Ff,clearcoat_pars_fragment:zf,iridescence_pars_fragment:Gf,opaque_fragment:kf,packing:Vf,premultiplied_alpha_fragment:Wf,project_vertex:Xf,dithering_fragment:jf,dithering_pars_fragment:qf,roughnessmap_fragment:Yf,roughnessmap_pars_fragment:Zf,shadowmap_pars_fragment:Kf,shadowmap_pars_vertex:Jf,shadowmap_vertex:Qf,shadowmask_pars_fragment:$f,skinbase_vertex:em,skinning_pars_vertex:tm,skinning_vertex:im,skinnormal_vertex:rm,specularmap_fragment:nm,specularmap_pars_fragment:am,tonemapping_fragment:sm,tonemapping_pars_fragment:om,transmission_fragment:lm,transmission_pars_fragment:cm,uv_pars_fragment:hm,uv_pars_vertex:um,uv_vertex:dm,worldpos_vertex:pm,background_vert:fm,background_frag:mm,backgroundCube_vert:gm,backgroundCube_frag:vm,cube_vert:ym,cube_frag:_m,depth_vert:xm,depth_frag:Mm,distanceRGBA_vert:bm,distanceRGBA_frag:Sm,equirect_vert:Em,equirect_frag:wm,linedashed_vert:Tm,linedashed_frag:Rm,meshbasic_vert:Am,meshbasic_frag:Cm,meshlambert_vert:Pm,meshlambert_frag:Im,meshmatcap_vert:Lm,meshmatcap_frag:Um,meshnormal_vert:Dm,meshnormal_frag:Nm,meshphong_vert:Om,meshphong_frag:Hm,meshphysical_vert:Bm,meshphysical_frag:Fm,meshtoon_vert:zm,meshtoon_frag:Gm,points_vert:km,points_frag:Vm,shadow_vert:Wm,shadow_frag:Xm,sprite_vert:jm,sprite_frag:qm},fe={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Y(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new Y(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Mi={basic:{uniforms:Gt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Gt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new me(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Gt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Gt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Gt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new me(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Gt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Gt([fe.points,fe.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Gt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Gt([fe.common,fe.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Gt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Gt([fe.sprite,fe.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:Gt([fe.common,fe.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:Gt([fe.lights,fe.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Mi.physical={uniforms:Gt([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Y(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Y},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Y},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Ea={r:0,b:0,g:0},dr=new Ct,Ym=new Ie;function Zm(r,e,t,i,n,a,s){let o=new me(0),l=a===!0?0:1,c,h,u=null,d=0,p=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function y(x){let v=!1,M=g(x);M===null?m(o,l):M&&M.isColor&&(m(M,1),v=!0);let P=r.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,s):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(r.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function f(x,v){let M=g(v);M&&(M.isCubeTexture||M.mapping===bs)?(h===void 0&&(h=new De(new Ce(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:hn(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),dr.copy(v.backgroundRotation),dr.x*=-1,dr.y*=-1,dr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ym.makeRotationFromEuler(dr)),h.material.toneMapped=tt.getTransfer(M.colorSpace)!==ut,(u!==M||d!==M.version||p!==r.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,p=r.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new De(new Hn(2,2),new ii({name:"BackgroundMaterial",uniforms:hn(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=tt.getTransfer(M.colorSpace)!==ut,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||p!==r.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,p=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,v){x.getRGB(Ea,Kh(r)),i.buffers.color.setClear(Ea.r,Ea.g,Ea.b,v,s)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),l=v,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,m(o,l)},render:y,addToRenderList:f}}function Km(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null),a=n,s=!1;function o(_,b,L,D,N){let H=!1,B=u(D,L,b);a!==B&&(a=B,c(a.object)),H=p(_,D,L,N),H&&g(_,D,L,N),N!==null&&e.update(N,r.ELEMENT_ARRAY_BUFFER),(H||s)&&(s=!1,M(_,b,L,D),N!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return r.createVertexArray()}function c(_){return r.bindVertexArray(_)}function h(_){return r.deleteVertexArray(_)}function u(_,b,L){let D=L.wireframe===!0,N=i[_.id];N===void 0&&(N={},i[_.id]=N);let H=N[b.id];H===void 0&&(H={},N[b.id]=H);let B=H[D];return B===void 0&&(B=d(l()),H[D]=B),B}function d(_){let b=[],L=[],D=[];for(let N=0;N<t;N++)b[N]=0,L[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:L,attributeDivisors:D,object:_,attributes:{},index:null}}function p(_,b,L,D){let N=a.attributes,H=b.attributes,B=0,K=L.getAttributes();for(let V in K)if(K[V].location>=0){let re=N[V],ce=H[V];if(ce===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(ce=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(ce=_.instanceColor)),re===void 0||re.attribute!==ce||ce&&re.data!==ce.data)return!0;B++}return a.attributesNum!==B||a.index!==D}function g(_,b,L,D){let N={},H=b.attributes,B=0,K=L.getAttributes();for(let V in K)if(K[V].location>=0){let re=H[V];re===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(re=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(re=_.instanceColor));let ce={};ce.attribute=re,re&&re.data&&(ce.data=re.data),N[V]=ce,B++}a.attributes=N,a.attributesNum=B,a.index=D}function y(){let _=a.newAttributes;for(let b=0,L=_.length;b<L;b++)_[b]=0}function f(_){m(_,0)}function m(_,b){let L=a.newAttributes,D=a.enabledAttributes,N=a.attributeDivisors;L[_]=1,D[_]===0&&(r.enableVertexAttribArray(_),D[_]=1),N[_]!==b&&(r.vertexAttribDivisor(_,b),N[_]=b)}function x(){let _=a.newAttributes,b=a.enabledAttributes;for(let L=0,D=b.length;L<D;L++)b[L]!==_[L]&&(r.disableVertexAttribArray(L),b[L]=0)}function v(_,b,L,D,N,H,B){B===!0?r.vertexAttribIPointer(_,b,L,N,H):r.vertexAttribPointer(_,b,L,D,N,H)}function M(_,b,L,D){y();let N=D.attributes,H=L.getAttributes(),B=b.defaultAttributeValues;for(let K in H){let V=H[K];if(V.location>=0){let re=N[K];if(re===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(re=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(re=_.instanceColor)),re!==void 0){let ce=re.normalized,ye=re.itemSize,Ne=e.get(re);if(Ne===void 0)continue;let ue=Ne.buffer,G=Ne.type,q=Ne.bytesPerElement,te=G===r.INT||G===r.UNSIGNED_INT||re.gpuType===Kl;if(re.isInterleavedBufferAttribute){let he=re.data,Te=he.stride,j=re.offset;if(he.isInstancedInterleavedBuffer){for(let ne=0;ne<V.locationSize;ne++)m(V.location+ne,he.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ne=0;ne<V.locationSize;ne++)f(V.location+ne);r.bindBuffer(r.ARRAY_BUFFER,ue);for(let ne=0;ne<V.locationSize;ne++)v(V.location+ne,ye/V.locationSize,G,ce,Te*q,(j+ye/V.locationSize*ne)*q,te)}else{if(re.isInstancedBufferAttribute){for(let he=0;he<V.locationSize;he++)m(V.location+he,re.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let he=0;he<V.locationSize;he++)f(V.location+he);r.bindBuffer(r.ARRAY_BUFFER,ue);for(let he=0;he<V.locationSize;he++)v(V.location+he,ye/V.locationSize,G,ce,ye*q,ye/V.locationSize*he*q,te)}}else if(B!==void 0){let ce=B[K];if(ce!==void 0)switch(ce.length){case 2:r.vertexAttrib2fv(V.location,ce);break;case 3:r.vertexAttrib3fv(V.location,ce);break;case 4:r.vertexAttrib4fv(V.location,ce);break;default:r.vertexAttrib1fv(V.location,ce)}}}}x()}function P(){A();for(let _ in i){let b=i[_];for(let L in b){let D=b[L];for(let N in D)h(D[N].object),delete D[N];delete b[L]}delete i[_]}}function S(_){if(i[_.id]===void 0)return;let b=i[_.id];for(let L in b){let D=b[L];for(let N in D)h(D[N].object),delete D[N];delete b[L]}delete i[_.id]}function E(_){for(let b in i){let L=i[b];if(L[_.id]===void 0)continue;let D=L[_.id];for(let N in D)h(D[N].object),delete D[N];delete L[_.id]}}function A(){U(),s=!0,a!==n&&(a=n,c(a.object))}function U(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:A,resetDefaultState:U,dispose:P,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:f,disableUnusedAttributes:x}}function Jm(r,e,t){let i;function n(c){i=c}function a(c,h){r.drawArrays(i,c,h),t.update(h,i,1)}function s(c,h,u){u!==0&&(r.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,i,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)s(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y];for(let y=0;y<d.length;y++)t.update(g,i,d[y])}}this.setMode=n,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Qm(r,e,t,i){let n;function a(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(E){return!(E!==yi&&i.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let A=E===Jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Oi&&i.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==bi&&!A)}function l(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(d===!0){let E=e.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}let p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_TEXTURE_SIZE),f=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,S=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:P,maxSamples:S}}function $m(r){let e=this,t=null,i=0,n=!1,a=!1,s=new Ui,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||n;return n=d,i=u.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,y=u.clipIntersection,f=u.clipShadows,m=r.get(u);if(!n||g===null||g.length===0||a&&!f)a?h(null):c();else{let x=a?0:i,v=x*4,M=m.clippingState||null;l.value=M,M=h(g,d,v,p);for(let P=0;P!==v;++P)M[P]=t[P];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,g){let y=u!==null?u.length:0,f=null;if(y!==0){if(f=l.value,g!==!0||f===null){let m=p+y*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(f===null||f.length<m)&&(f=new Float32Array(m));for(let v=0,M=p;v!==y;++v,M+=4)s.copy(u[v]).applyMatrix4(x,o),s.normal.toArray(f,M),f[M+3]=s.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,f}}function e0(r){let e=new WeakMap;function t(s,o){return o===Ln?s.mapping=an:o===To&&(s.mapping=sn),s}function i(s){if(s&&s.isTexture){let o=s.mapping;if(o===Ln||o===To)if(e.has(s)){let l=e.get(s).texture;return t(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let c=new sl(l.height);return c.fromEquirectangularTexture(r,s),e.set(s,c),s.addEventListener("dispose",n),t(c.texture,s.mapping)}else return null}}return s}function n(s){let o=s.target;o.removeEventListener("dispose",n);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}var rs=class extends On{constructor(e=-1,t=1,i=1,n=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,a=i-e,s=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kr=4,Kc=[.125,.215,.35,.446,.526,.582],gr=20,ro=new rs,Jc=new me,no=null,ao=0,so=0,oo=!1,fr=(1+Math.sqrt(5))/2,Wr=1/fr,Qc=[new w(-fr,Wr,0),new w(fr,Wr,0),new w(-Wr,0,fr),new w(Wr,0,fr),new w(0,fr,-Wr),new w(0,fr,Wr),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)],un=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){no=this._renderer.getRenderTarget(),ao=this._renderer.getActiveCubeFace(),so=this._renderer.getActiveMipmapLevel(),oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,n,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(no,ao,so),this._renderer.xr.enabled=oo,e.scissorTest=!1,wa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===an||e.mapping===sn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),no=this._renderer.getRenderTarget(),ao=this._renderer.getActiveCubeFace(),so=this._renderer.getActiveMipmapLevel(),oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:gi,minFilter:gi,generateMipmaps:!1,type:Jn,format:yi,colorSpace:rr,depthBuffer:!1},n=$c(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$c(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t0(a)),this._blurMaterial=i0(a,e,t)}return n}_compileMaterial(e){let t=new De(this._lodPlanes[0],e);this._renderer.compile(t,ro)}_sceneToCubeUV(e,t,i,n){let a=new Ht(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Jc),l.toneMapping=Ji,l.autoClear=!1;let u=new Zt({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1}),d=new De(new Ce,u),p=!1,g=e.background;g?g.isColor&&(u.color.copy(g),e.background=null,p=!0):(u.color.copy(Jc),p=!0);for(let y=0;y<6;y++){let f=y%3;f===0?(a.up.set(0,s[y],0),a.lookAt(o[y],0,0)):f===1?(a.up.set(0,0,s[y]),a.lookAt(0,o[y],0)):(a.up.set(0,s[y],0),a.lookAt(0,0,o[y]));let m=this._cubeSize;wa(n,f*m,y>2?m:0,m,m),l.setRenderTarget(n),p&&l.render(d,a),l.render(e,a)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===an||e.mapping===sn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=th()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eh());let a=n?this._cubemapMaterial:this._equirectMaterial,s=new De(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;let l=this._cubeSize;wa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,ro)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let a=1;a<n;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Qc[(n-a-1)%Qc.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,n,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,n,"latitudinal",a),this._halfBlur(s,e,i,i,n,"longitudinal",a)}_halfBlur(e,t,i,n,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new De(this._lodPlanes[n],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*gr-1),y=a/g,f=isFinite(a)?1+Math.floor(h*y):gr;f>gr&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${gr}`);let m=[],x=0;for(let E=0;E<gr;++E){let A=E/y,U=Math.exp(-A*A/2);m.push(U),E===0?x+=U:E<f&&(x+=2*U)}for(let E=0;E<m.length;E++)m[E]=m[E]/x;d.envMap.value=e.texture,d.samples.value=f,d.weights.value=m,d.latitudinal.value=s==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;let M=this._sizeLods[n],P=3*M*(n>v-Kr?n-v+Kr:0),S=4*(this._cubeSize-M);wa(t,P,S,3*M,2*M),l.setRenderTarget(t),l.render(u,ro)}};function t0(r){let e=[],t=[],i=[],n=r,a=r-Kr+1+Kc.length;for(let s=0;s<a;s++){let o=Math.pow(2,n);t.push(o);let l=1/o;s>r-Kr?l=Kc[s-r+Kr-1]:s===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,y=3,f=2,m=1,x=new Float32Array(y*g*p),v=new Float32Array(f*g*p),M=new Float32Array(m*g*p);for(let S=0;S<p;S++){let E=S%3*2/3-1,A=S>2?0:-1,U=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];x.set(U,y*g*S),v.set(d,f*g*S);let _=[S,S,S,S,S,S];M.set(_,m*g*S)}let P=new $e;P.setAttribute("position",new _t(x,y)),P.setAttribute("uv",new _t(v,f)),P.setAttribute("faceIndex",new _t(M,m)),e.push(P),n>Kr&&n--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function $c(r,e,t){let i=new Hi(r,e,t);return i.texture.mapping=bs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wa(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function i0(r,e,t){let i=new Float32Array(gr),n=new w(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:ac(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function eh(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ac(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function th(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function ac(){return`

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
	`}function r0(r){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ln||l===To,h=l===an||l===sn;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new un(r)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&n(p)?(t===null&&(t=new un(r)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function n(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function n0(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Xa("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function a0(r,e,t,i){let n={},a=new WeakMap;function s(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let y=d.morphAttributes[g];for(let f=0,m=y.length;f<m;f++)e.remove(y[f])}d.removeEventListener("dispose",s),delete n[d.id];let p=a.get(d);p&&(e.remove(p),a.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",s),n[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],r.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let y=p[g];for(let f=0,m=y.length;f<m;f++)e.update(y[f],r.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,y=0;if(p!==null){let x=p.array;y=p.version;for(let v=0,M=x.length;v<M;v+=3){let P=x[v+0],S=x[v+1],E=x[v+2];d.push(P,S,S,E,E,P)}}else if(g!==void 0){let x=g.array;y=g.version;for(let v=0,M=x.length/3-1;v<M;v+=3){let P=v+0,S=v+1,E=v+2;d.push(P,S,S,E,E,P)}}else return;let f=new(Yh(d)?ts:es)(d,1);f.version=y;let m=a.get(u);m&&e.remove(m),a.set(u,f)}function h(u){let d=a.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return a.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function s0(r,e,t){let i;function n(d){i=d}let a,s;function o(d){a=d.type,s=d.bytesPerElement}function l(d,p){r.drawElements(i,p,a,d*s),t.update(p,i,1)}function c(d,p,g){g!==0&&(r.drawElementsInstanced(i,p,a,d*s,g),t.update(p,i,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,a,d,0,g);let y=0;for(let f=0;f<g;f++)y+=p[f];t.update(y,i,1)}function u(d,p,g,y){if(g===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<d.length;m++)c(d[m]/s,p[m],y[m]);else{f.multiDrawElementsInstancedWEBGL(i,p,0,a,d,0,y,0,g);let m=0;for(let x=0;x<g;x++)m+=p[x];for(let x=0;x<y.length;x++)t.update(m,i,y[x])}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function o0(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case r.TRIANGLES:t.triangles+=o*(a/3);break;case r.LINES:t.lines+=o*(a/2);break;case r.LINE_STRIP:t.lines+=o*(a-1);break;case r.LINE_LOOP:t.lines+=o*a;break;case r.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function l0(r,e,t){let i=new WeakMap,n=new it;function a(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let p=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();let g=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;g===!0&&(M=1),y===!0&&(M=2),f===!0&&(M=3);let P=o.attributes.position.count*M,S=1;P>e.maxTextureSize&&(S=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);let E=new Float32Array(P*S*4*u),A=new Qa(E,P,S,u);A.type=bi,A.needsUpdate=!0;let U=M*4;for(let _=0;_<u;_++){let b=m[_],L=x[_],D=v[_],N=P*S*4*_;for(let H=0;H<b.count;H++){let B=H*U;g===!0&&(n.fromBufferAttribute(b,H),E[N+B+0]=n.x,E[N+B+1]=n.y,E[N+B+2]=n.z,E[N+B+3]=0),y===!0&&(n.fromBufferAttribute(L,H),E[N+B+4]=n.x,E[N+B+5]=n.y,E[N+B+6]=n.z,E[N+B+7]=0),f===!0&&(n.fromBufferAttribute(D,H),E[N+B+8]=n.x,E[N+B+9]=n.y,E[N+B+10]=n.z,E[N+B+11]=D.itemSize===4?n.w:1)}}d={count:u,texture:A,size:new Y(P,S)},i.set(o,d),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:a}}function c0(r,e,t,i){let n=new WeakMap;function a(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(n.get(u)!==c&&(e.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function s(){n=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:s}}var ns=class extends kt{constructor(e,t,i,n,a,s,o,l,c,h=$r){if(h!==$r&&h!==ln)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===$r&&(i=br),i===void 0&&h===ln&&(i=on),super(null,n,a,s,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:jt,this.minFilter=l!==void 0?l:jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Qh=new kt,ih=new ns(1,1),$h=new Qa,eu=new nl,tu=new is,rh=[],nh=[],ah=new Float32Array(16),sh=new Float32Array(9),oh=new Float32Array(4);function fn(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,a=rh[n];if(a===void 0&&(a=new Float32Array(n),rh[n]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,r[s].toArray(a,o)}return a}function Pt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function It(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Es(r,e){let t=nh[e];t===void 0&&(t=new Int32Array(e),nh[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function h0(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function u0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;r.uniform2fv(this.addr,e),It(t,e)}}function d0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;r.uniform3fv(this.addr,e),It(t,e)}}function p0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;r.uniform4fv(this.addr,e),It(t,e)}}function f0(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,i))return;oh.set(i),r.uniformMatrix2fv(this.addr,!1,oh),It(t,i)}}function m0(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,i))return;sh.set(i),r.uniformMatrix3fv(this.addr,!1,sh),It(t,i)}}function g0(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,i))return;ah.set(i),r.uniformMatrix4fv(this.addr,!1,ah),It(t,i)}}function v0(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function y0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;r.uniform2iv(this.addr,e),It(t,e)}}function _0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;r.uniform3iv(this.addr,e),It(t,e)}}function x0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;r.uniform4iv(this.addr,e),It(t,e)}}function M0(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function b0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;r.uniform2uiv(this.addr,e),It(t,e)}}function S0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;r.uniform3uiv(this.addr,e),It(t,e)}}function E0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;r.uniform4uiv(this.addr,e),It(t,e)}}function w0(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let a;this.type===r.SAMPLER_2D_SHADOW?(ih.compareFunction=qh,a=ih):a=Qh,t.setTexture2D(e||a,n)}function T0(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||eu,n)}function R0(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||tu,n)}function A0(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||$h,n)}function C0(r){switch(r){case 5126:return h0;case 35664:return u0;case 35665:return d0;case 35666:return p0;case 35674:return f0;case 35675:return m0;case 35676:return g0;case 5124:case 35670:return v0;case 35667:case 35671:return y0;case 35668:case 35672:return _0;case 35669:case 35673:return x0;case 5125:return M0;case 36294:return b0;case 36295:return S0;case 36296:return E0;case 35678:case 36198:case 36298:case 36306:case 35682:return w0;case 35679:case 36299:case 36307:return T0;case 35680:case 36300:case 36308:case 36293:return R0;case 36289:case 36303:case 36311:case 36292:return A0}}function P0(r,e){r.uniform1fv(this.addr,e)}function I0(r,e){let t=fn(e,this.size,2);r.uniform2fv(this.addr,t)}function L0(r,e){let t=fn(e,this.size,3);r.uniform3fv(this.addr,t)}function U0(r,e){let t=fn(e,this.size,4);r.uniform4fv(this.addr,t)}function D0(r,e){let t=fn(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function N0(r,e){let t=fn(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function O0(r,e){let t=fn(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function H0(r,e){r.uniform1iv(this.addr,e)}function B0(r,e){r.uniform2iv(this.addr,e)}function F0(r,e){r.uniform3iv(this.addr,e)}function z0(r,e){r.uniform4iv(this.addr,e)}function G0(r,e){r.uniform1uiv(this.addr,e)}function k0(r,e){r.uniform2uiv(this.addr,e)}function V0(r,e){r.uniform3uiv(this.addr,e)}function W0(r,e){r.uniform4uiv(this.addr,e)}function X0(r,e,t){let i=this.cache,n=e.length,a=Es(t,n);Pt(i,a)||(r.uniform1iv(this.addr,a),It(i,a));for(let s=0;s!==n;++s)t.setTexture2D(e[s]||Qh,a[s])}function j0(r,e,t){let i=this.cache,n=e.length,a=Es(t,n);Pt(i,a)||(r.uniform1iv(this.addr,a),It(i,a));for(let s=0;s!==n;++s)t.setTexture3D(e[s]||eu,a[s])}function q0(r,e,t){let i=this.cache,n=e.length,a=Es(t,n);Pt(i,a)||(r.uniform1iv(this.addr,a),It(i,a));for(let s=0;s!==n;++s)t.setTextureCube(e[s]||tu,a[s])}function Y0(r,e,t){let i=this.cache,n=e.length,a=Es(t,n);Pt(i,a)||(r.uniform1iv(this.addr,a),It(i,a));for(let s=0;s!==n;++s)t.setTexture2DArray(e[s]||$h,a[s])}function Z0(r){switch(r){case 5126:return P0;case 35664:return I0;case 35665:return L0;case 35666:return U0;case 35674:return D0;case 35675:return N0;case 35676:return O0;case 5124:case 35670:return H0;case 35667:case 35671:return B0;case 35668:case 35672:return F0;case 35669:case 35673:return z0;case 5125:return G0;case 36294:return k0;case 36295:return V0;case 36296:return W0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return Y0}}var ol=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=C0(t.type)}},ll=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Z0(t.type)}},cl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let a=0,s=n.length;a!==s;++a){let o=n[a];o.setValue(e,t[o.id],i)}}},lo=/(\w+)(\])?(\[|\.)?/g;function lh(r,e){r.seq.push(e),r.map[e.id]=e}function K0(r,e,t){let i=r.name,n=i.length;for(lo.lastIndex=0;;){let a=lo.exec(i),s=lo.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===n){lh(t,c===void 0?new ol(o,r,e):new ll(o,r,e));break}else{let h=t.map[o];h===void 0&&(h=new cl(o),lh(t,h)),t=h}}}var rn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let a=e.getActiveUniform(t,n),s=e.getUniformLocation(t,a.name);K0(a,s,this)}}setValue(e,t,i,n){let a=this.map[t];a!==void 0&&a.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,a=e.length;n!==a;++n){let s=e[n];s.id in t&&i.push(s)}return i}};function ch(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var J0=37297,Q0=0;function $0(r,e){let t=r.split(`
`),i=[],n=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=n;s<a;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}function eg(r){let e=tt.getPrimaries(tt.workingColorSpace),t=tt.getPrimaries(r),i;switch(e===t?i="":e===Za&&t===Ya?i="LinearDisplayP3ToLinearSRGB":e===Ya&&t===Za&&(i="LinearSRGBToLinearDisplayP3"),r){case rr:case Ss:return[i,"LinearTransferOETF"];case gt:case rc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[i,"LinearTransferOETF"]}}function hh(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=r.getShaderInfoLog(e).trim();if(i&&n==="")return"";let a=/ERROR: 0:(\d+)/.exec(n);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+n+`

`+$0(r.getShaderSource(e),s)}else return n}function tg(r,e){let t=eg(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function ig(r,e){let t;switch(e){case hd:t="Linear";break;case ud:t="Reinhard";break;case dd:t="Cineon";break;case Zl:t="ACESFilmic";break;case fd:t="AgX";break;case md:t="Neutral";break;case pd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ta=new w;function rg(){tt.getLuminanceCoefficients(Ta);let r=Ta.x.toFixed(4),e=Ta.y.toFixed(4),t=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ng(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rn).join(`
`)}function ag(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function sg(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let a=r.getActiveAttrib(e,n),s=a.name,o=1;a.type===r.FLOAT_MAT2&&(o=2),a.type===r.FLOAT_MAT3&&(o=3),a.type===r.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:r.getAttribLocation(e,s),locationSize:o}}return t}function Rn(r){return r!==""}function uh(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dh(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var og=/^[ \t]*#include +<([\w\d./]+)>/gm;function hl(r){return r.replace(og,cg)}var lg=new Map;function cg(r,e){let t=Xe[e];if(t===void 0){let i=lg.get(e);if(i!==void 0)t=Xe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return hl(t)}var hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ph(r){return r.replace(hg,ug)}function ug(r,e,t,i){let n="";for(let a=parseInt(e);a<parseInt(t);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function fh(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function dg(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Dh?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Yl?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Li&&(e="SHADOWMAP_TYPE_VSM"),e}function pg(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case an:case sn:e="ENVMAP_TYPE_CUBE";break;case bs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function fg(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case sn:e="ENVMAP_MODE_REFRACTION";break}return e}function mg(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Nh:e="ENVMAP_BLENDING_MULTIPLY";break;case ld:e="ENVMAP_BLENDING_MIX";break;case cd:e="ENVMAP_BLENDING_ADD";break}return e}function gg(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function vg(r,e,t,i){let n=r.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=dg(t),c=pg(t),h=fg(t),u=mg(t),d=gg(t),p=ng(t),g=ag(a),y=n.createProgram(),f,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Rn).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Rn).join(`
`),m.length>0&&(m+=`
`)):(f=[fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rn).join(`
`),m=[fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Ji?ig("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,tg("linearToOutputTexel",t.outputColorSpace),rg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rn).join(`
`)),s=hl(s),s=uh(s,t),s=dh(s,t),o=hl(o),o=uh(o,t),o=dh(o,t),s=ph(s),o=ph(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+f+s,M=x+m+o,P=ch(n,n.VERTEX_SHADER,v),S=ch(n,n.FRAGMENT_SHADER,M);n.attachShader(y,P),n.attachShader(y,S),t.index0AttributeName!==void 0?n.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(y,0,"position"),n.linkProgram(y);function E(b){if(r.debug.checkShaderErrors){let L=n.getProgramInfoLog(y).trim(),D=n.getShaderInfoLog(P).trim(),N=n.getShaderInfoLog(S).trim(),H=!0,B=!0;if(n.getProgramParameter(y,n.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,y,P,S);else{let K=hh(n,P,"vertex"),V=hh(n,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(y,n.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+L+`
`+K+`
`+V)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||N==="")&&(B=!1);B&&(b.diagnostics={runnable:H,programLog:L,vertexShader:{log:D,prefix:f},fragmentShader:{log:N,prefix:m}})}n.deleteShader(P),n.deleteShader(S),A=new rn(n,y),U=sg(n,y)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let U;this.getAttributes=function(){return U===void 0&&E(this),U};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=n.getProgramParameter(y,J0)),_},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Q0++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=P,this.fragmentShader=S,this}var yg=0,ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new dl(e),t.set(e,i)),i}},dl=class{constructor(e){this.id=yg++,this.code=e,this.usedTimes=0}};function _g(r,e,t,i,n,a,s){let o=new $a,l=new ul,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.reverseDepthBuffer,p=n.vertexTextures,g=n.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,b,L,D,N){let H=D.fog,B=N.geometry,K=_.isMeshStandardMaterial?D.environment:null,V=(_.isMeshStandardMaterial?t:e).get(_.envMap||K),re=V&&V.mapping===bs?V.image.height:null,ce=y[_.type];_.precision!==null&&(g=n.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));let ye=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Ne=ye!==void 0?ye.length:0,ue=0;B.morphAttributes.position!==void 0&&(ue=1),B.morphAttributes.normal!==void 0&&(ue=2),B.morphAttributes.color!==void 0&&(ue=3);let G,q,te,he;if(ce){let Xt=Mi[ce];G=Xt.vertexShader,q=Xt.fragmentShader}else G=_.vertexShader,q=_.fragmentShader,l.update(_),te=l.getVertexShaderID(_),he=l.getFragmentShaderID(_);let Te=r.getRenderTarget(),j=N.isInstancedMesh===!0,ne=N.isBatchedMesh===!0,J=!!_.map,$=!!_.matcap,C=!!V,pe=!!_.aoMap,ae=!!_.lightMap,xe=!!_.bumpMap,de=!!_.normalMap,Oe=!!_.displacementMap,we=!!_.emissiveMap,I=!!_.metalnessMap,T=!!_.roughnessMap,k=_.anisotropy>0,Q=_.clearcoat>0,se=_.dispersion>0,ee=_.iridescence>0,Pe=_.sheen>0,ge=_.transmission>0,Se=k&&!!_.anisotropyMap,Ke=Q&&!!_.clearcoatMap,le=Q&&!!_.clearcoatNormalMap,Ae=Q&&!!_.clearcoatRoughnessMap,Ge=ee&&!!_.iridescenceMap,ke=ee&&!!_.iridescenceThicknessMap,Ee=Pe&&!!_.sheenColorMap,Je=Pe&&!!_.sheenRoughnessMap,We=!!_.specularMap,ot=!!_.specularColorMap,O=!!_.specularIntensityMap,Me=ge&&!!_.transmissionMap,Z=ge&&!!_.thicknessMap,ie=!!_.gradientMap,_e=!!_.alphaMap,ve=_.alphaTest>0,lt=!!_.alphaHash,St=!!_.extensions,Wt=Ji;_.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(Wt=r.toneMapping);let Qe={shaderID:ce,shaderType:_.type,shaderName:_.name,vertexShader:G,fragmentShader:q,defines:_.defines,customVertexShaderID:te,customFragmentShaderID:he,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:ne,batchingColor:ne&&N._colorsTexture!==null,instancing:j,instancingColor:j&&N.instanceColor!==null,instancingMorph:j&&N.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Te===null?r.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:rr,alphaToCoverage:!!_.alphaToCoverage,map:J,matcap:$,envMap:C,envMapMode:C&&V.mapping,envMapCubeUVHeight:re,aoMap:pe,lightMap:ae,bumpMap:xe,normalMap:de,displacementMap:p&&Oe,emissiveMap:we,normalMapObjectSpace:de&&_.normalMapType===_d,normalMapTangentSpace:de&&_.normalMapType===jh,metalnessMap:I,roughnessMap:T,anisotropy:k,anisotropyMap:Se,clearcoat:Q,clearcoatMap:Ke,clearcoatNormalMap:le,clearcoatRoughnessMap:Ae,dispersion:se,iridescence:ee,iridescenceMap:Ge,iridescenceThicknessMap:ke,sheen:Pe,sheenColorMap:Ee,sheenRoughnessMap:Je,specularMap:We,specularColorMap:ot,specularIntensityMap:O,transmission:ge,transmissionMap:Me,thicknessMap:Z,gradientMap:ie,opaque:_.transparent===!1&&_.blending===Qr&&_.alphaToCoverage===!1,alphaMap:_e,alphaTest:ve,alphaHash:lt,combine:_.combine,mapUv:J&&f(_.map.channel),aoMapUv:pe&&f(_.aoMap.channel),lightMapUv:ae&&f(_.lightMap.channel),bumpMapUv:xe&&f(_.bumpMap.channel),normalMapUv:de&&f(_.normalMap.channel),displacementMapUv:Oe&&f(_.displacementMap.channel),emissiveMapUv:we&&f(_.emissiveMap.channel),metalnessMapUv:I&&f(_.metalnessMap.channel),roughnessMapUv:T&&f(_.roughnessMap.channel),anisotropyMapUv:Se&&f(_.anisotropyMap.channel),clearcoatMapUv:Ke&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:le&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&f(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ge&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Je&&f(_.sheenRoughnessMap.channel),specularMapUv:We&&f(_.specularMap.channel),specularColorMapUv:ot&&f(_.specularColorMap.channel),specularIntensityMapUv:O&&f(_.specularIntensityMap.channel),transmissionMapUv:Me&&f(_.transmissionMap.channel),thicknessMapUv:Z&&f(_.thicknessMap.channel),alphaMapUv:_e&&f(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(de||k),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(J||_e),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:N.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:ue,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:Wt,decodeVideoTexture:J&&_.map.isVideoTexture===!0&&tt.getTransfer(_.map.colorSpace)===ut,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===At,flipSided:_.side===Ut,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:St&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&_.extensions.multiDraw===!0||ne)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)b.push(L),b.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(v(b,_),M(b,_),b.push(r.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function v(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function M(_,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.alphaToCoverage&&o.enable(20),_.push(o.mask)}function P(_){let b=y[_.type],L;if(b){let D=Mi[b];L=lp.clone(D.uniforms)}else L=_.uniforms;return L}function S(_,b){let L;for(let D=0,N=h.length;D<N;D++){let H=h[D];if(H.cacheKey===b){L=H,++L.usedTimes;break}}return L===void 0&&(L=new vg(r,b,_,a),h.push(L)),L}function E(_){if(--_.usedTimes===0){let b=h.indexOf(_);h[b]=h[h.length-1],h.pop(),_.destroy()}}function A(_){l.remove(_)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:P,acquireProgram:S,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:U}}function xg(){let r=new WeakMap;function e(s){return r.has(s)}function t(s){let o=r.get(s);return o===void 0&&(o={},r.set(s,o)),o}function i(s){r.delete(s)}function n(s,o,l){r.get(s)[o]=l}function a(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:a}}function Mg(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function mh(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function gh(){let r=[],e=0,t=[],i=[],n=[];function a(){e=0,t.length=0,i.length=0,n.length=0}function s(u,d,p,g,y,f){let m=r[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:y,group:f},r[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=y,m.group=f),e++,m}function o(u,d,p,g,y,f){let m=s(u,d,p,g,y,f);p.transmission>0?i.push(m):p.transparent===!0?n.push(m):t.push(m)}function l(u,d,p,g,y,f){let m=s(u,d,p,g,y,f);p.transmission>0?i.unshift(m):p.transparent===!0?n.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||Mg),i.length>1&&i.sort(d||mh),n.length>1&&n.sort(d||mh)}function h(){for(let u=e,d=r.length;u<d;u++){let p=r[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:n,init:a,push:o,unshift:l,finish:h,sort:c}}function bg(){let r=new WeakMap;function e(i,n){let a=r.get(i),s;return a===void 0?(s=new gh,r.set(i,[s])):n>=a.length?(s=new gh,a.push(s)):s=a[n],s}function t(){r=new WeakMap}return{get:e,dispose:t}}function Sg(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new w,color:new me};break;case"SpotLight":t={position:new w,direction:new w,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new me,groundColor:new me};break;case"RectAreaLight":t={color:new me,position:new w,halfWidth:new w,halfHeight:new w};break}return r[e.id]=t,t}}}function Eg(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var wg=0;function Tg(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Rg(r){let e=new Sg,t=Eg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new w);let n=new w,a=new Ie,s=new Ie;function o(c){let h=0,u=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let p=0,g=0,y=0,f=0,m=0,x=0,v=0,M=0,P=0,S=0,E=0;c.sort(Tg);for(let U=0,_=c.length;U<_;U++){let b=c[U],L=b.color,D=b.intensity,N=b.distance,H=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=L.r*D,u+=L.g*D,d+=L.b*D;else if(b.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(b.sh.coefficients[B],D);E++}else if(b.isDirectionalLight){let B=e.get(b);if(B.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let K=b.shadow,V=t.get(b);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,i.directionalShadow[p]=V,i.directionalShadowMap[p]=H,i.directionalShadowMatrix[p]=b.shadow.matrix,x++}i.directional[p]=B,p++}else if(b.isSpotLight){let B=e.get(b);B.position.setFromMatrixPosition(b.matrixWorld),B.color.copy(L).multiplyScalar(D),B.distance=N,B.coneCos=Math.cos(b.angle),B.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),B.decay=b.decay,i.spot[y]=B;let K=b.shadow;if(b.map&&(i.spotLightMap[P]=b.map,P++,K.updateMatrices(b),b.castShadow&&S++),i.spotLightMatrix[y]=K.matrix,b.castShadow){let V=t.get(b);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,i.spotShadow[y]=V,i.spotShadowMap[y]=H,M++}y++}else if(b.isRectAreaLight){let B=e.get(b);B.color.copy(L).multiplyScalar(D),B.halfWidth.set(b.width*.5,0,0),B.halfHeight.set(0,b.height*.5,0),i.rectArea[f]=B,f++}else if(b.isPointLight){let B=e.get(b);if(B.color.copy(b.color).multiplyScalar(b.intensity),B.distance=b.distance,B.decay=b.decay,b.castShadow){let K=b.shadow,V=t.get(b);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=b.shadow.matrix,v++}i.point[g]=B,g++}else if(b.isHemisphereLight){let B=e.get(b);B.skyColor.copy(b.color).multiplyScalar(D),B.groundColor.copy(b.groundColor).multiplyScalar(D),i.hemi[m]=B,m++}}f>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==f||A.hemiLength!==m||A.numDirectionalShadows!==x||A.numPointShadows!==v||A.numSpotShadows!==M||A.numSpotMaps!==P||A.numLightProbes!==E)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=f,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=M+P-S,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,A.directionalLength=p,A.pointLength=g,A.spotLength=y,A.rectAreaLength=f,A.hemiLength=m,A.numDirectionalShadows=x,A.numPointShadows=v,A.numSpotShadows=M,A.numSpotMaps=P,A.numLightProbes=E,i.version=wg++)}function l(c,h){let u=0,d=0,p=0,g=0,y=0,f=h.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){let v=c[m];if(v.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(f),u++}else if(v.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(f),M.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(f),p++}else if(v.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(f),s.identity(),a.copy(v.matrixWorld),a.premultiply(f),s.extractRotation(a),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(s),M.halfHeight.applyMatrix4(s),g++}else if(v.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(f),d++}else if(v.isHemisphereLight){let M=i.hemi[y];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(f),y++}}}return{setup:o,setupView:l,state:i}}function vh(r){let e=new Rg(r),t=[],i=[];function n(h){c.camera=h,t.length=0,i.length=0}function a(h){t.push(h)}function s(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:s}}function Ag(r){let e=new WeakMap;function t(n,a=0){let s=e.get(n),o;return s===void 0?(o=new vh(r),e.set(n,[o])):a>=s.length?(o=new vh(r),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var pl=class extends Bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fl=class extends Bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Cg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pg=`uniform sampler2D shadow_pass;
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
}`;function Ig(r,e,t){let i=new tr,n=new Y,a=new Y,s=new it,o=new pl({depthPacking:yd}),l=new fl,c={},h=t.maxTextureSize,u={[$i]:Ut,[Ut]:$i,[At]:At},d=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Y},radius:{value:4}},vertexShader:Cg,fragmentShader:Pg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new $e;g.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new De(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dh;let m=this.type;this.render=function(S,E,A){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;let U=r.getRenderTarget(),_=r.getActiveCubeFace(),b=r.getActiveMipmapLevel(),L=r.state;L.setBlending(Ki),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=m!==Li&&this.type===Li,N=m===Li&&this.type!==Li;for(let H=0,B=S.length;H<B;H++){let K=S[H],V=K.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);let re=V.getFrameExtents();if(n.multiply(re),a.copy(V.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(a.x=Math.floor(h/re.x),n.x=a.x*re.x,V.mapSize.x=a.x),n.y>h&&(a.y=Math.floor(h/re.y),n.y=a.y*re.y,V.mapSize.y=a.y)),V.map===null||D===!0||N===!0){let ye=this.type!==Li?{minFilter:jt,magFilter:jt}:{};V.map!==null&&V.map.dispose(),V.map=new Hi(n.x,n.y,ye),V.map.texture.name=K.name+".shadowMap",V.camera.updateProjectionMatrix()}r.setRenderTarget(V.map),r.clear();let ce=V.getViewportCount();for(let ye=0;ye<ce;ye++){let Ne=V.getViewport(ye);s.set(a.x*Ne.x,a.y*Ne.y,a.x*Ne.z,a.y*Ne.w),L.viewport(s),V.updateMatrices(K,ye),i=V.getFrustum(),M(E,A,V.camera,K,this.type)}V.isPointLightShadow!==!0&&this.type===Li&&x(V,A),V.needsUpdate=!1}m=this.type,f.needsUpdate=!1,r.setRenderTarget(U,_,b)};function x(S,E){let A=e.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Hi(n.x,n.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(E,null,A,d,y,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(E,null,A,p,y,null)}function v(S,E,A,U){let _=null,b=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(b!==void 0)_=b;else if(_=A.isPointLight===!0?l:o,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let L=_.uuid,D=E.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let H=N[D];H===void 0&&(H=_.clone(),N[D]=H,E.addEventListener("dispose",P)),_=H}if(_.visible=E.visible,_.wireframe=E.wireframe,U===Li?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:u[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let L=r.properties.get(_);L.light=A}return _}function M(S,E,A,U,_){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===Li)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let L=e.update(S),D=S.material;if(Array.isArray(D)){let N=L.groups;for(let H=0,B=N.length;H<B;H++){let K=N[H],V=D[K.materialIndex];if(V&&V.visible){let re=v(S,V,U,_);S.onBeforeShadow(r,S,E,A,L,re,K),r.renderBufferDirect(A,null,L,re,S,K),S.onAfterShadow(r,S,E,A,L,re,K)}}}else if(D.visible){let N=v(S,D,U,_);S.onBeforeShadow(r,S,E,A,L,N,null),r.renderBufferDirect(A,null,L,N,S,null),S.onAfterShadow(r,S,E,A,L,N,null)}}let b=S.children;for(let L=0,D=b.length;L<D;L++)M(b[L],E,A,U,_)}function P(S){S.target.removeEventListener("dispose",P);for(let E in c){let A=c[E],U=S.target.uuid;U in A&&(A[U].dispose(),delete A[U])}}}var Lg={[_o]:xo,[Mo]:Eo,[bo]:wo,[nn]:So,[xo]:_o,[Eo]:Mo,[wo]:bo,[So]:nn};function Ug(r){function e(){let O=!1,Me=new it,Z=null,ie=new it(0,0,0,0);return{setMask:function(_e){Z!==_e&&!O&&(r.colorMask(_e,_e,_e,_e),Z=_e)},setLocked:function(_e){O=_e},setClear:function(_e,ve,lt,St,Wt){Wt===!0&&(_e*=St,ve*=St,lt*=St),Me.set(_e,ve,lt,St),ie.equals(Me)===!1&&(r.clearColor(_e,ve,lt,St),ie.copy(Me))},reset:function(){O=!1,Z=null,ie.set(-1,0,0,0)}}}function t(){let O=!1,Me=!1,Z=null,ie=null,_e=null;return{setReversed:function(ve){Me=ve},setTest:function(ve){ve?te(r.DEPTH_TEST):he(r.DEPTH_TEST)},setMask:function(ve){Z!==ve&&!O&&(r.depthMask(ve),Z=ve)},setFunc:function(ve){if(Me&&(ve=Lg[ve]),ie!==ve){switch(ve){case _o:r.depthFunc(r.NEVER);break;case xo:r.depthFunc(r.ALWAYS);break;case Mo:r.depthFunc(r.LESS);break;case nn:r.depthFunc(r.LEQUAL);break;case bo:r.depthFunc(r.EQUAL);break;case So:r.depthFunc(r.GEQUAL);break;case Eo:r.depthFunc(r.GREATER);break;case wo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ie=ve}},setLocked:function(ve){O=ve},setClear:function(ve){_e!==ve&&(r.clearDepth(ve),_e=ve)},reset:function(){O=!1,Z=null,ie=null,_e=null}}}function i(){let O=!1,Me=null,Z=null,ie=null,_e=null,ve=null,lt=null,St=null,Wt=null;return{setTest:function(Qe){O||(Qe?te(r.STENCIL_TEST):he(r.STENCIL_TEST))},setMask:function(Qe){Me!==Qe&&!O&&(r.stencilMask(Qe),Me=Qe)},setFunc:function(Qe,Xt,Ti){(Z!==Qe||ie!==Xt||_e!==Ti)&&(r.stencilFunc(Qe,Xt,Ti),Z=Qe,ie=Xt,_e=Ti)},setOp:function(Qe,Xt,Ti){(ve!==Qe||lt!==Xt||St!==Ti)&&(r.stencilOp(Qe,Xt,Ti),ve=Qe,lt=Xt,St=Ti)},setLocked:function(Qe){O=Qe},setClear:function(Qe){Wt!==Qe&&(r.clearStencil(Qe),Wt=Qe)},reset:function(){O=!1,Me=null,Z=null,ie=null,_e=null,ve=null,lt=null,St=null,Wt=null}}}let n=new e,a=new t,s=new i,o=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,d=[],p=null,g=!1,y=null,f=null,m=null,x=null,v=null,M=null,P=null,S=new me(0,0,0),E=0,A=!1,U=null,_=null,b=null,L=null,D=null,N=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,B=0,K=r.getParameter(r.VERSION);K.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(K)[1]),H=B>=1):K.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),H=B>=2);let V=null,re={},ce=r.getParameter(r.SCISSOR_BOX),ye=r.getParameter(r.VIEWPORT),Ne=new it().fromArray(ce),ue=new it().fromArray(ye);function G(O,Me,Z,ie){let _e=new Uint8Array(4),ve=r.createTexture();r.bindTexture(O,ve),r.texParameteri(O,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(O,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let lt=0;lt<Z;lt++)O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY?r.texImage3D(Me,0,r.RGBA,1,1,ie,0,r.RGBA,r.UNSIGNED_BYTE,_e):r.texImage2D(Me+lt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,_e);return ve}let q={};q[r.TEXTURE_2D]=G(r.TEXTURE_2D,r.TEXTURE_2D,1),q[r.TEXTURE_CUBE_MAP]=G(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[r.TEXTURE_2D_ARRAY]=G(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),q[r.TEXTURE_3D]=G(r.TEXTURE_3D,r.TEXTURE_3D,1,1),n.setClear(0,0,0,1),a.setClear(1),s.setClear(0),te(r.DEPTH_TEST),a.setFunc(nn),ae(!1),xe(Ec),te(r.CULL_FACE),C(Ki);function te(O){c[O]!==!0&&(r.enable(O),c[O]=!0)}function he(O){c[O]!==!1&&(r.disable(O),c[O]=!1)}function Te(O,Me){return h[O]!==Me?(r.bindFramebuffer(O,Me),h[O]=Me,O===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=Me),O===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=Me),!0):!1}function j(O,Me){let Z=d,ie=!1;if(O){Z=u.get(Me),Z===void 0&&(Z=[],u.set(Me,Z));let _e=O.textures;if(Z.length!==_e.length||Z[0]!==r.COLOR_ATTACHMENT0){for(let ve=0,lt=_e.length;ve<lt;ve++)Z[ve]=r.COLOR_ATTACHMENT0+ve;Z.length=_e.length,ie=!0}}else Z[0]!==r.BACK&&(Z[0]=r.BACK,ie=!0);ie&&r.drawBuffers(Z)}function ne(O){return p!==O?(r.useProgram(O),p=O,!0):!1}let J={[mr]:r.FUNC_ADD,[Xu]:r.FUNC_SUBTRACT,[ju]:r.FUNC_REVERSE_SUBTRACT};J[qu]=r.MIN,J[Yu]=r.MAX;let $={[Zu]:r.ZERO,[Ku]:r.ONE,[Ju]:r.SRC_COLOR,[vo]:r.SRC_ALPHA,[rd]:r.SRC_ALPHA_SATURATE,[td]:r.DST_COLOR,[$u]:r.DST_ALPHA,[Qu]:r.ONE_MINUS_SRC_COLOR,[yo]:r.ONE_MINUS_SRC_ALPHA,[id]:r.ONE_MINUS_DST_COLOR,[ed]:r.ONE_MINUS_DST_ALPHA,[nd]:r.CONSTANT_COLOR,[ad]:r.ONE_MINUS_CONSTANT_COLOR,[sd]:r.CONSTANT_ALPHA,[od]:r.ONE_MINUS_CONSTANT_ALPHA};function C(O,Me,Z,ie,_e,ve,lt,St,Wt,Qe){if(O===Ki){g===!0&&(he(r.BLEND),g=!1);return}if(g===!1&&(te(r.BLEND),g=!0),O!==Wu){if(O!==y||Qe!==A){if((f!==mr||v!==mr)&&(r.blendEquation(r.FUNC_ADD),f=mr,v=mr),Qe)switch(O){case Qr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Mr:r.blendFunc(r.ONE,r.ONE);break;case wc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Tc:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Qr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Mr:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case wc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Tc:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}m=null,x=null,M=null,P=null,S.set(0,0,0),E=0,y=O,A=Qe}return}_e=_e||Me,ve=ve||Z,lt=lt||ie,(Me!==f||_e!==v)&&(r.blendEquationSeparate(J[Me],J[_e]),f=Me,v=_e),(Z!==m||ie!==x||ve!==M||lt!==P)&&(r.blendFuncSeparate($[Z],$[ie],$[ve],$[lt]),m=Z,x=ie,M=ve,P=lt),(St.equals(S)===!1||Wt!==E)&&(r.blendColor(St.r,St.g,St.b,Wt),S.copy(St),E=Wt),y=O,A=!1}function pe(O,Me){O.side===At?he(r.CULL_FACE):te(r.CULL_FACE);let Z=O.side===Ut;Me&&(Z=!Z),ae(Z),O.blending===Qr&&O.transparent===!1?C(Ki):C(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),n.setMask(O.colorWrite);let ie=O.stencilWrite;s.setTest(ie),ie&&(s.setMask(O.stencilWriteMask),s.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),s.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Oe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?te(r.SAMPLE_ALPHA_TO_COVERAGE):he(r.SAMPLE_ALPHA_TO_COVERAGE)}function ae(O){U!==O&&(O?r.frontFace(r.CW):r.frontFace(r.CCW),U=O)}function xe(O){O!==ku?(te(r.CULL_FACE),O!==_&&(O===Ec?r.cullFace(r.BACK):O===Vu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):he(r.CULL_FACE),_=O}function de(O){O!==b&&(H&&r.lineWidth(O),b=O)}function Oe(O,Me,Z){O?(te(r.POLYGON_OFFSET_FILL),(L!==Me||D!==Z)&&(r.polygonOffset(Me,Z),L=Me,D=Z)):he(r.POLYGON_OFFSET_FILL)}function we(O){O?te(r.SCISSOR_TEST):he(r.SCISSOR_TEST)}function I(O){O===void 0&&(O=r.TEXTURE0+N-1),V!==O&&(r.activeTexture(O),V=O)}function T(O,Me,Z){Z===void 0&&(V===null?Z=r.TEXTURE0+N-1:Z=V);let ie=re[Z];ie===void 0&&(ie={type:void 0,texture:void 0},re[Z]=ie),(ie.type!==O||ie.texture!==Me)&&(V!==Z&&(r.activeTexture(Z),V=Z),r.bindTexture(O,Me||q[O]),ie.type=O,ie.texture=Me)}function k(){let O=re[V];O!==void 0&&O.type!==void 0&&(r.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Q(){try{r.compressedTexImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function se(){try{r.compressedTexImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{r.texSubImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pe(){try{r.texSubImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ge(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Se(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ke(){try{r.texStorage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function le(){try{r.texStorage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ae(){try{r.texImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ge(){try{r.texImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ke(O){Ne.equals(O)===!1&&(r.scissor(O.x,O.y,O.z,O.w),Ne.copy(O))}function Ee(O){ue.equals(O)===!1&&(r.viewport(O.x,O.y,O.z,O.w),ue.copy(O))}function Je(O,Me){let Z=l.get(Me);Z===void 0&&(Z=new WeakMap,l.set(Me,Z));let ie=Z.get(O);ie===void 0&&(ie=r.getUniformBlockIndex(Me,O.name),Z.set(O,ie))}function We(O,Me){let Z=l.get(Me).get(O);o.get(Me)!==Z&&(r.uniformBlockBinding(Me,Z,O.__bindingPointIndex),o.set(Me,Z))}function ot(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},V=null,re={},h={},u=new WeakMap,d=[],p=null,g=!1,y=null,f=null,m=null,x=null,v=null,M=null,P=null,S=new me(0,0,0),E=0,A=!1,U=null,_=null,b=null,L=null,D=null,Ne.set(0,0,r.canvas.width,r.canvas.height),ue.set(0,0,r.canvas.width,r.canvas.height),n.reset(),a.reset(),s.reset()}return{buffers:{color:n,depth:a,stencil:s},enable:te,disable:he,bindFramebuffer:Te,drawBuffers:j,useProgram:ne,setBlending:C,setMaterial:pe,setFlipSided:ae,setCullFace:xe,setLineWidth:de,setPolygonOffset:Oe,setScissorTest:we,activeTexture:I,bindTexture:T,unbindTexture:k,compressedTexImage2D:Q,compressedTexImage3D:se,texImage2D:Ae,texImage3D:Ge,updateUBOMapping:Je,uniformBlockBinding:We,texStorage2D:Ke,texStorage3D:le,texSubImage2D:ee,texSubImage3D:Pe,compressedTexSubImage2D:ge,compressedTexSubImage3D:Se,scissor:ke,viewport:Ee,reset:ot}}function yh(r,e,t,i){let n=Dg(i);switch(t){case zh:return r*e;case kh:return r*e;case Vh:return r*e*2;case $l:return r*e/n.components*n.byteLength;case ec:return r*e/n.components*n.byteLength;case Wh:return r*e*2/n.components*n.byteLength;case tc:return r*e*2/n.components*n.byteLength;case Gh:return r*e*3/n.components*n.byteLength;case yi:return r*e*4/n.components*n.byteLength;case ic:return r*e*4/n.components*n.byteLength;case za:case Ga:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ka:case Va:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Co:case Io:return Math.max(r,16)*Math.max(e,8)/4;case Ao:case Po:return Math.max(r,8)*Math.max(e,8)/2;case Lo:case Uo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Do:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case No:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case zo:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Go:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case ko:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Vo:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Xo:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case jo:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case qo:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Yo:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Wa:case Zo:case Ko:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Xh:case Jo:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Qo:case $o:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dg(r){switch(r){case Oi:case Hh:return{byteLength:1,components:1};case Un:case Bh:case Jn:return{byteLength:2,components:1};case Jl:case Ql:return{byteLength:2,components:4};case br:case Kl:case bi:return{byteLength:4,components:1};case Fh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Ng(r,e,t,i,n,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Y,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return p?new OffscreenCanvas(I,T):Nn("canvas")}function y(I,T,k){let Q=1,se=we(I);if((se.width>k||se.height>k)&&(Q=k/Math.max(se.width,se.height)),Q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ee=Math.floor(Q*se.width),Pe=Math.floor(Q*se.height);u===void 0&&(u=g(ee,Pe));let ge=T?g(ee,Pe):u;return ge.width=ee,ge.height=Pe,ge.getContext("2d").drawImage(I,0,0,ee,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ee+"x"+Pe+")."),ge}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),I;return I}function f(I){return I.generateMipmaps&&I.minFilter!==jt&&I.minFilter!==gi}function m(I){r.generateMipmap(I)}function x(I,T,k,Q,se=!1){if(I!==null){if(r[I]!==void 0)return r[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ee=T;if(T===r.RED&&(k===r.FLOAT&&(ee=r.R32F),k===r.HALF_FLOAT&&(ee=r.R16F),k===r.UNSIGNED_BYTE&&(ee=r.R8)),T===r.RED_INTEGER&&(k===r.UNSIGNED_BYTE&&(ee=r.R8UI),k===r.UNSIGNED_SHORT&&(ee=r.R16UI),k===r.UNSIGNED_INT&&(ee=r.R32UI),k===r.BYTE&&(ee=r.R8I),k===r.SHORT&&(ee=r.R16I),k===r.INT&&(ee=r.R32I)),T===r.RG&&(k===r.FLOAT&&(ee=r.RG32F),k===r.HALF_FLOAT&&(ee=r.RG16F),k===r.UNSIGNED_BYTE&&(ee=r.RG8)),T===r.RG_INTEGER&&(k===r.UNSIGNED_BYTE&&(ee=r.RG8UI),k===r.UNSIGNED_SHORT&&(ee=r.RG16UI),k===r.UNSIGNED_INT&&(ee=r.RG32UI),k===r.BYTE&&(ee=r.RG8I),k===r.SHORT&&(ee=r.RG16I),k===r.INT&&(ee=r.RG32I)),T===r.RGB_INTEGER&&(k===r.UNSIGNED_BYTE&&(ee=r.RGB8UI),k===r.UNSIGNED_SHORT&&(ee=r.RGB16UI),k===r.UNSIGNED_INT&&(ee=r.RGB32UI),k===r.BYTE&&(ee=r.RGB8I),k===r.SHORT&&(ee=r.RGB16I),k===r.INT&&(ee=r.RGB32I)),T===r.RGBA_INTEGER&&(k===r.UNSIGNED_BYTE&&(ee=r.RGBA8UI),k===r.UNSIGNED_SHORT&&(ee=r.RGBA16UI),k===r.UNSIGNED_INT&&(ee=r.RGBA32UI),k===r.BYTE&&(ee=r.RGBA8I),k===r.SHORT&&(ee=r.RGBA16I),k===r.INT&&(ee=r.RGBA32I)),T===r.RGB&&k===r.UNSIGNED_INT_5_9_9_9_REV&&(ee=r.RGB9_E5),T===r.RGBA){let Pe=se?qa:tt.getTransfer(Q);k===r.FLOAT&&(ee=r.RGBA32F),k===r.HALF_FLOAT&&(ee=r.RGBA16F),k===r.UNSIGNED_BYTE&&(ee=Pe===ut?r.SRGB8_ALPHA8:r.RGBA8),k===r.UNSIGNED_SHORT_4_4_4_4&&(ee=r.RGBA4),k===r.UNSIGNED_SHORT_5_5_5_1&&(ee=r.RGB5_A1)}return(ee===r.R16F||ee===r.R32F||ee===r.RG16F||ee===r.RG32F||ee===r.RGBA16F||ee===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(I,T){let k;return I?T===null||T===br||T===on?k=r.DEPTH24_STENCIL8:T===bi?k=r.DEPTH32F_STENCIL8:T===Un&&(k=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===br||T===on?k=r.DEPTH_COMPONENT24:T===bi?k=r.DEPTH_COMPONENT32F:T===Un&&(k=r.DEPTH_COMPONENT16),k}function M(I,T){return f(I)===!0||I.isFramebufferTexture&&I.minFilter!==jt&&I.minFilter!==gi?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function P(I){let T=I.target;T.removeEventListener("dispose",P),E(T),T.isVideoTexture&&h.delete(T)}function S(I){let T=I.target;T.removeEventListener("dispose",S),U(T)}function E(I){let T=i.get(I);if(T.__webglInit===void 0)return;let k=I.source,Q=d.get(k);if(Q){let se=Q[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&A(I),Object.keys(Q).length===0&&d.delete(k)}i.remove(I)}function A(I){let T=i.get(I);r.deleteTexture(T.__webglTexture);let k=I.source,Q=d.get(k);delete Q[T.__cacheKey],s.memory.textures--}function U(I){let T=i.get(I);if(I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let se=0;se<T.__webglFramebuffer[Q].length;se++)r.deleteFramebuffer(T.__webglFramebuffer[Q][se]);else r.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)r.deleteFramebuffer(T.__webglFramebuffer[Q]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let k=I.textures;for(let Q=0,se=k.length;Q<se;Q++){let ee=i.get(k[Q]);ee.__webglTexture&&(r.deleteTexture(ee.__webglTexture),s.memory.textures--),i.remove(k[Q])}i.remove(I)}let _=0;function b(){_=0}function L(){let I=_;return I>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+n.maxTextures),_+=1,I}function D(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function N(I,T){let k=i.get(I);if(I.isVideoTexture&&de(I),I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){let Q=I.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(k,I,T);return}}t.bindTexture(r.TEXTURE_2D,k.__webglTexture,r.TEXTURE0+T)}function H(I,T){let k=i.get(I);if(I.version>0&&k.__version!==I.version){ue(k,I,T);return}t.bindTexture(r.TEXTURE_2D_ARRAY,k.__webglTexture,r.TEXTURE0+T)}function B(I,T){let k=i.get(I);if(I.version>0&&k.__version!==I.version){ue(k,I,T);return}t.bindTexture(r.TEXTURE_3D,k.__webglTexture,r.TEXTURE0+T)}function K(I,T){let k=i.get(I);if(I.version>0&&k.__version!==I.version){G(k,I,T);return}t.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture,r.TEXTURE0+T)}let V={[qt]:r.REPEAT,[_r]:r.CLAMP_TO_EDGE,[Ro]:r.MIRRORED_REPEAT},re={[jt]:r.NEAREST,[gd]:r.NEAREST_MIPMAP_NEAREST,[sa]:r.NEAREST_MIPMAP_LINEAR,[gi]:r.LINEAR,[Ds]:r.LINEAR_MIPMAP_NEAREST,[xr]:r.LINEAR_MIPMAP_LINEAR},ce={[xd]:r.NEVER,[Td]:r.ALWAYS,[Md]:r.LESS,[qh]:r.LEQUAL,[bd]:r.EQUAL,[wd]:r.GEQUAL,[Sd]:r.GREATER,[Ed]:r.NOTEQUAL};function ye(I,T){if(T.type===bi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===gi||T.magFilter===Ds||T.magFilter===sa||T.magFilter===xr||T.minFilter===gi||T.minFilter===Ds||T.minFilter===sa||T.minFilter===xr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,V[T.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,V[T.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,V[T.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,re[T.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,re[T.minFilter]),T.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,ce[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===jt||T.minFilter!==sa&&T.minFilter!==xr||T.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");r.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ne(I,T){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",P));let Q=T.source,se=d.get(Q);se===void 0&&(se={},d.set(Q,se));let ee=D(T);if(ee!==I.__cacheKey){se[ee]===void 0&&(se[ee]={texture:r.createTexture(),usedTimes:0},s.memory.textures++,k=!0),se[ee].usedTimes++;let Pe=se[I.__cacheKey];Pe!==void 0&&(se[I.__cacheKey].usedTimes--,Pe.usedTimes===0&&A(T)),I.__cacheKey=ee,I.__webglTexture=se[ee].texture}return k}function ue(I,T,k){let Q=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Q=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Q=r.TEXTURE_3D);let se=Ne(I,T),ee=T.source;t.bindTexture(Q,I.__webglTexture,r.TEXTURE0+k);let Pe=i.get(ee);if(ee.version!==Pe.__version||se===!0){t.activeTexture(r.TEXTURE0+k);let ge=tt.getPrimaries(tt.workingColorSpace),Se=T.colorSpace===Zi?null:tt.getPrimaries(T.colorSpace),Ke=T.colorSpace===Zi||ge===Se?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let le=y(T.image,!1,n.maxTextureSize);le=Oe(T,le);let Ae=a.convert(T.format,T.colorSpace),Ge=a.convert(T.type),ke=x(T.internalFormat,Ae,Ge,T.colorSpace,T.isVideoTexture);ye(Q,T);let Ee,Je=T.mipmaps,We=T.isVideoTexture!==!0,ot=Pe.__version===void 0||se===!0,O=ee.dataReady,Me=M(T,le);if(T.isDepthTexture)ke=v(T.format===ln,T.type),ot&&(We?t.texStorage2D(r.TEXTURE_2D,1,ke,le.width,le.height):t.texImage2D(r.TEXTURE_2D,0,ke,le.width,le.height,0,Ae,Ge,null));else if(T.isDataTexture)if(Je.length>0){We&&ot&&t.texStorage2D(r.TEXTURE_2D,Me,ke,Je[0].width,Je[0].height);for(let Z=0,ie=Je.length;Z<ie;Z++)Ee=Je[Z],We?O&&t.texSubImage2D(r.TEXTURE_2D,Z,0,0,Ee.width,Ee.height,Ae,Ge,Ee.data):t.texImage2D(r.TEXTURE_2D,Z,ke,Ee.width,Ee.height,0,Ae,Ge,Ee.data);T.generateMipmaps=!1}else We?(ot&&t.texStorage2D(r.TEXTURE_2D,Me,ke,le.width,le.height),O&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,le.width,le.height,Ae,Ge,le.data)):t.texImage2D(r.TEXTURE_2D,0,ke,le.width,le.height,0,Ae,Ge,le.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){We&&ot&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Me,ke,Je[0].width,Je[0].height,le.depth);for(let Z=0,ie=Je.length;Z<ie;Z++)if(Ee=Je[Z],T.format!==yi)if(Ae!==null)if(We){if(O)if(T.layerUpdates.size>0){let _e=yh(Ee.width,Ee.height,T.format,T.type);for(let ve of T.layerUpdates){let lt=Ee.data.subarray(ve*_e/Ee.data.BYTES_PER_ELEMENT,(ve+1)*_e/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,ve,Ee.width,Ee.height,1,Ae,lt,0,0)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,Ee.width,Ee.height,le.depth,Ae,Ee.data,0,0)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Z,ke,Ee.width,Ee.height,le.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?O&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,Ee.width,Ee.height,le.depth,Ae,Ge,Ee.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Z,ke,Ee.width,Ee.height,le.depth,0,Ae,Ge,Ee.data)}else{We&&ot&&t.texStorage2D(r.TEXTURE_2D,Me,ke,Je[0].width,Je[0].height);for(let Z=0,ie=Je.length;Z<ie;Z++)Ee=Je[Z],T.format!==yi?Ae!==null?We?O&&t.compressedTexSubImage2D(r.TEXTURE_2D,Z,0,0,Ee.width,Ee.height,Ae,Ee.data):t.compressedTexImage2D(r.TEXTURE_2D,Z,ke,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?O&&t.texSubImage2D(r.TEXTURE_2D,Z,0,0,Ee.width,Ee.height,Ae,Ge,Ee.data):t.texImage2D(r.TEXTURE_2D,Z,ke,Ee.width,Ee.height,0,Ae,Ge,Ee.data)}else if(T.isDataArrayTexture)if(We){if(ot&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Me,ke,le.width,le.height,le.depth),O)if(T.layerUpdates.size>0){let Z=yh(le.width,le.height,T.format,T.type);for(let ie of T.layerUpdates){let _e=le.data.subarray(ie*Z/le.data.BYTES_PER_ELEMENT,(ie+1)*Z/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ie,le.width,le.height,1,Ae,Ge,_e)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Ae,Ge,le.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ke,le.width,le.height,le.depth,0,Ae,Ge,le.data);else if(T.isData3DTexture)We?(ot&&t.texStorage3D(r.TEXTURE_3D,Me,ke,le.width,le.height,le.depth),O&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Ae,Ge,le.data)):t.texImage3D(r.TEXTURE_3D,0,ke,le.width,le.height,le.depth,0,Ae,Ge,le.data);else if(T.isFramebufferTexture){if(ot)if(We)t.texStorage2D(r.TEXTURE_2D,Me,ke,le.width,le.height);else{let Z=le.width,ie=le.height;for(let _e=0;_e<Me;_e++)t.texImage2D(r.TEXTURE_2D,_e,ke,Z,ie,0,Ae,Ge,null),Z>>=1,ie>>=1}}else if(Je.length>0){if(We&&ot){let Z=we(Je[0]);t.texStorage2D(r.TEXTURE_2D,Me,ke,Z.width,Z.height)}for(let Z=0,ie=Je.length;Z<ie;Z++)Ee=Je[Z],We?O&&t.texSubImage2D(r.TEXTURE_2D,Z,0,0,Ae,Ge,Ee):t.texImage2D(r.TEXTURE_2D,Z,ke,Ae,Ge,Ee);T.generateMipmaps=!1}else if(We){if(ot){let Z=we(le);t.texStorage2D(r.TEXTURE_2D,Me,ke,Z.width,Z.height)}O&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ae,Ge,le)}else t.texImage2D(r.TEXTURE_2D,0,ke,Ae,Ge,le);f(T)&&m(Q),Pe.__version=ee.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function G(I,T,k){if(T.image.length!==6)return;let Q=Ne(I,T),se=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+k);let ee=i.get(se);if(se.version!==ee.__version||Q===!0){t.activeTexture(r.TEXTURE0+k);let Pe=tt.getPrimaries(tt.workingColorSpace),ge=T.colorSpace===Zi?null:tt.getPrimaries(T.colorSpace),Se=T.colorSpace===Zi||Pe===ge?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Ke=T.isCompressedTexture||T.image[0].isCompressedTexture,le=T.image[0]&&T.image[0].isDataTexture,Ae=[];for(let ie=0;ie<6;ie++)!Ke&&!le?Ae[ie]=y(T.image[ie],!0,n.maxCubemapSize):Ae[ie]=le?T.image[ie].image:T.image[ie],Ae[ie]=Oe(T,Ae[ie]);let Ge=Ae[0],ke=a.convert(T.format,T.colorSpace),Ee=a.convert(T.type),Je=x(T.internalFormat,ke,Ee,T.colorSpace),We=T.isVideoTexture!==!0,ot=ee.__version===void 0||Q===!0,O=se.dataReady,Me=M(T,Ge);ye(r.TEXTURE_CUBE_MAP,T);let Z;if(Ke){We&&ot&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Me,Je,Ge.width,Ge.height);for(let ie=0;ie<6;ie++){Z=Ae[ie].mipmaps;for(let _e=0;_e<Z.length;_e++){let ve=Z[_e];T.format!==yi?ke!==null?We?O&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,_e,0,0,ve.width,ve.height,ke,ve.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,_e,Je,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,_e,0,0,ve.width,ve.height,ke,Ee,ve.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,_e,Je,ve.width,ve.height,0,ke,Ee,ve.data)}}}else{if(Z=T.mipmaps,We&&ot){Z.length>0&&Me++;let ie=we(Ae[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Me,Je,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(le){We?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ae[ie].width,Ae[ie].height,ke,Ee,Ae[ie].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Je,Ae[ie].width,Ae[ie].height,0,ke,Ee,Ae[ie].data);for(let _e=0;_e<Z.length;_e++){let ve=Z[_e].image[ie].image;We?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,_e+1,0,0,ve.width,ve.height,ke,Ee,ve.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,_e+1,Je,ve.width,ve.height,0,ke,Ee,ve.data)}}else{We?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ke,Ee,Ae[ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Je,ke,Ee,Ae[ie]);for(let _e=0;_e<Z.length;_e++){let ve=Z[_e];We?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,_e+1,0,0,ke,Ee,ve.image[ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,_e+1,Je,ke,Ee,ve.image[ie])}}}f(T)&&m(r.TEXTURE_CUBE_MAP),ee.__version=se.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function q(I,T,k,Q,se,ee){let Pe=a.convert(k.format,k.colorSpace),ge=a.convert(k.type),Se=x(k.internalFormat,Pe,ge,k.colorSpace);if(!i.get(T).__hasExternalTextures){let Ke=Math.max(1,T.width>>ee),le=Math.max(1,T.height>>ee);se===r.TEXTURE_3D||se===r.TEXTURE_2D_ARRAY?t.texImage3D(se,ee,Se,Ke,le,T.depth,0,Pe,ge,null):t.texImage2D(se,ee,Se,Ke,le,0,Pe,ge,null)}t.bindFramebuffer(r.FRAMEBUFFER,I),xe(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Q,se,i.get(k).__webglTexture,0,ae(T)):(se===r.TEXTURE_2D||se>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Q,se,i.get(k).__webglTexture,ee),t.bindFramebuffer(r.FRAMEBUFFER,null)}function te(I,T,k){if(r.bindRenderbuffer(r.RENDERBUFFER,I),T.depthBuffer){let Q=T.depthTexture,se=Q&&Q.isDepthTexture?Q.type:null,ee=v(T.stencilBuffer,se),Pe=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ge=ae(T);xe(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ge,ee,T.width,T.height):k?r.renderbufferStorageMultisample(r.RENDERBUFFER,ge,ee,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,ee,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Pe,r.RENDERBUFFER,I)}else{let Q=T.textures;for(let se=0;se<Q.length;se++){let ee=Q[se],Pe=a.convert(ee.format,ee.colorSpace),ge=a.convert(ee.type),Se=x(ee.internalFormat,Pe,ge,ee.colorSpace),Ke=ae(T);k&&xe(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ke,Se,T.width,T.height):xe(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ke,Se,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Se,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function he(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),N(T.depthTexture,0);let k=i.get(T.depthTexture).__webglTexture,Q=ae(T);if(T.depthTexture.format===$r)xe(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,k,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,k,0);else if(T.depthTexture.format===ln)xe(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,k,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,k,0);else throw new Error("Unknown depthTexture format")}function Te(I){let T=i.get(I),k=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let Q=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Q){let se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Q.removeEventListener("dispose",se)};Q.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=Q}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");he(T.__webglFramebuffer,I)}else if(k){T.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[Q]),T.__webglDepthbuffer[Q]===void 0)T.__webglDepthbuffer[Q]=r.createRenderbuffer(),te(T.__webglDepthbuffer[Q],I,!1);else{let se=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer[Q];r.bindRenderbuffer(r.RENDERBUFFER,ee),r.framebufferRenderbuffer(r.FRAMEBUFFER,se,r.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),te(T.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,se=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,se),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,se)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function j(I,T,k){let Q=i.get(I);T!==void 0&&q(Q.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),k!==void 0&&Te(I)}function ne(I){let T=I.texture,k=i.get(I),Q=i.get(T);I.addEventListener("dispose",S);let se=I.textures,ee=I.isWebGLCubeRenderTarget===!0,Pe=se.length>1;if(Pe||(Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture()),Q.__version=T.version,s.memory.textures++),ee){k.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer[ge]=[];for(let Se=0;Se<T.mipmaps.length;Se++)k.__webglFramebuffer[ge][Se]=r.createFramebuffer()}else k.__webglFramebuffer[ge]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer=[];for(let ge=0;ge<T.mipmaps.length;ge++)k.__webglFramebuffer[ge]=r.createFramebuffer()}else k.__webglFramebuffer=r.createFramebuffer();if(Pe)for(let ge=0,Se=se.length;ge<Se;ge++){let Ke=i.get(se[ge]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=r.createTexture(),s.memory.textures++)}if(I.samples>0&&xe(I)===!1){k.__webglMultisampledFramebuffer=r.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ge=0;ge<se.length;ge++){let Se=se[ge];k.__webglColorRenderbuffer[ge]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,k.__webglColorRenderbuffer[ge]);let Ke=a.convert(Se.format,Se.colorSpace),le=a.convert(Se.type),Ae=x(Se.internalFormat,Ke,le,Se.colorSpace,I.isXRRenderTarget===!0),Ge=ae(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ge,Ae,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ge,r.RENDERBUFFER,k.__webglColorRenderbuffer[ge])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=r.createRenderbuffer(),te(k.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ee){t.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture),ye(r.TEXTURE_CUBE_MAP,T);for(let ge=0;ge<6;ge++)if(T.mipmaps&&T.mipmaps.length>0)for(let Se=0;Se<T.mipmaps.length;Se++)q(k.__webglFramebuffer[ge][Se],I,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Se);else q(k.__webglFramebuffer[ge],I,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);f(T)&&m(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let ge=0,Se=se.length;ge<Se;ge++){let Ke=se[ge],le=i.get(Ke);t.bindTexture(r.TEXTURE_2D,le.__webglTexture),ye(r.TEXTURE_2D,Ke),q(k.__webglFramebuffer,I,Ke,r.COLOR_ATTACHMENT0+ge,r.TEXTURE_2D,0),f(Ke)&&m(r.TEXTURE_2D)}t.unbindTexture()}else{let ge=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ge=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ge,Q.__webglTexture),ye(ge,T),T.mipmaps&&T.mipmaps.length>0)for(let Se=0;Se<T.mipmaps.length;Se++)q(k.__webglFramebuffer[Se],I,T,r.COLOR_ATTACHMENT0,ge,Se);else q(k.__webglFramebuffer,I,T,r.COLOR_ATTACHMENT0,ge,0);f(T)&&m(ge),t.unbindTexture()}I.depthBuffer&&Te(I)}function J(I){let T=I.textures;for(let k=0,Q=T.length;k<Q;k++){let se=T[k];if(f(se)){let ee=I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,Pe=i.get(se).__webglTexture;t.bindTexture(ee,Pe),m(ee),t.unbindTexture()}}}let $=[],C=[];function pe(I){if(I.samples>0){if(xe(I)===!1){let T=I.textures,k=I.width,Q=I.height,se=r.COLOR_BUFFER_BIT,ee=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Pe=i.get(I),ge=T.length>1;if(ge)for(let Se=0;Se<T.length;Se++)t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Se,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Se,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Se=0;Se<T.length;Se++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(se|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(se|=r.STENCIL_BUFFER_BIT)),ge){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Pe.__webglColorRenderbuffer[Se]);let Ke=i.get(T[Se]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ke,0)}r.blitFramebuffer(0,0,k,Q,0,0,k,Q,se,r.NEAREST),l===!0&&($.length=0,C.length=0,$.push(r.COLOR_ATTACHMENT0+Se),I.depthBuffer&&I.resolveDepthBuffer===!1&&($.push(ee),C.push(ee),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,C)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ge)for(let Se=0;Se<T.length;Se++){t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Se,r.RENDERBUFFER,Pe.__webglColorRenderbuffer[Se]);let Ke=i.get(T[Se]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Se,r.TEXTURE_2D,Ke,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let T=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function ae(I){return Math.min(n.maxSamples,I.samples)}function xe(I){let T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function de(I){let T=s.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Oe(I,T){let k=I.colorSpace,Q=I.format,se=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==rr&&k!==Zi&&(tt.getTransfer(k)===ut?(Q!==yi||se!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),T}function we(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=b,this.setTexture2D=N,this.setTexture2DArray=H,this.setTexture3D=B,this.setTextureCube=K,this.rebindTextures=j,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=q,this.useMultisampledRTT=xe}function Og(r,e){function t(i,n=Zi){let a,s=tt.getTransfer(n);if(i===Oi)return r.UNSIGNED_BYTE;if(i===Jl)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Ql)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Fh)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Hh)return r.BYTE;if(i===Bh)return r.SHORT;if(i===Un)return r.UNSIGNED_SHORT;if(i===Kl)return r.INT;if(i===br)return r.UNSIGNED_INT;if(i===bi)return r.FLOAT;if(i===Jn)return r.HALF_FLOAT;if(i===zh)return r.ALPHA;if(i===Gh)return r.RGB;if(i===yi)return r.RGBA;if(i===kh)return r.LUMINANCE;if(i===Vh)return r.LUMINANCE_ALPHA;if(i===$r)return r.DEPTH_COMPONENT;if(i===ln)return r.DEPTH_STENCIL;if(i===$l)return r.RED;if(i===ec)return r.RED_INTEGER;if(i===Wh)return r.RG;if(i===tc)return r.RG_INTEGER;if(i===ic)return r.RGBA_INTEGER;if(i===za||i===Ga||i===ka||i===Va)if(s===ut)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===za)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ga)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ka)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Va)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===za)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ga)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ka)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Va)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ao||i===Co||i===Po||i===Io)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Ao)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Co)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Po)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Io)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Lo||i===Uo||i===Do)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Lo||i===Uo)return s===ut?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Do)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===No||i===Oo||i===Ho||i===Bo||i===Fo||i===zo||i===Go||i===ko||i===Vo||i===Wo||i===Xo||i===jo||i===qo||i===Yo)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===No)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oo)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ho)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bo)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fo)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zo)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Go)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ko)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vo)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wo)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xo)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jo)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qo)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yo)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wa||i===Zo||i===Ko)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Wa)return s===ut?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ko)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xh||i===Jo||i===Qo||i===$o)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Wa)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Jo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$o)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===on?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var ml=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},dt=class extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hg={type:"move"},Cn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,i),m=this._getHandJoint(c,y);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hg)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Bg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fg=`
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

}`,gl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let n=new kt,a=e.properties.get(n);a.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ii({vertexShader:Bg,fragmentShader:Fg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new De(new Hn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vl=class extends er{constructor(e,t){super();let i=this,n=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,y=new gl,f=t.getContextAttributes(),m=null,x=null,v=[],M=[],P=new Y,S=null,E=new Ht;E.layers.enable(1),E.viewport=new it;let A=new Ht;A.layers.enable(2),A.viewport=new it;let U=[E,A],_=new ml;_.layers.enable(1),_.layers.enable(2);let b=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let q=v[G];return q===void 0&&(q=new Cn,v[G]=q),q.getTargetRaySpace()},this.getControllerGrip=function(G){let q=v[G];return q===void 0&&(q=new Cn,v[G]=q),q.getGripSpace()},this.getHand=function(G){let q=v[G];return q===void 0&&(q=new Cn,v[G]=q),q.getHandSpace()};function D(G){let q=M.indexOf(G.inputSource);if(q===-1)return;let te=v[q];te!==void 0&&(te.update(G.inputSource,G.frame,c||s),te.dispatchEvent({type:G.type,data:G.inputSource}))}function N(){n.removeEventListener("select",D),n.removeEventListener("selectstart",D),n.removeEventListener("selectend",D),n.removeEventListener("squeeze",D),n.removeEventListener("squeezestart",D),n.removeEventListener("squeezeend",D),n.removeEventListener("end",N),n.removeEventListener("inputsourceschange",H);for(let G=0;G<v.length;G++){let q=M[G];q!==null&&(M[G]=null,v[G].disconnect(q))}b=null,L=null,y.reset(),e.setRenderTarget(m),p=null,d=null,u=null,n=null,x=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){a=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(G){if(n=G,n!==null){if(m=e.getRenderTarget(),n.addEventListener("select",D),n.addEventListener("selectstart",D),n.addEventListener("selectend",D),n.addEventListener("squeeze",D),n.addEventListener("squeezestart",D),n.addEventListener("squeezeend",D),n.addEventListener("end",N),n.addEventListener("inputsourceschange",H),f.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(P),n.renderState.layers===void 0){let q={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(n,t,q),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Hi(p.framebufferWidth,p.framebufferHeight,{format:yi,type:Oi,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}else{let q=null,te=null,he=null;f.depth&&(he=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=f.stencil?ln:$r,te=f.stencil?on:br);let Te={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:a};u=new XRWebGLBinding(n,t),d=u.createProjectionLayer(Te),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Hi(d.textureWidth,d.textureHeight,{format:yi,type:Oi,depthTexture:new ns(d.textureWidth,d.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await n.requestReferenceSpace(o),ue.setContext(n),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function H(G){for(let q=0;q<G.removed.length;q++){let te=G.removed[q],he=M.indexOf(te);he>=0&&(M[he]=null,v[he].disconnect(te))}for(let q=0;q<G.added.length;q++){let te=G.added[q],he=M.indexOf(te);if(he===-1){for(let j=0;j<v.length;j++)if(j>=M.length){M.push(te),he=j;break}else if(M[j]===null){M[j]=te,he=j;break}if(he===-1)break}let Te=v[he];Te&&Te.connect(te)}}let B=new w,K=new w;function V(G,q,te){B.setFromMatrixPosition(q.matrixWorld),K.setFromMatrixPosition(te.matrixWorld);let he=B.distanceTo(K),Te=q.projectionMatrix.elements,j=te.projectionMatrix.elements,ne=Te[14]/(Te[10]-1),J=Te[14]/(Te[10]+1),$=(Te[9]+1)/Te[5],C=(Te[9]-1)/Te[5],pe=(Te[8]-1)/Te[0],ae=(j[8]+1)/j[0],xe=ne*pe,de=ne*ae,Oe=he/(-pe+ae),we=Oe*-pe;if(q.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(we),G.translateZ(Oe),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Te[10]===-1)G.projectionMatrix.copy(q.projectionMatrix),G.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let I=ne+Oe,T=J+Oe,k=xe-we,Q=de+(he-we),se=$*J/T*I,ee=C*J/T*I;G.projectionMatrix.makePerspective(k,Q,se,ee,I,T),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function re(G,q){q===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(q.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(n===null)return;let q=G.near,te=G.far;y.texture!==null&&(y.depthNear>0&&(q=y.depthNear),y.depthFar>0&&(te=y.depthFar)),_.near=A.near=E.near=q,_.far=A.far=E.far=te,(b!==_.near||L!==_.far)&&(n.updateRenderState({depthNear:_.near,depthFar:_.far}),b=_.near,L=_.far);let he=G.parent,Te=_.cameras;re(_,he);for(let j=0;j<Te.length;j++)re(Te[j],he);Te.length===2?V(_,E,A):_.projectionMatrix.copy(E.projectionMatrix),ce(G,_,he)};function ce(G,q,te){te===null?G.matrix.copy(q.matrixWorld):(G.matrix.copy(te.matrixWorld),G.matrix.invert(),G.matrix.multiply(q.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(q.projectionMatrix),G.projectionMatrixInverse.copy(q.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Dn*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let ye=null;function Ne(G,q){if(h=q.getViewerPose(c||s),g=q,h!==null){let te=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let he=!1;te.length!==_.cameras.length&&(_.cameras.length=0,he=!0);for(let j=0;j<te.length;j++){let ne=te[j],J=null;if(p!==null)J=p.getViewport(ne);else{let C=u.getViewSubImage(d,ne);J=C.viewport,j===0&&(e.setRenderTargetTextures(x,C.colorTexture,d.ignoreDepthValues?void 0:C.depthStencilTexture),e.setRenderTarget(x))}let $=U[j];$===void 0&&($=new Ht,$.layers.enable(j),$.viewport=new it,U[j]=$),$.matrix.fromArray(ne.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(ne.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(J.x,J.y,J.width,J.height),j===0&&(_.matrix.copy($.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),he===!0&&_.cameras.push($)}let Te=n.enabledFeatures;if(Te&&Te.includes("depth-sensing")){let j=u.getDepthInformation(te[0]);j&&j.isValid&&j.texture&&y.init(e,j,n.renderState)}}for(let te=0;te<v.length;te++){let he=M[te],Te=v[te];he!==null&&Te!==void 0&&Te.update(he,q,c||s)}ye&&ye(G,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),g=null}let ue=new Jh;ue.setAnimationLoop(Ne),this.setAnimationLoop=function(G){ye=G},this.dispose=function(){}}},pr=new Ct,zg=new Ie;function Gg(r,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,Kh(r)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function n(f,m,x,v,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?a(f,m):m.isMeshToonMaterial?(a(f,m),u(f,m)):m.isMeshPhongMaterial?(a(f,m),h(f,m)):m.isMeshStandardMaterial?(a(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,M)):m.isMeshMatcapMaterial?(a(f,m),g(f,m)):m.isMeshDepthMaterial?a(f,m):m.isMeshDistanceMaterial?(a(f,m),y(f,m)):m.isMeshNormalMaterial?a(f,m):m.isLineBasicMaterial?(s(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,x,v):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Ut&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Ut&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let x=e.get(m),v=x.envMap,M=x.envMapRotation;v&&(f.envMap.value=v,pr.copy(M),pr.x*=-1,pr.y*=-1,pr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),f.envMapRotation.value.setFromMatrix4(zg.makeRotationFromEuler(pr)),f.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function s(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,x,v){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*x,f.scale.value=v*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,x){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ut&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function y(f,m){let x=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function kg(r,e,t,i){let n={},a={},s=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,v){let M=v.program;i.uniformBlockBinding(x,M)}function c(x,v){let M=n[x.id];M===void 0&&(g(x),M=h(x),n[x.id]=M,x.addEventListener("dispose",f));let P=v.program;i.updateUBOMapping(x,P);let S=e.render.frame;a[x.id]!==S&&(d(x),a[x.id]=S)}function h(x){let v=u();x.__bindingPointIndex=v;let M=r.createBuffer(),P=x.__size,S=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,P,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,M),M}function u(){for(let x=0;x<o;x++)if(s.indexOf(x)===-1)return s.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let v=n[x.id],M=x.uniforms,P=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let S=0,E=M.length;S<E;S++){let A=Array.isArray(M[S])?M[S]:[M[S]];for(let U=0,_=A.length;U<_;U++){let b=A[U];if(p(b,S,U,P)===!0){let L=b.__offset,D=Array.isArray(b.value)?b.value:[b.value],N=0;for(let H=0;H<D.length;H++){let B=D[H],K=y(B);typeof B=="number"||typeof B=="boolean"?(b.__data[0]=B,r.bufferSubData(r.UNIFORM_BUFFER,L+N,b.__data)):B.isMatrix3?(b.__data[0]=B.elements[0],b.__data[1]=B.elements[1],b.__data[2]=B.elements[2],b.__data[3]=0,b.__data[4]=B.elements[3],b.__data[5]=B.elements[4],b.__data[6]=B.elements[5],b.__data[7]=0,b.__data[8]=B.elements[6],b.__data[9]=B.elements[7],b.__data[10]=B.elements[8],b.__data[11]=0):(B.toArray(b.__data,N),N+=K.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,L,b.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function p(x,v,M,P){let S=x.value,E=v+"_"+M;if(P[E]===void 0)return typeof S=="number"||typeof S=="boolean"?P[E]=S:P[E]=S.clone(),!0;{let A=P[E];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return P[E]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function g(x){let v=x.uniforms,M=0,P=16;for(let E=0,A=v.length;E<A;E++){let U=Array.isArray(v[E])?v[E]:[v[E]];for(let _=0,b=U.length;_<b;_++){let L=U[_],D=Array.isArray(L.value)?L.value:[L.value];for(let N=0,H=D.length;N<H;N++){let B=D[N],K=y(B),V=M%P,re=V%K.boundary,ce=V+re;M+=re,ce!==0&&P-ce<K.storage&&(M+=P-ce),L.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=K.storage}}}let S=M%P;return S>0&&(M+=P-S),x.__size=M,x.__cache={},this}function y(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function f(x){let v=x.target;v.removeEventListener("dispose",f);let M=s.indexOf(v.__bindingPointIndex);s.splice(M,1),r.deleteBuffer(n[v.id]),delete n[v.id],delete a[v.id]}function m(){for(let x in n)r.deleteBuffer(n[x]);s=[],n={},a={}}return{bind:l,update:c,dispose:m}}var as=class{constructor(e={}){let{canvas:t=Vd(),context:i=null,depth:n=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=s;let p=new Uint32Array(4),g=new Int32Array(4),y=null,f=null,m=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gt,this.toneMapping=Ji,this.toneMappingExposure=1;let v=this,M=!1,P=0,S=0,E=null,A=-1,U=null,_=new it,b=new it,L=null,D=new me(0),N=0,H=t.width,B=t.height,K=1,V=null,re=null,ce=new it(0,0,H,B),ye=new it(0,0,H,B),Ne=!1,ue=new tr,G=!1,q=!1,te=new Ie,he=new Ie,Te=new w,j=new it,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function $(){return E===null?K:1}let C=i;function pe(R,z){return t.getContext(R,z)}try{let R={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",ve,!1),C===null){let z="webgl2";if(C=pe(z,R),C===null)throw pe(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ae,xe,de,Oe,we,I,T,k,Q,se,ee,Pe,ge,Se,Ke,le,Ae,Ge,ke,Ee,Je,We,ot,O;function Me(){ae=new n0(C),ae.init(),We=new Og(C,ae),xe=new Qm(C,ae,e,We),de=new Ug(C),xe.reverseDepthBuffer&&de.buffers.depth.setReversed(!0),Oe=new o0(C),we=new xg,I=new Ng(C,ae,de,we,xe,We,Oe),T=new e0(v),k=new r0(v),Q=new pp(C),ot=new Km(C,Q),se=new a0(C,Q,Oe,ot),ee=new c0(C,se,Q,Oe),ke=new l0(C,xe,I),le=new $m(we),Pe=new _g(v,T,k,ae,xe,ot,le),ge=new Gg(v,we),Se=new bg,Ke=new Ag(ae),Ge=new Zm(v,T,k,de,ee,d,l),Ae=new Ig(v,ee,xe),O=new kg(C,Oe,xe,de),Ee=new Jm(C,ae,Oe),Je=new s0(C,ae,Oe),Oe.programs=Pe.programs,v.capabilities=xe,v.extensions=ae,v.properties=we,v.renderLists=Se,v.shadowMap=Ae,v.state=de,v.info=Oe}Me();let Z=new vl(v,C);this.xr=Z,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let R=ae.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ae.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(R){R!==void 0&&(K=R,this.setSize(H,B,!1))},this.getSize=function(R){return R.set(H,B)},this.setSize=function(R,z,W=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=R,B=z,t.width=Math.floor(R*K),t.height=Math.floor(z*K),W===!0&&(t.style.width=R+"px",t.style.height=z+"px"),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(H*K,B*K).floor()},this.setDrawingBufferSize=function(R,z,W){H=R,B=z,K=W,t.width=Math.floor(R*W),t.height=Math.floor(z*W),this.setViewport(0,0,R,z)},this.getCurrentViewport=function(R){return R.copy(_)},this.getViewport=function(R){return R.copy(ce)},this.setViewport=function(R,z,W,X){R.isVector4?ce.set(R.x,R.y,R.z,R.w):ce.set(R,z,W,X),de.viewport(_.copy(ce).multiplyScalar(K).round())},this.getScissor=function(R){return R.copy(ye)},this.setScissor=function(R,z,W,X){R.isVector4?ye.set(R.x,R.y,R.z,R.w):ye.set(R,z,W,X),de.scissor(b.copy(ye).multiplyScalar(K).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(R){de.setScissorTest(Ne=R)},this.setOpaqueSort=function(R){V=R},this.setTransparentSort=function(R){re=R},this.getClearColor=function(R){return R.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor.apply(Ge,arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha.apply(Ge,arguments)},this.clear=function(R=!0,z=!0,W=!0){let X=0;if(R){let F=!1;if(E!==null){let oe=E.texture.format;F=oe===ic||oe===tc||oe===ec}if(F){let oe=E.texture.type,be=oe===Oi||oe===br||oe===Un||oe===on||oe===Jl||oe===Ql,Re=Ge.getClearColor(),Le=Ge.getClearAlpha(),ze=Re.r,Fe=Re.g,Be=Re.b;be?(p[0]=ze,p[1]=Fe,p[2]=Be,p[3]=Le,C.clearBufferuiv(C.COLOR,0,p)):(g[0]=ze,g[1]=Fe,g[2]=Be,g[3]=Le,C.clearBufferiv(C.COLOR,0,g))}else X|=C.COLOR_BUFFER_BIT}z&&(X|=C.DEPTH_BUFFER_BIT,C.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),W&&(X|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Se.dispose(),Ke.dispose(),we.dispose(),T.dispose(),k.dispose(),ee.dispose(),ot.dispose(),O.dispose(),Pe.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",gc),Z.removeEventListener("sessionend",vc),sr.stop()};function ie(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=Oe.autoReset,z=Ae.enabled,W=Ae.autoUpdate,X=Ae.needsUpdate,F=Ae.type;Me(),Oe.autoReset=R,Ae.enabled=z,Ae.autoUpdate=W,Ae.needsUpdate=X,Ae.type=F}function ve(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function lt(R){let z=R.target;z.removeEventListener("dispose",lt),St(z)}function St(R){Wt(R),we.remove(R)}function Wt(R){let z=we.get(R).programs;z!==void 0&&(z.forEach(function(W){Pe.releaseProgram(W)}),R.isShaderMaterial&&Pe.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,W,X,F,oe){z===null&&(z=ne);let be=F.isMesh&&F.matrixWorld.determinant()<0,Re=Bu(R,z,W,X,F);de.setMaterial(X,be);let Le=W.index,ze=1;if(X.wireframe===!0){if(Le=se.getWireframeAttribute(W),Le===void 0)return;ze=2}let Fe=W.drawRange,Be=W.attributes.position,nt=Fe.start*ze,vt=(Fe.start+Fe.count)*ze;oe!==null&&(nt=Math.max(nt,oe.start*ze),vt=Math.min(vt,(oe.start+oe.count)*ze)),Le!==null?(nt=Math.max(nt,0),vt=Math.min(vt,Le.count)):Be!=null&&(nt=Math.max(nt,0),vt=Math.min(vt,Be.count));let Mt=vt-nt;if(Mt<0||Mt===1/0)return;ot.setup(F,X,Re,W,Le);let Tt,ft=Ee;if(Le!==null&&(Tt=Q.get(Le),ft=Je,ft.setIndex(Tt)),F.isMesh)X.wireframe===!0?(de.setLineWidth(X.wireframeLinewidth*$()),ft.setMode(C.LINES)):ft.setMode(C.TRIANGLES);else if(F.isLine){let Ue=X.linewidth;Ue===void 0&&(Ue=1),de.setLineWidth(Ue*$()),F.isLineSegments?ft.setMode(C.LINES):F.isLineLoop?ft.setMode(C.LINE_LOOP):ft.setMode(C.LINE_STRIP)}else F.isPoints?ft.setMode(C.POINTS):F.isSprite&&ft.setMode(C.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ft.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))ft.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ue=F._multiDrawStarts,Ft=F._multiDrawCounts,or=F._multiDrawCount,di=Le?Q.get(Le).bytesPerElement:1,Pr=we.get(X).currentProgram.getUniforms();for(let Qt=0;Qt<or;Qt++)Pr.setValue(C,"_gl_DrawID",Qt),ft.render(Ue[Qt]/di,Ft[Qt])}else if(F.isInstancedMesh)ft.renderInstances(nt,Mt,F.count);else if(W.isInstancedBufferGeometry){let Ue=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ft=Math.min(W.instanceCount,Ue);ft.renderInstances(nt,Mt,Ft)}else ft.render(nt,Mt)};function Qe(R,z,W){R.transparent===!0&&R.side===At&&R.forceSinglePass===!1?(R.side=Ut,R.needsUpdate=!0,aa(R,z,W),R.side=$i,R.needsUpdate=!0,aa(R,z,W),R.side=At):aa(R,z,W)}this.compile=function(R,z,W=null){W===null&&(W=R),f=Ke.get(W),f.init(z),x.push(f),W.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),R!==W&&R.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();let X=new Set;return R.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let oe=F.material;if(oe)if(Array.isArray(oe))for(let be=0;be<oe.length;be++){let Re=oe[be];Qe(Re,W,F),X.add(Re)}else Qe(oe,W,F),X.add(oe)}),x.pop(),f=null,X},this.compileAsync=function(R,z,W=null){let X=this.compile(R,z,W);return new Promise(F=>{function oe(){if(X.forEach(function(be){we.get(be).currentProgram.isReady()&&X.delete(be)}),X.size===0){F(R);return}setTimeout(oe,10)}ae.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Xt=null;function Ti(R){Xt&&Xt(R)}function gc(){sr.stop()}function vc(){sr.start()}let sr=new Jh;sr.setAnimationLoop(Ti),typeof self<"u"&&sr.setContext(self),this.setAnimationLoop=function(R){Xt=R,Z.setAnimationLoop(R),R===null?sr.stop():sr.start()},Z.addEventListener("sessionstart",gc),Z.addEventListener("sessionend",vc),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(z),z=Z.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,z,E),f=Ke.get(R,x.length),f.init(z),x.push(f),he.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),ue.setFromProjectionMatrix(he),q=this.localClippingEnabled,G=le.init(this.clippingPlanes,q),y=Se.get(R,m.length),y.init(),m.push(y),Z.enabled===!0&&Z.isPresenting===!0){let oe=v.xr.getDepthSensingMesh();oe!==null&&Ps(oe,z,-1/0,v.sortObjects)}Ps(R,z,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(V,re),J=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,J&&Ge.addToRenderList(y,R),this.info.render.frame++,G===!0&&le.beginShadows();let W=f.state.shadowsArray;Ae.render(W,R,z),G===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=y.opaque,F=y.transmissive;if(f.setupLights(),z.isArrayCamera){let oe=z.cameras;if(F.length>0)for(let be=0,Re=oe.length;be<Re;be++){let Le=oe[be];_c(X,F,R,Le)}J&&Ge.render(R);for(let be=0,Re=oe.length;be<Re;be++){let Le=oe[be];yc(y,R,Le,Le.viewport)}}else F.length>0&&_c(X,F,R,z),J&&Ge.render(R),yc(y,R,z);E!==null&&(I.updateMultisampleRenderTarget(E),I.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(v,R,z),ot.resetDefaultState(),A=-1,U=null,x.pop(),x.length>0?(f=x[x.length-1],G===!0&&le.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function Ps(R,z,W,X){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)W=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)f.pushLight(R),R.castShadow&&f.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ue.intersectsSprite(R)){X&&j.setFromMatrixPosition(R.matrixWorld).applyMatrix4(he);let oe=ee.update(R),be=R.material;be.visible&&y.push(R,oe,be,W,j.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ue.intersectsObject(R))){let oe=ee.update(R),be=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),j.copy(R.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),j.copy(oe.boundingSphere.center)),j.applyMatrix4(R.matrixWorld).applyMatrix4(he)),Array.isArray(be)){let Re=oe.groups;for(let Le=0,ze=Re.length;Le<ze;Le++){let Fe=Re[Le],Be=be[Fe.materialIndex];Be&&Be.visible&&y.push(R,oe,Be,W,j.z,Fe)}}else be.visible&&y.push(R,oe,be,W,j.z,null)}}let F=R.children;for(let oe=0,be=F.length;oe<be;oe++)Ps(F[oe],z,W,X)}function yc(R,z,W,X){let F=R.opaque,oe=R.transmissive,be=R.transparent;f.setupLightsView(W),G===!0&&le.setGlobalState(v.clippingPlanes,W),X&&de.viewport(_.copy(X)),F.length>0&&na(F,z,W),oe.length>0&&na(oe,z,W),be.length>0&&na(be,z,W),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function _c(R,z,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new Hi(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Jn:Oi,minFilter:xr,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let F=f.state.transmissionRenderTarget[X.id],oe=X.viewport||_;F.setSize(oe.z,oe.w);let be=v.getRenderTarget();v.setRenderTarget(F),v.getClearColor(D),N=v.getClearAlpha(),N<1&&v.setClearColor(16777215,.5),v.clear(),J&&Ge.render(W);let Re=v.toneMapping;v.toneMapping=Ji;let Le=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),G===!0&&le.setGlobalState(v.clippingPlanes,X),na(R,W,X),I.updateMultisampleRenderTarget(F),I.updateRenderTargetMipmap(F),ae.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Fe=0,Be=z.length;Fe<Be;Fe++){let nt=z[Fe],vt=nt.object,Mt=nt.geometry,Tt=nt.material,ft=nt.group;if(Tt.side===At&&vt.layers.test(X.layers)){let Ue=Tt.side;Tt.side=Ut,Tt.needsUpdate=!0,xc(vt,W,X,Mt,Tt,ft),Tt.side=Ue,Tt.needsUpdate=!0,ze=!0}}ze===!0&&(I.updateMultisampleRenderTarget(F),I.updateRenderTargetMipmap(F))}v.setRenderTarget(be),v.setClearColor(D,N),Le!==void 0&&(X.viewport=Le),v.toneMapping=Re}function na(R,z,W){let X=z.isScene===!0?z.overrideMaterial:null;for(let F=0,oe=R.length;F<oe;F++){let be=R[F],Re=be.object,Le=be.geometry,ze=X===null?be.material:X,Fe=be.group;Re.layers.test(W.layers)&&xc(Re,z,W,Le,ze,Fe)}}function xc(R,z,W,X,F,oe){R.onBeforeRender(v,z,W,X,F,oe),R.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),F.onBeforeRender(v,z,W,X,R,oe),F.transparent===!0&&F.side===At&&F.forceSinglePass===!1?(F.side=Ut,F.needsUpdate=!0,v.renderBufferDirect(W,z,X,F,R,oe),F.side=$i,F.needsUpdate=!0,v.renderBufferDirect(W,z,X,F,R,oe),F.side=At):v.renderBufferDirect(W,z,X,F,R,oe),R.onAfterRender(v,z,W,X,F,oe)}function aa(R,z,W){z.isScene!==!0&&(z=ne);let X=we.get(R),F=f.state.lights,oe=f.state.shadowsArray,be=F.state.version,Re=Pe.getParameters(R,F.state,oe,z,W),Le=Pe.getProgramCacheKey(Re),ze=X.programs;X.environment=R.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(R.isMeshStandardMaterial?k:T).get(R.envMap||X.environment),X.envMapRotation=X.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,ze===void 0&&(R.addEventListener("dispose",lt),ze=new Map,X.programs=ze);let Fe=ze.get(Le);if(Fe!==void 0){if(X.currentProgram===Fe&&X.lightsStateVersion===be)return bc(R,Re),Fe}else Re.uniforms=Pe.getUniforms(R),R.onBeforeCompile(Re,v),Fe=Pe.acquireProgram(Re,Le),ze.set(Le,Fe),X.uniforms=Re.uniforms;let Be=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Be.clippingPlanes=le.uniform),bc(R,Re),X.needsLights=zu(R),X.lightsStateVersion=be,X.needsLights&&(Be.ambientLightColor.value=F.state.ambient,Be.lightProbe.value=F.state.probe,Be.directionalLights.value=F.state.directional,Be.directionalLightShadows.value=F.state.directionalShadow,Be.spotLights.value=F.state.spot,Be.spotLightShadows.value=F.state.spotShadow,Be.rectAreaLights.value=F.state.rectArea,Be.ltc_1.value=F.state.rectAreaLTC1,Be.ltc_2.value=F.state.rectAreaLTC2,Be.pointLights.value=F.state.point,Be.pointLightShadows.value=F.state.pointShadow,Be.hemisphereLights.value=F.state.hemi,Be.directionalShadowMap.value=F.state.directionalShadowMap,Be.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Be.spotShadowMap.value=F.state.spotShadowMap,Be.spotLightMatrix.value=F.state.spotLightMatrix,Be.spotLightMap.value=F.state.spotLightMap,Be.pointShadowMap.value=F.state.pointShadowMap,Be.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=Fe,X.uniformsList=null,Fe}function Mc(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=rn.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function bc(R,z){let W=we.get(R);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function Bu(R,z,W,X,F){z.isScene!==!0&&(z=ne),I.resetTextureUnits();let oe=z.fog,be=X.isMeshStandardMaterial?z.environment:null,Re=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:rr,Le=(X.isMeshStandardMaterial?k:T).get(X.envMap||be),ze=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Fe=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Be=!!W.morphAttributes.position,nt=!!W.morphAttributes.normal,vt=!!W.morphAttributes.color,Mt=Ji;X.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Mt=v.toneMapping);let Tt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ft=Tt!==void 0?Tt.length:0,Ue=we.get(X),Ft=f.state.lights;if(G===!0&&(q===!0||R!==U)){let si=R===U&&X.id===A;le.setState(X,R,si)}let or=!1;X.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Ft.state.version||Ue.outputColorSpace!==Re||F.isBatchedMesh&&Ue.batching===!1||!F.isBatchedMesh&&Ue.batching===!0||F.isBatchedMesh&&Ue.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ue.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ue.instancing===!1||!F.isInstancedMesh&&Ue.instancing===!0||F.isSkinnedMesh&&Ue.skinning===!1||!F.isSkinnedMesh&&Ue.skinning===!0||F.isInstancedMesh&&Ue.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ue.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ue.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ue.instancingMorph===!1&&F.morphTexture!==null||Ue.envMap!==Le||X.fog===!0&&Ue.fog!==oe||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==le.numPlanes||Ue.numIntersection!==le.numIntersection)||Ue.vertexAlphas!==ze||Ue.vertexTangents!==Fe||Ue.morphTargets!==Be||Ue.morphNormals!==nt||Ue.morphColors!==vt||Ue.toneMapping!==Mt||Ue.morphTargetsCount!==ft)&&(or=!0):(or=!0,Ue.__version=X.version);let di=Ue.currentProgram;or===!0&&(di=aa(X,z,F));let Pr=!1,Qt=!1,Is=!1,bt=di.getUniforms(),ki=Ue.uniforms;if(de.useProgram(di.program)&&(Pr=!0,Qt=!0,Is=!0),X.id!==A&&(A=X.id,Qt=!0),Pr||U!==R){xe.reverseDepthBuffer?(te.copy(R.projectionMatrix),Xd(te),jd(te),bt.setValue(C,"projectionMatrix",te)):bt.setValue(C,"projectionMatrix",R.projectionMatrix),bt.setValue(C,"viewMatrix",R.matrixWorldInverse);let si=bt.map.cameraPosition;si!==void 0&&si.setValue(C,Te.setFromMatrixPosition(R.matrixWorld)),xe.logarithmicDepthBuffer&&bt.setValue(C,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&bt.setValue(C,"isOrthographic",R.isOrthographicCamera===!0),U!==R&&(U=R,Qt=!0,Is=!0)}if(F.isSkinnedMesh){bt.setOptional(C,F,"bindMatrix"),bt.setOptional(C,F,"bindMatrixInverse");let si=F.skeleton;si&&(si.boneTexture===null&&si.computeBoneTexture(),bt.setValue(C,"boneTexture",si.boneTexture,I))}F.isBatchedMesh&&(bt.setOptional(C,F,"batchingTexture"),bt.setValue(C,"batchingTexture",F._matricesTexture,I),bt.setOptional(C,F,"batchingIdTexture"),bt.setValue(C,"batchingIdTexture",F._indirectTexture,I),bt.setOptional(C,F,"batchingColorTexture"),F._colorsTexture!==null&&bt.setValue(C,"batchingColorTexture",F._colorsTexture,I));let Ls=W.morphAttributes;if((Ls.position!==void 0||Ls.normal!==void 0||Ls.color!==void 0)&&ke.update(F,W,di),(Qt||Ue.receiveShadow!==F.receiveShadow)&&(Ue.receiveShadow=F.receiveShadow,bt.setValue(C,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ki.envMap.value=Le,ki.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(ki.envMapIntensity.value=z.environmentIntensity),Qt&&(bt.setValue(C,"toneMappingExposure",v.toneMappingExposure),Ue.needsLights&&Fu(ki,Is),oe&&X.fog===!0&&ge.refreshFogUniforms(ki,oe),ge.refreshMaterialUniforms(ki,X,K,B,f.state.transmissionRenderTarget[R.id]),rn.upload(C,Mc(Ue),ki,I)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(rn.upload(C,Mc(Ue),ki,I),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&bt.setValue(C,"center",F.center),bt.setValue(C,"modelViewMatrix",F.modelViewMatrix),bt.setValue(C,"normalMatrix",F.normalMatrix),bt.setValue(C,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let si=X.uniformsGroups;for(let Us=0,Gu=si.length;Us<Gu;Us++){let Sc=si[Us];O.update(Sc,di),O.bind(Sc,di)}}return di}function Fu(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function zu(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,z,W){we.get(R.texture).__webglTexture=z,we.get(R.depthTexture).__webglTexture=W;let X=we.get(R);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,z){let W=we.get(R);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,W=0){E=R,P=z,S=W;let X=!0,F=null,oe=!1,be=!1;if(R){let Re=we.get(R);if(Re.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(C.FRAMEBUFFER,null),X=!1;else if(Re.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(Re.__hasExternalTextures)I.rebindTextures(R,we.get(R.texture).__webglTexture,we.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Fe=R.depthTexture;if(Re.__boundDepthTexture!==Fe){if(Fe!==null&&we.has(Fe)&&(R.width!==Fe.image.width||R.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}let Le=R.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(be=!0);let ze=we.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ze[z])?F=ze[z][W]:F=ze[z],oe=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?F=we.get(R).__webglMultisampledFramebuffer:Array.isArray(ze)?F=ze[W]:F=ze,_.copy(R.viewport),b.copy(R.scissor),L=R.scissorTest}else _.copy(ce).multiplyScalar(K).floor(),b.copy(ye).multiplyScalar(K).floor(),L=Ne;if(de.bindFramebuffer(C.FRAMEBUFFER,F)&&X&&de.drawBuffers(R,F),de.viewport(_),de.scissor(b),de.setScissorTest(L),oe){let Re=we.get(R.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+z,Re.__webglTexture,W)}else if(be){let Re=we.get(R.texture),Le=z||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Re.__webglTexture,W||0,Le)}A=-1},this.readRenderTargetPixels=function(R,z,W,X,F,oe,be){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&(Re=Re[be]),Re){de.bindFramebuffer(C.FRAMEBUFFER,Re);try{let Le=R.texture,ze=Le.format,Fe=Le.type;if(!xe.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-X&&W>=0&&W<=R.height-F&&C.readPixels(z,W,X,F,We.convert(ze),We.convert(Fe),oe)}finally{let Le=E!==null?we.get(E).__webglFramebuffer:null;de.bindFramebuffer(C.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(R,z,W,X,F,oe,be){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&(Re=Re[be]),Re){let Le=R.texture,ze=Le.format,Fe=Le.type;if(!xe.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=R.width-X&&W>=0&&W<=R.height-F){de.bindFramebuffer(C.FRAMEBUFFER,Re);let Be=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Be),C.bufferData(C.PIXEL_PACK_BUFFER,oe.byteLength,C.STREAM_READ),C.readPixels(z,W,X,F,We.convert(ze),We.convert(Fe),0);let nt=E!==null?we.get(E).__webglFramebuffer:null;de.bindFramebuffer(C.FRAMEBUFFER,nt);let vt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Wd(C,vt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Be),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,oe),C.deleteBuffer(Be),C.deleteSync(vt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,z=null,W=0){R.isTexture!==!0&&(Xa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,R=arguments[1]);let X=Math.pow(2,-W),F=Math.floor(R.image.width*X),oe=Math.floor(R.image.height*X),be=z!==null?z.x:0,Re=z!==null?z.y:0;I.setTexture2D(R,0),C.copyTexSubImage2D(C.TEXTURE_2D,W,0,0,be,Re,F,oe),de.unbindTexture()},this.copyTextureToTexture=function(R,z,W=null,X=null,F=0){R.isTexture!==!0&&(Xa("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,R=arguments[1],z=arguments[2],F=arguments[3]||0,W=null);let oe,be,Re,Le,ze,Fe;W!==null?(oe=W.max.x-W.min.x,be=W.max.y-W.min.y,Re=W.min.x,Le=W.min.y):(oe=R.image.width,be=R.image.height,Re=0,Le=0),X!==null?(ze=X.x,Fe=X.y):(ze=0,Fe=0);let Be=We.convert(z.format),nt=We.convert(z.type);I.setTexture2D(z,0),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,z.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,z.unpackAlignment);let vt=C.getParameter(C.UNPACK_ROW_LENGTH),Mt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Tt=C.getParameter(C.UNPACK_SKIP_PIXELS),ft=C.getParameter(C.UNPACK_SKIP_ROWS),Ue=C.getParameter(C.UNPACK_SKIP_IMAGES),Ft=R.isCompressedTexture?R.mipmaps[F]:R.image;C.pixelStorei(C.UNPACK_ROW_LENGTH,Ft.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ft.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Re),C.pixelStorei(C.UNPACK_SKIP_ROWS,Le),R.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,F,ze,Fe,oe,be,Be,nt,Ft.data):R.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,F,ze,Fe,Ft.width,Ft.height,Be,Ft.data):C.texSubImage2D(C.TEXTURE_2D,F,ze,Fe,oe,be,Be,nt,Ft),C.pixelStorei(C.UNPACK_ROW_LENGTH,vt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Mt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Tt),C.pixelStorei(C.UNPACK_SKIP_ROWS,ft),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ue),F===0&&z.generateMipmaps&&C.generateMipmap(C.TEXTURE_2D),de.unbindTexture()},this.copyTextureToTexture3D=function(R,z,W=null,X=null,F=0){R.isTexture!==!0&&(Xa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,R=arguments[2],z=arguments[3],F=arguments[4]||0);let oe,be,Re,Le,ze,Fe,Be,nt,vt,Mt=R.isCompressedTexture?R.mipmaps[F]:R.image;W!==null?(oe=W.max.x-W.min.x,be=W.max.y-W.min.y,Re=W.max.z-W.min.z,Le=W.min.x,ze=W.min.y,Fe=W.min.z):(oe=Mt.width,be=Mt.height,Re=Mt.depth,Le=0,ze=0,Fe=0),X!==null?(Be=X.x,nt=X.y,vt=X.z):(Be=0,nt=0,vt=0);let Tt=We.convert(z.format),ft=We.convert(z.type),Ue;if(z.isData3DTexture)I.setTexture3D(z,0),Ue=C.TEXTURE_3D;else if(z.isDataArrayTexture||z.isCompressedArrayTexture)I.setTexture2DArray(z,0),Ue=C.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,z.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,z.unpackAlignment);let Ft=C.getParameter(C.UNPACK_ROW_LENGTH),or=C.getParameter(C.UNPACK_IMAGE_HEIGHT),di=C.getParameter(C.UNPACK_SKIP_PIXELS),Pr=C.getParameter(C.UNPACK_SKIP_ROWS),Qt=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Mt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Mt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Le),C.pixelStorei(C.UNPACK_SKIP_ROWS,ze),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Fe),R.isDataTexture||R.isData3DTexture?C.texSubImage3D(Ue,F,Be,nt,vt,oe,be,Re,Tt,ft,Mt.data):z.isCompressedArrayTexture?C.compressedTexSubImage3D(Ue,F,Be,nt,vt,oe,be,Re,Tt,Mt.data):C.texSubImage3D(Ue,F,Be,nt,vt,oe,be,Re,Tt,ft,Mt),C.pixelStorei(C.UNPACK_ROW_LENGTH,Ft),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,or),C.pixelStorei(C.UNPACK_SKIP_PIXELS,di),C.pixelStorei(C.UNPACK_SKIP_ROWS,Pr),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Qt),F===0&&z.generateMipmaps&&C.generateMipmap(Ue),de.unbindTexture()},this.initRenderTarget=function(R){we.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),de.unbindTexture()},this.resetState=function(){P=0,S=0,E=null,de.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===rc?"display-p3":"srgb",t.unpackColorSpace=tt.workingColorSpace===Ss?"display-p3":"srgb"}},ss=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new me(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var os=class extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ct,this.environmentIntensity=1,this.environmentRotation=new Ct,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},yl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=tl,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,a=this.stride;n<a;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},zt=new w,ls=class r{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=vi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),n=rt(n,this.array),a=rt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[n+a])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Bn=class extends Bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xr,Mn=new w,jr=new w,qr=new w,Yr=new Y,bn=new Y,iu=new Ie,Ra=new w,Sn=new w,Aa=new w,_h=new Y,co=new Y,xh=new Y,cs=class extends pt{constructor(e=new Bn){if(super(),this.isSprite=!0,this.type="Sprite",Xr===void 0){Xr=new $e;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new yl(t,5);Xr.setIndex([0,1,2,0,2,3]),Xr.setAttribute("position",new ls(i,3,0,!1)),Xr.setAttribute("uv",new ls(i,2,3,!1))}this.geometry=Xr,this.material=e,this.center=new Y(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),jr.setFromMatrixScale(this.matrixWorld),iu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),qr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&jr.multiplyScalar(-qr.z);let i=this.material.rotation,n,a;i!==0&&(a=Math.cos(i),n=Math.sin(i));let s=this.center;Ca(Ra.set(-.5,-.5,0),qr,s,jr,n,a),Ca(Sn.set(.5,-.5,0),qr,s,jr,n,a),Ca(Aa.set(.5,.5,0),qr,s,jr,n,a),_h.set(0,0),co.set(1,0),xh.set(1,1);let o=e.ray.intersectTriangle(Ra,Sn,Aa,!1,Mn);if(o===null&&(Ca(Sn.set(-.5,.5,0),qr,s,jr,n,a),co.set(0,1),o=e.ray.intersectTriangle(Ra,Aa,Sn,!1,Mn),o===null))return;let l=e.ray.origin.distanceTo(Mn);l<e.near||l>e.far||t.push({distance:l,point:Mn.clone(),uv:Di.getInterpolation(Mn,Ra,Sn,Aa,_h,co,xh,new Y),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ca(r,e,t,i,n,a){Yr.subVectors(r,t).addScalar(.5).multiply(i),n!==void 0?(bn.x=a*Yr.x-n*Yr.y,bn.y=n*Yr.x+a*Yr.y):bn.copy(Yr),r.copy(e),r.x+=bn.x,r.y+=bn.y,r.applyMatrix4(iu)}var Ry=new w,Ay=new w;var Cy=new w,Py=new it,Iy=new it,Ly=new w,Uy=new Ie,Dy=new w,Ny=new Yt,Oy=new Ie,Hy=new cn;var _l=class extends kt{constructor(e=null,t=1,i=1,n,a,s,o,l,c=jt,h=jt,u,d){super(null,s,o,l,c,h,n,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},By=new Ie,Fy=new Ie;var hs=class extends _t{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zr=new Ie,Mh=new Ie,Pa=[],bh=new ti,Vg=new Ie,En=new De,wn=new Yt,ct=class extends De{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Vg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zr),bh.copy(e.boundingBox).applyMatrix4(Zr),this.boundingBox.union(bh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zr),wn.copy(e.boundingSphere).applyMatrix4(Zr),this.boundingSphere.union(wn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,a=i.length+1,s=e*a+1;for(let o=0;o<i.length;o++)i[o]=n[s+o]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(En.geometry=this.geometry,En.material=this.material,En.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wn.copy(this.boundingSphere),wn.applyMatrix4(i),e.ray.intersectsSphere(wn)!==!1))for(let a=0;a<n;a++){this.getMatrixAt(a,Zr),Mh.multiplyMatrices(i,Zr),En.matrixWorld=Mh,En.raycast(e,Pa);for(let s=0,o=Pa.length;s<o;s++){let l=Pa[s];l.instanceId=a,l.object=this,t.push(l)}Pa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new _l(new Float32Array(n*this.count),n,this.count,$l,bi));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=n*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var xl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i){let n=this.pool,a=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1,index:-1});let s=n[this.index];a.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t,s.index=i}reset(){this.list.length=0,this.index=0}},zy=new Ie,Gy=new Ie,ky=new Ie,Vy=new me(1,1,1),Wy=new Ie,Xy=new tr,jy=new ti,qy=new Yt,Yy=new w,Zy=new w,Ky=new w,Jy=new xl,Qy=new De;var $y=new w,e_=new w,t_=new Ie,i_=new cn,r_=new Yt,n_=new w,a_=new w;var s_=new w,o_=new w;var dn=class extends Bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sh=new Ie,Ml=new cn,Ia=new Yt,La=new w,Fn=class extends pt{constructor(e=new $e,t=new dn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ia.copy(i.boundingSphere),Ia.applyMatrix4(n),Ia.radius+=a,e.ray.intersectsSphere(Ia)===!1)return;Sh.copy(n).invert(),Ml.copy(e.ray).applyMatrix4(Sh);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let u=Math.max(0,s.start),d=Math.min(c.count,s.start+s.count);for(let p=u,g=d;p<g;p++){let y=c.getX(p);La.fromBufferAttribute(h,y),Eh(La,y,l,n,e,t,this)}}else{let u=Math.max(0,s.start),d=Math.min(h.count,s.start+s.count);for(let p=u,g=d;p<g;p++)La.fromBufferAttribute(h,p),Eh(La,p,l,n,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){let s=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}};function Eh(r,e,t,i,n,a,s){let o=Ml.distanceSqToPoint(r);if(o<t){let l=new w;Ml.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var Dt=class extends kt{constructor(e,t,i,n,a,s,o,l,c){super(e,t,i,n,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(n),t.push(a),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,a=i.length,s;t?s=t:s=e*i[a-1];let o=0,l=a-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-s,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===s)return n/(a-1);let h=i[n],u=i[n+1]-h,d=(s-h)/u;return(n+d)/(a-1)}getTangent(e,t){let i=e-1e-4,n=e+1e-4;i<0&&(i=0),n>1&&(n=1);let a=this.getPoint(i),s=this.getPoint(n),o=t||(a.isVector2?new Y:new w);return o.copy(s).sub(a).normalize(),o}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new w,n=[],a=[],s=[],o=new w,l=new Ie;for(let p=0;p<=e;p++){let g=p/e;n[p]=this.getTangentAt(g,new w)}a[0]=new w,s[0]=new w;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),a[0].crossVectors(n[0],o),s[0].crossVectors(n[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Rt(n[p-1].dot(n[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,g))}s[p].crossVectors(n[p],a[p])}if(t===!0){let p=Math.acos(Rt(a[0].dot(a[e]),-1,1));p/=e,n[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let g=1;g<=e;g++)a[g].applyMatrix4(l.makeRotationAxis(n[g],p*g)),s[g].crossVectors(n[g],a[g])}return{tangents:n,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},zn=class extends li{constructor(e=0,t=0,i=1,n=1,a=0,s=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Y){let i=t,n=Math.PI*2,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=n;for(;a>n;)a-=n;a<Number.EPSILON&&(s?a=0:a=n),this.aClockwise===!0&&!s&&(a===n?a=-n:a=a-n);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bl=class extends zn{constructor(e,t,i,n,a,s){super(e,t,i,i,n,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function sc(){let r=0,e=0,t=0,i=0;function n(a,s,o,l){r=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){n(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let d=(s-a)/c-(o-a)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+u)+(l-o)/u;d*=h,p*=h,n(s,o,d,p)},calc:function(a){let s=a*a,o=s*a;return r+e*a+t*s+i*o}}}var Ua=new w,ho=new sc,uo=new sc,po=new sc,Ei=class extends li{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new w){let i=t,n=this.points,a=n.length,s=(a-(this.closed?0:1))*e,o=Math.floor(s),l=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%a]:(Ua.subVectors(n[0],n[1]).add(n[0]),c=Ua);let u=n[o%a],d=n[(o+1)%a];if(this.closed||o+2<a?h=n[(o+2)%a]:(Ua.subVectors(n[a-1],n[a-2]).add(n[a-1]),h=Ua),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(h),p);y<1e-4&&(y=1),g<1e-4&&(g=y),f<1e-4&&(f=y),ho.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,y,f),uo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,y,f),po.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,y,f)}else this.curveType==="catmullrom"&&(ho.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),uo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),po.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(ho.calc(l),uo.calc(l),po.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new w().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wh(r,e,t,i,n){let a=(i-e)*.5,s=(n-t)*.5,o=r*r,l=r*o;return(2*t-2*i+a+s)*l+(-3*t+3*i-2*a-s)*o+a*r+t}function Wg(r,e){let t=1-r;return t*t*e}function Xg(r,e){return 2*(1-r)*r*e}function jg(r,e){return r*r*e}function Pn(r,e,t,i){return Wg(r,e)+Xg(r,t)+jg(r,i)}function qg(r,e){let t=1-r;return t*t*t*e}function Yg(r,e){let t=1-r;return 3*t*t*r*e}function Zg(r,e){return 3*(1-r)*r*r*e}function Kg(r,e){return r*r*r*e}function In(r,e,t,i,n){return qg(r,e)+Yg(r,t)+Zg(r,i)+Kg(r,n)}var us=class extends li{constructor(e=new Y,t=new Y,i=new Y,n=new Y){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new Y){let i=t,n=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(In(e,n.x,a.x,s.x,o.x),In(e,n.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sl=class extends li{constructor(e=new w,t=new w,i=new w,n=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new w){let i=t,n=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(In(e,n.x,a.x,s.x,o.x),In(e,n.y,a.y,s.y,o.y),In(e,n.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ds=class extends li{constructor(e=new Y,t=new Y){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Y){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends li{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ps=class extends li{constructor(e=new Y,t=new Y,i=new Y){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Y){let i=t,n=this.v0,a=this.v1,s=this.v2;return i.set(Pn(e,n.x,a.x,s.x),Pn(e,n.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fs=class extends li{constructor(e=new w,t=new w,i=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new w){let i=t,n=this.v0,a=this.v1,s=this.v2;return i.set(Pn(e,n.x,a.x,s.x),Pn(e,n.y,a.y,s.y),Pn(e,n.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ms=class extends li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Y){let i=t,n=this.points,a=(n.length-1)*e,s=Math.floor(a),o=a-s,l=n[s===0?s:s-1],c=n[s],h=n[s>n.length-2?n.length-1:s+1],u=n[s>n.length-3?n.length-1:s+2];return i.set(wh(o,l.x,c.x,h.x,u.x),wh(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new Y().fromArray(n))}return this}},gs=Object.freeze({__proto__:null,ArcCurve:bl,CatmullRomCurve3:Ei,CubicBezierCurve:us,CubicBezierCurve3:Sl,EllipseCurve:zn,LineCurve:ds,LineCurve3:El,QuadraticBezierCurve:ps,QuadraticBezierCurve3:fs,SplineCurve:ms}),wl=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gs[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),a=0;for(;a<n.length;){if(n[a]>=i){let s=n[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,a=this.curves;n<a.length;n++){let s=a[n],o=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new gs[n.type]().fromJSON(n))}return this}},Gn=class extends wl{constructor(e){super(),this.type="Path",this.currentPoint=new Y,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ds(this.currentPoint.clone(),new Y(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let a=new ps(this.currentPoint.clone(),new Y(e,t),new Y(i,n));return this.curves.push(a),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,a,s){let o=new us(this.currentPoint.clone(),new Y(e,t),new Y(i,n),new Y(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ms(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,a,s),this}absarc(e,t,i,n,a,s){return this.absellipse(e,t,i,i,n,a,s),this}ellipse(e,t,i,n,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,a,s,o,l),this}absellipse(e,t,i,n,a,s,o,l){let c=new zn(e,t,i,n,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ci=class r extends $e{constructor(e=[new Y(0,-.5),new Y(.5,0),new Y(0,.5)],t=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=Rt(n,0,Math.PI*2);let a=[],s=[],o=[],l=[],c=[],h=1/t,u=new w,d=new Y,p=new w,g=new w,y=new w,f=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:f=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,p.x=m*1,p.y=-f,p.z=m*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:f=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,p.x=m*1,p.y=-f,p.z=m*0,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(g)}for(let x=0;x<=t;x++){let v=i+x*h*n,M=Math.sin(v),P=Math.cos(v);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*M,u.y=e[S].y,u.z=e[S].x*P,s.push(u.x,u.y,u.z),d.x=x/t,d.y=S/(e.length-1),o.push(d.x,d.y);let E=l[3*S+0]*M,A=l[3*S+1],U=l[3*S+0]*P;c.push(E,A,U)}}for(let x=0;x<t;x++)for(let v=0;v<e.length-1;v++){let M=v+x*e.length,P=M,S=M+e.length,E=M+e.length+1,A=M+1;a.push(P,S,A),a.push(E,A,S)}this.setIndex(a),this.setAttribute("position",new He(s,3)),this.setAttribute("uv",new He(o,2)),this.setAttribute("normal",new He(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},kn=class r extends ci{constructor(e=1,t=1,i=4,n=8){let a=new Gn;a.absarc(0,-t/2,e,Math.PI*1.5,0),a.absarc(0,t/2,e,0,Math.PI*.5),super(a.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Tl=class r extends $e{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new w,h=new Y;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*n;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new He(s,3)),this.setAttribute("normal",new He(o,3)),this.setAttribute("uv",new He(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ve=class r extends $e{constructor(e=1,t=1,i=1,n=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),a=Math.floor(a);let h=[],u=[],d=[],p=[],g=0,y=[],f=i/2,m=0;x(),s===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(d,3)),this.setAttribute("uv",new He(p,2));function x(){let M=new w,P=new w,S=0,E=(t-e)/i;for(let A=0;A<=a;A++){let U=[],_=A/a,b=_*(t-e)+e;for(let L=0;L<=n;L++){let D=L/n,N=D*l+o,H=Math.sin(N),B=Math.cos(N);P.x=b*H,P.y=-_*i+f,P.z=b*B,u.push(P.x,P.y,P.z),M.set(H,E,B).normalize(),d.push(M.x,M.y,M.z),p.push(D,1-_),U.push(g++)}y.push(U)}for(let A=0;A<n;A++)for(let U=0;U<a;U++){let _=y[U][A],b=y[U+1][A],L=y[U+1][A+1],D=y[U][A+1];e>0&&(h.push(_,b,D),S+=3),t>0&&(h.push(b,L,D),S+=3)}c.addGroup(m,S,0),m+=S}function v(M){let P=g,S=new Y,E=new w,A=0,U=M===!0?e:t,_=M===!0?1:-1;for(let L=1;L<=n;L++)u.push(0,f*_,0),d.push(0,_,0),p.push(.5,.5),g++;let b=g;for(let L=0;L<=n;L++){let D=L/n*l+o,N=Math.cos(D),H=Math.sin(D);E.x=U*H,E.y=f*_,E.z=U*N,u.push(E.x,E.y,E.z),d.push(0,_,0),S.x=N*.5+.5,S.y=H*.5*_+.5,p.push(S.x,S.y),g++}for(let L=0;L<n;L++){let D=P+L,N=b+L;M===!0?h.push(N,N+1,D):h.push(N+1,N,D),A+=3}c.addGroup(m,A,M===!0?1:2),m+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Rl=class r extends Ve{constructor(e=1,t=1,i=32,n=1,a=!1,s=0,o=Math.PI*2){super(0,e,t,i,n,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sr=class r extends $e{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let a=[],s=[];o(n),c(i),h(),this.setAttribute("position",new He(a,3)),this.setAttribute("normal",new He(a.slice(),3)),this.setAttribute("uv",new He(s,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let v=new w,M=new w,P=new w;for(let S=0;S<t.length;S+=3)p(t[S+0],v),p(t[S+1],M),p(t[S+2],P),l(v,M,P,x)}function l(x,v,M,P){let S=P+1,E=[];for(let A=0;A<=S;A++){E[A]=[];let U=x.clone().lerp(M,A/S),_=v.clone().lerp(M,A/S),b=S-A;for(let L=0;L<=b;L++)L===0&&A===S?E[A][L]=U:E[A][L]=U.clone().lerp(_,L/b)}for(let A=0;A<S;A++)for(let U=0;U<2*(S-A)-1;U++){let _=Math.floor(U/2);U%2===0?(d(E[A][_+1]),d(E[A+1][_]),d(E[A][_])):(d(E[A][_+1]),d(E[A+1][_+1]),d(E[A+1][_]))}}function c(x){let v=new w;for(let M=0;M<a.length;M+=3)v.x=a[M+0],v.y=a[M+1],v.z=a[M+2],v.normalize().multiplyScalar(x),a[M+0]=v.x,a[M+1]=v.y,a[M+2]=v.z}function h(){let x=new w;for(let v=0;v<a.length;v+=3){x.x=a[v+0],x.y=a[v+1],x.z=a[v+2];let M=f(x)/2/Math.PI+.5,P=m(x)/Math.PI+.5;s.push(M,1-P)}g(),u()}function u(){for(let x=0;x<s.length;x+=6){let v=s[x+0],M=s[x+2],P=s[x+4],S=Math.max(v,M,P),E=Math.min(v,M,P);S>.9&&E<.1&&(v<.2&&(s[x+0]+=1),M<.2&&(s[x+2]+=1),P<.2&&(s[x+4]+=1))}}function d(x){a.push(x.x,x.y,x.z)}function p(x,v){let M=x*3;v.x=e[M+0],v.y=e[M+1],v.z=e[M+2]}function g(){let x=new w,v=new w,M=new w,P=new w,S=new Y,E=new Y,A=new Y;for(let U=0,_=0;U<a.length;U+=9,_+=6){x.set(a[U+0],a[U+1],a[U+2]),v.set(a[U+3],a[U+4],a[U+5]),M.set(a[U+6],a[U+7],a[U+8]),S.set(s[_+0],s[_+1]),E.set(s[_+2],s[_+3]),A.set(s[_+4],s[_+5]),P.copy(x).add(v).add(M).divideScalar(3);let b=f(P);y(S,_+0,x,b),y(E,_+2,v,b),y(A,_+4,M,b)}}function y(x,v,M,P){P<0&&x.x===1&&(s[v]=x.x-1),M.x===0&&M.z===0&&(s[v]=P/2/Math.PI+.5)}function f(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Al=class r extends Sr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,s,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Da=new w,Na=new w,fo=new w,Oa=new Di,Cl=class extends $e{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),n=Math.cos(en*t),a=e.getIndex(),s=e.getAttribute("position"),o=a?a.count:s.count,l=[0,0,0],c=["a","b","c"],h=new Array(3),u={},d=[];for(let p=0;p<o;p+=3){a?(l[0]=a.getX(p),l[1]=a.getX(p+1),l[2]=a.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);let{a:g,b:y,c:f}=Oa;if(g.fromBufferAttribute(s,l[0]),y.fromBufferAttribute(s,l[1]),f.fromBufferAttribute(s,l[2]),Oa.getNormal(fo),h[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,h[1]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,h[2]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let m=0;m<3;m++){let x=(m+1)%3,v=h[m],M=h[x],P=Oa[c[m]],S=Oa[c[x]],E=`${v}_${M}`,A=`${M}_${v}`;A in u&&u[A]?(fo.dot(u[A].normal)<=n&&(d.push(P.x,P.y,P.z),d.push(S.x,S.y,S.z)),u[A]=null):E in u||(u[E]={index0:l[m],index1:l[x],normal:fo.clone()})}}for(let p in u)if(u[p]){let{index0:g,index1:y}=u[p];Da.fromBufferAttribute(s,g),Na.fromBufferAttribute(s,y),d.push(Da.x,Da.y,Da.z),d.push(Na.x,Na.y,Na.z)}this.setAttribute("position",new He(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Kt=class extends Gn{constructor(e){super(e),this.uuid=Si(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new Gn().fromJSON(n))}return this}},Jg={triangulate:function(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,a=ru(r,0,n,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,u,d,p;if(i&&(a=iv(r,e,a,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let g=t;g<n;g+=t)u=r[g],d=r[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Vn(a,s,t,o,l,p,0),s}};function ru(r,e,t,i,n){let a,s;if(n===pv(r,e,t,i)>0)for(a=e;a<t;a+=i)s=Th(a,r[a],r[a+1],s);else for(a=t-i;a>=e;a-=i)s=Th(a,r[a],r[a+1],s);return s&&ws(s,s.next)&&(Xn(s),s=s.next),s}function Er(r,e){if(!r)return r;e||(e=r);let t=r,i;do if(i=!1,!t.steiner&&(ws(t,t.next)||yt(t.prev,t,t.next)===0)){if(Xn(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Vn(r,e,t,i,n,a,s){if(!r)return;!s&&a&&ov(r,i,n,a);let o=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,a?$g(r,i,n,a):Qg(r)){e.push(l.i/t|0),e.push(r.i/t|0),e.push(c.i/t|0),Xn(r),r=c.next,o=c.next;continue}if(r=c,r===o){s?s===1?(r=ev(Er(r),e,t),Vn(r,e,t,i,n,a,2)):s===2&&tv(r,e,t,i,n,a):Vn(Er(r),e,t,i,n,a,1);break}}}function Qg(r){let e=r.prev,t=r,i=r.next;if(yt(e,t,i)>=0)return!1;let n=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,h=n<a?n<s?n:s:a<s?a:s,u=o<l?o<c?o:c:l<c?l:c,d=n>a?n>s?n:s:a>s?a:s,p=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Jr(n,o,a,l,s,c,g.x,g.y)&&yt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function $g(r,e,t,i){let n=r.prev,a=r,s=r.next;if(yt(n,a,s)>=0)return!1;let o=n.x,l=a.x,c=s.x,h=n.y,u=a.y,d=s.y,p=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,y=o>l?o>c?o:c:l>c?l:c,f=h>u?h>d?h:d:u>d?u:d,m=Pl(p,g,e,t,i),x=Pl(y,f,e,t,i),v=r.prevZ,M=r.nextZ;for(;v&&v.z>=m&&M&&M.z<=x;){if(v.x>=p&&v.x<=y&&v.y>=g&&v.y<=f&&v!==n&&v!==s&&Jr(o,h,l,u,c,d,v.x,v.y)&&yt(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=p&&M.x<=y&&M.y>=g&&M.y<=f&&M!==n&&M!==s&&Jr(o,h,l,u,c,d,M.x,M.y)&&yt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=m;){if(v.x>=p&&v.x<=y&&v.y>=g&&v.y<=f&&v!==n&&v!==s&&Jr(o,h,l,u,c,d,v.x,v.y)&&yt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=x;){if(M.x>=p&&M.x<=y&&M.y>=g&&M.y<=f&&M!==n&&M!==s&&Jr(o,h,l,u,c,d,M.x,M.y)&&yt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ev(r,e,t){let i=r;do{let n=i.prev,a=i.next.next;!ws(n,a)&&nu(n,i,i.next,a)&&Wn(n,a)&&Wn(a,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),Xn(i),Xn(i.next),i=r=a),i=i.next}while(i!==r);return Er(i)}function tv(r,e,t,i,n,a){let s=r;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&hv(s,o)){let l=au(s,o);s=Er(s,s.next),l=Er(l,l.next),Vn(s,e,t,i,n,a,0),Vn(l,e,t,i,n,a,0);return}o=o.next}s=s.next}while(s!==r)}function iv(r,e,t,i){let n=[],a,s,o,l,c;for(a=0,s=e.length;a<s;a++)o=e[a]*i,l=a<s-1?e[a+1]*i:r.length,c=ru(r,o,l,i,!1),c===c.next&&(c.steiner=!0),n.push(cv(c));for(n.sort(rv),a=0;a<n.length;a++)t=nv(n[a],t);return t}function rv(r,e){return r.x-e.x}function nv(r,e){let t=av(r,e);if(!t)return e;let i=au(t,r);return Er(i,i.next),Er(t,t.next)}function av(r,e){let t=e,i=-1/0,n,a=r.x,s=r.y;do{if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=a&&d>i&&(i=d,n=t.x<t.next.x?t:t.next,d===a))return n}t=t.next}while(t!==e);if(!n)return null;let o=n,l=n.x,c=n.y,h=1/0,u;t=n;do a>=t.x&&t.x>=l&&a!==t.x&&Jr(s<c?a:i,s,l,c,s<c?i:a,s,t.x,t.y)&&(u=Math.abs(s-t.y)/(a-t.x),Wn(t,r)&&(u<h||u===h&&(t.x>n.x||t.x===n.x&&sv(n,t)))&&(n=t,h=u)),t=t.next;while(t!==o);return n}function sv(r,e){return yt(r.prev,r,e.prev)<0&&yt(e.next,r,r.next)<0}function ov(r,e,t,i){let n=r;do n.z===0&&(n.z=Pl(n.x,n.y,e,t,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,lv(n)}function lv(r){let e,t,i,n,a,s,o,l,c=1;do{for(t=r,r=null,a=null,s=0;t;){for(s++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(n=t,t=t.nextZ,o--):(n=i,i=i.nextZ,l--),a?a.nextZ=n:r=n,n.prevZ=a,a=n;t=i}a.nextZ=null,c*=2}while(s>1);return r}function Pl(r,e,t,i,n){return r=(r-t)*n|0,e=(e-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function cv(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Jr(r,e,t,i,n,a,s,o){return(n-s)*(e-o)>=(r-s)*(a-o)&&(r-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(n-s)*(i-o)}function hv(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!uv(r,e)&&(Wn(r,e)&&Wn(e,r)&&dv(r,e)&&(yt(r.prev,r,e.prev)||yt(r,e.prev,e))||ws(r,e)&&yt(r.prev,r,r.next)>0&&yt(e.prev,e,e.next)>0)}function yt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function ws(r,e){return r.x===e.x&&r.y===e.y}function nu(r,e,t,i){let n=Ba(yt(r,e,t)),a=Ba(yt(r,e,i)),s=Ba(yt(t,i,r)),o=Ba(yt(t,i,e));return!!(n!==a&&s!==o||n===0&&Ha(r,t,e)||a===0&&Ha(r,i,e)||s===0&&Ha(t,r,i)||o===0&&Ha(t,e,i))}function Ha(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Ba(r){return r>0?1:r<0?-1:0}function uv(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&nu(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Wn(r,e){return yt(r.prev,r,r.next)<0?yt(r,e,r.next)>=0&&yt(r,r.prev,e)>=0:yt(r,e,r.prev)<0||yt(r,r.next,e)<0}function dv(r,e){let t=r,i=!1,n=(r.x+e.x)/2,a=(r.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&n<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==r);return i}function au(r,e){let t=new Il(r.i,r.x,r.y),i=new Il(e.i,e.x,e.y),n=r.next,a=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Th(r,e,t,i){let n=new Il(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Xn(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Il(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function pv(r,e,t,i){let n=0;for(let a=e,s=t-i;a<t;a+=i)n+=(r[s]-r[a])*(r[a+1]+r[s+1]),s=a;return n}var Qi=class r{static area(e){let t=e.length,i=0;for(let n=t-1,a=0;a<t;n=a++)i+=e[n].x*e[a].y-e[a].x*e[n].y;return i*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],a=[];Rh(e),Ah(i,e);let s=e.length;t.forEach(Rh);for(let l=0;l<t.length;l++)n.push(s),s+=t[l].length,Ah(i,t[l]);let o=Jg.triangulate(i,n);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function Rh(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Ah(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var ri=class r extends $e{constructor(e=new Kt([new Y(.5,.5),new Y(-.5,.5),new Y(-.5,-.5),new Y(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];s(c)}this.setAttribute("position",new He(n,3)),this.setAttribute("uv",new He(a,2)),this.computeVertexNormals();function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:fv,v,M=!1,P,S,E,A;m&&(v=m.getSpacedPoints(h),M=!0,d=!1,P=m.computeFrenetFrames(h,!1),S=new w,E=new w,A=new w),d||(f=0,p=0,g=0,y=0);let U=o.extractPoints(c),_=U.shape,b=U.holes;if(!Qi.isClockWise(_)){_=_.reverse();for(let J=0,$=b.length;J<$;J++){let C=b[J];Qi.isClockWise(C)&&(b[J]=C.reverse())}}let L=Qi.triangulateShape(_,b),D=_;for(let J=0,$=b.length;J<$;J++){let C=b[J];_=_.concat(C)}function N(J,$,C){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector($,C)}let H=_.length,B=L.length;function K(J,$,C){let pe,ae,xe,de=J.x-$.x,Oe=J.y-$.y,we=C.x-J.x,I=C.y-J.y,T=de*de+Oe*Oe,k=de*I-Oe*we;if(Math.abs(k)>Number.EPSILON){let Q=Math.sqrt(T),se=Math.sqrt(we*we+I*I),ee=$.x-Oe/Q,Pe=$.y+de/Q,ge=C.x-I/se,Se=C.y+we/se,Ke=((ge-ee)*I-(Se-Pe)*we)/(de*I-Oe*we);pe=ee+de*Ke-J.x,ae=Pe+Oe*Ke-J.y;let le=pe*pe+ae*ae;if(le<=2)return new Y(pe,ae);xe=Math.sqrt(le/2)}else{let Q=!1;de>Number.EPSILON?we>Number.EPSILON&&(Q=!0):de<-Number.EPSILON?we<-Number.EPSILON&&(Q=!0):Math.sign(Oe)===Math.sign(I)&&(Q=!0),Q?(pe=-Oe,ae=de,xe=Math.sqrt(T)):(pe=de,ae=Oe,xe=Math.sqrt(T/2))}return new Y(pe/xe,ae/xe)}let V=[];for(let J=0,$=D.length,C=$-1,pe=J+1;J<$;J++,C++,pe++)C===$&&(C=0),pe===$&&(pe=0),V[J]=K(D[J],D[C],D[pe]);let re=[],ce,ye=V.concat();for(let J=0,$=b.length;J<$;J++){let C=b[J];ce=[];for(let pe=0,ae=C.length,xe=ae-1,de=pe+1;pe<ae;pe++,xe++,de++)xe===ae&&(xe=0),de===ae&&(de=0),ce[pe]=K(C[pe],C[xe],C[de]);re.push(ce),ye=ye.concat(ce)}for(let J=0;J<f;J++){let $=J/f,C=p*Math.cos($*Math.PI/2),pe=g*Math.sin($*Math.PI/2)+y;for(let ae=0,xe=D.length;ae<xe;ae++){let de=N(D[ae],V[ae],pe);te(de.x,de.y,-C)}for(let ae=0,xe=b.length;ae<xe;ae++){let de=b[ae];ce=re[ae];for(let Oe=0,we=de.length;Oe<we;Oe++){let I=N(de[Oe],ce[Oe],pe);te(I.x,I.y,-C)}}}let Ne=g+y;for(let J=0;J<H;J++){let $=d?N(_[J],ye[J],Ne):_[J];M?(E.copy(P.normals[0]).multiplyScalar($.x),S.copy(P.binormals[0]).multiplyScalar($.y),A.copy(v[0]).add(E).add(S),te(A.x,A.y,A.z)):te($.x,$.y,0)}for(let J=1;J<=h;J++)for(let $=0;$<H;$++){let C=d?N(_[$],ye[$],Ne):_[$];M?(E.copy(P.normals[J]).multiplyScalar(C.x),S.copy(P.binormals[J]).multiplyScalar(C.y),A.copy(v[J]).add(E).add(S),te(A.x,A.y,A.z)):te(C.x,C.y,u/h*J)}for(let J=f-1;J>=0;J--){let $=J/f,C=p*Math.cos($*Math.PI/2),pe=g*Math.sin($*Math.PI/2)+y;for(let ae=0,xe=D.length;ae<xe;ae++){let de=N(D[ae],V[ae],pe);te(de.x,de.y,u+C)}for(let ae=0,xe=b.length;ae<xe;ae++){let de=b[ae];ce=re[ae];for(let Oe=0,we=de.length;Oe<we;Oe++){let I=N(de[Oe],ce[Oe],pe);M?te(I.x,I.y+v[h-1].y,v[h-1].x+C):te(I.x,I.y,u+C)}}}ue(),G();function ue(){let J=n.length/3;if(d){let $=0,C=H*$;for(let pe=0;pe<B;pe++){let ae=L[pe];he(ae[2]+C,ae[1]+C,ae[0]+C)}$=h+f*2,C=H*$;for(let pe=0;pe<B;pe++){let ae=L[pe];he(ae[0]+C,ae[1]+C,ae[2]+C)}}else{for(let $=0;$<B;$++){let C=L[$];he(C[2],C[1],C[0])}for(let $=0;$<B;$++){let C=L[$];he(C[0]+H*h,C[1]+H*h,C[2]+H*h)}}i.addGroup(J,n.length/3-J,0)}function G(){let J=n.length/3,$=0;q(D,$),$+=D.length;for(let C=0,pe=b.length;C<pe;C++){let ae=b[C];q(ae,$),$+=ae.length}i.addGroup(J,n.length/3-J,1)}function q(J,$){let C=J.length;for(;--C>=0;){let pe=C,ae=C-1;ae<0&&(ae=J.length-1);for(let xe=0,de=h+f*2;xe<de;xe++){let Oe=H*xe,we=H*(xe+1),I=$+pe+Oe,T=$+ae+Oe,k=$+ae+we,Q=$+pe+we;Te(I,T,k,Q)}}}function te(J,$,C){l.push(J),l.push($),l.push(C)}function he(J,$,C){j(J),j($),j(C);let pe=n.length/3,ae=x.generateTopUV(i,n,pe-3,pe-2,pe-1);ne(ae[0]),ne(ae[1]),ne(ae[2])}function Te(J,$,C,pe){j(J),j($),j(pe),j($),j(C),j(pe);let ae=n.length/3,xe=x.generateSideWallUV(i,n,ae-6,ae-3,ae-2,ae-1);ne(xe[0]),ne(xe[1]),ne(xe[3]),ne(xe[1]),ne(xe[2]),ne(xe[3])}function j(J){n.push(l[J*3+0]),n.push(l[J*3+1]),n.push(l[J*3+2])}function ne(J){a.push(J.x),a.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return mv(t,i,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new gs[n.type]().fromJSON(n)),new r(i,e.options)}},fv={generateTopUV:function(r,e,t,i,n){let a=e[t*3],s=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[n*3],h=e[n*3+1];return[new Y(a,s),new Y(o,l),new Y(c,h)]},generateSideWallUV:function(r,e,t,i,n,a){let s=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[n*3],p=e[n*3+1],g=e[n*3+2],y=e[a*3],f=e[a*3+1],m=e[a*3+2];return Math.abs(o-h)<Math.abs(s-c)?[new Y(s,1-l),new Y(c,1-u),new Y(d,1-g),new Y(y,1-m)]:[new Y(o,1-l),new Y(h,1-u),new Y(p,1-g),new Y(f,1-m)]}};function mv(r,e,t){if(t.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){let a=r[i];t.shapes.push(a.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var hi=class r extends Sr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},jn=class r extends Sr{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},qn=class r extends $e{constructor(e=.5,t=1,i=32,n=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:a,thetaLength:s},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/n,p=new w,g=new Y;for(let y=0;y<=n;y++){for(let f=0;f<=i;f++){let m=a+f/i*s;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let y=0;y<n;y++){let f=y*(i+1);for(let m=0;m<i;m++){let x=m+f,v=x,M=x+i+1,P=x+i+2,S=x+1;o.push(v,M,S),o.push(M,P,S)}}this.setIndex(o),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ll=class r extends $e{constructor(e=new Kt([new Y(0,.5),new Y(-.5,-.5),new Y(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new He(n,3)),this.setAttribute("normal",new He(a,3)),this.setAttribute("uv",new He(s,2));function c(h){let u=n.length/3,d=h.extractPoints(t),p=d.shape,g=d.holes;Qi.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,m=g.length;f<m;f++){let x=g[f];Qi.isClockWise(x)===!0&&(g[f]=x.reverse())}let y=Qi.triangulateShape(p,g);for(let f=0,m=g.length;f<m;f++){let x=g[f];p=p.concat(x)}for(let f=0,m=p.length;f<m;f++){let x=p[f];n.push(x.x,x.y,0),a.push(0,0,1),s.push(x.x,x.y)}for(let f=0,m=y.length;f<m;f++){let x=y[f],v=x[0]+u,M=x[1]+u,P=x[2]+u;i.push(v,M,P),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return gv(t,e)}static fromJSON(e,t){let i=[];for(let n=0,a=e.shapes.length;n<a;n++){let s=t[e.shapes[n]];i.push(s)}return new r(i,e.curveSegments)}};function gv(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,i=r.length;t<i;t++){let n=r[t];e.shapes.push(n.uuid)}else e.shapes.push(r.uuid);return e}var st=class r extends $e{constructor(e=1,t=32,i=16,n=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new w,d=new w,p=[],g=[],y=[],f=[];for(let m=0;m<=i;m++){let x=[],v=m/i,M=0;m===0&&s===0?M=.5/t:m===i&&l===Math.PI&&(M=-.5/t);for(let P=0;P<=t;P++){let S=P/t;u.x=-e*Math.cos(n+S*a)*Math.sin(s+v*o),u.y=e*Math.cos(s+v*o),u.z=e*Math.sin(n+S*a)*Math.sin(s+v*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),f.push(S+M,1-v),x.push(c++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<t;x++){let v=h[m][x+1],M=h[m][x],P=h[m+1][x],S=h[m+1][x+1];(m!==0||s>0)&&p.push(v,M,S),(m!==i-1||l<Math.PI)&&p.push(M,P,S)}this.setIndex(p),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(y,3)),this.setAttribute("uv",new He(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ul=class r extends Sr{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],n=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,n,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ze=class r extends $e{constructor(e=1,t=.4,i=12,n=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:a},i=Math.floor(i),n=Math.floor(n);let s=[],o=[],l=[],c=[],h=new w,u=new w,d=new w;for(let p=0;p<=i;p++)for(let g=0;g<=n;g++){let y=g/n*a,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(y),u.y=(e+t*Math.cos(f))*Math.sin(y),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/n),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=n;g++){let y=(n+1)*p+g-1,f=(n+1)*(p-1)+g-1,m=(n+1)*(p-1)+g,x=(n+1)*p+g;s.push(y,f,x),s.push(f,m,x)}this.setIndex(s),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(l,3)),this.setAttribute("uv",new He(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Dl=class r extends $e{constructor(e=1,t=.4,i=64,n=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:a,q:s},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],h=[],u=new w,d=new w,p=new w,g=new w,y=new w,f=new w,m=new w;for(let v=0;v<=i;++v){let M=v/i*a*Math.PI*2;x(M,a,s,e,p),x(M+.01,a,s,e,g),f.subVectors(g,p),m.addVectors(g,p),y.crossVectors(f,m),m.crossVectors(y,f),y.normalize(),m.normalize();for(let P=0;P<=n;++P){let S=P/n*Math.PI*2,E=-t*Math.cos(S),A=t*Math.sin(S);u.x=p.x+(E*m.x+A*y.x),u.y=p.y+(E*m.y+A*y.y),u.z=p.z+(E*m.z+A*y.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(v/i),h.push(P/n)}}for(let v=1;v<=i;v++)for(let M=1;M<=n;M++){let P=(n+1)*(v-1)+(M-1),S=(n+1)*v+(M-1),E=(n+1)*v+M,A=(n+1)*(v-1)+M;o.push(P,S,A),o.push(S,E,A)}this.setIndex(o),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(h,2));function x(v,M,P,S,E){let A=Math.cos(v),U=Math.sin(v),_=P/M*v,b=Math.cos(_);E.x=S*(2+b)*.5*A,E.y=S*(2+b)*U*.5,E.z=S*Math.sin(_)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ir=class r extends $e{constructor(e=new fs(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,i=1,n=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new w,l=new w,c=new Y,h=new w,u=[],d=[],p=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(d,3)),this.setAttribute("uv",new He(p,2));function y(){for(let v=0;v<t;v++)f(v);f(a===!1?t:0),x(),m()}function f(v){h=e.getPointAt(v/t,h);let M=s.normals[v],P=s.binormals[v];for(let S=0;S<=n;S++){let E=S/n*Math.PI*2,A=Math.sin(E),U=-Math.cos(E);l.x=U*M.x+A*P.x,l.y=U*M.y+A*P.y,l.z=U*M.z+A*P.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let v=1;v<=t;v++)for(let M=1;M<=n;M++){let P=(n+1)*(v-1)+(M-1),S=(n+1)*v+(M-1),E=(n+1)*v+M,A=(n+1)*(v-1)+M;g.push(P,S,A),g.push(S,E,A)}}function x(){for(let v=0;v<=t;v++)for(let M=0;M<=n;M++)c.x=v/t,c.y=M/n,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new gs[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Nl=class extends $e{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new w,a=new w;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,p=u.count;for(let g=d,y=d+p;g<y;g+=3)for(let f=0;f<3;f++){let m=o.getX(g+f),x=o.getX(g+(f+1)%3);n.fromBufferAttribute(s,m),a.fromBufferAttribute(s,x),Ch(n,a,i)===!0&&(t.push(n.x,n.y,n.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;n.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),Ch(n,a,i)===!0&&(t.push(n.x,n.y,n.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new He(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Ch(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)===!0||t.has(n)===!0?!1:(t.add(i),t.add(n),!0)}var l_=Object.freeze({__proto__:null,BoxGeometry:Ce,CapsuleGeometry:kn,CircleGeometry:Tl,ConeGeometry:Rl,CylinderGeometry:Ve,DodecahedronGeometry:Al,EdgesGeometry:Cl,ExtrudeGeometry:ri,IcosahedronGeometry:hi,LatheGeometry:ci,OctahedronGeometry:jn,PlaneGeometry:Hn,PolyhedronGeometry:Sr,RingGeometry:qn,ShapeGeometry:Ll,SphereGeometry:st,TetrahedronGeometry:Ul,TorusGeometry:Ze,TorusKnotGeometry:Dl,TubeGeometry:ir,WireframeGeometry:Nl});var et=class extends Bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new Y(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ct,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ni=class extends et{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Y(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Fa(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function vv(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var pn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],a=t[i-1];i:{e:{let s;t:{r:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=n,n=t[++i],e<n)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break i}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(n=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,n)}return this.interpolate_(i,a,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,a=e*n;for(let s=0;s!==n;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ol=class extends pn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rc,endingEnd:Rc}}intervalChanged_(e,t,i){let n=this.parameterPositions,a=e-2,s=e+1,o=n[a],l=n[s];if(o===void 0)switch(this.getSettings_().endingStart){case Ac:a=e,o=2*t-i;break;case Cc:a=n.length-2,o=t+n[a]-n[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ac:s=e,l=2*i-t;break;case Cc:s=1,l=i+n[1]-n[0];break;default:s=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,n){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(n-t),y=g*g,f=y*g,m=-d*f+2*d*y-d*g,x=(1+d)*f+(-1.5-2*d)*y+(-.5+d)*g+1,v=(-1-p)*f+(1.5+p)*y+.5*g,M=p*f-p*y;for(let P=0;P!==o;++P)a[P]=m*s[h+P]+x*s[c+P]+v*s[l+P]+M*s[u+P];return a}},Hl=class extends pn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)a[d]=s[c+d]*u+s[l+d]*h;return a}},Bl=class extends pn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},_i=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fa(t,this.TimeBufferType),this.values=Fa(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Fa(e.times,Array),values:Fa(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ol(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ja:t=this.InterpolantFactoryMethodDiscrete;break;case el:t=this.InterpolantFactoryMethodLinear;break;case Ns:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ja;case this.InterpolantFactoryMethodLinear:return el;case this.InterpolantFactoryMethodSmooth:return Ns}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,a=0,s=n-1;for(;a!==n&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==n){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(n!==void 0&&vv(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ns,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(n)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let g=0;g!==i;++g){let y=t[u+g];if(y!==t[d+g]||y!==t[p+g]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let u=o*i,d=s*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};_i.prototype.TimeBufferType=Float32Array,_i.prototype.ValueBufferType=Float32Array,_i.prototype.DefaultInterpolation=el;var vr=class extends _i{constructor(e,t,i){super(e,t,i)}};vr.prototype.ValueTypeName="bool",vr.prototype.ValueBufferType=Array,vr.prototype.DefaultInterpolation=ja,vr.prototype.InterpolantFactoryMethodLinear=void 0,vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends _i{};Fl.prototype.ValueTypeName="color";var zl=class extends _i{};zl.prototype.ValueTypeName="number";var Gl=class extends pn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)qe.slerpFlat(a,0,s,c-o,s,c,l);return a}},vs=class extends _i{InterpolantFactoryMethodLinear(e){return new Gl(this.times,this.values,this.getValueSize(),e)}};vs.prototype.ValueTypeName="quaternion",vs.prototype.InterpolantFactoryMethodSmooth=void 0;var yr=class extends _i{constructor(e,t,i){super(e,t,i)}};yr.prototype.ValueTypeName="string",yr.prototype.ValueBufferType=Array,yr.prototype.DefaultInterpolation=ja,yr.prototype.InterpolantFactoryMethodLinear=void 0,yr.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends _i{};kl.prototype.ValueTypeName="vector";var Ph={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Vl=class{constructor(e,t,i){let n=this,a=!1,s=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,a===!1&&n.onStart!==void 0&&n.onStart(h,s,o),a=!0},this.itemEnd=function(h){s++,n.onProgress!==void 0&&n.onProgress(h,s,o),s===o&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},yv=new Vl,Yn=class{constructor(e){this.manager=e!==void 0?e:yv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,a){i.load(e,n,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Yn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wl=class extends Yn{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Ph.get(e);if(s!==void 0)return a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0),s;let o=Nn("img");function l(){h(),Ph.add(e,this),t&&t(this),a.manager.itemEnd(e)}function c(u){h(),n&&n(u),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}};var ys=class extends Yn{constructor(e){super(e)}load(e,t,i,n){let a=new kt,s=new Wl(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,n),a}},Zn=class extends pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},_s=class extends Zn{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},mo=new Ie,Ih=new w,Lh=new w,xs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Y(512,512),this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tr,this._frameExtents=new Y(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Ih.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ih),Lh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lh),t.updateMatrixWorld(),mo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(mo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Uh=new Ie,Tn=new w,go=new w,Xl=class extends xs{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Y(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,n=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),Tn.setFromMatrixPosition(e.matrixWorld),i.position.copy(Tn),go.copy(i.position),go.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(go),i.updateMatrixWorld(),n.makeTranslation(-Tn.x,-Tn.y,-Tn.z),Uh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uh)}},Ms=class extends Zn{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Xl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},jl=class extends xs{constructor(){super(new rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kn=class extends Zn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new jl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var c_=new Ie,h_=new Ie,u_=new Ie;var d_=new w,p_=new qe,f_=new w,m_=new w;var g_=new w,v_=new qe,y_=new w,__=new w;var oc="\\[\\]\\.:\\/",_v=new RegExp("["+oc+"]","g"),lc="[^"+oc+"]",xv="[^"+oc.replace("\\.","")+"]",Mv=/((?:WC+[\/:])*)/.source.replace("WC",lc),bv=/(WCOD+)?/.source.replace("WCOD",xv),Sv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lc),Ev=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lc),wv=new RegExp("^"+Mv+bv+Sv+Ev+"$"),Tv=["material","materials","bones","map"],ql=class{constructor(e,t,i){let n=i||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,a=i.length;n!==a;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},mt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_v,"")}static parseTrackName(e){let t=wv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let a=i.nodeName.substring(n+1);Tv.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,a=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let s=e[n];if(s===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=ql,mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray],mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x_=new Float32Array(1);var M_=new Ie;var b_=new Y;var S_=new w,E_=new w;var w_=new w;var T_=new w,R_=new Ie,A_=new Ie;var C_=new w,P_=new me,I_=new me;var L_=new w,U_=new w,D_=new w;var N_=new w,O_=new On;var H_=new ti;var B_=new w;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");function Ts(r,e=1.9,t=8){let i=r.width,n=r.height,a=r.getContext("2d").getImageData(0,0,i,n).data,s=document.createElement("canvas");s.width=i,s.height=n;let o=s.getContext("2d"),l=o.createImageData(i,n),c=l.data,h=(d,p)=>{let g=(d%i+i)%i,y=(p%n+n)%n;return a[(y*i+g)*4]/255};for(let d=0;d<n;d++)for(let p=0;p<i;p++){let g=h(p-1,d-1),y=h(p,d-1),f=h(p+1,d-1),m=h(p-1,d),x=h(p+1,d),v=h(p-1,d+1),M=h(p,d+1),P=h(p+1,d+1),S=f+2*x+P-(g+2*m+v),E=v+2*M+P-(g+2*y+f),A=-S*e,U=-E*e,_=1,b=1/Math.hypot(A,U,_);A*=b,U*=b,_*=b;let L=(d*i+p)*4;c[L]=Math.round((A*.5+.5)*255),c[L+1]=Math.round((U*.5+.5)*255),c[L+2]=Math.round((_*.5+.5)*255),c[L+3]=255}o.putImageData(l,0,0);let u=new Dt(s);return u.wrapS=u.wrapT=qt,u.anisotropy=t,u}function Rv(){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),i=t.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);i.addColorStop(0,"rgba(255, 255, 255, 1.00)"),i.addColorStop(.18,"rgba(225, 248, 255, 0.72)"),i.addColorStop(.45,"rgba(155, 224, 255, 0.22)"),i.addColorStop(.75,"rgba(110, 195, 245, 0.05)"),i.addColorStop(1,"rgba(90, 170, 235, 0.00)"),t.fillStyle=i,t.fillRect(0,0,128,128);let n=new Dt(e);return n.colorSpace=gt,n}function su(r,e="snowflake",t=.44,i=.68){let s=document.createElement("canvas");s.width=1024,s.height=512;let o=s.getContext("2d"),l=o.createLinearGradient(0,0,0,512);e==="nocturne"?(l.addColorStop(0,"#071224"),l.addColorStop(.26,"#143054"),l.addColorStop(.46,"#2f658e"),l.addColorStop(.52,"#7dbad6"),l.addColorStop(.62,"#354f6b"),l.addColorStop(1,"#0e1928")):e==="dawn"?(l.addColorStop(0,"#132742"),l.addColorStop(.24,"#36648a"),l.addColorStop(.44,"#9dc9df"),l.addColorStop(.51,"#ffebd0"),l.addColorStop(.6,"#c2d3de"),l.addColorStop(1,"#2a3c4f")):(l.addColorStop(0,"#0b1e36"),l.addColorStop(.22,"#21527a"),l.addColorStop(.42,"#7dc4e0"),l.addColorStop(.5,"#eef7fb"),l.addColorStop(.58,"#bed9e6"),l.addColorStop(.78,"#4e6c82"),l.addColorStop(1,"#1c2f42")),o.fillStyle=l,o.fillRect(0,0,1024,512),o.strokeStyle=e==="nocturne"?"rgba(150, 232, 255, 0.26)":"rgba(235, 250, 255, 0.30)",o.lineWidth=2;for(let m=0;m<16;m++){let x=m/16*1024;o.beginPath(),o.moveTo(x,0),o.lineTo(x+90,512*.56),o.stroke(),o.beginPath(),o.moveTo(x,0),o.lineTo(x-90,512*.56),o.stroke()}let c=(i/(Math.PI*2)%1+1)%1*1024,h=(.5-t*.45)*512,u=o.createRadialGradient(c,h,4,c,h,185);e==="nocturne"?(u.addColorStop(0,"rgba(215, 245, 255, 0.92)"),u.addColorStop(.28,"rgba(120, 215, 255, 0.52)"),u.addColorStop(1,"rgba(90, 175, 255, 0.0)")):e==="dawn"?(u.addColorStop(0,"rgba(255, 248, 232, 1.0)"),u.addColorStop(.22,"rgba(255, 222, 168, 0.85)"),u.addColorStop(.55,"rgba(255, 200, 148, 0.28)"),u.addColorStop(1,"rgba(255, 190, 130, 0.0)")):(u.addColorStop(0,"rgba(255, 254, 250, 1.0)"),u.addColorStop(.18,"rgba(222, 248, 255, 0.85)"),u.addColorStop(.52,"rgba(162, 226, 250, 0.30)"),u.addColorStop(1,"rgba(140, 215, 250, 0.0)")),o.fillStyle=u,o.fillRect(0,0,1024,512);let d=(c+1024*.5)%1024,p=o.createRadialGradient(d,512*.45,10,d,512*.45,210);p.addColorStop(0,e==="nocturne"?"rgba(255, 210, 150, 0.28)":"rgba(255, 236, 205, 0.34)"),p.addColorStop(1,"rgba(255, 230, 190, 0.0)"),o.fillStyle=p,o.fillRect(0,0,1024,512);let g=new Dt(s);g.mapping=Ln,g.colorSpace=gt;let y=new un(r);y.compileEquirectangularShader();let f=y.fromEquirectangular(g);return g.dispose(),y.dispose(),f.texture}function Av(r){let t=document.createElement("canvas");t.width=t.height=1024;let i=t.getContext("2d"),n=document.createElement("canvas");n.width=n.height=1024;let a=n.getContext("2d"),s=document.createElement("canvas");s.width=s.height=1024;let o=s.getContext("2d"),l=document.createElement("canvas");l.width=l.height=1024;let c=l.getContext("2d");i.fillStyle="#c4d2dc",i.fillRect(0,0,1024,1024),a.fillStyle="#525252",a.fillRect(0,0,1024,1024),o.fillStyle="#efefef",o.fillRect(0,0,1024,1024),c.fillStyle="#040910",c.fillRect(0,0,1024,1024);let h=22,u=16,d=1024/h,p=1024/u;for(let y=0;y<h;y++){let f=y*d;if(y===0||y===11){let v=i.createLinearGradient(0,f,0,f+d);v.addColorStop(0,"#dce8f0"),v.addColorStop(.24,"#477694"),v.addColorStop(.76,"#2f5873"),v.addColorStop(1,"#c8d8e3"),i.fillStyle=v,i.fillRect(0,f,1024,d),a.fillStyle="#202020",a.fillRect(0,f,1024,d),o.fillStyle="#484848",o.fillRect(0,f,1024,d);let M=c.createLinearGradient(0,f+3,0,f+d*.55);M.addColorStop(0,"#9cf4ff"),M.addColorStop(.35,"#469eb8"),M.addColorStop(1,"#102432"),c.fillStyle=M,c.fillRect(0,f+4,1024,d*.45);continue}let x=i.createLinearGradient(0,f,0,f+d*.25);x.addColorStop(0,"#eef3f7"),x.addColorStop(.55,"#c2cfd9"),x.addColorStop(1,"#72899c"),i.fillStyle=x,i.fillRect(0,f,1024,d*.25),a.fillStyle="#5c5c5c",a.fillRect(0,f,1024,d*.25),o.fillStyle="#ffffff",o.fillRect(0,f,1024,d*.22),c.fillStyle="#2d4759",c.fillRect(0,f+d*.22,1024,2.5);for(let v=0;v<u;v++){let P=v*p+3,S=f+d*.25,E=p-6,A=d*.72,U=(y*101+v*59^y*23+v*11)&63;o.fillStyle="#323232",o.fillRect(P,S,E,A),a.fillStyle="#121212",a.fillRect(P,S,E,A);let _=i.createLinearGradient(P,S,P,S+A);if(U<22){let b=U<8?"#ffe7bd":U<15?"#f7d8a8":"#edd5b4";_.addColorStop(0,"#79a4bd"),_.addColorStop(.18,b),_.addColorStop(.68,"#b8a993"),_.addColorStop(1,"#4d5c69"),i.fillStyle=_,i.fillRect(P,S,E,A);let L=c.createLinearGradient(P,S,P,S+A);L.addColorStop(0,U<10?"#ffebca":"#d6b482"),L.addColorStop(.55,U<10?"#b88f5c":"#786246"),L.addColorStop(1,"#29221a"),c.fillStyle=L,c.fillRect(P+2,S+2,E-4,A-4),U%3===0&&(i.fillStyle="rgba(255, 250, 242, 0.34)",i.fillRect(P,S,E*.3,A))}else if(U<30){_.addColorStop(0,"#85bfd1"),_.addColorStop(.35,"#8ec7ba"),_.addColorStop(.75,"#4c7a6c"),_.addColorStop(1,"#2a4648"),i.fillStyle=_,i.fillRect(P,S,E,A);let b=c.createLinearGradient(P,S,P,S+A);b.addColorStop(0,"#a8f2f5"),b.addColorStop(.55,"#468a91"),b.addColorStop(1,"#132830"),c.fillStyle=b,c.fillRect(P+2,S+2,E-4,A-4)}else _.addColorStop(0,"#8bbbd6"),_.addColorStop(.45,"#4c7d9e"),_.addColorStop(.85,"#2b526e"),_.addColorStop(1,"#1f3b52"),i.fillStyle=_,i.fillRect(P,S,E,A),c.fillStyle=U>52?"#346680":"#162b3b",c.fillRect(P+3,S+3,E-6,A*.45);i.fillStyle="#8fa4b5",i.fillRect(P+E*.5-.8,S,1.6,A),o.fillStyle="#a8a8a8",o.fillRect(P+E*.5-.8,S,1.6,A)}}for(let y=0;y<=u;y+=4){let f=y*p;i.fillStyle="#e6eef4",i.fillRect(f-2,0,4,1024),o.fillStyle="#ffffff",o.fillRect(f-2,0,4,1024)}let g=(y,f)=>{let m=new Dt(y);return m.wrapS=m.wrapT=qt,f&&(m.colorSpace=gt),m.anisotropy=r,m};return{map:g(t,!0),roughnessMap:g(n,!1),normalMap:Ts(s,2,r),emissiveMap:g(l,!0)}}function Cv(r){let t=document.createElement("canvas");t.width=t.height=512;let i=t.getContext("2d"),n=document.createElement("canvas");n.width=n.height=512;let a=n.getContext("2d"),s=document.createElement("canvas");s.width=s.height=512;let o=s.getContext("2d");i.fillStyle="#f2f5f7",i.fillRect(0,0,512,512),a.fillStyle="#dcdcdc",a.fillRect(0,0,512,512),o.fillStyle="#686868",o.fillRect(0,0,512,512);let l=10,c=5,h=512/l,u=512/c;for(let y=0;y<l;y++){for(let f=0;f<c;f++){let m=y*29+f*17^y*7,x=238+(m&11);i.fillStyle=`rgb(${x-2}, ${x}, ${x+3})`,i.fillRect(f*u+1,y*h+1,u-2,h-2);let v=86+(m&23);o.fillStyle=`rgb(${v},${v},${v})`,o.fillRect(f*u+1,y*h+1,u-2,h-2)}i.fillStyle="#cbd6de",i.fillRect(0,y*h,512,1.2),a.fillStyle="#707070",a.fillRect(0,y*h,512,1.5)}for(let y=0;y<c;y++)i.fillStyle="#d4dee6",i.fillRect(y*u,0,1.2,512),a.fillStyle="#848484",a.fillRect(y*u,0,1.5,512);let d=new Dt(t);d.wrapS=d.wrapT=qt,d.colorSpace=gt,d.anisotropy=r;let p=new Dt(s);p.wrapS=p.wrapT=qt,p.anisotropy=r;let g=Ts(n,1.35,r);return{map:d,roughnessMap:p,normalMap:g}}function Pv(r){let t=document.createElement("canvas");t.width=t.height=512;let i=t.getContext("2d"),n=document.createElement("canvas");n.width=n.height=512;let a=n.getContext("2d");i.fillStyle="#9e7452",i.fillRect(0,0,512,512),a.fillStyle="#c8c8c8",a.fillRect(0,0,512,512);for(let o=0;o<64;o++)i.fillStyle=o%3===0?"#8a6244":o%3===1?"#b08460":"#997050",i.fillRect(0,o*8,512,6.8),i.fillStyle="#5e402c",i.fillRect(0,o*8+6.8,512,1.2),a.fillStyle="#585858",a.fillRect(0,o*8+6.8,512,1.2);let s=new Dt(t);return s.wrapS=s.wrapT=qt,s.colorSpace=gt,s.anisotropy=r,{map:s,normalMap:Ts(n,1.4,r)}}function Iv(r){let t=document.createElement("canvas");t.width=t.height=512;let i=t.getContext("2d"),n=document.createElement("canvas");n.width=n.height=512;let a=n.getContext("2d");i.fillStyle="#dde6ee",i.fillRect(0,0,512,512),a.fillStyle="#dadada",a.fillRect(0,0,512,512);for(let o=0;o<8;o++)for(let l=0;l<8;l++){let c=212+(l*13+o*29)%24;i.fillStyle=`rgb(${c},${c+4},${c+8})`,i.fillRect(l*64+1.5,o*64+1.5,61,61)}i.strokeStyle="#9eb3c2",i.lineWidth=1.5,a.strokeStyle="#606060",a.lineWidth=1.5;for(let o=0;o<=512;o+=64)i.beginPath(),i.moveTo(o,0),i.lineTo(o,512),i.stroke(),i.beginPath(),i.moveTo(0,o),i.lineTo(512,o),i.stroke(),a.beginPath(),a.moveTo(o,0),a.lineTo(o,512),a.stroke(),a.beginPath(),a.moveTo(0,o),a.lineTo(512,o),a.stroke();let s=new Dt(t);return s.wrapS=s.wrapT=qt,s.colorSpace=gt,s.anisotropy=r,{map:s,normalMap:Ts(n,1.5,r)}}function Lv(r){let i=document.createElement("canvas");i.width=1024,i.height=1024;let n=i.getContext("2d"),a=document.createElement("canvas");a.width=1024,a.height=1024;let s=a.getContext("2d");n.fillStyle="#e3e8e6",n.fillRect(0,0,1024,1024),s.fillStyle="#04080e",s.fillRect(0,0,1024,1024),n.strokeStyle="rgba(130, 148, 160, 0.24)",n.lineWidth=1.2;for(let u=0;u<1024;u+=24)n.beginPath(),n.moveTo(u,0),n.lineTo(u,1024),n.stroke(),n.beginPath(),n.moveTo(0,u),n.lineTo(1024,u),n.stroke();for(let u of[22,950])n.fillStyle="#b89472",n.fillRect(u,0,52,1024),n.fillStyle="#4e7d62",n.fillRect(u<500?u+54:u-30,0,28,1024),s.fillStyle="#ffdba3",s.fillRect(u+24,0,4,1024);for(let u of[386,575]){n.fillStyle="#3a4c5e",n.fillRect(u,0,63,1024),n.fillStyle="#eef4f7",n.fillRect(u-6,0,6,1024),n.fillRect(u+63,0,6,1024),n.fillStyle="rgba(165, 240, 255, 0.78)",n.fillRect(u+14,0,3,1024),n.fillRect(u+53,0,3,1024),s.fillStyle="#5cd6ed",s.fillRect(u+14,0,3,1024),s.fillRect(u+53,0,3,1024),n.fillStyle="rgba(240, 248, 255, 0.65)";for(let d=0;d<1024;d+=48)n.fillRect(u+31,d,4,22);n.fillStyle="rgba(255, 246, 228, 0.85)",s.fillStyle="#6e644c";for(let d=u+18;d<u+55;d+=16)n.fillRect(d,240,8,32),n.fillRect(d,752,8,32),s.fillRect(d,240,8,32),s.fillRect(d,752,8,32)}n.fillStyle="#487d63",n.fillRect(454,0,116,1024);let o=n.createLinearGradient(474,0,550,0);o.addColorStop(0,"#236676"),o.addColorStop(.5,"#49a4b1"),o.addColorStop(1,"#236676"),n.fillStyle=o,n.fillRect(474,0,76,1024);for(let u=0;u<138;u++){let d=(u*127+u%9*11)%1024,p=479+u*83%54,g=9+u*17%33;n.strokeStyle=u%4===0?"rgba(219,244,242,0.20)":"rgba(21,88,108,0.21)",n.lineWidth=u%3===0?1:.6,n.beginPath(),n.moveTo(p,d),n.quadraticCurveTo(p+g*.35,d+u%7-3,Math.min(548,p+g),d+2),n.stroke()}n.fillStyle="#f2f7f9",n.fillRect(470,0,4,1024),n.fillRect(550,0,4,1024);let l=s.createLinearGradient(474,0,550,0);l.addColorStop(0,"#267285"),l.addColorStop(.5,"#4895a8"),l.addColorStop(1,"#267285"),s.fillStyle=l,s.fillRect(476,0,72,1024),s.fillStyle="#ffdfab";for(let u=32;u<1024;u+=128)s.fillRect(458,u,6,12),s.fillRect(560,u,6,12);let c=new Dt(i);c.wrapS=c.wrapT=qt,c.colorSpace=gt,c.anisotropy=r;let h=new Dt(a);return h.wrapS=h.wrapT=qt,h.colorSpace=gt,h.anisotropy=r,{map:c,emissiveMap:h}}function ou(r){let e=r?Math.min(8,r.capabilities.getMaxAnisotropy()):4,t=Av(e),i=Cv(e),n=Pv(e),a=Iv(e),s=Lv(e);return{glowTex:Rv(),ivoryClad:new ni({map:i.map,roughnessMap:i.roughnessMap,normalMap:i.normalMap,normalScale:new Y(.55,.55),color:16251644,emissive:new me(10143968),emissiveIntensity:.08,roughness:.64,metalness:.105,clearcoat:.2,clearcoatRoughness:.42,envMapIntensity:.9}),champagneStone:new et({map:i.map,roughnessMap:i.roughnessMap,normalMap:i.normalMap,normalScale:new Y(.55,.55),color:15459026,emissive:new me(7233355),emissiveIntensity:.05,roughness:.52,metalness:.1,envMapIntensity:.92}),curtainGlass:new ni({map:t.map,roughnessMap:t.roughnessMap,normalMap:t.normalMap,normalScale:new Y(.75,.75),emissiveMap:t.emissiveMap,emissive:new me(16773596),emissiveIntensity:.95,color:14085884,roughness:.1,metalness:.52,clearcoat:.43,clearcoatRoughness:.18,envMapIntensity:1.65}),goldGlass:new ni({map:t.map,roughnessMap:t.roughnessMap,normalMap:t.normalMap,normalScale:new Y(.75,.75),emissiveMap:t.emissiveMap,emissive:new me(16769456),emissiveIntensity:1.05,color:16114370,roughness:.12,metalness:.56,clearcoat:.37,clearcoatRoughness:.2,envMapIntensity:1.55}),emeraldGlass:new ni({map:t.map,roughnessMap:t.roughnessMap,normalMap:t.normalMap,normalScale:new Y(.75,.75),emissiveMap:t.emissiveMap,emissive:new me(14482674),emissiveIntensity:.85,color:11725022,roughness:.11,metalness:.48,clearcoat:.4,clearcoatRoughness:.18,envMapIntensity:1.55}),balconyGlass:new ni({color:10279152,emissive:new me(5028054),emissiveIntensity:.18,roughness:.08,metalness:.22,transparent:!0,opacity:.42,depthWrite:!1,forceSinglePass:!0,clearcoat:1,envMapIntensity:1.6,side:At}),clearAtriumGlass:new ni({color:14218495,emissive:new me(8182005),emissiveIntensity:.22,roughness:.06,metalness:.15,transparent:!0,opacity:.36,depthWrite:!1,forceSinglePass:!0,clearcoat:1,envMapIntensity:1.7,side:At}),titaniumFrame:new ni({map:a.map,normalMap:a.normalMap,normalScale:new Y(.6,.6),color:14017774,emissive:new me(7186116),emissiveIntensity:.1,roughness:.44,metalness:.57,clearcoat:.28,envMapIntensity:1.12}),darkSteel:new et({color:4940149,roughness:.36,metalness:.72,envMapIntensity:1.18}),brushedGold:new et({color:14926728,emissive:new me(7033126),emissiveIntensity:.16,roughness:.24,metalness:.78,envMapIntensity:1.42}),terracottaAccent:new et({color:14059875,roughness:.48,metalness:.16,envMapIntensity:.9}),warmTimber:new et({map:n.map,normalMap:n.normalMap,normalScale:new Y(.6,.6),color:13212786,emissive:new me(3876373),emissiveIntensity:.08,roughness:.64,metalness:.04,envMapIntensity:.78}),charredTimber:new et({map:n.map,normalMap:n.normalMap,normalScale:new Y(.6,.6),color:6901824,roughness:.68,metalness:.06,envMapIntensity:.72}),foliageEmerald:new et({color:3897432,roughness:.8,metalness:.02,envMapIntensity:.65}),foliageSage:new et({color:6065252,roughness:.82,metalness:.02,envMapIntensity:.65}),foliageTeal:new et({color:3303771,roughness:.78,metalness:.03,envMapIntensity:.65}),waterPool:new ni({color:5031131,emissive:new me(2657443),emissiveIntensity:.34,roughness:.05,metalness:.12,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.85}),glowCyan:new et({color:14482431,emissive:new me(8122111),emissiveIntensity:1.45,roughness:.15,metalness:.05}),glowWarm:new et({color:16774619,emissive:new me(16763514),emissiveIntensity:1.38,roughness:.18,metalness:.05}),glowPearl:new et({color:16777215,emissive:new me(12774911),emissiveIntensity:1.15,roughness:.15,metalness:.05}),beaconRed:new et({color:16762032,emissive:new me(16749168),emissiveIntensity:1.35,roughness:.2,metalness:.1}),starshipHull:new ni({map:a.map,normalMap:a.normalMap,normalScale:new Y(.7,.7),color:15791610,emissive:new me(6987448),emissiveIntensity:.1,roughness:.24,metalness:.56,clearcoat:.65,envMapIntensity:1.45}),boulevardDeck:new et({map:s.map,emissiveMap:s.emissiveMap,emissive:new me(15661567),emissiveIntensity:.45,roughness:.48,metalness:.16,envMapIntensity:.98,side:At}),hullRibs:new ni({color:13427440,emissive:new me(7653096),emissiveIntensity:.28,roughness:.48,metalness:.6,clearcoat:.26,envMapIntensity:1.16})}}function Fi(r){if(!r||r.length===0)return new $e;let e=[],t=0;for(let l=0;l<r.length;l++){let c=r[l];if(!c||!c.attributes.position)continue;let h=c.index?c.toNonIndexed():c.clone();if(h.attributes.normal||h.computeVertexNormals(),!h.attributes.uv){let u=h.attributes.position.count;h.setAttribute("uv",new _t(new Float32Array(u*2),2))}t+=h.attributes.position.count,e.push(h)}let i=new Float32Array(t*3),n=new Float32Array(t*3),a=new Float32Array(t*2),s=0;for(let l=0;l<e.length;l++){let c=e[l],h=c.attributes.position.array,u=c.attributes.normal.array,d=c.attributes.uv.array,p=c.attributes.position.count;i.set(h,s*3),n.set(u,s*3),a.set(d,s*2),s+=p,c.dispose()}let o=new $e;return o.setAttribute("position",new _t(i,3)),o.setAttribute("normal",new _t(n,3)),o.setAttribute("uv",new _t(a,2)),o.computeBoundingSphere(),o}function Uv(r,e=0,t=0,i=0,n=0,a=0,s=0,o=1,l=1,c=1){let h=r.clone(),u=new Ie().compose(new w(e,t,i),new qe().setFromEuler(new Ct(n,a,s)),new w(o,l,c));return h.applyMatrix4(u),h}function cc(r,e=.14,t=.14){let i=r.attributes.position,n=r.attributes.normal,a=r.attributes.uv;for(let s=0;s<i.count;s++){let o=i.getX(s),l=i.getY(s),c=i.getZ(s),h=Math.abs(n.getX(s)),u=Math.abs(n.getY(s)),d=Math.abs(n.getZ(s));u>.72?a.setXY(s,o*e,c*e):h>d?a.setXY(s,c*e,l*t):a.setXY(s,o*e,l*t)}}function Dv(r,e,t=.16){let i=r*.5,n=e*.5,a=Math.min(t,i*.42,n*.42),s=new Kt;return s.moveTo(-i+a,-n),s.lineTo(i-a,-n),s.quadraticCurveTo(i,-n,i,-n+a),s.lineTo(i,n-a),s.quadraticCurveTo(i,n,i-a,n),s.lineTo(-i+a,n),s.quadraticCurveTo(-i,n,-i,n-a),s.lineTo(-i,-n+a),s.quadraticCurveTo(-i,-n,-i+a,-n),s}function ht(r,e,t,i=.14,n=.035){let a=Math.min(n,e*.35,r*.15,t*.15),s=Dv(Math.max(.15,r-a*2),Math.max(.15,t-a*2),i),o=Math.max(.03,e-a*2),l=new ri(s,{depth:o,bevelEnabled:a>.005,bevelThickness:a,bevelSize:a,bevelSegments:1,curveSegments:5});return l.rotateX(-Math.PI/2),l.translate(0,a,0),cc(l,.12,.11),l}function ui(r,e,t,i=.03,n=22){let a=Math.min(i,e*.35),s=new Kt;s.absellipse(0,0,Math.max(.15,r-a),Math.max(.15,t-a),0,Math.PI*2,!1,0);let o=new ri(s,{depth:Math.max(.03,e-a*2),bevelEnabled:a>.005,bevelThickness:a,bevelSize:a,bevelSegments:1,curveSegments:n});return o.rotateX(-Math.PI/2),o.translate(0,a,0),cc(o,.12,.11),o}function Rs(r,e,t,i,n,a=.03){let s=Math.min(a,e*.35),o=r*.5,l=t*.5,c=new Kt;c.moveTo(-o,-l),c.lineTo(o,-l),c.lineTo(o,l-n),c.lineTo(o-i,l-n),c.lineTo(o-i,l),c.lineTo(-o,l),c.closePath();let h=new ri(c,{depth:Math.max(.03,e-s*2),bevelEnabled:s>.005,bevelThickness:s,bevelSize:s,bevelSegments:1});return h.rotateX(-Math.PI/2),h.translate(0,s,0),cc(h,.12,.11),h}function xt(){let r=Object.create(null);return{add(e,t,i=0,n=0,a=0,s=0,o=0,l=0,c=1,h=1,u=1){r[e]||(r[e]=[]),r[e].push(Uv(t,i,n,a,s,o,l,c,h,u))},build(){let e={};for(let t of Object.keys(r)){e[t]=Fi(r[t]);for(let i of r[t])i.dispose()}return e}}}function Vt(r,e,t,i,n=1,a=0){let s=a===0?"foliageEmerald":a===1?"foliageSage":"foliageTeal",o=new Ve(.08*n,.14*n,.95*n,5);r.add("warmTimber",o,e,t+.47*n,i),o.dispose();let l=new hi(.58*n,0),c=new hi(.42*n,0);r.add(s,l,e,t+1.15*n,i,0,e,0,1.12,.78,1.05),r.add(s,c,e+.28*n,t+1.02*n,i+.18*n,.4,i,0,1,.72,1),r.add(s,c,e-.26*n,t+1.24*n,i-.16*n,.2,e+i,0,.95,.76,.95),l.dispose(),c.dispose()}function $n(r,e,t,i=2.8,n=.75){let a=ht(e-1.1,i,t-1.1,.28,.02);r.add("goldGlass",a,0,n,0),a.dispose();let s=new Ve(.14,.17,i,8),o=Math.max(3,Math.round(e/2.4)),l=Math.max(3,Math.round(t/2.4));for(let d=0;d<=o;d++){let p=-e*.47+d/o*e*.94;r.add("ivoryClad",s,p,n+i*.5,t*.47),r.add("ivoryClad",s,p,n+i*.5,-t*.47)}for(let d=1;d<l;d++){let p=-t*.47+d/l*t*.94;r.add("ivoryClad",s,e*.47,n+i*.5,p),r.add("ivoryClad",s,-e*.47,n+i*.5,p)}s.dispose();let c=ht(e+.35,.2,t+.35,.34,.03);r.add("ivoryClad",c,0,n+i,0),c.dispose();let h=new Ce(e*.86,.07,.1);r.add("glowWarm",h,0,n+i-.05,t*.49),r.add("glowWarm",h,0,n+i-.05,-t*.49),h.dispose();let u=new Ce(.1,.07,t*.86);r.add("glowWarm",u,e*.49,n+i-.05,0),r.add("glowWarm",u,-e*.49,n+i-.05,0),u.dispose()}function hc(r,e,t,i,n=2.6,a=2,s=4.6){let o=ht(n,1.35,a,.24,.02);r.add("goldGlass",o,e,t,i),o.dispose();let l=ht(n+.6,.16,a+.6,.32,.025);r.add("ivoryClad",l,e,t+1.35,i),l.dispose();let c=new Ce(n+.25,.06,a+.25);if(r.add("glowWarm",c,e,t+1.3,i),c.dispose(),s>0){let h=new Ve(.03,.1,s,8);r.add("titaniumFrame",h,e+n*.24,t+1.45+s*.5,i-a*.18),h.dispose();let u=new st(.14,8,8);r.add("glowCyan",u,e+n*.24,t+1.5+s,i-a*.18),u.dispose()}}function Nv(){let r=xt(),e=ht(13.8,.8,10.6,.55,.05);r.add("champagneStone",e,0,0,0),e.dispose(),$n(r,11.8,8.2,2.8,.78);let t=new Ce(6.4,.12,1.65);r.add("waterPool",t,0,.8,4.35),t.dispose();let i=[{ox:-3.25,oz:-.35,floors:18,baseRx:2.75,baseRz:2.25,twist:.044},{ox:3.25,oz:.35,floors:15,baseRx:2.55,baseRz:2.15,twist:-.044}];for(let o of i){let l=3.8,c=1.76;for(let u=0;u<o.floors;u++){let p=1-u/o.floors*.34,g=o.baseRx*p,y=o.baseRz*p,f=u*o.twist,m=new Ve(g*.86,g*.88,c,20);r.add("emeraldGlass",m,o.ox,l+c*.5,o.oz,0,f,0,1,1,y/g),m.dispose();let x=ui(g*1.06,.13,y*1.06,.025,20);if(r.add("ivoryClad",x,o.ox,l+c-.08,o.oz,0,f,0),x.dispose(),u%4===3){let v=new Ze(g*1.03,.045,6,22);r.add("glowCyan",v,o.ox,l+c-.1,o.oz,Math.PI/2,0,f,1,y/g,1),v.dispose()}if(u%2===0){let v=new Ve(g*1.03,g*1.03,.42,20,1,!0);r.add("balconyGlass",v,o.ox,l+c+.24,o.oz,0,f,0,1,1,y/g),v.dispose()}l+=c}let h=new Ze(o.baseRx*.72,.075,8,24);r.add("glowPearl",h,o.ox,l+.25,o.oz,Math.PI/2,0,0),h.dispose(),hc(r,o.ox,l+.1,o.oz,1.9,1.6,5.8)}let n=ht(7.4,.2,2.4,.2,.03);r.add("ivoryClad",n,0,21.8,0),r.add("ivoryClad",n,0,24.4,0),n.dispose();let a=new Ce(6.8,2.4,2.05);r.add("clearAtriumGlass",a,0,23.1,0),a.dispose();let s=new Ce(6.8,.09,.14);return r.add("glowWarm",s,0,21.72,1.22),r.add("glowWarm",s,0,21.72,-1.22),r.add("glowCyan",s,0,24.62,1.22),r.add("glowCyan",s,0,24.62,-1.22),s.dispose(),Vt(r,-5.6,.78,3.8,.72,0),Vt(r,5.6,.78,3.8,.68,1),r.build()}function Ov(){let r=xt(),e=ui(6.5,.75,6.5,.05,24);r.add("champagneStone",e,0,0,0),e.dispose();let t=ui(5.2,2.3,5.2,.04,24);r.add("goldGlass",t,0,.72,0),t.dispose();let i=ui(5.9,.18,5.9,.03,24);r.add("ivoryClad",i,0,2.98,0),i.dispose();let n=new Ze(5.85,.06,6,28);r.add("glowWarm",n,0,2.96,0,Math.PI/2,0,0),n.dispose();let a=[];for(let l=0;l<=16;l++){let c=l/16,h=3.15-Math.sin(c*Math.PI*.82)*1.16+c*.34;a.push(new Y(h,3+c*23))}let s=new ci(a,24);r.add("curtainGlass",s,0,0,0),s.dispose();for(let l=0;l<10;l++){let c=l/10*Math.PI*2,h=[];for(let d=0;d<=8;d++){let p=d/8,g=3.24-Math.sin(p*Math.PI*.82)*1.16+p*.34;h.push(new w(Math.cos(c)*g,3+p*23,Math.sin(c)*g))}let u=new ir(new Ei(h),16,.13,6,!1);r.add("ivoryClad",u,0,0,0),u.dispose()}let o=(l,c,h,u)=>{let d=[new Y(.01,0),new Y(u*.36,.18),new Y(u*.78,.92),new Y(u*1.02,2.05),new Y(u*.96,2.28),new Y(u*.88,1.98)],p=new ci(d,24);r.add("ivoryClad",p,l,c,h),p.dispose();let g=new Ve(u*.98,u*.98,.48,22,1,!0);r.add("balconyGlass",g,l,c+2.45,h),g.dispose();let y=new Ze(u*.88,.08,6,24);r.add("glowWarm",y,l,c+1.55,h,Math.PI/2,0,0),y.dispose();let f=new Ze(u*1.01,.055,6,24);r.add("glowCyan",f,l,c+2.26,h,Math.PI/2,0,0),f.dispose();let m=new Ve(u*.42,u*.46,2.1,16);r.add("goldGlass",m,l,c+2.95,h),m.dispose();let x=ui(u*.56,.16,u*.56,.03,18);r.add("ivoryClad",x,l,c+3.98,h),x.dispose();for(let v=0;v<4;v++){let M=v/4*Math.PI*2+.35;Vt(r,l+Math.cos(M)*u*.62,c+1.95,h+Math.sin(M)*u*.62,.78+v%2*.16,v%3)}};for(let l of[-1,1]){let c=new Ei([new w(l*1.3,18.2,0),new w(l*4.3,21.8,0),new w(l*6.3,24.4,0)]),h=new ir(c,12,.5,8,!1);r.add("ivoryClad",h,0,0,0),h.dispose(),o(l*6.5,24.2,0,4)}o(0,27,0,5.1);for(let l=0;l<4;l++){let c=l*(Math.PI/2)+.7;Vt(r,Math.cos(c)*5.3,.72,Math.sin(c)*5.3,.74,l%3)}return r.build()}function Hv(){let r=xt(),e=ui(6.8,.8,6.8,.05,26);r.add("champagneStone",e,0,0,0),e.dispose();let t=ui(5.4,3,5.4,.04,24);r.add("goldGlass",t,0,.78,0),t.dispose();let i=ht(5.4,.15,3.8,.4,.03);r.add("ivoryClad",i,0,3.68,4.8,-.06,0,0),i.dispose();let n=new Ce(5,.07,.1);r.add("glowCyan",n,0,3.6,6.65),n.dispose();let a=37.5,s=[];for(let u=0;u<=20;u++){let d=u/20,p=Math.sin(d*Math.PI)*1.15,g=Math.max(.35,(4.3+p)*(1-d*.74));s.push(new Y(g,3.6+d*a))}let o=new ci(s,26);r.add("curtainGlass",o,0,0,0),o.dispose();for(let u of[-1,1])for(let d=0;d<8;d++){let p=d/8*Math.PI*2,g=[];for(let f=0;f<=22;f++){let m=f/22,x=Math.sin(m*Math.PI)*1.15,v=Math.max(.45,(4.38+x)*(1-m*.74)),M=p+u*m*Math.PI*1.35;g.push(new w(Math.cos(M)*v,3.6+m*a,Math.sin(M)*v))}let y=new ir(new Ei(g),26,.09,5,!1);r.add("ivoryClad",y,0,0,0),y.dispose()}for(let u of[12.5,22.5,32.5]){let d=(u-3.6)/a,p=(4.48+Math.sin(d*Math.PI)*1.15)*(1-d*.74),g=new Ze(p,.14,8,30);r.add("titaniumFrame",g,0,u,0,Math.PI/2,0,0),g.dispose();let y=new Ze(p+.12,.06,6,30);r.add("glowCyan",y,0,u,0,Math.PI/2,0,0),y.dispose()}let l=new st(1.55,18,12,0,Math.PI*2,0,Math.PI*.55);r.add("clearAtriumGlass",l,0,40.6,0),l.dispose();let c=new Ve(.04,.17,8.6,8);r.add("titaniumFrame",c,0,45.2,0),c.dispose();let h=new st(.22,10,10);return r.add("glowPearl",h,0,49.6,0),h.dispose(),r.build()}function Bv(){let r=xt(),e=ht(15.2,.9,11.4,.65,.05);r.add("champagneStone",e,0,0,0),e.dispose(),$n(r,13,8.6,2.4,.88);let t=new Ce(11.6,.12,1.75);r.add("waterPool",t,0,.9,4.55),t.dispose();let i=[{x:-4.2,z:-.4,sx:1.05,sy:1,ry:-.18},{x:-1.1,z:-.9,sx:1.38,sy:1.38,ry:-.05},{x:2.2,z:-.7,sx:1.25,sy:1.2,ry:.1},{x:5,z:-.2,sx:.92,sy:.88,ry:.22}],n=new Kt;n.moveTo(-2.4,0),n.quadraticCurveTo(-2,6.2,.4,8.8),n.quadraticCurveTo(2.4,5.4,2.2,0),n.lineTo(1.88,0),n.quadraticCurveTo(1.96,4.9,.36,7.95),n.quadraticCurveTo(-1.58,5.5,-1.96,0),n.closePath();let a=new ri(n,{depth:5.4,bevelEnabled:!0,bevelThickness:.06,bevelSize:.05,bevelSegments:1,curveSegments:16});a.translate(0,0,-2.7);for(let s of i){r.add("ivoryClad",a,s.x,3.25,s.z,.14,s.ry,0,s.sx,s.sy,1);let o=new Ve(1.75*s.sx,1.98*s.sx,5.4*s.sy,14,1,!1,-Math.PI*.5,Math.PI);r.add("goldGlass",o,s.x,3.25+2.5*s.sy,s.z+.55,0,s.ry,0),o.dispose();let l=new Ce(.1,.1,5.5);r.add("glowWarm",l,s.x,3.35,s.z,0,s.ry,0),l.dispose()}a.dispose();for(let s of[-6.4,-2.6,2.6,6.4])Vt(r,s,.88,4.7,.68,s<0?0:1);return r.build()}function Fv(){let r=xt(),e=ht(13.6,1,13.6,.35,.05);r.add("champagneStone",e,0,0,0),e.dispose();let t=22.8,i=4.65,n=ht(2.5,t,2.5,.22,.04);for(let u of[-i,i])for(let d of[-i,i]){r.add("ivoryClad",n,u,.98,d);let p=new Ce(.14,t-.6,.14);r.add("glowCyan",p,u*1.15,.98+t*.5,d*1.15),p.dispose()}n.dispose();for(let u of[5.4,11,16.6,22.6]){let d=ht(12.2,.78,2,.18,.035);r.add("ivoryClad",d,0,u,i),r.add("ivoryClad",d,0,u,-i),d.dispose();let p=ht(2,.78,12.2,.18,.035);if(r.add("ivoryClad",p,i,u,0),r.add("ivoryClad",p,-i,u,0),p.dispose(),u<21){let g=new Ce(8.8,3.6,1);r.add("goldGlass",g,0,u+2.6,i),r.add("goldGlass",g,0,u+2.6,-i),g.dispose();let y=new Ce(1,3.6,8.8);r.add("goldGlass",y,i,u+2.6,0),r.add("goldGlass",y,-i,u+2.6,0),y.dispose()}}let a=ht(12.6,.2,12.6,.24,.03);r.add("titaniumFrame",a,0,23.42,0),a.dispose();let s=new jn(3.1,2);r.add("clearAtriumGlass",s,0,12.4,0),s.dispose();let o=new st(1.4,16,12);r.add("glowPearl",o,0,12.4,0),o.dispose();let l=new Ze(4.1,.11,8,28);r.add("glowWarm",l,0,12.4,0,Math.PI/2,0,0),r.add("glowCyan",l,0,12.4,0,.55,.4,0),l.dispose();let c=ht(10,.22,1.35,.1,.02);r.add("titaniumFrame",c,0,11.4,0),r.add("titaniumFrame",c,0,17,0,0,Math.PI/2,0),c.dispose();let h=new Ce(7,.14,7);return r.add("waterPool",h,0,1,0),h.dispose(),Vt(r,-2.5,1,2.5,.78,0),Vt(r,2.5,1,-2.5,.78,1),r.build()}function zv(){let r=xt(),e=ui(6.1,.85,6.1,.05,22);r.add("champagneStone",e,0,0,0),e.dispose();let t=[];for(let s=0;s<=16;s++){let o=s/16,l=4.15*(1-o*.46)+Math.sin(o*Math.PI*2)*.3;t.push(new Y(l,.85+o*28))}let i=new ci(t,20);r.add("warmTimber",i,0,0,0),i.dispose();for(let s=0;s<12;s++){let o=s/12*Math.PI*2,l=[];for(let h=0;h<=10;h++){let u=h/10,d=4.45*(1-u*.46)+Math.sin(u*Math.PI*2)*.34;l.push(new w(Math.cos(o+u*.5)*d,.85+u*28.2,Math.sin(o+u*.5)*d))}let c=new ir(new Ei(l),18,.14,6,!1);r.add("ivoryClad",c,0,0,0),c.dispose()}for(let s=0;s<11;s++){let o=s/11,l=2.8+s*2.35,c=4.55*(1-o*.44),h=ui(c+.45,.16,c+.45,.03,20);r.add("warmTimber",h,0,l,0),h.dispose();let u=new Ve(c*.94,c*.96,1.85,18);if(r.add("goldGlass",u,0,l+1.1,0),u.dispose(),s%3===1){let d=new Ze(c+.42,.045,6,22);r.add("glowWarm",d,0,l+.04,0,Math.PI/2,0,0),d.dispose()}if(s%3===0){let d=s*1.2;Vt(r,Math.cos(d)*(c+.05),l+.18,Math.sin(d)*(c+.05),.65,s%3)}}let n=new st(2.35,18,10,0,Math.PI*2,0,Math.PI*.5);r.add("clearAtriumGlass",n,0,29,0),n.dispose();let a=new Ze(2.35,.07,6,22);return r.add("glowWarm",a,0,29.02,0,Math.PI/2,0,0),a.dispose(),Vt(r,0,28.9,0,.95,0),r.build()}function Gv(){let r=xt(),e=ht(13.4,1,11,.65,.05);r.add("champagneStone",e,0,0,0),e.dispose(),$n(r,10.6,8.2,2.6,.98);let t=new Kt;t.moveTo(-4.2,0),t.quadraticCurveTo(-5.8,16.5,-.75,35),t.lineTo(1.55,35),t.quadraticCurveTo(3.2,18,2.8,0),t.closePath();let i=new ri(t,{depth:5.8,bevelEnabled:!0,bevelThickness:.09,bevelSize:.08,bevelSegments:2,curveSegments:22});i.translate(0,3.4,-2.9),r.add("ivoryClad",i,0,0,0),i.dispose();let n=new Kt;n.moveTo(-3.9,.8),n.quadraticCurveTo(-5.65,16.5,-.68,33.8),n.lineTo(.45,33.8),n.quadraticCurveTo(-3.1,16.5,-2.15,.8),n.closePath();let a=new ri(n,{depth:4.8,bevelEnabled:!1,curveSegments:20});a.translate(-.18,3.4,-2.4),r.add("curtainGlass",a,0,0,0),a.dispose();for(let d=0;d<9;d++){let p=6.2+d*3.6,g=d/9,y=-4.5+g*2.5-Math.sin(g*Math.PI)*.82,f=new Ce(.18,.18,6.1);if(r.add("titaniumFrame",f,y,p,0),f.dispose(),d%2===0){let m=new Ce(.08,.08,6.15);r.add("glowCyan",m,y-.08,p,0),m.dispose()}}let s=new Ce(3.8,.28,1.5);r.add("titaniumFrame",s,-2.6,33,0),s.dispose();let o=new Ve(2.25,1.9,.26,24);r.add("ivoryClad",o,-4.4,33.2,0),o.dispose();let l=new Ze(2.1,.075,6,26);r.add("glowCyan",l,-4.4,33.34,0,Math.PI/2,0,0),l.dispose();let c=new Ve(.05,.2,9.2,10);r.add("titaniumFrame",c,.6,42.4,0),c.dispose();let h=new st(.2,8,8);r.add("glowPearl",h,.6,47.1,0),h.dispose();let u=new Ve(.1,.1,32,8);return r.add("glowCyan",u,2.86,19.8,0),u.dispose(),r.build()}function kv(){let r=xt(),e=ht(15.6,.85,12.6,.35,.04);r.add("champagneStone",e,0,0,0),e.dispose();for(let s=-2;s<=2;s++){let o=s*2.65,l=new Ce(.54,11.2,.54);r.add("ivoryClad",l,-6.3,6.4,o),r.add("ivoryClad",l,6.3,6.4,o),l.dispose();let c=new Ce(13.2,.58,.54);r.add("titaniumFrame",c,0,12,o),c.dispose();let h=new Ce(12.2,.09,.12);r.add("glowCyan",h,0,11.68,o),h.dispose()}let t=new Ce(12.2,.12,11.2);r.add("clearAtriumGlass",t,0,12.35,0),t.dispose();let i=new Ve(3.4,3.6,.78,24);r.add("starshipHull",i,0,5.2,2),i.dispose();let n=new Ve(1.05,1.75,.5,16);r.add("ivoryClad",n,0,5.8,2),n.dispose();let a=new Ve(.92,1.12,4.6,14);r.add("starshipHull",a,0,4.1,-1.8,Math.PI/2,0,0),a.dispose();for(let s of[-1,1]){let o=new Ve(.34,.34,5.4,10);r.add("starshipHull",o,s*2.3,6,-2,Math.PI/2,0,0),o.dispose();let l=new st(.35,10,8);r.add("glowWarm",l,s*2.3,6,.7),l.dispose();let c=new Ce(.11,.15,4.2);r.add("glowCyan",c,s*2.6,6,-2.2),c.dispose()}return r.build()}function Vv(){let r=xt(),e=ht(10.8,.7,9.6,.35,.04);r.add("champagneStone",e,0,0,0),e.dispose(),$n(r,9.8,8.6,2.4,.68);let t=[{floors:6,w:9.5,d:8.3,cutW:3.4,cutD:3.2,y0:3.3},{floors:5,w:6.4,d:7.4,cutW:1.6,cutD:2.2,y0:12.6,ox:-1.45,oz:-.35}];for(let a of t){let o=a.ox||0,l=a.oz||0;for(let c=0;c<a.floors;c++){let h=a.y0+c*1.55,u=Rs(a.w-.55,1.55,a.d-.55,a.cutW,a.cutD,.02);r.add("curtainGlass",u,o,h,l),u.dispose();let d=Rs(a.w+.32,.14,a.d+.32,Math.max(.35,a.cutW-.32),Math.max(.35,a.cutD-.32),.02);r.add("ivoryClad",d,o,h+1.55-.08,l),d.dispose()}}let i=new Ce(2.8,.14,3.8);r.add("waterPool",i,2.8,12.72,-1.1),i.dispose();let n=Rs(6.5,.16,7.5,1.5,2.1,.02);return r.add("glowCyan",n,-1.45,20.36,-.35),n.dispose(),hc(r,-1.7,20.52,-1.5,2.3,1.8,3.4),Vt(r,2.8,12.68,2.2,.62,1),Vt(r,-2.3,20.55,1.8,.58,0),Vt(r,3.8,.7,3.4,.68,0),r.build()}function Wv(){let r=xt(),e=ht(10.8,.72,9.8,.38,.04);r.add("champagneStone",e,0,0,0),e.dispose(),$n(r,9.8,8.4,2.35,.7);for(let t=0;t<10;t++){let i=3.2+t*1.58,n=t>=6?.76:1,a=9.4*n,s=7.8*n,o=ht(a-.45,1.54,s-.45,.28,.02);r.add("emeraldGlass",o,0,i,0),o.dispose();let l=ht(a+.38,.14,s+.38,.34,.02);if(r.add("ivoryClad",l,0,i+1.48,0),l.dispose(),t<6){let c=new Ce(.09,1.54,.36);for(let h of[-3.6,-2.4,-1.2,1.2,2.4,3.6])r.add("warmTimber",c,h,i+.77,s*.5+.04),r.add("warmTimber",c,h,i+.77,-s*.5-.04);c.dispose()}if(t===5||t===9){let c=new Ce(a+.4,.06,.08);r.add("glowWarm",c,0,i+1.46,s*.5+.2),r.add("glowWarm",c,0,i+1.46,-s*.5-.2),c.dispose()}}return hc(r,1.1,19.05,.9,2.2,1.6,2.8),Vt(r,-2.2,19.05,-1.2,.62,0),r.build()}function Xv(){let r=xt(),e=ht(13.8,.65,11.4,.85,.04);r.add("champagneStone",e,0,0,0),e.dispose();let t=new Ve(4.6,4.75,.18,28);r.add("waterPool",t,0,.64,0),t.dispose();let i=new st(3.85,20,12,0,Math.PI*2,0,Math.PI*.52);r.add("clearAtriumGlass",i,0,.72,0),i.dispose();for(let s=0;s<6;s++){let o=new Ze(3.88,.06,6,22,Math.PI);r.add("ivoryClad",o,0,.72,0,0,s/6*Math.PI,0),o.dispose()}let n=new Ze(3.9,.1,8,28);r.add("glowCyan",n,0,.78,0,Math.PI/2,0,0),n.dispose();let a=new st(.65,12,10);r.add("glowWarm",a,0,2.8,0),a.dispose(),Vt(r,0,.72,0,1.2,0);for(let[s,o,l]of[[-5.2,-3.8,0],[5.2,-3.8,1],[-5.2,3.8,2],[5.2,3.8,0],[-5.6,0,1],[5.6,0,2]])Vt(r,s,.64,o,.88,l);return r.build()}function lu(){return{twistedTwins:Nv(),forestCanopy:Ov(),helicalSpire:Hv(),sailMall:Bv(),atriumCube:Fv(),megaTimber:zv(),starSailHotel:Gv(),starshipDrydock:kv(),luxuryMidriseA:Vv(),luxuryMidriseB:Wv(),bioDomePlaza:Xv()}}var wt=new Ce,du=new Ve(.5,.5,1,6),jv=new hi(1,0),pu=Math.PI*2,uc=r=>Bt.euclideanModulo(r+Math.PI,pu)-Math.PI,fu={gallery:{width:6,depth:7.8,levels:[3,3],setback:.77,offset:0,style:"terrace"},townhouses:{width:5.1,depth:7.7,levels:[3,2],setback:.72,offset:-.8,style:"terrace"},orchard:{width:6.7,depth:8.9,levels:[4,3],setback:.66,offset:.7,style:"garden"},galleryWing:{width:4.8,depth:6.2,levels:[2],setback:1,offset:0,style:"arcade"},duplex:{width:6.7,depth:7.3,levels:[2,5,3],setback:.81,offset:-.62,style:"terrace"},studio:{width:6,depth:6.8,levels:[6,4],setback:.8,offset:.43,style:"screen"},conservatory:{width:5.4,depth:8.2,levels:[2,2],setback:.7,offset:.2,style:"garden"},belvedere:{width:4.4,depth:6.4,levels:[2,1],setback:.66,offset:0,style:"arcade"},observatory:{width:5.9,depth:8.6,levels:[4,5,2],setback:.72,offset:.1,style:"screen"}};function cu(r,e,t,i,n,a,s){let o=new Ce(e,i,t),l=o.attributes.normal,c=o.attributes.uv;for(let h=0;h<c.count;h++){let u=Math.abs(l.getX(h))>.5?t:e;c.setXY(h,c.getX(h)*Math.max(2,Math.round(u/1.45))/8+s/8,c.getY(h)*i/(1.64*8)+s/16)}r.add("urbanGlass",o,n,a+i*.5,0),o.dispose()}function hu(r,e,t,i,n,a,s){if(r.add("urbanCeramic",wt,i,n+.12,a,0,0,0,e,.25,t),r.add("foliageEmerald",wt,i,n+.29,a,0,0,0,e*.92,.23,t*.78),!!s)for(let o=0;o<3;o++){let l=i+(o-1)*e*.28;r.add("warmTimber",du,l,n+.75,a,0,0,0,.1,1.02,.1),r.add(o%2?"foliageEmerald":"foliageSage",jv,l,n+1.33,a,.1,.8*o,0,.49,.63,.52)}}function uu(r,e){let t=xt(),{width:i,depth:n,offset:a,setback:s,style:o}=r;if(t.add("champagneStone",wt,0,.14,0,0,0,0,i+.43,.29,n+.35),cu(t,i*.9,n-.72,2.12,0,.24,2),t.add("urbanCeramic",wt,0,2.5,0,0,0,0,i+.23,.3,n+.24),t.add("warmTimber",wt,0,2.39,n*.47,0,0,0,i*.84,.17,.47),t.add("signalAmber",wt,0,2.31,n*.48,0,0,0,i*.69,.054,.21),e){t.add("windowDark",wt,0,.98,n*.5-.2,0,0,0,1.54,1.8,.17),t.add("bronzeSeal",wt,0,1,n*.51-.21,0,0,0,.08,1.72,.13);for(let p of[-n*.43,n*.43])for(let g=0;g<4;g++)t.add(g%3===0?"anodizedBlue":"urbanCeramic",du,(g/3-.5)*i*.91,1.31,p,0,0,0,.2,2.13,.2)}let c=2.53,h=i,u=n;for(let[p,g]of r.levels.entries()){h=i*s**p,u=n*.93**p;let y=a*p,f=1.64*g;if(cu(t,h-.23,u-.24,f,y,c,p*3+g),t.add("urbanCeramic",wt,y,c+f-.09,0,0,0,0,h+.22,.24,u+.2),t.add("anodizedBlue",wt,y,c+f+.095,0,0,0,0,h*.9,.14,u*.94),(o==="garden"||o==="arcade")&&hu(t,h*.83,.76,y,c+f+.17,u*.37,e),e){let m=o==="screen"?"bronzeSeal":o==="garden"?"warmTimber":"urbanCeramic",x=Math.max(3,Math.round(h/1.45));for(let v of[-1,1]){for(let M=1;M<g;M++){let P=c+M*1.64;t.add("urbanCeramic",wt,y,P,v*(u*.5-.05),0,0,0,h*1.015,.096,.3),o==="terrace"&&M%2===0&&(t.add("anodizedBlue",wt,y+h*(v*.12),P+.11,v*u*.51,0,0,0,h*.65,.14,.91),t.add("urbanCeramic",wt,y+h*(v*.12),P+.41,v*(u*.51+.43),0,0,0,h*.65,.09,.1))}for(let M=0;M<=x;M++){let P=y+(M/x-.5)*(h-.3);t.add(m,wt,P,c+f*.51,v*u*.49,0,v*.12,0,.1,f*.95,o==="screen"?.45:.18)}}}c+=f}let d=a*(r.levels.length-1);return o==="screen"?(t.add("anodizedBlue",wt,d,c+.48,0,0,0,0,h*.48,.94,u*.4),t.add("solarCell",wt,d,c+.77,-u*.14,.28,0,0,h*.66,.13,u*.65),t.add("signalIce",wt,d,c+.31,u*.4,0,0,0,h*.47,.13,.15)):(t.add("urbanCeramic",wt,d-h*.16,c+.56,-u*.11,0,0,0,h*.43,.9,u*.4),t.add("windowDark",wt,d-h*.16,c+.65,u*.11,0,0,0,h*.34,.63,.19),e&&(t.add("hullLouvers",wt,d+h*.19,c+.37,-u*.15,0,.15,0,h*.26,.52,u*.3),hu(t,h*.68,.86,d,c+.15,u*.33,!0))),t.build()}function mu(){return Object.fromEntries(Object.entries(fu).map(([r,e])=>[r,{near:uu(e,!0),far:uu(e,!1)}]))}function gu(r,e,t,i){let n=[[[14.1,["galleryWing","belvedere","townhouses"]],[28.4,["gallery","orchard","studio","duplex"]],[39.9,["observatory","studio","belvedere","conservatory"]],[20.9,["townhouses","belvedere","galleryWing"]],[34.1,["belvedere","galleryWing","townhouses"]]],[[11.4,["galleryWing","townhouses","belvedere"]],[26.9,["studio","gallery","duplex","conservatory"]],[18.9,["townhouses","belvedere","galleryWing"]]],[[10.7,["belvedere","conservatory","galleryWing"]],[22.4,["orchard","gallery","conservatory","townhouses"]],[16.1,["galleryWing","belvedere","conservatory"]]]];for(let a of r){let s=a.id===0?132:a.id===1?127:121;for(let[o,[l,c]]of n[a.id].entries())for(let h of[-1,1])for(let u=0;u<s;u++){let d=u*79+o*317+a.id*443+(h>0?165:0);if((u+o*3)%12===0)continue;let p=(u+o*.38+(h>0?.29:0)+Math.sin(d*2.9)*.17)*pu/s;if(Math.abs(uc(p))<.085||Math.abs(uc(p-Math.PI))<.105)continue;let g=c[(u*11+Math.floor(u/3)+o*2+a.id+(h>0?2:0))%c.length],y=fu[g],f=.84+d%11*.028,m=h*(l+Math.sin(d*1.1)*.42),x=(y.width*.5+.65)*f,v=(y.depth*.5+.64)*f;Math.abs(m)+x>a.width*.5-.56||i(a.id,p,m,x,v)||e[a.id].some(P=>Math.abs(m-P.u)>=x+P.halfX+.8?!1:Math.abs(uc(P.theta-p))*a.radius<v+P.halfZ+1.03)||t(g,a.id,p,m,h>0?Math.PI:0,f,d)}}}var qv=new Ce,vu=Math.PI*2,Yv=Math.PI*.5,yu={twistedTwins:[13.8,10.6],forestCanopy:[12.3,12.1],helicalSpire:[12.8,12.8],sailMall:[14.8,11.2],atriumCube:[13.4,13.4],megaTimber:[12,12],starSailHotel:[13.4,10.9],starshipDrydock:[15.3,12.5],luxuryMidriseA:[10.7,9.5],luxuryMidriseB:[10.7,9.7],bioDomePlaza:[13.7,11.3]},at=(r,e,t,i,n,a,s,o,l=0,c=0)=>r.add(e,qv,t,i,n,0,l,c,a,s,o);function nr(r,e,t,i,n,a,s,o,l=0,c=0){for(let h=0;h<n;h++){let u=(h+.5)*vu/n;at(r,e,l+t*Math.cos(u),i,c+t*Math.sin(u),a,s,o,-u)}}function Zv(r){let e=xt(),[t,i]=yu[r];for(let n of[-1,1])at(e,"anodizedBlue",t*n*.47,.47,0,.2,.12,i*.64),at(e,"signalAmber",t*n*.49,.53,i*.26,.11,.08,i*.13),at(e,"urbanCeramic",t*n*.3,.92,i*.48,t*.18,.42,.62),at(e,"foliageSage",t*n*.3,1.15,i*.48,t*.16,.23,.49);for(let n=-2;n<=2;n++)at(e,"urbanCeramic",n*t*.12,.65,i*.49,t*.078,.072,.72);switch(r){case"twistedTwins":for(let n of[-1,1]){at(e,"anodizedBlue",0,22.08,n*1.11,6.25,.18,.14);for(let a=-4;a<=4;a++)at(e,"urbanCeramic",a*.64,23.22,n*1.06,.12,2.47,.14)}break;case"forestCanopy":for(let n of[-1,1])nr(e,"urbanCeramic",3.9,26.59,16,.11,.71,.12,n*6.5),nr(e,"signalAmber",3.89,25.96,12,.14,.12,.47,n*6.5);nr(e,"urbanCeramic",5.01,29.36,20,.13,.75,.13);break;case"helicalSpire":for(let[n,a]of[[3.6,5.15],[8.7,4.24],[14.1,3.38],[19.4,2.62]])nr(e,"bronzeSeal",a,n,12,.42,.55,.27);break;case"sailMall":for(let n of[-1,1])for(let a=-4;a<=4;a++)at(e,a%3===0?"signalAmber":"urbanCeramic",a*1.45,2.75,n*4.37,.27,.33,.29),at(e,"bronzeSeal",a*1.45,1.46,n*4.38,.11,2.32,.16);break;case"atriumCube":for(let n of[-1,1])for(let a=-2;a<=2;a++)at(e,"anodizedBlue",a*1.98,2.78,n*4.4,.12,3.4,.2),at(e,"urbanCeramic",n*4.4,2.78,a*1.98,.2,3.4,.12);break;case"megaTimber":for(let n=0;n<11;n++){let a=4.55*(1-n/11*.44)+.38;nr(e,"warmTimber",a,3.13+n*2.35,16,.1,.55,.12)}break;case"starSailHotel":for(let n of[-1,1])for(let a=0;a<10;a++){let s=-3.63+.3*a,o=4.45+a*2.66;at(e,"windowDark",s,o,n*2.98,1.13,.3,.12,0,-.09),at(e,"bronzeSeal",s,o-.2,n*3.04,1.28,.105,.14,0,-.09)}break;case"starshipDrydock":for(let n of[-5.04,5.04]){for(let a=-2;a<=2;a++)at(e,"anodizedBlue",a*2.3,10.68,n,2.93,.32,.31,0,(a%2?-1:1)*.4),at(e,"signalAmber",a*2.3,.98,n,.55,.16,.18);at(e,"safetyStripe",0,.56,n,11.8,.12,.45)}break;case"luxuryMidriseA":case"luxuryMidriseB":for(let n of[-1,1]){for(let a=-3;a<=3;a++)at(e,"warmTimber",a*1.28,1.38,i*n*.45,.17,1.92,.24);at(e,"anodizedBlue",n*t*.35,.91,i*.46,.64,.26,.43)}break;case"bioDomePlaza":nr(e,"urbanCeramic",3.92,.92,24,.19,.54,.23),nr(e,"warmTimber",4.42,.82,8,.55,.24,1),nr(e,"signalIce",3.9,1.15,12,.15,.09,.26);break}return e.build()}function Kv(r){let e=xt(),[t,i]=yu[r];at(e,"urbanCeramic",0,.45,0,t,.9,i);let n=(c,h,u,d,p,g,y,f=9,m=1)=>{let x=new Ve(p,g,y,f);e.add(c,x,h,u,d,0,0,0,1,1,m),x.dispose()},a="urbanGlass",s="urbanCeramic",o="champagneStone",l="anodizedBlue";if(r==="twistedTwins"){for(let[c,h]of[[-3.25,32],[3.25,27]]){n(a,c,3.8+h/2,0,1.5,2.62,h,8,.84);for(let u=0;u<4;u++)n(s,c,6+u*h/4.2,0,2.68-u*.25,2.68-u*.25,.22,8,.84);n(s,c,h+5.4,0,.07,.26,4.3,5)}at(e,l,0,23.05,0,6.8,2,2)}else if(r==="forestCanopy"){n(a,0,14.4,0,2.5,3.5,24);for(let[c,h,u]of[[-6.5,25.7,4],[6.5,25.7,4],[0,28.3,5.1]])n(s,c,h,0,u,u*.26,2.1,10),n("foliageSage",c,h+1.1,0,u*.87,u*.87,.4,9),n(l,c,h+1.7,0,u*.4,u*.42,1.5,7)}else if(r==="helicalSpire"||r==="megaTimber"){let c=r==="helicalSpire"?40:29,h=r==="helicalSpire"?5.5:4.8;n(a,0,c*.5+.9,0,1.46,h,c,10);for(let u=0;u<7;u++){let d=h*(1-u*.094);n(r==="megaTimber"?o:s,0,3.1+u*c/7.5,0,d+.46,d+.42,.27,9)}n(s,0,c+3.4,0,.11,.35,r==="helicalSpire"?11:4,5)}else if(r==="starSailHotel"||r==="sailMall"){let c=r==="starSailHotel",h=new Kt,u=c?35:15;h.moveTo(-t*.47,0),h.quadraticCurveTo(-t*.27,u*.71,t*.46,u),h.quadraticCurveTo(t*.45,u*.37,t*.38,0),h.lineTo(-t*.47,0);let d=new ri(h,{depth:i*.56,bevelEnabled:!1,curveSegments:4});e.add(s,d,0,.7,-i*.28),d.dispose(),at(e,a,-t*.1,u*.23,0,t*.53,u*.35,i*.58),c&&n(s,t*.39,41.1,0,.03,.2,10.8,5)}else if(r==="atriumCube"||r.startsWith("luxury")){let c=r==="atriumCube",h=c?19.5:14.4;at(e,a,0,h/2+1,0,t*(c?.76:.88),h,i*.82);for(let u=0;u<5;u++)at(e,s,0,3.3+h*.18*u,0,t*(1-u*.04),.25,i*(.95-u*.04));at(e,c?l:a,-t*.12,h+1.5,0,t*.63,3.96,i*.67)}else if(r==="bioDomePlaza"){let c=new st(3.9,10,5,0,vu,0,Yv);e.add(a,c,0,.78,0),c.dispose(),n("foliageSage",0,.75,0,4.2,4.4,.3,10)}else{for(let c of[-t*.43,t*.43])for(let h of[-i*.43,i*.43])at(e,s,c,5.96,h,.75,11.04,.79);at(e,l,0,11.35,0,t*.86,.54,i*.9),n(s,0,4.9,-.7,2.85,3.65,.78,9),at(e,"signalIce",0,10.96,i*.44,t*.75,.14,.18)}return e.build()}function _u(r){let e={};for(let[t,i]of Object.entries(r)){for(let[n,a]of Object.entries(Zv(t))){let s=i[n];s?(i[n]=Fi([s,a]),s.dispose(),a.dispose()):i[n]=a}e[t]={near:i,far:Kv(t)}}return e}var Jv={ivoryClad:[16777215,16314855,14806513,14279915,16182239],urbanCeramic:[16054002,12967144,13486518,11322571,15785153,14936042],urbanGlass:[15265529,16311498,13295592,14085090,15325391],curtainGlass:[16777215,13822713,15134448,16246729],emeraldGlass:[15792624,12050133,15005178,14806502],goldGlass:[16777215,16508361,15064532,13491170],champagneStone:[16777215,15655109,14868950,16051422]},Qv=[{range:29,triangles:26e3,threshold:60,skyline:109,interval:100},{range:55,triangles:79e3,threshold:43,skyline:84,interval:82},{range:108,triangles:238e3,threshold:31,skyline:56,interval:65}],$v=Object.fromEntries(Object.entries(Jv).map(([r,e])=>[r,e.map(t=>new me(t))]));function dc(r){let e=new ti;for(let t of Object.values(r.near))t.computeBoundingBox(),e.union(t.boundingBox);return e}function ey(r,e){let t=new Ce,i=[];for(let a of Object.values(e))for(let s of a){if(s.armId!==0||Math.atan2(Math.sin(s.theta),Math.cos(s.theta))<-.53||s.center.y>-127||Math.abs(s.center.z)>150)continue;let o=s.bounds.getSize(new w);if(o.y<4.5)continue;let l=t.clone();l.scale(o.x*.62,o.y*.82,o.z*.62),l.translate(0,o.y*.4,0),l.applyMatrix4(s.matrix),i.push(l)}if(t.dispose(),i.length===0)return;let n=new De(Fi(i),new Zt({colorWrite:!1,depthWrite:!1}));n.name="Static architecture shadow casters",n.castShadow=!0,r.add(n);for(let a of i)a.dispose()}function ty(r){let e=["urbanCeramic","champagneStone","anodizedBlue"].map(i=>r[i]).filter(Boolean),t={urbanCeramic:Fi(e)};return r.urbanGlass&&(t.urbanGlass=r.urbanGlass),t}function xu(r,e,t,i){let n=[],a=new dt;a.name="District buildings with adaptive architectural detail";let s=new w,o=0;for(let[y,f]of Object.entries(i)){if(!f.length)continue;o+=f.length;let m=t[y],x=dc(m),v=x.getBoundingSphere(new Yt),M=0,P=ty(m.far),S=["distant","far","near"].map(E=>Object.entries(E==="distant"?P:m[E]).map(([A,U])=>{E==="near"&&(M+=(U.index?.count||U.attributes.position.count)/3);let _=new ct(U,e[A],f.length);_.name=y+"/"+E+"/"+A,_.count=0,_.frustumCulled=!1,_.visible=!1,_.receiveShadow=E==="near"&&!e[A].transparent,_.instanceMatrix.setUsage(Qn);let b=$v[A];return b&&(_.setColorAt(0,b[0]),_.instanceColor.setUsage(Qn)),a.add(_),{mesh:_,colors:b}}));for(let E of f)E.center=s.copy(v.center).applyMatrix4(E.matrix).clone(),E.sphere=new Yt(E.center,v.radius*E.scale+1.3),E.cost=M,E.level=-1,E.previous=-2,E.bounds=x;n.push({list:f,meshes:S})}ey(a,i),r.add(a);let l=new tr,c=new Ie,h=new w,u=[],d={visible:0,detailed:0,nearTriangles:0},p=-1/0;function g(y,f,m,x,v=!1){let M=Qv[f];if(!v&&m-p<M.interval)return;p=m,y.updateMatrixWorld(),l.setFromProjectionMatrix(c.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse));let P=x/(2*Math.tan(Bt.degToRad(y.fov*.5)));u.length=0,d.visible=0,d.detailed=0,d.nearTriangles=0;for(let{list:S}of n)for(let E of S){if(E.level=-1,!l.intersectsSphere(E.sphere))continue;let A=h.subVectors(E.center,y.position).length(),U=E.sphere.radius,_=Math.max(y.near,A-U),b=2*U*P/Math.max(A,1),L=M.skyline*(E.previous===0?1.12:1);E.level=_>59&&b<L?0:1,d.visible++;let D=E.previous===2?1.12:1;_<M.range*D&&b*D>M.threshold&&(E.priority=b/Math.max(7,_+10),u.push(E))}u.sort((S,E)=>E.priority-S.priority);for(let S of u)d.nearTriangles+S.cost>M.triangles&&iy(y,S)>13||(S.level=2,d.nearTriangles+=S.cost,d.detailed++);for(let{list:S,meshes:E}of n)if(S.some(A=>A.previous!==A.level)){for(let[A,U]of E.entries()){let _=0;for(let b of S)if(b.level===A){for(let{mesh:L,colors:D}of U)L.setMatrixAt(_,b.matrix),D&&L.setColorAt(_,D[Math.abs(b.seed)%D.length]);_++}for(let{mesh:b}of U)b.count=_,b.visible=_>0,_&&(b.instanceMatrix.needsUpdate=!0,b.instanceColor&&(b.instanceColor.needsUpdate=!0))}for(let A of S)A.previous=A.level}}return{total:o,stats:d,update:g}}function iy(r,e){return Math.max(0,e.center.distanceTo(r.position)-e.sphere.radius)}var ry={box:new Ce,round:new Ve(.5,.5,1,8),hex:new Ve(.5,.5,1,6),pebble:new hi(.5,0)},ny=new w(0,1,0),pc=16777215;function zi(){let r=new Map,e=new w,t=new qe,i=new me,n=new pt;function a(s,o,l,c,h,u,d,p=pc){let g=s+"/"+o;r.has(g)||r.set(g,{material:s,shape:o,placements:[]}),n.position.copy(l),n.scale.set(c,h,u),d?n.quaternion.copy(d):n.quaternion.identity(),n.updateMatrix(),r.get(g).placements.push({matrix:n.matrix.clone(),tint:p})}return{add:a,beam(s,o,l,c,h=c,u="box",d=pc){e.subVectors(l,o);let p=e.length();p<.001||(t.setFromUnitVectors(ny,e.multiplyScalar(1/p)),a(s,u,o.clone().lerp(l,.5),c,p,h,t,d))},build(s,o){let l=new dt;l.name=o;for(let{material:c,shape:h,placements:u}of r.values()){let d=new ct(ry[h],s[c],u.length),p=u.some(g=>g.tint!==pc);for(let g=0;g<u.length;g++){let y=u[g];d.setMatrixAt(g,y.matrix),p&&d.setColorAt(g,i.setHex(y.tint))}d.computeBoundingSphere(),l.add(d)}return l}}}var Mu=new w(0,0,1),ay=new w(0,1,0),bu=Math.PI*2,wr=(r,e,t)=>new w(r,e,t),ea=[15791609,12111578,13885162,15327180,10467790];function Su(r,e){let t=e.clone().addScaledVector(r,-e.dot(r)).normalize();return new qe().setFromRotationMatrix(new Ie().makeBasis(t,r,t.clone().cross(r)))}function sy(r,e){let t=[],i=[],n=new me;function a(c,h,u){n.setHex(u);for(let d of h){let p=c.clone().lerp(d,.965);p.addScaledVector(p.clone().normalize(),.83),t.push(p.x,p.y,p.z),i.push(n.r,n.g,n.b)}}r.forEach(([c,h,u],d)=>{let p=c.clone().add(h).add(u).divideScalar(3);if(!(d%8===1||d%8===4||d%8===5))for(let[g,[y,f]]of[[c,h],[h,u],[u,c]].entries()){let m=y.clone().lerp(f,.145),x=f.clone().lerp(y,.145),v=m.clone().lerp(p,.13),M=x.clone().lerp(p,.13),P=m.clone().add(x).add(v).add(M).multiplyScalar(.25);a(P,[m,x,M,m,M,v],ea[(d*7+g*3)%ea.length])}});let s=new $e;s.setAttribute("position",new He(t,3)),s.setAttribute("color",new He(i,3)),s.computeVertexNormals();let o=e.hullPorcelain.clone();o.vertexColors=!0,o.side=At;let l=new De(s,o);return l.name="Inset ceramic panels and pressure joints",l}function oy(r){let e=zi(),t=xt();for(let[n,a,s,o]of[[10.8,13.2,1.4,"hullPorcelain"],[9.35,15,.52,"bronzeSeal"],[8.25,14.8,.3,"anodizedBlue"],[7.88,14.9,.14,"signalIce"],[19,6.7,.52,"anodizedBlue"],[22.4,5.4,.38,"hullPorcelain"]]){let l=new Ze(n,s,6,48);t.add(o,l,0,0,a),l.dispose()}for(let n=0;n<6;n++){let a=n*bu/6,s=(l,c,h)=>wr(l*Math.cos(a)-c*Math.sin(a),l*Math.sin(a)+c*Math.cos(a),h),o=new qe().setFromAxisAngle(Mu,a);for(let l of[-1,1]){e.beam("anodizedBlue",s(13,l*4.8,6),s(43,l*7.4,7.5),1.3,1.05),e.beam("hullPorcelain",s(21,l*4.3,8),s(58,l*5.4,7),.75),e.beam("hullPorcelain",s(42,l*5.3,7),s(60,l*14,6.4),1.6),e.beam("bronzeSeal",s(18,l*4.75,9),s(43,l*6.2,8),.29,.29,"round"),e.add("hullLouvers","box",s(28,l*4.7,8),9.4,3.7,.65,o),e.add("hullPorcelain","box",s(22.3,l*3.1,8.6),6,2.6,1.7,o),e.add("safetyStripe","box",s(14.7,l*4,9.4),2.9,1.65,.12,o),e.add("signalAmber","box",s(55.8,l*6.1,7.2),1.95,.32,.44,o);for(let c=0;c<5;c++){let h=31+c*2.35;e.beam("hullPorcelain",s(h-.5,l*3.2,6),s(h+.95,l*6.4,7.3),.4)}}e.add("anodizedBlue","box",s(14,0,9.5),7,3.6,3.1,o),e.add("windowDark","box",s(14.2,0,11.1),3.65,1.85,.42,o),e.add("bronzeSeal","box",s(7.9,0,15.2),.75,2.1,.58,o),e.add("signalIce","box",s(38.3,0,6.2),3.6,.55,.55,o)}for(let n=0;n<18;n++){let a=n*bu/18,s=new qe().setFromAxisAngle(Mu,a);e.add("hullPorcelain","box",wr(11.2*Math.cos(a),11.2*Math.sin(a),15.1),1.2,.9,1.1,s),e.add(n%3===0?"signalAmber":"signalIce","box",wr(9*Math.cos(a),9*Math.sin(a),15.3),.46,.72,.3,s)}let i=e.build(r,"Orbital dock hardpoints and airlock locks");for(let[n,a]of Object.entries(t.build()))i.add(new De(a,r[n]));return i}function ly(r,e,t,i,n){let a=Su(t,wr(0,1,0)),s=(o,l,c)=>wr(o,l,c).applyQuaternion(a).add(i);r.add("anodizedBlue","box",s(0,0,0),18,2.65,7,a),r.add("hullPorcelain","box",s(0,1.5,0),16.5,.45,6.4,a,ea[n%5]),r.add("hullLouvers","box",s(0,1.75,0),11.5,.25,3.5,a);for(let o of[-1,1]){r.beam("anodizedBlue",s(o*2,1.8,0),s(o*30,4.3,0),1.2,1.45),r.beam("bronzeSeal",s(o*5,2.1,-3),s(o*28,4,-3),.42,.42,"round"),r.add("hullPorcelain","round",s(o*10,2.8,0),2.25,2.55,2.25,a);for(let l=0;l<3;l++){let c=o*(15+l*5.25),h=2.2+l*.42,u=n%3===0?"radiatorSkin":"solarCell";r.add("anodizedBlue","box",s(c,h,0),5,.53,19,a),r.add(u,"box",s(c,h+.34,0),4.72,.18,18.05,a),r.beam("hullPorcelain",s(c,h+.46,-8.7),s(c,h+.46,8.7),.16);for(let d of[-1,1])r.add("hullPorcelain","box",s(c,h+.26,d*9.25),4.7,.35,.45,a),e.add("signalAmber","box",s(c,h+.65,d*9.24),.6,.25,.27,a);for(let d=-2;d<=2;d++)e.add("hullPorcelain","box",s(c,h+.52,d*3.3),4.78,.12,.15,a)}}}function Eu(r,e,t,i,n,a,s){let o=zi(),l=Array.from({length:8},()=>zi()),c=x=>l[(x.x>0?1:0)+(x.y>0?2:0)+(x.z>0?4:0)];r.add(sy(a,e));for(let[x,[v,M]]of n.entries()){let P=v.clone().add(M).normalize(),S=c(P),E=M.clone().sub(v).normalize(),A=P.clone().cross(E),U=(L,D,N=0)=>v.clone().lerp(M,L).addScaledVector(P,D).addScaledVector(A,N),_=Su(P,E),b=ea[x%5];for(let L of[-1,1])o.beam("hullPorcelain",U(.055,1.3,L*1.46),U(.945,1.3,L*1.46),.36,.62,"box",b);for(let L=1;L<6;L++){let D=L/6;o.add(L%2?"anodizedBlue":"hullPorcelain","box",U(D,1.45),2,.75,4.8,_,b),S.add("bronzeSeal","hex",U(D,2.05,-1.63),.48,.35,.48,_),S.add("bronzeSeal","hex",U(D,2.05,1.63),.48,.35,.48,_)}if(x%3===0){o.beam("bronzeSeal",U(.09,1.9,2.3),U(.91,1.9,2.3),.3,.3,"round");for(let L=0;L<5;L++){let D=.08+L*.175;S.beam("anodizedBlue",U(D,-2.25,-1.3),U(D+.16,1.15,-1.3),.4,.4,"box")}}x%5===0&&o.add("signalAmber","box",U(.5,2),2.5,.28,.56,_)}for(let[x,v]of i.entries()){let M=v.clone().normalize(),P=c(M),S=new qe().setFromUnitVectors(ay,M);o.add("anodizedBlue","hex",v.clone().addScaledVector(M,1.55),7.2,1.85,7.2,S),o.add(x%4===0?"bronzeSeal":"hullPorcelain","hex",v.clone().addScaledVector(M,2.75),5.15,.65,5.15,S,ea[x%5]),o.add(x%7===0?"signalAmber":"signalIce","hex",v.clone().addScaledVector(M,3.18),1.8,.4,1.8,S),x%6===0&&P.add("hullLouvers","box",v.clone().addScaledVector(M,3.32),3.7,.25,1.25,S)}let h=[];for(let[x,[v,M,P]]of[[1,.4,.77],[-1,.4,-.77],[.85,-.4,-1],[-.85,-.4,1],[1,.72,-.45],[-1,.72,.45],[.45,-.72,1],[-.45,-.72,-1]].entries()){let S=wr(v,M,P).normalize();ly(o,c(S),S,S.clone().multiplyScalar(t-1.2),x),h.push(S.clone().multiplyScalar(t))}r.add(o.build(e,"Surface ribs, thermal tiles and external utility arrays"));let u=l.map((x,v)=>{let M=x.build(e,"Fine hull couplers and servicing details"),P=wr(v&1?1:-1,v&2?1:-1,v&4?1:-1).normalize();return r.add(M),{mesh:M,normal:P}}),d=oy(e),p=s.map(x=>{let v=new pt;return v.position.copy(x).multiplyScalar(t+1.5),v.lookAt(x.clone().multiplyScalar(t+120)),v.updateMatrix(),v.matrix}),g=new dt;g.name="Orbital dock hardpoints and airlock locks";let y=new Ie,f=new Ie;for(let x of d.children){let v=x.isInstancedMesh?x.count:1,M=new ct(x.geometry,x.material,v*p.length);for(let[P,S]of p.entries())for(let E=0;E<v;E++)x.isInstancedMesh?x.getMatrixAt(E,y):y.identity(),M.setMatrixAt(P*v+E,f.multiplyMatrices(S,y));M.computeBoundingSphere(),g.add(M),x.isInstancedMesh&&x.dispose()}r.add(g);let m=new w;return{panels:a.length,edges:n.length,docks:s.length,arrays:h.length,update(x,v){m.copy(x.position).normalize().multiplyScalar(t);let P=x.position.length()>230&&m.distanceTo(x.position)<[40,113,158][v];for(let{mesh:S,normal:E}of u)S.visible=P&&E.dot(m)>t*(v===2?.43:.56)}}}var Tr=Math.PI*2,wu=new w(0,1,0),fc=(r,e,t)=>new w(r,e,t),ta=[15593710,13227739,15984338,10335941,14477028];function cy(r,e,t,i,n,a){for(let s of[-1,1]){let o=s*n*.0375,l=s*(n*.038+2.3),c=ta[a%ta.length];if(r.add("hullPorcelain","box",t(o,.12,0),.32,.32,13.85,i,c),r.add("signalAmber","box",t(o*.99,.275,.9),.13,.06,2.6,i),a%2===0){r.add("urbanCeramic","box",t(l,.29,0),2.7,.56,6.5,i,c),r.add("foliageEmerald","box",t(l,.62,0),2.32,.22,6.02,i);for(let h of[-1.9,.1,2]){let u=.72+(a+4+h)%3*.12;e.add("charredTimber","round",t(l,1.5,h),.17,1.9,.17,i),r.add(a%3?"foliageSage":"foliageTeal","pebble",t(l+s*.16,2.5,h),2.1*u,2.46*u,2.2*u,i,c),e.add("foliageEmerald","pebble",t(l-s*.36,2.15,h+.17),1.36,1.11,1.52,i)}}else r.add("champagneStone","box",t(l,.18,0),2.45,.23,3.75,i),e.add("warmTimber","box",t(l-s*.55,.59,0),.72,.17,2.85,i),e.add("anodizedBlue","box",t(l-s*.26,.45,.95),.64,.55,.2,i),e.add("anodizedBlue","box",t(l-s*.26,.45,-.95),.64,.55,.2,i);a%3===0&&(e.add("anodizedBlue","round",t(o+s*.53,.68,2.6),.13,1.1,.13,i),e.add("windowDark","box",t(o+s*.53,1.35,2.6),.4,.38,.68,i),e.add("signalAmber","box",t(o+s*.53,1.41,2.6),.22,.1,.71,i))}if(a%6===2){let s=n*.085+2.5;r.add("champagneStone","box",t(0,.29,0),s*1.6,.64,2.8,i);for(let o of[-1.25,1.25]){e.beam("anodizedBlue",t(-s*.76,1.16,o),t(s*.76,1.16,o),.12);for(let l=0;l<7;l++)e.add("hullPorcelain","box",t((l-3)*s*.24,.86,o),.12,.69,.12,i)}for(let o of[-1,1])for(let l=0;l<5;l++)e.add("hullPorcelain","box",t(o*n*(.082+l*.023),.072,0),n*.011,.032,2.55,i)}}function Tu(r,e,t,i){let n=zi(),a=zi(),s=[],o=0;for(let l of t){let h=Tr/96,u=l.width*.5;for(let d=0;d<8;d++){let p=zi(),g=i(l.id,(d*12+5.5)*h,0,0).pos;for(let f=0;f<12;f++){let m=d*12+f,x=i(l.id,m*h,0,.1),v=(S,E,A)=>fc(S,E,A).applyQuaternion(x.quat).add(x.pos),M=l.radius*h,P=u-.45;o++;for(let S of[-1,1]){let E=S*P,A=S*u*.71,U=ta[(m*7+l.id*3+(S>0?3:0))%ta.length];n.add("anodizedBlue","box",v(E,-1.8,0),1.55,2.55,M-.82,x.quat),n.add("hullPorcelain","box",v(E+S*.79,-1.1,0),.42,1.49,M-1.37,x.quat,U),n.add("windowDark","box",v(E+S*1.04,-1.39,0),.18,.77,M*.48,x.quat),n.add("hullPorcelain","box",v(E,.89,0),.17,.16,M-.65,x.quat),a.add("hullPorcelain","box",v(A,-9.4,0),4.1,1.75,M-.93,x.quat,U),a.add("anodizedBlue","box",v(S*u*.41,-11.7,0),u*.4,1.06,M-1.15,x.quat,U),a.beam("hullPorcelain",v(E,-2.5,-M*.46),v(A,-8.9,M*.44),1.1,.75),a.beam("anodizedBlue",v(A,-9.8,-M*.46),v(S*u*.38,-11.5,M*.45),.85,.85),a.beam("bronzeSeal",v(A+S*1.6,-10.39,-M*.5),v(A+S*1.6,-10.39,M*.5),.36,.36,"round"),a.add(m%5===0?"signalAmber":"signalIce","box",v(A,-10.36,0),1.9,.26,M*.22,x.quat),m%2===0&&(a.add("hullLouvers","box",v(S*u*.48,-12.42,0),u*.23,.43,M*.66,x.quat),a.add("safetyStripe","box",v(S*u*.69,-10.33,-1.7),2.15,.16,1.39,x.quat));for(let _=-2;_<=2;_++)p.add("anodizedBlue","box",v(E,.47,_*M/5),.17,.99,.2,x.quat),p.add("hullPorcelain","box",v(E+S*1.12,-1.42,_*M/8),.14,.97,.19,x.quat)}m%3===0&&(a.add("anodizedBlue","hex",v(0,-13,0),5.8,2.1,4.4,x.quat),a.add("hullPorcelain","hex",v(0,-14.19,0),4.9,.55,3.35,x.quat),p.add("hullLouvers","box",v(0,-14.56,0),2.45,.21,1.8,x.quat)),m%48>1&&m%48<47&&cy(n,p,v,x.quat,l.width,m+l.id)}let y=p.build(e,`Deck ${l.id+1} sector ${d+1} hardware`);r.add(y),s.push({close:y,mid:g})}}return r.add(n.build(e,"Streets, promenades, quay walls and edge rails")),r.add(a.build(e,"Ring undersides, bracing and utility galleries")),{structuralBays:o,update(l,c){let h=[36,72,119][c];for(let{close:u,mid:d}of s)u.visible=d.distanceToSquared(l.position)<(h+45)**2}}}function Ru(r,e){let t=zi();for(let[i,[n,a]]of[[42,6],[54,-8],[76,-2]].entries()){let s=i===2?36:28;for(let o=0;o<s;o++){let l=o*Tr/s,c=(u,d,p=0)=>fc(Math.cos(l)*u-Math.sin(l)*p,a+d,Math.sin(l)*u+Math.cos(l)*p),h=new qe().setFromAxisAngle(wu,-l);t.add("anodizedBlue","box",c(n,-1.65),6.9,1.85,n*Tr/s*.77,h),t.add("hullPorcelain","box",c(n,-2.86),7.1,.53,n*Tr/s*.74,h,ta[o%5]),t.add("windowDark","box",c(n+3.56,-1.68),.49,1.04,n*Tr/s*.6,h),t.add(o%4===0?"signalAmber":"signalIce","box",c(n+3.84,-1.25),.16,.17,n*Tr/s*.54,h),o%4===0&&(t.add("hullLouvers","box",c(n,-3.22),3,.22,3.95,h),t.beam("bronzeSeal",c(n-5.15,-3.03,-.68),c(n+3.5,-3.3,-.68),.4,.4,"round"))}}for(let i=0;i<12;i++){let n=i*Tr/12,a=(o,l)=>fc(Math.cos(n)*o,l,Math.sin(n)*o),s=new qe().setFromAxisAngle(wu,-n);t.beam("hullPorcelain",a(16.6,-39),a(25.4,-2),.8,1.3),t.beam("hullPorcelain",a(25.4,-2),a(16.2,41),.8,1.3),t.add("urbanCeramic","box",a(26,2.2),4,4.7,3.5,s),t.add("windowDark","box",a(28.2,2.7),.65,1.68,2.7,s),t.add("safetyStripe","box",a(26.2,-.24),3.6,.18,1.2,s)}r.add(t.build(e,"Starport service decks, viewports, and berths"))}var Gi=258,ra=216,xi=[{id:0,name:"\u8D64\u9053\u6C34\u5CB8\u90FD\u6703\u4E3B\u8EF8\uFF08Arm 0\uFF09",shortName:"\u8D64\u9053\u4E3B\u8EF8 Arm 0",width:88,radius:ra,rot:new qe().setFromEuler(new Ct(0,0,0))},{id:1,name:"\u5B50\u5348\u5929\u9802\u62F1\u81C2\uFF08Arm 1 \xB7 90\xB0\uFF09",shortName:"\u5782\u76F4\u62F1\u81C2 Arm 1",width:64,radius:ra-2,rot:new qe().setFromEuler(new Ct(0,Math.PI/2,0))},{id:2,name:"\u659C\u4EA4\u661F\u6E2F\u82B1\u5712\u81C2\uFF08Arm 2 \xB7 52\xB0\uFF09",shortName:"\u659C\u4EA4\u82B1\u81C2 Arm 2",width:54,radius:ra-4,rot:new qe().setFromEuler(new Ct(0,.78,.92))}],Cu=xi.map(r=>r.rot.clone().invert());function Rr(r,e){let t=r-e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function Jt(r,e,t=0,i=0){let n=xi[r],a=n.radius-i,s=new w(t,-a*Math.cos(e),-a*Math.sin(e)),o=new w(0,Math.cos(e),Math.sin(e)),l=new w(0,Math.sin(e),-Math.cos(e)),c=new w(1,0,0);s.applyQuaternion(n.rot),o.applyQuaternion(n.rot).normalize(),l.applyQuaternion(n.rot).normalize(),c.applyQuaternion(n.rot).normalize();let h=new Ie().makeBasis(c,o,l.clone().negate()),u=new qe().setFromRotationMatrix(h);return{pos:s,up:o,fwd:l,right:c,quat:u}}var ia=new w,Au=new w;function mn(r){let e=null;for(let t=0;t<xi.length;t++){let i=xi[t];ia.copy(r).applyQuaternion(Cu[t]);let n=Math.atan2(-ia.z,-ia.y),a=i.width*.5,s=Bt.clamp(ia.x,-a,a);Au.set(s,-i.radius*Math.cos(n),-i.radius*Math.sin(n));let o=ia.distanceTo(Au);if(!e||o<e.dist){let l=Jt(t,n,s,0);e={armId:t,name:i.name,shortName:i.shortName,theta:n,lateralU:s,dist:o,up:l.up,fwd:l.fwd,right:l.right,surfacePos:l.pos}}}return e}function ar(r,e,t,i,n,a=.55){let s=new Bn({map:e,color:n,transparent:!0,opacity:a,blending:Mr,depthWrite:!1}),o=new cs(s);return o.position.copy(t),o.scale.set(i,i,1),o.userData.baseOpacity=a,r.add(o),o}function hy(r){let e=new dt,t=new Zt({color:463139,side:Ut,depthWrite:!1,fog:!1,toneMapped:!1});new ys().load(new URL("./assets/nebula.jpg",document.baseURI).href,g=>{g.colorSpace=gt,t.map=g,t.color.setHex(16777215),t.needsUpdate=!0}),e.add(new De(new st(1650,64,40),t));let i=3200,n=new Float32Array(i*3),a=new Float32Array(i*3);for(let g=0;g<i;g++){let y=Math.random()*Math.PI*2,f=Math.acos(2*Math.random()-1),m=980+Math.random()*520;n[g*3]=m*Math.sin(f)*Math.cos(y),n[g*3+1]=m*Math.cos(f),n[g*3+2]=m*Math.sin(f)*Math.sin(y);let x=Math.random();a[g*3]=x>.72?1:.78,a[g*3+1]=x>.35?.96:.9,a[g*3+2]=x<.62?1:.86}let s=new $e;s.setAttribute("position",new _t(n,3)),s.setAttribute("color",new _t(a,3)),e.add(new Fn(s,new dn({size:2.9,vertexColors:!0,fog:!1,transparent:!0,opacity:.92})));let o=document.createElement("canvas");o.width=1024,o.height=512;let l=o.getContext("2d"),c=l.createLinearGradient(0,0,0,512);c.addColorStop(0,"#e2f1fc"),c.addColorStop(.24,"#6aa8d6"),c.addColorStop(.5,"#2e6a9c"),c.addColorStop(.76,"#508ebb"),c.addColorStop(1,"#e6f3fc"),l.fillStyle=c,l.fillRect(0,0,1024,512),l.fillStyle="rgba(255, 253, 248, 0.38)";for(let g=0;g<65;g++)l.beginPath(),l.ellipse(g*83%1024,48+g*41%416,75+g%5*28,12+g%4*6,.08,0,Math.PI*2),l.fill();let h=new Dt(o);h.colorSpace=gt;let u=new De(new st(300,48,36),new et({map:h,roughness:.78,metalness:.05,fog:!1}));u.position.set(480,330,-760),e.add(u);let d=new De(new st(314,40,28),new Zt({color:10282239,transparent:!0,opacity:.24,side:Ut,fog:!1}));d.position.copy(u.position),e.add(d);let p=new De(new qn(360,485,72),new Zt({color:15656143,transparent:!0,opacity:.22,side:At,fog:!1}));return p.position.copy(u.position),p.rotation.set(1.22,.32,.2),e.add(p),r.add(e),{space:e,nebulaMat:t}}function uy(r,e,t,i){let n=new dt;n.name="Geodesic pressure shell";let a=new hi(Gi,2),s=a.attributes.position,o=new Map,l=[],c=new Set,h=[],u=[],d=ue=>{let G=`${ue.x.toFixed(1)},${ue.y.toFixed(1)},${ue.z.toFixed(1)}`;if(o.has(G))return o.get(G);let q=l.length;return l.push(ue.clone()),o.set(G,q),q},p=s.count/3,g=new w,y=new w,f=new w;for(let ue=0;ue<p;ue++){g.fromBufferAttribute(s,ue*3),y.fromBufferAttribute(s,ue*3+1),f.fromBufferAttribute(s,ue*3+2);let G=d(g),q=d(y),te=d(f);u.push([l[G],l[q],l[te]]);for(let[he,Te]of[[G,q],[q,te],[te,G]]){let j=he<Te?`${he}_${Te}`:`${Te}_${he}`;c.has(j)||(c.add(j),h.push([l[he],l[Te]]))}}a.dispose();let m=new Ve(.95,.95,1,6),x=new ct(m,e.hullRibs,h.length),v=new pt,M=new w(0,1,0),P=new w;for(let ue=0;ue<h.length;ue++){let[G,q]=h[ue];P.subVectors(q,G);let te=P.length();v.position.copy(G).add(q).multiplyScalar(.5),v.quaternion.setFromUnitVectors(M,P.normalize()),v.scale.set(1,te,1),v.updateMatrix(),x.setMatrixAt(ue,v.matrix)}n.add(x);let S=new Ve(2.6,2.2,2,6),E=new ct(S,e.ivoryClad,l.length),A=new st(1.15,8,8),U=new ct(A,e.glowPearl,l.length);for(let ue=0;ue<l.length;ue++)v.position.copy(l[ue]),v.quaternion.setFromUnitVectors(M,l[ue].clone().normalize().negate()),v.scale.set(1,1,1),v.updateMatrix(),E.setMatrixAt(ue,v.matrix),v.position.copy(l[ue]).multiplyScalar(1.006),v.updateMatrix(),U.setMatrixAt(ue,v.matrix);n.add(E,U);let _=new Ze(Gi-1.2,1.84,10,112),b=new Ze(Gi+1.1,.34,6,112);for(let ue of[[0,0,0],[0,Math.PI/2,0],[Math.PI/2,0,0]]){let G=new De(_,e.ivoryClad);G.rotation.set(...ue);let q=new De(b,e.glowCyan);q.rotation.set(...ue),n.add(G,q)}let L=[new w(0,1,0),new w(0,-1,0),new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1)],D=(ue,G=!1)=>{let q=new dt;q.position.copy(ue).multiplyScalar(Gi+1.5),q.lookAt(ue.clone().multiplyScalar(Gi+120));let te=G?42:34;q.add(new De(new Ze(te,2.4,10,48),e.ivoryClad),new De(new Ze(te*.72,1.1,8,36),e.titaniumFrame),new De(new Ze(te*.66,.65,6,48),e.glowCyan),new De(new Ze(te*.44,.45,6,36),e.glowWarm));let he=6;for(let $=0;$<he;$++){let C=$/he*Math.PI*2,pe=new De(new Ce(3.2,te*1.42,1.4),e.ivoryClad);pe.position.set(Math.cos(C)*(te*.92),Math.sin(C)*(te*.92),4),pe.rotation.z=C+Math.PI/2,q.add(pe);let ae=new De(new Ce(.65,te*1.35,1.6),e.glowCyan);ae.position.set(Math.cos(C)*(te*.94),Math.sin(C)*(te*.94),4.5),ae.rotation.z=C+Math.PI/2,q.add(ae);for(let xe of[-1,1]){let de=new De(new Ce(1.4,te*.46,.9),e.titaniumFrame),Oe=Math.cos(C)*(te*1.25)+Math.cos(C+xe*.9)*(te*.16),we=Math.sin(C)*(te*1.25)+Math.sin(C+xe*.9)*(te*.16);de.position.set(Oe,we,4.2),de.rotation.z=C+Math.PI/2+xe*.85,q.add(de)}}let Te=G?26:36,j=new De(new Ve(.35,2.6,Te,6),e.ivoryClad);j.rotation.x=Math.PI/2,j.position.z=Te*.5+2,q.add(j);let ne=new De(new st(1.6,12,10),e.glowPearl);ne.position.z=Te+2.5,q.add(ne);let J=ue.clone().multiplyScalar(Gi+Te+5);return ar(i,e.glowTex,J,38,12120831,.52),q},N=new dt,H=new Map;L.forEach((ue,G)=>{let q=D(ue,G===5);q.updateMatrixWorld(!0);for(let te of q.children)H.has(te.material)||H.set(te.material,[]),H.get(te.material).push(te.geometry.clone().applyMatrix4(te.matrixWorld)),te.geometry.dispose()});for(let[ue,G]of H)N.add(new De(Fi(G),ue)),G.forEach(q=>q.dispose());n.add(N);let B=Eu(n,e,Gi,l,h,u,L),K=new ii({transparent:!0,depthWrite:!1,side:At,uniforms:{uSunDir:{value:t.clone().normalize()},uZenithColor:{value:new me(2054533)},uHorizonColor:{value:new me(8969458)},uSunColor:{value:new me(16773586)},uRimBoost:{value:1}},vertexShader:`
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 uSunDir;
      uniform vec3 uZenithColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunColor;
      uniform float uRimBoost;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      void main() {
        vec3 n = normalize(vWorldPos);
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float facing = abs(dot(viewDir, n));
        float fresnel = pow(1.0 - facing, 2.6);
        float sunDot = max(0.0, dot(n, uSunDir));
        float halo = pow(sunDot, 6.0) * 0.26 + pow(sunDot, 32.0) * 0.37;

        // Delicate crystalline ice-lattice shimmer across the glass sphere
        float latLines = abs(sin(acos(clamp(n.y, -1.0, 1.0)) * 24.0));
        float lonLines = abs(sin(atan(n.z, n.x) * 24.0));
        float frostGrid = smoothstep(0.985, 1.0, max(latLines, lonLines)) * 0.11;

        // Outside view gets luminous pearlescent snowflake edge glow; inside view stays crystal-clear & airy
        bool outside = length(cameraPosition) > 265.0;
        vec3 col = mix(uZenithColor, uHorizonColor, 0.36 + 0.52 * fresnel);
        col += vec3(0.76, 0.95, 1.0) * (fresnel * 0.72 * uRimBoost + frostGrid);
        col += uSunColor * halo;

        float baseAlpha = outside ? (0.022 + fresnel * 0.36 + frostGrid * 0.52) : (0.032 + fresnel * 0.20 + halo * 0.18 + frostGrid * 0.24);
        gl_FragColor = vec4(col, clamp(baseAlpha, 0.016, 0.47));
      }
    `});n.add(new De(new st(Gi+1.2,56,36),K));let V=new ii({transparent:!0,depthWrite:!1,blending:Mr,side:Ut,fog:!1,uniforms:{uColor:{value:new me(10217727)},uStrength:{value:.36}},vertexShader:`
      varying vec3 vNormalW;
      varying vec3 vPosW;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vPosW = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uStrength;
      varying vec3 vNormalW;
      varying vec3 vPosW;
      void main() {
        vec3 viewDir = normalize(cameraPosition - vPosW);
        float rim = pow(clamp(1.0 - abs(dot(viewDir, vNormalW)), 0.0, 1.0), 3.4);
        float distFade = smoothstep(262.0, 320.0, length(cameraPosition));
        gl_FragColor = vec4(uColor, rim * uStrength * distFade);
      }
    `}),re=new De(new st(Gi+21,44,28),V);n.add(re);let ce=new Zt({color:16774105,transparent:!0,opacity:.045,blending:Mr,depthWrite:!1,side:At}),ye=new dt;for(let[ue,G,q,te,he,Te]of[[0,0,0,26,80,340],[-46,20,-28,16,52,310],[42,-16,26,18,56,320]]){let j=new De(new Ve(te,he,Te,22,1,!0),ce);j.position.set(ue,G,q),ye.add(j)}let Ne=(ue,G)=>{K.uniforms.uSunDir.value.copy(ue).normalize(),G&&(K.uniforms.uZenithColor.value.setHex(G.domeZenith),K.uniforms.uHorizonColor.value.setHex(G.domeHorizon),K.uniforms.uSunColor.value.setHex(G.sunHex),V.uniforms.uColor.value.setHex(G.coronaHex),ce.color.setHex(G.sunHex),ce.opacity=G.beamOpacity*.62),ye.position.copy(ue).multiplyScalar(84),ye.quaternion.setFromUnitVectors(new w(0,1,0),ue.clone().normalize())};return Ne(t),n.add(ye),r.add(n),{exterior:B,updateSunBeams:Ne,update(ue,G){B.update(ue,G);let q=ue.position.length();re.visible=G!==0&&q>270,ye.visible=G>0&&q<285}}}function dy(r,e,t){let i=new dt,n=xt(),a=[new Y(1.2,-56),new Y(6.5,-40),new Y(13.5,-20),new Y(20,-4),new Y(22.5,4),new Y(16,22),new Y(10.5,42),new Y(2.2,58)],s=new ci(a,30);n.add("curtainGlass",s,0,0,0),s.dispose();for(let c=0;c<12;c++){let h=c/12*Math.PI*2,u=new Ce(1.1,96,4.8);n.add("ivoryClad",u,Math.cos(h)*16.5,0,Math.sin(h)*16.5,0,-h,0),u.dispose()}for(let[c,h,u]of[[-26,17,"ivoryClad"],[-14,24,"titaniumFrame"],[0,31,"ivoryClad"],[14,25,"titaniumFrame"],[28,17,"ivoryClad"],[40,11,"brushedGold"]]){let d=ui(h,2,h,.16,34);n.add(u,d,0,c-1,0),d.dispose();let p=new Ze(h+.35,.3,8,44);n.add(c===0?"glowWarm":"glowCyan",p,0,c,0,Math.PI/2,0,0),p.dispose()}for(let[c,h,u]of[[42,6,2.1],[54,-8,2.4],[76,-2,3.4]]){let d=new Ze(c,u,10,76);n.add(c>70?"ivoryClad":"titaniumFrame",d,0,h,0,Math.PI/2,0,0),d.dispose();let p=new Ze(c+u*.85,.34,6,76);n.add("glowCyan",p,0,h,0,Math.PI/2,0,0),p.dispose();let g=c>70?8:6;for(let y=0;y<g;y++){let f=y/g*Math.PI*2+h*.04,m=Math.cos(f)*c,x=Math.sin(f)*c;if(c<70){let P=new Ce(c-18,1.9,2.8);n.add("ivoryClad",P,Math.cos(f)*(c*.5+8),h,Math.sin(f)*(c*.5+8),0,-f,0),P.dispose()}let v=ht(7.2,3.6,6.2,.45,.08);if(n.add("ivoryClad",v,m,h-1.7,x,0,-f,0),v.dispose(),c>70){let P=new st(2.9,14,10,0,Math.PI*2,0,Math.PI*.55);n.add("clearAtriumGlass",P,m,h+1.9,x),P.dispose(),ar(t,e.glowTex,new w(m,h+2.5,x),16,16770227,.4)}let M=new Ce(5.2,1,.35);n.add("glowWarm",M,Math.cos(f)*(c+3.1),h,Math.sin(f)*(c+3.1),0,-f+Math.PI/2,0),M.dispose()}}for(let[c,h,u]of[[0,-1,0],[0,1,0],[-1,0,0],[1,0,0],[0,0,1]]){let d=new w(c,h,u),p=ra-22,g=d.clone().multiplyScalar(22+p*.5),y=new qe().setFromUnitVectors(new w(0,1,0),d),f=new Ct().setFromQuaternion(y),m=new Ve(3.2,3.2,p,14);n.add("clearAtriumGlass",m,g.x,g.y,g.z,f.x,f.y,f.z),m.dispose();let x=new Ve(.65,.65,p,8);n.add("glowCyan",x,g.x,g.y,g.z,f.x,f.y,f.z),x.dispose();for(let v=48;v<ra-14;v+=36){let M=d.clone().multiplyScalar(v),P=new Ze(4.2,.54,8,18),S=new qe().setFromUnitVectors(new w(0,0,1),d),E=new Ct().setFromQuaternion(S);n.add("ivoryClad",P,M.x,M.y,M.z,E.x,E.y,E.z),P.dispose()}}let o=n.build();for(let[c,h]of Object.entries(o)){let u=new De(h,e[c]);u.receiveShadow=!0,i.add(u)}Ru(i,e),ar(t,e.glowTex,new w(0,0,0),65,12120319,.31),ar(t,e.glowTex,new w(0,58,0),32,15268351,.48),ar(t,e.glowTex,new w(0,-56,0),32,15268351,.48);let l=new De(new Ze(88,.55,8,72),e.glowWarm);return l.rotation.x=Math.PI/2+.1,i.add(l),r.add(i),{citadel:i,navHalo:l}}function py(r,e,t){let i=new dt,n=xt(),a=[new Y(.1,1.8),new Y(4.2,1.5),new Y(9.2,.75),new Y(11.6,.15),new Y(11.4,-.35),new Y(7.5,-1),new Y(.1,-1.2)],s=new ci(a,32);n.add("starshipHull",s,0,2.2,10.5),s.dispose();let o=new Ze(10.1,.22,6,36);n.add("glowWarm",o,0,2.35,10.5,Math.PI/2,0,0),o.dispose();let l=new Ve(1.6,2.9,1.1,18);n.add("ivoryClad",l,0,4.1,10.5),l.dispose();let c=ht(2.4,5.2,5.2,.25,.08);n.add("starshipHull",c,0,-2.2,4.2,.35,0,0),c.dispose();let h=new Ve(2.6,3.1,15.5,20);n.add("starshipHull",h,0,-2.6,-2.5,Math.PI/2,0,0),h.dispose();let u=new st(2.3,18,12);n.add("glowCyan",u,0,-2.6,5.1),u.dispose();let d=new Ze(2.55,.3,8,24);n.add("brushedGold",d,0,-2.6,5.1),d.dispose();for(let y of[-1,1]){let f=new Ce(.95,7.6,3.6);n.add("starshipHull",f,y*4.5,.4,-5,-.25,0,-y*.72),f.dispose();let m=new Ve(1.25,1.05,19.5,16);n.add("starshipHull",m,y*7.8,3.2,-7.8,Math.PI/2,0,0),m.dispose();let x=new st(1.26,14,12);n.add("glowWarm",x,y*7.8,3.2,2),x.dispose();let v=new Ce(.26,.68,15);n.add("glowCyan",v,y*9,3.2,-8.4),n.add("glowCyan",v,y*6.6,3.2,-8.4),v.dispose()}let p=n.build();for(let[y,f]of Object.entries(p))i.add(new De(f,e[y]));let g=ar(i,e.glowTex,new w(0,-2.6,6.2),14,9236223,.65);return i.scale.setScalar(1.32),r.add(i),i}function fy(r,e,t){let i=new dt;i.name="Gravity arm decks";let n=[];for(let a of xi){let s=new dt,o=320,l=a.width*.5,c=a.radius,h=a.radius+10.6,u=[],d=[],p=[];for(let H=0;H<=o;H++){let B=H/o*Math.PI*2,K=-c*Math.cos(B),V=-c*Math.sin(B);if(u.push(-l,K,V,l,K,V),d.push(0,H*.192,1,H*.192),H<o){let re=H*2,ce=re+1,ye=re+2,Ne=re+3;p.push(re,ye,ce,ce,ye,Ne)}}let g=new $e;g.setAttribute("position",new He(u,3)),g.setAttribute("uv",new He(d,2)),g.setIndex(p),g.computeVertexNormals();let y=new De(g,e.boulevardDeck);y.receiveShadow=!0,s.add(y);let f=new Ce(a.width+5.6,4.2,2.2),m=new ct(f,e.ivoryClad,64),x=new Ce(.42,.85,10.4),v=new ct(x,e.glowCyan,128),M=new Ce(a.width*.66,2.4,8.4),P=new ct(M,e.titaniumFrame,64),S=new Ce(a.width*.68,.45,7.6),E=new ct(S,e.glowWarm,64),A=new De(new Ze(h,2.4,8,96),e.titaniumFrame);A.rotation.y=Math.PI/2,s.add(A);let U=new pt;for(let H=0;H<64;H++){let B=H/64*Math.PI*2;U.position.set(0,-(c+2.8)*Math.cos(B),-(c+2.8)*Math.sin(B)),U.rotation.set(B,0,0),U.updateMatrix(),m.setMatrixAt(H,U.matrix),U.position.set(0,-(c+6.8)*Math.cos(B),-(c+6.8)*Math.sin(B)),U.updateMatrix(),P.setMatrixAt(H,U.matrix),E.setMatrixAt(H,U.matrix);for(let K=0;K<2;K++){let V=K===0?-(l-.3):l-.3;U.position.set(V,-(c-.55)*Math.cos(B),-(c-.55)*Math.sin(B)),U.rotation.set(B,0,0),U.updateMatrix(),v.setMatrixAt(H*2+K,U.matrix)}}s.add(m,v,P,E);let _=c-5.4,b=new De(new Ze(_,.36,8,120),e.ivoryClad);b.rotation.y=Math.PI/2,s.add(b);let L=new De(new Ze(_-.3,.14,6,120),e.glowCyan);L.rotation.y=Math.PI/2,s.add(L);let D=new Ve(.24,.38,5.5,8),N=new ct(D,e.ivoryClad,64);for(let H=0;H<64;H++){let B=H/64*Math.PI*2;U.position.set(0,-(c-2.7)*Math.cos(B),-(c-2.7)*Math.sin(B)),U.rotation.set(B,0,0),U.updateMatrix(),N.setMatrixAt(H,U.matrix)}if(s.add(N),a.id===0||a.id===1){let H=a.id===0?12:8,B=a.id===0?34:28,K=ht(B,.28,3,.3,.03),V=new Ve(1.6,1.6,B-2,12,1,!0,0,Math.PI);V.rotateZ(Math.PI/2);let re=new Ce(B-1,.1,.14),ce=new Map([[e.ivoryClad,[]],[e.clearAtriumGlass,[]],[e.glowWarm,[]]]),ye=new Ie,Ne=new Ie,ue=new w(1,1,1);for(let G=0;G<H;G++){let q=G/H*Math.PI*2+.11;if(Math.abs(Rr(q,Math.PI))<.18)continue;let te=Jt(a.id,q,0,10.2);Ne.compose(te.pos,te.quat,ue);for(let[he,Te,j,ne]of[[e.ivoryClad,K,0,0],[e.clearAtriumGlass,V,1.6,0],[e.glowWarm,re,-.04,1.52],[e.glowWarm,re,-.04,-1.52]])ye.copy(Ne).multiply(new Ie().makeTranslation(0,j,ne)),ce.get(he).push(Te.clone().applyMatrix4(ye))}for(let[G,q]of ce)i.add(new De(Fi(q),G)),q.forEach(te=>te.dispose());K.dispose(),V.dispose(),re.dispose()}s.quaternion.copy(a.rot),i.add(s),n.push({armId:a.id,railR:_,rot:a.rot})}for(let a of[0,Math.PI]){let s=Jt(0,a,0,.35),o=new dt;o.position.copy(s.pos),o.quaternion.copy(s.quat),o.add(new De(new Ve(15.5,16.2,.55,36),e.ivoryClad),new De(new Ve(11.8,12,.65,36),e.waterPool),new De(new Ze(12.2,.24,8,40),e.glowCyan).rotateX(Math.PI/2),new De(new Ze(15.6,.18,8,44),e.glowWarm).rotateX(Math.PI/2)),i.add(o),ar(t,e.glowTex,s.pos.clone().addScaledVector(s.up,3),32,11072255,.42)}return r.add(i),{maglevCurves:n}}function my(r,e,t){let n={..._u(lu()),...mu()},a=Object.fromEntries(Object.keys(n).map(S=>[S,[]])),s=Object.fromEntries(Object.entries(n).map(([S,E])=>[S,dc(E)])),o=xi.map(()=>[]),l=(S,E,A,U,_=0,b=1,L=0,D=!1)=>{let N=Jt(E,A,U,0),H=new qe().setFromAxisAngle(new w(0,1,0),_),B=N.quat.clone().multiply(H),K=new Ie().compose(N.pos,B,new w(b,b,b));a[S].push({matrix:K,seed:L,scale:b,armId:E,theta:A});let V=s[S],re=Math.max(Math.abs(V.min.x),Math.abs(V.max.x))*b,ce=Math.max(Math.abs(V.min.z),Math.abs(V.max.z))*b,ye=Math.abs(Math.cos(_)),Ne=Math.abs(Math.sin(_));if(o[E].push({theta:A,u:U,halfX:ye*re+Ne*ce,halfZ:Ne*re+ye*ce}),D){let G=Jt(E,A,U,(S==="helicalSpire"?49:S==="starSailHotel"?46:S==="forestCanopy"?32:24)*b).pos,q=S==="forestCanopy"||S==="sailMall"?16770227:11924223;ar(t,e.glowTex,G,15*b,q,.25)}};[["forestCanopy",.1,-20.5,.2,1.05,!0],["helicalSpire",.11,20.5,-.3,1.08,!0],["twistedTwins",.22,-20.5,0,1.03,!0],["sailMall",.23,21,Math.PI,1.05,!0],["atriumCube",.34,-21,0,1.04,!0],["starSailHotel",.35,21,Math.PI*.5,1.05,!0],["megaTimber",.46,-20.5,.4,1.04,!1],["bioDomePlaza",.47,20.5,0,1.06,!0],["luxuryMidriseA",-.11,-20.5,0,1.04,!1],["luxuryMidriseB",-.11,20.5,Math.PI,1.04,!1],["luxuryMidriseB",.58,-20.5,0,1.04,!1],["starshipDrydock",.59,21,Math.PI,1,!1],["helicalSpire",-.23,-20.5,0,1.02,!0],["forestCanopy",-.23,20.5,0,1.02,!0]].forEach(([S,E,A,U,_,b],L)=>l(S,0,E,A,U,_,L+1,b));let h=["luxuryMidriseA","twistedTwins","luxuryMidriseB","forestCanopy","helicalSpire","sailMall","atriumCube","megaTimber","starSailHotel","bioDomePlaza","luxuryMidriseA","starshipDrydock"],u=["luxuryMidriseA","luxuryMidriseB","bioDomePlaza","megaTimber","sailMall","forestCanopy","twistedTwins"];for(let S=0;S<40;S++){let E=S/40*Math.PI*2;if(!(Math.abs(Rr(E,0))<.09||Math.abs(Rr(E,Math.PI))<.16)&&E>=.68&&E<=Math.PI*2-.28)for(let U of[-1,1]){let _=h[(S*5+(U>0?3:0))%h.length],b=.88+(S*7+(U>0?2:5))%4*.08;l(_,0,E,U*20.5,U>0?Math.PI:0,b,S*13+U,S%5===0&&U>0)}if(S%2===0&&Math.abs(Rr(E,0))>.14&&Math.abs(Rr(E,Math.PI))>.18)for(let U of[-1,1]){let _=u[(S*3+(U>0?5:1))%u.length],b=.78+(S*5+U)%3*.07;l(_,0,E+.04,U*35.4,U>0?Math.PI:0,b,S*31+U,!1)}}for(let S=0;S<36;S++){let E=S/36*Math.PI*2;if(!(Math.abs(Rr(E,0))<.2||Math.abs(Rr(E,Math.PI))<.2))for(let A of[-1,1]){let U=h[(S*7+(A>0?1:4))%h.length],_=.86+(S*3+(A>0?1:3))%4*.09;l(U,1,E,A*19.6,A>0?Math.PI:0,_,S*17+A,S%6===0&&A>0)}}for(let S=0;S<30;S++){let E=S/30*Math.PI*2,A=["bioDomePlaza","sailMall","helicalSpire","twistedTwins","luxuryMidriseA","atriumCube","starSailHotel","forestCanopy"];for(let U of[-1,1]){let _=A[(S*3+(U>0?2:0))%A.length],b=.82+S*5%4*.08;l(_,2,E,U*16.8,U>0?Math.PI:0,b,S*23+U,S%7===0&&U>0)}}function d(S,E,A,U,_){let b=Jt(S,E,A,0),L=Math.min(7,.55*Math.hypot(U,_));for(let D of xi){if(D.id===S)continue;let N=b.pos.clone().addScaledVector(b.up,1.8).applyQuaternion(Cu[D.id]);if(Math.abs(N.x)<D.width*.5+L&&Math.abs(Math.hypot(N.y,N.z)-D.radius)<7.5+L)return!0}return!1}let p=Object.values(a).reduce((S,E)=>S+E.length,0);gu(xi,o,l,d);let g=new dt,y=xu(g,e,n,a),f=new Ve(.055,.085,3.4,6),m=new st(.24,8,8),x=[];for(let S=0;S<48;S++){let E=-.32+S*.026;for(let A of[-10.6,10.6])x.push({armId:0,th:E,u:A})}for(let S=0;S<28;S++){let E=.24+S*.042;for(let A of[-7.8,7.8])x.push({armId:1,th:E,u:A})}let v=new ct(f,e.ivoryClad,x.length),M=new ct(m,e.glowWarm,x.length),P=new w(1,1,1);for(let S=0;S<x.length;S++){let E=x[S],A=Jt(E.armId,E.th,E.u,1.7),U=Jt(E.armId,E.th,E.u,3.45);v.setMatrixAt(S,new Ie().compose(A.pos,A.quat,P)),M.setMatrixAt(S,new Ie().compose(U.pos,U.quat,P))}return g.add(v,M),r.add(g),{buildings:y,landmarkCount:p,archetypes:Object.keys(n).length}}function gy(r,e,t){let n=new ct(new kn(.26,1.35,4,8),e.ivoryClad,140),a=new ct(new Ce(.6,.14,.4),e.glowCyan,140),s=[];for(let b=0;b<140;b++){let D=b%5===0?84+b%7*6:110+b%12*8,N=(.032+b%8*.005)*(b%2===0?1:-1),H=b/140*Math.PI*2,B=b*37%100/100*Math.PI,K=b*53%100/100*Math.PI;s.push({radius:D,speed:N,phase:H,q:new qe().setFromEuler(new Ct(B,0,K))})}r.add(n,a);let o=18,l=new ct(new Ce(1.1,.85,8.6),e.ivoryClad,o),c=new ct(new Ce(1.18,.24,8.2),e.glowCyan,o),h=[];for(let b=0;b<o;b++){let L=t[b%t.length];h.push({curve:L,theta:b/o*Math.PI*2,speed:(.038+b%3*.009)*(b%2===0?1:-1)})}r.add(l,c);let u=210,d=new ct(new Ce(.68,.36,1.55),e.ivoryClad,u),p=new ct(new Ce(.56,.16,.26),e.glowWarm,u),g=new ct(new Ce(.74,.08,1.35),e.glowCyan,u),y=[];for(let b=0;b<u;b++){let L=b%3,D=b%2===0?1:-1,N=D*(7.15+b%4*.7),H=xi[L].width/88;y.push({armId:L,dir:D,u:N*H,theta:b*19%u/u*Math.PI*2,speed:(.022+b%5*.004)*D})}r.add(d,p,g);let f=520,m=new Float32Array(f*3),x=[];for(let b=0;b<f;b++){let L=Math.random()*Math.PI*2,D=Math.acos(2*Math.random()-1),N=45+Math.random()*168,H=N*Math.sin(D)*Math.cos(L),B=N*Math.cos(D),K=N*Math.sin(D)*Math.sin(L);m[b*3]=H,m[b*3+1]=B,m[b*3+2]=K,x.push({x:H,y:B,z:K,phase:Math.random()*Math.PI*2,spd:.25+Math.random()*.35})}let v=new $e;v.setAttribute("position",new _t(m,3));let M=new dn({map:e.glowTex,color:15137023,size:2.6,transparent:!0,opacity:.55,blending:Mr,depthWrite:!1}),P=new Fn(v,M);r.add(P);let S=new pt,E=new w,A=new w,U=new w(1,0,0);for(let b of[n,a,l,c,d,p,g])b.frustumCulled=!1,b.instanceMatrix.setUsage(Qn);function _(b,L,D,N){let H=xi[b],B=H.radius-N;S.position.set(D,-B*Math.cos(L),-B*Math.sin(L)).applyQuaternion(H.rot),S.quaternion.setFromAxisAngle(U,L).premultiply(H.rot),S.updateMatrix()}return function(L){for(let N=0;N<140;N++){let H=s[N],B=H.phase+L*H.speed,K=B+Math.sign(H.speed)*.03;E.set(Math.cos(B)*H.radius,0,Math.sin(B)*H.radius).applyQuaternion(H.q),A.set(Math.cos(K)*H.radius,0,Math.sin(K)*H.radius).applyQuaternion(H.q),S.position.copy(E),S.lookAt(A),S.updateMatrix(),n.setMatrixAt(N,S.matrix),a.setMatrixAt(N,S.matrix)}n.instanceMatrix.needsUpdate=!0,a.instanceMatrix.needsUpdate=!0;for(let N=0;N<o;N++){let H=h[N],B=H.theta+L*H.speed;_(H.curve.armId,B,0,5.95),l.setMatrixAt(N,S.matrix),c.setMatrixAt(N,S.matrix)}l.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0;for(let N=0;N<u;N++){let H=y[N],B=H.theta+L*H.speed;_(H.armId,B,H.u,.36),d.setMatrixAt(N,S.matrix),g.setMatrixAt(N,S.matrix),_(H.armId,B+H.dir*.0032,H.u,.36),p.setMatrixAt(N,S.matrix)}d.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,g.instanceMatrix.needsUpdate=!0;let D=v.attributes.position.array;for(let N=0;N<f;N++){let H=x[N];D[N*3]=H.x+Math.sin(L*H.spd+H.phase)*2.2,D[N*3+1]=H.y+Math.cos(L*H.spd*.8+H.phase)*2,D[N*3+2]=H.z+Math.sin(L*H.spd*.6+H.phase*1.4)*2.2}v.attributes.position.needsUpdate=!0}}function Pu(r,e,t){let i=hy(r),n=new dt;r.add(n);let a=uy(r,e,t,n),s=dy(r,e,n),o=py(r,e,n),l=fy(r,e,n),c=my(r,e,n),h=Tu(r,e,xi,Jt),u=gy(r,e,l.maglevCurves);return{counts:{buildings:c.buildings.total,landmarks:c.landmarkCount,archetypes:c.archetypes,shellPanels:a.exterior.panels,shellEdges:a.exterior.edges,docks:a.exterior.docks,arrays:a.exterior.arrays,deckBays:h.structuralBays},detailStats:c.buildings.stats,updateDetail(d,p,g,y,f=!1){c.buildings.update(d,p,g,y,f),h.update(d,p),a.update(d,p)},haloGroup:n,setHaloScale(d){n.children.forEach(p=>{p.material&&p.userData.baseOpacity!==void 0&&(p.material.opacity=Math.min(1,p.userData.baseOpacity*d))})},updateSun(d,p){a.updateSunBeams(d,p),i.nebulaMat.map&&i.nebulaMat.color.setHex(p?.id==="nocturne"?12112127:p?.id==="dawn"?16772830:16777215)},update(d){let p=d*.016%1,g=-230+p*360,y=26-Math.sin(p*Math.PI)*14,f=-28+Math.sin(p*Math.PI*2)*18;o.position.set(f,y,g),o.rotation.set(.03,.06*Math.cos(p*Math.PI),-.05*Math.sin(p*Math.PI)),s.navHalo.rotation.z=d*.06,u(d)}}}function Ar(r,e,t){let i=document.createElement("canvas");i.width=i.height=r;let n=i.getContext("2d");e(n);let a=new Dt(i);return a.wrapS=a.wrapT=qt,a.colorSpace=gt,a.anisotropy=t,a}function vy(r){let n=Ar(512,s=>{s.fillStyle="#050b13",s.fillRect(0,0,512,512);for(let o=0;o<8;o++)for(let l=0;l<8;l++){let c=(o*37+l*13+o*l*7)%29,h=l*64,u=o*64;if(!(c<18&&l!==o*3%8))continue;let p=s.createLinearGradient(h,u+7,h,u+52);p.addColorStop(0,c%4===0?"#8bbac2":"#e5b371"),p.addColorStop(.55,c%4===0?"#7299a6":"#b87441"),p.addColorStop(1,"#393740"),s.fillStyle=p,s.fillRect(h+6,u+7,50,45),s.fillStyle="#17202a",s.fillRect(h+25,u+32+c%10,19,20-c%10),s.fillRect(h+43,u+42,10,10),s.fillRect(h+29,u+7,3,45),s.fillStyle=c%4===0?"#b5e2e8":"#ffe2a6",s.fillRect(h+9,u+9,12+c%14,2)}},r);return{map:Ar(512,s=>{s.fillStyle="#8ea0aa",s.fillRect(0,0,512,512);for(let o=0;o<8;o++)for(let l=0;l<8;l++){let c=l*64,h=o*64;s.fillStyle="#394d60",s.fillRect(c+4,h+5,54,49),s.fillStyle="#58778a",s.fillRect(c+7,h+7,49,34),s.fillStyle="#294759",s.fillRect(c+7,h+36,49,16),s.fillStyle="#b3c0c4",s.fillRect(c+28,h+5,3,49),s.fillRect(c+1,h+57,62,4),s.fillStyle="#526879",s.fillRect(c+2,h+61,62,2)}},r),emissiveMap:n}}function yy(r){let e=Ar(256,s=>{s.fillStyle="#294c70",s.fillRect(0,0,256,256);for(let o=0;o<8;o++)for(let l=0;l<4;l++){let c=l*64,h=o*32;s.fillStyle=["#193757","#224268","#23365a"][(o*3+l*7+o*l)%3],s.fillRect(c+1,h+1,62,30),s.fillStyle="#496687";for(let u=3;u<62;u+=5)s.fillRect(c+u,h+2,1,28);s.fillStyle="#ac8e66",s.fillRect(c+31,h+1,1,30)}},r),t=Ar(128,s=>{s.fillStyle="#192735",s.fillRect(0,0,128,128);for(let o=0;o<128;o+=16)s.fillStyle="#7d98ae",s.fillRect(3,o,122,3),s.fillStyle="#3f5267",s.fillRect(3,o+3,122,5);s.fillStyle="#c0b3a0",s.fillRect(0,0,2,128),s.fillRect(126,0,2,128)},r),i=Ar(128,s=>{s.fillStyle="#273847",s.fillRect(0,0,128,128),s.fillStyle="#e7b770";for(let o=-128;o<128;o+=64)s.beginPath(),s.moveTo(o,0),s.lineTo(o+28,0),s.lineTo(o+156,128),s.lineTo(o+128,128),s.fill()},r),n=Ar(512,s=>{s.fillStyle="#8496a7",s.fillRect(0,0,512,512);for(let o=0;o<2;o++)for(let l=0;l<2;l++){let c=l*256,h=o*256,u=["#c1ced6","#d5dce1","#c9d4dc","#bbc9d3"][o*2+l];s.fillStyle=u,s.fillRect(c+4,h+4,248,247),s.strokeStyle="rgba(241,247,249,0.72)",s.lineWidth=2,s.strokeRect(c+5,h+5,245,243),s.strokeStyle="rgba(53,72,91,0.27)",s.lineWidth=1,s.strokeRect(c+9,h+9,237,235);for(let[d,p]of[[15,15],[240,15],[15,238],[240,238]])s.beginPath(),s.arc(c+d,h+p,2.6,0,Math.PI*2),s.fillStyle="#6b8095",s.fill(),s.fillStyle="#eff7f6",s.fillRect(c+d-1,h+p-1.8,2.7,1);s.fillStyle="rgba(48,72,88,0.17)",s.fillRect(c+18,h+223,27,2),s.fillRect(c+18,h+230,15,1.4)}for(let o=0;o<6800;o++){let l=(o*157+Math.floor(o/13)*83)%512,c=(o*79+Math.floor(o/7)*37)%512;s.fillStyle=o%2?"rgba(40,57,68,0.043)":"rgba(255,255,255,0.075)",s.fillRect(l,c,1+(o%4===0?1:0),1)}},r),a=Ar(256,s=>{s.fillStyle="#778e9e",s.fillRect(0,0,256,256);for(let o=0;o<8;o++){let l=o*32+2;s.fillStyle=o%2?"#c0cbd1":"#b9c7d1",s.fillRect(l,3,28,250),s.fillStyle="#879eae",s.fillRect(l+3,5,1,246),s.fillRect(l+23,5,2,246),s.fillStyle="#dce6ea",s.fillRect(l+5,5,1.2,246)}s.fillStyle="#7890a3";for(let o=0;o<5;o++)s.fillRect(3,4+o*61,250,3)},r);return{solar:e,vent:t,caution:i,enamel:n,radiator:a}}function Iu(r){let e=Math.max(1,Math.min(8,r.capabilities.getMaxAnisotropy()||1)),t=vy(e),i=yy(e);return{urbanGlass:new et({...t,color:13754591,emissive:16768682,emissiveIntensity:.73,roughness:.48,metalness:.22,envMapIntensity:.8}),urbanCeramic:new et({color:12899289,roughness:.64,metalness:.18,envMapIntensity:.78}),hullPorcelain:new et({map:i.enamel,color:14147812,roughness:.56,metalness:.3,envMapIntensity:.98}),anodizedBlue:new et({color:6585750,roughness:.42,metalness:.68,envMapIntensity:1.03}),radiatorSkin:new et({map:i.radiator,color:12635865,roughness:.46,metalness:.55,envMapIntensity:1.03}),bronzeSeal:new et({color:12163952,roughness:.42,metalness:.63,envMapIntensity:1}),hullLouvers:new et({map:i.vent,color:9348791,roughness:.65,metalness:.34}),solarCell:new et({map:i.solar,color:11257323,emissive:1781844,emissiveIntensity:.26,roughness:.37,metalness:.49}),safetyStripe:new et({map:i.caution,color:15850424,roughness:.6,metalness:.2}),windowDark:new et({color:2112080,roughness:.28,metalness:.36,envMapIntensity:.82,emissive:1917779,emissiveIntensity:.24}),signalAmber:new Zt({color:16761214}),signalIce:new Zt({color:11858938})}}var wi={snowflake:{label:"1 \u7403\u5916\u96EA\u82B1\u5168\u666F",desc:"\u6DF1\u7A7A\u8ECC\u9053 \xB7 \u900F\u904E\u6676\u9AD4\u7A79\u9802\u770B\u898B\u4E09\u5EA7\u74B0\u57CE\uFF0C\u516D\u5EA7\u6CCA\u53E3\u69CB\u6210\u96EA\u82B1\u8F2A\u5ED3",compute(r){let e=Math.max(1,1.13/Math.max(.35,r));return{pos:new w(477,232,646).multiplyScalar(e),target:new w,up:new w(0,1,0),fov:51,driftSpeed:.032}},driftSpeed:.032},hull:{label:"6 \u5916\u6BBC\u8FD1\u89C0",desc:"\u7A79\u9802\u5916\u5074 \xB7 \u9676\u74F7\u8B77\u677F\u3001\u6841\u67B6\u63A5\u982D\u3001\u5916\u639B\u5149\u4F0F\u7FFC\u8207\u6563\u71B1\u5668",compute(){let r=new w(1,.4,.77).normalize(),e=new w(0,1,0).cross(r).normalize(),t=r.clone().multiplyScalar(253).addScaledVector(e,-5),i=t.clone().addScaledVector(r,97).addScaledVector(e,57);return i.y+=37,{pos:i,target:t,up:new w(0,1,0),fov:38,driftSpeed:.034}}},dockyard:{label:"7 \u8ECC\u9053\u8239\u5862",desc:"\u5916\u90E8\u6CCA\u53E3 \xB7 \u5C0D\u63A5\u9396\u3001\u5C0E\u5F15\u71C8\u8207\u670D\u52D9\u68AF\u67B6\u6CBF\u96EA\u82B1\u516D\u74E3\u5C55\u958B",pos:new w(81,59,398),target:new w(0,0,268),up:new w(0,1,0),fov:43,driftSpeed:.039},atrium:{label:"2 \u7403\u5167\u4E2D\u5EAD\u5168\u666F",desc:"\u4E2D\u5EAD\u5168\u666F \xB7 \u6C34\u5CB8\u8857\u5ED3\u3001\u4E2D\u592E\u6E2F\u5854\u8207\u5012\u61F8\u57CE\u5E02",pos:new w(3.2,-195.5,22),target:new w(0,-86,-132),up:new w(0,1,0),fov:58,driftSpeed:0},living:{label:"3 \u5C45\u4F4F\u6C34\u5CB8\u8FD1\u666F",desc:"\u6C34\u5CB8\u8FD1\u666F \xB7 \u516C\u5BD3\u7A97\u5149\u3001\u9000\u53F0\u82B1\u5712\u3001\u67F1\u5ECA\u8207\u6B65\u884C\u6A4B",pos:new w(8.5,-201,-24),target:new w(-4,-197.5,-62),up:new w(0,1,0),fov:46,driftSpeed:.085},vertical:{label:"4 90\xB0 \u5782\u76F4\u5929\u969B\u7DDA",desc:"\u5782\u76F4\u62F1\u81C2 \xB7 \u5F9E\u672C\u5730\u91CD\u529B\u89C0\u770B\u4EA4\u932F\u74B0\u57CE\u8207\u5E95\u90E8\u6841\u67B6",compute(){let r=Jt(1,1.02,0,22),e=r.pos.clone().addScaledVector(r.fwd,112).addScaledVector(r.up,72);return{pos:r.pos,target:e,up:r.up,fov:56,driftSpeed:0}}}};function _y(){let r=[new w(295,130,390),new w(140,75,295),new w(18,28,178),new w(64,18,86),new w(46,-68,52),new w(10,-184,34),new w(-4,-194,-56),new w(16,-162,-138),Jt(1,.96,0,28).pos,Jt(1,1.52,0,34).pos,new w(-85,68,-96),new w(-190,118,140)];return new Ei(r,!0,"catmullrom",.5)}var As=class{constructor(e){this.camera=e,this.mode="orbit",this.activePreset="atrium",this.autoDrift=!0,this.autoGravityAlign=!0,this.nearestArmLabel="\u8D64\u9053\u4E3B\u8EF8 Arm 0",this.curPos=wi.atrium.pos.clone(),this.curTarget=wi.atrium.target.clone(),this.curUp=wi.atrium.up.clone(),this.dstPos=this.curPos.clone(),this.dstTarget=this.curTarget.clone(),this.dstUp=this.curUp.clone(),this.dstFov=wi.atrium.fov,this.dragVelX=0,this.dragVelY=0,this.dragIsRight=!1,this.tourCurve=_y(),this.tourT=0,this.walkArm=0,this.walkTheta=.08,this.walkU=11.2,this.walkYaw=0,this.walkPitch=.22,this.glidePos=new w(14,-172,42),this.glideVel=new w,this.glideFwd=new w(0,.2,-1).normalize(),this.glideUp=new w(0,1,0),this.glideTargetUp=new w(0,1,0),this.applyPreset("atrium",!0)}applyPreset(e,t=!1){let i=wi[e];if(!i)return;this.mode="orbit",this.activePreset=e,this.autoDrift=!0,this.dragVelX=0,this.dragVelY=0;let n=i.compute?i.compute(this.camera.aspect):i;this.dstPos.copy(n.pos),this.dstTarget.copy(n.target),this.dstUp.copy(n.up).normalize(),this.dstFov=n.fov||56,t&&(this.curPos.copy(this.dstPos),this.curTarget.copy(this.dstTarget),this.curUp.copy(this.dstUp),this.camera.fov=this.dstFov,this.camera.updateProjectionMatrix())}enterAutoTour(){this.mode="tour",this.activePreset="tour",this.tourT=.02,this.dstFov=54}enterStrollMode(){let e=mn(this.camera.position);this.mode="stroll",this.activePreset="stroll",this.walkArm=e.armId,this.walkTheta=e.theta,this.walkU=11,this.walkYaw=0,this.walkPitch=.2,this.dstFov=60,this.nearestArmLabel=e.shortName}enterGlideMode(){this.mode="glide",this.activePreset="glide",this.glidePos.copy(this.camera.position),this.glideVel.set(0,0,0),this.camera.getWorldDirection(this.glideFwd),this.glideUp.copy(this.curUp).normalize(),this.glideTargetUp.copy(this.glideUp),this.dstFov=58}alignToNearestArm(){let e=this.mode==="glide"?this.glidePos:this.curPos,t=mn(e);return this.nearestArmLabel=t.shortName,this.mode==="glide"?(this.glideTargetUp.copy(t.up),Math.abs(this.glideFwd.dot(this.glideTargetUp))>.92&&this.glideFwd.copy(t.fwd)):this.mode==="orbit"?this.dstUp.copy(t.up):this.mode==="stroll"&&(this.walkArm=t.armId,this.walkTheta=t.theta),t}onPointerDrag(e,t,i){this.mode==="tour"&&(this.mode="orbit",this.activePreset="custom",this.dstPos.copy(this.curPos),this.dstTarget.copy(this.curTarget),this.dstUp.copy(this.curUp)),this.autoDrift=!1,this.dragIsRight=i,this.dragVelX=Bt.lerp(this.dragVelX,e,.55),this.dragVelY=Bt.lerp(this.dragVelY,t,.55),this._applyRotationDelta(e,t,i)}_applyRotationDelta(e,t,i){if(this.mode==="stroll"){this.walkYaw-=e*.0038,this.walkPitch=Bt.clamp(this.walkPitch-t*.0035,-.62,1.32);return}if(this.mode==="glide"){let n=new qe().setFromAxisAngle(this.glideUp,-e*.0038);this.glideFwd.applyQuaternion(n).normalize();let a=new w().crossVectors(this.glideFwd,this.glideUp).normalize();if(a.lengthSq()>.001){let s=this.glideFwd.clone().applyQuaternion(new qe().setFromAxisAngle(a,-t*.0035)).normalize();Math.abs(s.dot(this.glideUp))<.94&&this.glideFwd.copy(s)}return}if(i){let n=this.dstTarget.clone().sub(this.dstPos).normalize(),a=new w().crossVectors(n,this.dstUp).normalize(),s=Math.max(.05,this.dstPos.distanceTo(this.dstTarget)*.0014),o=a.multiplyScalar(-e*s).addScaledVector(this.dstUp,t*s);this.dstPos.add(o),this.dstTarget.add(o)}else{let n=this.dstPos.clone().sub(this.dstTarget),a=new qe().setFromAxisAngle(this.dstUp,-e*.0042);n.applyQuaternion(a);let s=new w().crossVectors(n,this.dstUp).normalize();s.lengthSq()>.001&&n.applyQuaternion(new qe().setFromAxisAngle(s,t*.0038)),this.dstPos.copy(this.dstTarget).add(n)}}onWheel(e){if(this.mode!=="orbit")return;let t=this.dstPos.clone().sub(this.dstTarget),i=Bt.clamp(t.length()*(1+Math.sign(e)*.11),10,780);t.setLength(i),this.dstPos.copy(this.dstTarget).add(t)}update(e,t,i=!1){let n=t.has("ShiftLeft")||t.has("ShiftRight")?2.2:1;if(!i&&(Math.abs(this.dragVelX)>.04||Math.abs(this.dragVelY)>.04)){this._applyRotationDelta(this.dragVelX*.45,this.dragVelY*.45,this.dragIsRight);let a=Math.exp(-e*8.5);this.dragVelX*=a,this.dragVelY*=a}if(t.has("ArrowLeft")&&this._applyRotationDelta(-220*e,0,!1),t.has("ArrowRight")&&this._applyRotationDelta(220*e,0,!1),t.has("ArrowUp")&&this._applyRotationDelta(0,-180*e,!1),t.has("ArrowDown")&&this._applyRotationDelta(0,180*e,!1),this.mode==="tour"){this.tourT=(this.tourT+e*.0155)%1;let a=this.tourCurve.getPointAt(this.tourT),s=this.tourCurve.getPointAt((this.tourT+.032)%1),o=a.length(),l=new w(0,1,0);if(o<245){let u=mn(a);this.nearestArmLabel=u.shortName,u.dist<90&&l.copy(u.up)}else this.nearestArmLabel="\u6DF1\u7A7A\u8ECC\u9053 \xB7 \u7403\u5916\u5168\u666F";let c=o>268?new w(0,0,0).lerp(s,.25):s.clone().lerp(new w(0,-12,0),.18),h=1-Math.exp(-e*2.6);this.curPos.lerp(a,h),this.curTarget.lerp(c,h),this.curUp.lerp(l,1-Math.exp(-e*2.2)).normalize()}else if(this.mode==="stroll"){let a=14*n*e,s=0,o=0;t.has("KeyW")&&(s+=1),t.has("KeyS")&&(s-=1),t.has("KeyD")&&(o+=1),t.has("KeyA")&&(o-=1);let l=(Math.cos(this.walkYaw)*s-Math.sin(this.walkYaw)*o)*a,c=(Math.sin(this.walkYaw)*s+Math.cos(this.walkYaw)*o)*a;this.walkTheta+=l/216,this.walkU=Bt.clamp(this.walkU+c,-16,16);let h=Jt(this.walkArm,this.walkTheta,this.walkU,2.5),d=h.fwd.clone().multiplyScalar(Math.cos(this.walkYaw)).addScaledVector(h.right,Math.sin(this.walkYaw)).normalize().multiplyScalar(Math.cos(this.walkPitch)).addScaledVector(h.up,Math.sin(this.walkPitch)).normalize(),p=1-Math.exp(-e*9);this.curPos.lerp(h.pos,p),this.curUp.lerp(h.up,1-Math.exp(-e*7)).normalize(),this.curTarget.copy(this.curPos).addScaledVector(d,45)}else if(this.mode==="glide"){if(this.glidePos.length()<252){let u=mn(this.glidePos);this.nearestArmLabel=`${u.shortName} (${Math.round(u.dist)}m)`,this.autoGravityAlign&&u.dist<88&&this.glideTargetUp.copy(u.up)}else this.nearestArmLabel="\u6DF1\u7A7A\u8ECC\u9053 \xB7 \u7403\u5916\u6ED1\u884C",this.autoGravityAlign&&this.glideTargetUp.set(0,1,0);let s=this.glideUp.clone();if(Bt.clamp(s.dot(this.glideTargetUp),-1,1)<.99996){let u=new qe().setFromUnitVectors(s,this.glideTargetUp),d=new qe().slerpQuaternions(new qe,u,1-Math.exp(-e*3.4));this.glideUp.applyQuaternion(d).normalize(),this.glideFwd.applyQuaternion(d).normalize()}let l=46*n,c=new w().crossVectors(this.glideFwd,this.glideUp).normalize(),h=new w;t.has("KeyW")&&h.addScaledVector(this.glideFwd,l),t.has("KeyS")&&h.addScaledVector(this.glideFwd,-l),t.has("KeyD")&&h.addScaledVector(c,l),t.has("KeyA")&&h.addScaledVector(c,-l),t.has("Space")&&h.addScaledVector(this.glideUp,l*.78),t.has("KeyC")&&h.addScaledVector(this.glideUp,-l*.78),this.glideVel.lerp(h,1-Math.exp(-e*4.8)),this.glidePos.addScaledVector(this.glideVel,e),this.glidePos.length()>780&&this.glidePos.setLength(780),this.curPos.lerp(this.glidePos,1-Math.exp(-e*10)),this.curUp.copy(this.glideUp),this.curTarget.copy(this.curPos).addScaledVector(this.glideFwd,54)}else{let a=0,s=0;if(t.has("KeyW")&&(a+=1),t.has("KeyS")&&(a-=1),t.has("KeyD")&&(s+=1),t.has("KeyA")&&(s-=1),a||s){this.autoDrift=!1;let l=this.dstTarget.clone().sub(this.dstPos).normalize(),c=new w().crossVectors(l,this.dstUp).normalize(),h=l.multiplyScalar(a*44*n*e).addScaledVector(c,s*44*n*e);this.dstPos.add(h),this.dstTarget.add(h)}else if(this.autoDrift){let l=wi[this.activePreset];if(l&&l.driftSpeed){let c=this.dstPos.clone().sub(this.dstTarget);c.applyQuaternion(new qe().setFromAxisAngle(this.dstUp,e*l.driftSpeed)),this.dstPos.copy(this.dstTarget).add(c)}}let o=1-Math.exp(-e*3.8);if(this.curPos.lerp(this.dstPos,o),this.curTarget.lerp(this.dstTarget,o),this.curUp.lerp(this.dstUp,o).normalize(),this.curPos.length()>265)this.nearestArmLabel="\u6DF1\u7A7A\u8ECC\u9053 \xB7 \u7403\u5916\u96EA\u82B1\u5168\u666F";else{let l=mn(this.curPos);this.nearestArmLabel=l.shortName}}Math.abs(this.camera.fov-this.dstFov)>.04&&(this.camera.fov=Bt.lerp(this.camera.fov,this.dstFov,1-Math.exp(-e*4)),this.camera.updateProjectionMatrix()),this.camera.position.copy(this.curPos),this.camera.up.copy(this.curUp),this.camera.lookAt(this.curTarget)}};var Lu="yorktown-atrium-audio-mode-v2";function Cr(r){return 440*Math.pow(2,(r-69)/12)}function xy(r){let t=new Float32Array(24),i=new Float32Array(24);for(let n=1;n<24;n++){let a=1/Math.pow(n,1.32);n===2&&(a*=1.18),n===3&&(a*=1.06),n>10&&(a*=.55),i[n]=a}return r.createPeriodicWave(t,i,{disableNormalization:!1})}function My(r){let t=new Float32Array(18),i=new Float32Array(18);for(let n=1;n<18;n++)i[n]=1/Math.pow(n,1.48)*(n<=5?1.15:.4);return r.createPeriodicWave(t,i,{disableNormalization:!1})}function by(r,e=4.4){let t=r.sampleRate,i=Math.floor(t*e),n=r.createBuffer(2,i,t);for(let a=0;a<2;a++){let s=n.getChannelData(a),o=0;for(let l=0;l<i;l++){let c=l/i,h=Math.min(1,l/(t*.035))*Math.pow(1-c,2.7),u=Math.random()*2-1,d=.24*(1-c*.72)+.03;o+=d*(u-o),s[l]=o*h}}return n}var Uu=[[38,50,57,64],[38,50,57,62],[34,46,53,62],[36,48,55,64],[38,50,57,65],[34,46,53,60],[41,53,60,64],[36,48,55,62],[43,55,58,65],[38,50,57,64],[34,46,53,62],[33,45,52,62],[38,50,57,62],[38,50,57,64],[34,46,53,62],[36,48,55,64],[41,53,60,65],[36,48,55,62],[43,55,62,65],[33,45,55,64],[34,46,57,62],[36,48,55,64],[38,50,57,64],[38,50,57,62]],Du=[[8,50,3,.72],[8.75,53,1,.65],[9,57,3.5,.85],[9.875,55,.5,.62],[10,53,2.5,.78],[10.625,52,1.5,.7],[11,50,3.5,.74],[12,53,2.5,.76],[12.625,55,1.5,.74],[13,57,3,.88],[13.75,60,1,.84],[14,55,3,.8],[14.75,53,1,.7],[15,52,3.5,.72],[16,55,2.5,.78],[16.625,58,1.5,.82],[17,57,2,.8],[17.5,55,2,.74],[18,53,3,.82],[18.75,52,1,.72],[19,50,3.5,.78],[20,53,2,.75],[20.5,57,2,.86],[21,62,3.5,.92],[21.875,60,.5,.76],[22,57,3,.82],[22.75,55,1,.74],[23,52,3.6,.72],[26,50,2,.82],[26.5,57,2,.9],[27,60,3,.95],[27.75,58,1,.84],[28,57,2.5,.92],[28.625,55,1.5,.85],[29,53,3.5,.86],[30,55,2,.84],[30.5,57,2,.9],[31,64,3.5,.96],[31.875,62,.5,.82],[32,60,3,.92],[32.75,57,1,.84],[33,55,3.5,.82],[34,58,2.5,.88],[34.625,60,1.5,.92],[35,62,3.5,.98],[36,60,2,.9],[36.5,58,2,.84],[37,57,3.5,.88],[38,55,2.5,.82],[38.625,53,1.5,.76],[39,52,3.8,.8],[40,53,2,.82],[40.5,57,2,.88],[41,62,3.5,.94],[42,60,2,.84],[42.5,57,2,.78],[43,55,3.5,.74],[44,57,3,.72],[44.75,53,1,.64],[45,52,2.5,.62],[45.625,50,5.5,.68]],Nu=[[28,50,3.5,.58],[29,57,3.5,.68],[32,53,3.5,.64],[33,60,3.5,.72],[36,55,3.5,.66],[37,62,3.5,.74],[40,58,3.5,.68],[41,60,3.5,.7],[42,62,5,.62]],Cs=class{constructor(e){this.legacyAudio=e,this.mode="cello";try{let t=localStorage.getItem(Lu);(t==="cello"||t==="firstlight"||t==="muted")&&(this.mode=t)}catch{}this.started=!1,this.ctx=null,this.masterGain=null,this.reverbNode=null,this.celloWave=null,this.hornWave=null,this.timerId=0,this.bpm=72,this.beatSec=60/this.bpm,this.barSec=this.beatSec*4,this.totalBars=48,this.nextBeatIdx=0,this.nextBeatTime=0,this.legacyAudio&&(this.legacyAudio.loop=!0,this.legacyAudio.preload="none",this.legacyAudio.volume=.4),document.addEventListener("visibilitychange",()=>{document.hidden?(this.ctx&&this.ctx.state==="running"&&this.ctx.suspend(),this.legacyAudio&&this.legacyAudio.pause()):this.started&&(this.mode==="cello"&&this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume(),this.mode==="firstlight"&&this.legacyAudio&&this.legacyAudio.play().catch(()=>{}))})}getLabel(){return this.mode==="cello"?"\u914D\u6A02\uFF1A\u6DF1\u7A7A\u5927\u63D0\u7434":this.mode==="firstlight"?"\u914D\u6A02\uFF1AFirstlight (\u539F\u66F2)":"\u914D\u6A02\uFF1A\u975C\u97F3"}onFirstGesture(){if(this.started){this.mode==="cello"&&this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}this.started=!0,this._applyMode()}cycleMode(){this.started=!0,this.mode=this.mode==="cello"?"firstlight":this.mode==="firstlight"?"muted":"cello";try{localStorage.setItem(Lu,this.mode)}catch{}return this._applyMode(),this.getLabel()}_applyMode(){if(this.mode==="cello"){this.legacyAudio&&this.legacyAudio.pause(),this._ensureWebAudio(),this.ctx.state==="suspended"&&this.ctx.resume();let e=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setValueAtTime(this.masterGain.gain.value,e),this.masterGain.gain.linearRampToValueAtTime(.68,e+1.6),this.timerId||(this.nextBeatTime=e+.12,this.timerId=setInterval(()=>this._scheduler(),120))}else this.mode==="firstlight"?(this._silenceSynth(),this.legacyAudio&&(this.legacyAudio.muted=!1,this.legacyAudio.play().catch(()=>{}))):(this._silenceSynth(),this.legacyAudio&&this.legacyAudio.pause())}_silenceSynth(){if(this.timerId&&(clearInterval(this.timerId),this.timerId=0),this.ctx&&this.masterGain){let e=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setValueAtTime(this.masterGain.gain.value,e),this.masterGain.gain.linearRampToValueAtTime(1e-4,e+.5)}}_ensureWebAudio(){if(this.ctx)return;let e=window.AudioContext||window.webkitAudioContext;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=1e-4;let t=this.ctx.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=3.2,this.masterGain.connect(t),t.connect(this.ctx.destination),this.reverbNode=this.ctx.createConvolver(),this.reverbNode.buffer=by(this.ctx,4.4);let i=this.ctx.createGain();i.gain.value=.62,this.reverbNode.connect(i),i.connect(this.masterGain),this.celloWave=xy(this.ctx),this.hornWave=My(this.ctx)}_routeOutput(e,t=.45,i=.65){let n=this.ctx.createGain();n.gain.value=t;let a=this.ctx.createGain();a.gain.value=i,e.connect(n),n.connect(this.masterGain),e.connect(a),a.connect(this.reverbNode)}_playSoloCello(e,t,i,n=.8){let a=this.ctx,s=i*this.beatSec,o=Cr(t),l=a.createOscillator();l.setPeriodicWave(this.celloWave),l.frequency.setValueAtTime(o*.9988,e);let c=a.createOscillator();c.setPeriodicWave(this.celloWave),c.frequency.setValueAtTime(o*1.0012,e);let h=a.createOscillator();h.frequency.setValueAtTime(5.1,e);let u=a.createGain();u.gain.setValueAtTime(0,e),u.gain.linearRampToValueAtTime(o*.0068,e+Math.min(.45,s*.35)),h.connect(u),u.connect(l.frequency),u.connect(c.frequency);let d=a.createBiquadFilter();d.type="peaking",d.frequency.value=240,d.Q.value=2.2,d.gain.value=5.5;let p=a.createBiquadFilter();p.type="peaking",p.frequency.value=520,p.Q.value=1.8,p.gain.value=3.2;let g=a.createBiquadFilter();g.type="lowpass",g.Q.value=.8,g.frequency.setValueAtTime(720,e),g.frequency.linearRampToValueAtTime(1750*n,e+Math.min(.65,s*.38)),g.frequency.exponentialRampToValueAtTime(680,e+s+.25);let y=a.createGain();y.gain.setValueAtTime(1e-4,e),y.gain.linearRampToValueAtTime(.16*n,e+Math.min(.32,s*.24)),y.gain.setValueAtTime(.145*n,e+Math.max(.34,s-.28)),y.gain.exponentialRampToValueAtTime(1e-4,e+s+.42),l.connect(d),c.connect(d),d.connect(p),p.connect(g),g.connect(y),this._routeOutput(y,.42,.78),l.start(e),c.start(e),h.start(e);let f=e+s+.5;l.stop(f),c.stop(f),h.stop(f)}_playSpaceChord(e,t,i,n=2){let a=this.ctx,s=n*this.barSec,o=a.createOscillator();o.type="sine",o.frequency.setValueAtTime(Cr(t-12),e);let l=a.createGain();l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(.15,e+1.4),l.gain.setValueAtTime(.14,e+s-1.2),l.gain.exponentialRampToValueAtTime(1e-4,e+s+.9),o.connect(l),this._routeOutput(l,.75,.3),o.start(e),o.stop(e+s+1);let c=a.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(420,e),c.frequency.linearRampToValueAtTime(980,e+s*.55),c.frequency.linearRampToValueAtTime(460,e+s);let h=a.createGain();h.gain.setValueAtTime(1e-4,e),h.gain.linearRampToValueAtTime(.072,e+1.8),h.gain.setValueAtTime(.068,e+s-1.4),h.gain.exponentialRampToValueAtTime(1e-4,e+s+1.2),c.connect(h),this._routeOutput(h,.25,.88);for(let u of i)for(let d of[-3.5,3.5]){let p=a.createOscillator();p.type="triangle",p.frequency.setValueAtTime(Cr(u),e),p.detune.setValueAtTime(d,e),p.connect(c),p.start(e),p.stop(e+s+1.3)}}_playBatmanOstinato(e,t,i=1){let n=this.ctx,a=n.createOscillator();a.setPeriodicWave(this.celloWave),a.frequency.setValueAtTime(Cr(t),e);let s=n.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(340+i*260,e),s.frequency.exponentialRampToValueAtTime(180,e+.26);let o=n.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(.095*i,e+.018),o.gain.exponentialRampToValueAtTime(1e-4,e+.3),a.connect(s),s.connect(o),this._routeOutput(o,.62,.45),a.start(e),a.stop(e+.34)}_playFrenchHorn(e,t,i,n=.65){let a=this.ctx,s=i*this.beatSec,o=a.createOscillator();o.setPeriodicWave(this.hornWave),o.frequency.setValueAtTime(Cr(t),e);let l=a.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(320,e),l.frequency.linearRampToValueAtTime(1150*n,e+s*.48),l.frequency.exponentialRampToValueAtTime(360,e+s+.4);let c=a.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(.11*n,e+s*.35),c.gain.exponentialRampToValueAtTime(1e-4,e+s+.6),o.connect(l),l.connect(c),this._routeOutput(c,.3,.85),o.start(e),o.stop(e+s+.7)}_playFeltPiano(e,t,i=.45){let n=this.ctx,a=n.createOscillator();a.type="sine",a.frequency.setValueAtTime(Cr(t),e);let s=n.createOscillator();s.type="triangle",s.frequency.setValueAtTime(Cr(t)*2,e);let o=n.createGain();o.gain.value=.14;let l=n.createBiquadFilter();l.type="lowpass",l.frequency.value=1400;let c=n.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(.08*i,e+.015),c.gain.exponentialRampToValueAtTime(1e-4,e+2.6),a.connect(l),s.connect(o),o.connect(l),l.connect(c),this._routeOutput(c,.32,.82),a.start(e),s.start(e),a.stop(e+2.8),s.stop(e+2.8)}_scheduler(){if(!this.ctx||this.mode!=="cello"||document.hidden)return;let e=.32;for(;this.nextBeatTime<this.ctx.currentTime+e;)this._scheduleBeat(this.nextBeatIdx,this.nextBeatTime),this.nextBeatIdx=(this.nextBeatIdx+1)%(this.totalBars*4),this.nextBeatTime+=this.beatSec}_scheduleBeat(e,t){let i=Math.floor(e/4),n=e%4,a=e/4,s=Math.floor(i/2)%Uu.length,o=Uu[s];if(i%2===0&&n===0&&this._playSpaceChord(t,o[0],o.slice(1),2),i<24||i>=40){let l=o[1+n%(o.length-1)]+(n===3?12:0);(n===0||n===2||i>=8&&n===3)&&this._playFeltPiano(t,l,i<8?.42:.34)}if(i>=24&&i<40){let l=i>=32?1:.72,c=o[0],h=c+7,u=this.beatSec*.5;this._playBatmanOstinato(t,n===2?h:c,(n===0?1.05:.78)*l),this._playBatmanOstinato(t+u,c,.58*l)}for(let l=0;l<Du.length;l++){let[c,h,u,d]=Du[l];if(c>=a-.001&&c<a+.249){let p=(c-a)*this.barSec;this._playSoloCello(t+p,h,u,d)}}for(let l=0;l<Nu.length;l++){let[c,h,u,d]=Nu[l];Math.abs(c-a)<.001&&this._playFrenchHorn(t,h,u,d)}}};var Ye=r=>document.getElementById(r),Sy=["auto","detail","fast"],Ou=["\u6D41\u66A2","\u7CBE\u7DFB","\u6975\u81F4"],Ey=[{dpr:1,pixels:92e4},{dpr:1.35,pixels:24e5},{dpr:2,pixels:73e5}];function Hu(r){Ye("errBanner").textContent=r,Ye("errBanner").hidden=!1,Ye("perfBadge").hidden=!0}var mc=[{id:"snowflake",label:"\u96EA\u82B1\u661F\u5149",elev:.46,azim:.72,sunHex:16381937,sunInt:1.83,hemiSky:13033200,hemiGnd:7042955,hemiInt:.72,fillHex:9688560,fillInt:.47,fogHex:1321534,fogDens:77e-5,exp:.95,glassEm:.97,cladEm:.065,deckEm:.38,haloMult:1,domeZenith:1790589,domeHorizon:9167093,coronaHex:10218239,beamOpacity:.044},{id:"dawn",label:"\u6668\u5149\u70CF\u6258\u90A6",elev:.24,azim:.3,sunHex:16769724,sunInt:2.18,hemiSky:12772087,hemiGnd:8877928,hemiInt:.71,fillHex:10410229,fillInt:.5,fogHex:2242640,fogDens:95e-5,exp:.98,glassEm:1.02,cladEm:.07,deckEm:.52,haloMult:1,domeZenith:2378094,domeHorizon:11590120,coronaHex:16768688,beamOpacity:.056},{id:"nocturne",label:"\u6DF1\u7A7A\u661F\u96F2\u591C",elev:.16,azim:2.35,sunHex:11198463,sunInt:1.18,hemiSky:5408949,hemiGnd:2570831,hemiInt:.59,fillHex:8179711,fillInt:.42,fogHex:727598,fogDens:92e-5,exp:.92,glassEm:1.62,cladEm:.14,deckEm:.92,haloMult:1.48,domeZenith:861764,domeHorizon:5153740,coronaHex:7790079,beamOpacity:.032}];function wy(){let r=Ye("glCanvas"),e=new URLSearchParams(window.location.search),t=Ye("quality"),i=e.get("quality"),n={mode:Sy.includes(i)?i:"auto",tier:1,scale:1,goodWindows:0,badWindows:0};n.mode==="detail"&&(n.tier=2),n.mode==="fast"&&(n.tier=0),t.value=n.mode;let a=new as({canvas:r,antialias:!0,powerPreference:"high-performance"});a.toneMapping=Zl,a.toneMappingExposure=1.12,a.shadowMap.enabled=!0,a.shadowMap.type=Yl,a.shadowMap.autoUpdate=!1;let s=new os;s.background=new me(331290),s.fog=new ss(1454669,85e-5);let o=new Ht(58,window.innerWidth/window.innerHeight,.35,3400),l=new Map,c=new Kn(16055039,2.35);c.position.set(160,145,115),c.castShadow=!0,c.shadow.mapSize.set(2048,2048),c.shadow.camera.near=20,c.shadow.camera.far=560;let h=110;c.shadow.camera.left=-h,c.shadow.camera.right=h,c.shadow.camera.top=h,c.shadow.camera.bottom=-h,c.shadow.bias=-5e-4,c.target.position.set(0,-200,-25),s.add(c,c.target);let u=new _s(13955583,8033963,1.08);s.add(u);let d=new Kn(10479359,.85);d.position.set(-180,-40,-140),s.add(d);let p=new Ms(14284287,1.8,360,1.2);p.position.set(0,0,0),s.add(p);let g={...ou(a),...Iu(a)},y=Pu(s,g,c.position.clone().normalize());a.shadowMap.needsUpdate=!0;let f=new As(o),m=new Cs(Ye("bgmAudio")),x=0,v=!0,M=!0,P=!1,S=j=>{let ne=Ye("toast");ne.textContent=j,ne.classList.add("show"),clearTimeout(S._t),S._t=setTimeout(()=>ne.classList.remove("show"),3e3)},E=()=>{let j=Math.max(1,window.innerWidth),ne=Math.max(1,window.innerHeight),J=Ey[n.tier],$=Math.min(window.devicePixelRatio||1,J.dpr,Math.sqrt(J.pixels/(j*ne))),C=Math.max(.43,$*n.scale);a.setPixelRatio(C),a.setSize(j,ne,!1);let pe=j/ne;o.aspect!==pe&&(o.aspect=pe,f.mode==="orbit"&&f.autoDrift&&f.activePreset==="snowflake"&&f.applyPreset("snowflake")),o.updateProjectionMatrix(),M=!0};E(),t.addEventListener("change",()=>{n.mode=t.value,n.tier=n.mode==="fast"?0:n.mode==="detail"?2:1,n.scale=1,n.goodWindows=n.badWindows=0,E()}),r.addEventListener("webglcontextlost",j=>{j.preventDefault(),P=!0,Hu("3D \u756B\u9762\u66AB\u505C\u3002\u700F\u89BD\u5668\u6062\u5FA9\u5716\u5F62\u88DD\u7F6E\u5F8C\u6703\u63A5\u8457\u64AD\u653E\u3002")}),r.addEventListener("webglcontextrestored",()=>{P=!1,Ye("errBanner").hidden=!0,Ye("perfBadge").hidden=!1,a.shadowMap.needsUpdate=!0,M=!0});let A=j=>{x=j;let ne=mc[j],J=240,$=Math.sin(ne.elev*Math.PI*.5)*J,C=Math.cos(ne.elev*Math.PI*.5)*J;c.position.set(Math.cos(ne.azim)*C,$,Math.sin(ne.azim)*C),c.color.setHex(ne.sunHex),c.intensity=ne.sunInt,u.color.setHex(ne.hemiSky),u.groundColor.setHex(ne.hemiGnd),u.intensity=ne.hemiInt,d.color.setHex(ne.fillHex),d.intensity=ne.fillInt,s.fog.color.setHex(ne.fogHex),s.fog.density=ne.fogDens,a.toneMappingExposure=ne.exp;let pe=v?.96:.64;g.curtainGlass.emissiveIntensity=ne.glassEm*pe,g.goldGlass.emissiveIntensity=(ne.glassEm+.12)*pe,g.emeraldGlass.emissiveIntensity=ne.glassEm*.88*pe,g.ivoryClad.emissiveIntensity=ne.cladEm*pe*.72,g.urbanGlass.emissiveIntensity=(.85+ne.glassEm*.38)*pe,g.boulevardDeck.emissiveIntensity=ne.deckEm*pe,y.setHaloScale(ne.haloMult*pe),l.has(ne.id)||l.set(ne.id,su(a,ne.id,ne.elev,ne.azim)),s.environment=l.get(ne.id),y.updateSun(c.position.clone().normalize(),ne),a.shadowMap.needsUpdate=!0,Ye("btnMood").textContent=`\u5149\u5F71\uFF1A${ne.label}`};A(0);let U=(j,ne)=>{document.querySelectorAll(".cam-btn").forEach(J=>{let $=J.dataset.cam===j;J.classList.toggle("active",$),J.setAttribute("aria-pressed",String($))}),document.body.dataset.view=j,Ye("captionBar").textContent=ne||"",Ye("glideTools").style.display=j==="glide"?"flex":"none"};for(let[j,ne]of Object.entries(wi)){let J=Ye(`cam_${j}`);J&&(J.onclick=()=>{m.onFirstGesture(),f.applyPreset(j,!1),M=!0,U(j,ne.desc)})}Ye("cam_tour").onclick=()=>{m.onFirstGesture(),f.enterAutoTour(),U("tour","\u96FB\u5F71\u81EA\u52D5\u5DE1\u822A\uFF1A\u5F9E\u7403\u5916\u300C\u6DF1\u7A7A\u96EA\u82B1\u300D\u5E73\u6ED1\u6ED1\u5165\u661F\u6E2F\u6838\u5FC3\u3001\u6CBF\u6C34\u5CB8\u6797\u852D\u5927\u9053\u8207 90\xB0 \u5782\u76F4\u90FD\u6703\u60A0\u7136\u5DE1\u822A\uFF08\u62D6\u66F3\u6ED1\u9F20\u53EF\u96A8\u6642\u63A5\u7BA1\uFF09")},Ye("cam_stroll").onclick=()=>{m.onFirstGesture(),f.enterStrollMode(),U("stroll","\u6C34\u5CB8\u6797\u852D\u6F2B\u6B65\uFF08\u81EA\u52D5\u8CBC\u5408\u6700\u8FD1\u74B0\u5F62\u81C2\uFF09\uFF1AWASD \u60A0\u9592\u6563\u6B65\u3001\u6ED1\u9F20\u62D6\u66F3\u4EF0\u671B\u982D\u9802\u767C\u5149\u5929\u6A4B\u8207\u5012\u61F8\u90FD\u6703")},Ye("cam_glide").onclick=()=>{m.onFirstGesture(),f.enterGlideMode(),U("glide","\u512A\u96C5\u81EA\u7531\u6ED1\u884C\uFF1AWASD \u6ED1\u9806\u98DB\u884C\u3001Space/C \u5347\u964D\uFF08\u53EF\u76F4\u98DB\u7403\u5916\u770B\u96EA\u82B1\u5168\u666F\uFF01\uFF09\u3001\u6309 R \u9375\u7ACB\u523B\u5C0D\u9F4A\u6700\u8FD1\u74B0\u5F62\u81C2")},Ye("btnAlignArm").onclick=()=>{m.onFirstGesture();let j=f.alignToNearestArm();S(`\u5DF2\u512A\u96C5\u6821\u6E96\u91CD\u529B\uFF1A${j.name}`)},Ye("btnAutoAlign").onclick=()=>{m.onFirstGesture(),f.autoGravityAlign=!f.autoGravityAlign,Ye("btnAutoAlign").textContent=f.autoGravityAlign?"\u81EA\u52D5\u91CD\u529B\u5C0D\u9F4A\uFF1A\u958B":"\u81EA\u52D5\u91CD\u529B\u5C0D\u9F4A\uFF1A\u95DC",Ye("btnAutoAlign").classList.toggle("active",f.autoGravityAlign)},Ye("btnMood").onclick=()=>{m.onFirstGesture(),A((x+1)%mc.length)},Ye("btnGlow").onclick=()=>{v=!v,Ye("btnGlow").textContent=v?"\u81EA\u767C\u5149\uFF1A\u67D4\u9727":"\u81EA\u767C\u5149\uFF1A\u6E05\u900F",A(x)},Ye("btnMusic").onclick=()=>{Ye("btnMusic").textContent=m.cycleMode()},Ye("btnHud").onclick=()=>document.body.classList.toggle("hud-hidden");let _=e.get("view"),b=Object.hasOwn(wi,_)?_:"snowflake";f.applyPreset(b,!0),U(b,wi[b].desc),Ye("btnMusic").textContent=m.getLabel();let L=new Set,D=!1,N=!1,H=0,B=0;r.addEventListener("contextmenu",j=>j.preventDefault()),r.addEventListener("pointerdown",j=>{m.onFirstGesture(),D=!0,N=j.button===2,H=j.clientX,B=j.clientY}),window.addEventListener("pointermove",j=>{D&&(f.onPointerDrag(j.clientX-H,j.clientY-B,N),H=j.clientX,B=j.clientY)}),window.addEventListener("pointerup",()=>{D=!1}),window.addEventListener("pointercancel",()=>{D=!1}),r.addEventListener("wheel",j=>{j.preventDefault(),f.onWheel(j.deltaY)},{passive:!1}),window.addEventListener("blur",()=>L.clear()),document.addEventListener("visibilitychange",()=>{document.hidden&&L.clear()}),window.addEventListener("keydown",j=>{if(!(j.altKey&&j.code!=="KeyW"||j.metaKey||j.ctrlKey||/INPUT|SELECT|TEXTAREA/.test(j.target.tagName||""))){if(m.onFirstGesture(),j.code==="Digit1"){Ye("cam_snowflake").click();return}if(j.code==="Digit2"){Ye("cam_atrium").click();return}if(j.code==="Digit3"){Ye("cam_living").click();return}if(j.code==="Digit4"){Ye("cam_vertical").click();return}if(j.code==="Digit5"){Ye("cam_tour").click();return}if(j.code==="Digit6"){Ye("cam_hull").click();return}if(j.code==="Digit7"){Ye("cam_dockyard").click();return}if(j.code==="KeyW"&&j.altKey){Ye("cam_stroll").click();return}if(j.code==="KeyF"){Ye("cam_glide").click();return}if(j.code==="KeyR"){Ye("btnAlignArm").click();return}if(j.code==="KeyH"){Ye("btnHud").click();return}L.add(j.code)}}),window.addEventListener("keyup",j=>L.delete(j.code)),window.addEventListener("resize",E);let K=Ye("perfBadge");Object.assign(K.dataset,y.counts);let V,re=60,ce=0,ye=0,Ne=0,ue=0;function G(j,ne){if(n.mode!=="auto")return;let J=j<re-5||ne>.3,$=j>=re-2&&ne<.1;if(n.goodWindows=$?n.goodWindows+1:0,n.badWindows=J?n.badWindows+1:0,n.badWindows>=2)if(n.scale>.74)n.scale=Math.max(.71,n.scale*.88);else if(n.tier>0)n.tier--,n.scale=.83;else if(n.scale>.55)n.scale=Math.max(.55,n.scale*.87);else return;else if(n.goodWindows>=7)if(n.scale<.98)n.scale=Math.min(1,n.scale+.07);else if(n.tier<2)n.tier++,n.scale=.89;else return;else return;n.goodWindows=n.badWindows=0,E()}function q(j){if(requestAnimationFrame(q),document.hidden||P){V=void 0;return}V===void 0&&(V=j-1e3/60,Ne=j,ce=ye=0);let ne=j-V,J=Math.min(.05,ne/1e3);V=j,ue+=J,f.update(J,L,D);let $=Bt.clamp((o.position.length()-260)/80,0,1);if(s.fog.density=mc[x].fogDens*(1-$*.92),y.update(ue),y.updateDetail(o,n.tier,j,window.innerHeight,M),M=!1,a.render(s,o),K.dataset.ready||(K.dataset.ready="true",K.textContent=`${y.counts.buildings} \u68DF \xB7 ${Ou[n.tier]}`),ce++,ne>Math.max(22,1260/re)&&ye++,j-Ne>=1050){let C=Math.round(ce*1e3/(j-Ne)),pe=a.info.render;Object.assign(K.dataset,{fps:C,tier:n.tier,calls:pe.calls,triangles:pe.triangles,visibleBuildings:y.detailStats.visible,detailedBuildings:y.detailStats.detailed,pixelRatio:a.getPixelRatio().toFixed(2)}),K.textContent=`${y.counts.buildings} \u68DF \xB7 ${C} FPS \xB7 ${Ou[n.tier]}`,ue>2.4&&G(C,ye/ce),ce=ye=0,Ne=j}}let te=[],he;function Te(j){if(he!==void 0&&te.push(j-he),he=j,te.length<18){requestAnimationFrame(Te);return}te.sort((pe,ae)=>pe-ae);let ne=te[4],J=te[9],$=te[13],C=Math.round(1e3/J);C>=30&&C<60&&$-ne<2.6&&(re=C),K.dataset.browserHz=String(C),K.dataset.targetFps=String(re),requestAnimationFrame(q)}requestAnimationFrame(Te)}if(typeof window<"u"&&!window.__YORKTOWN_SNOWFLAKE_OFFLINE__)try{wy()}catch(r){console.error(r),Hu("\u7121\u6CD5\u555F\u52D5 Yorktown\u3002\u8ACB\u7528\u652F\u63F4 WebGL 2 \u7684\u700F\u89BD\u5668\uFF0C\u4E26\u78BA\u8A8D\u5DF2\u958B\u555F\u786C\u9AD4\u52A0\u901F\u3002")}export{wy as bootSnowflakeSanctuary};
