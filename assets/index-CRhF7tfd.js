(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
* @vue/shared v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function lu(n){const t=Object.create(null);for(const e of n.split(","))t[e]=1;return e=>e in t}const De={},Es=[],hi=()=>{},uf=()=>!1,Ha=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),Va=n=>n.startsWith("onUpdate:"),Ye=Object.assign,cu=(n,t)=>{const e=n.indexOf(t);e>-1&&n.splice(e,1)},zm=Object.prototype.hasOwnProperty,pe=(n,t)=>zm.call(n,t),$t=Array.isArray,Zi=n=>Er(n)==="[object Map]",Ds=n=>Er(n)==="[object Set]",Ku=n=>Er(n)==="[object Date]",ee=n=>typeof n=="function",ke=n=>typeof n=="string",di=n=>typeof n=="symbol",we=n=>n!==null&&typeof n=="object",hf=n=>(we(n)||ee(n))&&ee(n.then)&&ee(n.catch),df=Object.prototype.toString,Er=n=>df.call(n),Hm=n=>Er(n).slice(8,-1),ff=n=>Er(n)==="[object Object]",uu=n=>ke(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,Kr=lu(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Vm=1e4,Ga=n=>{let t=Object.create(null),e=0;return(i=>{const s=t[i];return s!==void 0?s:(++e>Vm&&(t=Object.create(null),e=1),t[i]=n(i))})},Gm=/-\w/g,Qn=Ga(n=>n.replace(Gm,t=>t.slice(1).toUpperCase())),Wm=/\B([A-Z])/g,Fs=Ga(n=>n.replace(Wm,"-$1").toLowerCase()),pf=Ga(n=>n.charAt(0).toUpperCase()+n.slice(1)),ll=Ga(n=>n?`on${pf(n)}`:""),li=(n,t)=>!Object.is(n,t),da=(n,...t)=>{for(let e=0;e<n.length;e++)n[e](...t)},mf=(n,t,e,i=!1)=>{Object.defineProperty(n,t,{configurable:!0,enumerable:!1,writable:i,value:e})},hu=n=>{const t=parseFloat(n);return isNaN(t)?n:t},$m=n=>{const t=ke(n)?Number(n):NaN;return isNaN(t)?n:t};let Zu;const Wa=()=>Zu||(Zu=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Rn(n){if($t(n)){const t={};for(let e=0;e<n.length;e++){const i=n[e],s=ke(i)?jm(i):Rn(i);if(s)for(const r in s)t[r]=s[r]}return t}else if(ke(n)||we(n))return n}const Xm=/;(?![^(]*\))/g,Ym=/:([^]+)/,qm=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function jm(n){const t={};return n.replace(qm,e=>e.startsWith("/*")?"":e).split(Xm).forEach(e=>{if(e){const i=e.split(Ym);i.length>1&&(t[i[0].trim()]=i[1].trim())}}),t}function Yt(n){let t="";if(ke(n))t=n;else if($t(n))for(let e=0;e<n.length;e++){const i=Yt(n[e]);i&&(t+=i+" ")}else if(we(n))for(const e in n)n[e]&&(t+=e+" ");return t.trim()}const Km="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",Zm=lu(Km);function gf(n){return!!n||n===""}function Jm(n,t,e){if(n.length!==t.length)return!1;let i=!0;for(let s=0;i&&s<n.length;s++)i=ts(n[s],t[s],e);return i}function Ju(n,t,e){if(n.size!==t.size)return!1;const i=Array.from(t),s=new Uint8Array(i.length);for(const r of n){let o=-1;for(let a=0;a<i.length;a++)if(!s[a]&&ts(r,i[a],e)){o=a;break}if(o<0)return!1;s[o]=1}return!0}function Qm(n,t,e){let i=Zi(n),s=Zi(t);if(i||s||(i=Ds(n),s=Ds(t),i||s))return i&&s?Ju(n,t,e):!1;const r=Object.keys(n).length,o=Object.keys(t).length;if(r!==o)return!1;for(const a in n){const l=pe(n,a),u=pe(t,a);if(l&&!u||!l&&u||!ts(n[a],t[a],e))return!1}return th(n)===th(t)}function Qu(n,t,e,i){e||(e=[new Map,new Map]);const[s,r]=e;if(s.has(n)||r.has(t))return s.get(n)===t&&r.get(t)===n;s.set(n,t),r.set(t,n);const o=i(n,t,e);return s.delete(n),r.delete(t),o}function ts(n,t,e){if(n===t)return!0;let i=Ku(n),s=Ku(t);return i||s?i&&s?n.getTime()===t.getTime():!1:(i=di(n),s=di(t),i||s?n===t:(i=$t(n),s=$t(t),i||s?i&&s?Qu(n,t,e,Jm):!1:(i=we(n),s=we(t),i||s?!i||!s?!1:Qu(n,t,e,Qm):String(n)===String(t))))}function t0(n,t){return n.findIndex(e=>ts(e,t))}function th(n){return Object.getPrototypeOf(n)===null&&n[Symbol.toPrimitive]==null&&typeof n.toString!="function"&&typeof n.valueOf!="function"?Er(n):String(n)}const _f=n=>!!(n&&n.__v_isRef===!0),ct=n=>ke(n)?n:n==null?"":$t(n)||we(n)&&(n.toString===df||!ee(n.toString))?_f(n)?ct(n.value):JSON.stringify(n,vf,2):String(n),vf=(n,t)=>_f(t)?vf(n,t.value):Zi(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[i,s],r)=>(e[cl(i,r)+" =>"]=s,e),{})}:Ds(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>cl(e))}:di(t)?cl(t):we(t)&&!$t(t)&&!ff(t)?String(t):t,cl=(n,t="")=>{var e;return di(n)?`Symbol(${(e=n.description)!=null?e:t})`:n};/**
* @vue/reactivity v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let We;class xf{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&We&&(We.active?(this.parent=We,this.index=(We.scopes||(We.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,e;if(this.scopes){const i=this.scopes.slice();for(t=0,e=i.length;t<e;t++)i[t].pause()}for(t=0,e=this.effects.length;t<e;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,e;if(this.scopes){const s=this.scopes.slice();for(t=0,e=s.length;t<e;t++)s[t].resume()}const i=this.effects.slice();for(t=0,e=i.length;t<e;t++)i[t].resume()}}run(t){if(this._active){const e=We;try{return We=this,t()}finally{We=e}}}on(){++this._on===1&&(this.prevScope=We,We=this)}off(){if(this._on>0&&--this._on===0){if(We===this)We=this.prevScope;else{let t=We;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let e,i;for(e=0,i=this.effects.length;e<i;e++)this.effects[e].stop();for(this.effects.length=0,e=0,i=this.cleanups.length;e<i;e++)this.cleanups[e]();if(this.cleanups.length=0,this.scopes){const s=this.scopes.slice();for(e=0,i=s.length;e<i;e++)s[e].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function yf(){return We}function e0(n,t=!1){We&&(We.active?We.cleanups.push(n):n())}let Ne;const ul=new WeakSet;class Mf{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,We&&(We.active?We.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,ul.has(this)&&(ul.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||wf(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,eh(this),bf(this);const t=Ne,e=ti;Ne=this,ti=!0;try{return this.fn()}finally{Ef(this),Ne=t,ti=e,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)pu(t);this.deps=this.depsTail=void 0,eh(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?ul.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){ic(this)&&this.run()}get dirty(){return ic(this)}}let Sf=0,Zr,Jr;function wf(n,t=!1){if(n.flags|=8,t){n.next=Jr,Jr=n;return}n.next=Zr,Zr=n}function du(){Sf++}function fu(){if(--Sf>0)return;if(Jr){let t=Jr;for(Jr=void 0;t;){const e=t.next;t.next=void 0,t.flags&=-9,t=e}}let n;for(;Zr;){let t=Zr;for(Zr=void 0;t;){const e=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(i){n||(n=i)}t=e}}if(n)throw n}function bf(n){for(let t=n.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Ef(n){let t,e=n.depsTail,i=e;for(;i;){const s=i.prevDep;i.version===-1?(i===e&&(e=s),pu(i),n0(i)):t=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=s}n.deps=t,n.depsTail=e}function ic(n){for(let t=n.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Tf(t.dep.computed)||t.dep.version!==t.version))return!0;return!!n._dirty}function Tf(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===co)||(n.globalVersion=co,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!ic(n))))return;n.flags|=2;const t=n.dep,e=Ne,i=ti;Ne=n,ti=!0;try{bf(n);const s=n.fn(n._value);(t.version===0||li(s,n._value))&&(n.flags|=128,n._value=s,t.version++)}catch(s){throw t.version++,s}finally{Ne=e,ti=i,Ef(n),n.flags&=-3}}function pu(n,t=!1){const{dep:e,prevSub:i,nextSub:s}=n;if(i&&(i.nextSub=s,n.prevSub=void 0),s&&(s.prevSub=i,n.nextSub=void 0),e.subs===n&&(e.subs=i,!i&&e.computed)){e.computed.flags&=-5;for(let r=e.computed.deps;r;r=r.nextDep)pu(r,!0)}!t&&!--e.sc&&e.map&&e.map.delete(e.key)}function n0(n){const{prevDep:t,nextDep:e}=n;t&&(t.nextDep=e,n.prevDep=void 0),e&&(e.prevDep=t,n.nextDep=void 0)}let ti=!0;const Af=[];function fi(){Af.push(ti),ti=!1}function pi(){const n=Af.pop();ti=n===void 0?!0:n}function eh(n){const{cleanup:t}=n;if(n.cleanup=void 0,t){const e=Ne;Ne=void 0;try{t()}finally{Ne=e}}}let co=0;class i0{constructor(t,e){this.sub=t,this.dep=e,this.version=e.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class mu{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!Ne||!ti||Ne===this.computed)return;let e=this.activeLink;if(e===void 0||e.sub!==Ne)e=this.activeLink=new i0(Ne,this),Ne.deps?(e.prevDep=Ne.depsTail,Ne.depsTail.nextDep=e,Ne.depsTail=e):Ne.deps=Ne.depsTail=e,Cf(e);else if(e.version===-1&&(e.version=this.version,e.nextDep)){const i=e.nextDep;i.prevDep=e.prevDep,e.prevDep&&(e.prevDep.nextDep=i),e.prevDep=Ne.depsTail,e.nextDep=void 0,Ne.depsTail.nextDep=e,Ne.depsTail=e,Ne.deps===e&&(Ne.deps=i)}return e}trigger(t){this.version++,co++,this.notify(t)}notify(t){du();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{fu()}}}function Cf(n){if(n.dep.sc++,n.sub.flags&4){const t=n.dep.computed;if(t&&!n.dep.subs){t.flags|=20;for(let i=t.deps;i;i=i.nextDep)Cf(i)}const e=n.dep.subs;e!==n&&(n.prevSub=e,e&&(e.nextSub=n)),n.dep.subs=n}}const sc=new WeakMap,Rs=Symbol(""),rc=Symbol(""),_r=Symbol("");function sn(n,t,e){if(ti&&Ne){let i=sc.get(n);i||sc.set(n,i=new Map);let s=i.get(e);s||(i.set(e,s=new mu),s.map=i,s.key=e),s.track()}}function Li(n,t,e,i,s,r){const o=sc.get(n);if(!o){co++;return}const a=l=>{l&&l.trigger()};if(du(),t==="clear")o.forEach(a);else{const l=$t(n),u=l&&uu(e);if(l&&e==="length"){const c=Number(i);o.forEach((h,d)=>{(d==="length"||d===_r||!di(d)&&d>=c)&&a(h)})}else switch((e!==void 0||o.has(void 0))&&a(o.get(e)),u&&a(o.get(_r)),t){case"add":l?u&&a(o.get("length")):(a(o.get(Rs)),Zi(n)&&a(o.get(rc)));break;case"delete":l||(a(o.get(Rs)),Zi(n)&&a(o.get(rc)));break;case"set":Zi(n)&&a(o.get(Rs));break}}fu()}function Vs(n){const t=fe(n);return t===n||(sn(t,"iterate",_r),Pn(n))?t:ei(n)?Ni(n)?t.map(e=>es(In(e))):t.map(es):t.map(In)}function $a(n){return sn(n=fe(n),"iterate",_r),n}const s0=n=>es(In(n));function Pi(n){return ei(n)?Ni(n)?s0:es:In}const r0={__proto__:null,[Symbol.iterator](){return hl(this,Symbol.iterator,Pi(this))},concat(...n){return Vs(this).concat(...n.map(t=>$t(t)?Vs(t):t))},entries(){const n=Pi(this);return hl(this,"entries",t=>(t[1]=n(t[1]),t))},every(n,t){return xi(this,"every",n,t,void 0,arguments)},filter(n,t){return xi(this,"filter",n,t,e=>e.map(Pi(this)),arguments)},find(n,t){return xi(this,"find",n,t,e=>Pi(this)(e),arguments)},findIndex(n,t){return xi(this,"findIndex",n,t,void 0,arguments)},findLast(n,t){return xi(this,"findLast",n,t,e=>Pi(this)(e),arguments)},findLastIndex(n,t){return xi(this,"findLastIndex",n,t,void 0,arguments)},forEach(n,t){return xi(this,"forEach",n,t,void 0,arguments)},includes(...n){return dl(this,"includes",n)},indexOf(...n){return dl(this,"indexOf",n)},join(n){return Vs(this).join(n)},lastIndexOf(...n){return dl(this,"lastIndexOf",n)},map(n,t){return xi(this,"map",n,t,void 0,arguments)},pop(){return Dr(this,"pop")},push(...n){return Dr(this,"push",n)},reduce(n,...t){return ih(this,"reduce",n,t)},reduceRight(n,...t){return ih(this,"reduceRight",n,t)},shift(){return Dr(this,"shift")},some(n,t){return xi(this,"some",n,t,void 0,arguments)},splice(...n){return Dr(this,"splice",n)},toReversed(){return Vs(this).toReversed()},toSorted(n){return Vs(this).toSorted(n)},toSpliced(...n){return Vs(this).toSpliced(...n)},unshift(...n){return Dr(this,"unshift",n)},values(){return hl(this,"values",Pi(this))}};function hl(n,t,e){const i=$a(n),s=i[t],r=s.call(i);if(i!==n&&!Pn(n)){if(r[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(r));return o.next=()=>nh(r.next(),e),s!==Rf[t]&&Object.defineProperties(o,{return:{get(){const a=r.return;return typeof a=="function"?a.bind(r):a}},throw:{get(){const a=r.throw;return typeof a=="function"?a.bind(r):a}}}),o}r._next=r.next,r.next=()=>nh(r._next(),e)}return r}function nh(n,t){return n.done||(n.value=t(n.value)),n}const Rf=Array.prototype;function xi(n,t,e,i,s,r){const o=$a(n),a=o!==n&&!Pn(n),l=o[t];if(l!==Rf[t]){const h=l.apply(n,r);return a?In(h):h}let u=e;if(o!==n)if(a){const h=Pi(n);u=function(d,f){return e.call(this,h(d),f,n)}}else e.length>2&&(u=function(h,d){return e.call(this,h,d,n)});const c=l.call(o,u,i);return a&&s?s(c):c}function ih(n,t,e,i){const s=$a(n),r=s!==n&&!Pn(n);let o=e,a=!1;if(s!==n)if(r){const u=Pi(n);a=i.length===0,o=function(c,h,d){return a&&(a=!1,c=u(c)),e.call(this,c,u(h),d,n)}}else e.length>3&&(o=function(u,c,h){return e.call(this,u,c,h,n)});const l=s[t](o,...i);return a?Pi(n)(l):l}function dl(n,t,e){const i=fe(n);sn(i,"iterate",_r);const s=i[t](...e);return(s===-1||s===!1)&&vu(e[0])?(e[0]=fe(e[0]),i[t](...e)):s}function Dr(n,t,e=[]){fi(),du();const i=fe(n)[t].apply(n,e);return fu(),pi(),i}const o0=lu("__proto__,__v_isRef,__isVue"),Pf=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(di));function a0(n){di(n)||(n=String(n));const t=fe(this);return sn(t,"has",n),t.hasOwnProperty(n)}class Lf{constructor(t=!1,e=!1){this._isReadonly=t,this._isShallow=e}get(t,e,i){if(e==="__v_skip")return t.__v_skip;const s=this._isReadonly,r=this._isShallow;if(e==="__v_isReactive")return!s;if(e==="__v_isReadonly")return s;if(e==="__v_isShallow")return r;if(e==="__v_raw")return i===(s?r?_0:Nf:r?Uf:If).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(i)?t:void 0;const o=$t(t);if(!s){let l;if(o&&(l=r0[e]))return l;if(e==="hasOwnProperty")return a0}const a=Reflect.get(t,e,rn(t)?t:i);if((di(e)?Pf.has(e):o0(e))||(s||sn(t,"get",e),r))return a;if(rn(a)){const l=o&&uu(e)?a:a.value;return s&&we(l)?ac(l):l}return we(a)?s?ac(a):Xa(a):a}}class Df extends Lf{constructor(t=!1){super(!1,t)}set(t,e,i,s){let r=t[e];const o=$t(t)&&uu(e);if(!this._isShallow){const u=ei(r);if(!Pn(i)&&!ei(i)&&(r=fe(r),i=fe(i)),!o&&rn(r)&&!rn(i))return u||(r.value=i),!0}const a=o?Number(e)<t.length:pe(t,e),l=Reflect.set(t,e,i,rn(t)?t:s);return t===fe(s)&&l&&(a?li(i,r)&&Li(t,"set",e,i):Li(t,"add",e,i)),l}deleteProperty(t,e){const i=pe(t,e);t[e];const s=Reflect.deleteProperty(t,e);return s&&i&&Li(t,"delete",e,void 0),s}has(t,e){const i=Reflect.has(t,e);return(!di(e)||!Pf.has(e))&&sn(t,"has",e),i}ownKeys(t){return sn(t,"iterate",$t(t)?"length":Rs),Reflect.ownKeys(t)}}class l0 extends Lf{constructor(t=!1){super(!0,t)}set(t,e){return!0}deleteProperty(t,e){return!0}}const c0=new Df,u0=new l0,h0=new Df(!0);const oc=n=>n,Io=n=>Reflect.getPrototypeOf(n);function d0(n,t,e){return function(...i){const s=this.__v_raw,r=fe(s),o=Zi(r),a=n==="entries"||n===Symbol.iterator&&o,l=n==="keys"&&o,u=s[n](...i),c=e?oc:t?es:In;return!t&&sn(r,"iterate",l?rc:Rs),Ye(Object.create(u),{next(){const{value:h,done:d}=u.next();return d?{value:h,done:d}:{value:a?[c(h[0]),c(h[1])]:c(h),done:d}}})}}function Uo(n){return function(...t){return n==="delete"?!1:n==="clear"?void 0:this}}function f0(n,t){const e={get(s){const r=this.__v_raw,o=fe(r),a=fe(s);n||(li(s,a)&&sn(o,"get",s),sn(o,"get",a));const{has:l}=Io(o),u=t?oc:n?es:In;if(l.call(o,s))return u(r.get(s));if(l.call(o,a))return u(r.get(a));r!==o&&r.get(s)},get size(){const s=this.__v_raw;return!n&&sn(fe(s),"iterate",Rs),s.size},has(s){const r=this.__v_raw,o=fe(r),a=fe(s);return n||(li(s,a)&&sn(o,"has",s),sn(o,"has",a)),s===a?r.has(s):r.has(s)||r.has(a)},forEach(s,r){const o=this,a=o.__v_raw,l=fe(a),u=t?oc:n?es:In;return!n&&sn(l,"iterate",Rs),a.forEach((c,h)=>s.call(r,u(c),u(h),o))}};return Ye(e,n?{add:Uo("add"),set:Uo("set"),delete:Uo("delete"),clear:Uo("clear")}:{add(s){const r=fe(this),o=Io(r),a=fe(s),l=!t&&!Pn(s)&&!ei(s)?a:s;return o.has.call(r,l)||li(s,l)&&o.has.call(r,s)||li(a,l)&&o.has.call(r,a)||(r.add(l),Li(r,"add",l,l)),this},set(s,r){!t&&!Pn(r)&&!ei(r)&&(r=fe(r));const o=fe(this),{has:a,get:l}=Io(o);let u=a.call(o,s);u||(s=fe(s),u=a.call(o,s));const c=l.call(o,s);return o.set(s,r),u?li(r,c)&&Li(o,"set",s,r):Li(o,"add",s,r),this},delete(s){const r=fe(this),{has:o,get:a}=Io(r);let l=o.call(r,s);l||(s=fe(s),l=o.call(r,s)),a&&a.call(r,s);const u=r.delete(s);return l&&Li(r,"delete",s,void 0),u},clear(){const s=fe(this),r=s.size!==0,o=s.clear();return r&&Li(s,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(s=>{e[s]=d0(s,n,t)}),e}function gu(n,t){const e=f0(n,t);return(i,s,r)=>s==="__v_isReactive"?!n:s==="__v_isReadonly"?n:s==="__v_isShallow"?t:s==="__v_raw"?i:Reflect.get(pe(e,s)&&s in i?e:i,s,r)}const p0={get:gu(!1,!1)},m0={get:gu(!1,!0)},g0={get:gu(!0,!1)};const If=new WeakMap,Uf=new WeakMap,Nf=new WeakMap,_0=new WeakMap;function v0(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Xa(n){return ei(n)?n:_u(n,!1,c0,p0,If)}function x0(n){return _u(n,!1,h0,m0,Uf)}function ac(n){return _u(n,!0,u0,g0,Nf)}function _u(n,t,e,i,s){if(!we(n)||n.__v_raw&&!(t&&n.__v_isReactive)||n.__v_skip||!Object.isExtensible(n))return n;const r=s.get(n);if(r)return r;const o=v0(Hm(n));if(o===0)return n;const a=new Proxy(n,o===2?i:e);return s.set(n,a),a}function Ni(n){return ei(n)?Ni(n.__v_raw):!!(n&&n.__v_isReactive)}function ei(n){return!!(n&&n.__v_isReadonly)}function Pn(n){return!!(n&&n.__v_isShallow)}function vu(n){return n?!!n.__v_raw:!1}function fe(n){const t=n&&n.__v_raw;return t?fe(t):n}function y0(n){return!pe(n,"__v_skip")&&Object.isExtensible(n)&&mf(n,"__v_skip",!0),n}const In=n=>we(n)?Xa(n):n,es=n=>we(n)?ac(n):n;function rn(n){return n?n.__v_isRef===!0:!1}function mi(n){return M0(n,!1)}function M0(n,t){return rn(n)?n:new S0(n,t)}class S0{constructor(t,e){this.dep=new mu,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=e?t:fe(t),this._value=e?t:In(t),this.__v_isShallow=e}get value(){return this.dep.track(),this._value}set value(t){const e=this._rawValue,i=this.__v_isShallow||Pn(t)||ei(t);t=i?t:fe(t),li(t,e)&&(this._rawValue=t,this._value=i?t:In(t),this.dep.trigger())}}function q(n){return rn(n)?n.value:n}const w0={get:(n,t,e)=>t==="__v_raw"?n:q(Reflect.get(n,t,e)),set:(n,t,e,i)=>{const s=n[t];return rn(s)&&!rn(e)?(s.value=e,!0):Reflect.set(n,t,e,i)}};function Of(n){return Ni(n)?n:new Proxy(n,w0)}class b0{constructor(t,e,i){this.fn=t,this.setter=e,this._value=void 0,this.dep=new mu(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=co-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!e,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&Ne!==this)return wf(this,!0),!0}get value(){const t=this.dep.track();return Tf(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function E0(n,t,e=!1){let i,s;return ee(n)?i=n:(i=n.get,s=n.set),new b0(i,s,e)}const No={},Sa=new WeakMap;let vs;function T0(n,t=!1,e=vs){if(e){let i=Sa.get(e);i||Sa.set(e,i=[]),i.push(n)}}function A0(n,t,e=De){const{immediate:i,deep:s,once:r,scheduler:o,augmentJob:a,call:l,onStop:u}=e,c=P=>s?P:Pn(P)||s===!1||s===0?ii(P,1):ii(P);let h,d,f,m,_=!1,g=!1;if(rn(n)?(d=()=>n.value,_=Pn(n)):Ni(n)?(d=()=>c(n),_=!0):$t(n)?(g=!0,_=n.some(P=>Ni(P)||Pn(P)),d=()=>n.map(P=>{if(rn(P))return P.value;if(Ni(P))return c(P);if(ee(P))return l?l(P,2):P()})):ee(n)?t?d=l?()=>l(n,2):n:d=()=>{if(f){fi();try{f()}finally{pi()}}const P=vs;vs=h;try{return l?l(n,3,[m]):n(m)}finally{vs=P}}:d=hi,t&&s){const P=d,I=s===!0?1/0:s;d=()=>ii(P(),g?I+1:I)}const p=yf(),T=()=>{h.stop(),p&&p.active&&cu(p.effects,h)};let b=!1;if(r&&t){const P=t;t=(...I)=>{b=!0;try{return P(...I)}finally{T()}}}let x=g?new Array(n.length).fill(No):No;const U=P=>{if(!(b||!(h.flags&1)||!h.dirty&&!P))if(t){const I=h.run();if(P||s||_||(g?I.some((L,y)=>li(L,x[y])):li(I,x))){const L=vs;fi();try{f&&f(),vs=h;const y=[I,x===No?void 0:g&&x[0]===No?[]:x,m];x=I,l?l(t,3,y):t(...y)}finally{vs=L,pi()}}}else h.run()};return a&&a(U),h=new Mf(d),h.scheduler=o?()=>o(U,!1):U,m=P=>T0(P,!1,h),f=h.onStop=()=>{const P=Sa.get(h);if(P){if(l)l(P,4);else for(const I of P)I();Sa.delete(h)}},u&&(h.onStop=()=>{f(),u()}),t?i?U(!0):x=h.run():o?o(U.bind(null,!0),!0):h.run(),T.pause=h.pause.bind(h),T.resume=h.resume.bind(h),T.stop=T,T}function ii(n,t=1/0,e){if(t<=0||!we(n)||n.__v_skip||(e=e||new Map,(e.get(n)||0)>=t))return n;if(e.set(n,t),t--,rn(n))ii(n.value,t,e);else if($t(n))if(Ni(n)&&!ei(n)&&!Pn(n)){const i=fe(n);sn(i,"iterate",_r);for(let s=0;s<i.length;s++){const r=i[s];ii(rn(r)?r:In(r),t,e)}}else for(let i=0;i<n.length;i++)ii(n[i],t,e);else if(Ds(n)||Zi(n))n.forEach(i=>{ii(i,t,e)});else if(ff(n)){for(const s in n)ii(n[s],t,e);const i=fe(n);for(const s of Object.getOwnPropertySymbols(i))Object.prototype.propertyIsEnumerable.call(i,s)&&ii(n[s],t,e)}return n}/**
* @vue/runtime-core v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Ao(n,t,e,i){try{return i?n(...i):n()}catch(s){Ya(s,t,e)}}function Hn(n,t,e,i){if(ee(n)){const s=Ao(n,t,e,i);return s&&hf(s)&&s.catch(r=>{Ya(r,t,e,void 0,!0)}),s}if($t(n)){const s=[];for(let r=0;r<n.length;r++)s.push(Hn(n[r],t,e,i));return s}}function Ya(n,t,e,i=!0,s=!1){const r=t?t.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:a}=t&&t.appContext.config||De;if(t){let l=t.parent;const u=t.proxy,c=`https://vuejs.org/error-reference/#runtime-${e}`;for(;l;){const h=l.ec;if(h&&!l.isUnmounted&&(!s||l.scope.active)){for(let d=0;d<h.length;d++)if(h[d](n,u,c)===!1)return}l=l.parent}if(o){fi(),Ao(o,null,10,[n,u,c]),pi();return}}C0(n,e,r,i,a)}function C0(n,t,e,i=!0,s=!1){if(s)throw n;console.error(n)}const mn=[];let Kn=-1;const si=[];let Yi=null,rr=0;const Ff=Promise.resolve();let wa=null;function kf(n){const t=wa||Ff;return n?t.then(this?n.bind(this):n):t}function R0(n){let t=Kn+1,e=mn.length;for(;t<e;){const i=t+e>>>1,s=mn[i],r=uo(s);r<n||r===n&&s.flags&2?t=i+1:e=i}return t}function qa(n){if(!(n.flags&1)){const t=uo(n),e=mn[mn.length-1];!e||!(n.flags&2)&&t>=uo(e)?mn.push(n):mn.splice(R0(t),0,n),n.flags|=1,Bf()}}function Bf(){wa||(wa=Ff.then(Vf))}function P0(n){if(!$t(n))Yi&&n.id===-1?Yi.splice(rr+1,0,n):n.flags&1||(si.push(n),n.flags|=1);else for(let t=0;t<n.length;t++)si.push(n[t]);Bf()}function zf(n,t,e,i=Kn+1){for(;i<mn.length;i++){const s=mn[i];if(s&&s.flags&2){if(n&&s.id!==n.uid||t!==void 0&&!(s.id>=t))continue;mn.splice(i,1),i=n?i-1:Kn,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function Hf(n,t,e=0){if(si.length){let i=si,s=0;if(t){i=[];for(let o=0;o<si.length;o++){const a=si[o];(a.i!==void 0?!a.i||a.i.uid<e:t.has(a))?si[s++]=a:i.push(a)}}const r=[...new Set(i)].sort((o,a)=>uo(o)-uo(a));if(si.length=s,Yi){for(let o=0;o<r.length;o++)Yi.push(r[o]);return}for(Yi=r,rr=0;rr<Yi.length;rr++){const o=Yi[rr];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}Yi=null,rr=0}}let fl=!1;function L0(n,t){if(fl){n();return}const e=t===void 0?void 0:new Set(si);n(),fl=!0;try{zf(void 0,t),Hf(void 0,e,t)}finally{fl=!1}}const uo=n=>n.id==null?n.flags&2?-1:1/0:n.id;function Vf(n){try{for(Kn=0;Kn<mn.length;Kn++){const t=mn[Kn];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),Ao(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;Kn<mn.length;Kn++){const t=mn[Kn];t&&(t.flags&=-2)}Kn=-1,mn.length=0,Hf(),wa=null,(mn.length||si.length)&&Vf()}}let zn=null,Gf=null;function ba(n){const t=zn;return zn=n,Gf=n&&n.type.__scopeId||null,t}function Wf(n,t=zn,e){if(!t||n._n)return n;const i=(...s)=>{i._d&&Ca(-1);const r=ba(t),o=Ls.length;let a;try{a=n(...s)}finally{for(let l=Ls.length;l>o;l--)gp();ba(r),i._d&&Ca(1)}return a};return i._n=!0,i._c=!0,i._d=!0,i}function jn(n,t){if(zn===null)return n;const e=tl(zn),i=n.dirs||(n.dirs=[]);for(let s=0;s<t.length;s++){const r=t[s];let o=r[0];const a=r[1],l=r[2],u=r[3]===void 0?De:r[3];o&&(ee(o)&&(o={mounted:o,updated:o}),o.deep&&ii(a),i.push({dir:o,instance:e,value:a,oldValue:void 0,arg:l,modifiers:u}))}return n}function ls(n,t,e,i){let s=n;if(i==="beforeMount")n._mount=n;else if(i==="beforeUpdate"){const a=t&&t._mount;a&&(a._latest=n,n._mount=a)}else if(i==="mounted"){const a=n._latest;n._mount=n._latest=void 0,a&&(s=a,a._mount=void 0)}const r=s.dirs,o=t&&t.dirs;for(let a=0;a<r.length;a++){let l=r[a];o?l.oldValue=o[a].value:i==="mounted"&&l.oldValue!==void 0&&(l=Ye({},l,{oldValue:void 0}));let u=l.dir[i];u&&(fi(),Hn(u,e,8,[n.el,l,s,t]),pi())}}function D0(n,t){if(gn){let e=gn.provides;const i=gn.parent&&gn.parent.provides;i===e&&(e=gn.provides=Object.create(i)),e[n]=t}}function fa(n,t,e=!1){const i=Mp();if(i||dr){let s=dr?dr._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(s&&n in s)return s[n];if(arguments.length>1)return e&&ee(t)?t.call(i&&i.proxy):t}}const I0=Symbol.for("v-scx"),U0=()=>fa(I0);function pa(n,t,e){return $f(n,t,e)}function $f(n,t,e=De){const{immediate:i,deep:s,flush:r,once:o}=e,a=Ye({},e),l=t&&i||!t&&r!=="post";let u;if(_o){if(r==="sync"){const m=U0();u=m.__watcherHandles||(m.__watcherHandles=[])}else if(!l){const m=()=>{};return m.stop=hi,m.resume=hi,m.pause=hi,m}}let c=gn,h;if(c&&yf()!==c.scope)if(c.scope.active){const m=c.scope.run(()=>new xf);m.run(()=>e0(()=>Promise.resolve().then(()=>{c=null,h&&(h.i=null)}))),a.onStop=()=>m.stop()}else c=null;a.call=(m,_,g)=>Hn(m,c,_,g);let d=!1;r==="post"?a.scheduler=m=>{m.i=c,fn(m,c&&c.suspense)}:r!=="sync"&&(d=!0,a.scheduler=(m,_)=>{_?m():qa(m)}),a.augmentJob=m=>{h=m,t&&(m.flags|=4),d&&(m.flags|=2,c&&(m.id=c.uid,m.i=c))};const f=A0(n,t,a);return _o&&(u?u.push(f):l&&f()),f}function N0(n,t,e){const i=this.proxy,s=ke(n)?n.includes(".")?Xf(i,n):()=>i[n]:n.bind(i,i);let r;ee(t)?r=t:(r=t.handler,e=t);const o=Co(this),a=$f(s,r.bind(i),e);return o(),a}function Xf(n,t){const e=t.split(".");return()=>{let i=n;for(let s=0;s<e.length&&i;s++)i=i[e[s]];return i}}const O0=Symbol("_vte"),ja=n=>n.__isTeleport,Tn=Symbol("_leaveCb"),Ir=Symbol("_enterCb");function F0(){const n={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Tr(()=>{n.isMounted=!0}),Ar(()=>{n.isUnmounting=!0}),n}const On=[Function,Array],Yf={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:On,onEnter:On,onAfterEnter:On,onEnterCancelled:On,onBeforeLeave:On,onLeave:On,onAfterLeave:On,onLeaveCancelled:On,onBeforeAppear:On,onAppear:On,onAfterAppear:On,onAppearCancelled:On},k0={name:"BaseTransition",props:Yf,setup(n,{slots:t}){const e=Mp(),i=F0();return()=>{const s=t.default&&Kf(t.default(),!0),r=s&&s.length?qf(s):e.subTree?_e():void 0;if(!r)return;const o=fe(n),{mode:a}=o;if(i.isLeaving)return pl(r);const l=Ea(r);if(!l)return pl(r);const u=lc(l,o,i,e);l.type!==cn&&Ps(l,u);let c=e.subTree&&Ea(e.subTree);if(c&&c.type!==cn&&!ys(c,l)&&ho(e.subTree)){let h=lc(c,o,i,e);if(Ps(c,h),a==="out-in"&&l.type!==cn)return i.isLeaving=!0,h.afterLeave=()=>{if(i.isLeaving=!1,!(e.job.flags&8))if(e.effect.flags&2){const d=()=>{e.job.flags&8||e.update()};d.i=e,qa(d)}else e.update();delete h.afterLeave,c=void 0},pl(r);a==="in-out"&&l.type!==cn?h.delayLeave=(d,f,m)=>{const _=jf(i,c);_[String(c.key)]=c,d[Tn]=()=>{f(),d[Tn]=void 0,delete u.delayedLeave,delete h.delayLeave,c=void 0},u.delayedLeave=()=>{m(),delete u.delayedLeave,delete h.delayLeave,c=void 0}}:c=void 0}else c&&(c=void 0);return r}}};function qf(n){let t=n[0];if(n.length>1){for(const e of n)if(e.type!==cn){t=e;break}}return t}const B0=k0;function jf(n,t){const{leavingVNodes:e}=n;let i=e.get(t.type);return i||(i=Object.create(null),e.set(t.type,i)),i}function lc(n,t,e,i){const{appear:s,mode:r,persisted:o=!1,onBeforeEnter:a,onEnter:l,onAfterEnter:u,onEnterCancelled:c,onBeforeLeave:h,onLeave:d,onAfterLeave:f,onLeaveCancelled:m,onBeforeAppear:_,onAppear:g,onAfterAppear:p,onAppearCancelled:T}=t,b=String(n.key),x=jf(e,n),U=(L,y)=>{L&&Hn(L,i,9,y)},P=(L,y)=>{const S=y[1];U(L,y),$t(L)?L.every(O=>O.length<=1)&&S():L.length<=1&&S()},I={mode:r,persisted:o,beforeEnter(L){let y=a;if(!e.isMounted)if(s)y=_||a;else return;L[Tn]&&L[Tn](!0);const S=x[b];if(S&&ys(n,S)){let O=S.el[Tn];if(!O){const G=ho(S);O=G&&G.el[Tn]}O&&O()}U(y,[L])},enter(L){if(L[Tn]){I.delayedLeave&&I.delayedLeave();return}let y=l,S=u,O=c;if(!e.isMounted)if(s)y=g||l,S=p||u,O=T||c;else return;let G=!1;L[Ir]=rt=>{G||(G=!0,rt?U(O,[L]):U(S,[L]),I.delayedLeave&&I.delayedLeave(),L[Ir]=void 0)};const K=L[Ir].bind(null,!1);y?P(y,[L,K]):K()},leave(L,y){const S=String(n.key);if(L[Ir]&&L[Ir](!0),e.isUnmounting)return y();U(h,[L]);let O=!1;L[Tn]=K=>{O||(O=!0,y(),K?U(m,[L]):U(f,[L]),L[Tn]=void 0,x[S]===n&&delete x[S])};const G=L[Tn].bind(null,!1);x[S]=n,d?P(d,[L,G]):G()},clone(L){const y=lc(L,t,e,i);return y.afterLeave=()=>{I.afterLeave&&I.afterLeave()},y.delayLeave=(S,O,G)=>{I.delayLeave?I.delayLeave(S,O,G):G()},y.delayedLeave=()=>{I.delayedLeave&&I.delayedLeave()},y}};return I}function pl(n){if(Ka(n))return n=ns(n),n.children=null,n}function Ea(n){if(!Ka(n))return ja(n.type)&&n.children?qf(n.children):n;if(n.component)return n.component.subTree;const{shapeFlag:t,children:e}=n;if(e){if(t&16)return e[0];if(t&32&&ee(e.default))return e.default()}}function Ps(n,t){if(n.shapeFlag&6&&n.component){n.transition=t;const e=n.component.subTree;Ps(ja(e.type)&&Ea(e)||e,t)}else if(n.shapeFlag&128){const e=n.suspense;if(e){const i=e.isHydrating?e.pendingBranch:e.activeBranch;i&&Ps(i,t.clone(i))}else n.ssContent.transition=t.clone(n.ssContent),n.ssFallback.transition=t.clone(n.ssFallback)}else if(n.transition=t,n.type===Zt&&$t(n.children)){const e=ip(n.children,!1);e&&Ps(e,t)}}function Kf(n,t=!1,e){let i=[],s=0;for(let r=0;r<n.length;r++){let o=n[r];const a=e==null?o.key:String(e)+String(o.key!=null?o.key:r);o.type===Zt?(o.patchFlag&128&&s++,i=i.concat(Kf(o.children,t,a))):(t||o.type!==cn)&&i.push(a!=null?ns(o,{key:a}):o)}if(s>1)for(let r=0;r<i.length;r++)i[r].patchFlag=-2;return i}function ho(n){if(n.component)return ho(n.component.subTree);if(n.type===Zt){const t=$t(n.children)&&ip(n.children,!1);return t?ho(t):void 0}if(n.type!==cn)return n}function Zf(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function sh(n,t){let e;return!!((e=Object.getOwnPropertyDescriptor(n,t))&&!e.configurable)}const Ta=new WeakMap;function Qr(n,t,e,i,s=!1){if($t(n)){n.forEach((_,g)=>Qr(_,t&&($t(t)?t[g]:t),e,i,s));return}if(to(i)&&!s){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&Qr(n,t,e,i.component.subTree);return}const r=i.shapeFlag&4?tl(i.component):i.el,o=s?null:r,{i:a,r:l}=n,u=t&&t.r,c=a.refs===De?a.refs={}:a.refs,h=a.setupState,d=fe(h),f=h===De?uf:_=>sh(c,_)?!1:pe(d,_),m=(_,g)=>!(g&&sh(c,g));if(u!=null&&u!==l){if(rh(t),ke(u))c[u]=null,f(u)&&(h[u]=null);else if(rn(u)){const _=t;m(u,_.k)&&(u.value=null),_.k&&(c[_.k]=null)}}if(ee(l))Ao(l,a,12,[o,c]);else{const _=ke(l),g=rn(l);if(_||g){const p=()=>{if(n.f){const T=_?f(l)?h[l]:c[l]:m()||!n.k?l.value:c[n.k];if(s)$t(T)&&cu(T,r);else if($t(T))T.includes(r)||T.push(r);else if(_)c[l]=[r],f(l)&&(h[l]=c[l]);else{const b=[r];m(l,n.k)&&(l.value=b),n.k&&(c[n.k]=b)}}else _?(c[l]=o,f(l)&&(h[l]=o)):g&&(m(l,n.k)&&(l.value=o),n.k&&(c[n.k]=o))};if(o){const T=()=>{p(),Ta.delete(n)};T.id=-1,Ta.set(n,T),fn(T,e)}else rh(n),p()}}}function rh(n){const t=Ta.get(n);t&&(t.flags|=8,Ta.delete(n))}Wa().requestIdleCallback;Wa().cancelIdleCallback;const to=n=>!!n.type.__asyncLoader,Ka=n=>n.type.__isKeepAlive;function z0(n,t){Jf(n,"a",t)}function H0(n,t){Jf(n,"da",t)}function Jf(n,t,e=gn){const i=n.__wdc||(n.__wdc=()=>{let s=e;for(;s;){if(s.isDeactivated)return;s=s.parent}return n()});if(fo(t,i,e),e){let s=e.parent;for(;s&&s.parent;)Ka(s.parent.vnode)&&V0(i,t,e,s),s=s.parent}}function V0(n,t,e,i){const s=fo(t,n,i,!0),r=fo("um",()=>cu(i[t],s),e);r.flags=16}function fo(n,t,e=gn,i=!1){if(e){const s=e[n]||(e[n]=[]),r=t.__weh||(t.__weh=(...o)=>{fi();const a=Co(e),l=Hn(t,e,n,o);return a(),pi(),l});return i?s.unshift(r):s.push(r),r}}const Bi=n=>(t,e=gn)=>{(!_o||n==="sp")&&fo(n,(...i)=>t(...i),e)},G0=Bi("bm"),Tr=Bi("m"),W0=Bi("bu"),$0=Bi("u"),Ar=Bi("bum"),X0=Bi("um"),Y0=Bi("sp"),q0=Bi("rtg"),j0=Bi("rtc");function K0(n,t=gn){fo("ec",n,t)}const Z0=Symbol.for("v-ndc");function Ke(n,t,e,i){let s;const r=e,o=$t(n);if(o||ke(n)){const a=o&&Ni(n);let l=!1,u=!1;a&&(l=!Pn(n),u=ei(n),n=$a(n)),s=new Array(n.length);for(let c=0,h=n.length;c<h;c++)s[c]=t(l?u?es(In(n[c])):In(n[c]):n[c],c,void 0,r)}else if(typeof n=="number")if(!Number.isInteger(n)||n<0)s=[];else{s=new Array(n);for(let a=0;a<n;a++)s[a]=t(a+1,a,void 0,r)}else if(we(n))if(n[Symbol.iterator])s=Array.from(n,(a,l)=>t(a,l,void 0,r));else{const a=Object.keys(n);s=new Array(a.length);for(let l=0,u=a.length;l<u;l++){const c=a[l];s[l]=t(n[c],c,l,r)}}else s=[];return s}const cc=n=>n?Sp(n)?tl(n):cc(n.parent):null,eo=Ye(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>cc(n.parent),$root:n=>cc(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>tp(n),$forceUpdate:n=>n.f||(n.f=()=>{qa(n.update)}),$nextTick:n=>n.n||(n.n=kf.bind(n.proxy)),$watch:n=>N0.bind(n)}),ml=(n,t)=>n!==De&&!n.__isScriptSetup&&pe(n,t),J0={get({_:n},t){if(t==="__v_skip")return!0;const{ctx:e,setupState:i,data:s,props:r,accessCache:o,type:a,appContext:l}=n;if(t[0]!=="$"){const d=o[t];if(d!==void 0)switch(d){case 1:return i[t];case 2:return s[t];case 4:return e[t];case 3:return r[t]}else{if(ml(i,t))return o[t]=1,i[t];if(s!==De&&pe(s,t))return o[t]=2,s[t];if(pe(r,t))return o[t]=3,r[t];if(e!==De&&pe(e,t))return o[t]=4,e[t];uc&&(o[t]=0)}}const u=eo[t];let c,h;if(u)return t==="$attrs"&&sn(n.attrs,"get",""),u(n);if((c=a.__cssModules)&&(c=c[t]))return c;if(e!==De&&pe(e,t))return o[t]=4,e[t];if(h=l.config.globalProperties,pe(h,t))return h[t]},set({_:n},t,e){const{data:i,setupState:s,ctx:r}=n;return ml(s,t)?(s[t]=e,!0):i!==De&&pe(i,t)?(i[t]=e,!0):pe(n.props,t)||t[0]==="$"&&t.slice(1)in n?!1:(r[t]=e,!0)},has({_:{data:n,setupState:t,accessCache:e,ctx:i,appContext:s,props:r,type:o}},a){let l;return!!(e[a]||n!==De&&a[0]!=="$"&&pe(n,a)||ml(t,a)||pe(r,a)||pe(i,a)||pe(eo,a)||pe(s.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(n,t,e){return e.get!=null?n._.accessCache[t]=0:pe(e,"value")&&this.set(n,t,e.value,null),Reflect.defineProperty(n,t,e)}};function oh(n){return $t(n)?n.reduce((t,e)=>(t[e]=null,t),{}):n}let uc=!0;function Q0(n){const t=tp(n),e=n.proxy,i=n.ctx;uc=!1,t.beforeCreate&&ah(t.beforeCreate,n,"bc");const{data:s,computed:r,methods:o,watch:a,provide:l,inject:u,created:c,beforeMount:h,mounted:d,beforeUpdate:f,updated:m,activated:_,deactivated:g,beforeDestroy:p,beforeUnmount:T,destroyed:b,unmounted:x,render:U,renderTracked:P,renderTriggered:I,errorCaptured:L,serverPrefetch:y,expose:S,inheritAttrs:O,components:G,directives:K,filters:rt}=t;if(u&&tg(u,i,null),o)for(const j in o){const W=o[j];ee(W)&&(i[j]=W.bind(e))}if(s){const j=s.call(e,e);we(j)&&(n.data=Xa(j))}if(uc=!0,r)for(const j in r){const W=r[j],ut=ee(W)?W.bind(e,e):ee(W.get)?W.get.bind(e,e):hi,yt=!ee(W)&&ee(W.set)?W.set.bind(e):hi,bt=Ie({get:ut,set:yt});Object.defineProperty(i,j,{enumerable:!0,configurable:!0,get:()=>bt.value,set:It=>bt.value=It})}if(a)for(const j in a)Qf(a[j],i,e,j);if(l){const j=ee(l)?l.call(e):l;Reflect.ownKeys(j).forEach(W=>{D0(W,j[W])})}c&&ah(c,n,"c");function st(j,W){$t(W)?W.forEach(ut=>j(ut.bind(e))):W&&j(W.bind(e))}if(st(G0,h),st(Tr,d),st(W0,f),st($0,m),st(z0,_),st(H0,g),st(K0,L),st(j0,P),st(q0,I),st(Ar,T),st(X0,x),st(Y0,y),$t(S))if(S.length){const j=n.exposed||(n.exposed={});S.forEach(W=>{Object.defineProperty(j,W,{get:()=>e[W],set:ut=>e[W]=ut,enumerable:!0})})}else n.exposed||(n.exposed={});U&&n.render===hi&&(n.render=U),O!=null&&(n.inheritAttrs=O),G&&(n.components=G),K&&(n.directives=K),y&&Zf(n)}function tg(n,t,e=hi){$t(n)&&(n=hc(n));for(const i in n){const s=n[i];let r;we(s)?"default"in s?r=fa(s.from||i,s.default,!0):r=fa(s.from||i):r=fa(s),rn(r)?Object.defineProperty(t,i,{enumerable:!0,configurable:!0,get:()=>r.value,set:o=>r.value=o}):t[i]=r}}function ah(n,t,e){Hn($t(n)?n.map(i=>i.bind(t.proxy)):n.bind(t.proxy),t,e)}function Qf(n,t,e,i){let s=i.includes(".")?Xf(e,i):()=>e[i];if(ke(n)){const r=t[n];ee(r)&&pa(s,r)}else if(ee(n))pa(s,n.bind(e));else if(we(n))if($t(n))n.forEach(r=>Qf(r,t,e,i));else{const r=ee(n.handler)?n.handler.bind(e):t[n.handler];ee(r)&&pa(s,r,n)}}function tp(n){const t=n.type,{mixins:e,extends:i}=t,{mixins:s,optionsCache:r,config:{optionMergeStrategies:o}}=n.appContext,a=r.get(t);let l;return a?l=a:!s.length&&!e&&!i?l=t:(l={},s.length&&s.forEach(u=>Aa(l,u,o,!0)),Aa(l,t,o)),we(t)&&r.set(t,l),l}function Aa(n,t,e,i=!1){const{mixins:s,extends:r}=t;r&&Aa(n,r,e,!0),s&&s.forEach(o=>Aa(n,o,e,!0));for(const o in t)if(!(i&&o==="expose")){const a=eg[o]||e&&e[o];n[o]=a?a(n[o],t[o]):t[o]}return n}const eg={data:lh,props:ch,emits:ch,methods:Xr,computed:Xr,beforeCreate:hn,created:hn,beforeMount:hn,mounted:hn,beforeUpdate:hn,updated:hn,beforeDestroy:hn,beforeUnmount:hn,destroyed:hn,unmounted:hn,activated:hn,deactivated:hn,errorCaptured:hn,serverPrefetch:hn,components:Xr,directives:Xr,watch:ig,provide:lh,inject:ng};function lh(n,t){return t?n?function(){return Ye(ee(n)?n.call(this,this):n,ee(t)?t.call(this,this):t)}:t:n}function ng(n,t){return Xr(hc(n),hc(t))}function hc(n){if($t(n)){const t={};for(let e=0;e<n.length;e++)t[n[e]]=n[e];return t}return n}function hn(n,t){return n?[...new Set([].concat(n,t))]:t}function Xr(n,t){return n?Ye(Object.create(null),n,t):t}function ch(n,t){return n?$t(n)&&$t(t)?[...new Set([...n,...t])]:Ye(Object.create(null),oh(n),oh(t??{})):t}function ig(n,t){if(!n)return t;if(!t)return n;const e=Ye(Object.create(null),n);for(const i in t)e[i]=hn(n[i],t[i]);return e}function ep(){return{app:null,config:{isNativeTag:uf,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let sg=0;function rg(n,t){return function(i,s=null){ee(i)||(i=Ye({},i)),s!=null&&!we(s)&&(s=null);const r=ep(),o=new WeakSet,a=[];let l=!1;const u=r.app={_uid:sg++,_component:i,_props:s,_container:null,_context:r,_instance:null,version:Fg,get config(){return r.config},set config(c){},use(c,...h){return o.has(c)||(c&&ee(c.install)?(o.add(c),c.install(u,...h)):ee(c)&&(o.add(c),c(u,...h))),u},mixin(c){return r.mixins.includes(c)||r.mixins.push(c),u},component(c,h){return h?(r.components[c]=h,u):r.components[c]},directive(c,h){return h?(r.directives[c]=h,u):r.directives[c]},mount(c,h,d){if(!l){const f=u._ceVNode||re(i,s);return f.appContext=r,d===!0?d="svg":d===!1&&(d=void 0),n(f,c,d),l=!0,u._container=c,c.__vue_app__=u,tl(f.component)}},onUnmount(c){a.push(c)},unmount(){l&&(Hn(a,u._instance,16),n(null,u._container),delete u._container.__vue_app__)},provide(c,h){return r.provides[c]=h,u},runWithContext(c){const h=dr;dr=u;try{return c()}finally{dr=h}}};return u}}let dr=null;const og=(n,t)=>t==="modelValue"||t==="model-value"?n.modelModifiers:n[`${t}Modifiers`]||n[`${Qn(t)}Modifiers`]||n[`${Fs(t)}Modifiers`];function ag(n,t,...e){if(n.isUnmounted)return;const i=n.vnode.props||De;let s=e;const r=t.startsWith("update:"),o=r&&og(i,t.slice(7));o&&(o.trim&&(s=e.map(c=>ke(c)?c.trim():c)),o.number&&(s=s.map(hu)));let a,l=i[a=ll(t)]||i[a=ll(Qn(t))];!l&&r&&(l=i[a=ll(Fs(t))]),l&&Hn(l,n,6,s);const u=i[a+"Once"];if(u){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,Hn(u,n,6,s)}}const lg=new WeakMap;function np(n,t,e=!1){const i=e?lg:t.emitsCache,s=i.get(n);if(s!==void 0)return s;const r=n.emits;let o={},a=!1;if(!ee(n)){const l=u=>{const c=np(u,t,!0);c&&(a=!0,Ye(o,c))};!e&&t.mixins.length&&t.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!r&&!a?(we(n)&&i.set(n,null),null):($t(r)?r.forEach(l=>o[l]=null):Ye(o,r),we(n)&&i.set(n,o),o)}function Za(n,t){return!n||!Ha(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),pe(n,t[0].toLowerCase()+t.slice(1))||pe(n,Fs(t))||pe(n,t))}function uh(n){const{type:t,vnode:e,proxy:i,withProxy:s,propsOptions:[r],slots:o,attrs:a,emit:l,render:u,renderCache:c,props:h,data:d,setupState:f,ctx:m,inheritAttrs:_}=n,g=ba(n);let p,T;try{if(e.shapeFlag&4){const x=s||i,U=x;p=ri(u.call(U,x,c,h,f,d,m)),T=a}else{const x=t;p=ri(x.length>1?x(h,{attrs:a,slots:o,emit:l}):x(h,null)),T=t.props?a:cg(a)}}catch(x){Ls.length=0,Ya(x,n,1),p=re(cn)}let b=p;if(T&&_!==!1){const x=Object.keys(T),{shapeFlag:U}=b;x.length&&U&7&&(r&&x.some(Va)&&(T=ug(T,r)),b=ns(b,T,!1,!0))}if(e.dirs&&(b=ns(b,null,!1,!0),b.dirs=b.dirs?b.dirs.concat(e.dirs):e.dirs),e.transition){const x=ja(b.type)&&Ea(b)||b;Ps(x,e.transition)}return p=b,ba(g),p}function ip(n,t=!0){let e;for(let i=0;i<n.length;i++){const s=n[i];if(mo(s)){if(s.type!==cn||s.children==="v-if"){if(e)return;e=s}}else return}return e}const cg=n=>{let t;for(const e in n)(e==="class"||e==="style"||Ha(e))&&((t||(t={}))[e]=n[e]);return t},ug=(n,t)=>{const e={};for(const i in n)(!Va(i)||!(i.slice(9)in t))&&(e[i]=n[i]);return e};function hg(n,t,e){const{props:i,children:s,component:r}=n,{props:o,children:a,patchFlag:l}=t,u=r.emitsOptions;if(t.dirs||t.transition)return!0;if(e&&l>=0){if(l&1024)return!0;if(l&16)return i?hh(i,o,u):!!o;if(l&8){const c=t.dynamicProps;for(let h=0;h<c.length;h++){const d=c[h];if(sp(o,i,d)&&!Za(u,d))return!0}}}else return(s||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?hh(i,o,u):!0:!!o;return!1}function hh(n,t,e){const i=Object.keys(t);if(i.length!==Object.keys(n).length)return!0;for(let s=0;s<i.length;s++){const r=i[s];if(!pe(n,r)||sp(t,n,r)&&!Za(e,r))return!0}return!1}function sp(n,t,e){const i=n[e],s=t[e];return e==="style"&&we(i)&&we(s)?!ts(i,s):i!==s}function dg({vnode:n,parent:t,suspense:e},i){for(;t;){const s=t.subTree;if(s.suspense&&s.suspense.activeBranch===n&&(s.suspense.vnode.el=s.el=i,n=s),s===n)(n=t.vnode).el=i,t=t.parent;else break}e&&e.activeBranch===n&&(e.vnode.el=i)}const rp={},op=()=>Object.create(rp),ap=n=>Object.getPrototypeOf(n)===rp;function fg(n,t,e,i=!1){const s={},r=op();n.propsDefaults=Object.create(null),lp(n,t,s,r);for(const o in n.propsOptions[0])o in s||(s[o]=void 0);e?n.props=i?s:x0(s):n.type.props?n.props=s:n.props=r,n.attrs=r}function pg(n,t,e,i){const{props:s,attrs:r,vnode:{patchFlag:o}}=n,a=fe(s),[l]=n.propsOptions;let u=!1;if((i||o>0)&&!(o&16)){if(o&8){const c=n.vnode.dynamicProps;for(let h=0;h<c.length;h++){let d=c[h];if(Za(n.emitsOptions,d))continue;const f=t[d];if(l)if(pe(r,d))f!==r[d]&&(r[d]=f,u=!0);else{const m=Qn(d);s[m]=dc(l,a,m,f,n,!1)}else f!==r[d]&&(r[d]=f,u=!0)}}}else{lp(n,t,s,r)&&(u=!0);let c;for(const h in a)(!t||!pe(t,h)&&((c=Fs(h))===h||!pe(t,c)))&&(l?e&&(e[h]!==void 0||e[c]!==void 0)&&(s[h]=dc(l,a,h,void 0,n,!0)):delete s[h]);if(r!==a)for(const h in r)(!t||!pe(t,h))&&(delete r[h],u=!0)}u&&Li(n.attrs,"set","")}function lp(n,t,e,i){const[s,r]=n.propsOptions;let o=!1,a;if(t)for(let l in t){if(Kr(l))continue;const u=t[l];let c;s&&pe(s,c=Qn(l))?!r||!r.includes(c)?e[c]=u:(a||(a={}))[c]=u:Za(n.emitsOptions,l)||(!(l in i)||u!==i[l])&&(i[l]=u,o=!0)}if(r){const l=fe(e),u=a||De;for(let c=0;c<r.length;c++){const h=r[c];e[h]=dc(s,l,h,u[h],n,!pe(u,h))}}return o}function dc(n,t,e,i,s,r){const o=n[e];if(o!=null){const a=pe(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&ee(l)){const{propsDefaults:u}=s;if(e in u)i=u[e];else{const c=Co(s);i=u[e]=l.call(null,t),c()}}else i=l;s.ce&&s.ce._setProp(e,i)}o[0]&&(r&&!a?i=!1:o[1]&&(i===""||i===Fs(e))&&(i=!0))}return i}const mg=new WeakMap;function cp(n,t,e=!1){const i=e?mg:t.propsCache,s=i.get(n);if(s)return s;const r=n.props,o={},a=[];let l=!1;if(!ee(n)){const c=h=>{l=!0;const[d,f]=cp(h,t,!0);Ye(o,d),f&&a.push(...f)};!e&&t.mixins.length&&t.mixins.forEach(c),n.extends&&c(n.extends),n.mixins&&n.mixins.forEach(c)}if(!r&&!l)return we(n)&&i.set(n,Es),Es;if($t(r))for(let c=0;c<r.length;c++){const h=Qn(r[c]);dh(h)&&(o[h]=De)}else if(r)for(const c in r){const h=Qn(c);if(dh(h)){const d=r[c],f=o[h]=$t(d)||ee(d)?{type:d}:Ye({},d),m=f.type;let _=!1,g=!0;if($t(m))for(let p=0;p<m.length;++p){const T=m[p],b=ee(T)&&T.name;if(b==="Boolean"){_=!0;break}else b==="String"&&(g=!1)}else _=ee(m)&&m.name==="Boolean";f[0]=_,f[1]=g,(_||pe(f,"default"))&&a.push(h)}}const u=[o,a];return we(n)&&i.set(n,u),u}function dh(n){return n[0]!=="$"&&!Kr(n)}const xu=n=>n==="_"||n==="_ctx"||n==="$stable",yu=n=>$t(n)?n.map(ri):[ri(n)],gg=(n,t,e)=>{if(t._n)return t;const i=Wf((...s)=>yu(t(...s)),e);return i._c=!1,i},up=(n,t,e)=>{const i=n._ctx;for(const s in n){if(xu(s))continue;const r=n[s];if(ee(r))t[s]=gg(s,r,i);else if(r!=null){const o=yu(r);t[s]=()=>o}}},hp=(n,t)=>{const e=yu(t);n.slots.default=()=>e},dp=(n,t,e)=>{for(const i in t)(e||!xu(i))&&(n[i]=t[i])},_g=(n,t,e)=>{const i=n.slots=op();if(n.vnode.shapeFlag&32){const s=t._;s?(dp(i,t,e),e&&mf(i,"_",s,!0)):up(t,i)}else t&&hp(n,t)},vg=(n,t,e)=>{const{vnode:i,slots:s}=n;let r=!0,o=De;if(i.shapeFlag&32){const a=t._;a?e&&a===1?r=!1:dp(s,t,e):(r=!t.$stable,up(t,s)),o=t}else t&&(hp(n,t),o={default:1});if(r)for(const a in s)!xu(a)&&o[a]==null&&delete s[a]},fn=bg;function xg(n){return yg(n)}function yg(n,t){const e=Wa();e.__VUE__=!0;const{insert:i,remove:s,patchProp:r,createElement:o,createText:a,createComment:l,setText:u,setElementText:c,parentNode:h,nextSibling:d,setScopeId:f=hi,insertStaticContent:m}=n,_=(A,E,D,M=null,Y=null,F=null,B=void 0,z=null,X=!!E.dynamicChildren)=>{if(A===E)return;A&&!ys(A,E)&&(M=nt(A),It(A,Y,F,!0),A=null),E.patchFlag===-2&&(X=!1,E.dynamicChildren=null),E.dynamicChildren&&A&&A.dynamicChildren&&A.dynamicChildren.hasOnce&&(E.dynamicChildren===Es&&(E.dynamicChildren=[]),E.dynamicChildren.hasOnce=!0);const{type:H,ref:w,shapeFlag:v}=E;switch(H){case Ja:g(A,E,D,M);break;case cn:p(A,E,D,M);break;case io:A==null&&T(E,D,M,B);break;case Zt:G(A,E,D,M,Y,F,B,z,X);break;default:v&1?U(A,E,D,M,Y,F,B,z,X):v&6?K(A,E,D,M,Y,F,B,z,X):(v&64||v&128)&&H.process(A,E,D,M,Y,F,B,z,X,xt)}w!=null&&Y?Qr(w,A&&A.ref,F,E||A,!E):w==null&&A&&A.ref!=null&&Qr(A.ref,null,F,A,!0)},g=(A,E,D,M)=>{if(A==null)i(E.el=a(E.children),D,M);else{const Y=E.el=A.el;E.children!==A.children&&u(Y,E.children)}},p=(A,E,D,M)=>{A==null?i(E.el=l(E.children||""),D,M):E.el=A.el},T=(A,E,D,M)=>{[A.el,A.anchor]=m(A.children,E,D,M,A.el,A.anchor)},b=({el:A,anchor:E},D,M)=>{let Y;for(;A&&A!==E;)Y=d(A),i(A,D,M),A=Y;i(E,D,M)},x=({el:A,anchor:E})=>{let D;for(;A&&A!==E;)D=d(A),s(A),A=D;s(E)},U=(A,E,D,M,Y,F,B,z,X)=>{if(E.type==="svg"?B="svg":E.type==="math"&&(B="mathml"),A==null)P(E,D,M,Y,F,B,z,X);else{const H=A.el&&A.el._isVueCE?A.el:null;try{H&&H._beginPatch(),y(A,E,Y,F,B,z,X)}finally{H&&H._endPatch()}}},P=(A,E,D,M,Y,F,B,z)=>{let X,H;const{props:w,shapeFlag:v,transition:N,dirs:k}=A;if(X=A.el=o(A.type,F,w&&w.is,w),v&8?c(X,A.children):v&16&&L(A.children,X,null,M,Y,gl(A,F),B,z),k&&ls(A,null,M,"created"),I(X,A,A.scopeId,B,M),w){for(const $ in w)$!=="value"&&!Kr($)&&r(X,$,null,w[$],F,M);"value"in w&&r(X,"value",null,w.value,F),(H=w.onVnodeBeforeMount)&&ni(H,M,A)}k&&ls(A,null,M,"beforeMount");const it=Mg(Y,N);it?N.beforeEnter(X):N&&!N.persisted&&(X[wg]=!0),i(X,E,D),((H=w&&w.onVnodeMounted)||it||k)&&fn(()=>{try{H&&ni(H,M,A),it&&N.enter(X),k&&ls(A,null,M,"mounted")}finally{}},Y)},I=(A,E,D,M,Y)=>{if(D&&f(A,D),M)for(let F=0;F<M.length;F++)f(A,M[F]);if(Y){let F=Y.subTree;if(E===F||mp(F.type)&&(F.ssContent===E||F.ssFallback===E)){const B=Y.vnode;I(A,B,B.scopeId,B.slotScopeIds,Y.parent)}}},L=(A,E,D,M,Y,F,B,z,X=0)=>{for(let H=X;H<A.length;H++){const w=A[H]=z?oi(A[H]):ri(A[H]);_(null,w,E,D,M,Y,F,B,z)}},y=(A,E,D,M,Y,F,B)=>{const z=E.el=A.el;let{patchFlag:X,dynamicChildren:H,dirs:w}=E;X|=A.patchFlag&16;const v=A.props||De,N=E.props||De;let k;if(D&&cs(D,!1),(k=N.onVnodeBeforeUpdate)&&ni(k,D,E,A),w&&ls(E,A,D,"beforeUpdate"),D&&cs(D,!0),H&&(!A.dynamicChildren||A.dynamicChildren.length!==H.length)&&(X=0,B=!1,H=null),(v.innerHTML&&N.innerHTML==null||v.textContent&&N.textContent==null)&&c(z,""),H?S(A.dynamicChildren,H,z,D,M,gl(E,Y),F):B||W(A,E,z,null,D,M,gl(E,Y),F,!1),X>0){if(X&16)O(z,v,N,D,Y);else if(X&2&&v.class!==N.class&&r(z,"class",null,N.class,Y),X&4&&r(z,"style",v.style,N.style,Y),X&8){const it=E.dynamicProps;for(let $=0;$<it.length;$++){const gt=it[$],ht=v[gt],wt=N[gt];(wt!==ht||gt==="value")&&r(z,gt,ht,wt,Y,D)}}X&1&&A.children!==E.children&&c(z,E.children)}else!B&&H==null&&O(z,v,N,D,Y);((k=N.onVnodeUpdated)||w)&&fn(()=>{k&&ni(k,D,E,A),w&&ls(E,A,D,"updated")},M)},S=(A,E,D,M,Y,F,B)=>{for(let z=0;z<E.length;z++){const X=A[z],H=E[z],w=X.el||no(X),v=w&&(X.type===Zt||!ys(X,H)||X.shapeFlag&198)?h(w):D;_(X,H,v,null,M,Y,F,B,!0)}},O=(A,E,D,M,Y)=>{if(E!==D){if(E!==De)for(const F in E)!Kr(F)&&!(F in D)&&r(A,F,E[F],null,Y,M);for(const F in D){if(Kr(F))continue;const B=D[F],z=E[F];B!==z&&F!=="value"&&r(A,F,z,B,Y,M)}"value"in D&&r(A,"value",E.value,D.value,Y)}},G=(A,E,D,M,Y,F,B,z,X)=>{const H=E.el=A?A.el:a(""),w=E.anchor=A?A.anchor:a("");let{patchFlag:v,dynamicChildren:N,slotScopeIds:k}=E;k&&(z=z?z.concat(k):k),A==null?(i(H,D,M),i(w,D,M),L(E.children||[],D,w,Y,F,B,z,X)):v>0&&v&64&&N&&A.dynamicChildren&&A.dynamicChildren.length===N.length?(S(A.dynamicChildren,N,D,Y,F,B,z),(E.key!=null||Y&&E===Y.subTree)&&fp(A,E,!0)):W(A,E,D,w,Y,F,B,z,X)},K=(A,E,D,M,Y,F,B,z,X)=>{E.slotScopeIds=z,A==null?E.shapeFlag&512?Y.ctx.activate(E,D,M,B,X):rt(E,D,M,Y,F,B,X):ft(A,E,X)},rt=(A,E,D,M,Y,F,B)=>{const z=A.component=Pg(A,M,Y);if(Ka(A)&&(z.ctx.renderer=xt),Lg(z,!1,B),z.asyncDep){if(Y&&Y.registerDep(z,st,B,F),!A.el){const X=z.subTree=re(cn);p(null,X,E,D),A.placeholder=X.el}}else st(z,A,E,D,Y,F,B)},ft=(A,E,D)=>{const M=E.component=A.component;if(hg(A,E,D))if(M.asyncDep&&!M.asyncResolved){E.el=A.el,E.placeholder=A.placeholder,j(M,E,D);return}else M.next=E,M.update();else E.el=A.el,E.placeholder=A.placeholder,M.vnode=E},st=(A,E,D,M,Y,F,B)=>{const z=()=>{if(A.isMounted){let{next:v,bu:N,u:k,parent:it,vnode:$}=A;{const dt=pp(A);if(dt){v&&(v.el=$.el,j(A,v,B)),dt.asyncDep.then(()=>{const Ct=()=>{A.job.flags&8||(Y&&Y.pendingBranch?fn(Ct,Y):H())};Ct.flags=48,fn(Ct,Y)});return}}let gt=v,ht;cs(A,!1),v?(v.el=$.el,j(A,v,B)):v=$,N&&da(N),(ht=v.props&&v.props.onVnodeBeforeUpdate)&&ni(ht,it,v,$),cs(A,!0);const wt=uh(A),Ot=A.subTree;A.subTree=wt,_(Ot,wt,h(Ot.el||no(Ot)),nt(Ot),A,Y,F),v.el=wt.el,gt===null&&dg(A,wt.el),k&&fn(k,Y),(ht=v.props&&v.props.onVnodeUpdated)&&fn(()=>ni(ht,it,v,$),Y)}else{let v;const{el:N,props:k}=E,{bm:it,m:$,parent:gt,root:ht,type:wt}=A,Ot=to(E);cs(A,!1),it&&da(it),!Ot&&(v=k&&k.onVnodeBeforeMount)&&ni(v,gt,E),cs(A,!0);{ht.ce&&ht.ce._hasShadowRoot()&&ht.ce._injectChildStyle(wt,A.parent?A.parent.type:void 0);const dt=A.subTree=uh(A);_(null,dt,D,M,A,Y,F),E.el=dt.el}if($&&fn($,Y),!Ot&&(v=k&&k.onVnodeMounted)){const dt=E;fn(()=>ni(v,gt,dt),Y)}(E.shapeFlag&256||gt&&to(gt.vnode)&&gt.vnode.shapeFlag&256)&&A.a&&fn(A.a,Y),A.isMounted=!0,E=D=M=null}};A.scope.on();const X=A.effect=new Mf(z);A.scope.off();const H=A.update=X.run.bind(X),w=A.job=X.runIfDirty.bind(X);w.i=A,w.id=A.uid,X.scheduler=()=>qa(w),cs(A,!0),H()},j=(A,E,D)=>{E.component=A;const M=A.vnode.props;A.vnode=E,A.next=null,pg(A,E.props,M,D),vg(A,E.children,D),fi(),zf(A),pi()},W=(A,E,D,M,Y,F,B,z,X=!1)=>{const H=A&&A.children,w=A?A.shapeFlag:0,v=E.children,{patchFlag:N,shapeFlag:k}=E;if(N>0){if(N&128){yt(H,v,D,M,Y,F,B,z,X);return}else if(N&256){ut(H,v,D,M,Y,F,B,z,X);return}}k&8?(w&16&&ot(H,Y,F),v!==H&&c(D,v)):w&16?k&16?yt(H,v,D,M,Y,F,B,z,X):ot(H,Y,F,!0):(w&8&&c(D,""),k&16&&L(v,D,M,Y,F,B,z,X))},ut=(A,E,D,M,Y,F,B,z,X)=>{A=A||Es,E=E||Es;const H=A.length,w=E.length,v=Math.min(H,w);let N;for(N=0;N<v;N++){const k=E[N]=X?oi(E[N]):ri(E[N]);_(A[N],k,D,null,Y,F,B,z,X)}H>w?ot(A,Y,F,!0,!1,v):L(E,D,M,Y,F,B,z,X,v)},yt=(A,E,D,M,Y,F,B,z,X)=>{let H=0;const w=E.length;let v=A.length-1,N=w-1;for(;H<=v&&H<=N;){const k=A[H],it=E[H]=X?oi(E[H]):ri(E[H]);if(ys(k,it))_(k,it,D,null,Y,F,B,z,X);else break;H++}for(;H<=v&&H<=N;){const k=A[v],it=E[N]=X?oi(E[N]):ri(E[N]);if(ys(k,it))_(k,it,D,null,Y,F,B,z,X);else break;v--,N--}if(H>v){if(H<=N){const k=N+1,it=k<w?E[k].el:M;for(;H<=N;)_(null,E[H]=X?oi(E[H]):ri(E[H]),D,it,Y,F,B,z,X),H++}}else if(H>N)for(;H<=v;)It(A[H],Y,F,!0),H++;else{const k=H,it=H,$=new Map;for(H=it;H<=N;H++){const Lt=E[H]=X?oi(E[H]):ri(E[H]);Lt.key!=null&&$.set(Lt.key,H)}let gt,ht=0;const wt=N-it+1;let Ot=!1,dt=0;const Ct=new Array(wt);for(H=0;H<wt;H++)Ct[H]=0;for(H=k;H<=v;H++){const Lt=A[H];if(ht>=wt){It(Lt,Y,F,!0);continue}let Tt;if(Lt.key!=null)Tt=$.get(Lt.key);else for(gt=it;gt<=N;gt++)if(Ct[gt-it]===0&&ys(Lt,E[gt])){Tt=gt;break}Tt===void 0?It(Lt,Y,F,!0):(Ct[Tt-it]=H+1,Tt>=dt?dt=Tt:Ot=!0,_(Lt,E[Tt],D,null,Y,F,B,z,X),ht++)}const Wt=Ot?Sg(Ct):Es;for(gt=Wt.length-1,H=wt-1;H>=0;H--){const Lt=it+H,Tt=E[Lt],ne=E[Lt+1],te=Lt+1<w?ne.el||no(ne):M;Ct[H]===0?_(null,Tt,D,te,Y,F,B,z,X):Ot&&(gt<0||H!==Wt[gt]?bt(Tt,D,te,2):gt--)}}},bt=(A,E,D,M,Y=null)=>{const{el:F,type:B,transition:z,children:X,shapeFlag:H}=A;if(H&6){bt(A.component.subTree,E,D,M);return}if(H&128){A.suspense.move(E,D,M);return}if(H&64){B.move(A,E,D,xt);return}if(B===Zt){i(F,E,D);for(let v=0;v<X.length;v++)bt(X[v],E,D,M);i(A.anchor,E,D);return}if(B===io){b(A,E,D);return}if(M!==2&&H&1&&z)if(M===0)z.persisted&&!F[Tn]?i(F,E,D):(z.beforeEnter(F),i(F,E,D),fn(()=>z.enter(F),Y));else{const{leave:v,delayLeave:N,afterLeave:k}=z,it=()=>{A.ctx.isUnmounted?s(F):i(F,E,D)},$=()=>{const gt=F._isLeaving||!!F[Tn];F._isLeaving&&F[Tn](!0),z.persisted&&!gt?it():v(F,()=>{it(),k&&k()})};N?N(F,it,$):$()}else i(F,E,D)},It=(A,E,D,M=!1,Y=!1)=>{const{type:F,props:B,ref:z,children:X,dynamicChildren:H,shapeFlag:w,patchFlag:v,dirs:N,cacheIndex:k,memo:it}=A;if((v===-2||H&&H.hasOnce)&&(Y=!1),z!=null&&(fi(),Qr(z,null,D,A,!0),pi()),k!=null&&(!A.ctx||A.ctx===E)&&(E.renderCache[k]=void 0),w&256&&E.ctx.deactivate(A))return;const $=w&1&&N,gt=!to(A);let ht;if(gt&&(ht=B&&B.onVnodeBeforeUnmount)&&ni(ht,E,A),w&6)tt(A.component,D,M);else{if(w&128){A.suspense.unmount(D,M);return}$&&ls(A,null,E,"beforeUnmount"),w&64?A.type.remove(A,E,D,xt,M):H&&!H.hasOnce&&(F!==Zt||v>0&&v&64)?ot(H,E,D,!1,!0):(F===Zt&&v&384||!Y&&w&16)&&ot(X,E,D),M&&jt(A)}const wt=it!=null&&k==null;(gt&&(ht=B&&B.onVnodeUnmounted)||$||wt)&&fn(()=>{ht&&ni(ht,E,A),$&&ls(A,null,E,"unmounted"),wt&&(A.el=null)},D)},jt=A=>{const{type:E,el:D,anchor:M,transition:Y}=A,F=E===Zt;if(F&&!Y){mt(D,M);return}if(E===io){x(A),Y&&!Y.persisted&&Y.afterLeave&&Y.afterLeave();return}const B=F?ho(A):A,z=()=>{F?h(D)&&mt(D,M):s(D),Y&&!Y.persisted&&Y.afterLeave&&Y.afterLeave()};if(B&&B.shapeFlag&1&&Y&&!Y.persisted){const{leave:X,delayLeave:H}=Y,w=B.el,v=()=>X(w,z);H?H(w,z,v):v()}else z()},mt=(A,E)=>{let D;for(;A!==E;)D=d(A),s(A),A=D;s(E)},tt=(A,E,D)=>{const{bum:M,scope:Y,job:F,subTree:B,um:z,m:X,a:H}=A;fh(X),fh(H),M&&da(M),Y.stop(),F?(F.flags|=8,It(B,A,E,D)):B&&(B.transition=A.vnode.transition,It(B,A,E,D)),z&&fn(z,E);const w=()=>{A.isUnmounted=!0};w.flags=16,fn(w,E)},ot=(A,E,D,M=!1,Y=!1,F=0)=>{for(let B=F;B<A.length;B++)It(A[B],E,D,M,Y)},nt=A=>{if(A.shapeFlag&6)return nt(A.component.subTree);if(A.shapeFlag&128)return A.suspense.next();const E=d(A.anchor||A.el),D=E&&E[O0];return D?d(D):E},vt=(A,E,D)=>{const M=A&&E._vnode?void 0:A&&A.component?A.component.uid:Rg();L0(()=>{A==null?E._vnode&&It(E._vnode,null,null,!0):_(E._vnode||null,A,E,null,null,null,D),E._vnode=A},M)},xt={p:_,um:It,m:bt,r:jt,mt:rt,mc:L,pc:W,pbc:S,n:nt,o:n};return{render:vt,hydrate:void 0,createApp:rg(vt)}}function gl({type:n,props:t},e){return e==="svg"&&n==="foreignObject"||e==="mathml"&&n==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:e}function cs({effect:n,job:t},e){e?(n.flags|=32,t.flags|=4):(n.flags&=-33,t.flags&=-5)}function Mg(n,t){return(!n||n&&!n.pendingBranch)&&t&&!t.persisted}function fp(n,t,e=!1){const i=n.children,s=t.children;if($t(i)&&$t(s))for(let r=0;r<i.length;r++){const o=i[r];let a=s[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=s[r]=oi(s[r]),a.el=o.el),!e&&a.patchFlag!==-2&&fp(o,a)),a.type===Ja&&(a.patchFlag===-1&&(a=s[r]=oi(a)),a.el=o.el),a.type===io&&(a=s[r]=oi(a),a.el=o.el,a.anchor=o.anchor),a.type===cn&&!a.el&&(a.el=o.el)}}function Sg(n){const t=n.slice(),e=[0];let i,s,r,o,a;const l=n.length;for(i=0;i<l;i++){const u=n[i];if(u!==0){if(s=e[e.length-1],n[s]<u){t[i]=s,e.push(i);continue}for(r=0,o=e.length-1;r<o;)a=r+o>>1,n[e[a]]<u?r=a+1:o=a;u<n[e[r]]&&(r>0&&(t[i]=e[r-1]),e[r]=i)}}for(r=e.length,o=e[r-1];r-- >0;)e[r]=o,o=t[o];return e}function pp(n){const t=n.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:pp(t)}function fh(n){if(n)for(let t=0;t<n.length;t++)n[t].flags|=8}function no(n){if(n.placeholder)return n.placeholder;const t=n.component;if(t)return no(t.subTree);const e=n.suspense;return e&&e.activeBranch?no(e.activeBranch):null}const mp=n=>n.__isSuspense,wg=Symbol("_deferredEnter");function bg(n,t){t&&t.pendingBranch?$t(n)?t.effects.push(...n):t.effects.push(n):P0(n)}const Zt=Symbol.for("v-fgt"),Ja=Symbol.for("v-txt"),cn=Symbol.for("v-cmt"),io=Symbol.for("v-stc"),Ls=[];let Cn=null;function Et(n=!1){Ls.push(Cn=n?null:[])}function gp(){Ls.pop(),Cn=Ls[Ls.length-1]||null}let po=1;function Ca(n,t=!1){po+=n,n<0&&Cn&&t&&(Cn.hasOnce=!0)}function _p(n){return n.dynamicChildren=po>0?Cn||Es:null,gp(),po>0&&Cn&&Cn.push(n),n}function At(n,t,e,i,s,r){return _p(C(n,t,e,i,s,r,!0))}function Qa(n,t,e,i,s){return _p(re(n,t,e,i,s,!0))}function mo(n){return n?n.__v_isVNode===!0:!1}function ys(n,t){return n.type===t.type&&n.key===t.key}const vp=({key:n})=>n??null,ma=({ref:n,ref_key:t,ref_for:e})=>(typeof n=="number"&&(n=""+n),n!=null?ke(n)||rn(n)||ee(n)?{i:zn,r:n,k:t,f:!!e}:n:null);function C(n,t=null,e=null,i=0,s=null,r=n===Zt?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:t,key:t&&vp(t),ref:t&&ma(t),scopeId:Gf,slotScopeIds:null,children:e,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:i,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:zn};return a?(Ra(l,e),r&128&&n.normalize(l)):e&&(l.shapeFlag|=ke(e)?8:16),po>0&&!o&&Cn&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&Cn.push(l),l}const re=Eg;function Eg(n,t=null,e=null,i=0,s=null,r=!1){if((!n||n===Z0)&&(n=cn),mo(n)){const a=ns(n,t,!0);if(e&&Ra(a,e),po>0&&!r&&Cn){const l=a.shapeFlag&6?Cn.indexOf(n):-1;l>-1?Cn[l]=a:Cn.push(a)}return a.patchFlag=-2,a}if(Ng(n)&&(n=n.__vccOpts),t){t=Tg(t);let{class:a,style:l}=t;a&&!ke(a)&&(t.class=Yt(a)),we(l)&&(vu(l)&&!$t(l)&&(l=Ye({},l)),t.style=Rn(l))}const o=ke(n)?1:mp(n)?128:ja(n)?64:we(n)?4:ee(n)?2:0;return C(n,t,e,i,s,o,r,!0)}function Tg(n){return n?vu(n)?Ye({},n):ap(n)?Ye({},n[bp]||n):n:null}function ns(n,t,e=!1,i=!1){const{props:s,ref:r,patchFlag:o,children:a,transition:l}=n,u=t?Ag(s||{},t):s,c={__v_isVNode:!0,__v_skip:!0,type:n.type,props:u,key:u&&vp(u),ref:t&&t.ref?e&&r?$t(r)?r.concat(ma(t)):[r,ma(t)]:ma(t):r,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:t&&n.type!==Zt?o===-1?16:o|16:o,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&ns(n.ssContent),ssFallback:n.ssFallback&&ns(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce,cacheIndex:n.cacheIndex};return l&&i&&Ps(c,l.clone(c)),c}function Gt(n=" ",t=0){return re(Ja,null,n,t)}function xp(n,t){const e=re(io,null,n);return e.staticCount=t,e}function _e(n="",t=!1){return t?(Et(),Qa(cn,null,n)):re(cn,null,n)}function ri(n){return n==null||typeof n=="boolean"?re(cn):$t(n)?re(Zt,null,n.slice()):mo(n)?oi(n):re(Ja,null,String(n))}function oi(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:ns(n)}function Ra(n,t){let e=0;const{shapeFlag:i}=n;if(t==null)t=null;else if($t(t))e=16;else if(typeof t=="object")if(i&65){const s=t.default;s&&(s._c&&(s._d=!1),Ra(n,s()),s._c&&(s._d=!0));return}else{e=32;const s=t._;!s&&!ap(t)?t._ctx=zn:s===3&&zn&&(zn.slots._===1?t._=1:(t._=2,n.patchFlag|=1024))}else if(ee(t)){if(i&65){Ra(n,{default:t});return}t={default:t,_ctx:zn},e=32}else t=String(t),i&64?(e=16,t=[Gt(t)]):e=8;n.children=t,n.shapeFlag|=e}function Ag(...n){const t={};for(let e=0;e<n.length;e++){const i=n[e];for(const s in i)if(s==="class")t.class!==i.class&&(t.class=Yt([t.class,i.class]));else if(s==="style")t.style=Rn([t.style,i.style]);else if(Ha(s)){const r=t[s],o=i[s];o&&r!==o&&!($t(r)&&r.includes(o))?t[s]=r?[].concat(r,o):o:o==null&&r==null&&!Va(s)&&(t[s]=o)}else s!==""&&(t[s]=i[s])}return t}function ni(n,t,e,i=null){Hn(n,t,7,[e,i])}const Cg=ep();let yp=0;function Rg(){return yp}function Pg(n,t,e){const i=n.type,s=(t?t.appContext:n.appContext)||Cg,r={uid:yp++,vnode:n,type:i,parent:t,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new xf(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(s.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:cp(i,s),emitsOptions:np(i,s),emit:null,emitted:null,propsDefaults:De,inheritAttrs:i.inheritAttrs,ctx:De,data:De,props:De,attrs:De,slots:De,refs:De,setupState:De,setupContext:null,suspense:e,suspenseId:e?e.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=t?t.root:r,r.emit=ag.bind(null,r),n.ce&&n.ce(r),r}let gn=null;const Mp=()=>gn||zn;let Pa,go;{const n=Wa(),t=(e,i)=>{let s;return(s=n[e])||(s=n[e]=[]),s.push(i),r=>{s.length>1?s.forEach(o=>o(r)):s[0](r)}};Pa=t("__VUE_INSTANCE_SETTERS__",e=>gn=e),go=t("__VUE_SSR_SETTERS__",e=>_o=e)}const Co=n=>{const t=gn;return Pa(n),n.scope.on(),()=>{n.scope.off(),Pa(t)}},ph=()=>{gn&&gn.scope.off(),Pa(null)};function Sp(n){return n.vnode.shapeFlag&4}let _o=!1;function Lg(n,t=!1,e=!1){t&&go(t);const{props:i,children:s}=n.vnode,r=Sp(n);fg(n,i,r,t),_g(n,s,e||t);const o=r?Dg(n,t):void 0;return t&&go(!1),o}function Dg(n,t){const e=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,J0);const{setup:i}=e;if(i){fi();const s=n.setupContext=i.length>1?Ug(n):null,r=Co(n),o=Ao(i,n,0,[n.props,s]),a=hf(o);if(pi(),r(),(a||n.sp)&&!to(n)&&Zf(n),a){if(o.then(ph,ph),t)return o.then(l=>{go(!0);try{mh(n,l,t)}finally{go(!1)}}).catch(l=>{Ya(l,n,0,void 0,!0),n.ssrRender=(u,c)=>c("<!---->")});n.asyncDep=o}else mh(n,o)}else wp(n)}function mh(n,t,e){ee(t)?n.type.__ssrInlineRender?n.ssrRender=t:n.render=t:we(t)&&(n.setupState=Of(t)),wp(n)}function wp(n,t,e){const i=n.type;n.render||(n.render=i.render||hi);{const s=Co(n);fi();try{Q0(n)}finally{pi(),s()}}}const bp=Symbol(),Ig={get(n,t){return sn(n,"get",""),t===bp?n:n[t]}};function Ug(n){const t=e=>{n.exposed=e||{}};return{attrs:new Proxy(n.attrs,Ig),slots:n.slots,emit:n.emit,expose:t}}function tl(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(Of(y0(n.exposed)),{get(t,e){if(e in t)return t[e];if(e in eo)return eo[e](n)},has(t,e){return e in t||e in eo}})):n.proxy}function Ng(n){return ee(n)&&"__vccOpts"in n}const Ie=(n,t)=>E0(n,t,_o);function Og(n,t,e){try{Ca(-1);const i=arguments.length;return i===2?we(t)&&!$t(t)?mo(t)?re(n,null,[t]):re(n,t):re(n,null,t):(i>3?e=Array.prototype.slice.call(arguments,2):i===3&&mo(e)&&(e=[e]),re(n,t,e))}finally{Ca(1)}}const Fg="3.5.48";/**
* @vue/runtime-dom v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let fc;const gh=typeof window<"u"&&window.trustedTypes;if(gh)try{fc=gh.createPolicy("vue",{createHTML:n=>n})}catch{}const Ep=fc?n=>fc.createHTML(n):n=>n,kg="http://www.w3.org/2000/svg",Bg="http://www.w3.org/1998/Math/MathML",Ri=typeof document<"u"?document:null,_h=Ri&&Ri.createElement("template"),zg={insert:(n,t,e)=>{t.insertBefore(n,e||null)},remove:n=>{const t=n.parentNode;t&&t.removeChild(n)},createElement:(n,t,e,i)=>{const s=t==="svg"?Ri.createElementNS(kg,n):t==="mathml"?Ri.createElementNS(Bg,n):e?Ri.createElement(n,{is:e}):Ri.createElement(n);return n==="select"&&i&&i.multiple!=null&&s.setAttribute("multiple",i.multiple),s},createText:n=>Ri.createTextNode(n),createComment:n=>Ri.createComment(n),setText:(n,t)=>{n.nodeValue=t},setElementText:(n,t)=>{n.textContent=t},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>Ri.querySelector(n),setScopeId(n,t){n.setAttribute(t,"")},insertStaticContent(n,t,e,i,s,r){const o=e?e.previousSibling:t.lastChild;if(s&&(s===r||s.nextSibling))for(;t.insertBefore(s.cloneNode(!0),e),!(s===r||!(s=s.nextSibling)););else{_h.innerHTML=Ep(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const a=_h.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}t.insertBefore(a,e)}return[o?o.nextSibling:t.firstChild,e?e.previousSibling:t.lastChild]}},zi="transition",Ur="animation",vo=Symbol("_vtc"),Tp={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Hg=Ye({},Yf,Tp),Vg=n=>(n.displayName="Transition",n.props=Hg,n),Gg=Vg((n,{slots:t})=>Og(B0,Wg(n),t)),us=(n,t=[])=>{$t(n)?n.forEach(e=>e(...t)):n&&n(...t)},vh=n=>n?$t(n)?n.some(t=>t.length>1):n.length>1:!1;function Wg(n){const t={};for(const G in n)G in Tp||(t[G]=n[G]);if(n.css===!1)return t;const{name:e="v",type:i,duration:s,enterFromClass:r=`${e}-enter-from`,enterActiveClass:o=`${e}-enter-active`,enterToClass:a=`${e}-enter-to`,appearFromClass:l=r,appearActiveClass:u=o,appearToClass:c=a,leaveFromClass:h=`${e}-leave-from`,leaveActiveClass:d=`${e}-leave-active`,leaveToClass:f=`${e}-leave-to`}=n,m=$g(s),_=m&&m[0],g=m&&m[1],{onBeforeEnter:p,onEnter:T,onEnterCancelled:b,onLeave:x,onLeaveCancelled:U,onBeforeAppear:P=p,onAppear:I=T,onAppearCancelled:L=b}=t,y=(G,K,rt,ft)=>{G._enterResolve=void 0,G._enterCancelled=ft,hs(G,K?c:a),hs(G,K?u:o),rt&&rt()},S=(G,K)=>{G._leaveResolve=void 0,G._isLeaving=!1,hs(G,h),hs(G,f),hs(G,d),K&&K()},O=G=>(K,rt)=>{const ft=G?I:T,st=()=>{K._enterResolve===st&&y(K,G,rt)};K._enterResolve=st,us(ft,[K,st]),xh(()=>{hs(K,G?l:r),K._enterResolve===st&&(yi(K,G?c:a),vh(ft)||yh(K,i,_,st))})};return Ye(t,{onBeforeEnter(G){us(p,[G]),yi(G,r),yi(G,o)},onBeforeAppear(G){us(P,[G]),yi(G,l),yi(G,u)},onEnter:O(!1),onAppear:O(!0),onLeave(G,K){G._isLeaving=!0;const rt=()=>{G._leaveResolve===rt&&S(G,K)};G._leaveResolve=rt,yi(G,h),G._enterCancelled?(yi(G,d),wh(G)):(wh(G),yi(G,d)),xh(()=>{G._leaveResolve===rt&&(hs(G,h),yi(G,f),vh(x)||yh(G,i,g,rt))}),us(x,[G,rt])},onEnterCancelled(G){y(G,!1,void 0,!0),us(b,[G])},onAppearCancelled(G){y(G,!0,void 0,!0),us(L,[G])},onLeaveCancelled(G){S(G),us(U,[G])}})}function $g(n){if(n==null)return null;if(we(n))return[_l(n.enter),_l(n.leave)];{const t=_l(n);return[t,t]}}function _l(n){return $m(n)}function yi(n,t){t.split(/\s+/).forEach(e=>e&&n.classList.add(e)),(n[vo]||(n[vo]=new Set)).add(t)}function hs(n,t){t.split(/\s+/).forEach(i=>i&&n.classList.remove(i));const e=n[vo];e&&(e.delete(t),e.size||(n[vo]=void 0))}function xh(n){requestAnimationFrame(()=>{requestAnimationFrame(n)})}let Xg=0;function yh(n,t,e,i){const s=n._endId=++Xg,r=()=>{s===n._endId&&i()};if(e!=null)return setTimeout(r,e);const{type:o,timeout:a,propCount:l}=Yg(n,t);if(!o)return i();const u=o+"end";let c=0;const h=()=>{n.removeEventListener(u,d),r()},d=f=>{f.target===n&&++c>=l&&h()};setTimeout(()=>{c<l&&h()},a+1),n.addEventListener(u,d)}function Yg(n,t){const e=window.getComputedStyle(n),i=m=>(e[m]||"").split(", "),s=i(`${zi}Delay`),r=i(`${zi}Duration`),o=Mh(s,r),a=i(`${Ur}Delay`),l=i(`${Ur}Duration`),u=Mh(a,l);let c=null,h=0,d=0;t===zi?o>0&&(c=zi,h=o,d=r.length):t===Ur?u>0&&(c=Ur,h=u,d=l.length):(h=Math.max(o,u),c=h>0?o>u?zi:Ur:null,d=c?c===zi?r.length:l.length:0);const f=c===zi&&/\b(?:transform|all)(?:,|$)/.test(i(`${zi}Property`).toString());return{type:c,timeout:h,propCount:d,hasTransform:f}}function Mh(n,t){for(;n.length<t.length;)n=n.concat(n);return Math.max(...t.map((e,i)=>Sh(e)+Sh(n[i])))}function Sh(n){return n==="auto"?0:Number(n.slice(0,-1).replace(",","."))*1e3}function wh(n){return(n?n.ownerDocument:document).body.offsetHeight}function qg(n,t,e){const i=n[vo];i&&(t=(t?[t,...i]:[...i]).join(" ")),t==null?n.removeAttribute("class"):e?n.setAttribute("class",t):n.className=t}const La=Symbol("_vod"),Ap=Symbol("_vsh"),Mi={name:"show",beforeMount(n,{value:t},e){n[La]=jg(n,e);const{transition:i}=e;i&&t?i.beforeEnter(n):Nr(n,t)},mounted(n,{value:t},{transition:e}){e&&t&&e.enter(n)},updated(n,{value:t,oldValue:e},{transition:i}){!t!=!e&&(i?t?(i.beforeEnter(n),Nr(n,!0),i.enter(n)):i.leave(n,()=>{Nr(n,!1)}):Nr(n,t))},beforeUnmount(n,{value:t}){Nr(n,t)}};function Nr(n,t){n.style.display=t?n[La]:"none",n[Ap]=!t}let Oo;function jg(n,{props:t}){let e=n.style.display;const i=t&&t.style;return e==="none"&&i&&(Cp(Oo||(Oo=document.createElement("div")),null,i),e=Oo.style.display,Oo.style.cssText=""),e==="none"?"":e}const Kg=Symbol(""),Zg=/(?:^|;)\s*display\s*:/;function Cp(n,t,e){const i=n.style,s=ke(e);let r=!1;if(e&&!s){if(t)if(ke(t))for(const o of t.split(";")){const a=o.slice(0,o.indexOf(":")).trim();e[a]==null&&Yr(i,a,"")}else for(const o in t)e[o]==null&&Yr(i,o,"");for(const o in e){o==="display"&&(r=!0);const a=e[o];a!=null?Qg(n,o,!ke(t)&&t?t[o]:void 0,a)||Yr(i,o,a):Yr(i,o,"")}}else if(s){if(t!==e){const o=i[Kg];o&&(e+=";"+o),i.cssText=e,r=Zg.test(e)}}else t&&n.removeAttribute("style");La in n&&((!s||t!==e)&&(n[La]=r?i.display:""),n[Ap]&&(i.display="none"))}const Fo=/\s*!important$/;function Yr(n,t,e){if($t(e))e.forEach(i=>Yr(n,t,i));else if(e==null&&(e=""),t.startsWith("--"))Fo.test(e)?n.setProperty(t,e.replace(Fo,""),"important"):n.setProperty(t,e);else{const i=Jg(n,t);Fo.test(e)?n.setProperty(Fs(i),e.replace(Fo,""),"important"):n[i]=e}}const bh=["Webkit","Moz","ms"],vl={};function Jg(n,t){const e=vl[t];if(e)return e;let i=Qn(t);if(i!=="filter"&&i in n)return vl[t]=i;i=pf(i);for(let s=0;s<bh.length;s++){const r=bh[s]+i;if(r in n)return vl[t]=r}return t}function Qg(n,t,e,i){return n.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&ke(i)&&e===i}const Eh="http://www.w3.org/1999/xlink";function Th(n,t,e,i,s,r=Zm(t)){i&&t.startsWith("xlink:")?e==null?n.removeAttributeNS(Eh,t.slice(6,t.length)):n.setAttributeNS(Eh,t,e):e==null||r&&!gf(e)?n.removeAttribute(t):n.setAttribute(t,r?"":di(e)?String(e):e)}function Ah(n,t,e,i,s){if(t==="innerHTML"||t==="textContent"){e!=null&&(n[t]=t==="innerHTML"?Ep(e):e);return}const r=n.tagName;if(t==="value"&&r!=="PROGRESS"&&!r.includes("-")){const a=r==="OPTION"?n.getAttribute("value")||"":n.value,l=e==null?n.type==="checkbox"?"on":"":String(e);(a!==l||!("_value"in n))&&(n.value=l),e==null&&n.removeAttribute(t),n._value=e;return}let o=!1;if(e===""||e==null){const a=typeof n[t];a==="boolean"?e=gf(e):e==null&&a==="string"?(e="",o=!0):a==="number"&&(e=0,o=!0)}try{n[t]=e}catch{}o&&n.removeAttribute(s||t)}function Rp(n,t,e,i){n.addEventListener(t,e,i)}function t_(n,t,e,i){n.removeEventListener(t,e,i)}const Ch=Symbol("_vei");function e_(n,t,e,i,s=null){const r=n[Ch]||(n[Ch]={}),o=r[t];if(i&&o)o.value=i;else{const[a,l]=s_(t);if(i){const u=r[t]=a_(i,s);Rp(n,a,u,l)}else o&&(t_(n,a,o,l),r[t]=void 0)}}const n_=/(Once|Passive|Capture)$/,i_=/^on:?(?:Once|Passive|Capture)$/;function s_(n){let t,e;for(;(e=n.match(n_))&&!i_.test(n);)t||(t={}),n=n.slice(0,n.length-e[1].length),t[e[1].toLowerCase()]=!0;return[n[2]===":"?n.slice(3):Fs(n.slice(2)),t]}let xl=0;const r_=Promise.resolve(),o_=()=>xl||(r_.then(()=>xl=0),xl=Date.now());function a_(n,t){const e=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=e.attached)return;const s=e.value;if($t(s)){const r=i.stopImmediatePropagation;i.stopImmediatePropagation=()=>{r.call(i),i._stopped=!0};const o=s.slice(),a=[i];for(let l=0;l<o.length&&!i._stopped;l++){const u=o[l];u&&Hn(u,t,5,a)}}else Hn(s,t,5,[i])};return e.value=n,e.attached=o_(),e}const Rh=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,l_=(n,t,e,i,s,r)=>{const o=s==="svg";t==="class"?qg(n,i,o):t==="style"?Cp(n,e,i):Ha(t)?Va(t)||e_(n,t,e,i,r):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):c_(n,t,i,o))?(Ah(n,t,i),!n.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&Th(n,t,i,o,r,t!=="value")):n._isVueCE&&(u_(n,t)||n._def.__asyncLoader&&(/[A-Z]/.test(t)||!ke(i)))?Ah(n,Qn(t),i,r,t):(t==="true-value"?n._trueValue=i:t==="false-value"&&(n._falseValue=i),Th(n,t,i,o))};function c_(n,t,e,i){if(i)return!!(t==="innerHTML"||t==="textContent"||t in n&&Rh(t)&&ee(e));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&n.tagName==="IFRAME"||t==="form"||t==="list"&&n.tagName==="INPUT"||t==="type"&&n.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const s=n.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return Rh(t)&&ke(e)?!1:t in n}function u_(n,t){const e=n._def.props;if(!e)return!1;const i=Qn(t);return Array.isArray(e)?e.some(s=>Qn(s)===i):Object.keys(e).some(s=>Qn(s)===i)}const Ph=n=>{const t=n.props["onUpdate:modelValue"]||!1;return $t(t)?e=>da(t,e):t},yl=Symbol("_assign"),Pp={deep:!0,created(n,{value:t,modifiers:{number:e}},i){n._modelValue=t,Rp(n,"change",()=>{const s=Array.prototype.filter.call(n.options,l=>l.selected).map(l=>e?hu(Da(l)):Da(l)),r=n.multiple,o=r?Ds(n._modelValue)?new Set(s):s:s[0],a=n._pendingValue=[r,r?$t(o)?s.slice():s:o];try{n[yl](o)}finally{kf(()=>{n._pendingValue===a&&(n._pendingValue=void 0)})}}),n[yl]=Ph(i)},mounted(n,{value:t,modifiers:{number:e}}){Lh(n,t,e)},beforeUpdate(n,{value:t},e){n._modelValue=t,n[yl]=Ph(e)},updated(n,{value:t,modifiers:{number:e}}){const i=n._pendingValue;n._pendingValue=void 0,(!i||i[0]!==n.multiple||!h_(t,i[1],i[0]))&&Lh(n,t,e)}};function h_(n,t,e){if(!e||$t(n))return ts(n,t);if(Ds(n)){if(n.size!==t.length)return!1;for(const i of t)if(!n.has(i))return!1;return!0}return!1}function Lh(n,t,e=!1){const i=n.multiple,s=$t(t);if(!(i&&!s&&!Ds(t))){for(let r=0,o=n.options.length;r<o;r++){const a=n.options[r],l=Da(a);if(i)if(s){const u=typeof l;u==="string"||u==="number"?a.selected=t.some(c=>String(c)===String(l)):a.selected=t0(t,l)>-1}else a.selected=t.has(l)||e&&typeof l=="string"&&t.has(hu(l));else if(ts(Da(a),t)){n.selectedIndex!==r&&(n.selectedIndex=r);return}}!i&&n.selectedIndex!==-1&&(n.selectedIndex=-1)}}function Da(n){return"_value"in n?n._value:n.value}const d_=["ctrl","shift","alt","meta"],f_={stop:n=>n.stopPropagation(),prevent:n=>n.preventDefault(),self:n=>n.target!==n.currentTarget,ctrl:n=>!n.ctrlKey,shift:n=>!n.shiftKey,alt:n=>!n.altKey,meta:n=>!n.metaKey,left:n=>"button"in n&&n.button!==0,middle:n=>"button"in n&&n.button!==1,right:n=>"button"in n&&n.button!==2,exact:(n,t)=>d_.some(e=>n[`${e}Key`]&&!t.includes(e))},pc=(n,t)=>{if(!n)return n;const e=n._withMods||(n._withMods={}),i=t.join(".");return e[i]||(e[i]=((s,...r)=>{for(let o=0;o<t.length;o++){const a=f_[t[o]];if(a&&a(s,t))return}return n(s,...r)}))},p_=Ye({patchProp:l_},zg);let Dh;function m_(){return Dh||(Dh=xg(p_))}const g_=((...n)=>{const t=m_().createApp(...n),{mount:e}=t;return t.mount=i=>{const s=v_(i);if(!s)return;const r=t._component;!ee(r)&&!r.render&&!r.template&&(r.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const o=e(s,!1,__(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),o},t});function __(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function v_(n){return ke(n)?document.querySelector(n):n}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Mu="171",fr={ROTATE:0,DOLLY:1,PAN:2},lr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},x_=0,Ih=1,y_=2,Lp=1,Dp=2,Ci=3,is=0,_n=1,An=2,Ji=0,pr=1,Ia=2,Uh=3,Nh=4,M_=5,Ms=100,S_=101,w_=102,b_=103,E_=104,T_=200,A_=201,C_=202,R_=203,mc=204,gc=205,P_=206,L_=207,D_=208,I_=209,U_=210,N_=211,O_=212,F_=213,k_=214,_c=0,vc=1,xc=2,vr=3,yc=4,Mc=5,Sc=6,wc=7,Ip=0,B_=1,z_=2,Qi=0,H_=1,V_=2,G_=3,Su=4,W_=5,$_=6,X_=7,Up=300,xr=301,yr=302,bc=303,Ec=304,el=306,Tc=1e3,Ts=1001,Ac=1002,Ln=1003,Y_=1004,ko=1005,ci=1006,Ml=1007,As=1008,Fi=1009,Np=1010,Op=1011,xo=1012,wu=1013,Is=1014,ui=1015,Ro=1016,bu=1017,Eu=1018,Mr=1020,Fp=35902,kp=1021,Bp=1022,Jn=1023,zp=1024,Hp=1025,mr=1026,Sr=1027,Tu=1028,Au=1029,Vp=1030,Cu=1031,Ru=1033,ga=33776,_a=33777,va=33778,xa=33779,Cc=35840,Rc=35841,Pc=35842,Lc=35843,Dc=36196,Ic=37492,Uc=37496,Nc=37808,Oc=37809,Fc=37810,kc=37811,Bc=37812,zc=37813,Hc=37814,Vc=37815,Gc=37816,Wc=37817,$c=37818,Xc=37819,Yc=37820,qc=37821,ya=36492,jc=36494,Kc=36495,Gp=36283,Zc=36284,Jc=36285,Qc=36286,q_=3200,j_=3201,Wp=0,K_=1,ji="",Bn="srgb",wr="srgb-linear",Ua="linear",Ae="srgb",Gs=7680,Oh=519,Z_=512,J_=513,Q_=514,$p=515,tv=516,ev=517,nv=518,iv=519,Fh=35044,kh="300 es",Ii=2e3,Na=2001;class ks{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bh=1234567;const so=Math.PI/180,yo=180/Math.PI;function Bs(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function oe(n,t,e){return Math.max(t,Math.min(e,n))}function Pu(n,t){return(n%t+t)%t}function sv(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function rv(n,t,e){return n!==t?(e-n)/(t-n):0}function ro(n,t,e){return(1-e)*n+e*t}function ov(n,t,e,i){return ro(n,t,1-Math.exp(-e*i))}function av(n,t=1){return t-Math.abs(Pu(n,t*2)-t)}function lv(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function cv(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function uv(n,t){return n+Math.floor(Math.random()*(t-n+1))}function hv(n,t){return n+Math.random()*(t-n)}function dv(n){return n*(.5-Math.random())}function fv(n){n!==void 0&&(Bh=n);let t=Bh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pv(n){return n*so}function mv(n){return n*yo}function gv(n){return(n&n-1)===0&&n!==0}function _v(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function vv(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function xv(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),u=r((t+i)/2),c=o((t+i)/2),h=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*c,l*h,l*d,a*u);break;case"YZY":n.set(l*d,a*c,l*h,a*u);break;case"ZXZ":n.set(l*h,l*d,a*c,a*u);break;case"XZX":n.set(a*c,l*m,l*f,a*u);break;case"YXY":n.set(l*f,a*c,l*m,a*u);break;case"ZYZ":n.set(l*m,l*f,a*c,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function or(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function dn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Po={DEG2RAD:so,RAD2DEG:yo,generateUUID:Bs,clamp:oe,euclideanModulo:Pu,mapLinear:sv,inverseLerp:rv,lerp:ro,damp:ov,pingpong:av,smoothstep:lv,smootherstep:cv,randInt:uv,randFloat:hv,randFloatSpread:dv,seededRandom:fv,degToRad:pv,radToDeg:mv,isPowerOfTwo:gv,ceilPowerOfTwo:_v,floorPowerOfTwo:vv,setQuaternionFromProperEuler:xv,normalize:dn,denormalize:or};class Pt{constructor(t=0,e=0){Pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class se{constructor(t,e,i,s,r,o,a,l,u){se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,u)}set(t,e,i,s,r,o,a,l,u){const c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],d=i[2],f=i[5],m=i[8],_=s[0],g=s[3],p=s[6],T=s[1],b=s[4],x=s[7],U=s[2],P=s[5],I=s[8];return r[0]=o*_+a*T+l*U,r[3]=o*g+a*b+l*P,r[6]=o*p+a*x+l*I,r[1]=u*_+c*T+h*U,r[4]=u*g+c*b+h*P,r[7]=u*p+c*x+h*I,r[2]=d*_+f*T+m*U,r[5]=d*g+f*b+m*P,r[8]=d*p+f*x+m*I,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8];return e*o*c-e*a*u-i*r*c+i*a*l+s*r*u-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=c*o-a*u,d=a*l-c*r,f=u*r-o*l,m=e*h+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=h*_,t[1]=(s*u-c*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(c*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*l-u*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*o+u*a)+o+t,-s*u,s*l,-s*(-u*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Sl.makeScale(t,e)),this}rotate(t){return this.premultiply(Sl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Sl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Sl=new se;function Xp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Oa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function yv(){const n=Oa("canvas");return n.style.display="block",n}const zh={};function ar(n){n in zh||(zh[n]=!0,console.warn(n))}function Mv(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Sv(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function wv(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Hh=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vh=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bv(){const n={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ae&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ae&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?Ua:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[wr]:{primaries:t,whitePoint:i,transfer:Ua,toXYZ:Hh,fromXYZ:Vh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:t,whitePoint:i,transfer:Ae,toXYZ:Hh,fromXYZ:Vh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),n}const ge=bv();function Oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function gr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ws;class Ev{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ws===void 0&&(Ws=Oa("canvas")),Ws.width=t.width,Ws.height=t.height;const i=Ws.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ws}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Oa("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Oi(e[i]/255)*255):e[i]=Oi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Tv=0;class Yp{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tv++}),this.uuid=Bs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wl(s[o].image)):r.push(wl(s[o]))}else r=wl(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function wl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ev.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Av=0;class vn extends ks{constructor(t=vn.DEFAULT_IMAGE,e=vn.DEFAULT_MAPPING,i=Ts,s=Ts,r=ci,o=As,a=Jn,l=Fi,u=vn.DEFAULT_ANISOTROPY,c=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Av++}),this.uuid=Bs(),this.name="",this.source=new Yp(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Up)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tc:t.x=t.x-Math.floor(t.x);break;case Ts:t.x=t.x<0?0:1;break;case Ac:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tc:t.y=t.y-Math.floor(t.y);break;case Ts:t.y=t.y<0?0:1;break;case Ac:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Up;vn.DEFAULT_ANISOTROPY=1;class Pe{constructor(t=0,e=0,i=0,s=1){Pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,u=l[0],c=l[4],h=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+_)<.1&&Math.abs(m+g)<.1&&Math.abs(u+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(u+1)/2,x=(f+1)/2,U=(p+1)/2,P=(c+d)/4,I=(h+_)/4,L=(m+g)/4;return b>x&&b>U?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=P/i,r=I/i):x>U?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=P/s,r=L/s):U<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),i=I/r,s=L/r),this.set(i,s,r,e),this}let T=Math.sqrt((g-m)*(g-m)+(h-_)*(h-_)+(d-c)*(d-c));return Math.abs(T)<.001&&(T=1),this.x=(g-m)/T,this.y=(h-_)/T,this.z=(d-c)/T,this.w=Math.acos((u+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cv extends ks{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new vn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Yp(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Us extends Cv{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class qp extends vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rv extends vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ns{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],u=i[s+1],c=i[s+2],h=i[s+3];const d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=u,t[e+2]=c,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(h!==_||l!==d||u!==f||c!==m){let g=1-a;const p=l*d+u*f+c*m+h*_,T=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const U=Math.sqrt(b),P=Math.atan2(U,p*T);g=Math.sin(g*P)/U,a=Math.sin(a*P)/U}const x=a*T;if(l=l*g+d*x,u=u*g+f*x,c=c*g+m*x,h=h*g+_*x,g===1-a){const U=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=U,u*=U,c*=U,h*=U}}t[e]=l,t[e+1]=u,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],u=i[s+2],c=i[s+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+c*h+l*f-u*d,t[e+1]=l*m+c*d+u*h-a*f,t[e+2]=u*m+c*f+a*d-l*h,t[e+3]=c*m-a*h-l*d-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(s/2),h=a(r/2),d=l(i/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*c*h+u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h-d*f*m;break;case"YXZ":this._x=d*c*h+u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h+d*f*m;break;case"ZXY":this._x=d*c*h-u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h-d*f*m;break;case"ZYX":this._x=d*c*h-u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h+d*f*m;break;case"YZX":this._x=d*c*h+u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h-d*f*m;break;case"XZY":this._x=d*c*h-u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],u=e[2],c=e[6],h=e[10],d=i+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-u)*f,this._z=(o-s)*f}else if(i>a&&i>h){const f=2*Math.sqrt(1+i-a-h);this._w=(c-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+u)/f}else if(a>h){const f=2*Math.sqrt(1+a-i-h);this._w=(r-u)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+u)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,u=e._z,c=e._w;return this._x=i*c+o*a+s*u-r*l,this._y=s*c+o*l+r*a-i*u,this._z=r*c+o*u+i*l-s*a,this._w=o*c-i*a-s*l-r*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const u=Math.sqrt(l),c=Math.atan2(u,a),h=Math.sin((1-e)*c)/u,d=Math.sin(e*c)/u;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(t=0,e=0,i=0){V.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,u=2*(o*s-a*i),c=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*u+o*h-a*c,this.y=i+l*c+a*u-r*h,this.z=s+l*h+r*c-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return bl.copy(this).projectOnVector(t),this.sub(bl)}reflect(t){return this.sub(bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const bl=new V,Gh=new Ns;class zs{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bo.copy(i.boundingBox)),Bo.applyMatrix4(t.matrixWorld),this.union(Bo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Or),zo.subVectors(this.max,Or),$s.subVectors(t.a,Or),Xs.subVectors(t.b,Or),Ys.subVectors(t.c,Or),Hi.subVectors(Xs,$s),Vi.subVectors(Ys,Xs),ds.subVectors($s,Ys);let e=[0,-Hi.z,Hi.y,0,-Vi.z,Vi.y,0,-ds.z,ds.y,Hi.z,0,-Hi.x,Vi.z,0,-Vi.x,ds.z,0,-ds.x,-Hi.y,Hi.x,0,-Vi.y,Vi.x,0,-ds.y,ds.x,0];return!El(e,$s,Xs,Ys,zo)||(e=[1,0,0,0,1,0,0,0,1],!El(e,$s,Xs,Ys,zo))?!1:(Ho.crossVectors(Hi,Vi),e=[Ho.x,Ho.y,Ho.z],El(e,$s,Xs,Ys,zo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Si=[new V,new V,new V,new V,new V,new V,new V,new V],Wn=new V,Bo=new zs,$s=new V,Xs=new V,Ys=new V,Hi=new V,Vi=new V,ds=new V,Or=new V,zo=new V,Ho=new V,fs=new V;function El(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){fs.fromArray(n,r);const a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=t.dot(fs),u=e.dot(fs),c=i.dot(fs);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const Pv=new zs,Fr=new V,Tl=new V;class Cr{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Pv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fr.subVectors(t,this.center);const e=Fr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Fr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fr.copy(t.center).add(Tl)),this.expandByPoint(Fr.copy(t.center).sub(Tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wi=new V,Al=new V,Vo=new V,Gi=new V,Cl=new V,Go=new V,Rl=new V;class Lu{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Al.copy(t).add(e).multiplyScalar(.5),Vo.copy(e).sub(t).normalize(),Gi.copy(this.origin).sub(Al);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Vo),a=Gi.dot(this.direction),l=-Gi.dot(Vo),u=Gi.lengthSq(),c=Math.abs(1-o*o);let h,d,f,m;if(c>0)if(h=o*l-a,d=o*a-l,m=r*c,h>=0)if(d>=-m)if(d<=m){const _=1/c;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+u}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+u;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+u;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+u):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+u):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+u);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Al).addScaledVector(Vo,d),f}intersectSphere(t,e){wi.subVectors(t.center,this.origin);const i=wi.dot(this.direction),s=wi.dot(wi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(i=(t.min.x-d.x)*u,s=(t.max.x-d.x)*u):(i=(t.max.x-d.x)*u,s=(t.min.x-d.x)*u),c>=0?(r=(t.min.y-d.y)*c,o=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,o=(t.min.y-d.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,i,s,r){Cl.subVectors(e,t),Go.subVectors(i,t),Rl.crossVectors(Cl,Go);let o=this.direction.dot(Rl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gi.subVectors(this.origin,t);const l=a*this.direction.dot(Go.crossVectors(Gi,Go));if(l<0)return null;const u=a*this.direction.dot(Cl.cross(Gi));if(u<0||l+u>o)return null;const c=-a*Gi.dot(Rl);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Se{constructor(t,e,i,s,r,o,a,l,u,c,h,d,f,m,_,g){Se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,u,c,h,d,f,m,_,g)}set(t,e,i,s,r,o,a,l,u,c,h,d,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=u,p[6]=c,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Se().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/qs.setFromMatrixColumn(t,0).length(),r=1/qs.setFromMatrixColumn(t,1).length(),o=1/qs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s),c=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=o*c,f=o*h,m=a*c,_=a*h;e[0]=l*c,e[4]=-l*h,e[8]=u,e[1]=f+m*u,e[5]=d-_*u,e[9]=-a*l,e[2]=_-d*u,e[6]=m+f*u,e[10]=o*l}else if(t.order==="YXZ"){const d=l*c,f=l*h,m=u*c,_=u*h;e[0]=d+_*a,e[4]=m*a-f,e[8]=o*u,e[1]=o*h,e[5]=o*c,e[9]=-a,e[2]=f*a-m,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*c,f=l*h,m=u*c,_=u*h;e[0]=d-_*a,e[4]=-o*h,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*c,e[9]=_-d*a,e[2]=-o*u,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*c,f=o*h,m=a*c,_=a*h;e[0]=l*c,e[4]=m*u-f,e[8]=d*u+_,e[1]=l*h,e[5]=_*u+d,e[9]=f*u-m,e[2]=-u,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*u,m=a*l,_=a*u;e[0]=l*c,e[4]=_-d*h,e[8]=m*h+f,e[1]=h,e[5]=o*c,e[9]=-a*c,e[2]=-u*c,e[6]=f*h+m,e[10]=d-_*h}else if(t.order==="XZY"){const d=o*l,f=o*u,m=a*l,_=a*u;e[0]=l*c,e[4]=-h,e[8]=u*c,e[1]=d*h+_,e[5]=o*c,e[9]=f*h-m,e[2]=m*h-f,e[6]=a*c,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lv,t,Dv)}lookAt(t,e,i){const s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Wi.crossVectors(i,wn),Wi.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Wi.crossVectors(i,wn)),Wi.normalize(),Wo.crossVectors(wn,Wi),s[0]=Wi.x,s[4]=Wo.x,s[8]=wn.x,s[1]=Wi.y,s[5]=Wo.y,s[9]=wn.y,s[2]=Wi.z,s[6]=Wo.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],d=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],T=i[3],b=i[7],x=i[11],U=i[15],P=s[0],I=s[4],L=s[8],y=s[12],S=s[1],O=s[5],G=s[9],K=s[13],rt=s[2],ft=s[6],st=s[10],j=s[14],W=s[3],ut=s[7],yt=s[11],bt=s[15];return r[0]=o*P+a*S+l*rt+u*W,r[4]=o*I+a*O+l*ft+u*ut,r[8]=o*L+a*G+l*st+u*yt,r[12]=o*y+a*K+l*j+u*bt,r[1]=c*P+h*S+d*rt+f*W,r[5]=c*I+h*O+d*ft+f*ut,r[9]=c*L+h*G+d*st+f*yt,r[13]=c*y+h*K+d*j+f*bt,r[2]=m*P+_*S+g*rt+p*W,r[6]=m*I+_*O+g*ft+p*ut,r[10]=m*L+_*G+g*st+p*yt,r[14]=m*y+_*K+g*j+p*bt,r[3]=T*P+b*S+x*rt+U*W,r[7]=T*I+b*O+x*ft+U*ut,r[11]=T*L+b*G+x*st+U*yt,r[15]=T*y+b*K+x*j+U*bt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],u=t[13],c=t[2],h=t[6],d=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*h-s*u*h-r*a*d+i*u*d+s*a*f-i*l*f)+_*(+e*l*f-e*u*d+r*o*d-s*o*f+s*u*c-r*l*c)+g*(+e*u*h-e*a*f-r*o*h+i*o*f+r*a*c-i*u*c)+p*(-s*a*c-e*l*h+e*a*d+s*o*h-i*o*d+i*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=t[9],d=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],T=h*g*u-_*d*u+_*l*f-a*g*f-h*l*p+a*d*p,b=m*d*u-c*g*u-m*l*f+o*g*f+c*l*p-o*d*p,x=c*_*u-m*h*u+m*a*f-o*_*f-c*a*p+o*h*p,U=m*h*l-c*_*l-m*a*d+o*_*d+c*a*g-o*h*g,P=e*T+i*b+s*x+r*U;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/P;return t[0]=T*I,t[1]=(_*d*r-h*g*r-_*s*f+i*g*f+h*s*p-i*d*p)*I,t[2]=(a*g*r-_*l*r+_*s*u-i*g*u-a*s*p+i*l*p)*I,t[3]=(h*l*r-a*d*r-h*s*u+i*d*u+a*s*f-i*l*f)*I,t[4]=b*I,t[5]=(c*g*r-m*d*r+m*s*f-e*g*f-c*s*p+e*d*p)*I,t[6]=(m*l*r-o*g*r-m*s*u+e*g*u+o*s*p-e*l*p)*I,t[7]=(o*d*r-c*l*r+c*s*u-e*d*u-o*s*f+e*l*f)*I,t[8]=x*I,t[9]=(m*h*r-c*_*r-m*i*f+e*_*f+c*i*p-e*h*p)*I,t[10]=(o*_*r-m*a*r+m*i*u-e*_*u-o*i*p+e*a*p)*I,t[11]=(c*a*r-o*h*r-c*i*u+e*h*u+o*i*f-e*a*f)*I,t[12]=U*I,t[13]=(c*_*s-m*h*s+m*i*d-e*_*d-c*i*g+e*h*g)*I,t[14]=(m*a*s-o*_*s-m*i*l+e*_*l+o*i*g-e*a*g)*I,t[15]=(o*h*s-c*a*s+c*i*l-e*h*l-o*i*d+e*a*d)*I,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,u=r*o,c=r*a;return this.set(u*o+i,u*a-s*l,u*l+s*a,0,u*a+s*l,c*a+i,c*l-s*o,0,u*l-s*a,c*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,u=r+r,c=o+o,h=a+a,d=r*u,f=r*c,m=r*h,_=o*c,g=o*h,p=a*h,T=l*u,b=l*c,x=l*h,U=i.x,P=i.y,I=i.z;return s[0]=(1-(_+p))*U,s[1]=(f+x)*U,s[2]=(m-b)*U,s[3]=0,s[4]=(f-x)*P,s[5]=(1-(d+p))*P,s[6]=(g+T)*P,s[7]=0,s[8]=(m+b)*I,s[9]=(g-T)*I,s[10]=(1-(d+_))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=qs.set(s[0],s[1],s[2]).length();const o=qs.set(s[4],s[5],s[6]).length(),a=qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],$n.copy(this);const u=1/r,c=1/o,h=1/a;return $n.elements[0]*=u,$n.elements[1]*=u,$n.elements[2]*=u,$n.elements[4]*=c,$n.elements[5]*=c,$n.elements[6]*=c,$n.elements[8]*=h,$n.elements[9]*=h,$n.elements[10]*=h,e.setFromRotationMatrix($n),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ii){const l=this.elements,u=2*r/(e-t),c=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s);let f,m;if(a===Ii)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Na)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ii){const l=this.elements,u=1/(e-t),c=1/(i-s),h=1/(o-r),d=(e+t)*u,f=(i+s)*c;let m,_;if(a===Ii)m=(o+r)*h,_=-2*h;else if(a===Na)m=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const qs=new V,$n=new Se,Lv=new V(0,0,0),Dv=new V(1,1,1),Wi=new V,Wo=new V,wn=new V,Wh=new Se,$h=new Ns;class gi{constructor(t=0,e=0,i=0,s=gi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],u=s[5],c=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $h.setFromEuler(this),this.setFromQuaternion($h,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gi.DEFAULT_ORDER="XYZ";class jp{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Iv=0;const Xh=new V,js=new Ns,bi=new Se,$o=new V,kr=new V,Uv=new V,Nv=new Ns,Yh=new V(1,0,0),qh=new V(0,1,0),jh=new V(0,0,1),Kh={type:"added"},Ov={type:"removed"},Ks={type:"childadded",child:null},Pl={type:"childremoved",child:null};class Xe extends ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xe.DEFAULT_UP.clone();const t=new V,e=new gi,i=new Ns,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new se}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=Xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.multiply(js),this}rotateOnWorldAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.premultiply(js),this}rotateX(t){return this.rotateOnAxis(Yh,t)}rotateY(t){return this.rotateOnAxis(qh,t)}rotateZ(t){return this.rotateOnAxis(jh,t)}translateOnAxis(t,e){return Xh.copy(t).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yh,t)}translateY(t){return this.translateOnAxis(qh,t)}translateZ(t){return this.translateOnAxis(jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?$o.copy(t):$o.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(kr,$o,this.up):bi.lookAt($o,kr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),js.setFromRotationMatrix(bi),this.quaternion.premultiply(js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kh),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ov),Pl.child=t,this.dispatchEvent(Pl),Pl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kh),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,t,Uv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,Nv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),u=o(t.textures),c=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Xe.DEFAULT_UP=new V(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Xn=new V,Ei=new V,Ll=new V,Ti=new V,Zs=new V,Js=new V,Zh=new V,Dl=new V,Il=new V,Ul=new V,Nl=new Pe,Ol=new Pe,Fl=new Pe;class Zn{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Xn.subVectors(t,e),s.cross(Xn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Xn.subVectors(s,e),Ei.subVectors(i,e),Ll.subVectors(t,e);const o=Xn.dot(Xn),a=Xn.dot(Ei),l=Xn.dot(Ll),u=Ei.dot(Ei),c=Ei.dot(Ll),h=o*u-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(u*l-a*c)*d,m=(o*c-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(o,Ti.y),l.addScaledVector(a,Ti.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Nl.setScalar(0),Ol.setScalar(0),Fl.setScalar(0),Nl.fromBufferAttribute(t,e),Ol.fromBufferAttribute(t,i),Fl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Nl,r.x),o.addScaledVector(Ol,r.y),o.addScaledVector(Fl,r.z),o}static isFrontFacing(t,e,i,s){return Xn.subVectors(i,e),Ei.subVectors(t,e),Xn.cross(Ei).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Xn.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Zn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Zn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Zn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Zn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Zn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Zs.subVectors(s,i),Js.subVectors(r,i),Dl.subVectors(t,i);const l=Zs.dot(Dl),u=Js.dot(Dl);if(l<=0&&u<=0)return e.copy(i);Il.subVectors(t,s);const c=Zs.dot(Il),h=Js.dot(Il);if(c>=0&&h<=c)return e.copy(s);const d=l*h-c*u;if(d<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(i).addScaledVector(Zs,o);Ul.subVectors(t,r);const f=Zs.dot(Ul),m=Js.dot(Ul);if(m>=0&&f<=m)return e.copy(r);const _=f*u-l*m;if(_<=0&&u>=0&&m<=0)return a=u/(u-m),e.copy(i).addScaledVector(Js,a);const g=c*m-f*h;if(g<=0&&h-c>=0&&f-m>=0)return Zh.subVectors(r,s),a=(h-c)/(h-c+(f-m)),e.copy(s).addScaledVector(Zh,a);const p=1/(g+_+d);return o=_*p,a=d*p,e.copy(i).addScaledVector(Zs,o).addScaledVector(Js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Xo={h:0,s:0,l:0};function kl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Nt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=i,ge.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ge.workingColorSpace){if(t=Pu(t,1),e=oe(e,0,1),i=oe(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=kl(o,r,t+1/3),this.g=kl(o,r,t),this.b=kl(o,r,t-1/3)}return ge.toWorkingColorSpace(this,s),this}setStyle(t,e=Bn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Bn){const i=Kp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Bn){return ge.fromWorkingColorSpace(ln.copy(this),t),Math.round(oe(ln.r*255,0,255))*65536+Math.round(oe(ln.g*255,0,255))*256+Math.round(oe(ln.b*255,0,255))}getHexString(t=Bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.fromWorkingColorSpace(ln.copy(this),e);const i=ln.r,s=ln.g,r=ln.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=u,t.l=c,t}getRGB(t,e=ge.workingColorSpace){return ge.fromWorkingColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Bn){ge.fromWorkingColorSpace(ln.copy(this),t);const e=ln.r,i=ln.g,s=ln.b;return t!==Bn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(Xo);const i=ro($i.h,Xo.h,e),s=ro($i.s,Xo.s,e),r=ro($i.l,Xo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new Nt;Nt.NAMES=Kp;let Fv=0;class Rr extends ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fv++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=pr,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mc,this.blendDst=gc,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==pr&&(i.blending=this.blending),this.side!==is&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==mc&&(i.blendSrc=this.blendSrc),this.blendDst!==gc&&(i.blendDst=this.blendDst),this.blendEquation!==Ms&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ki extends Rr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Ip,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ge=new V,Yo=new Pt;class Dn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Fh,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Yo.fromBufferAttribute(this,e),Yo.applyMatrix3(t),this.setXY(e,Yo.x,Yo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=or(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=dn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=or(e,this.array)),e}setX(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=or(e,this.array)),e}setY(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=or(e,this.array)),e}setZ(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=or(e,this.array)),e}setW(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),i=dn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),i=dn(i,this.array),s=dn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),i=dn(i,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fh&&(t.usage=this.usage),t}}class Zp extends Dn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Jp extends Dn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ve extends Dn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let kv=0;const Fn=new Se,Bl=new Xe,Qs=new V,bn=new zs,Br=new zs,tn=new V;class qe extends ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kv++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xp(t)?Jp:Zp)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,i){return Fn.makeTranslation(t,e,i),this.applyMatrix4(Fn),this}scale(t,e,i){return Fn.makeScale(t,e,i),this.applyMatrix4(Fn),this}lookAt(t){return Bl.lookAt(t),Bl.updateMatrix(),this.applyMatrix4(Bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ve(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){const i=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(bn.min,Br.min),bn.expandByPoint(tn),tn.addVectors(bn.max,Br.max),bn.expandByPoint(tn)):(bn.expandByPoint(Br.min),bn.expandByPoint(Br.max))}bn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(tn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)tn.fromBufferAttribute(a,u),l&&(Qs.fromBufferAttribute(t,u),tn.add(Qs)),s=Math.max(s,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<i.count;L++)a[L]=new V,l[L]=new V;const u=new V,c=new V,h=new V,d=new Pt,f=new Pt,m=new Pt,_=new V,g=new V;function p(L,y,S){u.fromBufferAttribute(i,L),c.fromBufferAttribute(i,y),h.fromBufferAttribute(i,S),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,y),m.fromBufferAttribute(r,S),c.sub(u),h.sub(u),f.sub(d),m.sub(d);const O=1/(f.x*m.y-m.x*f.y);isFinite(O)&&(_.copy(c).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(O),g.copy(h).multiplyScalar(f.x).addScaledVector(c,-m.x).multiplyScalar(O),a[L].add(_),a[y].add(_),a[S].add(_),l[L].add(g),l[y].add(g),l[S].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let L=0,y=T.length;L<y;++L){const S=T[L],O=S.start,G=S.count;for(let K=O,rt=O+G;K<rt;K+=3)p(t.getX(K+0),t.getX(K+1),t.getX(K+2))}const b=new V,x=new V,U=new V,P=new V;function I(L){U.fromBufferAttribute(s,L),P.copy(U);const y=a[L];b.copy(y),b.sub(U.multiplyScalar(U.dot(y))).normalize(),x.crossVectors(P,y);const O=x.dot(l[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,O)}for(let L=0,y=T.length;L<y;++L){const S=T[L],O=S.start,G=S.count;for(let K=O,rt=O+G;K<rt;K+=3)I(t.getX(K+0)),I(t.getX(K+1)),I(t.getX(K+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Dn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new V,r=new V,o=new V,a=new V,l=new V,u=new V,c=new V,h=new V;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),c.subVectors(o,r),h.subVectors(s,r),c.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),u.fromBufferAttribute(i,g),a.add(c),l.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),c.subVectors(o,r),h.subVectors(s,r),c.cross(h),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,l){const u=a.array,c=a.itemSize,h=a.normalized,d=new u.constructor(l.length*c);let f=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*c;for(let p=0;p<c;p++)d[m++]=u[f++]}return new Dn(d,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new qe,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],u=t(l,i);e.setAttribute(a,u)}const r=this.morphAttributes;for(const a in r){const l=[],u=r[a];for(let c=0,h=u.length;c<h;c++){const d=u[c],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const u=i[l];t.data.attributes[l]=u.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){const f=u[h];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const u in s){const c=s[u];this.setAttribute(u,c.clone(e))}const r=t.morphAttributes;for(const u in r){const c=[],h=r[u];for(let d=0,f=h.length;d<f;d++)c.push(h[d].clone(e));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let u=0,c=o.length;u<c;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jh=new Se,ps=new Lu,qo=new Cr,Qh=new V,jo=new V,Ko=new V,Zo=new V,zl=new V,Jo=new V,td=new V,Qo=new V;class _t extends Xe{constructor(t=new qe,e=new Ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Jo.set(0,0,0);for(let l=0,u=r.length;l<u;l++){const c=a[l],h=r[l];c!==0&&(zl.fromBufferAttribute(h,t),o?Jo.addScaledVector(zl,c):Jo.addScaledVector(zl.sub(e),c))}e.add(Jo)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qo.copy(i.boundingSphere),qo.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(qo.containsPoint(ps.origin)===!1&&(ps.intersectSphere(qo,Qh)===null||ps.origin.distanceToSquared(Qh)>(t.far-t.near)**2))&&(Jh.copy(r).invert(),ps.copy(t.ray).applyMatrix4(Jh),!(i.boundingBox!==null&&ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],T=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=T,U=b;x<U;x+=3){const P=a.getX(x),I=a.getX(x+1),L=a.getX(x+2);s=ta(this,p,t,i,u,c,h,P,I,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const T=a.getX(g),b=a.getX(g+1),x=a.getX(g+2);s=ta(this,o,t,i,u,c,h,T,b,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],T=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=T,U=b;x<U;x+=3){const P=x,I=x+1,L=x+2;s=ta(this,p,t,i,u,c,h,P,I,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const T=g,b=g+1,x=g+2;s=ta(this,o,t,i,u,c,h,T,b,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Bv(n,t,e,i,s,r,o,a){let l;if(t.side===_n?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===is,a),l===null)return null;Qo.copy(a),Qo.applyMatrix4(n.matrixWorld);const u=e.ray.origin.distanceTo(Qo);return u<e.near||u>e.far?null:{distance:u,point:Qo.clone(),object:n}}function ta(n,t,e,i,s,r,o,a,l,u){n.getVertexPosition(a,jo),n.getVertexPosition(l,Ko),n.getVertexPosition(u,Zo);const c=Bv(n,t,e,i,jo,Ko,Zo,td);if(c){const h=new V;Zn.getBarycoord(td,jo,Ko,Zo,h),s&&(c.uv=Zn.getInterpolatedAttribute(s,a,l,u,h,new Pt)),r&&(c.uv1=Zn.getInterpolatedAttribute(r,a,l,u,h,new Pt)),o&&(c.normal=Zn.getInterpolatedAttribute(o,a,l,u,h,new V),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new V,materialIndex:0};Zn.getNormal(jo,Ko,Zo,d.normal),c.face=d,c.barycoord=h}return c}class le extends qe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],u=[],c=[],h=[];let d=0,f=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(h,2));function m(_,g,p,T,b,x,U,P,I,L,y){const S=x/I,O=U/L,G=x/2,K=U/2,rt=P/2,ft=I+1,st=L+1;let j=0,W=0;const ut=new V;for(let yt=0;yt<st;yt++){const bt=yt*O-K;for(let It=0;It<ft;It++){const jt=It*S-G;ut[_]=jt*T,ut[g]=bt*b,ut[p]=rt,u.push(ut.x,ut.y,ut.z),ut[_]=0,ut[g]=0,ut[p]=P>0?1:-1,c.push(ut.x,ut.y,ut.z),h.push(It/I),h.push(1-yt/L),j+=1}}for(let yt=0;yt<L;yt++)for(let bt=0;bt<I;bt++){const It=d+bt+ft*yt,jt=d+bt+ft*(yt+1),mt=d+(bt+1)+ft*(yt+1),tt=d+(bt+1)+ft*yt;l.push(It,jt,tt),l.push(jt,mt,tt),W+=6}a.addGroup(f,W,y),f+=W,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new le(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function br(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function pn(n){const t={};for(let e=0;e<n.length;e++){const i=br(n[e]);for(const s in i)t[s]=i[s]}return t}function zv(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Qp(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}const Hv={clone:br,merge:pn};var Vv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ki extends Rr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vv,this.fragmentShader=Gv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=br(t.uniforms),this.uniformsGroups=zv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class tm extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Ii}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xi=new V,ed=new Pt,nd=new Pt;class Mn extends tm{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=yo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,ed,nd),e.subVectors(nd,ed)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(so*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/u,s*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const tr=-90,er=1;class Wv extends Xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mn(tr,er,t,e);s.layers=this.layers,this.add(s);const r=new Mn(tr,er,t,e);r.layers=this.layers,this.add(r);const o=new Mn(tr,er,t,e);o.layers=this.layers,this.add(o);const a=new Mn(tr,er,t,e);a.layers=this.layers,this.add(a);const l=new Mn(tr,er,t,e);l.layers=this.layers,this.add(l);const u=new Mn(tr,er,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const u of e)this.remove(u);if(t===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Na)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,u,c]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,u),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,c),t.setRenderTarget(h,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class em extends vn{constructor(t,e,i,s,r,o,a,l,u,c){t=t!==void 0?t:[],e=e!==void 0?e:xr,super(t,e,i,s,r,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class $v extends Us{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new em(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ci}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new le(5,5,5),r=new ki({name:"CubemapFromEquirect",uniforms:br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:Ji});r.uniforms.tEquirect.value=e;const o=new _t(s,r),a=e.minFilter;return e.minFilter===As&&(e.minFilter=ci),new Wv(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class Du{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new Du(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Xv extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Yv extends vn{constructor(t=null,e=1,i=1,s,r,o,a,l,u=Ln,c=Ln,h,d){super(null,o,a,l,u,c,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class id extends Dn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const nr=new Se,sd=new Se,ea=[],rd=new zs,qv=new Se,zr=new _t,Hr=new Cr;class Vr extends _t{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new id(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,qv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,nr),rd.copy(t.boundingBox).applyMatrix4(nr),this.boundingBox.union(rd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,nr),Hr.copy(t.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(Hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(i),t.ray.intersectsSphere(Hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,nr),sd.multiplyMatrices(i,nr),zr.matrixWorld=sd,zr.raycast(t,ea);for(let o=0,a=ea.length;o<a;o++){const l=ea[o];l.instanceId=r,l.object=this,e.push(l)}ea.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new id(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Yv(new Float32Array(s*this.count),s,this.count,Tu,ui));const r=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Hl=new V,jv=new V,Kv=new se;class qi{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Hl.subVectors(i,e).cross(jv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Hl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Kv.getNormalMatrix(t),s=this.coplanarPoint(Hl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ms=new Cr,na=new V;class Iu{constructor(t=new qi,e=new qi,i=new qi,s=new qi,r=new qi,o=new qi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ii){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],u=s[4],c=s[5],h=s[6],d=s[7],f=s[8],m=s[9],_=s[10],g=s[11],p=s[12],T=s[13],b=s[14],x=s[15];if(i[0].setComponents(l-r,d-u,g-f,x-p).normalize(),i[1].setComponents(l+r,d+u,g+f,x+p).normalize(),i[2].setComponents(l+o,d+c,g+m,x+T).normalize(),i[3].setComponents(l-o,d-c,g-m,x-T).normalize(),i[4].setComponents(l-a,d-h,g-_,x-b).normalize(),e===Ii)i[5].setComponents(l+a,d+h,g+_,x+b).normalize();else if(e===Na)i[5].setComponents(a,h,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){return ms.center.set(0,0,0),ms.radius=.7071067811865476,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(na.x=s.normal.x>0?t.max.x:t.min.x,na.y=s.normal.y>0?t.max.y:t.min.y,na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Mo extends Rr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const od=new Se,tu=new Lu,ia=new Cr,sa=new V;class Fa extends Xe{constructor(t=new qe,e=new Mo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ia.copy(i.boundingSphere),ia.applyMatrix4(s),ia.radius+=r,t.ray.intersectsSphere(ia)===!1)return;od.copy(s).invert(),tu.copy(t.ray).applyMatrix4(od);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,h=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,_=f;m<_;m++){const g=u.getX(m);sa.fromBufferAttribute(h,g),ad(sa,g,l,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,_=f;m<_;m++)sa.fromBufferAttribute(h,m),ad(sa,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ad(n,t,e,i,s,r,o){const a=tu.distanceSqToPoint(n);if(a<e){const l=new V;tu.closestPointToPoint(n,l),l.applyMatrix4(i);const u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ue extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}class nm extends vn{constructor(t,e,i,s,r,o,a,l,u,c=mr){if(c!==mr&&c!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===mr&&(i=Is),i===void 0&&c===Sr&&(i=Mr),super(null,s,r,o,a,l,c,i,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ln,this.minFilter=l!==void 0?l:Ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class _i{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,u;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),u=i[s]-o,u<0)a=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const c=i[s],d=i[s+1]-c,f=(o-c)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Pt:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new V,s=[],r=[],o=[],a=new V,l=new Se;for(let f=0;f<=t;f++){const m=f/t;s[f]=this.getTangentAt(m,new V)}r[0]=new V,o[0]=new V;let u=Number.MAX_VALUE;const c=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=u&&(u=c,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),d<=u&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(oe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(oe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Uu extends _i{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Pt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=u-this.aY;l=d*c-f*h+this.aX,u=d*h+f*c+this.aY}return i.set(l,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Zv extends Uu{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Nu(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,u){s(o,a,u*(a-r),u*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,u,c,h){let d=(o-r)/u-(a-r)/(u+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+h)+(l-a)/h;d*=c,f*=c,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const ra=new V,Vl=new Nu,Gl=new Nu,Wl=new Nu;class Jv extends _i{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new V){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let u,c;this.closed||a>0?u=s[(a-1)%r]:(ra.subVectors(s[0],s[1]).add(s[0]),u=ra);const h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=ra),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(u.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(c),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Vl.initNonuniformCatmullRom(u.x,h.x,d.x,c.x,m,_,g),Gl.initNonuniformCatmullRom(u.y,h.y,d.y,c.y,m,_,g),Wl.initNonuniformCatmullRom(u.z,h.z,d.z,c.z,m,_,g)}else this.curveType==="catmullrom"&&(Vl.initCatmullRom(u.x,h.x,d.x,c.x,this.tension),Gl.initCatmullRom(u.y,h.y,d.y,c.y,this.tension),Wl.initCatmullRom(u.z,h.z,d.z,c.z,this.tension));return i.set(Vl.calc(l),Gl.calc(l),Wl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ld(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Qv(n,t){const e=1-n;return e*e*t}function tx(n,t){return 2*(1-n)*n*t}function ex(n,t){return n*n*t}function oo(n,t,e,i){return Qv(n,t)+tx(n,e)+ex(n,i)}function nx(n,t){const e=1-n;return e*e*e*t}function ix(n,t){const e=1-n;return 3*e*e*n*t}function sx(n,t){return 3*(1-n)*n*n*t}function rx(n,t){return n*n*n*t}function ao(n,t,e,i,s){return nx(n,t)+ix(n,e)+sx(n,i)+rx(n,s)}class im extends _i{constructor(t=new Pt,e=new Pt,i=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Pt){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ao(t,s.x,r.x,o.x,a.x),ao(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ox extends _i{constructor(t=new V,e=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new V){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ao(t,s.x,r.x,o.x,a.x),ao(t,s.y,r.y,o.y,a.y),ao(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sm extends _i{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ax extends _i{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rm extends _i{constructor(t=new Pt,e=new Pt,i=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Pt){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(oo(t,s.x,r.x,o.x),oo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lx extends _i{constructor(t=new V,e=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new V){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(oo(t,s.x,r.x,o.x),oo(t,s.y,r.y,o.y),oo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class om extends _i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],u=s[o],c=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(ld(a,l.x,u.x,c.x,h.x),ld(a,l.y,u.y,c.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new Pt().fromArray(s))}return this}}var eu=Object.freeze({__proto__:null,ArcCurve:Zv,CatmullRomCurve3:Jv,CubicBezierCurve:im,CubicBezierCurve3:ox,EllipseCurve:Uu,LineCurve:sm,LineCurve3:ax,QuadraticBezierCurve:rm,QuadraticBezierCurve3:lx,SplineCurve:om});class cx extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new eu[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new eu[s.type]().fromJSON(s))}return this}}class cd extends cx{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new sm(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new rm(this.currentPoint.clone(),new Pt(t,e),new Pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new im(this.currentPoint.clone(),new Pt(t,e),new Pt(i,s),new Pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new om(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+u,e+c,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const u=new Uu(t,e,i,s,r,o,a,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ka extends qe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],u=new V,c=new Pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=i+h/e*s;u.x=t*Math.cos(f),u.y=t*Math.sin(f),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[d]/t+1)/2,c.y=(o[d+1]/t+1)/2,l.push(c.x,c.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(a,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ka(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ee extends qe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const u=this;s=Math.floor(s),r=Math.floor(r);const c=[],h=[],d=[],f=[];let m=0;const _=[],g=i/2;let p=0;T(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new ve(h,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(f,2));function T(){const x=new V,U=new V;let P=0;const I=(e-t)/i;for(let L=0;L<=r;L++){const y=[],S=L/r,O=S*(e-t)+t;for(let G=0;G<=s;G++){const K=G/s,rt=K*l+a,ft=Math.sin(rt),st=Math.cos(rt);U.x=O*ft,U.y=-S*i+g,U.z=O*st,h.push(U.x,U.y,U.z),x.set(ft,I,st).normalize(),d.push(x.x,x.y,x.z),f.push(K,1-S),y.push(m++)}_.push(y)}for(let L=0;L<s;L++)for(let y=0;y<r;y++){const S=_[y][L],O=_[y+1][L],G=_[y+1][L+1],K=_[y][L+1];(t>0||y!==0)&&(c.push(S,O,K),P+=3),(e>0||y!==r-1)&&(c.push(O,G,K),P+=3)}u.addGroup(p,P,0),p+=P}function b(x){const U=m,P=new Pt,I=new V;let L=0;const y=x===!0?t:e,S=x===!0?1:-1;for(let G=1;G<=s;G++)h.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),m++;const O=m;for(let G=0;G<=s;G++){const rt=G/s*l+a,ft=Math.cos(rt),st=Math.sin(rt);I.x=y*st,I.y=g*S,I.z=y*ft,h.push(I.x,I.y,I.z),d.push(0,S,0),P.x=ft*.5+.5,P.y=st*.5*S+.5,f.push(P.x,P.y),m++}for(let G=0;G<s;G++){const K=U+G,rt=O+G;x===!0?c.push(rt,rt+1,K):c.push(rt+1,rt,K),L+=3}u.addGroup(p,L,x===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class nl extends Ee{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new nl(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ou extends qe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),u(i),c(),this.setAttribute("position",new ve(r,3)),this.setAttribute("normal",new ve(r.slice(),3)),this.setAttribute("uv",new ve(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){const b=new V,x=new V,U=new V;for(let P=0;P<e.length;P+=3)f(e[P+0],b),f(e[P+1],x),f(e[P+2],U),l(b,x,U,T)}function l(T,b,x,U){const P=U+1,I=[];for(let L=0;L<=P;L++){I[L]=[];const y=T.clone().lerp(x,L/P),S=b.clone().lerp(x,L/P),O=P-L;for(let G=0;G<=O;G++)G===0&&L===P?I[L][G]=y:I[L][G]=y.clone().lerp(S,G/O)}for(let L=0;L<P;L++)for(let y=0;y<2*(P-L)-1;y++){const S=Math.floor(y/2);y%2===0?(d(I[L][S+1]),d(I[L+1][S]),d(I[L][S])):(d(I[L][S+1]),d(I[L+1][S+1]),d(I[L+1][S]))}}function u(T){const b=new V;for(let x=0;x<r.length;x+=3)b.x=r[x+0],b.y=r[x+1],b.z=r[x+2],b.normalize().multiplyScalar(T),r[x+0]=b.x,r[x+1]=b.y,r[x+2]=b.z}function c(){const T=new V;for(let b=0;b<r.length;b+=3){T.x=r[b+0],T.y=r[b+1],T.z=r[b+2];const x=g(T)/2/Math.PI+.5,U=p(T)/Math.PI+.5;o.push(x,1-U)}m(),h()}function h(){for(let T=0;T<o.length;T+=6){const b=o[T+0],x=o[T+2],U=o[T+4],P=Math.max(b,x,U),I=Math.min(b,x,U);P>.9&&I<.1&&(b<.2&&(o[T+0]+=1),x<.2&&(o[T+2]+=1),U<.2&&(o[T+4]+=1))}}function d(T){r.push(T.x,T.y,T.z)}function f(T,b){const x=T*3;b.x=t[x+0],b.y=t[x+1],b.z=t[x+2]}function m(){const T=new V,b=new V,x=new V,U=new V,P=new Pt,I=new Pt,L=new Pt;for(let y=0,S=0;y<r.length;y+=9,S+=6){T.set(r[y+0],r[y+1],r[y+2]),b.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),P.set(o[S+0],o[S+1]),I.set(o[S+2],o[S+3]),L.set(o[S+4],o[S+5]),U.copy(T).add(b).add(x).divideScalar(3);const O=g(U);_(P,S+0,T,O),_(I,S+2,b,O),_(L,S+4,x,O)}}function _(T,b,x,U){U<0&&T.x===1&&(o[b]=T.x-1),x.x===0&&x.z===0&&(o[b]=U/2/Math.PI+.5)}function g(T){return Math.atan2(T.z,-T.x)}function p(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ou(t.vertices,t.indices,t.radius,t.details)}}class am extends cd{constructor(t){super(t),this.uuid=Bs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new cd().fromJSON(s))}return this}}const ux={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=lm(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,u,c,h,d,f;if(i&&(r=mx(n,t,r,e)),n.length>80*e){a=u=n[0],l=c=n[1];for(let m=e;m<s;m+=e)h=n[m],d=n[m+1],h<a&&(a=h),d<l&&(l=d),h>u&&(u=h),d>c&&(c=d);f=Math.max(u-a,c-l),f=f!==0?32767/f:0}return So(r,o,e,a,l,f,0),o}};function lm(n,t,e,i,s){let r,o;if(s===Tx(n,t,e,i)>0)for(r=t;r<e;r+=i)o=ud(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=ud(r,n[r],n[r+1],o);return o&&il(o,o.next)&&(bo(o),o=o.next),o}function Os(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(il(e,e.next)||Fe(e.prev,e,e.next)===0)){if(bo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function So(n,t,e,i,s,r,o){if(!n)return;!o&&r&&yx(n,i,s,r);let a=n,l,u;for(;n.prev!==n.next;){if(l=n.prev,u=n.next,r?dx(n,i,s,r):hx(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(u.i/e|0),bo(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=fx(Os(n),t,e),So(n,t,e,i,s,r,2)):o===2&&px(n,t,e,i,s,r):So(Os(n),t,e,i,s,r,1);break}}}function hx(n){const t=n.prev,e=n,i=n.next;if(Fe(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,u=i.y,c=s<r?s<o?s:o:r<o?r:o,h=a<l?a<u?a:u:l<u?l:u,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>u?a:u:l>u?l:u;let m=i.next;for(;m!==t;){if(m.x>=c&&m.x<=d&&m.y>=h&&m.y<=f&&cr(s,a,r,l,o,u,m.x,m.y)&&Fe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function dx(n,t,e,i){const s=n.prev,r=n,o=n.next;if(Fe(s,r,o)>=0)return!1;const a=s.x,l=r.x,u=o.x,c=s.y,h=r.y,d=o.y,f=a<l?a<u?a:u:l<u?l:u,m=c<h?c<d?c:d:h<d?h:d,_=a>l?a>u?a:u:l>u?l:u,g=c>h?c>d?c:d:h>d?h:d,p=nu(f,m,t,e,i),T=nu(_,g,t,e,i);let b=n.prevZ,x=n.nextZ;for(;b&&b.z>=p&&x&&x.z<=T;){if(b.x>=f&&b.x<=_&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&cr(a,c,l,h,u,d,b.x,b.y)&&Fe(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&cr(a,c,l,h,u,d,x.x,x.y)&&Fe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=_&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&cr(a,c,l,h,u,d,b.x,b.y)&&Fe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=T;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&cr(a,c,l,h,u,d,x.x,x.y)&&Fe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function fx(n,t,e){let i=n;do{const s=i.prev,r=i.next.next;!il(s,r)&&cm(s,i,i.next,r)&&wo(s,r)&&wo(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),bo(i),bo(i.next),i=n=r),i=i.next}while(i!==n);return Os(i)}function px(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&wx(o,a)){let l=um(o,a);o=Os(o,o.next),l=Os(l,l.next),So(o,t,e,i,s,r,0),So(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function mx(n,t,e,i){const s=[];let r,o,a,l,u;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,u=lm(n,a,l,i,!1),u===u.next&&(u.steiner=!0),s.push(Sx(u));for(s.sort(gx),r=0;r<s.length;r++)e=_x(s[r],e);return e}function gx(n,t){return n.x-t.x}function _x(n,t){const e=vx(n,t);if(!e)return t;const i=um(e,n);return Os(i,i.next),Os(e,e.next)}function vx(n,t){let e=t,i=-1/0,s;const r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,u=s.y;let c=1/0,h;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&cr(o<u?r:i,o,l,u,o<u?i:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),wo(e,n)&&(h<c||h===c&&(e.x>s.x||e.x===s.x&&xx(s,e)))&&(s=e,c=h)),e=e.next;while(e!==a);return s}function xx(n,t){return Fe(n.prev,n,t.prev)<0&&Fe(t.next,n,n.next)<0}function yx(n,t,e,i){let s=n;do s.z===0&&(s.z=nu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Mx(s)}function Mx(n){let t,e,i,s,r,o,a,l,u=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<u&&(a++,i=i.nextZ,!!i);t++);for(l=u;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,u*=2}while(o>1);return n}function nu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Sx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function cr(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function wx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!bx(n,t)&&(wo(n,t)&&wo(t,n)&&Ex(n,t)&&(Fe(n.prev,n,t.prev)||Fe(n,t.prev,t))||il(n,t)&&Fe(n.prev,n,n.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function il(n,t){return n.x===t.x&&n.y===t.y}function cm(n,t,e,i){const s=aa(Fe(n,t,e)),r=aa(Fe(n,t,i)),o=aa(Fe(e,i,n)),a=aa(Fe(e,i,t));return!!(s!==r&&o!==a||s===0&&oa(n,e,t)||r===0&&oa(n,i,t)||o===0&&oa(e,n,i)||a===0&&oa(e,t,i))}function oa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function aa(n){return n>0?1:n<0?-1:0}function bx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&cm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function wo(n,t){return Fe(n.prev,n,n.next)<0?Fe(n,t,n.next)>=0&&Fe(n,n.prev,t)>=0:Fe(n,t,n.prev)<0||Fe(n,n.next,t)<0}function Ex(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function um(n,t){const e=new iu(n.i,n.x,n.y),i=new iu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ud(n,t,e,i){const s=new iu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function bo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function iu(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Tx(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class lo{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return lo.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];hd(t),dd(i,t);let o=t.length;e.forEach(hd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,dd(i,e[l]);const a=ux.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function hd(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function dd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Fu extends qe{constructor(t=new am([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const u=t[a];o(u)}this.setAttribute("position",new ve(s,3)),this.setAttribute("uv",new ve(r,2)),this.computeVertexNormals();function o(a){const l=[],u=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:Ax;let b,x=!1,U,P,I,L;p&&(b=p.getSpacedPoints(c),x=!0,d=!1,U=p.computeFrenetFrames(c,!1),P=new V,I=new V,L=new V),d||(g=0,f=0,m=0,_=0);const y=a.extractPoints(u);let S=y.shape;const O=y.holes;if(!lo.isClockWise(S)){S=S.reverse();for(let E=0,D=O.length;E<D;E++){const M=O[E];lo.isClockWise(M)&&(O[E]=M.reverse())}}const K=lo.triangulateShape(S,O),rt=S;for(let E=0,D=O.length;E<D;E++){const M=O[E];S=S.concat(M)}function ft(E,D,M){return D||console.error("THREE.ExtrudeGeometry: vec does not exist"),E.clone().addScaledVector(D,M)}const st=S.length,j=K.length;function W(E,D,M){let Y,F,B;const z=E.x-D.x,X=E.y-D.y,H=M.x-E.x,w=M.y-E.y,v=z*z+X*X,N=z*w-X*H;if(Math.abs(N)>Number.EPSILON){const k=Math.sqrt(v),it=Math.sqrt(H*H+w*w),$=D.x-X/k,gt=D.y+z/k,ht=M.x-w/it,wt=M.y+H/it,Ot=((ht-$)*w-(wt-gt)*H)/(z*w-X*H);Y=$+z*Ot-E.x,F=gt+X*Ot-E.y;const dt=Y*Y+F*F;if(dt<=2)return new Pt(Y,F);B=Math.sqrt(dt/2)}else{let k=!1;z>Number.EPSILON?H>Number.EPSILON&&(k=!0):z<-Number.EPSILON?H<-Number.EPSILON&&(k=!0):Math.sign(X)===Math.sign(w)&&(k=!0),k?(Y=-X,F=z,B=Math.sqrt(v)):(Y=z,F=X,B=Math.sqrt(v/2))}return new Pt(Y/B,F/B)}const ut=[];for(let E=0,D=rt.length,M=D-1,Y=E+1;E<D;E++,M++,Y++)M===D&&(M=0),Y===D&&(Y=0),ut[E]=W(rt[E],rt[M],rt[Y]);const yt=[];let bt,It=ut.concat();for(let E=0,D=O.length;E<D;E++){const M=O[E];bt=[];for(let Y=0,F=M.length,B=F-1,z=Y+1;Y<F;Y++,B++,z++)B===F&&(B=0),z===F&&(z=0),bt[Y]=W(M[Y],M[B],M[z]);yt.push(bt),It=It.concat(bt)}for(let E=0;E<g;E++){const D=E/g,M=f*Math.cos(D*Math.PI/2),Y=m*Math.sin(D*Math.PI/2)+_;for(let F=0,B=rt.length;F<B;F++){const z=ft(rt[F],ut[F],Y);nt(z.x,z.y,-M)}for(let F=0,B=O.length;F<B;F++){const z=O[F];bt=yt[F];for(let X=0,H=z.length;X<H;X++){const w=ft(z[X],bt[X],Y);nt(w.x,w.y,-M)}}}const jt=m+_;for(let E=0;E<st;E++){const D=d?ft(S[E],It[E],jt):S[E];x?(I.copy(U.normals[0]).multiplyScalar(D.x),P.copy(U.binormals[0]).multiplyScalar(D.y),L.copy(b[0]).add(I).add(P),nt(L.x,L.y,L.z)):nt(D.x,D.y,0)}for(let E=1;E<=c;E++)for(let D=0;D<st;D++){const M=d?ft(S[D],It[D],jt):S[D];x?(I.copy(U.normals[E]).multiplyScalar(M.x),P.copy(U.binormals[E]).multiplyScalar(M.y),L.copy(b[E]).add(I).add(P),nt(L.x,L.y,L.z)):nt(M.x,M.y,h/c*E)}for(let E=g-1;E>=0;E--){const D=E/g,M=f*Math.cos(D*Math.PI/2),Y=m*Math.sin(D*Math.PI/2)+_;for(let F=0,B=rt.length;F<B;F++){const z=ft(rt[F],ut[F],Y);nt(z.x,z.y,h+M)}for(let F=0,B=O.length;F<B;F++){const z=O[F];bt=yt[F];for(let X=0,H=z.length;X<H;X++){const w=ft(z[X],bt[X],Y);x?nt(w.x,w.y+b[c-1].y,b[c-1].x+M):nt(w.x,w.y,h+M)}}}mt(),tt();function mt(){const E=s.length/3;if(d){let D=0,M=st*D;for(let Y=0;Y<j;Y++){const F=K[Y];vt(F[2]+M,F[1]+M,F[0]+M)}D=c+g*2,M=st*D;for(let Y=0;Y<j;Y++){const F=K[Y];vt(F[0]+M,F[1]+M,F[2]+M)}}else{for(let D=0;D<j;D++){const M=K[D];vt(M[2],M[1],M[0])}for(let D=0;D<j;D++){const M=K[D];vt(M[0]+st*c,M[1]+st*c,M[2]+st*c)}}i.addGroup(E,s.length/3-E,0)}function tt(){const E=s.length/3;let D=0;ot(rt,D),D+=rt.length;for(let M=0,Y=O.length;M<Y;M++){const F=O[M];ot(F,D),D+=F.length}i.addGroup(E,s.length/3-E,1)}function ot(E,D){let M=E.length;for(;--M>=0;){const Y=M;let F=M-1;F<0&&(F=E.length-1);for(let B=0,z=c+g*2;B<z;B++){const X=st*B,H=st*(B+1),w=D+Y+X,v=D+F+X,N=D+F+H,k=D+Y+H;xt(w,v,N,k)}}}function nt(E,D,M){l.push(E),l.push(D),l.push(M)}function vt(E,D,M){Mt(E),Mt(D),Mt(M);const Y=s.length/3,F=T.generateTopUV(i,s,Y-3,Y-2,Y-1);A(F[0]),A(F[1]),A(F[2])}function xt(E,D,M,Y){Mt(E),Mt(D),Mt(Y),Mt(D),Mt(M),Mt(Y);const F=s.length/3,B=T.generateSideWallUV(i,s,F-6,F-3,F-2,F-1);A(B[0]),A(B[1]),A(B[3]),A(B[1]),A(B[2]),A(B[3])}function Mt(E){s.push(l[E*3+0]),s.push(l[E*3+1]),s.push(l[E*3+2])}function A(E){r.push(E.x),r.push(E.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Cx(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new eu[s.type]().fromJSON(s)),new Fu(i,t.options)}}const Ax={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],u=t[s*3],c=t[s*3+1];return[new Pt(r,o),new Pt(a,l),new Pt(u,c)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],u=t[i*3],c=t[i*3+1],h=t[i*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new Pt(o,1-l),new Pt(u,1-h),new Pt(d,1-m),new Pt(_,1-p)]:[new Pt(a,1-l),new Pt(c,1-h),new Pt(f,1-m),new Pt(g,1-p)]}};function Cx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Eo extends Ou{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Eo(t.radius,t.detail)}}class $e extends qe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),u=a+1,c=l+1,h=t/a,d=e/l,f=[],m=[],_=[],g=[];for(let p=0;p<c;p++){const T=p*d-o;for(let b=0;b<u;b++){const x=b*h-r;m.push(x,-T,0),_.push(0,0,1),g.push(b/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<a;T++){const b=T+u*p,x=T+u*(p+1),U=T+1+u*(p+1),P=T+1+u*p;f.push(b,x,P),f.push(x,U,P)}this.setIndex(f),this.setAttribute("position",new ve(m,3)),this.setAttribute("normal",new ve(_,3)),this.setAttribute("uv",new ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $e(t.width,t.height,t.widthSegments,t.heightSegments)}}class ku extends qe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],u=[],c=[];let h=t;const d=(e-t)/s,f=new V,m=new Pt;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){const p=r+g/i*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),u.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,c.push(m.x,m.y)}h+=d}for(let _=0;_<s;_++){const g=_*(i+1);for(let p=0;p<i;p++){const T=p+g,b=T,x=T+i+1,U=T+i+2,P=T+1;a.push(b,x,P),a.push(x,U,P)}}this.setIndex(a),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(u,3)),this.setAttribute("uv",new ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ku(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Re extends qe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],h=new V,d=new V,f=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){const T=[],b=p/i;let x=0;p===0&&o===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let U=0;U<=e;U++){const P=U/e;h.x=-t*Math.cos(s+P*r)*Math.sin(o+b*a),h.y=t*Math.cos(o+b*a),h.z=t*Math.sin(s+P*r)*Math.sin(o+b*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),g.push(P+x,1-b),T.push(u++)}c.push(T)}for(let p=0;p<i;p++)for(let T=0;T<e;T++){const b=c[p][T+1],x=c[p][T],U=c[p+1][T],P=c[p+1][T+1];(p!==0||o>0)&&f.push(b,x,P),(p!==i-1||l<Math.PI)&&f.push(x,U,P)}this.setIndex(f),this.setAttribute("position",new ve(m,3)),this.setAttribute("normal",new ve(_,3)),this.setAttribute("uv",new ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Re(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ba extends qe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],u=[],c=new V,h=new V,d=new V;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){const _=m/s*r,g=f/i*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(_),h.y=(t+e*Math.cos(g))*Math.sin(_),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),c.x=t*Math.cos(_),c.y=t*Math.sin(_),d.subVectors(h,c).normalize(),l.push(d.x,d.y,d.z),u.push(m/s),u.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){const _=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,T=(s+1)*f+m;o.push(_,g,T),o.push(g,p,T)}this.setIndex(o),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ba(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Dt extends Rr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wp,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class su extends Dt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Rx extends Rr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=q_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Px extends Rr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class sl extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Lx extends sl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const $l=new Se,fd=new V,pd=new V;class hm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Iu,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;fd.setFromMatrixPosition(t.matrixWorld),e.position.copy(fd),pd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pd),e.updateMatrixWorld(),$l.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($l),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply($l)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const md=new Se,Gr=new V,Xl=new V;class Dx extends hm{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Pt(4,2),this._viewportCount=6,this._viewports=[new Pe(2,1,1,1),new Pe(0,1,1,1),new Pe(3,1,1,1),new Pe(1,1,1,1),new Pe(3,0,1,1),new Pe(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Gr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Gr),Xl.copy(i.position),Xl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Xl),i.updateMatrixWorld(),s.makeTranslation(-Gr.x,-Gr.y,-Gr.z),md.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(md)}}class gd extends sl{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Dx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class dm extends tm{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ix extends hm{constructor(){super(new dm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _d extends sl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Ix}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ux extends sl{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Nx extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class vd{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=oe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(oe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ox extends ks{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function xd(n,t,e,i){const s=Fx(i);switch(e){case kp:return n*t;case zp:return n*t;case Hp:return n*t*2;case Tu:return n*t/s.components*s.byteLength;case Au:return n*t/s.components*s.byteLength;case Vp:return n*t*2/s.components*s.byteLength;case Cu:return n*t*2/s.components*s.byteLength;case Bp:return n*t*3/s.components*s.byteLength;case Jn:return n*t*4/s.components*s.byteLength;case Ru:return n*t*4/s.components*s.byteLength;case ga:case _a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case va:case xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rc:case Lc:return Math.max(n,16)*Math.max(t,8)/4;case Cc:case Pc:return Math.max(n,8)*Math.max(t,8)/2;case Dc:case Ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Uc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case kc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case zc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case $c:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case qc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ya:case jc:case Kc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Gp:case Zc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Jc:case Qc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fx(n){switch(n){case Fi:case Np:return{byteLength:1,components:1};case xo:case Op:case Ro:return{byteLength:2,components:1};case bu:case Eu:return{byteLength:2,components:4};case Is:case wu:case ui:return{byteLength:4,components:1};case Fp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mu);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fm(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function kx(n){const t=new WeakMap;function e(a,l){const u=a.array,c=a.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,c),a.onUploadCallback();let f;if(u instanceof Float32Array)f=n.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=n.SHORT;else if(u instanceof Uint32Array)f=n.UNSIGNED_INT;else if(u instanceof Int32Array)f=n.INT;else if(u instanceof Int8Array)f=n.BYTE;else if(u instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){const m=h[d],_=h[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){const _=h[f];n.bufferSubData(u,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=t.get(a);if(u===void 0)t.set(a,e(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:s,remove:r,update:o}}var Bx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zx=`#ifdef USE_ALPHAHASH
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
#endif`,Hx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$x=`#ifdef USE_AOMAP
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
#endif`,Xx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yx=`#ifdef USE_BATCHING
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
#endif`,qx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jx=`#ifdef USE_IRIDESCENCE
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
#endif`,Qx=`#ifdef USE_BUMPMAP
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
#endif`,ty=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ey=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ny=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ry=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,oy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ay=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ly=`#define PI 3.141592653589793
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
} // validated`,cy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,uy=`vec3 transformedNormal = objectNormal;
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
#endif`,hy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,py=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,my="gl_FragColor = linearToOutputTexel( gl_FragColor );",gy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_y=`#ifdef USE_ENVMAP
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
#endif`,vy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xy=`#ifdef USE_ENVMAP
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
#endif`,yy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,My=`#ifdef USE_ENVMAP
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
#endif`,Sy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,by=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ey=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ty=`#ifdef USE_GRADIENTMAP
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
}`,Ay=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Py=`uniform bool receiveShadow;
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
#endif`,Ly=`#ifdef USE_ENVMAP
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
#endif`,Dy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Oy=`PhysicalMaterial material;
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
#endif`,Fy=`struct PhysicalMaterial {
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
}`,ky=`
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
#endif`,By=`#if defined( RE_IndirectDiffuse )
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
#endif`,zy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$y=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qy=`#if defined( USE_POINTS_UV )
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
#endif`,jy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ky=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tM=`#ifdef USE_MORPHTARGETS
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
#endif`,eM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,aM=`#ifdef USE_NORMALMAP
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
#endif`,lM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_M=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,MM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,SM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wM=`float getShadowMask() {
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
#endif`,EM=`#ifdef USE_SKINNING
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
#endif`,AM=`#ifdef USE_SKINNING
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
#endif`,CM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,RM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,PM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,LM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,DM=`#ifdef USE_TRANSMISSION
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
#endif`,IM=`#ifdef USE_TRANSMISSION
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
#endif`,UM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,OM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,FM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,BM=`uniform sampler2D t2D;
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
}`,zM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,VM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,GM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WM=`#include <common>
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
}`,$M=`#if DEPTH_PACKING == 3200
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
}`,XM=`#define DISTANCE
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
}`,YM=`#define DISTANCE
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
}`,jM=`uniform sampler2D tEquirect;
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
}`,QM=`uniform vec3 diffuse;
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
}`,tS=`#define LAMBERT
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
}`,lS=`#define STANDARD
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
}`,dS=`uniform float size;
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
}`,_S=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Bx,alphahash_pars_fragment:zx,alphamap_fragment:Hx,alphamap_pars_fragment:Vx,alphatest_fragment:Gx,alphatest_pars_fragment:Wx,aomap_fragment:$x,aomap_pars_fragment:Xx,batching_pars_vertex:Yx,batching_vertex:qx,begin_vertex:jx,beginnormal_vertex:Kx,bsdfs:Zx,iridescence_fragment:Jx,bumpmap_pars_fragment:Qx,clipping_planes_fragment:ty,clipping_planes_pars_fragment:ey,clipping_planes_pars_vertex:ny,clipping_planes_vertex:iy,color_fragment:sy,color_pars_fragment:ry,color_pars_vertex:oy,color_vertex:ay,common:ly,cube_uv_reflection_fragment:cy,defaultnormal_vertex:uy,displacementmap_pars_vertex:hy,displacementmap_vertex:dy,emissivemap_fragment:fy,emissivemap_pars_fragment:py,colorspace_fragment:my,colorspace_pars_fragment:gy,envmap_fragment:_y,envmap_common_pars_fragment:vy,envmap_pars_fragment:xy,envmap_pars_vertex:yy,envmap_physical_pars_fragment:Ly,envmap_vertex:My,fog_vertex:Sy,fog_pars_vertex:wy,fog_fragment:by,fog_pars_fragment:Ey,gradientmap_pars_fragment:Ty,lightmap_pars_fragment:Ay,lights_lambert_fragment:Cy,lights_lambert_pars_fragment:Ry,lights_pars_begin:Py,lights_toon_fragment:Dy,lights_toon_pars_fragment:Iy,lights_phong_fragment:Uy,lights_phong_pars_fragment:Ny,lights_physical_fragment:Oy,lights_physical_pars_fragment:Fy,lights_fragment_begin:ky,lights_fragment_maps:By,lights_fragment_end:zy,logdepthbuf_fragment:Hy,logdepthbuf_pars_fragment:Vy,logdepthbuf_pars_vertex:Gy,logdepthbuf_vertex:Wy,map_fragment:$y,map_pars_fragment:Xy,map_particle_fragment:Yy,map_particle_pars_fragment:qy,metalnessmap_fragment:jy,metalnessmap_pars_fragment:Ky,morphinstance_vertex:Zy,morphcolor_vertex:Jy,morphnormal_vertex:Qy,morphtarget_pars_vertex:tM,morphtarget_vertex:eM,normal_fragment_begin:nM,normal_fragment_maps:iM,normal_pars_fragment:sM,normal_pars_vertex:rM,normal_vertex:oM,normalmap_pars_fragment:aM,clearcoat_normal_fragment_begin:lM,clearcoat_normal_fragment_maps:cM,clearcoat_pars_fragment:uM,iridescence_pars_fragment:hM,opaque_fragment:dM,packing:fM,premultiplied_alpha_fragment:pM,project_vertex:mM,dithering_fragment:gM,dithering_pars_fragment:_M,roughnessmap_fragment:vM,roughnessmap_pars_fragment:xM,shadowmap_pars_fragment:yM,shadowmap_pars_vertex:MM,shadowmap_vertex:SM,shadowmask_pars_fragment:wM,skinbase_vertex:bM,skinning_pars_vertex:EM,skinning_vertex:TM,skinnormal_vertex:AM,specularmap_fragment:CM,specularmap_pars_fragment:RM,tonemapping_fragment:PM,tonemapping_pars_fragment:LM,transmission_fragment:DM,transmission_pars_fragment:IM,uv_pars_fragment:UM,uv_pars_vertex:NM,uv_vertex:OM,worldpos_vertex:FM,background_vert:kM,background_frag:BM,backgroundCube_vert:zM,backgroundCube_frag:HM,cube_vert:VM,cube_frag:GM,depth_vert:WM,depth_frag:$M,distanceRGBA_vert:XM,distanceRGBA_frag:YM,equirect_vert:qM,equirect_frag:jM,linedashed_vert:KM,linedashed_frag:ZM,meshbasic_vert:JM,meshbasic_frag:QM,meshlambert_vert:tS,meshlambert_frag:eS,meshmatcap_vert:nS,meshmatcap_frag:iS,meshnormal_vert:sS,meshnormal_frag:rS,meshphong_vert:oS,meshphong_frag:aS,meshphysical_vert:lS,meshphysical_frag:cS,meshtoon_vert:uS,meshtoon_frag:hS,points_vert:dS,points_frag:fS,shadow_vert:pS,shadow_frag:mS,sprite_vert:gS,sprite_frag:_S},Ut={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},ai={basic:{uniforms:pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Nt(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:pn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:pn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Nt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:pn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:pn([Ut.points,Ut.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:pn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:pn([Ut.common,Ut.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:pn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:pn([Ut.sprite,Ut.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:pn([Ut.common,Ut.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:pn([Ut.lights,Ut.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};ai.physical={uniforms:pn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};const la={r:0,b:0,g:0},gs=new gi,vS=new Se;function xS(n,t,e,i,s,r,o){const a=new Nt(0);let l=r===!0?0:1,u,c,h=null,d=0,f=null;function m(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?e:t).get(x)),x}function _(b){let x=!1;const U=m(b);U===null?p(a,l):U&&U.isColor&&(p(U,1),x=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,x){const U=m(x);U&&(U.isCubeTexture||U.mapping===el)?(c===void 0&&(c=new _t(new le(1,1,1),new ki({name:"BackgroundCubeMaterial",uniforms:br(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),gs.copy(x.backgroundRotation),gs.x*=-1,gs.y*=-1,gs.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),c.material.uniforms.envMap.value=U,c.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vS.makeRotationFromEuler(gs)),c.material.toneMapped=ge.getTransfer(U.colorSpace)!==Ae,(h!==U||d!==U.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=U,d=U.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):U&&U.isTexture&&(u===void 0&&(u=new _t(new $e(2,2),new ki({name:"BackgroundMaterial",uniforms:br(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=U,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.toneMapped=ge.getTransfer(U.colorSpace)!==Ae,U.matrixAutoUpdate===!0&&U.updateMatrix(),u.material.uniforms.uvTransform.value.copy(U.matrix),(h!==U||d!==U.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=U,d=U.version,f=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null))}function p(b,x){b.getRGB(la,Qp(n)),i.buffers.color.setClear(la.r,la.g,la.b,x,o)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose()),u!==void 0&&(u.geometry.dispose(),u.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:_,addToRenderList:g,dispose:T}}function yS(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(S,O,G,K,rt){let ft=!1;const st=h(K,G,O);r!==st&&(r=st,u(r.object)),ft=f(S,K,G,rt),ft&&m(S,K,G,rt),rt!==null&&t.update(rt,n.ELEMENT_ARRAY_BUFFER),(ft||o)&&(o=!1,x(S,O,G,K),rt!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(rt).buffer))}function l(){return n.createVertexArray()}function u(S){return n.bindVertexArray(S)}function c(S){return n.deleteVertexArray(S)}function h(S,O,G){const K=G.wireframe===!0;let rt=i[S.id];rt===void 0&&(rt={},i[S.id]=rt);let ft=rt[O.id];ft===void 0&&(ft={},rt[O.id]=ft);let st=ft[K];return st===void 0&&(st=d(l()),ft[K]=st),st}function d(S){const O=[],G=[],K=[];for(let rt=0;rt<e;rt++)O[rt]=0,G[rt]=0,K[rt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:G,attributeDivisors:K,object:S,attributes:{},index:null}}function f(S,O,G,K){const rt=r.attributes,ft=O.attributes;let st=0;const j=G.getAttributes();for(const W in j)if(j[W].location>=0){const yt=rt[W];let bt=ft[W];if(bt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(bt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(bt=S.instanceColor)),yt===void 0||yt.attribute!==bt||bt&&yt.data!==bt.data)return!0;st++}return r.attributesNum!==st||r.index!==K}function m(S,O,G,K){const rt={},ft=O.attributes;let st=0;const j=G.getAttributes();for(const W in j)if(j[W].location>=0){let yt=ft[W];yt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(yt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(yt=S.instanceColor));const bt={};bt.attribute=yt,yt&&yt.data&&(bt.data=yt.data),rt[W]=bt,st++}r.attributes=rt,r.attributesNum=st,r.index=K}function _(){const S=r.newAttributes;for(let O=0,G=S.length;O<G;O++)S[O]=0}function g(S){p(S,0)}function p(S,O){const G=r.newAttributes,K=r.enabledAttributes,rt=r.attributeDivisors;G[S]=1,K[S]===0&&(n.enableVertexAttribArray(S),K[S]=1),rt[S]!==O&&(n.vertexAttribDivisor(S,O),rt[S]=O)}function T(){const S=r.newAttributes,O=r.enabledAttributes;for(let G=0,K=O.length;G<K;G++)O[G]!==S[G]&&(n.disableVertexAttribArray(G),O[G]=0)}function b(S,O,G,K,rt,ft,st){st===!0?n.vertexAttribIPointer(S,O,G,rt,ft):n.vertexAttribPointer(S,O,G,K,rt,ft)}function x(S,O,G,K){_();const rt=K.attributes,ft=G.getAttributes(),st=O.defaultAttributeValues;for(const j in ft){const W=ft[j];if(W.location>=0){let ut=rt[j];if(ut===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(ut=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(ut=S.instanceColor)),ut!==void 0){const yt=ut.normalized,bt=ut.itemSize,It=t.get(ut);if(It===void 0)continue;const jt=It.buffer,mt=It.type,tt=It.bytesPerElement,ot=mt===n.INT||mt===n.UNSIGNED_INT||ut.gpuType===wu;if(ut.isInterleavedBufferAttribute){const nt=ut.data,vt=nt.stride,xt=ut.offset;if(nt.isInstancedInterleavedBuffer){for(let Mt=0;Mt<W.locationSize;Mt++)p(W.location+Mt,nt.meshPerAttribute);S.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Mt=0;Mt<W.locationSize;Mt++)g(W.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,jt);for(let Mt=0;Mt<W.locationSize;Mt++)b(W.location+Mt,bt/W.locationSize,mt,yt,vt*tt,(xt+bt/W.locationSize*Mt)*tt,ot)}else{if(ut.isInstancedBufferAttribute){for(let nt=0;nt<W.locationSize;nt++)p(W.location+nt,ut.meshPerAttribute);S.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let nt=0;nt<W.locationSize;nt++)g(W.location+nt);n.bindBuffer(n.ARRAY_BUFFER,jt);for(let nt=0;nt<W.locationSize;nt++)b(W.location+nt,bt/W.locationSize,mt,yt,bt*tt,bt/W.locationSize*nt*tt,ot)}}else if(st!==void 0){const yt=st[j];if(yt!==void 0)switch(yt.length){case 2:n.vertexAttrib2fv(W.location,yt);break;case 3:n.vertexAttrib3fv(W.location,yt);break;case 4:n.vertexAttrib4fv(W.location,yt);break;default:n.vertexAttrib1fv(W.location,yt)}}}}T()}function U(){L();for(const S in i){const O=i[S];for(const G in O){const K=O[G];for(const rt in K)c(K[rt].object),delete K[rt];delete O[G]}delete i[S]}}function P(S){if(i[S.id]===void 0)return;const O=i[S.id];for(const G in O){const K=O[G];for(const rt in K)c(K[rt].object),delete K[rt];delete O[G]}delete i[S.id]}function I(S){for(const O in i){const G=i[O];if(G[S.id]===void 0)continue;const K=G[S.id];for(const rt in K)c(K[rt].object),delete K[rt];delete G[S.id]}}function L(){y(),o=!0,r!==s&&(r=s,u(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:y,dispose:U,releaseStatesOfGeometry:P,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:g,disableUnusedAttributes:T}}function MS(n,t,e){let i;function s(u){i=u}function r(u,c){n.drawArrays(i,u,c),e.update(c,i,1)}function o(u,c,h){h!==0&&(n.drawArraysInstanced(i,u,c,h),e.update(c,i,h))}function a(u,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,c,0,h);let f=0;for(let m=0;m<h;m++)f+=c[m];e.update(f,i,1)}function l(u,c,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<u.length;m++)o(u[m],c[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,u,0,c,0,d,0,h);let m=0;for(let _=0;_<h;_++)m+=c[_]*d[_];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function SS(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Jn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){const L=I===Ro&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Fi&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==ui&&!L)}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp";const c=l(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=m>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:U,maxSamples:P}}function wS(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new qi,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=c(h,d,0)},this.setState=function(h,d,f){const m=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?c(null):u();else{const T=r?0:i,b=T*4;let x=p.clippingState||null;l.value=x,x=c(m,d,b,f);for(let U=0;U!==b;++U)x[U]=e[U];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(h,d,f,m){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=f+_*4,T=d.matrixWorldInverse;a.getNormalMatrix(T),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,x=f;b!==_;++b,x+=4)o.copy(h[b]).applyMatrix4(T,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function bS(n){let t=new WeakMap;function e(o,a){return a===bc?o.mapping=xr:a===Ec&&(o.mapping=yr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===bc||a===Ec)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const u=new $v(l.height);return u.fromEquirectangularTexture(n,o),t.set(o,u),o.addEventListener("dispose",s),e(u.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const ur=4,yd=[.125,.215,.35,.446,.526,.582],Ss=20,Yl=new dm,Md=new Nt;let ql=null,jl=0,Kl=0,Zl=!1;const xs=(1+Math.sqrt(5))/2,ir=1/xs,Sd=[new V(-xs,ir,0),new V(xs,ir,0),new V(-ir,0,xs),new V(ir,0,xs),new V(0,xs,-ir),new V(0,xs,ir),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)];class wd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ql=this._renderer.getRenderTarget(),jl=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ql,jl,Kl),this._renderer.xr.enabled=Zl,t.scissorTest=!1,ca(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xr||t.mapping===yr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ql=this._renderer.getRenderTarget(),jl=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ci,minFilter:ci,generateMipmaps:!1,type:Ro,format:Jn,colorSpace:wr,depthBuffer:!1},s=bd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bd(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ES(r)),this._blurMaterial=TS(r,t,e)}return s}_compileMaterial(t){const e=new _t(this._lodPlanes[0],t);this._renderer.compile(e,Yl)}_sceneToCubeUV(t,e,i,s){const a=new Mn(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,d=c.toneMapping;c.getClearColor(Md),c.toneMapping=Qi,c.autoClear=!1;const f=new Ki({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),m=new _t(new le,f);let _=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(Md),_=!0);for(let p=0;p<6;p++){const T=p%3;T===0?(a.up.set(0,l[p],0),a.lookAt(u[p],0,0)):T===1?(a.up.set(0,0,l[p]),a.lookAt(0,u[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,u[p]));const b=this._cubeSize;ca(s,T*b,p>2?b:0,b,b),c.setRenderTarget(s),_&&c.render(m,a),c.render(t,a)}m.geometry.dispose(),m.material.dispose(),c.toneMapping=d,c.autoClear=h,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===xr||t.mapping===yr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ed());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new _t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;ca(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Yl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Sd[(s-r-1)%Sd.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,h=new _t(this._lodPlanes[s],u),d=u.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ss-1),_=r/m,g=isFinite(r)?1+Math.floor(c*_):Ss;g>Ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ss}`);const p=[];let T=0;for(let I=0;I<Ss;++I){const L=I/_,y=Math.exp(-L*L/2);p.push(y),I===0?T+=y:I<g&&(T+=2*y)}for(let I=0;I<p.length;I++)p[I]=p[I]/T;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:b}=this;d.dTheta.value=m,d.mipInt.value=b-i;const x=this._sizeLods[s],U=3*x*(s>b-ur?s-b+ur:0),P=4*(this._cubeSize-x);ca(e,U,P,3*x,2*x),l.setRenderTarget(e),l.render(h,Yl)}}function ES(n){const t=[],e=[],i=[];let s=n;const r=n-ur+1+yd.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-ur?l=yd[o-n+ur-1]:o===0&&(l=0),i.push(l);const u=1/(a-2),c=-u,h=1+u,d=[c,c,h,c,h,h,c,c,h,h,c,h],f=6,m=6,_=3,g=2,p=1,T=new Float32Array(_*m*f),b=new Float32Array(g*m*f),x=new Float32Array(p*m*f);for(let P=0;P<f;P++){const I=P%3*2/3-1,L=P>2?0:-1,y=[I,L,0,I+2/3,L,0,I+2/3,L+1,0,I,L,0,I+2/3,L+1,0,I,L+1,0];T.set(y,_*m*P),b.set(d,g*m*P);const S=[P,P,P,P,P,P];x.set(S,p*m*P)}const U=new qe;U.setAttribute("position",new Dn(T,_)),U.setAttribute("uv",new Dn(b,g)),U.setAttribute("faceIndex",new Dn(x,p)),t.push(U),s>ur&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function bd(n,t,e){const i=new Us(n,t,e);return i.texture.mapping=el,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ca(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function TS(n,t,e){const i=new Float32Array(Ss),s=new V(0,1,0);return new ki({name:"SphericalGaussianBlur",defines:{n:Ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bu(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Ed(){return new ki({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bu(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Td(){return new ki({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Bu(){return`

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
	`}function AS(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,u=l===bc||l===Ec,c=l===xr||l===yr;if(u||c){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new wd(n)),h=u?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return u&&f&&f.height>0||c&&f&&s(f)?(e===null&&(e=new wd(n)),h=u?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const u=6;for(let c=0;c<u;c++)a[c]!==void 0&&l++;return l===u}function r(a){const l=a.target;l.removeEventListener("dispose",r);const u=t.get(l);u!==void 0&&(t.delete(l),u.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function CS(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&ar("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function RS(n,t,e,i){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)t.update(d[f],n.ARRAY_BUFFER)}function u(h){const d=[],f=h.index,m=h.attributes.position;let _=0;if(f!==null){const T=f.array;_=f.version;for(let b=0,x=T.length;b<x;b+=3){const U=T[b+0],P=T[b+1],I=T[b+2];d.push(U,P,P,I,I,U)}}else if(m!==void 0){const T=m.array;_=m.version;for(let b=0,x=T.length/3-1;b<x;b+=3){const U=b+0,P=b+1,I=b+2;d.push(U,P,P,I,I,U)}}else return;const g=new(Xp(d)?Jp:Zp)(d,1);g.version=_;const p=r.get(h);p&&t.remove(p),r.set(h,g)}function c(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&u(h)}else u(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:c}}function PS(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function u(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,d*o,m),e.update(f,i,m))}function c(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function h(d,f,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)u(d[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,m);let p=0;for(let T=0;T<m;T++)p+=f[T]*_[T];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function LS(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function DS(n,t,e){const i=new WeakMap,s=new Pe;function r(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let S=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],T=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let x=0;m===!0&&(x=1),_===!0&&(x=2),g===!0&&(x=3);let U=a.attributes.position.count*x,P=1;U>t.maxTextureSize&&(P=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);const I=new Float32Array(U*P*4*h),L=new qp(I,U,P,h);L.type=ui,L.needsUpdate=!0;const y=x*4;for(let O=0;O<h;O++){const G=p[O],K=T[O],rt=b[O],ft=U*P*4*O;for(let st=0;st<G.count;st++){const j=st*y;m===!0&&(s.fromBufferAttribute(G,st),I[ft+j+0]=s.x,I[ft+j+1]=s.y,I[ft+j+2]=s.z,I[ft+j+3]=0),_===!0&&(s.fromBufferAttribute(K,st),I[ft+j+4]=s.x,I[ft+j+5]=s.y,I[ft+j+6]=s.z,I[ft+j+7]=0),g===!0&&(s.fromBufferAttribute(rt,st),I[ft+j+8]=s.x,I[ft+j+9]=s.y,I[ft+j+10]=s.z,I[ft+j+11]=rt.itemSize===4?s.w:1)}}d={count:h,texture:L,size:new Pt(U,P)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<u.length;g++)m+=u[g];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function IS(n,t,e,i){let s=new WeakMap;function r(l){const u=i.render.frame,c=l.geometry,h=t.get(l,c);if(s.get(h)!==u&&(t.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==u&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function o(){s=new WeakMap}function a(l){const u=l.target;u.removeEventListener("dispose",a),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:o}}const pm=new vn,Ad=new nm(1,1),mm=new qp,gm=new Rv,_m=new em,Cd=[],Rd=[],Pd=new Float32Array(16),Ld=new Float32Array(9),Dd=new Float32Array(4);function Pr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Cd[s];if(r===void 0&&(r=new Float32Array(s),Cd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function rl(n,t){let e=Rd[t];e===void 0&&(e=new Int32Array(t),Rd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function US(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function NS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),Je(e,t)}}function OS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),Je(e,t)}}function FS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),Je(e,t)}}function kS(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;Dd.set(i),n.uniformMatrix2fv(this.addr,!1,Dd),Je(e,i)}}function BS(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;Ld.set(i),n.uniformMatrix3fv(this.addr,!1,Ld),Je(e,i)}}function zS(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;Pd.set(i),n.uniformMatrix4fv(this.addr,!1,Pd),Je(e,i)}}function HS(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function VS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),Je(e,t)}}function GS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),Je(e,t)}}function WS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),Je(e,t)}}function $S(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function XS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),Je(e,t)}}function YS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),Je(e,t)}}function qS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),Je(e,t)}}function jS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ad.compareFunction=$p,r=Ad):r=pm,e.setTexture2D(t||r,s)}function KS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||gm,s)}function ZS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||_m,s)}function JS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||mm,s)}function QS(n){switch(n){case 5126:return US;case 35664:return NS;case 35665:return OS;case 35666:return FS;case 35674:return kS;case 35675:return BS;case 35676:return zS;case 5124:case 35670:return HS;case 35667:case 35671:return VS;case 35668:case 35672:return GS;case 35669:case 35673:return WS;case 5125:return $S;case 36294:return XS;case 36295:return YS;case 36296:return qS;case 35678:case 36198:case 36298:case 36306:case 35682:return jS;case 35679:case 36299:case 36307:return KS;case 35680:case 36300:case 36308:case 36293:return ZS;case 36289:case 36303:case 36311:case 36292:return JS}}function t1(n,t){n.uniform1fv(this.addr,t)}function e1(n,t){const e=Pr(t,this.size,2);n.uniform2fv(this.addr,e)}function n1(n,t){const e=Pr(t,this.size,3);n.uniform3fv(this.addr,e)}function i1(n,t){const e=Pr(t,this.size,4);n.uniform4fv(this.addr,e)}function s1(n,t){const e=Pr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function r1(n,t){const e=Pr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function o1(n,t){const e=Pr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function a1(n,t){n.uniform1iv(this.addr,t)}function l1(n,t){n.uniform2iv(this.addr,t)}function c1(n,t){n.uniform3iv(this.addr,t)}function u1(n,t){n.uniform4iv(this.addr,t)}function h1(n,t){n.uniform1uiv(this.addr,t)}function d1(n,t){n.uniform2uiv(this.addr,t)}function f1(n,t){n.uniform3uiv(this.addr,t)}function p1(n,t){n.uniform4uiv(this.addr,t)}function m1(n,t,e){const i=this.cache,s=t.length,r=rl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||pm,r[o])}function g1(n,t,e){const i=this.cache,s=t.length,r=rl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gm,r[o])}function _1(n,t,e){const i=this.cache,s=t.length,r=rl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||_m,r[o])}function v1(n,t,e){const i=this.cache,s=t.length,r=rl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||mm,r[o])}function x1(n){switch(n){case 5126:return t1;case 35664:return e1;case 35665:return n1;case 35666:return i1;case 35674:return s1;case 35675:return r1;case 35676:return o1;case 5124:case 35670:return a1;case 35667:case 35671:return l1;case 35668:case 35672:return c1;case 35669:case 35673:return u1;case 5125:return h1;case 36294:return d1;case 36295:return f1;case 36296:return p1;case 35678:case 36198:case 36298:case 36306:case 35682:return m1;case 35679:case 36299:case 36307:return g1;case 35680:case 36300:case 36308:case 36293:return _1;case 36289:case 36303:case 36311:case 36292:return v1}}class y1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=QS(e.type)}}class M1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=x1(e.type)}}class S1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Jl=/(\w+)(\])?(\[|\.)?/g;function Id(n,t){n.seq.push(t),n.map[t.id]=t}function w1(n,t,e){const i=n.name,s=i.length;for(Jl.lastIndex=0;;){const r=Jl.exec(i),o=Jl.lastIndex;let a=r[1];const l=r[2]==="]",u=r[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===s){Id(e,u===void 0?new y1(a,n,t):new M1(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new S1(a),Id(e,h)),e=h}}}class Ma{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);w1(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Ud(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const b1=37297;let E1=0;function T1(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Nd=new se;function A1(n){ge._getMatrix(Nd,ge.workingColorSpace,n);const t=`mat3( ${Nd.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(n)){case Ua:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Od(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+T1(n.getShaderSource(t),o)}else return s}function C1(n,t){const e=A1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function R1(n,t){let e;switch(t){case H_:e="Linear";break;case V_:e="Reinhard";break;case G_:e="Cineon";break;case Su:e="ACESFilmic";break;case $_:e="AgX";break;case X_:e="Neutral";break;case W_:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ua=new V;function P1(){ge.getLuminanceCoefficients(ua);const n=ua.x.toFixed(4),t=ua.y.toFixed(4),e=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function D1(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function I1(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function qr(n){return n!==""}function Fd(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const U1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(n){return n.replace(U1,O1)}const N1=new Map;function O1(n,t){let e=ae[t];if(e===void 0){const i=N1.get(t);if(i!==void 0)e=ae[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ru(e)}const F1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bd(n){return n.replace(F1,k1)}function k1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zd(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function B1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Lp?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Dp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ci&&(t="SHADOWMAP_TYPE_VSM"),t}function z1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case xr:case yr:t="ENVMAP_TYPE_CUBE";break;case el:t="ENVMAP_TYPE_CUBE_UV";break}return t}function H1(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case yr:t="ENVMAP_MODE_REFRACTION";break}return t}function V1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ip:t="ENVMAP_BLENDING_MULTIPLY";break;case B_:t="ENVMAP_BLENDING_MIX";break;case z_:t="ENVMAP_BLENDING_ADD";break}return t}function G1(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function W1(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=B1(e),u=z1(e),c=H1(e),h=V1(e),d=G1(e),f=L1(e),m=D1(r),_=s.createProgram();let g,p,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(qr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(qr).join(`
`),p.length>0&&(p+=`
`)):(g=[zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),p=[zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qi?"#define TONE_MAPPING":"",e.toneMapping!==Qi?ae.tonemapping_pars_fragment:"",e.toneMapping!==Qi?R1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,C1("linearToOutputTexel",e.outputColorSpace),P1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qr).join(`
`)),o=ru(o),o=Fd(o,e),o=kd(o,e),a=ru(a),a=Fd(a,e),a=kd(a,e),o=Bd(o),a=Bd(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=T+g+o,x=T+p+a,U=Ud(s,s.VERTEX_SHADER,b),P=Ud(s,s.FRAGMENT_SHADER,x);s.attachShader(_,U),s.attachShader(_,P),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function I(O){if(n.debug.checkShaderErrors){const G=s.getProgramInfoLog(_).trim(),K=s.getShaderInfoLog(U).trim(),rt=s.getShaderInfoLog(P).trim();let ft=!0,st=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ft=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,U,P);else{const j=Od(s,U,"vertex"),W=Od(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+G+`
`+j+`
`+W)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(K===""||rt==="")&&(st=!1);st&&(O.diagnostics={runnable:ft,programLog:G,vertexShader:{log:K,prefix:g},fragmentShader:{log:rt,prefix:p}})}s.deleteShader(U),s.deleteShader(P),L=new Ma(s,_),y=I1(s,_)}let L;this.getUniforms=function(){return L===void 0&&I(this),L};let y;this.getAttributes=function(){return y===void 0&&I(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,b1)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=U,this.fragmentShader=P,this}let $1=0;class X1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Y1(t),e.set(t,i)),i}}class Y1{constructor(t){this.id=$1++,this.code=t,this.usedTimes=0}}function q1(n,t,e,i,s,r,o){const a=new jp,l=new X1,u=new Set,c=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return u.add(y),y===0?"uv":`uv${y}`}function g(y,S,O,G,K){const rt=G.fog,ft=K.geometry,st=y.isMeshStandardMaterial?G.environment:null,j=(y.isMeshStandardMaterial?e:t).get(y.envMap||st),W=j&&j.mapping===el?j.image.height:null,ut=m[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const yt=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,bt=yt!==void 0?yt.length:0;let It=0;ft.morphAttributes.position!==void 0&&(It=1),ft.morphAttributes.normal!==void 0&&(It=2),ft.morphAttributes.color!==void 0&&(It=3);let jt,mt,tt,ot;if(ut){const be=ai[ut];jt=be.vertexShader,mt=be.fragmentShader}else jt=y.vertexShader,mt=y.fragmentShader,l.update(y),tt=l.getVertexShaderID(y),ot=l.getFragmentShaderID(y);const nt=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),xt=K.isInstancedMesh===!0,Mt=K.isBatchedMesh===!0,A=!!y.map,E=!!y.matcap,D=!!j,M=!!y.aoMap,Y=!!y.lightMap,F=!!y.bumpMap,B=!!y.normalMap,z=!!y.displacementMap,X=!!y.emissiveMap,H=!!y.metalnessMap,w=!!y.roughnessMap,v=y.anisotropy>0,N=y.clearcoat>0,k=y.dispersion>0,it=y.iridescence>0,$=y.sheen>0,gt=y.transmission>0,ht=v&&!!y.anisotropyMap,wt=N&&!!y.clearcoatMap,Ot=N&&!!y.clearcoatNormalMap,dt=N&&!!y.clearcoatRoughnessMap,Ct=it&&!!y.iridescenceMap,Wt=it&&!!y.iridescenceThicknessMap,Lt=$&&!!y.sheenColorMap,Tt=$&&!!y.sheenRoughnessMap,ne=!!y.specularMap,te=!!y.specularColorMap,Ue=!!y.specularIntensityMap,Z=gt&&!!y.transmissionMap,Ft=gt&&!!y.thicknessMap,pt=!!y.gradientMap,St=!!y.alphaMap,zt=y.alphaTest>0,Bt=!!y.alphaHash,ie=!!y.extensions;let Be=Qi;y.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Be=n.toneMapping);const on={shaderID:ut,shaderType:y.type,shaderName:y.name,vertexShader:jt,fragmentShader:mt,defines:y.defines,customVertexShaderID:tt,customFragmentShaderID:ot,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Mt,batchingColor:Mt&&K._colorsTexture!==null,instancing:xt,instancingColor:xt&&K.instanceColor!==null,instancingMorph:xt&&K.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:nt===null?n.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:wr,alphaToCoverage:!!y.alphaToCoverage,map:A,matcap:E,envMap:D,envMapMode:D&&j.mapping,envMapCubeUVHeight:W,aoMap:M,lightMap:Y,bumpMap:F,normalMap:B,displacementMap:d&&z,emissiveMap:X,normalMapObjectSpace:B&&y.normalMapType===K_,normalMapTangentSpace:B&&y.normalMapType===Wp,metalnessMap:H,roughnessMap:w,anisotropy:v,anisotropyMap:ht,clearcoat:N,clearcoatMap:wt,clearcoatNormalMap:Ot,clearcoatRoughnessMap:dt,dispersion:k,iridescence:it,iridescenceMap:Ct,iridescenceThicknessMap:Wt,sheen:$,sheenColorMap:Lt,sheenRoughnessMap:Tt,specularMap:ne,specularColorMap:te,specularIntensityMap:Ue,transmission:gt,transmissionMap:Z,thicknessMap:Ft,gradientMap:pt,opaque:y.transparent===!1&&y.blending===pr&&y.alphaToCoverage===!1,alphaMap:St,alphaTest:zt,alphaHash:Bt,combine:y.combine,mapUv:A&&_(y.map.channel),aoMapUv:M&&_(y.aoMap.channel),lightMapUv:Y&&_(y.lightMap.channel),bumpMapUv:F&&_(y.bumpMap.channel),normalMapUv:B&&_(y.normalMap.channel),displacementMapUv:z&&_(y.displacementMap.channel),emissiveMapUv:X&&_(y.emissiveMap.channel),metalnessMapUv:H&&_(y.metalnessMap.channel),roughnessMapUv:w&&_(y.roughnessMap.channel),anisotropyMapUv:ht&&_(y.anisotropyMap.channel),clearcoatMapUv:wt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Ot&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&_(y.sheenRoughnessMap.channel),specularMapUv:ne&&_(y.specularMap.channel),specularColorMapUv:te&&_(y.specularColorMap.channel),specularIntensityMapUv:Ue&&_(y.specularIntensityMap.channel),transmissionMapUv:Z&&_(y.transmissionMap.channel),thicknessMapUv:Ft&&_(y.thicknessMap.channel),alphaMapUv:St&&_(y.alphaMap.channel),vertexTangents:!!ft.attributes.tangent&&(B||v),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!ft.attributes.uv&&(A||St),fog:!!rt,useFog:y.fog===!0,fogExp2:!!rt&&rt.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:vt,skinning:K.isSkinnedMesh===!0,morphTargets:ft.morphAttributes.position!==void 0,morphNormals:ft.morphAttributes.normal!==void 0,morphColors:ft.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:It,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:Be,decodeVideoTexture:A&&y.map.isVideoTexture===!0&&ge.getTransfer(y.map.colorSpace)===Ae,decodeVideoTextureEmissive:X&&y.emissiveMap.isVideoTexture===!0&&ge.getTransfer(y.emissiveMap.colorSpace)===Ae,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===An,flipSided:y.side===_n,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ie&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&y.extensions.multiDraw===!0||Mt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return on.vertexUv1s=u.has(1),on.vertexUv2s=u.has(2),on.vertexUv3s=u.has(3),u.clear(),on}function p(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const O in y.defines)S.push(O),S.push(y.defines[O]);return y.isRawShaderMaterial===!1&&(T(S,y),b(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function T(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function b(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function x(y){const S=m[y.type];let O;if(S){const G=ai[S];O=Hv.clone(G.uniforms)}else O=y.uniforms;return O}function U(y,S){let O;for(let G=0,K=c.length;G<K;G++){const rt=c[G];if(rt.cacheKey===S){O=rt,++O.usedTimes;break}}return O===void 0&&(O=new W1(n,S,y,r),c.push(O)),O}function P(y){if(--y.usedTimes===0){const S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),y.destroy()}}function I(y){l.remove(y)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:U,releaseProgram:P,releaseShaderCache:I,programs:c,dispose:L}}function j1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function K1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Hd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Vd(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,d,f,m,_,g){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:_,group:g},n[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=_,p.group=g),t++,p}function a(h,d,f,m,_,g){const p=o(h,d,f,m,_,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(h,d,f,m,_,g){const p=o(h,d,f,m,_,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function u(h,d){e.length>1&&e.sort(h||K1),i.length>1&&i.sort(d||Hd),s.length>1&&s.sort(d||Hd)}function c(){for(let h=t,d=n.length;h<d;h++){const f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:c,sort:u}}function Z1(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Vd,n.set(i,[o])):s>=r.length?(o=new Vd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function J1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new Nt};break;case"SpotLight":e={position:new V,direction:new V,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function Q1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let tw=0;function ew(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function nw(n){const t=new J1,e=Q1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new V);const s=new V,r=new Se,o=new Se;function a(u){let c=0,h=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,T=0,b=0,x=0,U=0,P=0,I=0;u.sort(ew);for(let y=0,S=u.length;y<S;y++){const O=u[y],G=O.color,K=O.intensity,rt=O.distance,ft=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)c+=G.r*K,h+=G.g*K,d+=G.b*K;else if(O.isLightProbe){for(let st=0;st<9;st++)i.probe[st].addScaledVector(O.sh.coefficients[st],K);I++}else if(O.isDirectionalLight){const st=t.get(O);if(st.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const j=O.shadow,W=e.get(O);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=ft,i.directionalShadowMatrix[f]=O.shadow.matrix,T++}i.directional[f]=st,f++}else if(O.isSpotLight){const st=t.get(O);st.position.setFromMatrixPosition(O.matrixWorld),st.color.copy(G).multiplyScalar(K),st.distance=rt,st.coneCos=Math.cos(O.angle),st.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),st.decay=O.decay,i.spot[_]=st;const j=O.shadow;if(O.map&&(i.spotLightMap[U]=O.map,U++,j.updateMatrices(O),O.castShadow&&P++),i.spotLightMatrix[_]=j.matrix,O.castShadow){const W=e.get(O);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=ft,x++}_++}else if(O.isRectAreaLight){const st=t.get(O);st.color.copy(G).multiplyScalar(K),st.halfWidth.set(O.width*.5,0,0),st.halfHeight.set(0,O.height*.5,0),i.rectArea[g]=st,g++}else if(O.isPointLight){const st=t.get(O);if(st.color.copy(O.color).multiplyScalar(O.intensity),st.distance=O.distance,st.decay=O.decay,O.castShadow){const j=O.shadow,W=e.get(O);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=ft,i.pointShadowMatrix[m]=O.shadow.matrix,b++}i.point[m]=st,m++}else if(O.isHemisphereLight){const st=t.get(O);st.skyColor.copy(O.color).multiplyScalar(K),st.groundColor.copy(O.groundColor).multiplyScalar(K),i.hemi[p]=st,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_FLOAT_1,i.rectAreaLTC2=Ut.LTC_FLOAT_2):(i.rectAreaLTC1=Ut.LTC_HALF_1,i.rectAreaLTC2=Ut.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=d;const L=i.hash;(L.directionalLength!==f||L.pointLength!==m||L.spotLength!==_||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==T||L.numPointShadows!==b||L.numSpotShadows!==x||L.numSpotMaps!==U||L.numLightProbes!==I)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=x+U-P,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=I,L.directionalLength=f,L.pointLength=m,L.spotLength=_,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=T,L.numPointShadows=b,L.numSpotShadows=x,L.numSpotMaps=U,L.numLightProbes=I,i.version=tw++)}function l(u,c){let h=0,d=0,f=0,m=0,_=0;const g=c.matrixWorldInverse;for(let p=0,T=u.length;p<T;p++){const b=u[p];if(b.isDirectionalLight){const x=i.directional[h];x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),h++}else if(b.isSpotLight){const x=i.spot[f];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(b.isRectAreaLight){const x=i.rectArea[m];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function Gd(n){const t=new nw(n),e=[],i=[];function s(c){u.camera=c,e.length=0,i.length=0}function r(c){e.push(c)}function o(c){i.push(c)}function a(){t.setup(e)}function l(c){t.setupView(e,c)}const u={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function iw(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Gd(n),t.set(s,[a])):r>=o.length?(a=new Gd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const sw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rw=`uniform sampler2D shadow_pass;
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
}`;function ow(n,t,e){let i=new Iu;const s=new Pt,r=new Pt,o=new Pe,a=new Rx({depthPacking:j_}),l=new Px,u={},c=e.maxTextureSize,h={[is]:_n,[_n]:is,[An]:An},d=new ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:sw,fragmentShader:rw}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new qe;m.setAttribute("position",new Dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new _t(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lp;let p=this.type;this.render=function(P,I,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||P.length===0)return;const y=n.getRenderTarget(),S=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Ji),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const K=p!==Ci&&this.type===Ci,rt=p===Ci&&this.type!==Ci;for(let ft=0,st=P.length;ft<st;ft++){const j=P[ft],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const ut=W.getFrameExtents();if(s.multiply(ut),r.copy(W.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/ut.x),s.x=r.x*ut.x,W.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/ut.y),s.y=r.y*ut.y,W.mapSize.y=r.y)),W.map===null||K===!0||rt===!0){const bt=this.type!==Ci?{minFilter:Ln,magFilter:Ln}:{};W.map!==null&&W.map.dispose(),W.map=new Us(s.x,s.y,bt),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const yt=W.getViewportCount();for(let bt=0;bt<yt;bt++){const It=W.getViewport(bt);o.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),G.viewport(o),W.updateMatrices(j,bt),i=W.getFrustum(),x(I,L,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===Ci&&T(W,L),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(y,S,O)};function T(P,I){const L=t.update(_);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Us(s.x,s.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(I,null,L,d,_,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(I,null,L,f,_,null)}function b(P,I,L,y){let S=null;const O=L.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(O!==void 0)S=O;else if(S=L.isPointLight===!0?l:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const G=S.uuid,K=I.uuid;let rt=u[G];rt===void 0&&(rt={},u[G]=rt);let ft=rt[K];ft===void 0&&(ft=S.clone(),rt[K]=ft,I.addEventListener("dispose",U)),S=ft}if(S.visible=I.visible,S.wireframe=I.wireframe,y===Ci?S.side=I.shadowSide!==null?I.shadowSide:I.side:S.side=I.shadowSide!==null?I.shadowSide:h[I.side],S.alphaMap=I.alphaMap,S.alphaTest=I.alphaTest,S.map=I.map,S.clipShadows=I.clipShadows,S.clippingPlanes=I.clippingPlanes,S.clipIntersection=I.clipIntersection,S.displacementMap=I.displacementMap,S.displacementScale=I.displacementScale,S.displacementBias=I.displacementBias,S.wireframeLinewidth=I.wireframeLinewidth,S.linewidth=I.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const G=n.properties.get(S);G.light=L}return S}function x(P,I,L,y,S){if(P.visible===!1)return;if(P.layers.test(I.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&S===Ci)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,P.matrixWorld);const K=t.update(P),rt=P.material;if(Array.isArray(rt)){const ft=K.groups;for(let st=0,j=ft.length;st<j;st++){const W=ft[st],ut=rt[W.materialIndex];if(ut&&ut.visible){const yt=b(P,ut,y,S);P.onBeforeShadow(n,P,I,L,K,yt,W),n.renderBufferDirect(L,null,K,yt,P,W),P.onAfterShadow(n,P,I,L,K,yt,W)}}}else if(rt.visible){const ft=b(P,rt,y,S);P.onBeforeShadow(n,P,I,L,K,ft,null),n.renderBufferDirect(L,null,K,ft,P,null),P.onAfterShadow(n,P,I,L,K,ft,null)}}const G=P.children;for(let K=0,rt=G.length;K<rt;K++)x(G[K],I,L,y,S)}function U(P){P.target.removeEventListener("dispose",U);for(const L in u){const y=u[L],S=P.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const aw={[_c]:vc,[xc]:Sc,[yc]:wc,[vr]:Mc,[vc]:_c,[Sc]:xc,[wc]:yc,[Mc]:vr};function lw(n,t){function e(){let Z=!1;const Ft=new Pe;let pt=null;const St=new Pe(0,0,0,0);return{setMask:function(zt){pt!==zt&&!Z&&(n.colorMask(zt,zt,zt,zt),pt=zt)},setLocked:function(zt){Z=zt},setClear:function(zt,Bt,ie,Be,on){on===!0&&(zt*=Be,Bt*=Be,ie*=Be),Ft.set(zt,Bt,ie,Be),St.equals(Ft)===!1&&(n.clearColor(zt,Bt,ie,Be),St.copy(Ft))},reset:function(){Z=!1,pt=null,St.set(-1,0,0,0)}}}function i(){let Z=!1,Ft=!1,pt=null,St=null,zt=null;return{setReversed:function(Bt){if(Ft!==Bt){const ie=t.get("EXT_clip_control");Ft?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT);const Be=zt;zt=null,this.setClear(Be)}Ft=Bt},getReversed:function(){return Ft},setTest:function(Bt){Bt?nt(n.DEPTH_TEST):vt(n.DEPTH_TEST)},setMask:function(Bt){pt!==Bt&&!Z&&(n.depthMask(Bt),pt=Bt)},setFunc:function(Bt){if(Ft&&(Bt=aw[Bt]),St!==Bt){switch(Bt){case _c:n.depthFunc(n.NEVER);break;case vc:n.depthFunc(n.ALWAYS);break;case xc:n.depthFunc(n.LESS);break;case vr:n.depthFunc(n.LEQUAL);break;case yc:n.depthFunc(n.EQUAL);break;case Mc:n.depthFunc(n.GEQUAL);break;case Sc:n.depthFunc(n.GREATER);break;case wc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=Bt}},setLocked:function(Bt){Z=Bt},setClear:function(Bt){zt!==Bt&&(Ft&&(Bt=1-Bt),n.clearDepth(Bt),zt=Bt)},reset:function(){Z=!1,pt=null,St=null,zt=null,Ft=!1}}}function s(){let Z=!1,Ft=null,pt=null,St=null,zt=null,Bt=null,ie=null,Be=null,on=null;return{setTest:function(be){Z||(be?nt(n.STENCIL_TEST):vt(n.STENCIL_TEST))},setMask:function(be){Ft!==be&&!Z&&(n.stencilMask(be),Ft=be)},setFunc:function(be,Vn,vi){(pt!==be||St!==Vn||zt!==vi)&&(n.stencilFunc(be,Vn,vi),pt=be,St=Vn,zt=vi)},setOp:function(be,Vn,vi){(Bt!==be||ie!==Vn||Be!==vi)&&(n.stencilOp(be,Vn,vi),Bt=be,ie=Vn,Be=vi)},setLocked:function(be){Z=be},setClear:function(be){on!==be&&(n.clearStencil(be),on=be)},reset:function(){Z=!1,Ft=null,pt=null,St=null,zt=null,Bt=null,ie=null,Be=null,on=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,u=new WeakMap;let c={},h={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,T=null,b=null,x=null,U=null,P=null,I=new Nt(0,0,0),L=0,y=!1,S=null,O=null,G=null,K=null,rt=null;const ft=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let st=!1,j=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),st=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),st=j>=2);let ut=null,yt={};const bt=n.getParameter(n.SCISSOR_BOX),It=n.getParameter(n.VIEWPORT),jt=new Pe().fromArray(bt),mt=new Pe().fromArray(It);function tt(Z,Ft,pt,St){const zt=new Uint8Array(4),Bt=n.createTexture();n.bindTexture(Z,Bt),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ie=0;ie<pt;ie++)Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?n.texImage3D(Ft,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,zt):n.texImage2D(Ft+ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,zt);return Bt}const ot={};ot[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),ot[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ot[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(n.DEPTH_TEST),o.setFunc(vr),F(!1),B(Ih),nt(n.CULL_FACE),M(Ji);function nt(Z){c[Z]!==!0&&(n.enable(Z),c[Z]=!0)}function vt(Z){c[Z]!==!1&&(n.disable(Z),c[Z]=!1)}function xt(Z,Ft){return h[Z]!==Ft?(n.bindFramebuffer(Z,Ft),h[Z]=Ft,Z===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Ft),Z===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Ft),!0):!1}function Mt(Z,Ft){let pt=f,St=!1;if(Z){pt=d.get(Ft),pt===void 0&&(pt=[],d.set(Ft,pt));const zt=Z.textures;if(pt.length!==zt.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let Bt=0,ie=zt.length;Bt<ie;Bt++)pt[Bt]=n.COLOR_ATTACHMENT0+Bt;pt.length=zt.length,St=!0}}else pt[0]!==n.BACK&&(pt[0]=n.BACK,St=!0);St&&n.drawBuffers(pt)}function A(Z){return m!==Z?(n.useProgram(Z),m=Z,!0):!1}const E={[Ms]:n.FUNC_ADD,[S_]:n.FUNC_SUBTRACT,[w_]:n.FUNC_REVERSE_SUBTRACT};E[b_]=n.MIN,E[E_]=n.MAX;const D={[T_]:n.ZERO,[A_]:n.ONE,[C_]:n.SRC_COLOR,[mc]:n.SRC_ALPHA,[U_]:n.SRC_ALPHA_SATURATE,[D_]:n.DST_COLOR,[P_]:n.DST_ALPHA,[R_]:n.ONE_MINUS_SRC_COLOR,[gc]:n.ONE_MINUS_SRC_ALPHA,[I_]:n.ONE_MINUS_DST_COLOR,[L_]:n.ONE_MINUS_DST_ALPHA,[N_]:n.CONSTANT_COLOR,[O_]:n.ONE_MINUS_CONSTANT_COLOR,[F_]:n.CONSTANT_ALPHA,[k_]:n.ONE_MINUS_CONSTANT_ALPHA};function M(Z,Ft,pt,St,zt,Bt,ie,Be,on,be){if(Z===Ji){_===!0&&(vt(n.BLEND),_=!1);return}if(_===!1&&(nt(n.BLEND),_=!0),Z!==M_){if(Z!==g||be!==y){if((p!==Ms||x!==Ms)&&(n.blendEquation(n.FUNC_ADD),p=Ms,x=Ms),be)switch(Z){case pr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ia:n.blendFunc(n.ONE,n.ONE);break;case Uh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ia:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Uh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}T=null,b=null,U=null,P=null,I.set(0,0,0),L=0,g=Z,y=be}return}zt=zt||Ft,Bt=Bt||pt,ie=ie||St,(Ft!==p||zt!==x)&&(n.blendEquationSeparate(E[Ft],E[zt]),p=Ft,x=zt),(pt!==T||St!==b||Bt!==U||ie!==P)&&(n.blendFuncSeparate(D[pt],D[St],D[Bt],D[ie]),T=pt,b=St,U=Bt,P=ie),(Be.equals(I)===!1||on!==L)&&(n.blendColor(Be.r,Be.g,Be.b,on),I.copy(Be),L=on),g=Z,y=!1}function Y(Z,Ft){Z.side===An?vt(n.CULL_FACE):nt(n.CULL_FACE);let pt=Z.side===_n;Ft&&(pt=!pt),F(pt),Z.blending===pr&&Z.transparent===!1?M(Ji):M(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);const St=Z.stencilWrite;a.setTest(St),St&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),X(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function F(Z){S!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),S=Z)}function B(Z){Z!==x_?(nt(n.CULL_FACE),Z!==O&&(Z===Ih?n.cullFace(n.BACK):Z===y_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):vt(n.CULL_FACE),O=Z}function z(Z){Z!==G&&(st&&n.lineWidth(Z),G=Z)}function X(Z,Ft,pt){Z?(nt(n.POLYGON_OFFSET_FILL),(K!==Ft||rt!==pt)&&(n.polygonOffset(Ft,pt),K=Ft,rt=pt)):vt(n.POLYGON_OFFSET_FILL)}function H(Z){Z?nt(n.SCISSOR_TEST):vt(n.SCISSOR_TEST)}function w(Z){Z===void 0&&(Z=n.TEXTURE0+ft-1),ut!==Z&&(n.activeTexture(Z),ut=Z)}function v(Z,Ft,pt){pt===void 0&&(ut===null?pt=n.TEXTURE0+ft-1:pt=ut);let St=yt[pt];St===void 0&&(St={type:void 0,texture:void 0},yt[pt]=St),(St.type!==Z||St.texture!==Ft)&&(ut!==pt&&(n.activeTexture(pt),ut=pt),n.bindTexture(Z,Ft||ot[Z]),St.type=Z,St.texture=Ft)}function N(){const Z=yt[ut];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function k(){try{n.compressedTexImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function it(){try{n.compressedTexImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function $(){try{n.texSubImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function gt(){try{n.texSubImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ht(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function wt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ot(){try{n.texStorage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function dt(){try{n.texStorage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ct(){try{n.texImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Wt(){try{n.texImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Lt(Z){jt.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),jt.copy(Z))}function Tt(Z){mt.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),mt.copy(Z))}function ne(Z,Ft){let pt=u.get(Ft);pt===void 0&&(pt=new WeakMap,u.set(Ft,pt));let St=pt.get(Z);St===void 0&&(St=n.getUniformBlockIndex(Ft,Z.name),pt.set(Z,St))}function te(Z,Ft){const St=u.get(Ft).get(Z);l.get(Ft)!==St&&(n.uniformBlockBinding(Ft,St,Z.__bindingPointIndex),l.set(Ft,St))}function Ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},ut=null,yt={},h={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,T=null,b=null,x=null,U=null,P=null,I=new Nt(0,0,0),L=0,y=!1,S=null,O=null,G=null,K=null,rt=null,jt.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:vt,bindFramebuffer:xt,drawBuffers:Mt,useProgram:A,setBlending:M,setMaterial:Y,setFlipSided:F,setCullFace:B,setLineWidth:z,setPolygonOffset:X,setScissorTest:H,activeTexture:w,bindTexture:v,unbindTexture:N,compressedTexImage2D:k,compressedTexImage3D:it,texImage2D:Ct,texImage3D:Wt,updateUBOMapping:ne,uniformBlockBinding:te,texStorage2D:Ot,texStorage3D:dt,texSubImage2D:$,texSubImage3D:gt,compressedTexSubImage2D:ht,compressedTexSubImage3D:wt,scissor:Lt,viewport:Tt,reset:Ue}}function cw(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Pt,c=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,v){return f?new OffscreenCanvas(w,v):Oa("canvas")}function _(w,v,N){let k=1;const it=H(w);if((it.width>N||it.height>N)&&(k=N/Math.max(it.width,it.height)),k<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const $=Math.floor(k*it.width),gt=Math.floor(k*it.height);h===void 0&&(h=m($,gt));const ht=v?m($,gt):h;return ht.width=$,ht.height=gt,ht.getContext("2d").drawImage(w,0,0,$,gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+$+"x"+gt+")."),ht}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),w;return w}function g(w){return w.generateMipmaps}function p(w){n.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(w,v,N,k,it=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let $=v;if(v===n.RED&&(N===n.FLOAT&&($=n.R32F),N===n.HALF_FLOAT&&($=n.R16F),N===n.UNSIGNED_BYTE&&($=n.R8)),v===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&($=n.R8UI),N===n.UNSIGNED_SHORT&&($=n.R16UI),N===n.UNSIGNED_INT&&($=n.R32UI),N===n.BYTE&&($=n.R8I),N===n.SHORT&&($=n.R16I),N===n.INT&&($=n.R32I)),v===n.RG&&(N===n.FLOAT&&($=n.RG32F),N===n.HALF_FLOAT&&($=n.RG16F),N===n.UNSIGNED_BYTE&&($=n.RG8)),v===n.RG_INTEGER&&(N===n.UNSIGNED_BYTE&&($=n.RG8UI),N===n.UNSIGNED_SHORT&&($=n.RG16UI),N===n.UNSIGNED_INT&&($=n.RG32UI),N===n.BYTE&&($=n.RG8I),N===n.SHORT&&($=n.RG16I),N===n.INT&&($=n.RG32I)),v===n.RGB_INTEGER&&(N===n.UNSIGNED_BYTE&&($=n.RGB8UI),N===n.UNSIGNED_SHORT&&($=n.RGB16UI),N===n.UNSIGNED_INT&&($=n.RGB32UI),N===n.BYTE&&($=n.RGB8I),N===n.SHORT&&($=n.RGB16I),N===n.INT&&($=n.RGB32I)),v===n.RGBA_INTEGER&&(N===n.UNSIGNED_BYTE&&($=n.RGBA8UI),N===n.UNSIGNED_SHORT&&($=n.RGBA16UI),N===n.UNSIGNED_INT&&($=n.RGBA32UI),N===n.BYTE&&($=n.RGBA8I),N===n.SHORT&&($=n.RGBA16I),N===n.INT&&($=n.RGBA32I)),v===n.RGB&&N===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),v===n.RGBA){const gt=it?Ua:ge.getTransfer(k);N===n.FLOAT&&($=n.RGBA32F),N===n.HALF_FLOAT&&($=n.RGBA16F),N===n.UNSIGNED_BYTE&&($=gt===Ae?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(w,v){let N;return w?v===null||v===Is||v===Mr?N=n.DEPTH24_STENCIL8:v===ui?N=n.DEPTH32F_STENCIL8:v===xo&&(N=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Is||v===Mr?N=n.DEPTH_COMPONENT24:v===ui?N=n.DEPTH_COMPONENT32F:v===xo&&(N=n.DEPTH_COMPONENT16),N}function U(w,v){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ln&&w.minFilter!==ci?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function P(w){const v=w.target;v.removeEventListener("dispose",P),L(v),v.isVideoTexture&&c.delete(v)}function I(w){const v=w.target;v.removeEventListener("dispose",I),S(v)}function L(w){const v=i.get(w);if(v.__webglInit===void 0)return;const N=w.source,k=d.get(N);if(k){const it=k[v.__cacheKey];it.usedTimes--,it.usedTimes===0&&y(w),Object.keys(k).length===0&&d.delete(N)}i.remove(w)}function y(w){const v=i.get(w);n.deleteTexture(v.__webglTexture);const N=w.source,k=d.get(N);delete k[v.__cacheKey],o.memory.textures--}function S(w){const v=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(v.__webglFramebuffer[k]))for(let it=0;it<v.__webglFramebuffer[k].length;it++)n.deleteFramebuffer(v.__webglFramebuffer[k][it]);else n.deleteFramebuffer(v.__webglFramebuffer[k]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[k])}else{if(Array.isArray(v.__webglFramebuffer))for(let k=0;k<v.__webglFramebuffer.length;k++)n.deleteFramebuffer(v.__webglFramebuffer[k]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let k=0;k<v.__webglColorRenderbuffer.length;k++)v.__webglColorRenderbuffer[k]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[k]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const N=w.textures;for(let k=0,it=N.length;k<it;k++){const $=i.get(N[k]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(N[k])}i.remove(w)}let O=0;function G(){O=0}function K(){const w=O;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),O+=1,w}function rt(w){const v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function ft(w,v){const N=i.get(w);if(w.isVideoTexture&&z(w),w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version){const k=w.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{mt(N,w,v);return}}e.bindTexture(n.TEXTURE_2D,N.__webglTexture,n.TEXTURE0+v)}function st(w,v){const N=i.get(w);if(w.version>0&&N.__version!==w.version){mt(N,w,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,N.__webglTexture,n.TEXTURE0+v)}function j(w,v){const N=i.get(w);if(w.version>0&&N.__version!==w.version){mt(N,w,v);return}e.bindTexture(n.TEXTURE_3D,N.__webglTexture,n.TEXTURE0+v)}function W(w,v){const N=i.get(w);if(w.version>0&&N.__version!==w.version){tt(N,w,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+v)}const ut={[Tc]:n.REPEAT,[Ts]:n.CLAMP_TO_EDGE,[Ac]:n.MIRRORED_REPEAT},yt={[Ln]:n.NEAREST,[Y_]:n.NEAREST_MIPMAP_NEAREST,[ko]:n.NEAREST_MIPMAP_LINEAR,[ci]:n.LINEAR,[Ml]:n.LINEAR_MIPMAP_NEAREST,[As]:n.LINEAR_MIPMAP_LINEAR},bt={[Z_]:n.NEVER,[iv]:n.ALWAYS,[J_]:n.LESS,[$p]:n.LEQUAL,[Q_]:n.EQUAL,[nv]:n.GEQUAL,[tv]:n.GREATER,[ev]:n.NOTEQUAL};function It(w,v){if(v.type===ui&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===ci||v.magFilter===Ml||v.magFilter===ko||v.magFilter===As||v.minFilter===ci||v.minFilter===Ml||v.minFilter===ko||v.minFilter===As)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,ut[v.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,ut[v.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,ut[v.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,yt[v.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,yt[v.minFilter]),v.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,bt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ln||v.minFilter!==ko&&v.minFilter!==As||v.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const N=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function jt(w,v){let N=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",P));const k=v.source;let it=d.get(k);it===void 0&&(it={},d.set(k,it));const $=rt(v);if($!==w.__cacheKey){it[$]===void 0&&(it[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,N=!0),it[$].usedTimes++;const gt=it[w.__cacheKey];gt!==void 0&&(it[w.__cacheKey].usedTimes--,gt.usedTimes===0&&y(v)),w.__cacheKey=$,w.__webglTexture=it[$].texture}return N}function mt(w,v,N){let k=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(k=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(k=n.TEXTURE_3D);const it=jt(w,v),$=v.source;e.bindTexture(k,w.__webglTexture,n.TEXTURE0+N);const gt=i.get($);if($.version!==gt.__version||it===!0){e.activeTexture(n.TEXTURE0+N);const ht=ge.getPrimaries(ge.workingColorSpace),wt=v.colorSpace===ji?null:ge.getPrimaries(v.colorSpace),Ot=v.colorSpace===ji||ht===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let dt=_(v.image,!1,s.maxTextureSize);dt=X(v,dt);const Ct=r.convert(v.format,v.colorSpace),Wt=r.convert(v.type);let Lt=b(v.internalFormat,Ct,Wt,v.colorSpace,v.isVideoTexture);It(k,v);let Tt;const ne=v.mipmaps,te=v.isVideoTexture!==!0,Ue=gt.__version===void 0||it===!0,Z=$.dataReady,Ft=U(v,dt);if(v.isDepthTexture)Lt=x(v.format===Sr,v.type),Ue&&(te?e.texStorage2D(n.TEXTURE_2D,1,Lt,dt.width,dt.height):e.texImage2D(n.TEXTURE_2D,0,Lt,dt.width,dt.height,0,Ct,Wt,null));else if(v.isDataTexture)if(ne.length>0){te&&Ue&&e.texStorage2D(n.TEXTURE_2D,Ft,Lt,ne[0].width,ne[0].height);for(let pt=0,St=ne.length;pt<St;pt++)Tt=ne[pt],te?Z&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Tt.width,Tt.height,Ct,Wt,Tt.data):e.texImage2D(n.TEXTURE_2D,pt,Lt,Tt.width,Tt.height,0,Ct,Wt,Tt.data);v.generateMipmaps=!1}else te?(Ue&&e.texStorage2D(n.TEXTURE_2D,Ft,Lt,dt.width,dt.height),Z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt.width,dt.height,Ct,Wt,dt.data)):e.texImage2D(n.TEXTURE_2D,0,Lt,dt.width,dt.height,0,Ct,Wt,dt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){te&&Ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ft,Lt,ne[0].width,ne[0].height,dt.depth);for(let pt=0,St=ne.length;pt<St;pt++)if(Tt=ne[pt],v.format!==Jn)if(Ct!==null)if(te){if(Z)if(v.layerUpdates.size>0){const zt=xd(Tt.width,Tt.height,v.format,v.type);for(const Bt of v.layerUpdates){const ie=Tt.data.subarray(Bt*zt/Tt.data.BYTES_PER_ELEMENT,(Bt+1)*zt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,Bt,Tt.width,Tt.height,1,Ct,ie)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,Tt.width,Tt.height,dt.depth,Ct,Tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pt,Lt,Tt.width,Tt.height,dt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?Z&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,Tt.width,Tt.height,dt.depth,Ct,Wt,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,pt,Lt,Tt.width,Tt.height,dt.depth,0,Ct,Wt,Tt.data)}else{te&&Ue&&e.texStorage2D(n.TEXTURE_2D,Ft,Lt,ne[0].width,ne[0].height);for(let pt=0,St=ne.length;pt<St;pt++)Tt=ne[pt],v.format!==Jn?Ct!==null?te?Z&&e.compressedTexSubImage2D(n.TEXTURE_2D,pt,0,0,Tt.width,Tt.height,Ct,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,pt,Lt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?Z&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Tt.width,Tt.height,Ct,Wt,Tt.data):e.texImage2D(n.TEXTURE_2D,pt,Lt,Tt.width,Tt.height,0,Ct,Wt,Tt.data)}else if(v.isDataArrayTexture)if(te){if(Ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ft,Lt,dt.width,dt.height,dt.depth),Z)if(v.layerUpdates.size>0){const pt=xd(dt.width,dt.height,v.format,v.type);for(const St of v.layerUpdates){const zt=dt.data.subarray(St*pt/dt.data.BYTES_PER_ELEMENT,(St+1)*pt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,St,dt.width,dt.height,1,Ct,Wt,zt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Ct,Wt,dt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Lt,dt.width,dt.height,dt.depth,0,Ct,Wt,dt.data);else if(v.isData3DTexture)te?(Ue&&e.texStorage3D(n.TEXTURE_3D,Ft,Lt,dt.width,dt.height,dt.depth),Z&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Ct,Wt,dt.data)):e.texImage3D(n.TEXTURE_3D,0,Lt,dt.width,dt.height,dt.depth,0,Ct,Wt,dt.data);else if(v.isFramebufferTexture){if(Ue)if(te)e.texStorage2D(n.TEXTURE_2D,Ft,Lt,dt.width,dt.height);else{let pt=dt.width,St=dt.height;for(let zt=0;zt<Ft;zt++)e.texImage2D(n.TEXTURE_2D,zt,Lt,pt,St,0,Ct,Wt,null),pt>>=1,St>>=1}}else if(ne.length>0){if(te&&Ue){const pt=H(ne[0]);e.texStorage2D(n.TEXTURE_2D,Ft,Lt,pt.width,pt.height)}for(let pt=0,St=ne.length;pt<St;pt++)Tt=ne[pt],te?Z&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Ct,Wt,Tt):e.texImage2D(n.TEXTURE_2D,pt,Lt,Ct,Wt,Tt);v.generateMipmaps=!1}else if(te){if(Ue){const pt=H(dt);e.texStorage2D(n.TEXTURE_2D,Ft,Lt,pt.width,pt.height)}Z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,Wt,dt)}else e.texImage2D(n.TEXTURE_2D,0,Lt,Ct,Wt,dt);g(v)&&p(k),gt.__version=$.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function tt(w,v,N){if(v.image.length!==6)return;const k=jt(w,v),it=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+N);const $=i.get(it);if(it.version!==$.__version||k===!0){e.activeTexture(n.TEXTURE0+N);const gt=ge.getPrimaries(ge.workingColorSpace),ht=v.colorSpace===ji?null:ge.getPrimaries(v.colorSpace),wt=v.colorSpace===ji||gt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const Ot=v.isCompressedTexture||v.image[0].isCompressedTexture,dt=v.image[0]&&v.image[0].isDataTexture,Ct=[];for(let St=0;St<6;St++)!Ot&&!dt?Ct[St]=_(v.image[St],!0,s.maxCubemapSize):Ct[St]=dt?v.image[St].image:v.image[St],Ct[St]=X(v,Ct[St]);const Wt=Ct[0],Lt=r.convert(v.format,v.colorSpace),Tt=r.convert(v.type),ne=b(v.internalFormat,Lt,Tt,v.colorSpace),te=v.isVideoTexture!==!0,Ue=$.__version===void 0||k===!0,Z=it.dataReady;let Ft=U(v,Wt);It(n.TEXTURE_CUBE_MAP,v);let pt;if(Ot){te&&Ue&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,ne,Wt.width,Wt.height);for(let St=0;St<6;St++){pt=Ct[St].mipmaps;for(let zt=0;zt<pt.length;zt++){const Bt=pt[zt];v.format!==Jn?Lt!==null?te?Z&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,zt,0,0,Bt.width,Bt.height,Lt,Bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,zt,ne,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?Z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,zt,0,0,Bt.width,Bt.height,Lt,Tt,Bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,zt,ne,Bt.width,Bt.height,0,Lt,Tt,Bt.data)}}}else{if(pt=v.mipmaps,te&&Ue){pt.length>0&&Ft++;const St=H(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,ne,St.width,St.height)}for(let St=0;St<6;St++)if(dt){te?Z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Ct[St].width,Ct[St].height,Lt,Tt,Ct[St].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ne,Ct[St].width,Ct[St].height,0,Lt,Tt,Ct[St].data);for(let zt=0;zt<pt.length;zt++){const ie=pt[zt].image[St].image;te?Z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,zt+1,0,0,ie.width,ie.height,Lt,Tt,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,zt+1,ne,ie.width,ie.height,0,Lt,Tt,ie.data)}}else{te?Z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Lt,Tt,Ct[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ne,Lt,Tt,Ct[St]);for(let zt=0;zt<pt.length;zt++){const Bt=pt[zt];te?Z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,zt+1,0,0,Lt,Tt,Bt.image[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,zt+1,ne,Lt,Tt,Bt.image[St])}}}g(v)&&p(n.TEXTURE_CUBE_MAP),$.__version=it.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function ot(w,v,N,k,it,$){const gt=r.convert(N.format,N.colorSpace),ht=r.convert(N.type),wt=b(N.internalFormat,gt,ht,N.colorSpace),Ot=i.get(v),dt=i.get(N);if(dt.__renderTarget=v,!Ot.__hasExternalTextures){const Ct=Math.max(1,v.width>>$),Wt=Math.max(1,v.height>>$);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,$,wt,Ct,Wt,v.depth,0,gt,ht,null):e.texImage2D(it,$,wt,Ct,Wt,0,gt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),B(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,k,it,dt.__webglTexture,0,F(v)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,k,it,dt.__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(w,v,N){if(n.bindRenderbuffer(n.RENDERBUFFER,w),v.depthBuffer){const k=v.depthTexture,it=k&&k.isDepthTexture?k.type:null,$=x(v.stencilBuffer,it),gt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=F(v);B(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,$,v.width,v.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,$,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,$,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,w)}else{const k=v.textures;for(let it=0;it<k.length;it++){const $=k[it],gt=r.convert($.format,$.colorSpace),ht=r.convert($.type),wt=b($.internalFormat,gt,ht,$.colorSpace),Ot=F(v);N&&B(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot,wt,v.width,v.height):B(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot,wt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,wt,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function vt(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const k=i.get(v.depthTexture);k.__renderTarget=v,(!k.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),ft(v.depthTexture,0);const it=k.__webglTexture,$=F(v);if(v.depthTexture.format===mr)B(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(v.depthTexture.format===Sr)B(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function xt(w){const v=i.get(w),N=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){const k=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),k){const it=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,k.removeEventListener("dispose",it)};k.addEventListener("dispose",it),v.__depthDisposeCallback=it}v.__boundDepthTexture=k}if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");vt(v.__webglFramebuffer,w)}else if(N){v.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[k]),v.__webglDepthbuffer[k]===void 0)v.__webglDepthbuffer[k]=n.createRenderbuffer(),nt(v.__webglDepthbuffer[k],w,!1);else{const it=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=v.__webglDepthbuffer[k];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,$)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),nt(v.__webglDepthbuffer,w,!1);else{const k=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,k,n.RENDERBUFFER,it)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(w,v,N){const k=i.get(w);v!==void 0&&ot(k.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),N!==void 0&&xt(w)}function A(w){const v=w.texture,N=i.get(w),k=i.get(v);w.addEventListener("dispose",I);const it=w.textures,$=w.isWebGLCubeRenderTarget===!0,gt=it.length>1;if(gt||(k.__webglTexture===void 0&&(k.__webglTexture=n.createTexture()),k.__version=v.version,o.memory.textures++),$){N.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer[ht]=[];for(let wt=0;wt<v.mipmaps.length;wt++)N.__webglFramebuffer[ht][wt]=n.createFramebuffer()}else N.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer=[];for(let ht=0;ht<v.mipmaps.length;ht++)N.__webglFramebuffer[ht]=n.createFramebuffer()}else N.__webglFramebuffer=n.createFramebuffer();if(gt)for(let ht=0,wt=it.length;ht<wt;ht++){const Ot=i.get(it[ht]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&B(w)===!1){N.__webglMultisampledFramebuffer=n.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ht=0;ht<it.length;ht++){const wt=it[ht];N.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,N.__webglColorRenderbuffer[ht]);const Ot=r.convert(wt.format,wt.colorSpace),dt=r.convert(wt.type),Ct=b(wt.internalFormat,Ot,dt,wt.colorSpace,w.isXRRenderTarget===!0),Wt=F(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,Ct,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,N.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(N.__webglDepthRenderbuffer=n.createRenderbuffer(),nt(N.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture),It(n.TEXTURE_CUBE_MAP,v);for(let ht=0;ht<6;ht++)if(v.mipmaps&&v.mipmaps.length>0)for(let wt=0;wt<v.mipmaps.length;wt++)ot(N.__webglFramebuffer[ht][wt],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,wt);else ot(N.__webglFramebuffer[ht],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);g(v)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(gt){for(let ht=0,wt=it.length;ht<wt;ht++){const Ot=it[ht],dt=i.get(Ot);e.bindTexture(n.TEXTURE_2D,dt.__webglTexture),It(n.TEXTURE_2D,Ot),ot(N.__webglFramebuffer,w,Ot,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,0),g(Ot)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ht=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,k.__webglTexture),It(ht,v),v.mipmaps&&v.mipmaps.length>0)for(let wt=0;wt<v.mipmaps.length;wt++)ot(N.__webglFramebuffer[wt],w,v,n.COLOR_ATTACHMENT0,ht,wt);else ot(N.__webglFramebuffer,w,v,n.COLOR_ATTACHMENT0,ht,0);g(v)&&p(ht),e.unbindTexture()}w.depthBuffer&&xt(w)}function E(w){const v=w.textures;for(let N=0,k=v.length;N<k;N++){const it=v[N];if(g(it)){const $=T(w),gt=i.get(it).__webglTexture;e.bindTexture($,gt),p($),e.unbindTexture()}}}const D=[],M=[];function Y(w){if(w.samples>0){if(B(w)===!1){const v=w.textures,N=w.width,k=w.height;let it=n.COLOR_BUFFER_BIT;const $=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(w),ht=v.length>1;if(ht)for(let wt=0;wt<v.length;wt++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let wt=0;wt<v.length;wt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[wt]);const Ot=i.get(v[wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ot,0)}n.blitFramebuffer(0,0,N,k,0,0,N,k,it,n.NEAREST),l===!0&&(D.length=0,M.length=0,D.push(n.COLOR_ATTACHMENT0+wt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(D.push($),M.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,M)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,D))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let wt=0;wt<v.length;wt++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,gt.__webglColorRenderbuffer[wt]);const Ot=i.get(v[wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,Ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const v=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function F(w){return Math.min(s.maxSamples,w.samples)}function B(w){const v=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function z(w){const v=o.render.frame;c.get(w)!==v&&(c.set(w,v),w.update())}function X(w,v){const N=w.colorSpace,k=w.format,it=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||N!==wr&&N!==ji&&(ge.getTransfer(N)===Ae?(k!==Jn||it!==Fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),v}function H(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(u.width=w.naturalWidth||w.width,u.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(u.width=w.displayWidth,u.height=w.displayHeight):(u.width=w.width,u.height=w.height),u}this.allocateTextureUnit=K,this.resetTextureUnits=G,this.setTexture2D=ft,this.setTexture2DArray=st,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=Mt,this.setupRenderTarget=A,this.updateRenderTargetMipmap=E,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=B}function uw(n,t){function e(i,s=ji){let r;const o=ge.getTransfer(s);if(i===Fi)return n.UNSIGNED_BYTE;if(i===bu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Eu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Np)return n.BYTE;if(i===Op)return n.SHORT;if(i===xo)return n.UNSIGNED_SHORT;if(i===wu)return n.INT;if(i===Is)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===Ro)return n.HALF_FLOAT;if(i===kp)return n.ALPHA;if(i===Bp)return n.RGB;if(i===Jn)return n.RGBA;if(i===zp)return n.LUMINANCE;if(i===Hp)return n.LUMINANCE_ALPHA;if(i===mr)return n.DEPTH_COMPONENT;if(i===Sr)return n.DEPTH_STENCIL;if(i===Tu)return n.RED;if(i===Au)return n.RED_INTEGER;if(i===Vp)return n.RG;if(i===Cu)return n.RG_INTEGER;if(i===Ru)return n.RGBA_INTEGER;if(i===ga||i===_a||i===va||i===xa)if(o===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cc||i===Rc||i===Pc||i===Lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dc||i===Ic||i===Uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Dc||i===Ic)return o===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Uc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Nc||i===Oc||i===Fc||i===kc||i===Bc||i===zc||i===Hc||i===Vc||i===Gc||i===Wc||i===$c||i===Xc||i===Yc||i===qc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Nc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$c)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ya||i===jc||i===Kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ya)return o===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gp||i===Zc||i===Jc||i===Qc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ya)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Mr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const hw={type:"move"};class Ql{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,i),p=this._getHandJoint(u,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=c.position.distanceTo(h.position),f=.02,m=.005;u.inputState.pinching&&d>f+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&d<=f-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hw)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ue;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const dw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fw=`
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

}`;class pw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new vn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ki({vertexShader:dw,fragmentShader:fw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _t(new $e(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mw extends ks{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,u=null,c=null,h=null,d=null,f=null,m=null;const _=new pw,g=e.getContextAttributes();let p=null,T=null;const b=[],x=[],U=new Pt;let P=null;const I=new Mn;I.viewport=new Pe;const L=new Mn;L.viewport=new Pe;const y=[I,L],S=new Nx;let O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(mt){let tt=b[mt];return tt===void 0&&(tt=new Ql,b[mt]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(mt){let tt=b[mt];return tt===void 0&&(tt=new Ql,b[mt]=tt),tt.getGripSpace()},this.getHand=function(mt){let tt=b[mt];return tt===void 0&&(tt=new Ql,b[mt]=tt),tt.getHandSpace()};function K(mt){const tt=x.indexOf(mt.inputSource);if(tt===-1)return;const ot=b[tt];ot!==void 0&&(ot.update(mt.inputSource,mt.frame,u||o),ot.dispatchEvent({type:mt.type,data:mt.inputSource}))}function rt(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",rt),s.removeEventListener("inputsourceschange",ft);for(let mt=0;mt<b.length;mt++){const tt=x[mt];tt!==null&&(x[mt]=null,b[mt].disconnect(tt))}O=null,G=null,_.reset(),t.setRenderTarget(p),f=null,d=null,h=null,s=null,T=null,jt.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(mt){r=mt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(mt){a=mt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(mt){u=mt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(mt){if(s=mt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",rt),s.addEventListener("inputsourceschange",ft),g.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){const tt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new Us(f.framebufferWidth,f.framebufferHeight,{format:Jn,type:Fi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let tt=null,ot=null,nt=null;g.depth&&(nt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=g.stencil?Sr:mr,ot=g.stencil?Mr:Is);const vt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(vt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new Us(d.textureWidth,d.textureHeight,{format:Jn,type:Fi,depthTexture:new nm(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await s.requestReferenceSpace(a),jt.setContext(s),jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ft(mt){for(let tt=0;tt<mt.removed.length;tt++){const ot=mt.removed[tt],nt=x.indexOf(ot);nt>=0&&(x[nt]=null,b[nt].disconnect(ot))}for(let tt=0;tt<mt.added.length;tt++){const ot=mt.added[tt];let nt=x.indexOf(ot);if(nt===-1){for(let xt=0;xt<b.length;xt++)if(xt>=x.length){x.push(ot),nt=xt;break}else if(x[xt]===null){x[xt]=ot,nt=xt;break}if(nt===-1)break}const vt=b[nt];vt&&vt.connect(ot)}}const st=new V,j=new V;function W(mt,tt,ot){st.setFromMatrixPosition(tt.matrixWorld),j.setFromMatrixPosition(ot.matrixWorld);const nt=st.distanceTo(j),vt=tt.projectionMatrix.elements,xt=ot.projectionMatrix.elements,Mt=vt[14]/(vt[10]-1),A=vt[14]/(vt[10]+1),E=(vt[9]+1)/vt[5],D=(vt[9]-1)/vt[5],M=(vt[8]-1)/vt[0],Y=(xt[8]+1)/xt[0],F=Mt*M,B=Mt*Y,z=nt/(-M+Y),X=z*-M;if(tt.matrixWorld.decompose(mt.position,mt.quaternion,mt.scale),mt.translateX(X),mt.translateZ(z),mt.matrixWorld.compose(mt.position,mt.quaternion,mt.scale),mt.matrixWorldInverse.copy(mt.matrixWorld).invert(),vt[10]===-1)mt.projectionMatrix.copy(tt.projectionMatrix),mt.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const H=Mt+z,w=A+z,v=F-X,N=B+(nt-X),k=E*A/w*H,it=D*A/w*H;mt.projectionMatrix.makePerspective(v,N,k,it,H,w),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert()}}function ut(mt,tt){tt===null?mt.matrixWorld.copy(mt.matrix):mt.matrixWorld.multiplyMatrices(tt.matrixWorld,mt.matrix),mt.matrixWorldInverse.copy(mt.matrixWorld).invert()}this.updateCamera=function(mt){if(s===null)return;let tt=mt.near,ot=mt.far;_.texture!==null&&(_.depthNear>0&&(tt=_.depthNear),_.depthFar>0&&(ot=_.depthFar)),S.near=L.near=I.near=tt,S.far=L.far=I.far=ot,(O!==S.near||G!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),O=S.near,G=S.far),I.layers.mask=mt.layers.mask|2,L.layers.mask=mt.layers.mask|4,S.layers.mask=I.layers.mask|L.layers.mask;const nt=mt.parent,vt=S.cameras;ut(S,nt);for(let xt=0;xt<vt.length;xt++)ut(vt[xt],nt);vt.length===2?W(S,I,L):S.projectionMatrix.copy(I.projectionMatrix),yt(mt,S,nt)};function yt(mt,tt,ot){ot===null?mt.matrix.copy(tt.matrixWorld):(mt.matrix.copy(ot.matrixWorld),mt.matrix.invert(),mt.matrix.multiply(tt.matrixWorld)),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.updateMatrixWorld(!0),mt.projectionMatrix.copy(tt.projectionMatrix),mt.projectionMatrixInverse.copy(tt.projectionMatrixInverse),mt.isPerspectiveCamera&&(mt.fov=yo*2*Math.atan(1/mt.projectionMatrix.elements[5]),mt.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(mt){l=mt,d!==null&&(d.fixedFoveation=mt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=mt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let bt=null;function It(mt,tt){if(c=tt.getViewerPose(u||o),m=tt,c!==null){const ot=c.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let nt=!1;ot.length!==S.cameras.length&&(S.cameras.length=0,nt=!0);for(let xt=0;xt<ot.length;xt++){const Mt=ot[xt];let A=null;if(f!==null)A=f.getViewport(Mt);else{const D=h.getViewSubImage(d,Mt);A=D.viewport,xt===0&&(t.setRenderTargetTextures(T,D.colorTexture,d.ignoreDepthValues?void 0:D.depthStencilTexture),t.setRenderTarget(T))}let E=y[xt];E===void 0&&(E=new Mn,E.layers.enable(xt),E.viewport=new Pe,y[xt]=E),E.matrix.fromArray(Mt.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.projectionMatrix.fromArray(Mt.projectionMatrix),E.projectionMatrixInverse.copy(E.projectionMatrix).invert(),E.viewport.set(A.x,A.y,A.width,A.height),xt===0&&(S.matrix.copy(E.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),nt===!0&&S.cameras.push(E)}const vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")){const xt=h.getDepthInformation(ot[0]);xt&&xt.isValid&&xt.texture&&_.init(t,xt,s.renderState)}}for(let ot=0;ot<b.length;ot++){const nt=x[ot],vt=b[ot];nt!==null&&vt!==void 0&&vt.update(nt,tt,u||o)}bt&&bt(mt,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),m=null}const jt=new fm;jt.setAnimationLoop(It),this.setAnimationLoop=function(mt){bt=mt},this.dispose=function(){}}}const _s=new gi,gw=new Se;function _w(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Qp(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,T,b,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),c(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,T,b):p.isSpriteMaterial?u(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===_n&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===_n&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const T=t.get(p),b=T.envMap,x=T.envMapRotation;b&&(g.envMap.value=b,_s.copy(x),_s.x*=-1,_s.y*=-1,_s.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),g.envMapRotation.value.setFromMatrix4(gw.makeRotationFromEuler(_s)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,T,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*T,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,T){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const T=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function vw(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,b){const x=b.program;i.uniformBlockBinding(T,x)}function u(T,b){let x=s[T.id];x===void 0&&(m(T),x=c(T),s[T.id]=x,T.addEventListener("dispose",g));const U=b.program;i.updateUBOMapping(T,U);const P=t.render.frame;r[T.id]!==P&&(d(T),r[T.id]=P)}function c(T){const b=h();T.__bindingPointIndex=b;const x=n.createBuffer(),U=T.__size,P=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,U,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,x),x}function h(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){const b=s[T.id],x=T.uniforms,U=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let P=0,I=x.length;P<I;P++){const L=Array.isArray(x[P])?x[P]:[x[P]];for(let y=0,S=L.length;y<S;y++){const O=L[y];if(f(O,P,y,U)===!0){const G=O.__offset,K=Array.isArray(O.value)?O.value:[O.value];let rt=0;for(let ft=0;ft<K.length;ft++){const st=K[ft],j=_(st);typeof st=="number"||typeof st=="boolean"?(O.__data[0]=st,n.bufferSubData(n.UNIFORM_BUFFER,G+rt,O.__data)):st.isMatrix3?(O.__data[0]=st.elements[0],O.__data[1]=st.elements[1],O.__data[2]=st.elements[2],O.__data[3]=0,O.__data[4]=st.elements[3],O.__data[5]=st.elements[4],O.__data[6]=st.elements[5],O.__data[7]=0,O.__data[8]=st.elements[6],O.__data[9]=st.elements[7],O.__data[10]=st.elements[8],O.__data[11]=0):(st.toArray(O.__data,rt),rt+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,O.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(T,b,x,U){const P=T.value,I=b+"_"+x;if(U[I]===void 0)return typeof P=="number"||typeof P=="boolean"?U[I]=P:U[I]=P.clone(),!0;{const L=U[I];if(typeof P=="number"||typeof P=="boolean"){if(L!==P)return U[I]=P,!0}else if(L.equals(P)===!1)return L.copy(P),!0}return!1}function m(T){const b=T.uniforms;let x=0;const U=16;for(let I=0,L=b.length;I<L;I++){const y=Array.isArray(b[I])?b[I]:[b[I]];for(let S=0,O=y.length;S<O;S++){const G=y[S],K=Array.isArray(G.value)?G.value:[G.value];for(let rt=0,ft=K.length;rt<ft;rt++){const st=K[rt],j=_(st),W=x%U,ut=W%j.boundary,yt=W+ut;x+=ut,yt!==0&&U-yt<j.storage&&(x+=U-yt),G.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=x,x+=j.storage}}}const P=x%U;return P>0&&(x+=U-P),T.__size=x,T.__cache={},this}function _(T){const b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function g(T){const b=T.target;b.removeEventListener("dispose",g);const x=o.indexOf(b.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(const T in s)n.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:l,update:u,dispose:p}}class vm{constructor(t={}){const{canvas:e=yv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const T=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bn,this.toneMapping=Qi,this.toneMappingExposure=1;const x=this;let U=!1,P=0,I=0,L=null,y=-1,S=null;const O=new Pe,G=new Pe;let K=null;const rt=new Nt(0);let ft=0,st=e.width,j=e.height,W=1,ut=null,yt=null;const bt=new Pe(0,0,st,j),It=new Pe(0,0,st,j);let jt=!1;const mt=new Iu;let tt=!1,ot=!1;const nt=new Se,vt=new Se,xt=new V,Mt=new Pe,A={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let E=!1;function D(){return L===null?W:1}let M=i;function Y(R,Q){return e.getContext(R,Q)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Mu}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),M===null){const Q="webgl2";if(M=Y(Q,R),M===null)throw Y(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let F,B,z,X,H,w,v,N,k,it,$,gt,ht,wt,Ot,dt,Ct,Wt,Lt,Tt,ne,te,Ue,Z;function Ft(){F=new CS(M),F.init(),te=new uw(M,F),B=new SS(M,F,t,te),z=new lw(M,F),B.reverseDepthBuffer&&d&&z.buffers.depth.setReversed(!0),X=new LS(M),H=new j1,w=new cw(M,F,z,H,B,te,X),v=new bS(x),N=new AS(x),k=new kx(M),Ue=new yS(M,k),it=new RS(M,k,X,Ue),$=new IS(M,it,k,X),Lt=new DS(M,B,w),dt=new wS(H),gt=new q1(x,v,N,F,B,Ue,dt),ht=new _w(x,H),wt=new Z1,Ot=new iw(F),Wt=new xS(x,v,N,z,$,f,l),Ct=new ow(x,$,B),Z=new vw(M,X,B,z),Tt=new MS(M,F,X),ne=new PS(M,F,X),X.programs=gt.programs,x.capabilities=B,x.extensions=F,x.properties=H,x.renderLists=wt,x.shadowMap=Ct,x.state=z,x.info=X}Ft();const pt=new mw(x,M);this.xr=pt,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){const R=F.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=F.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize(st,j,!1))},this.getSize=function(R){return R.set(st,j)},this.setSize=function(R,Q,at=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}st=R,j=Q,e.width=Math.floor(R*W),e.height=Math.floor(Q*W),at===!0&&(e.style.width=R+"px",e.style.height=Q+"px"),this.setViewport(0,0,R,Q)},this.getDrawingBufferSize=function(R){return R.set(st*W,j*W).floor()},this.setDrawingBufferSize=function(R,Q,at){st=R,j=Q,W=at,e.width=Math.floor(R*at),e.height=Math.floor(Q*at),this.setViewport(0,0,R,Q)},this.getCurrentViewport=function(R){return R.copy(O)},this.getViewport=function(R){return R.copy(bt)},this.setViewport=function(R,Q,at,lt){R.isVector4?bt.set(R.x,R.y,R.z,R.w):bt.set(R,Q,at,lt),z.viewport(O.copy(bt).multiplyScalar(W).round())},this.getScissor=function(R){return R.copy(It)},this.setScissor=function(R,Q,at,lt){R.isVector4?It.set(R.x,R.y,R.z,R.w):It.set(R,Q,at,lt),z.scissor(G.copy(It).multiplyScalar(W).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(R){z.setScissorTest(jt=R)},this.setOpaqueSort=function(R){ut=R},this.setTransparentSort=function(R){yt=R},this.getClearColor=function(R){return R.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(R=!0,Q=!0,at=!0){let lt=0;if(R){let et=!1;if(L!==null){const Rt=L.texture.format;et=Rt===Ru||Rt===Cu||Rt===Au}if(et){const Rt=L.texture.type,kt=Rt===Fi||Rt===Is||Rt===xo||Rt===Mr||Rt===bu||Rt===Eu,Ht=Wt.getClearColor(),Vt=Wt.getClearAlpha(),Kt=Ht.r,Jt=Ht.g,Xt=Ht.b;kt?(m[0]=Kt,m[1]=Jt,m[2]=Xt,m[3]=Vt,M.clearBufferuiv(M.COLOR,0,m)):(_[0]=Kt,_[1]=Jt,_[2]=Xt,_[3]=Vt,M.clearBufferiv(M.COLOR,0,_))}else lt|=M.COLOR_BUFFER_BIT}Q&&(lt|=M.DEPTH_BUFFER_BIT),at&&(lt|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),M.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),Wt.dispose(),wt.dispose(),Ot.dispose(),H.dispose(),v.dispose(),N.dispose(),$.dispose(),Ue.dispose(),Z.dispose(),gt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Gu),pt.removeEventListener("sessionend",Wu),os.stop()};function St(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const R=X.autoReset,Q=Ct.enabled,at=Ct.autoUpdate,lt=Ct.needsUpdate,et=Ct.type;Ft(),X.autoReset=R,Ct.enabled=Q,Ct.autoUpdate=at,Ct.needsUpdate=lt,Ct.type=et}function Bt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ie(R){const Q=R.target;Q.removeEventListener("dispose",ie),Be(Q)}function Be(R){on(R),H.remove(R)}function on(R){const Q=H.get(R).programs;Q!==void 0&&(Q.forEach(function(at){gt.releaseProgram(at)}),R.isShaderMaterial&&gt.releaseShaderCache(R))}this.renderBufferDirect=function(R,Q,at,lt,et,Rt){Q===null&&(Q=A);const kt=et.isMesh&&et.matrixWorld.determinant()<0,Ht=Nm(R,Q,at,lt,et);z.setMaterial(lt,kt);let Vt=at.index,Kt=1;if(lt.wireframe===!0){if(Vt=it.getWireframeAttribute(at),Vt===void 0)return;Kt=2}const Jt=at.drawRange,Xt=at.attributes.position;let he=Jt.start*Kt,xe=(Jt.start+Jt.count)*Kt;Rt!==null&&(he=Math.max(he,Rt.start*Kt),xe=Math.min(xe,(Rt.start+Rt.count)*Kt)),Vt!==null?(he=Math.max(he,0),xe=Math.min(xe,Vt.count)):Xt!=null&&(he=Math.max(he,0),xe=Math.min(xe,Xt.count));const Ve=xe-he;if(Ve<0||Ve===1/0)return;Ue.setup(et,lt,Ht,at,Vt);let ze,me=Tt;if(Vt!==null&&(ze=k.get(Vt),me=ne,me.setIndex(ze)),et.isMesh)lt.wireframe===!0?(z.setLineWidth(lt.wireframeLinewidth*D()),me.setMode(M.LINES)):me.setMode(M.TRIANGLES);else if(et.isLine){let qt=lt.linewidth;qt===void 0&&(qt=1),z.setLineWidth(qt*D()),et.isLineSegments?me.setMode(M.LINES):et.isLineLoop?me.setMode(M.LINE_LOOP):me.setMode(M.LINE_STRIP)}else et.isPoints?me.setMode(M.POINTS):et.isSprite&&me.setMode(M.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)me.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(F.get("WEBGL_multi_draw"))me.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const qt=et._multiDrawStarts,en=et._multiDrawCounts,ye=et._multiDrawCount,Gn=Vt?k.get(Vt).bytesPerElement:1,Hs=H.get(lt).currentProgram.getUniforms();for(let Sn=0;Sn<ye;Sn++)Hs.setValue(M,"_gl_DrawID",Sn),me.render(qt[Sn]/Gn,en[Sn])}else if(et.isInstancedMesh)me.renderInstances(he,Ve,et.count);else if(at.isInstancedBufferGeometry){const qt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,en=Math.min(at.instanceCount,qt);me.renderInstances(he,Ve,en)}else me.render(he,Ve)};function be(R,Q,at){R.transparent===!0&&R.side===An&&R.forceSinglePass===!1?(R.side=_n,R.needsUpdate=!0,Do(R,Q,at),R.side=is,R.needsUpdate=!0,Do(R,Q,at),R.side=An):Do(R,Q,at)}this.compile=function(R,Q,at=null){at===null&&(at=R),p=Ot.get(at),p.init(Q),b.push(p),at.traverseVisible(function(et){et.isLight&&et.layers.test(Q.layers)&&(p.pushLight(et),et.castShadow&&p.pushShadow(et))}),R!==at&&R.traverseVisible(function(et){et.isLight&&et.layers.test(Q.layers)&&(p.pushLight(et),et.castShadow&&p.pushShadow(et))}),p.setupLights();const lt=new Set;return R.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const Rt=et.material;if(Rt)if(Array.isArray(Rt))for(let kt=0;kt<Rt.length;kt++){const Ht=Rt[kt];be(Ht,at,et),lt.add(Ht)}else be(Rt,at,et),lt.add(Rt)}),b.pop(),p=null,lt},this.compileAsync=function(R,Q,at=null){const lt=this.compile(R,Q,at);return new Promise(et=>{function Rt(){if(lt.forEach(function(kt){H.get(kt).currentProgram.isReady()&&lt.delete(kt)}),lt.size===0){et(R);return}setTimeout(Rt,10)}F.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Vn=null;function vi(R){Vn&&Vn(R)}function Gu(){os.stop()}function Wu(){os.start()}const os=new fm;os.setAnimationLoop(vi),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(R){Vn=R,pt.setAnimationLoop(R),R===null?os.stop():os.start()},pt.addEventListener("sessionstart",Gu),pt.addEventListener("sessionend",Wu),this.render=function(R,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(Q),Q=pt.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,Q,L),p=Ot.get(R,b.length),p.init(Q),b.push(p),vt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),mt.setFromProjectionMatrix(vt),ot=this.localClippingEnabled,tt=dt.init(this.clippingPlanes,ot),g=wt.get(R,T.length),g.init(),T.push(g),pt.enabled===!0&&pt.isPresenting===!0){const Rt=x.xr.getDepthSensingMesh();Rt!==null&&ol(Rt,Q,-1/0,x.sortObjects)}ol(R,Q,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(ut,yt),E=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,E&&Wt.addToRenderList(g,R),this.info.render.frame++,tt===!0&&dt.beginShadows();const at=p.state.shadowsArray;Ct.render(at,R,Q),tt===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=g.opaque,et=g.transmissive;if(p.setupLights(),Q.isArrayCamera){const Rt=Q.cameras;if(et.length>0)for(let kt=0,Ht=Rt.length;kt<Ht;kt++){const Vt=Rt[kt];Xu(lt,et,R,Vt)}E&&Wt.render(R);for(let kt=0,Ht=Rt.length;kt<Ht;kt++){const Vt=Rt[kt];$u(g,R,Vt,Vt.viewport)}}else et.length>0&&Xu(lt,et,R,Q),E&&Wt.render(R),$u(g,R,Q);L!==null&&(w.updateMultisampleRenderTarget(L),w.updateRenderTargetMipmap(L)),R.isScene===!0&&R.onAfterRender(x,R,Q),Ue.resetDefaultState(),y=-1,S=null,b.pop(),b.length>0?(p=b[b.length-1],tt===!0&&dt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?g=T[T.length-1]:g=null};function ol(R,Q,at,lt){if(R.visible===!1)return;if(R.layers.test(Q.layers)){if(R.isGroup)at=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Q);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||mt.intersectsSprite(R)){lt&&Mt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(vt);const kt=$.update(R),Ht=R.material;Ht.visible&&g.push(R,kt,Ht,at,Mt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||mt.intersectsObject(R))){const kt=$.update(R),Ht=R.material;if(lt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Mt.copy(R.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),Mt.copy(kt.boundingSphere.center)),Mt.applyMatrix4(R.matrixWorld).applyMatrix4(vt)),Array.isArray(Ht)){const Vt=kt.groups;for(let Kt=0,Jt=Vt.length;Kt<Jt;Kt++){const Xt=Vt[Kt],he=Ht[Xt.materialIndex];he&&he.visible&&g.push(R,kt,he,at,Mt.z,Xt)}}else Ht.visible&&g.push(R,kt,Ht,at,Mt.z,null)}}const Rt=R.children;for(let kt=0,Ht=Rt.length;kt<Ht;kt++)ol(Rt[kt],Q,at,lt)}function $u(R,Q,at,lt){const et=R.opaque,Rt=R.transmissive,kt=R.transparent;p.setupLightsView(at),tt===!0&&dt.setGlobalState(x.clippingPlanes,at),lt&&z.viewport(O.copy(lt)),et.length>0&&Lo(et,Q,at),Rt.length>0&&Lo(Rt,Q,at),kt.length>0&&Lo(kt,Q,at),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Xu(R,Q,at,lt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[lt.id]===void 0&&(p.state.transmissionRenderTarget[lt.id]=new Us(1,1,{generateMipmaps:!0,type:F.has("EXT_color_buffer_half_float")||F.has("EXT_color_buffer_float")?Ro:Fi,minFilter:As,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));const Rt=p.state.transmissionRenderTarget[lt.id],kt=lt.viewport||O;Rt.setSize(kt.z,kt.w);const Ht=x.getRenderTarget();x.setRenderTarget(Rt),x.getClearColor(rt),ft=x.getClearAlpha(),ft<1&&x.setClearColor(16777215,.5),x.clear(),E&&Wt.render(at);const Vt=x.toneMapping;x.toneMapping=Qi;const Kt=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),p.setupLightsView(lt),tt===!0&&dt.setGlobalState(x.clippingPlanes,lt),Lo(R,at,lt),w.updateMultisampleRenderTarget(Rt),w.updateRenderTargetMipmap(Rt),F.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Xt=0,he=Q.length;Xt<he;Xt++){const xe=Q[Xt],Ve=xe.object,ze=xe.geometry,me=xe.material,qt=xe.group;if(me.side===An&&Ve.layers.test(lt.layers)){const en=me.side;me.side=_n,me.needsUpdate=!0,Yu(Ve,at,lt,ze,me,qt),me.side=en,me.needsUpdate=!0,Jt=!0}}Jt===!0&&(w.updateMultisampleRenderTarget(Rt),w.updateRenderTargetMipmap(Rt))}x.setRenderTarget(Ht),x.setClearColor(rt,ft),Kt!==void 0&&(lt.viewport=Kt),x.toneMapping=Vt}function Lo(R,Q,at){const lt=Q.isScene===!0?Q.overrideMaterial:null;for(let et=0,Rt=R.length;et<Rt;et++){const kt=R[et],Ht=kt.object,Vt=kt.geometry,Kt=lt===null?kt.material:lt,Jt=kt.group;Ht.layers.test(at.layers)&&Yu(Ht,Q,at,Vt,Kt,Jt)}}function Yu(R,Q,at,lt,et,Rt){R.onBeforeRender(x,Q,at,lt,et,Rt),R.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),et.onBeforeRender(x,Q,at,lt,R,Rt),et.transparent===!0&&et.side===An&&et.forceSinglePass===!1?(et.side=_n,et.needsUpdate=!0,x.renderBufferDirect(at,Q,lt,et,R,Rt),et.side=is,et.needsUpdate=!0,x.renderBufferDirect(at,Q,lt,et,R,Rt),et.side=An):x.renderBufferDirect(at,Q,lt,et,R,Rt),R.onAfterRender(x,Q,at,lt,et,Rt)}function Do(R,Q,at){Q.isScene!==!0&&(Q=A);const lt=H.get(R),et=p.state.lights,Rt=p.state.shadowsArray,kt=et.state.version,Ht=gt.getParameters(R,et.state,Rt,Q,at),Vt=gt.getProgramCacheKey(Ht);let Kt=lt.programs;lt.environment=R.isMeshStandardMaterial?Q.environment:null,lt.fog=Q.fog,lt.envMap=(R.isMeshStandardMaterial?N:v).get(R.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&R.envMap===null?Q.environmentRotation:R.envMapRotation,Kt===void 0&&(R.addEventListener("dispose",ie),Kt=new Map,lt.programs=Kt);let Jt=Kt.get(Vt);if(Jt!==void 0){if(lt.currentProgram===Jt&&lt.lightsStateVersion===kt)return ju(R,Ht),Jt}else Ht.uniforms=gt.getUniforms(R),R.onBeforeCompile(Ht,x),Jt=gt.acquireProgram(Ht,Vt),Kt.set(Vt,Jt),lt.uniforms=Ht.uniforms;const Xt=lt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xt.clippingPlanes=dt.uniform),ju(R,Ht),lt.needsLights=Fm(R),lt.lightsStateVersion=kt,lt.needsLights&&(Xt.ambientLightColor.value=et.state.ambient,Xt.lightProbe.value=et.state.probe,Xt.directionalLights.value=et.state.directional,Xt.directionalLightShadows.value=et.state.directionalShadow,Xt.spotLights.value=et.state.spot,Xt.spotLightShadows.value=et.state.spotShadow,Xt.rectAreaLights.value=et.state.rectArea,Xt.ltc_1.value=et.state.rectAreaLTC1,Xt.ltc_2.value=et.state.rectAreaLTC2,Xt.pointLights.value=et.state.point,Xt.pointLightShadows.value=et.state.pointShadow,Xt.hemisphereLights.value=et.state.hemi,Xt.directionalShadowMap.value=et.state.directionalShadowMap,Xt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Xt.spotShadowMap.value=et.state.spotShadowMap,Xt.spotLightMatrix.value=et.state.spotLightMatrix,Xt.spotLightMap.value=et.state.spotLightMap,Xt.pointShadowMap.value=et.state.pointShadowMap,Xt.pointShadowMatrix.value=et.state.pointShadowMatrix),lt.currentProgram=Jt,lt.uniformsList=null,Jt}function qu(R){if(R.uniformsList===null){const Q=R.currentProgram.getUniforms();R.uniformsList=Ma.seqWithValue(Q.seq,R.uniforms)}return R.uniformsList}function ju(R,Q){const at=H.get(R);at.outputColorSpace=Q.outputColorSpace,at.batching=Q.batching,at.batchingColor=Q.batchingColor,at.instancing=Q.instancing,at.instancingColor=Q.instancingColor,at.instancingMorph=Q.instancingMorph,at.skinning=Q.skinning,at.morphTargets=Q.morphTargets,at.morphNormals=Q.morphNormals,at.morphColors=Q.morphColors,at.morphTargetsCount=Q.morphTargetsCount,at.numClippingPlanes=Q.numClippingPlanes,at.numIntersection=Q.numClipIntersection,at.vertexAlphas=Q.vertexAlphas,at.vertexTangents=Q.vertexTangents,at.toneMapping=Q.toneMapping}function Nm(R,Q,at,lt,et){Q.isScene!==!0&&(Q=A),w.resetTextureUnits();const Rt=Q.fog,kt=lt.isMeshStandardMaterial?Q.environment:null,Ht=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:wr,Vt=(lt.isMeshStandardMaterial?N:v).get(lt.envMap||kt),Kt=lt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Jt=!!at.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Xt=!!at.morphAttributes.position,he=!!at.morphAttributes.normal,xe=!!at.morphAttributes.color;let Ve=Qi;lt.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ve=x.toneMapping);const ze=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,me=ze!==void 0?ze.length:0,qt=H.get(lt),en=p.state.lights;if(tt===!0&&(ot===!0||R!==S)){const un=R===S&&lt.id===y;dt.setState(lt,R,un)}let ye=!1;lt.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==en.state.version||qt.outputColorSpace!==Ht||et.isBatchedMesh&&qt.batching===!1||!et.isBatchedMesh&&qt.batching===!0||et.isBatchedMesh&&qt.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&qt.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&qt.instancing===!1||!et.isInstancedMesh&&qt.instancing===!0||et.isSkinnedMesh&&qt.skinning===!1||!et.isSkinnedMesh&&qt.skinning===!0||et.isInstancedMesh&&qt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&qt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&qt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&qt.instancingMorph===!1&&et.morphTexture!==null||qt.envMap!==Vt||lt.fog===!0&&qt.fog!==Rt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==dt.numPlanes||qt.numIntersection!==dt.numIntersection)||qt.vertexAlphas!==Kt||qt.vertexTangents!==Jt||qt.morphTargets!==Xt||qt.morphNormals!==he||qt.morphColors!==xe||qt.toneMapping!==Ve||qt.morphTargetsCount!==me)&&(ye=!0):(ye=!0,qt.__version=lt.version);let Gn=qt.currentProgram;ye===!0&&(Gn=Do(lt,Q,et));let Hs=!1,Sn=!1,Lr=!1;const Oe=Gn.getUniforms(),Un=qt.uniforms;if(z.useProgram(Gn.program)&&(Hs=!0,Sn=!0,Lr=!0),lt.id!==y&&(y=lt.id,Sn=!0),Hs||S!==R){z.buffers.depth.getReversed()?(nt.copy(R.projectionMatrix),Sv(nt),wv(nt),Oe.setValue(M,"projectionMatrix",nt)):Oe.setValue(M,"projectionMatrix",R.projectionMatrix),Oe.setValue(M,"viewMatrix",R.matrixWorldInverse);const xn=Oe.map.cameraPosition;xn!==void 0&&xn.setValue(M,xt.setFromMatrixPosition(R.matrixWorld)),B.logarithmicDepthBuffer&&Oe.setValue(M,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Oe.setValue(M,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,Sn=!0,Lr=!0)}if(et.isSkinnedMesh){Oe.setOptional(M,et,"bindMatrix"),Oe.setOptional(M,et,"bindMatrixInverse");const un=et.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Oe.setValue(M,"boneTexture",un.boneTexture,w))}et.isBatchedMesh&&(Oe.setOptional(M,et,"batchingTexture"),Oe.setValue(M,"batchingTexture",et._matricesTexture,w),Oe.setOptional(M,et,"batchingIdTexture"),Oe.setValue(M,"batchingIdTexture",et._indirectTexture,w),Oe.setOptional(M,et,"batchingColorTexture"),et._colorsTexture!==null&&Oe.setValue(M,"batchingColorTexture",et._colorsTexture,w));const Nn=at.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&Lt.update(et,at,Gn),(Sn||qt.receiveShadow!==et.receiveShadow)&&(qt.receiveShadow=et.receiveShadow,Oe.setValue(M,"receiveShadow",et.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(Un.envMap.value=Vt,Un.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&Q.environment!==null&&(Un.envMapIntensity.value=Q.environmentIntensity),Sn&&(Oe.setValue(M,"toneMappingExposure",x.toneMappingExposure),qt.needsLights&&Om(Un,Lr),Rt&&lt.fog===!0&&ht.refreshFogUniforms(Un,Rt),ht.refreshMaterialUniforms(Un,lt,W,j,p.state.transmissionRenderTarget[R.id]),Ma.upload(M,qu(qt),Un,w)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Ma.upload(M,qu(qt),Un,w),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Oe.setValue(M,"center",et.center),Oe.setValue(M,"modelViewMatrix",et.modelViewMatrix),Oe.setValue(M,"normalMatrix",et.normalMatrix),Oe.setValue(M,"modelMatrix",et.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const un=lt.uniformsGroups;for(let xn=0,al=un.length;xn<al;xn++){const as=un[xn];Z.update(as,Gn),Z.bind(as,Gn)}}return Gn}function Om(R,Q){R.ambientLightColor.needsUpdate=Q,R.lightProbe.needsUpdate=Q,R.directionalLights.needsUpdate=Q,R.directionalLightShadows.needsUpdate=Q,R.pointLights.needsUpdate=Q,R.pointLightShadows.needsUpdate=Q,R.spotLights.needsUpdate=Q,R.spotLightShadows.needsUpdate=Q,R.rectAreaLights.needsUpdate=Q,R.hemisphereLights.needsUpdate=Q}function Fm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(R,Q,at){H.get(R.texture).__webglTexture=Q,H.get(R.depthTexture).__webglTexture=at;const lt=H.get(R);lt.__hasExternalTextures=!0,lt.__autoAllocateDepthBuffer=at===void 0,lt.__autoAllocateDepthBuffer||F.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),lt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,Q){const at=H.get(R);at.__webglFramebuffer=Q,at.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(R,Q=0,at=0){L=R,P=Q,I=at;let lt=!0,et=null,Rt=!1,kt=!1;if(R){const Vt=H.get(R);if(Vt.__useDefaultFramebuffer!==void 0)z.bindFramebuffer(M.FRAMEBUFFER,null),lt=!1;else if(Vt.__webglFramebuffer===void 0)w.setupRenderTarget(R);else if(Vt.__hasExternalTextures)w.rebindTextures(R,H.get(R.texture).__webglTexture,H.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Xt=R.depthTexture;if(Vt.__boundDepthTexture!==Xt){if(Xt!==null&&H.has(Xt)&&(R.width!==Xt.image.width||R.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(R)}}const Kt=R.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(kt=!0);const Jt=H.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Jt[Q])?et=Jt[Q][at]:et=Jt[Q],Rt=!0):R.samples>0&&w.useMultisampledRTT(R)===!1?et=H.get(R).__webglMultisampledFramebuffer:Array.isArray(Jt)?et=Jt[at]:et=Jt,O.copy(R.viewport),G.copy(R.scissor),K=R.scissorTest}else O.copy(bt).multiplyScalar(W).floor(),G.copy(It).multiplyScalar(W).floor(),K=jt;if(z.bindFramebuffer(M.FRAMEBUFFER,et)&&lt&&z.drawBuffers(R,et),z.viewport(O),z.scissor(G),z.setScissorTest(K),Rt){const Vt=H.get(R.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Vt.__webglTexture,at)}else if(kt){const Vt=H.get(R.texture),Kt=Q||0;M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,Vt.__webglTexture,at||0,Kt)}y=-1},this.readRenderTargetPixels=function(R,Q,at,lt,et,Rt,kt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=H.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&kt!==void 0&&(Ht=Ht[kt]),Ht){z.bindFramebuffer(M.FRAMEBUFFER,Ht);try{const Vt=R.texture,Kt=Vt.format,Jt=Vt.type;if(!B.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!B.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=R.width-lt&&at>=0&&at<=R.height-et&&M.readPixels(Q,at,lt,et,te.convert(Kt),te.convert(Jt),Rt)}finally{const Vt=L!==null?H.get(L).__webglFramebuffer:null;z.bindFramebuffer(M.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(R,Q,at,lt,et,Rt,kt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=H.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&kt!==void 0&&(Ht=Ht[kt]),Ht){const Vt=R.texture,Kt=Vt.format,Jt=Vt.type;if(!B.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=R.width-lt&&at>=0&&at<=R.height-et){z.bindFramebuffer(M.FRAMEBUFFER,Ht);const Xt=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,Xt),M.bufferData(M.PIXEL_PACK_BUFFER,Rt.byteLength,M.STREAM_READ),M.readPixels(Q,at,lt,et,te.convert(Kt),te.convert(Jt),0);const he=L!==null?H.get(L).__webglFramebuffer:null;z.bindFramebuffer(M.FRAMEBUFFER,he);const xe=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await Mv(M,xe,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,Xt),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,Rt),M.deleteBuffer(Xt),M.deleteSync(xe),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,Q=null,at=0){R.isTexture!==!0&&(ar("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,R=arguments[1]);const lt=Math.pow(2,-at),et=Math.floor(R.image.width*lt),Rt=Math.floor(R.image.height*lt),kt=Q!==null?Q.x:0,Ht=Q!==null?Q.y:0;w.setTexture2D(R,0),M.copyTexSubImage2D(M.TEXTURE_2D,at,0,0,kt,Ht,et,Rt),z.unbindTexture()};const km=M.createFramebuffer(),Bm=M.createFramebuffer();this.copyTextureToTexture=function(R,Q,at=null,lt=null,et=0,Rt=null){R.isTexture!==!0&&(ar("WebGLRenderer: copyTextureToTexture function signature has changed."),lt=arguments[0]||null,R=arguments[1],Q=arguments[2],Rt=arguments[3]||0,at=null),Rt===null&&(et!==0?(ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Rt=et,et=0):Rt=0);let kt,Ht,Vt,Kt,Jt,Xt,he,xe,Ve;const ze=R.isCompressedTexture?R.mipmaps[Rt]:R.image;if(at!==null)kt=at.max.x-at.min.x,Ht=at.max.y-at.min.y,Vt=at.isBox3?at.max.z-at.min.z:1,Kt=at.min.x,Jt=at.min.y,Xt=at.isBox3?at.min.z:0;else{const Nn=Math.pow(2,-et);kt=Math.floor(ze.width*Nn),Ht=Math.floor(ze.height*Nn),R.isDataArrayTexture?Vt=ze.depth:R.isData3DTexture?Vt=Math.floor(ze.depth*Nn):Vt=1,Kt=0,Jt=0,Xt=0}lt!==null?(he=lt.x,xe=lt.y,Ve=lt.z):(he=0,xe=0,Ve=0);const me=te.convert(Q.format),qt=te.convert(Q.type);let en;Q.isData3DTexture?(w.setTexture3D(Q,0),en=M.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(w.setTexture2DArray(Q,0),en=M.TEXTURE_2D_ARRAY):(w.setTexture2D(Q,0),en=M.TEXTURE_2D),M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,Q.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,Q.unpackAlignment);const ye=M.getParameter(M.UNPACK_ROW_LENGTH),Gn=M.getParameter(M.UNPACK_IMAGE_HEIGHT),Hs=M.getParameter(M.UNPACK_SKIP_PIXELS),Sn=M.getParameter(M.UNPACK_SKIP_ROWS),Lr=M.getParameter(M.UNPACK_SKIP_IMAGES);M.pixelStorei(M.UNPACK_ROW_LENGTH,ze.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,ze.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Kt),M.pixelStorei(M.UNPACK_SKIP_ROWS,Jt),M.pixelStorei(M.UNPACK_SKIP_IMAGES,Xt);const Oe=R.isDataArrayTexture||R.isData3DTexture,Un=Q.isDataArrayTexture||Q.isData3DTexture;if(R.isDepthTexture){const Nn=H.get(R),un=H.get(Q),xn=H.get(Nn.__renderTarget),al=H.get(un.__renderTarget);z.bindFramebuffer(M.READ_FRAMEBUFFER,xn.__webglFramebuffer),z.bindFramebuffer(M.DRAW_FRAMEBUFFER,al.__webglFramebuffer);for(let as=0;as<Vt;as++)Oe&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,H.get(R).__webglTexture,et,Xt+as),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,H.get(Q).__webglTexture,Rt,Ve+as)),M.blitFramebuffer(Kt,Jt,kt,Ht,he,xe,kt,Ht,M.DEPTH_BUFFER_BIT,M.NEAREST);z.bindFramebuffer(M.READ_FRAMEBUFFER,null),z.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(et!==0||R.isRenderTargetTexture||H.has(R)){const Nn=H.get(R),un=H.get(Q);z.bindFramebuffer(M.READ_FRAMEBUFFER,km),z.bindFramebuffer(M.DRAW_FRAMEBUFFER,Bm);for(let xn=0;xn<Vt;xn++)Oe?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Nn.__webglTexture,et,Xt+xn):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Nn.__webglTexture,et),Un?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,un.__webglTexture,Rt,Ve+xn):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,un.__webglTexture,Rt),et!==0?M.blitFramebuffer(Kt,Jt,kt,Ht,he,xe,kt,Ht,M.COLOR_BUFFER_BIT,M.NEAREST):Un?M.copyTexSubImage3D(en,Rt,he,xe,Ve+xn,Kt,Jt,kt,Ht):M.copyTexSubImage2D(en,Rt,he,xe,Kt,Jt,kt,Ht);z.bindFramebuffer(M.READ_FRAMEBUFFER,null),z.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else Un?R.isDataTexture||R.isData3DTexture?M.texSubImage3D(en,Rt,he,xe,Ve,kt,Ht,Vt,me,qt,ze.data):Q.isCompressedArrayTexture?M.compressedTexSubImage3D(en,Rt,he,xe,Ve,kt,Ht,Vt,me,ze.data):M.texSubImage3D(en,Rt,he,xe,Ve,kt,Ht,Vt,me,qt,ze):R.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,Rt,he,xe,kt,Ht,me,qt,ze.data):R.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,Rt,he,xe,ze.width,ze.height,me,ze.data):M.texSubImage2D(M.TEXTURE_2D,Rt,he,xe,kt,Ht,me,qt,ze);M.pixelStorei(M.UNPACK_ROW_LENGTH,ye),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,Gn),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Hs),M.pixelStorei(M.UNPACK_SKIP_ROWS,Sn),M.pixelStorei(M.UNPACK_SKIP_IMAGES,Lr),Rt===0&&Q.generateMipmaps&&M.generateMipmap(en),z.unbindTexture()},this.copyTextureToTexture3D=function(R,Q,at=null,lt=null,et=0){return R.isTexture!==!0&&(ar("WebGLRenderer: copyTextureToTexture3D function signature has changed."),at=arguments[0]||null,lt=arguments[1]||null,R=arguments[2],Q=arguments[3],et=arguments[4]||0),ar('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,Q,at,lt,et)},this.initRenderTarget=function(R){H.get(R).__webglFramebuffer===void 0&&w.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?w.setTextureCube(R,0):R.isData3DTexture?w.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?w.setTexture2DArray(R,0):w.setTexture2D(R,0),z.unbindTexture()},this.resetState=function(){P=0,I=0,L=null,z.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}}class xw{constructor(t=new Date(2026,11,18,17,24)){this.date=new Date(t),this.speed=60,this.paused=!1}update(t){if(this.paused)return 0;const e=t*this.speed;return this.date=new Date(this.date.getTime()+e*1e3),e/3600}get hour(){const t=this.date;return t.getHours()+t.getMinutes()/60+t.getSeconds()/3600}get clock(){const t=this.date,e=i=>String(i).padStart(2,"0");return`${e(t.getHours())}:${e(t.getMinutes())}`}get dayStr(){const t=this.date,e=i=>String(i).padStart(2,"0");return`${t.getFullYear()}-${e(t.getMonth()+1)}-${e(t.getDate())}`}get dayKey(){const t=this.date;return`${t.getFullYear()}-${t.getMonth()}-${t.getDate()}`}get dayFraction(){return this.hour/24}}const xm=["播种","发芽","幼苗","成长","开花","结果","成熟"],ce={tomato:{name:"番茄",icon:"🍅",color:"#e8684b",cycleDays:7,stages:["播种","发芽","幼苗","成长","开花","结果","成熟"],yieldKg:[9,16]},cucumber:{name:"黄瓜",icon:"🥒",color:"#4be3b4",cycleDays:5,stages:["播种","发芽","幼苗","成长","开花","结果","成熟"],yieldKg:[8,14]},lettuce:{name:"生菜",icon:"🥬",color:"#9cd65c",cycleDays:3.5,stages:["播种","发芽","幼苗","成长","结球","成熟"],yieldKg:[5,10]}},ws=Object.keys(ce),Ui={7:[0,.06,.2,.42,.6,.78,.999],6:[0,.07,.22,.45,.68,.999]},yw=(n,t,e)=>Math.max(t,Math.min(e,n));class ou{constructor(t=7,e=0,i=null){this.type=i,this.cycleDays=i?ce[i].cycleDays:t,this.g=e,this.ripe=!1}set(t,e=0){this.type=t,this.cycleDays=ce[t].cycleDays,this.reset(e)}addHour(t,e){if(this.g>=1){this.ripe=!0;return}this.g=Math.min(1,this.g+t/(24*this.cycleDays)*e),this.g>=1&&(this.ripe=!0)}get stages(){return this.type?ce[this.type].stages:xm}get stage(){const t=Ui[this.stages.length]||Ui[7],e=this.g;let i=0;for(let s=t.length-1;s>=0;s--)if(e>=t[s]){i=s;break}return i}get stageName(){return this.stages[this.stage]}get stageProgress(){const t=Ui[this.stages.length]||Ui[7],e=this.stage,i=t[e],s=e+1<t.length?t[e+1]:1;return yw((this.g-i)/(s-i),0,1)}get ageDays(){return this.g*this.cycleDays}get daysLeft(){return Math.max(0,(1-this.g)*this.cycleDays)}reset(t=0){this.g=t,this.ripe=!1}}const ym=[1,60,600,3600],Mm={1:"1x",60:"60x",600:"600x",3600:"3600x"},Qt={shade:{openHour:6.5,closeHour:18.5,luxOverride:55e3},vent:{openTemp:26,closeTemp:22,openHum:82,closeHum:68,maxLux:58e3,maxRain:0},light:{onLux:1e4,offLux:16e3,from:5,to:23},water:{soilLow:45,soilHigh:72,schedule:[6,18]},fan:{onTemp:30,offTemp:27},weed:{alertCount:6,perPlotMax:5},garden:{soilLow:45,soilHigh:68,schedule:[6,18]},bug:{from:18.5,to:5.5},plot:{dry:30,wet:86}},Le=(n,t,e)=>Math.max(t,Math.min(e,n)),Yn=(n,t,e)=>n+(t-n)*e,nn=(n,t)=>n+Math.random()*(t-n);class Mw{constructor(t,e,i,s,r){this.i=t,this.x=e,this.z=i,this.type=r,this.crop=new ou(0,s,r)}}class Sw{constructor(t,e,i,s){this.id=t,this.x=e,this.z=i,this.claimed=s,this.crop=null,this.moisture=nn(48,62),this.wateredAt=-100,this.weeds=[],this.harvests=0,this.tag=null,this.fx={id:0,type:null,text:""}}get planted(){return!!this.crop}get ripe(){return!!(this.crop&&this.crop.ripe)}get status(){return this.claimed?this.crop?this.crop.ripe?"ripe":"growing":"empty":"free"}}const Wd=[{key:"station",name:"气象站",x:4,z:20},{key:"fert",name:"水肥一体机",x:-10,z:10},{key:"panel",name:"温室控制箱",x:-12,z:7.5}],$d=[{x:-2,z:33},{x:4,z:20},{x:-25,z:9.5},{x:-10,z:11},{x:22,z:21},{x:8,z:30}],Me={time:new xw,speedOptions:ym,weather:"sunny",weatherTimer:14,simHoursTotal:0,lastDayKey:"",lastHourBucket:0,weedAcc:0,weedSeq:1,inspectIdx:0,nextInspectAt:4,warnedWeeds:!1,env:{temp:24,humidity:66,lux:8e3,co2:420,soil:58},gh:{temp:26,humidity:72,shadeDeploy:0,shadeMode:"open",ventOpen:0,ventMode:"closed",ventReason:"保温关闭",lightsOn:!1,fansOn:!1,irrigating:!1,rows:[]},garden:{sprinklersOn:!1,bugsOn:!0,plots:[]},soilSensor:{temp:22.6,moisture:58,ec:1.8,ph:6.4,battery:96},manual:{shade:null,vent:null,lights:null,fans:null,spray:null,gardenSpray:null,bugs:null},worker:{x:-12,z:10,state:"idle",targetX:0,targetZ:0,task:null,workT:0,arrived:!1,patrolIdx:0},forceWeed:!1,gardenQueue:[],stats:{todayYield:2008,totalYield:42680,onlineRate:98,alerts:2,power:3428,water:156},series:{power24:[],water24:[],yield7:[1780,1920,1856,2010,1988,2104,2008]},events:[],init(){const n=[.12,.34,.55,.72,.93,.02];for(let e=0;e<6;e++)this.gh.rows.push(new Mw(e+1,-37+e*4.6,0,n[e],ws[e%3]));const t=[{type:"lettuce",g:.72},{type:"tomato",g:.34},{type:null},{type:"cucumber",g:.88},{type:"tomato",g:.96},{type:null},{type:"lettuce",g:.42},{type:"cucumber",g:.2},{type:null},{type:"cucumber",g:.62},{type:"tomato",g:.12},{type:"lettuce",g:.9},{type:null},{type:null},{type:null},{type:null}];for(let e=0;e<4;e++)for(let i=0;i<4;i++){const s=e*4+i+1,r=new Sw(s,14+i*5,12+e*4.6,s<=12),o=t[s-1];r.claimed&&o.type&&(r.crop=new ou(0,o.g,o.type),o.g>=1&&r.crop.addHour(0,1)),this.garden.plots.push(r)}for(const e of[2,5,7,10])this._addWeed(this.garden.plots[e-1]);for(let e=0;e<24;e++)this.series.power24.push(Math.round(120+90*Math.sin((e-6)/24*Math.PI*2)+nn(-12,12))),this.series.water24.push(Math.round(5+4*Math.max(0,Math.sin((e-8)/24*Math.PI*2))+nn(-1,1)));this.lastDayKey=this.time.dayKey,this.pushEvent("数字孪生系统已连接，195 台设备在线","ok"),this.pushEvent("温室土壤传感器 S-01 上线：回传土温 / 含水 / EC / pH","ok"),this.pushEvent("自动化策略已加载：天窗 / 遮阳 / 补光 / 浇水 / 通风 / 菜园农事","info")},pushEvent(n,t="info"){this.events.unshift({t:`${this.time.clock} ${this.time.dayStr.slice(5)}`,text:n,level:t}),this.events.length>80&&this.events.pop(),t==="warn"&&this.stats.alerts++},ackAlerts(){this.stats.alerts=0},setSpeed(n){this.time.speed=n,this.pushEvent(`时间倍率切换为 ${Mm[n]}（1 秒 ≈ ${n===1?"1 秒":n>=3600?"1 小时":n>=600?"10 分钟":"1 分钟"}）`,"info")},togglePause(){this.time.paused=!this.time.paused,this.pushEvent(this.time.paused?"时间已暂停":"时间继续流动","info")},setManual(n,t){this.manual[n]=t},setCropProgress(n,t){const e=this.gh.rows.find(r=>r.i===Number(n));if(!e)return!1;const i=Le(Number(t)||0,0,1);e.crop.reset(i),i>=1&&e.crop.addHour(0,1);const s=ce[e.type].name;return this.pushEvent(e.crop.ripe?`手动干预：第 ${n} 行${s}已一键成熟，等待采收`:`手动干预：第 ${n} 行${s}生长进度设为 ${Math.round(i*100)}%`,"info"),!0},ripenAllCrops(){for(const n of this.gh.rows)n.crop.reset(1),n.crop.addHour(0,1);return this.pushEvent(`手动干预：${this.gh.rows.length} 行温室作物全部成熟`,"info"),this.gh.rows.length},getPlot(n){return this.garden.plots.find(t=>t.id===Number(n))||null},_plotFx(n,t,e){n.fx={id:(n.fx?n.fx.id:0)+1,type:t,text:e}},_addWeed(n){if(!n||n.weeds.length>=Qt.weed.perPlotMax)return null;const t={id:this.weedSeq++,x:nn(-1.45,1.45),z:nn(-1.05,1.05),size:nn(.75,1.25),kind:Math.random()<.5?0:1};return n.weeds.push(t),t},plotAction(n){const t=this.getPlot(n);return!t||!t.claimed?null:t.weeds.length?{type:"weed",label:"拔草",icon:"🌿",weedId:t.weeds[0].id}:t.crop?t.crop.ripe?{type:"harvest",label:"采摘",icon:"🧺"}:t.moisture<Qt.plot.dry+18?{type:"water",label:"浇水",icon:"💧"}:{type:"water",label:"浇水",icon:"💧"}:{type:"plant",label:"埋种子",icon:"🌱",seed:this._nextSeed()}},_nextSeed(){const n=ws.map(t=>({type:t,n:this.garden.plots.filter(e=>e.crop&&e.crop.type===t).length}));return n.sort((t,e)=>t.n-e.n),n[0].type},interactPlot(n,t={}){const e=this.getPlot(n);if(!e||!e.claimed)return null;const i=this.plotAction(e.id);return t.action&&t.action!==i.type&&(i.type=t.action),i.type==="weed"?this.weedPlot(e.id,t.weedId):i.type==="plant"?this.plantPlot(e.id,t.seed||i.seed):i.type==="harvest"?this.harvestPlot(e.id):this.waterPlot(e.id)},plantPlot(n,t){const e=this.getPlot(n);if(!e||!e.claimed||e.crop)return!1;const i=ce[t]?t:this._nextSeed();return e.tag=i,e.crop=new ou(0,0,i),e.crop.cycleDays=Math.round(e.crop.cycleDays*1.25*10)/10,this._plotFx(e,"plant",`🌱 播种 ${ce[i].name}`),this.pushEvent(`播种：${e.id} 号地块埋下${ce[i].icon}${ce[i].name}种子`,"ok"),!0},waterPlot(n){const t=this.getPlot(n);return!t||!t.claimed?!1:(t.moisture=Le(t.moisture+42,0,100),t.wateredAt=this.simHoursTotal,this.stats.water+=.35,this._plotFx(t,"water","💧 浇水灌溉"),this.pushEvent(`灌溉：${t.id} 号地块浇水，土壤含水升至 ${t.moisture.toFixed(0)}%`,"ok"),!0)},weedPlot(n,t=null){const e=this.getPlot(n);if(!e||!e.weeds.length)return!1;const i=t==null?0:e.weeds.findIndex(o=>o.id===Number(t)),s=i>=0?i:0,[r]=e.weeds.splice(s,1);return this._plotFx(e,"weed","🌿 拔除杂草"),this.pushEvent(`除草：${e.id} 号地块拔除第 ${r.id} 株杂草，剩余 ${e.weeds.length} 株`,"ok"),!0},harvestPlot(n){const t=this.getPlot(n);if(!t||!t.crop||!t.crop.ripe)return!1;const e=ce[t.crop.type].name,[i,s]=ce[t.crop.type].yieldKg,r=Math.max(1,Math.round(nn(i,s)*.7));return this.stats.todayYield+=r,this.stats.totalYield+=r,t.harvests++,t.crop=null,t.tag=null,t.moisture=Le(t.moisture-8,0,100),this._plotFx(t,"harvest",`🧺 采摘 +${r}kg`),this.pushEvent(`采摘完成：${t.id} 号地块${e} +${r}kg，地块已清空可再次播种`,"ok"),!0},advancePlot(n,t=.2){const e=this.getPlot(n);if(!e||!e.crop||e.crop.ripe)return!1;const i=e.crop.g,s=Le(i+(Number(t)||.2),0,1);e.crop.reset(s),s>=1&&e.crop.addHour(0,1);const r=ce[e.crop.type].name;return this._plotFx(e,"grow",e.crop.ripe?`✨ ${r} 成熟`:`🌿 生长 ${Math.round(s*100)}%`),this.pushEvent(`生长干预：${e.id} 号地块${r} ${Math.round(i*100)}% → ${Math.round(s*100)}%${e.crop.ripe?"，已成熟可采摘":""}`,"info"),!0},dispatchGardenTask(n,t){const e=this.getPlot(n);return!e||!e.claimed?!1:(this.gardenQueue=this.gardenQueue.filter(i=>!(i.plot===e.id&&i.action===t)),this.gardenQueue.push({plot:e.id,action:t,at:this.simHoursTotal}),this.pushEvent(`已指派园丁前往 ${e.id} 号地块${t==="plant"?"播种":t==="water"?"浇水":t==="weed"?"除草":"采摘"}`,"info"),!0)},setPlayerMode(n){const t=this.worker;if(n){if(t.state==="free")return;this._preFree={state:t.state},t.state="free",this.pushEvent("巡园模式：园丁自由行动，可用 E 键与菜园地块互动","info")}else{if(t.state!=="free")return;const e=this._preFree&&this._preFree.state;t.state=e==="work"&&t.task?"work":e==="walk"&&t.task||t.task?"walk":"idle",this._preFree=null,this.pushEvent("已退出巡园模式，园丁恢复自动作业","info")}},dispatchWeeding(){const n=this.garden.plots.filter(e=>e.weeds.length).sort((e,i)=>i.weeds.length-e.weeds.length)[0];if(!n){this.pushEvent("菜园除草检查：未发现需处理的杂草","ok");return}const t=n.weeds[0];if(this.worker.task&&this.worker.task.type==="weed"){this.pushEvent("园丁正在除草，请稍候","info");return}if(this.worker.state==="work"){this.forceWeed=!0,this.pushEvent("园丁正在完成当前任务，除草已排队","info");return}this._startTask({type:"weed",label:`拔除 ${n.id} 号地块杂草`,plot:n.id,weedId:t.id,x:n.x,z:n.z+2.2,work:.25}),this.pushEvent("手动派遣：园丁前往菜园除草","info")},_startTask(n){const t=this.worker;t.task=n,t.targetX=n.x,t.targetZ=n.z,t.state="walk",t.arrived=!1,n.type!=="patrol"&&this.pushEvent(`园丁出发：${n.label}`,"info")},onArrive(){this.worker.arrived=!0},update(n){const t=this.time.update(n);t<=0||(this.simHoursTotal+=t,this.time.dayKey!==this.lastDayKey&&this._rollover(),this._weather(t),this._environment(t),this._automation(t,n),this._crops(t),this._worker(t),this._meters(t))},_rollover(){this.lastDayKey=this.time.dayKey,this.series.yield7.push(Math.round(this.stats.todayYield||nn(1900,2100))),this.series.yield7.length>7&&this.series.yield7.shift(),this.pushEvent(`新的一天开始，昨日产量 ${Math.round(this.stats.todayYield)}kg，水电数据已归档`,"info"),this.stats.todayYield=0,this.stats.power=0,this.stats.water=0},_weather(n){if(this.weatherTimer-=n,this.weatherTimer>0)return;const t=this.weather==="sunny"?Math.random()<.65?"cloudy":"rain":this.weather==="cloudy"?Math.random()<.5?"sunny":"rain":"sunny";this.weather=t,this.weatherTimer=t==="sunny"?nn(16,40):t==="cloudy"?nn(8,18):nn(3,8);const e=Math.sin((this.time.hour-6)/12*Math.PI),i=t==="sunny"?e>.65?"大太阳":"晴":{cloudy:"多云",rain:"降雨"}[t];this.pushEvent(`天气转为「${i}」${t==="rain"?"，天窗已联动防雨关闭":t==="sunny"&&e>.65?"，强光高温时段天窗/遮阳联动":""}`,t==="rain"?"warn":"info")},_environment(n){const t=this.time.hour,e=Math.sin((t-6)/12*Math.PI),i={sunny:1,cloudy:.45,rain:.16}[this.weather],s=this.env,r=19+9*Le(e,-.5,1)*(this.weather==="rain"?.5:1)+nn(-.4,.4),o=Math.max(0,e)**1.2*68e3*i,a=Le(78-(r-20)*1.5+(this.weather==="rain"?18:this.weather==="cloudy"?8:0),35,96);s.temp=Yn(s.temp,r,Le(n*.6,0,1)),s.lux=Yn(s.lux,o,Le(n*2.5,0,1)),s.humidity=Yn(s.humidity,a,Le(n*.5,0,1)),s.co2=Yn(s.co2,420-(this.gh.lightsOn?30:0)+nn(-8,8),Le(n,0,1));let l=-(.5+s.lux/68e3*1.1+Math.max(0,s.temp-24)*.08);this.weather==="rain"&&(l+=7),this.gh.irrigating&&(l+=11),this.garden.sprinklersOn&&(l+=6),s.soil=Le(s.soil+l*n,12,95);const u=this.gh,c=u.ventOpen,h=s.temp+(e>0?6.5*Le(e,0,1)*(1-u.shadeDeploy*.5):1.8)-c*2.8-(u.fansOn?2.6:0)+(u.lightsOn?1.2:0),d=s.humidity+8+(this.weather==="rain"?10:0)-c*14-(u.fansOn?5:0)+(u.irrigating?10:0);u.temp=Yn(u.temp,h,Le(n*.7,0,1)),u.humidity=Yn(u.humidity,Le(d,28,98),Le(n*.7,0,1));const f=this.soilSensor;f.temp=Yn(f.temp,u.temp-2.8+nn(-.15,.15),Le(n*.22,0,1)),f.moisture=Le(Yn(s.soil,this.garden.plots.reduce((m,_)=>m+_.moisture,0)/this.garden.plots.length,.35)+nn(-1.5,1.5),10,98),f.ec=Yn(f.ec,Le(1.4+(70-f.moisture)*.03,.8,3),Le(n*.4,0,1)),f.ph=6.4+Math.sin(this.simHoursTotal/6)*.15,f.battery=Math.max(5,f.battery-n*.006)},_automation(n,t=n){const e=this.gh,i=this.env,s=this.time.hour,r=this.manual,o=Le(t,0,.1),a=s<6||s>=19;let l=!1,u="";r.vent!==null?(l=r.vent,u=r.vent?"手动强制开启":"手动强制关闭"):this.weather==="rain"?(l=!1,u="降雨防雨 · 自动关闭"):a&&e.temp<=Qt.vent.openTemp&&e.humidity<=Qt.vent.openHum?(l=!1,u="夜间保温 · 自动关闭"):e.ventMode==="open"?e.temp>Qt.vent.closeTemp||e.humidity>Qt.vent.closeHum?(l=!0,u=e.temp>Qt.vent.closeTemp?`持续通风 · 棚温 ${e.temp.toFixed(1)}℃ > ${Qt.vent.closeTemp}℃`:`持续除湿 · 棚湿 ${e.humidity.toFixed(0)}% > ${Qt.vent.closeHum}%`):(l=!1,u=`温湿度回落 ${e.temp.toFixed(1)}℃ / ${e.humidity.toFixed(0)}% · 关闭保温`):e.temp>Qt.vent.openTemp?(l=!0,u=`棚内高温 ${e.temp.toFixed(1)}℃ > ${Qt.vent.openTemp}℃`):e.humidity>Qt.vent.openHum?(l=!0,u=`棚内高湿 ${e.humidity.toFixed(0)}% > ${Qt.vent.openHum}%`):i.lux>Qt.vent.maxLux&&e.temp>Qt.vent.openTemp-3?(l=!0,u=`大太阳强光 ${(i.lux/1e3).toFixed(0)}klux · 开窗排热`):(l=!1,u=a?"夜间低温 · 保温关闭":"温湿度适宜 · 保温关闭"),l!==(e.ventMode==="open")&&(e.ventMode=l?"open":"closed",this.pushEvent(`天窗自动${l?"打开":"关闭"}（${u}）`,this.weather==="rain"&&!l?"warn":"info")),e.ventReason=u,e.ventOpen=Yn(e.ventOpen,l?1:0,Le(o*2.2,0,1));let c;if(r.shade!==null?c=r.shade?"closed":"open":i.lux>Qt.shade.luxOverride?c="sun-shade":s>=Qt.shade.openHour&&s<Qt.shade.closeHour?c="open":c="closed",c!==e.shadeMode){const U={open:`${this.time.clock} 遮阳板自动打开（采光）`,closed:`${this.time.clock} 遮阳板自动关闭（保温）`,"sun-shade":`光照 ${Math.round(i.lux)} lux 超过 ${Qt.shade.luxOverride}，遮阳板展开遮阳`};this.pushEvent(U[c],c==="sun-shade"?"warn":"info"),e.shadeMode=c}const h=r.shade!==null?r.shade:c==="open"?0:c==="sun-shade"?.7:1;e.shadeDeploy=Yn(e.shadeDeploy,h?1:0,Le(o*2.6,0,1));let d;if(r.lights!==null)d=r.lights;else{const U=s>=Qt.light.from&&s<Qt.light.to;d=e.lightsOn?U&&i.lux<Qt.light.offLux:U&&i.lux<Qt.light.onLux}if(d!==e.lightsOn){e.lightsOn=d;const U=s>=Qt.light.from&&s<Qt.light.to;this.pushEvent(d?`光照降至 ${Math.round(i.lux)} lux（<${Qt.light.onLux}），补光灯自动开启`:U?`光照恢复 ${Math.round(i.lux)} lux，补光灯自动关闭`:`已过光周期（${Qt.light.from}:00–${Qt.light.to}:00），补光灯自动关闭`,d?"warn":"info")}let f;r.fans!==null?f=r.fans:f=e.fansOn?e.temp>Qt.fan.offTemp:e.temp>Qt.fan.onTemp,f!==e.fansOn&&(e.fansOn=f,this.pushEvent(f?`棚内温度 ${e.temp.toFixed(1)}℃ 超过 ${Qt.fan.onTemp}℃，风机启动通风`:`棚内温度回落至 ${e.temp.toFixed(1)}℃，风机停止`,f?"warn":"info"));let m;r.spray!==null?m=r.spray:m=this.weather!=="rain"&&(e.irrigating?i.soil<Qt.water.soilHigh:i.soil<Qt.water.soilLow),m!==e.irrigating&&(e.irrigating=m,this.pushEvent(m?`土壤湿度 ${i.soil.toFixed(0)}% 低于阈值 ${Qt.water.soilLow}%，自动浇水启动`:this.weather==="rain"?"检测到降雨，自动浇水暂停":`土壤湿度回升至 ${i.soil.toFixed(0)}%，浇水停止`,m?"warn":"info"));const _=Math.floor(s),g=this.garden,p=Qt.garden.schedule.includes(_)&&s-_<.5;let T;r.gardenSpray!==null?T=r.gardenSpray:T=this.weather!=="rain"&&(p||(g.sprinklersOn?i.soil<Qt.garden.soilHigh:i.soil<Qt.garden.soilLow)),T!==g.sprinklersOn&&(g.sprinklersOn=T,this.pushEvent(T?p?`${_}:00 定时灌溉启动（共享菜园喷灌）`:`土壤湿度 ${i.soil.toFixed(0)}% 低于阈值 ${Qt.garden.soilLow}%，菜园喷灌启动`:this.weather==="rain"?"检测到降雨，菜园喷灌暂停":`菜园喷灌停止，土壤湿度回升至 ${i.soil.toFixed(0)}%`,"info"));let b;r.bugs!==null?b=r.bugs:b=s>=Qt.bug.from||s<Qt.bug.to,b!==this.garden.bugsOn&&(this.garden.bugsOn=b,this.pushEvent(b?"入夜：菜园灭虫灯自动开启（物理灭虫）":"白天：菜园灭虫灯自动关闭","info"));for(const U of this.garden.plots){let P=-(.55+i.lux/68e3*1.2+Math.max(0,i.temp-24)*.06);this.weather==="rain"&&(P+=8),g.sprinklersOn&&(P+=5.5),U.moisture=Le(U.moisture+P*n,5,100)}for(this.weedAcc+=n*.35;this.weedAcc>=1;)this.weedAcc-=1,this._addWeed(this.garden.plots[Math.floor(Math.random()*this.garden.plots.length)]);const x=this.garden.plots.reduce((U,P)=>U+P.weeds.length,0);x>=Qt.weed.alertCount&&!this.warnedWeeds&&(this.warnedWeeds=!0,this.pushEvent(`菜园杂草累计 ${x} 株，达到处理阈值，已派遣园丁除草`,"warn")),x<Qt.weed.alertCount&&(this.warnedWeeds=!1)},_crops(n){const t=this.env,e=this.gh,i=Le(t.lux/6e4,0,1),s=e.lightsOn?Math.max(i,.55):i,r=t.soil>=40?1:.35,o=e.temp>14&&e.temp<36?1:.5,a=Le(s*.45+r*.35+o*.2,.05,1);for(const l of e.rows)l.crop.addHour(n,a);for(const l of this.garden.plots){if(!l.crop||l.crop.ripe)continue;const u=Le(l.moisture/55,.12,1.15),c=Le(i*.5+u*.32+(t.temp>10?.2:.05),.04,1.15);l.crop.addHour(n,c*Math.max(.25,1-l.weeds.length*.1))}},_pickTask(){const n=this.garden.plots,t=this.gh.rows.find(a=>a.crop.ripe),e=n.find(a=>a.ripe),i=n.filter(a=>a.weeds.length).sort((a,l)=>l.weeds.length-a.weeds.length)[0],s=n.filter(a=>a.crop&&!a.crop.ripe&&a.moisture<Qt.plot.dry).sort((a,l)=>a.moisture-l.moisture)[0],r=n.find(a=>a.claimed&&!a.crop);if(this.forceWeed&&(this.forceWeed=!1,i))return{type:"weed",label:`拔除 ${i.id} 号地块杂草`,plot:i.id,weedId:i.weeds[0].id,x:i.x,z:i.z+2.2,work:.25};if(t)return{type:"harvest",label:`采收第 ${t.i} 行成熟${ce[t.type].name}`,row:t.i,x:t.x,z:t.z+2.4,work:.35};if(e)return{type:"plotHarvest",label:`采摘 ${e.id} 号地块${ce[e.crop.type].name}`,plot:e.id,x:e.x,z:e.z+2.2,work:.35};if(i&&(this.warnedWeeds||i.weeds.length>=2))return{type:"weed",label:`拔除 ${i.id} 号地块杂草`,plot:i.id,weedId:i.weeds[0].id,x:i.x,z:i.z+2.2,work:.25};if(s)return{type:"plotWater",label:`浇灌 ${s.id} 号地块`,plot:s.id,x:s.x,z:s.z+2.2,work:.25};if(r&&this.simHoursTotal>2)return{type:"plotPlant",label:`在 ${r.id} 号地块埋种子`,plot:r.id,seed:this._nextSeed(),x:r.x,z:r.z+2.2,work:.35};if(this.simHoursTotal>=this.nextInspectAt){const a=Wd[this.inspectIdx%Wd.length];return this.inspectIdx++,this.nextInspectAt=this.simHoursTotal+nn(5,9),{type:"inspect",label:`巡检${a.name}`,x:a.x,z:a.z+1.6,work:.25}}const o=$d[this.worker.patrolIdx%$d.length];return{type:"patrol",label:"园区环线巡逻",x:o.x,z:o.z,work:.06}},_worker(n){const t=this.worker;if(t.state==="free")return;if(t.state==="work"){t.workT-=n,t.workT<=0&&this._finishTask();return}if(t.state==="walk"){t.arrived&&(t.arrived=!1,t.state="work",t.workT=t.task.work);return}const e=this.gardenQueue.shift();if(e){const s=this.getPlot(e.plot);if(s&&s.claimed){const r={plant:"plotPlant",water:"plotWater",weed:"weed",harvest:"plotHarvest"}[e.action],o={plant:"播种",water:"浇水",weed:"除草",harvest:"采摘"}[e.action];this._startTask({type:r,action:e.action,label:`${o}：${s.id} 号地块`,plot:s.id,weedId:e.action==="weed"&&s.weeds.length?s.weeds[0].id:null,seed:this._nextSeed(),x:s.x,z:s.z+2.2,work:.3});return}}const i=this._pickTask();i&&this._startTask(i)},_finishTask(){const n=this.worker,t=n.task;if(n.state="idle",n.task=null,!!t){if(t.type==="patrol"){n.patrolIdx++;return}if(t.type==="harvest"){const e=this.gh.rows.find(i=>i.i===t.row);if(e){const i=ce[e.type].name,[s,r]=ce[e.type].yieldKg,o=Math.round(nn(s,r));this.stats.todayYield+=o,this.stats.totalYield+=o,e.type=ws[(ws.indexOf(e.type)+1)%ws.length],e.crop.set(e.type,.01),this.pushEvent(`采收完成：第 ${t.row} 行${i} +${o}kg，换茬改种${ce[e.type].name}`,"ok")}}else t.type==="weed"?this.weedPlot(t.plot,t.weedId):t.type==="plotPlant"?this.plantPlot(t.plot,t.seed||this._nextSeed()):t.type==="plotWater"?this.waterPlot(t.plot):t.type==="plotHarvest"?this.harvestPlot(t.plot):t.type==="inspect"&&(Math.random()<.18?this.pushEvent(`巡检发现${t.label.replace("巡检","")}通信不稳，已生成告警工单`,"warn"):this.pushEvent(`${t.label}巡检完成，设备运行正常`,"ok"))}},_meters(n){const t=this.gh;this.stats.power+=n*(4+(t.lightsOn?18:0)+(t.fansOn?6:0)+(t.irrigating?3:0)+(this.garden.sprinklersOn?5:0)+(this.garden.bugsOn?1:0)),this.stats.water+=n*((t.irrigating?3:0)+(this.garden.sprinklersOn?5:0));const e=Math.floor(this.simHoursTotal);e!==this.lastHourBucket&&(this.lastHourBucket=e,this.series.power24.push(Math.round(this.stats.power/Math.max(1,this.time.hour)*1)),this.series.water24.push(Math.round(this.stats.water)),this.series.power24.length>24&&this.series.power24.shift(),this.series.water24.length>24&&this.series.water24.shift())},getSnapshot(){const n=this.gh,t=this.env,e=this.garden.plots,i=e.reduce((r,o)=>r+o.weeds.length,0),s=e.filter(r=>r.claimed);return{clock:this.time.clock,dayStr:this.time.dayStr,hour:this.time.hour,speed:this.time.speed,paused:this.time.paused,weather:this.weather,weatherLabel:{sunny:t.lux>=52e3?"大太阳":"晴",cloudy:"多云",rain:"降雨"}[this.weather],daylight:Math.max(0,Math.sin(Math.PI*Math.max(0,Math.min(1,(this.time.hour-6)/12)))),night:this.time.hour<6||this.time.hour>=18.5,dayPhase:this.time.hour<5.5?"深夜":this.time.hour<8?"清晨":this.time.hour<11?"上午":this.time.hour<14?"正午":this.time.hour<17?"下午":this.time.hour<19?"黄昏":"夜晚",env:{temp:t.temp,humidity:t.humidity,lux:t.lux,co2:t.co2,soil:t.soil},gh:{temp:n.temp,humidity:n.humidity,shadeDeploy:n.shadeDeploy,shadeMode:n.shadeMode,ventOpen:n.ventOpen,ventMode:n.ventMode,ventReason:n.ventReason,lightsOn:n.lightsOn,fansOn:n.fansOn,irrigating:n.irrigating,rows:n.rows.map(r=>({i:r.i,type:r.type,name:ce[r.type].name,icon:ce[r.type].icon,color:ce[r.type].color,stage:r.crop.stageName,stageIdx:r.crop.stage,stageProgress:r.crop.stageProgress,g:r.crop.g,ripe:r.crop.ripe,cycleDays:r.crop.cycleDays,ageDays:r.crop.ageDays,daysLeft:r.crop.daysLeft}))},garden:{sprinklersOn:this.garden.sprinklersOn,bugsOn:this.garden.bugsOn,weeds:i,claimed:s.length,total:e.length,planted:e.filter(r=>r.crop&&!r.crop.ripe).length,empty:s.filter(r=>!r.crop).length,ripeCount:e.filter(r=>r.ripe).length,plots:e.map(r=>({id:r.id,claimed:r.claimed,status:r.status,moisture:Math.round(r.moisture),weeds:r.weeds.length,harvests:r.harvests,type:r.crop?r.crop.type:null,name:r.crop?ce[r.crop.type].name:null,icon:r.crop?ce[r.crop.type].icon:null,color:r.crop?ce[r.crop.type].color:null,stage:r.crop?r.crop.stageName:"空地",g:r.crop?r.crop.g:0,cycleDays:r.crop?r.crop.cycleDays:0,ageDays:r.crop?r.crop.ageDays:0,daysLeft:r.crop?r.crop.daysLeft:0,ripe:r.ripe,action:r.claimed?this.plotAction(r.id):null}))},soilSensor:{...this.soilSensor},devices:{sensors:{run:117+(n.lightsOn?1:0),idle:1,warn:n.irrigating?2:1,off:2},controls:{run:70+(n.fansOn?2:0),idle:2,warn:1,off:1}},stats:{...this.stats,todayYield:Math.round(this.stats.todayYield)},series:{power24:[...this.series.power24],water24:[...this.series.water24],yield7:[...this.series.yield7]},events:this.events.slice(0,40),worker:{state:this.worker.state,task:this.worker.task?this.worker.task.label:null},manual:{...this.manual},rules:Qt,stages:xm}}};Me.init();const J=Xa({snap:Me.getSnapshot(),view:"overview",tour:!1,video:!1,surCam:"01",patrol:!1,nearId:null,nearPlot:null,focusPlot:null,panelsHidden:!1,speeds:ym,speedLabels:Mm});let Qe=null;function ww(n){Qe=n}function Sm(n){J.patrol&&ss(),J.view=n,Qe&&Qe.setView(n)}function za(){J.patrol&&ss(),J.tour=!J.tour,Qe&&Qe.setTour(J.tour)}function ss(){J.patrol=!J.patrol,Qe&&Qe.setPatrolMode(J.patrol),J.patrol||(J.nearId=null,J.modal=null,J.nearPlot=null,J.focusPlot=null)}function bw(n){J.nearId=n,n||(J.modal=null)}function wm(n){J.modal=n}function bs(){J.modal=null}function Xd(n){J.nearPlot=n,n&&(J.nearId=null,J.modal=null)}function To(n,t){return Me.interactPlot(n,t)}function bm(n,t=.2){return Me.advancePlot(n,t)}function Ew(n,t){Me.dispatchGardenTask(n,t)}function Tw(n){J.focusPlot=n,Qe&&Qe.walkToPlot(n)}function Yd(){J.focusPlot=10,Qe&&Qe.teleportToGarden()}function qd(){J.video=!J.video}function Di(){J.panelsHidden=!J.panelsHidden}function Aw(n){J.surCam=n,Qe&&Qe.setSurCam(n)}function Cw(n){Qe&&Qe.setSurveillance(n,J.surCam)}function Rw(){Qe&&Qe.stopSurveillance()}function jd(){Qe&&Qe.setView(J.view)}function zu(n){Me.setSpeed(n)}function rs(){Me.togglePause()}function hr(){Me.ackAlerts()}function Kd(){Me.dispatchWeeding()}function Zd(n,t){Me.setCropProgress(n,t)}function Pw(){Me.ripenAllCrops()}function Em(n,t){const e=Me.manual[n];e===null?Me.setManual(n,!t):e===!0?Me.setManual(n,!1):Me.setManual(n,null)}let Tm=null;function Lw(){Tm=setInterval(()=>{J.snap=Me.getSnapshot()},200)}function Dw(){clearInterval(Tm)}const Jd={type:"change"},Hu={type:"start"},Am={type:"end"},ha=new Lu,Qd=new qi,Iw=Math.cos(70*Po.DEG2RAD),je=new V,yn=2*Math.PI,Ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},tc=1e-6;class Uw extends Ox{constructor(t,e=null){super(t,e),this.state=Ce.NONE,this.enabled=!0,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:fr.ROTATE,MIDDLE:fr.DOLLY,RIGHT:fr.PAN},this.touches={ONE:lr.ROTATE,TWO:lr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new Ns,this._lastTargetPosition=new V,this._quat=new Ns().setFromUnitVectors(t.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vd,this._sphericalDelta=new vd,this._scale=1,this._panOffset=new V,this._rotateStart=new Pt,this._rotateEnd=new Pt,this._rotateDelta=new Pt,this._panStart=new Pt,this._panEnd=new Pt,this._panDelta=new Pt,this._dollyStart=new Pt,this._dollyEnd=new Pt,this._dollyDelta=new Pt,this._dollyDirection=new V,this._mouse=new Pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ow.bind(this),this._onPointerDown=Nw.bind(this),this._onPointerUp=Fw.bind(this),this._onContextMenu=Ww.bind(this),this._onMouseWheel=zw.bind(this),this._onKeyDown=Hw.bind(this),this._onTouchStart=Vw.bind(this),this._onTouchMove=Gw.bind(this),this._onMouseDown=kw.bind(this),this._onMouseMove=Bw.bind(this),this._interceptControlDown=$w.bind(this),this._interceptControlUp=Xw.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Jd),this.update(),this.state=Ce.NONE}update(t=null){const e=this.object.position;je.copy(e).sub(this.target),je.applyQuaternion(this._quat),this._spherical.setFromVector3(je),this.autoRotate&&this.state===Ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=yn:i>Math.PI&&(i-=yn),s<-Math.PI?s+=yn:s>Math.PI&&(s-=yn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(je.setFromSpherical(this._spherical),je.applyQuaternion(this._quatInverse),e.copy(this.target).add(je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=je.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new V(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const u=new V(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(a),this.object.updateMatrixWorld(),o=je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ha.origin.copy(this.object.position),ha.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ha.direction))<Iw?this.object.lookAt(this.target):(Qd.setFromNormalAndCoplanarPoint(this.object.up,this.target),ha.intersectPlane(Qd,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>tc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>tc||this._lastTargetPosition.distanceToSquared(this.target)>tc?(this.dispatchEvent(Jd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?yn/60*this.autoRotateSpeed*t:yn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){je.setFromMatrixColumn(e,0),je.multiplyScalar(-t),this._panOffset.add(je)}_panUp(t,e){this.screenSpacePanning===!0?je.setFromMatrixColumn(e,1):(je.setFromMatrixColumn(e,0),je.crossVectors(this.object.up,je)),je.multiplyScalar(t),this._panOffset.add(je)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;je.copy(s).sub(this.target);let r=je.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(yn*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-yn*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(yn*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-yn*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Nw(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Ow(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Fw(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Am),this.state=Ce.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function kw(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case fr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ce.DOLLY;break;case fr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ce.ROTATE}break;case fr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ce.PAN}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(Hu)}function Bw(n){switch(this.state){case Ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function zw(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ce.NONE||(n.preventDefault(),this.dispatchEvent(Hu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Am))}function Hw(n){this.enabled!==!1&&this._handleKeyDown(n)}function Vw(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case lr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Ce.TOUCH_ROTATE;break;case lr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Ce.TOUCH_PAN;break;default:this.state=Ce.NONE}break;case 2:switch(this.touches.TWO){case lr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ce.TOUCH_DOLLY_PAN;break;case lr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ce.TOUCH_DOLLY_ROTATE;break;default:this.state=Ce.NONE}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(Hu)}function Gw(n){switch(this._trackPointer(n),this.state){case Ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ce.NONE}}function Ww(n){this.enabled!==!1&&n.preventDefault()}function $w(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Xw(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Cs extends Xe{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new Pt(.5,.5),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this}}const sr=new V,tf=new Se,ef=new Se,nf=new V,sf=new V;class Yw{constructor(t={}){const e=this;let i,s,r,o;const a={objects:new WeakMap},l=t.element!==void 0?t.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.getSize=function(){return{width:i,height:s}},this.render=function(m,_){m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),tf.copy(_.matrixWorldInverse),ef.multiplyMatrices(_.projectionMatrix,tf),c(m,m,_),f(m)},this.setSize=function(m,_){i=m,s=_,r=i/2,o=s/2,l.style.width=m+"px",l.style.height=_+"px"};function u(m){m.isCSS2DObject&&(m.element.style.display="none");for(let _=0,g=m.children.length;_<g;_++)u(m.children[_])}function c(m,_,g){if(m.visible===!1){u(m);return}if(m.isCSS2DObject){sr.setFromMatrixPosition(m.matrixWorld),sr.applyMatrix4(ef);const p=sr.z>=-1&&sr.z<=1&&m.layers.test(g.layers)===!0,T=m.element;T.style.display=p===!0?"":"none",p===!0&&(m.onBeforeRender(e,_,g),T.style.transform="translate("+-100*m.center.x+"%,"+-100*m.center.y+"%)translate("+(sr.x*r+r)+"px,"+(-sr.y*o+o)+"px)",T.parentNode!==l&&l.appendChild(T),m.onAfterRender(e,_,g));const b={distanceToCameraSquared:h(g,m)};a.objects.set(m,b)}for(let p=0,T=m.children.length;p<T;p++)c(m.children[p],_,g)}function h(m,_){return nf.setFromMatrixPosition(m.matrixWorld),sf.setFromMatrixPosition(_.matrixWorld),nf.distanceToSquared(sf)}function d(m){const _=[];return m.traverseVisible(function(g){g.isCSS2DObject&&_.push(g)}),_}function f(m){const _=d(m).sort(function(p,T){if(p.renderOrder!==T.renderOrder)return T.renderOrder-p.renderOrder;const b=a.objects.get(p).distanceToCameraSquared,x=a.objects.get(T).distanceToCameraSquared;return b-x}),g=_.length;for(let p=0,T=_.length;p<T;p++)_[p].element.style.zIndex=g-p}}}class qw{constructor(t){this.container=t,this.scene=new Xv,this.camera=new Mn(55,t.clientWidth/t.clientHeight,.1,1200),this.camera.position.set(78,58,92),this.renderer=new vm({antialias:!0}),this.renderer.setSize(t.clientWidth,t.clientHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Dp,this.renderer.toneMapping=Su,this.renderer.toneMappingExposure=1.05,t.appendChild(this.renderer.domElement),this.labelRenderer=new Yw,this.labelRenderer.setSize(t.clientWidth,t.clientHeight),Object.assign(this.labelRenderer.domElement.style,{position:"absolute",top:"0",left:"0",pointerEvents:"none"}),t.appendChild(this.labelRenderer.domElement),this.controls=new Uw(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.maxPolarAngle=Math.PI*.49,this.controls.minDistance=4,this.controls.maxDistance=220,this.controls.target.set(0,2,0),this._fly=null,this.controls.addEventListener("start",()=>{this._fly=null}),window.addEventListener("resize",()=>this._resize())}_resize(){const t=this.container.clientWidth,e=this.container.clientHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.labelRenderer.setSize(t,e)}flyTo(t,e,i=1.6,s=null){this._fly={t:0,duration:i,onDone:s,fromPos:this.camera.position.clone(),toPos:new V(...t),fromTarget:this.controls.target.clone(),toTarget:new V(...e)}}update(t){if(this._fly){const e=this._fly;e.t=Math.min(1,e.t+t/e.duration);const i=e.t<.5?2*e.t*e.t:1-(-2*e.t+2)**2/2;this.camera.position.lerpVectors(e.fromPos,e.toPos,i),this.controls.target.lerpVectors(e.fromTarget,e.toTarget,i),e.t>=1&&(this._fly=null,e.onDone&&e.onDone())}this.controls.enabled&&this.controls.update()}render(){this.renderer.render(this.scene,this.camera),this.labelRenderer.render(this.scene,this.camera)}}const Wr=(n,t,e)=>Math.max(t,Math.min(e,n));function Ai(n,t,e,i){return{x0:n-.3,x1:t+.3,z0:e-.3,z1:i+.3}}const jw=[Ai(-40.4,-9.6,-8.4,-8.4),Ai(-40.4,-26.4,8.4,8.4),Ai(-23.6,-9.6,8.4,8.4),Ai(-40.4,-40.4,-8.4,8.4),Ai(-9.6,-9.6,-8.4,8.4),Ai(-38,-12,-32,-32),Ai(-38,-12,-20,-20),Ai(-38,-38,-32,-20),Ai(-12,-12,-32,-20)];class Kw{constructor({mgr:t,workerMesh:e,workerPos:i,dom:s,onInteract:r,onEscape:o,onManualMove:a}){this.mgr=t,this.workerMesh=e,this.pos=i,this.onInteract=r,this.onEscape=o,this.onManualMove=a,this._dom=s,this.active=!1,this.blocked=!1,this.moving=!1,this.yaw=0,this.pitch=.42,this.dist=6.5,this.keys=new Set,this._dragging=!1,this._camInit=!1,this.autoTarget=null,this._down=l=>{this.active&&(l.isComposing||(this.keys.add(l.code),["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(l.code)&&(this.autoTarget=null,this.onManualMove&&this.onManualMove()),l.code==="KeyE"&&!this.blocked&&this.onInteract(),l.code==="Escape"&&this.onEscape(),l.code.startsWith("Arrow")&&l.preventDefault()))},this._up=l=>this.keys.delete(l.code),this._blur=()=>this.keys.clear(),this._mdown=l=>{this.active&&l.button===0&&(this._dragging=!0)},this._mup=()=>{this._dragging=!1},this._mmove=l=>{!this.active||!this._dragging||(this.yaw-=l.movementX*.005,this.pitch=Wr(this.pitch+l.movementY*.004,.15,.9))},window.addEventListener("keydown",this._down),window.addEventListener("keyup",this._up),window.addEventListener("blur",this._blur),s.addEventListener("mousedown",this._mdown),window.addEventListener("mouseup",this._mup),window.addEventListener("mousemove",this._mmove)}begin(){const t=this.pos.x-this.mgr.camera.position.x,e=this.pos.z-this.mgr.camera.position.z;this.yaw=Math.atan2(t,e),this._camInit=!1,this.autoTarget=null,this.active=!0}warp(t,e){this.pos.x=t,this.pos.z=e,this.autoTarget=null,this._camInit=!1}walkTo(t,e){this.autoTarget={x:t,z:e}}update(t){if(!this.active)return;const e=this.mgr.camera,i=this.mgr.controls.target;let s=0,r=0;this.blocked||((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(r+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(r-=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(s+=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(s-=1));const o=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"),a=(s!==0||r!==0)&&!this.blocked;let l=o?6.2:2.4,u=0,c=0;if(this.moving=a,a){const x=Math.sin(this.yaw),U=Math.cos(this.yaw),P=Math.cos(this.yaw),I=-Math.sin(this.yaw),L=Math.hypot(s,r);u=(x*r+P*s)/L,c=(U*r+I*s)/L}else if(this.autoTarget&&!this.blocked){const x=this.autoTarget.x-this.pos.x,U=this.autoTarget.z-this.pos.z,P=Math.hypot(x,U);P<.3?this.autoTarget=null:(u=x/P,c=U/P,l=3.4,this.moving=!0)}this.moving&&(this.pos.x=Wr(this.pos.x+u*l*t,-150,150),this.pos.z=Wr(this.pos.z+c*l*t,-150,150),this._collide(.5),this.workerMesh.rotation.y=Math.atan2(u,c));const h=Math.cos(this.pitch),d=Math.sin(this.pitch),f=Math.sin(this.yaw)*h,m=Math.cos(this.yaw)*h,_=d,g=this.pos.x,p=1.45,T=this.pos.z,b=[g-f*this.dist,Math.max(.8,p+_*this.dist),T-m*this.dist];if(!this._camInit)e.position.set(...b),i.set(g,p,T),this._camInit=!0;else{const x=1-Math.exp(-t*10);e.position.x+=(b[0]-e.position.x)*x,e.position.y+=(b[1]-e.position.y)*x,e.position.z+=(b[2]-e.position.z)*x,i.x+=(g-i.x)*x,i.y+=(p-i.y)*x,i.z+=(T-i.z)*x}e.lookAt(g,p,T)}_collide(t){const e=this.pos;for(const i of jw){const s=Wr(e.x,i.x0,i.x1),r=Wr(e.z,i.z0,i.z1),o=e.x-s,a=e.z-r,l=o*o+a*a;if(l<t*t)if(l>1e-6){const u=Math.sqrt(l);e.x=s+o/u*t,e.z=r+a/u*t}else{const u=e.x-i.x0,c=i.x1-e.x,h=e.z-i.z0,d=i.z1-e.z,f=Math.min(u,c,h,d);f===u?e.x=i.x0-t:f===c?e.x=i.x1+t:f===h?e.z=i.z0-t:e.z=i.z1+t}}}destroy(){window.removeEventListener("keydown",this._down),window.removeEventListener("keyup",this._up),window.removeEventListener("blur",this._blur),window.removeEventListener("mouseup",this._mup),window.removeEventListener("mousemove",this._mmove),this._dom.removeEventListener("mousedown",this._mdown)}}function Zw(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new qe;let u=0;for(let c=0;c<n.length;++c){const h=n[c];let d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,f,c),u+=f}}if(e){let c=0;const h=[];for(let d=0;d<n.length;++d){const f=n[d].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+c);c+=n[d].attributes.position.count}l.setIndex(h)}for(const c in r){const h=rf(r[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(const c in o){const h=o[c][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<h;++d){const f=[];for(let _=0;_<o[c].length;++_)f.push(o[c][_][d]);const m=rf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}return l}function rf(n){let t,e,i,s=-1,r=0;for(let u=0;u<n.length;++u){const c=n[u];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}const o=new t(r),a=new Dn(o,e,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const h=l/e;for(let d=0,f=c.count;d<f;d++)for(let m=0;m<e;m++){const _=c.getComponent(d,m);a.setComponent(d+h,m,_)}}else o.set(c.array,l);l+=c.count*e}return s!==void 0&&(a.gpuType=s),a}const jr=n=>Math.max(0,Math.min(1,n)),of=(n,t,e)=>{const i=jr((e-n)/(t-n));return i*i*(3-2*i)},En=(n,t)=>n+Math.random()*(t-n);class Jw{constructor(t){this.scene=t;const e=new Re(500,32,16),i=new ki({side:_n,depthWrite:!1,uniforms:{uTop:{value:new Nt("#3f86d6")},uBottom:{value:new Nt("#d3e9f5")},uSunDir:{value:new V(0,1,0)},uSunColor:{value:new Nt("#fff2cc")},uMoonDir:{value:new V(0,-1,0)},uNight:{value:0}},vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        uniform vec3 uTop; uniform vec3 uBottom; uniform vec3 uSunDir; uniform vec3 uSunColor;
        uniform vec3 uMoonDir; uniform float uNight;
        varying vec3 vDir;
        void main() {
          vec3 dir = normalize(vDir);
          float h = clamp(dir.y, 0.0, 1.0);
          vec3 col = mix(uBottom, uTop, pow(h, 0.55));
          float sd = max(dot(dir, normalize(uSunDir)), 0.0);
          col += uSunColor * pow(sd, 64.0) * 1.35 * (1.0 - uNight * 0.92);
          col += uSunColor * pow(sd, 6.0) * 0.22 * (1.0 - uNight * 0.85);
          float md = max(dot(dir, normalize(uMoonDir)), 0.0);
          col += vec3(0.72, 0.82, 1.0) * pow(md, 120.0) * 1.1 * uNight;
          col += vec3(0.32, 0.42, 0.68) * pow(md, 10.0) * 0.12 * uNight;
          gl_FragColor = vec4(col, 1.0);
        }`});this.dome=new _t(e,i),t.add(this.dome),this.sunMeshMat=new Ki({color:16774084,fog:!1,transparent:!0,opacity:1}),this.sunGlowMat=new Ki({color:16765562,fog:!1,transparent:!0,opacity:.16,depthWrite:!1,blending:Ia}),this.sunGroup=new ue,this.sunGroup.add(new _t(new Re(15,16,12),this.sunGlowMat)),this.sunGroup.add(new _t(new Re(6.5,16,12),this.sunMeshMat)),t.add(this.sunGroup),this.moonGlowMat=new Ki({color:10336488,fog:!1,transparent:!0,opacity:.12,depthWrite:!1,blending:Ia}),this.moonGroup=new ue,this.moonGroup.add(new _t(new Re(16,16,12),this.moonGlowMat)),this.moonGroup.add(new _t(new Re(7.5,16,12),new Ki({color:15134463,fog:!1}))),t.add(this.moonGroup),this.sun=new _d(16777215,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);const s=this.sun.shadow.camera;s.left=-90,s.right=90,s.top=90,s.bottom=-90,s.near=10,s.far=300,this.sun.shadow.bias=-6e-4,t.add(this.sun),t.add(this.sun.target),this.moon=new _d(9417945,0),this.moon.position.set(-60,80,-40),t.add(this.moon),this.hemi=new Lx(12573162,3824186,.6),t.add(this.hemi),this.ambient=new Ux(16777215,.18),t.add(this.ambient);const r=new qe,o=[];for(let u=0;u<420;u++){const c=Math.random()*Math.PI*2,h=400,d=50+Math.random()*340;o.push(Math.cos(c)*h*(.4+Math.random()*.6),d,Math.sin(c)*h*(.4+Math.random()*.6))}r.setAttribute("position",new ve(o,3)),this.stars=new Fa(r,new Mo({color:16777215,size:1.4,transparent:!0,opacity:0,sizeAttenuation:!0,fog:!1})),t.add(this.stars);const a=new qe,l=[];for(let u=0;u<1400;u++)l.push(En(-140,140),En(0,60),En(-140,140));a.setAttribute("position",new ve(l,3)),this.rain=new Fa(a,new Mo({color:10470621,size:.35,transparent:!0,opacity:0,fog:!1})),t.add(this.rain),t.fog=new Du(13624302,.0032),this.cloudMat=new Dt({color:16054266,roughness:1,transparent:!0,opacity:.72,flatShading:!0,fog:!1}),this.clouds=[];for(let u=0;u<9;u++){const c=[],h=3+u%3;for(let _=0;_<h;_++){const g=new Eo(En(6,10),1);g.scale(1,En(.38,.6),En(.7,1)),g.translate(En(-14,14),En(-2,3),En(-7,7)),c.push(g)}const d=new _t(Zw(c),this.cloudMat);c.forEach(_=>_.dispose());const f=u/9*Math.PI*2+En(0,.5),m=En(140,250);d.position.set(Math.cos(f)*m,En(58,95),Math.sin(f)*m),d.userData.vx=En(.8,2.4),t.add(d),this.clouds.push(d)}this._cClear=new Nt(16054266),this._cOver=new Nt(9148065),this._cNightCloud=new Nt(2898510),this._hemiSun=new Nt(12573162),this._hemiGray=new Nt(8950428),this._hemiNight=new Nt(3360619),this._hemiGroundDay=new Nt(3824186),this._hemiGroundNight=new Nt(1054752),this._cDayTop=new Nt("#3f86d6"),this._cDayBot=new Nt("#d3e9f5"),this._cDuskTop=new Nt("#3a3f72"),this._cDuskBot=new Nt("#f0904f"),this._cNightTop=new Nt("#050a18"),this._cNightBot=new Nt("#0d1b32"),this._cOverTop=new Nt("#5b6672"),this._cOverBot=new Nt("#aeb8bf"),this._top=new Nt,this._bot=new Nt}update(t,e){const i=(t-6)/12*Math.PI,s=Math.sin(i),r=of(-.12,.22,s),o=1-r,a=1-of(-.32,.02,s),l=-.6+(t-6)/12*1.2,u=new V(Math.cos(l*Math.PI)*.72,Math.max(s,-.18),Math.sin(l*Math.PI)*.72).normalize(),c=new V(-Math.cos(l*Math.PI)*.72,Math.max(-s,.12),-Math.sin(l*Math.PI)*.72).normalize(),h=e==="rain"?.22:e==="cloudy"?.55:1,d=e==="sunny"?jr((s-.55)/.35):0,f=jr(1-s/.42),m=jr(1-Math.abs(s)/.34)*(e==="rain"?.25:e==="cloudy"?.55:1);this.sunGroup.position.copy(u).multiplyScalar(440),this.sunGroup.visible=s>-.16,this.sunMeshMat.color.setRGB(1,.93-f*.22,.74-f*.42),this.sunMeshMat.opacity=jr((s+.16)/.2),this.sunGlowMat.opacity=.14+d*.12,this.moonGroup.position.copy(c).multiplyScalar(420),this.moonGroup.visible=a>.08,this.moonGlowMat.opacity=a*.16,this.sun.position.copy(u).multiplyScalar(140),this.sun.target.position.set(0,0,0),this.sun.intensity=r*(2.7+d*1.15)*h,this.sun.color.setRGB(1,1-f*.34,1-f*.62),this.moon.position.copy(c).multiplyScalar(130),this.moon.intensity=o*(e==="rain"?.3:.58),this.hemi.intensity=.08+r*(.58+d*.14)*h,this.hemi.color.copy(this._hemiSun).lerp(this._hemiGray,e==="sunny"?0:.7).lerp(this._hemiNight,o*.85),this.hemi.groundColor.copy(this._hemiGroundDay).lerp(this._hemiGroundNight,o),this.ambient.intensity=.07+r*.12;const _=e==="rain"?.9:e==="cloudy"?.62:0,g=this._top.copy(this._cDayTop).lerp(this._cOverTop,_),p=this._bot.copy(this._cDayBot).lerp(this._cOverBot,_);g.lerp(this._cDuskTop,m*.8),p.lerp(this._cDuskBot,m*.9),g.lerp(this._cNightTop,a),p.lerp(this._cNightBot,a);const T=this.dome.material.uniforms;return T.uTop.value.copy(g),T.uBottom.value.copy(p),T.uSunDir.value.copy(u),T.uSunColor.value.setRGB(1,.86-f*.28,.58-f*.3).multiplyScalar(1+d*.55),T.uMoonDir.value.copy(c),T.uNight.value=a,this.stars.material.opacity=Math.pow(a,1.6)*.95,this.rain.material.opacity=e==="rain"?.6:0,this.scene.fog.density=e==="rain"?.0075:e==="cloudy"?.0045:.0032,this.cloudMat.color.copy(this._cClear).lerp(this._cOver,_).lerp(this._cNightCloud,a*.8),this.cloudMat.opacity=_>0?.92:.68,this.scene.fog.color.copy(p),{daylight:r,night:o,el:s}}updateRain(t){for(const i of this.clouds)i.position.x+=i.userData.vx*t,i.position.x>290&&(i.position.x=-290);if(this.rain.material.opacity<=0)return;const e=this.rain.geometry.attributes.position;for(let i=0;i<e.count;i++){let s=e.getY(i)-t*28;s<0&&(s=60),e.setY(i,s)}e.needsUpdate=!0}}const de=(n,t)=>n+Math.random()*(t-n),Qw=[[-41,-9,-9,9],[-39,-11,-33,-19],[-85,95,25,39],[-7,3,-53,41],[-8,64,4,12]];function ec(n,t,e=.8){return(n-66)**2+(t-46)**2<(13.5+e)**2?!0:Qw.some(([i,s,r,o])=>n>i-e&&n<s+e&&t>r-e&&t<o+e)}function tb(n){const t=[],e=new Xe,i=new Nt,s=new $e(320,320,64,64),r=s.attributes.position,o=new Float32Array(r.count*3),a=new Nt(4354106),l=new Nt(6132050),u=new Nt;for(let ot=0;ot<r.count;ot++){const nt=r.getX(ot),vt=r.getY(ot),xt=(Math.sin(nt*.07)*Math.cos(vt*.055)+Math.sin(nt*.021+vt*.033))*.25+.5;u.copy(a).lerp(l,Math.max(0,Math.min(1,xt+de(-.12,.12)))),o[ot*3]=u.r,o[ot*3+1]=u.g,o[ot*3+2]=u.b}s.setAttribute("color",new Dn(o,3));const c=new _t(s,new Dt({vertexColors:!0,roughness:1}));c.rotation.x=-Math.PI/2,c.receiveShadow=!0,n.add(c);const h=new Dt({color:4155978,roughness:1});for(let ot=0;ot<7;ot++){const nt=30+Math.random()*40,vt=new _t(new Re(nt,12,8,0,Math.PI*2,0,Math.PI/2),h),xt=ot/7*Math.PI*2+.4;vt.position.set(Math.cos(xt)*170,-2,Math.sin(xt)*170),vt.scale.y=.35,n.add(vt)}const d=new Dt({color:4804440,roughness:.9}),f=new _t(new $e(170,9),d);f.rotation.x=-Math.PI/2,f.position.set(5,.03,32),f.receiveShadow=!0,n.add(f);const m=new _t(new $e(7,90),d);m.rotation.x=-Math.PI/2,m.position.set(-2,.03,-6),m.receiveShadow=!0,n.add(m);const _=new Dt({color:5923176,roughness:1});for(const ot of[26.9,37.1]){const nt=new _t(new $e(172,.9),_);nt.rotation.x=-Math.PI/2,nt.position.set(5,.026,ot),n.add(nt)}for(const ot of[-5.9,1.9]){const nt=new _t(new $e(.8,92),_);nt.rotation.x=-Math.PI/2,nt.position.set(ot,.026,-6),n.add(nt)}const g=new Ki({color:14212579});for(let ot=-78;ot<86;ot+=8){const nt=new _t(new $e(3.2,.25),g);nt.rotation.x=-Math.PI/2,nt.position.set(ot,.05,32),n.add(nt)}const p=new _t(new ka(13,40),new Dt({color:3043214,roughness:.12,metalness:.55}));p.rotation.x=-Math.PI/2,p.position.set(66,.06,46),n.add(p);const T=new _t(new ku(12.6,14.2,40),new Dt({color:9080726,roughness:1}));T.rotation.x=-Math.PI/2,T.position.set(66,.04,46),n.add(T);const b=new Dt({color:1911348,roughness:.06,metalness:.5,transparent:!0,opacity:.85}),x=new ue;for(const[ot,nt,vt]of[[-30,24.4,2.1],[-58,41,1.6],[16,39.4,2.4],[46,24.2,1.8],[62,-8,2.2],[8,-22,1.7],[-44,13,2],[-4,-42,1.6]]){const xt=new _t(new ka(vt,18),b);xt.rotation.x=-Math.PI/2,xt.position.set(ot,.02,nt),x.add(xt)}x.visible=!1,n.add(x);const U=[[-46,14],[-46,22],[-30,16],[-14,20],[6,12],[30,36],[38,34],[52,30],[60,20],[72,12],[-60,-10],[-55,5],[10,-18],[18,-30],[36,-38],[70,-30],[-40,-40],[0,-30],[8,26],[-20,26],[44,20],[80,34],[-70,25],[-52,-30],[-58,-42],[-28,-50],[-80,14],[0,44],[20,45],[42,47],[52,58],[68,-48],[78,-8],[-72,4],[86,22]],P=U.length,I=new Ee(.22,.32,2.2,6);I.translate(0,1.1,0);const L=new Vr(I,new Dt({color:7031342,roughness:1}),P);L.castShadow=!0;const y=new Eo(1,0),S=new Vr(y,new Dt({color:16777215,roughness:1,flatShading:!0}),P*3);S.castShadow=!0;const O=[.31,.34,.29];for(let ot=0;ot<P;ot++){const[nt,vt]=U[ot],xt=de(.8,1.5);e.position.set(nt,0,vt),e.rotation.set(0,de(0,Math.PI),0),e.scale.setScalar(xt),e.updateMatrix(),L.setMatrixAt(ot,e.matrix);for(let Mt=0;Mt<3;Mt++)e.position.set(nt+de(-.6,.6)*xt,(2.4+Mt*.9)*xt,vt+de(-.6,.6)*xt),e.rotation.set(de(-.2,.2),de(0,Math.PI),de(-.2,.2)),e.scale.setScalar((1.5-Mt*.35)*xt),e.updateMatrix(),S.setMatrixAt(ot*3+Mt,e.matrix),i.setHSL(O[Mt]+de(-.02,.02),de(.35,.5),de(.24,.36)),S.setColorAt(ot*3+Mt,i)}L.instanceMatrix.needsUpdate=!0,S.instanceMatrix.needsUpdate=!0,n.add(L,S);const G=new Vr(new Eo(.5,0),new Dt({color:16777215,roughness:1,flatShading:!0}),80);G.castShadow=!0;let K=0,rt=0;for(;K<80&&rt++<4e3;){const ot=de(-96,104),nt=de(-58,56);ec(ot,nt,.4)||(e.position.set(ot,de(.2,.35),nt),e.rotation.set(0,de(0,Math.PI),0),e.scale.set(de(.7,1.7),de(.5,1.1),de(.7,1.7)),e.updateMatrix(),G.setMatrixAt(K,e.matrix),i.setHSL(de(.28,.36),de(.35,.52),de(.16,.26)),G.setColorAt(K,i),K++)}G.count=K,n.add(G);const ft=new $e(.15,.62);ft.translate(0,.31,0);const st=new Vr(ft,new Dt({color:16777215,roughness:1,side:An}),3e3);let j=0;for(rt=0;j<3e3&&rt++<6e4;){const ot=de(-100,108),nt=de(-64,60);ec(ot,nt)||(e.position.set(ot,0,nt),e.rotation.set(de(-.1,.1),de(0,Math.PI),0),e.scale.setScalar(de(.6,1.35)),e.updateMatrix(),st.setMatrixAt(j,e.matrix),i.setHSL(de(.25,.33),de(.42,.6),de(.22,.38)),st.setColorAt(j,i),j++)}st.count=j,n.add(st);const W=[15913788,15234155,13208537,15791352,15902298],ut=new Vr(new Re(.075,6,5),new Dt({color:16777215,roughness:.7}),220);let yt=0;for(rt=0;yt<220&&rt++<2e4;){const ot=de(-96,104),nt=de(-58,56);ec(ot,nt)||(e.position.set(ot,de(.12,.4),nt),e.rotation.set(0,0,0),e.scale.setScalar(de(.8,1.6)),e.updateMatrix(),ut.setMatrixAt(yt,e.matrix),ut.setColorAt(yt,i.setHex(W[yt%W.length])),yt++)}ut.count=yt,n.add(ut);const bt=new ue,It=new Dt({color:15265007,roughness:.8}),jt=new Dt({color:2764598,roughness:.6,metalness:.4});for(const ot of[-7,7]){const nt=new _t(new le(1.4,5.4,1.4),It);nt.position.set(ot,2.7,0),nt.castShadow=!0,bt.add(nt);const vt=new _t(new le(1.8,.4,1.8),It);vt.position.set(ot,5.6,0),bt.add(vt);for(let xt=0;xt<2;xt++){const Mt=new _t(new le(.12,.3,6.4),jt);Mt.position.set(ot*.35,1+xt*2.4,0),bt.add(Mt)}}for(const ot of[-1,1]){const nt=new _t(new le(16,3.2,.7),It);nt.position.set(ot*15.5,1.6,0),nt.castShadow=!0,bt.add(nt)}bt.position.set(-2,0,36.6),n.add(bt);const mt=new Dt({color:3159613,roughness:.6}),tt=new Dt({color:1366,emissive:16771504,emissiveIntensity:0});for(const[ot,nt]of[[-40,28],[-16,28],[12,28],[40,28],[64,28],[-2,12],[-2,-8],[-2,-26]]){const vt=new ue,xt=new _t(new Ee(.12,.16,4.6,6),mt);xt.position.y=2.3,vt.add(xt);const Mt=new _t(new Re(.3,10,8),tt.clone());Mt.position.y=4.7,vt.add(Mt),vt.position.set(ot,0,nt),n.add(vt),t.push(Mt)}return{lamps:t,ground:c,roadMat:d,puddles:x,lampNight:!0}}function eb(n){const t=new Dt({color:14673384,roughness:.5}),e=new Dt({color:2830648,roughness:.55}),i=new Dt({color:1915487,roughness:.3,metalness:.6}),s={anemometer:null,camDome:null},r=new ue,o=new _t(new Ee(.1,.12,3.2,8),t);o.position.y=1.6,o.castShadow=!0,r.add(o);const a=new _t(new le(.55,.8,.4),t);a.position.y=1.5,a.castShadow=!0,r.add(a);const l=new _t(new le(.9,.05,.6),i);l.position.set(.5,2.4,0),l.rotation.z=-.5,r.add(l);const u=new ue;for(let T=0;T<4;T++){const b=new _t(new Ee(.28-T*.03,.3-T*.03,.08,12),t);b.position.y=2.85+T*.12,u.add(b)}u.position.x=-.35,r.add(u);const c=new ue;for(let T=0;T<3;T++){const b=new _t(new le(.5,.03,.06),t);b.rotation.y=T/3*Math.PI*2;const x=new _t(new Re(.07,8,6),e);x.position.set(Math.cos(T/3*Math.PI*2)*.25,0,Math.sin(T/3*Math.PI*2)*.25),b.add(x),c.add(b)}c.position.set(0,3.5,0),r.add(c),s.anemometer=c,r.position.set(4,0,20),n.add(r);const h=(T,b)=>{const x=new ue,U=new _t(new Ee(.09,.12,4.4,8),t);U.position.y=2.2,U.castShadow=!0,x.add(U);const P=new _t(new le(.55,.28,.24),t);P.position.set(.25,4.3,0),P.rotation.z=-.35,x.add(P);const I=new _t(new Ee(.1,.1,.08,12),e);I.position.set(.52,4.22,0),I.rotation.z=Math.PI/2-.35,x.add(I);const L=new _t(new Re(.22,12,8,0,Math.PI*2,0,Math.PI/2),t);L.rotation.x=Math.PI,L.position.set(-.15,3.95,0),x.add(L);const y=new _t(new le(.85,.05,.6),i);return y.position.set(0,3.4,-.4),y.rotation.x=-.6,x.add(y),x.position.set(T,0,b),n.add(x),L};s.camDome=h(0,30),h(31,27),h(-9,15);const d=new ue,f=new _t(new le(6,.25,4),t);f.position.y=.12,f.receiveShadow=!0,d.add(f),[3108784,15265007,3108784].forEach((T,b)=>{const x=new _t(new Ee(.8,.8,2.2,16),new Dt({color:T,roughness:.4}));x.position.set(-1.8+b*1.8,1.35,-.6),x.castShadow=!0,d.add(x);const U=new _t(new Ee(.85,.85,.15,16),e);U.position.set(-1.8+b*1.8,2.5,-.6),d.add(U)});const _=new _t(new le(1.4,1.2,1),new Dt({color:3833156,roughness:.5}));_.position.set(0,.85,1.1),_.castShadow=!0,d.add(_);const g=new Dt({color:10134701,roughness:.4,metalness:.5}),p=new _t(new Ee(.07,.07,9,8),g);return p.rotation.z=Math.PI/2,p.position.set(-4.5,.35,1.1),d.add(p),d.position.set(-10,0,10),n.add(d),s}const kn=Po.clamp,Te={glass:new su({color:13625583,transparent:!0,opacity:.2,roughness:.08,metalness:0,side:An,depthWrite:!1}),frame:new Dt({color:13949662,roughness:.35,metalness:.75}),shade:new Dt({color:3752522,roughness:.95}),concrete:new Dt({color:12172996,roughness:.9}),channel:new Dt({color:15659764,roughness:.5}),substrate:new Dt({color:4863270,roughness:1}),stem:new Dt({color:4165434,roughness:.8}),stemCuc:new Dt({color:4954942,roughness:.8}),leaf:new Dt({color:3112243,roughness:.85}),leafCuc:new Dt({color:4561722,roughness:.8}),cot:new Dt({color:10475100,roughness:.85}),lettuceLeafBase:new Dt({color:10409066,roughness:.85}),lettuceHead:new Dt({color:12181626,roughness:.8}),flower:new Dt({color:15913788,roughness:.6,emissive:5587968,emissiveIntensity:.2}),cucumberFlower:new Dt({color:16767035,roughness:.55,emissive:7034112,emissiveIntensity:.25}),cucumberFruit:new Dt({color:2914869,roughness:.55})};function af(n,{cx:t,cz:e,length:i,width:s,wallH:r=3.6,ridgeH:o=6.2,detail:a=!1,label:l=null,rows:u=[]}){const c=new ue;c.position.set(t,0,e),n.add(c);const h=i/2,d=s/2,f=o-r,m=d,_=Math.hypot(f,m),g=Math.atan2(f,m),p=new _t(new le(i+.6,.35,s+.6),Te.concrete);p.position.y=.17,p.receiveShadow=!0,c.add(p);for(const j of[-h,h]){const W=new am;W.moveTo(-d,0),W.lineTo(d,0),W.lineTo(d,r),W.lineTo(0,o),W.lineTo(-d,r),W.closePath();const ut=new _t(new Fu(W,{depth:.12,bevelEnabled:!1}),Te.glass);ut.rotation.y=Math.PI/2,ut.position.set(j,.35,0),c.add(ut);for(const yt of[-d,0,d]){const bt=new _t(new le(.18,r,.18),Te.frame);bt.position.set(j,r/2+.35,yt),bt.castShadow=!0,c.add(bt)}}for(const j of[-d,d]){const W=new _t(new $e(i,r),Te.glass);W.position.set(0,r/2+.35,j),j<0&&(W.rotation.y=Math.PI),c.add(W)}for(const j of[-1,1]){const W=new _t(new $e(i,_),Te.glass);W.position.set(0,(r+o)/2+.38,j*m/2),W.rotation.x=j*(Math.PI/2+g),c.add(W)}for(let j=-h;j<=h+.01;j+=i/8){for(const W of[-d,d]){const ut=new _t(new le(.14,r,.14),Te.frame);ut.position.set(j,r/2+.35,W),ut.castShadow=!0,c.add(ut)}for(const W of[-1,1]){const ut=new _t(new le(.12,.14,_),Te.frame);ut.position.set(j,(r+o)/2+.42,W*m/2),ut.rotation.x=W*g,c.add(ut)}}const T=new _t(new le(i,.16,.16),Te.frame);T.position.set(0,o+.4,0),c.add(T);for(const j of[-1,1]){const W=new _t(new le(i,.1,.1),Te.frame);W.position.set(0,r+f*.55+.38,j*m*.28),W.rotation.x=0,c.add(W)}const b=[],x=new $e(i-1.2,_*.42);x.translate(0,_*.21,0);for(const j of[-1,1]){const W=new ue;W.position.set(0,o+.42,j*.18),W.rotation.x=j*(Math.PI/2+g);const ut=new _t(x,new su({color:12443624,transparent:!0,opacity:.42,roughness:.08,metalness:.1,side:An,depthWrite:!1})),yt=new _t(new le(i-1.2,.09,.09),Te.frame);yt.position.set(0,_*.42,0),ut.add(yt);for(const bt of[-(i-1.2)/2,(i-1.2)/2]){const It=new _t(new le(.09,_*.42,.09),Te.frame);It.position.set(bt,_*.21,0),ut.add(It)}W.add(ut),c.add(W),b.push({hinge:W,panel:ut,sz:j})}const U=[];for(const j of[-1,1]){const W=new $e(i-.4,_);W.translate(0,_/2,0);const ut=new ue;ut.position.set(0,r+.45,j*d),ut.rotation.x=j*(g-Math.PI/2);const yt=new _t(W,Te.shade);yt.scale.y=.001,ut.add(yt),c.add(ut),U.push(yt)}const P=new ue;for(const j of[-1.1,1.1]){const W=new _t(new le(.16,2.6,.16),Te.frame);W.position.set(j,1.3,0),P.add(W)}const I=new _t(new le(2.5,.16,.16),Te.frame);I.position.y=2.6,P.add(I);const L=new _t(new $e(2,2.4),new su({color:10470612,transparent:!0,opacity:.5,roughness:.1,side:An}));L.position.set(0,1.25,0),P.add(L),P.position.set(0,.35,d+.05),c.add(P);const y={group:c,shades:U,vents:b,lightsOn:0,fans:[],lightBars:[],pointLights:[],plants:[],rows:[],dripLines:[],substrateMats:[]};let S=null;if(a){const j={stem:new Ee(.03,.045,1,6),leaf:new Re(.3,8,6),cot:new Re(.09,6,5),flower:new Re(.065,6,5),cucumberFlower:new nl(.085,.13,6),tomato:new Re(.12,8,6),cucumber:new Ee(.055,.08,.6,7),head:new Re(.3,10,8)};S=(B,z)=>{for(const N of B.plants)B.group.remove(N.plant);if(B.mats)for(const N of B.mats)N.dispose();B.plants=[],B.mats=[],B.pop=0;const X=B.type,H=-6,w=1.34,v=10;if(X==="lettuce"){const N=Te.lettuceLeafBase.clone(),k=new Dt({color:13034893,roughness:.8});B.leafMat=N,B.mats.push(N,k);for(let it=0;it<v;it++){const $=new ue;$.position.set(z,.99,H+it*w);const gt=[];for(let Ot=0;Ot<2;Ot++){const dt=new _t(j.cot,Te.cot);dt.scale.set(1.2,.35,.85),$.add(dt),gt.push(dt)}const ht=[];for(let Ot=0;Ot<8;Ot++){const dt=new _t(j.leaf,N),Ct=Ot/8*Math.PI*2;dt.position.set(Math.cos(Ct)*.24,0,Math.sin(Ct)*.24),dt.rotation.y=-Ct,$.add(dt),ht.push({mesh:dt,a:Ct,inner:Ot>=5})}const wt=new _t(j.head,k);wt.visible=!1,$.add(wt),B.group.add($),B.plants.push({plant:$,cot:gt,leaves:ht,head:wt,seed:Math.random()})}}else{const N=X==="cucumber",k=N?Te.cucumberFlower:Te.flower;for(let it=0;it<v;it++){const $=new ue;$.position.set(z,1,H+it*w);const gt=new _t(j.stem,N?Te.stemCuc:Te.stem);$.add(gt);const ht=[];for(let Lt=0;Lt<2;Lt++){const Tt=new _t(j.cot,Te.cot);Tt.scale.set(1.3,.32,.9),$.add(Tt),ht.push(Tt)}const wt=[],Ot=N?6:5;for(let Lt=0;Lt<Ot;Lt++){const Tt=new _t(j.leaf,N?Te.leafCuc:Te.leaf);Tt.rotation.y=(Lt%2?1:-1)*.55,$.add(Tt),wt.push({mesh:Tt,side:Lt%2?1:-1,at:.2+Lt*(N?.055:.075)})}const dt=[];for(let Lt=0;Lt<3;Lt++){const Tt=new _t(N?j.cucumberFlower:j.flower,k);Tt.visible=!1,N&&(Tt.rotation.z=Math.PI),$.add(Tt),dt.push({mesh:Tt,at:.6+Lt*.03})}const Ct=[],Wt=[];for(let Lt=0;Lt<4;Lt++){const Tt=N?Te.cucumberFruit:new Dt({color:5217850,roughness:.42}),ne=new _t(N?j.cucumber:j.tomato,Tt);ne.visible=!1,$.add(ne),Ct.push({mesh:ne,mat:N?null:Tt,seed:Math.random(),side:Lt%2?1:-1}),N||Wt.push(Tt)}B.mats.push(...Wt),B.group.add($),B.plants.push({plant:$,stem:gt,cot:ht,leaves:wt,flowers:dt,fruits:Ct,seed:Math.random()})}}};for(const B of u){const z=B.x-t,X=new _t(new le(.8,.28,13),Te.channel);X.position.set(z,.78,0),X.castShadow=!0,c.add(X);for(const wt of[-6,6]){const Ot=new _t(new le(.1,.6,.1),Te.frame);Ot.position.set(z,.5,wt),c.add(Ot)}const H=Te.substrate.clone(),w=new _t(new le(.6,.1,12.8),H);w.position.set(z,.95,0),c.add(w),y.substrateMats.push(H);const v=new _t(new Ee(.03,.03,12.8,6),new Dt({color:3116976,roughness:.4}));v.rotation.x=Math.PI/2,v.position.set(z+.5,1.05,0),c.add(v),y.dripLines.push(v);const N=new Dt({color:14540253,emissive:16773328,emissiveIntensity:0}),k=new _t(new le(.16,.08,12.6),N);k.position.set(z,3.15,0),c.add(k),y.lightBars.push(N);const it=new ue;c.add(it);const $={row:B,group:it,rx:z,type:B.type,plants:[],leafMat:null};S($,z);const gt=document.createElement("div");gt.className="row-tag";const ht=new Cs(gt);ht.position.set(z,3.45,6.9),ht.visible=!1,c.add(ht),$.tagEl=gt,$.tagObj=ht,$._tagTx="",$.pop=0,y.plants.push($)}for(const B of[-i/3,0,i/3]){const z=new ue,X=new _t(new Ba(.55,.12,8,20),Te.frame);z.add(X);const H=new _t(new Ee(.12,.12,.2,10),new Dt({color:3159613}));H.rotation.x=Math.PI/2,z.add(H);const w=new ue;for(let v=0;v<5;v++){const N=new _t(new le(.42,.14,.03),new Dt({color:5594984}));N.position.set(Math.cos(v/5*Math.PI*2)*.26,Math.sin(v/5*Math.PI*2)*.26,0),N.rotation.z=v/5*Math.PI*2,N.rotation.x=.5,w.add(N)}z.add(w),z.position.set(B,o-1.1,0),c.add(z),y.fans.push(w)}for(const B of[-i/4,i/4]){const z=new gd(16771520,0,20,1.8);z.position.set(B,3,0),c.add(z),y.pointLights.push(z);const X=new gd(9417945,0,18,2);X.position.set(B,2.6,0),c.add(X),y.secLights=y.secLights||[],y.secLights.push(X)}const W=new _t(new le(.7,1,.25),new Dt({color:14673384,roughness:.5}));W.position.set(h-3,1.6,d-.2),c.add(W);const ut=new _t(new Re(.07,8,6),new Dt({color:3530913,emissive:3530913,emissiveIntensity:1}));ut.position.set(h-3,2.2,d-.08),c.add(ut),y.led=ut;const yt=new ue;yt.position.set(-10.4,0,-4.2),c.add(yt);const bt=new _t(new Ee(.035,.045,1.05,8),new Dt({color:13949662,roughness:.4,metalness:.6}));bt.position.y=.52,yt.add(bt);const It=new _t(new le(.36,.46,.14),new Dt({color:15913788,roughness:.55}));It.position.y=1.28,It.castShadow=!0,yt.add(It);const jt=new Dt({color:532504,emissive:4973492,emissiveIntensity:1.1}),mt=new _t(new $e(.28,.22),jt);mt.position.set(0,1.32,.072),yt.add(mt);const tt=new _t(new Re(.045,8,6),new Dt({color:1127202,emissive:3530913,emissiveIntensity:2}));tt.position.set(0,1.56,.05),yt.add(tt);const ot=new _t(new Ee(.025,.032,1.6,6),new Dt({color:5924208,roughness:.4,metalness:.5}));ot.rotation.z=Math.PI/2,ot.position.set(-.95,.95,0),yt.add(ot);const nt=document.createElement("div");nt.className="sensor-tag";const vt=new Cs(nt);vt.position.set(-10.4,2.15,-4.2),vt.visible=!1,c.add(vt),y.sensorTag=nt,y.sensorTagObj=vt,y.sensorScreen=jt,y.sensorTx=tt.material;const xt=document.createElement("div");xt.className="sensor-tag vent-tag";const Mt=new Cs(xt);Mt.position.set(0,o+1.25,0),Mt.visible=!1,c.add(Mt),y.ventTag=xt,y.ventTagObj=Mt;const A=new _t(new $e(i-1,s-1),new Dt({color:9936279,roughness:.95}));A.rotation.x=-Math.PI/2,A.position.y=.356,A.receiveShadow=!0,c.add(A);const E=new Dt({color:3108784,roughness:.45});for(const[B,z]of[[h-1.5,-d+1.7],[h-1.5,-d+3.2],[h-2.7,-d+2.4]]){const X=new _t(new Ee(.45,.45,1.05,12),E);X.position.set(B,.88,z),X.castShadow=!0,c.add(X);const H=new _t(new Ba(.46,.03,6,14),new Dt({color:3159613,roughness:.6}));H.rotation.x=Math.PI/2,H.position.set(B,1.2,z),c.add(H)}const D=new Dt({color:3833156,roughness:.7}),M=new ue;for(const B of[-.8,.8]){const z=new _t(new le(.1,1.7,.1),D);z.position.set(B,.85,0),M.add(z)}const Y=new _t(new le(1.8,.1,.12),D);Y.position.y=1.65,M.add(Y);for(const[B,z]of[[-.5,.9],[.1,1.1],[.6,.8]]){const X=new _t(new Ee(.03,.03,z,6),new Dt({color:7031342,roughness:.9}));X.position.set(B,1.65-z/2,.02),M.add(X)}const F=new _t(new le(.4,.42,.3),new Dt({color:15902298,roughness:.6}));F.position.set(.2,.21,.35),M.add(F),M.position.set(-h+2.4,.36,d-1),c.add(M)}if(l){const j=document.createElement("div");j.className="scene-label";const W=document.createElement("span");W.className="dot",j.appendChild(W),j.appendChild(document.createTextNode(l));const ut=new Cs(j);ut.position.set(0,o+2.2,0),c.add(ut)}const O=new Nt(5217850),G=new Nt(14826280),K=new Nt,rt=new Nt(10409066),ft=new Nt(5021250),st=(j,W)=>{const ut=Ui[ce[W].stages.length]||Ui[7];let yt=0;for(let jt=ut.length-1;jt>=0;jt--)if(j>=ut[jt]){yt=jt;break}const bt=ut[yt],It=yt+1<ut.length?ut[yt+1]:1;return(yt+kn((j-bt)/(It-bt),0,1))/(ut.length-1)};return y.update=(j,W,ut,yt=0,bt=null)=>{const It=kn(j.ventOpen||0,0,1);for(const tt of y.vents)tt.hinge.rotation.x=tt.sz*(Math.PI/2+g-It*.95),tt.panel.material.opacity=.38+It*.12;for(const tt of y.shades)tt.scale.y=Math.max(.001,j.shadeDeploy);y.lightsOn=Po.lerp(y.lightsOn,j.lightsOn?1:0,Math.min(1,ut*4));for(const tt of y.lightBars)tt.emissiveIntensity=y.lightsOn*1.8;for(const tt of y.pointLights)tt.intensity=y.lightsOn*26;if(y.secLights)for(const tt of y.secLights)tt.intensity=yt*4;const jt=j.fansOn?14:0;for(const tt of y.fans)tt.rotation.z+=ut*jt;for(const tt of y.dripLines)tt.material.emissive.setHex(3116976),tt.material.emissiveIntensity=j.irrigating?.5+Math.sin(performance.now()/180)*.4:0;for(const tt of y.substrateMats)tt.color.lerp(new Nt(W>55?3351578:5915184),Math.min(1,ut*2));if(y.led&&(y.led.material.emissiveIntensity=.6+Math.sin(performance.now()/400)*.4),y.sensorScreen&&(y.sensorScreen.emissiveIntensity=.9+Math.sin(performance.now()/500)*.3),y.sensorTx&&(y.sensorTx.emissiveIntensity=1.4+Math.sin(performance.now()/220)*1),y.sensorTag&&(y.sensorTagObj&&(y.sensorTagObj.visible=!!bt),bt)){const tt=performance.now();if(tt-(y._tagT||0)>400){y._tagT=tt,y.sensorTag.textContent="";const ot=document.createElement("b");ot.textContent="土壤传感器 S-01",y.sensorTag.appendChild(ot);for(const[nt,vt]of[["土温",bt.temp.toFixed(1)+"°C"],["含水",bt.moisture.toFixed(0)+"%"],["EC",bt.ec.toFixed(1)+" mS"],["pH",bt.ph.toFixed(1)]]){const xt=document.createElement("span");xt.appendChild(document.createTextNode(nt+" "));const Mt=document.createElement("i");Mt.textContent=vt,xt.appendChild(Mt),y.sensorTag.appendChild(xt)}}}if(y.ventTag&&(y.ventTagObj&&(y.ventTagObj.visible=!!bt),bt)){const tt=performance.now();if(tt-(y._ventTagT||0)>350){y._ventTagT=tt;const ot=j.ventMode==="open";y.ventTag.classList.toggle("open",ot),y.ventTag.textContent="";const nt=document.createElement("b");nt.textContent=`🪟 天窗${ot?"开启 "+Math.round(It*100)+"%":"关闭"}`,y.ventTag.appendChild(nt);const vt=document.createElement("span");vt.textContent=`棚内 ${j.temp.toFixed(1)}℃ / ${j.humidity.toFixed(0)}% · ${j.ventReason}`,y.ventTag.appendChild(vt)}}const mt=!!bt;for(const tt of y.plants){tt.row.type!==tt.type&&(tt.type=tt.row.type,S(tt,tt.rx));const ot=tt.row.crop,nt=ot.g,vt=st(nt,tt.type);if(mt){const Mt=`${ce[tt.type].icon} ${ce[tt.type].name} · ${ot.stageName} ${Math.round(nt*100)}%`;if(Mt!==tt._tagTx){tt._tagTx=Mt,tt.tagEl.innerHTML="";const A=document.createElement("b");A.textContent=Mt,tt.tagEl.appendChild(A);const E=document.createElement("div");E.className="row-prog";const D=document.createElement("i");D.style.width=(nt*100).toFixed(1)+"%",D.style.background=ot.ripe?"#f5c86b":ce[tt.type].color,E.appendChild(D),tt.tagEl.appendChild(E)}tt.tagObj&&(tt.tagObj.visible=!0)}else tt.tagObj&&(tt.tagObj.visible=!1);tt._prevG!==void 0&&nt<tt._prevG-.2&&(tt.pop=1),tt._prevG=nt,tt.pop>0&&(tt.pop=Math.max(0,tt.pop-ut*.6));const xt=1-tt.pop;if(tt.type==="lettuce"){const Mt=kn((vt-.01)/.14,0,1)*xt,A=kn((vt-.14)/.52,0,1),E=kn((vt-.68)/.32,0,1);tt.leafMat.color.copy(rt).lerp(ft,kn((vt-.2)/.7,0,1));for(const D of tt.plants){const M=.92+D.seed*.16;D.cot.forEach((F,B)=>{F.visible=Mt>.02&&A<.85,F.scale.set(1.2*Mt,.35*Mt,.85*Mt),F.position.set(B?.07:-.07,.04+Mt*.03,0),F.rotation.z=B?-.35:.35});for(const F of D.leaves){const B=F.inner?kn((A-.45)/.55,0,1):kn((A-F.a*.008)/.5,0,1),z=Math.max(.001,B*M);F.mesh.visible=B>.02,F.mesh.scale.set(z*(1-E*.25),z*(.28+E*.7),z*.62),F.mesh.position.set(Math.cos(F.a)*(.24-E*.1)*(F.inner?.45:1)*B,.02+B*.08+(F.inner?E*.14:0),Math.sin(F.a)*(.24-E*.1)*(F.inner?.45:1)*B),F.mesh.rotation.y=-F.a}D.head.visible=E>.08;const Y=Math.max(.001,E*M);D.head.scale.set(Y*.82,Y*(.78+E*.3),Y*.82),D.head.position.y=.1+E*.16}}else{const Mt=tt.type==="cucumber",E=(.02+vt*(Mt?2.75:2.35))*xt,D=kn((vt-.01)/.13,0,1)*xt,M=Mt?.14:.16,Y=vt>=(Mt?.55:.58)&&vt<(Mt?.78:.8),F=kn((vt-(Mt?.74:.76))/(Mt?.26:.24),0,1);for(const B of tt.plants){const z=.9+B.seed*.2;B.stem.scale.set(.85+vt*.35,Math.max(.001,E*z),.85+vt*.35),B.stem.position.y=E*z/2,B.cot.forEach((X,H)=>{X.visible=D>.02&&vt<.35,X.scale.set(1.3*D,.32*D,.9*D),X.position.set(H?.08:-.08,Math.max(.02,E*.6),0),X.rotation.z=H?-.4:.4});for(const X of B.leaves){const H=kn((vt-M-X.at*.18)/.18,0,1)*xt;X.mesh.visible=H>.02;const w=Math.max(.001,H*z*(Mt?.82:1));X.mesh.scale.set(w,w*(Mt?.3:.34),w*(Mt?.9:.85)),X.mesh.position.set(X.side*(.14+w*.16),E*z*X.at,X.side>0?.06:-.06),X.mesh.rotation.z=-X.side*.22}for(const X of B.flowers)X.mesh.visible=Y,X.mesh.scale.setScalar(.75+B.seed*.4),X.mesh.position.set(X.side*.16,Math.max(.05,E*z*X.at),0);for(const X of B.fruits)if(X.mesh.visible=F>.02,Mt){const H=.3+F*1.25;X.mesh.scale.set(.55+F*.5,H,.55+F*.5),X.mesh.position.set(X.side*.18,Math.max(.05,E*z*(.45+X.seed*.3))-H*.26,0),X.mesh.rotation.z=X.side*.12}else{const H=kn((F-.3-X.seed*.35)/.6,0,1),w=.45+F*(.95+X.seed*.5);X.mesh.scale.setScalar(w),X.mesh.position.set(X.side*.2,Math.max(.05,E*z*(.4+X.seed*.35)),0),K.copy(O).lerp(G,H),X.mat.color.copy(K)}}}}},y}const qn=Po.clamp;function nb(n,t){const e=new ue;n.add(e);const i=new Dt({color:13225426,roughness:.8}),s=new Nt(10123607),r=new Nt(4337698),o=new Re(.3,7,5),a=new Re(.07,6,5),l=new Re(.24,7,5),u=new Re(.1,6,5),c=new Re(.14,8,6),h=new Ee(.06,.09,.62,7),d=new Re(.075,6,5),f=new nl(.13,.55,5),m=new Dt({color:2907679,roughness:1}),_=new Dt({color:7109420,roughness:1}),g=new Dt({color:4165434,roughness:.85}),p=new Dt({color:10475100,roughness:.85}),T=new Dt({color:14268548,roughness:.9}),b=new Dt({color:16110920,roughness:.6,emissive:5587968,emissiveIntensity:.25}),x=new Dt({color:7120444,roughness:.45,emissive:0}),U=new Dt({color:6989896,roughness:.55}),P=new Dt({color:7649868,roughness:.85}),I=new Dt({color:5980720,roughness:1}),L=new Nt(7120444),y=new Nt(14826280),S=new Nt(6989896),O=new Nt(2849333),G=new qe,K=[];for(let tt=0;tt<24;tt++)K.push(0,0,0);G.setAttribute("position",new ve(K,3));const rt=[];for(const tt of t){const ot=new ue;ot.position.set(tt.x,0,tt.z),e.add(ot);const nt=new _t(new le(4,.4,3.2),i);nt.position.y=.2,nt.receiveShadow=!0,ot.add(nt);const vt=new Dt({color:s.clone(),roughness:1}),xt=new _t(new $e(3.7,2.9),vt);xt.rotation.x=-Math.PI/2,xt.position.y=.41,ot.add(xt);const Mt=x.clone(),A=U.clone(),E=[];for(let H=0;H<6;H++){const w=-1.25+H%3*1.25,v=-.72+Math.floor(H/3)*1.44,N=new _t(l,I);N.scale.set(1,.28,1),N.position.set(w,.42,v),N.visible=!1,ot.add(N);const k=new _t(a,T);k.position.set(w,.47,v),k.visible=!1,ot.add(k),E.push({mound:N,seed:k,x:w,z:v})}const D=[];for(let H=0;H<6;H++){const w=new ue;w.position.set(E[H].x,.44,E[H].z);const v=[];for(let gt=0;gt<2;gt++){const ht=new _t(u,p);ht.scale.set(1.25,.32,.85),ht.position.set(gt?.08:-.08,.04,0),w.add(ht),v.push(ht)}const N=new _t(new Ee(.035,.05,1,6),g);N.visible=!1,w.add(N);const k=[];for(let gt=0;gt<5;gt++){const ht=new _t(o,P);ht.visible=!1,w.add(ht),k.push(ht)}const it=new _t(d,b);it.visible=!1,w.add(it);const $=new _t(c,Mt);$.visible=!1,w.add($),ot.add(w),D.push({group:w,cot:v,stem:N,leaves:k,flower:it,fruit:$})}const M=[];for(let H=0;H<5;H++){const w=new _t(f,H%2?_:m);w.visible=!1,ot.add(w),M.push(w)}const Y=new Fa(G.clone(),new Mo({color:9426162,size:.13,transparent:!0,opacity:0}));if(Y.position.y=.42,ot.add(Y),tt.claimed){const H=new _t(new le(.08,.7,.08),new Dt({color:15265007}));H.position.set(1.8,.75,1.4),ot.add(H);const w=new _t(new $e(.5,.3),new Dt({color:3530913,emissive:666138,roughness:.4}));w.position.set(1.8,1.05,1.41),ot.add(w)}const F=document.createElement("div");F.className="row-tag plot-tag compact";const B=new Cs(F);B.position.set(0,1.85,0),B.visible=!1,ot.add(B);const z=document.createElement("div");z.className="plot-fx";const X=new Cs(z);X.position.set(0,3.15,0),ot.add(X),rt.push({plot:tt,soilMat:vt,holes:E,plants:D,weeds:M,drops:Y,tagEl:F,tagObj:B,fxEl:z,tomatoMat:Mt,cucMat:A,dry:s.clone(),wet:r.clone(),_type:null,_prevG:0,_waterT:-100,_waterAt:tt.wateredAt,_fxId:tt.fx?tt.fx.id:0,_fxUntil:0,_tagT:0,_expanded:null})}const ft=[],st=new Dt({color:3108784,roughness:.4,metalness:.3});for(const[tt,ot]of[[12,10],[32,10],[12,28],[32,28]]){const nt=new ue,vt=new _t(new Ee(.06,.08,.7,8),st);vt.position.y=.35,nt.add(vt);const xt=new ue;for(const D of[-1,1]){const M=new _t(new le(.7,.05,.05),st);M.position.x=D*.35,xt.add(M)}xt.position.y=.75,nt.add(xt);const Mt=new qe,A=[];for(let D=0;D<60;D++)A.push(0,0,0);Mt.setAttribute("position",new ve(A,3));const E=new Fa(Mt,new Mo({color:9426162,size:.14,transparent:!0,opacity:0}));nt.add(E),nt.position.set(tt,0,ot),e.add(nt),ft.push({arm:xt,drops:E,seed:Math.random()*100})}const j=[],W=new Dt({color:11553763,emissive:10108880,emissiveIntensity:0}),ut=new Dt({color:5924208,roughness:.6,metalness:.3});for(const[tt,ot]of[[11,19],[33,19]]){const nt=new ue,vt=new _t(new Ee(.05,.07,2.2,6),ut);vt.position.y=1.1,nt.add(vt);const xt=new _t(new Ee(.22,.14,.4,8),W.clone());xt.position.y=2.35,nt.add(xt);const Mt=new _t(new Re(.3,8,6),new Ki({color:13073919,transparent:!0,opacity:0}));Mt.position.y=2.3,nt.add(Mt),nt.position.set(tt,0,ot),e.add(nt),j.push({head:xt.material,glow:Mt})}const yt=document.createElement("div");yt.className="scene-label";const bt=document.createElement("span");bt.className="dot",yt.appendChild(bt),yt.appendChild(document.createTextNode("共享菜园"));const It=new Cs(yt);It.position.set(22,3.4,19),n.add(It);const jt=It,mt=(tt,ot)=>{const nt=Ui[ce[ot].stages.length]||Ui[7];let vt=0;for(let A=nt.length-1;A>=0;A--)if(tt>=nt[A]){vt=A;break}const xt=nt[vt],Mt=vt+1<nt.length?nt[vt+1]:1;return(vt+qn((tt-xt)/(Mt-xt),0,1))/(nt.length-1)};return{showTags(tt){this._showTags=tt},setFocusPlot(tt){this._focusPlot=tt},update(tt,ot,nt,vt){const xt=performance.now();jt.visible=!(this._showTags||this._focusPlot);for(const A of rt){const E=A.plot;A.soilMat.color.copy(A.dry).lerp(A.wet,qn((E.moisture-5)/85,0,1));const D=E.crop,M=D?D.type:null,Y=!!D,F=D?D.g:0,B=Y?mt(F,M):0,z=Y?qn((B-.01)/.13,0,1):0,X=Y&&B<.3;for(const k of A.holes)k.mound.visible=X,k.seed.visible=Y&&B<.1,k.seed.visible&&k.seed.scale.setScalar(1-B*6);E.wateredAt!==A._waterAt&&(A._waterAt=E.wateredAt,A._waterT=xt);const H=ot||xt-A._waterT<1600;if(A.drops.material.opacity=H?.72:0,H){const k=A.drops.geometry.attributes.position,it=xt/1e3;for(let $=0;$<k.count;$++){const gt=(it*1.6+$/k.count)%1,ht=$/k.count*Math.PI*2+A.plot.id,wt=gt*1.5;k.setX($,Math.cos(ht)*wt),k.setZ($,Math.sin(ht)*wt),k.setY($,1.3-gt*gt*1.28)}k.needsUpdate=!0}if(M==="tomato"){const k=D.ripe?1:qn((B-.86)/.14,0,1)*.6;A.tomatoMat.color.copy(L).lerp(y,k),A.tomatoMat.emissive.setHex(D.ripe?4853768:0),A.tomatoMat.emissiveIntensity=D.ripe?.45:0}else M==="cucumber"&&A.cucMat.color.copy(S).lerp(O,D.ripe?1:qn((B-.82)/.18,0,1)*.55);for(const k of A.plants){const it=Y&&z>.02;if(k.group.visible=it,!!it)if(M==="lettuce"){const $=qn((B-.14)/.52,0,1),gt=qn((B-.68)/.32,0,1);k.stem.visible=!1,k.cot.forEach((ht,wt)=>{ht.visible=$<.75,ht.scale.set(1.25*z,.32*z,.85*z),ht.position.set(wt?.07:-.07,.04,0),ht.rotation.z=wt?-.35:.35}),k.leaves.forEach((ht,wt)=>{const Ot=qn(($-wt*.07)/.45,0,1);ht.visible=Ot>.02;const dt=Math.max(.001,Ot*(.75+gt*.4));ht.scale.set(dt*(1-gt*.22),dt*(.3+gt*.65),dt*.72);const Ct=wt/5*Math.PI*2;ht.position.set(Math.cos(Ct)*(.16-gt*.06)*Ot,.05+Ot*.07+gt*.12,Math.sin(Ct)*(.16-gt*.06)*Ot),ht.rotation.y=-Ct}),k.flower.visible=!1,k.fruit.visible=!1}else{const gt=(.03+B*(M==="cucumber"?1.65:1.45))*z,ht=qn((B-.16)/.25,0,1),wt=B>=.56&&B<.8,Ot=qn((B-.72)/.28,0,1);if(k.stem.visible=!0,k.stem.scale.set(.85+B*.3,Math.max(.001,gt),.85+B*.3),k.stem.position.y=gt/2,k.cot.forEach((dt,Ct)=>{dt.visible=B<.34,dt.scale.set(1.25*z,.32*z,.85*z),dt.position.set(Ct?.08:-.08,Math.max(.03,gt*.6),0),dt.rotation.z=Ct?-.4:.4}),k.leaves.forEach((dt,Ct)=>{const Wt=qn((ht-Ct*.12)/.5,0,1);dt.visible=Wt>.02;const Lt=Ct%2?1:-1,Tt=Math.max(.001,Wt*(.72+B*.25));dt.scale.set(Tt,Tt*.3,Tt*.85),dt.position.set(Lt*(.13+Tt*.1),gt*(.25+Ct*.14),Lt*.04),dt.rotation.z=-Lt*.22}),k.flower.visible=wt,k.flower.position.set(.15,Math.max(.05,gt*.6),0),k.fruit.visible=Ot>.02,k.fruit.geometry=M==="cucumber"?h:c,k.fruit.material=M==="cucumber"?A.cucMat:A.tomatoMat,M==="cucumber"){const dt=.3+Ot*.9;k.fruit.scale.set(.6+Ot*.4,dt,.6+Ot*.4),k.fruit.position.set(.16,Math.max(.08,gt*.55)-dt*.28,0)}else k.fruit.scale.setScalar(.5+Ot*.85),k.fruit.position.set(.17,Math.max(.08,gt*.52),0)}}A.weeds.forEach((k,it)=>{const $=E.weeds[it];k.visible=!!$,$&&(k.material=$.kind?_:m,k.position.set($.x,.42+$.size*.28,$.z),k.scale.set($.size,$.size,$.size),k.rotation.z=($.id%5-2)*.08)});const w=E.fx?E.fx.id:0;w!==A._fxId&&(A._fxId=w,A._fxUntil=xt+1600,A.fxEl.textContent=E.fx.text||"",A.fxEl.className="plot-fx show "+(E.fx.type||""),A.fxEl.offsetWidth,A.fxEl.classList.add("pop")),xt>A._fxUntil&&A.fxEl.classList.contains("show")&&(A.fxEl.className="plot-fx");const v=this._focusPlot===E.id;if(A.tagEl&&(this._showTags||v)){const k=v;if(A._type!==M||A._prevG!==F||A._expanded!==k||xt-A._tagT>500)if(A._type=M,A._prevG=F,A._tagT=xt,A._expanded=k,A.tagEl.className="row-tag plot-tag "+(k?"expanded":"compact"),!E.claimed)A.tagEl.innerHTML=`<b>#${E.id} 待认领</b>`;else if(k){const it=D?`#${E.id} ${ce[M].icon}${ce[M].name} · ${D.stageName} ${Math.round(F*100)}%`:`#${E.id} 空地 · 可播种`,$=`💧${Math.round(E.moisture)}%`+(E.weeds.length?` · 🌿${E.weeds.length}株草`:"")+(D&&D.ripe?" · ✅可采摘":"");A.tagEl.innerHTML=`<b>${it}</b><span>${$}</span><div class="row-prog"><i style="width:${(F*100).toFixed(1)}%;background:${D&&D.ripe?"#f5c86b":D?ce[M].color:"#5d6b77"}"></i></div>`}else{const it=D?`#${E.id} ${ce[M].icon} ${Math.round(F*100)}%`:`#${E.id} 空地`,$=D&&D.ripe?" ✅":E.weeds.length?" 🌿":"";A.tagEl.innerHTML=`<b>${it}${$}</b><div class="row-prog"><i style="width:${(F*100).toFixed(1)}%;background:${D&&D.ripe?"#f5c86b":D?ce[M].color:"#5d6b77"}"></i></div>`}A.tagObj.visible=!0}else A.tagObj.visible=!1}for(const A of ft)if(A.arm.rotation.y+=vt*(ot?5:0),A.drops.material.opacity=ot?.8:0,ot){const E=A.drops.geometry.attributes.position,D=xt/1e3+A.seed;for(let M=0;M<E.count;M++){const Y=(D*1.4+M/E.count)%1,F=M/E.count*Math.PI*2+Math.floor(D)*.7,B=Y*3.2;E.setX(M,Math.cos(F)*B),E.setZ(M,Math.sin(F)*B),E.setY(M,.8+Y*1.6-Y*Y*2.4)}E.needsUpdate=!0}const Mt=nt?1.8+Math.sin(xt/500)*.5:0;for(const A of j)A.head.emissiveIntensity=Mt,A.glow.material.opacity=nt?.25+Math.sin(xt/500)*.1:0}}}const Vu=[{id:"ghCtrl",name:"温室控制箱",icon:"🎛",pos:[-13,1.6,7.8],radius:3.2,keys:["shade","vent","lights","fans","spray"]},{id:"soilS01",name:"土壤传感器 S-01",icon:"🌱",pos:[-35.4,1.2,-4.2],radius:2.6,keys:[],readonly:!0},{id:"weather",name:"园区气象站",icon:"🌤",pos:[4,1.5,20],radius:3,keys:[],readonly:!0},{id:"fert",name:"水肥一体机",icon:"🧪",pos:[-10,1.2,10],radius:3.2,keys:["spray"]},{id:"gSpray",name:"菜园喷灌首部",icon:"💦",pos:[22,.9,19],radius:6,keys:["gardenSpray"]},{id:"bugLamp",name:"菜园灭虫灯",icon:"🪲",pos:[11,1.5,19],radius:2.5,keys:["bugs"]}],ib={shade:{label:"遮阳帘",icon:"🁍",on:n=>n.gh.shadeDeploy>.5},vent:{label:"天窗",icon:"🪟",on:n=>n.gh.ventMode==="open"},lights:{label:"补光灯",icon:"💡",on:n=>n.gh.lightsOn},fans:{label:"风机",icon:"🌀",on:n=>n.gh.fansOn},spray:{label:"喷淋",icon:"💧",on:n=>n.gh.irrigating},gardenSpray:{label:"喷灌",icon:"💦",on:n=>n.garden.sprinklersOn},bugs:{label:"灭虫灯",icon:"🪲",on:n=>n.garden.bugsOn}};function sb(n,t){switch(n){case"ghCtrl":return[["棚内温度",t.gh.temp.toFixed(1)+"°C"],["棚内湿度",t.gh.humidity.toFixed(0)+"%"],["遮阳开度",Math.round(t.gh.shadeDeploy*100)+"%"],["天窗",t.gh.ventMode==="open"?`开 ${Math.round(t.gh.ventOpen*100)}%`:"已关闭"],["天窗策略",t.gh.ventReason],["光照",(t.env.lux/1e3).toFixed(1)+" klux"]];case"soilS01":return[["土温",t.soilSensor.temp.toFixed(1)+"°C"],["含水",t.soilSensor.moisture.toFixed(0)+"%"],["EC",t.soilSensor.ec.toFixed(1)+" mS/cm"],["pH",t.soilSensor.ph.toFixed(1)],["电量",t.soilSensor.battery.toFixed(0)+"%"]];case"weather":return[["温度",t.env.temp.toFixed(1)+"°C"],["湿度",t.env.humidity.toFixed(0)+"%"],["光照",(t.env.lux/1e3).toFixed(1)+" klux"],["CO₂",t.env.co2.toFixed(0)+" ppm"],["天气",t.weatherLabel||{sunny:"晴",cloudy:"多云",rain:"降雨"}[t.weather]],["时段",t.dayPhase||"—"]];case"fert":return[["土壤湿度",t.env.soil.toFixed(0)+"%"],["EC",t.soilSensor.ec.toFixed(1)+" mS/cm"],["今日用水",t.stats.water.toFixed(0)+" m³"],["配肥比","A:3.2 B:2.8"]];case"gSpray":return[["土壤湿度",t.env.soil.toFixed(0)+"%"],["喷头","4 组 · 轮灌"],["今日用水",t.stats.water.toFixed(0)+" m³"]];case"bugLamp":return[["灯头","2 盏 · 365nm"],["状态",t.garden.bugsOn?"夜间诱虫中":"白天待机"],["今日诱虫","约 "+(t.garden.bugsOn?240:180)+" 只"]];default:return[]}}const $r={overview:{pos:[78,58,92],target:[0,2,0]},greenhouse:{pos:[-34.5,2.1,7.2],target:[-34.5,2.6,-7]},garden:{pos:[22,13,40],target:[22,.5,17]}},nc={"01":{pos:[4,5,18],look:[-25,3.5,2]},"02":{pos:[31,5,27],look:[21,.8,17]}};function rb(n){const t=new ue,e=new Dt({color:15251850,roughness:.8}),i=new Dt({color:3108784,roughness:.85}),s=new Dt({color:2568508,roughness:.9}),r=new Dt({color:15913788,roughness:.7}),o=new ue;for(const d of[-.14,.14]){const f=new _t(new Ee(.09,.1,.7,8),s);f.position.set(d,.35,0),o.add(f)}t.add(o);const a=new _t(new le(.52,.75,.32),i);a.position.y=1.08,a.castShadow=!0,t.add(a);const l=new _t(new Re(.2,12,10),e);l.position.y=1.68,t.add(l);const u=new _t(new Ee(.26,.3,.06,12),r);u.position.y=1.8,t.add(u);const c=new _t(new Ee(.16,.18,.14,12),r);c.position.y=1.88,t.add(c);const h=[];for(const d of[-.34,.34]){const f=new ue,m=new _t(new Ee(.07,.08,.62,8),i);m.position.y=-.31,f.add(m);const _=new _t(new Re(.08,8,6),e);_.position.y=-.62,f.add(_),f.position.set(d,1.42,0),t.add(f),h.push(f)}return n.add(t),{mesh:t,arms:h,legs:o}}class ob{constructor(t){this.mgr=new qw(t),this.scene=this.mgr.scene,this.sky=new Jw(this.scene),this.terrain=tb(this.scene),this.props=eb(this.scene),this.ghA=af(this.scene,{cx:-25,cz:0,length:30,width:16,detail:!0,label:"智慧温室",rows:Me.gh.rows}),this.ghB=af(this.scene,{cx:-25,cz:-26,length:26,width:12,wallH:3.2,ridgeH:5.4,detail:!1}),this.garden=nb(this.scene,Me.garden.plots),this.worker=rb(this.scene),this.workerPos=new V(Me.worker.x,0,Me.worker.z),this.view="overview",this.tour=!1,this._t=0,this.surActive=!1,this.surFrames=0,this.surCamKey="01",this.patrol=!1,this._savedCam=null,this._nearId=null,this._nearPlot=null,this._tick=0,this._workAnim=0,this.player=new Kw({mgr:this.mgr,workerMesh:this.worker.mesh,workerPos:this.workerPos,dom:this.mgr.renderer.domElement,onInteract:()=>{if(this._nearPlot){const e=Me.getPlot(this._nearPlot);e&&(this.worker.mesh.rotation.y=Math.atan2(e.x-this.workerPos.x,e.z-this.workerPos.z),this._workAnim=.75),To(this._nearPlot)}else this._nearId&&wm(this._nearId)},onEscape:()=>bs(),onManualMove:()=>{J.focusPlot=null}}),window.__farmScene=this,window.__farmEngine=Me}setPatrolMode(t){if(t!==this.patrol)if(this.patrol=t,Me.setPlayerMode(t),bs(),this._setNear(null),Xd(null),t)this._savedCam={pos:this.mgr.camera.position.toArray(),target:this.mgr.controls.target.toArray()},this.mgr.controls.autoRotate=!1,this.mgr.controls.enabled=!1,this.tour&&(this.tour=!1,J.tour=!1),this.view==="garden"&&this.player.warp(21.5,23.6),this.player.begin();else{this.player.active=!1;const e=this._savedCam||$r[this.view]||$r.overview;this.mgr.flyTo(e.pos,e.target,1.2,()=>{this.mgr.controls.enabled=!0})}}_setNear(t){t!==this._nearId&&(this._nearId=t,bw(t))}_setNearPlot(t){t!==this._nearPlot&&(this._nearPlot=t,Xd(t))}walkToPlot(t){const e=Me.getPlot(t);!e||!this.patrol||this.player.walkTo(e.x,e.z+1.9)}teleportToGarden(){this.patrol&&(this.player.warp(21.5,23.6),this.workerPos.set(21.5,0,23.6),Me.worker.x=21.5,Me.worker.z=23.6)}setSurveillance(t,e){this.surRenderer||(this.surRenderer=new vm({canvas:t,antialias:!1,powerPreference:"low-power"}),this.surRenderer.toneMapping=Su,this.surRenderer.toneMappingExposure=1.05,this.surCamera=new Mn(52,16/9,.1,600)),this.surCanvas=t,this.surCamKey=e||this.surCamKey,this._surResize(),this.surActive=!0}stopSurveillance(){this.surActive=!1,this.surRenderer&&(this.surRenderer.dispose(),this.surRenderer=null)}setSurCam(t){nc[t]&&(this.surCamKey=t)}_surResize(){const t=this.surCanvas.clientWidth||268,e=this.surCanvas.clientHeight||150;this.surRenderer.setSize(t,e,!1),this.surCamera.aspect=t/e,this.surCamera.updateProjectionMatrix()}setView(t){const e=$r[t];e&&(this.patrol&&this.setPatrolMode(!1),this.view=t,this.tour=!1,this.mgr.controls.autoRotate=!1,this.mgr.flyTo(e.pos,e.target,1.8))}setTour(t){t&&this.patrol&&this.setPatrolMode(!1),this.tour=t,this.mgr.controls.autoRotate=t,this.mgr.controls.autoRotateSpeed=.6,t&&this.mgr.flyTo($r.overview.pos,$r.overview.target,1.4)}start(){let t=performance.now();const e=i=>{this._raf=requestAnimationFrame(e);const s=Math.min(.05,(i-t)/1e3);t=i,this._update(s),this.mgr.update(s),this.mgr.render()};this._raf=requestAnimationFrame(e)}_update(t){Me.update(t);const e=Me,i=e.time.hour,{daylight:s,night:r}=this.sky.update(i,e.weather);this.sky.updateRain(t),this.mgr.renderer.toneMappingExposure=.88+s*.24,this._wet=Po.lerp(this._wet||0,e.weather==="rain"?1:0,Math.min(1,t*.8)),this.terrain.ground.material.roughness=1-this._wet*.65,this.terrain.roadMat.roughness=.9-this._wet*.62,this.terrain.puddles.visible=this._wet>.2,this.ghA.update(e.gh,e.env.soil,t,r,this.view==="greenhouse"?e.soilSensor:null),this.ghB.update({shadeDeploy:e.gh.shadeDeploy*.8,lightsOn:e.gh.lightsOn,fansOn:!1,irrigating:!1},e.env.soil,t,r),this.garden.showTags(this.view==="garden"&&!this.patrol),this.garden.setFocusPlot(this.patrol?J.focusPlot||this._nearPlot:null),this.garden.update(e.env.soil,e.garden.sprinklersOn,e.garden.bugsOn,t),this.props.anemometer&&(this.props.anemometer.rotation.y+=t*(e.weather==="rain"?9:e.weather==="cloudy"?4:1.5));for(const c of this.terrain.lamps)c.material.emissiveIntensity=r*2.2;const o=e.worker;if(this.patrol){if(this.player.blocked=!!J.modal,this.player.update(t),++this._tick%3===0&&!J.modal){let c=null,h=1/0;for(const m of Me.garden.plots){if(!m.claimed)continue;const _=Math.max(0,Math.abs(this.workerPos.x-m.x)-2),g=Math.max(0,Math.abs(this.workerPos.z-m.z)-1.6),p=_*_+g*g;p<2.2*2.2&&p<h&&(h=p,c=m.id)}let d=null,f=1/0;if(!c)for(const m of Vu){const _=this.workerPos.x-m.pos[0],g=this.workerPos.z-m.pos[2],p=_*_+g*g;p<m.radius*m.radius&&p<f&&(f=p,d=m.id)}this._setNearPlot(c),this._setNear(d)}}else if(o.state==="walk"){const c=o.targetX-this.workerPos.x,h=o.targetZ-this.workerPos.z,d=Math.hypot(c,h);if(d<.55)Me.onArrive();else{const f=Math.min(d,t*2.4);this.workerPos.x+=c/d*f,this.workerPos.z+=h/d*f,this.worker.mesh.rotation.y=Math.atan2(c,h)}}this.worker.mesh.position.set(this.workerPos.x,0,this.workerPos.z),this._t+=t,this._workAnim>0&&(this._workAnim=Math.max(0,this._workAnim-t));const a=this.patrol?this.player.moving:o.state==="walk",l=!this.patrol&&o.state==="work"||this._workAnim>0,u=a?Math.sin(this._t*9)*.7:l?Math.sin(this._t*7)*1.1:Math.sin(this._t*1.6)*.08;if(this.worker.arms[0].rotation.x=u,this.worker.arms[1].rotation.x=-u*(l?1.4:1),this.worker.legs.position.y=a?Math.abs(Math.sin(this._t*9))*.05:0,this.worker.mesh.rotation.y+=l?Math.sin(this._t*2)*.01:0,this.surActive&&this.surRenderer&&!this.patrol&&(this.surFrames++,this.surFrames%5===0)){const c=nc[this.surCamKey]||nc["01"];this.surCamera.position.set(...c.pos),this.surCamera.lookAt(c.look[0],c.look[1],c.look[2]),this.surRenderer.render(this.scene,this.surCamera)}}dispose(){cancelAnimationFrame(this._raf),this.player.destroy(),this.mgr.renderer.dispose()}}function ab(){const n=mi(typeof window<"u"?window.innerWidth:1440),t=mi(typeof window<"u"?window.innerHeight:900),e=()=>{n.value=window.innerWidth,t.value=window.innerHeight};Tr(()=>window.addEventListener("resize",e)),Ar(()=>window.removeEventListener("resize",e));const i=Ie(()=>n.value<900?"mobile":n.value<1280?"tablet":"desktop");return{width:n,height:t,mode:i,isMobile:Ie(()=>i.value==="mobile"),isTablet:Ie(()=>i.value==="tablet"),isDesktop:Ie(()=>i.value==="desktop")}}const He=(n,t)=>{const e=n.__vccOpts||n;for(const[i,s]of t)e[i]=s;return e},lb={class:"topbar"},cb={class:"tabs"},ub=["onClick"],hb={class:"right"},db={class:"wx"},fb={class:"clock"},pb={class:"time"},mb={class:"date"},gb={__name:"TopBar",setup(n){const t=[{key:"overview",label:"园区总览"},{key:"greenhouse",label:"智慧温室"},{key:"garden",label:"共享菜园"}],e={sunny:"☀",cloudy:"☁",rain:"☂"},i={sunny:"晴",cloudy:"多云",rain:"降雨"};return(s,r)=>(Et(),At("header",lb,[r[1]||(r[1]=xp('<div class="brand" data-v-154850e6><svg width="30" height="30" viewBox="0 0 32 32" class="logo" data-v-154850e6><circle cx="16" cy="16" r="14" fill="none" stroke="#4be3b4" stroke-width="1.6" data-v-154850e6></circle><path d="M16 24c0-6 2-10 7-12-1 6-3 10-7 12zM16 24c0-4-1.5-7-5-8.5.8 4.5 2.2 7 5 8.5z" fill="#4be3b4" data-v-154850e6></path></svg><div data-v-154850e6><div class="title" data-v-154850e6>智慧农业 · 数字孪生</div><div class="sub" data-v-154850e6>SMART AGRICULTURE DIGITAL TWIN</div></div></div>',1)),C("nav",cb,[(Et(),At(Zt,null,Ke(t,o=>C("button",{key:o.key,class:Yt({on:q(J).view===o.key}),onClick:a=>q(Sm)(o.key)},ct(o.label),11,ub)),64))]),C("div",hb,[q(J).panelsHidden?_e("",!0):(Et(),At("button",{key:0,class:"panel-toggle",title:"隐藏数据卡片（快捷键 H）",onClick:r[0]||(r[0]=(...o)=>q(Di)&&q(Di)(...o))},"▢ 隐藏卡片")),C("span",db,ct(e[q(J).snap.weather])+" "+ct(q(J).snap.env.temp.toFixed(1))+"°C "+ct(i[q(J).snap.weather]),1),C("div",fb,[C("div",pb,ct(q(J).snap.clock),1),C("div",mb,ct(q(J).snap.dayStr),1)])])]))}},_b=He(gb,[["__scopeId","data-v-154850e6"]]),vb={class:"timebar"},xb=["title"],yb={class:"speeds"},Mb=["onClick"],Sb={class:"now"},wb={key:0,class:"tag"},bb={__name:"TimeControl",setup(n){return(t,e)=>(Et(),At("div",vb,[C("button",{class:"pp",title:q(J).snap.paused?"继续时间":"暂停时间",onClick:e[0]||(e[0]=(...i)=>q(rs)&&q(rs)(...i))},ct(q(J).snap.paused?"▶":"⏸"),9,xb),C("div",yb,[(Et(!0),At(Zt,null,Ke(q(J).speeds,i=>(Et(),At("button",{key:i,class:Yt({on:q(J).snap.speed===i&&!q(J).snap.paused}),onClick:s=>q(zu)(i)},ct(q(J).speedLabels[i]),11,Mb))),128))]),C("div",Sb,[e[1]||(e[1]=Gt(" 仿真时间 ",-1)),C("b",null,ct(q(J).snap.dayStr)+" "+ct(q(J).snap.clock),1),q(J).snap.speed>=600?(Et(),At("span",wb,"≈ 每小时 "+ct(q(J).snap.speed>=3600?"1 秒":"6 秒"),1)):_e("",!0)]),e[2]||(e[2]=C("div",{class:"hint"},"加速观察：遮阳定时开合 · 补光触发 · 浇水 · 作物 7 天生长周期 · 除草",-1))]))}},Eb=He(bb,[["__scopeId","data-v-f236ad46"]]),Tb={class:"rail"},Ab={class:"stat"},Cb={class:"val"},Rb={class:"stat"},Pb={class:"val"},Lb={class:"val"},Db={__name:"StatRail",setup(n){return(t,e)=>(Et(),At("aside",Tb,[C("div",Ab,[e[3]||(e[3]=C("div",{class:"ic green"},[C("svg",{viewBox:"0 0 24 24",width:"20",height:"20"},[C("path",{d:"M12 21c0-7 2-12 8-14-1 7-3 12-8 14zM12 21c0-5-1.5-8.5-5-10 .8 5.5 2 8.5 5 10z",fill:"currentColor"})])],-1)),C("div",null,[e[2]||(e[2]=C("div",{class:"lab"},"今日产量",-1)),C("div",Cb,[Gt(ct(q(J).snap.stats.todayYield.toLocaleString()),1),e[1]||(e[1]=C("span",{class:"unit"},"kg",-1))])])]),C("div",Rb,[e[6]||(e[6]=C("div",{class:"ic blue"},[C("svg",{viewBox:"0 0 24 24",width:"20",height:"20"},[C("circle",{cx:"12",cy:"12",r:"4",fill:"none",stroke:"currentColor","stroke-width":"2"}),C("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round"})])],-1)),C("div",null,[e[5]||(e[5]=C("div",{class:"lab"},"设备在线率",-1)),C("div",Pb,[Gt(ct(q(J).snap.stats.onlineRate),1),e[4]||(e[4]=C("span",{class:"unit"},"%",-1))])])]),C("div",{class:Yt(["stat",{alert:q(J).snap.stats.alerts>0}])},[e[9]||(e[9]=C("div",{class:"ic amber"},[C("svg",{viewBox:"0 0 24 24",width:"20",height:"20"},[C("path",{d:"M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6z",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linejoin":"round"}),C("path",{d:"M10 19a2 2 0 0 0 4 0",stroke:"currentColor","stroke-width":"2"})])],-1)),C("div",null,[e[8]||(e[8]=C("div",{class:"lab"},"待确认告警",-1)),C("div",Lb,[Gt(ct(q(J).snap.stats.alerts),1),e[7]||(e[7]=C("span",{class:"unit"},"条",-1)),q(J).snap.stats.alerts?(Et(),At("button",{key:0,class:"ack",onClick:e[0]||(e[0]=(...i)=>q(hr)&&q(hr)(...i))},"确认")):_e("",!0)])])],2)]))}},Ib=He(Db,[["__scopeId","data-v-ba10b08b"]]),Ub={class:"panel env-panel"},Nb={class:"panel-head"},Ob={class:"sub-r"},Fb={class:"env"},kb={class:"cell"},Bb={class:"v"},zb={class:"cell"},Hb={class:"v"},Vb={class:"cell"},Gb={class:"v"},Wb={class:"v"},$b={class:"cell"},Xb={class:"v"},Yb={class:"cell"},qb={class:"v small"},jb={class:"vrow"},Kb={class:"vt"},Zb={class:"vtrig"},Jb={key:0,class:"trig rain"},Qb={key:1,class:"trig hot"},tE={key:2,class:"trig hum"},eE={key:3,class:"trig sun"},nE={key:4,class:"trig night"},iE={class:"vreason"},sE={class:"vrules"},rE={class:"sensor"},oE={class:"sitem"},aE={class:"sitem"},lE={class:"sitem"},cE={class:"sitem"},uE={class:"sitem bat"},hE={__name:"EnvPanel",setup(n){const t=Ie(()=>J.snap),e=(r,o=1)=>Number(r).toFixed(o),i=Ie(()=>{const r=t.value.weather;return r==="rain"?"🌧":r==="cloudy"?"⛅":t.value.weatherLabel==="大太阳"?"☀️":"☀"}),s=Ie(()=>{const r=t.value,o=r.rules.vent;return{hot:r.gh.temp>o.openTemp,humid:r.gh.humidity>o.openHum,sun:r.env.lux>o.maxLux,night:r.night}});return(r,o)=>(Et(),At("section",Ub,[C("div",Nb,[o[0]||(o[0]=Gt(" 园区环境 ",-1)),C("span",Ob,[C("i",{class:Yt(["phase",{night:t.value.night}])},ct(t.value.night?"🌙":"☀")+" "+ct(t.value.dayPhase),3),C("i",{class:Yt(["weather",t.value.weather])},ct(i.value)+" "+ct(t.value.weatherLabel),3)])]),C("div",Fb,[C("div",kb,[o[2]||(o[2]=C("span",{class:"k"},"温度",-1)),C("span",Bb,[Gt(ct(e(t.value.env.temp)),1),o[1]||(o[1]=C("i",null,"°C",-1))])]),C("div",zb,[o[4]||(o[4]=C("span",{class:"k"},"湿度",-1)),C("span",Hb,[Gt(ct(e(t.value.env.humidity,0)),1),o[3]||(o[3]=C("i",null,"%",-1))])]),C("div",Vb,[o[6]||(o[6]=C("span",{class:"k"},"光照",-1)),C("span",Gb,[Gt(ct(e(t.value.env.lux/1e3,1)),1),o[5]||(o[5]=C("i",null,"klux",-1))])]),C("div",{class:Yt(["cell",{hot:t.value.env.soil<t.value.rules.water.soilLow}])},[o[8]||(o[8]=C("span",{class:"k"},"土壤湿度",-1)),C("span",Wb,[Gt(ct(e(t.value.env.soil,0)),1),o[7]||(o[7]=C("i",null,"%",-1))])],2),C("div",$b,[o[10]||(o[10]=C("span",{class:"k"},"CO₂",-1)),C("span",Xb,[Gt(ct(e(t.value.env.co2,0)),1),o[9]||(o[9]=C("i",null,"ppm",-1))])]),C("div",Yb,[o[12]||(o[12]=C("span",{class:"k"},"棚内温/湿",-1)),C("span",qb,[Gt(ct(e(t.value.gh.temp)),1),o[11]||(o[11]=C("i",null,"°C",-1)),C("em",null,"/ "+ct(e(t.value.gh.humidity,0))+"%",1)])])]),C("div",{class:Yt(["vent",{open:t.value.gh.ventMode==="open"}])},[C("div",jb,[C("span",Kb,[o[13]||(o[13]=Gt("🪟 天窗 ",-1)),C("b",null,ct(t.value.gh.ventMode==="open"?"开启 "+Math.round(t.value.gh.ventOpen*100)+"%":"关闭"),1)]),C("span",Zb,[t.value.weather==="rain"?(Et(),At("i",Jb,"🌧 防雨")):_e("",!0),s.value.hot?(Et(),At("i",Qb,"🔥 超温")):_e("",!0),s.value.humid?(Et(),At("i",tE,"💧 高湿")):_e("",!0),s.value.sun?(Et(),At("i",eE,"☀ 强光")):_e("",!0),s.value.night?(Et(),At("i",nE,"🌙 夜间")):_e("",!0)])]),C("div",iE,ct(t.value.gh.ventReason),1),C("div",sE,"开：棚温>"+ct(t.value.rules.vent.openTemp)+"℃ / 棚湿>"+ct(t.value.rules.vent.openHum)+"% / 强光>"+ct(Math.round(t.value.rules.vent.maxLux/1e3))+"klux　关：降雨 · 夜间低温 · 回落至 "+ct(t.value.rules.vent.closeTemp)+"℃ 且 "+ct(t.value.rules.vent.closeHum)+"%",1)],2),C("div",rE,[o[19]||(o[19]=C("span",{class:"stitle"},[C("i",{class:"sdot"}),Gt("土壤传感器 S-01")],-1)),C("span",oE,[o[14]||(o[14]=Gt("土温 ",-1)),C("b",null,ct(e(t.value.soilSensor.temp))+"°C",1)]),C("span",aE,[o[15]||(o[15]=Gt("含水 ",-1)),C("b",{class:Yt({hot:t.value.soilSensor.moisture<t.value.rules.water.soilLow})},ct(e(t.value.soilSensor.moisture,0))+"%",3)]),C("span",lE,[o[16]||(o[16]=Gt("EC ",-1)),C("b",null,ct(e(t.value.soilSensor.ec)),1)]),C("span",cE,[o[17]||(o[17]=Gt("pH ",-1)),C("b",null,ct(e(t.value.soilSensor.ph)),1)]),C("span",uE,[o[18]||(o[18]=Gt("电量 ",-1)),C("b",null,ct(e(t.value.soilSensor.battery,0))+"%",1)])])]))}},Cm=He(hE,[["__scopeId","data-v-21bdbcbb"]]),dE={class:"panel crop-panel"},fE={class:"panel-head"},pE={class:"sub-r"},mE={class:"crop-tools"},gE=["value"],_E={class:"crop-rows"},vE={class:"rno"},xE={class:"rstage"},yE={class:"rbar"},ME={class:"rpct"},SE=["title","onClick"],wE={__name:"CropPanel",setup(n){const t=Ie(()=>(J.snap.gh.rows||[]).map(o=>({...o,ticks:Ui[ce[o.type].stages.length].slice(1,-1)}))),e=Ie(()=>t.value.filter(o=>o.ripe).length),i=Ie(()=>t.value.length?Math.round(t.value.reduce((o,a)=>o+a.g,0)/t.value.length*100):0),s=[0,25,50,75,100],r=mi(50);return(o,a)=>(Et(),At("section",dE,[C("div",fE,[a[3]||(a[3]=Gt("温室作物周期 ",-1)),C("span",pE,[Gt("3 品种 · 平均 "+ct(i.value)+"%",1),e.value?(Et(),At(Zt,{key:0},[Gt(" · 待采收 "+ct(e.value)+" 行",1)],64)):_e("",!0)])]),C("div",mE,[jn(C("select",{"onUpdate:modelValue":a[0]||(a[0]=l=>r.value=l),class:"crop-select","aria-label":"选择生长进度"},[(Et(),At(Zt,null,Ke(s,l=>C("option",{key:l,value:l},ct(l)+"%",9,gE)),64))],512),[[Pp,r.value,void 0,{number:!0}]]),C("button",{class:"crop-btn",onClick:a[1]||(a[1]=l=>t.value.forEach(u=>q(Zd)(u.i,r.value)))},"设置全部进度"),C("button",{class:"crop-btn primary",onClick:a[2]||(a[2]=l=>q(Pw)())},"⚡ 一键全部成熟")]),C("div",_E,[(Et(!0),At(Zt,null,Ke(t.value,l=>(Et(),At("div",{key:l.i,class:Yt(["crop-row",{ripe:l.ripe}])},[C("span",vE,ct(String(l.i).padStart(2,"0")),1),C("span",{class:"rname",style:Rn({color:l.color})},ct(l.icon)+" "+ct(l.name),5),C("span",xE,ct(l.stage),1),C("div",yE,[C("i",{style:Rn({width:(l.g*100).toFixed(1)+"%",background:l.ripe?"var(--warn)":l.color})},null,4),(Et(!0),At(Zt,null,Ke(l.ticks,(u,c)=>(Et(),At("em",{key:c,style:Rn({left:(u*100).toFixed(1)+"%"})},null,4))),128))]),C("span",ME,ct(l.ripe?"待采收":Math.round(l.g*100)+"%"),1),C("button",{class:"row-ripe",title:`让第 ${l.i} 行${l.name}立即成熟`,onClick:u=>q(Zd)(l.i,1)},"⚡",8,SE)],2))),128))]),a[4]||(a[4]=C("div",{class:"crop-foot"},[C("span",null,"周期 生菜 3.5天 / 黄瓜 5天 / 番茄 7天（仿真时间）"),C("span",null,"⚡ 手动干预成熟；园丁随后采收并换茬")],-1))]))}},Rm=He(wE,[["__scopeId","data-v-12893ad0"]]),bE={class:"panel garden-panel"},EE={class:"panel-head"},TE={class:"sub-r"},AE={class:"plots"},CE=["title","onClick"],RE={class:"pt"},PE={class:"ps"},LE={class:"pm"},DE={key:0,class:"detail"},IE={class:"dline"},UE={class:"dname"},NE={key:1},OE={class:"dmeta"},FE={class:"dbar"},kE={key:0,class:"dact"},BE=["value"],zE={key:1,class:"free-tip"},HE={__name:"GardenPanel",setup(n){const t=mi(1),e=mi("tomato"),i=Ie(()=>J.snap.garden.plots),s=Ie(()=>i.value.find(l=>l.id===t.value)||i.value[0]),r=l=>l.ripe?"可采摘":l.type?l.stage:l.claimed?"空地":"待认领";function o(l){s.value&&(l==="plant"?To(s.value.id,{action:"plant",seed:e.value}):To(s.value.id,{action:l}))}function a(l){const u=l.type?l.weeds?"weed":l.ripe?"harvest":"water":"plant";Ew(l.id,u)}return(l,u)=>(Et(),At("section",bE,[C("div",EE,[u[7]||(u[7]=Gt(" 共享菜园 ",-1)),C("span",TE,"已认领 "+ct(q(J).snap.garden.claimed)+"/"+ct(q(J).snap.garden.total)+" · 可采 "+ct(q(J).snap.garden.ripeCount)+" · 草 "+ct(q(J).snap.garden.weeds),1)]),C("div",AE,[(Et(!0),At(Zt,null,Ke(i.value,c=>(Et(),At("button",{key:c.id,class:Yt(["plot",[c.status,{sel:c.id===t.value}]]),title:`${c.id}号地 · ${r(c)} · 含水 ${c.moisture}% · 杂草 ${c.weeds}株`,onClick:h=>t.value=c.id},[C("span",RE,[C("b",null,ct(c.id),1),C("i",null,ct(c.icon||(c.claimed?"·":"?")),1)]),C("span",PE,ct(r(c)),1),C("span",LE,[C("i",{style:Rn({width:c.moisture+"%"})},null,4)])],10,CE))),128))]),s.value?(Et(),At("div",DE,[C("div",IE,[C("span",UE,[C("b",null,"#"+ct(s.value.id),1),s.value.type?(Et(),At("i",{key:0,style:Rn({color:s.value.color})},ct(s.value.icon)+" "+ct(s.value.name)+" · "+ct(s.value.stage),5)):(Et(),At("i",NE,ct(s.value.claimed?"空地":"待认领"),1))]),C("span",OE,[Gt("💧"+ct(s.value.moisture)+"%",1),s.value.weeds?(Et(),At(Zt,{key:0},[Gt(" · 🌿"+ct(s.value.weeds),1)],64)):_e("",!0),s.value.ripe?(Et(),At(Zt,{key:1},[Gt(" · ✅")],64)):_e("",!0)])]),C("div",FE,[C("i",{style:Rn({width:s.value.g*100+"%",background:s.value.ripe?"var(--warn)":s.value.color||"#5d6b77"})},null,4)]),s.value.claimed?(Et(),At("div",kE,[s.value.type?(Et(),At(Zt,{key:1},[s.value.weeds?(Et(),At("button",{key:0,class:"pbtn",onClick:u[2]||(u[2]=c=>o("weed"))},"🌿 除草")):_e("",!0),s.value.ripe?(Et(),At("button",{key:1,class:"pbtn primary",onClick:u[3]||(u[3]=c=>o("harvest"))},"🧺 采摘")):_e("",!0),s.value.ripe?_e("",!0):(Et(),At("button",{key:2,class:"pbtn",onClick:u[4]||(u[4]=c=>q(bm)(s.value.id,.2))},"⚡ 催长")),C("button",{class:"pbtn",onClick:u[5]||(u[5]=c=>o("water"))},"💧 浇水")],64)):(Et(),At(Zt,{key:0},[jn(C("select",{"onUpdate:modelValue":u[0]||(u[0]=c=>e.value=c),class:"seed-sel","aria-label":"选择种子"},[(Et(!0),At(Zt,null,Ke(q(ws),c=>(Et(),At("option",{key:c,value:c},ct(q(ce)[c].icon)+" "+ct(q(ce)[c].name),9,BE))),128))],512),[[Pp,e.value]]),C("button",{class:"pbtn primary",onClick:u[1]||(u[1]=c=>o("plant"))},"🌱 播种")],64)),C("button",{class:"pbtn ghost",title:"派园丁执行当前主操作",onClick:u[6]||(u[6]=c=>a(s.value))},"派园丁")])):(Et(),At("div",zE,"待认领地块 · 暂不可操作"))])):_e("",!0)]))}},Pm=He(HE,[["__scopeId","data-v-5d63a762"]]),VE=["width","height"],GE=["d","fill"],WE=["d","stroke"];function au(n,t,e){if(!n||n.length<2)return{line:"",area:""};const i=Math.max(...n),s=Math.min(...n),r=i-s||1,o=n.map((u,c)=>[c/(n.length-1)*(t-4)+2,e-3-(u-s)/r*(e-8)]),a=o.map((u,c)=>`${c?"L":"M"}${u[0].toFixed(1)},${u[1].toFixed(1)}`).join(""),l=`${a}L${o[o.length-1][0].toFixed(1)},${e-1}L${o[0][0].toFixed(1)},${e-1}Z`;return{line:a,area:l}}const $E={methods:{path:au}},XE=Object.assign($E,{__name:"SparkLine",props:{data:{type:Array,default:()=>[]},color:{type:String,default:"#4be3b4"},width:{type:Number,default:120},height:{type:Number,default:34}},setup(n){return(t,e)=>(Et(),At("svg",{width:n.width,height:n.height,class:"spark","aria-hidden":"true"},[C("path",{d:au(n.data,n.width,n.height).area,fill:n.color,opacity:"0.14"},null,8,GE),C("path",{d:au(n.data,n.width,n.height).line,stroke:n.color,fill:"none","stroke-width":"1.6","stroke-linecap":"round"},null,8,WE)],8,VE))}}),lf=He(XE,[["__scopeId","data-v-d27a70fa"]]),YE={class:"panel"},qE={class:"util"},jE={class:"uline"},KE={class:"uinfo"},ZE={class:"v"},JE={class:"uline"},QE={class:"uinfo"},tT={class:"v"},eT={class:"uline yield"},nT={class:"uinfo"},iT={class:"v mini"},sT={class:"bars"},rT={__name:"UtilityPanel",setup(n){return(t,e)=>(Et(),At("section",YE,[e[6]||(e[6]=C("div",{class:"panel-head"},[Gt("今日水电"),C("span",{class:"sub-r"},"近 24h 趋势")],-1)),C("div",qE,[C("div",jE,[C("div",KE,[e[1]||(e[1]=C("span",{class:"k"},"用电量",-1)),C("span",ZE,[Gt(ct(Math.round(q(J).snap.stats.power).toLocaleString()),1),e[0]||(e[0]=C("i",null,"kWh",-1))])]),re(lf,{data:q(J).snap.series.power24,color:"#4be3b4",width:120,height:30},null,8,["data"])]),C("div",JE,[C("div",QE,[e[3]||(e[3]=C("span",{class:"k"},"用水量",-1)),C("span",tT,[Gt(ct(Math.round(q(J).snap.stats.water)),1),e[2]||(e[2]=C("i",null,"m³",-1))])]),re(lf,{data:q(J).snap.series.water24,color:"#54a5e6",width:120,height:30},null,8,["data"])]),C("div",eT,[C("div",nT,[e[5]||(e[5]=C("span",{class:"k"},"近 7 日产量",-1)),C("span",iT,[Gt(ct(q(J).snap.series.yield7[6]||0),1),e[4]||(e[4]=C("i",null,"kg/日",-1))])]),C("div",sT,[(Et(!0),At(Zt,null,Ke(q(J).snap.series.yield7,(i,s)=>(Et(),At("span",{key:s,style:Rn({height:i/Math.max(...q(J).snap.series.yield7)*100+"%"})},null,4))),128))])])])]))}},Lm=He(rT,[["__scopeId","data-v-59039caa"]]),oT={class:"dock"},aT={__name:"BottomBar",setup(n){return(t,e)=>(Et(),At("footer",oT,[re(Cm),re(Rm),re(Pm),re(Lm)]))}},lT=He(aT,[["__scopeId","data-v-34371107"]]),cT={class:"events"},uT={class:"t"},hT={class:"m"},dT={__name:"EventPanel",setup(n){return(t,e)=>(Et(),At("div",cT,[(Et(!0),At(Zt,null,Ke(q(J).snap.events,(i,s)=>(Et(),At("div",{key:s,class:Yt(["item",i.level])},[C("span",uT,ct(i.t),1),C("span",hT,ct(i.text),1)],2))),128))]))}},Dm=He(dT,[["__scopeId","data-v-f66020f1"]]),fT={class:"lhead"},pT={class:"cnt"},mT={__name:"EventLog",setup(n){return(t,e)=>(Et(),At("aside",{class:Yt(["log",{lowered:q(J).video}])},[C("div",fT,[e[0]||(e[0]=C("span",null,"智能联动事件",-1)),C("span",pT,ct(q(J).snap.events.length),1)]),re(Dm)],2))}},gT=He(mT,[["__scopeId","data-v-425014f5"]]),_T={class:"dev-controls"},vT=["onClick"],xT={class:"di"},yT={class:"st"},MT={class:"wk"},ST={__name:"DeviceControls",props:{views:{type:Array,default:null}},setup(n){const t={greenhouse:[{key:"lights",label:"补光灯",icon:"💡",on:()=>J.snap.gh.lightsOn},{key:"fans",label:"风机",icon:"🌀",on:()=>J.snap.gh.fansOn},{key:"spray",label:"喷淋",icon:"💧",on:()=>J.snap.gh.irrigating},{key:"shade",label:"遮阳",icon:"🁍",on:()=>J.snap.gh.shadeDeploy>.5},{key:"vent",label:"天窗",icon:"🪟",on:()=>J.snap.gh.ventMode==="open"}],garden:[{key:"gardenSpray",label:"喷灌",icon:"💦",on:()=>J.snap.garden.sprinklersOn},{key:"bugs",label:"灭虫灯",icon:"🪲",on:()=>J.snap.garden.bugsOn}]},e=n,i=Ie(()=>(e.views||[J.view]).flatMap(r=>t[r]||[])),s=Ie(()=>(e.views||[J.view]).includes("garden"));return(r,o)=>(Et(),At("div",_T,[C("button",{class:"dc reset",onClick:o[0]||(o[0]=(...a)=>q(jd)&&q(jd)(...a))},"⟲ 视角复位"),(Et(!0),At(Zt,null,Ke(i.value,a=>(Et(),At("button",{key:a.key,class:Yt(["dc",{active:a.on(),manual:q(J).snap.manual[a.key]!==null}]),onClick:l=>q(Em)(a.key,a.on())},[C("span",xT,ct(a.icon),1),Gt(ct(a.label)+" ",1),C("span",yT,ct(q(J).snap.manual[a.key]===null?"自动":q(J).snap.manual[a.key]?"强制开":"强制关"),1)],10,vT))),128)),s.value?(Et(),At("button",{key:0,class:"dc action",onClick:o[1]||(o[1]=(...a)=>q(Kd)&&q(Kd)(...a))},"🌿 派园丁除草")):_e("",!0),C("span",MT,[C("i",{class:Yt(["wdot",q(J).snap.worker.state])},null,2),Gt("园丁："+ct(q(J).snap.worker.task||"园区环线巡逻"),1)])]))}},Im=He(ST,[["__scopeId","data-v-978af158"]]),wT={class:"chips-top"},bT={key:0,class:"toolbar"},ET={key:1,class:"worker-pill"},TT={__name:"ViewToolbar",setup(n){return(t,e)=>(Et(),At(Zt,null,[C("div",wT,[C("button",{class:Yt(["chipbtn",{on:q(J).patrol}]),onClick:e[0]||(e[0]=(...i)=>q(ss)&&q(ss)(...i))},"🚶 巡园模式",2),C("button",{class:Yt(["chipbtn",{on:q(J).tour}]),onClick:e[1]||(e[1]=(...i)=>q(za)&&q(za)(...i))},"◎ 园区巡游",2),C("button",{class:Yt(["chipbtn",{on:q(J).video}]),onClick:e[2]||(e[2]=(...i)=>q(qd)&&q(qd)(...i))},"🖥 监控模拟",2)]),q(J).view!=="overview"&&!q(J).patrol?(Et(),At("div",bT,[re(Im)])):(Et(),At("div",ET,[q(J).patrol?(Et(),At(Zt,{key:0},[e[3]||(e[3]=C("span",{class:"wdot walk"},null,-1)),e[4]||(e[4]=Gt(" 巡园中：WASD 移动 · 按住左键转视角 · E 互动地块/设备 ",-1))],64)):(Et(),At(Zt,{key:1},[C("span",{class:Yt(["wdot",q(J).snap.worker.state])},null,2),Gt(" 园丁："+ct(q(J).snap.worker.task||"园区环线巡逻"),1)],64))]))],64))}},AT=He(TT,[["__scopeId","data-v-235a33cb"]]),CT={class:"tabs"},RT=["onClick"],PT={class:"feed"},LT={class:"cname"},DT={class:"ts"},IT={__name:"VideoPanel",props:{fluid:{type:Boolean,default:!1}},setup(n){const t=[{id:"01",name:"温室正面"},{id:"02",name:"田间监控"}],e=mi(null),i=Ie(()=>{var s;return((s=t.find(r=>r.id===J.surCam))==null?void 0:s.name)||""});return Tr(()=>Cw(e.value)),Ar(()=>Rw()),(s,r)=>(Et(),At("div",{class:Yt(["cam",{fluid:n.fluid}])},[C("div",CT,[(Et(),At(Zt,null,Ke(t,o=>C("button",{key:o.id,class:Yt({on:q(J).surCam===o.id}),onClick:a=>q(Aw)(o.id)},ct(o.id)+" "+ct(o.name),11,RT)),64))]),C("div",PT,[C("canvas",{ref_key:"canvas",ref:e,class:"live"},null,512),r[0]||(r[0]=C("div",{class:"scan"},null,-1)),r[1]||(r[1]=C("div",{class:"noise"},null,-1)),r[2]||(r[2]=C("span",{class:"rec"},[C("i"),Gt("LIVE")],-1)),C("span",LT,"CAM "+ct(q(J).surCam)+" · "+ct(i.value),1),r[3]||(r[3]=C("span",{class:"sig"},"▮▮▮▯",-1)),C("span",DT,ct(q(J).snap.dayStr)+" "+ct(q(J).snap.clock),1),r[4]||(r[4]=C("div",{class:"crosshair"},null,-1))]),r[5]||(r[5]=C("div",{class:"foot"},[C("span",null,"接入直播"),C("span",null,"录像"),C("span",null,"标定"),C("span",null,"设置")],-1))],2))}},Um=He(IT,[["__scopeId","data-v-18a29f2c"]]),UT={key:0,class:"near-pill"},NT={class:"nicon"},OT={class:"nname"},FT={class:"nact"},kT={__name:"NearHintPill",setup(n){const t=()=>Vu.find(e=>e.id===J.nearId);return(e,i)=>(Et(),Qa(Gg,{name:"pill"},{default:Wf(()=>[q(J).patrol&&t()&&!q(J).modal?(Et(),At("div",UT,[i[1]||(i[1]=C("span",{class:"ndot"},null,-1)),C("span",NT,ct(t().icon),1),C("span",OT,ct(t().name),1),i[2]||(i[2]=C("span",{class:"nkey"},"E",-1)),C("span",FT,ct(t().readonly?"查看数据":"调整参数"),1),C("button",{class:"nclick",onClick:i[0]||(i[0]=s=>q(wm)(t().id))},"互动")])):_e("",!0)]),_:1}))}},BT=He(kT,[["__scopeId","data-v-f98c2dcc"]]),zT={class:"modal"},HT={class:"head"},VT={class:"icon"},GT={class:"ht"},WT={class:"name"},$T={class:"sub"},XT={class:"reads"},YT={class:"rk"},qT={class:"rv"},jT={key:0,class:"ctrls"},KT={class:"cl"},ZT=["onClick"],JT={__name:"DeviceModal",setup(n){const t=Ie(()=>Vu.find(o=>o.id===J.modal)||null),e=Ie(()=>t.value?sb(t.value.id,J.snap):[]),i=Ie(()=>t.value?t.value.keys.map(o=>({key:o,...ib[o]})):[]),s=o=>J.snap.manual[o]===null?"自动":J.snap.manual[o]?"强制开":"强制关",r=o=>{o.code==="Escape"&&bs()};return Tr(()=>window.addEventListener("keydown",r)),Ar(()=>window.removeEventListener("keydown",r)),(o,a)=>t.value?(Et(),At("div",{key:0,class:"mask",onClick:a[1]||(a[1]=pc((...l)=>q(bs)&&q(bs)(...l),["self"]))},[C("div",zT,[C("div",HT,[C("span",VT,ct(t.value.icon),1),C("div",GT,[C("div",WT,ct(t.value.name),1),C("div",$T,ct(t.value.readonly?"实时监测 · 只读":"智能联动 · 可手动接管"),1)]),C("button",{class:"close",onClick:a[0]||(a[0]=(...l)=>q(bs)&&q(bs)(...l))},"✕")]),C("div",XT,[(Et(!0),At(Zt,null,Ke(e.value,([l,u])=>(Et(),At("div",{key:l,class:"r"},[C("span",YT,ct(l),1),C("span",qT,ct(u),1)]))),128))]),i.value.length?(Et(),At("div",jT,[a[2]||(a[2]=C("div",{class:"ct"},"设备接管",-1)),(Et(!0),At(Zt,null,Ke(i.value,l=>(Et(),At("div",{key:l.key,class:"crow"},[C("span",KT,ct(l.icon)+" "+ct(l.label),1),C("span",{class:Yt(["cs",{on:l.on(q(J).snap)}])},ct(l.on(q(J).snap)?"运行中":"待机"),3),C("button",{class:Yt(["cb",{manual:q(J).snap.manual[l.key]!==null}]),onClick:u=>q(Em)(l.key,l.on(q(J).snap))},ct(s(l.key)),11,ZT)]))),128)),a[3]||(a[3]=C("div",{class:"tip"},"点击循环切换：自动 → 强制开 → 强制关；操作已写入联动事件流",-1))])):_e("",!0),a[4]||(a[4]=C("div",{class:"foot"},[C("span",{class:"esc"},"Esc 关闭"),C("span",{class:"live"},"农场继续运行")],-1))])])):_e("",!0)}},QT=He(JT,[["__scopeId","data-v-24e0faa8"]]),tA={class:"m-top"},eA={class:"row1"},nA={class:"meta"},iA={class:"wx"},sA={class:"clk"},rA={class:"m-tabs"},oA=["onClick"],aA={__name:"MobileHeader",setup(n){const t=[{key:"overview",label:"园区总览"},{key:"greenhouse",label:"智慧温室"},{key:"garden",label:"共享菜园"}],e={sunny:"☀",cloudy:"☁",rain:"☂"};return(i,s)=>(Et(),At("header",tA,[C("div",eA,[s[1]||(s[1]=xp('<div class="brand" data-v-96086e8f><svg width="22" height="22" viewBox="0 0 32 32" class="logo" data-v-96086e8f><circle cx="16" cy="16" r="14" fill="none" stroke="#4be3b4" stroke-width="1.8" data-v-96086e8f></circle><path d="M16 24c0-6 2-10 7-12-1 6-3 10-7 12zM16 24c0-4-1.5-7-5-8.5.8 4.5 2.2 7 5 8.5z" fill="#4be3b4" data-v-96086e8f></path></svg><span class="bt" data-v-96086e8f>智慧农业 · 数字孪生</span></div>',1)),C("div",nA,[C("span",iA,ct(e[q(J).snap.weather])+" "+ct(q(J).snap.env.temp.toFixed(0))+"°C",1),C("span",sA,[Gt(ct(q(J).snap.clock),1),C("i",null,ct(q(J).snap.dayStr),1)]),C("button",{class:"pp",onClick:s[0]||(s[0]=(...r)=>q(rs)&&q(rs)(...r))},ct(q(J).snap.paused?"▶":"⏸"),1)])]),C("nav",rA,[(Et(),At(Zt,null,Ke(t,r=>C("button",{key:r.key,class:Yt({on:q(J).view===r.key}),onClick:o=>q(Sm)(r.key)},ct(r.label),11,oA)),64))])]))}},lA=He(aA,[["__scopeId","data-v-96086e8f"]]),cA={class:"panel"},uA={class:"dev"},hA={class:"devrow"},dA={class:"dnums"},fA={class:"devrow"},pA={class:"dnums"},mA={class:"devrow"},gA={class:"chips"},_A={class:"devrow"},vA={class:"chips"},xA={__name:"DevicePanel",setup(n){return(t,e)=>(Et(),At("section",cA,[e[12]||(e[12]=C("div",{class:"panel-head"},[Gt("设备运行"),C("span",{class:"sub-r"},"共 195 台")],-1)),C("div",uA,[C("div",hA,[e[4]||(e[4]=C("span",{class:"dic sensors"},"监测",-1)),C("div",dA,[C("span",null,[e[0]||(e[0]=C("i",{class:"g"},null,-1)),Gt("运行 "+ct(q(J).snap.devices.sensors.run),1)]),C("span",null,[e[1]||(e[1]=C("i",{class:"b"},null,-1)),Gt("待机 "+ct(q(J).snap.devices.sensors.idle),1)]),C("span",null,[e[2]||(e[2]=C("i",{class:"a"},null,-1)),Gt("告警 "+ct(q(J).snap.devices.sensors.warn),1)]),C("span",null,[e[3]||(e[3]=C("i",{class:"x"},null,-1)),Gt("离线 "+ct(q(J).snap.devices.sensors.off),1)])])]),C("div",fA,[e[9]||(e[9]=C("span",{class:"dic controls"},"控制",-1)),C("div",pA,[C("span",null,[e[5]||(e[5]=C("i",{class:"g"},null,-1)),Gt("运行 "+ct(q(J).snap.devices.controls.run),1)]),C("span",null,[e[6]||(e[6]=C("i",{class:"b"},null,-1)),Gt("待机 "+ct(q(J).snap.devices.controls.idle),1)]),C("span",null,[e[7]||(e[7]=C("i",{class:"a"},null,-1)),Gt("告警 "+ct(q(J).snap.devices.controls.warn),1)]),C("span",null,[e[8]||(e[8]=C("i",{class:"x"},null,-1)),Gt("离线 "+ct(q(J).snap.devices.controls.off),1)])])]),C("div",mA,[e[10]||(e[10]=C("span",{class:"dic status"},"温室",-1)),C("div",gA,[C("span",{class:Yt(["chip",{on:q(J).snap.gh.lightsOn}])},"补光灯",2),C("span",{class:Yt(["chip",{on:q(J).snap.gh.fansOn}])},"风机",2),C("span",{class:Yt(["chip",{on:q(J).snap.gh.irrigating}])},"喷淋",2),C("span",{class:Yt(["chip",{on:q(J).snap.gh.shadeDeploy>.5}])},"遮阳",2)])]),C("div",_A,[e[11]||(e[11]=C("span",{class:"dic status"},"田间",-1)),C("div",vA,[C("span",{class:Yt(["chip",{on:q(J).snap.garden.sprinklersOn}])},"喷灌",2),C("span",{class:Yt(["chip",{on:q(J).snap.garden.bugsOn}])},"灭虫灯",2)])])])]))}},yA=He(xA,[["__scopeId","data-v-74724a54"]]),MA={class:"pchips"},SA={class:"pchip"},wA={class:"pchip"},bA={class:"pchip"},EA={class:"handle"},TA={class:"body"},AA={class:"segs-toggle"},CA=["onClick"],RA={class:"content"},PA={class:"ov"},LA={class:"cards"},DA={class:"card"},IA={class:"v green"},UA={class:"card"},NA={class:"v blue"},OA={class:"v amber"},FA={class:"linkrow"},kA={class:"wk"},BA={class:"panel ev"},zA={class:"panel-head"},HA={class:"sub-r"},VA={class:"ctrl"},GA={class:"crow"},WA=["onClick"],$A={class:"crow"},XA={__name:"MobileSheet",setup(n){const t=mi(!1),e=mi("overview");pa(()=>J.patrol,r=>{r&&(t.value=!1)});const i=[{k:"overview",label:"概览"},{k:"env",label:"环境"},{k:"crop",label:"作物"},{k:"garden",label:"菜园"},{k:"device",label:"设备"},{k:"util",label:"水电"},{k:"events",label:"事件"},{k:"ctrl",label:"控制"},{k:"sur",label:"监控"}],s=r=>e.value=r;return(r,o)=>(Et(),At("div",{class:Yt(["sheet",{open:t.value,collapsed:q(J).panelsHidden}])},[C("div",{class:"peek",onClick:o[0]||(o[0]=a=>t.value=!t.value)},[C("div",MA,[C("span",SA,[o[8]||(o[8]=Gt("产量 ",-1)),C("b",null,ct(q(J).snap.stats.todayYield.toLocaleString())+"kg",1)]),C("span",wA,[o[9]||(o[9]=Gt("在线 ",-1)),C("b",null,ct(q(J).snap.stats.onlineRate)+"%",1)]),C("span",{class:Yt(["pchip",{amber:q(J).snap.stats.alerts>0}])},[o[10]||(o[10]=Gt("告警 ",-1)),C("b",null,ct(q(J).snap.stats.alerts),1)],2),C("span",bA,[o[11]||(o[11]=Gt("土壤 ",-1)),C("b",null,ct(q(J).snap.env.soil.toFixed(0))+"%",1)])]),C("span",EA,ct(t.value?"收起 ▾":"数据 ▴"),1)]),jn(C("div",TA,[C("div",AA,[(Et(),At(Zt,null,Ke(i,a=>C("button",{key:a.k,class:Yt({on:e.value===a.k}),onClick:l=>s(a.k)},ct(a.label),11,CA)),64)),C("button",{class:"hide-panel",title:"隐藏数据面板",onClick:o[1]||(o[1]=(...a)=>q(Di)&&q(Di)(...a))},"▢ 隐藏")]),C("div",RA,[jn(C("div",PA,[C("div",LA,[C("div",DA,[o[13]||(o[13]=C("span",{class:"k"},"今日产量",-1)),C("span",IA,[Gt(ct(q(J).snap.stats.todayYield.toLocaleString()),1),o[12]||(o[12]=C("i",null,"kg",-1))])]),C("div",UA,[o[15]||(o[15]=C("span",{class:"k"},"设备在线率",-1)),C("span",NA,[Gt(ct(q(J).snap.stats.onlineRate),1),o[14]||(o[14]=C("i",null,"%",-1))])]),C("div",{class:Yt(["card",{alert:q(J).snap.stats.alerts>0}])},[o[17]||(o[17]=C("span",{class:"k"},"待确认告警",-1)),C("span",OA,[Gt(ct(q(J).snap.stats.alerts),1),o[16]||(o[16]=C("i",null,"条",-1))]),q(J).snap.stats.alerts?(Et(),At("button",{key:0,class:"ack",onClick:o[2]||(o[2]=pc((...a)=>q(hr)&&q(hr)(...a),["stop"]))},"确认")):_e("",!0)],2)]),C("div",FA,[C("span",{class:Yt(["chip",{on:q(J).snap.gh.shadeDeploy>.5}])},"遮阳",2),C("span",{class:Yt(["chip",{on:q(J).snap.gh.ventMode==="open"}])},"天窗",2),C("span",{class:Yt(["chip",{on:q(J).snap.gh.lightsOn}])},"补光灯",2),C("span",{class:Yt(["chip",{on:q(J).snap.gh.fansOn}])},"风机",2),C("span",{class:Yt(["chip",{on:q(J).snap.gh.irrigating}])},"喷淋",2),C("span",kA,[C("i",{class:Yt(["wdot",q(J).snap.worker.state])},null,2),Gt(ct(q(J).snap.worker.task||"园区环线巡逻"),1)])])],512),[[Mi,e.value==="overview"]]),jn(re(Cm,null,null,512),[[Mi,e.value==="env"]]),jn(re(Rm,null,null,512),[[Mi,e.value==="crop"]]),jn(re(Pm,null,null,512),[[Mi,e.value==="garden"]]),jn(re(yA,null,null,512),[[Mi,e.value==="device"]]),jn(re(Lm,null,null,512),[[Mi,e.value==="util"]]),jn(C("div",BA,[C("div",zA,[o[19]||(o[19]=Gt("智能联动事件 ",-1)),C("span",HA,[Gt(ct(q(J).snap.events.length)+" 条",1),q(J).snap.stats.alerts?(Et(),At(Zt,{key:0},[o[18]||(o[18]=Gt(" · ",-1)),C("b",{class:"lk",onClick:o[3]||(o[3]=pc((...a)=>q(hr)&&q(hr)(...a),["stop"]))},"确认告警")],64)):_e("",!0)])]),re(Dm)],512),[[Mi,e.value==="events"]]),jn(C("div",VA,[C("div",GA,[C("button",{class:"cbtn pp",onClick:o[4]||(o[4]=(...a)=>q(rs)&&q(rs)(...a))},ct(q(J).snap.paused?"▶ 继续":"⏸ 暂停"),1),(Et(!0),At(Zt,null,Ke(q(J).speeds,a=>(Et(),At("button",{key:a,class:Yt(["cbtn",{on:q(J).snap.speed===a&&!q(J).snap.paused}]),onClick:l=>q(zu)(a)},ct(q(J).speedLabels[a]),11,WA))),128))]),C("div",$A,[C("button",{class:Yt(["cbtn",{on:q(J).patrol}]),onClick:o[5]||(o[5]=(...a)=>q(ss)&&q(ss)(...a))},"🚶 巡园模式",2),C("button",{class:Yt(["cbtn",{on:q(J).tour}]),onClick:o[6]||(o[6]=(...a)=>q(za)&&q(za)(...a))},"◎ 园区巡游",2),C("button",{class:Yt(["cbtn",{on:e.value==="sur"}]),onClick:o[7]||(o[7]=a=>s("sur"))},"🖥 监控模拟",2)]),re(Im,{class:"crow",views:["greenhouse","garden"]})],512),[[Mi,e.value==="ctrl"]]),e.value==="sur"?(Et(),Qa(Um,{key:0,fluid:""})):_e("",!0)])],512),[[Mi,t.value]])],2))}},YA=He(XA,[["__scopeId","data-v-b09abe51"]]),qA={key:0,class:"garden-hud"},jA={class:"gh-left"},KA={class:"gh-title"},ZA={class:"gh-pos"},JA={class:"gh-map"},QA=["title","onClick"],t2={class:"gh-mid"},e2={class:"plot-head"},n2={class:"pid"},i2={key:1,class:"pname"},s2={class:"plot-bars"},r2={class:"bar-row"},o2={class:"bar"},a2={key:0},l2={class:"bar-row"},c2={class:"bar water"},u2={key:0,class:"weed"},h2={key:0,class:"seed-row"},d2=["onClick"],f2={class:"act-row"},p2=["disabled"],m2=["disabled"],g2=["disabled"],_2=["disabled"],v2=["disabled"],x2={key:1,class:"gh-empty"},y2={class:"gh-right"},M2={class:"speed-row"},S2=["title"],w2=["onClick"],b2={__name:"GardenHud",setup(n){const t=mi("tomato"),e=Ie(()=>J.focusPlot||J.nearPlot),i=Ie(()=>J.snap.garden.plots.find(h=>h.id===e.value)||null),s=Ie(()=>!!i.value&&J.nearPlot===i.value.id),r=Ie(()=>s.value&&i.value&&i.value.claimed&&!i.value.type),o=Ie(()=>s.value&&i.value&&i.value.claimed),a=Ie(()=>s.value&&i.value&&i.value.claimed&&i.value.weeds>0),l=Ie(()=>s.value&&i.value&&i.value.claimed&&i.value.ripe),u=Ie(()=>s.value&&i.value&&i.value.claimed&&i.value.type&&!i.value.ripe);function c(h){i.value&&(h==="plant"?To(i.value.id,{action:"plant",seed:t.value}):To(i.value.id,{action:h}))}return(h,d)=>q(J).patrol?(Et(),At("section",qA,[C("div",jA,[C("div",KA,[C("span",{class:Yt(["wdot",q(J).snap.worker.state])},null,2),d[8]||(d[8]=C("span",null,"园丁巡园",-1)),C("span",ZA,ct(s.value?`#${i.value.id} 号地块旁`:i.value?`前往 #${i.value.id} 号地块…`:"自由行动"),1)]),C("div",JA,[(Et(!0),At(Zt,null,Ke(q(J).snap.garden.plots,f=>(Et(),At("button",{key:f.id,class:Yt(["map-cell",[f.status,{on:f.id===e.value,here:f.id===q(J).nearPlot}]]),title:`${f.id}号地 · ${f.name||(f.claimed?"空地":"待认领")} · 含水${f.moisture}%`,onClick:m=>q(Tw)(f.id)},[C("span",null,ct(f.icon||f.id),1)],10,QA))),128))]),d[9]||(d[9]=C("div",{class:"gh-keys"},[Gt("WASD 移动 · 拖拽转视角 · "),C("b",null,"E"),Gt(" 主操作 · 点击小地图前往")],-1))]),C("div",t2,[i.value?(Et(),At(Zt,{key:0},[C("div",e2,[C("span",n2,"#"+ct(i.value.id),1),i.value.type?(Et(),At("span",{key:0,class:"pname",style:Rn({color:i.value.color})},ct(i.value.icon)+" "+ct(i.value.name)+" · "+ct(i.value.stage),5)):(Et(),At("span",i2,ct(i.value.claimed?"空地 · 等待播种":"待认领"),1)),C("span",{class:Yt(["ptag",{far:!s.value}])},ct(s.value?"可操作":i.value.claimed?"靠近后可操作":"待认领"),3)]),C("div",s2,[C("div",r2,[d[10]||(d[10]=C("span",{class:"bl"},"生长",-1)),C("div",o2,[C("i",{style:Rn({width:i.value.g*100+"%",background:i.value.ripe?"var(--warn)":i.value.color||"#5d6b77"})},null,4)]),C("b",null,ct(Math.round(i.value.g*100))+"%",1),i.value.type?(Et(),At("em",a2,ct(i.value.ripe?"已成熟":i.value.daysLeft.toFixed(1)+" 天后成熟"),1)):_e("",!0)]),C("div",l2,[d[11]||(d[11]=C("span",{class:"bl"},"含水",-1)),C("div",c2,[C("i",{style:Rn({width:i.value.moisture+"%"})},null,4)]),C("b",null,ct(i.value.moisture)+"%",1),i.value.weeds?(Et(),At("em",u2,"🌿 "+ct(i.value.weeds)+" 株杂草",1)):_e("",!0)])]),!i.value.type&&i.value.claimed?(Et(),At("div",h2,[d[12]||(d[12]=C("span",{class:"sl"},"选择种子",-1)),(Et(!0),At(Zt,null,Ke(q(ws),f=>(Et(),At("button",{key:f,class:Yt(["seed-chip",{on:t.value===f}]),onClick:m=>t.value=f},ct(q(ce)[f].icon)+" "+ct(q(ce)[f].name),11,d2))),128))])):_e("",!0),C("div",f2,[C("button",{class:"ab plant",disabled:!r.value,onClick:d[0]||(d[0]=f=>c("plant"))},"🌱 播种",8,p2),C("button",{class:"ab water",disabled:!o.value,onClick:d[1]||(d[1]=f=>c("water"))},"💧 浇水",8,m2),C("button",{class:"ab weed",disabled:!a.value,onClick:d[2]||(d[2]=f=>c("weed"))},[d[13]||(d[13]=Gt("🌿 除草",-1)),i.value.weeds?(Et(),At(Zt,{key:0},[Gt(ct(i.value.weeds),1)],64)):_e("",!0)],8,g2),C("button",{class:"ab harvest",disabled:!l.value,onClick:d[3]||(d[3]=f=>c("harvest"))},"🧺 采摘",8,_2),C("button",{class:"ab grow",disabled:!u.value,onClick:d[4]||(d[4]=f=>q(bm)(i.value.id,.2))},"⚡ 催长 +20%",8,v2)])],64)):(Et(),At("div",x2," 靠近菜园地块，或点击左侧小地图让园丁自动前往，即可体验播种 → 浇水 → 除草 → 生长 → 采摘的完整周期。 "))]),C("div",y2,[C("div",M2,[C("button",{class:"sp pp",title:q(J).snap.paused?"继续时间":"暂停时间",onClick:d[5]||(d[5]=(...f)=>q(rs)&&q(rs)(...f))},ct(q(J).snap.paused?"▶":"⏸"),9,S2),(Et(!0),At(Zt,null,Ke(q(J).speeds,f=>(Et(),At("button",{key:f,class:Yt(["sp",{on:q(J).snap.speed===f&&!q(J).snap.paused}]),onClick:m=>q(zu)(f)},ct(q(J).speedLabels[f]),11,w2))),128))]),C("button",{class:"gh-btn",onClick:d[6]||(d[6]=(...f)=>q(Yd)&&q(Yd)(...f))},"📍 前往菜园"),C("button",{class:"gh-btn exit",onClick:d[7]||(d[7]=(...f)=>q(ss)&&q(ss)(...f))},"✕ 退出巡园")])])):_e("",!0)}},cf=He(b2,[["__scopeId","data-v-440dc46f"]]),E2={__name:"App",setup(n){const t=mi(null),{mode:e}=ab();let i=null;Tr(()=>{window.addEventListener("keydown",s),i=new ob(t.value),ww(i),i.start(),Lw()}),Ar(()=>{window.removeEventListener("keydown",s),Dw(),i&&i.dispose()});function s(r){var o;r.key!=="h"&&r.key!=="H"||["INPUT","TEXTAREA"].includes((o=document.activeElement)==null?void 0:o.tagName)||Di()}return(r,o)=>(Et(),At("div",{class:Yt(["app",{"mode-mobile":q(e)==="mobile","panels-hidden":q(J).panelsHidden,"patrol-mode":q(J).patrol}])},[C("div",{ref_key:"stage",ref:t,class:"stage"},null,512),o[2]||(o[2]=C("div",{class:"vignette"},null,-1)),q(e)==="mobile"?(Et(),At(Zt,{key:0},[re(lA),re(YA),re(cf)],64)):_e("",!0),q(e)==="mobile"?(Et(),At(Zt,{key:1},[q(J).panelsHidden?(Et(),At("button",{key:0,class:"restore-tip",onClick:o[0]||(o[0]=(...a)=>q(Di)&&q(Di)(...a))},"▣ 显示卡片 · H")):_e("",!0)],64)):(Et(),At(Zt,{key:2},[re(_b),re(Eb),re(Ib),re(gT),q(J).video?(Et(),Qa(Um,{key:0})):_e("",!0),re(AT),re(lT),re(BT),re(cf),re(QT),q(J).panelsHidden?(Et(),At("button",{key:1,class:"restore-tip",onClick:o[1]||(o[1]=(...a)=>q(Di)&&q(Di)(...a))},"▣ 显示卡片 · H")):_e("",!0)],64))],2))}},T2=He(E2,[["__scopeId","data-v-13fad569"]]);g_(T2).mount("#app");
