"use strict";(()=>{var ic=Object.create;var mr=Object.defineProperty;var ac=Object.getOwnPropertyDescriptor;var oc=Object.getOwnPropertyNames;var lc=Object.getPrototypeOf,cc=Object.prototype.hasOwnProperty;var ie=(r,e,t)=>()=>{if(t)throw t[0];try{return r&&(e=r(r=0)),e}catch(s){throw t=[s],s}};var $=(r,e)=>()=>{try{return e||r((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},it=(r,e)=>{for(var t in e)mr(r,t,{get:e[t],enumerable:!0})},ri=(r,e,t,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of oc(e))!cc.call(r,n)&&n!==t&&mr(r,n,{get:()=>e[n],enumerable:!(s=ac(e,n))||s.enumerable});return r};var ds=(r,e,t)=>(t=r!=null?ic(lc(r)):{},ri(e||!r||!r.__esModule?mr(t,"default",{value:r,enumerable:!0}):t,r)),de=r=>ri(mr({},"__esModule",{value:!0}),r);var si,uc,dc,hc,om,S,_,L,y=ie(()=>{si=r=>(...e)=>{let t=r(...e);return{id:t,unref(){return this},ref(){return this},[Symbol.toPrimitive](){return t}}},uc=globalThis.setInterval.bind(globalThis),dc=globalThis.setTimeout.bind(globalThis),hc=globalThis.clearInterval.bind(globalThis),om=globalThis.clearTimeout.bind(globalThis),S=si(uc),_=si(dc),L=r=>hc(r&&r.id!==void 0?r.id:r)});var ai=$(pr=>{"use strict";x();y();pr.byteLength=mc;pr.toByteArray=gc;pr.fromByteArray=bc;var Ie=[],be=[],fc=typeof Uint8Array<"u"?Uint8Array:Array,hs="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(at=0,ni=hs.length;at<ni;++at)Ie[at]=hs[at],be[hs.charCodeAt(at)]=at;var at,ni;be[45]=62;be[95]=63;function ii(r){var e=r.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");var t=r.indexOf("=");t===-1&&(t=e);var s=t===e?0:4-t%4;return[t,s]}function mc(r){var e=ii(r),t=e[0],s=e[1];return(t+s)*3/4-s}function pc(r,e,t){return(e+t)*3/4-t}function gc(r){var e,t=ii(r),s=t[0],n=t[1],i=new fc(pc(r,s,n)),a=0,o=n>0?s-4:s,l;for(l=0;l<o;l+=4)e=be[r.charCodeAt(l)]<<18|be[r.charCodeAt(l+1)]<<12|be[r.charCodeAt(l+2)]<<6|be[r.charCodeAt(l+3)],i[a++]=e>>16&255,i[a++]=e>>8&255,i[a++]=e&255;return n===2&&(e=be[r.charCodeAt(l)]<<2|be[r.charCodeAt(l+1)]>>4,i[a++]=e&255),n===1&&(e=be[r.charCodeAt(l)]<<10|be[r.charCodeAt(l+1)]<<4|be[r.charCodeAt(l+2)]>>2,i[a++]=e>>8&255,i[a++]=e&255),i}function yc(r){return Ie[r>>18&63]+Ie[r>>12&63]+Ie[r>>6&63]+Ie[r&63]}function xc(r,e,t){for(var s,n=[],i=e;i<t;i+=3)s=(r[i]<<16&16711680)+(r[i+1]<<8&65280)+(r[i+2]&255),n.push(yc(s));return n.join("")}function bc(r){for(var e,t=r.length,s=t%3,n=[],i=16383,a=0,o=t-s;a<o;a+=i)n.push(xc(r,a,a+i>o?o:a+i));return s===1?(e=r[t-1],n.push(Ie[e>>2]+Ie[e<<4&63]+"==")):s===2&&(e=(r[t-2]<<8)+r[t-1],n.push(Ie[e>>10]+Ie[e>>4&63]+Ie[e<<2&63]+"=")),n.join("")}});var oi=$(fs=>{x();y();fs.read=function(r,e,t,s,n){var i,a,o=n*8-s-1,l=(1<<o)-1,c=l>>1,u=-7,d=t?n-1:0,f=t?-1:1,h=r[e+d];for(d+=f,i=h&(1<<-u)-1,h>>=-u,u+=o;u>0;i=i*256+r[e+d],d+=f,u-=8);for(a=i&(1<<-u)-1,i>>=-u,u+=s;u>0;a=a*256+r[e+d],d+=f,u-=8);if(i===0)i=1-c;else{if(i===l)return a?NaN:(h?-1:1)*(1/0);a=a+Math.pow(2,s),i=i-c}return(h?-1:1)*a*Math.pow(2,i-s)};fs.write=function(r,e,t,s,n,i){var a,o,l,c=i*8-n-1,u=(1<<c)-1,d=u>>1,f=n===23?Math.pow(2,-24)-Math.pow(2,-77):0,h=s?0:i-1,m=s?1:-1,g=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(o=isNaN(e)?1:0,a=u):(a=Math.floor(Math.log(e)/Math.LN2),e*(l=Math.pow(2,-a))<1&&(a--,l*=2),a+d>=1?e+=f/l:e+=f*Math.pow(2,1-d),e*l>=2&&(a++,l/=2),a+d>=u?(o=0,a=u):a+d>=1?(o=(e*l-1)*Math.pow(2,n),a=a+d):(o=e*Math.pow(2,d-1)*Math.pow(2,n),a=0));n>=8;r[t+h]=o&255,h+=m,o/=256,n-=8);for(a=a<<n|o,c+=n;c>0;r[t+h]=a&255,h+=m,a/=256,c-=8);r[t+h-m]|=g*128}});var Es=$(Et=>{"use strict";x();y();var ms=ai(),wt=oi(),li=typeof Symbol=="function"&&typeof Symbol.for=="function"?Symbol.for("nodejs.util.inspect.custom"):null;Et.Buffer=p;Et.SlowBuffer=vc;Et.INSPECT_MAX_BYTES=50;var gr=2147483647;Et.kMaxLength=gr;p.TYPED_ARRAY_SUPPORT=wc();!p.TYPED_ARRAY_SUPPORT&&typeof console<"u"&&typeof console.error=="function"&&console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");function wc(){try{let r=new Uint8Array(1),e={foo:function(){return 42}};return Object.setPrototypeOf(e,Uint8Array.prototype),Object.setPrototypeOf(r,e),r.foo()===42}catch{return!1}}Object.defineProperty(p.prototype,"parent",{enumerable:!0,get:function(){if(p.isBuffer(this))return this.buffer}});Object.defineProperty(p.prototype,"offset",{enumerable:!0,get:function(){if(p.isBuffer(this))return this.byteOffset}});function Ye(r){if(r>gr)throw new RangeError('The value "'+r+'" is invalid for option "size"');let e=new Uint8Array(r);return Object.setPrototypeOf(e,p.prototype),e}function p(r,e,t){if(typeof r=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return xs(r)}return hi(r,e,t)}p.poolSize=8192;function hi(r,e,t){if(typeof r=="string")return Ec(r,e);if(ArrayBuffer.isView(r))return Tc(r);if(r==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof r);if(Ce(r,ArrayBuffer)||r&&Ce(r.buffer,ArrayBuffer)||typeof SharedArrayBuffer<"u"&&(Ce(r,SharedArrayBuffer)||r&&Ce(r.buffer,SharedArrayBuffer)))return gs(r,e,t);if(typeof r=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let s=r.valueOf&&r.valueOf();if(s!=null&&s!==r)return p.from(s,e,t);let n=kc(r);if(n)return n;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof r[Symbol.toPrimitive]=="function")return p.from(r[Symbol.toPrimitive]("string"),e,t);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof r)}p.from=function(r,e,t){return hi(r,e,t)};Object.setPrototypeOf(p.prototype,Uint8Array.prototype);Object.setPrototypeOf(p,Uint8Array);function fi(r){if(typeof r!="number")throw new TypeError('"size" argument must be of type number');if(r<0)throw new RangeError('The value "'+r+'" is invalid for option "size"')}function Mc(r,e,t){return fi(r),r<=0?Ye(r):e!==void 0?typeof t=="string"?Ye(r).fill(e,t):Ye(r).fill(e):Ye(r)}p.alloc=function(r,e,t){return Mc(r,e,t)};function xs(r){return fi(r),Ye(r<0?0:bs(r)|0)}p.allocUnsafe=function(r){return xs(r)};p.allocUnsafeSlow=function(r){return xs(r)};function Ec(r,e){if((typeof e!="string"||e==="")&&(e="utf8"),!p.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let t=mi(r,e)|0,s=Ye(t),n=s.write(r,e);return n!==t&&(s=s.slice(0,n)),s}function ps(r){let e=r.length<0?0:bs(r.length)|0,t=Ye(e);for(let s=0;s<e;s+=1)t[s]=r[s]&255;return t}function Tc(r){if(Ce(r,Uint8Array)){let e=new Uint8Array(r);return gs(e.buffer,e.byteOffset,e.byteLength)}return ps(r)}function gs(r,e,t){if(e<0||r.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(r.byteLength<e+(t||0))throw new RangeError('"length" is outside of buffer bounds');let s;return e===void 0&&t===void 0?s=new Uint8Array(r):t===void 0?s=new Uint8Array(r,e):s=new Uint8Array(r,e,t),Object.setPrototypeOf(s,p.prototype),s}function kc(r){if(p.isBuffer(r)){let e=bs(r.length)|0,t=Ye(e);return t.length===0||r.copy(t,0,0,e),t}if(r.length!==void 0)return typeof r.length!="number"||Ms(r.length)?Ye(0):ps(r);if(r.type==="Buffer"&&Array.isArray(r.data))return ps(r.data)}function bs(r){if(r>=gr)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+gr.toString(16)+" bytes");return r|0}function vc(r){return+r!=r&&(r=0),p.alloc(+r)}p.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==p.prototype};p.compare=function(e,t){if(Ce(e,Uint8Array)&&(e=p.from(e,e.offset,e.byteLength)),Ce(t,Uint8Array)&&(t=p.from(t,t.offset,t.byteLength)),!p.isBuffer(e)||!p.isBuffer(t))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===t)return 0;let s=e.length,n=t.length;for(let i=0,a=Math.min(s,n);i<a;++i)if(e[i]!==t[i]){s=e[i],n=t[i];break}return s<n?-1:n<s?1:0};p.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};p.concat=function(e,t){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return p.alloc(0);let s;if(t===void 0)for(t=0,s=0;s<e.length;++s)t+=e[s].length;let n=p.allocUnsafe(t),i=0;for(s=0;s<e.length;++s){let a=e[s];if(Ce(a,Uint8Array))i+a.length>n.length?(p.isBuffer(a)||(a=p.from(a)),a.copy(n,i)):Uint8Array.prototype.set.call(n,a,i);else if(p.isBuffer(a))a.copy(n,i);else throw new TypeError('"list" argument must be an Array of Buffers');i+=a.length}return n};function mi(r,e){if(p.isBuffer(r))return r.length;if(ArrayBuffer.isView(r)||Ce(r,ArrayBuffer))return r.byteLength;if(typeof r!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof r);let t=r.length,s=arguments.length>2&&arguments[2]===!0;if(!s&&t===0)return 0;let n=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return t;case"utf8":case"utf-8":return ys(r).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return t*2;case"hex":return t>>>1;case"base64":return Ti(r).length;default:if(n)return s?-1:ys(r).length;e=(""+e).toLowerCase(),n=!0}}p.byteLength=mi;function Sc(r,e,t){let s=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((t===void 0||t>this.length)&&(t=this.length),t<=0)||(t>>>=0,e>>>=0,t<=e))return"";for(r||(r="utf8");;)switch(r){case"hex":return Pc(this,e,t);case"utf8":case"utf-8":return gi(this,e,t);case"ascii":return Cc(this,e,t);case"latin1":case"binary":return Dc(this,e,t);case"base64":return Nc(this,e,t);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Bc(this,e,t);default:if(s)throw new TypeError("Unknown encoding: "+r);r=(r+"").toLowerCase(),s=!0}}p.prototype._isBuffer=!0;function ot(r,e,t){let s=r[e];r[e]=r[t],r[t]=s}p.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let t=0;t<e;t+=2)ot(this,t,t+1);return this};p.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let t=0;t<e;t+=4)ot(this,t,t+3),ot(this,t+1,t+2);return this};p.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let t=0;t<e;t+=8)ot(this,t,t+7),ot(this,t+1,t+6),ot(this,t+2,t+5),ot(this,t+3,t+4);return this};p.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?gi(this,0,e):Sc.apply(this,arguments)};p.prototype.toLocaleString=p.prototype.toString;p.prototype.equals=function(e){if(!p.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:p.compare(this,e)===0};p.prototype.inspect=function(){let e="",t=Et.INSPECT_MAX_BYTES;return e=this.toString("hex",0,t).replace(/(.{2})/g,"$1 ").trim(),this.length>t&&(e+=" ... "),"<Buffer "+e+">"};li&&(p.prototype[li]=p.prototype.inspect);p.prototype.compare=function(e,t,s,n,i){if(Ce(e,Uint8Array)&&(e=p.from(e,e.offset,e.byteLength)),!p.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(t===void 0&&(t=0),s===void 0&&(s=e?e.length:0),n===void 0&&(n=0),i===void 0&&(i=this.length),t<0||s>e.length||n<0||i>this.length)throw new RangeError("out of range index");if(n>=i&&t>=s)return 0;if(n>=i)return-1;if(t>=s)return 1;if(t>>>=0,s>>>=0,n>>>=0,i>>>=0,this===e)return 0;let a=i-n,o=s-t,l=Math.min(a,o),c=this.slice(n,i),u=e.slice(t,s);for(let d=0;d<l;++d)if(c[d]!==u[d]){a=c[d],o=u[d];break}return a<o?-1:o<a?1:0};function pi(r,e,t,s,n){if(r.length===0)return-1;if(typeof t=="string"?(s=t,t=0):t>2147483647?t=2147483647:t<-2147483648&&(t=-2147483648),t=+t,Ms(t)&&(t=n?0:r.length-1),t<0&&(t=r.length+t),t>=r.length){if(n)return-1;t=r.length-1}else if(t<0)if(n)t=0;else return-1;if(typeof e=="string"&&(e=p.from(e,s)),p.isBuffer(e))return e.length===0?-1:ci(r,e,t,s,n);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?n?Uint8Array.prototype.indexOf.call(r,e,t):Uint8Array.prototype.lastIndexOf.call(r,e,t):ci(r,[e],t,s,n);throw new TypeError("val must be string, number or Buffer")}function ci(r,e,t,s,n){let i=1,a=r.length,o=e.length;if(s!==void 0&&(s=String(s).toLowerCase(),s==="ucs2"||s==="ucs-2"||s==="utf16le"||s==="utf-16le")){if(r.length<2||e.length<2)return-1;i=2,a/=2,o/=2,t/=2}function l(u,d){return i===1?u[d]:u.readUInt16BE(d*i)}let c;if(n){let u=-1;for(c=t;c<a;c++)if(l(r,c)===l(e,u===-1?0:c-u)){if(u===-1&&(u=c),c-u+1===o)return u*i}else u!==-1&&(c-=c-u),u=-1}else for(t+o>a&&(t=a-o),c=t;c>=0;c--){let u=!0;for(let d=0;d<o;d++)if(l(r,c+d)!==l(e,d)){u=!1;break}if(u)return c}return-1}p.prototype.includes=function(e,t,s){return this.indexOf(e,t,s)!==-1};p.prototype.indexOf=function(e,t,s){return pi(this,e,t,s,!0)};p.prototype.lastIndexOf=function(e,t,s){return pi(this,e,t,s,!1)};function Ac(r,e,t,s){t=Number(t)||0;let n=r.length-t;s?(s=Number(s),s>n&&(s=n)):s=n;let i=e.length;s>i/2&&(s=i/2);let a;for(a=0;a<s;++a){let o=parseInt(e.substr(a*2,2),16);if(Ms(o))return a;r[t+a]=o}return a}function _c(r,e,t,s){return yr(ys(e,r.length-t),r,t,s)}function Rc(r,e,t,s){return yr(Fc(e),r,t,s)}function Lc(r,e,t,s){return yr(Ti(e),r,t,s)}function Oc(r,e,t,s){return yr($c(e,r.length-t),r,t,s)}p.prototype.write=function(e,t,s,n){if(t===void 0)n="utf8",s=this.length,t=0;else if(s===void 0&&typeof t=="string")n=t,s=this.length,t=0;else if(isFinite(t))t=t>>>0,isFinite(s)?(s=s>>>0,n===void 0&&(n="utf8")):(n=s,s=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let i=this.length-t;if((s===void 0||s>i)&&(s=i),e.length>0&&(s<0||t<0)||t>this.length)throw new RangeError("Attempt to write outside buffer bounds");n||(n="utf8");let a=!1;for(;;)switch(n){case"hex":return Ac(this,e,t,s);case"utf8":case"utf-8":return _c(this,e,t,s);case"ascii":case"latin1":case"binary":return Rc(this,e,t,s);case"base64":return Lc(this,e,t,s);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Oc(this,e,t,s);default:if(a)throw new TypeError("Unknown encoding: "+n);n=(""+n).toLowerCase(),a=!0}};p.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function Nc(r,e,t){return e===0&&t===r.length?ms.fromByteArray(r):ms.fromByteArray(r.slice(e,t))}function gi(r,e,t){t=Math.min(r.length,t);let s=[],n=e;for(;n<t;){let i=r[n],a=null,o=i>239?4:i>223?3:i>191?2:1;if(n+o<=t){let l,c,u,d;switch(o){case 1:i<128&&(a=i);break;case 2:l=r[n+1],(l&192)===128&&(d=(i&31)<<6|l&63,d>127&&(a=d));break;case 3:l=r[n+1],c=r[n+2],(l&192)===128&&(c&192)===128&&(d=(i&15)<<12|(l&63)<<6|c&63,d>2047&&(d<55296||d>57343)&&(a=d));break;case 4:l=r[n+1],c=r[n+2],u=r[n+3],(l&192)===128&&(c&192)===128&&(u&192)===128&&(d=(i&15)<<18|(l&63)<<12|(c&63)<<6|u&63,d>65535&&d<1114112&&(a=d))}}a===null?(a=65533,o=1):a>65535&&(a-=65536,s.push(a>>>10&1023|55296),a=56320|a&1023),s.push(a),n+=o}return Ic(s)}var ui=4096;function Ic(r){let e=r.length;if(e<=ui)return String.fromCharCode.apply(String,r);let t="",s=0;for(;s<e;)t+=String.fromCharCode.apply(String,r.slice(s,s+=ui));return t}function Cc(r,e,t){let s="";t=Math.min(r.length,t);for(let n=e;n<t;++n)s+=String.fromCharCode(r[n]&127);return s}function Dc(r,e,t){let s="";t=Math.min(r.length,t);for(let n=e;n<t;++n)s+=String.fromCharCode(r[n]);return s}function Pc(r,e,t){let s=r.length;(!e||e<0)&&(e=0),(!t||t<0||t>s)&&(t=s);let n="";for(let i=e;i<t;++i)n+=Hc[r[i]];return n}function Bc(r,e,t){let s=r.slice(e,t),n="";for(let i=0;i<s.length-1;i+=2)n+=String.fromCharCode(s[i]+s[i+1]*256);return n}p.prototype.slice=function(e,t){let s=this.length;e=~~e,t=t===void 0?s:~~t,e<0?(e+=s,e<0&&(e=0)):e>s&&(e=s),t<0?(t+=s,t<0&&(t=0)):t>s&&(t=s),t<e&&(t=e);let n=this.subarray(e,t);return Object.setPrototypeOf(n,p.prototype),n};function te(r,e,t){if(r%1!==0||r<0)throw new RangeError("offset is not uint");if(r+e>t)throw new RangeError("Trying to access beyond buffer length")}p.prototype.readUintLE=p.prototype.readUIntLE=function(e,t,s){e=e>>>0,t=t>>>0,s||te(e,t,this.length);let n=this[e],i=1,a=0;for(;++a<t&&(i*=256);)n+=this[e+a]*i;return n};p.prototype.readUintBE=p.prototype.readUIntBE=function(e,t,s){e=e>>>0,t=t>>>0,s||te(e,t,this.length);let n=this[e+--t],i=1;for(;t>0&&(i*=256);)n+=this[e+--t]*i;return n};p.prototype.readUint8=p.prototype.readUInt8=function(e,t){return e=e>>>0,t||te(e,1,this.length),this[e]};p.prototype.readUint16LE=p.prototype.readUInt16LE=function(e,t){return e=e>>>0,t||te(e,2,this.length),this[e]|this[e+1]<<8};p.prototype.readUint16BE=p.prototype.readUInt16BE=function(e,t){return e=e>>>0,t||te(e,2,this.length),this[e]<<8|this[e+1]};p.prototype.readUint32LE=p.prototype.readUInt32LE=function(e,t){return e=e>>>0,t||te(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};p.prototype.readUint32BE=p.prototype.readUInt32BE=function(e,t){return e=e>>>0,t||te(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};p.prototype.readBigUInt64LE=We(function(e){e=e>>>0,Mt(e,"offset");let t=this[e],s=this[e+7];(t===void 0||s===void 0)&&Gt(e,this.length-8);let n=t+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*2**8+this[++e]*2**16+s*2**24;return BigInt(n)+(BigInt(i)<<BigInt(32))});p.prototype.readBigUInt64BE=We(function(e){e=e>>>0,Mt(e,"offset");let t=this[e],s=this[e+7];(t===void 0||s===void 0)&&Gt(e,this.length-8);let n=t*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+s;return(BigInt(n)<<BigInt(32))+BigInt(i)});p.prototype.readIntLE=function(e,t,s){e=e>>>0,t=t>>>0,s||te(e,t,this.length);let n=this[e],i=1,a=0;for(;++a<t&&(i*=256);)n+=this[e+a]*i;return i*=128,n>=i&&(n-=Math.pow(2,8*t)),n};p.prototype.readIntBE=function(e,t,s){e=e>>>0,t=t>>>0,s||te(e,t,this.length);let n=t,i=1,a=this[e+--n];for(;n>0&&(i*=256);)a+=this[e+--n]*i;return i*=128,a>=i&&(a-=Math.pow(2,8*t)),a};p.prototype.readInt8=function(e,t){return e=e>>>0,t||te(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};p.prototype.readInt16LE=function(e,t){e=e>>>0,t||te(e,2,this.length);let s=this[e]|this[e+1]<<8;return s&32768?s|4294901760:s};p.prototype.readInt16BE=function(e,t){e=e>>>0,t||te(e,2,this.length);let s=this[e+1]|this[e]<<8;return s&32768?s|4294901760:s};p.prototype.readInt32LE=function(e,t){return e=e>>>0,t||te(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};p.prototype.readInt32BE=function(e,t){return e=e>>>0,t||te(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};p.prototype.readBigInt64LE=We(function(e){e=e>>>0,Mt(e,"offset");let t=this[e],s=this[e+7];(t===void 0||s===void 0)&&Gt(e,this.length-8);let n=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(s<<24);return(BigInt(n)<<BigInt(32))+BigInt(t+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)});p.prototype.readBigInt64BE=We(function(e){e=e>>>0,Mt(e,"offset");let t=this[e],s=this[e+7];(t===void 0||s===void 0)&&Gt(e,this.length-8);let n=(t<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(n)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+s)});p.prototype.readFloatLE=function(e,t){return e=e>>>0,t||te(e,4,this.length),wt.read(this,e,!0,23,4)};p.prototype.readFloatBE=function(e,t){return e=e>>>0,t||te(e,4,this.length),wt.read(this,e,!1,23,4)};p.prototype.readDoubleLE=function(e,t){return e=e>>>0,t||te(e,8,this.length),wt.read(this,e,!0,52,8)};p.prototype.readDoubleBE=function(e,t){return e=e>>>0,t||te(e,8,this.length),wt.read(this,e,!1,52,8)};function he(r,e,t,s,n,i){if(!p.isBuffer(r))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>n||e<i)throw new RangeError('"value" argument is out of bounds');if(t+s>r.length)throw new RangeError("Index out of range")}p.prototype.writeUintLE=p.prototype.writeUIntLE=function(e,t,s,n){if(e=+e,t=t>>>0,s=s>>>0,!n){let o=Math.pow(2,8*s)-1;he(this,e,t,s,o,0)}let i=1,a=0;for(this[t]=e&255;++a<s&&(i*=256);)this[t+a]=e/i&255;return t+s};p.prototype.writeUintBE=p.prototype.writeUIntBE=function(e,t,s,n){if(e=+e,t=t>>>0,s=s>>>0,!n){let o=Math.pow(2,8*s)-1;he(this,e,t,s,o,0)}let i=s-1,a=1;for(this[t+i]=e&255;--i>=0&&(a*=256);)this[t+i]=e/a&255;return t+s};p.prototype.writeUint8=p.prototype.writeUInt8=function(e,t,s){return e=+e,t=t>>>0,s||he(this,e,t,1,255,0),this[t]=e&255,t+1};p.prototype.writeUint16LE=p.prototype.writeUInt16LE=function(e,t,s){return e=+e,t=t>>>0,s||he(this,e,t,2,65535,0),this[t]=e&255,this[t+1]=e>>>8,t+2};p.prototype.writeUint16BE=p.prototype.writeUInt16BE=function(e,t,s){return e=+e,t=t>>>0,s||he(this,e,t,2,65535,0),this[t]=e>>>8,this[t+1]=e&255,t+2};p.prototype.writeUint32LE=p.prototype.writeUInt32LE=function(e,t,s){return e=+e,t=t>>>0,s||he(this,e,t,4,4294967295,0),this[t+3]=e>>>24,this[t+2]=e>>>16,this[t+1]=e>>>8,this[t]=e&255,t+4};p.prototype.writeUint32BE=p.prototype.writeUInt32BE=function(e,t,s){return e=+e,t=t>>>0,s||he(this,e,t,4,4294967295,0),this[t]=e>>>24,this[t+1]=e>>>16,this[t+2]=e>>>8,this[t+3]=e&255,t+4};function yi(r,e,t,s,n){Ei(e,s,n,r,t,7);let i=Number(e&BigInt(4294967295));r[t++]=i,i=i>>8,r[t++]=i,i=i>>8,r[t++]=i,i=i>>8,r[t++]=i;let a=Number(e>>BigInt(32)&BigInt(4294967295));return r[t++]=a,a=a>>8,r[t++]=a,a=a>>8,r[t++]=a,a=a>>8,r[t++]=a,t}function xi(r,e,t,s,n){Ei(e,s,n,r,t,7);let i=Number(e&BigInt(4294967295));r[t+7]=i,i=i>>8,r[t+6]=i,i=i>>8,r[t+5]=i,i=i>>8,r[t+4]=i;let a=Number(e>>BigInt(32)&BigInt(4294967295));return r[t+3]=a,a=a>>8,r[t+2]=a,a=a>>8,r[t+1]=a,a=a>>8,r[t]=a,t+8}p.prototype.writeBigUInt64LE=We(function(e,t=0){return yi(this,e,t,BigInt(0),BigInt("0xffffffffffffffff"))});p.prototype.writeBigUInt64BE=We(function(e,t=0){return xi(this,e,t,BigInt(0),BigInt("0xffffffffffffffff"))});p.prototype.writeIntLE=function(e,t,s,n){if(e=+e,t=t>>>0,!n){let l=Math.pow(2,8*s-1);he(this,e,t,s,l-1,-l)}let i=0,a=1,o=0;for(this[t]=e&255;++i<s&&(a*=256);)e<0&&o===0&&this[t+i-1]!==0&&(o=1),this[t+i]=(e/a>>0)-o&255;return t+s};p.prototype.writeIntBE=function(e,t,s,n){if(e=+e,t=t>>>0,!n){let l=Math.pow(2,8*s-1);he(this,e,t,s,l-1,-l)}let i=s-1,a=1,o=0;for(this[t+i]=e&255;--i>=0&&(a*=256);)e<0&&o===0&&this[t+i+1]!==0&&(o=1),this[t+i]=(e/a>>0)-o&255;return t+s};p.prototype.writeInt8=function(e,t,s){return e=+e,t=t>>>0,s||he(this,e,t,1,127,-128),e<0&&(e=255+e+1),this[t]=e&255,t+1};p.prototype.writeInt16LE=function(e,t,s){return e=+e,t=t>>>0,s||he(this,e,t,2,32767,-32768),this[t]=e&255,this[t+1]=e>>>8,t+2};p.prototype.writeInt16BE=function(e,t,s){return e=+e,t=t>>>0,s||he(this,e,t,2,32767,-32768),this[t]=e>>>8,this[t+1]=e&255,t+2};p.prototype.writeInt32LE=function(e,t,s){return e=+e,t=t>>>0,s||he(this,e,t,4,2147483647,-2147483648),this[t]=e&255,this[t+1]=e>>>8,this[t+2]=e>>>16,this[t+3]=e>>>24,t+4};p.prototype.writeInt32BE=function(e,t,s){return e=+e,t=t>>>0,s||he(this,e,t,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[t]=e>>>24,this[t+1]=e>>>16,this[t+2]=e>>>8,this[t+3]=e&255,t+4};p.prototype.writeBigInt64LE=We(function(e,t=0){return yi(this,e,t,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))});p.prototype.writeBigInt64BE=We(function(e,t=0){return xi(this,e,t,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))});function bi(r,e,t,s,n,i){if(t+s>r.length)throw new RangeError("Index out of range");if(t<0)throw new RangeError("Index out of range")}function wi(r,e,t,s,n){return e=+e,t=t>>>0,n||bi(r,e,t,4,34028234663852886e22,-34028234663852886e22),wt.write(r,e,t,s,23,4),t+4}p.prototype.writeFloatLE=function(e,t,s){return wi(this,e,t,!0,s)};p.prototype.writeFloatBE=function(e,t,s){return wi(this,e,t,!1,s)};function Mi(r,e,t,s,n){return e=+e,t=t>>>0,n||bi(r,e,t,8,17976931348623157e292,-17976931348623157e292),wt.write(r,e,t,s,52,8),t+8}p.prototype.writeDoubleLE=function(e,t,s){return Mi(this,e,t,!0,s)};p.prototype.writeDoubleBE=function(e,t,s){return Mi(this,e,t,!1,s)};p.prototype.copy=function(e,t,s,n){if(!p.isBuffer(e))throw new TypeError("argument should be a Buffer");if(s||(s=0),!n&&n!==0&&(n=this.length),t>=e.length&&(t=e.length),t||(t=0),n>0&&n<s&&(n=s),n===s||e.length===0||this.length===0)return 0;if(t<0)throw new RangeError("targetStart out of bounds");if(s<0||s>=this.length)throw new RangeError("Index out of range");if(n<0)throw new RangeError("sourceEnd out of bounds");n>this.length&&(n=this.length),e.length-t<n-s&&(n=e.length-t+s);let i=n-s;return this===e&&typeof Uint8Array.prototype.copyWithin=="function"?this.copyWithin(t,s,n):Uint8Array.prototype.set.call(e,this.subarray(s,n),t),i};p.prototype.fill=function(e,t,s,n){if(typeof e=="string"){if(typeof t=="string"?(n=t,t=0,s=this.length):typeof s=="string"&&(n=s,s=this.length),n!==void 0&&typeof n!="string")throw new TypeError("encoding must be a string");if(typeof n=="string"&&!p.isEncoding(n))throw new TypeError("Unknown encoding: "+n);if(e.length===1){let a=e.charCodeAt(0);(n==="utf8"&&a<128||n==="latin1")&&(e=a)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(t<0||this.length<t||this.length<s)throw new RangeError("Out of range index");if(s<=t)return this;t=t>>>0,s=s===void 0?this.length:s>>>0,e||(e=0);let i;if(typeof e=="number")for(i=t;i<s;++i)this[i]=e;else{let a=p.isBuffer(e)?e:p.from(e,n),o=a.length;if(o===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(i=0;i<s-t;++i)this[i+t]=a[i%o]}return this};var bt={};function ws(r,e,t){bt[r]=class extends t{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${r}]`,this.stack,delete this.name}get code(){return r}set code(n){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:n,writable:!0})}toString(){return`${this.name} [${r}]: ${this.message}`}}}ws("ERR_BUFFER_OUT_OF_BOUNDS",function(r){return r?`${r} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);ws("ERR_INVALID_ARG_TYPE",function(r,e){return`The "${r}" argument must be of type number. Received type ${typeof e}`},TypeError);ws("ERR_OUT_OF_RANGE",function(r,e,t){let s=`The value of "${r}" is out of range.`,n=t;return Number.isInteger(t)&&Math.abs(t)>2**32?n=di(String(t)):typeof t=="bigint"&&(n=String(t),(t>BigInt(2)**BigInt(32)||t<-(BigInt(2)**BigInt(32)))&&(n=di(n)),n+="n"),s+=` It must be ${e}. Received ${n}`,s},RangeError);function di(r){let e="",t=r.length,s=r[0]==="-"?1:0;for(;t>=s+4;t-=3)e=`_${r.slice(t-3,t)}${e}`;return`${r.slice(0,t)}${e}`}function Uc(r,e,t){Mt(e,"offset"),(r[e]===void 0||r[e+t]===void 0)&&Gt(e,r.length-(t+1))}function Ei(r,e,t,s,n,i){if(r>t||r<e){let a=typeof e=="bigint"?"n":"",o;throw i>3?e===0||e===BigInt(0)?o=`>= 0${a} and < 2${a} ** ${(i+1)*8}${a}`:o=`>= -(2${a} ** ${(i+1)*8-1}${a}) and < 2 ** ${(i+1)*8-1}${a}`:o=`>= ${e}${a} and <= ${t}${a}`,new bt.ERR_OUT_OF_RANGE("value",o,r)}Uc(s,n,i)}function Mt(r,e){if(typeof r!="number")throw new bt.ERR_INVALID_ARG_TYPE(e,"number",r)}function Gt(r,e,t){throw Math.floor(r)!==r?(Mt(r,t),new bt.ERR_OUT_OF_RANGE(t||"offset","an integer",r)):e<0?new bt.ERR_BUFFER_OUT_OF_BOUNDS:new bt.ERR_OUT_OF_RANGE(t||"offset",`>= ${t?1:0} and <= ${e}`,r)}var qc=/[^+/0-9A-Za-z-_]/g;function jc(r){if(r=r.split("=")[0],r=r.trim().replace(qc,""),r.length<2)return"";for(;r.length%4!==0;)r=r+"=";return r}function ys(r,e){e=e||1/0;let t,s=r.length,n=null,i=[];for(let a=0;a<s;++a){if(t=r.charCodeAt(a),t>55295&&t<57344){if(!n){if(t>56319){(e-=3)>-1&&i.push(239,191,189);continue}else if(a+1===s){(e-=3)>-1&&i.push(239,191,189);continue}n=t;continue}if(t<56320){(e-=3)>-1&&i.push(239,191,189),n=t;continue}t=(n-55296<<10|t-56320)+65536}else n&&(e-=3)>-1&&i.push(239,191,189);if(n=null,t<128){if((e-=1)<0)break;i.push(t)}else if(t<2048){if((e-=2)<0)break;i.push(t>>6|192,t&63|128)}else if(t<65536){if((e-=3)<0)break;i.push(t>>12|224,t>>6&63|128,t&63|128)}else if(t<1114112){if((e-=4)<0)break;i.push(t>>18|240,t>>12&63|128,t>>6&63|128,t&63|128)}else throw new Error("Invalid code point")}return i}function Fc(r){let e=[];for(let t=0;t<r.length;++t)e.push(r.charCodeAt(t)&255);return e}function $c(r,e){let t,s,n,i=[];for(let a=0;a<r.length&&!((e-=2)<0);++a)t=r.charCodeAt(a),s=t>>8,n=t%256,i.push(n),i.push(s);return i}function Ti(r){return ms.toByteArray(jc(r))}function yr(r,e,t,s){let n;for(n=0;n<s&&!(n+t>=e.length||n>=r.length);++n)e[n+t]=r[n];return n}function Ce(r,e){return r instanceof e||r!=null&&r.constructor!=null&&r.constructor.name!=null&&r.constructor.name===e.name}function Ms(r){return r!==r}var Hc=(function(){let r="0123456789abcdef",e=new Array(256);for(let t=0;t<16;++t){let s=t*16;for(let n=0;n<16;++n)e[s+n]=r[t]+r[n]}return e})();function We(r){return typeof BigInt>"u"?Kc:r}function Kc(){throw new Error("BigInt not supported")}});var ki,A,zc,Yc,w,x=ie(()=>{ki=ds(Es()),A=ki.Buffer,zc={},Yc=performance.now(),w={env:{PORT:"3811",HOST:"127.0.0.1",DB_PATH:"/data/eternal-arena.db",EA_BACKUP_HOURS:"0",EA_BACKUP_DIR:"/data/backups"},versions:{node:"22.13.0"},pid:1,platform:"linux",argv:["node","/server/index.js"],hrtime:Object.assign(()=>{let r=performance.now();return[Math.floor(r/1e3),Math.floor(r%1e3*1e6)]},{bigint:()=>BigInt(Math.round((performance.now()-Yc)*1e6))}),exit(){console.log("[serveur] exit ignor\xE9")},on(r,e){return zc[r]=e,w},cwd:()=>"/",nextTick:(r,...e)=>queueMicrotask(()=>r(...e))}});var Si={};it(Si,{createServer:()=>vi,default:()=>Gc});function vi(){return{on(){return this},listen(r,e,t){return t&&_(t,0),this},close(){}}}var Gc,Ai=ie(()=>{x();y();Gc={createServer:vi}});var Vt={};it(Vt,{copyFileSync:()=>Oi,default:()=>Wc,existsSync:()=>Wt,mkdirSync:()=>_i,readFile:()=>Di,readFileSync:()=>Li,readdirSync:()=>Ci,renameSync:()=>Ni,unlinkSync:()=>Ii,writeFileSync:()=>Ri});function Ri(r,e){De()[r]=typeof e=="string"?e:new TextDecoder().decode(e),globalThis.__filesDirty=!0}function Li(r,e){if(!Wt(r))throw xr("ENOENT",r);let t=De()[r];return e?t:A.from(t)}function Oi(r,e){if(!Wt(r))throw xr("ENOENT",r);De()[e]=De()[r],globalThis.__filesDirty=!0}function Ni(r,e){if(!Wt(r))throw xr("ENOENT",r);De()[e]=De()[r],delete De()[r],globalThis.__filesDirty=!0}function Ii(r){delete De()[r],globalThis.__filesDirty=!0}function Ci(r){let e=r.replace(/\/$/,"")+"/";return Object.keys(De()).filter(t=>t.startsWith(e)).map(t=>t.slice(e.length).split("/")[0])}function Di(r,e){e(xr("ENOENT",r))}var De,xr,_i,Wt,Wc,Xt=ie(()=>{x();y();De=()=>globalThis.__FILES||(globalThis.__FILES={}),xr=(r,e)=>Object.assign(new Error(`${r}: ${e}`),{code:r}),_i=()=>{},Wt=r=>Object.prototype.hasOwnProperty.call(De(),r);Wc={mkdirSync:_i,existsSync:Wt,writeFileSync:Ri,readFileSync:Li,copyFileSync:Oi,renameSync:Ni,unlinkSync:Ii,readdirSync:Ci,readFile:Di}});var kt=$((km,Bi)=>{"use strict";x();y();function Pe(r){if(typeof r!="string")throw new TypeError("Path must be a string. Received "+JSON.stringify(r))}function Pi(r,e){for(var t="",s=0,n=-1,i=0,a,o=0;o<=r.length;++o){if(o<r.length)a=r.charCodeAt(o);else{if(a===47)break;a=47}if(a===47){if(!(n===o-1||i===1))if(n!==o-1&&i===2){if(t.length<2||s!==2||t.charCodeAt(t.length-1)!==46||t.charCodeAt(t.length-2)!==46){if(t.length>2){var l=t.lastIndexOf("/");if(l!==t.length-1){l===-1?(t="",s=0):(t=t.slice(0,l),s=t.length-1-t.lastIndexOf("/")),n=o,i=0;continue}}else if(t.length===2||t.length===1){t="",s=0,n=o,i=0;continue}}e&&(t.length>0?t+="/..":t="..",s=2)}else t.length>0?t+="/"+r.slice(n+1,o):t=r.slice(n+1,o),s=o-n-1;n=o,i=0}else a===46&&i!==-1?++i:i=-1}return t}function Vc(r,e){var t=e.dir||e.root,s=e.base||(e.name||"")+(e.ext||"");return t?t===e.root?t+s:t+r+s:s}var Tt={resolve:function(){for(var e="",t=!1,s,n=arguments.length-1;n>=-1&&!t;n--){var i;n>=0?i=arguments[n]:(s===void 0&&(s=w.cwd()),i=s),Pe(i),i.length!==0&&(e=i+"/"+e,t=i.charCodeAt(0)===47)}return e=Pi(e,!t),t?e.length>0?"/"+e:"/":e.length>0?e:"."},normalize:function(e){if(Pe(e),e.length===0)return".";var t=e.charCodeAt(0)===47,s=e.charCodeAt(e.length-1)===47;return e=Pi(e,!t),e.length===0&&!t&&(e="."),e.length>0&&s&&(e+="/"),t?"/"+e:e},isAbsolute:function(e){return Pe(e),e.length>0&&e.charCodeAt(0)===47},join:function(){if(arguments.length===0)return".";for(var e,t=0;t<arguments.length;++t){var s=arguments[t];Pe(s),s.length>0&&(e===void 0?e=s:e+="/"+s)}return e===void 0?".":Tt.normalize(e)},relative:function(e,t){if(Pe(e),Pe(t),e===t||(e=Tt.resolve(e),t=Tt.resolve(t),e===t))return"";for(var s=1;s<e.length&&e.charCodeAt(s)===47;++s);for(var n=e.length,i=n-s,a=1;a<t.length&&t.charCodeAt(a)===47;++a);for(var o=t.length,l=o-a,c=i<l?i:l,u=-1,d=0;d<=c;++d){if(d===c){if(l>c){if(t.charCodeAt(a+d)===47)return t.slice(a+d+1);if(d===0)return t.slice(a+d)}else i>c&&(e.charCodeAt(s+d)===47?u=d:d===0&&(u=0));break}var f=e.charCodeAt(s+d),h=t.charCodeAt(a+d);if(f!==h)break;f===47&&(u=d)}var m="";for(d=s+u+1;d<=n;++d)(d===n||e.charCodeAt(d)===47)&&(m.length===0?m+="..":m+="/..");return m.length>0?m+t.slice(a+u):(a+=u,t.charCodeAt(a)===47&&++a,t.slice(a))},_makeLong:function(e){return e},dirname:function(e){if(Pe(e),e.length===0)return".";for(var t=e.charCodeAt(0),s=t===47,n=-1,i=!0,a=e.length-1;a>=1;--a)if(t=e.charCodeAt(a),t===47){if(!i){n=a;break}}else i=!1;return n===-1?s?"/":".":s&&n===1?"//":e.slice(0,n)},basename:function(e,t){if(t!==void 0&&typeof t!="string")throw new TypeError('"ext" argument must be a string');Pe(e);var s=0,n=-1,i=!0,a;if(t!==void 0&&t.length>0&&t.length<=e.length){if(t.length===e.length&&t===e)return"";var o=t.length-1,l=-1;for(a=e.length-1;a>=0;--a){var c=e.charCodeAt(a);if(c===47){if(!i){s=a+1;break}}else l===-1&&(i=!1,l=a+1),o>=0&&(c===t.charCodeAt(o)?--o===-1&&(n=a):(o=-1,n=l))}return s===n?n=l:n===-1&&(n=e.length),e.slice(s,n)}else{for(a=e.length-1;a>=0;--a)if(e.charCodeAt(a)===47){if(!i){s=a+1;break}}else n===-1&&(i=!1,n=a+1);return n===-1?"":e.slice(s,n)}},extname:function(e){Pe(e);for(var t=-1,s=0,n=-1,i=!0,a=0,o=e.length-1;o>=0;--o){var l=e.charCodeAt(o);if(l===47){if(!i){s=o+1;break}continue}n===-1&&(i=!1,n=o+1),l===46?t===-1?t=o:a!==1&&(a=1):t!==-1&&(a=-1)}return t===-1||n===-1||a===0||a===1&&t===n-1&&t===s+1?"":e.slice(t,n)},format:function(e){if(e===null||typeof e!="object")throw new TypeError('The "pathObject" argument must be of type Object. Received type '+typeof e);return Vc("/",e)},parse:function(e){Pe(e);var t={root:"",dir:"",base:"",ext:"",name:""};if(e.length===0)return t;var s=e.charCodeAt(0),n=s===47,i;n?(t.root="/",i=1):i=0;for(var a=-1,o=0,l=-1,c=!0,u=e.length-1,d=0;u>=i;--u){if(s=e.charCodeAt(u),s===47){if(!c){o=u+1;break}continue}l===-1&&(c=!1,l=u+1),s===46?a===-1?a=u:d!==1&&(d=1):a!==-1&&(d=-1)}return a===-1||l===-1||d===0||d===1&&a===l-1&&a===o+1?l!==-1&&(o===0&&n?t.base=t.name=e.slice(1,l):t.base=t.name=e.slice(o,l)):(o===0&&n?(t.name=e.slice(1,a),t.base=e.slice(1,l)):(t.name=e.slice(o,a),t.base=e.slice(o,l)),t.ext=e.slice(a,l)),o>0?t.dir=e.slice(0,o-1):n&&(t.dir="/"),t},sep:"/",delimiter:":",win32:null,posix:null};Tt.posix=Tt;Bi.exports=Tt});function Ui(r,e,t,s){let n=Xc(t),i=Jc(t);r.setUint32(e,s?i:n,s),r.setUint32(e+4,s?n:i,s)}var Xc,Jc,qi=ie(()=>{x();y();Xc=r=>r/2**32|0,Jc=r=>r>>>0});function ji(r){return r instanceof Uint8Array||ArrayBuffer.isView(r)&&r.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in r&&r.BYTES_PER_ELEMENT===1}function fe(r,e=""){if(typeof r!="number")throw new TypeError(Ts(e)+"expected number, got "+typeof r);if(!Number.isSafeInteger(r)||r<0)throw new RangeError(Ts(e)+"expected integer >= 0, got "+r);return r}function vt(r,e,t=""){if(ji(r)&&(e===void 0||r.length===e))return r;e!==void 0&&fe(e,"length");let s=ji(r),n=e!==void 0?` of length ${e}`:"",i=s?`length=${r.length}`:`type=${typeof r}`,a=Ts(t)+"expected Uint8Array"+n+", got "+i;throw s?new RangeError(a):new TypeError(a)}function br(r){if(typeof r!="function"||typeof r.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(fe(r.outputLen),fe(r.blockLen),r.outputLen<1||r.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}function St(r,e=!0){if(r.destroyed)throw new Error("hash was destroyed");if(e&&r.finished)throw new Error("digest() was already called")}function wr(r,e){vt(r,void 0,"output");let t=e.outputLen;if(!(r.length>=t))throw new RangeError('"output" expected length >= '+t)}function Mr(r){return new Uint32Array(r.buffer,r.byteOffset,Math.floor(r.byteLength/4))}function pe(...r){for(let e=0;e<r.length;e++)r[e].fill(0)}function At(r){return new DataView(r.buffer,r.byteOffset,r.byteLength)}function ve(r,e){return r<<32-e|r>>>e}function j(r,e){return r<<e|r>>>32-e>>>0}function eu(r){return r<<24&4278190080|r<<8&16711680|r>>>8&65280|r>>>24&255}function tu(r){for(let e=0;e<r.length;e++)r[e]=eu(r[e]);return r}function ru(r){if(typeof r!="string")throw new TypeError("string expected");let e=new TextEncoder().encode(r);try{return new Uint8Array(e)}finally{pe(e)}}function vs(r,e=""){return typeof r=="string"?ru(r):vt(r,void 0,e)}function Jt(r,e,t="opts"){return Fi(r,"defaults"),e!==void 0&&Fi(e,t),Object.assign(Object.create(null),r,e)}function $i(r,e={}){if(typeof r!="function")throw new TypeError('"hashCons" expected function, got type='+typeof r);e=Jt({},e,"info");let t=(n,i)=>r(i).update(n).digest(),s=r(void 0);return t.outputLen=s.outputLen,t.blockLen=s.blockLen,t.canXOF=s.canXOF,t.create=n=>r(n),Object.assign(t,e),Object.freeze(t)}var Ts,Qc,Fi,Zc,ks,Hi,_t=ie(()=>{x();y();Ts=r=>r?`"${r}" `:"";Qc=(r,e)=>{if(r===null||typeof r!="object"||Array.isArray(r))throw new TypeError((e==="object"?"":`"${e}" `)+"expected object, got type="+typeof r)},Fi=(r,e)=>{Qc(r,e);let t=Object.getPrototypeOf(r);if(t!==Object.prototype&&t!==null)throw new TypeError(`"${e}" expected plain object`);if(Object.hasOwn(r,"__proto__"))throw new TypeError(`"${e}.__proto__" is not allowed`)};Zc=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;ks=Zc?r=>r:tu;Hi=r=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,r])})});function Ki(r,e,t){return r&e^~r&t}function zi(r,e,t){return r&e^r&t^e&t}var Er,Yi,Gi=ie(()=>{x();y();qi();_t();Er=class{blockLen;outputLen;canXOF=!1;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,t,s,n){this.blockLen=e,this.outputLen=t,this.padOffset=s,this.isLE=n,this.buffer=new Uint8Array(e),this.view=At(this.buffer)}update(e){St(this),vt(e);let{view:t,buffer:s,blockLen:n}=this,i=e.length,a=!1;for(let o=0;o<i;){let l=Math.min(n-this.pos,i-o);if(l===n){let c=At(e);for(;n<=i-o;o+=n)this.process(c,o);a=!0;continue}s.set(o===0&&l===i?e:e.subarray(o,o+l),this.pos),this.pos+=l,o+=l,this.pos===n&&(this.process(t,0),this.pos=0,a=!0)}return this.length+=e.length,a&&this.roundClean(),this}digestInto(e){St(this),wr(e,this),this.finished=!0;let{buffer:t,view:s,blockLen:n,isLE:i}=this,{pos:a}=this;t[a++]=128,t.fill(0,a),this.padOffset>n-a&&(this.process(s,0),t.fill(0)),Ui(s,n-8,this.length*8,i),this.process(s,0),this.roundClean();let o=e===t?s:At(e),l=this.outputLen,c=l/4,u=this.get();if(l%4||c>u.length)throw new Error("invalid outputLen");for(let d=0;d<c;d++)o.setUint32(4*d,u[d],i)}digest(){let{buffer:e,outputLen:t}=this;this.digestInto(e);let s=e.slice(0,t);return this.destroy(),s}_cloneIntoMeta(e){let{buffer:t,length:s,finished:n,destroyed:i,pos:a}=this;return e.destroyed=i,e.finished=n,e.length=s,e.pos=a,a&&e.buffer.set(t),e}clone(){return this._cloneInto()}},Yi=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225])});var su,Ve,Ss,As,Rt,_s=ie(()=>{x();y();Gi();_t();su=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),Ve=new Uint32Array(64),Ss=class extends Er{A=0;B=0;C=0;D=0;E=0;F=0;G=0;H=0;constructor(e,t){super(64,e,8,!1),this.A=t[0]|0,this.B=t[1]|0,this.C=t[2]|0,this.D=t[3]|0,this.E=t[4]|0,this.F=t[5]|0,this.G=t[6]|0,this.H=t[7]|0}get(){let{A:e,B:t,C:s,D:n,E:i,F:a,G:o,H:l}=this;return[e,t,s,n,i,a,o,l]}set(e,t,s,n,i,a,o,l){this.A=e|0,this.B=t|0,this.C=s|0,this.D=n|0,this.E=i|0,this.F=a|0,this.G=o|0,this.H=l|0}_cloneInto(e){return(e||=new this.constructor).set(...this.get()),this._cloneIntoMeta(e)}process(e,t){for(let d=0;d<16;d++,t+=4)Ve[d]=e.getUint32(t,!1);for(let d=16;d<64;d++){let f=Ve[d-15],h=Ve[d-2],m=ve(f,7)^ve(f,18)^f>>>3,g=ve(h,17)^ve(h,19)^h>>>10;Ve[d]=g+Ve[d-7]+m+Ve[d-16]|0}let{A:s,B:n,C:i,D:a,E:o,F:l,G:c,H:u}=this;for(let d=0;d<64;d++){let f=ve(o,6)^ve(o,11)^ve(o,25),h=u+f+Ki(o,l,c)+su[d]+Ve[d]|0,g=(ve(s,2)^ve(s,13)^ve(s,22))+zi(s,n,i)|0;u=c,c=l,l=o,o=a+h|0,a=i,i=n,n=s,s=h+g|0}s=s+this.A|0,n=n+this.B|0,i=i+this.C|0,a=a+this.D|0,o=o+this.E|0,l=l+this.F|0,c=c+this.G|0,u=u+this.H|0,this.set(s,n,i,a,o,l,c,u)}roundClean(){pe(Ve)}destroy(){this.destroyed=!0,this.set(0,0,0,0,0,0,0,0),pe(this.buffer)}},As=class extends Ss{constructor(){super(32,Yi)}},Rt=$i(()=>new As,Hi(1))});var Tr,kr,Rs=ie(()=>{x();y();_t();Tr=class{oHash;iHash;blockLen;outputLen;canXOF=!1;finished=!1;destroyed=!1;constructor(e,t){if(br(e),vt(t,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let s=this.blockLen,n=new Uint8Array(s);n.set(t.length>s?e.create().update(t).digest():t);for(let i=0;i<n.length;i++)n[i]^=54;this.iHash.update(n),this.oHash=e.create();for(let i=0;i<n.length;i++)n[i]^=106;this.oHash.update(n),pe(n)}update(e){return St(this),this.iHash.update(e),this}digestInto(e){St(this),wr(e,this),this.finished=!0;let t=e.subarray(0,this.outputLen);this.iHash.digestInto(t),this.oHash.update(t),this.oHash.digestInto(t),this.destroy()}digest(){let e=new Uint8Array(this.oHash.outputLen);return this.digestInto(e),e}_cloneInto(e){e||=Object.create(Object.getPrototypeOf(this),{});let{oHash:t,iHash:s,finished:n,destroyed:i,blockLen:a,outputLen:o,canXOF:l}=this;return e=e,e.finished=n,e.destroyed=i,e.blockLen=a,e.outputLen=o,e.canXOF=l,e.oHash=t._cloneInto(e.oHash),e.iHash=s._cloneInto(e.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},kr=(()=>{let r=((e,t,s)=>new Tr(e,t).update(s).digest());return r.create=(e,t)=>new Tr(e,t),r})()});function iu(r,e,t,s){br(r);let n=Jt({dkLen:32,asyncTick:10},s),{c:i,dkLen:a,asyncTick:o}=n;if(fe(i,"c"),fe(a,"dkLen"),fe(o,"asyncTick"),i<1)throw new Error('"c" (iterations) must be >= 1');if(a<1)throw new Error('"dkLen" must be >= 1');if(a>(2**32-1)*r.outputLen)throw new Error("derived key too long");let l=vs(e,"password");try{let c=vs(t,"salt");try{let u=new Uint8Array(a),{iHash:d,oHash:f,outputLen:h}=kr.create(r,l),m=new Uint8Array(h),g=au(d,f,c,m);return{c:i,dkLen:a,asyncTick:o,DK:u,outputLen:h,eng:g}}finally{typeof t=="string"&&pe(c)}}finally{typeof e=="string"&&pe(l)}}function au(r,e,t,s){let n=new Uint8Array(4),i=At(n),a=r._cloneInto().update(t),o=e._cloneInto(),l=r._cloneInto,c=e._cloneInto;return{u1:(u,d)=>{i.setInt32(0,u,!1),a._cloneInto(o).update(n).digestInto(s),e._cloneInto(o).update(s).digestInto(s),d.set(s.subarray(0,d.length))},rounds:(u,d)=>{for(let f=1;f<u;f++){l.call(r,o).update(s).digestInto(s),c.call(e,o).update(s).digestInto(s);for(let h=0;h<d.length;h++)d[h]^=s[h]}},output:u=>(r.destroy(),e.destroy(),a.destroy(),o.destroy(),pe(s),u)}}function Ls(r,e,t,s){let{c:n,dkLen:i,DK:a,outputLen:o,eng:l}=iu(r,e,t,s);for(let c=1,u=0;u<i;c++,u+=o){let d=a.subarray(u,u+o);l.u1(c,d),l.rounds(n,d)}return l.output(a)}var Wi=ie(()=>{x();y();Rs();_t()});function Vi(r,e,t,s,n,i){let a=r[e++]^t[s++],o=r[e++]^t[s++],l=r[e++]^t[s++],c=r[e++]^t[s++],u=r[e++]^t[s++],d=r[e++]^t[s++],f=r[e++]^t[s++],h=r[e++]^t[s++],m=r[e++]^t[s++],g=r[e++]^t[s++],b=r[e++]^t[s++],E=r[e++]^t[s++],R=r[e++]^t[s++],I=r[e++]^t[s++],q=r[e++]^t[s++],F=r[e++]^t[s++],P=a,ee=o,oe=l,K=c,_e=u,ce=d,ue=f,xe=h,ke=m,Re=g,Le=b,Oe=E,Ke=R,ze=I,me=q,Ne=F;for(let ti=0;ti<8;ti+=2)_e^=j(P+Ke|0,7),ke^=j(_e+P|0,9),Ke^=j(ke+_e|0,13),P^=j(Ke+ke|0,18),Re^=j(ce+ee|0,7),ze^=j(Re+ce|0,9),ee^=j(ze+Re|0,13),ce^=j(ee+ze|0,18),me^=j(Le+ue|0,7),oe^=j(me+Le|0,9),ue^=j(oe+me|0,13),Le^=j(ue+oe|0,18),K^=j(Ne+Oe|0,7),xe^=j(K+Ne|0,9),Oe^=j(xe+K|0,13),Ne^=j(Oe+xe|0,18),ee^=j(P+K|0,7),oe^=j(ee+P|0,9),K^=j(oe+ee|0,13),P^=j(K+oe|0,18),ue^=j(ce+_e|0,7),xe^=j(ue+ce|0,9),_e^=j(xe+ue|0,13),ce^=j(_e+xe|0,18),Oe^=j(Le+Re|0,7),ke^=j(Oe+Le|0,9),Re^=j(ke+Oe|0,13),Le^=j(Re+ke|0,18),Ke^=j(Ne+me|0,7),ze^=j(Ke+Ne|0,9),me^=j(ze+Ke|0,13),Ne^=j(me+ze|0,18);n[i++]=a+P|0,n[i++]=o+ee|0,n[i++]=l+oe|0,n[i++]=c+K|0,n[i++]=u+_e|0,n[i++]=d+ce|0,n[i++]=f+ue|0,n[i++]=h+xe|0,n[i++]=m+ke|0,n[i++]=g+Re|0,n[i++]=b+Le|0,n[i++]=E+Oe|0,n[i++]=R+Ke|0,n[i++]=I+ze|0,n[i++]=q+me|0,n[i++]=F+Ne|0}function Os(r,e,t,s,n){let i=s+0,a=s+16*n;for(let o=0;o<16;o++)t[a+o]=r[e+(2*n-1)*16+o];for(let o=0;o<n;o++,i+=16,e+=16)Vi(t,a,r,e,t,i),o>0&&(a+=16),Vi(t,i,r,e+=16,t,a)}function lu(r,e,t){let s=Jt({dkLen:32,asyncTick:10,maxmem:ou},t),{N:n,r:i,p:a,dkLen:o,asyncTick:l,maxmem:c,onProgress:u}=s;if(fe(n,"N"),fe(i,"r"),fe(a,"p"),fe(o,"dkLen"),fe(l,"asyncTick"),fe(c,"maxmem"),u!==void 0&&typeof u!="function")throw new Error('"onProgress" must be a function');if(i<1)throw new Error('"r" expected integer >= 1');let d=128*i,f=d/4,h=Math.pow(2,32);if(n<=1||(n&n-1)!==0||n>h)throw new Error('"N" expected a power of 2, and 2^1 <= N <= 2^32');if(a<1||a>(h-1)*32/d)throw new Error('"p" expected integer 1..((2^32 - 1) * 32) / (128 * r)');if(o<1||o>(h-1)*32)throw new Error('"dkLen" expected integer 1..(2^32 - 1) * 32');let m=d*(n+a+1);if(m>c)throw new Error('"maxmem" limit was hit: memUsed(128*r*(N+p+1))='+m+", maxmem="+c);let g=Ls(Rt,r,e,{c:1,dkLen:d*a}),b=Mr(g),E=Mr(new Uint8Array(d*n)),R=Mr(new Uint8Array(d)),I=()=>{};if(u){let q=2*n*a,F=Math.max(Math.floor(q/1e4),1),P=0;I=()=>{if(P++,u&&(!(P%F)||P===q))try{u(P/q)}catch(ee){throw pe(g,E,R),ee}}}return{N:n,r:i,p:a,dkLen:o,blockSize32:f,V:E,B32:b,B:g,tmp:R,blockMixCb:I,asyncTick:l}}function cu(r,e,t,s,n){let i=Ls(Rt,r,t,{c:1,dkLen:e});return pe(t,s,n),i}function Xi(r,e,t){let{N:s,r:n,p:i,dkLen:a,blockSize32:o,V:l,B32:c,B:u,tmp:d,blockMixCb:f}=lu(r,e,t);ks(c);for(let h=0;h<i;h++){let m=o*h;for(let g=0;g<o;g++)l[g]=c[m+g];for(let g=0,b=0;g<s-1;g++)Os(l,b,l,b+=o,n),f();Os(l,(s-1)*o,c,m,n),f();for(let g=0;g<s;g++){let b=(c[m+o-16]&s-1)>>>0;for(let E=0;E<o;E++)d[E]=c[m+E]^l[b*o+E];Os(d,0,c,m,n),f()}}return ks(c),cu(r,a,u,l,d)}var ou,Ji=ie(()=>{x();y();Wi();_s();_t();ou=1024*(2**20+1+1)});var Ot={};it(Ot,{createHash:()=>ea,createHmac:()=>ta,default:()=>uu,randomBytes:()=>ra,scrypt:()=>na,timingSafeEqual:()=>sa});function Zi(r){return Lt.Buffer.concat(r.map(e=>Lt.Buffer.from(Ns(e))))}function ea(r){if(r!=="sha256")throw new Error("hash non g\xE9r\xE9 : "+r);let e=[];return{update(t){return e.push(t),this},digest(t){return Qi(Rt(Zi(e)),t)}}}function ta(r,e){if(r!=="sha256")throw new Error("hmac non g\xE9r\xE9 : "+r);let t=[];return{update(s){return t.push(s),this},digest(s){return Qi(kr(Rt,Ns(e),Zi(t)),s)}}}function ra(r){let e=new Uint8Array(r);return crypto.getRandomValues(e),Lt.Buffer.from(e)}function sa(r,e){if(r.length!==e.length)return!1;let t=0;for(let s=0;s<r.length;s++)t|=r[s]^e[s];return t===0}function na(r,e,t,s){_(()=>{try{s(null,Lt.Buffer.from(Xi(Ns(r),e,{N:1024,r:8,p:1,dkLen:t})))}catch(n){s(n)}},0)}var Lt,Ns,Qi,uu,Nt=ie(()=>{x();y();_s();Rs();Ji();Lt=ds(Es()),Ns=r=>typeof r=="string"?new TextEncoder().encode(r):r,Qi=(r,e)=>{let t=Lt.Buffer.from(r);return e?t.toString(e):t};uu={createHash:ea,createHmac:ta,randomBytes:ra,timingSafeEqual:sa,scrypt:na}});var aa={};it(aa,{default:()=>du,promisify:()=>ia});function ia(r){return(...e)=>new Promise((t,s)=>r(...e,(n,i)=>n?s(n):t(i)))}var du,oa=ie(()=>{x();y();du={promisify:ia}});var xa=$((m1,Is)=>{"use strict";x();y();var It=typeof Reflect=="object"?Reflect:null,la=It&&typeof It.apply=="function"?It.apply:function(e,t,s){return Function.prototype.apply.call(e,t,s)},vr;It&&typeof It.ownKeys=="function"?vr=It.ownKeys:Object.getOwnPropertySymbols?vr=function(e){return Object.getOwnPropertyNames(e).concat(Object.getOwnPropertySymbols(e))}:vr=function(e){return Object.getOwnPropertyNames(e)};function hu(r){console&&console.warn&&console.warn(r)}var ua=Number.isNaN||function(e){return e!==e};function H(){H.init.call(this)}Is.exports=H;Is.exports.once=gu;H.EventEmitter=H;H.prototype._events=void 0;H.prototype._eventsCount=0;H.prototype._maxListeners=void 0;var ca=10;function Sr(r){if(typeof r!="function")throw new TypeError('The "listener" argument must be of type Function. Received type '+typeof r)}Object.defineProperty(H,"defaultMaxListeners",{enumerable:!0,get:function(){return ca},set:function(r){if(typeof r!="number"||r<0||ua(r))throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received '+r+".");ca=r}});H.init=function(){(this._events===void 0||this._events===Object.getPrototypeOf(this)._events)&&(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0};H.prototype.setMaxListeners=function(e){if(typeof e!="number"||e<0||ua(e))throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received '+e+".");return this._maxListeners=e,this};function da(r){return r._maxListeners===void 0?H.defaultMaxListeners:r._maxListeners}H.prototype.getMaxListeners=function(){return da(this)};H.prototype.emit=function(e){for(var t=[],s=1;s<arguments.length;s++)t.push(arguments[s]);var n=e==="error",i=this._events;if(i!==void 0)n=n&&i.error===void 0;else if(!n)return!1;if(n){var a;if(t.length>0&&(a=t[0]),a instanceof Error)throw a;var o=new Error("Unhandled error."+(a?" ("+a.message+")":""));throw o.context=a,o}var l=i[e];if(l===void 0)return!1;if(typeof l=="function")la(l,this,t);else for(var c=l.length,u=ga(l,c),s=0;s<c;++s)la(u[s],this,t);return!0};function ha(r,e,t,s){var n,i,a;if(Sr(t),i=r._events,i===void 0?(i=r._events=Object.create(null),r._eventsCount=0):(i.newListener!==void 0&&(r.emit("newListener",e,t.listener?t.listener:t),i=r._events),a=i[e]),a===void 0)a=i[e]=t,++r._eventsCount;else if(typeof a=="function"?a=i[e]=s?[t,a]:[a,t]:s?a.unshift(t):a.push(t),n=da(r),n>0&&a.length>n&&!a.warned){a.warned=!0;var o=new Error("Possible EventEmitter memory leak detected. "+a.length+" "+String(e)+" listeners added. Use emitter.setMaxListeners() to increase limit");o.name="MaxListenersExceededWarning",o.emitter=r,o.type=e,o.count=a.length,hu(o)}return r}H.prototype.addListener=function(e,t){return ha(this,e,t,!1)};H.prototype.on=H.prototype.addListener;H.prototype.prependListener=function(e,t){return ha(this,e,t,!0)};function fu(){if(!this.fired)return this.target.removeListener(this.type,this.wrapFn),this.fired=!0,arguments.length===0?this.listener.call(this.target):this.listener.apply(this.target,arguments)}function fa(r,e,t){var s={fired:!1,wrapFn:void 0,target:r,type:e,listener:t},n=fu.bind(s);return n.listener=t,s.wrapFn=n,n}H.prototype.once=function(e,t){return Sr(t),this.on(e,fa(this,e,t)),this};H.prototype.prependOnceListener=function(e,t){return Sr(t),this.prependListener(e,fa(this,e,t)),this};H.prototype.removeListener=function(e,t){var s,n,i,a,o;if(Sr(t),n=this._events,n===void 0)return this;if(s=n[e],s===void 0)return this;if(s===t||s.listener===t)--this._eventsCount===0?this._events=Object.create(null):(delete n[e],n.removeListener&&this.emit("removeListener",e,s.listener||t));else if(typeof s!="function"){for(i=-1,a=s.length-1;a>=0;a--)if(s[a]===t||s[a].listener===t){o=s[a].listener,i=a;break}if(i<0)return this;i===0?s.shift():mu(s,i),s.length===1&&(n[e]=s[0]),n.removeListener!==void 0&&this.emit("removeListener",e,o||t)}return this};H.prototype.off=H.prototype.removeListener;H.prototype.removeAllListeners=function(e){var t,s,n;if(s=this._events,s===void 0)return this;if(s.removeListener===void 0)return arguments.length===0?(this._events=Object.create(null),this._eventsCount=0):s[e]!==void 0&&(--this._eventsCount===0?this._events=Object.create(null):delete s[e]),this;if(arguments.length===0){var i=Object.keys(s),a;for(n=0;n<i.length;++n)a=i[n],a!=="removeListener"&&this.removeAllListeners(a);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if(t=s[e],typeof t=="function")this.removeListener(e,t);else if(t!==void 0)for(n=t.length-1;n>=0;n--)this.removeListener(e,t[n]);return this};function ma(r,e,t){var s=r._events;if(s===void 0)return[];var n=s[e];return n===void 0?[]:typeof n=="function"?t?[n.listener||n]:[n]:t?pu(n):ga(n,n.length)}H.prototype.listeners=function(e){return ma(this,e,!0)};H.prototype.rawListeners=function(e){return ma(this,e,!1)};H.listenerCount=function(r,e){return typeof r.listenerCount=="function"?r.listenerCount(e):pa.call(r,e)};H.prototype.listenerCount=pa;function pa(r){var e=this._events;if(e!==void 0){var t=e[r];if(typeof t=="function")return 1;if(t!==void 0)return t.length}return 0}H.prototype.eventNames=function(){return this._eventsCount>0?vr(this._events):[]};function ga(r,e){for(var t=new Array(e),s=0;s<e;++s)t[s]=r[s];return t}function mu(r,e){for(;e+1<r.length;e++)r[e]=r[e+1];r.pop()}function pu(r){for(var e=new Array(r.length),t=0;t<e.length;++t)e[t]=r[t].listener||r[t];return e}function gu(r,e){return new Promise(function(t,s){function n(a){r.removeListener(e,i),s(a)}function i(){typeof r.removeListener=="function"&&r.removeListener("error",n),t([].slice.call(arguments))}ya(r,e,i,{once:!0}),e!=="error"&&yu(r,n,{once:!0})})}function yu(r,e,t){typeof r.on=="function"&&ya(r,"error",e,t)}function ya(r,e,t,s){if(typeof r.on=="function")s.once?r.once(e,t):r.on(e,t);else if(typeof r.addEventListener=="function")r.addEventListener(e,function n(i){s.once&&r.removeEventListener(e,n),t(i)});else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type '+typeof r)}});var ba={};it(ba,{WebSocketServer:()=>Ar,default:()=>xu});var Ds,Qt,Ct,Cs,Ar,xu,wa=ie(()=>{x();y();Ds=ds(xa()),Qt=new Map,Ct=null,Cs=class extends Ds.EventEmitter{constructor(e){super(),this.id=e,this.readyState=1,this.bufferedAmount=0,this.isAlive=!0}send(e){this.readyState===1&&self.postMessage({t:"msg",id:this.id,d:String(e)})}ping(){this.emit("pong")}close(){this._end()}terminate(){this._end()}_end(){this.readyState!==3&&(this.readyState=3,Qt.delete(this.id),Ct&&Ct.clients.delete(this),self.postMessage({t:"close",id:this.id}),this.emit("close"))}},Ar=class extends Ds.EventEmitter{constructor(){super(),this.clients=new Set,Ct=this,globalThis.__wss=this}close(){}};globalThis.__wsOpen=r=>{let e=new Cs(r);Qt.set(r,e),Ct.clients.add(e),Ct.emit("connection",e,{headers:{},socket:{remoteAddress:"127.0.0.1"}})};globalThis.__wsMsg=(r,e)=>{let t=Qt.get(r);t&&t.emit("message",e,!1)};globalThis.__wsClose=r=>{let e=Qt.get(r);e&&(e.readyState=3,Qt.delete(r),Ct.clients.delete(e),e.emit("close"))};xu={WebSocketServer:Ar}});var Ea={};it(Ea,{default:()=>bu,tmpdir:()=>Ma});var Ma,bu,Ta=ie(()=>{x();y();Ma=()=>"/tmp",bu={tmpdir:Ma}});var Na=$((M1,Oa)=>{"use strict";x();y();var Us=(Nt(),de(Ot)),Xe=(Xt(),de(Vt)),wu=(Ta(),de(Ea)),Aa=kt(),Rr=r=>Us.createHash("sha256").update(r).digest("hex"),_r=(r,e)=>Us.createHmac("sha256",r).update(e).digest(),ka=r=>r.split("/").map(e=>encodeURIComponent(e).replace(/[!'()*]/g,t=>"%"+t.charCodeAt(0).toString(16).toUpperCase())).join("/"),lt=A.from("SQLite format 3\0","latin1");function qs(r=w.env){let e=(r.EA_S3_ENDPOINT||"").trim().replace(/\/+$/,"");if(!e)return null;let t={endpoint:e,bucket:(r.EA_S3_BUCKET||"").trim(),keyId:(r.EA_S3_KEY_ID||"").trim(),secret:(r.EA_S3_SECRET||"").trim(),region:(r.EA_S3_REGION||"auto").trim(),object:(r.EA_S3_OBJECT||"eternal-arena.db").trim(),minutes:Math.max(1,Number(r.EA_S3_MINUTES)||5)},s=[["EA_S3_BUCKET",t.bucket],["EA_S3_KEY_ID",t.keyId],["EA_S3_SECRET",t.secret]].filter(([,n])=>!n).map(([n])=>n);if(s.length)throw new Error(`Sauvegarde dans le nuage : il manque ${s.join(", ")} (variables d'environnement).`);return t}function _a({method:r,url:e,headers:t,payloadHash:s,keyId:n,secret:i,region:a,service:o="s3",amzDate:l}){let c=new URL(e),u=l.slice(0,8),d=Object.keys(t).map(F=>F.toLowerCase()).sort(),f=Object.fromEntries(Object.entries(t).map(([F,P])=>[F.toLowerCase(),String(P).trim()])),h=d.map(F=>`${F}:${f[F]}
`).join(""),m=d.join(";"),g=[...c.searchParams.entries()].sort(([F],[P])=>F<P?-1:F>P?1:0).map(([F,P])=>`${encodeURIComponent(F)}=${encodeURIComponent(P)}`).join("&"),b=[r,c.pathname,g,h,m,s].join(`
`),E=`${u}/${a}/${o}/aws4_request`,R=["AWS4-HMAC-SHA256",l,E,Rr(b)].join(`
`),I=_r(_r(_r(_r("AWS4"+i,u),a),o),"aws4_request"),q=Us.createHmac("sha256",I).update(R).digest("hex");return`AWS4-HMAC-SHA256 Credential=${n}/${E}, SignedHeaders=${m}, Signature=${q}`}async function Ra(r,e,t,s=2e4,n=r.object){let i=`${r.endpoint}/${ka(r.bucket)}/${ka(n)}`,a=new URL(i),o=t||A.alloc(0),l=Rr(o),c=new Date().toISOString().replace(/[:-]|\.\d{3}/g,""),u={host:a.host,"x-amz-content-sha256":l,"x-amz-date":c};return u.Authorization=_a({method:e,url:i,headers:u,payloadHash:l,keyId:r.keyId,secret:r.secret,region:r.region,amzDate:c}),delete u.host,await fetch(i,{method:e,headers:u,body:t||void 0,signal:AbortSignal.timeout(s)})}var Ps=(r,e)=>{let t=r===403?" (cl\xE9 refus\xE9e : v\xE9rifiez EA_S3_KEY_ID, EA_S3_SECRET, EA_S3_REGION et les droits de la cl\xE9)":r===404&&/NoSuchBucket/i.test(e)?" (le bucket n'existe pas : v\xE9rifiez EA_S3_BUCKET)":"";return`r\xE9ponse ${r}${t} ${String(e).slice(0,160)}`.trim()};async function La(r){let e=await Ra(r,"GET",null,6e4);if(e.status===404){let s=await e.text();if(/NoSuchBucket/i.test(s))throw new Error(Ps(404,s));return null}if(!e.ok)throw new Error(Ps(e.status,await e.text()));let t=A.from(await e.arrayBuffer());if(t.length<lt.length||!t.subarray(0,lt.length).equals(lt))throw new Error("le fichier du nuage n'est pas une base SQLite valide : d\xE9marrage annul\xE9 pour ne rien \xE9craser");return t}async function Bs(r,e,t=r.object){if(e.length<lt.length||!e.subarray(0,lt.length).equals(lt))throw new Error("fichier \xE0 envoyer invalide (pas une base SQLite)");let s=await Ra(r,"PUT",e,6e4,t);if(!s.ok)throw new Error(Ps(s.status,await s.text()))}async function Mu(r,e=w.env,t=3){let s=qs(e);if(!s)return"Sauvegarde dans le nuage : d\xE9sactiv\xE9e.";if(Xe.existsSync(r)&&Xe.statSync(r).size>0)return"Base locale d\xE9j\xE0 pr\xE9sente : pas de restauration depuis le nuage.";let n;for(let i=1;i<=t;i++)try{let a=await La(s);if(!a)return"Aucune sauvegarde dans le nuage pour l'instant : d\xE9marrage avec une base neuve.";Xe.mkdirSync(Aa.dirname(r),{recursive:!0});let o=`${r}.restore-${w.pid}`;return Xe.writeFileSync(o,a),Xe.renameSync(o,r),`Base restaur\xE9e depuis le nuage (${(a.length/1024).toFixed(0)} Ko).`}catch(a){n=a,i<t&&await new Promise(o=>_(o,2e3*i))}throw new Error(`Impossible de r\xE9cup\xE9rer la base depuis le nuage : ${n&&n.message}`)}var va=null,Sa=new Map;async function Eu(r,e=w.env){let t=qs(e);if(!t)return{skipped:"d\xE9sactiv\xE9"};let s=Aa.join(wu.tmpdir(),`ea-cloud-${w.pid}.db`);try{Xe.unlinkSync(s)}catch{}r.exec(`VACUUM INTO '${s.replace(/'/g,"''")}'`);try{let n=Xe.readFileSync(s),i=Rr(n);if(i===va)return{skipped:"inchang\xE9"};await Bs(t,n),va=i;let a=new Date,o=t.object.replace(/\.db$/,""),l=[`${o}.heure${String(a.getUTCHours()).padStart(2,"0")}.db`,`${o}.jour${a.getUTCDay()}.db`];for(let c of l)if(Sa.get(c)!==a.toISOString().slice(0,13))try{await Bs(t,n,c),Sa.set(c,a.toISOString().slice(0,13))}catch(u){console.error("Copie d'historique impossible :",u.message)}return{sent:n.length}}finally{try{Xe.unlinkSync(s)}catch{}}}Oa.exports={settings:qs,sign:_a,sha256:Rr,restoreIfNeeded:Mu,pushSnapshot:Eu,download:La,upload:Bs,SQLITE_HEADER:lt}});var we=$((k1,Ca)=>{"use strict";x();y();var Ia=kt(),ct=w.env,Se=(r,e)=>ct[r]!==void 0&&ct[r]!==""?Number(ct[r]):e;Ca.exports={PORT:Se("PORT",3e3),HOST:ct.HOST||"0.0.0.0",DB_PATH:ct.DB_PATH||Ia.join("/server","..","data","eternal-arena.db"),AUTOSAVE_SEC:Se("EA_AUTOSAVE_SEC",4),BACKUP_DIR:ct.EA_BACKUP_DIR||Ia.join("/server","..","data","backups"),BACKUP_HOURS:Se("EA_BACKUP_HOURS",6),BACKUP_KEEP:Se("EA_BACKUP_KEEP",8),TICK_RATE:20,MAX_PLAYERS:Se("EA_MAX_PLAYERS",100),ARENA_RADIUS:2200,PVE_RADIUS:7800,SAFE_RADIUS:180,VIEW_RADIUS:1500,NEWBIE_LEVEL:Se("EA_NEWBIE_LEVEL",5),PVP_DAMAGE_MULT:.5,MAX_MONSTERS:140,MONSTERS_PER_PLAYER:7,ZONE_BOSS_RESPAWN:Se("EA_ZB_RESPAWN",420),BOSS_INTERVAL:Se("EA_BOSS_INTERVAL",480),BOSS_FIRST_DELAY:Se("EA_BOSS_FIRST",150),BOSS_LIFETIME:600,SHOP_ROTATION_MIN:Se("EA_SHOP_ROTATION_MIN",30),INVENTORY_SIZE:80,REWARD_INTERVAL:Se("EA_REWARD_INTERVAL",24*3600),MAX_PAYLOAD:4096,SESSION_DAYS:14,TRUST_PROXY:ct.TRUST_PROXY==="1"}});var Me=$((A1,Ja)=>{"use strict";x();y();var __penv=w.env;(()=>{'use strict';
// ============================================================
//  R\u00c8GLES DU JEU : toutes les donn\u00e9es d'\u00e9quilibrage sont ici.
//  (raret\u00e9s, comp\u00e9tences, monstres, formules de progression)
// ============================================================

// ---------- Raret\u00e9s ----------
// mult = multiplicateur de puissance ; affixes = nombre de bonus suppl\u00e9mentaires ;
// base = poids de tirage (plus petit = plus rare)
const RARITIES = [
  { key: 'common',    name: 'Standard',    color: '#b9b9b9', mult: 1,    affixes: 0, base: 500 },
  { key: 'uncommon',  name: 'R\u00e9glementaire', color: '#52d96b', mult: 1.35, affixes: 1, base: 260 },
  { key: 'rare',      name: 'Tactique',    color: '#4aa8ff', mult: 1.9,  affixes: 2, base: 130 },
  { key: 'epic',      name: 'Sp\u00e9cial',     color: '#b46bff', mult: 2.8,  affixes: 3, base: 60 },
  { key: 'legendary', name: '\u00c9lite',       color: '#ffa629', mult: 4.2,  affixes: 4, base: 10 },
  { key: 'mythic',    name: 'Classifi\u00e9',   color: '#ff4766', mult: 6.5,  affixes: 5, base: 2.5 },
  { key: 'divine',    name: 'Top secret',  color: '#fff2a8', mult: 10,   affixes: 6, base: 0.3 },
  { key: 'unique',    name: 'Prototype',   color: '#2ff3ff', mult: 16,   affixes: 6, base: 0.03 },
];

// ---------- \u00c9quipements ----------
const EQUIP_SLOTS = ['weapon', 'armor', 'helmet', 'boots', 'ring1', 'ring2', 'amulet'];
const SLOT_LABELS = {
  weapon: 'Arme', armor: 'Armure', helmet: 'Casque', boots: 'Bottes',
  ring1: 'Anneau', ring2: 'Anneau', amulet: 'Amulette',
};
const ITEM_TYPES = {
  sword:  { slot: 'weapon', name: 'Couteaux de combat', atkMul: 1.0 },   // (identifiants d'origine gard\u00e9s pour les anciens objets)
  axe:    { slot: 'weapon', name: 'Fusil \u00e0 pompe',      atkMul: 1.25 },
  spear:  { slot: 'weapon', name: 'Lance-missiles',       atkMul: 1.05 },
  bow:    { slot: 'weapon', name: 'Fusil de pr\u00e9cision',           atkMul: 0.95 },
  staff:  { slot: 'weapon', name: 'Arme \u00e0 plasma', atkMul: 1.1 },
  // --- Armes ajout\u00e9es en v1.15 (un mod\u00e8le 3D chacune) ---
  pistol1: { slot: 'weapon', name: 'Pistolet r\u00e9glementaire', atkMul: 1.0 },
  pistol2: { slot: 'weapon', name: 'Pistolet lourd',         atkMul: 1.0 },
  pistol3: { slot: 'weapon', name: 'Pistolet silencieux',    atkMul: 1.0 },
  smg1:    { slot: 'weapon', name: 'Pistolet-mitrailleur',   atkMul: 1.0 },
  smg2:    { slot: 'weapon', name: 'Mitraillette lourde',    atkMul: 1.0 },
  ar1:     { slot: 'weapon', name: "Fusil d'assaut",         atkMul: 1.0 },
  ar2:     { slot: 'weapon', name: 'Carabine',               atkMul: 1.0 },
  ar3:     { slot: 'weapon', name: 'Fusil tactique',         atkMul: 1.0 },
  ar6:     { slot: 'weapon', name: 'Fusil de combat',        atkMul: 1.0 },
  sniper1: { slot: 'weapon', name: 'Fusil de reconnaissance', atkMul: 1.0 },
  sniper3: { slot: 'weapon', name: 'Fusil anti-mat\u00e9riel',    atkMul: 1.0 },
  cross1:  { slot: 'weapon', name: 'Arbal\u00e8te tactique',      atkMul: 1.0 },
  cross2:  { slot: 'weapon', name: 'Arbal\u00e8te explosive',     atkMul: 1.0 },
  gren0:   { slot: 'weapon', name: 'Grenade \u00e0 main',         atkMul: 1.0 },
  gren1:   { slot: 'weapon', name: 'Lance-grenades',         atkMul: 1.0 },
  gren3:   { slot: 'weapon', name: 'Lance-grenades lourd',   atkMul: 1.0 },
  // --- v1.28 : pack d'armes peintes ---
  smg3:    { slot: 'weapon', name: 'Mitraillette compacte',  atkMul: 1.0 },
  smg4:    { slot: 'weapon', name: "Mitraillette d'assaut",  atkMul: 1.0 },
  ar7:     { slot: 'weapon', name: 'Carabine tactique',      atkMul: 1.0 },
  ar8:     { slot: 'weapon', name: 'Fusil modulaire',        atkMul: 1.0 },
  sniper4: { slot: 'weapon', name: 'Fusil de pr\u00e9cision silencieux', atkMul: 1.0 },
  ar9:     { slot: 'weapon', name: "Fusil d'assaut lourd",   atkMul: 1.0 },
  ar10:    { slot: 'weapon', name: 'Fusil \u00e9claireur',        atkMul: 1.0 },
  dmr1:    { slot: 'weapon', name: 'Fusil DMR silencieux',   atkMul: 1.0 },
  lmg1:    { slot: 'weapon', name: 'Mitrailleuse longue port\u00e9e', atkMul: 1.0 },
  // --- v1.69 : 4 nouvelles armes ---
  smg5:    { slot: 'weapon', name: 'Mitraillette tactique',  atkMul: 1.0 },
  sniper5: { slot: 'weapon', name: 'Fusil de tireur d\'\u00e9lite', atkMul: 1.0 },
  ar11:    { slot: 'weapon', name: 'Fusil d\'assaut orange', atkMul: 1.0 },
  ar12:    { slot: 'weapon', name: 'Fusil \u00e0 plasma',         atkMul: 1.0 },
  dmr2:    { slot: 'weapon', name: 'Fusil de pr\u00e9cision DMR', atkMul: 1.0 },
  cannon1: { slot: 'weapon', name: 'Canon \u00e0 plasma lourd',   atkMul: 1.0 },
  pistol4: { slot: 'weapon', name: 'Pistolet de service',    atkMul: 1.0 },
  sniper6: { slot: 'weapon', name: 'Fusil \u00e0 lunette orange', atkMul: 1.0 },
  sg1:    { slot: 'weapon', name: 'Fusil \u00e0 pompe tactique', atkMul: 1.0 },
  armor:  { slot: 'armor',  name: 'Gilet pare-balles' },
  helmet: { slot: 'helmet', name: 'Casque tactique' },
  boots:  { slot: 'boots',  name: 'Rangers' },
  ring:   { slot: 'ring',   name: 'Insigne' },
  amulet: { slot: 'amulet', name: 'Plaque d\'identit\u00e9' },
};
const ITEM_TYPE_IDS = Object.keys(ITEM_TYPES);
const WEAPON_IDS = ['none', 'sword', 'axe', 'spear', 'bow', 'staff', 'pistol1', 'pistol2', 'pistol3', 'smg1', 'smg2', 'ar1', 'ar2', 'ar3', 'ar6', 'sniper1', 'sniper3', 'cross1', 'cross2', 'gren0', 'gren1', 'gren3', 'smg3', 'smg4', 'ar7', 'ar8', 'sniper4', 'ar9', 'ar10', 'dmr1', 'lmg1', 'smg5', 'sniper5', 'ar11', 'ar12', 'dmr2', 'cannon1', 'pistol4', 'sniper6', 'sg1']; // index utilis\u00e9 par le r\u00e9seau

// Style d'attaque normal de chaque arme. Version 3D : TOUTES les armes tirent des projectiles (aucun corps \u00e0 corps).
// pr = apparence du projectile \u00b7 aoe = explosion \u00b7 pierce = traverse les ennemis
const WEAPONS = {
  none:  { kind: 'proj', range: 380, speed: 760,  r: 8,  interval: 0.50, mult: 0.6,  pr: 'stone' },
  sword: { kind: 'proj', range: 540, speed: 1150, r: 8,  interval: 0.34, mult: 0.78, pr: 'knife', critBonus: 18 },
  axe:   { kind: 'proj', range: 600, speed: 760,  r: 14, interval: 0.80, mult: 1.55, pr: 'shell', aoe: 90, nearDist: 200, nearMult: 1.3 },
  spear: { kind: 'proj', range: 820, speed: 1100, r: 10, interval: 0.60, mult: 1.25,  pr: 'javelin', pierce: true, finStun: 0.9 },
  bow:   { kind: 'proj', range: 740, speed: 1000, r: 9,  interval: 0.55, mult: 1.12,  pr: 'arrow', farDist: 380, farMult: 1.3 },
  staff: { kind: 'proj', range: 580, speed: 680,  r: 14, interval: 0.75, mult: 1.3, pr: 'bolt', aoe: 70, energyHit: 2.5 },
  // --- v1.15 : armes \u00e0 feu. count/spread = plusieurs balles par tir ---
  pistol1: { kind: 'proj', range: 540,  speed: 1300, r: 8,  interval: 0.30, mult: 0.66, pr: 'pellet' },
  pistol2: { kind: 'proj', range: 580,  speed: 1250, r: 10, interval: 0.62, mult: 1.40, pr: 'pellet', critBonus: 12 },
  pistol3: { kind: 'proj', range: 520,  speed: 1400, r: 7,  interval: 0.26, mult: 0.60, pr: 'pellet', critBonus: 25 },
  smg1:    { kind: 'proj', range: 460,  speed: 1250, r: 7,  interval: 0.16, mult: 0.36, pr: 'pellet' },
  smg2:    { kind: 'proj', range: 500,  speed: 1250, r: 7,  interval: 0.24, mult: 0.27, pr: 'pellet', count: 2, spread: 0.07 },
  ar1:     { kind: 'proj', range: 640,  speed: 1300, r: 8,  interval: 0.26, mult: 0.62, pr: 'pellet' },
  ar2:     { kind: 'proj', range: 620,  speed: 1350, r: 8,  interval: 0.22, mult: 0.52, pr: 'pellet', critBonus: 8 },
  ar3:     { kind: 'proj', range: 700,  speed: 1300, r: 8,  interval: 0.42, mult: 0.30, pr: 'pellet', count: 3, spread: 0.04 },
  ar6:     { kind: 'proj', range: 740,  speed: 1250, r: 10, interval: 0.50, mult: 1.15, pr: 'pellet', pierce: true },
  sniper1: { kind: 'proj', range: 900,  speed: 1700, r: 8,  interval: 0.78, mult: 1.45, pr: 'arrow', farDist: 400, farMult: 1.3 },
  sniper3: { kind: 'proj', range: 1000, speed: 1800, r: 9,  interval: 1.25, mult: 2.55, pr: 'arrow', pierce: true, finStun: 0.7 },
  cross1:  { kind: 'proj', range: 780,  speed: 1100, r: 9,  interval: 0.68, mult: 1.30, pr: 'arrow', pierce: true },
  cross2:  { kind: 'proj', range: 640,  speed: 950,  r: 12, interval: 0.95, mult: 1.60, pr: 'shell', aoe: 85 },
  gren0:   { kind: 'proj', range: 430,  speed: 650,  r: 12, interval: 0.85, mult: 1.60, pr: 'shell', aoe: 110 },
  gren1:   { kind: 'proj', range: 640,  speed: 820,  r: 13, interval: 1.00, mult: 1.90, pr: 'shell', aoe: 100 },
  gren3:   { kind: 'proj', range: 620,  speed: 760,  r: 15, interval: 1.25, mult: 2.40, pr: 'shell', aoe: 135, nearDist: 180, nearMult: 1.2 },
  // --- v1.28 ---
  smg3:    { kind: 'proj', range: 430,  speed: 1250, r: 7,  interval: 0.13, mult: 0.29, pr: 'pellet' },
  smg4:    { kind: 'proj', range: 480,  speed: 1250, r: 7,  interval: 0.17, mult: 0.42, pr: 'pellet', critBonus: 5 },
  ar7:     { kind: 'proj', range: 620,  speed: 1300, r: 8,  interval: 0.20, mult: 0.46, pr: 'pellet' },
  ar8:     { kind: 'proj', range: 660,  speed: 1300, r: 8,  interval: 0.30, mult: 0.82, pr: 'pellet' },
  sniper4: { kind: 'proj', range: 980,  speed: 1750, r: 8,  interval: 0.95, mult: 1.95, pr: 'arrow', farDist: 400, farMult: 1.3 },
  ar9:     { kind: 'proj', range: 600,  speed: 1250, r: 10, interval: 0.46, mult: 1.0,  pr: 'pellet', pierce: true },
  ar10:    { kind: 'proj', range: 820,  speed: 1400, r: 8,  interval: 0.36, mult: 0.85, pr: 'pellet', critBonus: 10 },
  dmr1:    { kind: 'proj', range: 860,  speed: 1500, r: 8,  interval: 0.55, mult: 1.25, pr: 'pellet', critBonus: 12 },
  lmg1:    { kind: 'proj', range: 700,  speed: 1300, r: 8,  interval: 0.14, mult: 0.34, pr: 'pellet' },
  // --- v1.69 ---
  smg5:    { kind: 'proj', range: 470,  speed: 1250, r: 7,  interval: 0.15, mult: 0.38, pr: 'pellet', critBonus: 6 },
  sniper5: { kind: 'proj', range: 1020, speed: 1800, r: 8,  interval: 1.05, mult: 2.15, pr: 'arrow', farDist: 420, farMult: 1.3 },
  ar11:    { kind: 'proj', range: 680,  speed: 1300, r: 8,  interval: 0.24, mult: 0.58, pr: 'pellet', critBonus: 8 },
  ar12:    { kind: 'proj', range: 720,  speed: 1200, r: 11, interval: 0.48, mult: 1.1,  pr: 'bolt', aoe: 60 },
  // --- v1.73 ---
  dmr2:    { kind: 'proj', range: 880,  speed: 1500, r: 8,  interval: 0.55, mult: 1.15, pr: 'arrow', critBonus: 6 },
  cannon1: { kind: 'proj', range: 640,  speed: 1000, r: 13, interval: 0.95, mult: 1.75, pr: 'bolt', aoe: 80 },
  pistol4: { kind: 'proj', range: 520,  speed: 1250, r: 7,  interval: 0.34, mult: 0.62, pr: 'pellet', critBonus: 10 },
  sg1:    { kind: 'proj', range: 460, speed: 1100, r: 10, interval: 0.85, mult: 0.62, pr: 'pellet', count: 5, spread: 0.11, nearDist: 160, nearMult: 1.25 },
  sniper6: { kind: 'proj', range: 1080, speed: 1850, r: 8,  interval: 1.2,  mult: 2.45, pr: 'arrow', farDist: 440, farMult: 1.35 },
};

// Noms g\u00e9n\u00e9r\u00e9s selon la raret\u00e9
const NAME_PARTS = {
  0: ['de recrue', 'de r\u00e9serve', "d'entra\u00eenement", 'de surplus', 'de caserne'],
  1: ['de patrouille', 'du fantassin', 'r\u00e9glementaire', 'de campagne'],
  2: ['des Forces sp\u00e9ciales', 'du Commando', 'de reconnaissance', 'du Faucon'],
  3: ["de l'Ombre", 'du Blitz', "de l'Op\u00e9ration Temp\u00eate", 'du Cr\u00e9puscule'],
  4: ['du Colonel', "de l'Aube rouge", "du R\u00e9giment d'\u00e9lite", 'du Ph\u00e9nix'],
  5: ['du Quartier g\u00e9n\u00e9ral', "de l'Apocalypse", 'du Black Ops', 'de la Zone interdite'],
  6: ['du Haut commandement', 'de la Derni\u00e8re ligne', 'du Projet \u00c9clipse', 'du G\u00e9n\u00e9ral'],
};
const UNIQUE_NAMES = {
  sword: 'Lames Fant\u00f4mes Alpha', axe: 'Fusil \u00e0 pompe \u00ab Dragon \u00bb', spear: 'Perce-Ciel',
  bow: 'Faucon Noir', staff: 'Plasma Prototype X',
  pistol1: 'Colt du G\u00e9n\u00e9ral', pistol2: 'Marteau de Guerre', pistol3: 'Murmure', smg1: 'Temp\u00eate de plomb', smg2: 'Faucheuse',
  ar1: 'Kalash Dor\u00e9e', ar2: 'Vip\u00e8re', ar3: 'Trident', ar6: 'Fl\u00e9au', sniper1: '\u0152il de Lynx', sniper3: 'Jugement Dernier',
  cross1: 'Silence de Mort', cross2: 'Foudre Noire', gren0: 'Ananas Dor\u00e9', gren1: 'Pluie de Feu', gren3: 'Apocalypse',
  smg3: 'Gu\u00eape Rouge', smg4: 'Cyclone Pourpre', ar7: 'Aigle Royal', ar8: 'Chim\u00e8re', sniper4: 'Spectre', ar9: 'Marteau de Thor', ar10: 'Radar Fant\u00f4me', dmr1: 'Souffle Glac\u00e9', lmg1: 'Titan \u00c9ternel', smg5: 'Frelon Bleu', sniper5: '\u0152il de Faucon', ar11: 'Flamme Orange', ar12: '\u00c9clair Vert', dmr2: 'Sentinelle', cannon1: '\u00c9crase-Lune', pistol4: 'Dernier Mot', sniper6: 'Braise du D\u00e9sert', sg1: 'Brise-Porte',
  armor: 'Gilet du Dernier Rempart', helmet: 'Casque du Commandant',
  boots: 'Rangers Silencieux', ring: 'Insigne du Serment', amulet: 'C\u0153ur du Bunker',
};
// Effets sp\u00e9ciaux des objets Uniques
const SPECIALS = {
  lifesteal: { name: 'Transfusion',      desc: (v) => `Vous soigne de ${v}% des d\u00e9g\u00e2ts inflig\u00e9s`, base: 5,  perUp: 0.4, cap: 30 },
  thorns:    { name: 'Contre-mesures',   desc: (v) => `Renvoie ${v}% des d\u00e9g\u00e2ts re\u00e7us`,           base: 20, perUp: 1.5, cap: 70 },
  execute:   { name: 'Tir d\'ach\u00e8vement', desc: (v) => `+${v}% de d\u00e9g\u00e2ts sur les cibles sous 30% de vie`, base: 35, perUp: 2, cap: 120 },
  haste:     { name: 'Surcadence',       desc: (v) => `-${v}% de temps de recharge`,              base: 15, perUp: 0.8, cap: 45 },
};
const SPECIAL_IDS = Object.keys(SPECIALS);

const MAX_UPGRADE = 25;

// ---------- Comp\u00e9tences ----------
// unlock = niveau requis. Chaque comp\u00e9tence s'apprend avec 1 point puis se renforce (rang +1 = +10% d'efficacit\u00e9).
const SKILLS = [
  { id: 'fan',      name: 'Rafale de couteaux', unlock: 1, cd: 4,  cost: 18, kind: 'proj',   range: 560, speed: 1150, r: 9, mult: 1.05, count: 3, spread: 0.16, pr: 'knife',
    desc: 'Trois dagues lanc\u00e9es en \u00e9ventail.' },
  { id: 'javelin',  name: 'Missile Javelin', unlock: 5, cd: 7, cost: 25, kind: 'proj',   range: 900, speed: 1300, r: 12, mult: 2.4, pr: 'javelin', pierce: true, stun: 0.8,
    desc: 'Un javelot qui traverse les ennemis et les \u00e9tourdit.' },
  { id: 'fireball', name: 'Roquette incendiaire',     unlock: 10, cd: 6,  cost: 30, kind: 'proj',   range: 820, speed: 760, r: 18, aoe: 135, mult: 3.3,
    desc: 'Projectile explosif \u00e0 longue port\u00e9e.' },
  { id: 'frost',    name: 'Grenade cryog\u00e9nique',    unlock: 20, cd: 11, cost: 35, kind: 'circle', radius: 255, mult: 1.9, slow: 0.45, slowT: 3,
    desc: 'Onde de glace qui ralentit les ennemis de 45%.' },
  { id: 'heal',     name: 'Kit de soins',   unlock: 30, cd: 24, cost: 40, kind: 'heal',   pct: 0.35,
    desc: 'Rend 35% de vos points de vie.' },
  { id: 'rage',     name: 'Stimulants',           unlock: 40, cd: 30, cost: 30, kind: 'buff',   dur: 8, atk: 0.45, spd: 20,
    desc: '+45% d\'attaque et +20% de vitesse pendant 8 s.' },
  { id: 'meteor',   name: 'Frappe a\u00e9rienne',          unlock: 60, cd: 16, cost: 50, kind: 'meteor', range: 540, radius: 215, delay: 0.9, mult: 5.0,
    desc: 'Appelle un m\u00e9t\u00e9ore sur la zone vis\u00e9e (impact apr\u00e8s 0,9 s).' },
];
// Comp\u00e9tences propres aux classes. Elles n'ont pas de niveau propre : le niveau requis d\u00e9pend de l'emplacement (SLOT_UNLOCK).
const NEW_SKILLS = [
  { id: 'grenade', name: 'Grenade',            cd: 4,  cost: 18, kind: 'proj',    range: 520, speed: 700, r: 14, aoe: 150, mult: 2.4, pr: 'shell',
    desc: "Une grenade qui explose au contact ou en fin de course." },
  { id: 'shrapnel', name: 'Mitraille',         cd: 7,  cost: 25, kind: 'proj',    range: 360, speed: 1100, r: 9, mult: 0.75, count: 7, spread: 0.13, pr: 'pellet',
    desc: "Sept plombs en \u00e9ventail : d\u00e9vastateur de pr\u00e8s, inutile de loin." },
  { id: 'recoil',  name: 'Saut propuls\u00e9',      cd: 9,  cost: 25, kind: 'blink',   dist: 280, back: true, invuln: 0.3, blast: 190, mult: 2.2, stun: 0.9,
    desc: "Un tir au sol vous propulse en arri\u00e8re : l'explosion blesse et \u00e9tourdit les ennemis proches." },
  { id: 'warcry',  name: 'Ordre de bataille',      cd: 26, cost: 30, kind: 'warcry',  dur: 7, red: 0.35, atk: 0.2,
    desc: "-35% de d\u00e9g\u00e2ts subis et +20% d'attaque pendant 7 s." },
  { id: 'bombard', name: 'Bombardement d\'artillerie',       cd: 18, cost: 45, kind: 'meteor',  range: 600, radius: 280, delay: 0.8, mult: 3.8, fx: 'bomb',
    desc: "Une pluie d'obus s'abat sur la zone vis\u00e9e (impact apr\u00e8s 0,8 s)." },
  { id: 'blink',   name: 'Saut tactique',        cd: 9,  cost: 20, kind: 'blink',   dist: 320, invuln: 0.35,
    desc: "Vous t\u00e9l\u00e9porte vers l'endroit vis\u00e9 (jusqu'\u00e0 320 de distance)." },
  { id: 'salvo',   name: 'Salve \u00e0 plasma',    cd: 6,  cost: 30, kind: 'proj',    range: 720, speed: 820, r: 13, aoe: 85, mult: 1.5, count: 3, spread: 0.24, pr: 'bolt',
    desc: "Trois traits arcaniques explosifs en \u00e9ventail." },
  { id: 'barrier', name: 'Bouclier \u00e9nerg\u00e9tique', cd: 24, cost: 35, kind: 'barrier', dur: 8, pct: 0.3,
    desc: "Un bouclier absorbe des d\u00e9g\u00e2ts (30% de vos PV max) pendant 8 s." },
  { id: 'volley',  name: 'Rafale de pr\u00e9cision',   cd: 6,  cost: 28, kind: 'proj',    range: 780, speed: 1000, r: 9, mult: 1.15, count: 5, spread: 0.15, pr: 'arrow', pierce: true,
    desc: "Cinq fl\u00e8ches perforantes en \u00e9ventail." },
  { id: 'snipe',   name: 'Tir de sniper',         cd: 10, cost: 30, kind: 'proj',    range: 1100, speed: 1500, r: 10, mult: 4.8, pr: 'arrow', pierce: true, crit: true,
    desc: "Une fl\u00e8che perforante \u00e0 tr\u00e8s longue port\u00e9e : coup critique garanti." },
  { id: 'leap',    name: 'Repli tactique',       cd: 10, cost: 22, kind: 'blink',   dist: 300, back: true, invuln: 0.3, slow: 0.4, slowT: 2, slowR: 210,
    desc: "Bondit en arri\u00e8re et ralentit les ennemis proches de 40%." },
  { id: 'rain',    name: 'Tir de barrage',   cd: 14, cost: 40, kind: 'meteor',  range: 650, radius: 250, delay: 0.6, mult: 4.2, fx: 'rain',
    desc: "Une pluie de fl\u00e8ches s'abat sur la zone vis\u00e9e (impact apr\u00e8s 0,6 s)." },
];
// ---------- Comp\u00e9tences du mode histoire ----------
// Chaque classe d'histoire a 7 comp\u00e9tences qui se d\u00e9bloquent toutes seules avec le niveau d'histoire
// (pas de point \u00e0 d\u00e9penser) et se renforcent en montant de niveau. Le client dessine un effet propre \u00e0 chaque comp\u00e9tence (identifiant \u00ab st_... \u00bb).
const STORY_SLOT_UNLOCK = [1, 3, 5, 8, 11, 14, 18];
const STORY_SKILLS = {
  tank: [
    { id: 'st_quake', name: 'Onde sismique', cd: 7, cost: 20, kind: 'circle', radius: 240, mult: 3.6, stun: 0.6, kb: 260, desc: 'Frappe le sol : blesse et \u00e9tourdit les ennemis autour de toi.' },
    { id: 'st_charge', name: 'Charge du b\u00e9lier', cd: 9, cost: 22, kind: 'lunge', dist: 320, width: 80, mult: 3.2, stun: 0.9, invuln: 0.25, desc: 'Fonce droit devant : frappe et \u00e9tourdit tout sur ton passage.' },
    { id: 'st_roar', name: 'Cri du titan', cd: 20, cost: 25, kind: 'warcry', dur: 7, red: 0.35, atk: 0.2, desc: '-35 % de d\u00e9g\u00e2ts subis et +20 % d\'attaque pendant 7 s.' },
    { id: 'st_axe', name: 'Hache volante', cd: 7, cost: 24, kind: 'proj', range: 650, speed: 950, r: 18, mult: 3.8, pr: 'javelin', pierce: true, stun: 0.5, desc: 'Lance une hache qui traverse les ennemis.' },
    { id: 'st_stone', name: 'Peau de roc', cd: 22, cost: 30, kind: 'barrier', dur: 8, pct: 0.3, desc: 'Un bouclier de pierre absorbe 30 % de tes PV en d\u00e9g\u00e2ts pendant 8 s.' },
    { id: 'st_fury', name: 'Furie', cd: 26, cost: 30, kind: 'buff', dur: 8, atk: 0.45, spd: 15, desc: '+45 % d\'attaque pendant 8 s.' },
    { id: 'st_sky', name: 'Col\u00e8re du ciel', cd: 18, cost: 45, kind: 'meteor', range: 600, radius: 260, delay: 0.8, mult: 9.0, fx: 'meteor', desc: 'Un m\u00e9t\u00e9ore s\'\u00e9crase sur la zone vis\u00e9e.' },
  ],
  mage: [
    { id: 'st_bolts', name: 'Traits d\'arcane', cd: 4, cost: 18, kind: 'proj', range: 720, speed: 900, r: 12, aoe: 70, mult: 1.6, count: 3, spread: 0.2, pr: 'bolt', desc: 'Trois traits d\'arcane explosifs en \u00e9ventail.' },
    { id: 'st_frost', name: 'Nova de givre', cd: 9, cost: 28, kind: 'circle', radius: 250, mult: 2.8, slow: 0.45, slowT: 3, desc: 'Une onde de glace blesse et ralentit les ennemis autour de toi.' },
    { id: 'st_blink', name: 'Pas de l\'ombre', cd: 8, cost: 18, kind: 'blink', dist: 320, invuln: 0.35, desc: 'Te t\u00e9l\u00e9porte vers l\'endroit vis\u00e9.' },
    { id: 'st_fire', name: 'Boule de feu', cd: 6, cost: 30, kind: 'proj', range: 820, speed: 760, r: 18, aoe: 140, mult: 4.6, pr: 'fireball', desc: 'Une boule de feu qui explose \u00e0 l\'impact.' },
    { id: 'st_mana', name: 'Bouclier de mana', cd: 22, cost: 30, kind: 'barrier', dur: 8, pct: 0.3, desc: 'Un bouclier magique absorbe 30 % de tes PV en d\u00e9g\u00e2ts pendant 8 s.' },
    { id: 'st_surge', name: 'Surcharge arcanique', cd: 26, cost: 30, kind: 'buff', dur: 8, atk: 0.45, spd: 10, desc: '+45 % d\'attaque pendant 8 s.' },
    { id: 'st_comet', name: 'Pluie de com\u00e8tes', cd: 16, cost: 45, kind: 'meteor', range: 650, radius: 260, delay: 0.8, mult: 9.0, fx: 'meteor', desc: 'Des com\u00e8tes s\'abattent sur la zone vis\u00e9e.' },
  ],
  archer: [
    { id: 'st_volley', name: 'Vol\u00e9e', cd: 5, cost: 22, kind: 'proj', range: 780, speed: 1000, r: 9, mult: 1.3, count: 5, spread: 0.15, pr: 'arrow', pierce: true, desc: 'Cinq fl\u00e8ches per\u00e7antes en \u00e9ventail.' },
    { id: 'st_leap', name: 'Bond arri\u00e8re', cd: 9, cost: 20, kind: 'blink', dist: 300, back: true, invuln: 0.3, slow: 0.4, slowT: 2, slowR: 210, desc: 'Bondit en arri\u00e8re et ralentit les ennemis proches.' },
    { id: 'st_snipe', name: 'Fl\u00e8che per\u00e7ante', cd: 9, cost: 28, kind: 'proj', range: 1100, speed: 1500, r: 10, mult: 5.5, pr: 'arrow', pierce: true, crit: true, desc: 'Une fl\u00e8che \u00e0 tr\u00e8s longue port\u00e9e : coup critique garanti.' },
    { id: 'st_trap', name: 'Pi\u00e8ge de glace', cd: 11, cost: 25, kind: 'circle', radius: 230, mult: 2.4, slow: 0.5, slowT: 3, desc: 'G\u00e8le le sol autour de toi : blesse et ralentit les ennemis.' },
    { id: 'st_focus', name: '\u0152il de faucon', cd: 24, cost: 30, kind: 'buff', dur: 8, atk: 0.4, spd: 20, desc: '+40 % d\'attaque pendant 8 s.' },
    { id: 'st_bandage', name: 'Bandage', cd: 24, cost: 35, kind: 'heal', pct: 0.3, desc: 'Rend 30 % de tes PV.' },
    { id: 'st_rain', name: 'Pluie de fl\u00e8ches', cd: 14, cost: 40, kind: 'meteor', range: 650, radius: 250, delay: 0.6, mult: 7.0, fx: 'rain', desc: 'Une pluie de fl\u00e8ches s\'abat sur la zone vis\u00e9e.' },
  ],
  support: [
    { id: 'st_light', name: '\u00c9clats de lumi\u00e8re', cd: 4, cost: 16, kind: 'proj', range: 700, speed: 850, r: 12, aoe: 60, mult: 1.3, count: 3, spread: 0.18, pr: 'bolt', desc: 'Trois \u00e9clats de lumi\u00e8re en \u00e9ventail.' },
    { id: 'st_prayer', name: 'Pri\u00e8re de soin', cd: 14, cost: 30, kind: 'heal', pct: 0.35, party: 650, desc: 'Rend 35 % de leurs PV \u00e0 toi et \u00e0 tes alli\u00e9s proches.' },
    { id: 'st_halo', name: 'Halo sacr\u00e9', cd: 9, cost: 25, kind: 'circle', radius: 260, mult: 2.6, slow: 0.35, slowT: 2, desc: 'Un cercle de lumi\u00e8re blesse et ralentit les ennemis autour de toi.' },
    { id: 'st_ward', name: 'B\u00e9n\u00e9diction', cd: 20, cost: 30, kind: 'barrier', dur: 8, pct: 0.3, desc: 'Une protection divine absorbe 30 % de tes PV en d\u00e9g\u00e2ts pendant 8 s.' },
    { id: 'st_step', name: 'Pas de lumi\u00e8re', cd: 8, cost: 18, kind: 'blink', dist: 300, invuln: 0.35, desc: 'Te t\u00e9l\u00e9porte vers l\'endroit vis\u00e9.' },
    { id: 'st_hymn', name: 'Hymne de courage', cd: 22, cost: 30, kind: 'warcry', dur: 8, red: 0.3, atk: 0.25, desc: '-30 % de d\u00e9g\u00e2ts subis et +25 % d\'attaque pendant 8 s.' },
    { id: 'st_judge', name: 'Jugement', cd: 16, cost: 45, kind: 'meteor', range: 620, radius: 260, delay: 0.7, mult: 7.5, fx: 'meteor', desc: 'Une colonne de lumi\u00e8re frappe la zone vis\u00e9e.' },
  ],
};
/** Rang d'une comp\u00e9tence d'histoire : 1 au d\u00e9blocage, +1 tous les 3 niveaux d'histoire (+10 % d'efficacit\u00e9 par rang). */
const storySkillRank = (lvl, slot) => ((lvl | 0) < STORY_SLOT_UNLOCK[slot] ? 0 : 1 + Math.floor(((lvl | 0) - STORY_SLOT_UNLOCK[slot]) / 3));
const SKILL_DEFS = {};
for (const sk of SKILLS) SKILL_DEFS[sk.id] = sk;
for (const sk of NEW_SKILLS) SKILL_DEFS[sk.id] = sk;
for (const k of Object.keys(STORY_SKILLS)) for (const sk of STORY_SKILLS[k]) SKILL_DEFS[sk.id] = sk;
// Niveau requis pour d\u00e9bloquer chacun des 7 emplacements de comp\u00e9tence
const SLOT_UNLOCK = [1, 5, 10, 20, 30, 40, 60];

// ---------- Classes ----------
// kit : les 7 comp\u00e9tences (une par emplacement). mods : multiplicateurs sur les stats de base du niveau.
// weapons : armes de pr\u00e9dilection (+8% d'attaque). skillMods : bonus propres \u00e0 certaines comp\u00e9tences.
// passive : effet permanent ; les champs num\u00e9riques sont lus par le serveur (voir world.js).
const CLASSES = {
  // (les identifiants \u00ab adventurer \u00bb et \u00ab warrior \u00bb sont ceux d'origine : les anciens comptes sont convertis sans rien perdre)
  adventurer: {
    name: '\u00c9claireur', role: 'Polyvalent \u00b7 Couteaux et missiles', color: '#d9b45a',
    desc: "Touche-\u00e0-tout : rafale de couteaux, missile qui \u00e9tourdit, roquettes incendiaires et grenades cryo. Aucune faiblesse, aucune sp\u00e9cialit\u00e9.",
    mods: { hp: 1, atk: 1, def: 1, crit: 0, cdmg: 0, spd: 0 }, weapons: ['pistol1', 'pistol2', 'ar1', 'ar3', 'smg3', 'ar7', 'smg5', 'ar11'],
    kit: ['fan', 'javelin', 'fireball', 'frost', 'heal', 'rage', 'meteor'],
    skillMods: {},
    passive: { id: 'resourceful', name: 'D\u00e9brouillard', desc: '+10% d\'exp\u00e9rience et +10% de cr\u00e9dits gagn\u00e9s sur les monstres.', xp: 1.1, gold: 1.1 },
    starter: 'pistol4',
  },
  warrior: {
    name: 'Grenadier', role: 'Explosifs \u00b7 R\u00e9sistant', color: '#e0503a',
    desc: "Fusil \u00e0 pompe, grenades et obus : beaucoup de vie, une grosse d\u00e9fense, des explosions de zone. Parfait pour apprendre la parade.",
    mods: { hp: 1.25, atk: 0.95, def: 1.2, crit: 0, cdmg: 0, spd: 0 }, weapons: ['axe', 'smg2', 'ar6', 'gren0', 'gren3', 'ar9', 'lmg1'],
    kit: ['grenade', 'shrapnel', 'recoil', 'warcry', 'heal', 'rage', 'bombard'],
    skillMods: { grenade: { dmg: 1.2 }, shrapnel: { dmg: 1.2 }, rage: { cd: 0.8 }, bombard: { dmg: 1.1 } },
    passive: { id: 'ironskin', name: 'Blindage lourd', desc: '-10% de d\u00e9g\u00e2ts subis et parade 25% plus longue.', dmgTaken: 0.9, parryWindow: 1.25 },
    starter: 'sg1',
  },
  mage: {
    name: 'Ing\u00e9nieur', role: 'Technologie \u00b7 Fragile', color: '#7a6bff',
    desc: "Armes \u00e0 \u00e9nergie tr\u00e8s puissantes mais peu de blindage : il faut rester mobile. \u00c9nergie qui revient vite, \u00e9quipements moins chers.",
    mods: { hp: 0.8, atk: 1.2, def: 0.85, crit: 3, cdmg: 10, spd: 0 }, weapons: ['staff', 'cross2', 'gren1', 'smg1', 'pistol3', 'smg4', 'ar10', 'ar12'],
    kit: ['fireball', 'frost', 'blink', 'salvo', 'barrier', 'rage', 'meteor'],
    skillMods: { fireball: { dmg: 1.2 }, salvo: { dmg: 1.15 }, meteor: { dmg: 1.25 }, frost: { cd: 0.85 } },
    passive: { id: 'arcane', name: 'R\u00e9acteur compact', desc: '\u00c9nergie +60% plus vite et comp\u00e9tences 10% moins ch\u00e8res.', energyRegen: 1.6, skillCost: 0.9 },
    starter: 'smg5',
  },
  archer: {
    name: 'Sniper', role: 'Distance \u00b7 Mobile', color: '#4fbf5a',
    desc: "Frappe de loin, se d\u00e9place vite et vise les points faibles. Les cibles \u00e9loign\u00e9es subissent bien plus de d\u00e9g\u00e2ts.",
    mods: { hp: 0.9, atk: 1.1, def: 0.9, crit: 6, cdmg: 0, spd: 6 }, weapons: ['bow', 'sniper1', 'sniper3', 'cross1', 'ar2', 'sniper4', 'dmr1', 'ar8', 'sniper5'],
    kit: ['volley', 'snipe', 'leap', 'frost', 'heal', 'rage', 'rain'],
    skillMods: { volley: { dmg: 1.1 }, snipe: { dmg: 1.15 }, rain: { dmg: 1.2 }, leap: { cd: 0.85 } },
    passive: { id: 'eagle', name: 'Lunette thermique', desc: '+25% de d\u00e9g\u00e2ts sur les cibles \u00e0 plus de 320 de distance.', farDmg: 1.25, farDist: 320 },
    starter: 'ar11',
  },
};
const CLASS_IDS = Object.keys(CLASSES);
const DEFAULT_CLASS = 'adventurer';
// Passage \u00e0 la version 3D : les anciennes comp\u00e9tences de corps \u00e0 corps deviennent leur \u00e9quivalent \u00e0 distance (le rang est gard\u00e9)
const SKILL_REMAP = { adventurer: { smash: 'fan', whirl: 'javelin' }, warrior: { smash: 'grenade', whirl: 'shrapnel', rush: 'recoil', quake: 'bombard' } };
// v1.70 : toutes les armes sont utilisables par toutes les classes, sans bonus ni malus
const WEAPON_AFFINITY = 1.0;
// ---------- \u00c9tabli : chaque joueur a UNE arme ; on am\u00e9liore ses composants (v1.73) ----------
const WEAPON_MOD_MAX = 10;
const WEAPON_MODS = {
  dmg:    { name: 'Calibre',          per: 8,   unit: '% de d\u00e9g\u00e2ts',         desc: 'Augmente les d\u00e9g\u00e2ts de chaque tir.' },
  rof:    { name: 'Cadence de tir',     per: 4,   unit: '% de tirs en plus',   desc: 'Tu tires plus vite.' },
  mag:    { name: 'Chargeur',           per: 12,  unit: '% de munitions',      desc: 'Plus de balles avant de devoir recharger.' },
  reload: { name: 'Rechargement',       per: 6,   unit: '% plus rapide',       desc: 'Le rechargement est plus court.' },
  recoil: { name: 'Recul',              per: 8,   unit: '% de recul en moins', desc: 'Les tirs restent pr\u00e9cis quand tu tires en rafale.' },
  range:  { name: 'Port\u00e9e',             per: 5,   unit: '% de port\u00e9e',         desc: 'Tes tirs vont plus loin.' },
  crit:   { name: 'Viseur',             per: 1.5, unit: '% de critique',       desc: 'Plus de chances de coup critique.' },
};
const WEAPON_MOD_IDS = Object.keys(WEAPON_MODS);
const weaponModCap = (level) => Math.min(WEAPON_MOD_MAX, 2 + Math.floor(level / 5));
function weaponModCost(rank, level) {
  return { gold: Math.round((40 + level * 8) * Math.pow(1.5, rank)), mat: 2 + 3 * rank };
}
/** Statistiques r\u00e9elles de l'arme d'un joueur : arme de base + composants am\u00e9lior\u00e9s. */
function weaponStats(ty, mods) {
  const w = WEAPONS[ty] || WEAPONS.none;
  const m = (id) => Math.min(WEAPON_MOD_MAX, (mods && mods[id]) | 0);
  const magBase = Math.max(3, Math.min(40, Math.round(5 / w.interval)));
  const mag = Math.max(1, Math.round(magBase * (1 + 0.12 * m('mag'))));
  const reloadBase = 1.3 + 0.03 * magBase;
  const bloomPerShot = (0.010 + 0.02 * Math.min(1, w.mult)) * (1 - 0.08 * m('recoil'));
  return {
    interval: w.interval / (1 + 0.04 * m('rof')),
    magBase, mag,
    reloadBase, reload: reloadBase * (1 - 0.06 * m('reload')),
    bloomPerShot, bloomMax: 0.20 * (1 - 0.06 * m('recoil')),
    rangeMul: 1 + 0.05 * m('range'),
    dmgMul: 1 + 0.08 * m('dmg'),
    crit: 1.5 * m('crit'),
    recoilMul: 1 - 0.08 * m('recoil'),
  };
}
const weaponVisTier = (mods) => Math.min(5, Math.floor(WEAPON_MOD_IDS.reduce((n, k) => n + ((mods && mods[k]) | 0), 0) / 10));

// ---------- D\u00e9blocages par niveau (v1.70) ----------
// Niveau requis pour utiliser chaque arme (les armes de d\u00e9part des classes : niveau 1)
const WEAPON_UNLOCK = {
  pistol4: 1, sg1: 1, smg5: 1, ar11: 1,
  ar12: 12, dmr2: 25, cannon1: 40, sniper5: 55, sniper6: 70,
};
// Niveau requis pour chaque apparence (0 = tenue de la classe)
const SKIN_UNLOCK = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];   // toutes les apparences sont disponibles d\u00e8s le niveau 1
const SKIN_NAMES = ['', 'Soldat blanc', 'Armure bleue n\u00e9on', 'Pilote bleu', 'Ombre noire', 'Combinaison noire et bleue', 'Assassin dor\u00e9', 'Voyageur dor\u00e9', 'Ma\u00eetre dor\u00e9', 'Ombre rouge', 'Gar\u00e7on anime', 'Tenue myst\u00e8re'];
const CUSTOM_MODEL_UNLOCK = 1;   // import de son propre mod\u00e8le 3D
const ELEMENT_UNLOCKS = { nature: 10, feu: 20, glace: 30, foudre: 40, terre: 50 };   // niveau requis pour chaque \u00e9l\u00e9ment
const ELEMENT_UNLOCK = 10;        // premier \u00e9l\u00e9ment disponible
const ABILITY_UNLOCK = { parry: 3, charge: 8 };   // parade et attaque charg\u00e9e
const CONSUMABLE_UNLOCK = { adren: 12, plate: 16, ration: 20, drink: 25 };
const TREE_TIER_LEVEL = [1, 8, 16, 26, 40];       // niveau requis pour chaque palier de l'arbre de comp\u00e9tences
function weaponDesc(id) {
  const w = WEAPONS[id];
  if (!w) return '';
  const parts = [];
  parts.push(`${(1 / w.interval).toFixed(1).replace('.', ',')} tir(s) par seconde`);
  if (w.count) parts.push(`${w.count} projectiles par tir`);
  if (w.aoe) parts.push('explosion de zone');
  if (w.pierce) parts.push('traverse les ennemis');
  if (w.farMult) parts.push('+30% de d\u00e9g\u00e2ts \u00e0 longue distance');
  if (w.critBonus) parts.push(`+${w.critBonus}% de critique`);
  return parts.join(' \u00b7 ');
}
/** Tout ce qu'un joueur de cette classe d\u00e9bloque en passant du niveau \u00ab from \u00bb (exclu) au niveau \u00ab to \u00bb (inclus). */
function unlocksBetween(kit, from, to) {
  const out = [];
  const inR = (lv) => lv > from && lv <= to;
  kit.forEach((sk, i) => { if (inR(SLOT_UNLOCK[i]) && i > 0) out.push({ lv: SLOT_UNLOCK[i], k: 'skill', n: sk.name, d: sk.desc + ' Apprends-la avec un point de comp\u00e9tence.' }); });
  for (const id of WEAPON_IDS) {
    if (id === 'none' || id === 'sword') continue;
    if (inR(WEAPON_UNLOCK[id] || 1)) out.push({ lv: WEAPON_UNLOCK[id], k: 'weapon', n: ITEM_TYPES[id].name, d: weaponDesc(id) + '. Peut maintenant \u00eatre \u00e9quip\u00e9e et appara\u00eetre en butin.' });
  }
  SKIN_UNLOCK.forEach((lv, i) => { if (i > 0 && inR(lv) && lv > 1) out.push({ lv, k: 'skin', n: SKIN_NAMES[i] || ('Apparence ' + i), d: 'Une nouvelle apparence est disponible dans le menu (Apparence).' }); });
  for (const id of Object.keys(ELEMENT_UNLOCKS)) {
    if (inR(ELEMENT_UNLOCKS[id])) out.push({ lv: ELEMENT_UNLOCKS[id], k: 'element', n: '\u00c9l\u00e9ment ' + ELEMENTS[id].name, d: ELEMENTS[id].desc + ' Choisis-le puis am\u00e9liore-le dans le magasin (onglet \u00c9l\u00e9ments) : il gagne un nouveau pouvoir aux rangs 10, 25 et 50.' });
  }
  if (inR(ABILITY_UNLOCK.parry)) out.push({ lv: ABILITY_UNLOCK.parry, k: 'ability', n: 'Parade', d: 'Appuie juste avant l\'impact d\'une attaque : le coup est annul\u00e9, l\'ennemi est \u00e9tourdi, tu r\u00e9cup\u00e8res de l\'\u00e9nergie et ta prochaine attaque est renforc\u00e9e.' });
  if (inR(ABILITY_UNLOCK.charge)) out.push({ lv: ABILITY_UNLOCK.charge, k: 'ability', n: 'Attaque charg\u00e9e', d: 'Maintiens le tir puis rel\u00e2che : plus tu charges, plus le coup est puissant. \u00c0 charge compl\u00e8te, il \u00e9tourdit la cible et ne peut pas \u00eatre par\u00e9.' });
  for (const id of Object.keys(CONSUMABLE_UNLOCK)) {
    if (inR(CONSUMABLE_UNLOCK[id])) out.push({ lv: CONSUMABLE_UNLOCK[id], k: 'ability', n: CONSUMABLES[id].name, d: CONSUMABLES[id].desc + ' \u00c0 acheter \u00e0 l\'intendance (touche B).' });
  }
  TREE_TIER_LEVEL.forEach((lv, t) => { if (t > 0 && inR(lv)) out.push({ lv, k: 'ability', n: 'Arbre de comp\u00e9tences : palier ' + (t + 1), d: 'Les talents du palier ' + (t + 1) + ' de l\'arbre de comp\u00e9tences sont accessibles (il faut aussi avoir d\u00e9pens\u00e9 assez de points dans la branche).' }); });
  if (inR(5)) out.push({ lv: 5, k: 'feature', n: 'Combat entre joueurs', d: '\u00c0 partir du niveau 5, les autres joueurs peuvent t\'attaquer et tu peux les attaquer (PvP).' });
  return out.sort((a, b) => a.lv - b.lv);
}

for (const c of Object.values(CLASSES)) c.weapons = Object.keys(WEAPON_UNLOCK);
/** Prix pour changer de classe (le premier changement est gratuit). */
function classChangeCost(level) { return 500 + 120 * level; }

const MAX_SKILL_RANK = 200;
// \u00c9volution des pouvoirs : aux rangs 1, 10, 30, 60 et 100 le pouvoir change de palier (effets plus puissants et plus beaux).
const SKILL_TIERS = [1, 10, 30, 60, 100];
const TIER_NAMES = ['Standard', 'Am\u00e9lior\u00e9', '\u00c9lite', 'Ma\u00eetre', 'L\u00e9gendaire'];
const skillTier = (rank) => { let t = 1; for (let i = 0; i < SKILL_TIERS.length; i++) if (rank >= SKILL_TIERS[i]) t = i + 1; return t; };
const skillRankMult = (rank) => 1 + 0.1 * (Math.max(1, rank) - 1);

// ---------- Esquive ----------
const DODGE = { cost: 25, cd: 0.9, dist: 240, dur: 0.18, invuln: 0.38 };
const POTION = { pct: 0.4, cd: 8 };
// Objets consommables : touche, effet et temps de recharge propres \u00e0 chacun (prix selon le niveau)
const CONSUMABLES = {
  adren:  { name: "Injection d'adr\u00e9naline", col: 'adren',  cd: 30, dur: 12, atk: 0.35, price: (L) => 30 + 8 * L, desc: '+35 % de d\u00e9g\u00e2ts et plus de vitesse pendant 12 s.' },
  plate:  { name: 'Plaque de blindage',     col: 'plates', cd: 30, dur: 15, pct: 0.3,  price: (L) => 25 + 7 * L, desc: 'Bouclier de 30 % de vos PV max pendant 15 s.' },
  ration: { name: 'Ration de combat',       col: 'rations', cd: 25, dur: 10, regen: 0.03, price: (L) => 20 + 5 * L, desc: 'R\u00e9g\u00e9n\u00e8re 3 % de vos PV max par seconde pendant 10 s.' },
  drink:  { name: 'Boisson \u00e9nerg\u00e9tique',    col: 'drinks', cd: 20, price: (L) => 15 + 4 * L, desc: 'Recharge toute votre \u00e9nergie d\'un coup.' },
};
const CONSUMABLE_IDS = Object.keys(CONSUMABLES);

// ---------- Comp\u00e9tences d'adresse (skill) ----------
// Parade : on appuie JUSTE avant l'impact. R\u00e9ussie = coup annul\u00e9, ennemi \u00e9tourdi, \u00e9nergie rendue, contre-attaque renforc\u00e9e.
const PARRY = {
  cost: 10, window: 0.32, cd: 0.9, successCd: 0.25, arc: 220,
  grace: 0.45,            // invuln\u00e9rabilit\u00e9 br\u00e8ve apr\u00e8s une parade r\u00e9ussie (vol\u00e9es de projectiles)
  energy: 22,             // \u00e9nergie rendue en cas de r\u00e9ussite
  riposte: 2.5, riposteMult: 1.6, // la prochaine attaque est renforc\u00e9e
  stun: { normal: 2.0, elite: 1.4, boss: 0.9, player: 0.7 },
  stunDmg: 1.35,          // un monstre \u00e9tourdi subit +35% de d\u00e9g\u00e2ts
  bossImmunity: 4,        // un boss ne peut pas \u00eatre \u00e9tourdi en boucle
  reflectMult: 1.4,       // projectile renvoy\u00e9 \u00e0 l'exp\u00e9diteur
  moveMult: 0.5,
};
// Combo : 3 coups encha\u00een\u00e9s, le 3e est un coup final. Chaque coup r\u00e9ussi allonge la s\u00e9rie (bonus de d\u00e9g\u00e2ts plafonn\u00e9).
const COMBO = {
  steps: 3, grace: 0.55, stepBonus: 0.15, finishMult: 1.8, finishRecover: 1.35, finishRange: 1.2,
  streakStep: 0.01, streakCap: 0.2, kbFinish: 260,
};
// Attaque charg\u00e9e : maintenir puis rel\u00e2cher. Ne peut pas \u00eatre par\u00e9e. Charge compl\u00e8te = \u00e9tourdissement.
const CHARGE = {
  min: 0.3, max: 1.1, cost: 20, cd: 1.0, base: 1.4, gain: 2.4, range: 1.3, arcAdd: 25, kb: 380,
  fullStun: 1.0, moveMult: 0.45, holdLimit: 6,
};
/** Seules les attaques \u00ab directes \u00bb se parent : les grosses zones (s\u00e9isme, nova, pluie) s'esquivent. */
function parryable(ab) {
  if (!ab || ab.shape === 'zone' || ab.shape === 'summon' || ab.danger) return false;
  if (ab.shape === 'circle' && ab.radius >= 190) return false;
  return true;
}
const PLAYER_RADIUS = 18;
const PLAYER_SPEED = 250;

// ---------- Progression ----------
function xpToNext(level) { return Math.floor(60 * Math.pow(level, 1.7) + 40); }
/** Mode histoire : courbe d'XP plus rapide (les premiers niveaux arrivent en quelques combats). */
function storyXpToNext(level) { return Math.floor(90 + 70 * Math.pow(level, 1.5)); }   // \u00e9quilibrage : mont\u00e9e de niveau plus lente
function baseStats(level) {
  const L = level - 1;
  return { hp: 100 + 40 * L, atk: 12 + 3.2 * L, def: 4 + 1.6 * L, crit: 5, cdmg: 150 };
}
// ---------- Arbre de comp\u00e9tences : 3 points par niveau gagn\u00e9, \u00e0 r\u00e9partir dans 3 branches ----------
// Chaque n\u0153ud a des rangs (max) et un co\u00fbt par rang. Un n\u0153ud profond s'ouvre quand on a d\u00e9pens\u00e9 assez de points
// dans le reste de sa branche (voir TREE_GATES). fx : effet PAR RANG, lu dans player.js (recompute).
const STAT_PER_LEVEL = 3;
const TREE_BRANCHES = [
  { id: 'assaut',   name: 'Assaut',   color: '#e0503a', desc: 'D\u00e9g\u00e2ts, critiques, \u00e9limination' },
  { id: 'blindage', name: 'Blindage', color: '#7fa05a', desc: 'Vie, d\u00e9fense, survie' },
  { id: 'tactique', name: 'Tactique', color: '#4aa8ff', desc: 'Mobilit\u00e9, \u00e9nergie, r\u00e9cup\u00e9ration, butin' },
];
const TREE_GATES = [0, 5, 10, 15, 25];   // points \u00e0 avoir d\u00e9pens\u00e9s dans la branche pour ouvrir chaque palier
const TREE = {
  // --- Assaut ---
  pui: { branch: 'assaut',   tier: 0, max: 60, cost: 1, name: 'Puissance de feu',      desc: '+1,5 attaque par rang',                                fx: { atk: 1.5 } },
  cdm: { branch: 'assaut',   tier: 1, max: 20, cost: 1, name: 'Munitions perforantes', desc: '+2 % de d\u00e9g\u00e2ts critiques par rang',                    fx: { cdmg: 2 } },
  fin: { branch: 'assaut',   tier: 2, max: 10, cost: 1, name: '\u00c9limination',           desc: '+2 % de d\u00e9g\u00e2ts sur les cibles sous 30 % de vie, par rang', fx: { execute: 2 } },
  far: { branch: 'assaut',   tier: 3, max: 10, cost: 1, name: 'Tir de pr\u00e9cision',      desc: '+2 % de d\u00e9g\u00e2ts sur les cibles \u00e0 plus de 320 de distance, par rang', fx: { farDmg: 0.02 } },
  raf: { branch: 'assaut',   tier: 4, max: 5,  cost: 3, name: 'Tir soutenu',           desc: '+4 % de d\u00e9g\u00e2ts sur tout, par rang',                    fx: { dmgPct: 0.04 } },
  // --- Blindage ---
  vit: { branch: 'blindage', tier: 0, max: 60, cost: 1, name: 'Endurance',             desc: '+20 PV par rang',                                      fx: { hp: 20 } },
  rob: { branch: 'blindage', tier: 0, max: 60, cost: 1, name: 'Blindage l\u00e9ger',        desc: '+1 d\u00e9fense par rang',                                  fx: { def: 1 } },
  rgn: { branch: 'blindage', tier: 1, max: 10, cost: 1, name: 'Trousse de secours',    desc: 'R\u00e9g\u00e9n\u00e8re 0,15 % de ta vie par seconde, par rang',      fx: { regen: 0.0015 } },
  thr: { branch: 'blindage', tier: 2, max: 10, cost: 1, name: 'Plaques r\u00e9actives',     desc: 'Renvoie +2 % des d\u00e9g\u00e2ts re\u00e7us, par rang',              fx: { thorns: 2 } },
  red: { branch: 'blindage', tier: 3, max: 10, cost: 1, name: 'Gilet lourd',           desc: '-1 % de d\u00e9g\u00e2ts subis, par rang',                       fx: { dmgRed: 0.01 } },
  fort:{ branch: 'blindage', tier: 4, max: 5,  cost: 3, name: 'Forteresse',            desc: '+4 % de PV maximum, par rang',                         fx: { hpPct: 0.04 } },
  // --- Tactique ---
  agi: { branch: 'tactique', tier: 0, max: 40, cost: 1, name: 'Mobilit\u00e9',              desc: '+0,15 % de vitesse par rang',                          fx: { spd: 0.15 } },
  nrg: { branch: 'tactique', tier: 0, max: 15, cost: 1, name: "Batteries d'appoint",   desc: '+3 % de vitesse de recharge de l\'\u00e9nergie, par rang',  fx: { energyRegen: 0.03 } },
  rel: { branch: 'tactique', tier: 1, max: 10, cost: 1, name: 'Recharge des comp\u00e9tences', desc: '-1,5 % de temps de recharge des comp\u00e9tences, par rang', fx: { haste: 1.5 } },
  log: { branch: 'tactique', tier: 2, max: 10, cost: 1, name: 'Logistique',            desc: '+2 % d\'exp\u00e9rience et +3 % de cr\u00e9dits sur les monstres, par rang', fx: { xp: 0.02, gold: 0.03 } },
  ls:  { branch: 'tactique', tier: 3, max: 10, cost: 1, name: 'M\u00e9dic embarqu\u00e9',        desc: 'Te soigne de 0,8 % des d\u00e9g\u00e2ts inflig\u00e9s, par rang',     fx: { lifesteal: 0.8 } },
  cmd: { branch: 'tactique', tier: 4, max: 5,  cost: 3, name: 'Commandement',          desc: '-3 % de co\u00fbt en \u00e9nergie des comp\u00e9tences, par rang',    fx: { skillCost: 0.03 } },
};
const STAT_IDS = Object.keys(TREE);
const STAT_DEFS = TREE;   // ancien nom, gard\u00e9 pour les anciens clients (name + desc)
const STAT_MAX = 1e9;     // les anciens comptes gardent leurs points ; le plafond d'un n\u0153ud est v\u00e9rifi\u00e9 \u00e0 l'achat
function statPointsTotal(level) { return Math.max(0, (level - 1) * STAT_PER_LEVEL); }
/** Points d\u00e9pens\u00e9s dans une branche (hors le n\u0153ud \u00ab except \u00bb). */
function branchSpent(alloc, branch, except) {
  let n = 0;
  for (const k of STAT_IDS) if (TREE[k].branch === branch && k !== except) n += (alloc[k] | 0) * TREE[k].cost;
  return n;
}
/** Peut-on acheter un rang de plus ? Renvoie '' si oui, sinon la raison. */
function treeBlock(alloc, id, level = 9999) {
  const nd = TREE[id];
  if (!nd) return 'N\u0153ud inconnu.';
  if (level < TREE_TIER_LEVEL[nd.tier]) return `Ce palier de l'arbre se d\u00e9bloque au niveau ${TREE_TIER_LEVEL[nd.tier]}.`;
  if ((alloc[id] | 0) >= nd.max) return 'Rang maximum atteint.';
  const need = TREE_GATES[nd.tier];
  if (branchSpent(alloc, nd.branch, id) < need) return `Il faut ${need} points d\u00e9pens\u00e9s dans la branche ${TREE_BRANCHES.find((b) => b.id === nd.branch).name} pour ouvrir ce palier.`;
  return '';
}
// ---------- \u00c9l\u00e9ments (affinit\u00e9 choisie par le joueur) ----------
const ELEMENTS = {
  nature: { name: 'Biologique', desc: 'Vole des points de vie en proportion des d\u00e9g\u00e2ts inflig\u00e9s.', color: 'nature' },
  feu:    { name: 'Incendiaire', desc: 'Enflamme les cibles touch\u00e9es : br\u00fblure en d\u00e9g\u00e2ts par seconde.', color: 'feu' },
  glace:  { name: 'Cryog\u00e9nique', desc: 'Ralentit les monstres touch\u00e9s.', color: 'glace' },
  foudre: { name: '\u00c9lectrique', desc: 'Chance de d\u00e9charger un arc \u00e9lectrique sur d\'autres cibles proches.', color: 'foudre' },
  terre:  { name: 'Blind\u00e9', desc: 'R\u00e9duit tous les d\u00e9g\u00e2ts que tu re\u00e7ois.', color: 'terre' },
};
const ELEMENT_IDS = Object.keys(ELEMENTS);
const ELEMENT_MAX_RANK = 50;
const ELEMENT_MILESTONES = [10, 25, 50];   // rangs qui d\u00e9bloquent un nouveau pouvoir (et co\u00fbtent une relique)
const pct = (x) => Math.round(x * 1000) / 10;
/** Effets r\u00e9els d'un \u00e9l\u00e9ment selon son rang (1 \u00e0 50). Le serveur s'en sert tel quel. */
function elementStats(id, r) {
  r = Math.max(1, Math.min(ELEMENT_MAX_RANK, r | 0 || 1));
  const k = r - 1;
  switch (id) {
    case 'nature': {
      let ls = 0.06 + 0.003 * k; if (r >= 50) ls *= 1.3;
      return { lifesteal: ls, killHeal: r >= 25 ? 0.04 : 0 };
    }
    case 'feu': {
      let b = 0.3 + 0.01 * k; if (r >= 50) b *= 1.4;
      return { burn: b, burnT: 3 + (r >= 10 ? 1 : 0), spread: r >= 25 ? 0.5 : 0, spreadR: 260 };
    }
    case 'glace':
      return { slow: Math.min(0.75, 0.35 + 0.006 * k), slowT: 1.5 + 0.03 * k, freeze: r >= 50 ? 0.2 : (r >= 25 ? 0.1 : 0), bossSlow: r >= 50 };
    case 'foudre':
      return { chain: Math.min(0.65, 0.25 + 0.008 * k), chainMult: 0.6 + 0.005 * k, chains: 1 + (r >= 10 ? 1 : 0) + (r >= 25 ? 1 : 0) + (r >= 50 ? 1 : 0), chainR: 320 };
    case 'terre':
      return { dmgTaken: 1 - Math.min(0.4, 0.12 + 0.0025 * k + (r >= 50 ? 0.04 : 0)), reflect: r >= 50 ? 0.3 : (r >= 25 ? 0.15 : 0) };
  }
  return {};
}
/** Texte des effets au rang donn\u00e9 (affich\u00e9 dans l'onglet \u00c9l\u00e9ments). */
function elementLines(id, r) {
  const s = elementStats(id, r), L = [];
  if (id === 'nature') { L.push(`Vol de vie : ${pct(s.lifesteal)} % des d\u00e9g\u00e2ts`); if (s.killHeal) L.push(`Un monstre tu\u00e9 te rend ${pct(s.killHeal)} % de tes PV max`); }
  if (id === 'feu') { L.push(`Br\u00fblure : ${pct(s.burn)} % des d\u00e9g\u00e2ts par seconde pendant ${s.burnT} s`); if (s.spread) L.push(`La br\u00fblure se propage aux monstres proches (${pct(s.spread)} %)`); }
  if (id === 'glace') { L.push(`Ralentit de ${pct(s.slow)} % pendant ${s.slowT.toFixed(1)} s`); if (s.freeze) L.push(`${pct(s.freeze)} % de chances de geler la cible 1 s`); if (s.bossSlow) L.push('Ralentit aussi les boss (moiti\u00e9 moins)'); }
  if (id === 'foudre') L.push(`${pct(s.chain)} % de chances de foudroyer jusqu'\u00e0 ${s.chains} cible${s.chains > 1 ? 's' : ''} proches (${pct(s.chainMult)} % des d\u00e9g\u00e2ts)`);
  if (id === 'terre') { L.push(`D\u00e9g\u00e2ts re\u00e7us r\u00e9duits de ${pct(1 - s.dmgTaken)} %`); if (s.reflect) L.push(`Renvoie ${pct(s.reflect)} % des d\u00e9g\u00e2ts subis aux monstres`); }
  return L;
}
/** Co\u00fbt pour passer de r \u00e0 r+1. */
function elementUpCost(r) {
  return { gold: Math.floor(150 * Math.pow(r, 1.5)), crystals: 1 + Math.floor(r / 4), relics: ELEMENT_MILESTONES.includes(r + 1) ? 1 : 0 };
}
function elementPrice(level) { return 100 + 40 * level; }   // changer d'\u00e9l\u00e9ment actif (le premier choix est gratuit)
function respecPrice(level) { return 50 + 25 * level; }
function potionPrice(level) { return 20 + 6 * level; }
function stonePrice(level) { return 40 + 9 * level; }
function materialsPrice10(level) { return 60 + 12 * level; }

// ---------- Monstres ----------
// tier : normal / elite / boss.  Les stats d\u00e9pendent du niveau (voir monsterStats).
const MONSTERS = {
  slime: {
    name: 'Boue toxique', tier: 'normal', weight: 30, hpM: 1.0, atkM: 1.0, defM: 0.5, speed: 95, r: 24, aggro: 330,
    xpM: 1, goldM: 1, drop: 0.05, maxRar: 3,
    abilities: [{ id: 'splat', shape: 'circle', radius: 64, range: 56, wind: 0.55, rec: 0.5, cd: 1.6, mult: 1.0 }],
  },
  goblin: {
    name: 'Mercenaire', tier: 'normal', weight: 25, hpM: 0.9, atkM: 1.0, defM: 0.7, speed: 175, r: 20, aggro: 400,
    xpM: 1.1, goldM: 1.2, drop: 0.055, maxRar: 3,
    abilities: [
      { id: 'stab',  shape: 'cone', range: 64, arc: 80, wind: 0.4, rec: 0.4, cd: 1.1, mult: 1.0 },
      { id: 'throw', shape: 'proj', range: 400, minRange: 170, wind: 0.55, rec: 0.5, cd: 3.5, mult: 0.8, speed: 540, pr: 'dagger' },
    ],
  },
  skeleton: {
    name: 'Soldat zombie', tier: 'normal', weight: 20, hpM: 1.1, atkM: 1.1, defM: 0.9, speed: 140, r: 21, aggro: 450, keep: [230, 380],
    xpM: 1.3, goldM: 1.3, drop: 0.06, maxRar: 3,
    abilities: [
      { id: 'slash', shape: 'cone', range: 64, arc: 90, wind: 0.45, rec: 0.4, cd: 1.4, mult: 1.0 },
      { id: 'arrow', shape: 'proj', range: 540, minRange: 120, wind: 0.7, rec: 0.4, cd: 2.2, mult: 1.0, speed: 720, pr: 'arrow' },
    ],
  },
  wolf: {
    name: 'Chien de guerre', tier: 'normal', weight: 18, hpM: 1.0, atkM: 1.2, defM: 0.6, speed: 235, r: 22, aggro: 480,
    xpM: 1.4, goldM: 1.1, drop: 0.055, maxRar: 3,
    abilities: [
      { id: 'bite',  shape: 'cone', range: 60, arc: 90, wind: 0.3, rec: 0.3, cd: 1.0, mult: 1.0 },
      { id: 'lunge', shape: 'lunge', range: 360, minRange: 150, wind: 0.6, rec: 0.7, cd: 5, mult: 1.7, dist: 310, dur: 0.24 },
    ],
  },
  golem: {
    name: 'Robot de si\u00e8ge', tier: 'elite', weight: 5, hpM: 5.5, atkM: 1.6, defM: 2.2, speed: 85, r: 46, aggro: 450,
    xpM: 6, goldM: 5, drop: 0.22, maxRar: 5, bias: 1.15, crystal: 0.2, stone: 0.3,
    abilities: [
      { id: 'smash', shape: 'cone', range: 115, arc: 100, wind: 0.8, rec: 0.6, cd: 2.0, mult: 1.2 },
      { id: 'slam',  shape: 'circle', radius: 195, range: 170, wind: 1.1, rec: 0.8, cd: 6, mult: 2.0 },
    ],
  },
  dragon: {
    name: 'Drone lourd', tier: 'elite', weight: 1.2, hpM: 11, atkM: 2.0, defM: 1.8, speed: 150, r: 58, aggro: 560,
    xpM: 14, goldM: 10, drop: 0.4, maxRar: 6, bias: 1.2, crystal: 0.6, stone: 0.5,
    abilities: [
      { id: 'tail',     shape: 'circle', radius: 150, range: 140, wind: 0.5, rec: 0.4, cd: 3, mult: 1.3 },
      { id: 'breath',   shape: 'cone', range: 410, arc: 64, minRange: 110, wind: 1.0, rec: 0.8, cd: 7, mult: 2.2 },
      { id: 'fireball', shape: 'proj', range: 720, minRange: 230, wind: 0.8, rec: 0.5, cd: 5, mult: 1.6, speed: 540, aoe: 115, pr: 'fireball' },
    ],
  },
  // ---------- Boss l\u00e9gendaires ----------
  goblin_king: {
    name: 'Grakh, Chef de milice', tier: 'boss', base: 'goblin', hpM: 21, atkM: 2.0, defM: 1.5, speed: 190, r: 54, aggro: 1400,
    xpM: 30, goldM: 40, drop: 1, maxRar: 7, bias: 1.0, crystal: 1, stone: 1, relic: 0.6,
    abilities: [
      { id: 'stab',   shape: 'cone', range: 100, arc: 110, wind: 0.5, rec: 0.4, cd: 1.5, mult: 1.0 },
      { id: 'charge', shape: 'lunge', range: 620, minRange: 220, wind: 0.8, rec: 0.9, cd: 7, mult: 2.0, dist: 540, dur: 0.38 },
      { id: 'quake',  shape: 'circle', radius: 270, range: 230, wind: 1.0, rec: 0.7, cd: 8, mult: 1.8 },
      { id: 'summon', shape: 'summon', range: 900, minion: 'goblin', count: 3, wind: 1.0, rec: 0.6, cd: 16, mult: 0 },
    ],
  },
  lich: {
    name: 'Mortharion, G\u00e9n\u00e9ral zombie', tier: 'boss', base: 'skeleton', hpM: 24, atkM: 2.1, defM: 1.3, speed: 150, r: 46, aggro: 1400, keep: [260, 420],
    xpM: 35, goldM: 45, drop: 1, maxRar: 7, bias: 1.0, crystal: 1, stone: 1, relic: 0.7,
    abilities: [
      { id: 'bolt',   shape: 'proj', range: 700, minRange: 0, wind: 0.5, rec: 0.3, cd: 1.8, mult: 1.2, speed: 620, aoe: 85, pr: 'shadow' },
      { id: 'volley', shape: 'proj', range: 650, minRange: 0, wind: 0.9, rec: 0.5, cd: 6, mult: 1.0, speed: 560, count: 5, spread: 56, pr: 'shadow' },
      { id: 'nova',   shape: 'circle', radius: 340, range: 330, wind: 1.3, rec: 0.7, cd: 9, mult: 2.3 },
      { id: 'rain',   shape: 'zone', range: 800, minRange: 0, radius: 120, count: 4, scatter: 200, wind: 1.2, rec: 0.6, cd: 11, mult: 1.8 },
      { id: 'summon', shape: 'summon', range: 900, minion: 'skeleton', count: 3, wind: 1.0, rec: 0.6, cd: 18, mult: 0 },
    ],
  },
  titan: {
    name: 'Gorund, Titan blind\u00e9', tier: 'boss', base: 'golem', hpM: 36, atkM: 2.3, defM: 3.0, speed: 105, r: 80, aggro: 1400,
    xpM: 45, goldM: 55, drop: 1, maxRar: 7, bias: 1.05, crystal: 1, stone: 1, relic: 0.8,
    abilities: [
      { id: 'smash',   shape: 'cone', range: 170, arc: 120, wind: 0.8, rec: 0.6, cd: 2.2, mult: 1.2 },
      { id: 'slam',    shape: 'circle', radius: 330, range: 260, wind: 1.3, rec: 0.9, cd: 7, mult: 2.2 },
      { id: 'boulder', shape: 'proj', range: 850, minRange: 260, wind: 1.0, rec: 0.6, cd: 6, mult: 1.7, speed: 480, aoe: 150, pr: 'boulder' },
    ],
  },
  oni: {
    name: 'Kurogane, Oni de fer', tier: 'boss', base: 'titan', hpM: 40, atkM: 2.4, defM: 2.6, speed: 150, r: 74, aggro: 1400,
    xpM: 55, goldM: 65, drop: 1, maxRar: 7, bias: 1.08, crystal: 1, stone: 1, relic: 0.9,
    abilities: [
      { id: 'club',   shape: 'cone', range: 165, arc: 110, wind: 0.8, rec: 0.6, cd: 2.0, mult: 1.3 },
      { id: 'rush',   shape: 'lunge', range: 640, minRange: 240, wind: 0.9, rec: 0.9, cd: 8, mult: 2.1, dist: 560, dur: 0.4 },
      { id: 'stomp',  shape: 'circle', radius: 320, range: 250, wind: 1.2, rec: 0.8, cd: 7, mult: 2.2 },
      { id: 'rocks',  shape: 'proj', range: 820, minRange: 250, wind: 1.0, rec: 0.6, cd: 6, mult: 1.6, speed: 500, aoe: 140, count: 3, spread: 30, pr: 'boulder' },
    ],
  },
  kitsune: {
    name: 'Tamamo, Renarde spectrale', tier: 'boss', base: 'lich', hpM: 34, atkM: 2.3, defM: 1.5, speed: 185, r: 58, aggro: 1500,
    xpM: 55, goldM: 65, drop: 1, maxRar: 7, bias: 1.08, crystal: 1, stone: 1, relic: 0.9,
    abilities: [
      { id: 'claw',   shape: 'cone', range: 110, arc: 100, wind: 0.4, rec: 0.3, cd: 1.6, mult: 1.1 },
      { id: 'dash',   shape: 'lunge', range: 600, minRange: 200, wind: 0.6, rec: 0.7, cd: 6, mult: 1.8, dist: 520, dur: 0.28 },
      { id: 'foxfire', shape: 'proj', range: 760, minRange: 0, wind: 0.7, rec: 0.4, cd: 4, mult: 1.2, speed: 600, aoe: 95, count: 5, spread: 60, pr: 'fireball' },
      { id: 'flames', shape: 'zone', range: 850, minRange: 0, radius: 125, count: 5, scatter: 240, wind: 1.2, rec: 0.6, cd: 11, mult: 1.9 },
      { id: 'summon', shape: 'summon', range: 900, minion: 'wolf', count: 3, wind: 1.0, rec: 0.6, cd: 18, mult: 0 },
    ],
  },
  ancient_dragon: {
    name: 'Vyrnax, Drone Alpha', tier: 'boss', base: 'dragon', hpM: 47, atkM: 2.5, defM: 2.2, speed: 175, r: 84, aggro: 1500,
    xpM: 60, goldM: 70, drop: 1, maxRar: 7, bias: 1.1, crystal: 1, stone: 1, relic: 1,
    abilities: [
      { id: 'tail',     shape: 'circle', radius: 190, range: 170, wind: 0.5, rec: 0.4, cd: 3, mult: 1.3 },
      { id: 'breath',   shape: 'cone', range: 560, arc: 78, minRange: 130, wind: 1.1, rec: 0.8, cd: 7, mult: 2.4 },
      { id: 'fireball', shape: 'proj', range: 800, minRange: 260, wind: 0.8, rec: 0.5, cd: 5, mult: 1.7, speed: 560, aoe: 125, count: 3, spread: 36, pr: 'fireball' },
      { id: 'meteors',  shape: 'zone', range: 900, minRange: 0, radius: 135, count: 5, scatter: 260, wind: 1.3, rec: 0.7, cd: 12, mult: 2.0 },
    ],
  },
  // ---------- v1.51 : monstres des zones 4 \u00e0 6 (plus d'anciens monstres dans les nouvelles zones) ----------
  sniper: {
    name: "Tireur d'\u00e9lite", tier: 'normal', weight: 22, hpM: 0.75, atkM: 1.5, defM: 0.6, speed: 150, r: 21, aggro: 720, keep: [380, 560],
    xpM: 1.7, goldM: 1.5, drop: 0.06, maxRar: 4,
    abilities: [
      { id: 'shot',  shape: 'proj', range: 780, minRange: 160, wind: 1.0, rec: 0.6, cd: 2.6, mult: 1.9, speed: 1100, pr: 'arrow' },
      { id: 'pistol', shape: 'cone', range: 62, arc: 80, wind: 0.35, rec: 0.35, cd: 1.1, mult: 0.8 },
    ],
  },
  charger: {
    name: 'Mutant enrag\u00e9', tier: 'normal', weight: 22, hpM: 1.5, atkM: 1.3, defM: 0.8, speed: 270, r: 24, aggro: 520,
    xpM: 1.8, goldM: 1.4, drop: 0.06, maxRar: 4,
    abilities: [
      { id: 'claw',  shape: 'cone', range: 66, arc: 100, wind: 0.3, rec: 0.3, cd: 0.9, mult: 1.0 },
      { id: 'rush',  shape: 'lunge', range: 460, minRange: 180, wind: 0.5, rec: 0.7, cd: 4.5, mult: 2.0, dist: 420, dur: 0.26 },
    ],
  },
  bomber: {
    name: 'Robot kamikaze', tier: 'normal', weight: 16, hpM: 0.85, atkM: 1.5, defM: 0.9, speed: 215, r: 26, aggro: 500,
    xpM: 1.9, goldM: 1.5, drop: 0.06, maxRar: 4,
    abilities: [
      { id: 'blast', shape: 'circle', radius: 175, range: 120, wind: 1.0, rec: 0.6, cd: 4, mult: 2.6 },
    ],
  },
  commando: {
    name: 'Commando fant\u00f4me', tier: 'normal', weight: 24, hpM: 1.25, atkM: 1.5, defM: 1.1, speed: 225, r: 22, aggro: 600, keep: [200, 380],
    xpM: 2.2, goldM: 1.7, drop: 0.065, maxRar: 5,
    abilities: [
      { id: 'slash', shape: 'cone', range: 72, arc: 90, wind: 0.3, rec: 0.3, cd: 1.0, mult: 1.0 },
      { id: 'burst', shape: 'proj', range: 540, minRange: 100, wind: 0.6, rec: 0.4, cd: 3.2, mult: 0.9, speed: 820, count: 3, spread: 20, pr: 'arrow' },
    ],
  },
  tank: {
    name: "Char d'assaut", tier: 'elite', weight: 5, hpM: 7, atkM: 1.8, defM: 2.8, speed: 95, r: 54, aggro: 620,
    xpM: 9, goldM: 7, drop: 0.3, maxRar: 6, bias: 1.15, crystal: 0.35, stone: 0.4,
    abilities: [
      { id: 'cannon', shape: 'proj', range: 780, minRange: 200, wind: 1.0, rec: 0.6, cd: 4.5, mult: 1.8, speed: 520, aoe: 130, pr: 'boulder' },
      { id: 'crush',  shape: 'circle', radius: 175, range: 150, wind: 0.9, rec: 0.7, cd: 5, mult: 1.8 },
    ],
  },
  spectre: {
    name: 'Cyber-spectre', tier: 'elite', weight: 4, hpM: 6, atkM: 2.2, defM: 1.6, speed: 200, r: 36, aggro: 700,
    xpM: 12, goldM: 9, drop: 0.35, maxRar: 7, bias: 1.2, crystal: 0.5, stone: 0.5,
    abilities: [
      { id: 'beam',  shape: 'cone', range: 480, arc: 40, minRange: 80, wind: 0.8, rec: 0.6, cd: 3, mult: 2.2 },
      { id: 'pulse', shape: 'circle', radius: 235, range: 200, wind: 1.0, rec: 0.7, cd: 7, mult: 2.2 },
    ],
  },
  colosse: {
    name: 'Colosse blind\u00e9', tier: 'elite', weight: 3, hpM: 12, atkM: 2.4, defM: 3.2, speed: 90, r: 66, aggro: 640,
    xpM: 16, goldM: 12, drop: 0.45, maxRar: 7, bias: 1.25, crystal: 0.7, stone: 0.6,
    abilities: [
      { id: 'smash',   shape: 'cone', range: 140, arc: 110, wind: 0.8, rec: 0.6, cd: 2.0, mult: 1.3 },
      { id: 'slam',    shape: 'circle', radius: 270, range: 220, wind: 1.2, rec: 0.8, cd: 6, mult: 2.4 },
      { id: 'rockets', shape: 'proj', range: 720, minRange: 200, wind: 0.9, rec: 0.5, cd: 6, mult: 1.2, speed: 560, aoe: 100, count: 4, spread: 40, pr: 'fireball' },
    ],
  },
  // ---------- Boss de zone (un par zone, toujours au m\u00eame endroit, r\u00e9apparaissent apr\u00e8s leur d\u00e9faite) ----------
  zb_sergent: {
    name: 'Sergent Rouille', tier: 'boss', zoneBoss: true, zone: 1, base: 'goblin', hpM: 14, atkM: 1.8, defM: 1.3, speed: 185, r: 44, aggro: 900,
    xpM: 14, goldM: 16, drop: 1, maxRar: 5, bias: 1.0, crystal: 1, stone: 1, relic: 0.15,
    abilities: [
      { id: 'stab',   shape: 'cone', range: 90, arc: 110, wind: 0.5, rec: 0.4, cd: 1.5, mult: 1.0 },
      { id: 'charge', shape: 'lunge', range: 560, minRange: 200, wind: 0.8, rec: 0.9, cd: 7, mult: 1.9, dist: 480, dur: 0.36 },
      { id: 'summon', shape: 'summon', range: 800, minion: 'goblin', count: 2, wind: 1.0, rec: 0.6, cd: 16, mult: 0 },
    ],
  },
  zb_capitaine: {
    name: 'Capitaine Vip\u00e8re', tier: 'boss', zoneBoss: true, zone: 2, base: 'sniper', hpM: 16, atkM: 2.0, defM: 1.2, speed: 170, r: 40, aggro: 1100, keep: [320, 520],
    xpM: 22, goldM: 24, drop: 1, maxRar: 6, bias: 1.0, crystal: 1, stone: 1, relic: 0.25,
    abilities: [
      { id: 'shot',   shape: 'proj', range: 900, minRange: 0, wind: 0.8, rec: 0.4, cd: 2.0, mult: 1.6, speed: 1000, pr: 'arrow' },
      { id: 'volley', shape: 'proj', range: 780, minRange: 0, wind: 0.9, rec: 0.5, cd: 6, mult: 1.0, speed: 800, count: 5, spread: 48, pr: 'arrow' },
      { id: 'rain',   shape: 'zone', range: 800, minRange: 0, radius: 110, count: 4, scatter: 180, wind: 1.2, rec: 0.6, cd: 11, mult: 1.6 },
    ],
  },
  zb_colonel: {
    name: 'Colonel Marteau', tier: 'boss', zoneBoss: true, zone: 3, base: 'tank', hpM: 22, atkM: 2.2, defM: 2.4, speed: 120, r: 70, aggro: 1100,
    xpM: 32, goldM: 34, drop: 1, maxRar: 6, bias: 1.05, crystal: 1, stone: 1, relic: 0.35,
    abilities: [
      { id: 'smash',   shape: 'cone', range: 150, arc: 120, wind: 0.8, rec: 0.6, cd: 2.2, mult: 1.2 },
      { id: 'slam',    shape: 'circle', radius: 300, range: 240, wind: 1.2, rec: 0.9, cd: 7, mult: 2.2 },
      { id: 'cannon',  shape: 'proj', range: 850, minRange: 240, wind: 1.0, rec: 0.6, cd: 5, mult: 1.7, speed: 500, aoe: 140, pr: 'boulder' },
      { id: 'summon',  shape: 'summon', range: 900, minion: 'charger', count: 2, wind: 1.0, rec: 0.6, cd: 17, mult: 0 },
    ],
  },
  zb_general: {
    name: 'G\u00e9n\u00e9ral Spectre', tier: 'boss', zoneBoss: true, zone: 4, base: 'spectre', hpM: 28, atkM: 2.4, defM: 1.8, speed: 190, r: 52, aggro: 1200,
    xpM: 45, goldM: 48, drop: 1, maxRar: 7, bias: 1.1, crystal: 1, stone: 1, relic: 0.5,
    abilities: [
      { id: 'beam',   shape: 'cone', range: 560, arc: 44, minRange: 0, wind: 0.8, rec: 0.5, cd: 3, mult: 2.2 },
      { id: 'pulse',  shape: 'circle', radius: 290, range: 260, wind: 1.1, rec: 0.7, cd: 7, mult: 2.4 },
      { id: 'meteors', shape: 'zone', range: 900, minRange: 0, radius: 130, count: 5, scatter: 240, wind: 1.3, rec: 0.7, cd: 11, mult: 2.0 },
      { id: 'summon', shape: 'summon', range: 900, minion: 'commando', count: 3, wind: 1.0, rec: 0.6, cd: 16, mult: 0 },
    ],
  },
  zb_empereur: {
    name: 'Empereur du N\u00e9ant', tier: 'boss', zoneBoss: true, zone: 5, base: 'colosse', hpM: 40, atkM: 2.7, defM: 3.0, speed: 150, r: 96, aggro: 1300,
    xpM: 80, goldM: 90, drop: 1, maxRar: 7, bias: 1.15, crystal: 1, stone: 1, relic: 1,
    abilities: [
      { id: 'smash',   shape: 'cone', range: 190, arc: 130, wind: 0.8, rec: 0.6, cd: 2.2, mult: 1.3 },
      { id: 'slam',    shape: 'circle', radius: 360, range: 290, wind: 1.3, rec: 0.9, cd: 7, mult: 2.4 },
      { id: 'rockets', shape: 'proj', range: 900, minRange: 220, wind: 0.9, rec: 0.5, cd: 5, mult: 1.4, speed: 600, aoe: 115, count: 5, spread: 50, pr: 'fireball' },
      { id: 'meteors', shape: 'zone', range: 950, minRange: 0, radius: 140, count: 6, scatter: 280, wind: 1.3, rec: 0.7, cd: 10, mult: 2.2 },
      { id: 'summon',  shape: 'summon', range: 900, minion: 'spectre', count: 2, wind: 1.0, rec: 0.6, cd: 20, mult: 0 },
    ],
  },
  // ===================== MODE HISTOIRE (chapitre 1 : la Porte de l'Ombre) =====================
  // Monstres r\u00e9serv\u00e9s au mode histoire (story: true -> jamais dans les ar\u00e8nes). \u00ab danger \u00bb = attaque rouge :
  // pr\u00e9paration tr\u00e8s courte et impossible \u00e0 parer, il faut l'esquiver au bon moment.
  s_grunt: {
    name: "Soldat de l'Ombre", tier: 'normal', story: true, hpM: 0.4, atkM: 0.9, defM: 0.6, speed: 185, r: 20, aggro: 2000,
    xpM: 1, goldM: 0, drop: 0, maxRar: 0,
    abilities: [
      { id: 'cut',   shape: 'cone', range: 70, arc: 90, wind: 0.5, rec: 0.3, cd: 3.0, mult: 0.9, then: 'cut2' },
      { id: 'cut2',  shape: 'cone', range: 78, arc: 110, wind: 0.45, rec: 0.9, cd: 3.0, mult: 1.0, chainOnly: true },
      { id: 'rush',  shape: 'lunge', range: 330, minRange: 150, wind: 0.65, rec: 0.6, cd: 5, mult: 1.3, dist: 260, dur: 0.24 },
      { id: 'overhead', shape: 'cone', range: 85, arc: 70, wind: 0.95, rec: 0.7, cd: 7, mult: 1.9 },
    ],
  },
  s_archer: {
    name: 'Archer spectral', tier: 'normal', story: true, hpM: 0.3, atkM: 0.85, defM: 0.5, speed: 160, r: 19, aggro: 2000, keep: [260, 420],
    xpM: 1.1, goldM: 0, drop: 0, maxRar: 0,
    abilities: [
      { id: 'volley', shape: 'proj', range: 620, minRange: 120, wind: 0.75, rec: 0.5, cd: 2.4, mult: 0.8, speed: 640, pr: 'arrow', count: 3, spread: 18 },
      { id: 'kick',   shape: 'cone', range: 60, arc: 100, wind: 0.45, rec: 0.4, cd: 2.0, mult: 0.7 },
    ],
  },
  s_assassin: {
    name: 'Lame furtive', tier: 'normal', story: true, hpM: 0.35, atkM: 1.15, defM: 0.6, speed: 230, r: 19, aggro: 2000,
    xpM: 1.3, goldM: 0, drop: 0, maxRar: 0,
    abilities: [
      { id: 'flurry', shape: 'cone', range: 66, arc: 80, wind: 0.36, rec: 0.2, cd: 2.4, mult: 0.85, then: 'flurry2' },
      { id: 'flurry2', shape: 'cone', range: 70, arc: 90, wind: 0.32, rec: 0.3, cd: 2.4, mult: 0.85, then: 'retreat', chainOnly: true },
      { id: 'retreat', shape: 'circle', radius: 90, range: 90, wind: 0.34, rec: 0.9, cd: 2.4, mult: 0.7, chainOnly: true },
      { id: 'blink',  shape: 'lunge', range: 380, minRange: 120, wind: 0.32, rec: 0.7, cd: 4.5, mult: 1.6, dist: 320, dur: 0.16, danger: true },
      { id: 'cross',  shape: 'circle', radius: 120, range: 90, wind: 0.5, rec: 0.6, cd: 5.5, mult: 1.2 },
    ],
  },
  s_brute: {
    name: 'Brute cuirass\u00e9e', tier: 'elite', story: true, hpM: 0.9, atkM: 1.4, defM: 1.4, speed: 120, r: 34, aggro: 2000,
    xpM: 3, goldM: 0, drop: 0, maxRar: 0,
    abilities: [
      { id: 'smash', shape: 'cone', range: 100, arc: 120, wind: 0.8, rec: 0.5, cd: 4, mult: 1.6, then: 'backhand' },
      { id: 'backhand', shape: 'cone', range: 110, arc: 150, wind: 0.55, rec: 1.0, cd: 4, mult: 1.3, chainOnly: true },
      { id: 'quake', shape: 'circle', radius: 170, range: 120, wind: 0.62, rec: 0.9, cd: 6, mult: 1.9, danger: true },
      { id: 'charge', shape: 'lunge', range: 420, minRange: 180, wind: 0.9, rec: 1.0, cd: 7, mult: 1.8, dist: 380, dur: 0.4 },
    ],
  },
  s_knight: {
    name: 'Chevalier de la Porte', tier: 'elite', story: true, hpM: 1.2, atkM: 1.5, defM: 1.6, speed: 175, r: 28, aggro: 2000,
    xpM: 4, goldM: 0, drop: 0, maxRar: 0,
    abilities: [
      { id: 'combo',  shape: 'cone', range: 90, arc: 110, wind: 0.5, rec: 0.25, cd: 3.2, mult: 1.1, then: 'combo2' },
      { id: 'combo2', shape: 'cone', range: 95, arc: 120, wind: 0.4, rec: 0.25, cd: 3.2, mult: 1.2, then: 'finish', chainOnly: true },
      { id: 'finish', shape: 'lunge', range: 300, minRange: 0, wind: 0.5, rec: 0.9, cd: 3.2, mult: 1.7, dist: 220, dur: 0.18, danger: true, chainOnly: true },
      { id: 'thrust', shape: 'lunge', range: 400, minRange: 140, wind: 0.42, rec: 0.6, cd: 4.5, mult: 1.7, dist: 340, dur: 0.2, danger: true },
      { id: 'ring',   shape: 'circle', radius: 150, range: 110, wind: 0.85, rec: 0.8, cd: 7, mult: 1.6 },
    ],
  },
  s_boss: {
    name: 'Kurogane, Gardien de la Porte', tier: 'boss', story: true, hpM: 12, atkM: 1.7, defM: 1.8, speed: 185, r: 46, aggro: 3000,
    xpM: 14, goldM: 0, drop: 0, maxRar: 0,
    // phase 1
    abilities: [
      { id: 'cleave', shape: 'cone', range: 120, arc: 130, wind: 0.6, rec: 0.3, cd: 2.6, mult: 1.3, then: 'cleave2' },
      { id: 'cleave2', shape: 'cone', range: 125, arc: 150, wind: 0.5, rec: 0.7, cd: 2.6, mult: 1.4, chainOnly: true },
      { id: 'dash',   shape: 'lunge', range: 500, minRange: 160, wind: 0.6, rec: 0.9, cd: 5, mult: 1.7, dist: 420, dur: 0.26, then: 'cleave2' },
      { id: 'wave',   shape: 'proj', range: 700, minRange: 200, wind: 0.8, rec: 0.6, cd: 6, mult: 1.1, speed: 600, pr: 'shadow', count: 5, spread: 50 },
    ],
    phases: [
      { at: 0.6, name: 'Phase 2 : la Porte s\'ouvre', speed: 1.12, abilities: [
        { id: 'cleave', shape: 'cone', range: 125, arc: 140, wind: 0.52, rec: 0.25, cd: 2.2, mult: 1.4, then: 'cleave2' },
        { id: 'cleave2', shape: 'cone', range: 130, arc: 160, wind: 0.42, rec: 0.25, cd: 2.2, mult: 1.4, then: 'cleave3', chainOnly: true },
        { id: 'cleave3', shape: 'circle', radius: 170, range: 140, wind: 0.5, rec: 0.8, cd: 2.2, mult: 1.5, chainOnly: true },
        { id: 'dash',   shape: 'lunge', range: 520, minRange: 160, wind: 0.45, rec: 0.8, cd: 4, mult: 1.8, dist: 460, dur: 0.24, danger: true, then: 'cleave2' },
        { id: 'rain',   shape: 'zone', range: 900, radius: 110, count: 5, scatter: 260, wind: 1.1, rec: 0.6, cd: 7, mult: 1.6 },
        { id: 'call',   shape: 'summon', range: 900, wind: 1.0, rec: 0.6, cd: 14, minion: 's_grunt', count: 2 },
      ] },
      { at: 0.3, name: 'Phase 3 : fureur du Gardien', speed: 1.25, enrage: true, abilities: [
        { id: 'cleave', shape: 'cone', range: 130, arc: 160, wind: 0.42, rec: 0.2, cd: 1.8, mult: 1.5, then: 'cleave2' },
        { id: 'cleave2', shape: 'cone', range: 135, arc: 170, wind: 0.36, rec: 0.2, cd: 1.8, mult: 1.5, then: 'cleave3', chainOnly: true },
        { id: 'cleave3', shape: 'circle', radius: 190, range: 150, wind: 0.42, rec: 0.7, cd: 1.8, mult: 1.6, chainOnly: true },
        { id: 'dash',   shape: 'lunge', range: 560, minRange: 140, wind: 0.36, rec: 0.7, cd: 3, mult: 1.9, dist: 480, dur: 0.22, danger: true, then: 'cleave2' },
        { id: 'nova',   shape: 'circle', radius: 280, range: 220, wind: 0.75, rec: 1.0, cd: 8, mult: 2.2, danger: true },
        { id: 'fan',    shape: 'proj', range: 760, minRange: 180, wind: 0.6, rec: 0.5, cd: 5, mult: 1.2, speed: 680, pr: 'shadow', count: 9, spread: 110 },
      ] },
    ],
  },
  s_kitsune: {
    name: 'Kitsune aux Neuf Queues', tier: 'boss', story: true, hpM: 1.1, atkM: 1.3, defM: 1.2, speed: 240, r: 60, aggro: 3000,
    xpM: 8, goldM: 0, drop: 0, maxRar: 0,
    abilities: [
      { id: 'claw',  shape: 'cone', range: 150, arc: 120, wind: 0.5, rec: 0.4, cd: 1.5, mult: 1.2 },
      { id: 'pounce', shape: 'lunge', range: 600, minRange: 180, wind: 0.5, rec: 0.6, cd: 4.5, mult: 1.6, dist: 520, dur: 0.24 },
      { id: 'fire',  shape: 'proj', range: 800, minRange: 220, wind: 0.7, rec: 0.5, cd: 5.5, mult: 1.0, speed: 620, pr: 'shadow', count: 5, spread: 60 },
    ],
    phases: [
      { at: 0.5, name: 'Les neuf queues se d\u00e9ploient', speed: 1.2, enrage: true, abilities: [
        { id: 'claw',  shape: 'cone', range: 155, arc: 140, wind: 0.4, rec: 0.35, cd: 1.2, mult: 1.3 },
        { id: 'pounce', shape: 'lunge', range: 650, minRange: 160, wind: 0.4, rec: 0.5, cd: 3.2, mult: 1.7, dist: 560, dur: 0.22, danger: true },
        { id: 'fire',  shape: 'proj', range: 850, minRange: 200, wind: 0.55, rec: 0.45, cd: 4, mult: 1.1, speed: 680, pr: 'shadow', count: 9, spread: 100 },
      ] },
    ],
  },
  s_dodger: {
    name: 'Ombre fuyante', tier: 'normal', story: true, hpM: 0.3, atkM: 1.0, defM: 0.5, speed: 250, r: 18, aggro: 2000, dodger: 0.4,
    xpM: 1.4, goldM: 0, drop: 0, maxRar: 0,
    abilities: [
      { id: 'slash', shape: 'cone', range: 66, arc: 90, wind: 0.35, rec: 0.35, cd: 1.0, mult: 0.9 },
      { id: 'leap',  shape: 'lunge', range: 360, minRange: 100, wind: 0.3, rec: 0.6, cd: 4, mult: 1.4, dist: 300, dur: 0.15 },
    ],
  },
  s_mage: {
    name: 'Mage des ombres', tier: 'normal', story: true, hpM: 0.3, atkM: 1.0, defM: 0.5, speed: 150, r: 20, aggro: 2000, keep: [380, 600],
    xpM: 1.8, goldM: 0, drop: 0, maxRar: 0,
    abilities: [
      { id: 'sigils', shape: 'zone', range: 760, radius: 100, count: 3, scatter: 200, wind: 1.1, rec: 0.6, cd: 6, mult: 1.5 },
      { id: 'bolt',   shape: 'proj', range: 640, minRange: 100, wind: 0.7, rec: 0.5, cd: 2.6, mult: 0.8, speed: 560, pr: 'shadow', count: 1, spread: 0 },
    ],
  },
  s_summoner: {
    name: 'Invocateur des ombres', tier: 'elite', story: true, hpM: 0.7, atkM: 1.0, defM: 1.0, speed: 140, r: 26, aggro: 2000, keep: [320, 520],
    xpM: 3.5, goldM: 0, drop: 0, maxRar: 0,
    abilities: [
      { id: 'call', shape: 'summon', range: 800, wind: 1.0, rec: 0.6, cd: 11, minion: 's_grunt', count: 2 },
      { id: 'bolt', shape: 'proj', range: 600, minRange: 100, wind: 0.8, rec: 0.5, cd: 3, mult: 0.9, speed: 520, pr: 'shadow', count: 2, spread: 20 },
    ],
  },
  s_boss2: {
    name: 'Raiden, Seigneur des Lames', tier: 'boss', story: true, hpM: 14, atkM: 1.8, defM: 1.8, speed: 200, r: 44, aggro: 3000, dodger: 0.15,
    xpM: 16, goldM: 0, drop: 0, maxRar: 0,
    abilities: [
      { id: 'slash', shape: 'cone', range: 125, arc: 120, wind: 0.5, rec: 0.25, cd: 2.2, mult: 1.3, then: 'slash2' },
      { id: 'slash2', shape: 'cone', range: 130, arc: 130, wind: 0.4, rec: 0.6, cd: 2.2, mult: 1.3, chainOnly: true },
      { id: 'blink', shape: 'lunge', range: 560, minRange: 160, wind: 0.4, rec: 0.8, cd: 4, mult: 1.8, dist: 480, dur: 0.2, danger: true, then: 'slash2' },
      { id: 'blades', shape: 'zone', range: 900, radius: 100, count: 4, scatter: 240, wind: 1.0, rec: 0.6, cd: 6, mult: 1.6 },
    ],
    phases: [
      { at: 0.65, name: 'Phase 2 : les lames jumelles', speed: 1.12, abilities: [
        { id: 'slash', shape: 'cone', range: 130, arc: 130, wind: 0.45, rec: 0.2, cd: 2, mult: 1.4, then: 'slash2' },
        { id: 'slash2', shape: 'cone', range: 135, arc: 140, wind: 0.36, rec: 0.2, cd: 2, mult: 1.4, then: 'slash3', chainOnly: true },
        { id: 'slash3', shape: 'circle', radius: 160, range: 140, wind: 0.4, rec: 0.7, cd: 2, mult: 1.5, chainOnly: true },
        { id: 'blink', shape: 'lunge', range: 600, minRange: 140, wind: 0.35, rec: 0.7, cd: 3.2, mult: 1.9, dist: 500, dur: 0.18, danger: true, then: 'slash2' },
        { id: 'blades', shape: 'zone', range: 900, radius: 100, count: 6, scatter: 280, wind: 0.95, rec: 0.5, cd: 5.5, mult: 1.7 },
        { id: 'twins', shape: 'summon', range: 900, wind: 1.0, rec: 0.6, cd: 12, minion: 's_dodger', count: 3 },
      ] },
      { at: 0.3, name: 'Phase 3 : temp\u00eate de lames', speed: 1.3, enrage: true, abilities: [
        { id: 'slash', shape: 'cone', range: 135, arc: 160, wind: 0.36, rec: 0.15, cd: 1.6, mult: 1.5, then: 'slash2' },
        { id: 'slash2', shape: 'cone', range: 140, arc: 170, wind: 0.3, rec: 0.15, cd: 1.6, mult: 1.5, then: 'slash3', chainOnly: true },
        { id: 'slash3', shape: 'circle', radius: 180, range: 150, wind: 0.36, rec: 0.6, cd: 1.6, mult: 1.6, chainOnly: true },
        { id: 'blink', shape: 'lunge', range: 620, minRange: 140, wind: 0.3, rec: 0.6, cd: 2.6, mult: 2.0, dist: 520, dur: 0.17, danger: true, then: 'slash2' },
        { id: 'storm', shape: 'zone', range: 900, radius: 110, count: 9, scatter: 340, wind: 0.9, rec: 0.5, cd: 6, mult: 1.8, danger: true },
        { id: 'fan',   shape: 'proj', range: 780, minRange: 160, wind: 0.55, rec: 0.45, cd: 4.5, mult: 1.3, speed: 700, pr: 'shadow', count: 11, spread: 130 },
      ] },
    ],
  },
  // ===================== Chapitres 3 \u00e0 5 : nouveaux ennemis et Gardiens =====================
  s_onryo: {
    name: 'Onry\u014d', tier: 'normal', story: true, hpM: 0.35, atkM: 1.05, defM: 0.4, speed: 200, r: 20, aggro: 2000, dodger: 0.3, ghost: true,
    xpM: 1.6, goldM: 0, drop: 0, maxRar: 0,
    abilities: [
      { id: 'grasp', shape: 'cone', range: 80, arc: 100, wind: 0.45, rec: 0.4, cd: 2.0, mult: 1.0 },
      { id: 'glide', shape: 'lunge', range: 420, minRange: 140, wind: 0.5, rec: 0.6, cd: 4.5, mult: 1.4, dist: 360, dur: 0.3 },
      { id: 'wail',  shape: 'circle', radius: 150, range: 110, wind: 0.6, rec: 0.8, cd: 7, mult: 1.5, danger: true },
    ],
  },
  s_armure: {
    name: 'Armure poss\u00e9d\u00e9e', tier: 'elite', story: true, hpM: 1.5, atkM: 1.6, defM: 2.2, speed: 135, r: 32, aggro: 2000,
    xpM: 5, goldM: 0, drop: 0, maxRar: 0, affix: 'armored',
    abilities: [
      { id: 'sweep', shape: 'cone', range: 115, arc: 160, wind: 0.75, rec: 0.4, cd: 3.4, mult: 1.5, then: 'sweep2' },
      { id: 'sweep2', shape: 'cone', range: 120, arc: 170, wind: 0.6, rec: 1.0, cd: 3.4, mult: 1.6, chainOnly: true },
      { id: 'iai',   shape: 'lunge', range: 460, minRange: 160, wind: 0.38, rec: 0.9, cd: 5.5, mult: 2.0, dist: 400, dur: 0.16, danger: true },
      { id: 'stomp', shape: 'circle', radius: 180, range: 120, wind: 0.9, rec: 0.9, cd: 7, mult: 1.8 },
    ],
  },
  s_ryujin: {
    name: "Ry\u016bjin, Dieu-dragon de l'orage", tier: 'boss', story: true, hpM: 15, atkM: 1.8, defM: 1.8, speed: 215, r: 85, aggro: 3200,
    xpM: 18, goldM: 0, drop: 0, maxRar: 0,
    abilities: [
      { id: 'bite',  shape: 'cone', range: 160, arc: 110, wind: 0.6, rec: 0.35, cd: 2.4, mult: 1.4, then: 'tail' },
      { id: 'tail',  shape: 'circle', radius: 210, range: 170, wind: 0.55, rec: 0.8, cd: 2.4, mult: 1.4, chainOnly: true },
      { id: 'bolts', shape: 'zone', range: 950, radius: 110, count: 5, scatter: 300, wind: 1.1, rec: 0.6, cd: 6, mult: 1.6 },
      { id: 'breath', shape: 'proj', range: 820, minRange: 220, wind: 0.8, rec: 0.6, cd: 5.5, mult: 1.1, speed: 640, pr: 'shadow', count: 7, spread: 70 },
    ],
    phases: [
      { at: 0.65, name: "Phase 2 : l'orage se l\u00e8ve", speed: 1.12, abilities: [
        { id: 'bite',  shape: 'cone', range: 165, arc: 120, wind: 0.5, rec: 0.3, cd: 2.1, mult: 1.5, then: 'tail' },
        { id: 'tail',  shape: 'circle', radius: 230, range: 180, wind: 0.48, rec: 0.7, cd: 2.1, mult: 1.5, chainOnly: true },
        { id: 'dive',  shape: 'lunge', range: 640, minRange: 200, wind: 0.5, rec: 0.9, cd: 4.5, mult: 1.9, dist: 560, dur: 0.28, danger: true, then: 'tail' },
        { id: 'bolts', shape: 'zone', range: 950, radius: 115, count: 8, scatter: 340, wind: 1.0, rec: 0.6, cd: 5.5, mult: 1.7 },
        { id: 'breath', shape: 'proj', range: 840, minRange: 200, wind: 0.7, rec: 0.5, cd: 5, mult: 1.2, speed: 680, pr: 'shadow', count: 9, spread: 100 },
      ] },
      { at: 0.3, name: 'Phase 3 : col\u00e8re du dieu-dragon', speed: 1.25, enrage: true, abilities: [
        { id: 'bite',  shape: 'cone', range: 170, arc: 140, wind: 0.42, rec: 0.25, cd: 1.8, mult: 1.6, then: 'tail' },
        { id: 'tail',  shape: 'circle', radius: 250, range: 190, wind: 0.42, rec: 0.6, cd: 1.8, mult: 1.6, chainOnly: true },
        { id: 'dive',  shape: 'lunge', range: 680, minRange: 180, wind: 0.4, rec: 0.8, cd: 3.5, mult: 2.0, dist: 600, dur: 0.26, danger: true, then: 'tail' },
        { id: 'tempest', shape: 'zone', range: 1000, radius: 120, count: 11, scatter: 400, wind: 0.95, rec: 0.6, cd: 6, mult: 1.9, danger: true },
        { id: 'spirits', shape: 'summon', range: 900, wind: 1.0, rec: 0.6, cd: 15, minion: 's_onryo', count: 2 },
      ] },
    ],
  },
  s_gasha: {
    name: 'Gashadokuro, Gardien des Ossements', tier: 'boss', story: true, hpM: 18, atkM: 1.9, defM: 2.0, speed: 150, r: 100, aggro: 3200,
    xpM: 20, goldM: 0, drop: 0, maxRar: 0,
    abilities: [
      { id: 'claw',  shape: 'cone', range: 190, arc: 120, wind: 0.75, rec: 0.4, cd: 2.8, mult: 1.5, then: 'claw2' },
      { id: 'claw2', shape: 'cone', range: 195, arc: 130, wind: 0.6, rec: 0.9, cd: 2.8, mult: 1.6, chainOnly: true },
      { id: 'slam',  shape: 'circle', radius: 240, range: 200, wind: 1.0, rec: 1.0, cd: 7, mult: 2.2, danger: true },
      { id: 'bones', shape: 'zone', range: 950, radius: 120, count: 5, scatter: 280, wind: 1.2, rec: 0.6, cd: 6.5, mult: 1.6 },
    ],
    phases: [
      { at: 0.65, name: "Phase 2 : l'arm\u00e9e des os", speed: 1.1, abilities: [
        { id: 'claw',  shape: 'cone', range: 200, arc: 130, wind: 0.65, rec: 0.35, cd: 2.4, mult: 1.6, then: 'claw2' },
        { id: 'claw2', shape: 'cone', range: 205, arc: 140, wind: 0.52, rec: 0.8, cd: 2.4, mult: 1.7, chainOnly: true },
        { id: 'slam',  shape: 'circle', radius: 260, range: 210, wind: 0.85, rec: 0.9, cd: 6, mult: 2.3, danger: true },
        { id: 'bones', shape: 'zone', range: 950, radius: 120, count: 7, scatter: 320, wind: 1.1, rec: 0.6, cd: 5.5, mult: 1.7 },
        { id: 'skulls', shape: 'proj', range: 800, minRange: 220, wind: 0.8, rec: 0.6, cd: 5, mult: 1.2, speed: 560, pr: 'shadow', count: 6, spread: 80 },
        { id: 'raise', shape: 'summon', range: 900, wind: 1.1, rec: 0.6, cd: 14, minion: 's_grunt', count: 3 },
      ] },
      { at: 0.3, name: 'Phase 3 : la faim du squelette', speed: 1.25, enrage: true, abilities: [
        { id: 'claw',  shape: 'cone', range: 210, arc: 150, wind: 0.52, rec: 0.3, cd: 2.0, mult: 1.7, then: 'claw2' },
        { id: 'claw2', shape: 'cone', range: 215, arc: 160, wind: 0.42, rec: 0.3, cd: 2.0, mult: 1.7, then: 'slam', chainOnly: true },
        { id: 'slam',  shape: 'circle', radius: 290, range: 220, wind: 0.6, rec: 0.9, cd: 2.0, mult: 2.4, danger: true, chainOnly: true },
        { id: 'grab',  shape: 'lunge', range: 600, minRange: 200, wind: 0.55, rec: 0.9, cd: 4.5, mult: 2.0, dist: 480, dur: 0.32, danger: true },
        { id: 'ossuary', shape: 'zone', range: 1000, radius: 125, count: 10, scatter: 380, wind: 1.0, rec: 0.6, cd: 6, mult: 1.9 },
        { id: 'skulls', shape: 'proj', range: 820, minRange: 200, wind: 0.65, rec: 0.5, cd: 4.5, mult: 1.3, speed: 620, pr: 'shadow', count: 10, spread: 130 },
      ] },
    ],
  },
  s_reine: {
    name: 'Yomi, Reine des Ombres', tier: 'boss', story: true, hpM: 17, atkM: 2.0, defM: 1.8, speed: 210, r: 46, aggro: 3200, dodger: 0.12,
    xpM: 22, goldM: 0, drop: 0, maxRar: 0,
    abilities: [
      { id: 'veil',  shape: 'cone', range: 140, arc: 120, wind: 0.5, rec: 0.3, cd: 2.2, mult: 1.4, then: 'veil2' },
      { id: 'veil2', shape: 'circle', radius: 170, range: 140, wind: 0.45, rec: 0.7, cd: 2.2, mult: 1.4, chainOnly: true },
      { id: 'orbs',  shape: 'proj', range: 820, minRange: 200, wind: 0.7, rec: 0.5, cd: 4.2, mult: 1.1, speed: 600, pr: 'shadow', count: 7, spread: 90 },
      { id: 'sigils', shape: 'zone', range: 900, radius: 110, count: 4, scatter: 260, wind: 1.0, rec: 0.6, cd: 6, mult: 1.6 },
      { id: 'step',  shape: 'lunge', range: 560, minRange: 180, wind: 0.42, rec: 0.8, cd: 4.5, mult: 1.8, dist: 480, dur: 0.18, danger: true, then: 'veil2' },
    ],
    phases: [
      { at: 0.65, name: 'Phase 2 : la cour des spectres', speed: 1.12, abilities: [
        { id: 'veil',  shape: 'cone', range: 145, arc: 130, wind: 0.42, rec: 0.25, cd: 2.0, mult: 1.5, then: 'veil2' },
        { id: 'veil2', shape: 'circle', radius: 185, range: 150, wind: 0.4, rec: 0.6, cd: 2.0, mult: 1.5, chainOnly: true },
        { id: 'orbs',  shape: 'proj', range: 840, minRange: 180, wind: 0.6, rec: 0.45, cd: 3.8, mult: 1.2, speed: 640, pr: 'shadow', count: 11, spread: 140 },
        { id: 'sigils', shape: 'zone', range: 950, radius: 115, count: 7, scatter: 320, wind: 0.95, rec: 0.6, cd: 5.5, mult: 1.7 },
        { id: 'step',  shape: 'lunge', range: 600, minRange: 160, wind: 0.36, rec: 0.7, cd: 3.6, mult: 1.9, dist: 520, dur: 0.17, danger: true, then: 'veil2' },
        { id: 'court', shape: 'summon', range: 900, wind: 1.0, rec: 0.6, cd: 13, minion: 's_onryo', count: 3 },
      ] },
      { at: 0.3, name: "Phase 3 : l'\u00e9clipse", speed: 1.28, enrage: true, abilities: [
        { id: 'veil',  shape: 'cone', range: 150, arc: 160, wind: 0.36, rec: 0.2, cd: 1.7, mult: 1.6, then: 'veil2' },
        { id: 'veil2', shape: 'circle', radius: 200, range: 160, wind: 0.34, rec: 0.5, cd: 1.7, mult: 1.6, chainOnly: true },
        { id: 'step',  shape: 'lunge', range: 640, minRange: 150, wind: 0.3, rec: 0.6, cd: 2.8, mult: 2.0, dist: 540, dur: 0.16, danger: true, then: 'veil2' },
        { id: 'eclipse', shape: 'circle', radius: 320, range: 260, wind: 0.85, rec: 1.0, cd: 8, mult: 2.4, danger: true },
        { id: 'orbs',  shape: 'proj', range: 860, minRange: 160, wind: 0.5, rec: 0.4, cd: 3.5, mult: 1.3, speed: 700, pr: 'shadow', count: 13, spread: 170 },
        { id: 'sigils', shape: 'zone', range: 1000, radius: 120, count: 10, scatter: 400, wind: 0.9, rec: 0.6, cd: 6, mult: 1.9, danger: true },
      ] },
    ],
  },
};
// ---------- Zones de la plaine PvE ----------
// Plus on s'\u00e9loigne du sanctuaire central, plus les monstres sont forts : le niveau d\u00e9pend de la POSITION
// (et non du joueur), pour que les nouveaux restent dans les premi\u00e8res zones.
const PVE_ZONES = [
  { name: 'Camp d\'entra\u00eenement', r0: 0,    r1: 1280,  lmin: 1,   lmax: 6,   types: ['slime', 'goblin'],                          champ: 0 },
  { name: 'Lisi\u00e8re',              r0: 1280, r1: 2240,  lmin: 6,   lmax: 16,  types: ['slime', 'goblin', 'skeleton'],               champ: 0.03 },
  { name: 'Zone de combat',       r0: 2240, r1: 3200,  lmin: 16,  lmax: 35,  types: ['goblin', 'skeleton', 'wolf'],                champ: 0.05 },
  { name: 'Ligne de front',       r0: 3200, r1: 4320,  lmin: 35,  lmax: 65,  types: ['sniper', 'charger', 'bomber', 'golem'],      champ: 0.06 },
  { name: 'Zone interdite',       r0: 4320, r1: 5600,  lmin: 65,  lmax: 130, types: ['commando', 'charger', 'bomber', 'tank', 'dragon'], champ: 0.08 },
  { name: 'C\u0153ur du chaos',        r0: 5600, r1: 99999, lmin: 130, lmax: 200, types: ['commando', 'tank', 'spectre', 'colosse'], champ: 0.1 },
];
function zoneIndex(d) {
  for (let i = PVE_ZONES.length - 1; i >= 0; i--) if (d >= PVE_ZONES[i].r0) return i;
  return 0;
}
/** Niveau d'un monstre selon sa distance au centre (monte progressivement dans la zone). */
function zoneLevel(d) {
  const z = PVE_ZONES[zoneIndex(d)];
  const a0 = Math.max(z.r0, 200); // la 1re zone commence au bord du sanctuaire
  const t = Math.min(1, Math.max(0, (d - a0) / Math.max(1, Math.min(z.r1, 7800) - a0)));
  return z.lmin + (z.lmax - z.lmin) * t;
}

const BOSS_IDS = Object.keys(MONSTERS).filter((k) => MONSTERS[k].tier === 'boss' && !MONSTERS[k].zoneBoss && !MONSTERS[k].story);
const ZONE_BOSS_IDS = Object.keys(MONSTERS).filter((k) => MONSTERS[k].zoneBoss);
const SPAWN_IDS = Object.keys(MONSTERS).filter((k) => MONSTERS[k].tier !== 'boss' && !MONSTERS[k].story);

// ---------- Mode histoire : combat d'action (inspir\u00e9 des Action-RPG modernes) ----------
// Armes de m\u00eal\u00e9e : cha\u00eene de coups l\u00e9gers (le dernier est un coup final) + coup puissant.
//   m = multiplicateur de d\u00e9g\u00e2ts, range/arc = port\u00e9e (unit\u00e9s) et angle (degr\u00e9s), t = temps avant le coup suivant,
//   kb = recul, lunge = petit bond vers l'avant, spin = coup circulaire, stun = \u00e9tourdissement (s)
const STORY_WEAPONS = {
  sword: {
    name: "\u00c9p\u00e9e de l'Ombre", model: 23,
    light: [
      { m: 0.8, range: 100, arc: 120, t: 0.3, kb: 80, lunge: 40 },
      { m: 0.85, range: 100, arc: 120, t: 0.3, kb: 80, lunge: 40 },
      { m: 1.0, range: 110, arc: 150, t: 0.36, kb: 110, lunge: 50 },
      { m: 1.9, range: 130, arc: 220, t: 0.55, kb: 320, lunge: 70, fin: true, stun: 0.5 },
    ],
    heavy: { m: 2.5, range: 135, arc: 170, t: 0.75, kb: 380, lunge: 90, stun: 0.8 },
  },
  axe: {
    name: 'Hache du N\u00e9ant', model: 22,
    light: [
      { m: 1.15, range: 115, arc: 140, t: 0.46, kb: 140, lunge: 30 },
      { m: 1.3, range: 115, arc: 150, t: 0.5, kb: 160, lunge: 30 },
      { m: 2.6, range: 150, arc: 360, t: 0.8, kb: 420, lunge: 20, fin: true, spin: true, stun: 0.9 },
    ],
    heavy: { m: 3.4, range: 160, arc: 360, t: 1.0, kb: 460, lunge: 60, spin: true, stun: 1.1 },
  },
  dagger: {
    name: 'Croc de Minuit', model: 21,
    light: [
      { m: 0.48, range: 85, arc: 110, t: 0.17, kb: 30, lunge: 30 },
      { m: 0.5, range: 85, arc: 110, t: 0.17, kb: 30, lunge: 30 },
      { m: 0.55, range: 85, arc: 110, t: 0.18, kb: 40, lunge: 35 },
      { m: 0.6, range: 90, arc: 120, t: 0.2, kb: 50, lunge: 40 },
      { m: 1.35, range: 105, arc: 160, t: 0.38, kb: 220, lunge: 70, fin: true },
    ],
    heavy: { m: 1.9, range: 110, arc: 130, t: 0.55, kb: 200, lunge: 260, critBonus: 40 },   // frappe \u00e9clair : grand bond vers la cible
  },
};
// B\u00e2ton du mage : sorts \u00e0 distance (traits d'\u00e9nergie qui traversent les ennemis align\u00e9s), le dernier est une explosion
STORY_WEAPONS.staff = {
  name: 'B\u00e2ton du Vide', model: 0,
  light: [
    { m: 0.75, range: 320, arc: 34, t: 0.36, kb: 40, lunge: 0, bolt: true },
    { m: 0.8, range: 320, arc: 34, t: 0.36, kb: 40, lunge: 0, bolt: true },
    { m: 1.0, range: 340, arc: 40, t: 0.42, kb: 80, lunge: 0, bolt: true },
    { m: 2.0, range: 210, arc: 360, t: 0.65, kb: 340, lunge: 0, fin: true, spin: true, stun: 0.7 },
  ],
  heavy: { m: 3.2, range: 380, arc: 56, t: 1.0, kb: 420, lunge: 0, stun: 1.0, bolt: true },
};
// Arc de l'Archer : fl\u00e8ches \u00e0 distance (elles traversent les ennemis align\u00e9s), salve de 5 fl\u00e8ches en finale, tir charg\u00e9 tr\u00e8s puissant
STORY_WEAPONS.bow = {
  name: 'Arc du N\u00e9ant', model: 0,
  light: [
    { m: 0.72, range: 620, arc: 14, t: 0.32, kb: 30, lunge: 0, bolt: true, arrow: true },
    { m: 0.78, range: 620, arc: 14, t: 0.32, kb: 30, lunge: 0, bolt: true, arrow: true },
    { m: 0.95, range: 660, arc: 16, t: 0.36, kb: 60, lunge: 0, bolt: true, arrow: true },
    { m: 1.7, range: 520, arc: 52, t: 0.6, kb: 260, lunge: 0, fin: true, bolt: true, arrow: true, volley: true, stun: 0.5 },
  ],
  heavy: { m: 3.3, range: 800, arc: 10, t: 0.95, kb: 320, lunge: 0, stun: 0.9, bolt: true, arrow: true, critBonus: 25 },
};
const STORY_WEAPON_IDS = Object.keys(STORY_WEAPONS);
// Classes du mode histoire : chacune a SON arme (verrouill\u00e9e) et ses propres statistiques
// (l'Assassin a \u00e9t\u00e9 retir\u00e9 : une ancienne sauvegarde Assassin garde sa progression et redemande une classe)
const STORY_CLASSES = {
  mage: {
    name: 'Mage', weapon: 'staff', color: '#4fa8ff',
    desc: "Attaque \u00e0 distance. B\u00e2ton : traits d'\u00e9nergie qui traversent les ennemis, explosion finale. Tr\u00e8s fort mais fragile.",
    mods: { hp: 0.8, atk: 1.25, def: 0.8, crit: 5, cdmg: 15, spd: 0 },
  },
  tank: {
    name: 'Tank', weapon: 'axe', color: '#e0503a',
    desc: "Une montagne. Hache : coups lents et lourds, tourbillon qui frappe tout autour. \u00c9norm\u00e9ment de vie et de d\u00e9fense.",
    mods: { hp: 1.5, atk: 0.95, def: 1.4, crit: 0, cdmg: 0, spd: 0 },
  },
};
STORY_CLASSES.archer = {
  name: 'Archer', weapon: 'bow', color: '#3fd1a0',
  desc: "Combat \u00e0 distance. Arc : fl\u00e8ches per\u00e7antes, salve de 5 fl\u00e8ches en finale, tir charg\u00e9 d\u00e9vastateur. Pr\u00e9cis, mais fragile au corps \u00e0 corps.",
  mods: { hp: 0.9, atk: 1.2, def: 0.85, crit: 15, cdmg: 30, spd: 3 },
};
STORY_CLASSES.support = {
  name: 'Soutien', weapon: 'staff', color: '#ffd35c',
  desc: "Soigne et prot\u00e8ge ses alli\u00e9s. B\u00e2ton de lumi\u00e8re : chaque coup qui touche un ennemi soigne le plus bless\u00e9 du groupe. Touche Q : onde de soin. Ultime : grand soin de tout le groupe. D\u00e9g\u00e2ts modestes.",
  mods: { hp: 1.05, atk: 0.85, def: 1.0, crit: 3, cdmg: 0, spd: 2 },
};
const STORY = {
  arena: 1300,              // rayon de l'ar\u00e8ne (unit\u00e9s : 1 unit\u00e9 = 2 cm)
  comboWindow: 0.75,        // d\u00e9lai max entre deux coups pour continuer le combo
  buffer: 0.22,             // un clic un peu trop t\u00f4t est gard\u00e9 en m\u00e9moire
  assistRange: 1.8,         // l'attaque se tourne vers l'ennemi verrouill\u00e9 s'il est \u00e0 port\u00e9e x 1,8
  perfect: 0.2,             // esquive parfaite : l'attaque arrive dans les 0,2 premi\u00e8res secondes de l'esquive
  perfectSlow: 1.4,         // dur\u00e9e du ralenti des ennemis (s)
  slowFactor: 0.25,         // les ennemis bougent \u00e0 25 % de leur vitesse pendant le ralenti
  counter: 2.5,             // fen\u00eatre de contre-attaque apr\u00e8s une esquive parfaite (s)
  counterMult: 1.6,         // d\u00e9g\u00e2ts de la contre-attaque
  ultHit: 3.5, ultHeavy: 7, ultPerfect: 25, ultSkill: 4,   // remplissage de la jauge d'ultime
  ult: { mult: 7.5, radius: 430, delay: 0.85, invuln: 1.8, stun: 2.2, kb: 520 },
  stageXp: (stage) => 120 + 80 * stage,
};
/** Vagues du chapitre 1 : [type, nombre] ; le niveau des ennemis suit l'\u00e9tape et la vague. */
const STORY_WAVES = [
  { name: 'Les sentinelles', foes: [['s_grunt', 3]] },
  { name: 'Tirs dans l\'ombre', foes: [['s_grunt', 2], ['s_archer', 2]] },
  { name: 'Lames furtives', foes: [['s_assassin', 2], ['s_grunt', 2]] },
  { name: 'La brute', foes: [['s_brute', 1], ['s_archer', 2]] },
  { name: 'Le chevalier de la Porte', foes: [['s_knight', 1], ['s_grunt', 2], ['s_assassin', 1]] },
  { name: 'Kurogane, Gardien de la Porte', foes: [['s_boss', 1]], boss: true },
];

function monsterStats(level, def, champion) {
  const L = level - 1;
  const cm = champion ? 1 : 0;
  return {
    hp: Math.floor((70 + 125 * L) * (1 + L / 120) * def.hpM * (champion ? 2 : 1)),
    atk: (10 + 6.5 * L) * (1 + L / 150) * def.atkM * (champion ? 1.3 : 1),
    def: (3 + 1.3 * L) * def.defM,
    _c: cm,
  };
}
/** \u00c9cart de niveau (monstre - joueur) -> multiplicateur d'XP et d'or : les monstres trop faibles rapportent
 *  de moins en moins (pas de farm du d\u00e9but avec un gros niveau), les plus forts rapportent un peu plus (plafonn\u00e9). */
function levelFactor(diff) {
  if (diff >= 0) return Math.min(1.5, 1 + diff * 0.04);
  return Math.max(0.08, 1 + diff * 0.09);
}

function monsterRewards(level, def, champion) {
  const m = champion ? 2.5 : 1;
  return {
    xp: Math.floor(9 * Math.pow(level, 1.15) * def.xpM * m),
    gold: Math.floor((2 + 1.5 * level) * def.goldM * m),
  };
}

const SKIN_COLOR_COUNT = 12;   // couleurs au choix pour la tenue (0 = couleur d'origine ; la palette est c\u00f4t\u00e9 client)
const SKIN_COUNT = 11;   // tenues alternatives (c\u00f4t\u00e9 client : Forces sp\u00e9ciales, D\u00e9sert, Camouflage, Arctique, Combinaison carmin, Mercenaire, Officier)

Ja.exports = {
  SKIN_COUNT, SKIN_COLOR_COUNT,
  RARITIES, EQUIP_SLOTS, SLOT_LABELS, ITEM_TYPES, ITEM_TYPE_IDS, WEAPON_IDS, WEAPONS,
  NAME_PARTS, UNIQUE_NAMES, SPECIALS, SPECIAL_IDS, MAX_UPGRADE,
  CONSUMABLES, CONSUMABLE_IDS, SKILLS, SKILL_DEFS, SLOT_UNLOCK, CLASSES, CLASS_IDS, DEFAULT_CLASS, SKILL_REMAP, WEAPON_AFFINITY, WEAPON_UNLOCK, WEAPON_MOD_MAX, WEAPON_MODS, WEAPON_MOD_IDS, weaponModCap, weaponModCost, weaponStats, weaponVisTier, SKIN_UNLOCK, CUSTOM_MODEL_UNLOCK, ELEMENT_UNLOCK, ELEMENT_UNLOCKS, ABILITY_UNLOCK, CONSUMABLE_UNLOCK, TREE_TIER_LEVEL, weaponDesc, unlocksBetween, classChangeCost, MAX_SKILL_RANK, SKILL_TIERS, TIER_NAMES, skillTier, skillRankMult, DODGE, POTION, PARRY, COMBO, CHARGE, parryable, PLAYER_RADIUS, PLAYER_SPEED,
  ELEMENTS, ELEMENT_IDS, ELEMENT_MAX_RANK, ELEMENT_MILESTONES, elementStats, elementLines, elementUpCost, elementPrice, xpToNext, storyXpToNext, baseStats, STAT_PER_LEVEL, STAT_MAX, STAT_DEFS, STAT_IDS, TREE, TREE_BRANCHES, TREE_GATES, branchSpent, treeBlock, statPointsTotal, respecPrice, potionPrice, stonePrice, materialsPrice10,
  STORY, STORY_WEAPONS, STORY_WEAPON_IDS, STORY_CLASSES, STORY_WAVES, STORY_SKILLS, STORY_SLOT_UNLOCK, storySkillRank,
  MONSTERS, BOSS_IDS, ZONE_BOSS_IDS, SPAWN_IDS, PVE_ZONES, zoneIndex, zoneLevel, monsterStats, monsterRewards, levelFactor,
};

})();});var Qa={};it(Qa,{DatabaseSync:()=>qr,default:()=>O0});var Gs,Ws,qr,O0,Za=ie(()=>{x();y();Gs=0;globalThis.__dbWrites=0;Ws=class{constructor(e,t){this.db=e,this.sql=t,this.s=null,this.g=-1}_stmt(){return(this.g!==Gs||!this.s)&&(this.s=this.db.raw.prepare(this.sql),this.g=Gs),this.s}_bind(e){let t=this._stmt();return t.reset(),e.length&&t.bind(e.map(s=>s===void 0?null:typeof s=="boolean"?s?1:0:typeof s=="bigint"?Number(s):s)),t}run(...e){let t=this._bind(e);t.step(),t.reset(),globalThis.__dbWrites++;let s=this.db.raw.getRowsModified(),n=this.db.raw.exec("SELECT last_insert_rowid()");return{changes:s,lastInsertRowid:n[0]?n[0].values[0][0]:0}}get(...e){let t=this._bind(e),s=t.step()?t.getAsObject():void 0;return t.reset(),s}all(...e){let t=this._bind(e),s=[];for(;t.step();)s.push(t.getAsObject());return t.reset(),s}},qr=class{constructor(){let e=globalThis.__SQL;this.raw=globalThis.__DBBYTES?new e.Database(globalThis.__DBBYTES):new e.Database,globalThis.__getDbBytes=()=>{let t=this.raw.export();return Gs++,t}}exec(e){this.raw.run(e),/^\s*(PRAGMA|BEGIN|COMMIT|ROLLBACK|SELECT)/i.test(e)||globalThis.__dbWrites++}prepare(e){return new Ws(this,e)}close(){}},O0={DatabaseSync:qr}});var Vs=$((N1,no)=>{"use strict";x();y();var to=["up","down","left","right","attack","parry","dodge","charge","potion","cons1","cons2","cons3","cons4","skill1","skill2","skill3","skill4","skill5","skill6","skill7","win_char","win_forge","win_shop","win_skills","win_class","win_quests","win_ranks","win_options","win_help"],N0=new Set(["space","shift","tab","backspace","delete","insert","home","end","pageup","pagedown","arrowup","arrowdown","arrowleft","arrowright"]),eo=new Set(["enter","escape","f5","f11","f12"]);function ro(r){return typeof r!="string"||!r||r.length>24||eo.has(r)?!1:/^mouse[0-4]$/.test(r)||/^code:(Digit[0-9]|Numpad[0-9A-Za-z]{1,10})$/.test(r)||N0.has(r)?!0:/^f([1-9]|1[0-2])$/.test(r)?!eo.has(r):[...r].length===1&&!/\s/.test(r)&&r===r.toLowerCase()&&!/[\u0000-\u001f\u007f]/.test(r)}function so(r){let e={};if(!r||typeof r!="object"||Array.isArray(r))return e;let t=new Set;for(let s of to){let n=r[s];if(!Array.isArray(n))continue;let i=[];for(let a of n){if(i.length>=3)break;!ro(a)||t.has(a)||i.includes(a)||(i.push(a),t.add(a))}e[s]=i}return e}var I0=new Set(["setkeys"]);function C0(r,e){if(e.t!=="setkeys")return;let t=Date.now();if(!(t-(r.keysAt||0)<250)){r.keysAt=t,r.keybinds=e.k===null?{}:so(e.k),r.dirty=!0;try{r.save()}catch(s){console.error("Erreur de sauvegarde des touches",s)}r.send({t:"keys",k:r.keybinds})}}no.exports={ACTION_IDS:to,ACTIONS:I0,MAX_PER_ACTION:3,validToken:ro,sanitize:so,handle:C0}});var Je=$((D1,ho)=>{"use strict";x();y();var er=(Xt(),de(Vt)),Xs=kt(),io=(Nt(),de(Ot)),{DatabaseSync:D0}=(Za(),de(Qa)),ut=we(),P0=Vs();er.mkdirSync(Xs.dirname(ut.DB_PATH),{recursive:!0});var k=new D0(ut.DB_PATH);k.exec("PRAGMA journal_mode = WAL;");k.exec("PRAGMA synchronous = NORMAL;");k.exec("PRAGMA foreign_keys = ON;");k.exec(`
CREATE TABLE IF NOT EXISTS accounts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE COLLATE NOCASE,
  pass_hash TEXT NOT NULL,
  salt TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  last_login INTEGER
);
CREATE TABLE IF NOT EXISTS players (
  account_id INTEGER PRIMARY KEY REFERENCES accounts(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  level INTEGER NOT NULL DEFAULT 1,
  xp INTEGER NOT NULL DEFAULT 0,
  gold INTEGER NOT NULL DEFAULT 50,
  crystals INTEGER NOT NULL DEFAULT 0,
  materials INTEGER NOT NULL DEFAULT 0,
  stones INTEGER NOT NULL DEFAULT 0,
  relics INTEGER NOT NULL DEFAULT 0,
  potions INTEGER NOT NULL DEFAULT 3,
  skill_points INTEGER NOT NULL DEFAULT 1,
  skills TEXT NOT NULL DEFAULT '{}',
  pve_kills INTEGER NOT NULL DEFAULT 0,
  boss_kills INTEGER NOT NULL DEFAULT 0,
  pvp_kills INTEGER NOT NULL DEFAULT 0,
  pvp_deaths INTEGER NOT NULL DEFAULT 0,
  deaths INTEGER NOT NULL DEFAULT 0,
  dmg_total REAL NOT NULL DEFAULT 0,
  rating INTEGER NOT NULL DEFAULT 1000,
  power INTEGER NOT NULL DEFAULT 0,
  playtime INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  updated_at INTEGER
);
CREATE TABLE IF NOT EXISTS items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  owner INTEGER NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  equipped TEXT,
  data TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_items_owner ON items(owner);
CREATE TABLE IF NOT EXISTS monster_kills (
  player_id INTEGER NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  mtype TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (player_id, mtype)
);
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  account_id INTEGER NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  expires INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS mailbox (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  player_id INTEGER NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT);
`);{let r=new Set(k.prepare("PRAGMA table_info(players)").all().map(t=>t.name));r.has("parries")||k.exec("ALTER TABLE players ADD COLUMN parries INTEGER NOT NULL DEFAULT 0"),r.has("best_combo")||k.exec("ALTER TABLE players ADD COLUMN best_combo INTEGER NOT NULL DEFAULT 0"),r.has("shop")||k.exec("ALTER TABLE players ADD COLUMN shop TEXT NOT NULL DEFAULT '{}'"),r.has("story")||k.exec("ALTER TABLE players ADD COLUMN story TEXT NOT NULL DEFAULT '{}'"),r.has("class")||k.exec("ALTER TABLE players ADD COLUMN class TEXT NOT NULL DEFAULT 'adventurer'"),r.has("class_changes")||k.exec("ALTER TABLE players ADD COLUMN class_changes INTEGER NOT NULL DEFAULT 0"),r.has("quests")||k.exec("ALTER TABLE players ADD COLUMN quests TEXT NOT NULL DEFAULT '{}'"),r.has("keybinds")||k.exec("ALTER TABLE players ADD COLUMN keybinds TEXT NOT NULL DEFAULT '{}'"),r.has("wpn")||k.exec("ALTER TABLE players ADD COLUMN wpn TEXT NOT NULL DEFAULT ''"),r.has("alloc")||k.exec("ALTER TABLE players ADD COLUMN alloc TEXT NOT NULL DEFAULT '{}'"),r.has("skin")||k.exec("ALTER TABLE players ADD COLUMN skin INTEGER NOT NULL DEFAULT 0"),r.has("skincolor")||k.exec("ALTER TABLE players ADD COLUMN skincolor INTEGER NOT NULL DEFAULT 0"),r.has("elranks")||k.exec("ALTER TABLE players ADD COLUMN elranks TEXT NOT NULL DEFAULT '{}'"),r.has("element")||k.exec("ALTER TABLE players ADD COLUMN element TEXT NOT NULL DEFAULT ''");for(let t of["adren","plates","rations","drinks"])r.has(t)||k.exec(`ALTER TABLE players ADD COLUMN ${t} INTEGER NOT NULL DEFAULT 0`);let e=new Set(k.prepare("PRAGMA table_info(accounts)").all().map(t=>t.name));e.has("banned")||k.exec("ALTER TABLE accounts ADD COLUMN banned INTEGER NOT NULL DEFAULT 0"),e.has("ban_reason")||k.exec("ALTER TABLE accounts ADD COLUMN ban_reason TEXT NOT NULL DEFAULT ''");for(let t of k.prepare(`SELECT id, data FROM items WHERE data LIKE '%"ty":"sword"%'`).all()){let s=JSON.parse(t.data);s.ty="pistol1",s.nm=String(s.nm||"").replace("Couteaux de combat","Pistolet r\xE9glementaire").replace("Lames Fant\xF4mes Alpha","Pistolet r\xE9glementaire"),k.prepare("UPDATE items SET data = ? WHERE id = ?").run(JSON.stringify(s),t.id)}r.has("v3d")||(k.exec("ALTER TABLE players ADD COLUMN v3d INTEGER NOT NULL DEFAULT 1"),k.exec("UPDATE players SET class_changes = 0"))}var jr=r=>io.createHash("sha256").update(r).digest("hex"),dt=()=>Date.now(),z={insAccount:k.prepare("INSERT INTO accounts (username, pass_hash, salt, created_at, last_login) VALUES (?, ?, ?, ?, ?)"),insPlayer:k.prepare("INSERT INTO players (account_id, name, class, created_at) VALUES (?, ?, ?, ?)"),accByName:k.prepare("SELECT * FROM accounts WHERE username = ?"),setLogin:k.prepare("UPDATE accounts SET last_login = ? WHERE id = ?"),insSession:k.prepare("INSERT INTO sessions (token_hash, account_id, expires) VALUES (?, ?, ?)"),getSession:k.prepare("SELECT account_id, expires FROM sessions WHERE token_hash = ?"),delSession:k.prepare("DELETE FROM sessions WHERE token_hash = ?"),purgeSessions:k.prepare("DELETE FROM sessions WHERE expires < ?"),getPlayer:k.prepare("SELECT * FROM players WHERE account_id = ?"),getItems:k.prepare("SELECT id, equipped, data FROM items WHERE owner = ?"),insItem:k.prepare("INSERT INTO items (owner, equipped, data) VALUES (?, ?, ?)"),updItem:k.prepare("UPDATE items SET data = ? WHERE id = ? AND owner = ?"),setEquipped:k.prepare("UPDATE items SET equipped = ? WHERE id = ? AND owner = ?"),delItem:k.prepare("DELETE FROM items WHERE id = ? AND owner = ?"),getKills:k.prepare("SELECT mtype, count FROM monster_kills WHERE player_id = ?"),addKill:k.prepare(`INSERT INTO monster_kills (player_id, mtype, count) VALUES (?, ?, ?)
                       ON CONFLICT(player_id, mtype) DO UPDATE SET count = count + excluded.count`),savePlayer:k.prepare(`UPDATE players SET level=?, xp=?, gold=?, crystals=?, materials=?, stones=?, relics=?, potions=?,
      skill_points=?, skills=?, pve_kills=?, boss_kills=?, pvp_kills=?, pvp_deaths=?, deaths=?, dmg_total=?, rating=?,
      power=?, playtime=?, parries=?, best_combo=?, shop=?, class=?, class_changes=?, quests=?, keybinds=?, alloc=?, wpn=?, element=?, elranks=?, skin=?, skincolor=?, adren=?, plates=?, rations=?, drinks=?, story=?, updated_at=? WHERE account_id=?`),addMail:k.prepare("INSERT INTO mailbox (player_id, text, created_at) VALUES (?, ?, ?)"),getMail:k.prepare("SELECT id, text FROM mailbox WHERE player_id = ? ORDER BY id"),delMail:k.prepare("DELETE FROM mailbox WHERE player_id = ?"),getMeta:k.prepare("SELECT value FROM meta WHERE key = ?"),setMeta:k.prepare("INSERT INTO meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"),countPlayers:k.prepare("SELECT COUNT(*) AS n FROM players")};function ao(r){k.exec("BEGIN IMMEDIATE");try{let e=r();return k.exec("COMMIT"),e}catch(e){try{k.exec("ROLLBACK")}catch{}throw e}}function B0(r,e,t,s="adventurer"){return ao(()=>{let n=dt(),i=z.insAccount.run(r,e,t,n,n),a=Number(i.lastInsertRowid);return z.insPlayer.run(a,r,s,n),a})}var U0=r=>z.accByName.get(r),q0=r=>z.setLogin.run(dt(),r);function j0(r){let e=io.randomBytes(32).toString("hex");return z.insSession.run(jr(e),r,dt()+ut.SESSION_DAYS*864e5),e}function F0(r){if(typeof r!="string"||r.length!==64)return null;let e=z.getSession.get(jr(r));return e?e.expires<dt()?(z.delSession.run(jr(r)),null):e.account_id:null}var $0=r=>z.delSession.run(jr(r)),H0=()=>z.purgeSessions.run(dt());function K0(r){let e=z.getPlayer.get(r);if(!e)return null;let t=[];for(let d of z.getItems.all(r))try{t.push({id:d.id,equipped:d.equipped,data:JSON.parse(d.data)})}catch{console.error(`ATTENTION : objet n\xB0${d.id} du compte n\xB0${r} illisible, ignor\xE9 (il reste dans la base).`)}let s={};for(let d of z.getKills.all(r))s[d.mtype]=d.count;let n={};try{n=JSON.parse(e.shop||"{}")||{}}catch{n={}}let i={};try{i=JSON.parse(e.story||"{}")||{}}catch{i={}}e.story=i;let a={};try{a=JSON.parse(e.quests||"{}")||{}}catch{a={}}let o={};try{o=P0.sanitize(JSON.parse(e.keybinds||"{}"))}catch{o={}}let l={};try{l=JSON.parse(e.alloc||"{}")||{}}catch{l={}}let c={};try{c=JSON.parse(e.skills||"{}")||{}}catch{console.error(`ATTENTION : comp\xE9tences du compte n\xB0${r} illisibles, remises \xE0 z\xE9ro.`),c={}}let u={};try{u=JSON.parse(e.wpn||"{}")||{}}catch{u={}}return{row:{...e,skills:c,shop:n,quests:a,keybinds:o,alloc:l,wpn:u},items:t,kills:s}}function z0(r){z.savePlayer.run(r.level,Math.floor(r.xp),Math.floor(r.gold),r.crystals,r.materials,r.stones,r.relics,r.potions,r.skillPoints,JSON.stringify(r.skills),r.pveKills,r.bossKills,r.pvpKills,r.pvpDeaths,r.deaths,r.dmgTotal,r.rating,r.power,Math.floor(r.playtime),r.parries,r.bestCombo,JSON.stringify(r.shopData||{}),r.cls,r.classChanges|0,JSON.stringify(r.questData||{}),JSON.stringify(r.keybinds||{}),JSON.stringify(r.alloc||{}),JSON.stringify(r.wpn||{}),r.element||"",JSON.stringify(r.elRanks||{}),r.skin|0,r.skinColor|0,r.adren|0,r.plates|0,r.rations|0,r.drinks|0,JSON.stringify(r.storyBlob?r.storyBlob():r.story||{}),dt(),r.id);let e=Object.entries(r.killsPending);if(e.length){for(let[t,s]of e)z.addKill.run(r.id,t,s);r.killsPending={}}}function Y0(r,e,t=null){let s=z.insItem.run(r,t,JSON.stringify(e));return Number(s.lastInsertRowid)}var G0=(r,e,t)=>z.updItem.run(JSON.stringify(t),e,r),W0=(r,e,t)=>z.setEquipped.run(t,e,r),V0=(r,e)=>z.delItem.run(e,r),X0=(r,e)=>z.addMail.run(r,e,dt());function J0(r){let e=z.getMail.all(r);return e.length&&z.delMail.run(r),e.map(t=>t.text)}function oo(r,e=null){let t=z.getMeta.get(r);return t?t.value:e}var lo=(r,e)=>z.setMeta.run(r,String(e)),Js={level:{order:"level DESC, xp DESC",value:"level",label:"Niveau"},power:{order:"power DESC",value:"power",label:"Puissance"},pvp:{order:"rating DESC, pvp_kills DESC",value:"rating",label:"Combattants"},monsters:{order:"(pve_kills + boss_kills) DESC",value:"(pve_kills + boss_kills)",label:"Monstres vaincus"}};function co(r,e=20){let t=Js[r];return t?k.prepare(`SELECT account_id AS id, name, level, power, rating, pvp_kills AS pvpKills,
            (pve_kills + boss_kills) AS monsters, boss_kills AS bosses
     FROM players ORDER BY ${t.order} LIMIT ?`).all(e).map(s=>({...s})):[]}function Q0(r,e){return co(r,e).map(t=>t.id)}function Z0(r,e){let t=Js[r],s=z.getPlayer.get(e);if(!t||!s)return null;let n;switch(r){case"level":n="(level > ?1 OR (level = ?1 AND xp > ?2))";break;case"power":n="power > ?1";break;case"pvp":n="(rating > ?1 OR (rating = ?1 AND pvp_kills > ?2))";break;default:n="(pve_kills + boss_kills) > ?1"}let i=r==="level"?[s.level,s.xp]:r==="power"?[s.power]:r==="pvp"?[s.rating,s.pvp_kills]:[s.pve_kills+s.boss_kills];return k.prepare(`SELECT COUNT(*) AS n FROM players WHERE ${n}`).get(...i).n+1}function ed(r=20){return k.prepare(`SELECT p.account_id AS id, p.name, p.level, (p.pve_kills + p.boss_kills) AS monsters, p.boss_kills AS bosses
     FROM players p ORDER BY monsters DESC LIMIT ?`).all(r).map(e=>({...e}))}var td=()=>z.countPlayers.get().n;function uo(r=ut.BACKUP_DIR,e=ut.BACKUP_KEEP){er.mkdirSync(r,{recursive:!0});let t=new Date,s=o=>String(o).padStart(2,"0"),n=`${t.getFullYear()}${s(t.getMonth()+1)}${s(t.getDate())}-${s(t.getHours())}${s(t.getMinutes())}${s(t.getSeconds())}`,i=Xs.join(r,`eternal-arena-${n}.db`);if(er.existsSync(i))return null;k.exec(`VACUUM INTO '${i.replace(/'/g,"''")}'`),lo("last_backup",Date.now());let a=er.readdirSync(r).filter(o=>/^eternal-arena-\d{8}-\d{6}\.db$/.test(o)).sort();for(let o of a.slice(0,Math.max(0,a.length-Math.max(1,e))))try{er.unlinkSync(Xs.join(r,o))}catch{}return i}function rd(){if(!(ut.BACKUP_HOURS>0))return null;let r=Number(oo("last_backup",0))||0;return Date.now()-r<ut.BACKUP_HOURS*3600*1e3?null:uo()}function sd(r,e,t){k.prepare("UPDATE accounts SET banned = ?, ban_reason = ? WHERE id = ?").run(e?1:0,e?String(t||"").slice(0,80):"",r),e&&k.prepare("DELETE FROM sessions WHERE account_id = ?").run(r)}var nd=r=>k.prepare("SELECT banned, ban_reason FROM accounts WHERE id = ?").get(r),id=()=>k.prepare("SELECT id, username, ban_reason FROM accounts WHERE banned = 1 ORDER BY username").all();function ad(){try{k.close()}catch{}}ho.exports={setBan:sd,banInfo:nd,listBans:id,db:k,tx:ao,createAccount:B0,getAccountByName:U0,touchLogin:q0,createSession:j0,accountFromToken:F0,deleteSession:$0,purgeSessions:H0,loadPlayerRow:K0,savePlayerRow:z0,insertItem:Y0,updateItem:G0,setEquipped:W0,deleteItem:V0,addMail:X0,takeMail:J0,getMeta:oo,setMeta:lo,leaderboard:co,topIds:Q0,rankOf:Z0,monsterBoard:ed,playerCount:td,backup:uo,backupIfDue:rd,close:ad,BOARDS:Js}});var en=$((U1,po)=>{"use strict";x();y();var __penv=w.env;(()=>{'use strict';
// ============================================================
//  MODE HISTOIRE : un arbre de progression par classe (3 branches chacun). 2 points par niveau d'histoire.
//  Chaque n\u0153ud : rangs (max), co\u00fbt par rang, parents (il faut au moins 1 rang dans un parent), effet par rang (fx).
//  x, y : position dessin\u00e9e par le client (0 \u00e0 1, la \u00ab main \u00bb : trois branches qui partent du bas vers le haut).
// ============================================================
const POINTS_PER_LEVEL = 2;
// Gabarit commun (positions et liens) : 3 branches de 11-12 n\u0153uds qui partent du bas.
// Chaque classe a SON arbre : m\u00eames emplacements, mais branches, noms et effets propres \u00e0 la classe.
const SLOTS = [
  ['s1', 0, 0.38, 0.82, [], 5, 1], ['s2', 0, 0.32, 0.70, ['s1'], 5, 1], ['s3', 0, 0.25, 0.60, ['s2'], 5, 1], ['s4', 0, 0.16, 0.54, ['s3'], 5, 1],
  ['s5', 0, 0.09, 0.43, ['s4'], 3, 2], ['s6', 0, 0.22, 0.46, ['s3'], 5, 1], ['s7', 0, 0.17, 0.34, ['s6'], 5, 1], ['s8', 0, 0.22, 0.22, ['s7'], 3, 2],
  ['s9', 0, 0.38, 0.58, ['s2'], 5, 1], ['s10', 0, 0.37, 0.46, ['s9'], 5, 1], ['s11', 0, 0.34, 0.34, ['s10'], 5, 1],
  ['a1', 1, 0.50, 0.80, [], 5, 1], ['a2', 1, 0.50, 0.68, ['a1'], 5, 1], ['a3', 1, 0.50, 0.56, ['a2'], 5, 1], ['a4', 1, 0.44, 0.45, ['a3'], 5, 1],
  ['a5', 1, 0.41, 0.34, ['a4'], 5, 1], ['a6', 1, 0.44, 0.22, ['a5'], 3, 2], ['a7', 1, 0.56, 0.45, ['a3'], 5, 1], ['a8', 1, 0.59, 0.34, ['a7'], 5, 1],
  ['a9', 1, 0.56, 0.22, ['a8'], 5, 1], ['a10', 1, 0.50, 0.42, ['a3'], 5, 1], ['a11', 1, 0.50, 0.30, ['a10'], 3, 2], ['a12', 1, 0.50, 0.15, ['a11'], 3, 2],
  ['r1', 2, 0.62, 0.82, [], 5, 1], ['r2', 2, 0.68, 0.70, ['r1'], 5, 1], ['r3', 2, 0.75, 0.60, ['r2'], 5, 1], ['r4', 2, 0.84, 0.54, ['r3'], 5, 1],
  ['r5', 2, 0.91, 0.43, ['r4'], 3, 2], ['r6', 2, 0.78, 0.46, ['r3'], 5, 1], ['r7', 2, 0.83, 0.34, ['r6'], 5, 1], ['r8', 2, 0.78, 0.22, ['r7'], 3, 2],
  ['r9', 2, 0.62, 0.58, ['r2'], 5, 1], ['r10', 2, 0.63, 0.46, ['r9'], 5, 1], ['r11', 2, 0.66, 0.34, ['r10'], 5, 1], ['r12', 2, 0.66, 0.20, ['r11'], 3, 2],
];
const GREEN = '#38d84a', YELLOW = '#f2c81e', RED = '#ee5a2a';
// Pour chaque classe : [branche gauche, milieu, droite] puis, dans l'ordre des SLOTS, [nom, description par rang, effet par rang, ic\u00f4ne].
// Effets propres aux classes : heal (soins donn\u00e9s), range (port\u00e9e des attaques), heavy (coup puissant), fin (coup final du combo).
const CLASS_TREES = {
  tank: {
    branches: [['REMPART', GREEN, 'Vie, armure, renvoi des d\u00e9g\u00e2ts'], ['IN\u00c9BRANLABLE', YELLOW, 'Endurance, recharges, r\u00e9g\u00e9n\u00e9ration'], ['COL\u00c8RE', RED, 'Coups de hache lourds et d\u00e9vastateurs']],
    nodes: [
      ['Carrure', '+30 PV par rang', { hp: 30 }, 'heart'], ['Armure de plaques', '+3 d\u00e9fense par rang', { def: 3 }, 'shield'],
      ['Colosse', '+4 % de PV maximum par rang', { hpPct: 0.04 }, 'plate'], ['Garde haute', '-1,5 % de d\u00e9g\u00e2ts subis par rang', { dmgRed: 0.015 }, 'vest'],
      ['Forteresse vivante', '-4 % de d\u00e9g\u00e2ts subis par rang', { dmgRed: 0.04 }, 'tower'], ['R\u00e9cup\u00e9ration', 'R\u00e9g\u00e9n\u00e8re 0,3 % de ta vie par seconde, par rang', { regen: 0.003 }, 'cross'],
      ['Souffle du g\u00e9ant', '+40 PV par rang', { hp: 40 }, 'lung'], ['Citadelle', '+6 % de PV maximum par rang', { hpPct: 0.06 }, 'castle'],
      ['Peau de pierre', '+3 d\u00e9fense par rang', { def: 3 }, 'drop'], ['H\u00e9risson', 'Renvoie 5 % des d\u00e9g\u00e2ts re\u00e7us, par rang', { thorns: 5 }, 'spike'],
      ['Mur vivant', '-2 % de d\u00e9g\u00e2ts subis par rang', { dmgRed: 0.02 }, 'wall'],
      ['Pas lourd', '+1 % de vitesse par rang', { spd: 1 }, 'boot'], ['Second vent', "+5 % de recharge d'\u00e9nergie par rang", { energyRegen: 0.05 }, 'wind'],
      ['Vigilance', '-2 % de recharge des pouvoirs par rang', { haste: 2 }, 'eye'], ["Endurance de fer", "+6 % de recharge d'\u00e9nergie par rang", { energyRegen: 0.06 }, 'bolt'],
      ['Charge', '+1,5 % de vitesse par rang', { spd: 1.5 }, 'feather'], ['V\u00e9t\u00e9ran', '-4 % de recharge des pouvoirs par rang', { haste: 4 }, 'hourglass'],
      ['Chef de guerre', "+5 % d'exp\u00e9rience par rang", { xp: 0.05 }, 'star'], ['\u0152il du bourreau', '+1 % de coup critique par rang', { crit: 1 }, 'target'],
      ['\u00c9conomie de forces', "-4 % de co\u00fbt en \u00e9nergie par rang", { skillCost: 0.04 }, 'coin'], ['Instinct de survie', 'R\u00e9g\u00e9n\u00e8re 0,2 % de ta vie par seconde, par rang', { regen: 0.002 }, 'ear'],
      ['Indomptable', '-3 % de d\u00e9g\u00e2ts subis par rang', { dmgRed: 0.03 }, 'ghost'], ['Titan', '-5 % de recharge des pouvoirs par rang', { haste: 5 }, 'crown'],
      ['Bras puissants', '+4 attaque par rang', { atk: 4 }, 'fist'], ['Coup de massue', '+6 % de d\u00e9g\u00e2ts du coup puissant par rang', { heavy: 0.06 }, 'hammer'],
      ['Brutalit\u00e9', '+2 % de d\u00e9g\u00e2ts par rang', { dmgPct: 0.02 }, 'axe'], ['Tourbillon', '+6 % de d\u00e9g\u00e2ts du coup final du combo par rang', { fin: 0.06 }, 'snow'],
      ['Bourreau', '+6 % de d\u00e9g\u00e2ts sur les cibles sous 30 % de vie, par rang', { execute: 6 }, 'skull'], ['Fendoir', '+3 attaque par rang', { atk: 3 }, 'swords'],
      ['Hache vorace', '+8 % de d\u00e9g\u00e2ts du coup puissant par rang', { heavy: 0.08 }, 'blade'], ['Rage du titan', '+6 attaque par rang', { atk: 6 }, 'flame'],
      ['Sang de guerrier', '1 % des d\u00e9g\u00e2ts rendus en vie, par rang', { lifesteal: 1 }, 'fang'], ['Festin', '1,5 % des d\u00e9g\u00e2ts rendus en vie, par rang', { lifesteal: 1.5 }, 'drop2'],
      ['\u00c9crasement', '+4 % de d\u00e9g\u00e2ts sur les cibles sous 30 % de vie, par rang', { execute: 4 }, 'claw'], ['Avatar de guerre', '+5 attaque et +3 % de d\u00e9g\u00e2ts par rang', { atk: 5, dmgPct: 0.03 }, 'demon'],
    ],
  },
  mage: {
    branches: [['BARRI\u00c8RE', GREEN, 'Boucliers magiques et survie'], ['ARCANES', YELLOW, 'Port\u00e9e, \u00e9nergie, recharges'], ['DESTRUCTION', RED, "Puissance des sorts et explosions"]],
    nodes: [
      ['Robe enchant\u00e9e', '+25 PV par rang', { hp: 25 }, 'heart'], ['Bouclier runique', '+2 d\u00e9fense par rang', { def: 2 }, 'shield'],
      ['Aura protectrice', '+3 % de PV maximum par rang', { hpPct: 0.03 }, 'plate'], ['Champ de force', '-1,5 % de d\u00e9g\u00e2ts subis par rang', { dmgRed: 0.015 }, 'vest'],
      ['Sanctuaire', '-4 % de d\u00e9g\u00e2ts subis par rang', { dmgRed: 0.04 }, 'tower'], ['S\u00e9r\u00e9nit\u00e9', 'R\u00e9g\u00e9n\u00e8re 0,25 % de ta vie par seconde, par rang', { regen: 0.0025 }, 'cross'],
      ['Esprit fort', '+30 PV par rang', { hp: 30 }, 'lung'], ['Bastion arcanique', '+6 % de PV maximum par rang', { hpPct: 0.06 }, 'castle'],
      ['Siphon', '1 % des d\u00e9g\u00e2ts rendus en vie, par rang', { lifesteal: 1 }, 'drop'], ['\u00c9pines de mana', 'Renvoie 3 % des d\u00e9g\u00e2ts re\u00e7us, par rang', { thorns: 3 }, 'spike'],
      ['Mur de glace', '-2 % de d\u00e9g\u00e2ts subis par rang', { dmgRed: 0.02 }, 'wall'],
      ['Concentration', "+5 % de recharge d'\u00e9nergie par rang", { energyRegen: 0.05 }, 'wind'], ['Longue port\u00e9e', '+4 % de port\u00e9e des sorts par rang', { range: 0.04 }, 'eye'],
      ['Flux magique', '-2 % de recharge des pouvoirs par rang', { haste: 2 }, 'bolt'], ['Source vive', "+6 % de recharge d'\u00e9nergie par rang", { energyRegen: 0.06 }, 'wind'],
      ['L\u00e9vitation', '+1,5 % de vitesse par rang', { spd: 1.5 }, 'feather'], ['Ma\u00eetre du temps', '-5 % de recharge des pouvoirs par rang', { haste: 5 }, 'hourglass'],
      ['\u00c9rudit', "+5 % d'exp\u00e9rience par rang", { xp: 0.05 }, 'star'], ['\u00c9conomie de mana', "-4 % de co\u00fbt en \u00e9nergie par rang", { skillCost: 0.04 }, 'coin'],
      ['Vision lointaine', '+4 % de port\u00e9e des sorts par rang', { range: 0.04 }, 'target'], ['Clairvoyance', '-2 % de recharge des pouvoirs par rang', { haste: 2 }, 'ear'],
      ['Portail', '+6 % de port\u00e9e des sorts par rang', { range: 0.06 }, 'ghost'], ['Archimage', '-5 % de recharge des pouvoirs par rang', { haste: 5 }, 'crown'],
      ['\u00c9nergie pure', '+4 attaque par rang', { atk: 4 }, 'bolt'], ['Surcharge', '+6 % de d\u00e9g\u00e2ts du sort charg\u00e9 par rang', { heavy: 0.06 }, 'flame'],
      ['Pouvoir brut', '+2 % de d\u00e9g\u00e2ts par rang', { dmgPct: 0.02 }, 'fist'], ['D\u00e9flagration', "+7 % de d\u00e9g\u00e2ts de l'explosion finale par rang", { fin: 0.07 }, 'snow'],
      ['An\u00e9antissement', '+6 % de d\u00e9g\u00e2ts sur les cibles sous 30 % de vie, par rang', { execute: 6 }, 'skull'], ['\u00c9tincelle', '+1,5 % de coup critique par rang', { crit: 1.5 }, 'target'],
      ['Arcane critique', '+5 % de d\u00e9g\u00e2ts critiques par rang', { cdmg: 5 }, 'swords'], ['M\u00e9t\u00e9ore', '+6 attaque par rang', { atk: 6 }, 'flame'],
      ['Feu int\u00e9rieur', '+3 attaque par rang', { atk: 3 }, 'fang'], ['Embrasement', '+2 % de d\u00e9g\u00e2ts par rang', { dmgPct: 0.02 }, 'drop2'],
      ['Supernova', '+8 % de d\u00e9g\u00e2ts du sort charg\u00e9 par rang', { heavy: 0.08 }, 'claw'], ['Avatar du Vide', '+4 attaque et +3 % de d\u00e9g\u00e2ts par rang', { atk: 4, dmgPct: 0.03 }, 'demon'],
    ],
  },
  archer: {
    branches: [['TRAQUEUR', GREEN, 'Survie et mobilit\u00e9'], ['PR\u00c9CISION', YELLOW, 'Port\u00e9e, critiques, recharges'], ['TIR', RED, 'Fl\u00e8ches plus puissantes']],
    nodes: [
      ['Endurci', '+25 PV par rang', { hp: 25 }, 'heart'], ['Cuir de chasse', '+2 d\u00e9fense par rang', { def: 2 }, 'shield'],
      ['Camouflage', '-1,5 % de d\u00e9g\u00e2ts subis par rang', { dmgRed: 0.015 }, 'vest'], ['Vigueur', '+3 % de PV maximum par rang', { hpPct: 0.03 }, 'plate'],
      ['Insaisissable', '-4 % de d\u00e9g\u00e2ts subis par rang', { dmgRed: 0.04 }, 'tower'], ['Herbes de soin', 'R\u00e9g\u00e9n\u00e8re 0,25 % de ta vie par seconde, par rang', { regen: 0.0025 }, 'cross'],
      ['Grand air', '+30 PV par rang', { hp: 30 }, 'lung'], ['Survivant', '+6 % de PV maximum par rang', { hpPct: 0.06 }, 'castle'],
      ['Pas de loup', '+1,5 % de vitesse par rang', { spd: 1.5 }, 'boot'], ['Pi\u00e8ges', 'Renvoie 3 % des d\u00e9g\u00e2ts re\u00e7us, par rang', { thorns: 3 }, 'spike'],
      ['Repli', '+2 % de vitesse par rang', { spd: 2 }, 'feather'],
      ['\u0152il per\u00e7ant', '+4 % de port\u00e9e des fl\u00e8ches par rang', { range: 0.04 }, 'eye'], ['Vis\u00e9e', '+1 % de coup critique par rang', { crit: 1 }, 'target'],
      ['Souffle calme', '-2 % de recharge des pouvoirs par rang', { haste: 2 }, 'wind'], ['Longue vue', '+4 % de port\u00e9e des fl\u00e8ches par rang', { range: 0.04 }, 'ear'],
      ['Tireur d\'\u00e9lite', '+1,5 % de coup critique par rang', { crit: 1.5 }, 'target'], ['\u0152il de faucon', '+6 % de port\u00e9e et +2 % de coup critique par rang', { range: 0.06, crit: 2 }, 'crown'],
      ['Pisteur', "+5 % d'exp\u00e9rience par rang", { xp: 0.05 }, 'star'], ['Carquois l\u00e9ger', "-4 % de co\u00fbt en \u00e9nergie par rang", { skillCost: 0.04 }, 'coin'],
      ['Endurance', "+6 % de recharge d'\u00e9nergie par rang", { energyRegen: 0.06 }, 'bolt'], ['Patience', '-2 % de recharge des pouvoirs par rang', { haste: 2 }, 'hourglass'],
      ['Concentration', '-4 % de recharge des pouvoirs par rang', { haste: 4 }, 'ghost'], ['Ma\u00eetre archer', '-5 % de recharge des pouvoirs par rang', { haste: 5 }, 'crown'],
      ['Corde tendue', '+3 attaque par rang', { atk: 3 }, 'fist'], ['Tir charg\u00e9', '+7 % de d\u00e9g\u00e2ts du tir charg\u00e9 par rang', { heavy: 0.07 }, 'flame'],
      ['Pointes ac\u00e9r\u00e9es', '+2 % de d\u00e9g\u00e2ts par rang', { dmgPct: 0.02 }, 'blade'], ['Salve', '+7 % de d\u00e9g\u00e2ts de la salve finale par rang', { fin: 0.07 }, 'swords'],
      ['Coup de gr\u00e2ce', '+6 % de d\u00e9g\u00e2ts sur les cibles sous 30 % de vie, par rang', { execute: 6 }, 'skull'], ['Fl\u00e8ches lourdes', '+3 attaque par rang', { atk: 3 }, 'hammer'],
      ['Tir mortel', '+5 % de d\u00e9g\u00e2ts critiques par rang', { cdmg: 5 }, 'snow'], ['Pluie de fl\u00e8ches', '+6 attaque par rang', { atk: 6 }, 'flame'],
      ['Fl\u00e8ches barbel\u00e9es', '1 % des d\u00e9g\u00e2ts rendus en vie, par rang', { lifesteal: 1 }, 'fang'], ['Saignement', '+2 % de d\u00e9g\u00e2ts par rang', { dmgPct: 0.02 }, 'drop2'],
      ['Chasseur de t\u00eates', '+4 % de d\u00e9g\u00e2ts sur les cibles sous 30 % de vie, par rang', { execute: 4 }, 'claw'], ['Fl\u00e8che du N\u00e9ant', '+4 attaque et +3 % de d\u00e9g\u00e2ts par rang', { atk: 4, dmgPct: 0.03 }, 'demon'],
    ],
  },
  support: {
    branches: [['PROTECTION', GREEN, 'D\u00e9fense et survie du soigneur'], ['LUMI\u00c8RE', YELLOW, 'Soins plus forts, recharges'], ['JUGEMENT', RED, 'D\u00e9g\u00e2ts du b\u00e2ton de lumi\u00e8re']],
    nodes: [
      ['Foi', '+30 PV par rang', { hp: 30 }, 'heart'], ['Bouclier sacr\u00e9', '+3 d\u00e9fense par rang', { def: 3 }, 'shield'],
      ['Gr\u00e2ce', '+4 % de PV maximum par rang', { hpPct: 0.04 }, 'plate'], ['B\u00e9n\u00e9diction', '-1,5 % de d\u00e9g\u00e2ts subis par rang', { dmgRed: 0.015 }, 'vest'],
      ['\u00c9gide', '-4 % de d\u00e9g\u00e2ts subis par rang', { dmgRed: 0.04 }, 'tower'], ['Renouveau', 'R\u00e9g\u00e9n\u00e8re 0,3 % de ta vie par seconde, par rang', { regen: 0.003 }, 'cross'],
      ['Souffle divin', '+40 PV par rang', { hp: 40 }, 'lung'], ['Sanctuaire', '+6 % de PV maximum par rang', { hpPct: 0.06 }, 'castle'],
      ['Puret\u00e9', '+3 d\u00e9fense par rang', { def: 3 }, 'drop'], ['Ch\u00e2timent', 'Renvoie 4 % des d\u00e9g\u00e2ts re\u00e7us, par rang', { thorns: 4 }, 'spike'],
      ['Rempart de lumi\u00e8re', '-2 % de d\u00e9g\u00e2ts subis par rang', { dmgRed: 0.02 }, 'wall'],
      ['Mains gu\u00e9risseuses', '+6 % de soins donn\u00e9s par rang', { heal: 0.06 }, 'cross'], ['Pri\u00e8re', "+5 % de recharge d'\u00e9nergie par rang", { energyRegen: 0.05 }, 'wind'],
      ['Ferveur', '-2 % de recharge des pouvoirs par rang', { haste: 2 }, 'eye'], ['Gr\u00e2ce divine', '+6 % de soins donn\u00e9s par rang', { heal: 0.06 }, 'heart'],
      ['Rayon lointain', '+4 % de port\u00e9e du b\u00e2ton par rang', { range: 0.04 }, 'target'], ['Miracle', '+10 % de soins donn\u00e9s par rang', { heal: 0.1 }, 'crown'],
      ['Sagesse', "+5 % d'exp\u00e9rience par rang", { xp: 0.05 }, 'star'], ['\u00c9conomie', "-4 % de co\u00fbt en \u00e9nergie par rang", { skillCost: 0.04 }, 'coin'],
      ['Source sacr\u00e9e', "+6 % de recharge d'\u00e9nergie par rang", { energyRegen: 0.06 }, 'bolt'], ['\u00c9coute', '-2 % de recharge des pouvoirs par rang', { haste: 2 }, 'ear'],
      ['Onde bienfaisante', '-4 % de recharge des pouvoirs par rang', { haste: 4 }, 'ghost'], ['Grand pr\u00eatre', '+8 % de soins donn\u00e9s et -3 % de recharge par rang', { heal: 0.08, haste: 3 }, 'hourglass'],
      ['Lumi\u00e8re vive', '+3 attaque par rang', { atk: 3 }, 'bolt'], ['Long b\u00e2ton', '+4 % de port\u00e9e du b\u00e2ton par rang', { range: 0.04 }, 'eye'],
      ['Ferveur sacr\u00e9e', '+2 % de d\u00e9g\u00e2ts par rang', { dmgPct: 0.02 }, 'flame'], ['\u00c9clat final', '+7 % de d\u00e9g\u00e2ts du coup final par rang', { fin: 0.07 }, 'snow'],
      ['Jugement', '+6 % de d\u00e9g\u00e2ts sur les cibles sous 30 % de vie, par rang', { execute: 6 }, 'skull'], ['Rayon puissant', '+7 % de d\u00e9g\u00e2ts du coup puissant par rang', { heavy: 0.07 }, 'hammer'],
      ['\u00c9toile', '+1,5 % de coup critique par rang', { crit: 1.5 }, 'target'], ['Col\u00e8re divine', '+5 attaque par rang', { atk: 5 }, 'flame'],
      ['Communion', '1 % des d\u00e9g\u00e2ts rendus en vie, par rang', { lifesteal: 1 }, 'fang'], ['Lien de vie', '1,5 % des d\u00e9g\u00e2ts rendus en vie, par rang', { lifesteal: 1.5 }, 'drop2'],
      ['Purification', '+2 % de d\u00e9g\u00e2ts par rang', { dmgPct: 0.02 }, 'claw'], ['Avatar de lumi\u00e8re', '+4 attaque et +8 % de soins donn\u00e9s par rang', { atk: 4, heal: 0.08 }, 'demon'],
    ],
  },
};
// Construction des n\u0153uds : id = classe + emplacement (ex. \u00ab tank_s1 \u00bb)
const TREES = {};
const NODES = [];
for (const cls of Object.keys(CLASS_TREES)) {
  const T = CLASS_TREES[cls];
  if (T.nodes.length !== SLOTS.length) throw new Error('arbre ' + cls + ' : ' + T.nodes.length + ' n\u0153uds au lieu de ' + SLOTS.length);
  const branches = T.branches.map((b, i) => ({ id: cls + '_' + ['b1', 'b2', 'b3'][i], name: b[0], color: b[1], desc: b[2] }));
  const nodes = SLOTS.map((s, i) => {
    const d = T.nodes[i];
    return { id: cls + '_' + s[0], branch: branches[s[1]].id, name: d[0], desc: d[1], max: s[5], cost: s[6], x: s[2], y: s[3], parents: s[4].map((p) => cls + '_' + p), fx: d[2], i: d[3] };
  });
  TREES[cls] = { branches, nodes };
  NODES.push(...nodes);
}
const BRANCHES = TREES.tank.branches;
const nodesOf = (cls) => (TREES[cls] ? TREES[cls].nodes : []);
const BY_ID = Object.fromEntries(NODES.map((n) => [n.id, n]));
const TOTAL_MAX = nodesOf('tank').reduce((s, n) => s + n.max * n.cost, 0);

const pointsTotal = (lvl, bonus = 0) => Math.max(0, (lvl | 0) * POINTS_PER_LEVEL + (bonus | 0));   // 2 points par niveau + points gagn\u00e9s avec les qu\u00eates annexes
const spent = (tree) => { let n = 0; for (const id in tree) if (BY_ID[id]) n += (tree[id] | 0) * BY_ID[id].cost; return n; };
const free = (tree, lvl, bonus = 0) => Math.max(0, pointsTotal(lvl, bonus) - spent(tree));

/** Nettoie un arbre lu en base : rangs valides seulement, parents requis, pas plus de points que le niveau n'en donne. */
function sanitize(raw, lvl, bonus = 0, cls = '') {
  const out = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const n of nodesOf(cls)) {   // seulement les n\u0153uds de l'arbre de SA classe (les autres sont rembours\u00e9s)
    const v = Math.floor(Number(raw[n.id]));
    if (v > 0) out[n.id] = Math.min(v, n.max);
  }
  let guard = 0;
  while (spent(out) > pointsTotal(lvl, bonus) && guard++ < 500) {   // trop de points : on retire les derniers rangs
    const ids = Object.keys(out);
    const id = ids[ids.length - 1];
    if (!id) break;
    if (--out[id] <= 0) delete out[id];
  }
  return out;
}

/** Peut-on acheter un rang ? '' si oui, sinon la raison. */
function block(tree, id, lvl, bonus = 0, cls = '') {
  const n = BY_ID[id];
  if (!n) return 'N\u0153ud inconnu.';
  if (!id.startsWith(cls + '_')) return "Ce n\u0153ud n'appartient pas \u00e0 l'arbre de ta classe.";
  if ((tree[id] | 0) >= n.max) return 'Rang maximum atteint.';
  if (n.parents.length && !n.parents.some((p) => (tree[p] | 0) > 0)) return 'D\u00e9bloque d\'abord un n\u0153ud reli\u00e9 \u00e0 celui-ci.';
  if (free(tree, lvl, bonus) < n.cost) return 'Pas assez de points.';
  return '';
}

/** Bonus cumul\u00e9s de l'arbre (tous les effets par rang x rangs). */
function bonuses(tree) {
  const b = { hp: 0, def: 0, atk: 0, hpPct: 0, dmgPct: 0, dmgRed: 0, regen: 0, thorns: 0, lifesteal: 0, execute: 0, haste: 0, spd: 0, energyRegen: 0, skillCost: 0, xp: 0, crit: 0, cdmg: 0, heal: 0, range: 0, heavy: 0, fin: 0 };
  for (const id in tree) {
    const n = BY_ID[id]; if (!n) continue;
    const r = tree[id] | 0;
    for (const k in n.fx) b[k] = (b[k] || 0) + n.fx[k] * r;
  }
  return b;
}

const clientInfo = (cls) => ({ cls, branches: (TREES[cls] || TREES.tank).branches, nodes: nodesOf(cls).map((n) => ({ id: n.id, b: n.branch, n: n.name, d: n.desc, m: n.max, c: n.cost, x: n.x, y: n.y, p: n.parents, i: n.i })), ppl: POINTS_PER_LEVEL });

po.exports = { BRANCHES, NODES, TREES, nodesOf, BY_ID, POINTS_PER_LEVEL, TOTAL_MAX, pointsTotal, spent, free, sanitize, block, bonuses, clientInfo };

})();});var sn=$((F1,xo)=>{"use strict";x();y();var Pt=(Xt(),de(Vt)),tn=kt(),hd=we(),yo=tn.join(tn.dirname(hd.DB_PATH),"story-saves"),rn=(r,e=0)=>tn.join(yo,e?`story-${r|0}-s${e|0}.json`:`story-${r|0}.json`);function fd(r,e,t=0){try{Pt.mkdirSync(yo,{recursive:!0});let s=rn(r,t),n=s+".tmp";if(Pt.writeFileSync(n,JSON.stringify(e)),Pt.existsSync(s))try{Pt.copyFileSync(s,s+".bak")}catch{}Pt.renameSync(n,s)}catch(s){console.error("Copie de s\xE9curit\xE9 de l'histoire impossible :",s.message)}}function md(r,e=0){for(let t of[rn(r,e),rn(r,e)+".bak"])try{let s=JSON.parse(Pt.readFileSync(t,"utf8"));if(s&&typeof s=="object"&&s.cls)return s}catch{}return null}function go(r){return r=r||{},[r.stage|0,r.mi|0,r.lvl|0,Number(r.xp)||0]}function pd(r,e){let t=go(r),s=go(e);for(let n=0;n<4;n++)if(t[n]!==s[n])return t[n]>s[n];return!1}xo.exports={write:fd,read:md,newer:pd}});var Qe=$((K1,vo)=>{"use strict";x();y();var Z=Me(),ht=Math.random,nn=(r,e)=>r+ht()*(e-r),sr=r=>r[Math.floor(ht()*r.length)];function gd(r){return function(){r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function yd(r,e){let t=ht;ht=gd(r>>>0);try{return e()}finally{ht=t}}var an=new Set(["crit","cdmg","spd"]),Fr=r=>Math.round(r*10)/10;function xd({min:r=0,max:e=4,bias:t=1}={}){let s=[],n=0;for(let a=0;a<Z.RARITIES.length;a++){let o=a<r||a>e?0:Z.RARITIES[a].base*Math.pow(t,a);s.push(o),n+=o}if(n<=0)return r;let i=ht()*n;for(let a=0;a<s.length;a++)if(i-=s[a],i<=0&&s[a]>0)return a;return e}var nr={};for(let r of Z.ITEM_TYPE_IDS.filter(e=>e!=="sword"&&Z.ITEM_TYPES[e].slot!=="weapon"))(nr[Z.ITEM_TYPES[r].slot]=nr[Z.ITEM_TYPES[r].slot]||[]).push(r);var bd=Object.keys(nr);function bo(r=9999){let e=sr(bd),t=nr[e].filter(s=>(Z.WEAPON_UNLOCK[s]||1)<=r);return sr(t.length?t:nr[e].filter(s=>(Z.WEAPON_UNLOCK[s]||1)<=1))}function wd(r,e,t){let s=Z.ITEM_TYPES[r],n={};switch(s.slot){case"weapon":n.atk=(5+2.4*e)*t*s.atkMul;break;case"armor":n.def=(3+1.4*e)*t,n.hp=(30+14*e)*t;break;case"helmet":n.def=(2+.8*e)*t,n.hp=(15+7*e)*t;break;case"boots":n.def=(1.5+.6*e)*t,n.spd=1.5+.6*t;break;case"ring":n.atk=(2+.9*e)*t,n.crit=1+.5*t;break;case"amulet":n.hp=(20+10*e)*t,n.cdmg=5+3*t;break}for(let i of Object.keys(n))n[i]*=nn(.92,1.08),n[i]=an.has(i)?Fr(n[i]):Math.max(1,Math.floor(n[i]));return n}function Md(r,e,t){let s=.6+.4*t,n;switch(r){case"atk":n=(1.2+.55*e)*s;break;case"def":n=(.8+.4*e)*s;break;case"hp":n=(8+3.5*e)*s;break;case"crit":n=(.5+Math.min(e,250)*.004)*s;break;case"cdmg":n=(3+Math.min(e,250)*.02)*s;break;case"spd":n=.5*s;break;default:n=0}return n*=nn(.7,1.3),an.has(r)?Fr(n):Math.max(1,Math.floor(n))}function wo(r,e,t){let s=["atk","def","hp","crit","cdmg","spd"],n=[];for(let i=0;i<r&&s.length;i++){let a=Math.floor(ht()*s.length),o=s.splice(a,1)[0];n.push({s:o,v:Md(o,e,t)})}return n}function Ed({type:r,ilvl:e,rarity:t}){let s=Math.max(1,Math.floor(e));r=r||bo(s);let n=Z.RARITIES[t],i=Math.max(1,Math.floor(e)),a={ty:r,r:t,il:i,up:0,p:wd(r,i,n.mult),a:wo(n.affixes,i,n.mult),sp:null,nm:""};return t===7?(a.sp=sr(Z.SPECIAL_IDS),a.nm=Z.UNIQUE_NAMES[r]):a.nm=`${Z.ITEM_TYPES[r].name} ${sr(Z.NAME_PARTS[t])}`,a}function on(r){let e={};for(let s of Object.keys(r.p))e[s]=(e[s]||0)+r.p[s];for(let s of r.a)e[s.s]=(e[s.s]||0)+s.v;let t={};for(let s of Object.keys(e))an.has(s)?t[s]=Fr(e[s]*(1+.04*r.up)):t[s]=Math.floor(e[s]*(1+.12*r.up));return t}function Mo(r){if(!r.sp)return 0;let e=Z.SPECIALS[r.sp];return Fr(e.base+e.perUp*r.up)}function Td(r){return Z.ITEM_TYPES[r.ty].slot}function Eo(r){return Math.max(1,Math.ceil(r.il*.75),Z.WEAPON_UNLOCK[r.ty]||1)}function To(r){let e=Z.RARITIES[r.r].mult;return Math.floor((8+3.5*r.il)*Math.pow(e,1.3)*(1+r.up*.35))}function kd(r){let e=r.r;return{materials:Math.ceil(1+e*e*1.5+r.il/20)+r.up,crystals:e>=3?e-2:0}}function ko(r){return r<5?1:Math.max(.25,.95-.05*(r-4))}function vd(r){let e=r.up;return{gold:Math.floor((40+12*r.il)*Math.pow(1.28,e)*(1+r.r*.15)),stones:1+Math.floor(e/2),chance:ko(e)}}function Sd(r){return{crystals:1+r.r*2,gold:Math.floor(100+25*r.il*(r.r+1))}}function Ad(r){let e=Z.RARITIES[r.r];return r.a=wo(e.affixes,r.il,e.mult),r}function _d(r){let e=on(r);return(e.atk||0)*3+(e.def||0)*2.5+(e.hp||0)*.25+(e.crit||0)*8+(e.cdmg||0)*1.5+(e.spd||0)*8}function Rd(r,e,t){return{id:r,ty:e.ty,nm:e.nm,r:e.r,il:e.il,up:e.up,st:on(e),sp:e.sp,spv:Mo(e),rq:Eo(e),eq:t||null,v:To(e)}}vo.exports={rollRarity:xd,generateItem:Ed,effectiveStats:on,specialValue:Mo,slotOf:Td,requiredLevel:Eo,sellValue:To,salvageYield:kd,upgradeChance:ko,upgradeCost:vd,reforgeCost:Sd,reroll:Ad,toClient:Rd,rnd:nn,pick:sr,pickType:bo,withSeed:yd,score:_d}});var Bt=$((G1,So)=>{"use strict";x();y();var Ld=we(),Od=(r,e)=>r.send({t:"note",m:e});function Nd(r){r.send({t:"inv",items:r.clientItems(),cap:Ld.INVENTORY_SIZE}),r.meDirty=!0,r.dirty=!0;try{r.save()}catch(e){console.error("Erreur de sauvegarde",e)}}So.exports={note:Od,sync:Nd}});var ar=$((X1,No)=>{"use strict";x();y();var Ao=Me(),{note:ln,sync:Id}=Bt(),_o=864e5,Ro=()=>Math.floor(Date.now()/_o),Ut={kill:{icon:"sword",text:r=>`Vaincre ${r} monstre${r>1?"s":""}`,target:r=>20+Math.min(40,Math.floor(r/2))},finisher:{icon:"combo",text:r=>`Placer ${r} coups finaux (3e coup du combo)`,target:()=>12},skill:{icon:"spark",text:r=>`Lancer ${r} comp\xE9tences`,target:()=>25},parry:{icon:"shield",text:r=>`R\xE9ussir ${r} parades contre des monstres`,target:()=>8},charged:{icon:"charge",text:r=>`Toucher avec ${r} attaques charg\xE9es`,target:()=>6},combo:{icon:"flame",text:r=>`Atteindre une s\xE9rie de ${r} coups`,target:()=>12,max:!0},upgrade:{icon:"anvil",text:r=>`Tenter ${r} am\xE9liorations \xE0 la forge`,target:()=>3},elite:{icon:"skull",text:r=>`Vaincre ${r} monstres d'\xE9lite ou champions`,target:()=>3},boss:{icon:"crown",text:()=>"Vaincre 1 boss",target:()=>1}},qt=[{mult:1,pool:["kill","finisher","skill"]},{mult:1.5,pool:["parry","charged","combo","upgrade"]},{mult:2.2,pool:["elite","boss"]}];function Cd(r){return function(){r|=0,r=r+1831565813|0;let e=Math.imul(r^r>>>15,1|r);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Lo(r,e){let t=Cd(r*2654435761>>>0);return qt.map(s=>{let n=s.pool[Math.floor(t()*s.pool.length)];return{id:n,t:Ut[n].target(e),p:0,c:0}})}var Dd=r=>r&&typeof r=="object"&&Object.hasOwn(Ut,r.id)&&Number.isInteger(r.t)&&r.t>0&&r.t<1e4&&Number.isInteger(r.p)&&r.p>=0&&(r.c===0||r.c===1);function ir(r){let e=Ro(),t=r.questData;return(!t||typeof t!="object"||t.day!==e||!Array.isArray(t.q)||t.q.length!==qt.length||!t.q.every(Dd))&&(t={day:e,q:Lo(e,r.level),bonus:0,total:t&&Number.isInteger(t.total)&&t.total>0?t.total:0},r.questData=t,r.dirty=!0,r.questDirty=!0),t.bonus!==1&&(t.bonus=0),t}function cn(r,e){let t=qt[e].mult;return{gold:Math.round(t*(40+15*r.level)),xp:Math.floor(Ao.xpToNext(r.level)*.06*t),stones:e===0?0:e===1?1:2,crystals:0}}function un(r){return{gold:Math.round(150+50*r.level),xp:Math.floor(Ao.xpToNext(r.level)*.1),stones:2,crystals:2+Math.floor(r.level/25)}}function Pd(r,e,t=1){if(!r||!r.isPlayer)return;let s=ir(r),n=!1;s.q.forEach(i=>{let a=Ut[i.id];if(a===void 0||i.c===1||i.id!==e||i.p>=i.t)return;let o=i.p;i.p=Math.min(i.t,a.max?Math.max(i.p,t):i.p+t),i.p!==o&&(n=!0,i.p>=i.t&&(r.send({t:"note",m:`Qu\xEAte accomplie : ${a.text(i.t)} \u2014 r\xE9cup\xE9rez la r\xE9compense (touche M).`}),r.send({t:"qdone"})))}),n&&(r.dirty=!0,r.questDirty=!0)}function Oo(r){let e=ir(r),t=0;for(let s of e.q)s.c===0&&s.p>=s.t&&t++;return e.bonus===0&&e.q.every(s=>s.c===1)&&t++,t}function dn(r){let e=ir(r),t=e.q.every(s=>s.c===1);return{t:"quests",q:e.q.map((s,n)=>({id:s.id,ic:Ut[s.id].icon,tx:Ut[s.id].text(s.t),p:s.p,g:s.t,c:s.c,rw:cn(r,n)})),bonus:{c:e.bonus,ready:t&&e.bonus===0?1:0,rw:un(r)},total:e.total,reset:Math.max(0,Math.ceil(((e.day+1)*_o-Date.now())/1e3)),n:Oo(r)}}function Bd(r,e,t){r.gold+=e.gold,r.stones+=e.stones,r.crystals+=e.crystals,r.gainXp(e.xp)&&t&&t.emit({e:"lvl",x:r.x,y:r.y,id:r.id})}function Ud(r,e,t){let s=ir(r),n=Math.floor(Number(e.i));if(!Number.isInteger(n)||n<0||n>qt.length)return;let i;if(n===qt.length){if(s.bonus===1||!s.q.every(a=>a.c===1))return ln(r,"R\xE9cup\xE9rez d'abord les 3 qu\xEAtes du jour.");s.bonus=1,i=un(r)}else{let a=s.q[n];if(a.c===1)return ln(r,"R\xE9compense d\xE9j\xE0 r\xE9cup\xE9r\xE9e.");if(a.p<a.t)return ln(r,"Cette qu\xEAte n'est pas termin\xE9e.");a.c=1,s.total++,i=cn(r,n)}Bd(r,i,t),r.send({t:"qclaim",i:n,rw:i}),r.send(dn(r)),Id(r)}var qd=new Set(["quests","claimq"]);function jd(r,e,t){switch(e.t){case"quests":return r.send(dn(r));case"claimq":return Ud(r,e,t);default:return}}No.exports={DEFS:Ut,GROUPS:qt,ACTIONS:qd,handle:jd,progress:Pd,view:dn,claimable:Oo,ensure:ir,draw:Lo,reward:cn,bonusReward:un,dayNow:Ro}});var Co=$((Z1,Io)=>{"use strict";x();y();var __penv=w.env;(()=>{'use strict';
// ============================================================
//  Un joueur connect\u00e9 : progression sauvegard\u00e9e + \u00e9tat de combat.
//  Les statistiques sont TOUJOURS recalcul\u00e9es par le serveur
//  \u00e0 partir du niveau et de l'\u00e9quipement : le client ne peut pas les modifier.
// ============================================================
const R = Me();
const ST = en();
const SaveFile = sn();
const Items = Qe();
const DB = Je();
const C = we();
const Quests = ar();

class Player {
  constructor(loaded, send) {
    const r = loaded.row;
    this.isPlayer = true;
    this.send = send;
    // --- progression (sauvegard\u00e9e) ---
    this.id = r.account_id;
    this.name = r.name;
    this.level = r.level;
    this.xp = r.xp;
    this.gold = r.gold;
    this.crystals = r.crystals;
    this.materials = r.materials;
    this.stones = r.stones;
    this.relics = r.relics;
    this.potions = r.potions;
    this.adren = r.adren | 0; this.plates = r.plates | 0; this.rations = r.rations | 0; this.drinks = r.drinks | 0;
    this.consCd = {}; this.regenT = 0; this.regenPct = 0;
    this.cls = Object.hasOwn(R.CLASSES, r.class) ? r.class : R.DEFAULT_CLASS;
    this.classChanges = r.class_changes | 0;
    this.cl = R.CLASSES[this.cls];
    this.kit = this.cl.kit.map((id) => R.SKILL_DEFS[id]);
    this.skillPoints = r.skill_points;
    this.skills = r.skills || {};
    { // version 3D : conversion des anciennes comp\u00e9tences de corps \u00e0 corps, puis remboursement de ce qui n'existe plus
      const map = R.SKILL_REMAP[this.cls] || {};
      for (const [from, to] of Object.entries(map)) {
        if (this.skills[from]) { this.skills[to] = Math.max(this.skills[to] | 0, this.skills[from] | 0); delete this.skills[from]; this.dirty = true; }
      }
      for (const sid of Object.keys(this.skills)) {
        if (!this.cl.kit.includes(sid)) { this.skillPoints = (this.skillPoints | 0) + (this.skills[sid] | 0); delete this.skills[sid]; this.dirty = true; }
      }
    }
    this.pveKills = r.pve_kills;
    this.bossKills = r.boss_kills;
    this.pvpKills = r.pvp_kills;
    this.pvpDeaths = r.pvp_deaths;
    this.deaths = r.deaths;
    this.dmgTotal = r.dmg_total;
    this.rating = r.rating;
    this.power = r.power;
    this.playtime = r.playtime;
    this.parries = r.parries | 0;
    this.bestCombo = r.best_combo | 0;
    this.kills = loaded.kills || {};
    this.killsPending = {};
    // --- boutique : achats du jour (sauvegard\u00e9s) ; marchand et rachat (li\u00e9s \u00e0 la connexion) ---
    this.shopData = r.shop && typeof r.shop === 'object' ? r.shop : {};
    // --- mode histoire : progression totalement s\u00e9par\u00e9e (niveau, XP, \u00e9tape, arme) ---
    const raw = r.story && typeof r.story === 'object' ? r.story : {};
    // emplacements de sauvegarde (3) : chacun a sa classe et sa progression
    if (Array.isArray(raw.slots)) {
      this.slots = [0, 1, 2].map((k) => (raw.slots[k] && typeof raw.slots[k] === 'object' && Object.keys(raw.slots[k]).length ? raw.slots[k] : null));
      this.slotCur = Math.max(0, Math.min(2, raw.cur | 0));
    } else {
      this.slots = [Object.keys(raw).length ? raw : null, null, null];   // ancienne sauvegarde : elle devient l'emplacement 1
      this.slotCur = 0;
    }
    let so = this.slots[this.slotCur] || {};
    const bk = SaveFile.read(r.account_id, this.slotCur);   // copie de s\u00e9curit\u00e9 : utilis\u00e9e si elle est plus avanc\u00e9e que la base de donn\u00e9es
    if (bk && (!so.cls || SaveFile.newer(bk, so))) { so = bk; console.log(`Progression de l'histoire du compte n\u00b0${r.account_id} (emplacement ${this.slotCur + 1}) restaur\u00e9e depuis la copie de s\u00e9curit\u00e9.`); }
    this.loadStory(so);
    this.inStory = false;
    this.buyback = [];
    this.bbSeq = 0;
    // --- qu\u00eates quotidiennes (sauvegard\u00e9es) ---
    this.questData = r.quests && typeof r.quests === 'object' ? r.quests : {};
    this.questDirty = false;
    // --- touches personnalis\u00e9es (sauvegard\u00e9es) ---
    this.keybinds = r.keybinds && typeof r.keybinds === 'object' ? r.keybinds : {};
    // --- points de caract\u00e9ristiques r\u00e9partis (sauvegard\u00e9s) ---
    this.skin = Number.isInteger(r.skin) && r.skin >= 0 && r.skin <= R.SKIN_COUNT ? r.skin : 0;   // apparence (0 = tenue de la classe)
    this.skinColor = Number.isInteger(r.skincolor) && r.skincolor >= 0 && r.skincolor <= R.SKIN_COLOR_COUNT ? r.skincolor : 0;
    this.element = typeof r.element === 'string' && Object.hasOwn(R.ELEMENTS, r.element) ? r.element : '';
    this.elRanks = {};
    try {
      const er = typeof r.elranks === 'string' ? JSON.parse(r.elranks) : (r.elranks || {});
      for (const id of R.ELEMENT_IDS) { const n = Math.floor(Number(er[id])); if (n > 0) this.elRanks[id] = Math.min(n, R.ELEMENT_MAX_RANK); }
    } catch { /* donn\u00e9es ab\u00eem\u00e9es : on repart de z\u00e9ro */ }
    if (this.element && !this.elRanks[this.element]) this.elRanks[this.element] = 1;   // anciens comptes : l'\u00e9l\u00e9ment choisi passe au rang 1
    this.alloc = {};
    if (r.alloc && typeof r.alloc === 'object') {
      for (const k of R.STAT_IDS) { const n = Math.floor(Number(r.alloc[k])); if (n > 0) this.alloc[k] = Math.min(n, 100000); }
    }
    // --- arme du joueur (v1.73) : une seule arme, dont on am\u00e9liore les composants \u00e0 l'\u00e9tabli ---
    this.wpn = { ty: '', mods: {} };
    if (r.wpn && typeof r.wpn === 'object') {
      if (typeof r.wpn.ty === 'string' && Object.hasOwn(R.WEAPONS, r.wpn.ty) && r.wpn.ty !== 'none') this.wpn.ty = r.wpn.ty;
      const mm = r.wpn.mods && typeof r.wpn.mods === 'object' ? r.wpn.mods : {};
      for (const k of R.WEAPON_MOD_IDS) { const n = Math.floor(Number(mm[k])); if (n > 0) this.wpn.mods[k] = Math.min(n, R.WEAPON_MOD_MAX); }
    }
    this.ammo = 0; this.reloadT = 0; this.bloom = 0;
    this.stock = null;
    // --- objets : id -> donn\u00e9es ---
    this.items = new Map();
    this.equipped = {}; // slot -> id
    for (const it of loaded.items) {
      this.items.set(it.id, it.data);
      if (it.equipped && R.EQUIP_SLOTS.includes(it.equipped) && !this.equipped[it.equipped]) this.equipped[it.equipped] = it.id;
    }
    // --- \u00e9tat de combat (non sauvegard\u00e9) ---
    this.r = R.PLAYER_RADIUS;
    this.x = 0; this.y = 0; this.aim = 0; this.pitch = 0; // pitch : vis\u00e9e haut/bas (radians)
    this.alive = true;
    this.hp = 1; this.energy = 100; this.maxEnergy = 100;
    this.input = { mx: 0, my: 0, atk: false };
    this.atkCd = 0; this.cds = R.SLOT_UNLOCK.map(() => 0); this.potCd = 0; this.dashCd = 0;
    this.dashT = 0; this.dashDx = 0; this.dashDy = 0;
    this.invuln = 0; this.respawnT = 0;
    this.rageT = 0; this.slowT = 0; this.slowAmt = 0;
    // --- adresse : parade, combo, charge, \u00e9tourdissement ---
    this.parryT = 0; this.parryCd = 0; this.riposteT = 0;
    this.combo = 0; this.streak = 0; this.comboT = 0;
    this.charging = false; this.chargeT = 0; this.chargeHold = 0; this.chargeCd = 0;
    this.stunT = 0;
    this.warT = 0; this.warRed = 0; this.warAtk = 0; this.shield = 0; this.shieldT = 0;
    this.lastDmgT = -99;
    this.dirty = false; this.meDirty = true;
    this.lastSave = Date.now();
    this.lastChat = 0;
    this.connectedAt = Date.now();
    this.recompute();
    this.hp = this.maxHp;
  }

  /** Arme utilis\u00e9e : celle choisie \u00e0 l'\u00e9tabli si elle est d\u00e9bloqu\u00e9e, sinon l'arme de d\u00e9part de la classe. */
  weaponType() {
    const ok = (t) => t && t !== 'none' && (R.WEAPON_UNLOCK[t] || 1) <= this.level;
    if (ok(this.wpn.ty)) return this.wpn.ty;
    return ok(this.cl.starter) ? this.cl.starter : 'pistol4';
  }

  /** Anciens comptes : les armes-objets disparaissent. Celle qui \u00e9tait \u00e9quip\u00e9e devient l'arme du joueur, le reste est recycl\u00e9. */
  migrateWeapons() {
    let mat = 0, cry = 0, n = 0;
    for (const [id, it] of [...this.items.entries()]) {
      if (R.ITEM_TYPES[it.ty] && R.ITEM_TYPES[it.ty].slot === 'weapon') {
        if (this.equipped.weapon === id && !this.wpn.ty && R.WEAPONS[it.ty] && it.ty !== 'sword') this.wpn.ty = it.ty;
        const y = Items.salvageYield(it);
        mat += y.materials; cry += y.crystals; n++;
        if (this.equipped.weapon === id) delete this.equipped.weapon;
        this.removeItem(id);
      }
    }
    if (n) { this.materials += mat; this.crystals += cry; this.dirty = true; this.urgent = true; this.recompute(); this.legacyNote = `Nouvel \u00e9tabli : tes ${n} anciennes armes ont \u00e9t\u00e9 recycl\u00e9es (+${mat} mat\u00e9riaux${cry ? `, +${cry} cristaux` : ''}). Am\u00e9liore ton arme \u00e0 l'\u00e9tabli !`; }
  }

  statPointsSpent() { let n = 0; for (const k of R.STAT_IDS) n += (this.alloc[k] | 0) * R.TREE[k].cost; return n; }
  statPointsFree() { return Math.max(0, R.statPointsTotal(this.level) - this.statPointsSpent()); }

  isEquipped(id) { return Object.values(this.equipped).includes(id); }
  slotOfItem(id) { for (const [s, i] of Object.entries(this.equipped)) if (i === id) return s; return null; }
  inventoryCount() { let n = 0; for (const id of this.items.keys()) if (!this.isEquipped(id)) n++; return n; }

  /** Recalcule toutes les statistiques \u00e0 partir du niveau et de l'\u00e9quipement. */
  /** Remplit this.story \u00e0 partir des donn\u00e9es d'un emplacement (valeurs v\u00e9rifi\u00e9es). */
  loadStory(so) {
    this.story = {
      lvl: Math.max(1, so.lvl | 0 || 1), xp: Math.max(0, Number(so.xp) || 0), stage: Math.max(1, so.stage | 0 || 1),
      cls: R.STORY_CLASSES[so.cls] ? so.cls : '', wpn: R.STORY_CLASSES[so.cls] ? ((typeof so.wpn === 'string' && R.STORY_WEAPONS[so.wpn] && ((Array.isArray(so.own) && so.own.includes(so.wpn)) || so.wpn === R.STORY_CLASSES[so.cls].weapon)) ? so.wpn : R.STORY_CLASSES[so.cls].weapon) : 'dagger', clears: so.clears | 0, best: so.best | 0,
      mi: Math.max(0, Math.min(3, so.mi | 0)),   // prochaine mission de l'histoire (3 = chapitre termin\u00e9)
      pos: so.pos && Number.isFinite(Number(so.pos.x)) && Number.isFinite(Number(so.pos.y)) ? { x: Number(so.pos.x), y: Number(so.pos.y) } : null,   // derni\u00e8re position dans la ville
      qs: so.qs && so.qs.state === 'active' ? { mi: so.qs.mi | 0, state: 'active', gi: Math.max(0, so.qs.gi | 0), ...(typeof so.qs.sq === 'string' ? { sq: so.qs.sq.slice(0, 20) } : {}) } : null,
      gold: Math.max(0, Math.min(9999999, so.gold | 0)), wt: Math.max(0, Math.min(3, so.wt | 0)), mount: so.mount ? 1 : 0, mo: Array.isArray(so.mo) ? so.mo.filter((x) => x === 'wolf' || x === 'golem') : [], mk: ['kitsune', 'wolf', 'golem'].includes(so.mk) ? so.mk : '', chests: Array.isArray(so.chests) ? so.chests.filter((x) => typeof x === 'string').slice(0, 40).map((x) => x.slice(0, 8)) : [], fts: Array.isArray(so.fts) ? so.fts.filter((x) => typeof x === 'string').slice(0, 20).map((x) => x.slice(0, 8)) : [], diff: Math.max(0, Math.min(2, so.diff == null ? 1 : so.diff | 0)),
      bonusTp: Math.max(0, Math.min(60, so.bonusTp | 0)),   // points de progression gagn\u00e9s avec les qu\u00eates annexes
      sqd: Array.isArray(so.sqd) ? so.sqd.filter((x) => typeof x === 'string').slice(0, 30).map((x) => x.slice(0, 20)) : [],   // qu\u00eates annexes termin\u00e9es
      sqa: typeof so.sqa === 'string' ? so.sqa.slice(0, 20) : '',
      titles: Array.isArray(so.titles) ? so.titles.filter((x) => typeof x === 'string').slice(0, 20).map((x) => x.slice(0, 40)) : [],   // titres gagn\u00e9s (qu\u00eates annexes)
      title: typeof so.title === 'string' ? so.title.slice(0, 40) : '',
      auras: Array.isArray(so.auras) ? so.auras.filter((x) => ['leaf', 'wind', 'light'].includes(x)) : [],   // auras gagn\u00e9es
      aura: ['leaf', 'wind', 'light', ''].includes(so.aura) ? (so.aura || '') : '',   // contrat pris \u00e0 la guilde (un seul \u00e0 la fois)   // mission en cours (groupe d'ennemis atteint)
    };
    this.story.tree = ST.sanitize(so.tree, this.story.lvl, this.story.bonusTp, this.story.cls);   // arbre de SA classe (les points d'un autre arbre sont rendus)   // arbre de progression de l'histoire (rangs par n\u0153ud)
  }

  /** Ce qui est enregistr\u00e9 dans la base : les 3 emplacements. */
  storyBlob() {
    this.slots[this.slotCur] = this.story;
    return { v: 2, cur: this.slotCur, slots: this.slots };
  }

  recompute() {
    if (this.inStory) return this.recomputeStory();
    this.kit = this.cl.kit.map((id) => R.SKILL_DEFS[id]);   // retour aux ar\u00e8nes : comp\u00e9tences de la classe normale
    const b = R.baseStats(this.level);
    const cm = this.cl.mods;
    let hp = b.hp * cm.hp, atk = b.atk * cm.atk, def = b.def * cm.def, crit = b.crit + cm.crit, cdmg = b.cdmg + cm.cdmg, spd = cm.spd;
    // arbre de comp\u00e9tences : somme des effets (par rang)
    const tb = { dmgPct: 0, hpPct: 0, farDmg: 0, dmgRed: 0, regen: 0, energyRegen: 0, skillCost: 0, xp: 0, gold: 0, execute: 0, thorns: 0, lifesteal: 0, haste: 0, cdmg: 0, rof: 0 };
    for (const k of R.STAT_IDS) {
      const rk = this.alloc[k] | 0;
      if (!rk) continue;
      for (const [f, per] of Object.entries(R.TREE[k].fx)) {
        const v = rk * per;
        if (f === 'hp') hp += v; else if (f === 'atk') atk += v; else if (f === 'def') def += v; else if (f === 'crit') crit += v; else if (f === 'spd') spd += v; else if (f === 'cdmg') cdmg += v; else tb[f] += v;
      }
    }
    hp *= 1 + tb.hpPct;
    const sp = { lifesteal: tb.lifesteal, thorns: tb.thorns, execute: tb.execute, haste: tb.haste };
    let weapon = this.weaponType();
    const wsx = R.weaponStats(weapon, this.wpn.mods);
    atk += (5 + 2.4 * this.level) * 1.5 * (wsx.dmgMul);
    crit += wsx.crit;
    const vis = { w: 0, wr: 0, a: -1, h: -1, b: -1, m: -1 };
    for (const slot of R.EQUIP_SLOTS) {
      const id = this.equipped[slot];
      const it = id && this.items.get(id);
      if (!it) continue;
      const e = Items.effectiveStats(it);
      hp += e.hp || 0; atk += e.atk || 0; def += e.def || 0;
      crit += e.crit || 0; cdmg += e.cdmg || 0; spd += e.spd || 0;
      if (it.sp) sp[it.sp] += Items.specialValue(it);
      if (slot === 'weapon') continue;   // plus d'armes-objets
      if (slot === 'armor') vis.a = it.r;
      else if (slot === 'helmet') vis.h = it.r;
      else if (slot === 'boots') vis.b = it.r;
      else if (slot === 'amulet') vis.m = it.r;
    }
    vis.w = R.WEAPON_IDS.indexOf(weapon); vis.wr = R.weaponVisTier(this.wpn.mods);
    for (const k of R.SPECIAL_IDS) sp[k] = Math.min(sp[k], R.SPECIALS[k].cap);
    crit = Math.min(crit, 80);
    spd = Math.min(spd, 50);
    this.st = {
      maxHp: Math.floor(hp), atk: Math.floor(atk), def: Math.floor(def),
      crit: Math.round(crit * 10) / 10, cdmg: Math.round(cdmg * 10) / 10, spd: Math.round(spd * 10) / 10,
      sp, weapon, rof: Math.round(tb.rof * 10) / 10,
    };
    this.wst = wsx;
    if (this.ammo > wsx.mag || this.ammo === 0 && this.reloadT <= 0) this.ammo = wsx.mag;
    this.maxHp = this.st.maxHp;
    // passifs : ceux de la classe + ceux de l'arbre (lus par world.js)
    const cp = this.cl.passive;
    this.pas = {
      ...cp,
      dmgTaken: (cp.dmgTaken || 1) * (1 - Math.min(tb.dmgRed, 0.5)),
      xp: (cp.xp || 1) + tb.xp, gold: (cp.gold || 1) + tb.gold,
      energyRegen: (cp.energyRegen || 1) * (1 + tb.energyRegen),
      skillCost: (cp.skillCost || 1) * (1 - Math.min(tb.skillCost, 0.5)),
      farDmg: (cp.farDmg || 1) + tb.farDmg, farDist: cp.farDist || 320,
      dmgPct: tb.dmgPct, regen: tb.regen,
    };
    this.def = this.st.def;
    this.vis = [vis.w, vis.wr, vis.a, vis.h, vis.b, vis.m];
    this.power = Math.floor(
      this.st.atk * 3 + this.st.def * 2.5 + this.st.maxHp * 0.25 +
      (this.st.crit / 100) * this.st.atk * 3 + ((this.st.cdmg - 150) / 100) * this.st.atk + this.st.spd * 8,
    );
    if (this.hp > this.maxHp) this.hp = this.maxHp;
    this.meDirty = true;
    this.dirty = true;
  }

  /** Mode histoire : statistiques tir\u00e9es du NIVEAU D'HISTOIRE seulement (ni \u00e9quipement, ni arbre, ni arme \u00e0 feu).
   *  La classe, les comp\u00e9tences et l'\u00e9l\u00e9ment du joueur restent les siens. */
  /** Comp\u00e9tences du mode histoire de la classe choisie (7, d\u00e9bloqu\u00e9es par le niveau d'histoire). */
  storyKit() { return R.STORY_SKILLS[this.story.cls] || R.STORY_SKILLS.tank; }
  /** Rangs des comp\u00e9tences d'histoire { id: rang } (0 = pas encore d\u00e9bloqu\u00e9e). */
  storyRanks() {
    const out = {};
    this.storyKit().forEach((sk, i) => { const r = R.storySkillRank(this.story.lvl, i); if (r > 0) out[sk.id] = r; });
    return out;
  }

  recomputeStory() {
    this.kit = this.storyKit();
    const L = this.story.lvl;
    const b = R.baseStats(L);
    const sc = R.STORY_CLASSES[this.story.cls];
    const cm = sc ? sc.mods : this.cl.mods;
    const tb = ST.bonuses(this.story.tree || {});     // bonus de l'arbre de progression de l'histoire
    const atk = (b.atk * cm.atk + (5 + 2.4 * L) * 1.5 + tb.atk);
    this.st = {
      maxHp: Math.floor((b.hp * cm.hp * 1.5 + tb.hp) * (1 + tb.hpPct)), atk: Math.floor(atk), def: Math.floor(b.def * cm.def + tb.def),
      crit: Math.min(80, b.crit + cm.crit + 5 + tb.crit), cdmg: b.cdmg + cm.cdmg + tb.cdmg, spd: Math.min(50, cm.spd + tb.spd),
      sp: { lifesteal: tb.lifesteal, thorns: tb.thorns, execute: tb.execute, haste: Math.min(60, tb.haste) }, weapon: 'none', rof: 0,
    };
    this.wst = R.weaponStats('none', {});
    this.ammo = this.wst.mag;
    this.maxHp = this.st.maxHp;
    const cp = this.cl.passive;
    this.pas = { ...cp, dmgTaken: (cp.dmgTaken || 1) * (1 - Math.min(tb.dmgRed, 0.5)), xp: 1 + tb.xp, gold: 1, energyRegen: (cp.energyRegen || 1) * 1.4 * (1 + tb.energyRegen), skillCost: (cp.skillCost || 1) * (1 - Math.min(tb.skillCost, 0.5)), farDmg: cp.farDmg || 1, farDist: cp.farDist || 320, dmgPct: tb.dmgPct, regen: tb.regen, heal: tb.heal, range: tb.range, heavy: tb.heavy, fin: tb.fin };
    this.def = this.st.def;
    this.vis = [R.WEAPON_IDS.indexOf('none'), 0, -1, -1, -1, -1];
    if (this.hp > this.maxHp) this.hp = this.maxHp;
    this.meDirty = true;
    this.dirty = true;
  }

  /** XP du mode histoire (ne touche jamais au niveau normal). */
  gainStoryXp(amount) {
    const S = this.story;
    S.xp += amount;
    let gained = 0;
    const before = { hp: this.maxHp, atk: this.st ? this.st.atk : 0, def: this.st ? this.st.def : 0 };
    const lv0 = S.lvl;
    while (S.xp >= R.storyXpToNext(S.lvl) && gained < 200) { S.xp -= R.storyXpToNext(S.lvl); S.lvl++; gained++; }
    if (gained) {
      // nouvelles comp\u00e9tences d\u00e9bloqu\u00e9es par ce niveau
      this.storyKit().forEach((sk, i) => {
        const u = R.STORY_SLOT_UNLOCK[i];
        if (u > lv0 && u <= S.lvl) this.send({ t: 'note', m: `Nouvelle comp\u00e9tence : ${sk.name} (emplacement ${i + 1}). ${sk.desc}` });
      });
      this.recompute(); this.hp = this.maxHp; this.urgent = true;
      // fanfare de niveau : ce que le niveau t'apporte, et les points \u00e0 d\u00e9penser dans l'arbre
      this.send({ t: 'lvlup', lvl: S.lvl, n: gained, hp: this.maxHp - before.hp, atk: this.st.atk - before.atk, def: this.st.def - before.def, tp: ST.free(S.tree || {}, S.lvl, S.bonusTp) });
    }
    this.dirty = true; this.meDirty = true;
    return gained;
  }

  /** Ajoute un objet (\u00e9crit en base de donn\u00e9es imm\u00e9diatement). */
  addItem(data) {
    const id = DB.insertItem(this.id, data, null);
    this.items.set(id, data);
    return id;
  }
  removeItem(id) {
    DB.deleteItem(this.id, id);
    this.items.delete(id);
  }
  clientItem(id) { return Items.toClient(id, this.items.get(id), this.slotOfItem(id)); }
  clientItems() { return [...this.items.keys()].map((id) => this.clientItem(id)); }

  /** Profil envoy\u00e9 au client (jamais modifiable par le client). */
  me() {
    return {
      sy: { lvl: this.story.lvl, stage: this.story.stage, wpn: this.story.wpn, cls: this.story.cls },
      ssk: this.inStory ? { k: this.storyKit().map((sk) => sk.id), n: this.storyKit().map((sk) => sk.name), d: this.storyKit().map((sk) => sk.desc), c: this.storyKit().map((sk) => sk.cd), e: this.storyKit().map((sk) => sk.cost), u: R.STORY_SLOT_UNLOCK, r: this.storyRanks() } : undefined,
      id: this.id, name: this.name, level: this.level, xp: Math.floor(this.xp), xpn: R.xpToNext(this.level),
      gold: this.gold, crystals: this.crystals, materials: this.materials, stones: this.stones, relics: this.relics,
      potions: this.potions, adren: this.adren, plates: this.plates, rations: this.rations, drinks: this.drinks, sp: this.skillPoints, skills: this.skills,
      ap: this.statPointsFree(), alloc: this.alloc, sk: this.skin, sc: this.skinColor, sm: this.smHash || '', el: this.element, elr: this.elRanks, elu: Object.fromEntries(R.ELEMENT_IDS.map((id) => [id, (this.elRanks[id] || 0) >= R.ELEMENT_MAX_RANK ? null : R.elementUpCost(this.elRanks[id] || 0)])), elp: this.element ? R.elementPrice(this.level) : 0, respec: R.respecPrice(this.level),
      st: this.st, power: this.power,
      wp: { ty: this.weaponType(), melee: R.WEAPONS[this.weaponType()].kind === 'melee', mods: this.wpn.mods, am: this.ammo, mag: this.wst.mag, rl: this.reloadT > 0 ? Math.round(this.reloadT * 10) / 10 : 0, rlt: Math.round(this.wst.reload * 10) / 10, cap: R.weaponModCap(this.level), cost: Object.fromEntries(R.WEAPON_MOD_IDS.map((k) => [k, (this.wpn.mods[k] | 0) >= R.WEAPON_MOD_MAX ? null : R.weaponModCost(this.wpn.mods[k] | 0, this.level)])), st: { interval: Math.round(this.wst.interval * 100) / 100, mag: this.wst.mag, reload: Math.round(this.wst.reload * 10) / 10, bloom: Math.round(this.wst.bloomPerShot * 1000) / 1000, range: Math.round(R.WEAPONS[this.weaponType()].range * this.wst.rangeMul), dmg: Math.round(this.wst.dmgMul * 100), crit: this.wst.crit }, base: { interval: R.WEAPONS[this.weaponType()].interval, mag: this.wst.magBase, reload: Math.round(this.wst.reloadBase * 10) / 10, bloom: Math.round((0.010 + 0.02 * Math.min(1, R.WEAPONS[this.weaponType()].mult)) * 1000) / 1000, range: R.WEAPONS[this.weaponType()].range, dmg: 100, crit: 0 } },
      stats: {
        pve: this.pveKills, boss: this.bossKills, pvp: this.pvpKills, pvpd: this.pvpDeaths, deaths: this.deaths,
        dmg: Math.floor(this.dmgTotal), parry: this.parries, combo: this.bestCombo, rating: this.rating, time: Math.floor(this.playtime), kills: this.mergedKills(),
      },
      shop: {
        potion: R.potionPrice(this.level), stone: R.stonePrice(this.level), mat10: R.materialsPrice10(this.level),
      },
      cls: this.cls, clsFree: this.classChanges === 0, clsCost: R.classChangeCost(this.level),
      qa: Quests.claimable(this),
      invCap: C.INVENTORY_SIZE,
    };
  }
  mergedKills() {
    const out = { ...this.kills };
    for (const [k, n] of Object.entries(this.killsPending)) out[k] = (out[k] || 0) + n;
    return out;
  }
  addKill(mtype) {
    this.killsPending[mtype] = (this.killsPending[mtype] || 0) + 1;
  }

  /** Gagne de l'exp\u00e9rience ; renvoie le nombre de niveaux gagn\u00e9s. */
  gainXp(amount) {
    this.xp += amount;
    const oldLevel = this.level;
    let gained = 0;
    while (this.xp >= R.xpToNext(this.level) && gained < 500) {
      this.xp -= R.xpToNext(this.level);
      this.level++;
      this.skillPoints++;
      gained++;
    }
    if (gained) {
      this.recompute();
      this.hp = this.maxHp;
      this.urgent = true; // un niveau gagn\u00e9 est enregistr\u00e9 tout de suite
      try {
        const list = R.unlocksBetween(this.kit, oldLevel, this.level);
        if (list.length) this.send({ t: 'unlock', l: list.slice(0, 14), more: Math.max(0, list.length - 14) });
      } catch (e) { console.error(e); }
    }
    this.meDirty = true;
    this.dirty = true;
    return gained;
  }

  save() {
    DB.savePlayerRow(this);
    if (this.story && this.story.cls) SaveFile.write(this.id, this.story, this.slotCur);
    if (this.inStory) this.send({ t: 'saved' });
    this.dirty = false;
    this.urgent = false;
    this.lastSave = Date.now();
  }
}

Io.exports = { Player };

})();});var bn=$((rp,qo)=>{"use strict";x();y();var lr=Je(),Do=Me();lr.db.exec(`CREATE TABLE IF NOT EXISTS friends (
  player_id INTEGER NOT NULL, friend_id INTEGER NOT NULL, PRIMARY KEY (player_id, friend_id)
)`);var Hd=lr.db.prepare("INSERT OR IGNORE INTO friends (player_id, friend_id) VALUES (?, ?)"),Kd=lr.db.prepare("DELETE FROM friends WHERE player_id = ? AND friend_id = ?"),Bo=lr.db.prepare("SELECT f.friend_id AS id, p.name AS name, p.level AS level FROM friends f JOIN players p ON p.account_id = f.friend_id WHERE f.player_id = ?"),zd=lr.db.prepare("SELECT account_id AS id, name FROM players WHERE name = ? COLLATE NOCASE"),gn=4,Yd=1500,Kr=new Map,ft=new Map,Gd=1,Wd=new Set(["soc_list","soc_invite","soc_accept","soc_decline","soc_leave","soc_kick","soc_friend","soc_unfriend","soc_whisper","soc_pchat"]),Y=(r,e)=>r.send({t:"note",m:e}),zr=(r,e)=>r.send({t:"chat",n:"",m:e,sys:1}),Hr=(r,e)=>String(r||"").replace(/[\u0000-\u001f\u007f<>]/g,"").trim().slice(0,e);function Ze(r){return r.partyId&&Kr.get(r.partyId)||null}function or(r,e){let t=new Map(e().map(s=>[s.id,s]));return[...r.members].map(s=>t.get(s)).filter(Boolean)}function xn(r,e){let t=Ze(r);if(r.partyId=0,!!t){if(t.members.delete(r.id),!t.members.size){Kr.delete(t.id);return}if(t.leader===r.id&&(t.leader=[...t.members][0]),e){let s=or(t,e);for(let n of s)zr(n,`${r.name} a quitt\xE9 le groupe.`);s.length===1&&(s[0].partyId=0,Kr.delete(t.id),zr(s[0],"Le groupe est dissous."))}}}function Uo(r,e,t,s){let n=Ze(r);return n?or(n,s).filter(i=>i.id!==r.id&&i.alive&&i.world===r.world&&Math.hypot(i.x-e,i.y-t)<=Yd):[]}function Po(r,e){let t=Ze(r),s=ft.get(r.id),n=new Map(e().map(i=>[i.id,i]));return{t:"soc",who:[...n.values()].filter(i=>i.id!==r.id).map(i=>({id:i.id,name:i.name,level:i.level,mode:i.world?i.world.mode:""})),party:t?{leader:t.leader,members:or(t,e).map(i=>({id:i.id,name:i.name,level:i.level,hp:Math.round(i.hp),mhp:Math.round(i.maxHp)}))}:null,friends:Bo.all(r.id).map(i=>({id:i.id,name:i.name,level:i.level,online:n.has(i.id)?1:0})),invite:s&&Date.now()-s.t<6e4?{from:s.name}:null}}function yn(r,e){let t=Hr(r,24).toLowerCase();return t&&e().find(s=>s.name.toLowerCase()===t)||null}function Vd(r,e,t){switch(e.t){case"soc_list":return r.send(Po(r,t));case"soc_invite":{let s=yn(e.name,t);if(!s)return Y(r,"Joueur introuvable (il doit \xEAtre en ligne).");if(s.id===r.id)return Y(r,"Tu ne peux pas t'inviter toi-m\xEAme.");if(s.partyId&&s.partyId===r.partyId)return Y(r,`${s.name} est d\xE9j\xE0 dans ton groupe.`);if(s.partyId)return Y(r,`${s.name} est d\xE9j\xE0 dans un autre groupe.`);let n=Ze(r);return n&&n.leader!==r.id?Y(r,"Seul le chef du groupe peut inviter."):n&&n.members.size>=gn?Y(r,`Groupe complet (${gn} joueurs max).`):(ft.set(s.id,{from:r.id,name:r.name,t:Date.now()}),Y(r,`Invitation envoy\xE9e \xE0 ${s.name}.`),s.send({t:"soc_inv",from:r.name}),zr(s,`${r.name} t'invite dans son groupe : tape /oui pour accepter ou /non pour refuser.`))}case"soc_accept":{let s=ft.get(r.id);if(!s||Date.now()-s.t>6e4)return ft.delete(r.id),Y(r,"Aucune invitation en attente.");ft.delete(r.id);let n=t().find(a=>a.id===s.from);if(!n)return Y(r,"Le joueur qui t'a invit\xE9 est parti.");if(r.partyId)return Y(r,"Quitte d'abord ton groupe.");let i=Ze(n);if(i||(i={id:Gd++,leader:n.id,members:new Set([n.id])},Kr.set(i.id,i),n.partyId=i.id),i.members.size>=gn)return Y(r,"Ce groupe est complet.");i.members.add(r.id),r.partyId=i.id;for(let a of or(i,t))zr(a,`${r.name} a rejoint le groupe ! L'XP des monstres est partag\xE9e.`);return}case"soc_decline":{let s=ft.get(r.id);if(ft.delete(r.id),s){let n=t().find(i=>i.id===s.from);n&&Y(n,`${r.name} a refus\xE9 ton invitation.`)}return Y(r,"Invitation refus\xE9e.")}case"soc_leave":return Ze(r)?(xn(r,t),Y(r,"Tu as quitt\xE9 le groupe.")):Y(r,"Tu n'es dans aucun groupe.");case"soc_kick":{let s=Ze(r);if(!s||s.leader!==r.id)return Y(r,"Seul le chef peut exclure.");let n=t().find(i=>i.id===Number(e.id));return!n||n.partyId!==r.partyId||n.id===r.id?void 0:(xn(n,t),Y(n,"Tu as \xE9t\xE9 exclu du groupe."),Y(r,`${n.name} a \xE9t\xE9 exclu.`))}case"soc_friend":{let s=yn(e.name,t);if(!s){let n=zd.get(Hr(e.name,24));n&&(s=n)}return s?s.id===r.id?Y(r,"C'est toi !"):Bo.all(r.id).length>=50?Y(r,"Liste d'amis pleine (50)."):(Hd.run(r.id,s.id),Y(r,`${s.name} est maintenant dans tes amis.`)):Y(r,"Joueur introuvable.")}case"soc_unfriend":return Kd.run(r.id,Number(e.id)||0),r.send(Po(r,t));case"soc_whisper":{let s=Hr(e.m,120);if(!s)return;let n=Date.now();if(n-(r.lastChat||0)<700)return;r.lastChat=n;let i=yn(e.name,t);return i?(i.send({t:"chat",n:r.name,m:s,w:1}),r.send({t:"chat",n:"\xE0 "+i.name,m:s,w:1})):Y(r,"Joueur introuvable (il doit \xEAtre en ligne).")}case"soc_pchat":{let s=Ze(r),n=Hr(e.m,120);if(!s)return Y(r,"Tu n'es dans aucun groupe.");if(!n)return;let i=Date.now();if(i-(r.lastChat||0)<700)return;r.lastChat=i;for(let a of or(s,t))a.send({t:"chat",n:r.name,m:n,party:1});return}default:return}}function Xd(r,e,t,s){return 1+Math.min(3,Uo(r,e,t,s).length)*.1}function Jd(r,e,t,s){let n=new Set(r.map(i=>i.id));for(let i of r)for(let a of Uo(i,e.x,e.y,s)){if(n.has(a.id))continue;n.add(a.id);let o=Do.monsterRewards(e.level,e.d,e.champion),l=Math.max(1,Math.floor(o.xp*.5*Do.levelFactor(e.level-a.level)*(a.pas.xp||1))),c=a.gainXp(l);a.send({t:"note",m:`+${l} XP (groupe)`}),c&&t.emit({e:"lvl",x:a.x,y:a.y,id:a.id}),a.meDirty=!0,a.dirty=!0}}qo.exports={ACTIONS:Wd,handle:Vd,leave:xn,xpBonus:Xd,shareXp:Jd}});var Mn=$((ip,Ho)=>{"use strict";x();y();var Qd=we(),Zd=Je(),{sync:eh}=Bt(),th=new Set(["trade_req","trade_accept","trade_decline","trade_add","trade_remove","trade_gold","trade_ok","trade_cancel"]),jo=12,wn=new Map,jt=new Map,rh=1,ge=(r,e)=>r.send({t:"note",m:e});function Fo(r){return r.tradeId&&wn.get(r.tradeId)||null}var $o=(r,e)=>r.a===e.id?"a":"b";function sh(r,e,t){let s=$o(r,e),n=s==="a"?"b":"a",i=t.get(r[n]),a=t.get(r[s]),o=(l,c)=>({items:[...r.offer[l].items].filter(u=>c&&c.items.has(u)).map(u=>c.clientItem(u)),gold:r.offer[l].gold,ok:r.ok[l]?1:0});return{t:"trade",with:i?i.name:"?",mine:o(s,a),theirs:o(n,i)}}function Yr(r,e){for(let t of[r.a,r.b]){let s=e.get(t);s&&s.send(sh(r,s,e))}}function cr(r,e,t){wn.delete(r.id);for(let s of[r.a,r.b]){let n=e.get(s);n&&(n.tradeId=0,n.send({t:"trade",closed:1}),t&&ge(n,t))}}function nh(r,e){jt.delete(r.id);let t=Fo(r);t&&cr(t,new Map(e().map(s=>[s.id,s])),`\xC9change annul\xE9 (${r.name} est parti).`)}function ih(r,e){let t=String(r||"").replace(/[\u0000-\u001f\u007f<>]/g,"").trim().toLowerCase();return t&&e.find(s=>s.name.toLowerCase()===t)||null}function ah(r,e){let t=e.get(r.a),s=e.get(r.b);if(!t||!s)return cr(r,e,"\xC9change annul\xE9.");let n=r.offer.a,i=r.offer.b,a=(l,c,u,d)=>{for(let f of c.items)if(!l.items.has(f)||l.isEquipped(f))return"Un objet propos\xE9 n'est plus disponible (ou est \xE9quip\xE9).";return c.gold>l.gold?`${l.name} n'a pas assez de cr\xE9dits.`:l.inventoryCount()-c.items.size+d.items.size>Qd.INVENTORY_SIZE?`Le sac de ${l.name} serait plein.`:null},o=a(t,n,s,i)||a(s,i,t,n);if(o){r.ok.a=r.ok.b=!1,Yr(r,e);for(let l of[t,s])ge(l,o);return}Zd.tx(()=>{let l=[...n.items].map(u=>t.items.get(u)),c=[...i.items].map(u=>s.items.get(u));for(let u of n.items)t.removeItem(u);for(let u of i.items)s.removeItem(u);for(let u of l)s.addItem(u);for(let u of c)t.addItem(u);t.gold+=i.gold-n.gold,s.gold+=n.gold-i.gold}),console.log(`[ECHANGE] ${t.name} (${n.items.size} obj, ${n.gold} cr) <-> ${s.name} (${i.items.size} obj, ${i.gold} cr)`),t.meDirty=s.meDirty=!0,t.dirty=s.dirty=!0,cr(r,e,null);for(let l of[t,s]){try{eh(l)}catch(c){console.error(c)}ge(l,"\xC9change termin\xE9 !")}}function oh(r,e,t){let s=t(),n=new Map(s.map(l=>[l.id,l])),i=Fo(r);switch(e.t){case"trade_req":{if(i)return ge(r,"Tu es d\xE9j\xE0 en \xE9change.");if(!r.alive)return ge(r,"Impossible maintenant.");let l=ih(e.name,s);return!l||l.id===r.id?ge(r,"Joueur introuvable (il doit \xEAtre en ligne)."):l.tradeId?ge(r,`${l.name} est d\xE9j\xE0 en \xE9change.`):(jt.set(l.id,{from:r.id,name:r.name,t:Date.now()}),ge(r,`Demande d'\xE9change envoy\xE9e \xE0 ${l.name}.`),l.send({t:"chat",n:"",m:`${r.name} te propose un \xE9change : tape /echange-oui pour accepter ou /echange-non pour refuser.`,sys:1}),l.send({t:"trade_inv",from:r.name}))}case"trade_decline":{let l=jt.get(r.id);if(jt.delete(r.id),l){let c=n.get(l.from);c&&ge(c,`${r.name} a refus\xE9 l'\xE9change.`)}return}case"trade_accept":{let l=jt.get(r.id);if(jt.delete(r.id),!l||Date.now()-l.t>6e4)return ge(r,"Aucune demande d'\xE9change en attente.");let c=n.get(l.from);if(!c||i||c.tradeId)return ge(r,"\xC9change impossible (le joueur est parti ou occup\xE9).");let u={id:rh++,a:c.id,b:r.id,offer:{a:{items:new Set,gold:0},b:{items:new Set,gold:0}},ok:{a:!1,b:!1},t:Date.now()};return wn.set(u.id,u),c.tradeId=r.tradeId=u.id,Yr(u,n)}default:break}if(!i)return;if(Date.now()-i.t>600*1e3)return cr(i,n,"\xC9change expir\xE9.");let a=$o(i,r),o=i.offer[a];switch(e.t){case"trade_cancel":return cr(i,n,`\xC9change annul\xE9 par ${r.name}.`);case"trade_add":{let l=Math.floor(Number(e.iid));if(!r.items.has(l)||r.isEquipped(l))return ge(r,"Objet indisponible (d\xE9s\xE9quipe-le d'abord).");if(o.items.size>=jo&&!o.items.has(l))return ge(r,`${jo} objets maximum.`);o.items.add(l);break}case"trade_remove":o.items.delete(Math.floor(Number(e.iid)));break;case"trade_gold":o.gold=Math.max(0,Math.min(r.gold,Math.floor(Number(e.gold))||0));break;case"trade_ok":return i.ok[a]=!0,i.ok.a&&i.ok.b?ah(i,n):Yr(i,n);default:return}return i.ok.a=i.ok.b=!1,Yr(i,n)}Ho.exports={ACTIONS:th,handle:oh,cancelFor:nh}});var zo=$((lp,Ko)=>{"use strict";x();y();var Gr={r0:650,r1:1250,h:150},Wr=[],En=[];for(let r=0;r<4;r++){let e=r*Math.PI/2;Wr.push({x0:Math.cos(e)*380,y0:Math.sin(e)*380,x1:Math.cos(e)*650,y1:Math.sin(e)*650,w:240,h0:0,h1:150});let t=e+Math.PI/4;En.push({x:Math.cos(t)*1750,y:Math.sin(t)*1750,r:230,h:300}),Wr.push({x0:Math.cos(t)*1250,y0:Math.sin(t)*1250,x1:Math.cos(t)*1520,y1:Math.sin(t)*1520,w:200,h0:150,h1:300})}function lh(r,e,t){let s=r.x1-r.x0,n=r.y1-r.y0,i=s*s+n*n,a=e-r.x0,o=t-r.y0,l=(a*s+o*n)/i;if(l<0||l>1)return 0;let c=Math.sqrt(i);return Math.abs(a*n-o*s)/c>r.w/2?0:r.h0+(r.h1-r.h0)*l}function ch(r,e){let t=0,s=Math.sqrt(r*r+e*e);s>=Gr.r0&&s<=Gr.r1&&(t=Gr.h);for(let n of En){let i=r-n.x,a=e-n.y;i*i+a*a<=n.r*n.r&&n.h>t&&(t=n.h)}for(let n of Wr){let i=lh(n,r,e);i>t&&(t=i)}return t}Ko.exports={STEP:40,H1:150,H2:300,RING:Gr,RAMPS:Wr,TOWERS:En,heightAt:ch}});var Wo=$((dp,Go)=>{"use strict";x();y();var Yo=we();function uh(r){let e=r>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function dh(r){let e=[],t=(s,n,i,a,o)=>e.push({x:Math.round(s),y:Math.round(n),r:i,h:a,k:o});if(r==="pvp"){let s=Yo.ARENA_RADIUS;for(let n=0;n<24;n++){let i=Math.PI*2*(n+.5)/24;t(Math.cos(i)*(s-140),Math.sin(i)*(s-140),62,700,"pillar")}for(let n=0;n<8;n++){let i=Math.PI*2*(n+.5)/8+Math.PI*2/48;t(Math.cos(i)*(s-230),Math.sin(i)*(s-230),42,260,"statue")}for(let n=0;n<8;n++){let i=Math.PI*2*(n+.5)/8;t(Math.cos(i)*s*.62,Math.sin(i)*s*.62,26,110,"brazier")}for(let n=0;n<4;n++){let i=n*Math.PI/2+Math.PI/4;t(Math.cos(i)*1750,Math.sin(i)*1750,34,410,"tbrazier")}}else{let s=Yo.PVE_RADIUS,n=uh(4242),i=[["tree",70,24,650,130],["rock",25,45,110,220],["crate",34,36,110,14],["wreck",8,88,230,30]],a=s/3600*(s/3600);for(let[o,l,c,u,d]of i){let f=Math.round(l*a),h=0,m=0;for(;h<f&&m++<12e3;){let g=n()*Math.PI*2,b=Math.sqrt(n())*(s-260);if(b<700)continue;let E=Math.cos(g)*b,R=Math.sin(g)*b,I=o==="tree"?c+n()*6:o==="crate"?c+n()*d:c+n()*d*.4;e.some(q=>Math.hypot(q.x-E,q.y-R)<q.r+I+150)||(t(E,R,Math.round(I),o==="rock"?Math.round(I*2.2):u,o),h++)}}}return e}Go.exports={build:dh}});var An=$((mp,Jo)=>{"use strict";x();y();var __penv=w.env;(()=>{'use strict';
// ============================================================
//  LE MONDE : simulation autoritaire de l'ar\u00e8ne.
//  Le serveur d\u00e9cide de tout (d\u00e9placements, d\u00e9g\u00e2ts, butin).
//  Les clients envoient seulement leurs touches.
// ============================================================
const R = Me();
const Social = bn();
const Trade = Mn();
const C = we();
const Terrain = zo();
const Obstacles = Wo();
const Items = Qe();
const Quests = ar();

const TAU = Math.PI * 2;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const rnd = (a, b) => a + Math.random() * (b - a);
const hyp = Math.hypot;
const WEAPON_IDX = R.WEAPON_IDS;
const MONSTER_KEYS = Object.keys(R.MONSTERS);

function angDiff(a, b) {
  let d = a - b;
  while (d > Math.PI) d -= TAU;
  while (d < -Math.PI) d += TAU;
  return d;
}

/** Distance d'un point (px,py) au segment [(ax,ay),(bx,by)]. */
function distToSegment(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
  const t = l2 > 0 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2)) : 0;
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

class World {
  constructor(mode = 'pve') {
    this.mode = mode === 'pvp' ? 'pvp' : 'pve';   // pve : ar\u00e8ne des monstres \u00b7 pvp : ar\u00e8ne des joueurs
    this.R = this.mode === 'pvp' ? C.ARENA_RADIUS : C.PVE_RADIUS;   // la plaine des monstres est bien plus grande
    this.obs = Obstacles.build(this.mode);         // colonnes, arbres, rochers\u2026 (bloquent joueurs et tirs)
    this.hasTerrain = this.mode === 'pvp';         // \u00e9tages et rampes seulement en PvP
    this.players = new Map();   // id compte -> Player
    this.monsters = new Map();  // id -> monstre
    this.projectiles = [];
    this.zones = [];            // impacts diff\u00e9r\u00e9s (m\u00e9t\u00e9ores des joueurs)
    this.events = [];           // effets visuels de ce tick
    this.nextId = 1;
    this.time = 0;
    this.tickNo = 0;
    this.boss = null;
    this.bossT = C.BOSS_FIRST_DELAY;
    this.bossRotation = 0;
    this.zoneBossAt = {};       // id du boss de zone -> temps de r\u00e9apparition
    this.spawnT = 0;
    this.spawnIdx = 0;
    this.cleanT = 0;
    this.pvpLast = new Map();   // "tueur:victime" -> temps (anti-farm)
    this.saveT = 0;
  }

  // ---------------------------------------------------------------
  //  Gestion des joueurs
  // ---------------------------------------------------------------
  addPlayer(p) {
    p.world = this;
    this.players.set(p.id, p);
    p.knownPl = new Set();
    this.respawn(p, true);
  }
  removePlayer(p) {
    try { Social.leave(p, () => [...this.players.values()]); Trade.cancelFor(p, () => [...this.players.values()]); } catch (e) { console.error(e); }
    this.players.delete(p.id);
    try { p.save(); } catch (e) { console.error('Erreur de sauvegarde', e); }
  }
  broadcast(msg) { for (const p of this.players.values()) p.send(msg); }
  system(text) { this.broadcast({ t: 'chat', n: '', m: text, sys: 1 }); }
  emit(ev) { this.events.push(ev); }

  respawn(p, first) {
    const a = rnd(0, TAU), d = rnd(30, C.SAFE_RADIUS * 0.6);
    p.x = Math.cos(a) * d; p.y = Math.sin(a) * d;
    p.alive = true;
    p.hp = first ? p.maxHp : Math.ceil(p.maxHp * 0.5);   // on revient \u00e0 moiti\u00e9 de vie apr\u00e8s une mort
    p.energy = first ? p.maxEnergy : Math.ceil(p.maxEnergy * 0.5);
    p.invuln = first ? 3 : 2;
    p.dashT = 0; p.slowT = 0; p.rageT = 0;
    this.resetSkillState(p);
    p.input.atk = false;
    p.reloadT = 0; p.ammo = p.wst.mag; p.bloom = 0; this.sendAmmo(p);
    if (!first) p.send({ t: 'respawn' });
  }

  groundAt(x, y) { return this.hasTerrain ? Terrain.heightAt(x, y) : 0; }

  /** Hauteur du joueur (saut, escalade : surcharg\u00e9 par le mode histoire). */
  vertical(p, dt) { p.h = this.groundAt(p.x, p.y); }

  // Un obstacle fixe bloque le pas, sauf si on s'en \u00e9loigne (pour ne jamais rester coinc\u00e9 dedans).
  hitsObstacle(p, x, y) {
    const pr = p.r || 18;
    for (const o of this.obs) {
      const R2 = (o.r + pr) * (o.r + pr);
      const dx = x - o.x, dy = y - o.y, d2 = dx * dx + dy * dy;
      if (d2 < R2) { const ox = p.x - o.x, oy = p.y - o.y; if (d2 < ox * ox + oy * oy) return true; }
    }
    return false;
  }

  // D\u00e9place p vers (nx, ny) : falaises et obstacles bloquent, on glisse le long du mur.
  walk(p, nx, ny) {
    const h0 = p.h || 0, ter = this.hasTerrain;
    const ok = (x, y) => (!ter || Terrain.heightAt(x, y) - h0 <= Terrain.STEP) && !this.hitsObstacle(p, x, y);
    if (ok(nx, ny)) { p.x = nx; p.y = ny; }
    else if (ok(nx, p.y)) p.x = nx;
    else if (ok(p.x, ny)) p.y = ny;
  }

  // D\u00e9placement instantan\u00e9 (translation, charge) : on avance par petits pas et on s'arr\u00eate devant un mur.
  walkLine(p, nx, ny) {
    const sx = p.x, sy = p.y, n = 12;
    for (let i = 1; i <= n; i++) {
      const bx = p.x, by = p.y;
      this.walk(p, sx + (nx - sx) * i / n, sy + (ny - sy) * i / n);
      if (p.x === bx && p.y === by) break;
    }
    if (this.mode !== 'story') p.h = this.groundAt(p.x, p.y);   // en histoire la hauteur vient du saut / des toits
  }

  inSafe(e) { return e.x * e.x + e.y * e.y < C.SAFE_RADIUS * C.SAFE_RADIUS; }

  // ---------------------------------------------------------------
  //  Entr\u00e9es des joueurs (valid\u00e9es : on ne fait jamais confiance au client)
  // ---------------------------------------------------------------
  setInput(p, m) {
    let mx = Number(m.mx), my = Number(m.my), aim = Number(m.aim);
    if (!Number.isFinite(mx)) mx = 0;
    if (!Number.isFinite(my)) my = 0;
    mx = clamp(mx, -1, 1); my = clamp(my, -1, 1);
    const l = hyp(mx, my);
    if (l > 1) { mx /= l; my /= l; }
    p.input.mx = mx; p.input.my = my;
    if (Number.isFinite(aim)) p.aim = Math.atan2(Math.sin(aim), Math.cos(aim));   // ram\u00e8ne l'angle dans [-\u03c0, \u03c0] (un clamp faussait la direction apr\u00e8s un tour complet)
    const pit = Number(m.pit);
    if (Number.isFinite(pit)) p.pitch = clamp(pit, -1.2, 1.2);
    if (p.cheats && p.cheats.aim) {          // triche admin : vis\u00e9e automatique sur la cible la plus proche
      let best = null, bd = 2200;
      for (const t of this.targetsFor(p)) {
        if (t.hp <= 0 || t.dead) continue;
        const d = hyp(t.x - p.x, t.y - p.y);
        if (d < bd) { bd = d; best = t; }
      }
      if (best) p.aim = Math.atan2(best.y - p.y, best.x - p.x);
    }
    // cible sous le viseur, vue par le client (valid\u00e9e plus tard au moment du tir)
    const tg = Number(m.tg);
    if (Number.isFinite(tg) && tg > 0 && (m.tk === 'm' || m.tk === 'p')) { p.tgId = tg; p.tgKind = m.tk; p.tgAt = Date.now(); }
    else { p.tgId = 0; p.tgKind = ''; }
    p.input.atk = m.atk === true || m.atk === 1;
    p.input.jmp = m.jmp === true || m.jmp === 1;
  }

  attOf(p) {
    const rage = (p.rageT > 0 ? p.rageAtk : 0) + (p.warT > 0 ? p.warAtk : 0);
    return { atk: p.st.atk * (1 + rage), crit: p.st.crit, cdmg: p.st.cdmg, execute: p.st.sp.execute, lifesteal: p.st.sp.lifesteal, src: p };
  }

  /** Remet \u00e0 z\u00e9ro parade / combo / charge / \u00e9tourdissement (mort, r\u00e9apparition). */
  resetSkillState(p) {
    p.parryT = 0; p.parryCd = 0; p.riposteT = 0;
    p.combo = 0; p.streak = 0; p.comboT = 0;
    p.charging = false; p.chargeT = 0; p.chargeHold = 0; p.chargeCd = 0;
    p.stunT = 0;
    p.warT = 0; p.warRed = 0; p.warAtk = 0; p.shield = 0; p.shieldT = 0; p.regenT = 0;
  }
  cancelCharge(p) { p.charging = false; p.chargeT = 0; p.chargeHold = 0; }
  /** Un joueur peut-il agir (attaquer, lancer un sort, esquiver...) ? */
  canAct(p) { return p.alive && p.stunT <= 0; }

  targetsFor(src) {
    const out = [];
    if (src.isPlayer) {
      for (const m of this.monsters.values()) if (!m.dead) out.push(m);
      if (this.mode === 'pvp') for (const q of this.players.values()) if (q !== src && q.alive) out.push(q);
    } else {
      for (const q of this.players.values()) if (q.alive) out.push(q);
    }
    return out;
  }

  inCone(ox, oy, ang, range, arc, t) {
    const dx = t.x - ox, dy = t.y - oy;
    const d = hyp(dx, dy);
    if (d > range + t.r) return false;
    if (d < t.r + 6) return true;
    const half = (arc * Math.PI) / 360 + Math.asin(Math.min(1, t.r / d));
    return Math.abs(angDiff(Math.atan2(dy, dx), ang)) <= half;
  }

  // ---------------------------------------------------------------
  //  D\u00e9g\u00e2ts
  // ---------------------------------------------------------------
  damage(src, att, tgt, mult, o = {}) {
    if (tgt.dead || tgt.hp <= 0) return 0;
    const tp = tgt.isPlayer === true;
    if (this.mode === 'story' && !o.proj && src && Math.abs((src.h || 0) - (tgt.h || 0)) > 120) return 0;   // histoire : pas de corps \u00e0 corps entre le sol et un toit
    if (tp) {
      if (!tgt.alive || this.inSafe(tgt)) return 0;
      if (!o.proj && src.isPlayer && Math.abs((src.h || 0) - (tgt.h || 0)) > 120) return 0;   // corps \u00e0 corps : pas \u00e0 travers un \u00e9tage
      if (tgt.invuln > 0) {
        if (tgt.dodgeT > 0) {
          this.emit({ e: 'dodge', x: tgt.x, y: tgt.y, id: tgt.id });
          if (this.onDodged) this.onDodged(tgt, src, o);   // mode histoire : esquive parfaite
        }
        return 0;
      }
      if (src.isPlayer && (src === tgt || this.mode !== 'pvp')) return 0;
      if (o.parry && tgt.parryT > 0 && this.tryParry(src, tgt, o)) return 0;
    }
    if (!tp && tgt.phaseInvuln > 0) return 0;     // boss qui change de phase : intouchable un court instant
    let raw = att.atk * mult * rnd(0.92, 1.08);
    // m\u00e9canique propre \u00e0 l'arme (coups de base d'un joueur)
    const wp = src.isPlayer && o.basic ? R.WEAPONS[src.st && src.st.weapon] : null;
    let critP = att.crit;
    if (wp) {
      if (wp.critBonus) critP += wp.critBonus;
      const d0 = hyp(tgt.x - src.x, tgt.y - src.y);
      if (wp.nearDist && d0 <= wp.nearDist) raw *= wp.nearMult;
      if (wp.farDist && d0 >= wp.farDist) raw *= wp.farMult;
    }
    const crit = Math.random() * 100 < critP;
    if (crit) raw *= att.cdmg / 100;
    const red = Math.max(att.atk / (att.atk + 0.7 * tgt.def), 0.08);
    let dmg = raw * red;
    if (tp && src.isPlayer) dmg *= C.PVP_DAMAGE_MULT;
    if (src.isPlayer && att.execute && tgt.hp < tgt.maxHp * 0.3) dmg *= 1 + att.execute / 100;
    // passifs de classe et effets de comp\u00e9tence
    if (tp) {
      if (tgt.pas.dmgTaken) dmg *= tgt.pas.dmgTaken;      // Guerrier : Peau de fer
      if (tgt.element === 'terre') { const es = R.elementStats('terre', tgt.elRanks.terre); dmg *= es.dmgTaken; if (es.reflect && src.isMonster && src.hp > 0) tgt._reflect = (tgt._reflect || 0) + dmg * es.reflect; }   // \u00e9l\u00e9ment Terre
      if (tgt.warT > 0) dmg *= 1 - tgt.warRed;                           // Cri de guerre
    }
    if (src.isPlayer) {
      const pa = src.pas;
      if (pa.farDmg > 1 && hyp(tgt.x - src.x, tgt.y - src.y) > pa.farDist) dmg *= pa.farDmg; // Archer : \u0152il d'aigle \u00b7 arbre : Tireur d'\u00e9lite
      if (pa.dmgPct) dmg *= 1 + pa.dmgPct;                                                  // arbre : Tir soutenu
    }
    let kind = o.k | 0;
    if (!tp && tgt.stunT > 0) { dmg *= R.PARRY.stunDmg; if (!kind) kind = 4; }
    dmg = Math.max(1, Math.floor(dmg));
    const res = this.applyDamage(src, tgt, dmg, crit, { ...o, k: kind }, att);
    if (tp && tgt._reflect) {                      // \u00e9l\u00e9ment Blind\u00e9 (rang 25+) : une part des d\u00e9g\u00e2ts revient \u00e0 l'attaquant
      const rf = Math.floor(tgt._reflect); tgt._reflect = 0;
      if (rf > 0 && src.isMonster && src.hp > 0 && !src.dead) this.applyDamage(tgt, src, rf, false, { noElem: true }, this.attOf(tgt));
    }
    if (res && src.isPlayer && src.element && !tp && !o.noElem) this.applyElement(src, tgt, res, att);
    if (res && wp && !tp) {
      if (wp.energyHit) { src.energy = Math.min(src.maxEnergy, src.energy + wp.energyHit); src.meDirty = true; }
      if (wp.finStun && o.k === 1 && tgt.hp > 0 && tgt.isMonster) this.stunMonster(tgt, wp.finStun);
    }
    return res;
  }

  // ---------------------------------------------------------------
  //  Parade, \u00e9tourdissement, combo, charge
  // ---------------------------------------------------------------
  /** Le joueur `tgt` est en garde : tente de parer un coup venant de `src`. Renvoie true si le coup est annul\u00e9. */
  tryParry(src, tgt, o) {
    const from = o.proj || src;
    // un projectile rapide peut d\u00e9j\u00e0 avoir d\u00e9pass\u00e9 la cible pendant le tick : on prend la direction d'o\u00f9 il ARRIVE
    const toward = o.proj ? o.proj.a + Math.PI : Math.atan2(from.y - tgt.y, from.x - tgt.x);
    if (Math.abs(angDiff(toward, tgt.aim)) > (R.PARRY.arc * Math.PI) / 360) return false; // coup dans le dos : pas de parade
    const P = R.PARRY;
    tgt.parryT = 0;
    tgt.parryCd = P.successCd;
    tgt.invuln = Math.max(tgt.invuln, P.grace);
    tgt.energy = Math.min(tgt.maxEnergy, tgt.energy + P.energy);
    tgt.riposteT = P.riposte;
    tgt.parries++;
    if (src && src.isMonster) Quests.progress(tgt, 'parry');
    tgt.dirty = true; tgt.meDirty = true;
    let reflected = 0;
    if (o.proj) {
      // le projectile repart vers son tireur
      reflected = 1;
      const a = src && src.x !== undefined ? Math.atan2(src.y - tgt.y, src.x - tgt.x) : o.proj.a + Math.PI;
      const pr = o.proj;
      this.spawnProjectile(tgt, this.attOf(tgt), {
        a, speed: Math.max(620, pr.speed) * 1.1, range: 820, r: pr.r, aoe: pr.aoe || 0, mult: P.reflectMult, pr: pr.pr, parry: false,
      });
    } else if (src.isMonster) {
      this.stunMonster(src, src.d.tier === 'boss' ? P.stun.boss : src.d.tier === 'elite' ? P.stun.elite : P.stun.normal);
    } else if (src.isPlayer) {
      this.stunPlayer(src, P.stun.player);
    }
    this.emit({ e: 'parry', id: tgt.id, x: tgt.x, y: tgt.y, a: toward, rf: reflected });
    return true;
  }

  stunMonster(m, dur) {
    if (m.dead) return;
    if (m.d.tier === 'boss') {
      if (m.stunImm > 0) return;
      m.stunImm = dur + R.PARRY.bossImmunity;
    }
    m.stunT = Math.max(m.stunT, dur);
    m.state = 'idle'; m.dash = null; m.zones = null; m.cur = null;
    this.emit({ e: 'stun', x: m.x, y: m.y, id: m.id, m: 1, d: dur, r: m.r });
  }

  stunPlayer(p, dur) {
    if (!p.alive) return;
    p.stunT = Math.max(p.stunT, dur);
    p.parryT = 0;
    this.cancelCharge(p);
    this.emit({ e: 'stun', x: p.x, y: p.y, id: p.id, m: 0, d: dur, r: p.r });
  }

  /** Chaque coup r\u00e9ussi (attaque normale ou charg\u00e9e) allonge la s\u00e9rie. */
  registerHit(p) {
    p.streak++;
    if (p.streak > p.bestCombo) { p.bestCombo = p.streak; p.dirty = true; }
    Quests.progress(p, 'combo', p.streak);
    p.comboT = Math.max(p.comboT, R.COMBO.grace);
  }

  /** Touche \u00ab Parade \u00bb. */
  parry(p) {
    if (p.level < R.ABILITY_UNLOCK.parry) return p.send({ t: 'note', m: `La parade se d\u00e9bloque au niveau ${R.ABILITY_UNLOCK.parry}.` });
    if (!this.canAct(p) || p.parryCd > 0 || p.dashT > 0 || p.energy < R.PARRY.cost) return;
    this.cancelCharge(p);
    p.energy -= R.PARRY.cost;
    p.parryT = R.PARRY.window * (p.pas.parryWindow || 1);
    p.parryCd = R.PARRY.cd;
    this.emit({ e: 'guard', id: p.id, x: p.x, y: p.y, a: p.aim });
  }

  /** Touche \u00ab Charge \u00bb : on = d\u00e9but de la charge, off = rel\u00e2chement (l'attaque part). */
  charge(p, on) {
    if (!on) return this.releaseCharge(p);
    if (p.level < R.ABILITY_UNLOCK.charge) return p.send({ t: 'note', m: `L'attaque charg\u00e9e se d\u00e9bloque au niveau ${R.ABILITY_UNLOCK.charge}.` });
    if (p.charging || !this.canAct(p) || p.chargeCd > 0 || p.parryT > 0 || p.dashT > 0 || this.inSafe(p)) return;
    if (p.energy < R.CHARGE.cost) return p.send({ t: 'note', m: "Pas assez d'\u00e9nergie pour charger." });
    p.charging = true; p.chargeT = 0; p.chargeHold = 0;
  }

  releaseCharge(p) {
    if (!p.charging) return;
    const K = R.CHARGE;
    const held = p.chargeT;
    this.cancelCharge(p);
    if (held < K.min || !this.canAct(p) || this.inSafe(p) || p.energy < K.cost) return;
    const frac = clamp(held / K.max, 0, 1);
    const full = frac >= 0.97;
    p.energy -= K.cost;
    p.chargeCd = K.cd;
    p.atkCd = Math.max(p.atkCd, 0.35);
    const w = R.WEAPONS[p.st.weapon];
    const att = this.attOf(p);
    if (p.riposteT > 0) { att.atk *= R.PARRY.riposteMult; p.riposteT = 0; }
    const mult = w.mult * (K.base + K.gain * frac);
    const kind = 2;
    this.emit({ e: 'atk', id: p.id, x: p.x, y: p.y, a: p.aim, w: WEAPON_IDX.indexOf(p.st.weapon), r: p.vis[1], hv: 1, fr: Math.round(frac * 100) });
    let hit = false;
    if (w.kind === 'melee') {
      const range = w.range * K.range, arc = Math.min(230, w.arc + K.arcAdd);
      for (const t of this.targetsFor(p)) {
        if (!this.inCone(p.x, p.y, p.aim, range, arc, t)) continue;
        const dealt = this.damage(p, att, t, mult, { kb: K.kb, k: kind, heavy: true });
        if (dealt) {
          hit = true;
          if (full && t.hp > 0) { if (t.isMonster) this.stunMonster(t, K.fullStun); else if (t.isPlayer) this.stunPlayer(t, K.fullStun * 0.6); }
        }
      }
    } else {
      this.spawnProjectile(p, att, {
        a: p.aim, speed: w.aoe ? w.speed * 0.9 : w.speed * 1.3, range: w.range * 1.2, r: w.r * 1.5,
        aoe: w.aoe ? w.aoe * 1.8 : 0, mult, pr: w.pr || 'bolt',
        pierce: !w.aoe, heavy: true, k: kind, parry: false,
        stun: full ? K.fullStun : 0, quest: 'charged',
      });
      hit = true;                              // (la qu\u00eate \u00ab attaque charg\u00e9e \u00bb n'avance que si le projectile touche)
    }
    if (hit && w.kind === 'melee') Quests.progress(p, 'charged');
    if (!hit) { p.streak = 0; p.combo = 0; }
    p.comboT = Math.max(p.comboT, R.COMBO.grace + 0.3);
  }

  applyDamage(src, tgt, dmg, crit, o, att) {
    const tp = tgt.isPlayer === true;
    if (tp && tgt.cheats && tgt.cheats.god) return 0;                                  // triche admin : invincible
    if (src.isPlayer && src.cheats && src.cheats.onehit && !tp) dmg = 1e9;              // triche admin : tue en un coup
    // barri\u00e8re arcanique : le bouclier absorbe d'abord
    if (tp && tgt.shield > 0) {
      const ab = Math.min(dmg, Math.ceil(tgt.shield));
      tgt.shield -= ab; dmg -= ab;
      if (tgt.shield <= 0) { tgt.shield = 0; tgt.shieldT = 0; }
      this.emit({ e: 'abs', x: tgt.x, y: tgt.y, v: ab, id: tgt.id });
      if (dmg <= 0) {
        tgt.lastDmgT = this.time;
        if (src.isPlayer) { src.dmgTotal += ab; src.dirty = true; if (o.basic || o.heavy) this.registerHit(src); }
        return ab;
      }
    }
    dmg = Math.min(dmg, Math.ceil(tgt.hp));
    tgt.hp -= dmg;
    tgt.lastDmgT = this.time;
    const ev = { e: 'd', x: tgt.x, y: tgt.y, v: dmg, c: crit ? 1 : 0, tp: tp ? 1 : 0, id: tgt.id };
    if (o.k) ev.k = o.k;
    this.emit(ev);
    if (tp) { tgt.combo = 0; tgt.streak = 0; tgt.comboT = 0; this.cancelCharge(tgt); }
    if (src.isPlayer) {
      src.dmgTotal += dmg;
      src.dirty = true;
      if (o.basic || o.heavy) this.registerHit(src);
      if (att && att.lifesteal && src.alive) src.hp = Math.min(src.maxHp, src.hp + dmg * att.lifesteal / 100);
    }
    if (!tp) {
      // m\u00e9morise les contributions pour partager la r\u00e9compense
      if (src.isPlayer) tgt.dmgBy[src.id] = (tgt.dmgBy[src.id] || 0) + dmg;
      if (!tgt.target && src.isPlayer && src.alive) tgt.target = src;
      if (o.kb && tgt.d.tier !== 'boss') {
        const dx = tgt.x - src.x, dy = tgt.y - src.y, l = hyp(dx, dy) || 1;
        tgt.kx += (dx / l) * o.kb; tgt.ky += (dy / l) * o.kb;
      }
    } else if (!o.noReflect) {
      // \u00e9pines du porteur
      const th = tgt.st.sp.thorns;
      if (th && src && src.hp > 0 && !src.dead) {
        const back = Math.max(1, Math.floor(dmg * th / 100));
        this.applyDamage(tgt, src, back, false, { noReflect: true }, null);
      }
    }
    if (tgt.hp <= 0) {
      if (tp) this.killPlayer(tgt, src);
      else this.killMonster(tgt, src);
    }
    return dmg;
  }

  // ---------------------------------------------------------------
  //  Attaques et comp\u00e9tences des joueurs
  // ---------------------------------------------------------------
  /** Munitions : envoie au joueur ses balles restantes (petit message, pas tout le profil). */
  sendAmmo(p) { p.send({ t: 'ammo', a: p.ammo, m: p.wst.mag, r: p.reloadT > 0 ? Math.round(p.reloadT * 100) / 100 : 0, rt: Math.round(p.wst.reload * 100) / 100 }); }
  startReload(p) {
    if (p.reloadT > 0 || p.ammo >= p.wst.mag || !p.alive) return;
    this.cancelCharge(p);
    p.reloadT = p.wst.reload;
    this.emit({ e: 'rld', id: p.id });
    this.sendAmmo(p);
  }

  playerAttack(p) {
    const w = R.WEAPONS[p.st.weapon];
    const ws = p.wst;
    if (p.ammo <= 0) return this.startReload(p);
    const K = R.COMBO;
    const spdBonus = p.st.spd + (p.rageT > 0 ? R.SKILL_DEFS.rage.spd : 0);
    const interval = Math.max(0.06, ws.interval / (Math.min(2.2, 1 + spdBonus / 100) * (1 + (p.st.rof || 0) / 100)));
    const step = p.combo + 1;                 // 1, 2 ou 3
    const fin = step >= K.steps;              // 3e coup = coup final
    p.atkCd = interval * (fin ? K.finishRecover : 1);
    p.comboT = p.atkCd + K.grace;
    const att = this.attOf(p);
    let kind = fin ? 1 : 0;
    if (p.riposteT > 0) { att.atk *= R.PARRY.riposteMult; p.riposteT = 0; kind = 3; }
    const streakMult = 1 + Math.min(K.streakCap, p.streak * K.streakStep);
    const mult = w.mult * streakMult * (fin ? K.finishMult : 1 + (step - 1) * K.stepBonus);
    this.emit({ e: 'atk', id: p.id, x: p.x, y: p.y, a: p.aim, w: WEAPON_IDX.indexOf(p.st.weapon), r: p.vis[1], c: step });
    if (w.kind === 'melee') {
      const range = w.range * (fin ? K.finishRange : 1), arc = Math.min(230, w.arc * (fin ? 1.25 : 1));
      let hit = false;
      for (const t of this.targetsFor(p)) {
        if (!this.inCone(p.x, p.y, p.aim, range, arc, t)) continue;
        if (this.damage(p, att, t, mult, { kb: fin ? K.kbFinish : 120, k: kind, basic: true, parry: true })) hit = true;
      }
      if (hit) { p.combo = fin ? 0 : step; if (fin) Quests.progress(p, 'finisher'); }
      else { p.combo = 0; p.streak = 0; }      // coup dans le vide : la s\u00e9rie est bris\u00e9e
    } else {
      const n = w.count || 1;
      const jit = (Math.random() - 0.5) * p.bloom;   // le recul fait d\u00e9vier le tir quand on tire en rafale
      for (let i = 0; i < n; i++) {
        this.spawnProjectile(p, att, {
          a: p.aim + jit + (n > 1 ? (i - (n - 1) / 2) * (w.spread || 0.06) : 0), speed: w.speed * (fin ? 1.15 : 1), range: w.range * ws.rangeMul, r: w.r * (fin ? 1.4 : 1),
          aoe: fin ? (w.aoe || (w.pierce ? 0 : 55)) * 1.4 : w.aoe || 0, mult,
          pr: w.pr || 'bolt', basic: true, k: kind, parry: true, pierce: !!w.pierce, quest: fin ? 'finisher' : null,
        });
      }
      p.combo = fin ? 0 : step;                // (la qu\u00eate \u00ab coup final \u00bb n'avance que si le projectile touche)
    }
    if (w.kind !== 'melee') {
      p.bloom = Math.min(ws.bloomMax, p.bloom + ws.bloomPerShot);
      p.ammo--;
      if (p.ammo <= 0) this.startReload(p); else if (p.ammo % 5 === 0 || p.ammo <= 3) this.sendAmmo(p);
    }
  }

  castSkill(p, idx, dist) {
    const sk = p.kit[idx];
    if (!sk || !this.canAct(p) || p.parryT > 0) return;
    const rank = p.skills[sk.id] | 0;
    if (!rank || p.level < R.SLOT_UNLOCK[idx]) return p.send({ t: 'note', m: 'Comp\u00e9tence non apprise.' });
    if (p.cds[idx] > 0) return;
    const pass = p.pas;
    const sm = p.cl.skillMods[sk.id] || {};
    const cost = Math.ceil(sk.cost * (pass.skillCost || 1));
    if (p.energy < cost) return p.send({ t: 'note', m: "Pas assez d'\u00e9nergie." });
    const offensive = !['heal', 'buff', 'warcry', 'barrier', 'blink'].includes(sk.kind);
    if (offensive && this.inSafe(p)) return p.send({ t: 'note', m: 'Combat interdit dans la Base.' });
    p.energy -= cost;
    this.cancelCharge(p);
    const tier = R.skillTier(rank), tb = tier - 1;          // palier d'\u00e9volution du pouvoir (1 \u00e0 5)
    const rs = 1 + 0.08 * tb;                               // port\u00e9e des zones : +8 % par palier
    p.cds[idx] = sk.cd * (sm.cd || 1) * (1 - 0.04 * tb) * (1 - p.st.sp.haste / 100);   // recharge : -4 % par palier
    Quests.progress(p, 'skill');
    const att = this.attOf(p);
    const rm = R.skillRankMult(rank) * (sm.dmg || 1);
    const a = p.aim;
    switch (sk.kind) {
      case 'cone':
        this.emit({ e: 'sk', k: sk.id, id: p.id, x: p.x, y: p.y, a, r: sk.range, arc: sk.arc, tr: tier });
        for (const t of this.targetsFor(p)) if (this.inCone(p.x, p.y, a, sk.range, sk.arc, t)) this.damage(p, att, t, sk.mult * rm, { kb: 260, parry: true });
        break;
      case 'circle':
        this.emit({ e: 'sk', k: sk.id, id: p.id, x: p.x, y: p.y, a, r: sk.radius * rs, tr: tier });
        for (const t of this.targetsFor(p)) {
          if (hyp(t.x - p.x, t.y - p.y) <= sk.radius * rs + t.r) {
            const dealt = this.damage(p, att, t, sk.mult * rm, { kb: sk.kb || 200 });
            if (dealt && t.hp > 0) {
              if (sk.slow) { t.slowT = sk.slowT; t.slowAmt = sk.slow; }
              if (sk.stun) { if (t.isMonster) this.stunMonster(t, sk.stun); else if (t.isPlayer) this.stunPlayer(t, sk.stun * 0.6); }
            }
          }
        }
        break;
      case 'proj': {
        // une ou plusieurs fl\u00e8ches / projectiles en \u00e9ventail
        const n = (sk.count || 1) + (sk.count > 1 && tier >= 4 ? 1 : 0), spread = sk.spread || 0;   // palier Ma\u00eetre : une salve de plus
        const a2 = sk.crit ? { ...att, crit: 100 } : att; // \u00ab Tir pr\u00e9cis \u00bb : critique garanti
        this.emit({ e: 'sk', k: sk.id, id: p.id, x: p.x, y: p.y, a, r: 0, tr: tier });
        for (let i = 0; i < n; i++) {
          this.spawnProjectile(p, a2, {
            a: a + (i - (n - 1) / 2) * spread, speed: sk.speed, range: sk.range, r: sk.r, aoe: sk.aoe ? sk.aoe * rs : sk.aoe, mult: sk.mult * rm, tier,
            pr: sk.pr || 'fireball', parry: true, pierce: !!sk.pierce, stun: sk.stun || 0,
          });
        }
        break;
      }
      case 'heal': {
        const pct = Math.min(0.85, (sk.pct + (rank - 1) * 0.005) * (1 + 0.05 * tb));
        p.hp = Math.min(p.maxHp, p.hp + p.maxHp * pct);
        this.emit({ e: 'heal', id: p.id, x: p.x, y: p.y, tr: tier, k: sk.id });
        break;
      }
      case 'buff':
        p.rageT = sk.dur * (1 + 0.05 * tb);
        p.rageAtk = sk.atk * (1 + 0.02 * (rank - 1));
        this.emit({ e: 'sk', k: sk.id, id: p.id, x: p.x, y: p.y, a, r: 90, tr: tier });
        break;
      case 'warcry':
        p.warT = sk.dur * (1 + 0.05 * tb);
        p.warRed = Math.min(0.6, sk.red + 0.004 * (rank - 1));
        p.warAtk = sk.atk * (1 + 0.02 * (rank - 1));
        this.emit({ e: 'sk', k: sk.id, id: p.id, x: p.x, y: p.y, a, r: 130, tr: tier });
        break;
      case 'barrier':
        p.shield = p.maxHp * Math.min(0.8, sk.pct + (rank - 1) * 0.006);
        p.shieldT = sk.dur * (1 + 0.05 * tb);
        this.emit({ e: 'sk', k: sk.id, id: p.id, x: p.x, y: p.y, a, r: 70, tr: tier });
        break;
      case 'meteor': {
        const d = clamp(Number(dist) || sk.range * 0.6, 60, sk.range);
        const tx = p.x + Math.cos(a) * d, ty = p.y + Math.sin(a) * d;
        this.zones.push({ x: tx, y: ty, r: sk.radius * rs, t: sk.delay, att, src: p, mult: sk.mult * rm, fx: sk.fx || 'meteor', tr: tier });
        this.emit({ e: 'tele', s: 'circle', x: tx, y: ty, a: 0, r: sk.radius * rs, d: sk.delay, c: sk.fx || 'meteor', tr: tier });
        break;
      }
      case 'blink': {
        // d\u00e9placement instantan\u00e9 (Translation vers la vis\u00e9e, Saut arri\u00e8re dans le dos)
        const maxD = sk.dist;
        const d = sk.back ? maxD : clamp(Number(dist) || maxD, 80, maxD);
        const dir = sk.back ? a + Math.PI : a;
        const sx = p.x, sy = p.y;
        let nx = sx + Math.cos(dir) * d, ny = sy + Math.sin(dir) * d;
        const lim = this.R - p.r - 6, dc = hyp(nx, ny);
        if (dc > lim) { nx *= lim / dc; ny *= lim / dc; }
        this.walkLine(p, nx, ny); nx = p.x; ny = p.y;
        p.invuln = Math.max(p.invuln, sk.invuln || 0);
        this.emit({ e: 'blink', id: p.id, x: sx, y: sy, x2: nx, y2: ny, k: sk.id, tr: tier });
        if (sk.blast && hyp(sx, sy) >= C.SAFE_RADIUS) {           // \u00ab Saut de recul \u00bb : explosion au point de d\u00e9part
          this.emit({ e: 'boom', x: sx, y: sy, r: sk.blast, k: 'shell' });
          for (const t of this.targetsFor(p)) {
            if (hyp(t.x - sx, t.y - sy) > sk.blast + t.r) continue;
            const dealt = this.damage(p, att, t, sk.mult * rm, { kb: 260 });
            if (dealt && sk.stun && t.hp > 0) { if (t.isMonster) this.stunMonster(t, sk.stun); else if (t.isPlayer) this.stunPlayer(t, sk.stun * 0.6); }
          }
        }
        if (sk.slow) {
          for (const t of this.targetsFor(p)) {
            if (!this.inSafe(t) && hyp(t.x - sx, t.y - sy) <= sk.slowR + t.r) { t.slowT = Math.max(t.slowT || 0, sk.slowT); t.slowAmt = sk.slow; }
          }
        }
        break;
      }
      case 'lunge': {
        // charge en ligne droite : frappe et \u00e9tourdit tout ce qui se trouve sur le trajet
        const sx = p.x, sy = p.y;
        let nx = sx + Math.cos(a) * sk.dist, ny = sy + Math.sin(a) * sk.dist;
        const lim = this.R - p.r - 6, dc = hyp(nx, ny);
        if (dc > lim) { nx *= lim / dc; ny *= lim / dc; }
        for (const t of this.targetsFor(p)) {
          if (distToSegment(t.x, t.y, sx, sy, nx, ny) > sk.width + t.r) continue;
          const dealt = this.damage(p, att, t, sk.mult * rm, { kb: 220 });
          if (dealt && t.hp > 0) { if (t.isMonster) this.stunMonster(t, sk.stun); else if (t.isPlayer) this.stunPlayer(t, sk.stun * 0.6); }
        }
        this.walkLine(p, nx, ny);
        p.invuln = Math.max(p.invuln, sk.invuln || 0);
        this.emit({ e: 'blink', id: p.id, x: sx, y: sy, x2: p.x, y2: p.y, k: sk.id });
        break;
      }
      default: break;
    }
  }

  dodge(p) {
    if (!this.canAct(p) || p.dashCd > 0 || p.dashT > 0 || p.energy < R.DODGE.cost) return;
    this.cancelCharge(p);
    p.parryT = 0;
    let dx = p.input.mx, dy = p.input.my;
    if (hyp(dx, dy) < 0.1) { dx = Math.cos(p.aim); dy = Math.sin(p.aim); }
    const l = hyp(dx, dy) || 1;
    p.dashDx = dx / l; p.dashDy = dy / l;
    p.dashT = R.DODGE.dur;
    p.invuln = Math.max(p.invuln, R.DODGE.invuln);
    p.dodgeT = R.DODGE.invuln;
    p.dashCd = R.DODGE.cd * (1 - p.st.sp.haste / 100);
    p.energy -= R.DODGE.cost;
    this.emit({ e: 'dash', id: p.id, x: p.x, y: p.y, a: Math.atan2(p.dashDy, p.dashDx) });
  }

  usePotion(p) {
    if (!p.alive || p.potCd > 0) return;
    if (p.potions <= 0) return p.send({ t: 'note', m: 'Plus de trousse de soins ! Achetez-en \u00e0 l\'intendance (touche B).' });
    if (p.hp >= p.maxHp) return;
    p.potions--;
    p.potCd = R.POTION.cd;
    p.hp = Math.min(p.maxHp, p.hp + p.maxHp * R.POTION.pct);
    p.meDirty = true; p.dirty = true;
    this.emit({ e: 'heal', id: p.id, x: p.x, y: p.y });
  }

  /** Objets consommables (adr\u00e9naline, plaque de blindage, ration, boisson) : un exemplaire, un effet, un temps de recharge propre. */
  useConsumable(p, id) {
    const c = R.CONSUMABLES[id];
    if (!c || !p.alive) return;
    if (p.level < (R.CONSUMABLE_UNLOCK[id] || 1)) return p.send({ t: 'note', m: `\u00ab ${c.name} \u00bb se d\u00e9bloque au niveau ${R.CONSUMABLE_UNLOCK[id]}.` });
    if ((p.consCd[id] || 0) > 0) return;
    if ((p[c.col] | 0) <= 0) return p.send({ t: 'note', m: `Plus de \u00ab ${c.name} \u00bb ! Ach\u00e8tes-en \u00e0 l'intendance (touche B).` });
    if (id === 'drink' && p.energy >= p.maxEnergy - 1) return;
    if (id === 'ration' && p.hp >= p.maxHp) return;
    p[c.col]--;
    p.consCd[id] = c.cd;
    if (id === 'adren') { p.rageT = c.dur; p.rageAtk = c.atk; this.emit({ e: 'sk', k: 'rage', id: p.id, x: p.x, y: p.y, a: p.aim, r: 90 }); }
    else if (id === 'plate') { p.shield = p.maxHp * c.pct; p.shieldT = c.dur; this.emit({ e: 'sk', k: 'barrier', id: p.id, x: p.x, y: p.y, a: p.aim, r: 70 }); }
    else if (id === 'ration') { p.regenT = c.dur; p.regenPct = c.regen; this.emit({ e: 'heal', id: p.id, x: p.x, y: p.y }); }
    else if (id === 'drink') { p.energy = p.maxEnergy; this.emit({ e: 'heal', id: p.id, x: p.x, y: p.y }); }
    p.meDirty = true; p.dirty = true;
  }

  // ---------------------------------------------------------------
  //  Projectiles
  // ---------------------------------------------------------------
  spawnProjectile(src, att, o) {
    // Syst\u00e8me de vis\u00e9e : le tir part exactement l\u00e0 o\u00f9 pointe le viseur ; s'il y a une cible dans l'axe (petite tol\u00e9rance),
    // le tir est l\u00e9g\u00e8rement guid\u00e9 vers elle : on corrige l'angle, on anticipe son mouvement et on vise le torse (haut/bas).
    const isP = src.isPlayer === true;
    const pitchTilt = isP ? Math.tan(clamp(src.pitch || 0, -1.2, 1.2)) : 0;
    let tilt = pitchTilt;
    if (isP && o.assist !== false) {
      const base = o.a - src.aim;                          // \u00e9ventail (plusieurs balles) : on le garde
      let best = null, bs = Infinity;
      // 1) la cible que le client dit avoir sous le viseur : on la valide (vivante, \u00e0 port\u00e9e, pas trop de travers, info r\u00e9cente)
      if (src.tgId && Date.now() - (src.tgAt || 0) < 400) {
        const t = src.tgKind === 'm' ? this.monsters.get(src.tgId) : (this.mode === 'pvp' ? this.players.get(src.tgId) : null);
        if (t && t !== src && !t.dead && (t.isMonster || t.alive)) {
          const dx = t.x - src.x, dy = t.y - src.y, d = hyp(dx, dy);
          if (d >= 20 && d <= o.range * 1.05 && Math.abs(angDiff(Math.atan2(dy, dx), src.aim)) < 0.3) best = t;
        }
      }
      for (const t of (best ? [] : this.targetsFor(src))) {
        const dx = t.x - src.x, dy = t.y - src.y, d = hyp(dx, dy);
        if (d < 40 || d > o.range) continue;
        const da = angDiff(Math.atan2(dy, dx), src.aim);   // \u00e9cart entre le viseur et la cible
        const tol = Math.atan2(t.r + 26, d) + 0.035;       // la taille de la cible + ~2\u00b0 de tol\u00e9rance
        if (Math.abs(da) > tol) continue;
        // la cible doit aussi \u00eatre \u00e0 peu pr\u00e8s \u00e0 la hauteur vis\u00e9e (sinon on tire vraiment au-dessus / en dessous)
        const zAim = (src.h || 0) + 70 + d * pitchTilt, th = t.h || 0;
        const lo = th - 20, hi = th + 2 * Math.max(40, t.r * 1.7) + 30;
        if (zAim < lo - 40 || zAim > hi + 40) continue;
        const sc = Math.abs(da) / tol + d / 4000;          // la plus proche du centre du viseur gagne
        if (sc < bs) { bs = sc; best = t; }
      }
      if (best) {
        let tx = best.x, ty = best.y;
        const tf = Math.min(0.6, hyp(tx - src.x, ty - src.y) / Math.max(1, o.speed));    // temps de vol : on vise l\u00e0 o\u00f9 elle sera
        tx += (best.mvx || 0) * tf; ty += (best.mvy || 0) * tf;
        const dd = Math.max(1, hyp(tx - src.x, ty - src.y));
        o.a = Math.atan2(ty - src.y, tx - src.x) + base;
        tilt = ((best.h || 0) + Math.max(30, best.r * 0.9) - (src.h || 0) - 70) / dd;
      }
    }
    this.projectiles.push({
      z: (src.h || 0) + (isP ? 70 : 45), vz: o.speed * tilt,
      id: this.nextId++, src, att, x: src.x + Math.cos(o.a) * (src.r || 18), y: src.y + Math.sin(o.a) * (src.r || 18),
      vx: Math.cos(o.a) * o.speed, vy: Math.sin(o.a) * o.speed, a: o.a, speed: o.speed,
      range: o.range, r: o.r, aoe: o.aoe || 0, mult: o.mult, pr: o.pr || 'bolt', pl: src.isPlayer === true,
      parry: !!o.parry, basic: !!o.basic, heavy: !!o.heavy, k: o.k | 0, pierce: !!o.pierce, hit: o.pierce ? new Set() : null, stun: o.stun || 0, quest: o.quest || null,
    });
  }

  /** Qu\u00eate li\u00e9e \u00e0 un projectile (coup final, attaque charg\u00e9e) : compt\u00e9e une seule fois, au premier ennemi touch\u00e9. */
  projQuest(pr) {
    pr.didHit = true;
    if (pr.quest && pr.src && pr.src.isPlayer) { Quests.progress(pr.src, pr.quest); pr.quest = null; }
  }

  explode(pr) {
    this.emit({ e: 'boom', x: pr.x, y: pr.y, r: pr.aoe, k: pr.pr });
    for (const t of this.targetsFor(pr.src)) {
      if (hyp(t.x - pr.x, t.y - pr.y) <= pr.aoe + t.r && this.damage(pr.src, pr.att, t, pr.mult, { kb: 160, parry: pr.parry, proj: pr, basic: pr.basic, heavy: pr.heavy, k: pr.k })) this.projQuest(pr);
    }
  }

  updateProjectiles(dt) {
    const keep = [];
    for (const pr of this.projectiles) {
      const step = pr.speed * dt;
      const ox = pr.x, oy = pr.y;           // position pr\u00e9c\u00e9dente : on teste tout le segment parcouru (fl\u00e8ches tr\u00e8s rapides)
      const zo = pr.z;
      pr.x += pr.vx * dt; pr.y += pr.vy * dt; pr.z += pr.vz * dt;
      pr.range -= step;
      let done = false;
      if (pr.x * pr.x + pr.y * pr.y > this.R * this.R) done = true;
      if (!done) {
        for (const t of this.targetsFor(pr.src)) {
          if (distToSegment(t.x, t.y, ox, oy, pr.x, pr.y) <= t.r + pr.r) {
            // hauteur : le tir doit passer dans le corps de la cible (marge large pour qu'un tir \u00e0 l'horizontale touche toujours)
            const th = t.h || 0, top = th + 2 * Math.max(40, t.r * 1.7) + 20;
            if (Math.max(zo, pr.z) < th - 5 || Math.min(zo, pr.z) > top) continue;
            if (pr.pierce && pr.hit.has(t)) continue;
            if (t.isPlayer && (t.invuln > 0 || this.inSafe(t))) { if (t.invuln > 0 && t.dodgeT > 0) this.damage(pr.src, pr.att, t, 0); continue; }
            if (pr.pierce) {                 // fl\u00e8che perforante : traverse les cibles
              pr.hit.add(t);
              const dealt = this.damage(pr.src, pr.att, t, pr.mult, { kb: 140, heavy: pr.heavy, k: pr.k, basic: pr.basic });
              if (dealt) this.projQuest(pr);
              if (dealt && pr.stun && t.hp > 0) { if (t.isMonster) this.stunMonster(t, pr.stun); else if (t.isPlayer) this.stunPlayer(t, pr.stun * 0.6); }
              continue;
            }
            if (pr.aoe) this.explode(pr);
            else if (this.damage(pr.src, pr.att, t, pr.mult, { kb: 100, parry: pr.parry, proj: pr, basic: pr.basic, heavy: pr.heavy, k: pr.k })) this.projQuest(pr);
            done = true;
            pr.exploded = true;
            break;
          }
        }
      }
      if (!done) for (const o of this.obs) { const dx = pr.x - o.x, dy = pr.y - o.y; if (dx * dx + dy * dy < o.r * o.r && pr.z - this.groundAt(pr.x, pr.y) < o.h) { done = true; break; } }
      if (!done && (pr.range <= 0 || pr.z <= this.groundAt(pr.x, pr.y) || pr.z > 900)) done = true;   // fin de port\u00e9e, sol ou ciel
      if (done) {
        if (pr.aoe && !pr.exploded) this.explode(pr);
        // tir de base qui ne touche personne : la s\u00e9rie de coups est bris\u00e9e (le combo en 3 coups, lui, continue)
        if (pr.basic && pr.pl && !pr.didHit && pr.src && pr.src.isPlayer) pr.src.streak = 0;
        continue;
      }
      keep.push(pr);
    }
    this.projectiles = keep;
  }

  updateZones(dt) {
    const keep = [];
    for (const z of this.zones) {
      z.t -= dt;
      if (z.t > 0) { keep.push(z); continue; }
      this.emit({ e: 'boom', x: z.x, y: z.y, r: z.r, k: z.fx || 'meteor', tr: z.tr || 1 });
      for (const t of this.targetsFor(z.src)) {
        if (hyp(t.x - z.x, t.y - z.y) <= z.r + t.r) this.damage(z.src, z.att, t, z.mult, { kb: 300 });
      }
    }
    this.zones = keep;
  }

  // ---------------------------------------------------------------
  //  Monstres
  // ---------------------------------------------------------------
  spawnMonster(typeId, level, x, y, o = {}) {
    const d = R.MONSTERS[typeId];
    const champion = !!o.champion;
    const s = R.monsterStats(level, d, champion);
    const m = {
      id: this.nextId++, type: typeId, d, level, x, y, hx: x, hy: y,
      zone: (this.mode === 'pve' && !o.minion && d.tier !== 'boss') ? R.zoneIndex(hyp(x, y)) : undefined, // zone d'origine : le monstre n'en sort pas
      r: d.r * (champion ? 1.15 : 1), hp: s.hp, maxHp: s.hp, atk: s.atk, def: s.def, speed: d.speed,
      champion, minion: !!o.minion, ang: rnd(0, TAU), state: 'idle', acd: {}, windT: 0, windMax: 1, recT: 0,
      cur: null, target: null, scanT: rnd(0, 0.3), age: 0, dmgBy: {}, kx: 0, ky: 0, slowT: 0, slowAmt: 0,
      enraged: false, wanderT: rnd(1, 4), wx: x, wy: y, noTargetT: 0, dead: false, isMonster: true, dash: null, zones: null,
      stunT: 0, stunImm: 0,
    };
    this.monsters.set(m.id, m);
    return m;
  }

  spawnNearPlayer(p) {
    for (let attempt = 0; attempt < 6; attempt++) {
      const a = rnd(0, TAU), d = rnd(520, 950);
      const x = p.x + Math.cos(a) * d, y = p.y + Math.sin(a) * d;
      const dc = hyp(x, y);
      if (dc > this.R - 80 || dc < C.SAFE_RADIUS + 140) continue;
      // le niveau et le type d\u00e9pendent de la zone (de plus en plus dur en s'\u00e9loignant du centre)
      const zone = R.PVE_ZONES[R.zoneIndex(dc)];
      const level = Math.max(1, Math.round(R.zoneLevel(dc) * rnd(0.92, 1.08)));
      const ids = zone.types.filter((id) => R.MONSTERS[id]);
      let total = 0;
      for (const id of ids) total += R.MONSTERS[id].weight;
      let t = Math.random() * total, typeId = ids[0];
      for (const id of ids) { t -= R.MONSTERS[id].weight; if (t <= 0) { typeId = id; break; } }
      this.spawnMonster(typeId, level, x, y, { champion: Math.random() < zone.champ });
      return true;
    }
    return false;
  }

  updateSpawner(dt) {
    this.spawnT -= dt;
    if (this.spawnT > 0 || this.players.size === 0) return;
    this.spawnT = 0.35;
    if (this.monsters.size >= C.MAX_MONSTERS) return;
    const list = [...this.players.values()];
    const p = list[this.spawnIdx++ % list.length];
    if (!p.alive) return;
    let near = 0;
    for (const m of this.monsters.values()) {
      if (!m.minion && m.d.tier !== 'boss' && hyp(m.x - p.x, m.y - p.y) < 1050) near++;
    }
    if (near < C.MONSTERS_PER_PLAYER) this.spawnNearPlayer(p);
  }

  cleanup(dt) {
    this.cleanT -= dt;
    if (this.cleanT > 0) return;
    this.cleanT = 2;
    for (const m of this.monsters.values()) {
      if (m.d.tier === 'boss') continue;
      if (m.age < 20) continue;
      let close = false;
      for (const p of this.players.values()) if (hyp(m.x - p.x, m.y - p.y) < 1700) { close = true; break; }
      if (!close) this.monsters.delete(m.id);
    }
  }

  // --- Boss ---
  updateBoss(dt) {
    if (this.boss && !this.monsters.has(this.boss.id)) this.boss = null;
    if (this.boss) {
      if (this.players.size === 0 || this.time - this.boss.born > C.BOSS_LIFETIME) {
        this.monsters.delete(this.boss.id);
        if (this.players.size) this.system(`${this.boss.d.name} a quitt\u00e9 l'ar\u00e8ne...`);
        this.boss = null;
        this.bossT = C.BOSS_INTERVAL;
      }
      return;
    }
    if (this.players.size === 0) return;
    this.bossT -= dt;
    if (this.bossT > 0) return;
    this.spawnBoss();
  }

  /** Boss de zone : un par zone (2 \u00e0 6), toujours au m\u00eame endroit, il r\u00e9appara\u00eet quelque temps apr\u00e8s sa d\u00e9faite. */
  zoneBossPos(def) {
    const z = R.PVE_ZONES[def.zone];
    const r1 = Math.min(z.r1, C.PVE_RADIUS - 300);
    const d = (z.r0 + r1) / 2;
    const a = (def.zone * 1.9 + 0.6) % TAU;       // angle fixe, diff\u00e9rent pour chaque zone
    return { x: Math.cos(a) * d, y: Math.sin(a) * d };
  }

  updateZoneBosses() {
    if (this.players.size === 0) return;
    for (const id of R.ZONE_BOSS_IDS) {
      const def = R.MONSTERS[id];
      let alive = false;
      for (const m of this.monsters.values()) if (m.type === id) { alive = true; break; }
      if (alive) continue;
      if (this.time < (this.zoneBossAt[id] || 0)) continue;
      const z = R.PVE_ZONES[def.zone];
      const pos = this.zoneBossPos(def);
      const lvl = Math.round(z.lmin + (z.lmax - z.lmin) * 0.7);
      const m = this.spawnMonster(id, lvl, pos.x, pos.y);
      m.zone = def.zone;               // il ne quitte pas sa zone
      m.zb = def.zone;
      this.system(`\u2694 ${def.name} (niv. ${lvl}) garde la zone ${def.zone + 1} : ${z.name}. Un coffre l'attend !`);
      this.emit({ e: 'bossSpawn', x: m.x, y: m.y });
    }
  }

  spawnBoss(typeId) {
    let top = 1;
    for (const p of this.players.values()) top = Math.max(top, p.level);
    const id = typeId || R.BOSS_IDS[this.bossRotation++ % R.BOSS_IDS.length];
    const a = rnd(0, TAU);
    const m = this.spawnMonster(id, Math.ceil(top * 1.1), Math.cos(a) * this.R * 0.8, Math.sin(a) * this.R * 0.8);
    m.born = this.time;
    this.boss = m;
    this.bossT = C.BOSS_INTERVAL;
    this.system(`\u2694 ${m.d.name} (niv. ${m.level}) est apparu dans l'ar\u00e8ne ! R\u00e9compenses l\u00e9gendaires pour ceux qui l'affrontent.`);
    this.emit({ e: 'bossSpawn', x: m.x, y: m.y });
    return m;
  }

  // --- Intelligence artificielle ---
  acquireTarget(m, dt) {
    let t = m.target;
    const boss = m.d.tier === 'boss';
    if (t && (!this.players.has(t.id) || !t.alive || this.inSafe(t) || !this.inMonsterZone(m, t) || (this.mode === 'story' && (t.h || 0) > 160) || (!boss && hyp(t.x - m.x, t.y - m.y) > m.d.aggro * 2.2))) t = null;
    m.scanT -= dt;
    if (!t && m.scanT <= 0) {
      m.scanT = 0.3;
      let best = Infinity;
      for (const p of this.players.values()) {
        if (!p.alive || this.inSafe(p) || !this.inMonsterZone(m, p) || (this.mode === 'story' && (p.h || 0) > 160)) continue;   // histoire : un joueur sur un toit est hors de port\u00e9e
        const d = hyp(p.x - m.x, p.y - m.y);
        if (d < m.d.aggro && d < best) { best = d; t = p; }
      }
    }
    m.target = t;
  }

  /** Le joueur est-il dans la zone d'origine du monstre ? (les monstres ne suivent pas d'une zone \u00e0 l'autre) */
  inMonsterZone(m, p) {
    return m.zone === undefined || R.zoneIndex(hyp(p.x, p.y)) === m.zone;
  }

  moveMonster(m, tx, ty, factor, dt) {
    const dx = tx - m.x, dy = ty - m.y, l = hyp(dx, dy);
    if (l < 1) return;
    const slow = m.slowT > 0 ? 1 - m.slowAmt : 1;
    const sp = m.speed * factor * slow * dt;
    const k = Math.min(sp, l) / l;
    const nx = m.x + dx * k, ny = m.y + dy * k;
    // fronti\u00e8re de zone : le monstre s'arr\u00eate au bord (sauf s'il est d\u00e9j\u00e0 dehors, pour pouvoir rentrer)
    if (m.zone !== undefined && R.zoneIndex(hyp(nx, ny)) !== m.zone && R.zoneIndex(hyp(m.x, m.y)) === m.zone) return;
    m.x = nx; m.y = ny;
  }

  startWindup(m, ab, t) {
    const enr = m.enraged ? 0.85 : 1;
    m.state = 'wind';
    m.cur = ab;
    m.windMax = ab.wind * enr;
    m.windT = m.windMax;
    m.wAng = Math.atan2(t.y - m.y, t.x - m.x);
    m.acd[ab.id] = ab.cd * (m.enraged ? 0.7 : 1) * (m.cdK || 1);
    m.ang = m.wAng;
    const d = m.windMax;
    const pa = R.parryable(ab) ? 1 : 0;
    if (ab.danger) this.emit({ e: 'danger', x: m.x, y: m.y, id: m.id, d });   // attaque rouge : \u00e0 esquiver au bon moment
    const BX = this.bxOf(m);   // le client habille les attaques (boss, \u00e9lites et ennemis de l'histoire : animations styl\u00e9es)
    switch (ab.shape) {
      case 'cone':   this.emit({ e: 'tele', id: m.id, ab: ab.id, s: 'cone', x: m.x, y: m.y, a: m.wAng, r: ab.range, arc: ab.arc, d, pa, ...BX }); break;
      case 'circle': this.emit({ e: 'tele', id: m.id, ab: ab.id, s: 'circle', x: m.x, y: m.y, a: 0, r: ab.radius, d, pa, ...BX }); break;
      case 'lunge':  this.emit({ e: 'tele', id: m.id, ab: ab.id, s: 'line', x: m.x, y: m.y, a: m.wAng, r: ab.dist, w: m.r * 2, d, pa, ...BX }); break;
      case 'proj':   this.emit({ e: 'tele', id: m.id, ab: ab.id, s: 'aim', x: m.x, y: m.y, a: m.wAng, r: Math.min(ab.range, 360), d, pa, ...BX }); break;
      case 'summon': this.emit({ e: 'tele', id: m.id, ab: ab.id, s: 'circle', x: m.x, y: m.y, a: 0, r: m.r + 80, d, c: 'summon', ...BX }); break;
      case 'zone': {
        m.zones = [];
        for (let i = 0; i < ab.count; i++) {
          const z = i === 0 ? { x: t.x, y: t.y } : { x: t.x + rnd(-ab.scatter, ab.scatter), y: t.y + rnd(-ab.scatter, ab.scatter) };
          if (hyp(z.x, z.y) > this.R - 40) { const s = (this.R - 40) / hyp(z.x, z.y); z.x *= s; z.y *= s; }
          m.zones.push(z);
          this.emit({ e: 'tele', id: m.id, ab: ab.id, s: 'circle', x: z.x, y: z.y, a: 0, r: ab.radius, d, c: 'zone', ...BX });
        }
        break;
      }
    }
  }

  /** Habillage des attaques pour le client : bs = 1 boss, 2 \u00e9lite de l'histoire, 3 ennemi normal de l'histoire (bk = type). */
  bxOf(m) {
    if (m.d.tier === 'boss') return { bs: 1, bk: m.type };
    if (m.d.story) return { bs: m.d.tier === 'elite' ? 2 : 3, bk: m.type };
    return {};
  }

  execAbility(m, ab) {
    const att = { atk: m.atk, crit: 5, cdmg: 150, src: m };
    const players = [...this.players.values()].filter((q) => q.alive);
    if (m.d.tier === 'boss') {
      this.emit({ e: 'bx', id: m.id, bk: m.type, ab: ab.id, s: ab.shape, x: m.x, y: m.y, a: m.wAng, r: ab.range || 0, rr: ab.radius || 0, arc: ab.arc || 0, dist: ab.dist || 0, n: ab.count || 0, z: (m.zones || []).map((z) => [Math.round(z.x), Math.round(z.y)]) });
    }
    switch (ab.shape) {
      case 'cone':
        for (const q of players) if (this.inCone(m.x, m.y, m.wAng, ab.range, ab.arc, q)) this.damage(m, att, q, ab.mult, { parry: true });
        this.emit({ e: 'mhit', s: 'cone', x: m.x, y: m.y, a: m.wAng, r: ab.range, arc: ab.arc, ...this.bxOf(m) });
        break;
      case 'circle':
        for (const q of players) if (hyp(q.x - m.x, q.y - m.y) <= ab.radius + q.r) this.damage(m, att, q, ab.mult, { parry: R.parryable(ab) });
        this.emit({ e: 'mhit', s: 'circle', x: m.x, y: m.y, a: 0, r: ab.radius, ...this.bxOf(m) });
        break;
      case 'proj': {
        const n = ab.count || 1, spread = ((ab.spread || 0) * Math.PI) / 180;
        for (let i = 0; i < n; i++) {
          const a = m.wAng + (n > 1 ? -spread / 2 + (spread * i) / (n - 1) : 0);
          this.spawnProjectile(m, att, { a, speed: ab.speed, range: ab.range, r: 12, aoe: ab.aoe || 0, mult: ab.mult, pr: ab.pr, parry: true });
        }
        break;
      }
      case 'lunge':
        m.dash = { vx: (Math.cos(m.wAng) * ab.dist) / ab.dur, vy: (Math.sin(m.wAng) * ab.dist) / ab.dur, t: ab.dur, hit: new Set(), mult: ab.mult, rec: ab.rec };
        m.state = 'dash';
        return;
      case 'zone':
        for (const z of m.zones || []) {
          this.emit({ e: 'boom', x: z.x, y: z.y, r: ab.radius, k: 'meteor', ...this.bxOf(m) });
          for (const q of players) if (hyp(q.x - z.x, q.y - z.y) <= ab.radius + q.r) this.damage(m, att, q, ab.mult);
        }
        break;
      case 'summon': {
        let minions = 0;
        for (const x of this.monsters.values()) if (x.minion) minions++;
        for (let i = 0; i < ab.count && minions < 12; i++, minions++) {
          const a = rnd(0, TAU), d = m.r + 50;
          this.spawnMonster(ab.minion, Math.max(1, Math.floor(m.level * 0.6)), m.x + Math.cos(a) * d, m.y + Math.sin(a) * d, { minion: true });
        }
        break;
      }
    }
  }

  /** Effet de l'\u00e9l\u00e9ment choisi par le joueur, d\u00e9clench\u00e9 \u00e0 chaque coup qui touche un monstre. */
  applyElement(src, tgt, dmg, att) {
    if (!R.ELEMENTS[src.element]) return;
    const E = R.elementStats(src.element, src.elRanks[src.element]);
    if (tgt.hp <= 0) {
      if (E.killHeal && src.alive) src.hp = Math.min(src.maxHp, src.hp + src.maxHp * E.killHeal);
      return;
    }
    if (E.lifesteal && src.alive) src.hp = Math.min(src.maxHp, src.hp + dmg * E.lifesteal);
    if (E.burn) {
      const dps = dmg * E.burn;
      const fresh = !tgt.burn;
      if (!tgt.burn || dps >= tgt.burn.dps) tgt.burn = { dps, t: E.burnT, tick: 1, src };
      else tgt.burn.t = E.burnT;
      if (E.spread && fresh) {
        for (const m of this.monsters.values()) {
          if (m === tgt || m.dead || m.hp <= 0 || m.burn) continue;
          if (hyp(m.x - tgt.x, m.y - tgt.y) <= E.spreadR) m.burn = { dps: dps * E.spread, t: E.burnT, tick: 1, src };
        }
      }
    }
    if (E.slow && (tgt.d.tier !== 'boss' || E.bossSlow)) {
      const amt = tgt.d.tier === 'boss' ? E.slow * 0.5 : E.slow;
      tgt.slowT = Math.max(tgt.slowT || 0, E.slowT); tgt.slowAmt = Math.max(tgt.slowAmt || 0, amt);
    }
    if (E.freeze && tgt.d.tier !== 'boss' && Math.random() < E.freeze) this.stunMonster(tgt, 1.0);
    if (E.chain && Math.random() < E.chain) {
      const used = new Set([tgt]);
      let from = tgt;
      for (let c = 0; c < E.chains; c++) {
        let best = null, bd = E.chainR;
        for (const m of this.monsters.values()) {
          if (used.has(m) || m.dead || m.hp <= 0) continue;
          const d = hyp(m.x - from.x, m.y - from.y);
          if (d < bd) { bd = d; best = m; }
        }
        if (!best) break;
        used.add(best);
        this.emit({ e: 'zap', x: from.x, y: from.y, x2: best.x, y2: best.y });
        this.applyDamage(src, best, Math.max(1, Math.floor(dmg * E.chainMult)), false, { noElem: true }, att);
        from = best;
      }
    }
  }

  updateMonster(m, dt) {
    m.age += dt;
    if (m.burn) {                                // br\u00fblure (\u00e9l\u00e9ment Feu)
      const b = m.burn;
      b.t -= dt; b.tick -= dt;
      if (b.tick <= 0) {
        b.tick += 1;
        if (b.src && this.players.get(b.src.id) === b.src) this.applyDamage(b.src, m, Math.max(1, Math.floor(b.dps)), false, { noElem: true }, this.attOf(b.src));
        if (m.hp <= 0 || m.dead) return;
      }
      if (b.t <= 0) m.burn = null;
    }
    for (const k in m.acd) if (m.acd[k] > 0) m.acd[k] -= dt;
    if (m.slowT > 0) m.slowT -= dt;
    if (m.kx || m.ky) {
      m.x += m.kx * dt; m.y += m.ky * dt;
      const f = Math.pow(0.0005, dt);
      m.kx *= f; m.ky *= f;
      if (Math.abs(m.kx) < 2) m.kx = 0;
      if (Math.abs(m.ky) < 2) m.ky = 0;
    }
    if (m.stunImm > 0) m.stunImm -= dt;
    if (m.stunT > 0) {                       // \u00e9tourdi : ne bouge pas, n'attaque pas
      m.stunT -= dt;
      m.state = 'idle'; m.dash = null;
      return;
    }
    if (!m.enraged && m.d.tier === 'boss' && m.hp < m.maxHp * 0.5) {
      m.enraged = true;
      m.atk *= 1.2; m.speed *= 1.25;
      this.emit({ e: 'boom', x: m.x, y: m.y, r: 300, k: 'enrage' });
      this.system(`${m.d.name} entre en rage !`);
    }
    if (m.state === 'dash') {
      const ds = m.dash;
      const step = Math.min(dt, ds.t);
      m.x += ds.vx * step; m.y += ds.vy * step;
      ds.t -= dt;
      const att = { atk: m.atk, crit: 5, cdmg: 150, src: m };
      for (const q of this.players.values()) {
        if (q.alive && !ds.hit.has(q.id) && hyp(q.x - m.x, q.y - m.y) <= m.r + q.r + 6) {
          ds.hit.add(q.id);
          this.damage(m, att, q, ds.mult, { parry: true });
          if (m.stunT > 0) break;            // parade r\u00e9ussie : la charge est interrompue
        }
      }
      if (m.stunT > 0) { m.state = 'idle'; m.dash = null; return; }
      if (ds.t <= 0) { m.state = 'rec'; m.recT = ds.rec || 0.6; m.dash = null; }
      return;
    }
    if (m.state === 'wind') {
      m.windT -= dt;
      if (m.windT <= 0) {
        const ab = m.cur;
        m.state = 'rec';
        m.recT = (ab.rec || 0.4) + (m.extraRec || 0);
        m.extraRec = 0;
        this.execAbility(m, ab);
        if (m.comboNext && m.state === 'rec') { m.combo = { ab: m.comboNext }; m.recT = Math.min(m.recT, 0.18); }
        m.comboNext = null;
        if (ab.then) {                                   // encha\u00eenement \u00e9crit \u00e0 l'avance : les coups se suivent toujours dans le m\u00eame ordre
          const nx = m.d.abilities.find((a) => a.id === ab.then);
          if (nx) { m.combo = { ab: nx, fixed: true }; if (m.state === 'rec') m.recT = Math.min(m.recT, 0.12); }
        }
      }
      return;
    }
    if (m.state === 'rec') {
      m.recT -= dt;
      if (m.recT <= 0) m.state = 'idle';
      return;
    }
    this.acquireTarget(m, dt);
    const t = m.target;
    if (!t) {
      m.noTargetT += dt;
      if (m.noTargetT > 6 && m.hp < m.maxHp) m.hp = Math.min(m.maxHp, m.hp + m.maxHp * 0.08 * dt);
      m.wanderT -= dt;
      if (m.wanderT <= 0) {
        m.wanderT = rnd(2.5, 6);
        const a = rnd(0, TAU), d = rnd(40, 160);
        m.wx = clamp(m.hx + Math.cos(a) * d, -this.R, this.R);
        m.wy = clamp(m.hy + Math.sin(a) * d, -this.R, this.R);
      }
      if (hyp(m.wx - m.x, m.wy - m.y) > 8) {
        m.ang = Math.atan2(m.wy - m.y, m.wx - m.x);
        this.moveMonster(m, m.wx, m.wy, 0.35, dt);
      }
      return;
    }
    m.noTargetT = 0;
    const dx = t.x - m.x, dy = t.y - m.y, d = hyp(dx, dy);
    m.ang = Math.atan2(dy, dx);
    // --- Combat plus vivant : jeton d'attaque, contournement, esquive lat\u00e9rale, encha\u00eenements ---
    const boss = m.d.tier === 'boss';
    if (m.strafeDir === undefined) { m.strafeDir = Math.random() < 0.5 ? -1 : 1; m.strafeT = rnd(1, 2.5); m.slot = rnd(0, TAU); }
    m.strafeT -= dt;
    if (m.strafeT <= 0) { m.strafeT = rnd(1.2, 3); if (Math.random() < 0.6) m.strafeDir = -m.strafeDir; }
    // encha\u00eenement : juste apr\u00e8s un coup, une seconde attaque rapide (30 %, jamais deux fois de suite)
    if (m.combo) {
      const cb = m.combo; m.combo = null;
      if (cb.ab && d - t.r <= cb.ab.range + 60) { const sc = cb.fixed ? 0.85 : 0.65; m.comboChain = true; this.startWindup(m, cb.ab, t); m.windT *= sc; m.windMax *= sc; m.acd[cb.ab.id] = cb.ab.cd; return; }
    }
    // jeton d'attaque : au plus 2 monstres normaux attaquent le m\u00eame joueur en m\u00eame temps, les autres tournent autour
    let busy = 0;
    if (!boss) for (const x of this.monsters.values()) if (x !== m && x.target === t && (x.state === 'wind' || x.state === 'dash')) busy++;
    const mayAttack = boss || busy < 2;
    // choix d'une capacit\u00e9 : on pr\u00e9f\u00e8re les attaques sp\u00e9ciales quand elles sont pr\u00eates
    let ab = null;
    const ready = [];
    for (const a of m.d.abilities) {
      if (m.acd[a.id] > 0 || a.chainOnly) continue;
      if (d - t.r <= a.range && d >= (a.minRange || 0)) ready.push(a);
    }
    if (ready.length && mayAttack) ab = this.pickAbility(m, t, d, ready);
    if (ab) {
      this.startWindup(m, ab, t);
      m.windT *= rnd(0.85, 1.2);                  // rythme variable : plus facile de feinter \u00e0 l'oreille, plus dur de tout minuter
      m.windMax = Math.max(m.windMax, m.windT);
      m.comboNext = !m.comboChain && !boss && (ab.shape === 'cone' || ab.shape === 'circle') && Math.random() < 0.3 ? ab : null;
      m.comboChain = false;
      return;
    }
    // d\u00e9placement
    if (this.roleMove && this.roleMove(m, t, dx, dy, d, dt, mayAttack)) return;
    const keep = m.d.keep;
    const tang = (f) => {                           // pas de c\u00f4t\u00e9 autour du joueur
      const nx = -dy / (d || 1), ny = dx / (d || 1);
      this.moveMonster(m, m.x + nx * m.strafeDir * 100, m.y + ny * m.strafeDir * 100, f, dt);
    };
    if (keep) {
      if (d < keep[0]) this.moveMonster(m, m.x - dx, m.y - dy, 0.9, dt);
      else if (d > keep[1]) this.moveMonster(m, t.x, t.y, 1, dt);
      else tang(0.45);                              // les tireurs bougent au lieu de rester plant\u00e9s
    } else if (!mayAttack) {
      // attend son tour en r\u00f4dant autour du joueur, \u00e0 port\u00e9e moyenne
      if (d < m.r + t.r + 130) this.moveMonster(m, m.x - dx, m.y - dy, 0.55, dt);
      else tang(0.7);
    } else if (d > m.r + t.r + 10) {
      // approche en arc vers sa place autour du joueur (\u00e9vite l'empilement sur une seule ligne)
      const sx = t.x + Math.cos(m.slot) * (m.r + t.r + 30), sy = t.y + Math.sin(m.slot) * (m.r + t.r + 30);
      this.moveMonster(m, d > 260 ? t.x : sx, d > 260 ? t.y : sy, 1, dt);
    } else if (Object.values(m.acd).some((c) => c > 0.3)) {
      tang(0.5);                                    // au contact mais en recharge : contourne au lieu de rester immobile
    }
  }

  /** Choix de l'attaque parmi celles qui sont pr\u00eates (le mode histoire le remplace). */
  pickAbility(m, t, d, ready) {
    return ready.length > 1 && Math.random() < 0.65 ? ready[1 + Math.floor(Math.random() * (ready.length - 1))] : ready[0];
  }

  separateMonsters() {
    const list = [...this.monsters.values()];
    for (let i = 0; i < list.length; i++) {
      const a = list[i];
      for (let j = i + 1; j < list.length; j++) {
        const b = list[j];
        const dx = b.x - a.x;
        if (dx > 160 || dx < -160) continue;
        const dy = b.y - a.y;
        const min = (a.r + b.r) * 0.8;
        const d2 = dx * dx + dy * dy;
        if (d2 >= min * min || d2 === 0) continue;
        const d = Math.sqrt(d2), push = (min - d) * 0.5;
        const ax = (dx / d) * push, ay = (dy / d) * push;
        const wa = a.d.tier === 'boss' ? 0 : 1, wb = b.d.tier === 'boss' ? 0 : 1;
        if (wa) { a.x -= ax * (wb ? 1 : 2); a.y -= ay * (wb ? 1 : 2); }
        if (wb) { b.x += ax * (wa ? 1 : 2); b.y += ay * (wa ? 1 : 2); }
      }
    }
    // fronti\u00e8res : ar\u00e8ne + Sanctuaire
    const lim = this.R - 30, safe = C.SAFE_RADIUS;
    for (const m of list) {
      const dc = hyp(m.x, m.y) || 1;
      if (dc > lim - m.r) { const s = (lim - m.r) / dc; m.x *= s; m.y *= s; }
      else if (dc < safe + m.r) { const s = (safe + m.r) / dc; m.x *= s; m.y *= s; }
    }
  }

  // ---------------------------------------------------------------
  //  Morts et r\u00e9compenses
  // ---------------------------------------------------------------
  killMonster(m, src) {
    if (m.dead) return;
    m.dead = true;
    this.monsters.delete(m.id);
    this.emit({ e: 'die', x: m.x, y: m.y, t: MONSTER_KEYS.indexOf(m.type), r: m.r, boss: m.d.tier === 'boss' ? 1 : 0 });
    // r\u00e9compense : le tueur + tous ceux qui ont inflig\u00e9 au moins 8% des PV
    const winners = new Set();
    if (src && src.isPlayer) winners.add(src.id);
    for (const [pid, dmg] of Object.entries(m.dmgBy)) {
      if (dmg >= m.maxHp * 0.08) winners.add(Number(pid));
    }
    if (m.d.zoneBoss) {
      this.zoneBossAt[m.type] = this.time + C.ZONE_BOSS_RESPAWN;
      this.emit({ e: 'chest', x: m.x, y: m.y, z: m.zb });
    }
    if (m.d.tier === 'boss' && !m.d.zoneBoss) {
      const names = [];
      for (const pid of winners) { const p = this.players.get(pid); if (p) names.push(p.name); }
      this.system(`\ud83c\udfc6 ${m.d.name} a \u00e9t\u00e9 vaincu par ${names.join(', ') || 'un h\u00e9ros'} !`);
      this.boss = null;
      this.bossT = C.BOSS_INTERVAL;
    } else if (m.d.zoneBoss) {
      const names = [];
      for (const pid of winners) { const p = this.players.get(pid); if (p) names.push(p.name); }
      this.system(`\ud83c\udfc6 ${m.d.name} est tomb\u00e9 ! ${names.join(', ') || 'Un h\u00e9ros'} ouvre le coffre de la zone ${m.zb + 1}.`);
    }
    const wp = [];
    for (const pid of winners) {
      const p = this.players.get(pid);
      if (p) { this.awardMonster(p, m); wp.push(p); }
    }
    if (wp.length && !m.minion) Social.shareXp(wp, m, this, () => [...this.players.values()]);
  }

  awardMonster(p, m) {
    const d = m.d;
    const boss = d.tier === 'boss';
    const rw = R.monsterRewards(m.level, d, m.champion);
    if (m.minion) { rw.xp = Math.floor(rw.xp * 0.2); rw.gold = Math.floor(rw.gold * 0.2); }
    const lf = R.levelFactor(m.level - p.level);      // monstre bien plus faible que toi : r\u00e9compense r\u00e9duite
    rw.xp = Math.max(1, Math.floor(rw.xp * lf * (p.pas.xp || 1) * Social.xpBonus(p, m.x, m.y, () => [...this.players.values()])));      // Aventurier : D\u00e9brouillard
    rw.gold = Math.max(1, Math.floor(rw.gold * lf * (p.pas.gold || 1)));
    const loot = { t: 'loot', xp: rw.xp, gold: rw.gold, mat: 0, stones: 0, crystals: 0, relics: 0, items: [], sold: 0, from: d.zoneBoss ? 'Coffre : ' + d.name : d.name };
    p.gold += rw.gold;
    p.pveKills++;
    if (boss) p.bossKills++;
    if (!m.minion) {
      Quests.progress(p, 'kill');
      if (d.tier === 'elite' || m.champion) Quests.progress(p, 'elite');
      if (boss) Quests.progress(p, 'boss');
    }
    p.addKill(m.type);
    if (!m.minion) {
      // ressources
      const matChance = boss ? 1 : d.tier === 'elite' ? 0.8 : 0.35;
      if (Math.random() < matChance) loot.mat = 1 + Math.floor(Math.random() * (2 + m.level / 30)) * (boss ? 6 : d.tier === 'elite' ? 3 : 1);
      if (Math.random() < (d.stone !== undefined ? d.stone : 0.06)) loot.stones = boss ? 3 + Math.floor(Math.random() * 4) : 1;
      if (Math.random() < (d.crystal || 0)) loot.crystals = boss ? 5 + Math.floor(Math.random() * 6) : 1 + Math.floor(Math.random() * 2);
      if (boss && Math.random() < (d.relic || 0)) loot.relics = 1 + (Math.random() < 0.3 ? 1 : 0);
      p.materials += loot.mat; p.stones += loot.stones; p.crystals += loot.crystals; p.relics += loot.relics;
      // objets
      const rolls = [];
      if (boss) {
        rolls.push({ min: 2, max: d.maxRar, bias: 1 });
        if (Math.random() < 0.2) rolls.push({ min: 1, max: Math.min(5, d.maxRar), bias: 1 });
        if (d.zoneBoss) { for (let i = 0; i < 2; i++) rolls.push({ min: 3, max: d.maxRar, bias: 1.1 }); }   // le coffre de zone
      } else if (Math.random() < d.drop * 0.3 * Math.min(1, lf) * (m.champion ? 1.5 : 1)) {
        rolls.push({ min: 0, max: Math.min(7, d.maxRar), bias: 1 });
      }
      for (const rr of rolls) {
        const item = Items.generateItem({ ilvl: m.level, rarity: Items.rollRarity(rr) });
        if (p.inventoryCount() >= C.INVENTORY_SIZE) {
          const v = Items.sellValue(item); // inventaire plein : vente automatique
          p.gold += v; loot.sold += v;
        } else {
          const id = p.addItem(item);
          loot.items.push(p.clientItem(id));
          if (item.r >= 5) this.system(`\u2728 ${p.name} a obtenu ${item.nm} (${R.RARITIES[item.r].name}) !`);
        }
      }
    }
    const lv = p.gainXp(rw.xp);
    if (lv) {
      loot.lvl = p.level;
      this.emit({ e: 'lvl', x: p.x, y: p.y, id: p.id });
    }
    p.meDirty = true; p.dirty = true;
    if (loot.items.length || boss) { try { p.save(); } catch (e) { console.error(e); } }
    p.send(loot);
  }

  killPlayer(p, src) {
    if (!p.alive) return;
    p.alive = false;
    p.hp = 0;
    // v1.37 : la mort co\u00fbte cher. Attente plus longue (monte avec le niveau et les morts rapproch\u00e9es),
    // perte de cr\u00e9dits et d'XP, et on revient affaibli.
    const nowT = this.time;
    p.recentDeaths = (p.recentDeaths || []).filter((t) => nowT - t < 120);
    p.recentDeaths.push(nowT);
    p.respawnT = Math.min(25, 6 + Math.min(8, p.level * 0.1) + 3 * (p.recentDeaths.length - 1));
    p.killStreak = 0;
    this.resetSkillState(p);
    p.deaths++;
    p.input.atk = false;
    p.dirty = true; p.meDirty = true;
    this.emit({ e: 'die', x: p.x, y: p.y, t: -1, r: p.r, boss: 0 });
    let killer = '';
    if (src && src.isPlayer) {
      killer = src.name;
      this.pvpKill(src, p);
    } else if (src) {
      killer = src.d ? src.d.name : '???';
    }
    const goldLoss = Math.floor(p.gold * (src && src.isPlayer ? 0.05 : 0.1));
    p.gold -= goldLoss;
    const xpLoss = Math.floor(p.xp * 0.25);   // 25 % de l'XP du niveau en cours (on ne perd jamais de niveau)
    p.xp -= xpLoss;
    p.send({ t: 'dead', by: killer, wait: p.respawnT });
    p.send({ t: 'note', m: `Mort : -${goldLoss} cr\u00e9dits, -${xpLoss} XP. Tu reviens affaibli.` });
  }

  pvpKill(k, v) {
    k.pvpKills++;
    v.pvpDeaths++;
    const key = k.id + ':' + v.id;
    const last = this.pvpLast.get(key) || -999;
    this.pvpLast.set(key, this.time);
    let note;
    if (this.time - last < 120) {
      note = 'M\u00eame adversaire vaincu r\u00e9cemment : pas de r\u00e9compense.';
    } else {
      const exp = 1 / (1 + Math.pow(10, (v.rating - k.rating) / 400));
      const delta = Math.round(32 * (1 - exp));
      k.rating += delta;
      v.rating = Math.max(0, v.rating - Math.round(delta * 0.6));
      // v1.29 : r\u00e9compenses d'ar\u00e8ne nettement plus g\u00e9n\u00e9reuses + s\u00e9rie de victoires
      k.killStreak = (k.killStreak || 0) + 1;
      const ks = Math.min(k.killStreak - 1, 10);
      const lvRatio = clamp(v.level / k.level, 0.3, 2.5);
      let gold = Math.floor((40 + 14 * v.level) * (1 + 0.15 * ks) * lvRatio);
      const xp = Math.floor(R.xpToNext(k.level) * 0.06 * clamp(v.level / k.level, 0.2, 3) * (1 + 0.1 * ks));
      let bonus = '';
      const vs = v.killStreak || 0;
      if (vs >= 3) { const b = vs * 60; gold += b; bonus += ` Prime pour la s\u00e9rie bris\u00e9e de ${v.name} : +${b} cr\u00e9dits.`; }
      let cr = 0;
      if (Math.random() < 0.25 + 0.05 * ks) { cr = 1 + (ks >= 4 ? 1 : 0); k.crystals += cr; bonus += ` +${cr} cristal${cr > 1 ? 'ux' : ''}.`; }
      k.gold += gold;
      const lv = k.gainXp(xp);
      if (lv) this.emit({ e: 'lvl', x: k.x, y: k.y, id: k.id });
      note = `Victoire : +${gold} cr\u00e9dits, +${xp} XP, ${delta >= 0 ? '+' : ''}${delta} points de classement.${k.killStreak >= 2 ? ` S\u00e9rie : ${k.killStreak} !` : ''}${bonus}`;
      if (k.killStreak >= 3) this.broadcast({ t: 'feed', m: `\ud83d\udd25 ${k.name} est en s\u00e9rie de ${k.killStreak} victoires !` });
    }
    v.killStreak = 0;
    k.send({ t: 'note', m: note });
    this.broadcast({ t: 'feed', m: `\u2694 ${k.name} a vaincu ${v.name}` });
    k.meDirty = true; k.dirty = true;
    v.meDirty = true; v.dirty = true;
  }

  // ---------------------------------------------------------------
  //  Boucle principale
  // ---------------------------------------------------------------
  tick(dt) {
    this.time += dt;
    this.tickNo++;
    for (const p of this.players.values()) this.updatePlayer(p, dt);
    if (this.mode === 'pve') { this.updateSpawner(dt); this.updateBoss(dt); this.updateZoneBosses(); }
    const mdt = dt * (this.monsterTimeScale ?? 1);
    for (const m of [...this.monsters.values()]) if (!m.dead) this.updateMonster(m, mdt);
    this.separateMonsters();
    // vitesse r\u00e9elle des cibles (sert \u00e0 anticiper leur mouvement quand on les vise)
    const sm = Math.min(1, dt * 12);
    for (const e of [...this.monsters.values(), ...this.players.values()]) {
      if (e.lx === undefined) { e.lx = e.x; e.ly = e.y; e.mvx = 0; e.mvy = 0; }
      e.mvx += ((e.x - e.lx) / dt - e.mvx) * sm; e.mvy += ((e.y - e.ly) / dt - e.mvy) * sm;
      e.lx = e.x; e.ly = e.y;
    }
    this.updateProjectiles(dt);
    this.updateZones(dt);
    this.cleanup(dt);
    this.sendSnapshots();
    this.events.length = 0;
    this.autosave(dt);
  }

  updatePlayer(p, dt) {
    p.playtime += dt;
    if (this.mode === 'pve' && p.alive) {
      const zi = R.zoneIndex(hyp(p.x, p.y));
      if (zi !== p.zoneIdx) {
        const first = p.zoneIdx === undefined;
        p.zoneIdx = zi;
        const z = R.PVE_ZONES[zi];
        if (!first || zi > 0) p.send({ t: 'note', m: `Zone ${zi + 1} : ${z.name} (monstres niv. ${z.lmin}-${z.lmax})${zi >= 2 ? ' - attention, \u00e7a devient dangereux !' : ''}` });
      }
    }
    if (!p.alive) {
      p.respawnT -= dt;
      if (p.respawnT <= 0) this.respawn(p, false);
      return;
    }
    p.atkCd = Math.max(0, p.atkCd - dt);
    p.bloom = Math.max(0, p.bloom - 0.45 * dt);
    if (p.reloadT > 0) { p.reloadT -= dt; if (p.reloadT <= 0) { p.reloadT = 0; p.ammo = p.wst.mag; this.sendAmmo(p); } }
    p.potCd = Math.max(0, p.potCd - dt);
    for (const k in p.consCd) if (p.consCd[k] > 0) p.consCd[k] = Math.max(0, p.consCd[k] - dt);
    if (p.regenT > 0) { p.regenT -= dt; p.hp = Math.min(p.maxHp, p.hp + p.maxHp * p.regenPct * dt); }
    p.dashCd = Math.max(0, p.dashCd - dt);
    p.invuln = Math.max(0, p.invuln - dt);
    p.dodgeT = Math.max(0, (p.dodgeT || 0) - dt);
    p.parryT = Math.max(0, p.parryT - dt);
    p.parryCd = Math.max(0, p.parryCd - dt);
    p.chargeCd = Math.max(0, p.chargeCd - dt);
    p.riposteT = Math.max(0, p.riposteT - dt);
    p.stunT = Math.max(0, p.stunT - dt);
    if (p.comboT > 0) { p.comboT -= dt; if (p.comboT <= 0) { p.combo = 0; p.streak = 0; } }
    if (p.charging) {
      p.chargeT = Math.min(R.CHARGE.max, p.chargeT + dt);
      p.chargeHold += dt;
      if (p.chargeHold > R.CHARGE.holdLimit || p.stunT > 0) this.cancelCharge(p);
    }
    for (let i = 0; i < p.cds.length; i++) if (p.cds[i] > 0) p.cds[i] = Math.max(0, p.cds[i] - dt);
    if (p.cheats) {                           // options de triche de l'admin
      if (p.cheats.god) p.hp = p.maxHp;
      if (p.cheats.energy) p.energy = p.maxEnergy;
      if (p.cheats.nocd) { p.cds.fill(0); p.atkCd = 0; p.dashCd = 0; p.parryCd = 0; p.potCd = 0; }
    }
    if (p.rageT > 0) p.rageT -= dt;
    if (p.warT > 0) p.warT -= dt;
    if (p.shieldT > 0) { p.shieldT -= dt; if (p.shieldT <= 0) p.shield = 0; }
    if (p.slowT > 0) p.slowT -= dt;
    // mouvement
    if (p.lgT > 0) {
      const step = Math.min(dt, p.lgT);
      const d = p.lgDist * step / 0.16;
      this.walk(p, p.x + Math.cos(p.lgA) * d, p.y + Math.sin(p.lgA) * d);
      p.lgT -= dt;
    } else if (p.dashT > 0) {
      const sp = R.DODGE.dist / R.DODGE.dur;
      const step = Math.min(dt, p.dashT);
      this.walk(p, p.x + p.dashDx * sp * step, p.y + p.dashDy * sp * step);
      p.dashT -= dt;
    } else {
      const bonus = p.st.spd + (p.rageT > 0 ? R.SKILL_DEFS.rage.spd : 0);
      const slow = p.slowT > 0 ? 1 - p.slowAmt : 1;
      const act = p.stunT > 0 ? 0 : p.charging ? R.CHARGE.moveMult : p.parryT > 0 ? R.PARRY.moveMult : 1;
      const speed = R.PLAYER_SPEED * (1 + bonus / 100) * slow * act * (p.riding ? ({ wolf: 1.6, golem: 1.35 }[p.rideKind] || 1.85) : 1) * (p.cheats && p.cheats.speed ? 2.2 : 1);
      this.walk(p, p.x + p.input.mx * speed * dt, p.y + p.input.my * speed * dt);
    }
    const dc = hyp(p.x, p.y), lim = this.R - p.r - 6;
    if (dc > lim) { p.x *= lim / dc; p.y *= lim / dc; }
    this.vertical(p, dt);
    // attaque automatique tant que le clic est maintenu
    const safe = this.inSafe(p);
    if (p.input.atk && p.atkCd <= 0 && !safe && p.stunT <= 0 && p.parryT <= 0 && !p.charging && p.reloadT <= 0) this.playerAttack(p);
    // r\u00e9g\u00e9n\u00e9ration
    p.energy = Math.min(p.maxEnergy, p.energy + 14 * (p.pas.energyRegen || 1) * dt);
    if (p.pas.regen && !safe) p.hp = Math.min(p.maxHp, p.hp + p.maxHp * p.pas.regen * dt);   // arbre : Trousse de secours
    if (safe) p.hp = Math.min(p.maxHp, p.hp + p.maxHp * 0.1 * dt);
    else if (this.time - p.lastDmgT > 5) p.hp = Math.min(p.maxHp, p.hp + p.maxHp * 0.012 * dt);
  }

  sendSnapshots() {
    const vr = C.VIEW_RADIUS;
    const mmNow = this.tickNo % 10 === 0;
    let mmPlayers = null;
    if (mmNow) {
      mmPlayers = [];
      for (const q of this.players.values()) if (q.alive) mmPlayers.push([Math.round(q.x), Math.round(q.y), q.id]);
    }
    const bs = this.boss && this.monsters.has(this.boss.id)
      ? { n: this.boss.d.name, k: MONSTER_KEYS.indexOf(this.boss.type), h: Math.ceil(this.boss.hp), H: this.boss.maxHp, x: Math.round(this.boss.x), y: Math.round(this.boss.y), l: this.boss.level }
      : null;
    for (const p of this.players.values()) {
      const pl = [], mo = [], pr = [], ev = [];
      const seen = new Set();
      for (const q of this.players.values()) {
        if (q === p) continue;
        if (hyp(q.x - p.x, q.y - p.y) > vr) continue;
        seen.add(q.id);
        const e = {
          i: q.id, x: Math.round(q.x), y: Math.round(q.y), z: Math.round(q.h || 0), a: Math.round(q.aim * 100) / 100, h: Math.ceil(q.hp), H: q.maxHp, l: q.level, v: q.vis,
          f: (q.alive ? 0 : 1) | (q.invuln > 0 ? 2 : 0) | (q.rageT > 0 ? 4 : 0) | (q.slowT > 0 ? 8 : 0) | (q.parryT > 0 ? 16 : 0) | (q.stunT > 0 ? 32 : 0) | (q.shield > 0 ? 64 : 0) | (q.warT > 0 ? 128 : 0),
          cl: R.CLASS_IDS.indexOf(q.cls), sk: q.skin | 0, sc: q.skinColor | 0,
        };
        if (this.mode === 'story' && q.story && q.story.cls) { e.sy = q.story.cls; e.sw = q.story.wpn; }   // histoire \u00e0 plusieurs : mod\u00e8le et arme de la classe
        if (q.smHash) e.sm = q.smHash;
        if (q.charging) e.ch = Math.round((q.chargeT / R.CHARGE.max) * 100);
        if (!p.knownPl.has(q.id)) { e.n = q.name; p.knownPl.add(q.id); }
        pl.push(e);
      }
      for (const id of p.knownPl) if (!seen.has(id)) p.knownPl.delete(id);
      for (const m of this.monsters.values()) {
        if (hyp(m.x - p.x, m.y - p.y) > vr + m.r) continue;
        mo.push({
          i: m.id, t: MONSTER_KEYS.indexOf(m.type), x: Math.round(m.x), y: Math.round(m.y), a: Math.round(m.ang * 100) / 100,
          h: Math.ceil(m.hp), H: m.maxHp, l: m.level,
          s: m.state === 'wind' ? 2 : m.state === 'rec' || m.state === 'dash' ? 3 : m.target ? 1 : 0,
          w: m.state === 'wind' ? Math.round((1 - m.windT / m.windMax) * 100) / 100 : 0,
          c: (m.champion ? 1 : 0) | (m.d.tier === 'boss' ? 2 : 0) | (m.enraged ? 4 : 0) | (m.slowT > 0 ? 8 : 0) | (m.minion ? 16 : 0) | (m.d.tier === 'elite' ? 32 : 0) | (m.stunT > 0 ? 64 : 0),
          af: m.afI || undefined, sh: m.mshield > 0 ? Math.ceil(m.mshield) : undefined,
        });
      }
      for (const b of this.projectiles) {
        if (hyp(b.x - p.x, b.y - p.y) > vr) continue;
        pr.push({ i: b.id, x: Math.round(b.x), y: Math.round(b.y), a: Math.round(b.a * 100) / 100, k: b.pr, r: b.r, z: Math.round(b.z), e: Math.round(Math.atan2(b.vz, b.speed) * 100) / 100 });
      }
      for (const e of this.events) {
        if (hyp(e.x - p.x, e.y - p.y) <= vr + 300) ev.push(e);
      }
      const snap = {
        t: 's', k: this.tickNo,
        you: {
          x: Math.round(p.x * 10) / 10, y: Math.round(p.y * 10) / 10, z: Math.round(p.h || 0), jm: p.jm | 0, ca: p.climb ? Math.round(p.climb.ang * 100) / 100 : undefined, h: Math.ceil(p.hp), H: p.maxHp,
          en: Math.floor(p.energy), E: p.maxEnergy,
          cd: p.cds.map((c) => Math.round(c * 10) / 10), pot: Math.round(p.potCd * 10) / 10, cc: [p.consCd.adren || 0, p.consCd.plate || 0, p.consCd.ration || 0, p.consCd.drink || 0].map((x) => Math.round(x)), dash: Math.round(p.dashCd * 10) / 10,
          rd: p.riding ? 1 : 0, rk: p.riding ? (p.rideKind || 'kitsune') : undefined, dead: p.alive ? 0 : 1, rt: Math.round(p.respawnT * 10) / 10, inv: p.invuln > 0 ? 1 : 0,
          rage: p.rageT > 0 ? Math.round(p.rageT * 10) / 10 : 0, slow: p.slowT > 0 ? 1 : 0,
          gd: Math.round(p.parryT * 100) / 100, pcd: Math.round(p.parryCd * 10) / 10, rip: Math.round(p.riposteT * 10) / 10,
          cmb: p.combo, str: p.streak, cmt: Math.round(Math.max(0, p.comboT) * 10) / 10,
          chg: p.charging ? Math.round((p.chargeT / R.CHARGE.max) * 100) : -1, ccd: Math.round(p.chargeCd * 10) / 10, stn: Math.round(p.stunT * 10) / 10,
          v: p.vis,
          shd: p.shield > 0 ? Math.ceil(p.shield) : 0, war: p.warT > 0 ? Math.round(p.warT * 10) / 10 : 0,
        },
        pl, mo, pr, ev, bs,
      };
      if (mmNow) snap.mm = mmPlayers;
      if (this.decorateSnap) this.decorateSnap(p, snap);
      p.send(snap);
      if (p.meDirty && this.tickNo % 5 === 0) {
        p.meDirty = false;
        p.send({ t: 'me', me: p.me() });
      }
      if (p.questDirty && this.tickNo % 10 === 0) {
        p.questDirty = false;
        p.send(Quests.view(p));
      }
    }
  }

  autosave(dt) {
    this.saveT += dt;
    if (this.saveT < 2) return;
    this.saveT = 0;
    const now = Date.now();
    const every = C.AUTOSAVE_SEC * 1000;
    for (const p of this.players.values()) {
      // enregistrement imm\u00e9diat apr\u00e8s un gain de niveau, sinon toutes les AUTOSAVE_SEC secondes
      if (p.dirty && (p.urgent || now - p.lastSave > every)) {
        try { p.save(); if (this.mode === 'story') p.send({ t: 'saved' }); } catch (e) { console.error('Erreur de sauvegarde automatique', e); }
      }
    }
  }

  saveAll() {
    for (const p of this.players.values()) {
      try { p.save(); } catch (e) { console.error('Erreur de sauvegarde', e); }
    }
  }
}

Jo.exports = { World, MONSTER_KEYS };

})();});var cl=$((yp,ll)=>{"use strict";x();y();var mh=(Nt(),de(Ot)),re=Me(),Rn=we(),Fe=Qe(),{note:ye,sync:Qr}=Bt(),Zo=(r,e,t)=>{let s=Math.floor(Number(r));return Number.isFinite(s)&&s>=e&&s<=t?s:null},ur={potion:{name:"Trousse de soins",res:"potions",per:1,price:re.potionPrice,cap:99,packs:[[1,0],[10,.1],[25,.15]],desc:"Rend 40% de vos PV (touche E). 99 maximum."},cons_adren:{name:re.CONSUMABLES.adren.name,res:"adren",per:1,price:re.CONSUMABLES.adren.price,cap:99,packs:[[1,0],[5,.05],[10,.1]],desc:re.CONSUMABLES.adren.desc},cons_plate:{name:re.CONSUMABLES.plate.name,res:"plates",per:1,price:re.CONSUMABLES.plate.price,cap:99,packs:[[1,0],[5,.05],[10,.1]],desc:re.CONSUMABLES.plate.desc},cons_ration:{name:re.CONSUMABLES.ration.name,res:"rations",per:1,price:re.CONSUMABLES.ration.price,cap:99,packs:[[1,0],[5,.05],[10,.1]],desc:re.CONSUMABLES.ration.desc},cons_drink:{name:re.CONSUMABLES.drink.name,res:"drinks",per:1,price:re.CONSUMABLES.drink.price,cap:99,packs:[[1,0],[5,.05],[10,.1]],desc:re.CONSUMABLES.drink.desc},stone:{name:"Pierre d'am\xE9lioration",res:"stones",per:1,price:re.stonePrice,cap:9999,packs:[[1,0],[10,.1],[25,.15]],desc:"Indispensable \xE0 la forge pour am\xE9liorer un objet."},mat:{name:"Lot de 10 mat\xE9riaux",res:"materials",per:10,price:re.materialsPrice10,cap:99999,packs:[[1,0],[5,.1],[10,.15]],desc:"Pour fabriquer des objets \xE0 la forge."},crystal:{name:"Cristal",res:"crystals",per:1,price:r=>250+40*r,cap:99999,daily:10,packs:[[1,0],[5,.05]],desc:"Sert \xE0 reforger et \xE0 la fabrication avanc\xE9e. Limit\xE9 chaque jour."},relic:{name:"Relique",res:"relics",per:1,price:r=>4e3+600*r,cap:9999,daily:2,packs:[[1,0]],desc:"N\xE9cessaire \xE0 la fabrication mythique. Tr\xE8s limit\xE9 chaque jour."}},ph=Object.keys(ur),Ln=(r,e,t,s)=>Math.max(1,Math.floor(r.price(e)*t*(1-s))),Qo=()=>Math.floor(Date.now()/864e5);function el(r){return(!r.shopData||r.shopData.day!==Qo()||typeof r.shopData.bought!="object"||!r.shopData.bought)&&(r.shopData={day:Qo(),bought:{}}),r.shopData}var _n=(r,e)=>{let t=el(r).bought;return Object.hasOwn(t,e)?t[e]|0:0},tl=["armor","helmet","boots","ring","amulet"],rl=10,Jr=5,sl=12,nl=()=>Math.max(1,Rn.SHOP_ROTATION_MIN)*6e4,il=()=>Math.floor(Date.now()/nl()),gh=()=>Math.max(0,Math.ceil(((il()+1)*nl()-Date.now())/1e3)),yh=r=>mh.createHash("sha256").update(r).digest().readUInt32BE(0),On=r=>Math.ceil(Fe.sellValue(r)*rl),Nn=(r,e)=>Math.floor(re.potionPrice(r.level)*4*(e+1));function al(r,e,t){let s=r.level,n=Fe.withSeed(yh(`${r.id}:${e}:${t}`),()=>{let i=[Fe.pick(["armor","helmet","boots","amulet"]),...tl],a=i.map(()=>Fe.rollRarity({min:1,max:4,bias:2}));return Math.max(...a)<3&&(a[0]=3),i.map((o,l)=>Fe.generateItem({type:o,ilvl:s,rarity:a[l]}))});return{rot:e,rr:t,level:s,items:n,sold:new Set}}function In(r){let e=il();return(!r.stock||r.stock.rot!==e||r.stock.items.some(t=>re.ITEM_TYPES[t.ty]&&re.ITEM_TYPES[t.ty].slot==="weapon"))&&(r.stock=al(r,e,0)),r.stock}function xh(r,e){let t=Fe.slotOf(e),s=t==="ring"?["ring1","ring2"]:[t],n=null;for(let o of s){let l=r.equipped[o],c=l&&r.items.get(l);if(!c)return{empty:!0,cmp:null};let u=Fe.score(c);(n===null||u<n)&&(n=u)}let i=Fe.score(e),a=n>0?Math.round((i/n-1)*100):999;return{empty:!1,cmp:Math.max(-99,Math.min(999,a))}}function bh(r,e){for(let t of e)r.buyback.push({bid:++r.bbSeq,data:t.data,price:t.price});for(;r.buyback.length>sl;)r.buyback.shift()}function ol(r){let e=r.level,t=In(r);return{t:"shop",goods:ph.map(s=>{let n=ur[s];return{id:s,name:n.name,desc:n.desc,res:n.res,per:n.per,unit:n.price(e),have:r[n.res],cap:n.cap,packs:n.packs.map(([i,a])=>({q:i,d:a,cost:Ln(n,e,i,a),n:i*n.per})),daily:n.daily?{max:n.daily,left:Math.max(0,n.daily-_n(r,s))}:null}}),stock:{left:gh(),rr:t.rr,maxRr:Jr,rerollCost:t.rr>=Jr?null:Nn(r,t.rr),items:t.items.map((s,n)=>({i:n,it:Fe.toClient(-(n+1),s,null),price:On(s),sold:t.sold.has(n),...xh(r,s)}))},back:r.buyback.map(s=>({bid:s.bid,it:Fe.toClient(-1e3-s.bid,s.data,null),price:s.price})).reverse()}}var Ft=r=>r.send(ol(r)),wh=r=>{r.stock&&Ft(r)};function Mh(r,e){let t=e.what,s=e.qty;if(t==="mat10"&&(t="mat",s=1),typeof t!="string"||!Object.hasOwn(ur,t))return;let n=ur[t],[i,a]=n.packs.find(([c])=>c===s)||n.packs[0],o=i*n.per;if(r[n.res]+o>n.cap)return ye(r,`Maximum ${n.cap} (${n.name}).`);if(n.daily){let c=n.daily-_n(r,t);if(c<i)return ye(r,c<=0?`Limite du jour atteinte (${n.name} : ${n.daily} par jour).`:`Il ne reste que ${c} ${n.name} \xE0 acheter aujourd'hui.`)}let l=Ln(n,r.level,i,a);if(r.gold<l)return ye(r,`Il vous faut ${l} cr\xE9dits.`);r.gold-=l,r[n.res]+=o,n.daily&&(el(r).bought[t]=_n(r,t)+i),Qr(r),Ft(r)}function Eh(r,e){let t=Zo(e.i,0,tl.length);if(t===null)return;let s=In(r);if(s.sold.has(t))return ye(r,"Cet objet est d\xE9j\xE0 vendu.");if(r.inventoryCount()>=Rn.INVENTORY_SIZE)return ye(r,"Inventaire plein.");let n=s.items[t],i=On(n);if(r.gold<i)return ye(r,`Il vous faut ${i} cr\xE9dits.`);r.gold-=i,s.sold.add(t);let a=r.addItem(JSON.parse(JSON.stringify(n)));ye(r,`Achet\xE9 : ${n.nm}`),r.send({t:"bought",id:a}),Qr(r),Ft(r)}function Th(r){let e=In(r);if(e.rr>=Jr)return ye(r,"Le marchand n'a plus rien d'autre \xE0 proposer pour le moment.");let t=Nn(r,e.rr);if(r.gold<t)return ye(r,`Il vous faut ${t} cr\xE9dits.`);r.gold-=t,r.stock=al(r,e.rot,e.rr+1),Qr(r),Ft(r)}function kh(r,e){let t=Zo(e.bid,1,Number.MAX_SAFE_INTEGER),s=t===null?-1:r.buyback.findIndex(i=>i.bid===t);if(s<0)return ye(r,"Cet objet n'est plus disponible au rachat.");let n=r.buyback[s];if(r.inventoryCount()>=Rn.INVENTORY_SIZE)return ye(r,"Inventaire plein.");if(r.gold<n.price)return ye(r,`Il vous faut ${n.price} cr\xE9dits.`);r.gold-=n.price,r.buyback.splice(s,1),r.addItem(n.data),ye(r,`Rachet\xE9 : ${n.data.nm}`),Qr(r),Ft(r)}function vh(r,e){switch(e.t){case"shop":return Ft(r);case"buy":return Mh(r,e);case"buystock":return Eh(r,e);case"shopreroll":return Th(r);case"buyback":return kh(r,e);default:return}}var Sh=new Set(["shop","buy","buystock","shopreroll","buyback"]);ll.exports={handle:vh,ACTIONS:Sh,rememberSold:bh,refreshIfViewed:wh,view:ol,GOODS:ur,STOCK_MARKUP:rl,MAX_REROLLS:Jr,BUYBACK_MAX:sl,stockPrice:On,rerollCost:Nn,packCost:Ln}});var fl=$((wp,hl)=>{"use strict";x();y();var B=Me(),Ah=we(),le=Qe(),Ee=Je(),$e=cl(),_h=ar(),{note:C,sync:ae}=Bt(),et=(r,e,t)=>{let s=Math.floor(Number(r));return Number.isFinite(s)&&s>=e&&s<=t?s:null},ul=(r,e=100)=>{if(!Array.isArray(r)||r.length===0||r.length>e)return null;let t=[];for(let s of r){let n=et(s,1,Number.MAX_SAFE_INTEGER);if(n===null)return null;t.push(n)}return[...new Set(t)]};function dl(r,e){let t=[];for(let s of e){if(!r.items.has(s)||r.isEquipped(s))return null;t.push(s)}return t}function Rh(r,e){let t=et(e.id,1,Number.MAX_SAFE_INTEGER),s=t&&r.items.get(t);if(!s)return C(r,"Objet introuvable.");if(r.isEquipped(t))return;let n=le.requiredLevel(s);if(r.level<n)return C(r,`Niveau ${n} requis pour \xE9quiper cet objet.`);let i=le.slotOf(s);i==="ring"&&(i=r.equipped.ring1?r.equipped.ring2?e.slot==="ring2"?"ring2":"ring1":"ring2":"ring1");let a=r.equipped[i];Ee.tx(()=>{a&&Ee.setEquipped(r.id,a,null),Ee.setEquipped(r.id,t,i)}),r.equipped[i]=t,r.recompute(),ae(r),$e.refreshIfViewed(r)}function Lh(r){let e={};for(let[i,a]of r.items){if(r.level<le.requiredLevel(a))continue;let o=le.slotOf(a);(e[o]=e[o]||[]).push({id:i,sc:le.score(a)})}let t={};for(let i of["weapon","armor","helmet","boots","amulet"]){let a=(e[i]||[]).sort((o,l)=>l.sc-o.sc);a.length&&(t[i]=a[0].id)}let s=(e.ring||[]).sort((i,a)=>a.sc-i.sc);s[0]&&(t.ring1=s[0].id),s[1]&&(t.ring2=s[1].id);let n=0;Ee.tx(()=>{for(let i of B.EQUIP_SLOTS){let a=t[i],o=r.equipped[i];!a||a===o||r.isEquipped(a)||(o&&Ee.setEquipped(r.id,o,null),Ee.setEquipped(r.id,a,i),r.equipped[i]=a,n++)}}),r.recompute(),ae(r),$e.refreshIfViewed(r),C(r,n?`Meilleur \xE9quipement mis en place (${n} changement${n>1?"s":""}).`:"Tu portes d\xE9j\xE0 le meilleur \xE9quipement.")}function Oh(r,e){let t=e.slot;if(!(!B.EQUIP_SLOTS.includes(t)||!r.equipped[t])){if(r.inventoryCount()>=Ah.INVENTORY_SIZE)return C(r,"Inventaire plein.");Ee.setEquipped(r.id,r.equipped[t],null),delete r.equipped[t],r.recompute(),ae(r),$e.refreshIfViewed(r)}}function Nh(r,e){let t=ul(e.ids),s=t&&dl(r,t);if(!s)return C(r,"S\xE9lection invalide (les objets \xE9quip\xE9s ne peuvent pas \xEAtre vendus).");let n=0,i=[];Ee.tx(()=>{for(let a of s){let o=r.items.get(a),l=le.sellValue(o);n+=l,i.push({data:o,price:l}),r.removeItem(a)}}),r.gold+=n,$e.rememberSold(r,i),C(r,`Vendu ${s.length} objet(s) pour ${n} cr\xE9dits.`),ae(r),$e.refreshIfViewed(r)}function Ih(r,e){let t=et(e.r,0,3);if(t===null)return;let s=[...r.items.keys()].filter(a=>!r.isEquipped(a)&&r.items.get(a).r<=t);if(!s.length)return C(r,"Aucun objet \xE0 vendre.");let n=0,i=[];Ee.tx(()=>{for(let a of s){let o=r.items.get(a),l=le.sellValue(o);n+=l,i.push({data:o,price:l}),r.removeItem(a)}}),r.gold+=n,$e.rememberSold(r,i),C(r,`Vendu ${s.length} objet(s) pour ${n} cr\xE9dits.`),ae(r),$e.refreshIfViewed(r)}function Ch(r,e){let t=ul(e.ids),s=t&&dl(r,t);if(!s)return C(r,"S\xE9lection invalide.");let n=0,i=0;Ee.tx(()=>{for(let a of s){let o=le.salvageYield(r.items.get(a));n+=o.materials,i+=o.crystals,r.removeItem(a)}}),r.materials+=n,r.crystals+=i,C(r,`D\xE9mantel\xE9 : +${n} mat\xE9riaux${i?`, +${i} cristaux`:""}.`),ae(r)}function Dh(r,e){let t=et(e.id,1,Number.MAX_SAFE_INTEGER),s=t&&r.items.get(t);if(!s)return C(r,"Objet introuvable.");if(s.up>=B.MAX_UPGRADE)return C(r,`Niveau d'am\xE9lioration maximal (+${B.MAX_UPGRADE}).`);let n=le.upgradeCost(s);if(r.gold<n.gold)return C(r,`Il vous faut ${n.gold} cr\xE9dits.`);if(r.stones<n.stones)return C(r,`Il vous faut ${n.stones} pierre(s) d'am\xE9lioration.`);r.gold-=n.gold,r.stones-=n.stones,_h.progress(r,"upgrade");let i=Math.random()<n.chance;i&&(s.up++,Ee.updateItem(r.id,t,s),r.isEquipped(t)&&r.recompute()),r.send({t:"forge",kind:"up",ok:i,id:t,up:s.up}),ae(r)}function Ph(r,e){let t=et(e.id,1,Number.MAX_SAFE_INTEGER),s=t&&r.items.get(t);if(!s)return C(r,"Objet introuvable.");if(!s.a.length)return C(r,"Cet objet n'a aucun bonus \xE0 reforger.");let n=le.reforgeCost(s);if(r.gold<n.gold)return C(r,`Il vous faut ${n.gold} cr\xE9dits.`);if(r.crystals<n.crystals)return C(r,`Il vous faut ${n.crystals} cristaux.`);r.gold-=n.gold,r.crystals-=n.crystals,le.reroll(s),Ee.updateItem(r.id,t,s),r.isEquipped(t)&&r.recompute(),r.send({t:"forge",kind:"reforge",ok:!0,id:t}),ae(r)}function Bh(r,e){if(typeof e.k!="string"||!Object.hasOwn(B.WEAPON_MODS,e.k))return;let t=r.wpn.mods[e.k]|0;if(t>=B.WEAPON_MOD_MAX)return C(r,"Ce composant est d\xE9j\xE0 au maximum.");if(t>=B.weaponModCap(r.level))return C(r,`Ton niveau limite ce composant au rang ${B.weaponModCap(r.level)} : monte de niveau pour aller plus loin.`);let s=B.weaponModCost(t,r.level);if(r.gold<s.gold)return C(r,`Il vous faut ${s.gold} cr\xE9dits.`);if(r.materials<s.mat)return C(r,`Il vous faut ${s.mat} mat\xE9riaux.`);r.gold-=s.gold,r.materials-=s.mat,r.wpn.mods[e.k]=t+1,r.dirty=!0,r.recompute(),r.send({t:"forge",kind:"wmod",ok:!0,k:e.k,rank:t+1}),ae(r)}function Uh(r,e){if(!(typeof e.ty!="string"||!Object.hasOwn(B.WEAPONS,e.ty)||e.ty==="none"||e.ty==="sword")){if(r.level<(B.WEAPON_UNLOCK[e.ty]||1))return C(r,`Cette arme se d\xE9bloque au niveau ${B.WEAPON_UNLOCK[e.ty]}.`);r.weaponType()!==e.ty&&(r.wpn.ty=e.ty,r.dirty=!0,r.recompute(),r.ammo=r.wst.mag,r.reloadT=0,C(r,`Arme \xE9quip\xE9e : ${B.ITEM_TYPES[e.ty].name}.`),ae(r))}}function qh(r,e){let t=typeof e.id=="string"?r.kit.findIndex(u=>u.id===e.id):-1;if(t<0)return;let s=r.kit[t],n=B.SLOT_UNLOCK[t];if(r.level<n)return C(r,`Niveau ${n} requis.`);let i=et(e.n,1,1e3)||1,a=r.skills[s.id]|0,o=Math.min(i,r.skillPoints,B.MAX_SKILL_RANK-a);if(o<=0)return C(r,r.skillPoints<=0?"Aucun point de comp\xE9tence disponible.":"Rang maximal atteint.");r.skills[s.id]=a+o,r.skillPoints-=o;let l=B.skillTier(a),c=B.skillTier(a+o);c>l&&C(r,`\xC9volution ! ${s.name||s.id} passe au palier ${B.TIER_NAMES[c-1]}.`),ae(r)}function jh(r,e){if(typeof e.k!="string"||!B.STAT_IDS.includes(e.k))return;let t=et(e.n,1,1e3)||1,s=B.TREE[e.k],n=0,i="";for(;n<t;){if(r.statPointsFree()<s.cost){i="Aucun point de comp\xE9tence disponible.";break}if(i=B.treeBlock(r.alloc,e.k,r.level),i)break;r.alloc[e.k]=(r.alloc[e.k]|0)+1,n++}if(!n)return C(r,i||"Impossible.");r.recompute(),ae(r)}function Fh(r,e){let t=e.id;if(!(typeof t!="string"||!Object.hasOwn(B.ELEMENTS,t))&&r.element!==t){if(r.level<B.ELEMENT_UNLOCKS[t])return C(r,`L'\xE9l\xE9ment ${B.ELEMENTS[t].name} se d\xE9bloque au niveau ${B.ELEMENT_UNLOCKS[t]}.`);if(r.element){let s=B.elementPrice(r.level);if(r.gold<s)return C(r,`Il faut ${s} cr\xE9dits pour changer d'\xE9l\xE9ment.`);r.gold-=s}r.element=t,r.elRanks[t]||(r.elRanks[t]=1),C(r,`\xC9l\xE9ment actif : ${B.ELEMENTS[t].name} (rang ${r.elRanks[t]}).`),ae(r)}}function $h(r,e){let t=e.id;if(typeof t!="string"||!Object.hasOwn(B.ELEMENTS,t))return;let s=Math.max(1,Math.min(10,e.n|0||1)),n=0,i="";if(!r.elRanks[t])return C(r,"Choisis d'abord cet \xE9l\xE9ment.");if(r.elRanks[t]>=r.level)return C(r,"Rang maximum pour ton niveau : monte de niveau pour am\xE9liorer cet \xE9l\xE9ment (rang \u2264 niveau).");for(;n<s&&r.elRanks[t]<B.ELEMENT_MAX_RANK&&r.elRanks[t]<r.level;){let a=B.elementUpCost(r.elRanks[t]);if(r.gold<a.gold){i=`Il faut ${a.gold} cr\xE9dits.`;break}if(r.crystals<a.crystals){i=`Il faut ${a.crystals} cristaux.`;break}if(r.relics<a.relics){i=`Il faut ${a.relics} relique pour franchir ce palier.`;break}r.gold-=a.gold,r.crystals-=a.crystals,r.relics-=a.relics,r.elRanks[t]++,n++,B.ELEMENT_MILESTONES.includes(r.elRanks[t])&&C(r,`\xC9volution ! ${B.ELEMENTS[t].name} atteint le rang ${r.elRanks[t]} : nouveau pouvoir d\xE9bloqu\xE9.`)}if(!n)return C(r,i||"Rang maximum atteint.");n>0&&B.ELEMENT_MILESTONES.includes(r.elRanks[t])||C(r,`${B.ELEMENTS[t].name} : rang ${r.elRanks[t]}.`),r.recompute(),ae(r)}function Hh(r){if(r.statPointsSpent()<=0)return C(r,"Aucun point \xE0 r\xE9initialiser.");let e=B.respecPrice(r.level);if(r.gold<e)return C(r,`Il faut ${e} cr\xE9dits pour r\xE9initialiser tes points.`);r.gold-=e,r.alloc={},r.recompute(),C(r,"Points r\xE9initialis\xE9s : tu peux les r\xE9partir \xE0 nouveau."),ae(r)}function Kh(r,e){let t=e.c;if(typeof t!="string"||!Object.hasOwn(B.CLASSES,t))return;if(t===r.cls)return C(r,"Vous \xEAtes d\xE9j\xE0 de cette classe.");if(!r.world||!r.world.inSafe(r)||!r.alive)return C(r,"Rendez-vous \xE0 la Base (le cercle dor\xE9 au centre) pour changer de classe.");let s=r.classChanges===0?0:B.classChangeCost(r.level);if(r.gold<s)return C(r,`Il vous faut ${s} cr\xE9dits.`);r.gold-=s;let n=B.CLASSES[t],i=0;for(let a of Object.keys(r.skills))n.kit.includes(a)||(i+=r.skills[a]|0,delete r.skills[a]);r.skillPoints+=i,r.cls=t,r.cl=n,r.kit=n.kit.map(a=>B.SKILL_DEFS[a]),r.classChanges++,r.world.resetSkillState(r),r.cds.fill(0),r.rageT=0,r.recompute(),r.hp=Math.min(r.hp,r.maxHp),C(r,`Vous \xEAtes maintenant ${n.name}.`+(i?` ${i} point(s) de comp\xE9tence r\xE9cup\xE9r\xE9(s).`:"")),r.urgent=!0,ae(r)}function zh(r,e){let t=et(e.id,1,Number.MAX_SAFE_INTEGER),s=t&&r.items.get(t);s&&r.send({t:"quote",id:t,up:s.up>=B.MAX_UPGRADE?null:le.upgradeCost(s),rf:s.a.length?le.reforgeCost(s):null,sell:le.sellValue(s),salvage:le.salvageYield(s)})}function Yh(r,e){switch(e.t){case"element":return Fh(r,e);case"elup":return $h(r,e);case"equip":return Rh(r,e);case"unequip":return Oh(r,e);case"equipbest":return Lh(r);case"sell":return Nh(r,e);case"sellall":return Ih(r,e);case"salvage":return Ch(r,e);case"upgrade":return Dh(r,e);case"reforge":return Ph(r,e);case"wmod":return Bh(r,e);case"wpick":return Uh(r,e);case"learn":return qh(r,e);case"stat":return jh(r,e);case"respec":return Hh(r);case"class":return Kh(r,e);case"quote":return zh(r,e);default:return $e.ACTIONS.has(e.t)?$e.handle(r,e):void 0}}var Gh=new Set(["element","elup","equip","unequip","equipbest","sell","sellall","salvage","upgrade","reforge","wmod","wpick","learn","stat","respec","class","quote",...$e.ACTIONS]);hl.exports={handle:Yh,ACTIONS:Gh}});var gl=$((kp,pl)=>{"use strict";x();y();var tt=Je(),Tp=Qe(),Cn=Me(),{note:Dn,sync:Pn}=Bt(),ml=String(w.env.ADMIN_NAME||"zaz").toLowerCase(),Wh=String(w.env.ADMIN_CODE||"123456"),Vh=5,Xh=300*1e3,Bn=r=>({id:r.id,name:r.name,level:r.level,cls:r.cls,gold:r.gold|0,crystals:r.crystals|0,items:r.clientItems()}),Jh=r=>r.isAdmin===!0&&String(r.name).toLowerCase()===ml,rt=(r,e)=>console.log(`[ADMIN ${r.name}] ${e}`);function Qh(r,e,t){let s=i=>r.send({t:"admin",...i});if(e.t==="admin_login")return String(r.name).toLowerCase()!==ml?s({ok:!1,m:"Ce compte n'est pas administrateur."}):r.adminLockUntil&&Date.now()<r.adminLockUntil?s({ok:!1,m:"Trop d'essais : r\xE9essaie dans quelques minutes."}):String(e.code)===Wh?(r.isAdmin=!0,r.adminFails=0,rt(r,"connexion admin"),s({ok:!0,login:!0,cheats:r.cheats||{}})):(r.adminFails=(r.adminFails|0)+1,r.adminFails>=Vh&&(r.adminLockUntil=Date.now()+Xh,r.adminFails=0),s({ok:!1,m:"Code incorrect."}));if(!Jh(r))return s({ok:!1,m:"Acc\xE8s refus\xE9.",denied:!0});r.cheats||(r.cheats={});let n=i=>t().find(a=>a.id===Number(i));switch(e.t){case"admin_list":return s({ok:!0,players:t().map(i=>({id:i.id,name:i.name,level:i.level,cls:i.cls,power:i.power|0,gold:i.gold|0,crystals:i.crystals|0,mode:i.world?i.world.mode:"",items:i.items.size})).sort((i,a)=>i.name.localeCompare(a.name))});case"admin_view":{let i=n(e.pid);return s(i?{ok:!0,view:Bn(i)}:{ok:!1,m:"Joueur introuvable (hors ligne ?)."})}case"admin_del":{let i=n(e.pid),a=Number(e.iid);if(!i||!i.items.has(a))return s({ok:!1,m:"Objet introuvable."});let o=i.items.get(a),l=i.slotOfItem(a);return l&&(tt.setEquipped(i.id,a,null),delete i.equipped[l]),i.removeItem(a),i.recompute(),i.hp=Math.min(i.hp,i.maxHp),Pn(i),Dn(i,"Un administrateur a retir\xE9 un objet de ton \xE9quipement."),rt(r,`supprime \xAB ${o.nm} \xBB (${Cn.RARITIES[o.r]?Cn.RARITIES[o.r].name:o.r}) de ${i.name}`),s({ok:!0,deleted:a,view:Bn(i)})}case"admin_delall":{let i=n(e.pid);if(!i)return s({ok:!1,m:"Joueur introuvable."});let a=e.scope==="bag",o=0;for(let l of[...i.items.keys()]){let c=i.slotOfItem(l);c&&a||(c&&(tt.setEquipped(i.id,l,null),delete i.equipped[c]),i.removeItem(l),o++)}return i.recompute(),i.hp=Math.min(i.hp,i.maxHp),Pn(i),Dn(i,"Un administrateur a retir\xE9 ton \xE9quipement."),rt(r,`supprime ${o} objets de ${i.name} (${a?"sac":"tout"})`),s({ok:!0,view:Bn(i)})}case"admin_kick":case"admin_ban":{let i=n(e.pid);if(!i)return s({ok:!1,m:"Joueur introuvable (hors ligne ?)."});if(i.id===r.id)return s({ok:!1,m:"Tu ne peux pas te faire \xE7a \xE0 toi-m\xEAme."});let a=e.t==="admin_ban",o=String(e.reason||"").slice(0,80);a&&tt.setBan(i.id,!0,o),i.send({t:"kicked",m:a?"Tu as \xE9t\xE9 banni"+(o?" : "+o:"."):"Tu as \xE9t\xE9 expuls\xE9 par un administrateur."}),i.world.removePlayer(i);try{i.ws.close(4002,a?"banni":"expuls\xE9")}catch{}return rt(r,`${a?"BANNIT":"expulse"} ${i.name}${o?" ("+o+")":""}`),s({ok:!0,m:`${i.name} ${a?"banni":"expuls\xE9"}.`,bans:tt.listBans(),refresh:!0})}case"admin_cheat":{let i=String(e.k);return["god","energy","nocd","onehit","speed","aim"].includes(i)?(r.cheats[i]=!!e.v,rt(r,`triche ${i} = ${r.cheats[i]}`),s({ok:!0,cheats:r.cheats,m:`${i} : ${r.cheats[i]?"activ\xE9":"d\xE9sactiv\xE9"}`})):s({ok:!1,m:"Option inconnue."})}case"admin_self":{let i=String(e.a),a=Math.max(1,Math.min(100,Number(e.n)|0||1));if(i==="heal")r.hp=r.maxHp,r.energy=r.maxEnergy,r.meDirty=!0;else if(i==="gold")r.gold+=1e5;else if(i==="crystals")r.crystals+=100,r.relics+=10,r.materials+=500,r.stones+=50;else if(i==="level")for(let o=0;o<a;o++)r.gainXp(Cn.xpToNext(r.level)-r.xp);else if(i==="sp")r.skillPoints+=20;else if(i==="clear"){let o=r.world,l=0;for(let c of[...o.monsters.values()])c.hp>0&&!c.dead&&(o.applyDamage(r,c,c.hp+1,!1,{noElem:!0},o.attOf(r)),l++);Dn(r,`${l} monstre(s) \xE9limin\xE9(s).`)}else return s({ok:!1,m:"Action inconnue."});return r.recompute(),r.dirty=!0,Pn(r),rt(r,`action ${i}`),s({ok:!0,m:"Fait."})}case"admin_bans":return s({ok:!0,bans:tt.listBans()});case"admin_unban":{let i=tt.getAccountByName(String(e.name||""));return i?(tt.setBan(i.id,!1),rt(r,`d\xE9bannit ${i.username}`),s({ok:!0,m:`${i.username} d\xE9banni.`,bans:tt.listBans()})):s({ok:!1,m:"Compte introuvable."})}case"admin_say":{let i=String(e.text||"").replace(/[\r\n]+/g," ").trim().slice(0,140);if(!i)return s({ok:!1,m:"Message vide."});for(let a of t())a.send({t:"chat",n:"",m:"\u{1F4E2} ANNONCE : "+i,sys:1}),a.send({t:"note",m:"\u{1F4E2} "+i});return rt(r,`annonce : ${i}`),s({ok:!0,m:"Annonce envoy\xE9e."})}default:return}}pl.exports={handle:Qh}});var wl=$((_p,bl)=>{"use strict";x();y();var yl=we(),st=Je(),Ap=Qe(),Zh=[{key:"level",label:"Niveau",ok:r=>r.level>=5},{key:"power",label:"Puissance",ok:r=>r.power>=300},{key:"pvp",label:"Meilleur combattant",ok:r=>r.pvpKills>=1},{key:"monsters",label:"Chasseur de monstres",ok:r=>r.monsters>=50}],ef=[{crystals:100,relics:3,stones:30,rarity:6,text:"1re place"},{crystals:60,relics:2,stones:20,rarity:5,text:"2e place"},{crystals:30,relics:1,stones:10,rarity:4,text:"3e place"}];function tf(r,e,t,s){let n=r.players.get(e.id),i=`\u{1F3C5} R\xE9compense \xAB ${s} \xBB (${t.text}) : +${t.crystals} cristaux, +${t.relics} reliques, +${t.stones} pierres !`;n?(n.crystals+=t.crystals,n.relics+=t.relics,n.stones+=t.stones,n.send({t:"loot",xp:0,gold:0,mat:0,stones:t.stones,crystals:t.crystals,relics:t.relics,items:[],sold:0,from:"R\xE9compense du classement"}),n.send({t:"note",m:i}),n.meDirty=!0,n.dirty=!0,n.save()):st.tx(()=>{st.db.prepare("UPDATE players SET crystals = crystals + ?, relics = relics + ?, stones = stones + ? WHERE account_id = ?").run(t.crystals,t.relics,t.stones,e.id),st.addMail(e.id,i)})}function xl(r){let e=[];for(let t of Zh)st.leaderboard(t.key,3).forEach((n,i)=>{t.ok(n)&&(tf(r,n,ef[i],t.label),i===0&&e.push(`${t.label} : ${n.name}`))});e.length&&r.system(`\u{1F3C5} R\xE9compenses des classements distribu\xE9es ! ${e.join(" \xB7 ")}`)}function rf(r){let e=Date.now(),t=Number(st.getMeta("next_reward",0));if(!t){st.setMeta("next_reward",e+yl.REWARD_INTERVAL*1e3);return}e<t||(st.setMeta("next_reward",e+yl.REWARD_INTERVAL*1e3),xl(r))}var sf=()=>Number(st.getMeta("next_reward",0));bl.exports={check:rf,distribute:xl,nextRewardAt:sf}});var zn=$((Op,_l)=>{"use strict";x();y();var __penv=w.env;(()=>{'use strict';
// ============================================================
//  MODE HISTOIRE : le village de Yoruzato (monde ouvert), les personnages et les missions.
//  Unit\u00e9s du serveur : 1 unit\u00e9 = 2 cm. La ville est une grille de blocs de 700x700 s\u00e9par\u00e9s par des rues de 500.
//  Les rues passent par x = 0 et y = 0 : deux grandes avenues se croisent sur la place centrale.
// ============================================================
const K = 1.0;                // \u00e9chelle du plan (1 = taille d'origine ; la ville est agrandie en ajoutant des quartiers, pas en grossissant les objets)
const CITY_R = Math.round(24000 * K);         // rayon de la zone de jeu (couvre Yoruzato et Shirogane ; tout le reste est mur)
const GATE = { x: 0, y: Math.round(-2350 * K), r: Math.round(700 * K) };   // esplanade de la Porte de l'Ombre

// Zones praticables (rectangles x0, y0, x1, y1). Tout le reste est mur / immeuble.
// Une grande avenue nord-sud (10 m), une rue est-ouest, trois petites places (porte, march\u00e9, ruelles) et deux impasses.
const WALK_RAW = [
  [-300, -2900, 300, 1700],       // avenue principale (12 m)
  [-2700, -300, 2700, 300],       // rue transversale
  [-1000, -2900, 1000, -1900],    // esplanade de la Porte (nord)
  [1500, -700, 2700, 700],        // March\u00e9 aux lanternes (est)
  [-2700, -500, -1700, 500],      // Ruelles de la Pluie (ouest)
  [-500, 1000, 500, 1700],        // d\u00e9part (sud)
  [300, -1400, 1100, -1100],      // impasse est
  [-1100, 500, -300, 800],        // impasse ouest
  // ---- grande extension de la ville (nouveaux quartiers est, ouest et sud) ----
  [-300, 1700, 300, 4400],        // l'avenue continue vers le sud
  [2700, -300, 6000, 300],        // la rue transversale continue vers l'est
  [-6000, -300, -2700, 300],      // ... et vers l'ouest
  [4200, -2500, 4800, 4400],      // grande rue nord-sud est
  [-4800, -2500, -4200, 4400],    // grande rue nord-sud ouest
  [-4800, 3800, 4800, 4400],      // grande rue est-ouest du sud
  [1800, 1700, 2400, 3800],       // rue secondaire sud-est
  [-2400, 1700, -1800, 3800],     // rue secondaire sud-ouest
];
const sc4 = (r) => r.map((v) => Math.round(v * K));
// ---------------------------------------------------------------
//  DEUXI\u00c8ME VILLE : Shirogane, grande ville d'immeubles au sud, reli\u00e9e \u00e0 Yoruzato par une longue route de campagne.
//  Cinq avenues nord-sud et cinq avenues est-ouest (largeur 12 m), seize \u00eelots d'immeubles, une place centrale.
// ---------------------------------------------------------------
const C2_AVX = [-5400, -2700, 0, 2700, 5400];
const C2_AVY = [10300, 12700, 15100, 17500, 19900];
const C2_ROAD = [-300, 4400, 300, 10000];                  // la route de campagne : de l'avenue sud de Yoruzato aux portes de Shirogane
const C2_PLAZA = [300, 13000, 2400, 14800];                // place de la Lune (au centre)
const C2_WALK = [C2_ROAD, C2_PLAZA];
for (const cx of C2_AVX) C2_WALK.push([cx - 300, 10000, cx + 300, 20200]);
for (const cy of C2_AVY) C2_WALK.push([-5700, cy - 300, 5700, cy + 300]);
const C2_LOTS = [];
{
  // seize \u00eelots de 2100 x 1800, d\u00e9coup\u00e9s en 3 x 2 parcelles (700 x 900) : un immeuble par parcelle
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const bx0 = C2_AVX[i] + 300, bx1 = C2_AVX[i + 1] - 300, by0 = C2_AVY[j] + 300, by1 = C2_AVY[j + 1] - 300;
    if (bx0 === C2_PLAZA[0] && by0 === C2_PLAZA[1]) continue;
    const w = (bx1 - bx0) / 3, hh = (by1 - by0) / 2;
    for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) {
      let m = 0;
      if (a === 0) m |= 2;
      if (a === 2) m |= 1;
      if (b === 0) m |= 8;
      if (b === 1) m |= 4;
      C2_LOTS.push([bx0 + a * w, by0 + b * hh, bx0 + (a + 1) * w, by0 + (b + 1) * hh, m]);
    }
  }
  // couronne ext\u00e9rieure : ouest, est, nord (de part et d'autre de la route) et sud
  for (let k = 0; k < 10; k++) {
    const y0 = 10000 + k * 1020;
    C2_LOTS.push([-6600, y0, -5700, y0 + 1020, 1]);
    C2_LOTS.push([5700, y0, 6600, y0 + 1020, 2]);
  }
  for (let k = 0; k < 6; k++) {
    C2_LOTS.push([-5700 + k * 900, 9100, -5700 + (k + 1) * 900, 10000, 4]);
    C2_LOTS.push([300 + k * 900, 9100, 300 + (k + 1) * 900, 10000, 4]);
  }
  for (let k = 0; k < 12; k++) C2_LOTS.push([-5700 + k * 950, 20200, -5700 + (k + 1) * 950, 21100, 8]);
}
// Int\u00e9rieurs (forge et guilde) : deux salles \u00e0 l'\u00e9cart, \u00e0 l'est de Shirogane. On y entre en marchant sur la porte d'un immeuble.
const ROOMS = {
  forge: { rect: [7000, 100, 7700, 700], inn: { x: 7350, y: 420 }, exit: { x: 7350, y: 210 }, name: 'Forge de Tetsu' },
  guild: { rect: [7000, 1000, 7700, 1600], inn: { x: 7350, y: 1320 }, exit: { x: 7350, y: 1110 }, name: 'Guilde des Chasseurs' },
  shop: { rect: [7000, 1900, 7700, 2500], inn: { x: 7350, y: 2220 }, exit: { x: 7350, y: 2010 }, name: 'Boutique de Yuki' },
};
const DOORS = [
  { id: 'forge', lot: [300, 11500, 1000, 12400], x: 650, y: 12520, back: { x: 650, y: 12720 } },
  { id: 'guild', lot: [1700, 11500, 2400, 12400], x: 2050, y: 12520, back: { x: 2050, y: 12720 } },
  { id: 'shop', lot: [1000, 11500, 1700, 12400], x: 1350, y: 12520, back: { x: 1350, y: 12720 } },
];
const ROOM_WALK = Object.values(ROOMS).map((r) => r.rect);
const WALK = WALK_RAW.concat(C2_WALK, ROOM_WALK).map(sc4);
const CELL = 100;
const BX0 = Math.round(-7800 * K), BY0 = Math.round(-3300 * K), BX1 = Math.round(7800 * K), BY1 = Math.round(22000 * K);
const NX = (BX1 - BX0) / CELL, NY = (BY1 - BY0) / CELL;

function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/** Grille de cases praticables. */
function grid() {
  const g = new Uint8Array(NX * NY);
  for (const [x0, y0, x1, y1] of WALK) {
    for (let j = Math.floor((y0 - BY0) / CELL); j < Math.ceil((y1 - BY0) / CELL); j++) {
      for (let i = Math.floor((x0 - BX0) / CELL); i < Math.ceil((x1 - BX0) / CELL); i++) g[j * NX + i] = 1;
    }
  }
  return g;
}
const G = grid();
const walkAt = (x, y) => { const i = Math.floor((x - BX0) / CELL), j = Math.floor((y - BY0) / CELL); return i >= 0 && j >= 0 && i < NX && j < NY && G[j * NX + i] === 1; };

/** Quartier d'un point : march\u00e9 (est), ruelles (ouest), centre d'affaires (nord), r\u00e9sidentiel (reste). */
function district(x, y) {
  if (y > 8800) return 'down';
  if (y > 1800) return x < 0 ? 'alley' : 'res';
  if (x > 3300) return 'res';
  if (x < -3300) return 'alley';
  if (x > 1300) return 'market';
  if (x < -1300) return 'alley';
  if (y < -1500) return 'biz';
  return 'res';
}
const HEIGHTS = { down: [1400, 3200], res: [1800, 3400], market: [900, 1700], alley: [2400, 4200], biz: [3600, 6200] };

/** Murs : des cercles sur les deux premi\u00e8res rang\u00e9es de cases non praticables autour des rues. */
function buildObstacles() {
  const out = [];
  for (let j = 0; j < NY; j++) {
    for (let i = 0; i < NX; i++) {
      if (G[j * NX + i]) continue;
      let near = false;
      for (let dj = -2; dj <= 2 && !near; dj++) for (let di = -2; di <= 2; di++) {
        const ii = i + di, jj = j + dj;
        if (ii >= 0 && jj >= 0 && ii < NX && jj < NY && G[jj * NX + ii]) { near = true; break; }
      }
      if (!near) continue;
      const cx = BX0 + i * CELL + CELL / 2, cy = BY0 + j * CELL + CELL / 2;
      out.push({ x: cx, y: cy, r: 75, h: 2400, k: 'bld' });
    }
  }
  return out;
}

/** Parcelles d'immeubles dessin\u00e9es \u00e0 la main : [x0, y0, x1, y1, masque, hauteur, quartier].
 *  Masque = c\u00f4t\u00e9s qui donnent sur une rue : 1 = +x, 2 = -x, 4 = +y, 8 = -y. */
const RAW_LOTS = [
  // nord-est
  [300, -1100, 1500, -300, 2 | 4], [1500, -1800, 2700, -700, 4], [300, -1900, 1500, -1400, 2 | 4], [1100, -1400, 1500, -1100, 2], [1000, -2900, 2000, -1900, 2],
  // nord-ouest
  [-1700, -1100, -300, -300, 1 | 4], [-2700, -1600, -1700, -500, 4], [-1300, -1900, -300, -1100, 1], [-2000, -2900, -1000, -1900, 1],
  // sud-est
  [300, 300, 1500, 1000, 2 | 8], [1500, 700, 2700, 1800, 8], [500, 1000, 1500, 1700, 2],
  // sud-ouest
  [-1700, 300, -1100, 1700, 8 | 1], [-1100, 300, -300, 500, 8 | 1], [-1100, 800, -300, 1000, 8], [-1100, 1000, -500, 1700, 1],
  // extr\u00e9mit\u00e9s
  [-3300, -500, -2700, 500, 1], [-2700, 500, -1700, 1600, 8], [2700, -700, 3300, 700, 2], [-500, 1700, 500, 2500, 8], [-1000, -3600, 1000, -2900, 4],
  // fa\u00e7ades de fond des places (au-dessus du march\u00e9 et des ruelles)
  [-1700, -2000, -1300, -1900, 0],
];
// Les anciennes fa\u00e7ades qui fermaient les bouts de rues disparaissent : les rues continuent.
const REMOVED = ['-3300,-500,-2700,500', '2700,-700,3300,700', '-500,1700,500,2500'];
const BASE_LOTS = RAW_LOTS.filter((l) => !REMOVED.includes(l.slice(0, 4).join(',')));
const overlap = (a, b, m = 0) => a[0] < b[2] + m && a[2] > b[0] - m && a[1] < b[3] + m && a[3] > b[1] - m;
/** Remplit automatiquement les bords des nouvelles rues avec des parcelles de maisons (profondeur 900, longueur 1000 \u00e0 1700). */
function genLots() {
  const out = [];
  const r = rng(4242);
  const all = () => BASE_LOTS.concat(out);
  const streets = WALK_RAW.slice(8);
  for (const st of streets) {
    const [x0, y0, x1, y1] = st;
    const horiz = (x1 - x0) > (y1 - y0);
    for (const side of [0, 1]) {
      let t = horiz ? x0 : y0;
      const end = horiz ? x1 : y1;
      while (t < end - 600) {
        const len = Math.min(end - t, 1000 + Math.floor(r() * 700));
        const t0 = t;
        t += len;
        if (len < 700) continue;
        for (const D of [900, 700]) {
          let rect, mask;
          if (horiz) { rect = side === 0 ? [t0, y0 - D, t0 + len, y0] : [t0, y1, t0 + len, y1 + D]; mask = side === 0 ? 4 : 8; }
          else { rect = side === 0 ? [x0 - D, t0, x0, t0 + len] : [x1, t0, x1 + D, t0 + len]; mask = side === 0 ? 1 : 2; }
          if (WALK_RAW.some((w) => overlap(rect, w, 0)) || C2_WALK.some((w) => overlap(rect, w, 0))) continue;
          if (all().some((l) => overlap(rect, l, 0))) continue;
          out.push([...rect, mask]);
          break;
        }
      }
    }
  }
  return out;
}
const RAW_ALL = BASE_LOTS.concat(genLots(), C2_LOTS);
const LOTS = RAW_ALL.map(([x0, y0, x1, y1, m], i) => {
  const rnd = rng(900 + i * 37);
  const k = district((x0 + x1) / 2, (y0 + y1) / 2);
  const hr = HEIGHTS[k];
  return [Math.round(x0 * K), Math.round(y0 * K), Math.round(x1 * K), Math.round(y1 * K), m, Math.round(hr[0] + rnd() * (hr[1] - hr[0])), k];
}).filter((l) => l[4] !== 0);

const NPCS_RAW = [
  { id: 'lina', name: 'Haruka', role: 'Gardienne du sanctuaire', x: 120, y: 780, skin: 2, a: 3.9 },
  { id: 'sam', name: 'Daigo le Vieux', role: 'Marchand ambulant', x: -900, y: 120, skin: 5, a: 0.0 },
  { id: 'kaito', name: 'Kaito', role: '\u00c9claireur des toits', x: 700, y: -1200, skin: 6, a: 3.1 },
  { id: 'mira', name: 'Mio', role: 'Gu\u00e9risseuse du sanctuaire', x: 150, y: 2500, skin: 1, a: 3.2 },
  { id: 'tetsu', name: 'Tetsu', role: 'Forgeron de Shirogane', x: 7350, y: 560, skin: 3, a: 3.14 },
  { id: 'hayato', name: 'Hayato', role: 'Ma\u00eetre de la guilde', x: 7350, y: 1500, skin: 5, a: 3.14 },
  { id: 'yuki', name: 'Yuki', role: 'Marchande de Shirogane', x: 7350, y: 2360, skin: 4, a: 3.14 },
  { id: 'akira', name: 'Akira', role: 'Informateur de Shirogane', x: 1350, y: 13400, skin: 4, a: 3.1 },
  { id: 'hana', name: 'Hana', role: 'Fleuriste de Shirogane', x: -1500, y: 12900, skin: 4, a: 0.6 },
  { id: 'goro', name: 'Goro', role: 'Cuisinier de ramen', x: 2800, y: 13200, skin: 3, a: 3.14 },
  { id: 'setsuna', name: 'Setsuna', role: 'Gardienne du vieux temple', x: 900, y: 14800, skin: 4, a: 1.6 },
  { id: 'ren', name: 'Ren', role: 'Ancien chasseur d\'ombre', x: 4500, y: 1200, skin: 3, a: 1.6 },
];

const NPCS = NPCS_RAW.map((n) => ({ ...n, x: Math.round(n.x * K), y: Math.round(n.y * K) }));

// Chaque r\u00e9plique : [qui, texte] ou [qui, texte, cam\u00e9ra]. \u00ab hero \u00bb = le chasseur (toi).
// Cam\u00e9ra de cin\u00e9matique : [x, y, hauteur, cible x, cible y, hauteur cible] (x et y en unit\u00e9s du serveur, hauteurs en m\u00e8tres).
const MISSIONS = [
  {
    id: 'm1', title: 'Premier contact', giver: 'lina',
    intro: [
      ['lina', "Te voil\u00e0 r\u00e9veill\u00e9, enfin. Je suis Haruka, gardienne du sanctuaire des Chasseurs d'ombre. Te souviens-tu de quelque chose ?"],
      ['hero', "Une lumi\u00e8re violette... et une voix qui m'appelait depuis l'ombre."],
      ['lina', "La Porte d'Ombre, le grand torii du nord. Elle s'est ouverte il y a trois nuits. Depuis, des Soldats de l'Ombre descendent dans les rues de Yoruzato."],
      ['lina', "Ton \u00c9veil t'a donn\u00e9 une arme n\u00e9e de l'ombre. Seuls les \u00c9veill\u00e9s peuvent blesser ces cr\u00e9atures. Tu es peut-\u00eatre notre dernier espoir."],
      ['lina', "Premi\u00e8re \u00e9preuve : le march\u00e9 aux lanternes, \u00e0 l'est. Des soldats y retiennent les marchands. Suis la colonne de lumi\u00e8re violette, chasseur, et chasse-les."],
    ],
    obj: "Chasser les Soldats de l'Ombre du march\u00e9 aux lanternes", where: { x: 2050, y: 0, r: 520 },
    groups: [[['s_grunt', 6]]],
    outro: [
      ['lina', "Bien combattu ! Les marchands sont saufs. Mais ces soldats n'agissent pas seuls : un chef les commande, venu de la Porte."],
      ['lina', "Daigo le Vieux se souvient de ce que le sanctuaire a oubli\u00e9. Il tient son \u00e9tal \u00e0 l'ouest du carrefour. Va le voir."],
    ],
    xp: 80,
  },
  {
    id: 'm2', title: 'Lames sous la pluie', giver: 'sam',
    intro: [
      ['sam', "Alors c'est toi, le nouvel \u00c9veill\u00e9... Regarde la marque sur leurs armures : c'est le sceau de Kurogane, le Gardien de la Porte."],
      ['sam', "Kurogane fut le plus grand ma\u00eetre de sabre du sanctuaire. Il a franchi la Porte il y a dix ans pour la sceller de l'int\u00e9rieur, et il n'en est jamais revenu. Aujourd'hui, c'est lui qui m\u00e8ne l'arm\u00e9e de l'ombre."],
      ['sam', "Ses lieutenants, des assassins et des archers d'ombre, se cachent dans les ruelles de la pluie, \u00e0 l'ouest. Abats-les et la route du nord s'ouvrira."],
      ['hero', "Compris. Je m'en occupe."],
    ],
    obj: 'Abattre les lieutenants de Kurogane dans les ruelles de la pluie', where: { x: -2150, y: 0, r: 420 },
    groups: [[['s_assassin', 3], ['s_archer', 2]], [['s_assassin', 2], ['s_grunt', 3]]],
    outro: [
      ['lina', "Les lieutenants sont tomb\u00e9s. ... \u00c9coute. Kurogane \u00e9tait mon ma\u00eetre. C'est lui qui m'a appris \u00e0 tenir une lame."],
      ['lina', "L'Ombre l'a corrompu. Je ne te demande pas de le sauver, chasseur. Je te demande de l'arr\u00eater."],
      ['lina', "Kaito, notre \u00e9claireur, a surveill\u00e9 la Porte depuis les toits. Retrouve-le, il t'attend dans l'impasse \u00e0 l'est de l'avenue."],
    ],
    xp: 140,
  },
  {
    id: 'm3', title: "La Porte de l'Ombre", giver: 'kaito',
    intro: [
      ['kaito', "Chasseur ! J'ai guett\u00e9 la Porte depuis les toits toute la nuit. Elle se dresse tout au bout de l'avenue."],
      ['kaito', "Attends-toi \u00e0 des chevaliers d'ombre et \u00e0 des brutes. Et Kurogane ne se bat pas comme les autres : quand son souffle faiblit, l'Ombre le change de forme."],
      ['kaito', "Un conseil : esquive ses attaques rouges au tout dernier instant. Une esquive parfaite ralentit le temps, et ta riposte frappe bien plus fort."],
      ['hero', "Merci, Kaito. C'est moi qui le ram\u00e8nerai."],
    ],
    obj: "Franchir la Porte de l'Ombre et vaincre Kurogane", where: { x: GATE.x, y: GATE.y, r: 800 },
    groups: [[['s_knight', 2], ['s_brute', 2]], [['s_boss', 1]]],
    // cin\u00e9matique : Vargas appara\u00eet (jou\u00e9e quand le boss surgit)
    bossCine: [
      ['narr', "Le sol tremble. Les ombres se resserrent autour de la Porte, comme si elle respirait.", [0, -1250, 5, 0, -2350, 7]],
      ['vargas', "Encore un \u00c9veill\u00e9... Dix ans que j'attends derri\u00e8re cette Porte. Dix ans de silence.", [260, -1750, 2.2, 0, -2350, 3.4]],
      ['hero', "Kurogane ! Haruka m'envoie. Elle te demande de t'arr\u00eater.", null],
      ['vargas', "Haruka... Elle a donc surv\u00e9cu. Alors dis-lui que le Gardien ne dort jamais. Viens, chasseur. Montre-moi ce que l'Ombre t'a donn\u00e9.", [-300, -1850, 2.8, 0, -2350, 3.2]],
    ],
    outro: [
      ['narr', "Kurogane s'agenouille. L'ombre quitte son armure, et la Porte se referme dans un grondement sourd.", [0, -1500, 6, 0, -2350, 8]],
      ['vargas', "...Merci. Je sentais l'Ombre ramper dans mon esprit. Je n'avais plus la force de lui r\u00e9sister seul.", [200, -1950, 2.0, 0, -2350, 2.8]],
      ['lina', "Kurogane est libre. Yoruzato est sauv\u00e9, chasseur. Tu as accompli ce que le sanctuaire n'a pas su faire en dix ans.", null],
      ['lina', "Mais d'autres Portes s'ouvriront, j'en suis s\u00fbre. Si tu veux continuer \u00e0 chasser, je te confierai des missions plus dangereuses.", null],
    ],
    xp: 320, chapterEnd: true,
  },
];

for (const m of MISSIONS) {
  if (m.id !== 'm3') { m.where.x = Math.round(m.where.x * K); m.where.y = Math.round(m.where.y * K); }   // m3 pointe deja la Porte (GATE est agrandie)
  m.where.r = Math.round(m.where.r * K);
}

// Qu\u00eates annexes : facultatives, donn\u00e9es par des habitants de la ville. \u00ab req \u00bb = mission d'histoire \u00e0 avoir termin\u00e9e (mi).
const SIDE_QUESTS = [
  {
    id: 'q_mira', title: 'Le pavillon de soins assi\u00e9g\u00e9', giver: 'mira', req: 1,
    intro: [
      ['mira', "Chasseur ! Je suis Mio, gu\u00e9risseuse du sanctuaire. J'ai install\u00e9 un pavillon de soins au bout de l'avenue sud, pour les bless\u00e9s de la Porte."],
      ['mira', "Des Soldats de l'Ombre r\u00f4dent autour, attir\u00e9s par les \u00c9veill\u00e9s bless\u00e9s. Ils sentent leur \u00e9nergie. Si rien n'est fait, ils entreront."],
      ['hero', "Je m'en charge. Reste \u00e0 l'abri."],
    ],
    obj: "Prot\u00e9ger le pavillon de soins de Mio des Soldats de l'Ombre", where: { x: 0, y: 3500, r: 450 },
    groups: [[['s_grunt', 5]]],
    outro: [
      ['mira', "Merci ! Mes patients dorment enfin tranquilles. Que les esprits du sanctuaire veillent sur toi."],
    ],
    xp: 70, tp: 1,
  },
  {
    id: 'q_kaito', title: 'Les feux de signal \u00e9teints', giver: 'kaito', req: 1,
    intro: [
      ['kaito', "Chasseur, j'ai un souci. Mon tour de guet, dans la grande rue \u00e0 l'est, ne r\u00e9pond plus. Sans ses feux de signal, le sanctuaire ne voit plus rien du village."],
      ['kaito', "Des archers d'ombre l'ont investie, et des assassins couvrent leurs arri\u00e8res. Ils veulent nous rendre aveugles avant l'assaut final."],
      ['hero', "Je rallume les feux."],
    ],
    obj: "Reprendre la tour de guet de Kaito aux archers de l'ombre", where: { x: 4500, y: -1100, r: 450 },
    groups: [[['s_archer', 3]], [['s_assassin', 2], ['s_archer', 1]]],
    outro: [
      ['kaito', "Les feux brillent de nouveau ! Je revois tout le village. Tu vaux mieux que dix guetteurs, chasseur."],
    ],
    xp: 110, tp: 1,
  },
  {
    id: 'q_ren', title: "L'ancien du sanctuaire", giver: 'ren', req: 2,
    intro: [
      ['ren', "Je te reconnais, tu portes l'\u00e9clat de l'\u00c9veil. Moi, c'est Ren. J'\u00e9tais chasseur d'ombre, dans la troupe de Kurogane, il y a dix ans."],
      ['ren', "Je suis rest\u00e9 de ce c\u00f4t\u00e9 de la Porte. Un l\u00e2che. Depuis, un chevalier d'ombre r\u00f4de dans le quartier ouest. Je crois que c'est un de nos anciens camarades."],
      ['ren', "Tue-le, chasseur. Rends-lui la paix. C'est le seul adieu que je peux lui offrir."],
      ['hero', "Je le ferai. Pour lui, et pour toi."],
    ],
    obj: "Lib\u00e9rer l'ancien camarade de Ren, devenu chevalier d'ombre", where: { x: -4500, y: 1500, r: 450 },
    groups: [[['s_knight', 1], ['s_grunt', 3]], [['s_knight', 1], ['s_brute', 1]]],
    outro: [
      ['ren', "...C'est fini pour lui. Merci. Kurogane aussi m\u00e9rite cette paix. Va jusqu'au bout, chasseur."],
    ],
    xp: 150, tp: 2,
  },
  {
    id: 'q_echo', title: "L'\u00e9cho de Kurogane", giver: 'lina', req: 3,
    intro: [
      ['lina', "Chasseur, les pr\u00eatres du sanctuaire sentent une r\u00e9sonance sur l'esplanade de la Porte. Les restes de l'arm\u00e9e de l'ombre y reforment leurs rangs."],
      ['lina', "Kurogane n'est plus l\u00e0 pour les commander, mais l'Ombre, elle, ne s'\u00e9teint jamais. \u00c9teins cet \u00e9cho avant qu'il ne grandisse."],
    ],
    obj: "Dissiper l'\u00e9cho de l'arm\u00e9e de l'ombre devant la Porte", where: { x: GATE.x, y: GATE.y, r: 800 },
    groups: [[['s_knight', 2], ['s_brute', 2]], [['s_assassin', 3], ['s_archer', 2]]],
    outro: [
      ['lina', "L'\u00e9cho s'est tu. Kurogane peut enfin reposer en paix, gr\u00e2ce \u00e0 toi. Le sanctuaire te doit beaucoup, chasseur."],
    ],
    xp: 200, tp: 2,
  },
];
SIDE_QUESTS.push({
  id: 'q_kitsune', title: 'Le Kitsune aux Neuf Queues', giver: 'sam', req: 3,
  intro: [
    ['sam', "Chasseur, \u00e9coute un vieux marchand. Dans les collines \u00e0 l'ouest r\u00f4de un kitsune, un renard-esprit \u00e0 neuf queues. Les caravanes n'osent plus passer."],
    ['sam', "On dit que celui qui le terrasse gagne son respect : il se laisse alors chevaucher, plus vite que le vent. Les anciens l'ont fait, jadis."],
    ['hero', "Un renard g\u00e9ant comme monture ? Je m'en occupe."],
  ],
  obj: "Vaincre le Kitsune aux Neuf Queues pour pouvoir le chevaucher", where: { x: -2600, y: 3300, r: 500 },
  groups: [[['s_grunt', 3]], [['s_kitsune', 1]]],
  outro: [
    ['sam', "Il s'incline devant toi... Il te reconna\u00eet. Appuie sur la touche de monture : il viendra, et tu iras plus vite que n'importe quel cheval. Prends-en soin !"],
  ],
  xp: 260, tp: 2,
});
SIDE_QUESTS.push({
  id: 'q_akira', title: 'Les ombres de Shirogane', giver: 'akira', req: 3,
  intro: [
    ['akira', "Un chasseur sur la place de la Lune ? Enfin ! Je m'appelle Akira, je vends des nouvelles \u00e0 Shirogane, la ville blanche."],
    ['akira', "Depuis la chute de Kurogane, des soldats d'ombre errent dans nos grandes avenues. Ils guettent les toits, les ruelles, et les marchands n'osent plus ouvrir."],
    ['akira', "Le grand carrefour, au sud de la place, est leur repaire. Chasse-les, et les lanternes se rallumeront."],
    ['hero', "Je m'en occupe."],
  ],
  obj: "Chasser les ombres du grand carrefour de Shirogane", where: { x: 0, y: 15100, r: 520 },
  groups: [[['s_assassin', 3], ['s_archer', 2]], [['s_knight', 2], ['s_brute', 1]]],
  outro: [
    ['akira', "Le carrefour est libre ! Les lanternes de Shirogane brillent de nouveau. Les marchands te devront bien des repas, chasseur."],
  ],
  xp: 220, tp: 2,
});
SIDE_QUESTS.push({
  id: 'q_hana', title: 'Le march\u00e9 aux fleurs', giver: 'hana', req: 3,
  intro: [
    ['hana', "Bonjour, chasseur ! Moi c'est Hana, je vends des fleurs sur la place ouest de Shirogane. Enfin... je vendais."],
    ['hana', "Des ombres rapides comme des chats esquivent tout ! Elles ont pi\u00e9tin\u00e9 mes \u00e9tals. Des mages les aident, avec leurs sceaux sur le sol."],
    ['hana', "Fais attention aux cercles lumineux par terre : ils explosent. Et ne frappe pas trop vite, les ombres fuyantes se d\u00e9robent."],
    ['hero', "Compris. Je nettoie la place."],
  ],
  obj: "Nettoyer le march\u00e9 aux fleurs de Hana : ombres fuyantes et mages", where: { x: -800, y: 12700, r: 300 },
  groups: [[['s_dodger', 3]], [['s_grunt', 2], ['s_mage', 1]]],
  outro: [['hana', "Mes fleurs ont surv\u00e9cu, presque toutes ! Tiens, elles ne sont pas \u00e0 vendre, mais ma gratitude, elle, est sinc\u00e8re."]],
  xp: 180, tp: 1,
});
SIDE_QUESTS.push({
  id: 'q_goro', title: 'Le ramen vol\u00e9', giver: 'goro', req: 4,
  intro: [
    ['goro', "Chasseur ! Goro, cuisinier de ramen. Mon grand chaudron de bouillon a \u00e9t\u00e9 vol\u00e9 par une bande d'ombres, \u00e0 l'est de la ville."],
    ['goro', "Des assassins rapides et des archers sur les toits. Rapporte-moi mon bouillon, et je te nourris \u00e0 vie !"],
    ['hero', "Un chaudron de bouillon... Allons-y."],
  ],
  obj: "R\u00e9cup\u00e9rer le chaudron de Goro : assassins, ombres fuyantes et archers", where: { x: 3400, y: 12700, r: 300 },
  groups: [[['s_assassin', 3]], [['s_dodger', 2], ['s_archer', 2]]],
  outro: [['goro', "Mon bouillon ! Intact ! Tu es le meilleur chasseur de Shirogane. Ton prochain bol est offert, et le suivant aussi."]],
  xp: 240, tp: 1,
});
SIDE_QUESTS.push({
  id: 'q_setsuna', title: "L'invocateur du vieux temple", giver: 'setsuna', req: 5,
  intro: [
    ['setsuna', "Je suis Setsuna, gardienne du vieux temple de Shirogane. Un invocateur d'ombres s'est install\u00e9 dans les ruines, au nord-ouest."],
    ['setsuna', "Il appelle sans cesse des soldats. Tue-le en premier, sinon tu seras submerg\u00e9. Des mages le prot\u00e8gent."],
    ['hero', "Je commence par l'invocateur. Merci du conseil."],
  ],
  obj: "Vaincre l'invocateur du vieux temple et ses mages", where: { x: -1500, y: 15100, r: 300 },
  groups: [[['s_summoner', 1], ['s_grunt', 2]], [['s_mage', 2], ['s_summoner', 1]]],
  outro: [['setsuna', "Le temple est enfin silencieux. Les anciens esprits te remercient, chasseur. Cette victoire ne sera pas oubli\u00e9e."]],
  xp: 320, tp: 2,
});
// ---- Qu\u00eates annexes d'un autre genre : objets \u00e0 trouver, course sur les toits, position \u00e0 tenir ----
SIDE_QUESTS.push({
  id: 'q_herbs', kind: 'fetch', count: 5, title: 'Les herbes de Mio', giver: 'mira', req: 2,
  intro: [
    ['mira', "Chasseur, encore moi ! Mes r\u00e9serves d'herbes de lune sont vides, et les bless\u00e9s de la Porte en ont besoin."],
    ['mira', "Elles poussent entre les pav\u00e9s, pr\u00e8s de mon pavillon. On les reconna\u00eet \u00e0 leur lueur verte. Il m'en faut cinq."],
    ['hero', "Cinq herbes qui brillent. Je les trouve."],
  ],
  obj: "Ramasser les herbes de lune autour du pavillon de Mio", where: { x: 150, y: 2900, r: 1300 },
  groups: [],
  outro: [['mira', "Elles sont parfaites ! Gr\u00e2ce \u00e0 toi, je vais pouvoir soigner tout le monde cette nuit. Tiens, garde ce titre : tu le m\u00e9rites, herboriste."]],
  xp: 120, tp: 1, reward: { title: 'Herboriste du sanctuaire', aura: 'leaf' },
});
SIDE_QUESTS.push({
  id: 'q_roofs', kind: 'race', count: 5, title: 'La course des toits', giver: 'kaito', req: 2,
  intro: [
    ['kaito', "Tu grimpes bien, chasseur. Je t'ai vu sur les toits. Mais es-tu rapide ?"],
    ['kaito', "J'ai plant\u00e9 cinq drapeaux sur les toits autour de ma tour. Touche-les tous, dans l'ordre, avant la fin du temps. Le chrono d\u00e9marre au premier."],
    ['hero', "Pr\u00e9pare ton chrono."],
  ],
  obj: "Toucher les cinq drapeaux sur les toits avant la fin du temps", where: { x: 700, y: -900, r: 1500 },
  groups: [],
  outro: [['kaito', "Incroyable ! M\u00eame mes meilleurs guetteurs n'ont jamais fait ce temps. D\u00e9sormais, on t'appellera le coureur des toits."]],
  xp: 160, tp: 1, reward: { title: 'Coureur des toits', aura: 'wind' },
});
SIDE_QUESTS.push({
  id: 'q_hold', kind: 'hold', hold: 45, title: 'Tenir la place de la Lune', giver: 'ren', req: 4,
  intro: [
    ['ren', "Chasseur. Les ombres vont frapper la place de la Lune ce soir. Des familles s'y abritent."],
    ['ren', "Il ne faut pas tout tuer : il faut TENIR. Reste sur la place pendant quarante-cinq secondes, le temps que les familles partent. Les ombres viendront par vagues."],
    ['hero', "Personne ne passera."],
  ],
  obj: "Tenir la place de la Lune pendant 45 secondes", where: { x: 1350, y: 12700, r: 420 },
  groups: [[['s_grunt', 3]], [['s_assassin', 2], ['s_archer', 1]], [['s_dodger', 2], ['s_mage', 1]], [['s_brute', 1], ['s_grunt', 2]]],
  outro: [['ren', "Les familles sont \u00e0 l'abri. Tu as tenu comme un mur, chasseur. Ce titre est \u00e0 toi : Rempart de la Lune."]],
  xp: 300, tp: 2, reward: { title: 'Rempart de la Lune', aura: 'light' },
});
for (const q of SIDE_QUESTS) {
  if (q.where.x !== GATE.x || q.where.y !== GATE.y) { q.where.x = Math.round(q.where.x * K); q.where.y = Math.round(q.where.y * K); }
  q.where.r = Math.round(q.where.r * K);
}

// Ce que disent les personnages quand ils n'ont pas de mission pour toi.
const CHAT = {
  lina: {
    done: [["Kurogane est tomb\u00e9, mais l'Ombre ne dort jamais. Parle-moi quand tu seras pr\u00eat pour une mission plus dangereuse, chasseur."]],
    wait: ["Concentre-toi sur ton objectif, chasseur. La colonne de lumi\u00e8re violette te guide jusqu'aux Soldats de l'Ombre.", "Chaque \u00c9veill\u00e9 compte. Ne te fais pas tuer dans une ruelle, le sanctuaire a d\u00e9j\u00e0 assez de pertes."],
  },
  sam: {
    wait: ["Les affaires vont mal depuis la Porte. Mais les chasseurs ont toujours fait tourner le commerce.", "Garde ton arme pr\u00e8s de toi, \u00c9veill\u00e9. Les rues ne sont plus s\u00fbres depuis que l'ombre y r\u00f4de."],
    done: ["Tu as chang\u00e9 les choses, chasseur. Les gens recommencent \u00e0 sortir de chez eux, m\u00eame la nuit."],
  },
  kaito: {
    wait: ["Depuis les toits, je vois tout le village. Les Soldats de l'Ombre craignent la lumi\u00e8re des lanternes.", "Si tu cherches une cible, suis la colonne de lumi\u00e8re violette."],
    done: ["Kurogane \u00e0 terre... j'ai tout vu depuis les toits. M\u00eame le sanctuaire n'a jamais vu \u00e7a."],
  },
  mira: {
    wait: ["Bois de l'eau et repose-toi entre deux combats, chasseur. L'\u00c9veil use le corps plus qu'on ne le croit.", "Le sanctuaire manque de gu\u00e9risseurs. Je fais ce que je peux."],
    done: ["Merci encore pour le pavillon de soins. Reviens me voir si tu es bless\u00e9."],
  },
  yuki: { wait: ["Trousses de secours, adr\u00e9naline, plaques de blindage : tout ce qu'il faut pour revenir en vie, chasseur."] },
  tetsu: { wait: ["Un bon chasseur, c'est d'abord une bonne lame. Regarde mon \u00e9tabli."] },
  hayato: { wait: ["Aucune mission annexe disponible pour l'instant. Avance dans l'histoire, de nouveaux contrats arriveront \u00e0 la guilde.", "La guilde de Shirogane tient les registres de tous les contrats des chasseurs."], done: ["Tous les contrats sont remplis pour le moment. Reviens apr\u00e8s ta prochaine mission."] },
  akira: {
    wait: ["Shirogane ne dort jamais, chasseur. Les enseignes brillent toute la nuit, mais les ruelles, elles, ne sont pas s\u00fbres.", "Si tu aimes les hauteurs, les petits immeubles ont des toits plats. On y voit toute la ville."],
    done: ["Les avenues sont plus calmes depuis ton passage. Reviens quand tu veux, la ville t'est ouverte."],
  },
  hana: {
    wait: ["Les fleurs de Shirogane ne se fanent jamais vraiment. Elles attendent juste que la ville se calme.", "Si tu vois un cercle lumineux par terre, \u00e9loigne-toi vite : c'est le sceau d'un mage."],
    done: ["Ma place est de nouveau fleurie, gr\u00e2ce \u00e0 toi !"],
  },
  goro: {
    wait: ["Un bon bouillon, \u00e7a mijote toute la nuit. Un bon chasseur, \u00e7a se repose avant de repartir.", "Les ramen de Goro r\u00e9chauffent m\u00eame les ombres. Enfin, presque."],
    done: ["Mon chaudron est revenu. Ton bol est toujours pr\u00eat."],
  },
  setsuna: {
    wait: ["Les ombres craignent le chant du vieux temple. Mais l'invocateur l'a fait taire.", "Le temple est ancien. Chaque pierre se souvient d'un chasseur."],
    done: ["Le temple chante de nouveau. Merci, chasseur."],
  },
  ren: {
    wait: ["J'ai pos\u00e9 mon arme le jour o\u00f9 j'ai quitt\u00e9 la Porte. Aujourd'hui, c'est \u00e0 toi de porter la lumi\u00e8re.", "Les ombres ont de la m\u00e9moire, chasseur. M\u00e9fie-toi de ce qu'elles te montrent."],
    done: ["Gr\u00e2ce \u00e0 toi, un ancien ami repose en paix. Je ne l'oublierai pas."],
  },
};

// ------------------------------------------------------------
//  Textes de l'histoire (storytext.js) : pos\u00e9s sur les missions et qu\u00eates ci-dessus.
//  Seuls les mots changent ; identifiants, lieux, vagues et r\u00e9compenses restent ceux d'ici.
// ------------------------------------------------------------
const TEXT = (()=>{const module={exports:{}};'use strict';
// ============================================================
//  TEXTES DE L'HISTOIRE (Eternal Story)
//  Tout ce que disent les personnages est ici. Les identifiants, les vagues d'ennemis, les lieux
//  et les r\u00e9compenses restent dans storycity.js : ce fichier ne contient que des mots.
//  R\u00e9plique : [qui, texte] ou [qui, texte, cam\u00e9ra]. \u00ab hero \u00bb = toi, \u00ab narr \u00bb = r\u00e9cit,
//  \u00ab vargas \u00bb = Kurogane. Un autre nom (\u00ab Raiden \u00bb, \u00ab Voix myst\u00e9rieuse \u00bb...) s'affiche tel quel.
//  L'histoire compl\u00e8te, les secrets et les r\u00e9v\u00e9lations futures sont d\u00e9crits dans HISTOIRE.md.
// ============================================================

const VOICE = 'Voix myst\u00e9rieuse';
const RAIDEN = 'Raiden';

// Cin\u00e9matique d'ouverture (apr\u00e8s le choix de la classe, premi\u00e8re partie seulement)
const OPENING = [
  ['narr', "Yoruzato, le village des lanternes. Il y a trois nuits, la Porte de l'Ombre s'est ouverte au nord, sans un bruit, comme une paupi\u00e8re.", [0, 500, 24, 0, -2350, 10]],
  ['narr', "Depuis, des Soldats de l'Ombre descendent dans les rues. Seuls les \u00c9veill\u00e9s peuvent les blesser, et le sanctuaire en compte de moins en moins.", [0, -1200, 7, 0, -2350, 9]],
  ['narr', "Toi, tu t'es r\u00e9veill\u00e9 cette nuit dans une ruelle, une arme inconnue \u00e0 la main. Ton nom, ta vie d'avant : rien. Seulement le froid, et une femme qui t'attendait.", [330, 1050, 3.2, 120, 780, 1.7]],
  ['narr', "Approche-toi du personnage marqu\u00e9 d'un point d'exclamation et appuie sur X pour lui parler. Clic gauche : attaquer. Clic droit : coup puissant. Espace : esquiver."],
];

// Chapitre 1 \u2014 Le Gardien oubli\u00e9 (\u00e9tape 1). Cl\u00e9s = identifiants des missions.
const CHAPTER1 = {
  m1: {
    title: "Les murmures de l'Ombre",
    intro: [
      ['lina', "Doucement. Tu es rest\u00e9 inconscient presque une heure. Je suis Haruka, gardienne du sanctuaire. Tu te souviens de ton nom ?"],
      ['hero', "Non. Je me souviens d'une lumi\u00e8re violette... et de quelqu'un qui comptait \u00e0 voix basse."],
      ['lina', "Qui comptait ? ... Peu importe. L'arme dans ta main, ne la l\u00e2che pas. Elle a choisi de te suivre : c'est ce qui fait de toi un \u00c9veill\u00e9."],
      ['hero', "Les autres \u00c9veill\u00e9s aussi se r\u00e9veillent dans une ruelle sans savoir qui ils sont ?"],
      ['lina', "Non. Pas les autres."],
      ['lina', "Le march\u00e9 aux lanternes, \u00e0 l'est, est envahi et les marchands y sont coinc\u00e9s. Suis la colonne de lumi\u00e8re violette. Et reste en vie : c'est tout ce que je te demande ce soir."],
    ],
    obj: "Chasser les Soldats de l'Ombre du march\u00e9 aux lanternes",
    outro: [
      ['narr', "Le dernier soldat ne t'attaque pas. Il recule, baisse la t\u00eate devant toi... puis se dissout."],
      [VOICE, "Dors, petite lanterne. L'aube viendra te chercher."],
      ['hero', "Cette phrase... je la connais. Quelqu'un me la chantait."],
      ['lina', "Tu es bless\u00e9 ? Non ? ... Tu as l'air d'avoir vu un fant\u00f4me."],
      ['hero', "J'ai entendu une voix. Elle chantait une berceuse."],
      ['lina', "L'Ombre ramasse des morceaux dans la t\u00eate des gens et les r\u00e9p\u00e8te. N'y pr\u00eate pas attention."],
      ['hero', "Tu ne m'as m\u00eame pas demand\u00e9 laquelle."],
      ['lina', "... Rentre te reposer. Demain, va voir Daigo le Vieux, \u00e0 l'ouest du carrefour. Il sait lire les marques sur leurs armures."],
    ],
    dlgx: {},
  },
  m2: {
    title: 'Les secrets du sanctuaire',
    intro: [
      ['sam', "Ah, le nouveau qui fait reculer les soldats. Toute la rue en parle. Assieds-toi. Pas sur les p\u00eaches, elles sont \u00e0 vendre."],
      ['sam', "Regarde ce morceau d'armure. Trois flammes dans un cercle : l'ancien embl\u00e8me du sanctuaire. On l'a chang\u00e9 il y a dix ans, le jour o\u00f9 Kurogane a disparu."],
      ['hero', "Kurogane ?"],
      ['sam', "Le meilleur sabre que Yoruzato ait connu. Officiellement, il a franchi la Porte pour la sceller de l'int\u00e9rieur. Un h\u00e9ros. Belle histoire."],
      ['sam', "Seulement, cette nuit-l\u00e0, j'ai vendu des lanternes blanches au sanctuaire. Des lanternes de deuil. Elles avaient \u00e9t\u00e9 command\u00e9es la veille."],
      ['hero', "Ils savaient qu'il ne reviendrait pas."],
      ['sam', "Moi, je ne sais rien, je vends des p\u00eaches. Ses anciens soldats r\u00f4dent dans les ruelles de la pluie, \u00e0 l'ouest. Si l'un d'eux parle encore, \u00e9coute-le."],
    ],
    obj: 'Abattre les soldats au vieux sceau dans les ruelles de la pluie',
    outro: [
      ['narr', "Avant de s'effacer, une Lame furtive souffle d'une voix humaine : \u00ab Le Gardien... t'a attendu... \u00bb"],
      ['hero', "Elles parlent. Ces choses parlent."],
      ['narr', "Une lanterne de message s'allume \u00e0 ta ceinture. La voix de Haruka."],
      ['lina', "Tu es all\u00e9 voir Daigo. Ne crois pas tout ce que raconte un marchand de p\u00eaches."],
      ['hero', "Alors dis-moi ce que je dois croire."],
      ['lina', "... La Porte s'agite. Kaito t'attend dans l'impasse \u00e0 l'est de l'avenue. Cette fois, je ne peux plus te tenir \u00e0 l'\u00e9cart."],
    ],
    dlgx: {},
  },
  m3: {
    title: 'Le Gardien oubli\u00e9',
    intro: [
      ['kaito', "La l\u00e9gende du march\u00e9 ! Kaito, \u00e9claireur, roi des toits, et le seul \u00e0 avoir guett\u00e9 la Porte toute la nuit."],
      ['kaito', "Elle respire. Je te jure, elle se gonfle et se creuse comme un poumon. Et devant, un homme en armure attend. Il n'a pas boug\u00e9 depuis des heures."],
      ['kaito', "Ses chevaliers gardent l'esplanade. Lui, quand il frappe en rouge, esquive au tout dernier moment : le temps ralentit et ta riposte fait vraiment mal."],
      ['hero', "Haruka t'a dit qui il \u00e9tait ?"],
      ['kaito', "Haruka m'a dit de te conduire l\u00e0-bas et de redescendre aussit\u00f4t. Venant d'elle, \u00e7a veut dire \u00ab c'est grave \u00bb. Bonne chance. Vraiment."],
    ],
    obj: "Franchir la Porte de l'Ombre et vaincre Kurogane",
    bossCine: [
      ['narr', "Les ombres se resserrent autour du torii. L'homme en armure l\u00e8ve enfin la t\u00eate.", [0, -1250, 5, 0, -2350, 7]],
      ['vargas', "Dix ans \u00e0 tenir cette Porte. Dix ans de silence... et ils m'envoient un enfant.", [260, -1750, 2.2, 0, -2350, 3.4]],
      ['vargas', "Attends. Cette \u00e9nergie... Impossible. Ils avaient jur\u00e9 que tu ne reviendrais jamais."],
      ['hero', "Tu me connais ? Qui est-ce que j'\u00e9tais ?"],
      ['vargas', "Si je te le dis, tu ne me croiras pas. Si tu me bats, peut-\u00eatre. L\u00e8ve ton arme.", [-300, -1850, 2.8, 0, -2350, 3.2]],
    ],
    outro: [
      ['narr', "Kurogane pose un genou \u00e0 terre. L'ombre quitte son armure comme une eau noire.", [0, -1500, 6, 0, -2350, 8]],
      ['vargas', "Bien... Tu frappes fort, maintenant.", [200, -1950, 2.0, 0, -2350, 2.8]],
      ['vargas', "\u00c9coute. Il y a dix ans, le sanctuaire a ouvert cette Porte. Volontairement. Et c'est toi qu'ils avaient plac\u00e9 au centre du cercle."],
      ['hero', "Moi ? J'\u00e9tais..."],
      ['vargas', "Un enfant. Je t'ai emport\u00e9 de l'autre c\u00f4t\u00e9 avant la fin du rite, et je t'y ai gard\u00e9 aussi longtemps que j'ai pu. Demande \u00e0 Haruka ce qu'elle a vu cette nuit-l\u00e0."],
      ['narr', "Son armure se fend. Il n'en reste qu'une poussi\u00e8re ti\u00e8de, et la Porte se referme dans un grondement.", [0, -1500, 6, 0, -2350, 8]],
      [VOICE, "Premier sceau bris\u00e9."],
      [VOICE, "Bienvenue \u00e0 nouveau, h\u00e9ritier de l'\u00c9ternit\u00e9."],
      ['lina', "Tu es vivant. Tu es... vivant."],
      ['hero', "Tu \u00e9tais l\u00e0, il y a dix ans."],
      ['lina', "Oui. Un jour je te dirai tout, je te le promets. Pas ce soir. Ce soir, laisse-moi juste te ramener."],
    ],
    dlgx: { cine: 1 },
  },
};

// Chapitre 2 \u2014 Le Seigneur des Lames (\u00e9tape 2) : m\u00eames lieux et m\u00eames vagues, nouvelle histoire.
const CHAPTER2 = {
  m1: {
    title: 'Le cercle des lames', giver: 'lina',
    intro: [
      ['lina', "Tu veux des r\u00e9ponses. Je le vois \u00e0 ta fa\u00e7on de te tenir, tu faisais d\u00e9j\u00e0 \u00e7a quand..."],
      ['lina', "Pardon. Le march\u00e9, d'abord."],
      ['hero', "Quand quoi, Haruka ? Tu me connaissais."],
      ['lina', "Je t'ai connu. Ce n'est pas pareil. Je t'en dirai plus quand je serai s\u00fbre que \u00e7a ne te mettra pas en danger."],
      ['lina', "Des soldats portant un cercle de lames ont pris le march\u00e9 aux lanternes. Ils ne pillent rien. Ils attendent. Ils t'attendent, je crois."],
    ],
    obj: 'Repousser les soldats au cercle de lames du march\u00e9 aux lanternes',
    outro: [
      ['narr', "Le dernier soldat plante son arme dans le sol et met un genou \u00e0 terre devant toi."],
      ['Soldat au cercle de lames', "Le Seigneur Raiden vous salue, h\u00e9ritier. Il vous attend \u00e0 la Porte... quand vous saurez tenir debout."],
      ['hero', "H\u00e9ritier de quoi ? ... Il a disparu."],
      ['narr', "Une lanterne de message s'allume \u00e0 ta ceinture."],
      ['lina', "Raiden... L'Ordre des Lames \u00c9ternelles. Ce nom dort dans les archives interdites du sanctuaire. L'Ordre a disparu il y a trois si\u00e8cles."],
      ['lina', "Ren a fouill\u00e9 ces archives, autrefois. Va le trouver, \u00e0 l'est. Et ne parle de ce soldat \u00e0 personne."],
    ],
    dlgx: {},
  },
  m2: {
    title: 'Ce que la pluie efface', giver: 'ren',
    intro: [
      ['ren', "Haruka t'envoie ? Alors elle a peur. Elle n'envoie quelqu'un chez moi que quand elle a peur."],
      ['ren', "Raiden. Kurogane et moi, on a trouv\u00e9 son nom grav\u00e9 dans un sanctuaire en ruine, une semaine avant la nuit du rite. Dessous : \u00ab Nous gardons les sceaux. Malheur \u00e0 qui les ouvre. \u00bb"],
      ['hero', "Les sceaux. Quand Kurogane est tomb\u00e9, une voix a parl\u00e9 d'un premier sceau bris\u00e9."],
      ['ren', "... Tu es s\u00fbr de vouloir la suite ? Moi, je ne le suis plus. Ses lieutenants tiennent les ruelles de la pluie. Fais-les tomber, et Raiden viendra de lui-m\u00eame."],
    ],
    obj: 'Faire tomber les lieutenants de Raiden dans les ruelles de la pluie',
    outro: [
      ['narr', "Sur un mur tremp\u00e9, une phrase vient d'\u00eatre tranch\u00e9e dans la pierre. Elle fume encore."],
      ['narr', "\u00ab H\u00e9ritier. \u00c0 la Porte, \u00e0 la nouvelle lune. Viens seul, ou ne viens pas. \u00bb"],
      ['narr', "Une lanterne de message s'allume \u00e0 ta ceinture."],
      ['lina', "Tu n'iras pas. Il a tenu trois si\u00e8cles. Il a vaincu des \u00c9veill\u00e9s bien plus forts que..."],
      ['lina', "...que n'importe qui."],
      ['hero', "Il m'appelle h\u00e9ritier. Toi, tu m'appelles chasseur. Lequel de vous deux me ment ?"],
      ['lina', "... Kaito surveille la Porte. Si tu y vas, passe par lui. Je ne peux pas t'en emp\u00eacher. Je n'ai jamais pu."],
    ],
    dlgx: {},
  },
  m3: {
    title: 'Le Seigneur des Lames', giver: 'kaito',
    intro: [
      ['kaito', "Nouvelle lune, Porte ferm\u00e9e, et pourtant quelqu'un est assis sur les marches. Il aiguise un sabre depuis deux heures. Le m\u00eame sabre. Deux heures."],
      ['kaito', "Haruka m'a demand\u00e9 de t'emp\u00eacher de passer. Je lui ai dit que j'essaierais. J'ai essay\u00e9. Voil\u00e0."],
      ['kaito', "Il a une garde de chevaliers et de brutes. Et lui, on dit qu'il esquive avant m\u00eame qu'on frappe. Frappe quand il finit ses attaques, pas avant."],
      ['hero', "Si je ne reviens pas, dis \u00e0 Haruka qu'elle me doit des r\u00e9ponses."],
      ['kaito', "Si tu ne reviens pas, c'est moi qui devrai lui annoncer. Alors reviens."],
    ],
    obj: 'Affronter Raiden, Seigneur des Lames, devant la Porte',
    bossCine: [
      ['narr', "Un homme se l\u00e8ve sur les marches du torii. Sa lame ne refl\u00e8te pas la lune.", [0, -1250, 5, 0, -2350, 7]],
      [RAIDEN, "Trois cents ans que je garde le deuxi\u00e8me sceau. Trois cents ans... et c'est toi qu'on m'envoie pour le briser.", [260, -1750, 2.2, 0, -2350, 3.4]],
      ['hero', "Personne ne m'envoie. Je veux savoir qui je suis."],
      [RAIDEN, "Tu le sauras. C'est bien ce qui me fait peur. En garde, h\u00e9ritier : si tu ne peux pas me vaincre, tu ne survivras pas \u00e0 ce que tu vas devenir.", [-300, -1850, 2.8, 0, -2350, 3.2]],
    ],
    outro: [
      ['narr', "Raiden plante son sabre dans la pierre. Il ne tombe pas : il s'incline.", [0, -1500, 6, 0, -2350, 8]],
      [RAIDEN, "Le sceau c\u00e8de. Alors c'est vrai : ta force n'a pas de plafond. Nous l'avions \u00e9crit. Personne ne nous a crus.", [200, -1950, 2.0, 0, -2350, 2.8]],
      ['hero', "Qui \u00e7a, \u00ab nous \u00bb ? Qu'est-ce que je suis ?"],
      [RAIDEN, "La derni\u00e8re cl\u00e9 d'une porte qu'il ne faut jamais ouvrir. L'Ordre a enferm\u00e9 l'Ab\u00eeme sous sept sceaux. Chaque sceau qui tombe te rend un peu de toi... et lui rend un peu de lui."],
      [RAIDEN, "Le sanctuaire ne t'a pas trouv\u00e9 dans cette ruelle, h\u00e9ritier. Il t'a r\u00e9cup\u00e9r\u00e9. Cherche le troisi\u00e8me Gardien au-del\u00e0 de Shirogane. Avant eux."],
      ['narr', "Raiden se d\u00e9fait en une pluie d'acier. Son sabre, lui, reste plant\u00e9 devant la Porte.", [0, -1500, 6, 0, -2350, 8]],
      [VOICE, "Deuxi\u00e8me sceau bris\u00e9."],
      [VOICE, "Encore cinq, et tu te souviendras de tout. Encore cinq, et je serai libre."],
      ['hero', "... Libre ?"],
    ],
    dlgx: { cine: 1 },
  },
};

// Chapitre 3 \u2014 La route des temp\u00eates (\u00e9tape 3) : Ry\u016bjin, Gardien du troisi\u00e8me sceau.
const RYUJIN = 'Ry\u016bjin';
const CHAPTER3 = {
  m1: {
    title: 'Les hommes au masque blanc', giver: 'akira',
    intro: [
      ['akira', "Chasseur ! J'ai deux nouvelles, une mauvaise et une pire. Laquelle d'abord ? ... La mauvaise : la temp\u00eate au-del\u00e0 de Shirogane ne bouge plus. Depuis trois jours, elle tourne sur place."],
      ['akira', "Les caravaniers jurent avoir vu un dragon dans les nuages. Un dragon ! Moi, je vends des nouvelles, pas des l\u00e9gendes... mais celle-l\u00e0 se vend toute seule."],
      ['hero', "Et la pire ?"],
      ['akira', "Des hommes au masque blanc posent des questions sur toi. Ils disent venir du Conseil du sanctuaire. Et pendant ce temps, des ombres envahissent le march\u00e9 aux lanternes, comme si quelqu'un leur avait ouvert la porte."],
    ],
    obj: 'Chasser les ombres du march\u00e9 aux lanternes',
    outro: [
      ['narr', "Sur un toit, un homme au masque blanc te regarde combattre. Quand le dernier soldat tombe, il note quelque chose dans un carnet, puis dispara\u00eet."],
      ['akira', "Tu l'as vu aussi ? Un \u00c9veill\u00e9 du Conseil, qui laisse les ombres te tomber dessus sans lever le petit doigt. Il ne te prot\u00e9geait pas. Il te mesurait."],
      ['akira', "\u00c9coute, je ne fais pas confiance aux gens qui portent des masques. Alors je vais faire ce que je sais faire : trouver des nouvelles. Je suis de ton c\u00f4t\u00e9, chasseur. Gratuitement, pour une fois."],
      ['lina', "Akira a raison de se m\u00e9fier. Le Conseil ne sort jamais du sanctuaire... sauf quand il a peur de perdre quelque chose. Va voir Mio : elle veut t'examiner depuis le duel de Raiden."],
    ],
    dlgx: {},
  },
  m2: {
    title: "Le souvenir dans l'orage", giver: 'mira',
    intro: [
      ['mira', "Assieds-toi. ... Ta lumi\u00e8re a chang\u00e9 depuis le deuxi\u00e8me sceau. Elle pulse, comme un c\u0153ur. Et quand l'orage gronde au loin, elle pulse plus vite."],
      ['mira', "Je ne sais pas ce que \u00e7a veut dire, et \u00e7a m'agace. Des ombres se sont r\u00e9fugi\u00e9es dans les ruelles de la pluie : elles fuient l'orage, elles aussi. Chasse-les. Je veux voir ce que fait ta lumi\u00e8re sous la pluie."],
      ['hero', "Tu me prends pour une exp\u00e9rience, Mio ?"],
      ['mira', "Je te prends pour un patient qui ne gu\u00e9rit pas comme les autres. Ce n'est pas pareil. Va."],
    ],
    obj: "Chasser les ombres r\u00e9fugi\u00e9es dans les ruelles de la pluie",
    outro: [
      ['narr', "Un \u00e9clair frappe la ruelle. Pendant une seconde, tout devient blanc, et tu n'es plus l\u00e0."],
      ['narr', "Tu es petit. Une femme te serre contre elle sous la pluie. Tu ne vois pas son visage, seulement ses mains, couvertes de la m\u00eame lumi\u00e8re que les tiennes."],
      ['Une femme', "Cours, mon petit. Ne regarde pas l'orage. Le dragon nous prot\u00e8ge, mais il ne pourra pas tenir longtemps."],
      ['narr', "Puis la ruelle revient. Il pleut. Mio te tient par l'\u00e9paule."],
      ['mira', "Tu es rest\u00e9 immobile dix secondes, les yeux ouverts. ... Ta m\u00e8re ? Alors tu avais une famille. Et le dragon de la temp\u00eate l'a connue."],
      ['mira', "Kaito dit que la temp\u00eate descend vers la Porte. Si ce dragon vient, ne le combats pas seulement. \u00c9coute-le aussi."],
    ],
    dlgx: {},
  },
  m3: {
    title: "Le dieu-dragon de l'orage", giver: 'kaito',
    intro: [
      ['kaito', "Tu as vu le ciel ? La temp\u00eate a quitt\u00e9 Shirogane. Elle est au-dessus de la Porte, et elle tourne comme un tourbillon autour du torii."],
      ['kaito', "Il y a des fant\u00f4mes partout l\u00e0-bas : des Onry\u014d, des femmes en kimono blanc qui flottent. Ils traversent les coups, parfois. Si un coup passe \u00e0 travers, ne t'acharne pas : recule et attends qu'il revienne."],
      ['kaito', "Et le dragon... il vole bas, il crache de l'orage, et sa queue balaie tout autour de lui. Les cercles d'\u00e9clairs au sol, tu sors avant qu'ils tombent."],
      ['hero', "Un dieu-dragon. Haruka va encore dire que je cherche les ennuis."],
      ['kaito', "Haruka va dire que tu dois revenir. Moi aussi. C'est la troisi\u00e8me fois que je te le dis, alors fais-le."],
    ],
    obj: "Affronter Ry\u016bjin, le dieu-dragon de l'orage, devant la Porte",
    bossCine: [
      ['narr', "Les nuages s'ouvrent au-dessus de la Porte. Un corps immense descend en spirale, couvert d'\u00e9cailles couleur d'oc\u00e9an.", [0, -1250, 8, 0, -2350, 10]],
      [RYUJIN, "H\u00e9ritier. Il y a dix ans, j'ai cach\u00e9 une femme et son enfant dans mes nuages. Je n'ai pas pu les garder tous les deux.", [300, -1700, 4.5, 0, -2350, 6]],
      ['hero', "Ma m\u00e8re. Tu l'as connue."],
      [RYUJIN, "Je garde le troisi\u00e8me sceau, et je garde ce qui reste de ta lign\u00e9e. Si tu ne peux pas vaincre l'orage, tu ne pourras pas entendre ce qu'elle t'a laiss\u00e9. Viens.", [-340, -1800, 5, 0, -2350, 6]],
    ],
    outro: [
      ['narr', "Le dragon se pose au pied de la Porte. La pluie s'arr\u00eate d'un seul coup.", [0, -1500, 8, 0, -2350, 9]],
      [RYUJIN, "Ta force grandit plus vite que je ne le craignais. Ta m\u00e8re avait la m\u00eame. Elle s'appelait Towa. C'\u00e9tait son nom, et c'est le tien.", [260, -1900, 3.5, 0, -2350, 5]],
      ['hero', "Towa... O\u00f9 est-elle ?"],
      [RYUJIN, "L\u00e0 o\u00f9 vont les h\u00e9ritiers qui refusent d'ouvrir les sceaux. Sous le monde. Si tu continues, tu la trouveras... et l'Ab\u00eeme te trouvera aussi."],
      ['narr', "Ry\u016bjin se d\u00e9fait en pluie. Pour la premi\u00e8re fois depuis des semaines, la route au-del\u00e0 de Shirogane est d\u00e9gag\u00e9e.", [0, -1500, 8, 0, -2350, 9]],
      [VOICE, "Troisi\u00e8me sceau bris\u00e9."],
      [VOICE, "Tu as entendu ta m\u00e8re ? Moi, je l'entends tous les jours. Elle est juste \u00e0 c\u00f4t\u00e9 de moi."],
    ],
    dlgx: { cine: 1 },
  },
};

// Chapitre 4 \u2014 Les Masques de Cendre (\u00e9tape 4) : Gashadokuro, Gardien du quatri\u00e8me sceau.
const GASHA = 'Gashadokuro';
const CHAPTER4 = {
  m1: {
    title: 'Les Masques de Cendre', giver: 'lina',
    intro: [
      ['lina', "Tu es revenu. Bien. ... Je dois te dire quelque chose, et je n'aime pas \u00e7a. Une guilde est arriv\u00e9e par la route de Shirogane, maintenant que l'orage est parti."],
      ['lina', "On les appelle les Masques de Cendre. Leurs \u00c9veill\u00e9s sont plus forts que les n\u00f4tres, et personne ne sait d'o\u00f9 ils viennent. Le Conseil dit qu'ils sont dangereux. Pour une fois, je crois le Conseil."],
      ['lina', "Ils ont l\u00e2ch\u00e9 des ombres et des armures poss\u00e9d\u00e9es dans le march\u00e9 aux lanternes. Des armures vides qui marchent, chasseur. Elles encaissent comme des murs : frappe-les apr\u00e8s leurs grands coups, pas avant."],
      ['hero', "Et toi, Haruka ? Tu as peur de quoi, exactement ?"],
      ['lina', "Qu'ils soient venus pour la m\u00eame chose que le Conseil. Pour toi."],
    ],
    obj: 'Repousser les ombres et les armures poss\u00e9d\u00e9es du march\u00e9 aux lanternes',
    outro: [
      ['narr', "Dans les d\u00e9bris d'une armure, tu trouves un masque gris. \u00c0 l'int\u00e9rieur, il n'y a pas de visage : seulement de la cendre, encore ti\u00e8de."],
      ['lina', "De la cendre d'Ombre. On ne trouve \u00e7a qu'\u00e0 un endroit : l\u00e0 o\u00f9 on a greff\u00e9 l'Ombre \u00e0 quelqu'un et que \u00e7a a mal tourn\u00e9."],
      ['lina', "...Je n'ai rien dit. Va voir Mio. Elle m'a demand\u00e9 de t'envoyer \u00e0 elle d\u00e8s ton retour, et elle avait une dr\u00f4le de voix."],
    ],
    dlgx: {},
  },
  m2: {
    title: 'La lumi\u00e8re qui br\u00fble', giver: 'mira',
    intro: [
      ['mira', "Montre-moi tes mains. ... L\u00e0, tu vois ces marques ? Ce sont des br\u00fblures. Ta lumi\u00e8re ne te ronge pas comme les autres \u00c9veill\u00e9s. Elle te br\u00fble. Depuis le troisi\u00e8me sceau."],
      ['hero', "Je n'ai rien senti."],
      ['mira', "\u00c9videmment. Elle te soigne en m\u00eame temps qu'elle te br\u00fble. Tu es un feu qui se nourrit de lui-m\u00eame. Je n'ai jamais rien vu de pareil, et je n'en dirai rien au sanctuaire."],
      ['mira', "Les Masques de Cendre fouillent les ruelles de la pluie. Ils cherchent quelque chose, ou quelqu'un. Vas-y, mais ne te bats pas plus que n\u00e9cessaire. S'il te pla\u00eet."],
    ],
    obj: 'Chasser les Masques de Cendre des ruelles de la pluie',
    outro: [
      ['narr', "Un Masque de Cendre agonise contre un mur. Il rit doucement."],
      ['Masque de Cendre', "Le Conseil vous fabrique un par un, avec des enfants et de l'Ombre. Nous, on a juste fait pareil, en plus grand. Le Gardien des Ossements est fait de nos rat\u00e9s."],
      ['narr', "Il se d\u00e9fait en cendre avant que tu puisses r\u00e9pondre."],
      ['mira', "Fabriqu\u00e9s... Avec des enfants. Non. Non, c'est un mensonge pour te faire douter. Il le faut."],
      ['kaito', "Chasseur ! La Porte. Le sol s'ouvre devant le torii, et il en sort des os. Beaucoup d'os."],
    ],
    dlgx: {},
  },
  m3: {
    title: 'Le Gardien des Ossements', giver: 'kaito',
    intro: [
      ['kaito', "Je ne vais pas faire de blague cette fois. Il y a un squelette devant la Porte, haut comme le sanctuaire. Il sort du sol jusqu'\u00e0 la taille, et il a des bras qui pourraient \u00e9craser une maison."],
      ['kaito', "Il est lent. Mais quand il l\u00e8ve les deux mains, tout ce qui est autour de lui est \u00e9cras\u00e9. Et il fait pleuvoir des os. Reste mobile, et ne reste jamais devant ses griffes."],
      ['hero', "Kaito. Tu as peur ?"],
      ['kaito', "Tout le temps. C'est pour \u00e7a que je suis encore vivant. Reviens, d'accord ?"],
    ],
    obj: 'Vaincre Gashadokuro, le Gardien des Ossements, devant la Porte',
    bossCine: [
      ['narr', "La terre se fend au pied de la Porte. Un cr\u00e2ne gigantesque s'\u00e9l\u00e8ve, des flammes violettes au fond des orbites.", [0, -1200, 10, 0, -2350, 12]],
      [GASHA, "Encore un. Encore un enfant de lumi\u00e8re. Ils m'en ont donn\u00e9 des centaines, tu sais. Ceux qui ne brillaient pas assez.", [320, -1650, 5.5, 0, -2350, 8]],
      ['hero', "Qui t'a donn\u00e9 des enfants ?"],
      [GASHA, "Ceux qui portent des masques. Tous ceux qui portent des masques. Je garde le quatri\u00e8me sceau avec leurs os. Viens ajouter les tiens.", [-360, -1750, 6, 0, -2350, 8]],
    ],
    outro: [
      ['narr', "Le squelette s'effondre en une avalanche d'os. Le silence qui suit est plus lourd que le combat.", [0, -1450, 9, 0, -2350, 10]],
      [GASHA, "Tu ne br\u00fbles pas... comme eux. Tu br\u00fbles comme elle. La femme Towa. Elle aussi, elle m'a vaincu. Elle a pleur\u00e9 sur chacun de mes os.", [280, -1850, 4.5, 0, -2350, 6]],
      ['hero', "Repose-toi. Tous. Je ne vous oublierai pas."],
      ['narr', "Les os se couvrent de petites lumi\u00e8res, une par \u00c9veill\u00e9 perdu, puis s'\u00e9teignent doucement.", [0, -1450, 9, 0, -2350, 10]],
      [VOICE, "Quatri\u00e8me sceau bris\u00e9."],
      [VOICE, "Tu commences \u00e0 comprendre ce qu'ils font, l\u00e0-haut. Moi, je n'ai jamais fabriqu\u00e9 personne. Penses-y."],
    ],
    dlgx: { cine: 1 },
  },
};

// Chapitre 5 \u2014 Le monde d'en dessous (\u00e9tape 5) : Yomi, Reine des Ombres, Gardienne du cinqui\u00e8me sceau.
const YOMI = 'Yomi';
const CHAPTER5 = {
  m1: {
    title: 'Le nom effac\u00e9', giver: 'setsuna',
    intro: [
      ['setsuna', "H\u00e9ritier. Depuis la chute du quatri\u00e8me sceau, les pierres du vieux temple chauffent. Les inscriptions effac\u00e9es reviennent, lettre apr\u00e8s lettre."],
      ['setsuna', "Le huiti\u00e8me nom, celui que les pr\u00eatres ont gratt\u00e9 : \u00ab To... \u00bb. Il en manque toujours la fin. Mais chaque nuit, des ombres viennent griffer le mur, comme pour l'effacer encore."],
      ['setsuna', "Elles passent par le march\u00e9 aux lanternes. Arr\u00eate-les, et je lirai le nom avant elles."],
      ['hero', "Ry\u016bjin m'a donn\u00e9 un nom. Towa."],
      ['setsuna', "Alors nous allons voir si les pierres sont d'accord avec un dragon."],
    ],
    obj: 'Arr\u00eater les ombres qui veulent effacer le nom du temple',
    outro: [
      ['setsuna', "C'est \u00e9crit. \u00ab Towa Yoru, h\u00e9ritier de la lign\u00e9e, confi\u00e9 \u00e0 la nuit. \u00bb Yoru... la nuit. Ta m\u00e8re t'a donn\u00e9 le nom de ce qui allait te cacher."],
      ['hero', "Towa Yoru. ... \u00c7a sonne juste. C'est bizarre, \u00e7a sonne juste."],
      ['setsuna', "Sous le nom, il y a une derni\u00e8re ligne : \u00ab La Reine d'en dessous garde ce que les vivants ont laiss\u00e9. \u00bb Ren conna\u00eet le chemin vers une Grande Porte. Il l'a toujours su."],
    ],
    dlgx: {},
  },
  m2: {
    title: 'La Grande Porte des ruelles', giver: 'ren',
    intro: [
      ['ren', "Setsuna t'envoie. Alors c'est le moment. ... Il y a une Grande Porte sous les ruelles de la pluie. Kurogane l'a franchie avec toi, il y a dix ans. Moi, je suis rest\u00e9 de ce c\u00f4t\u00e9."],
      ['ren', "Elle s'entrouvre. Les ombres qui en sortent ne sont plus des soldats : ce sont des fant\u00f4mes, des armures, des choses qui ont v\u00e9cu de l'autre c\u00f4t\u00e9 trop longtemps."],
      ['ren', "Cette fois, je viens avec toi jusqu'\u00e0 l'entr\u00e9e. J'ai fui une fois. Je ne fuirai pas deux fois."],
      ['hero', "Merci, Ren."],
    ],
    obj: 'Tenir les ruelles de la pluie pendant que la Grande Porte s\'entrouvre',
    outro: [
      ['narr', "Quand la derni\u00e8re ombre tombe, la Grande Porte souffle un vent froid. Dans ce vent, une voix grave, fatigu\u00e9e, que tu reconnais."],
      ['vargas', "Si tu entends ceci, petit, c'est que tu es all\u00e9 plus loin que moi. Je n'ai pas pu te dire ton nom : l'Ombre me l'avait pris. Mais elle, elle le garde."],
      ['vargas', "La Reine d'en dessous n'est pas ton ennemie. Elle est la derni\u00e8re Gardienne qui a aim\u00e9 ta m\u00e8re. Bats-la quand m\u00eame. C'est la seule fa\u00e7on de l'\u00e9couter."],
      ['ren', "...Kurogane. Dix ans, et il pensait encore \u00e0 toi. Va. Haruka t'attend devant la Porte. Elle a insist\u00e9 pour te parler elle-m\u00eame."],
    ],
    dlgx: {},
  },
  m3: {
    title: "La Reine des Ombres", giver: 'lina',
    intro: [
      ['lina', "Towa Yoru. Setsuna me l'a dit. ... Je le savais, depuis toujours. Le Conseil me l'avait dit, la nuit du rite. Je chantais pour que tu n'aies pas peur."],
      ['hero', "Tu m'as menti pendant tout ce temps."],
      ['lina', "Je t'ai prot\u00e9g\u00e9 pendant tout ce temps. Les deux sont vrais, et je ne te demande pas de choisir. Je te demande de revenir."],
      ['lina', "La Reine appara\u00eet devant la Porte, avec sa cour de fant\u00f4mes. Elle frappe de pr\u00e8s, elle lance des sph\u00e8res d'ombre en \u00e9ventail, et elle peut dispara\u00eetre pour r\u00e9appara\u00eetre sur toi. Quand l'\u00e9clipse vient, sors du cercle."],
    ],
    obj: 'Vaincre Yomi, la Reine des Ombres, devant la Porte',
    bossCine: [
      ['narr', "La Porte s'ouvre en grand, pour la premi\u00e8re fois. Une femme en kimono noir flotte au seuil, le visage cach\u00e9 par un masque blanc \u00e0 cornes.", [0, -1250, 6, 0, -2350, 8]],
      [YOMI, "Towa Yoru. Tu as les mains de ta m\u00e8re, et la col\u00e8re de Kurogane. C'est une mauvaise combinaison pour quelqu'un qui veut rester en vie.", [260, -1750, 2.6, 0, -2350, 3.8]],
      ['hero', "O\u00f9 est-elle ?"],
      [YOMI, "Ici. Derri\u00e8re moi. Elle est devenue la Gardienne de rien du tout, pour qu'on ne t'oblige jamais \u00e0 ouvrir les sceaux. Je garde le cinqui\u00e8me. Prouve que tu m\u00e9rites son sacrifice.", [-300, -1850, 3, 0, -2350, 3.6]],
    ],
    outro: [
      ['narr', "Yomi tombe \u00e0 genoux. Son masque se fend, et dessous, il n'y a qu'un visage triste et tr\u00e8s ancien.", [0, -1500, 6, 0, -2350, 8]],
      [YOMI, "Ta m\u00e8re m'a demand\u00e9 une seule chose : que je te dise de ne pas aller jusqu'au bout. Sept sceaux, et l'Ab\u00eeme est libre. Six, et tu peux encore choisir.", [200, -1950, 2.2, 0, -2350, 3]],
      ['hero', "Choisir quoi ?"],
      [YOMI, "Entre devenir son \u00e9gal... ou prendre sa place, comme elle. Le Conseil veut le premier. Elle voulait le second. Moi, je veux juste que tu choisisses toi-m\u00eame."],
      ['narr', "La Reine se dissout en fum\u00e9e violette. La Grande Porte reste entrouverte, et derri\u00e8re, tr\u00e8s loin, une lanterne brille.", [0, -1500, 6, 0, -2350, 8]],
      [VOICE, "Cinqui\u00e8me sceau bris\u00e9."],
      [VOICE, "Bonjour, Yoru. Il ne reste que deux portes entre nous. J'ai h\u00e2te de te voir en entier."],
    ],
    dlgx: { cine: 1 },
  },
};

// Apr\u00e8s le chapitre 2 : Portes r\u00e9siduelles (missions rejouables, pour l'exp\u00e9rience et l'or).
// Elles ne font pas avancer l'histoire et le disent clairement.
const REPLAY = {
  m1: {
    title: 'Porte r\u00e9siduelle : le march\u00e9',
    intro: [['lina', "Une Porte r\u00e9siduelle s'est ouverte au march\u00e9 aux lanternes. Des \u00e9chos de soldats, rien de plus... mais ils frappent fort."]],
    obj: 'Refermer la Porte r\u00e9siduelle du march\u00e9 aux lanternes',
    outro: [['lina', "La Porte r\u00e9siduelle s'est referm\u00e9e. Les marchands rouvrent d\u00e9j\u00e0. Ils ont commenc\u00e9 \u00e0 t'appeler \u00ab le veilleur \u00bb."]],
  },
  m2: {
    title: 'Porte r\u00e9siduelle : les ruelles',
    intro: [['sam', "Encore des ombres dans les ruelles de la pluie. Si \u00e7a continue, je vais vendre des parapluies blind\u00e9s. Tu me dois une part des b\u00e9n\u00e9fices, d'ailleurs."]],
    obj: 'Refermer la Porte r\u00e9siduelle des ruelles de la pluie',
    outro: [['lina', "Les ruelles sont calmes. Merci, chasseur. Garde la main : la suite ne tardera plus."]],
  },
  m3: {
    title: "Porte r\u00e9siduelle : l'\u00e9cho du duel",
    intro: [['kaito', "La Porte a gard\u00e9 une empreinte de ton duel avec Raiden. Un \u00e9cho qui se bat comme lui, mais sans son honneur. Fais-le taire."]],
    obj: "Vaincre l'\u00e9cho de Raiden devant la Porte",
    bossCine: [['narr', "La Porte rejoue votre duel. L'\u00e9cho de Raiden l\u00e8ve une lame sans reflet.", [0, -1250, 5, 0, -2350, 7]]],
    outro: [['lina', "L'\u00e9cho s'est bris\u00e9. Encore une Porte referm\u00e9e. Repose-toi, puis reviens me voir : il y en aura d'autres."]],
  },
};

// Ce que dit Haruka quand on lui parle \u00e0 la fin d'un chapitre (avant de passer \u00e0 l'\u00e9tape suivante).
const NEXT_STAGE = {
  1: [
    ['lina', "Tu as bien dormi ? Moi non plus."],
    ['lina', "Ce matin, on a trouv\u00e9 des entailles sur tous les murs du march\u00e9. Un cercle de lames, grav\u00e9 d'un seul coup, \u00e0 hauteur des yeux. Personne n'a rien entendu."],
    ['lina', "Ce symbole n'appartient pas au sanctuaire. Il est plus vieux que lui. Reparle-moi quand tu seras pr\u00eat : on commence par le march\u00e9."],
  ],
  2: [
    ['lina', "Je sais ce que Raiden t'a dit. Je ne te demande pas de me pardonner. Je te demande d'attendre encore un peu."],
    ['lina', "La route au-del\u00e0 de Shirogane est ferm\u00e9e par une temp\u00eate qui ne bouge plus. Akira, sur la place de la Lune, dit que des hommes au masque blanc posent des questions sur toi."],
    ['lina', "Va le voir quand tu seras pr\u00eat. Et m\u00e9fie-toi des masques, m\u00eame de ceux qui viennent de chez moi."],
  ],
  3: [
    ['lina', "Towa. Ry\u016bjin t'a donn\u00e9 ce nom, et tu me regardes comme si je le connaissais d\u00e9j\u00e0. ... On en parlera. Pas aujourd'hui."],
    ['lina', "La route est ouverte, et ce qui arrive par elle ne me pla\u00eet pas : une guilde, les Masques de Cendre. Reparle-moi quand tu seras repos\u00e9."],
  ],
  4: [
    ['lina', "Mio m'a racont\u00e9 pour tes mains. Et pour ce que disait le Masque. ... Je ne peux pas te dire que c'est faux."],
    ['lina', "Setsuna te cherche. Les pierres du vieux temple parlent \u00e0 nouveau. Va la voir quand tu seras pr\u00eat : c'est ton nom qui revient."],
  ],
  5: [
    ['lina', "Six, et tu peux encore choisir. Yomi a dit \u00e7a, non ? Ren me l'a r\u00e9p\u00e9t\u00e9 trois fois."],
    ['lina', "Le Conseil s'est r\u00e9uni cette nuit. Je n'ai pas \u00e9t\u00e9 invit\u00e9e. \u00c7a veut dire qu'ils ont d\u00e9cid\u00e9 quelque chose sur toi, et sur moi."],
    ['lina', "En attendant, la Grande Porte entrouverte laisse fuir l'Ombre : des Portes r\u00e9siduelles s'ouvrent dans le village. Garde la main, Yoru. La suite viendra du sanctuaire lui-m\u00eame."],
  ],
  more: [
    ['lina', "D'autres Portes r\u00e9siduelles se sont ouvertes, plus fortes que les derni\u00e8res. Le Conseil ne dit toujours rien. D'ici l\u00e0, garde la main."],
  ],
};

// Journal de qu\u00eate quand le chapitre est fini
const CHAPTER_DONE = {
  1: ['Chapitre 1 termin\u00e9 : Le Gardien oubli\u00e9', "Parle \u00e0 Haruka pour la suite de l'histoire"],
  2: ['Chapitre 2 termin\u00e9 : Le Seigneur des Lames', 'Parle \u00e0 Haruka pour la suite de l\'histoire'],
  3: ['Chapitre 3 termin\u00e9 : La route des temp\u00eates', 'Parle \u00e0 Haruka pour la suite de l\'histoire'],
  4: ['Chapitre 4 termin\u00e9 : Les Masques de Cendre', 'Parle \u00e0 Haruka pour la suite de l\'histoire'],
  5: ['Chapitre 5 termin\u00e9 : Le monde d\'en dessous', 'Parle \u00e0 Haruka : des Portes r\u00e9siduelles se sont ouvertes'],
  more: ['Portes r\u00e9siduelles referm\u00e9es', "Parle \u00e0 Haruka : d'autres Portes r\u00e9siduelles"],
};

// Qu\u00eates secondaires (m\u00eames identifiants, m\u00eames vagues, m\u00eames r\u00e9compenses)
const SIDE = {
  q_mira: {
    title: "Le prix de l'\u00c9veil",
    intro: [
      ['mira', "C'est toi, le chasseur du march\u00e9 ? Assieds-toi. Non, vraiment, assieds-toi : tu saignes et tu ne t'en rends m\u00eame pas compte."],
      ['mira', "Chez les autres \u00c9veill\u00e9s, l'Ombre ronge un peu le corps \u00e0 chaque combat. On appelle \u00e7a la br\u00fblure. Chez toi... rien. Ta lumi\u00e8re revient plus forte, comme si elle se nourrissait."],
      ['hero', "C'est grave, docteur ?"],
      ['mira', "Je ne suis pas docteur, et je ne sais pas. C'est \u00e7a qui m'inqui\u00e8te. Des soldats r\u00f4dent autour de mon pavillon, au sud : ils sentent les bless\u00e9s. Chasse-les, puis laisse-moi t'examiner."],
    ],
    obj: "Prot\u00e9ger le pavillon de soins de Mio des Soldats de l'Ombre",
    outro: [
      ['mira', "Mes patients dorment. Et toi, tu n'as m\u00eame pas une \u00e9gratignure de plus."],
      ['mira', "Je vais noter tout \u00e7a dans mon carnet. Et je ne le montrerai pas au sanctuaire. Pas encore. Je ne sais pas pourquoi, mais je pr\u00e9f\u00e8re."],
    ],
  },
  q_kaito: {
    title: 'Les feux de signal \u00e9teints',
    intro: [
      ['kaito', "J'ai un petit souci de toit. Ma tour de guet, \u00e0 l'est, ne r\u00e9pond plus. Sans les feux, le sanctuaire est aveugle, et moi je suis au ch\u00f4mage."],
      ['kaito', "Des archers d'ombre l'ont prise, des assassins couvrent leurs arri\u00e8res. \u00c7a sent l'embuscade, alors forc\u00e9ment, j'ai pens\u00e9 \u00e0 toi."],
      ['hero', "C'est un compliment ?"],
      ['kaito', "Un compliment et une corv\u00e9e. Le meilleur des deux mondes."],
    ],
    obj: "Reprendre la tour de guet de Kaito aux archers de l'ombre",
    outro: [
      ['kaito', "Les feux brillent ! Dis... je ne l'ai racont\u00e9 \u00e0 personne. La nuit o\u00f9 la Porte s'est ouverte, j'ai vu une lumi\u00e8re violette tomber dans ta ruelle."],
      ['kaito', "Haruka y \u00e9tait d\u00e9j\u00e0. Avant la lumi\u00e8re. Comme si elle savait o\u00f9 regarder. ... Oublie ce que je viens de dire, d'accord ?"],
    ],
  },
  q_ren: {
    title: 'Le dernier souvenir',
    intro: [
      ['ren', "Tu as l'\u00e9clat de l'\u00c9veil. Moi aussi, autrefois. Je suis Ren. J'\u00e9tais dans la troupe de Kurogane, la nuit du rite. Je suis rest\u00e9 en arri\u00e8re."],
      ['ren', "Un chevalier d'ombre r\u00f4de dans le quartier ouest. Il a une entaille sur le casque, exactement l\u00e0 o\u00f9 S\u00f4ta avait sa cicatrice. S\u00f4ta riait tout le temps."],
      ['hero', "Tu crois que les Ombres \u00e9taient des hommes ?"],
      ['ren', "Je crois que les \u00c9veill\u00e9s qui vont trop loin ne meurent pas. Ils deviennent \u00e7a. Lib\u00e8re-le. C'est tout ce que je peux encore faire pour lui : t'envoyer, toi."],
    ],
    obj: "Lib\u00e9rer S\u00f4ta, l'ancien camarade de Ren devenu chevalier d'ombre",
    outro: [
      ['ren', "Il a dit quelque chose, \u00e0 la fin ? ... \u00ab Kurogane avait raison. \u00bb Bien s\u00fbr. Il avait toujours raison, ce vieux t\u00eatu."],
      ['ren', "Si les Ombres sont des \u00c9veill\u00e9s perdus, alors le sanctuaire le sait. Il le sait depuis le d\u00e9but."],
    ],
  },
  q_echo: {
    title: 'Ce que la Porte garde',
    intro: [
      ['lina', "Les pr\u00eatres sentent une r\u00e9sonance sur l'esplanade. Ce qui restait de l'arm\u00e9e de Kurogane se reforme, sans chef et sans but. Juste de la col\u00e8re."],
      ['hero', "Avant que j'y aille : tu \u00e9tais l\u00e0, la nuit du rite. Qu'est-ce que tu faisais ?"],
      ['lina', "Je tenais une lanterne. J'avais seize ans, et je tenais une lanterne. ... Va, s'il te pla\u00eet."],
    ],
    obj: "Dissiper l'\u00e9cho de l'arm\u00e9e de l'ombre devant la Porte",
    outro: [
      ['lina', "L'\u00e9cho s'est tu. Merci."],
      ['lina', "Il y avait une chanson, cette nuit-l\u00e0. Je la chantais pour calmer un enfant qui avait peur. Je ne l'ai plus jamais chant\u00e9e depuis."],
      ['hero', "\u00ab Dors, petite lanterne... \u00bb"],
      ['lina', "... Ne me demande pas \u00e7a maintenant. S'il te pla\u00eet."],
    ],
  },
  q_kitsune: {
    title: 'Le Kitsune aux Neuf Queues',
    intro: [
      ['sam', "Une affaire, chasseur. Dans les collines de l'ouest, un kitsune \u00e0 neuf queues effraie mes caravanes. Mes p\u00eaches arrivent en compote."],
      ['sam', "Les anciens disent que c'est un esprit gardien, plus vieux que le village. Il ne se laisse monter que par une \u00e2me qu'il a d\u00e9j\u00e0 connue. Personne n'y est arriv\u00e9 depuis trois cents ans."],
      ['hero', "Et tu m'envoies, moi."],
      ['sam', "Je t'envoie toi, parce que les soldats reculent devant toi. Un marchand reconna\u00eet une bonne affaire."],
    ],
    obj: '\u00c9prouver le Kitsune aux Neuf Queues pour qu\'il accepte de te porter',
    outro: [
      ['narr', "Le Kitsune cesse de se battre. Il pose son museau contre ton front et ferme les yeux, longtemps."],
      ['sam', "Il... il s'incline. Comme devant un vieil ami. Appuie sur la touche de monture : il viendra quand tu l'appelleras."],
      ['sam', "Trois cents ans, hein. Je crois que je vais arr\u00eater les p\u00eaches et \u00e9crire des chansons."],
    ],
  },
  q_akira: {
    title: 'Les ombres de Shirogane',
    intro: [
      ['akira', "Un chasseur de Yoruzato sur la place de la Lune ! Akira, marchand de nouvelles. Premi\u00e8re info, gratuite : tout le monde ici parle de toi."],
      ['akira', "Deuxi\u00e8me info, payante : depuis la chute de Kurogane, des soldats d'ombre tiennent le grand carrefour. Et le sanctuaire de Yoruzato a pay\u00e9 la guilde pour qu'on n'en parle pas."],
      ['hero', "Pourquoi payer pour cacher \u00e7a ?"],
      ['akira', "Excellente question. Je te vends la r\u00e9ponse contre le carrefour. Nettoie-le, et on en reparle."],
    ],
    obj: 'Chasser les ombres du grand carrefour de Shirogane',
    outro: [
      ['akira', "March\u00e9 conclu. Le sanctuaire ach\u00e8te notre silence depuis dix ans, chaque fois qu'une Porte s'ouvre."],
      ['akira', "Et une vieille l\u00e9gende tra\u00eene \u00e0 Shirogane : un ordre de sabreurs qui gardaient \u00ab les sept serrures du monde \u00bb. Si tu entends parler d'eux un jour, reviens me voir. Je paie bien les histoires vraies."],
    ],
  },
  q_hana: {
    title: 'Le march\u00e9 aux fleurs',
    intro: [
      ['hana', "Chasseur ! Hana, fleuriste. Oui, ce tas de p\u00e9tales \u00e9cras\u00e9s, c'\u00e9tait ma boutique."],
      ['hana', "Des ombres plus rapides que des chats ont tout pi\u00e9tin\u00e9, et des mages dessinent par terre des cercles qui font boum. Mes b\u00e9gonias n'ont rien demand\u00e9 \u00e0 personne !"],
      ['hana', "\u00c9loigne-toi des cercles lumineux avant qu'ils \u00e9clatent. Et les ombres fuyantes esquivent : attends qu'elles finissent leur petit pas de danse."],
      ['hero', "Je vais sauver tes b\u00e9gonias."],
      ['hana', "Tu dis \u00e7a pour rire, mais je compte vraiment sur toi !"],
    ],
    obj: 'Nettoyer le march\u00e9 aux fleurs de Hana : ombres fuyantes et mages',
    outro: [
      ['hana', "Mes fleurs ! Enfin, presque toutes. Celle-ci, garde-la : une fleur de lune. Elle ne s'ouvre que la nuit, et seulement pour ceux qui reviennent de loin."],
      ['hana', "... Elle vient de s'ouvrir. En plein jour. Bizarre. Bon, prends-la quand m\u00eame !"],
    ],
  },
  q_goro: {
    title: 'Le chaudron disparu',
    intro: [
      ['goro', "CHASSEUR ! Goro, ramen, Shirogane, catastrophe ! Mon chaudron de bouillon a \u00e9t\u00e9 vol\u00e9 ! Trois jours de cuisson ! TROIS !"],
      ['goro', "Une bande d'ombres l'a emport\u00e9 \u00e0 l'est. Des assassins, des archers sur les toits. Qu'est-ce qu'une ombre fait d'un bouillon, hein ? Elle n'a m\u00eame pas d'estomac !"],
      ['hero', "Peut-\u00eatre qu'elle a simplement bon go\u00fbt."],
      ['goro', "... J'aime bien ta r\u00e9ponse. Ram\u00e8ne-le, et tu manges gratuit jusqu'\u00e0 la fin de tes jours. Ou des miens. Les premiers qui arrivent."],
    ],
    obj: 'R\u00e9cup\u00e9rer le chaudron de Goro : assassins, ombres fuyantes et archers',
    outro: [
      ['goro', "Mon bouillon ! Intact ! Il a m\u00eame meilleur go\u00fbt ! Qu'est-ce qu'ils lui ont fait ? Non. Ne me le dis pas."],
      ['goro', "Assieds-toi. Premier bol de ta vie gratuite. Et si tu croises un Gardien de Porte, dis-lui que chez Goro, c'est ouvert."],
    ],
  },
  q_setsuna: {
    title: 'Le temple des oubli\u00e9s',
    intro: [
      ['setsuna', "Tu es celui que la pluie appelle \u00ab h\u00e9ritier \u00bb. Ne t'\u00e9tonne pas : les murs du temple entendent tout. Je suis Setsuna."],
      ['setsuna', "Un invocateur s'est install\u00e9 dans les ruines, au nord-ouest. Il ne pille rien. Il lit. Il lit les inscriptions qu'aucun pr\u00eatre n'a le droit de lire."],
      ['setsuna', "Tue-le en premier, sinon ses soldats t'engloutiront. Ensuite, regarde le mur du fond. Je crois que quelqu'un t'y attend depuis longtemps."],
      ['hero', "Quelqu'un ? Sur un mur ?"],
      ['setsuna', "Un nom. Ou ce qu'il en reste."],
    ],
    obj: "Vaincre l'invocateur du vieux temple et ses mages",
    outro: [
      ['setsuna', "Le temple respire de nouveau. Regarde : la liste des Gardiens de l'Ordre. Sept noms. Un huiti\u00e8me a \u00e9t\u00e9 effac\u00e9 au burin, tr\u00e8s soigneusement."],
      ['setsuna', "Sous les \u00e9clats, on devine une seule syllabe : \u00ab To \u00bb. Des pr\u00eatres de Yoruzato sont venus faire ce travail il y a dix ans. Je ne l'avais jamais dit \u00e0 personne. Jusqu'\u00e0 toi."],
    ],
  },
};

// Ce que disent les personnages quand ils n'ont pas de mission pour toi.
// wait = pendant le chapitre 1, w2 = \u00e0 partir du chapitre 2, done = entre deux chapitres.
const CHAT = {
  lina: {
    wait: ["La colonne de lumi\u00e8re violette te guide. Moi, je ne peux que t'attendre ici. Alors reviens.", "Tu manges assez ? Ne fais pas cette t\u00eate : il faut bien que quelqu'un te le demande."],
    w2: ["Raiden ne ment pas. Je le sais. C'est bien ce qui me fait peur.", "Si tu me regardes comme \u00e7a, je vais finir par tout te dire. Et ce n'est pas encore le moment."],
    done: [["Laisse-moi encore un peu de temps. Quand tu seras pr\u00eat pour la suite, dis-le-moi."]],
  },
  sam: {
    wait: ["Une p\u00eache ? Pour toi, prix d'ami. C'est-\u00e0-dire le double, mais avec le sourire.", "Les lanternes blanches, on les commande avant un deuil. Pas apr\u00e8s. Souviens-t'en."],
    w2: ["Un cercle de lames ? M\u00e9fie-toi des gens qui t'attendent poliment.", "J'ai vendu des lanternes au sanctuaire hier. Des blanches. Je pr\u00e9f\u00e8re te le dire."],
    done: ["Les gens ressortent le soir. Mauvais pour la vente de lanternes, bon pour tout le reste."],
  },
  kaito: {
    wait: ["D'en haut, le village ressemble \u00e0 une carte. Et toi, tu es le petit point qui court partout.", "Les toits plats sont les meilleurs. Les toits en tuiles, c'est pour ceux qui aiment tomber."],
    w2: ["Raiden aiguise son sabre, et moi je surveille Raiden. Chacun ses petites habitudes.", "Si tu as besoin de quelqu'un pour mentir \u00e0 Haruka : je suis tr\u00e8s mauvais. Mais motiv\u00e9."],
    done: ["Kurogane \u00e0 genoux... Je l'ai vu depuis le toit. J'en ai encore la chair de poule."],
  },
  mira: {
    wait: ["Bois. De l'eau, pas du sak\u00e9. L'\u00c9veil use le corps plus qu'on ne le croit.", "Ton pouls est trop lent pour quelqu'un qui vient de se battre. \u00c7a ne veut s\u00fbrement rien dire. S\u00fbrement."],
    w2: ["Apr\u00e8s chaque sceau, ta lumi\u00e8re double. Je mesure, je note, et je n'arrive pas \u00e0 y croire.", "Promets-moi de venir me voir si un jour ta lumi\u00e8re te br\u00fble. Ce jour-l\u00e0, il faudra faire vite."],
    done: ["Mon carnet sur toi fait d\u00e9j\u00e0 vingt pages. Ne t'inqui\u00e8te pas, il est bien cach\u00e9."],
  },
  ren: {
    wait: ["Je ne porte plus d'arme. Mes mains tremblent trop. Elles tremblent depuis dix ans.", "Ne fais jamais confiance \u00e0 une Ombre qui te conna\u00eet. Ni \u00e0 un homme qui pr\u00e9tend le contraire."],
    w2: ["Raiden a laiss\u00e9 partir Kurogane, il y a dix ans. Je me suis toujours demand\u00e9 pourquoi.", "Si tu brises tous les sceaux, que restera-t-il de toi ? Je pose la question, c'est tout."],
    done: ["S\u00f4ta repose. Kurogane aussi. Il ne reste que moi pour me souvenir d'eux. Et toi, maintenant."],
  },
  yuki: { wait: ["Un client mort ne revient jamais acheter. Alors prends une trousse de plus, pour me faire plaisir."] },
  tetsu: { wait: ["Une lame, c'est comme un serment : \u00e7a s'entretient, ou \u00e7a ne vaut rien.", "Ton arme... je n'ai jamais vu un acier pareil. Je l'am\u00e9liorerai quand m\u00eame. Question d'orgueil."] },
  hayato: {
    wait: ["Aucun contrat ouvert pour toi en ce moment. Avance dans ton histoire : de nouvelles demandes arrivent \u00e0 la guilde apr\u00e8s chaque mission.", "La guilde de Shirogane consigne chaque contrat. M\u00eame ceux que le sanctuaire nous demande d'oublier."],
    done: ["Aucun contrat ouvert pour toi en ce moment. Reviens apr\u00e8s ta prochaine mission."],
  },
  akira: {
    wait: ["Les nouvelles, c'est comme le poisson : \u00e7a se vend frais.", "Les petits immeubles ont des toits plats. On y voit toute la ville, et on y entend tout."],
    w2: ["Un Seigneur des Lames \u00e0 Yoruzato ? Je te l'avais dit : je paie bien les histoires vraies."],
    done: ["Les avenues sont calmes depuis ton passage. Mauvais pour mon commerce, bon pour mon sommeil."],
  },
  hana: {
    wait: ["Les fleurs de Shirogane ne fanent jamais vraiment. Elles attendent que la ville se calme.", "Un cercle lumineux par terre ? Cours. On discutera apr\u00e8s."],
    done: ["Ma fleur de lune s'ouvre chaque fois que tu passes. Je commence \u00e0 \u00eatre jalouse."],
  },
  goro: {
    wait: ["Un bon bouillon mijote toute la nuit. Un bon chasseur se repose avant de repartir.", "Les ramen de Goro r\u00e9chauffent m\u00eame les ombres. Enfin, j'imagine. Je n'ai jamais demand\u00e9."],
    done: ["Ton bol est pr\u00eat. Il est toujours pr\u00eat. C'est \u00e7a, la vie gratuite."],
  },
  setsuna: {
    wait: ["Le temple est ancien. Chaque pierre se souvient d'un chasseur.", "Les ombres craignent le chant du temple. Mais l'invocateur l'a fait taire."],
    done: ["Une syllabe sur un mur. C'est peu. Et c'est d\u00e9j\u00e0 trop pour ceux qui l'ont effac\u00e9e."],
  },
};

// Guilde de Shirogane : c'est l\u00e0 qu'on prend les contrats (qu\u00eates secondaires), un seul \u00e0 la fois.
// {t} = titre du contrat, {g} = personnage qui l'a demand\u00e9, {r} = son r\u00f4le, {n} = nom du chef de groupe.
const GUILD = {
  hello: "Bienvenue \u00e0 la guilde de Shirogane. Voici les contrats ouverts. Un seul \u00e0 la fois : la guilde n'aime pas les chasseurs qui s'\u00e9parpillent.",
  board: 'Tableau des contrats : lequel prends-tu ?',
  later: 'Plus tard', laterD: 'Tu reviendras quand tu voudras',
  accepted: "Contrat sign\u00e9 : \u00ab {t} \u00bb. Va voir {g}, {r}. Reviens me voir quand ce sera fait, ou si tu veux le rendre.",
  busy: "Tu as d\u00e9j\u00e0 un contrat : \u00ab {t} \u00bb. Termine-le avant d'en prendre un autre. Ou rends-le, si tu n'en veux plus.",
  busyQ: 'Ton contrat en cours : \u00ab {t} \u00bb',
  keep: 'Garder ce contrat', keepD: 'Va voir {g} pour le commencer, ou continue-le',
  drop: 'Rendre ce contrat', dropD: 'Il retourne au tableau : tu pourras le reprendre plus tard',
  dropped: "Contrat rendu. Il retourne au tableau. \u00c7a arrive aux meilleurs.",
  hint: "J'ai d\u00e9pos\u00e9 une demande \u00e0 la guilde de Shirogane. Si tu as un moment, va voir Hayato.",
  waiting: "Tu as sign\u00e9 mon contrat \u00e0 la guilde ? Alors je t'\u00e9coute. Ou plut\u00f4t : \u00e9coute-moi.",
  leaderOnly: 'Seul le chef du groupe ({n}) peut prendre ou rendre les contrats de la guilde.',
  journal: '\u00c0 prendre \u00e0 la guilde de Shirogane (Hayato)',
};

// Accueil des marchands (avant d'ouvrir la boutique ou la forge)
const SHOP_HELLO = {
  yuki: "Bienvenue chez Yuki ! Soins, adr\u00e9naline, blindage, et des montures pour les press\u00e9s. Tout ce qu'il faut pour revenir en vie !",
  tetsu: "Pose ton arme sur l'\u00e9tabli. Je ne promets qu'une chose : elle tranchera mieux en repartant.",
};

// Murmures pr\u00e8s de la Porte de l'Ombre : [\u00e9tape][mission en cours] (un seul par passage)
const WHISPERS = {
  1: ["Une voix, tout pr\u00e8s de ton oreille : \u00ab Tu as grandi... \u00bb", "La Porte murmure : \u00ab Ils t'ont menti sur ton nom. \u00bb", "La Porte murmure : \u00ab Viens. Il t'attend depuis si longtemps. \u00bb", 'La Porte se tait. Pour l\'instant.'],
  2: ["Une voix : \u00ab Le premier sceau \u00e9tait le plus facile. \u00bb", "Une voix : \u00ab L'homme de la pluie a peur de toi. Il a raison. \u00bb", "Une voix : \u00ab Brise-le. Tu en as tellement envie. \u00bb", "Le sabre de Raiden vibre doucement quand tu passes."],
  3: ["Une voix : \u00ab L'orage a gard\u00e9 ta m\u00e8re. Moi, je l'ai gard\u00e9e mieux. \u00bb", "Une voix : \u00ab Ils te regardent, derri\u00e8re leurs masques blancs. \u00bb", "Le tonnerre roule au-dessus de la Porte. Il semble prononcer un nom.", "Une voix : \u00ab Le dragon est vieux. Il est fatigu\u00e9. Aide-le \u00e0 se reposer. \u00bb"],
  4: ["Une voix : \u00ab Les masques gris, les masques blancs... c'est la m\u00eame main. \u00bb", "Une voix : \u00ab Ta lumi\u00e8re br\u00fble ? C'est qu'elle se souvient. \u00bb", "Des os craquent quelque part sous les pav\u00e9s.", "Une voix : \u00ab Il a faim depuis si longtemps, le pauvre Gardien. \u00bb"],
  5: ["Une voix : \u00ab Towa. Yoru. Tu vois, je ne te mens jamais. \u00bb", "Une voix : \u00ab Kurogane parlait de toi chaque nuit. Je l'\u00e9coutais. \u00bb", "Une voix : \u00ab La Reine va te dire de t'arr\u00eater. Tout le monde te dit \u00e7a. \u00bb", "Le vent froid de la Grande Porte te fr\u00f4le la nuque."],
  more: ['La Porte r\u00e9siduelle bourdonne. Rien qu\'un \u00e9cho.'],
};

// R\u00e9pliques des boss quand ils changent de phase (identifiant d'ennemi -> une r\u00e9plique par phase)
const TAUNTS = {
  s_boss: ["Kurogane : \u00ab Ton pas... le m\u00eame qu'avant. Tu te souviens tout seul. \u00bb", "Kurogane : \u00ab Encore ! Montre-moi que la Porte ne t'a pas tout pris ! \u00bb", "Kurogane : \u00ab Ma derni\u00e8re garde... Si tu passes, la Porte est \u00e0 toi. \u00bb"],
  s_boss2: ["Raiden : \u00ab Deux lames. Comme ton... Non. Pas encore. \u00bb", "Raiden : \u00ab Plus vite ! Le troisi\u00e8me Gardien ne te laissera pas respirer ! \u00bb", "Raiden : \u00ab Mes lames ne tremblent jamais. Pourquoi tremblent-elles maintenant ? \u00bb"],
  s_ryujin: ["Ry\u016bjin : \u00ab Ta m\u00e8re dansait dans l'orage, elle aussi. \u00bb", "Ry\u016bjin : \u00ab Le ciel entier est ma lame, h\u00e9ritier ! \u00bb", "Ry\u016bjin : \u00ab Encore ! Montre-moi que tu peux tenir debout dans la temp\u00eate ! \u00bb"],
  s_gasha: ["Gashadokuro : \u00ab Tant d'os... tant de noms oubli\u00e9s... \u00bb", "Gashadokuro : \u00ab Ils me nourrissaient d'enfants. J'ai si faim. \u00bb", "Gashadokuro : \u00ab Tu br\u00fbles comme elle. Je d\u00e9teste ce feu. \u00bb"],
  s_reine: ["Yomi : \u00ab Tu as ses mains, Yoru. Montre-moi aussi son c\u0153ur. \u00bb", "Yomi : \u00ab Ma cour ne t'a pas oubli\u00e9. Eux non plus ne t'ont jamais vu grandir. \u00bb", "Yomi : \u00ab L'\u00e9clipse ! Si tu ne sais pas voir dans le noir, apprends maintenant ! \u00bb"],
  s_kitsune: ["Le Kitsune hurle... et dans ce cri, tu crois entendre ton nom.", "Les neuf queues s'embrasent : le Kitsune joue sa derni\u00e8re flamme !"],
};

_l.exports = { OPENING, CHAPTER1, CHAPTER2, CHAPTER3, CHAPTER4, CHAPTER5, REPLAY, NEXT_STAGE, CHAPTER_DONE, SIDE, CHAT, GUILD, SHOP_HELLO, WHISPERS, TAUNTS };

;return _l.exports;})();
const TEXT_KEYS = ['title', 'intro', 'obj', 'outro', 'bossCine', 'giver', 'dlgx'];
const pickText = (src) => { const o = {}; if (src) for (const k of TEXT_KEYS) if (src[k] !== undefined) o[k] = src[k]; return o; };
for (const m of MISSIONS) Object.assign(m, pickText(TEXT.CHAPTER1[m.id]));
for (const q of SIDE_QUESTS) Object.assign(q, pickText(TEXT.SIDE[q.id]));
for (const k of Object.keys(CHAT)) delete CHAT[k];
Object.assign(CHAT, TEXT.CHAT);
const CHAPTER_TEXT = { 2: TEXT.CHAPTER2, 3: TEXT.CHAPTER3, 4: TEXT.CHAPTER4, 5: TEXT.CHAPTER5 };   // chapitres suivants : ajouter ici (3: TEXT.CHAPTER3, ...)
const CHAPTER_NAMES = { 1: 'Le Gardien oubli\u00e9', 2: 'Le Seigneur des Lames', 3: 'La route des temp\u00eates', 4: 'Les Masques de Cendre', 5: "Le monde d'en dessous" };
/** Titre affich\u00e9 en haut \u00e0 gauche : \u00ab Chapitre 1 - Le Gardien oubli\u00e9 \u00bb, puis \u00ab Portes r\u00e9siduelles \u00bb pour la suite rejouable. */
function chapterName(stage) {
  stage = Math.max(1, stage | 0);
  return CHAPTER_NAMES[stage] ? `Chapitre ${stage}  -  ${CHAPTER_NAMES[stage]}` : `Portes r\u00e9siduelles  -  manche ${stage - Object.keys(CHAPTER_NAMES).length}`;
}
const _mcache = {};
/** Missions de l'\u00e9tape (chapitre) : le chapitre 1, puis les chapitres \u00e9crits, puis les Portes r\u00e9siduelles rejouables. */
function missionsFor(stage) {
  stage = Math.max(1, stage | 0);
  if (stage === 1) return MISSIONS;
  if (!_mcache[stage]) {
    const v = CHAPTER_TEXT[stage] || TEXT.REPLAY;
    _mcache[stage] = MISSIONS.map((m) => ({ ...m, bossCine: undefined, ...pickText(v[m.id]) }));
  }
  return _mcache[stage];
}
const byStage = (o, stage) => o[stage | 0] || o.more;
/** Ce que dit Haruka \u00e0 la fin d'un chapitre, avant de passer \u00e0 l'\u00e9tape suivante. */
const nextStageLines = (stage) => byStage(TEXT.NEXT_STAGE, stage);
/** Journal de qu\u00eate quand le chapitre est fini : [titre, objectif]. */
const chapterDone = (stage) => byStage(TEXT.CHAPTER_DONE, stage);
/** Murmure de la Porte selon l'avancement (ou null). */
function whisper(stage, mi) { const l = byStage(TEXT.WHISPERS, stage); return l[Math.min(mi | 0, l.length - 1)] || null; }

const CITY = { doors: DOORS, rooms: ROOMS, walk: WALK, lots: LOTS, bounds: [BX0, BY0, BX1, BY1], k: K };
_l.exports = { ROOMS, DOORS, K, CITY_R, GATE, NPCS, MISSIONS, SIDE_QUESTS, CHAT, CITY, buildObstacles, walkAt, TEXT, missionsFor, nextStageLines, chapterDone, whisper, chapterName };

})();});var Cl=$((Cp,Il)=>{"use strict";x();y();var __penv=w.env;(()=>{'use strict';
// ============================================================
//  MODE HISTOIRE : une instance priv\u00e9e par joueur.
//  R\u00e9utilise tout le moteur de combat de World (d\u00e9g\u00e2ts, \u00e9l\u00e9ments, comp\u00e9tences, esquive, IA des monstres,
//  attaques annonc\u00e9es) et ajoute le combat d'action :
//    - combos d'armes de m\u00eal\u00e9e (coups l\u00e9gers encha\u00een\u00e9s + coup puissant), assistance de vis\u00e9e sur la cible verrouill\u00e9e
//    - esquive parfaite (ralenti des ennemis + contre-attaque renforc\u00e9e + jauge d'ultime)
//    - attaque ultime
//    - vagues d'ennemis vari\u00e9s, \u00e9lites, boss \u00e0 plusieurs phases
//  Progression s\u00e9par\u00e9e : niveau / XP / \u00e9tape d'histoire (le niveau normal n'est jamais modifi\u00e9).
// ============================================================
const R = Me();
const { World } = An();
const City = zn();
const ST = en();

const hyp = (x, y) => Math.sqrt(x * x + y * y);
const TAU = Math.PI * 2;
const angDiff = (a, b) => { let d = a - b; while (d > Math.PI) d -= TAU; while (d < -Math.PI) d += TAU; return d; };
const rnd = (a, b) => a + Math.random() * (b - a);
// Forge : 3 am\u00e9liorations de l'arme de TA classe (plus de d\u00e9g\u00e2ts \u00e0 chaque niveau)
const WEAPON_TIERS = {
  dagger: ["Croc d'Acier", 'Croc \u00c9carlate', "Croc de l'\u00c9clipse"],
  staff: ["B\u00e2ton d'Azur", 'B\u00e2ton des Astres', 'B\u00e2ton du Grand Vide'],
  axe: ['Hache de Fer Noir', 'Hache du Tonnerre', 'Hache du Titan'],
  bow: ['Arc de Fr\u00eane', 'Arc Lunaire', 'Arc du Dragon'],
  sword: ["\u00c9p\u00e9e d'Acier", '\u00c9p\u00e9e \u00c9carlate', "\u00c9p\u00e9e de l'\u00c9clipse"],
};
const TIER_PRICE = [200, 450, 800];
// Pouvoirs passifs d\u00e9bloqu\u00e9s par les am\u00e9liorations de l'arme (cumulatifs)
const TIER_PASSIVE = {
  dagger: [
    { n: 'Vol de vie', d: '6 % des d\u00e9g\u00e2ts inflig\u00e9s te soignent' },
    { n: 'Lame vive', d: '+15 % de chances de critique, critiques +25 % plus forts' },
    { n: 'Ex\u00e9cution', d: '+40 % de d\u00e9g\u00e2ts sur les ennemis sous 30 % de vie' },
  ],
  staff: [
    { n: "Siphon d'\u00e2me", d: '5 % des d\u00e9g\u00e2ts inflig\u00e9s te soignent' },
    { n: 'Puissance arcanique', d: '+15 % de d\u00e9g\u00e2ts' },
    { n: 'Cataclysme', d: '+10 % de critique, critiques +60 % plus forts' },
  ],
  axe: [
    { n: 'Peau de pierre', d: '-8 % de d\u00e9g\u00e2ts subis' },
    { n: 'Sang du guerrier', d: '5 % des d\u00e9g\u00e2ts inflig\u00e9s te soignent' },
    { n: 'Rage de guerre', d: '+30 % de d\u00e9g\u00e2ts quand tes PV sont sous 50 %' },
  ],
  bow: [
    { n: '\u0152il de lynx', d: '+12 % de chances de coup critique' },
    { n: 'Fl\u00e8che per\u00e7ante', d: '+20 % de d\u00e9g\u00e2ts' },
    { n: 'Tir mortel', d: 'Critiques +40 % plus forts, +50 % de d\u00e9g\u00e2ts sous 30 % de vie ennemie' },
  ],
  sword: [
    { n: 'Vol de vie', d: '4 % des d\u00e9g\u00e2ts inflig\u00e9s te soignent' },
    { n: 'Lame ac\u00e9r\u00e9e', d: '+10 % de critique, critiques +30 % plus forts' },
    { n: 'Ex\u00e9cution', d: '+30 % de d\u00e9g\u00e2ts sur les ennemis sous 30 % de vie' },
  ],
};
const passivesOf = (w) => TIER_PASSIVE[w] || TIER_PASSIVE.sword;
const MARKET_MAX = 9;
const MARKET = [
  { id: 'potion', col: 'potions', n: 'Trousse de secours', pr: 40, d: 'Soigne 40 % de tes PV' },
  { id: 'adren', col: 'adren', n: "Injection d'adr\u00e9naline", pr: 70, d: '+35 % de d\u00e9g\u00e2ts pendant 12 s' },
  { id: 'plate', col: 'plates', n: 'Plaque de blindage', pr: 60, d: 'Bouclier de 30 % de tes PV pendant 15 s' },
  { id: 'ration', col: 'rations', n: 'Ration de combat', pr: 40, d: 'R\u00e9g\u00e9n\u00e8re 3 % de tes PV par seconde pendant 10 s' },
  { id: 'wolf', mount: 'wolf', n: 'Monture : loup des neiges', pr: 900, d: '+60 % de vitesse (touche N pour monter)' },
  { id: 'golem', mount: 'golem', n: 'Monture : golem de pierre', pr: 2200, d: '+35 % de vitesse, -25 % de d\u00e9g\u00e2ts subis' },
];
const TIER_MULT = [1, 1.2, 1.45, 1.75];
// Montures : vitesse. Le kitsune se gagne par qu\u00eate ; le loup et le golem s'ach\u00e8tent chez Yuki.
const MOUNTS = { kitsune: { n: 'Kitsune', sp: 1.85 }, wolf: { n: 'Loup des neiges', sp: 1.6, pr: 900 }, golem: { n: 'Golem de pierre', sp: 1.35, pr: 2200, dr: 0.25 } };
// Coffres secrets (ruelles et recoins) : on les ouvre en passant dessus.
const CHESTS = [[-5380, 13520], [5360, 12680], [-60, 10790], [-160, 13320], [-2830, 12230], [4260, 170], [100, 16060], [3870, 15120], [-180, 8460], [2670, 13110], [-4550, -1420], [-3320, 14870]].map(([x, y], i) => ({ id: 'c' + i, x, y }));
// Sanctuaires (lanternes) : on les active en passant, puis on voyage de l'un \u00e0 l'autre depuis la carte.
const SHRINES = [
  { id: 'sh0', n: 'Sanctuaire de Haruka', x: 0, y: 900 },
  { id: 'sh1', n: 'March\u00e9 aux lanternes', x: 2050, y: -300 },
  { id: 'sh2', n: 'Ruelles de la pluie', x: -2150, y: 300 },
  { id: 'sh3', n: 'Porte de l\'Ombre', x: 0, y: -1700 },
  { id: 'sh4', n: 'Tour de Kaito', x: 4500, y: -800 },
  { id: 'sh5', n: 'Shirogane', x: 1350, y: 12900 },
  { id: 'sh6', n: 'Shirogane sud', x: -3000, y: 13500 },
  { id: 'sh7', n: 'Quartier lointain', x: 1000, y: 14500 },
];
const NIGHT_PERIOD = 600;   // secondes : un jour complet (nuit = les 40 % de la fin)
const isNight = () => ((Date.now() / 1000 / NIGHT_PERIOD) % 1) >= 0.6;

const PK_SLOW = Number(__penv.EA_PK_SLOW) > 0 ? Number(__penv.EA_PK_SLOW) : 1;   // test : ralentit les sauts pour les photographier
// ---------------------------------------------------------------
//  Ennemis plus vari\u00e9s : pouvoirs d'\u00e9lite (\u00ab affixes \u00bb). Toutes les \u00e9lites en ont un ;
//  \u00e0 partir de la 3e mission, certains ennemis normaux aussi.
// ---------------------------------------------------------------
const AFFIXES = ['swift', 'armored', 'vampire', 'explosive', 'berserk'];
const AFFIX_NAMES = { swift: 'Rapide', armored: 'Blind\u00e9', vampire: 'Vampire', explosive: 'Explosif', berserk: 'Enrag\u00e9' };
// Boss : une 3e phase \u00ab dernier souffle \u00bb (sous 25 % de vie) plus rapide, plus forte et enrag\u00e9e
for (const bk of ['s_boss', 's_boss2', 's_kitsune']) {
  const d = R.MONSTERS[bk];
  if (!d || !Array.isArray(d.phases) || !d.phases.length || d.phases.length >= 2 || d.phases.some((ph) => ph.last)) continue;   // (seulement les boss qui n'ont que 2 phases)
  const lastPh = d.phases[d.phases.length - 1];
  d.phases.push({
    at: Math.min(0.25, lastPh.at - 0.15), last: true, name: `Dernier souffle : ${d.name.split(',')[0]} se d\u00e9cha\u00eene`, speed: (lastPh.speed || 1) * 1.12, enrage: true,
    abilities: lastPh.abilities.map((a) => ({ ...a, mult: a.mult ? a.mult * 1.15 : a.mult, wind: a.wind ? a.wind * 0.88 : a.wind })),
  });
}

const STAGE_BOSS = { 1: 's_boss', 2: 's_boss2', 3: 's_ryujin', 4: 's_gasha', 5: 's_reine' };   // Gardien de chaque chapitre
const PK = { GRAV: 900, JUMP: 380, STEP: 30, REACH: 340, GRAB: 130, HIGH: 100 };   // gravit\u00e9, vitesse de saut (unit\u00e9s/s), marche franchissable, hauteur d'escalade max, port\u00e9e de prise

class StoryWorld extends World {
  constructor(owner, o = {}) {
    super('pve');
    this.multi = !!o.multi;      // salle \u00e0 plusieurs : le chef de groupe (owner) m\u00e8ne l'histoire, les autres l'accompagnent
    this.code = o.code || '';
    this.mode = 'story';
    this.R = City.CITY_R;
    this.hasTerrain = false;
    this.obs = City.buildObstacles();   // immeubles de la ville (bloquent d\u00e9placements et tirs)
    this.owner = owner;
    this.q = { state: 'idle', gi: 0, spawned: false, ids: new Set(), total: 0 };   // mission en cours
    this.side = null;   // qu\u00eate annexe en cours
    this.done = false;
    this.slowT = 0;           // ralenti des ennemis (esquive parfaite)
    this.monsterTimeScale = 1;
  }

  inSafe() { return false; }

  // ---------------------------------------------------------------
  //  Parkour : saut, escalade des maisons, d\u00e9placement sur les toits
  //  Les toits sont envoy\u00e9s par le client (une bo\u00eete par maison : x, y, angle, demi-largeur, demi-profondeur, hauteur).
  //  Unit\u00e9s : 100 = 2 m. Saut ~1,6 m, escalade jusqu'\u00e0 ~6,5 m.
  // ---------------------------------------------------------------
  addRoofs(list, first) {
    if (first || !this.roofs) this.roofs = [];
    if (!Array.isArray(list)) return;
    let n = 0;
    for (const e of list) {
      if (n >= 60 || this.roofs.length >= 1200 || !Array.isArray(e)) break;
      const [x, y, yaw, hx, hy, top, eave, run] = e.map(Number);
      if (![x, y, yaw, hx, hy, top].every(Number.isFinite)) continue;
      if (hx < 30 || hx > 600 || hy < 30 || hy > 600 || top < 60 || top > 600 || Math.hypot(x, y) > City.CITY_R + 3000) continue;
      // toit en pente douce : hauteur \u00ab eave \u00bb au bord, \u00ab top \u00bb au fa\u00eete, la pente monte sur \u00ab run \u00bb unit\u00e9s
      const ev = Number.isFinite(eave) && eave >= 30 && eave < top ? eave : top;
      const rn = Number.isFinite(run) && run >= 20 ? Math.min(run, 600) : 1;
      this.roofs.push({ x, y, c: Math.cos(yaw), s: Math.sin(yaw), hx, hy, top, e: ev, run: rn });
      n++;
    }
  }

  /** Hauteur de la surface du toit r au point (x, y), ou -1 si le point est hors du toit. */
  roofH(r, x, y) {
    const dx = x - r.x, dy = y - r.y;
    const lx = Math.abs(dx * r.c - dy * r.s), ly = Math.abs(dx * r.s + dy * r.c);
    if (lx > r.hx || ly > r.hy) return -1;
    if (r.e >= r.top) return r.top;
    return r.e + (r.top - r.e) * Math.min(1, Math.min(r.hx - lx, r.hy - ly) / r.run);
  }

  /** Hauteur du toit le plus haut qui contient (x, y) et dont la surface est sous hmax (sinon 0). */
  supportAt(x, y, hmax) {
    let best = 0;
    for (const r of this.roofs || []) {
      const h = this.roofH(r, x, y);
      if (h > best && h <= hmax) best = h;
    }
    return best;
  }

  /** Hauteur de surface du toit le plus haut qui contient (x, y), tous toits confondus (-1 s'il n'y en a pas). */
  roofTopAt(x, y) {
    let best = -1;
    for (const r of this.roofs || []) {
      const h = this.roofH(r, x, y);
      if (h > best) best = h;
    }
    return best;
  }

  // Une maison est un volume plein : on ne la traverse pas sous son toit. Sur un toit, les murs de la rue ne comptent plus.
  hitsObstacle(p, x, y) {
    const h = p.h || 0, pr = p.r || 18;
    const top = this.roofTopAt(x, y);
    if (top >= 0 && top > h + PK.STEP) {
      const cur = this.roofTopAt(p.x, p.y);
      if (!(cur >= 0 && cur > h + PK.STEP)) return true;
    }
    // debout sur un toit : on ne marche pas dans le vide au-dessus d'un jardin ferm\u00e9 (seule la rue est praticable)
    if (h > 5 && !p.air && !p.climb && top < 0 && !City.walkAt(x, y)) {
      const dx = x - p.x, dy = y - p.y, l = Math.hypot(dx, dy) || 1;
      if (!City.walkAt(x + dx / l * 60, y + dy / l * 60)) return true;
    }
    const high = h >= PK.HIGH || (top >= 0 && h >= top - PK.STEP);   // assez haut pour passer au-dessus des murs de la rue
    for (const o of this.obs) {
      if (high && o.k === 'bld') continue;
      const rr = o.r + pr, dx = x - o.x;
      if (dx > rr || dx < -rr) continue;   // rejet rapide (la ville compte plusieurs milliers d'obstacles)
      const R2 = rr * rr;
      const dy = y - o.y, d2 = dx * dx + dy * dy;
      if (d2 < R2) { const ox = p.x - o.x, oy = p.y - o.y; if (d2 < ox * ox + oy * oy) return true; }
    }
    return false;
  }

  walk(p, nx, ny) {
    if (p.climb) return;   // pendant l'escalade, la position est pilot\u00e9e par vertical()
    super.walk(p, nx, ny);
  }

  canAct(p) { return super.canAct(p) && !p.climb; }

  /** Cherche un bord de toit \u00e0 port\u00e9e devant le joueur et lance l'escalade. */
  tryClimb(p) {
    const dirx = p.input.mx, diry = p.input.my;
    const moving = Math.hypot(dirx, diry) > 0.2;
    if (!moving && !p.air) return false;   // sans direction, au sol : c'est un simple saut
    const h0 = p.h || 0;
    let best = null, bd = 1e9;
    for (const r of this.roofs || []) {
      const rise = r.e - h0;   // on s'agrippe au bord (l'avant-toit)
      if (rise < 15 || rise > PK.REACH) continue;
      const dx = p.x - r.x, dy = p.y - r.y;
      const lx = dx * r.c - dy * r.s, ly = dx * r.s + dy * r.c;
      const cx = Math.max(-r.hx, Math.min(r.hx, lx)), cy = Math.max(-r.hy, Math.min(r.hy, ly));
      const d = Math.hypot(lx - cx, ly - cy);
      if (d > PK.GRAB || d >= bd) continue;
      if (moving && d > 4) {   // on doit se diriger vers le mur
        const wx = (cx - lx) * r.c + (cy - ly) * r.s, wy = -(cx - lx) * r.s + (cy - ly) * r.c;   // vecteur vers le toit en coordonn\u00e9es du monde
        if ((wx * dirx + wy * diry) / (Math.hypot(wx, wy) * Math.hypot(dirx, diry)) < 0.25) continue;
      }
      // point d'arriv\u00e9e : un peu \u00e0 l'int\u00e9rieur du toit
      const m = Math.min(70, r.hx * 0.6, r.hy * 0.6);
      const ix = Math.max(-r.hx + m, Math.min(r.hx - m, cx)), iy = Math.max(-r.hy + m, Math.min(r.hy - m, cy));
      const tx = r.x + ix * r.c + iy * r.s, ty = r.y - ix * r.s + iy * r.c;
      // point de prise : juste devant le bord du toit, l\u00e0 o\u00f9 le h\u00e9ros s'agrippe
      let nx = lx - cx, ny = ly - cy; const nl = Math.hypot(nx, ny);
      if (nl > 1) { nx /= nl; ny /= nl; } else { nx = cx - ix; ny = cy - iy; const q = Math.hypot(nx, ny) || 1; nx /= q; ny /= q; }
      const off = 22, gl = nl > off ? 1 : 0;   // d\u00e9j\u00e0 tout pr\u00e8s du mur : on ne bouge pas
      const gx2 = cx + nx * off, gy2 = cy + ny * off;
      const gx = gl ? r.x + gx2 * r.c + gy2 * r.s : p.x, gy = gl ? r.y - gx2 * r.s + gy2 * r.c : p.y;
      best = { r, tx, ty, gx, gy }; bd = d;
    }
    if (!best) return false;
    const top = this.roofH(best.r, best.tx, best.ty);
    if (top < 0) return false;
    const gd = Math.hypot(best.gx - p.x, best.gy - p.y);
    const t1 = gd > 1 ? Math.max(0.08, Math.min(0.3, gd / 450)) : 0;   // 1) on s'approche du mur
    const t2 = 0.3 + Math.max(0, best.r.e - h0) / 450;                   // 2) on monte le long du mur
    const t3 = 0.32;                                                      // 3) on se hisse sur le toit
    p.climb = { x0: p.x, y0: p.y, h0, gx: best.gx, gy: best.gy, tx: best.tx, ty: best.ty, e: best.r.e, r: best.r, top, t: 0, t1, t2, t3, dur: t1 + t2 + t3,
      ang: Math.atan2(best.ty - best.gy, best.tx - best.gx) };
    p.air = false; p.vz = 0;
    return true;
  }

  /** Dernier point praticable proche (si on retombe dans un jardin ou derri\u00e8re une maison). */
  unstick(p) {
    if (City.walkAt(p.x, p.y) || this.roofTopAt(p.x, p.y) >= 0) return;
    for (let r = 50; r <= 1500; r += 50) {
      for (let k = 0; k < 16; k++) {
        const a = k * Math.PI / 8, x = p.x + Math.cos(a) * r, y = p.y + Math.sin(a) * r;
        if (City.walkAt(x, y)) { p.x = x; p.y = y; return; }
      }
    }
  }

  vertical(p, dt) {
    dt *= PK_SLOW;
    if (!p.alive) { p.h = 0; p.vz = 0; p.air = false; p.climb = null; p.jm = 0; return; }
    const jmp = !!p.input.jmp, edge = (jmp && !p.jmpPrev) || p.jmpLatch === true;
    p.jmpPrev = jmp; p.jmpLatch = false;
    if (p.h === undefined) p.h = 0;
    if (p.climb) {   // mont\u00e9e le long du mur puis r\u00e9tablissement sur le toit
      const c = p.climb;
      c.t += dt;
      const sm = (v) => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); };
      if (c.t < c.t1) {   // approche
        const e = sm(c.t / c.t1); p.x = c.x0 + (c.gx - c.x0) * e; p.y = c.y0 + (c.gy - c.y0) * e;
      } else if (c.t < c.t1 + c.t2) {   // mont\u00e9e verticale le long du mur
        p.x = c.gx; p.y = c.gy;
        p.h = c.h0 + (c.e - c.h0) * sm((c.t - c.t1) / c.t2);
      } else {   // on se hisse : on glisse sur la surface du toit
        const e = sm((c.t - c.t1 - c.t2) / c.t3);
        p.x = c.gx + (c.tx - c.gx) * e; p.y = c.gy + (c.ty - c.gy) * e;
        p.h = Math.max(c.e, this.roofH(c.r, p.x, p.y));
      }
      if (c.t >= c.dur) { p.x = c.tx; p.y = c.ty; p.h = c.top; p.climb = null; p.jm = 0; p.vz = 0; return; }
      p.vz = 0; p.jm = 2;
      return;
    }
    if ((jmp || edge) && (edge || p.air) && this.tryClimb(p)) { p.jm = 2; return; }
    const sup = this.supportAt(p.x, p.y, p.h + PK.STEP);
    if (p.air) {
      p.vz -= PK.GRAV * dt;
      const nh = p.h + p.vz * dt;
      if (p.vz <= 0 && nh <= sup) { p.h = sup; p.vz = 0; p.air = false; if (sup === 0) this.unstick(p); }
      else p.h = nh;
    } else if (p.h > sup + PK.STEP) {   // on a march\u00e9 dans le vide : on tombe (une marche de moins de 30 : on la descend simplement)
      p.air = true; p.vz = 0;
    } else {
      p.h = sup;
      if (edge && !p.air && p.stunT <= 0) { p.air = true; p.vz = PK.JUMP; }
    }
    p.jm = p.air ? 1 : 0;
  }

  // ---------------------------------------------------------------
  //  Joueur
  // ---------------------------------------------------------------
  addPlayer(p) {
    p.inStory = true;
    p.recompute();
    p.ult = 0; p.pdT = 0; p.pdUsed = false; p.mStep = -1; p.mLast = -9; p.mCd = 0; p.mBuf = null; p.ultT = 0; p.sdT = 0; p.sdCd = 0;
    super.addPlayer(p);
    if (this.multi && this.owner && p !== this.owner) {   // invit\u00e9 : il arrive pr\u00e8s du chef de groupe, la mission en cours est celle du chef
      p.hp = p.maxHp;
      const o = this.owner;
      p.x = o.x + rnd(-120, 120); p.y = o.y + rnd(-120, 120);
      this.sendStoryAll(true);
      return;
    }
    this.resumeFromSave(p);
  }

  /** Reprise de la partie : on revient l\u00e0 o\u00f9 on s'\u00e9tait arr\u00eat\u00e9, avec la mission en cours. */
  resumeFromSave(p) {
    p.hp = p.maxHp;
    const S = p.story;
    if (S.cls && S.pos && Math.hypot(S.pos.x, S.pos.y) < this.R - 300) { p.x = S.pos.x; p.y = S.pos.y; }
    if (__penv.EA_START) { const q = __penv.EA_START.split(',').map(Number); if (q.length === 2 && q.every(Number.isFinite)) { p.x = q[0]; p.y = q[1]; } }   // test : d\u00e9part ailleurs
    const sq0 = S.qs && S.qs.sq ? City.SIDE_QUESTS.find((q) => q.id === S.qs.sq) : null;
    if (sq0 && S.qs.state === 'active' && !(S.sqd || []).includes(sq0.id)) {
      this.side = sq0;
      S.sqa = sq0.id;
      this.q = { state: 'active', gi: Math.min(S.qs.gi | 0, sq0.groups.length - 1), spawned: false, ids: new Set(), total: 0 };
    } else if (S.qs && S.qs.state === 'active' && !S.qs.sq && S.qs.mi === (S.mi | 0) && this.mission()) {
      this.q = { state: 'active', gi: Math.min(S.qs.gi | 0, this.mission().groups.length - 1), spawned: false, ids: new Set(), total: 0 };
    }
    this.sendStory(p, true);
  }

  removePlayer(p) {
    p.inStory = false;
    p.recompute();   // de retour dans les ar\u00e8nes : statistiques normales
    super.removePlayer(p);
    if (this.multi && this.owner === p && this.players.size) {   // le chef part : le suivant prend la t\u00eate, la mission en cours est annul\u00e9e
      this.owner = this.players.values().next().value;
      for (const m of [...this.monsters.values()]) { m.dead = true; this.monsters.delete(m.id); }
      this.q = { state: 'idle', gi: 0, spawned: false, ids: new Set(), total: 0 };
      this.side = null; this.boss = null;
      for (const q of this.players.values()) q.send({ t: 'note', m: `${p.name} a quitt\u00e9 la salle. ${this.owner.name} devient chef du groupe (la mission en cours est annul\u00e9e).` });
      this.sendStoryAll(true);
    } else if (this.multi && this.players.size) this.sendStoryAll();
  }

  /** Classes d\u00e9j\u00e0 prises par les autres joueurs de la salle (\u00e0 plusieurs, chaque classe n'existe qu'une fois). */
  takenClasses(except) {
    const t = [];
    if (this.multi) for (const q of this.players.values()) if (q !== except && q.story.cls) t.push(q.story.cls);
    return t;
  }

  respawn(p, first) {
    p.x = 0; p.y = Math.round(1300 * City.K);
    if (__penv.EA_START) { const q = __penv.EA_START.split(',').map(Number); if (q.length === 2 && q.every(Number.isFinite)) { p.x = q[0]; p.y = q[1]; } }   // test : d\u00e9part ailleurs
    p.h = 0; p.vz = 0; p.air = false; p.climb = null; p.jm = 0;
    p.alive = true;
    p.hp = p.maxHp;
    p.energy = p.maxEnergy;
    p.invuln = first ? 2 : 2.5;
    p.dashT = 0; p.slowT = 0; p.rageT = 0;
    this.resetSkillState(p);
    p.input.atk = false;
    p.mStep = -1; p.mCd = 0; p.mBuf = null;
    if (!first) p.send({ t: 'respawn' });
  }

  setInput(p, m) {
    const wasJmp = !!(p.input && p.input.jmp);
    super.setInput(p, m);
    if (p.input.jmp && !wasJmp) p.jmpLatch = true;   // un appui tr\u00e8s court n'est jamais perdu entre deux images du serveur
    p.input.atk = false;   // en mode histoire on attaque avec les combos (message \u00ab mel \u00bb), pas en tir automatique
  }

  /** Mort en mode histoire : aucune perte ; on recommence la vague en cours. */
  killPlayer(p, src) {
    if (__penv.EA_DEBUG) console.log('KILL', src && src.d ? src.d.name : src, p.maxHp, src && src.atk);
    if (!p.alive) return;
    p.alive = false;
    p.hp = 0;
    p.respawnT = 4;
    this.resetSkillState(p);
    p.input.atk = false;
    this.emit({ e: 'die', x: p.x, y: p.y, t: -1, r: p.r, boss: 0 });
    p.send({ t: 'dead', by: src && src.d ? src.d.name : '', wait: p.respawnT });
    p.send({ t: 'note', m: "Tu es tomb\u00e9... retour sur la place. (Aucune perte en mode histoire.)" });
    // la mission en cours recommence : on retire ses ennemis, ils reviendront \u00e0 ton retour sur place
    for (const m of [...this.monsters.values()]) { m.dead = true; this.monsters.delete(m.id); }
    this.boss = null;
    this.projectiles.length = 0;
    this.q.gi = 0; this.q.spawned = false; this.q.ids = new Set();
    if (!(this.cur() && this.cur().kind === 'fetch')) this.q.sp = null;   // (les herbes d\u00e9j\u00e0 trouv\u00e9es restent trouv\u00e9es)
    this.sendStory(p);
  }

  /** Explosif : \u00e0 sa mort, l'ennemi explose apr\u00e8s une courte annonce au sol. */
  killMonster(m, src) {
    const was = !m.dead;
    super.killMonster(m, src);
    if (was && m.affix === 'explosive') {
      this.blasts = this.blasts || [];
      this.blasts.push({ x: m.x, y: m.y, r: 170, t: 1.0, att: { atk: m.atk, crit: 0, cdmg: 150, src: m }, m });
      this.emit({ e: 'tele', s: 'circle', x: m.x, y: m.y, a: 0, r: 170, d: 1.0, c: 'meteor' });
    }
  }

  updateBlasts(dt) {
    if (!this.blasts || !this.blasts.length) return;
    for (const b of this.blasts) {
      b.t -= dt * (this.monsterTimeScale || 1);
      if (b.t > 0) continue;
      this.emit({ e: 'boom', x: b.x, y: b.y, r: b.r, k: 'shell' });
      for (const q of this.players.values()) if (q.alive && hyp(q.x - b.x, q.y - b.y) <= b.r + q.r) this.damage(b.m, b.att, q, 1.3);
    }
    this.blasts = this.blasts.filter((b) => b.t > 0);
  }

  /** R\u00e9compense d'un ennemi : XP d'histoire seulement. */
  awardMonster(p, m) {
    if (m.minion) return;
    const rw = R.monsterRewards(m.level, m.d, false);
    const xp = Math.max(1, Math.floor(rw.xp * 1.3));
    const lv = p.gainStoryXp(xp);
    const gold = Math.max(2, Math.round((2 + m.level * 1.6) * (m.d.tier === 'boss' ? 6 : (m.d.tier === 'elite' ? 2 : 1))));
    p.story.gold = (p.story.gold | 0) + gold;
    p.send({ t: 'loot', xp, gold, mat: 0, stones: 0, crystals: 0, relics: 0, items: [], sold: 0, from: m.d.name, story: 1 });
    if (lv) { this.emit({ e: 'lvl', x: p.x, y: p.y, id: p.id }); p.send({ t: 'note', m: `Niveau d'histoire ${p.story.lvl} !` }); }
    this.sendStory(p);
  }

  /** Mission courante (ou null si le chapitre est termin\u00e9). */
  /** D\u00e9cors pos\u00e9s dans les rues (lanternes, \u00e9tals, arbres, piliers...) : envoy\u00e9s par le client, gard\u00e9s seulement s'ils sont sur une case praticable. */
  addProps(list, first) {
    if (!Array.isArray(list)) return;
    if (first) this.obs = this.obs.filter((o) => o.k !== 'prop');
    let n = 0;
    if (this.obs.length > 20000) return;
    for (const e of list) {
      if (n >= 150 || !Array.isArray(e)) break;
      const x = Number(e[0]), y = Number(e[1]), r = Number(e[2]);
      if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(r) || r < 10 || r > 600) continue;
      if (!City.walkAt(x, y)) continue;
      this.obs.push({ x: Math.round(x), y: Math.round(y), r: Math.round(r), h: 400, k: 'prop' });
      n++;
    }
    if (__penv.EA_DEBUG) console.log('PROPS kept', n, 'of', list.length);
  }

  mission() { return City.missionsFor(this.owner.story.stage | 0)[this.owner.story.mi | 0] || null; }

  /** Mission en cours de traitement : la qu\u00eate annexe active, sinon la mission principale. */
  cur() { return this.side || this.mission(); }

  /** Contrats ouverts au tableau de la guilde : d\u00e9bloqu\u00e9s par l'histoire et pas encore faits. */
  contracts() {
    const S = this.owner.story;
    return City.SIDE_QUESTS.filter((q) => ((S.stage - 1) * 3 + (S.mi | 0)) >= q.req && !(S.sqd || []).includes(q.id))
      .sort((a, b) => (b.kind ? 1 : 0) - (a.kind ? 1 : 0));   // les qu\u00eates d'un autre genre (objets, course, d\u00e9fense) en premier
  }

  /** Le contrat pris \u00e0 la guilde (un seul \u00e0 la fois), ou null. */
  accepted() {
    const S = this.owner.story;
    return S.sqa ? City.SIDE_QUESTS.find((q) => q.id === S.sqa && !(S.sqd || []).includes(q.id)) || null : null;
  }

  /** Qu\u00eate annexe que ce personnage peut lancer : seulement le contrat pris \u00e0 la guilde, chez celui qui l'a demand\u00e9. */
  availSide(id) {
    const a = this.accepted();
    return a && a.giver === id ? a : null;
  }

  /** Remplit {t} {g} {r} {n} dans un texte de la guilde. */
  gtext(key, q, extra = {}) {
    const g = q ? this.npc(q.giver) || {} : {};
    return String(City.TEXT.GUILD[key] || '').replace(/\{t\}/g, q ? q.title : '').replace(/\{g\}/g, g.name || '').replace(/\{r\}/g, (g.role || '').toLowerCase()).replace(/\{n\}/g, extra.n || '');
  }

  /** Hayato, ma\u00eetre de la guilde : tableau des contrats (un seul \u00e0 la fois), ou contrat en cours \u00e0 garder ou rendre. */
  guild(p) {
    if (this.multi && p !== this.owner) { p.send({ t: 'note', m: this.gtext('leaderOnly', null, { n: this.owner.name }) }); return; }
    p.choiceOpen = null;
    const a = this.accepted();
    if (a) {
      this.dlg(p, 'hayato', [['hayato', this.gtext('busy', a)]]);
      p.pendChoice = { kind: 'guildbusy', id: a.id, q: this.gtext('busyQ', a), o: [
        { k: 1, n: this.gtext('keep', a), d: this.gtext('keepD', a) },
        { k: 2, n: this.gtext('drop', a), d: this.gtext('dropD', a) },
      ] };
      return;
    }
    const list = this.contracts().slice(0, 6);
    if (!list.length) {
      const c = City.CHAT.hayato;
      const l = (this.mission() ? c.wait : c.done) || c.wait;
      this.dlg(p, 'hayato', [['hayato', l[Math.floor(Math.random() * l.length)]]]);
      return;
    }
    const S = p.story;
    this.dlg(p, 'hayato', [['hayato', City.TEXT.GUILD.hello]]);
    const o = list.map((q, i) => {
      const g = this.npc(q.giver) || {};
      return { k: i + 1, n: `${q.title}  -  ${g.name || ''}`, d: `${q.obj}  (+${Math.floor(q.xp * (1 + (S.stage - 1) * 0.5))} XP, +${q.tp | 0} point${(q.tp | 0) > 1 ? 's' : ''})` };
    });
    o.push({ k: list.length + 1, n: City.TEXT.GUILD.later, d: City.TEXT.GUILD.laterD });
    p.pendChoice = { kind: 'guild', ids: list.map((q) => q.id), q: City.TEXT.GUILD.board, o };
  }

  /** Rend le contrat en cours (il retourne au tableau). */
  dropContract(p) {
    const a = this.accepted();
    if (!a) return;
    if (this.side && this.side.id === a.id) {   // combat en cours : on l'arr\u00eate
      for (const m of [...this.monsters.values()]) { m.dead = true; this.monsters.delete(m.id); }
      this.side = null; this.boss = null;
      this.q = { state: 'idle', gi: 0, spawned: false, ids: new Set(), total: 0 };
    }
    for (const q of (this.multi ? this.players.values() : [p])) { q.story.sqa = ''; q.dirty = true; }
    this.dlg(p, 'hayato', [['hayato', City.TEXT.GUILD.dropped]]);
    this.sendStoryAll();
  }

  npc(id) { return City.NPCS.find((n) => n.id === id); }

  sendStory(p, full) {
    const S = p.story;
    const M = this.cur();
    let qt = '', qo = '', qx = 0, qy = 0, qr = 0, qn = '', spi = null;
    // marqueur \u00ab ! \u00bb : le personnage qui attend le contrat pris, sinon la guilde s'il y a des contrats ouverts
    const acc = this.accepted();
    const sqn = acc ? (this.side ? [] : [acc.giver]) : (this.contracts().length ? ['hayato'] : []);
    // journal des qu\u00eates annexes : \u00e9tat, donneur, lieu et r\u00e9compenses
    const sq = City.SIDE_QUESTS.map((q) => {
      const g = this.npc(q.giver) || {};
      const done = (S.sqd || []).includes(q.id);
      const act = !!(this.side && this.side.id === q.id);
      const st = done ? 'done' : act ? 'active' : (acc && acc.id === q.id) ? 'taken' : (((S.stage - 1) * 3 + (S.mi | 0)) >= q.req ? 'avail' : 'locked');
      const at = st === 'avail' ? this.npc('hayato') || g : g;   // un contrat ouvert se prend \u00e0 la guilde
      return { id: q.id, t: q.title, g: g.name || '', r: g.role || '', x: at.x | 0, y: at.y | 0, s: st, req: q.req, xp: Math.floor(q.xp * 1.0 * (1 + (S.stage - 1) * 0.5)), tp: q.tp | 0, o: q.obj || '' };
    });
    if (M) {
      qt = (this.side ? 'Annexe : ' : '') + M.title;
      if (this.q.state === 'active') {
        qo = `${M.obj}  (${this.monsters.size > 0 ? this.monsters.size + ' ennemis' : 'rejoins la zone'})`;
        qx = M.where.x; qy = M.where.y; qr = M.where.r;
        const si = this.specialInfo(M);
        if (si) {
          qo = si.qo; spi = si;
          if (si.qi && si.qi.length) {   // le marqueur pointe vers l'objet ou le drapeau le plus proche
            let b = si.qi[0], bd = 1e12;
            for (const it of si.qi) { const d = hyp(it[0] - p.x, it[1] - p.y); if (d < bd) { bd = d; b = it; } }
            qx = b[0]; qy = b[1]; qr = 120;
          }
        } else if (M.kind) qo = `${M.obj}  (rejoins la zone)`;
      } else {
        const g = this.npc(M.giver);
        qo = `Parler \u00e0 ${g.name}`;
        qx = g.x; qy = g.y; qr = 160; qn = g.id;
      }
    } else {
      [qt, qo] = City.chapterDone(S.stage);
      const g = this.npc('lina'); qx = g.x; qy = g.y; qr = 160; qn = 'lina';
    }
    p.send({
      t: 'story', night: isNight() ? 1 : 0, mk: this.curMount(p), mo: this.ownedMounts(p).length,
      ch: CHESTS.filter((c) => !(S.chests || []).includes(c.id) && hyp(p.x - c.x, p.y - c.y) < 1500).map((c) => [c.x, c.y]), chn: (S.chests || []).length, cht: CHESTS.length,
      fts: SHRINES.map((s, i) => ({ i, n: s.n, x: s.x, y: s.y, u: (S.fts || []).includes(s.id) ? 1 : 0 })),
      diff: S.diff == null ? 1 : S.diff | 0, mount: S.mount | 0, gold: S.gold | 0, lvl: S.lvl, xp: Math.floor(S.xp), xpn: R.storyXpToNext(S.lvl), stage: S.stage, wpn: S.wpn, cls: S.cls, chap: City.chapterName(S.stage),
      mi: S.mi | 0, qt, qo, qx, qy, qr, qn, sq, qi: spi && spi.qi ? spi.qi : undefined, qtm: spi ? spi.qtm : undefined, ttl: S.title || '', aura: S.aura || '', sqn: (this.side || this.q.state !== 'idle') ? [] : sqn, left: this.monsters.size,
      tr: S.tree || {}, tp: ST.free(S.tree || {}, S.lvl, S.bonusTp), tpm: ST.pointsTotal(S.lvl, S.bonusTp), tree: (full || p._treeCls !== S.cls) ? (p._treeCls = S.cls, ST.clientInfo(S.cls)) : undefined,
      npcs: full ? City.NPCS.map((n) => ({ id: n.id, name: n.name, role: n.role, x: n.x, y: n.y, skin: n.skin, a: n.a, b: ((City.CHAT[n.id] || {}).wait || []).filter((l) => typeof l === 'string' && l.length < 120).slice(0, 4) })) : undefined,   // b : petites phrases dites quand on passe \u00e0 c\u00f4t\u00e9
      classes: full ? Object.entries(R.STORY_CLASSES).map(([k, c]) => ({ k, n: c.name, d: c.desc, w: c.weapon, c: c.color })) : undefined,
      weapons: full ? R.STORY_WEAPON_IDS.map((k) => ({ k, n: R.STORY_WEAPONS[k].name, m: R.STORY_WEAPONS[k].model, l: R.STORY_WEAPONS[k].light.map((d) => ({ t: d.t, fin: d.fin ? 1 : 0, sp: d.spin ? 1 : 0 })), h: { t: R.STORY_WEAPONS[k].heavy.t, sp: R.STORY_WEAPONS[k].heavy.spin ? 1 : 0 } })) : undefined,
      cw: R.STORY.comboWindow,
      taken: this.takenClasses(p), room: this.multi ? this.code : undefined, mates: this.multi ? [...this.players.values()].map((q) => ({ n: q.name, c: q.story.cls, o: q === this.owner ? 1 : 0 })) : undefined,
      slots: [0, 1, 2].map((k) => { const o = k === p.slotCur ? p.story : p.slots[k]; return o && o.cls ? { c: o.cls, l: o.lvl | 0, s: o.stage | 0 } : null; }), slot: p.slotCur | 0,
    });
  }

  // ---------------------------------------------------------------
  //  Dialogues et missions (monde ouvert)
  // ---------------------------------------------------------------
  /** Dialogue montr\u00e9 \u00e0 tout le groupe (\u00e0 plusieurs) ou seulement \u00e0 p (solo). */
  dlgAll(p, npc, lines, extra = {}) {
    if (!this.multi) return this.dlg(p, npc, lines, extra);
    for (const q of this.players.values()) this.dlg(q, npc, lines, extra);
  }

  sendStoryAll(full) { for (const q of this.players.values()) this.sendStory(q, full); }

  dlg(p, npc, lines, extra = {}) {
    p.talkT = Math.min(this.multi ? 14 : 40, 6 * lines.length + 4);   // les ennemis se figent pendant le dialogue
    p.send({ t: 'dlg', npc, lines: lines.map(([who, text, cam]) => (cam ? { who, text, cam } : { who, text })), ...extra });
  }

  /** Le joueur parle \u00e0 un personnage (touche E pr\u00e8s de lui). */
  talk(p, npcId) {
    if (!p.alive) return;
    const n = this.npc(npcId);
    if (!n || hyp(p.x - n.x, p.y - n.y) > 420) return;
    if (n.id === 'yuki') { this.dlg(p, 'yuki', [['yuki', City.TEXT.SHOP_HELLO.yuki]]); this.sendMarket(p); return; }
    if (n.id === 'tetsu') { this.dlg(p, 'tetsu', [['tetsu', City.TEXT.SHOP_HELLO.tetsu]]); this.sendShop(p); return; }
    const M = this.mission();
    if (n.id === 'hayato') { this.guild(p); return; }
    if (this.multi && p !== this.owner && ((M && this.q.state === 'idle' && M.giver === n.id) || (!M && n.id === 'lina') || (this.q.state === 'idle' && this.availSide(n.id)))) {
      p.send({ t: 'note', m: `Seul le chef du groupe (${this.owner.name}) peut lancer les missions.` });
      return;
    }
    if (this.q.state === 'idle') {   // le contrat pris \u00e0 la guilde : c'est ce personnage qui l'a demand\u00e9
      const sq = this.availSide(n.id);
      if (sq) {
        this.side = sq;
        this.dlgAll(p, n.id, sq.intro);
        this.q = { state: 'active', gi: 0, spawned: false, ids: new Set(), total: 0 };
        this.sendStory(p);
        return;
      }
    }
    if (M && this.q.state === 'idle' && M.giver === n.id) {
      this.dlgAll(p, n.id, M.intro);
      this.q = { state: 'active', gi: 0, spawned: false, ids: new Set(), total: 0 };
      this.sendStory(p);
      return;
    }
    if (!M && n.id === 'lina') {   // chapitre termin\u00e9 : nouveau contrat plus dur
      this.dlgAll(p, 'lina', City.nextStageLines(p.story.stage));
      { const ns = p.story.stage + 1; for (const q of (this.multi ? this.players.values() : [p])) { q.story.stage = ns; q.story.mi = 0; q.dirty = true; } }
      this.q = { state: 'idle', gi: 0, spawned: false, ids: new Set(), total: 0 };
      this.sendStory(p);
      return;
    }
    if (!this.accepted() && this.contracts().some((q) => q.giver === n.id)) {   // il a une demande au tableau de la guilde
      this.dlg(p, n.id, [[n.id, City.TEXT.GUILD.hint]]);
      return;
    }
    const c = City.CHAT[n.id] || City.CHAT.lina;
    const lines = (!M ? c.done : ((p.story.stage | 0) >= 2 && c.w2) ? c.w2 : c.wait) || c.wait;
    const t = Array.isArray(lines[0]) ? lines[0] : [lines[Math.floor(Math.random() * lines.length)]];
    this.dlg(p, n.id, [[n.id, t[0]]]);
  }

  nearestAlive(x, y) {
    let best = null, bd = Infinity;
    for (const q of this.players.values()) { if (!q.alive) continue; const d = hyp(q.x - x, q.y - y); if (d < bd) { bd = d; best = q; } }
    return best;
  }

  spawnGroup() {
    const p = this.owner, M = this.cur();
    if (!M) return;
    const grp = M.groups[this.q.gi];
    // niveau des ennemis : suit l'AVANCEMENT de l'histoire (pas ton niveau) -> monter de niveau te rend vraiment plus fort
    const lvl = Math.max(1, 1 + 2 * (p.story.mi | 0) + (p.story.stage - 1) * 4);
    let n = 0;
    const total = grp.reduce((s, [, c]) => s + c, 0);
    const isBoss = grp.some(([t]) => R.MONSTERS[t].tier === 'boss');
    for (const [type, count] of grp) {
      for (let i = 0; i < count; i++, n++) {
        const a = (n / total) * TAU + rnd(-0.3, 0.3);
        const d = isBoss ? 0 : rnd(250, M.where.r * 0.85);
        const m = this.spawnMonster(this.variant(type, p.story.stage | 0), lvl, M.where.x + Math.cos(a) * d, M.where.y + Math.sin(a) * d);
        m.target = this.nearestAlive(M.where.x, M.where.y) || p; m.phase = 0;
        this.q.ids.add(m.id);
        if (m.d.tier === 'boss') this.boss = m;
      }
    }
    this.q.spawned = true;
    this.emit({ e: 'wave', x: M.where.x, y: M.where.y, n: this.q.gi + 1, boss: isBoss ? 1 : 0, nm: isBoss && this.boss ? this.boss.d.name : '', ph: isBoss && this.boss && this.boss.d.phases ? this.boss.d.phases.map((ph) => ph.at) : undefined });
    if (isBoss && M.bossCine && !this.side) this.dlgAll(p, 'vargas', M.bossCine, { cine: 1 });
    for (const q of (this.multi ? this.players.values() : [p])) q.send({ t: 'note', m: isBoss ? `\u26a0 ${R.MONSTERS[grp[0][0]].name} !` : `Des ennemis surgissent !` });
    this.sendStoryAll();
  }

  completeSide() {
    const o = this.owner, Q = this.side;
    for (const p of (this.multi ? [...this.players.values()] : [o])) {
      const S = p.story;
      const xp = Math.floor(Q.xp * 1.0 * (1 + (S.stage - 1) * 0.5) * (isNight() ? 1.3 : 1));
      const tpw = Q.tp | 0;
      S.bonusTp = Math.min(60, (S.bonusTp | 0) + tpw);
      const gq = Math.round((60 + 30 * (S.stage - 1) + 20 * (S.mi | 0)) * (isNight() ? 1.3 : 1));
      S.gold = (S.gold | 0) + gq;
      const lv = p.gainStoryXp(xp);
      p.send({ t: 'note', m: `Qu\u00eate annexe termin\u00e9e : ${Q.title}  (+${xp} XP, +${tpw} point${tpw > 1 ? 's' : ''} de progression)` });
      p.send({ t: 'qdone2', title: Q.title, xp, tp: tpw, gold: gq });
      if (lv) this.emit({ e: 'lvl', x: p.x, y: p.y, id: p.id });
      this.emit({ e: 'victory', x: p.x, y: p.y });
      this.dlg(p, Q.giver, Q.outro, Q.cine ? { cine: 1 } : {});
      S.sqd = [...(S.sqd || []), Q.id];
      S.sqa = '';
      if (Q.reward) {   // r\u00e9compense sp\u00e9ciale : un titre et une aura
        S.titles = [...new Set([...(S.titles || []), Q.reward.title])];
        S.title = Q.reward.title;
        if (Q.reward.aura) { S.auras = [...new Set([...(S.auras || []), Q.reward.aura])]; S.aura = Q.reward.aura; }
        p.send({ t: 'note', m: `Nouveau titre : \u00ab ${Q.reward.title} \u00bb${Q.reward.aura ? ' et une nouvelle aura autour de ton h\u00e9ros !' : ''}` });
      }
      if (Q.id === 'q_kitsune') { S.mount = 1; p.send({ t: 'note', m: 'Le Kitsune te reconna\u00eet : tu peux maintenant le chevaucher ! (touche de monture)' }); }
      p.dirty = true; p.urgent = true;
      try { p.save(); } catch (e) { console.error(e); }
    }
    this.side = null;
    this.q = { state: 'idle', gi: 0, spawned: false, ids: new Set(), total: 0 };
    this.boss = null;
    this.sendStoryAll();
  }

  completeMission() {
    if (this.side) return this.completeSide();
    const o = this.owner, M = this.mission();
    if (!M) return;
    const mi0 = o.story.mi | 0, st0 = o.story.stage | 0;   // la mission est celle du chef de groupe : m\u00eames r\u00e9compenses pour tous
    for (const p of (this.multi ? [...this.players.values()] : [o])) {
      const S = p.story;
      const mxp = Math.floor(M.xp * 1.0 * (1 + (st0 - 1) * 0.5) * (isNight() ? 1.3 : 1));
      const bossBonus = M.id === 'm3' && st0 >= 2;
      const gm = Math.round((100 + 60 * mi0 + 80 * (st0 - 1)) * (isNight() ? 1.3 : 1) * (bossBonus ? 2.5 : 1));
      if (bossBonus) { S.bonusTp = Math.min(60, (S.bonusTp | 0) + 2); p.send({ t: 'note', m: 'Butin du boss : or x2,5 et +2 points de progression !' }); }
      S.gold = (S.gold | 0) + gm;
      const lv = p.gainStoryXp(mxp);
      p.send({ t: 'note', m: `Mission accomplie : ${M.title}  (+${mxp} XP d'histoire)` });
      p.send({ t: 'qdone2', title: M.title, xp: mxp, tp: 0, main: 1, gold: gm });
      if (lv) { this.emit({ e: 'lvl', x: p.x, y: p.y, id: p.id }); }
      this.emit({ e: 'victory', x: p.x, y: p.y });
      this.dlg(p, 'lina', M.outro, M.dlgx || (M.id === 'm3' ? { cine: 1, radio: 1 } : { radio: 1 }));
      p.pendChoice = { gm, mxp, title: M.title };
      if (p === o || ((S.mi | 0) === mi0 && (S.stage | 0) === st0)) S.mi = (S.mi | 0) + 1;   // les invit\u00e9s qui \u00e9taient au m\u00eame point avancent avec le chef
      if (M.chapterEnd) { S.clears++; S.best = Math.max(S.best, S.stage); }
      p.urgent = true;
      try { p.save(); } catch (e) { console.error(e); }
    }
    this.q = { state: 'idle', gi: 0, spawned: false, ids: new Set(), total: 0 };
    this.boss = null;
    this.sendStoryAll();
  }

  updateMission(dt) {
    const M = this.cur();
    if (!this.owner || !M || this.q.state !== 'active') return;
    if (M.kind) return this.updateSpecial(M, dt);
    if (!this.q.spawned) {
      // les ennemis apparaissent quand quelqu'un du groupe approche de la zone
      for (const p of this.players.values()) {
        if (p.alive && hyp(p.x - M.where.x, p.y - M.where.y) < M.where.r + 1300) { this.spawnGroup(); break; }
      }
      return;
    }
    let alive = 0;
    for (const id of this.q.ids) { const m = this.monsters.get(id); if (m && !m.dead && m.hp > 0) alive++; }
    if (alive === 0) {
      this.q.gi++;
      this.q.ids = new Set(); this.q.spawned = false;
      if (this.q.gi >= M.groups.length) this.completeMission();
      else this.spawnGroup();
    }
  }

  // ---------------------------------------------------------------
  //  Qu\u00eates annexes sp\u00e9ciales : objets \u00e0 trouver, course sur les toits, position \u00e0 tenir
  // ---------------------------------------------------------------
  updateSpecial(M, dt) {
    const q = this.q;
    if (!q.sp) q.sp = { init: false };
    const sp = q.sp, W = M.where;
    const alive = [...this.players.values()].filter((p) => p.alive);
    if (M.kind === 'fetch') {
      if (!sp.init) {   // les objets sont pos\u00e9s au hasard dans les rues autour du lieu
        sp.init = true; sp.items = [];
        for (let tries = 0; tries < 4000 && sp.items.length < (M.count || 5); tries++) {
          const a = rnd(0, TAU), d = rnd(180, W.r), x = W.x + Math.cos(a) * d, y = W.y + Math.sin(a) * d;
          if (!City.walkAt(x, y) || this.roofTopAt(x, y) >= 0) continue;
          if (sp.items.some((it) => hyp(it.x - x, it.y - y) < 320)) continue;
          sp.items.push({ x: Math.round(x), y: Math.round(y), got: false });
        }
      }
      for (const it of sp.items) {
        if (it.got) continue;
        if (alive.some((p) => hyp(p.x - it.x, p.y - it.y) < 110)) {
          it.got = true;
          this.emit({ e: 'pickup', x: it.x, y: it.y });
          const n = sp.items.filter((i) => i.got).length;
          for (const p of this.players.values()) p.send({ t: 'note', m: `Herbe de lune trouv\u00e9e (${n}/${sp.items.length})` });
          this.sendStoryAll();
        }
      }
      if (sp.items.length && sp.items.every((i) => i.got)) this.completeMission();
      return;
    }
    if (M.kind === 'race') {
      if (!sp.init) {   // drapeaux pos\u00e9s sur des toits proches les uns des autres (sinon dans la rue)
        sp.init = true; sp.cps = []; sp.i = 0; sp.t = 0; sp.on = false;
        const roofs = (this.roofs || []).filter((r) => r.top >= 110 && hyp(r.x - W.x, r.y - W.y) < W.r);
        let cur = null;
        roofs.sort((a, b) => hyp(a.x - W.x, a.y - W.y) - hyp(b.x - W.x, b.y - W.y));
        if (roofs.length) cur = roofs[0];
        const used = new Set();
        while (cur && sp.cps.length < (M.count || 5)) {
          used.add(cur);
          sp.cps.push({ x: Math.round(cur.x), y: Math.round(cur.y), h: Math.round(cur.top) });
          const nx = roofs.filter((r) => !used.has(r) && hyp(r.x - cur.x, r.y - cur.y) > 260 && hyp(r.x - cur.x, r.y - cur.y) < 750);
          cur = nx.length ? nx[Math.floor(Math.random() * Math.min(3, nx.length))] : null;
        }
        for (let tries = 0; tries < 3000 && sp.cps.length < (M.count || 5); tries++) {   // pas assez de toits : on compl\u00e8te dans la rue
          const last = sp.cps[sp.cps.length - 1] || { x: W.x, y: W.y };
          const a = rnd(0, TAU), d = rnd(300, 600), x = last.x + Math.cos(a) * d, y = last.y + Math.sin(a) * d;
          if (City.walkAt(x, y)) sp.cps.push({ x: Math.round(x), y: Math.round(y), h: 0 });
        }
        sp.limit = 14 + 7 * sp.cps.length;
      }
      const cp = sp.cps[sp.i];
      if (!cp) return this.completeMission();
      if (sp.on) {
        sp.t -= dt;
        if (sp.t <= 0) {   // trop lent : on recommence au premier drapeau
          sp.on = false; sp.i = 0;
          for (const p of this.players.values()) p.send({ t: 'note', m: 'Trop lent ! Retourne au premier drapeau pour recommencer la course.' });
          this.sendStoryAll();
          return;
        }
      }
      if (alive.some((p) => hyp(p.x - cp.x, p.y - cp.y) < 130 && (p.h || 0) >= cp.h - 30)) {
        if (!sp.on) { sp.on = true; sp.t = sp.limit; }
        this.emit({ e: 'pickup', x: cp.x, y: cp.y, h: cp.h, k: 'flag' });
        sp.i++;
        if (sp.i >= sp.cps.length) return this.completeMission();
        for (const p of this.players.values()) p.send({ t: 'note', m: `Drapeau ${sp.i}/${sp.cps.length} !  Encore ${Math.ceil(sp.t)} s` });
        this.sendStoryAll();
      }
      return;
    }
    if (M.kind === 'hold') {
      if (!sp.init) { sp.init = true; sp.t = M.hold || 45; sp.next = 0; sp.gi = 0; sp.ids = new Set(); }
      const inZone = alive.some((p) => hyp(p.x - W.x, p.y - W.y) < W.r);
      if (!inZone) return;
      sp.t -= dt; sp.next -= dt;
      for (const id of [...sp.ids]) { const m = this.monsters.get(id); if (!m || m.dead) sp.ids.delete(id); }
      if (sp.next <= 0 && sp.ids.size < 6 && sp.t > 3) {   // une vague toutes les 12 secondes, depuis le bord de la place
        sp.next = 12;
        const grp = M.groups[sp.gi % M.groups.length]; sp.gi++;
        const lvl = Math.max(1, 1 + 2 * (this.owner.story.mi | 0) + (this.owner.story.stage - 1) * 4);
        for (const [type, count] of grp) {
          for (let i = 0; i < count; i++) {
            const a = rnd(0, TAU), x = W.x + Math.cos(a) * (W.r + 250), y = W.y + Math.sin(a) * (W.r + 250);
            const m = this.spawnMonster(this.variant(type, this.owner.story.stage | 0), lvl, x, y);
            m.target = this.nearestAlive(W.x, W.y) || this.owner; m.phase = 0;
            sp.ids.add(m.id);
          }
        }
        this.emit({ e: 'wave', x: W.x, y: W.y, n: sp.gi, boss: 0, nm: '' });
      }
      if (sp.t <= 0) {
        for (const id of sp.ids) { const m = this.monsters.get(id); if (m && !m.dead) { m.dead = true; this.monsters.delete(id); this.emit({ e: 'die', x: m.x, y: m.y, t: 0, r: m.r, boss: 0 }); } }
        this.completeMission();
      }
      return;
    }
  }

  /** Infos des qu\u00eates sp\u00e9ciales pour l'\u00e9cran : objets restants / drapeau suivant / temps restant. */
  specialInfo(M) {
    const sp = this.q.sp;
    if (!M || !M.kind || !sp || !sp.init || this.q.state !== 'active') return null;
    if (M.kind === 'fetch') { const left = sp.items.filter((i) => !i.got); return { qi: left.map((i) => [i.x, i.y, 0]), qo: `${M.obj}  (${sp.items.length - left.length}/${sp.items.length})` }; }
    if (M.kind === 'race') { const cp = sp.cps[sp.i]; return { qi: cp ? [[cp.x, cp.y, cp.h]] : [], qtm: sp.on ? Math.max(0, Math.ceil(sp.t)) : undefined, qo: `Drapeau ${sp.i + 1}/${sp.cps.length}${sp.on ? `  -  ${Math.max(0, Math.ceil(sp.t))} s` : '  -  le chrono d\u00e9marre au premier'}` }; }
    if (M.kind === 'hold') return { qtm: Math.max(0, Math.ceil(sp.t)), qo: `Tiens la place : encore ${Math.max(0, Math.ceil(sp.t))} s` };
    return null;
  }

  // ---------------------------------------------------------------
  //  Combat de m\u00eal\u00e9e : coups l\u00e9gers encha\u00een\u00e9s et coup puissant
  // ---------------------------------------------------------------
  melee(p, heavy) {
    if (!p.story.cls) return;
    if (p.riding) { p.riding = false; p.meDirty = true; }   // attaquer fait descendre de monture
    if (!this.canAct(p) || p.dashT > 0 || p.ultT > 0 || p.sdT > 0) return;
    if (p.mCd > 0) {   // trop t\u00f4t : le coup est gard\u00e9 en m\u00e9moire et part d\u00e8s que possible
      if (p.mCd <= R.STORY.buffer) p.mBuf = heavy ? 'h' : 'l';
      return;
    }
    const W = R.STORY_WEAPONS[p.story.wpn] || R.STORY_WEAPONS.sword;
    let step;
    let def;
    if (heavy) {
      def = W.heavy;
      step = -1;
    } else {
      step = (this.time - p.mLast <= R.STORY.comboWindow && p.mStep >= 0 && p.mStep < W.light.length - 1) ? p.mStep + 1 : 0;
      def = W.light[step];
    }
    if (p.pas && p.pas.range > 0) def = { ...def, range: def.range * (1 + Math.min(0.6, p.pas.range)) };   // arbre de classe : port\u00e9e
    // assistance : on se tourne vers l'ennemi verrouill\u00e9 (ou le plus proche devant soi)
    let target = null;
    if (p.tgKind === 'm') { const t = this.monsters.get(p.tgId); if (t && !t.dead && hyp(t.x - p.x, t.y - p.y) <= def.range * R.STORY.assistRange + t.r + (def.lunge || 0)) target = t; }
    if (!target) {
      let bd = def.range * 1.5;
      for (const t of this.monsters.values()) {
        if (t.dead) continue;
        const d = hyp(t.x - p.x, t.y - p.y) - t.r;
        if (d < bd && Math.abs(angDiff(Math.atan2(t.y - p.y, t.x - p.x), p.aim)) < 1.2) { bd = d; target = t; }
      }
    }
    if (target) p.aim = Math.atan2(target.y - p.y, target.x - p.x);
    // petit bond vers l'avant (vers la cible, sans la traverser)
    let lunge = def.lunge || 0;
    if (target) lunge = Math.min(lunge, Math.max(0, hyp(target.x - p.x, target.y - p.y) - target.r - p.r - 20));
    if (!target) lunge = Math.min(lunge, 20);
    lunge = Math.min(lunge, 190);
    if (lunge > 0) { p.lgDist = lunge; p.lgT = 0.16; p.lgA = p.aim; }   // bond progressif (plus de t\u00e9l\u00e9portation)
    // d\u00e9g\u00e2ts
    const att = this.attOf(p);
    let mult = def.m;
    const counter = p.pdT > 0;
    if (counter) { mult *= R.STORY.counterMult; att.crit += 40; }
    if (def.critBonus) att.crit += def.critBonus;
    if (heavy && p.mStep >= 1 && this.time - p.mLast <= R.STORY.comboWindow) mult *= 1.25;   // coup puissant en fin de combo : plus fort
    if (heavy && p.pas && p.pas.heavy) mult *= 1 + p.pas.heavy;      // arbre de classe : coup puissant / sort charg\u00e9 / tir charg\u00e9
    if (def.fin && p.pas && p.pas.fin) mult *= 1 + p.pas.fin;       // arbre de classe : coup final du combo
    let hits = 0;
    for (const t of this.targetsFor(p)) {
      if (!(def.spin ? hyp(t.x - p.x, t.y - p.y) <= def.range + t.r : this.inCone(p.x, p.y, p.aim, def.range, def.arc, t))) continue;
      const dealt = this.damage(p, att, t, mult, { kb: def.kb, k: def.fin || heavy ? 1 : counter ? 3 : 0 });
      if (dealt) {
        hits++;
        if (def.stun && t.hp > 0 && t.isMonster && t.d.tier !== 'boss') this.stunMonster(t, def.stun);
      }
    }
    if (hits) p.ult = Math.min(100, p.ult + hits * (heavy || def.fin ? R.STORY.ultHeavy : R.STORY.ultHit));
    if (counter && hits) p.pdT = 0;
    p.mStep = heavy ? -1 : (def.fin ? -1 : step);
    p.mLast = this.time;
    p.mCd = def.t;
    p.mBuf = null;
    this.emit({ e: 'mel', id: p.id, x: p.x, y: p.y, a: p.aim, bo: def.bolt ? def.range : 0, c: heavy ? 9 : step, w: R.STORY_WEAPON_IDS.indexOf(p.story.wpn), f: def.fin ? 1 : 0, sp: def.spin ? 1 : 0, ar: def.arrow ? 1 : 0, n: hits, ct: counter ? 1 : 0, k: p.story.cls });
  }

  /** Esquive parfaite : l'attaque ennemie arrive au tout d\u00e9but de l'esquive. */
  onDodged(p, src) {
    if (p.pdUsed || p.dodgeT < R.DODGE.invuln - R.STORY.perfect) return;
    p.pdUsed = true;
    p.pdT = R.STORY.counter;
    p.ult = Math.min(100, p.ult + R.STORY.ultPerfect);
    p.energy = Math.min(p.maxEnergy, p.energy + 20);
    this.slowT = R.STORY.perfectSlow;
    this.emit({ e: 'pdodge', id: p.id, x: p.x, y: p.y });
    // riposte : l'ennemi dont tu viens d'esquiver le coup reste ouvert un instant
    if (src && src.isMonster && !src.dead && src.d.story) {
      if (src.d.tier === 'boss') src.openUntil = Date.now() + 1400;
      else this.stunMonster(src, src.d.tier === 'elite' ? 0.9 : 1.2);
    }
  }

  /** Touche Q : \u00ab Onde de soin \u00bb du Soutien (les autres classes n'ont pas de pouvoir sur cette touche). */
  shadowStep(p) {
    if (p.story.cls === 'support') return this.healWave(p);
  }

  /** Soigne un joueur (jamais plus que sa vie max) et l'annonce par un effet. */
  healPlayer(src, q, amount) {
    if (!q || !q.alive || amount <= 0) return 0;
    if (src && src.pas && src.pas.heal) amount *= 1 + src.pas.heal;   // arbre du Soutien : soins plus forts
    const before = q.hp;
    q.hp = Math.min(q.maxHp, q.hp + amount);
    const got = q.hp - before;
    if (got > 0) { q.dirty = true; q.meDirty = true; }
    return got;
  }

  /** Soutien : \u00ab Onde de soin \u00bb (touche Q) - soigne 28 % de la vie max de chaque alli\u00e9 proche (et de soi). Recharge 8 s. */
  healWave(p) {
    if (!this.canAct(p) || p.sdT > 0 || p.ultT > 0 || p.sdCd > 0) return;
    p.sdCd = 8 * (1 - Math.min(60, p.st.sp.haste) / 100);
    for (const q of this.players.values()) {
      if (q.alive && hyp(q.x - p.x, q.y - p.y) <= 800) this.healPlayer(p, q, q.maxHp * 0.28);
    }
    this.emit({ e: 'boom', x: p.x, y: p.y, r: 800, k: 'meteor' });
    p.ult = Math.min(100, p.ult + 8);
  }



  dodge(p) {
    if (p.sdT > 0) return;
    const before = p.dashT;
    super.dodge(p);
    if (p.dashT > 0 && before <= 0) { p.pdUsed = false; p.mStep = -1; p.mCd = 0; }
  }

  castSkill(p, idx, dist) {
    const before = p.cds[idx];
    // comp\u00e9tences d'histoire : d\u00e9bloqu\u00e9es par le niveau d'histoire (pas par le niveau ni les points des ar\u00e8nes)
    const sk = p.storyKit()[idx];
    if (!sk) return;
    const rank = R.storySkillRank(p.story.lvl, idx);
    if (!rank) return p.send({ t: 'note', m: `\u00ab ${sk.name} \u00bb se d\u00e9bloque au niveau d'histoire ${R.STORY_SLOT_UNLOCK[idx]}.` });
    if (p.kit[idx] !== sk) p.kit = p.storyKit();
    const sv = { skills: p.skills, level: p.level };
    p.skills = { [sk.id]: rank };
    p.level = 9999;   // la v\u00e9rification du niveau des ar\u00e8nes ne s'applique pas ici
    try { super.castSkill(p, idx, dist); } finally { p.skills = sv.skills; p.level = sv.level; }
    // Pri\u00e8re de soin : soigne aussi les alli\u00e9s proches (\u00e0 plusieurs)
    if (sk.party && p.cds[idx] > before && this.multi) {
      for (const q of this.players.values()) {
        if (q === p || !q.alive || hyp(q.x - p.x, q.y - p.y) > sk.party) continue;
        q.hp = Math.min(q.maxHp, q.hp + q.maxHp * sk.pct * (1 + (p.pas.heal || 0)));
        q.dirty = true; q.meDirty = true;
        this.emit({ e: 'heal', id: q.id, x: q.x, y: q.y, tr: 1, k: sk.id });
      }
    }
    if (p.cds[idx] > before) p.ult = Math.min(100, p.ult + R.STORY.ultSkill);
  }

  /** Attaque ultime : jauge pleine -> d\u00e9cha\u00eenement de l'ombre autour du h\u00e9ros. */
  ultimate(p) {
    if (!this.canAct(p) || p.ult < 100 || p.ultT > 0) return;
    p.ult = 0;
    p.ultT = R.STORY.ult.delay;
    p.invuln = Math.max(p.invuln, R.STORY.ult.invuln);
    this.slowT = Math.max(this.slowT, R.STORY.ult.delay);
    this.emit({ e: 'ult', id: p.id, x: p.x, y: p.y, a: p.aim, w: R.STORY_WEAPON_IDS.indexOf(p.story.wpn), k: p.story.cls });   // k : classe (mise en sc\u00e8ne propre \u00e0 chaque classe)
  }

  ultimateHit(p) {
    const U = R.STORY.ult;
    const att = this.attOf(p);
    att.crit += 30;
    for (const t of this.targetsFor(p)) {
      if (hyp(t.x - p.x, t.y - p.y) > U.radius + t.r) continue;
      this.damage(p, att, t, U.mult, { kb: U.kb, k: 1 });
      if (t.hp > 0 && t.isMonster && t.d.tier !== 'boss') this.stunMonster(t, U.stun);
    }
    this.emit({ e: 'ultboom', id: p.id, x: p.x, y: p.y, r: U.radius, k: p.story.cls });
    if (p.story.cls === 'support') {                       // Soutien : grand soin pour tout le groupe proche
      for (const q of this.players.values()) if (q.alive && hyp(q.x - p.x, q.y - p.y) <= 1100) this.healPlayer(p, q, q.maxHp * 0.55);
    }
  }

  /** Choix de la classe d'histoire (une seule fois) : elle donne l'arme, qui ne peut pas \u00eatre chang\u00e9e. */
  /** Recommencer l'histoire depuis le d\u00e9but : niveau, classe et missions remis \u00e0 z\u00e9ro. */
  /** Ach\u00e8te des rangs dans l'arbre de progression (n rangs, 1000 = autant que possible). */
  buyTree(p, id, n) {
    if (!p || typeof id !== 'string') return;
    const S = p.story;
    S.tree = S.tree || {};
    let bought = 0;
    const want = Math.max(1, Math.min(1000, n | 0 || 1));
    for (let i = 0; i < want; i++) {
      if (ST.block(S.tree, id, S.lvl, S.bonusTp, S.cls)) break;
      S.tree[id] = (S.tree[id] | 0) + 1;
      bought++;
    }
    if (bought) { p.recompute(); p.dirty = true; p.meDirty = true; p.urgent = true; }
    this.sendStory(p, false);
  }

  /** Reprend tous les points de l'arbre (gratuit dans l'histoire). */
  respecTree(p) {
    if (!p) return;
    p.story.tree = {};
    p.recompute(); p.dirty = true; p.meDirty = true; p.urgent = true;
    this.sendStory(p, false);
  }

  /** Change d'emplacement de sauvegarde (0, 1 ou 2) : enregistre l'actuel, charge l'autre. */
  switchSlot(p, i) {
    i = i | 0;
    if (!p || i < 0 || i > 2 || i === p.slotCur) return;
    if (this.q.state === 'active' && this.monsters.size > 0) { p.send({ t: 'note', m: "Termine d'abord le combat en cours avant de changer de sauvegarde." }); return; }
    const nx = p.slots[i];
    if (nx && nx.cls && this.takenClasses(p).includes(nx.cls)) { p.send({ t: 'note', m: `Cette sauvegarde est une classe (${R.STORY_CLASSES[nx.cls].name}) d\u00e9j\u00e0 prise dans la salle.` }); return; }
    p.slots[p.slotCur] = p.story;
    if (p.story.cls) sn().write(p.id, p.story, p.slotCur);
    p.story.pos = { x: Math.round(p.x), y: Math.round(p.y) };
    p.slotCur = i;
    p.loadStory(p.slots[i] || {});
    p.slots[i] = p.story;
    p.riding = false; p.mStep = -1; p.mBuf = null; p.ult = 0; p.talkT = 0; p.sdT = 0; p.sdCd = 0;
    for (const m of [...this.monsters.values()]) { m.dead = true; this.monsters.delete(m.id); }
    this.q = { state: 'idle', gi: 0, spawned: false, ids: new Set(), total: 0 };
    this.side = null;
    p.recompute();
    this.respawn(p, false);
    this.resumeFromSave(p);
    p.dirty = true; p.meDirty = true; p.urgent = true;
    this.sendStory(p, true);
    p.send({ t: 'note', m: p.story.cls ? `Sauvegarde ${i + 1} charg\u00e9e (${R.STORY_CLASSES[p.story.cls].name}, niveau ${p.story.lvl}).` : `Sauvegarde ${i + 1} : nouvelle partie. Choisis ta classe.` });
  }

  resetStory(p) {
    if (!p) return;
    p.story.tree = {};
    p.story.bonusTp = 0; p.story.gold = 0; p.story.wt = 0; p.story.mount = 0; p.story.mo = []; p.story.mk = ''; p.story.chests = []; p.story.fts = []; p.riding = false; p.story.lvl = 1; p.story.xp = 0; p.story.stage = 1; p.story.mi = 0; p.story.cls = ''; p.story.wpn = 'dagger'; p.story.pos = null; p.story.qs = null; p.story.sqd = []; p.story.sqa = ''; this.side = null;
    p.mStep = -1; p.mBuf = null; p.ult = 0; p.talkT = 0;
    for (const m of [...this.monsters.values()]) { m.dead = true; this.monsters.delete(m.id); }
    this.q = { state: 'idle', gi: 0, spawned: false, ids: new Set(), total: 0 };
    p.recompute();
    this.respawn(p, false);
    p.dirty = true; p.meDirty = true;
    this.sendStory(p, true);
    p.send({ t: 'note', m: "L'histoire recommence depuis le d\u00e9but. Choisis ta classe." });
  }

  chooseClass(p, k) {
    if (p.story.cls || !R.STORY_CLASSES[k]) return;
    if (this.takenClasses(p).includes(k)) { p.send({ t: 'note', m: `La classe ${R.STORY_CLASSES[k].name} est d\u00e9j\u00e0 prise par un autre joueur de la salle.` }); return; }
    p.story.cls = k;
    p.story.wpn = R.STORY_CLASSES[k].weapon;
    p.story.tree = ST.sanitize(p.story.tree, p.story.lvl, p.story.bonusTp, k);   // l'arbre de progression d\u00e9pend de la classe
    p.mStep = -1;
    p.recompute();
    p.hp = p.maxHp;
    p.dirty = true; p.meDirty = true;
    p.send({ t: 'note', m: `Classe choisie : ${R.STORY_CLASSES[k].name}. Ton arme : ${R.STORY_WEAPONS[p.story.wpn].name}.` });
    this.sendStory(p);
    if (p.story.stage <= 1 && (p.story.mi | 0) === 0 && (p.story.lvl | 0) <= 1) {   // premi\u00e8re fois : on explique le contexte
      this.dlg(p, 'narr', City.TEXT.OPENING, { cine: 1 });
    }
  }

  // ---------------------------------------------------------------
  //  Boss \u00e0 phases
  // ---------------------------------------------------------------
  updatePhases(dt) {
    for (const m of this.monsters.values()) {
      if (m.phaseInvuln > 0) m.phaseInvuln -= dt;
      const ph = m.d.phases;
      if (!ph || m.dead) continue;
      const frac = m.hp / m.maxHp;
      const next = ph[m.phase | 0];
      if (next && frac <= next.at) {
        // nouvelle phase : nouvelles attaques, plus rapide, onde de choc, bref instant d'invuln\u00e9rabilit\u00e9
        m.phase = (m.phase | 0) + 1;
        m.d = { ...m.d, abilities: next.abilities };
        m.speed = m.d.speed * (next.speed || 1);
        m.enraged = !!next.enrage || m.enraged;
        m.state = 'idle'; m.cur = null; m.dash = null; m.zones = null; m.acd = {};
        m.phaseInvuln = 1.6;
        m.stunT = 0;
        for (const p of this.players.values()) {
          const dx = p.x - m.x, dy = p.y - m.y, l = hyp(dx, dy) || 1;
          if (l < 380 && p.alive) { this.walkLine(p, p.x + (dx / l) * 220, p.y + (dy / l) * 220); }
        }
        this.emit({ e: 'phase', id: m.id, x: m.x, y: m.y, n: m.phase + 1, r: 380, nm: next.name, bk: m.type });
        for (const p of this.players.values()) p.send({ t: 'note', m: `\u26a0 ${next.name}` });
        const taunt = (City.TEXT.TAUNTS[m.type] || [])[m.phase - 1];
        if (taunt) setTimeout(() => { for (const p of this.players.values()) p.send({ t: 'note', m: taunt }); }, 1800);   // apr\u00e8s l'annonce de la phase
      }
    }
  }

  shopList(p) {
    const S = p.story, names = WEAPON_TIERS[S.wpn] || WEAPON_TIERS.sword, wt = Math.min(3, S.wt | 0);
    return names.map((n, i) => ({ k: i + 1, n, pr: TIER_PRICE[i], own: wt >= i + 1 ? 1 : 0, eq: wt === i + 1 ? 1 : 0, lock: wt < i ? 1 : 0, mu: Math.round((TIER_MULT[i + 1] - 1) * 100), pn: passivesOf(S.wpn)[i].n, pd: passivesOf(S.wpn)[i].d }));
  }

  sendShop(p) { p.send({ t: 'sshop', gold: p.story.gold | 0, x: 7350, y: 560, base: (R.STORY_WEAPONS[p.story.wpn] || {}).name || '', bm: Math.round((TIER_MULT[Math.min(3, p.story.wt | 0)] - 1) * 100), l: this.shopList(p) }); }

  /** D\u00e9g\u00e2ts : l'arme am\u00e9lior\u00e9e \u00e0 la forge frappe plus fort. */
  attOf(p) {
    const a = super.attOf(p), wt = Math.min(3, p.story.wt | 0), w = p.story.wpn;
    a.atk *= TIER_MULT[wt];
    const add = (k, v) => { a[k] = (a[k] || 0) + v; };
    if (w === 'dagger') { if (wt >= 1) add('lifesteal', 6); if (wt >= 2) { add('crit', 15); add('cdmg', 25); } if (wt >= 3) add('execute', 40); }
    else if (w === 'staff') { if (wt >= 1) add('lifesteal', 5); if (wt >= 2) a.atk *= 1.15; if (wt >= 3) { add('crit', 10); add('cdmg', 60); } }
    else if (w === 'axe') { if (wt >= 2) add('lifesteal', 5); if (wt >= 3 && p.hp < p.maxHp * 0.5) a.atk *= 1.3; }
    else if (w === 'bow') { if (wt >= 1) add('crit', 12); if (wt >= 2) a.atk *= 1.2; if (wt >= 3) { add('cdmg', 40); add('execute', 50); } }
    else { if (wt >= 1) add('lifesteal', 4); if (wt >= 2) { add('crit', 10); add('cdmg', 30); } if (wt >= 3) add('execute', 30); }
    return a;
  }

  /** Difficult\u00e9 de l'histoire (0 facile, 1 normal, 2 difficile) : change la vie et les d\u00e9g\u00e2ts des ennemis qui apparaissent. */
  spawnMonster(typeId, level, x, y, o = {}) {
    const m = super.spawnMonster(typeId, level, x, y, o);
    let p = this.owner && this.players.has(this.owner.id) ? this.owner : null;
    if (!p) for (const q of this.players.values()) { p = q; break; }
    const df = p && p.story ? (p.story.diff == null ? 1 : p.story.diff | 0) : 1;
    const k = df === 0 ? [0.7, 0.7] : df === 2 ? [1.5, 1.35] : [1, 1];
    if (isNight()) { k[0] *= 1.25; k[1] *= 1.2; m.night = true; }
    if (this.multi) { const n = Math.max(1, this.players.size); k[0] *= 1 + 0.7 * (n - 1); k[1] *= 1 + 0.12 * (n - 1); }   // plus de joueurs : ennemis plus costauds
    m.hp = m.maxHp = Math.max(1, Math.round(m.maxHp * k[0]));
    m.atk = m.atk * k[1];
    // combat \u00ab esquive et riposte \u00bb : ennemis plus agressifs, boss plus costauds
    if (m.d.story) {
      const boss = m.d.tier === 'boss';
      m.atk *= boss ? 1.1 : 1.15;
      m.hp = m.maxHp = Math.round(m.maxHp * (boss ? 1.25 : 1.1));
      m.cdK = boss ? 0.9 : 0.8;
      m.seqN = 0; m.light = 0;
      // pouvoir d'\u00e9lite
      const prog = p && p.story ? ((p.story.stage | 0) - 1) * 3 + (p.story.mi | 0) : 0;
      if (!boss && !o.minion && (m.d.tier === 'elite' || (prog >= 2 && Math.random() < 0.15))) this.giveAffix(m, o.affix || m.d.affix || AFFIXES[Math.floor(Math.random() * AFFIXES.length)]);
    }
    return m;
  }

  /** Donne un pouvoir d'\u00e9lite \u00e0 un ennemi. */
  giveAffix(m, af) {
    if (!AFFIX_NAMES[af]) return;
    m.affix = af; m.afI = AFFIXES.indexOf(af) + 1;
    if (af === 'swift') { m.speed *= 1.35; m.cdK = (m.cdK || 1) * 0.85; }
    if (af === 'armored') m.mshield = Math.round(m.maxHp * 0.35);
    if (m.d.tier !== 'elite') { m.hp = m.maxHp = Math.round(m.maxHp * 1.3); if (m.mshield) m.mshield = Math.round(m.maxHp * 0.35); }   // ennemi normal avec un pouvoir : un peu plus costaud
  }

  /** Vari\u00e9t\u00e9 d'ennemis : certains soldats sont remplac\u00e9s par des esquiveurs, des mages (zones au sol) ou des invocateurs ; le chapitre 2 a son propre boss. */
  variant(type, stage) {
    const r = Math.random(), hi = stage >= 2;
    if (type === 's_boss') return STAGE_BOSS[stage] || (stage >= 2 ? 's_boss2' : 's_boss');   // chaque chapitre a son Gardien ; les Portes r\u00e9siduelles rejouent l'\u00e9cho de Raiden
    if (stage >= 3) {   // chapitres 3 et plus : fant\u00f4mes Onry\u014d et armures poss\u00e9d\u00e9es
      if (type === 's_knight' && r < (stage >= 4 ? 0.6 : 0.4)) return 's_armure';
      if ((type === 's_assassin' || type === 's_dodger') && r < 0.4) return 's_onryo';
      if (type === 's_grunt' && r < 0.2) return 's_onryo';
    }
    if (type === 's_archer' && r < (hi ? 0.5 : 0.3)) return 's_mage';
    if (type === 's_grunt' && r < (hi ? 0.3 : 0.15)) return 's_dodger';
    if (type === 's_assassin' && r < (hi ? 0.25 : 0)) return 's_dodger';
    if (type === 's_brute' && r < (hi ? 0.45 : 0.25)) return 's_summoner';
    return type;
  }

  /** Les esquiveurs (et le boss du chapitre 2) \u00e9vitent parfois un coup : pas de d\u00e9g\u00e2ts, petit pas de c\u00f4t\u00e9. */
  damage(src, att, tgt, mult, o = {}) {
    if (tgt && tgt.isMonster && tgt.d && tgt.d.dodger && !tgt.dead && Date.now() > (tgt.dodgeCd || 0) && tgt.state !== 'dash' && Math.random() < tgt.d.dodger) {
      tgt.dodgeCd = Date.now() + 2200;
      const a = Math.atan2(tgt.y - src.y, tgt.x - src.x) + (Math.random() < 0.5 ? 1 : -1) * Math.PI / 2;
      const nx = tgt.x + Math.cos(a) * 130, ny = tgt.y + Math.sin(a) * 130;
      if (City.walkAt(nx, ny)) { tgt.x = nx; tgt.y = ny; }
      this.emit({ e: 'dodge', x: tgt.x, y: tgt.y, id: tgt.id });
      return 0;
    }
    // fen\u00eatres de riposte : un ennemi qui vient de frapper fort (r\u00e9cup\u00e9ration longue) ou de rater une esquive subit plus
    if (tgt && tgt.isMonster && tgt.d && tgt.d.story && src && src.isPlayer) {
      if (tgt.state === 'rec' && tgt.recT > 0.35) mult *= 1.3;
      if (tgt.openUntil > Date.now()) mult *= 1.5;
    }
    const dealt = super.damage(src, att, tgt, mult, o);
    // Soutien : chaque coup donn\u00e9 soigne le joueur le plus bless\u00e9 \u00e0 proximit\u00e9
    if (dealt > 0 && src && src.isPlayer && src.story && src.story.cls === 'support' && tgt && tgt.isMonster) {
      let best = null, br = 2;
      for (const q of this.players.values()) {
        if (!q.alive || hyp(q.x - src.x, q.y - src.y) > 900) continue;
        const rt = q.hp / q.maxHp;
        if (rt < br) { br = rt; best = q; }
      }
      if (best && br < 1) { best.hp = Math.min(best.maxHp, best.hp + Math.max(1, dealt * 0.4)); best.dirty = true; best.meDirty = true; }
    }
    return dealt;
  }

  /** Choix d'attaque : les boss suivent un rythme \u00e0 apprendre (coups rapides, puis une attaque sp\u00e9ciale, puis une ouverture). */
  pickAbility(m, t, d, ready) {
    const isSpecial = (a) => !(a.shape === 'cone' || (a.shape === 'circle' && a.radius <= 200));
    if (m.d.tier === 'boss') {
      const specials = ready.filter(isSpecial), lights = ready.filter((a) => !isSpecial(a));
      // apr\u00e8s deux s\u00e9ries de coups rapides, on lance la prochaine attaque sp\u00e9ciale, dans un ordre fixe
      if (specials.length && (m.light >= 2 || !lights.length)) {
        const all = m.d.abilities.filter((a) => isSpecial(a) && !a.chainOnly);
        let pick = null;
        for (let i = 0; i < all.length && !pick; i++) {
          const c = all[((m.seqN | 0) + i) % all.length];
          if (specials.includes(c)) { pick = c; m.seqN = ((m.seqN | 0) + i + 1) % all.length; }
        }
        m.light = 0;
        if (pick) { m.extraRec = pick.shape === 'summon' ? 0.2 : 0.5; return pick; }
      }
      if (lights.length) { m.light++; return lights[0]; }
      return null;
    }
    // ennemis normaux : attaques sp\u00e9ciales en priorit\u00e9 quand elles sont pr\u00eates
    return super.pickAbility(m, t, d, ready);
  }

  /** R\u00f4les : les lames furtives contournent pour frapper dans le dos, les soldats se r\u00e9partissent autour du joueur. */
  roleMove(m, t, dx, dy, d, dt, mayAttack) {
    if (m.d.story && m.d.tier === 'boss') {
      // le boss recule pour lancer son attaque sp\u00e9ciale quand tu es trop pr\u00e8s (sinon il ne ferait que du corps \u00e0 corps)
      if ((m.light | 0) >= 2 && d < 280 && m.d.abilities.some((a) => !a.chainOnly && !(a.shape === 'cone' || (a.shape === 'circle' && a.radius <= 200)) && !(m.acd[a.id] > 0))) {
        this.moveMonster(m, m.x - dx, m.y - dy, 0.95, dt);
        m.retreatT = (m.retreatT || 0) + dt;
        if (m.retreatT > 1.6) { m.retreatT = 0; m.light = 0; }   // si coinc\u00e9 contre un mur, on reprend le combat
        return true;
      }
      m.retreatT = 0;
      return false;
    }
    if (!m.d.story || m.d.keep) return false;
    const id = m.type;
    if (id === 's_assassin' || id === 's_dodger' || id === 's_onryo') {
      if (d > m.r + t.r + 70) {
        const back = (t.aim === undefined ? m.ang : t.aim) + Math.PI;
        const bx = t.x + Math.cos(back) * 90, by = t.y + Math.sin(back) * 90;
        const near = d < 330;
        this.moveMonster(m, near ? bx : t.x, near ? by : t.y, 1.05, dt);
        return true;
      }
      return false;
    }
    // soldats et \u00e9lites : places r\u00e9parties r\u00e9guli\u00e8rement autour du joueur, qui changent de temps en temps
    m.slotT = (m.slotT || 0) - dt;
    if (m.slotT <= 0) {
      m.slotT = 1.2;
      const mates = [];
      for (const x of this.monsters.values()) if (x.target === t && x.d.story && !x.d.keep && x.d.tier !== 'boss') mates.push(x);
      const i = mates.indexOf(m);
      if (i >= 0) m.slot = (t.id * 0.7 + (i * Math.PI * 2) / mates.length + (Math.floor(this.time / 4) | 0) * 0.4) % (Math.PI * 2);
    }
    return false;
  }

  /** Apr\u00e8s la mission : Haruka te laisse choisir ta r\u00e9compense bonus (envoy\u00e9e quand le dialogue est fini). */
  offerChoice(p) {
    const c = p.pendChoice || this.pendingChoice;
    if (!c || (p.choiceOpen && !p.choiceOpen.kind)) return;
    p.choiceOpen = c; p.pendChoice = null; if (c === this.pendingChoice) this.pendingChoice = null;
    if (c.kind) { p.send({ t: 'schoice', q: c.q, o: c.o }); return; }   // tableau de la guilde
    p.send({ t: 'schoice', q: `Haruka : \u00ab ${c.title} est termin\u00e9e. Que veux-tu en plus pour ta peine ? \u00bb`, o: [
      { k: 1, n: `La bourse : +${c.gm} or`, d: 'Pour la forge et la boutique' },
      { k: 2, n: `L'entra\u00eenement : +${c.mxp} XP`, d: 'Pour monter de niveau plus vite' },
      { k: 3, n: 'Les fournitures', d: '+2 trousses de secours, +1 adr\u00e9naline, +1 plaque' },
    ] });
  }

  takeChoice(p, k) {
    const c = p.choiceOpen;
    if (!c) return;
    p.choiceOpen = null;
    k = k | 0;
    if (c.kind === 'guild') {   // contrat choisi au tableau
      const q = City.SIDE_QUESTS.find((x) => x.id === c.ids[k - 1]);
      if (q && !this.accepted() && this.contracts().includes(q)) {
        for (const x of (this.multi ? this.players.values() : [p])) { x.story.sqa = q.id; x.dirty = true; }
        this.dlg(p, 'hayato', [['hayato', this.gtext('accepted', q)]]);
        this.sendStoryAll();
      }
      return;
    }
    if (c.kind === 'guildbusy') { if (k === 2) this.dropContract(p); return; }
    if (k === 1) { p.story.gold = (p.story.gold | 0) + c.gm; p.send({ t: 'note', m: `Tu prends la bourse : +${c.gm} or` }); }
    else if (k === 2) { p.gainStoryXp(c.mxp); p.send({ t: 'note', m: `Tu t'entra\u00eenes : +${c.mxp} XP` }); }
    else if (k === 3) {
      p.potions = Math.min(MARKET_MAX, (p.potions | 0) + 2); p.adren = Math.min(MARKET_MAX, (p.adren | 0) + 1); p.plates = Math.min(MARKET_MAX, (p.plates | 0) + 1);
      p.meDirty = true; p.send({ t: 'note', m: 'Tu prends les fournitures : +2 trousses, +1 adr\u00e9naline, +1 plaque' });
    } else { p.choiceOpen = c; return; }
    p.dirty = true; p.urgent = true;
    this.sendStory(p);
  }

  setDifficulty(p, d) {
    d = Math.max(0, Math.min(2, d | 0));
    p.story.diff = d;
    try { p.save(); } catch (e) { /* ignore */ }
    p.send({ t: 'note', m: `Difficult\u00e9 : ${['Facile', 'Normal', 'Difficile'][d]} (les prochains ennemis seront ${['plus faibles', 'normaux', 'plus forts'][d]})` });
    this.sendStory(p);
  }

  /** Hache : la Peau de pierre (niveau 1) r\u00e9duit les d\u00e9g\u00e2ts subis de 8 %. */
  applyDamage(src, tgt, dmg, crit, o, att) {
    if (tgt.isMonster && tgt.mshield > 0 && dmg > 0) {   // Blind\u00e9 : l'armure absorbe d'abord les coups
      const ab = Math.min(dmg, tgt.mshield);
      tgt.mshield -= ab; dmg -= ab;
      this.emit({ e: 'abs', x: tgt.x, y: tgt.y, v: Math.round(ab), id: tgt.id, m: 1 });
      if (tgt.mshield <= 0) { tgt.mshield = 0; this.emit({ e: 'afx', k: 'armorbreak', id: tgt.id, x: tgt.x, y: tgt.y }); }
      if (dmg <= 0) return 0;
    }
    if (tgt.isMonster && tgt.affix === 'berserk' && !tgt.berserk && tgt.hp - dmg < tgt.maxHp * 0.5 && tgt.hp - dmg > 0) {   // Enrag\u00e9 : sous 50 % de vie
      tgt.berserk = true; tgt.enraged = true; tgt.atk *= 1.25; tgt.speed *= 1.15;
      this.emit({ e: 'afx', k: 'berserk', id: tgt.id, x: tgt.x, y: tgt.y });
    }
    if (src && src.isMonster && src.affix === 'vampire' && tgt.isPlayer && !src.dead && dmg > 0) {   // Vampire : se soigne en frappant
      src.hp = Math.min(src.maxHp, src.hp + dmg * 0.35);
      this.emit({ e: 'afx', k: 'vampire', id: src.id, x: src.x, y: src.y });
    }
    if (tgt.isPlayer === true && tgt.story && tgt.story.wpn === 'axe' && (tgt.story.wt | 0) >= 1) dmg = Math.max(1, Math.round(dmg * 0.92));
    if (tgt.isPlayer === true && tgt.riding && tgt.rideKind === 'golem') dmg = Math.max(1, Math.round(dmg * (1 - MOUNTS.golem.dr)));
    return super.applyDamage(src, tgt, dmg, crit, o, att);
  }

  // ---- Boutique de Yuki : objets utilitaires (touches de l'ar\u00e8ne : trousse, adr\u00e9naline, blindage, ration) ----
  marketList(p) { return MARKET.map((it, i) => ({ k: i + 1, id: it.id, n: it.n, pr: it.pr, d: it.d, have: it.mount ? ((p.story.mo || []).includes(it.mount) ? 1 : 0) : (p[it.col] | 0), max: it.mount ? 1 : MARKET_MAX })); }
  sendMarket(p) { p.send({ t: 'sshop', kind: 'shop', gold: p.story.gold | 0, x: 7350, y: 2360, l: this.marketList(p) }); }
  marketBuy(p, id) {
    const n = this.npc('yuki'), it = MARKET.find((m) => m.id === id);
    if (!p.alive || !n || !it || hyp(p.x - n.x, p.y - n.y) > 700) return;
    if (it.mount) {
      const S = p.story; S.mo = S.mo || [];
      if (S.mo.includes(it.mount)) { p.send({ t: 'note', m: 'Tu poss\u00e8des d\u00e9j\u00e0 cette monture.' }); return; }
      if ((S.gold | 0) < it.pr) { p.send({ t: 'note', m: "Pas assez d'or." }); return; }
      S.gold -= it.pr; S.mo.push(it.mount); S.mk = it.mount; p.dirty = true; p.urgent = true;
      p.send({ t: 'note', m: `Monture achet\u00e9e : ${MOUNTS[it.mount].n} (-${it.pr} or). Touche N pour monter, touche U pour changer de monture.` });
      this.sendStory(p); this.sendMarket(p);
      return;
    }
    if ((p[it.col] | 0) >= MARKET_MAX) { p.send({ t: 'note', m: `Tu portes d\u00e9j\u00e0 ${MARKET_MAX} \u00ab ${it.n} \u00bb.` }); return; }
    if ((p.story.gold | 0) < it.pr) { p.send({ t: 'note', m: "Pas assez d'or." }); return; }
    p.story.gold -= it.pr; p[it.col] = (p[it.col] | 0) + 1; p.dirty = true; p.meDirty = true; p.urgent = true;
    p.send({ t: 'note', m: `Achet\u00e9 : ${it.n} (-${it.pr} or)` });
    this.sendStory(p); this.sendMarket(p);
  }

  /** Trousse de secours (touche de soin) : soigne 40 % des PV. */
  usePotion(p) {
    if (!p.alive || p.potCd > 0) return;
    if ((p.potions | 0) <= 0) return p.send({ t: 'note', m: "Plus de trousse de secours ! Ach\u00e8tes-en \u00e0 la boutique de Yuki." });
    if (p.hp >= p.maxHp) return;
    p.potions--; p.potCd = R.POTION.cd;
    p.hp = Math.min(p.maxHp, p.hp + p.maxHp * R.POTION.pct);
    p.meDirty = true; p.dirty = true;
    this.emit({ e: 'heal', id: p.id, x: p.x, y: p.y });
  }

  /** Objets de la boutique : adr\u00e9naline, blindage, ration (aucun niveau minimum en histoire). */
  useConsumable(p, id) {
    const c = R.CONSUMABLES[id];
    if (!c || !p.alive || id === 'drink' || (p.consCd[id] || 0) > 0) return;
    if ((p[c.col] | 0) <= 0) return p.send({ t: 'note', m: `Plus de \u00ab ${c.name} \u00bb ! Ach\u00e8tes-en \u00e0 la boutique de Yuki.` });
    if (id === 'ration' && p.hp >= p.maxHp) return;
    p[c.col]--; p.consCd[id] = c.cd;
    if (id === 'adren') { p.rageT = c.dur; p.rageAtk = c.atk; this.emit({ e: 'sk', k: 'rage', id: p.id, x: p.x, y: p.y, a: p.aim, r: 90 }); }
    else if (id === 'plate') { p.shield = p.maxHp * c.pct; p.shieldT = c.dur; this.emit({ e: 'sk', k: 'barrier', id: p.id, x: p.x, y: p.y, a: p.aim, r: 70 }); }
    else if (id === 'ration') { p.regenT = c.dur; p.regenPct = c.regen; this.emit({ e: 'heal', id: p.id, x: p.x, y: p.y }); }
    p.meDirty = true; p.dirty = true;
  }

  shopBuy(p, tier) {
    const n = this.npc('tetsu');
    tier = Number(tier) | 0;
    if (!p.alive || !n || hyp(p.x - n.x, p.y - n.y) > 700 || tier < 1 || tier > 3) return;
    const S = p.story, it = this.shopList(p).find((w) => w.k === tier);
    if (!it || it.own) return;
    if (it.lock) { p.send({ t: 'note', m: "Ach\u00e8te d'abord l'am\u00e9lioration pr\u00e9c\u00e9dente." }); return; }
    if ((S.gold | 0) < it.pr) { p.send({ t: 'note', m: "Pas assez d'or pour cette am\u00e9lioration." }); return; }
    S.gold -= it.pr; S.wt = tier; p.dirty = true; p.urgent = true;
    p.send({ t: 'note', m: `Arme am\u00e9lior\u00e9e : ${it.n}  (+${it.mu} % de d\u00e9g\u00e2ts, -${it.pr} or)` });
    this.sendStory(p); this.sendShop(p);
  }

  /** Portes des immeubles : marcher dessus fait entrer (forge, guilde) ; la porte de la salle fait ressortir. */
  /** Monture : le Kitsune apprivois\u00e9 (qu\u00eate de Daigo). Touche de monture : monter / descendre. */
  ownedMounts(p) { const o = (p.story.mount | 0) ? ['kitsune'] : []; return o.concat(p.story.mo || []); }
  curMount(p) { const o = this.ownedMounts(p); return o.includes(p.story.mk) ? p.story.mk : (o[0] || 'kitsune'); }
  /** Change de monture (touche U) : passe \u00e0 la suivante que tu poss\u00e8des. */
  cycleMount(p) {
    const o = this.ownedMounts(p);
    if (!p.alive || o.length < 2) { if (p.alive) p.send({ t: 'note', m: 'Tu n\'as qu\'une seule monture.' }); return; }
    p.story.mk = o[(o.indexOf(this.curMount(p)) + 1) % o.length];
    if (p.riding) p.rideKind = p.story.mk;
    p.dirty = true;
    p.send({ t: 'note', m: `Monture choisie : ${MOUNTS[p.story.mk].n}` });
  }

  toggleMount(p) {
    if (!p.alive || this.ownedMounts(p).length === 0) { if (p.alive) p.send({ t: 'note', m: "Tu n'as pas de monture : vaincs le Kitsune (qu\u00eate de Daigo) ou ach\u00e8te-en une chez Yuki." }); return; }
    if (p.climb || p.air || p.sdT > 0) return;
    if (p.x > 6500) { p.send({ t: 'note', m: 'Pas de monture \u00e0 l\'int\u00e9rieur des b\u00e2timents.' }); return; }
    p.riding = !p.riding;
    const mk = this.curMount(p);
    p.rideKind = mk;
    p.send({ t: 'note', m: p.riding ? `Tu montes : ${MOUNTS[mk].n} (+${Math.round((MOUNTS[mk].sp - 1) * 100)} % de vitesse).` : 'Tu descends de ta monture.' });
    this.emit({ e: 'tp', x: p.x, y: p.y, id: p.id });
  }

  /** Coffres secrets, sanctuaires, voyage rapide. */
  secrets(p) {
    const S = p.story; S.chests = S.chests || []; S.fts = S.fts || [];
    if (!p.alive || p.x > 6500) return;
    for (const c of CHESTS) {
      if (S.chests.includes(c.id) || hyp(p.x - c.x, p.y - c.y) > 110) continue;
      S.chests.push(c.id);
      const gold = Math.round((120 + Math.random() * 180) * (1 + (S.stage - 1) * 0.6)), xp = Math.round((30 + Math.random() * 30) * (1 + (S.stage - 1) * 0.5));
      S.gold = (S.gold | 0) + gold;
      let extra = '';
      if (Math.random() < 0.5) { p.potions = Math.min(MARKET_MAX, (p.potions | 0) + 1); extra = ' + 1 trousse de secours'; p.meDirty = true; }
      p.gainStoryXp(xp); p.dirty = true; p.urgent = true;
      this.emit({ e: 'heal', id: p.id, x: p.x, y: p.y });
      p.send({ t: 'note', m: `Coffre secret ouvert ! +${gold} or, +${xp} XP${extra}  (${S.chests.length}/${CHESTS.length})` });
      this.sendStory(p);
    }
    for (const s of SHRINES) {
      if (S.fts.includes(s.id) || hyp(p.x - s.x, p.y - s.y) > 160) continue;
      S.fts.push(s.id); p.dirty = true; p.urgent = true;
      p.send({ t: 'note', m: `Sanctuaire activ\u00e9 : ${s.n}. Ouvre la carte (P) puis choisis-le (touches 1-9) pour t'y rendre.` });
      this.sendStory(p);
    }
  }

  fastTravel(p, i) {
    const S = p.story; i = i | 0;
    const sh = SHRINES[i];
    if (!p.alive || !sh || !(S.fts || []).includes(sh.id)) return;
    if (this.q.state === 'active' || this.monsters.size > 0 || p.x > 6500 || p.climb || p.air) { p.send({ t: 'note', m: 'Impossible de voyager pendant un combat ou \u00e0 l\'int\u00e9rieur.' }); return; }
    p.riding = false; p.x = sh.x + 60; p.y = sh.y; p.doorCd = 1.6;
    this.emit({ e: 'tp', x: p.x, y: p.y, id: p.id });
    p.send({ t: 'note', m: `Voyage rapide : ${sh.n}` });
    p.dirty = true;
  }

  doors(p, dt) {
    if (p.riding && (!p.alive || p.x > 6500)) p.riding = false;
    p.doorCd = Math.max(0, (p.doorCd || 0) - dt);
    if (p.doorCd > 0 || !p.alive || p.climb || p.air) return;
    for (const d of City.DOORS) {
      if (hyp(p.x - d.x, p.y - d.y) < 110) {
        const r = City.ROOMS[d.id]; p.x = r.inn.x; p.y = r.inn.y; p.doorCd = 1.6; p.send({ t: 'note', m: r.name });
        this.emit({ e: 'tp', x: p.x, y: p.y, id: p.id });
        return;
      }
    }
    for (const d of City.DOORS) {
      const r = City.ROOMS[d.id];
      if (hyp(p.x - r.exit.x, p.y - r.exit.y) < 100) { p.x = d.back.x; p.y = d.back.y; p.doorCd = 1.6; this.emit({ e: 'tp', x: p.x, y: p.y, id: p.id }); return; }
    }
  }

  tick(dt) {
    // ralenti des ennemis (esquive parfaite / ultime)
    if (this.slowT > 0) { this.slowT -= dt; this.monsterTimeScale = R.STORY.slowFactor; } else this.monsterTimeScale = 1;
    for (const q of this.players.values()) {
      if (q.talkT > 0) { q.talkT -= dt; q.invuln = Math.max(q.invuln || 0, 0.3); this.monsterTimeScale = 0; }
    }
    for (const p of this.players.values()) {
      p.mCd = Math.max(0, (p.mCd || 0) - dt);
      p.sdCd = Math.max(0, (p.sdCd || 0) - dt);
      this.doors(p, dt);
      this.secrets(p);
      this.whispers(p);
      if (p.climb) { p.input.mx = 0; p.input.my = 0; }
      if (p.pdT > 0) p.pdT -= dt;
      if (p.mBuf && p.mCd <= 0 && p.alive) this.melee(p, p.mBuf === 'h');
      if (p.ultT > 0) { p.ultT -= dt; if (p.ultT <= 0 && p.alive) this.ultimateHit(p); }
    }
    this.updatePhases(dt);
    this.updateBlasts(dt);
    super.tick(dt);
    this.updateMission(dt);
    this.sendT = (this.sendT || 0) - dt;
    if (this.sendT <= 0) { this.sendT = 1.0; for (const q of this.players.values()) { this.sendStory(q); this.trackSave(q); } }
  }

  /** Pr\u00e8s de la Porte de l'Ombre, une voix murmure (une fois par \u00e9tape de l'histoire). */
  whispers(p) {
    if (!p.alive || !p.story || hyp(p.x - City.GATE.x, p.y - City.GATE.y) > 1800) return;
    const key = (p.story.stage | 0) + ':' + (p.story.mi | 0);
    if (p.whisKey === key) return;
    p.whisKey = key;
    const w = City.whisper(p.story.stage | 0, p.story.mi | 0);
    if (w) p.send({ t: 'note', m: w });
  }

  /** Retient la position et la mission en cours pour la sauvegarde (enregistr\u00e9es par l'enregistrement automatique). */
  trackSave(p) {
    const S = p.story;
    if (!S.cls) return;
    if (p.alive && (p.h || 0) < 1) {   // jamais la position d'un toit : on reprendrait dans la maison
      const pos = { x: Math.round(p.x), y: Math.round(p.y) };
      if (!S.pos || Math.hypot(S.pos.x - pos.x, S.pos.y - pos.y) > 120) { S.pos = pos; p.dirty = true; }
    }
    const qs = this.q.state === 'active' ? { mi: S.mi | 0, state: 'active', gi: this.q.gi | 0, ...(this.side ? { sq: this.side.id } : {}) } : null;
    if (JSON.stringify(S.qs || null) !== JSON.stringify(qs)) { S.qs = qs; p.dirty = true; p.urgent = true; }
  }

  /** Donn\u00e9es en plus dans l'instantan\u00e9 : jauge d'ultime, contre-attaque, combo. */
  decorateSnap(p, snap) {
    snap.you.ult = Math.floor(p.ult || 0);
    snap.you.pd = p.pdT > 0 ? Math.round(p.pdT * 10) / 10 : 0;
    snap.you.ms = p.mStep;
    snap.you.sl = this.slowT > 0 ? 1 : 0;
    snap.you.sd = Math.round((p.sdCd || 0) * 10) / 10;
  }
}

Il.exports = { StoryWorld };

})();});var Hl=$((Bp,$l)=>{"use strict";x();y();var Dl=(Nt(),de(Ot)),Pl=8*1024*1024,Bl=2e3,Ul=256*1024*1024,Lf=60*1e3,zt=new Map,hr=new Map,ns=0,ql=/^[0-9a-f]{16}$/;function jl(r){return Dl.createHash("sha256").update(r).digest("hex").slice(0,16)}function Fl(r){return!(r.length<Bl||r.length>Pl||r.readUInt32LE(0)!==1179937895||r.readUInt32LE(4)!==2||r.readUInt32LE(8)!==r.length)}function Of(r,e){let t=Number(e.n),s=String(e.h||"");if(!Number.isInteger(t)||t<Bl||t>Pl||!ql.test(s))return{err:"Fichier invalide (8 Mo maximum)."};let n=Date.now();if(r.smLast&&n-r.smLast<5e3)return{err:"Trop de demandes, r\xE9essaie dans quelques secondes."};r.smLast=n;let i=zt.get(s);if(i)return i.last=n,r.smHash=s,r.dirty=!0,{ok:!0};if(ns+t>Ul)return{err:"Le serveur a trop de mod\xE8les en m\xE9moire pour le moment."};let a=Dl.randomBytes(12).toString("hex");return hr.set(a,{pid:r.id,h:s,n:t,exp:n+Lf}),{ticket:a}}function Nf(r,e,t,s){let n=hr.get(t),i=(c,u)=>{e.writeHead(c,{"Content-Type":"text/plain; charset=utf-8"}),e.end(u)};if(!n||n.exp<Date.now())return i(403,"Ticket invalide");hr.delete(t);let a=[],o=0,l=!1;r.on("data",c=>{if(!l){if(o+=c.length,o>n.n){l=!0,i(413,"Trop gros"),r.destroy();return}a.push(c)}}),r.on("end",()=>{if(l)return;let c=A.concat(a);if(c.length!==n.n||!Fl(c)||jl(c)!==n.h)return i(400,"Fichier refus\xE9");if(!zt.has(n.h)){if(ns+c.length>Ul)return i(507,"Serveur plein");zt.set(n.h,{buf:c,last:Date.now()}),ns+=c.length}let u=s(n.pid);u&&(u.smHash=n.h,u.dirty=!0,u.meDirty=!0),e.writeHead(200,{"Content-Type":"text/plain; charset=utf-8"}),e.end("ok")}),r.on("error",()=>{})}function If(r,e){let t=ql.test(e)?zt.get(e):null;if(!t)return r.writeHead(404,{"Content-Type":"text/plain; charset=utf-8"}),r.end("Introuvable");t.last=Date.now(),r.writeHead(200,{"Content-Type":"model/gltf-binary","Content-Length":t.buf.length,"Cache-Control":"public, max-age=31536000, immutable","X-Content-Type-Options":"nosniff"}),r.end(t.buf)}function Cf(r){let e=Date.now();for(let[t,s]of zt){if(r.has(t)){s.last=e;continue}e-s.last>1800*1e3&&(ns-=s.buf.length,zt.delete(t))}for(let[t,s]of hr)s.exp<e&&hr.delete(t)}$l.exports={request:Of,receive:Nf,serve:If,prune:Cf,hashOf:jl,looksLikeGlb:Fl}});x();y();var[Kl,Df]=w.versions.node.split(".").map(Number);(Kl<22||Kl===22&&Df<13)&&(console.error(`
\u274C Eternal Arena a besoin de Node.js 22.13 ou plus r\xE9cent (vous avez ${w.versions.node}).`),console.error(`   T\xE9l\xE9chargez la version "LTS" sur https://nodejs.org puis relancez.
`),w.exit(1));var Pf=(Ai(),de(Si)),Bf=(Xt(),de(Vt)),xt=kt(),Xn=(Nt(),de(Ot)),Uf=(oa(),de(aa)),{WebSocketServer:qf}=(wa(),de(ba)),Jn=Na(),ne=we(),v=Me(),Q=Je(),{Player:jf}=Co(),{World:zl,MONSTER_KEYS:Ff}=An(),Yl=fl(),Gl=ar(),Wl=Vs(),jp=Qe(),$f=gl(),Vl=bn(),Xl=Mn(),ls=wl(),Hf=Uf.promisify(Xn.scrypt),X={pve:new zl("pve"),pvp:new zl("pvp")},{StoryWorld:Jl}=Cl(),Ge=new Map,Qn=new Map,Fp=X.pve,Kf=Object.values(X),cs={[Symbol.iterator]:function*(){yield*Kf,yield*new Set(Ge.values())}},is=Hl(),ei={players:{get:r=>X.pve.players.get(r)||X.pvp.players.get(r)||Ge.get(r)&&Ge.get(r).players.get(r),get size(){return X.pve.players.size+X.pvp.players.size+Ge.size}},system(r){for(let e of cs)e.system(r)}},sc=r=>X.pve.players.get(r)||X.pvp.players.get(r)||Ge.get(r)&&Ge.get(r).players.get(r)||null,Zn=()=>({t:"lobby",pve:X.pve.players.size,pvp:X.pvp.players.size,story:Ge.size,max:ne.MAX_PLAYERS});function as(r){let e=r.world;e.removePlayer(r),e.mode==="story"?(Ge.delete(r.id),e.multi&&!e.players.size&&Qn.delete(e.code)):e.system(`${r.name} a quitt\xE9 l'ar\xE8ne.`)}var $p=xt.join("/server","..","public"),zf=xt.join("/server","..","site"),Yf={arena:ne.ARENA_RADIUS,safe:ne.SAFE_RADIUS,view:ne.VIEW_RADIUS,tick:ne.TICK_RATE,rarities:v.RARITIES.map(({key:r,name:e,color:t,mult:s})=>({key:r,name:e,color:t,mult:s})),slots:v.EQUIP_SLOTS,slotLabels:v.SLOT_LABELS,itemTypes:Object.fromEntries(Object.entries(v.ITEM_TYPES).filter(([r])=>r!=="sword").map(([r,e])=>[r,{slot:e.slot,name:e.name}])),weaponIds:v.WEAPON_IDS,weapons:v.WEAPONS,skillDefs:v.SKILL_DEFS,slotUnlock:v.SLOT_UNLOCK,maxRank:v.MAX_SKILL_RANK,skillTiers:v.SKILL_TIERS,tierNames:v.TIER_NAMES,weaponAffinity:v.WEAPON_AFFINITY,weaponUnlock:v.WEAPON_UNLOCK,skinUnlock:v.SKIN_UNLOCK,customUnlock:v.CUSTOM_MODEL_UNLOCK,elementUnlock:v.ELEMENT_UNLOCK,elementUnlocks:v.ELEMENT_UNLOCKS,abilityUnlock:v.ABILITY_UNLOCK,consumableUnlock:v.CONSUMABLE_UNLOCK,treeTierLevel:v.TREE_TIER_LEVEL,consumables:Object.fromEntries(v.CONSUMABLE_IDS.map(r=>[r,{name:v.CONSUMABLES[r].name}])),classes:v.CLASS_IDS.map(r=>{let e=v.CLASSES[r];return{id:r,name:e.name,role:e.role,color:e.color,desc:e.desc,mods:e.mods,weapons:e.weapons,kit:e.kit,skillMods:e.skillMods,passive:e.passive,starter:e.starter}}),monsters:Ff.map(r=>({k:r,name:v.MONSTERS[r].name,tier:v.MONSTERS[r].tier,r:v.MONSTERS[r].r,base:v.MONSTERS[r].base||r})),maxUp:v.MAX_UPGRADE,dodge:v.DODGE,potion:v.POTION,parry:v.PARRY,combo:v.COMBO,charge:v.CHARGE,speed:v.PLAYER_SPEED,pr:v.PLAYER_RADIUS,specials:Object.fromEntries(Object.entries(v.SPECIALS).map(([r,e])=>[r,{name:e.name,desc:e.desc("{v}")}])),weaponMods:Object.fromEntries(v.WEAPON_MOD_IDS.map(r=>[r,v.WEAPON_MODS[r]])),weaponModMax:v.WEAPON_MOD_MAX,elements:Object.fromEntries(v.ELEMENT_IDS.map(r=>[r,{...v.ELEMENTS[r],lines:Array.from({length:v.ELEMENT_MAX_RANK},(e,t)=>v.elementLines(r,t+1))}])),elementMax:v.ELEMENT_MAX_RANK,elementMilestones:v.ELEMENT_MILESTONES,statDefs:v.STAT_DEFS,statIds:v.STAT_IDS,statMax:v.STAT_MAX,statPerLevel:v.STAT_PER_LEVEL,tree:{branches:v.TREE_BRANCHES,gates:v.TREE_GATES,nodes:v.TREE},itemTypeIds:v.ITEM_TYPE_IDS,newbie:ne.NEWBIE_LEVEL,pvpMult:ne.PVP_DAMAGE_MULT},Gf={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp",".svg":"image/svg+xml",".ico":"image/x-icon",".json":"application/json",".zip":"application/zip",".exe":"application/octet-stream",".pck":"application/octet-stream",".txt":"text/plain; charset=utf-8"},us=Pf.createServer((r,e)=>{try{let t=new URL(r.url,"http://localhost");if(t.pathname==="/health")return e.writeHead(200,{"Content-Type":"application/json"}),e.end(JSON.stringify({ok:!0,players:ei.players.size,pve:X.pve.players.size,pvp:X.pvp.players.size,monsters:X.pve.monsters.size}));if(t.pathname.startsWith("/skinmodel/")){let a=t.pathname.slice(11);return r.method==="POST"?is.receive(r,e,a,sc):is.serve(e,a)}let s=decodeURIComponent(t.pathname),n=zf;if(s==="/")s="/index.html";else if(s==="/web"||s==="/web/")return e.writeHead(302,{Location:"/"}),e.end();let i=xt.normalize(xt.join(n,s));if(!i.startsWith(n+xt.sep))return e.writeHead(403),e.end("Interdit");Bf.readFile(i,(a,o)=>{if(a)return e.writeHead(404,{"Content-Type":"text/plain; charset=utf-8"}),e.end("Page introuvable");e.writeHead(200,{"Content-Type":Gf[xt.extname(i)]||"application/octet-stream","Cache-Control":"no-cache",...i.endsWith(".zip")||i.endsWith(".exe")||i.endsWith(".gz")?{"Content-Disposition":'attachment; filename="'+xt.basename(i)+'"'}:{},"X-Content-Type-Options":"nosniff","Content-Security-Policy":"default-src 'self'; connect-src 'self' ws: wss:; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'"}),e.end(o)})}catch{e.writeHead(400),e.end("Requ\xEAte invalide")}}),fr=new qf({server:us,maxPayload:ne.MAX_PAYLOAD}),Wf=new Map,Vf=new Map,Xf=Number(w.env.EA_AUTH_LIMIT||12),Jf=Number(w.env.EA_REG_LIMIT||8);function Ql(r,e,t,s){let n=Date.now(),i=r.get(e);return(!i||i.reset<n)&&(i={n:0,reset:n+s},r.set(e,i)),i.n++,i.n>t}function se(r,e){if(r.readyState!==1)return;let t=e.t==="s"?3e5:3e6;r.bufferedAmount>t||r.send(JSON.stringify(e))}var Qf=/^[A-Za-z0-9_-]{3,16}$/;async function Zl(r,e){return(await Hf(r,A.from(e,"hex"),64)).toString("hex")}async function Zf(r,e){let t=r.ip;if(Ql(Wf,t,Xf,6e4))return{error:"Trop de tentatives, r\xE9essayez dans une minute."};if(e.t==="resume"){let o=Q.accountFromToken(e.token);return o?{id:o,token:e.token}:{error:"Session expir\xE9e, reconnectez-vous.",clearToken:!0}}let s=typeof e.u=="string"?e.u.trim():"",n=typeof e.p=="string"?e.p:"";if(!Qf.test(s))return{error:"Nom : 3 \xE0 16 caract\xE8res (lettres, chiffres, - et _)."};if(n.length<6||n.length>64)return{error:"Mot de passe : 6 \xE0 64 caract\xE8res."};if(e.t==="register"){if(Ql(Vf,t,Jf,36e5))return{error:"Trop de cr\xE9ations de compte depuis cette adresse."};if(Q.getAccountByName(s))return{error:"Ce nom est d\xE9j\xE0 pris."};let o=Xn.randomBytes(16).toString("hex"),l=await Zl(n,o),c=typeof e.c=="string"&&Object.hasOwn(v.CLASSES,e.c)?e.c:v.DEFAULT_CLASS,u;try{u=Q.createAccount(s,l,o,c)}catch{return{error:"Ce nom est d\xE9j\xE0 pris."}}return{id:u,token:Q.createSession(u)}}let i=Q.getAccountByName(s),a=await Zl(n,i?i.salt:"00".repeat(16));return!i||!Xn.timingSafeEqual(A.from(a,"hex"),A.from(i.pass_hash,"hex"))?{error:"Nom ou mot de passe incorrect."}:{id:i.id,token:Q.createSession(i.id)}}function ec(r,e,t,s,n=""){let i=X[s]||X.pve;if(s==="story"&&(i=null),i&&i.players.size>=ne.MAX_PLAYERS&&!i.players.has(e)){se(r.ws,{t:"authfail",m:"Le serveur est plein, r\xE9essayez plus tard."});return}let a=sc(e);a&&(se(a.ws,{t:"kicked",m:"Connexion ouverte depuis un autre endroit."}),as(a),a.ws.close(4001,"autre connexion"));let o=Q.banInfo(e);if(o&&o.banned){se(r.ws,{t:"authfail",m:"Ce compte est banni"+(o.ban_reason?" : "+o.ban_reason:".")});return}let l=Q.loadPlayerRow(e);if(!l){se(r.ws,{t:"authfail",m:"Compte introuvable."});return}let c=null;try{if(c=new jf(l,u=>se(r.ws,u)),c.migrateWeapons(),c.ws=r.ws,r.player=c,Q.touchLogin(e),s==="story"){let u=n.length>=3?Qn.get(n):null;if(n.length>=3&&u){if(u.players.size>=4)throw new Error("Cette salle est pleine (4 joueurs maximum).");let d=u.takenClasses(c);if(c.story.cls&&d.includes(c.story.cls)){let f=!1;for(let h=0;h<3&&!f;h++){let m=h===c.slotCur?null:c.slots[h];h!==c.slotCur&&(!m||!m.cls||!d.includes(m.cls))&&(c.slots[c.slotCur]=c.story,c.slotCur=h,c.loadStory(m||{}),c.slots[h]=c.story,f=!0,c.legacyNote=`Ta classe \xE9tait d\xE9j\xE0 prise dans la salle : sauvegarde ${h+1} utilis\xE9e \xE0 la place.`)}if(!f)throw new Error("Toutes tes sauvegardes ont une classe d\xE9j\xE0 prise dans cette salle. Supprime-en une ou change de salle.")}i=u}else n.length>=3?(i=new Jl(c,{multi:!0,code:n}),Qn.set(n,i)):i=new Jl(c);Ge.set(e,i)}i.addPlayer(c),se(r.ws,{t:"hello",token:t,cfg:Yf,me:c.me(),items:c.clientItems(),cap:ne.INVENTORY_SIZE,mail:Q.takeMail(e),nextReward:ls.nextRewardAt(),keys:c.keybinds,mode:i.mode,arena:i.R,obs:i.obs.map(u=>[u.x,u.y,u.r,u.h,u.k]),city:i.mode==="story"?zn().CITY:void 0}),c.legacyNote&&(se(r.ws,{t:"note",m:c.legacyNote}),c.legacyNote=""),i.mode!=="story"&&i.system(`${c.name} a rejoint l'ar\xE8ne.`)}catch(u){if(console.error(`ERREUR pendant l'entr\xE9e dans le monde du compte n\xB0${e} :`,u),c&&i&&i.players.get(e)===c)try{as(c)}catch{}r.player=null,se(r.ws,{t:"authfail",m:`Erreur du serveur pendant la connexion (${u&&u.message?u.message:u}). Regardez la fen\xEAtre noire du serveur.`})}}var tc=new Map;function em(r){let e=tc.get(r);if(e&&Date.now()-e.at<5e3)return e.rows;let t=r==="monsters"?Q.monsterBoard(20):Q.leaderboard(r,20);return tc.set(r,{at:Date.now(),rows:t}),t}function tm(r,e){let t=r.player,s=t.world;if(typeof e.t=="string"&&e.t.startsWith("admin_"))return $f.handle(t,e,()=>[...X.pve.players.values(),...X.pvp.players.values()]);if(s.mode==="story"&&["element","elup","equip","unequip","equipbest","sell","sellall","salvage","upgrade","reforge","wmod","wpick","learn","stat","respec","class","quote","shop","buy","buystock","shopreroll","buyback","trade_req","trade_accept","trade_decline","trade_add","trade_remove","trade_gold","trade_ok","trade_cancel","charge","claimq"].includes(e.t))return;switch(e.t){case"mel":return s.mode!=="story"?void 0:(Number.isFinite(e.a)&&(t.aim=e.a),Number.isFinite(e.tg)&&e.tg>0&&e.tk==="m"&&(t.tgId=e.tg,t.tgKind="m",t.tgAt=Date.now()),s.melee(t,e.h===1));case"ult":return s.mode==="story"?s.ultimate(t):void 0;case"sitem":return s.mode==="story"?s.marketBuy(t,String(e.id)):void 0;case"sdiff":return s.mode==="story"?s.setDifficulty(t,e.d|0):void 0;case"sfast":return s.mode==="story"?s.fastTravel(t,e.i|0):void 0;case"smk":return s.mode==="story"?s.cycleMount(t):void 0;case"smount":return s.mode==="story"?s.toggleMount(t):void 0;case"sbuy":return s.mode==="story"?s.shopBuy(t,e.k):void 0;case"gtest":w.env.EA_TEST&&s.mode==="story"&&(t.story.gold=1e3,s.sendStory(t));return;case"stest":w.env.EA_TEST&&s.mode==="story"&&(t.story.stage=e.stage|0||1,t.story.mi=e.mi|0,t.story.lvl=e.lvl|0||1,s.sendStory(t,!0));return;case"mtest":if(w.env.EA_TEST&&s.mode==="story"&&Me().MONSTERS[e.k]){let n=s.spawnMonster(e.k,e.lvl|0||5,t.x+150,t.y);n.target=t,n.phase=0}return;case"htest":w.env.EA_TEST&&s.mode==="story"&&t.alive&&(t.hp=t.maxHp,t.dirty=!0,t.meDirty=!0);return;case"motest":w.env.EA_TEST&&s.mode==="story"&&(t.story.mount=1,t.story.mo=["wolf","golem"],t.story.mk=e.k||"kitsune",t.riding&&(t.rideKind=t.story.mk,t.dirty=!0));return;case"ctest":w.env.EA_TEST&&s.mode==="story"&&(s.pendingChoice={gm:150,mxp:60,title:"Test"},s.offerChoice(t));return;case"sdash":return s.mode==="story"?s.shadowStep(t):void 0;case"ktest":if(w.env.EA_TEST&&s.mode==="story")for(let n of[...s.monsters.values()])n.dead||s.killMonster(n,t);return;case"tptest":w.env.EA_TEST&&s.mode==="story"&&Number.isFinite(e.x)&&Number.isFinite(e.y)&&(t.x=e.x,t.y=e.y);return;case"stree":return s.mode==="story"&&typeof e.id=="string"?s.buyTree(t,e.id.slice(0,16),e.n):void 0;case"strespec":return s.mode==="story"?s.respecTree(t):void 0;case"ssave":try{t.save()}catch(n){console.error(n)}return;case"sslot":return s.mode==="story"?s.switchSlot(t,e.i|0):void 0;case"sreset":return s.mode==="story"?s.resetStory(t):void 0;case"sresetc":if(s.mode==="story"&&typeof e.k=="string"){s.resetStory(t);s.chooseClass(t,e.k.slice(0,12))}return;case"sprops":return s.mode==="story"?s.addProps(e.o,e.f===1):void 0;case"sroofs":return s.mode==="story"?s.addRoofs(e.o,e.f===1):void 0;case"dlgend":t&&(t.talkT=0,s.mode==="story"&&s.offerChoice&&s.offerChoice(t));return;case"schoice":return s.mode==="story"?s.takeChoice(t,e.k|0):void 0;case"talk":return s.mode==="story"&&typeof e.n=="string"?s.talk(t,e.n.slice(0,20)):void 0;case"scls":return s.mode==="story"&&typeof e.k=="string"?s.chooseClass(t,e.k.slice(0,12)):void 0;case"leave":return as(t),r.player=null,r.pending={id:t.id,token:r.token},se(r.ws,{...Zn(),sy:{lvl:t.story.lvl,stage:t.story.stage,wpn:t.story.wpn}});case"in":return s.setInput(t,e);case"sk":{let n=Math.floor(Number(e.i));n>=0&&n<v.SLOT_UNLOCK.length&&s.castSkill(t,n,e.d);return}case"dodge":return s.dodge(t);case"parry":return s.parry(t);case"charge":return e.c===!0?s.cancelCharge(t):s.charge(t,e.on===!0);case"reload":return s.startReload(t);case"pot":return s.usePotion(t);case"cons":return s.useConsumable(t,e.id);case"chat":{if(typeof e.m!="string")return;let n=e.m.replace(/[\u0000-\u001f\u007f<>]/g,"").trim().slice(0,120),i=Date.now();return!n||i-t.lastChat<1e3?void 0:(t.lastChat=i,s.broadcast({t:"chat",n:t.name,m:n}))}case"lb":{let n=["level","power","pvp","monsters"].includes(e.k)?e.k:"level";return t.send({t:"lb",k:n,rows:em(n),me:{rank:Q.rankOf(n,t.id),id:t.id},next:ls.nextRewardAt()})}case"skin":{let n=Number(e.s);if(!Number.isInteger(n)||n<0||n>v.SKIN_COUNT)return;if(t.level<(v.SKIN_UNLOCK[n]||1))return t.send({t:"note",m:`Cette apparence se d\xE9bloque au niveau ${v.SKIN_UNLOCK[n]}.`});t.skin=n,t.dirty=!0,t.meDirty=!0;return}case"smreq":{if(t.level<v.CUSTOM_MODEL_UNLOCK)return se(r.ws,{t:"smerr",m:`Le mod\xE8le 3D personnalis\xE9 se d\xE9bloque au niveau ${v.CUSTOM_MODEL_UNLOCK}.`});let n=is.request(t,e);return n.err?se(r.ws,{t:"smerr",m:n.err}):n.ticket?se(r.ws,{t:"smticket",k:n.ticket}):(t.meDirty=!0,se(r.ws,{t:"smok"}))}case"smclear":{t.smHash="",t.dirty=!0,t.meDirty=!0;return}case"skc":{let n=Number(e.c);if(!Number.isInteger(n)||n<0||n>v.SKIN_COLOR_COUNT)return;t.skinColor=n,t.dirty=!0,t.meDirty=!0;return}default:return Xl.ACTIONS.has(e.t)?Xl.handle(t,e,()=>[...X.pve.players.values(),...X.pvp.players.values()]):Vl.ACTIONS.has(e.t)?Vl.handle(t,e,()=>[...X.pve.players.values(),...X.pvp.players.values()]):Wl.ACTIONS.has(e.t)?Wl.handle(t,e):Gl.ACTIONS.has(e.t)?Gl.handle(t,e,s):Yl.ACTIONS.has(e.t)?Yl.handle(t,e):void 0}}fr.on("connection",(r,e)=>{let t=ne.TRUST_PROXY&&e.headers["x-forwarded-for"],s=(t?String(t).split(",")[0].trim():e.socket.remoteAddress)||"inconnu",n={ws:r,ip:s,player:null,busy:!1,tokens:150,last:Date.now(),dropped:0};r.isAlive=!0,r.on("pong",()=>{r.isAlive=!0}),r.on("error",()=>{}),r.on("message",async(i,a)=>{if(a)return;let o=Date.now();if(n.tokens=Math.min(150,n.tokens+(o-n.last)/1e3*100),n.last=o,n.tokens<1){++n.dropped>500&&r.terminate();return}n.tokens--;let l;try{l=JSON.parse(i.toString())}catch{return}if(!(!l||typeof l!="object"||typeof l.t!="string"))try{if(n.player){if(n.player.world.players.get(n.player.id)!==n.player)return;tm(n,l);return}if(l.t==="join"&&n.pending){let{id:c,token:u}=n.pending,d=l.mode==="pvp"?"pvp":l.mode==="story"?"story":"pve";n.pending=null,ec(n,c,u,d,typeof l.room=="string"?l.room.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8):"");return}if(l.t==="lobby")return se(r,Zn());if(l.t!=="login"&&l.t!=="register"&&l.t!=="resume"||n.busy)return;n.busy=!0;try{let c=await Zf(n,l);if(c.error)return se(r,{t:"authfail",m:c.error,clear:!!c.clearToken});if(r.readyState!==1)return;if(l.lobby===!0){n.pending={id:c.id,token:c.token},n.token=c.token;let u={};try{let d=Q.loadPlayerRow(c.id),f=d&&d.row.story;f&&(u={lvl:f.lvl||1,stage:f.stage||1,wpn:f.wpn||"sword"})}catch{}se(r,{...Zn(),token:c.token,sy:u});return}ec(n,c.id,c.token,"pve")}finally{n.busy=!1}}catch(c){console.error("Erreur de traitement du message",l.t,c),!n.player&&(l.t==="login"||l.t==="register"||l.t==="resume")&&se(r,{t:"authfail",m:`Erreur du serveur pendant la connexion (${c&&c.message?c.message:c}). Regardez la fen\xEAtre noire du serveur.`})}}),r.on("close",()=>{let i=n.player;os||i&&i.world.players.get(i.id)===i&&as(i)})});var rm=S(()=>{for(let r of fr.clients){if(r.isAlive===!1){r.terminate();continue}r.isAlive=!1;try{r.ping()}catch{}}},2e4);S(()=>{let r=new Set;for(let e of cs)for(let t of e.players.values())t.smHash&&r.add(t.smHash);is.prune(r)},6e4);var sm=1e3/ne.TICK_RATE,rc=w.hrtime.bigint(),nm=S(()=>{let r=w.hrtime.bigint(),e=Math.min(.1,Number(r-rc)/1e9);rc=r;for(let t of cs)try{t.tick(e)}catch(s){console.error("Erreur dans la boucle de jeu",s)}},sm),im=S(()=>{try{Q.purgeSessions(),ls.check(ei)}catch(r){console.error("Erreur de maintenance",r)}try{Q.backupIfDue()}catch(r){console.error("Erreur de copie de s\xE9curit\xE9",r)}},3e4);ls.check(ei);try{let r=Q.backupIfDue();r&&console.log("Copie de s\xE9curit\xE9 cr\xE9\xE9e :",r)}catch(r){console.error("Copie de s\xE9curit\xE9 impossible",r)}function nc(r){throw r&&r.code==="EADDRINUSE"&&(console.error(`
  ATTENTION : le port ${ne.PORT} est d\xE9j\xE0 utilis\xE9.
  Le jeu tourne probablement d\xE9j\xE0 dans une AUTRE fen\xEAtre noire (ancienne version).
  Fermez cette autre fen\xEAtre (ou faites Ctrl + C dedans), puis relancez start-game.bat.
`),w.exit(1)),r}us.on("error",nc);fr.on("error",nc);us.listen(ne.PORT,ne.HOST,()=>{console.log(`
\u2694  ETERNAL ARENA - serveur d\xE9marr\xE9`),console.log(`   Jouer sur cet ordinateur :  http://localhost:${ne.PORT}`),console.log(`   Base de donn\xE9es          :  ${ne.DB_PATH}`),console.log(`   Arr\xEAter le serveur       :  Ctrl + C
`)});try{let r=Jn.settings();if(r){console.log(`   Sauvegarde dans le nuage :  active (toutes les ${r.minutes} min)`);let e=!1;S(async()=>{if(!(e||os)){e=!0;try{let t=await Jn.pushSnapshot(Q.db);t.sent&&console.log(`Sauvegarde envoy\xE9e dans le nuage (${(t.sent/1024).toFixed(0)} Ko).`)}catch(t){console.error("Envoi dans le nuage impossible (nouvel essai plus tard) :",t.message)}finally{e=!1}}},r.minutes*60*1e3).unref()}}catch(r){console.error(r.message)}var os=!1;function Yt(){if(os)return;os=!0,console.log(`
Arr\xEAt du serveur, sauvegarde des joueurs...`),L(nm),L(rm),L(im);for(let e of cs)try{e.saveAll()}catch(t){console.error(t)}for(let e of fr.clients)e.close(1001,"arr\xEAt du serveur");let r=Promise.resolve();try{r=Jn.pushSnapshot(Q.db).then(e=>{e.sent&&console.log("Sauvegarde finale envoy\xE9e dans le nuage.")}).catch(e=>console.error("Envoi final dans le nuage impossible :",e.message))}catch(e){console.error("Copie finale impossible :",e.message)}Q.close(),us.close(),Promise.race([r,new Promise(e=>_(e,12e3))]).then(()=>w.exit(0))}if(w.env.EA_SOLO){let r=!1,e=0,t=0;S(()=>{if(fr.clients.size>0){r=!0,e=0;return}r?++e>=30&&Yt():++t>=150&&Yt()},2e3)}w.on("SIGINT",Yt);w.on("SIGTERM",Yt);w.on("SIGHUP",Yt);w.on("SIGBREAK",Yt);w.on("uncaughtException",r=>{console.error("Erreur non g\xE9r\xE9e :",r)});w.on("unhandledRejection",r=>{console.error("Promesse rejet\xE9e :",r)});})();
/*! Bundled license information:

ieee754/index.js:
  (*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> *)

buffer/index.js:
  (*!
   * The buffer module from node.js, for the browser.
   *
   * @author   Feross Aboukhadijeh <https://feross.org>
   * @license  MIT
   *)
*/
