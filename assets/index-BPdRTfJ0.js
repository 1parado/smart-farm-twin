(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
* @vue/shared v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function nu(n){const t=Object.create(null);for(const e of n.split(","))t[e]=1;return e=>e in t}const be={},gs=[],li=()=>{},td=()=>!1,Ua=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),Na=n=>n.startsWith("onUpdate:"),ke=Object.assign,iu=(n,t)=>{const e=n.indexOf(t);e>-1&&n.splice(e,1)},Lm=Object.prototype.hasOwnProperty,ue=(n,t)=>Lm.call(n,t),Gt=Array.isArray,Wi=n=>xr(n)==="[object Map]",Es=n=>xr(n)==="[object Set]",Gu=n=>xr(n)==="[object Date]",Qt=n=>typeof n=="function",De=n=>typeof n=="string",ci=n=>typeof n=="symbol",xe=n=>n!==null&&typeof n=="object",ed=n=>(xe(n)||Qt(n))&&Qt(n.then)&&Qt(n.catch),nd=Object.prototype.toString,xr=n=>nd.call(n),Dm=n=>xr(n).slice(8,-1),id=n=>xr(n)==="[object Object]",su=n=>De(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,Wr=nu(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Im=1e4,Oa=n=>{let t=Object.create(null),e=0;return(i=>{const s=t[i];return s!==void 0?s:(++e>Im&&(t=Object.create(null),e=1),t[i]=n(i))})},Um=/-\w/g,jn=Oa(n=>n.replace(Um,t=>t.slice(1).toUpperCase())),Nm=/\B([A-Z])/g,Ps=Oa(n=>n.replace(Nm,"-$1").toLowerCase()),sd=Oa(n=>n.charAt(0).toUpperCase()+n.slice(1)),nl=Oa(n=>n?`on${sd(n)}`:""),ri=(n,t)=>!Object.is(n,t),ra=(n,...t)=>{for(let e=0;e<n.length;e++)n[e](...t)},rd=(n,t,e,i=!1)=>{Object.defineProperty(n,t,{configurable:!0,enumerable:!1,writable:i,value:e})},ru=n=>{const t=parseFloat(n);return isNaN(t)?n:t},Om=n=>{const t=De(n)?Number(n):NaN;return isNaN(t)?n:t};let Wu;const Fa=()=>Wu||(Wu=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function ys(n){if(Gt(n)){const t={};for(let e=0;e<n.length;e++){const i=n[e],s=De(i)?km(i):ys(i);if(s)for(const r in s)t[r]=s[r]}return t}else if(De(n)||xe(n))return n}const Fm=/;(?![^(]*\))/g,Bm=/:([^]+)/,zm=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function km(n){const t={};return n.replace(zm,e=>e.startsWith("/*")?"":e).split(Fm).forEach(e=>{if(e){const i=e.split(Bm);i.length>1&&(t[i[0].trim()]=i[1].trim())}}),t}function Jt(n){let t="";if(De(n))t=n;else if(Gt(n))for(let e=0;e<n.length;e++){const i=Jt(n[e]);i&&(t+=i+" ")}else if(xe(n))for(const e in n)n[e]&&(t+=e+" ");return t.trim()}const Hm="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",Vm=nu(Hm);function od(n){return!!n||n===""}function Gm(n,t,e){if(n.length!==t.length)return!1;let i=!0;for(let s=0;i&&s<n.length;s++)i=Yi(n[s],t[s],e);return i}function Xu(n,t,e){if(n.size!==t.size)return!1;const i=Array.from(t),s=new Uint8Array(i.length);for(const r of n){let o=-1;for(let a=0;a<i.length;a++)if(!s[a]&&Yi(r,i[a],e)){o=a;break}if(o<0)return!1;s[o]=1}return!0}function Wm(n,t,e){let i=Wi(n),s=Wi(t);if(i||s||(i=Es(n),s=Es(t),i||s))return i&&s?Xu(n,t,e):!1;const r=Object.keys(n).length,o=Object.keys(t).length;if(r!==o)return!1;for(const a in n){const l=ue(n,a),u=ue(t,a);if(l&&!u||!l&&u||!Yi(n[a],t[a],e))return!1}return Yu(n)===Yu(t)}function $u(n,t,e,i){e||(e=[new Map,new Map]);const[s,r]=e;if(s.has(n)||r.has(t))return s.get(n)===t&&r.get(t)===n;s.set(n,t),r.set(t,n);const o=i(n,t,e);return s.delete(n),r.delete(t),o}function Yi(n,t,e){if(n===t)return!0;let i=Gu(n),s=Gu(t);return i||s?i&&s?n.getTime()===t.getTime():!1:(i=ci(n),s=ci(t),i||s?n===t:(i=Gt(n),s=Gt(t),i||s?i&&s?$u(n,t,e,Gm):!1:(i=xe(n),s=xe(t),i||s?!i||!s?!1:$u(n,t,e,Wm):String(n)===String(t))))}function Xm(n,t){return n.findIndex(e=>Yi(e,t))}function Yu(n){return Object.getPrototypeOf(n)===null&&n[Symbol.toPrimitive]==null&&typeof n.toString!="function"&&typeof n.valueOf!="function"?xr(n):String(n)}const ad=n=>!!(n&&n.__v_isRef===!0),yt=n=>De(n)?n:n==null?"":Gt(n)||xe(n)&&(n.toString===nd||!Qt(n.toString))?ad(n)?yt(n.value):JSON.stringify(n,ld,2):String(n),ld=(n,t)=>ad(t)?ld(n,t.value):Wi(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[i,s],r)=>(e[il(i,r)+" =>"]=s,e),{})}:Es(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>il(e))}:ci(t)?il(t):xe(t)&&!Gt(t)&&!id(t)?String(t):t,il=(n,t="")=>{var e;return ci(n)?`Symbol(${(e=n.description)!=null?e:t})`:n};/**
* @vue/reactivity v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Be;class cd{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&Be&&(Be.active?(this.parent=Be,this.index=(Be.scopes||(Be.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,e;if(this.scopes){const i=this.scopes.slice();for(t=0,e=i.length;t<e;t++)i[t].pause()}for(t=0,e=this.effects.length;t<e;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,e;if(this.scopes){const s=this.scopes.slice();for(t=0,e=s.length;t<e;t++)s[t].resume()}const i=this.effects.slice();for(t=0,e=i.length;t<e;t++)i[t].resume()}}run(t){if(this._active){const e=Be;try{return Be=this,t()}finally{Be=e}}}on(){++this._on===1&&(this.prevScope=Be,Be=this)}off(){if(this._on>0&&--this._on===0){if(Be===this)Be=this.prevScope;else{let t=Be;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let e,i;for(e=0,i=this.effects.length;e<i;e++)this.effects[e].stop();for(this.effects.length=0,e=0,i=this.cleanups.length;e<i;e++)this.cleanups[e]();if(this.cleanups.length=0,this.scopes){const s=this.scopes.slice();for(e=0,i=s.length;e<i;e++)s[e].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function ud(){return Be}function $m(n,t=!1){Be&&(Be.active?Be.cleanups.push(n):n())}let Re;const sl=new WeakSet;class hd{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Be&&(Be.active?Be.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,sl.has(this)&&(sl.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||dd(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,qu(this),pd(this);const t=Re,e=Kn;Re=this,Kn=!0;try{return this.fn()}finally{md(this),Re=t,Kn=e,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)lu(t);this.deps=this.depsTail=void 0,qu(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?sl.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Jl(this)&&this.run()}get dirty(){return Jl(this)}}let fd=0,Xr,$r;function dd(n,t=!1){if(n.flags|=8,t){n.next=$r,$r=n;return}n.next=Xr,Xr=n}function ou(){fd++}function au(){if(--fd>0)return;if($r){let t=$r;for($r=void 0;t;){const e=t.next;t.next=void 0,t.flags&=-9,t=e}}let n;for(;Xr;){let t=Xr;for(Xr=void 0;t;){const e=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(i){n||(n=i)}t=e}}if(n)throw n}function pd(n){for(let t=n.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function md(n){let t,e=n.depsTail,i=e;for(;i;){const s=i.prevDep;i.version===-1?(i===e&&(e=s),lu(i),Ym(i)):t=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=s}n.deps=t,n.depsTail=e}function Jl(n){for(let t=n.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(gd(t.dep.computed)||t.dep.version!==t.version))return!0;return!!n._dirty}function gd(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===io)||(n.globalVersion=io,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!Jl(n))))return;n.flags|=2;const t=n.dep,e=Re,i=Kn;Re=n,Kn=!0;try{pd(n);const s=n.fn(n._value);(t.version===0||ri(s,n._value))&&(n.flags|=128,n._value=s,t.version++)}catch(s){throw t.version++,s}finally{Re=e,Kn=i,md(n),n.flags&=-3}}function lu(n,t=!1){const{dep:e,prevSub:i,nextSub:s}=n;if(i&&(i.nextSub=s,n.prevSub=void 0),s&&(s.prevSub=i,n.nextSub=void 0),e.subs===n&&(e.subs=i,!i&&e.computed)){e.computed.flags&=-5;for(let r=e.computed.deps;r;r=r.nextDep)lu(r,!0)}!t&&!--e.sc&&e.map&&e.map.delete(e.key)}function Ym(n){const{prevDep:t,nextDep:e}=n;t&&(t.nextDep=e,n.prevDep=void 0),e&&(e.prevDep=t,n.nextDep=void 0)}let Kn=!0;const _d=[];function ui(){_d.push(Kn),Kn=!1}function hi(){const n=_d.pop();Kn=n===void 0?!0:n}function qu(n){const{cleanup:t}=n;if(n.cleanup=void 0,t){const e=Re;Re=void 0;try{t()}finally{Re=e}}}let io=0;class qm{constructor(t,e){this.sub=t,this.dep=e,this.version=e.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class cu{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!Re||!Kn||Re===this.computed)return;let e=this.activeLink;if(e===void 0||e.sub!==Re)e=this.activeLink=new qm(Re,this),Re.deps?(e.prevDep=Re.depsTail,Re.depsTail.nextDep=e,Re.depsTail=e):Re.deps=Re.depsTail=e,vd(e);else if(e.version===-1&&(e.version=this.version,e.nextDep)){const i=e.nextDep;i.prevDep=e.prevDep,e.prevDep&&(e.prevDep.nextDep=i),e.prevDep=Re.depsTail,e.nextDep=void 0,Re.depsTail.nextDep=e,Re.depsTail=e,Re.deps===e&&(Re.deps=i)}return e}trigger(t){this.version++,io++,this.notify(t)}notify(t){ou();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{au()}}}function vd(n){if(n.dep.sc++,n.sub.flags&4){const t=n.dep.computed;if(t&&!n.dep.subs){t.flags|=20;for(let i=t.deps;i;i=i.nextDep)vd(i)}const e=n.dep.subs;e!==n&&(n.prevSub=e,e&&(e.nextSub=n)),n.dep.subs=n}}const Ql=new WeakMap,Ms=Symbol(""),tc=Symbol(""),ur=Symbol("");function Je(n,t,e){if(Kn&&Re){let i=Ql.get(n);i||Ql.set(n,i=new Map);let s=i.get(e);s||(i.set(e,s=new cu),s.map=i,s.key=e),s.track()}}function Ai(n,t,e,i,s,r){const o=Ql.get(n);if(!o){io++;return}const a=l=>{l&&l.trigger()};if(ou(),t==="clear")o.forEach(a);else{const l=Gt(n),u=l&&su(e);if(l&&e==="length"){const c=Number(i);o.forEach((h,f)=>{(f==="length"||f===ur||!ci(f)&&f>=c)&&a(h)})}else switch((e!==void 0||o.has(void 0))&&a(o.get(e)),u&&a(o.get(ur)),t){case"add":l?u&&a(o.get("length")):(a(o.get(Ms)),Wi(n)&&a(o.get(tc)));break;case"delete":l||(a(o.get(Ms)),Wi(n)&&a(o.get(tc)));break;case"set":Wi(n)&&a(o.get(Ms));break}}au()}function Ns(n){const t=ce(n);return t===n||(Je(t,"iterate",ur),An(n))?t:Zn(n)?Ri(n)?t.map(e=>qi(Pn(e))):t.map(qi):t.map(Pn)}function Ba(n){return Je(n=ce(n),"iterate",ur),n}const jm=n=>qi(Pn(n));function Ti(n){return Zn(n)?Ri(n)?jm:qi:Pn}const Km={__proto__:null,[Symbol.iterator](){return rl(this,Symbol.iterator,Ti(this))},concat(...n){return Ns(this).concat(...n.map(t=>Gt(t)?Ns(t):t))},entries(){const n=Ti(this);return rl(this,"entries",t=>(t[1]=n(t[1]),t))},every(n,t){return mi(this,"every",n,t,void 0,arguments)},filter(n,t){return mi(this,"filter",n,t,e=>e.map(Ti(this)),arguments)},find(n,t){return mi(this,"find",n,t,e=>Ti(this)(e),arguments)},findIndex(n,t){return mi(this,"findIndex",n,t,void 0,arguments)},findLast(n,t){return mi(this,"findLast",n,t,e=>Ti(this)(e),arguments)},findLastIndex(n,t){return mi(this,"findLastIndex",n,t,void 0,arguments)},forEach(n,t){return mi(this,"forEach",n,t,void 0,arguments)},includes(...n){return ol(this,"includes",n)},indexOf(...n){return ol(this,"indexOf",n)},join(n){return Ns(this).join(n)},lastIndexOf(...n){return ol(this,"lastIndexOf",n)},map(n,t){return mi(this,"map",n,t,void 0,arguments)},pop(){return Tr(this,"pop")},push(...n){return Tr(this,"push",n)},reduce(n,...t){return Ku(this,"reduce",n,t)},reduceRight(n,...t){return Ku(this,"reduceRight",n,t)},shift(){return Tr(this,"shift")},some(n,t){return mi(this,"some",n,t,void 0,arguments)},splice(...n){return Tr(this,"splice",n)},toReversed(){return Ns(this).toReversed()},toSorted(n){return Ns(this).toSorted(n)},toSpliced(...n){return Ns(this).toSpliced(...n)},unshift(...n){return Tr(this,"unshift",n)},values(){return rl(this,"values",Ti(this))}};function rl(n,t,e){const i=Ba(n),s=i[t],r=s.call(i);if(i!==n&&!An(n)){if(r[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(r));return o.next=()=>ju(r.next(),e),s!==xd[t]&&Object.defineProperties(o,{return:{get(){const a=r.return;return typeof a=="function"?a.bind(r):a}},throw:{get(){const a=r.throw;return typeof a=="function"?a.bind(r):a}}}),o}r._next=r.next,r.next=()=>ju(r._next(),e)}return r}function ju(n,t){return n.done||(n.value=t(n.value)),n}const xd=Array.prototype;function mi(n,t,e,i,s,r){const o=Ba(n),a=o!==n&&!An(n),l=o[t];if(l!==xd[t]){const h=l.apply(n,r);return a?Pn(h):h}let u=e;if(o!==n)if(a){const h=Ti(n);u=function(f,d){return e.call(this,h(f),d,n)}}else e.length>2&&(u=function(h,f){return e.call(this,h,f,n)});const c=l.call(o,u,i);return a&&s?s(c):c}function Ku(n,t,e,i){const s=Ba(n),r=s!==n&&!An(n);let o=e,a=!1;if(s!==n)if(r){const u=Ti(n);a=i.length===0,o=function(c,h,f){return a&&(a=!1,c=u(c)),e.call(this,c,u(h),f,n)}}else e.length>3&&(o=function(u,c,h){return e.call(this,u,c,h,n)});const l=s[t](o,...i);return a?Ti(n)(l):l}function ol(n,t,e){const i=ce(n);Je(i,"iterate",ur);const s=i[t](...e);return(s===-1||s===!1)&&fu(e[0])?(e[0]=ce(e[0]),i[t](...e)):s}function Tr(n,t,e=[]){ui(),ou();const i=ce(n)[t].apply(n,e);return au(),hi(),i}const Zm=nu("__proto__,__v_isRef,__isVue"),yd=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(ci));function Jm(n){ci(n)||(n=String(n));const t=ce(this);return Je(t,"has",n),t.hasOwnProperty(n)}class Md{constructor(t=!1,e=!1){this._isReadonly=t,this._isShallow=e}get(t,e,i){if(e==="__v_skip")return t.__v_skip;const s=this._isReadonly,r=this._isShallow;if(e==="__v_isReactive")return!s;if(e==="__v_isReadonly")return s;if(e==="__v_isShallow")return r;if(e==="__v_raw")return i===(s?r?lg:bd:r?Ed:wd).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(i)?t:void 0;const o=Gt(t);if(!s){let l;if(o&&(l=Km[e]))return l;if(e==="hasOwnProperty")return Jm}const a=Reflect.get(t,e,Qe(t)?t:i);if((ci(e)?yd.has(e):Zm(e))||(s||Je(t,"get",e),r))return a;if(Qe(a)){const l=o&&su(e)?a:a.value;return s&&xe(l)?nc(l):l}return xe(a)?s?nc(a):za(a):a}}class Sd extends Md{constructor(t=!1){super(!1,t)}set(t,e,i,s){let r=t[e];const o=Gt(t)&&su(e);if(!this._isShallow){const u=Zn(r);if(!An(i)&&!Zn(i)&&(r=ce(r),i=ce(i)),!o&&Qe(r)&&!Qe(i))return u||(r.value=i),!0}const a=o?Number(e)<t.length:ue(t,e),l=Reflect.set(t,e,i,Qe(t)?t:s);return t===ce(s)&&l&&(a?ri(i,r)&&Ai(t,"set",e,i):Ai(t,"add",e,i)),l}deleteProperty(t,e){const i=ue(t,e);t[e];const s=Reflect.deleteProperty(t,e);return s&&i&&Ai(t,"delete",e,void 0),s}has(t,e){const i=Reflect.has(t,e);return(!ci(e)||!yd.has(e))&&Je(t,"has",e),i}ownKeys(t){return Je(t,"iterate",Gt(t)?"length":Ms),Reflect.ownKeys(t)}}class Qm extends Md{constructor(t=!1){super(!0,t)}set(t,e){return!0}deleteProperty(t,e){return!0}}const tg=new Sd,eg=new Qm,ng=new Sd(!0);const ec=n=>n,bo=n=>Reflect.getPrototypeOf(n);function ig(n,t,e){return function(...i){const s=this.__v_raw,r=ce(s),o=Wi(r),a=n==="entries"||n===Symbol.iterator&&o,l=n==="keys"&&o,u=s[n](...i),c=e?ec:t?qi:Pn;return!t&&Je(r,"iterate",l?tc:Ms),ke(Object.create(u),{next(){const{value:h,done:f}=u.next();return f?{value:h,done:f}:{value:a?[c(h[0]),c(h[1])]:c(h),done:f}}})}}function To(n){return function(...t){return n==="delete"?!1:n==="clear"?void 0:this}}function sg(n,t){const e={get(s){const r=this.__v_raw,o=ce(r),a=ce(s);n||(ri(s,a)&&Je(o,"get",s),Je(o,"get",a));const{has:l}=bo(o),u=t?ec:n?qi:Pn;if(l.call(o,s))return u(r.get(s));if(l.call(o,a))return u(r.get(a));r!==o&&r.get(s)},get size(){const s=this.__v_raw;return!n&&Je(ce(s),"iterate",Ms),s.size},has(s){const r=this.__v_raw,o=ce(r),a=ce(s);return n||(ri(s,a)&&Je(o,"has",s),Je(o,"has",a)),s===a?r.has(s):r.has(s)||r.has(a)},forEach(s,r){const o=this,a=o.__v_raw,l=ce(a),u=t?ec:n?qi:Pn;return!n&&Je(l,"iterate",Ms),a.forEach((c,h)=>s.call(r,u(c),u(h),o))}};return ke(e,n?{add:To("add"),set:To("set"),delete:To("delete"),clear:To("clear")}:{add(s){const r=ce(this),o=bo(r),a=ce(s),l=!t&&!An(s)&&!Zn(s)?a:s;return o.has.call(r,l)||ri(s,l)&&o.has.call(r,s)||ri(a,l)&&o.has.call(r,a)||(r.add(l),Ai(r,"add",l,l)),this},set(s,r){!t&&!An(r)&&!Zn(r)&&(r=ce(r));const o=ce(this),{has:a,get:l}=bo(o);let u=a.call(o,s);u||(s=ce(s),u=a.call(o,s));const c=l.call(o,s);return o.set(s,r),u?ri(r,c)&&Ai(o,"set",s,r):Ai(o,"add",s,r),this},delete(s){const r=ce(this),{has:o,get:a}=bo(r);let l=o.call(r,s);l||(s=ce(s),l=o.call(r,s)),a&&a.call(r,s);const u=r.delete(s);return l&&Ai(r,"delete",s,void 0),u},clear(){const s=ce(this),r=s.size!==0,o=s.clear();return r&&Ai(s,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(s=>{e[s]=ig(s,n,t)}),e}function uu(n,t){const e=sg(n,t);return(i,s,r)=>s==="__v_isReactive"?!n:s==="__v_isReadonly"?n:s==="__v_isShallow"?t:s==="__v_raw"?i:Reflect.get(ue(e,s)&&s in i?e:i,s,r)}const rg={get:uu(!1,!1)},og={get:uu(!1,!0)},ag={get:uu(!0,!1)};const wd=new WeakMap,Ed=new WeakMap,bd=new WeakMap,lg=new WeakMap;function cg(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function za(n){return Zn(n)?n:hu(n,!1,tg,rg,wd)}function ug(n){return hu(n,!1,ng,og,Ed)}function nc(n){return hu(n,!0,eg,ag,bd)}function hu(n,t,e,i,s){if(!xe(n)||n.__v_raw&&!(t&&n.__v_isReactive)||n.__v_skip||!Object.isExtensible(n))return n;const r=s.get(n);if(r)return r;const o=cg(Dm(n));if(o===0)return n;const a=new Proxy(n,o===2?i:e);return s.set(n,a),a}function Ri(n){return Zn(n)?Ri(n.__v_raw):!!(n&&n.__v_isReactive)}function Zn(n){return!!(n&&n.__v_isReadonly)}function An(n){return!!(n&&n.__v_isShallow)}function fu(n){return n?!!n.__v_raw:!1}function ce(n){const t=n&&n.__v_raw;return t?ce(t):n}function hg(n){return!ue(n,"__v_skip")&&Object.isExtensible(n)&&rd(n,"__v_skip",!0),n}const Pn=n=>xe(n)?za(n):n,qi=n=>xe(n)?nc(n):n;function Qe(n){return n?n.__v_isRef===!0:!1}function bs(n){return fg(n,!1)}function fg(n,t){return Qe(n)?n:new dg(n,t)}class dg{constructor(t,e){this.dep=new cu,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=e?t:ce(t),this._value=e?t:Pn(t),this.__v_isShallow=e}get value(){return this.dep.track(),this._value}set value(t){const e=this._rawValue,i=this.__v_isShallow||An(t)||Zn(t);t=i?t:ce(t),ri(t,e)&&(this._rawValue=t,this._value=i?t:Pn(t),this.dep.trigger())}}function Z(n){return Qe(n)?n.value:n}const pg={get:(n,t,e)=>t==="__v_raw"?n:Z(Reflect.get(n,t,e)),set:(n,t,e,i)=>{const s=n[t];return Qe(s)&&!Qe(e)?(s.value=e,!0):Reflect.set(n,t,e,i)}};function Td(n){return Ri(n)?n:new Proxy(n,pg)}class mg{constructor(t,e,i){this.fn=t,this.setter=e,this._value=void 0,this.dep=new cu(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=io-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!e,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&Re!==this)return dd(this,!0),!0}get value(){const t=this.dep.track();return gd(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function gg(n,t,e=!1){let i,s;return Qt(n)?i=n:(i=n.get,s=n.set),new mg(i,s,e)}const Ao={},ma=new WeakMap;let us;function _g(n,t=!1,e=us){if(e){let i=ma.get(e);i||ma.set(e,i=[]),i.push(n)}}function vg(n,t,e=be){const{immediate:i,deep:s,once:r,scheduler:o,augmentJob:a,call:l,onStop:u}=e,c=P=>s?P:An(P)||s===!1||s===0?ti(P,1):ti(P);let h,f,d,g,_=!1,m=!1;if(Qe(n)?(f=()=>n.value,_=An(n)):Ri(n)?(f=()=>c(n),_=!0):Gt(n)?(m=!0,_=n.some(P=>Ri(P)||An(P)),f=()=>n.map(P=>{if(Qe(P))return P.value;if(Ri(P))return c(P);if(Qt(P))return l?l(P,2):P()})):Qt(n)?t?f=l?()=>l(n,2):n:f=()=>{if(d){ui();try{d()}finally{hi()}}const P=us;us=h;try{return l?l(n,3,[g]):n(g)}finally{us=P}}:f=li,t&&s){const P=f,T=s===!0?1/0:s;f=()=>ti(P(),m?T+1:T)}const p=ud(),E=()=>{h.stop(),p&&p.active&&iu(p.effects,h)};let S=!1;if(r&&t){const P=t;t=(...T)=>{S=!0;try{return P(...T)}finally{E()}}}let x=m?new Array(n.length).fill(Ao):Ao;const U=P=>{if(!(S||!(h.flags&1)||!h.dirty&&!P))if(t){const T=h.run();if(P||s||_||(m?T.some((L,w)=>ri(L,x[w])):ri(T,x))){const L=us;ui();try{d&&d(),us=h;const w=[T,x===Ao?void 0:m&&x[0]===Ao?[]:x,g];x=T,l?l(t,3,w):t(...w)}finally{us=L,hi()}}}else h.run()};return a&&a(U),h=new hd(f),h.scheduler=o?()=>o(U,!1):U,g=P=>_g(P,!1,h),d=h.onStop=()=>{const P=ma.get(h);if(P){if(l)l(P,4);else for(const T of P)T();ma.delete(h)}},u&&(h.onStop=()=>{d(),u()}),t?i?U(!0):x=h.run():o?o(U.bind(null,!0),!0):h.run(),E.pause=h.pause.bind(h),E.resume=h.resume.bind(h),E.stop=E,E}function ti(n,t=1/0,e){if(t<=0||!xe(n)||n.__v_skip||(e=e||new Map,(e.get(n)||0)>=t))return n;if(e.set(n,t),t--,Qe(n))ti(n.value,t,e);else if(Gt(n))if(Ri(n)&&!Zn(n)&&!An(n)){const i=ce(n);Je(i,"iterate",ur);for(let s=0;s<i.length;s++){const r=i[s];ti(Qe(r)?r:Pn(r),t,e)}}else for(let i=0;i<n.length;i++)ti(n[i],t,e);else if(Es(n)||Wi(n))n.forEach(i=>{ti(i,t,e)});else if(id(n)){for(const s in n)ti(n[s],t,e);const i=ce(n);for(const s of Object.getOwnPropertySymbols(i))Object.prototype.propertyIsEnumerable.call(i,s)&&ti(n[s],t,e)}return n}/**
* @vue/runtime-core v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function xo(n,t,e,i){try{return i?n(...i):n()}catch(s){ka(s,t,e)}}function zn(n,t,e,i){if(Qt(n)){const s=xo(n,t,e,i);return s&&ed(s)&&s.catch(r=>{ka(r,t,e,void 0,!0)}),s}if(Gt(n)){const s=[];for(let r=0;r<n.length;r++)s.push(zn(n[r],t,e,i));return s}}function ka(n,t,e,i=!0,s=!1){const r=t?t.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:a}=t&&t.appContext.config||be;if(t){let l=t.parent;const u=t.proxy,c=`https://vuejs.org/error-reference/#runtime-${e}`;for(;l;){const h=l.ec;if(h&&!l.isUnmounted&&(!s||l.scope.active)){for(let f=0;f<h.length;f++)if(h[f](n,u,c)===!1)return}l=l.parent}if(o){ui(),xo(o,null,10,[n,u,c]),hi();return}}xg(n,e,r,i,a)}function xg(n,t,e,i=!0,s=!1){if(s)throw n;console.error(n)}const un=[];let $n=-1;const ei=[];let Hi=null,Js=0;const Ad=Promise.resolve();let ga=null;function Cd(n){const t=ga||Ad;return n?t.then(this?n.bind(this):n):t}function yg(n){let t=$n+1,e=un.length;for(;t<e;){const i=t+e>>>1,s=un[i],r=so(s);r<n||r===n&&s.flags&2?t=i+1:e=i}return t}function Ha(n){if(!(n.flags&1)){const t=so(n),e=un[un.length-1];!e||!(n.flags&2)&&t>=so(e)?un.push(n):un.splice(yg(t),0,n),n.flags|=1,Rd()}}function Rd(){ga||(ga=Ad.then(Dd))}function Mg(n){if(!Gt(n))Hi&&n.id===-1?Hi.splice(Js+1,0,n):n.flags&1||(ei.push(n),n.flags|=1);else for(let t=0;t<n.length;t++)ei.push(n[t]);Rd()}function Pd(n,t,e,i=$n+1){for(;i<un.length;i++){const s=un[i];if(s&&s.flags&2){if(n&&s.id!==n.uid||t!==void 0&&!(s.id>=t))continue;un.splice(i,1),i=n?i-1:$n,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function Ld(n,t,e=0){if(ei.length){let i=ei,s=0;if(t){i=[];for(let o=0;o<ei.length;o++){const a=ei[o];(a.i!==void 0?!a.i||a.i.uid<e:t.has(a))?ei[s++]=a:i.push(a)}}const r=[...new Set(i)].sort((o,a)=>so(o)-so(a));if(ei.length=s,Hi){for(let o=0;o<r.length;o++)Hi.push(r[o]);return}for(Hi=r,Js=0;Js<Hi.length;Js++){const o=Hi[Js];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}Hi=null,Js=0}}let al=!1;function Sg(n,t){if(al){n();return}const e=t===void 0?void 0:new Set(ei);n(),al=!0;try{Pd(void 0,t),Ld(void 0,e,t)}finally{al=!1}}const so=n=>n.id==null?n.flags&2?-1:1/0:n.id;function Dd(n){try{for($n=0;$n<un.length;$n++){const t=un[$n];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),xo(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;$n<un.length;$n++){const t=un[$n];t&&(t.flags&=-2)}$n=-1,un.length=0,Ld(),ga=null,(un.length||ei.length)&&Dd()}}let Fn=null,Id=null;function _a(n){const t=Fn;return Fn=n,Id=n&&n.type.__scopeId||null,t}function Ud(n,t=Fn,e){if(!t||n._n)return n;const i=(...s)=>{i._d&&Ma(-1);const r=_a(t),o=ws.length;let a;try{a=n(...s)}finally{for(let l=ws.length;l>o;l--)op();_a(r),i._d&&Ma(1)}return a};return i._n=!0,i._c=!0,i._d=!0,i}function Qn(n,t){if(Fn===null)return n;const e=Ya(Fn),i=n.dirs||(n.dirs=[]);for(let s=0;s<t.length;s++){const r=t[s];let o=r[0];const a=r[1],l=r[2],u=r[3]===void 0?be:r[3];o&&(Qt(o)&&(o={mounted:o,updated:o}),o.deep&&ti(a),i.push({dir:o,instance:e,value:a,oldValue:void 0,arg:l,modifiers:u}))}return n}function Qi(n,t,e,i){let s=n;if(i==="beforeMount")n._mount=n;else if(i==="beforeUpdate"){const a=t&&t._mount;a&&(a._latest=n,n._mount=a)}else if(i==="mounted"){const a=n._latest;n._mount=n._latest=void 0,a&&(s=a,a._mount=void 0)}const r=s.dirs,o=t&&t.dirs;for(let a=0;a<r.length;a++){let l=r[a];o?l.oldValue=o[a].value:i==="mounted"&&l.oldValue!==void 0&&(l=ke({},l,{oldValue:void 0}));let u=l.dir[i];u&&(ui(),zn(u,e,8,[n.el,l,s,t]),hi())}}function wg(n,t){if(hn){let e=hn.provides;const i=hn.parent&&hn.parent.provides;i===e&&(e=hn.provides=Object.create(i)),e[n]=t}}function oa(n,t,e=!1){const i=hp();if(i||rr){let s=rr?rr._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(s&&n in s)return s[n];if(arguments.length>1)return e&&Qt(t)?t.call(i&&i.proxy):t}}const Eg=Symbol.for("v-scx"),bg=()=>oa(Eg);function ll(n,t,e){return Nd(n,t,e)}function Nd(n,t,e=be){const{immediate:i,deep:s,flush:r,once:o}=e,a=ke({},e),l=t&&i||!t&&r!=="post";let u;if(uo){if(r==="sync"){const g=bg();u=g.__watcherHandles||(g.__watcherHandles=[])}else if(!l){const g=()=>{};return g.stop=li,g.resume=li,g.pause=li,g}}let c=hn,h;if(c&&ud()!==c.scope)if(c.scope.active){const g=c.scope.run(()=>new cd);g.run(()=>$m(()=>Promise.resolve().then(()=>{c=null,h&&(h.i=null)}))),a.onStop=()=>g.stop()}else c=null;a.call=(g,_,m)=>zn(g,c,_,m);let f=!1;r==="post"?a.scheduler=g=>{g.i=c,ln(g,c&&c.suspense)}:r!=="sync"&&(f=!0,a.scheduler=(g,_)=>{_?g():Ha(g)}),a.augmentJob=g=>{h=g,t&&(g.flags|=4),f&&(g.flags|=2,c&&(g.id=c.uid,g.i=c))};const d=vg(n,t,a);return uo&&(u?u.push(d):l&&d()),d}function Tg(n,t,e){const i=this.proxy,s=De(n)?n.includes(".")?Od(i,n):()=>i[n]:n.bind(i,i);let r;Qt(t)?r=t:(r=t.handler,e=t);const o=yo(this),a=Nd(s,r.bind(i),e);return o(),a}function Od(n,t){const e=t.split(".");return()=>{let i=n;for(let s=0;s<e.length&&i;s++)i=i[e[s]];return i}}const Ag=Symbol("_vte"),Va=n=>n.__isTeleport,bn=Symbol("_leaveCb"),Ar=Symbol("_enterCb");function Cg(){const n={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return yr(()=>{n.isMounted=!0}),Mr(()=>{n.isUnmounting=!0}),n}const In=[Function,Array],Fd={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:In,onEnter:In,onAfterEnter:In,onEnterCancelled:In,onBeforeLeave:In,onLeave:In,onAfterLeave:In,onLeaveCancelled:In,onBeforeAppear:In,onAppear:In,onAfterAppear:In,onAppearCancelled:In},Rg={name:"BaseTransition",props:Fd,setup(n,{slots:t}){const e=hp(),i=Cg();return()=>{const s=t.default&&kd(t.default(),!0),r=s&&s.length?Bd(s):e.subTree?Bn():void 0;if(!r)return;const o=ce(n),{mode:a}=o;if(i.isLeaving)return cl(r);const l=va(r);if(!l)return cl(r);const u=ic(l,o,i,e);l.type!==sn&&Ss(l,u);let c=e.subTree&&va(e.subTree);if(c&&c.type!==sn&&!fs(c,l)&&ro(e.subTree)){let h=ic(c,o,i,e);if(Ss(c,h),a==="out-in"&&l.type!==sn)return i.isLeaving=!0,h.afterLeave=()=>{if(i.isLeaving=!1,!(e.job.flags&8))if(e.effect.flags&2){const f=()=>{e.job.flags&8||e.update()};f.i=e,Ha(f)}else e.update();delete h.afterLeave,c=void 0},cl(r);a==="in-out"&&l.type!==sn?h.delayLeave=(f,d,g)=>{const _=zd(i,c);_[String(c.key)]=c,f[bn]=()=>{d(),f[bn]=void 0,delete u.delayedLeave,delete h.delayLeave,c=void 0},u.delayedLeave=()=>{g(),delete u.delayedLeave,delete h.delayLeave,c=void 0}}:c=void 0}else c&&(c=void 0);return r}}};function Bd(n){let t=n[0];if(n.length>1){for(const e of n)if(e.type!==sn){t=e;break}}return t}const Pg=Rg;function zd(n,t){const{leavingVNodes:e}=n;let i=e.get(t.type);return i||(i=Object.create(null),e.set(t.type,i)),i}function ic(n,t,e,i){const{appear:s,mode:r,persisted:o=!1,onBeforeEnter:a,onEnter:l,onAfterEnter:u,onEnterCancelled:c,onBeforeLeave:h,onLeave:f,onAfterLeave:d,onLeaveCancelled:g,onBeforeAppear:_,onAppear:m,onAfterAppear:p,onAppearCancelled:E}=t,S=String(n.key),x=zd(e,n),U=(L,w)=>{L&&zn(L,i,9,w)},P=(L,w)=>{const M=w[1];U(L,w),Gt(L)?L.every(N=>N.length<=1)&&M():L.length<=1&&M()},T={mode:r,persisted:o,beforeEnter(L){let w=a;if(!e.isMounted)if(s)w=_||a;else return;L[bn]&&L[bn](!0);const M=x[S];if(M&&fs(n,M)){let N=M.el[bn];if(!N){const z=ro(M);N=z&&z.el[bn]}N&&N()}U(w,[L])},enter(L){if(L[bn]){T.delayedLeave&&T.delayedLeave();return}let w=l,M=u,N=c;if(!e.isMounted)if(s)w=m||l,M=p||u,N=E||c;else return;let z=!1;L[Ar]=st=>{z||(z=!0,st?U(N,[L]):U(M,[L]),T.delayedLeave&&T.delayedLeave(),L[Ar]=void 0)};const X=L[Ar].bind(null,!1);w?P(w,[L,X]):X()},leave(L,w){const M=String(n.key);if(L[Ar]&&L[Ar](!0),e.isUnmounting)return w();U(h,[L]);let N=!1;L[bn]=X=>{N||(N=!0,w(),X?U(g,[L]):U(d,[L]),L[bn]=void 0,x[M]===n&&delete x[M])};const z=L[bn].bind(null,!1);x[M]=n,f?P(f,[L,z]):z()},clone(L){const w=ic(L,t,e,i);return w.afterLeave=()=>{T.afterLeave&&T.afterLeave()},w.delayLeave=(M,N,z)=>{T.delayLeave?T.delayLeave(M,N,z):z()},w.delayedLeave=()=>{T.delayedLeave&&T.delayedLeave()},w}};return T}function cl(n){if(Ga(n))return n=ji(n),n.children=null,n}function va(n){if(!Ga(n))return Va(n.type)&&n.children?Bd(n.children):n;if(n.component)return n.component.subTree;const{shapeFlag:t,children:e}=n;if(e){if(t&16)return e[0];if(t&32&&Qt(e.default))return e.default()}}function Ss(n,t){if(n.shapeFlag&6&&n.component){n.transition=t;const e=n.component.subTree;Ss(Va(e.type)&&va(e)||e,t)}else if(n.shapeFlag&128){const e=n.suspense;if(e){const i=e.isHydrating?e.pendingBranch:e.activeBranch;i&&Ss(i,t.clone(i))}else n.ssContent.transition=t.clone(n.ssContent),n.ssFallback.transition=t.clone(n.ssFallback)}else if(n.transition=t,n.type===he&&Gt(n.children)){const e=Yd(n.children,!1);e&&Ss(e,t)}}function kd(n,t=!1,e){let i=[],s=0;for(let r=0;r<n.length;r++){let o=n[r];const a=e==null?o.key:String(e)+String(o.key!=null?o.key:r);o.type===he?(o.patchFlag&128&&s++,i=i.concat(kd(o.children,t,a))):(t||o.type!==sn)&&i.push(a!=null?ji(o,{key:a}):o)}if(s>1)for(let r=0;r<i.length;r++)i[r].patchFlag=-2;return i}function ro(n){if(n.component)return ro(n.component.subTree);if(n.type===he){const t=Gt(n.children)&&Yd(n.children,!1);return t?ro(t):void 0}if(n.type!==sn)return n}function Hd(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function Zu(n,t){let e;return!!((e=Object.getOwnPropertyDescriptor(n,t))&&!e.configurable)}const xa=new WeakMap;function Yr(n,t,e,i,s=!1){if(Gt(n)){n.forEach((_,m)=>Yr(_,t&&(Gt(t)?t[m]:t),e,i,s));return}if(qr(i)&&!s){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&Yr(n,t,e,i.component.subTree);return}const r=i.shapeFlag&4?Ya(i.component):i.el,o=s?null:r,{i:a,r:l}=n,u=t&&t.r,c=a.refs===be?a.refs={}:a.refs,h=a.setupState,f=ce(h),d=h===be?td:_=>Zu(c,_)?!1:ue(f,_),g=(_,m)=>!(m&&Zu(c,m));if(u!=null&&u!==l){if(Ju(t),De(u))c[u]=null,d(u)&&(h[u]=null);else if(Qe(u)){const _=t;g(u,_.k)&&(u.value=null),_.k&&(c[_.k]=null)}}if(Qt(l))xo(l,a,12,[o,c]);else{const _=De(l),m=Qe(l);if(_||m){const p=()=>{if(n.f){const E=_?d(l)?h[l]:c[l]:g()||!n.k?l.value:c[n.k];if(s)Gt(E)&&iu(E,r);else if(Gt(E))E.includes(r)||E.push(r);else if(_)c[l]=[r],d(l)&&(h[l]=c[l]);else{const S=[r];g(l,n.k)&&(l.value=S),n.k&&(c[n.k]=S)}}else _?(c[l]=o,d(l)&&(h[l]=o)):m&&(g(l,n.k)&&(l.value=o),n.k&&(c[n.k]=o))};if(o){const E=()=>{p(),xa.delete(n)};E.id=-1,xa.set(n,E),ln(E,e)}else Ju(n),p()}}}function Ju(n){const t=xa.get(n);t&&(t.flags|=8,xa.delete(n))}Fa().requestIdleCallback;Fa().cancelIdleCallback;const qr=n=>!!n.type.__asyncLoader,Ga=n=>n.type.__isKeepAlive;function Lg(n,t){Vd(n,"a",t)}function Dg(n,t){Vd(n,"da",t)}function Vd(n,t,e=hn){const i=n.__wdc||(n.__wdc=()=>{let s=e;for(;s;){if(s.isDeactivated)return;s=s.parent}return n()});if(oo(t,i,e),e){let s=e.parent;for(;s&&s.parent;)Ga(s.parent.vnode)&&Ig(i,t,e,s),s=s.parent}}function Ig(n,t,e,i){const s=oo(t,n,i,!0),r=oo("um",()=>iu(i[t],s),e);r.flags=16}function oo(n,t,e=hn,i=!1){if(e){const s=e[n]||(e[n]=[]),r=t.__weh||(t.__weh=(...o)=>{ui();const a=yo(e),l=zn(t,e,n,o);return a(),hi(),l});return i?s.unshift(r):s.push(r),r}}const Ii=n=>(t,e=hn)=>{(!uo||n==="sp")&&oo(n,(...i)=>t(...i),e)},Ug=Ii("bm"),yr=Ii("m"),Ng=Ii("bu"),Og=Ii("u"),Mr=Ii("bum"),Fg=Ii("um"),Bg=Ii("sp"),zg=Ii("rtg"),kg=Ii("rtc");function Hg(n,t=hn){oo("ec",n,t)}const Vg=Symbol.for("v-ndc");function xn(n,t,e,i){let s;const r=e,o=Gt(n);if(o||De(n)){const a=o&&Ri(n);let l=!1,u=!1;a&&(l=!An(n),u=Zn(n),n=Ba(n)),s=new Array(n.length);for(let c=0,h=n.length;c<h;c++)s[c]=t(l?u?qi(Pn(n[c])):Pn(n[c]):n[c],c,void 0,r)}else if(typeof n=="number")if(!Number.isInteger(n)||n<0)s=[];else{s=new Array(n);for(let a=0;a<n;a++)s[a]=t(a+1,a,void 0,r)}else if(xe(n))if(n[Symbol.iterator])s=Array.from(n,(a,l)=>t(a,l,void 0,r));else{const a=Object.keys(n);s=new Array(a.length);for(let l=0,u=a.length;l<u;l++){const c=a[l];s[l]=t(n[c],c,l,r)}}else s=[];return s}const sc=n=>n?fp(n)?Ya(n):sc(n.parent):null,jr=ke(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>sc(n.parent),$root:n=>sc(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>Wd(n),$forceUpdate:n=>n.f||(n.f=()=>{Ha(n.update)}),$nextTick:n=>n.n||(n.n=Cd.bind(n.proxy)),$watch:n=>Tg.bind(n)}),ul=(n,t)=>n!==be&&!n.__isScriptSetup&&ue(n,t),Gg={get({_:n},t){if(t==="__v_skip")return!0;const{ctx:e,setupState:i,data:s,props:r,accessCache:o,type:a,appContext:l}=n;if(t[0]!=="$"){const f=o[t];if(f!==void 0)switch(f){case 1:return i[t];case 2:return s[t];case 4:return e[t];case 3:return r[t]}else{if(ul(i,t))return o[t]=1,i[t];if(s!==be&&ue(s,t))return o[t]=2,s[t];if(ue(r,t))return o[t]=3,r[t];if(e!==be&&ue(e,t))return o[t]=4,e[t];rc&&(o[t]=0)}}const u=jr[t];let c,h;if(u)return t==="$attrs"&&Je(n.attrs,"get",""),u(n);if((c=a.__cssModules)&&(c=c[t]))return c;if(e!==be&&ue(e,t))return o[t]=4,e[t];if(h=l.config.globalProperties,ue(h,t))return h[t]},set({_:n},t,e){const{data:i,setupState:s,ctx:r}=n;return ul(s,t)?(s[t]=e,!0):i!==be&&ue(i,t)?(i[t]=e,!0):ue(n.props,t)||t[0]==="$"&&t.slice(1)in n?!1:(r[t]=e,!0)},has({_:{data:n,setupState:t,accessCache:e,ctx:i,appContext:s,props:r,type:o}},a){let l;return!!(e[a]||n!==be&&a[0]!=="$"&&ue(n,a)||ul(t,a)||ue(r,a)||ue(i,a)||ue(jr,a)||ue(s.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(n,t,e){return e.get!=null?n._.accessCache[t]=0:ue(e,"value")&&this.set(n,t,e.value,null),Reflect.defineProperty(n,t,e)}};function Qu(n){return Gt(n)?n.reduce((t,e)=>(t[e]=null,t),{}):n}let rc=!0;function Wg(n){const t=Wd(n),e=n.proxy,i=n.ctx;rc=!1,t.beforeCreate&&th(t.beforeCreate,n,"bc");const{data:s,computed:r,methods:o,watch:a,provide:l,inject:u,created:c,beforeMount:h,mounted:f,beforeUpdate:d,updated:g,activated:_,deactivated:m,beforeDestroy:p,beforeUnmount:E,destroyed:S,unmounted:x,render:U,renderTracked:P,renderTriggered:T,errorCaptured:L,serverPrefetch:w,expose:M,inheritAttrs:N,components:z,directives:X,filters:st}=t;if(u&&Xg(u,i,null),o)for(const J in o){const $=o[J];Qt($)&&(i[J]=$.bind(e))}if(s){const J=s.call(e,e);xe(J)&&(n.data=za(J))}if(rc=!0,r)for(const J in r){const $=r[J],pt=Qt($)?$.bind(e,e):Qt($.get)?$.get.bind(e,e):li,wt=!Qt($)&&Qt($.set)?$.set.bind(e):li,Et=vn({get:pt,set:wt});Object.defineProperty(i,J,{enumerable:!0,configurable:!0,get:()=>Et.value,set:ft=>Et.value=ft})}if(a)for(const J in a)Gd(a[J],i,e,J);if(l){const J=Qt(l)?l.call(e):l;Reflect.ownKeys(J).forEach($=>{wg($,J[$])})}c&&th(c,n,"c");function H(J,$){Gt($)?$.forEach(pt=>J(pt.bind(e))):$&&J($.bind(e))}if(H(Ug,h),H(yr,f),H(Ng,d),H(Og,g),H(Lg,_),H(Dg,m),H(Hg,L),H(kg,P),H(zg,T),H(Mr,E),H(Fg,x),H(Bg,w),Gt(M))if(M.length){const J=n.exposed||(n.exposed={});M.forEach($=>{Object.defineProperty(J,$,{get:()=>e[$],set:pt=>e[$]=pt,enumerable:!0})})}else n.exposed||(n.exposed={});U&&n.render===li&&(n.render=U),N!=null&&(n.inheritAttrs=N),z&&(n.components=z),X&&(n.directives=X),w&&Hd(n)}function Xg(n,t,e=li){Gt(n)&&(n=oc(n));for(const i in n){const s=n[i];let r;xe(s)?"default"in s?r=oa(s.from||i,s.default,!0):r=oa(s.from||i):r=oa(s),Qe(r)?Object.defineProperty(t,i,{enumerable:!0,configurable:!0,get:()=>r.value,set:o=>r.value=o}):t[i]=r}}function th(n,t,e){zn(Gt(n)?n.map(i=>i.bind(t.proxy)):n.bind(t.proxy),t,e)}function Gd(n,t,e,i){let s=i.includes(".")?Od(e,i):()=>e[i];if(De(n)){const r=t[n];Qt(r)&&ll(s,r)}else if(Qt(n))ll(s,n.bind(e));else if(xe(n))if(Gt(n))n.forEach(r=>Gd(r,t,e,i));else{const r=Qt(n.handler)?n.handler.bind(e):t[n.handler];Qt(r)&&ll(s,r,n)}}function Wd(n){const t=n.type,{mixins:e,extends:i}=t,{mixins:s,optionsCache:r,config:{optionMergeStrategies:o}}=n.appContext,a=r.get(t);let l;return a?l=a:!s.length&&!e&&!i?l=t:(l={},s.length&&s.forEach(u=>ya(l,u,o,!0)),ya(l,t,o)),xe(t)&&r.set(t,l),l}function ya(n,t,e,i=!1){const{mixins:s,extends:r}=t;r&&ya(n,r,e,!0),s&&s.forEach(o=>ya(n,o,e,!0));for(const o in t)if(!(i&&o==="expose")){const a=$g[o]||e&&e[o];n[o]=a?a(n[o],t[o]):t[o]}return n}const $g={data:eh,props:nh,emits:nh,methods:Hr,computed:Hr,beforeCreate:on,created:on,beforeMount:on,mounted:on,beforeUpdate:on,updated:on,beforeDestroy:on,beforeUnmount:on,destroyed:on,unmounted:on,activated:on,deactivated:on,errorCaptured:on,serverPrefetch:on,components:Hr,directives:Hr,watch:qg,provide:eh,inject:Yg};function eh(n,t){return t?n?function(){return ke(Qt(n)?n.call(this,this):n,Qt(t)?t.call(this,this):t)}:t:n}function Yg(n,t){return Hr(oc(n),oc(t))}function oc(n){if(Gt(n)){const t={};for(let e=0;e<n.length;e++)t[n[e]]=n[e];return t}return n}function on(n,t){return n?[...new Set([].concat(n,t))]:t}function Hr(n,t){return n?ke(Object.create(null),n,t):t}function nh(n,t){return n?Gt(n)&&Gt(t)?[...new Set([...n,...t])]:ke(Object.create(null),Qu(n),Qu(t??{})):t}function qg(n,t){if(!n)return t;if(!t)return n;const e=ke(Object.create(null),n);for(const i in t)e[i]=on(n[i],t[i]);return e}function Xd(){return{app:null,config:{isNativeTag:td,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let jg=0;function Kg(n,t){return function(i,s=null){Qt(i)||(i=ke({},i)),s!=null&&!xe(s)&&(s=null);const r=Xd(),o=new WeakSet,a=[];let l=!1;const u=r.app={_uid:jg++,_component:i,_props:s,_container:null,_context:r,_instance:null,version:C0,get config(){return r.config},set config(c){},use(c,...h){return o.has(c)||(c&&Qt(c.install)?(o.add(c),c.install(u,...h)):Qt(c)&&(o.add(c),c(u,...h))),u},mixin(c){return r.mixins.includes(c)||r.mixins.push(c),u},component(c,h){return h?(r.components[c]=h,u):r.components[c]},directive(c,h){return h?(r.directives[c]=h,u):r.directives[c]},mount(c,h,f){if(!l){const d=u._ceVNode||se(i,s);return d.appContext=r,f===!0?f="svg":f===!1&&(f=void 0),n(d,c,f),l=!0,u._container=c,c.__vue_app__=u,Ya(d.component)}},onUnmount(c){a.push(c)},unmount(){l&&(zn(a,u._instance,16),n(null,u._container),delete u._container.__vue_app__)},provide(c,h){return r.provides[c]=h,u},runWithContext(c){const h=rr;rr=u;try{return c()}finally{rr=h}}};return u}}let rr=null;const Zg=(n,t)=>t==="modelValue"||t==="model-value"?n.modelModifiers:n[`${t}Modifiers`]||n[`${jn(t)}Modifiers`]||n[`${Ps(t)}Modifiers`];function Jg(n,t,...e){if(n.isUnmounted)return;const i=n.vnode.props||be;let s=e;const r=t.startsWith("update:"),o=r&&Zg(i,t.slice(7));o&&(o.trim&&(s=e.map(c=>De(c)?c.trim():c)),o.number&&(s=s.map(ru)));let a,l=i[a=nl(t)]||i[a=nl(jn(t))];!l&&r&&(l=i[a=nl(Ps(t))]),l&&zn(l,n,6,s);const u=i[a+"Once"];if(u){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,zn(u,n,6,s)}}const Qg=new WeakMap;function $d(n,t,e=!1){const i=e?Qg:t.emitsCache,s=i.get(n);if(s!==void 0)return s;const r=n.emits;let o={},a=!1;if(!Qt(n)){const l=u=>{const c=$d(u,t,!0);c&&(a=!0,ke(o,c))};!e&&t.mixins.length&&t.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!r&&!a?(xe(n)&&i.set(n,null),null):(Gt(r)?r.forEach(l=>o[l]=null):ke(o,r),xe(n)&&i.set(n,o),o)}function Wa(n,t){return!n||!Ua(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),ue(n,t[0].toLowerCase()+t.slice(1))||ue(n,Ps(t))||ue(n,t))}function ih(n){const{type:t,vnode:e,proxy:i,withProxy:s,propsOptions:[r],slots:o,attrs:a,emit:l,render:u,renderCache:c,props:h,data:f,setupState:d,ctx:g,inheritAttrs:_}=n,m=_a(n);let p,E;try{if(e.shapeFlag&4){const x=s||i,U=x;p=ni(u.call(U,x,c,h,d,f,g)),E=a}else{const x=t;p=ni(x.length>1?x(h,{attrs:a,slots:o,emit:l}):x(h,null)),E=t.props?a:t0(a)}}catch(x){ws.length=0,ka(x,n,1),p=se(sn)}let S=p;if(E&&_!==!1){const x=Object.keys(E),{shapeFlag:U}=S;x.length&&U&7&&(r&&x.some(Na)&&(E=e0(E,r)),S=ji(S,E,!1,!0))}if(e.dirs&&(S=ji(S,null,!1,!0),S.dirs=S.dirs?S.dirs.concat(e.dirs):e.dirs),e.transition){const x=Va(S.type)&&va(S)||S;Ss(x,e.transition)}return p=S,_a(m),p}function Yd(n,t=!0){let e;for(let i=0;i<n.length;i++){const s=n[i];if(lo(s)){if(s.type!==sn||s.children==="v-if"){if(e)return;e=s}}else return}return e}const t0=n=>{let t;for(const e in n)(e==="class"||e==="style"||Ua(e))&&((t||(t={}))[e]=n[e]);return t},e0=(n,t)=>{const e={};for(const i in n)(!Na(i)||!(i.slice(9)in t))&&(e[i]=n[i]);return e};function n0(n,t,e){const{props:i,children:s,component:r}=n,{props:o,children:a,patchFlag:l}=t,u=r.emitsOptions;if(t.dirs||t.transition)return!0;if(e&&l>=0){if(l&1024)return!0;if(l&16)return i?sh(i,o,u):!!o;if(l&8){const c=t.dynamicProps;for(let h=0;h<c.length;h++){const f=c[h];if(qd(o,i,f)&&!Wa(u,f))return!0}}}else return(s||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?sh(i,o,u):!0:!!o;return!1}function sh(n,t,e){const i=Object.keys(t);if(i.length!==Object.keys(n).length)return!0;for(let s=0;s<i.length;s++){const r=i[s];if(!ue(n,r)||qd(t,n,r)&&!Wa(e,r))return!0}return!1}function qd(n,t,e){const i=n[e],s=t[e];return e==="style"&&xe(i)&&xe(s)?!Yi(i,s):i!==s}function i0({vnode:n,parent:t,suspense:e},i){for(;t;){const s=t.subTree;if(s.suspense&&s.suspense.activeBranch===n&&(s.suspense.vnode.el=s.el=i,n=s),s===n)(n=t.vnode).el=i,t=t.parent;else break}e&&e.activeBranch===n&&(e.vnode.el=i)}const jd={},Kd=()=>Object.create(jd),Zd=n=>Object.getPrototypeOf(n)===jd;function s0(n,t,e,i=!1){const s={},r=Kd();n.propsDefaults=Object.create(null),Jd(n,t,s,r);for(const o in n.propsOptions[0])o in s||(s[o]=void 0);e?n.props=i?s:ug(s):n.type.props?n.props=s:n.props=r,n.attrs=r}function r0(n,t,e,i){const{props:s,attrs:r,vnode:{patchFlag:o}}=n,a=ce(s),[l]=n.propsOptions;let u=!1;if((i||o>0)&&!(o&16)){if(o&8){const c=n.vnode.dynamicProps;for(let h=0;h<c.length;h++){let f=c[h];if(Wa(n.emitsOptions,f))continue;const d=t[f];if(l)if(ue(r,f))d!==r[f]&&(r[f]=d,u=!0);else{const g=jn(f);s[g]=ac(l,a,g,d,n,!1)}else d!==r[f]&&(r[f]=d,u=!0)}}}else{Jd(n,t,s,r)&&(u=!0);let c;for(const h in a)(!t||!ue(t,h)&&((c=Ps(h))===h||!ue(t,c)))&&(l?e&&(e[h]!==void 0||e[c]!==void 0)&&(s[h]=ac(l,a,h,void 0,n,!0)):delete s[h]);if(r!==a)for(const h in r)(!t||!ue(t,h))&&(delete r[h],u=!0)}u&&Ai(n.attrs,"set","")}function Jd(n,t,e,i){const[s,r]=n.propsOptions;let o=!1,a;if(t)for(let l in t){if(Wr(l))continue;const u=t[l];let c;s&&ue(s,c=jn(l))?!r||!r.includes(c)?e[c]=u:(a||(a={}))[c]=u:Wa(n.emitsOptions,l)||(!(l in i)||u!==i[l])&&(i[l]=u,o=!0)}if(r){const l=ce(e),u=a||be;for(let c=0;c<r.length;c++){const h=r[c];e[h]=ac(s,l,h,u[h],n,!ue(u,h))}}return o}function ac(n,t,e,i,s,r){const o=n[e];if(o!=null){const a=ue(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&Qt(l)){const{propsDefaults:u}=s;if(e in u)i=u[e];else{const c=yo(s);i=u[e]=l.call(null,t),c()}}else i=l;s.ce&&s.ce._setProp(e,i)}o[0]&&(r&&!a?i=!1:o[1]&&(i===""||i===Ps(e))&&(i=!0))}return i}const o0=new WeakMap;function Qd(n,t,e=!1){const i=e?o0:t.propsCache,s=i.get(n);if(s)return s;const r=n.props,o={},a=[];let l=!1;if(!Qt(n)){const c=h=>{l=!0;const[f,d]=Qd(h,t,!0);ke(o,f),d&&a.push(...d)};!e&&t.mixins.length&&t.mixins.forEach(c),n.extends&&c(n.extends),n.mixins&&n.mixins.forEach(c)}if(!r&&!l)return xe(n)&&i.set(n,gs),gs;if(Gt(r))for(let c=0;c<r.length;c++){const h=jn(r[c]);rh(h)&&(o[h]=be)}else if(r)for(const c in r){const h=jn(c);if(rh(h)){const f=r[c],d=o[h]=Gt(f)||Qt(f)?{type:f}:ke({},f),g=d.type;let _=!1,m=!0;if(Gt(g))for(let p=0;p<g.length;++p){const E=g[p],S=Qt(E)&&E.name;if(S==="Boolean"){_=!0;break}else S==="String"&&(m=!1)}else _=Qt(g)&&g.name==="Boolean";d[0]=_,d[1]=m,(_||ue(d,"default"))&&a.push(h)}}const u=[o,a];return xe(n)&&i.set(n,u),u}function rh(n){return n[0]!=="$"&&!Wr(n)}const du=n=>n==="_"||n==="_ctx"||n==="$stable",pu=n=>Gt(n)?n.map(ni):[ni(n)],a0=(n,t,e)=>{if(t._n)return t;const i=Ud((...s)=>pu(t(...s)),e);return i._c=!1,i},tp=(n,t,e)=>{const i=n._ctx;for(const s in n){if(du(s))continue;const r=n[s];if(Qt(r))t[s]=a0(s,r,i);else if(r!=null){const o=pu(r);t[s]=()=>o}}},ep=(n,t)=>{const e=pu(t);n.slots.default=()=>e},np=(n,t,e)=>{for(const i in t)(e||!du(i))&&(n[i]=t[i])},l0=(n,t,e)=>{const i=n.slots=Kd();if(n.vnode.shapeFlag&32){const s=t._;s?(np(i,t,e),e&&rd(i,"_",s,!0)):tp(t,i)}else t&&ep(n,t)},c0=(n,t,e)=>{const{vnode:i,slots:s}=n;let r=!0,o=be;if(i.shapeFlag&32){const a=t._;a?e&&a===1?r=!1:np(s,t,e):(r=!t.$stable,tp(t,s)),o=t}else t&&(ep(n,t),o={default:1});if(r)for(const a in s)!du(a)&&o[a]==null&&delete s[a]},ln=m0;function u0(n){return h0(n)}function h0(n,t){const e=Fa();e.__VUE__=!0;const{insert:i,remove:s,patchProp:r,createElement:o,createText:a,createComment:l,setText:u,setElementText:c,parentNode:h,nextSibling:f,setScopeId:d=li,insertStaticContent:g}=n,_=(D,C,I,y=null,k=null,O=null,Q=void 0,V=null,et=!!C.dynamicChildren)=>{if(D===C)return;D&&!fs(D,C)&&(y=nt(D),ft(D,k,O,!0),D=null),C.patchFlag===-2&&(et=!1,C.dynamicChildren=null),C.dynamicChildren&&D&&D.dynamicChildren&&D.dynamicChildren.hasOnce&&(C.dynamicChildren===gs&&(C.dynamicChildren=[]),C.dynamicChildren.hasOnce=!0);const{type:G,ref:b,shapeFlag:v}=C;switch(G){case Xa:m(D,C,I,y);break;case sn:p(D,C,I,y);break;case Zr:D==null&&E(C,I,y,Q);break;case he:z(D,C,I,y,k,O,Q,V,et);break;default:v&1?U(D,C,I,y,k,O,Q,V,et):v&6?X(D,C,I,y,k,O,Q,V,et):(v&64||v&128)&&G.process(D,C,I,y,k,O,Q,V,et,xt)}b!=null&&k?Yr(b,D&&D.ref,O,C||D,!C):b==null&&D&&D.ref!=null&&Yr(D.ref,null,O,D,!0)},m=(D,C,I,y)=>{if(D==null)i(C.el=a(C.children),I,y);else{const k=C.el=D.el;C.children!==D.children&&u(k,C.children)}},p=(D,C,I,y)=>{D==null?i(C.el=l(C.children||""),I,y):C.el=D.el},E=(D,C,I,y)=>{[D.el,D.anchor]=g(D.children,C,I,y,D.el,D.anchor)},S=({el:D,anchor:C},I,y)=>{let k;for(;D&&D!==C;)k=f(D),i(D,I,y),D=k;i(C,I,y)},x=({el:D,anchor:C})=>{let I;for(;D&&D!==C;)I=f(D),s(D),D=I;s(C)},U=(D,C,I,y,k,O,Q,V,et)=>{if(C.type==="svg"?Q="svg":C.type==="math"&&(Q="mathml"),D==null)P(C,I,y,k,O,Q,V,et);else{const G=D.el&&D.el._isVueCE?D.el:null;try{G&&G._beginPatch(),w(D,C,k,O,Q,V,et)}finally{G&&G._endPatch()}}},P=(D,C,I,y,k,O,Q,V)=>{let et,G;const{props:b,shapeFlag:v,transition:F,dirs:q}=D;if(et=D.el=o(D.type,O,b&&b.is,b),v&8?c(et,D.children):v&16&&L(D.children,et,null,y,k,hl(D,O),Q,V),q&&Qi(D,null,y,"created"),T(et,D,D.scopeId,Q,y),b){for(const it in b)it!=="value"&&!Wr(it)&&r(et,it,null,b[it],O,y);"value"in b&&r(et,"value",null,b.value,O),(G=b.onVnodeBeforeMount)&&Jn(G,y,D)}q&&Qi(D,null,y,"beforeMount");const rt=f0(k,F);rt?F.beforeEnter(et):F&&!F.persisted&&(et[p0]=!0),i(et,C,I),((G=b&&b.onVnodeMounted)||rt||q)&&ln(()=>{try{G&&Jn(G,y,D),rt&&F.enter(et),q&&Qi(D,null,y,"mounted")}finally{}},k)},T=(D,C,I,y,k)=>{if(I&&d(D,I),y)for(let O=0;O<y.length;O++)d(D,y[O]);if(k){let O=k.subTree;if(C===O||rp(O.type)&&(O.ssContent===C||O.ssFallback===C)){const Q=k.vnode;T(D,Q,Q.scopeId,Q.slotScopeIds,k.parent)}}},L=(D,C,I,y,k,O,Q,V,et=0)=>{for(let G=et;G<D.length;G++){const b=D[G]=V?ii(D[G]):ni(D[G]);_(null,b,C,I,y,k,O,Q,V)}},w=(D,C,I,y,k,O,Q)=>{const V=C.el=D.el;let{patchFlag:et,dynamicChildren:G,dirs:b}=C;et|=D.patchFlag&16;const v=D.props||be,F=C.props||be;let q;if(I&&ts(I,!1),(q=F.onVnodeBeforeUpdate)&&Jn(q,I,C,D),b&&Qi(C,D,I,"beforeUpdate"),I&&ts(I,!0),G&&(!D.dynamicChildren||D.dynamicChildren.length!==G.length)&&(et=0,Q=!1,G=null),(v.innerHTML&&F.innerHTML==null||v.textContent&&F.textContent==null)&&c(V,""),G?M(D.dynamicChildren,G,V,I,y,hl(C,k),O):Q||$(D,C,V,null,I,y,hl(C,k),O,!1),et>0){if(et&16)N(V,v,F,I,k);else if(et&2&&v.class!==F.class&&r(V,"class",null,F.class,k),et&4&&r(V,"style",v.style,F.style,k),et&8){const rt=C.dynamicProps;for(let it=0;it<rt.length;it++){const vt=rt[it],_t=v[vt],bt=F[vt];(bt!==_t||vt==="value")&&r(V,vt,_t,bt,k,I)}}et&1&&D.children!==C.children&&c(V,C.children)}else!Q&&G==null&&N(V,v,F,I,k);((q=F.onVnodeUpdated)||b)&&ln(()=>{q&&Jn(q,I,C,D),b&&Qi(C,D,I,"updated")},y)},M=(D,C,I,y,k,O,Q)=>{for(let V=0;V<C.length;V++){const et=D[V],G=C[V],b=et.el||Kr(et),v=b&&(et.type===he||!fs(et,G)||et.shapeFlag&198)?h(b):I;_(et,G,v,null,y,k,O,Q,!0)}},N=(D,C,I,y,k)=>{if(C!==I){if(C!==be)for(const O in C)!Wr(O)&&!(O in I)&&r(D,O,C[O],null,k,y);for(const O in I){if(Wr(O))continue;const Q=I[O],V=C[O];Q!==V&&O!=="value"&&r(D,O,V,Q,k,y)}"value"in I&&r(D,"value",C.value,I.value,k)}},z=(D,C,I,y,k,O,Q,V,et)=>{const G=C.el=D?D.el:a(""),b=C.anchor=D?D.anchor:a("");let{patchFlag:v,dynamicChildren:F,slotScopeIds:q}=C;q&&(V=V?V.concat(q):q),D==null?(i(G,I,y),i(b,I,y),L(C.children||[],I,b,k,O,Q,V,et)):v>0&&v&64&&F&&D.dynamicChildren&&D.dynamicChildren.length===F.length?(M(D.dynamicChildren,F,I,k,O,Q,V),(C.key!=null||k&&C===k.subTree)&&ip(D,C,!0)):$(D,C,I,b,k,O,Q,V,et)},X=(D,C,I,y,k,O,Q,V,et)=>{C.slotScopeIds=V,D==null?C.shapeFlag&512?k.ctx.activate(C,I,y,Q,et):st(C,I,y,k,O,Q,et):K(D,C,et)},st=(D,C,I,y,k,O,Q)=>{const V=D.component=M0(D,y,k);if(Ga(D)&&(V.ctx.renderer=xt),S0(V,!1,Q),V.asyncDep){if(k&&k.registerDep(V,H,Q,O),!D.el){const et=V.subTree=se(sn);p(null,et,C,I),D.placeholder=et.el}}else H(V,D,C,I,k,O,Q)},K=(D,C,I)=>{const y=C.component=D.component;if(n0(D,C,I))if(y.asyncDep&&!y.asyncResolved){C.el=D.el,C.placeholder=D.placeholder,J(y,C,I);return}else y.next=C,y.update();else C.el=D.el,C.placeholder=D.placeholder,y.vnode=C},H=(D,C,I,y,k,O,Q)=>{const V=()=>{if(D.isMounted){let{next:v,bu:F,u:q,parent:rt,vnode:it}=D;{const ht=sp(D);if(ht){v&&(v.el=it.el,J(D,v,Q)),ht.asyncDep.then(()=>{const Ct=()=>{D.job.flags&8||(k&&k.pendingBranch?ln(Ct,k):G())};Ct.flags=48,ln(Ct,k)});return}}let vt=v,_t;ts(D,!1),v?(v.el=it.el,J(D,v,Q)):v=it,F&&ra(F),(_t=v.props&&v.props.onVnodeBeforeUpdate)&&Jn(_t,rt,v,it),ts(D,!0);const bt=ih(D),Ot=D.subTree;D.subTree=bt,_(Ot,bt,h(Ot.el||Kr(Ot)),nt(Ot),D,k,O),v.el=bt.el,vt===null&&i0(D,bt.el),q&&ln(q,k),(_t=v.props&&v.props.onVnodeUpdated)&&ln(()=>Jn(_t,rt,v,it),k)}else{let v;const{el:F,props:q}=C,{bm:rt,m:it,parent:vt,root:_t,type:bt}=D,Ot=qr(C);ts(D,!1),rt&&ra(rt),!Ot&&(v=q&&q.onVnodeBeforeMount)&&Jn(v,vt,C),ts(D,!0);{_t.ce&&_t.ce._hasShadowRoot()&&_t.ce._injectChildStyle(bt,D.parent?D.parent.type:void 0);const ht=D.subTree=ih(D);_(null,ht,I,y,D,k,O),C.el=ht.el}if(it&&ln(it,k),!Ot&&(v=q&&q.onVnodeMounted)){const ht=C;ln(()=>Jn(v,vt,ht),k)}(C.shapeFlag&256||vt&&qr(vt.vnode)&&vt.vnode.shapeFlag&256)&&D.a&&ln(D.a,k),D.isMounted=!0,C=I=y=null}};D.scope.on();const et=D.effect=new hd(V);D.scope.off();const G=D.update=et.run.bind(et),b=D.job=et.runIfDirty.bind(et);b.i=D,b.id=D.uid,et.scheduler=()=>Ha(b),ts(D,!0),G()},J=(D,C,I)=>{C.component=D;const y=D.vnode.props;D.vnode=C,D.next=null,r0(D,C.props,y,I),c0(D,C.children,I),ui(),Pd(D),hi()},$=(D,C,I,y,k,O,Q,V,et=!1)=>{const G=D&&D.children,b=D?D.shapeFlag:0,v=C.children,{patchFlag:F,shapeFlag:q}=C;if(F>0){if(F&128){wt(G,v,I,y,k,O,Q,V,et);return}else if(F&256){pt(G,v,I,y,k,O,Q,V,et);return}}q&8?(b&16&&ut(G,k,O),v!==G&&c(I,v)):b&16?q&16?wt(G,v,I,y,k,O,Q,V,et):ut(G,k,O,!0):(b&8&&c(I,""),q&16&&L(v,I,y,k,O,Q,V,et))},pt=(D,C,I,y,k,O,Q,V,et)=>{D=D||gs,C=C||gs;const G=D.length,b=C.length,v=Math.min(G,b);let F;for(F=0;F<v;F++){const q=C[F]=et?ii(C[F]):ni(C[F]);_(D[F],q,I,null,k,O,Q,V,et)}G>b?ut(D,k,O,!0,!1,v):L(C,I,y,k,O,Q,V,et,v)},wt=(D,C,I,y,k,O,Q,V,et)=>{let G=0;const b=C.length;let v=D.length-1,F=b-1;for(;G<=v&&G<=F;){const q=D[G],rt=C[G]=et?ii(C[G]):ni(C[G]);if(fs(q,rt))_(q,rt,I,null,k,O,Q,V,et);else break;G++}for(;G<=v&&G<=F;){const q=D[v],rt=C[F]=et?ii(C[F]):ni(C[F]);if(fs(q,rt))_(q,rt,I,null,k,O,Q,V,et);else break;v--,F--}if(G>v){if(G<=F){const q=F+1,rt=q<b?C[q].el:y;for(;G<=F;)_(null,C[G]=et?ii(C[G]):ni(C[G]),I,rt,k,O,Q,V,et),G++}}else if(G>F)for(;G<=v;)ft(D[G],k,O,!0),G++;else{const q=G,rt=G,it=new Map;for(G=rt;G<=F;G++){const Ht=C[G]=et?ii(C[G]):ni(C[G]);Ht.key!=null&&it.set(Ht.key,G)}let vt,_t=0;const bt=F-rt+1;let Ot=!1,ht=0;const Ct=new Array(bt);for(G=0;G<bt;G++)Ct[G]=0;for(G=q;G<=v;G++){const Ht=D[G];if(_t>=bt){ft(Ht,k,O,!0);continue}let Pt;if(Ht.key!=null)Pt=it.get(Ht.key);else for(vt=rt;vt<=F;vt++)if(Ct[vt-rt]===0&&fs(Ht,C[vt])){Pt=vt;break}Pt===void 0?ft(Ht,k,O,!0):(Ct[Pt-rt]=G+1,Pt>=ht?ht=Pt:Ot=!0,_(Ht,C[Pt],I,null,k,O,Q,V,et),_t++)}const Wt=Ot?d0(Ct):gs;for(vt=Wt.length-1,G=bt-1;G>=0;G--){const Ht=rt+G,Pt=C[Ht],oe=C[Ht+1],Zt=Ht+1<b?oe.el||Kr(oe):y;Ct[G]===0?_(null,Pt,I,Zt,k,O,Q,V,et):Ot&&(vt<0||G!==Wt[vt]?Et(Pt,I,Zt,2):vt--)}}},Et=(D,C,I,y,k=null)=>{const{el:O,type:Q,transition:V,children:et,shapeFlag:G}=D;if(G&6){Et(D.component.subTree,C,I,y);return}if(G&128){D.suspense.move(C,I,y);return}if(G&64){Q.move(D,C,I,xt);return}if(Q===he){i(O,C,I);for(let v=0;v<et.length;v++)Et(et[v],C,I,y);i(D.anchor,C,I);return}if(Q===Zr){S(D,C,I);return}if(y!==2&&G&1&&V)if(y===0)V.persisted&&!O[bn]?i(O,C,I):(V.beforeEnter(O),i(O,C,I),ln(()=>V.enter(O),k));else{const{leave:v,delayLeave:F,afterLeave:q}=V,rt=()=>{D.ctx.isUnmounted?s(O):i(O,C,I)},it=()=>{const vt=O._isLeaving||!!O[bn];O._isLeaving&&O[bn](!0),V.persisted&&!vt?rt():v(O,()=>{rt(),q&&q()})};F?F(O,rt,it):it()}else i(O,C,I)},ft=(D,C,I,y=!1,k=!1)=>{const{type:O,props:Q,ref:V,children:et,dynamicChildren:G,shapeFlag:b,patchFlag:v,dirs:F,cacheIndex:q,memo:rt}=D;if((v===-2||G&&G.hasOnce)&&(k=!1),V!=null&&(ui(),Yr(V,null,I,D,!0),hi()),q!=null&&(!D.ctx||D.ctx===C)&&(C.renderCache[q]=void 0),b&256&&C.ctx.deactivate(D))return;const it=b&1&&F,vt=!qr(D);let _t;if(vt&&(_t=Q&&Q.onVnodeBeforeUnmount)&&Jn(_t,C,D),b&6)dt(D.component,I,y);else{if(b&128){D.suspense.unmount(I,y);return}it&&Qi(D,null,C,"beforeUnmount"),b&64?D.type.remove(D,C,I,xt,y):G&&!G.hasOnce&&(O!==he||v>0&&v&64)?ut(G,C,I,!1,!0):(O===he&&v&384||!k&&b&16)&&ut(et,C,I),y&&qt(D)}const bt=rt!=null&&q==null;(vt&&(_t=Q&&Q.onVnodeUnmounted)||it||bt)&&ln(()=>{_t&&Jn(_t,C,D),it&&Qi(D,null,C,"unmounted"),bt&&(D.el=null)},I)},qt=D=>{const{type:C,el:I,anchor:y,transition:k}=D,O=C===he;if(O&&!k){lt(I,y);return}if(C===Zr){x(D),k&&!k.persisted&&k.afterLeave&&k.afterLeave();return}const Q=O?ro(D):D,V=()=>{O?h(I)&&lt(I,y):s(I),k&&!k.persisted&&k.afterLeave&&k.afterLeave()};if(Q&&Q.shapeFlag&1&&k&&!k.persisted){const{leave:et,delayLeave:G}=k,b=Q.el,v=()=>et(b,V);G?G(b,V,v):v()}else V()},lt=(D,C)=>{let I;for(;D!==C;)I=f(D),s(D),D=I;s(C)},dt=(D,C,I)=>{const{bum:y,scope:k,job:O,subTree:Q,um:V,m:et,a:G}=D;oh(et),oh(G),y&&ra(y),k.stop(),O?(O.flags|=8,ft(Q,D,C,I)):Q&&(Q.transition=D.vnode.transition,ft(Q,D,C,I)),V&&ln(V,C);const b=()=>{D.isUnmounted=!0};b.flags=16,ln(b,C)},ut=(D,C,I,y=!1,k=!1,O=0)=>{for(let Q=O;Q<D.length;Q++)ft(D[Q],C,I,y,k)},nt=D=>{if(D.shapeFlag&6)return nt(D.component.subTree);if(D.shapeFlag&128)return D.suspense.next();const C=f(D.anchor||D.el),I=C&&C[Ag];return I?f(I):C},At=(D,C,I)=>{const y=D&&C._vnode?void 0:D&&D.component?D.component.uid:y0();Sg(()=>{D==null?C._vnode&&ft(C._vnode,null,null,!0):_(C._vnode||null,D,C,null,null,null,I),C._vnode=D},y)},xt={p:_,um:ft,m:Et,r:qt,mt:st,mc:L,pc:$,pbc:M,n:nt,o:n};return{render:At,hydrate:void 0,createApp:Kg(At)}}function hl({type:n,props:t},e){return e==="svg"&&n==="foreignObject"||e==="mathml"&&n==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:e}function ts({effect:n,job:t},e){e?(n.flags|=32,t.flags|=4):(n.flags&=-33,t.flags&=-5)}function f0(n,t){return(!n||n&&!n.pendingBranch)&&t&&!t.persisted}function ip(n,t,e=!1){const i=n.children,s=t.children;if(Gt(i)&&Gt(s))for(let r=0;r<i.length;r++){const o=i[r];let a=s[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=s[r]=ii(s[r]),a.el=o.el),!e&&a.patchFlag!==-2&&ip(o,a)),a.type===Xa&&(a.patchFlag===-1&&(a=s[r]=ii(a)),a.el=o.el),a.type===Zr&&(a=s[r]=ii(a),a.el=o.el,a.anchor=o.anchor),a.type===sn&&!a.el&&(a.el=o.el)}}function d0(n){const t=n.slice(),e=[0];let i,s,r,o,a;const l=n.length;for(i=0;i<l;i++){const u=n[i];if(u!==0){if(s=e[e.length-1],n[s]<u){t[i]=s,e.push(i);continue}for(r=0,o=e.length-1;r<o;)a=r+o>>1,n[e[a]]<u?r=a+1:o=a;u<n[e[r]]&&(r>0&&(t[i]=e[r-1]),e[r]=i)}}for(r=e.length,o=e[r-1];r-- >0;)e[r]=o,o=t[o];return e}function sp(n){const t=n.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:sp(t)}function oh(n){if(n)for(let t=0;t<n.length;t++)n[t].flags|=8}function Kr(n){if(n.placeholder)return n.placeholder;const t=n.component;if(t)return Kr(t.subTree);const e=n.suspense;return e&&e.activeBranch?Kr(e.activeBranch):null}const rp=n=>n.__isSuspense,p0=Symbol("_deferredEnter");function m0(n,t){t&&t.pendingBranch?Gt(n)?t.effects.push(...n):t.effects.push(n):Mg(n)}const he=Symbol.for("v-fgt"),Xa=Symbol.for("v-txt"),sn=Symbol.for("v-cmt"),Zr=Symbol.for("v-stc"),ws=[];let Tn=null;function kt(n=!1){ws.push(Tn=n?null:[])}function op(){ws.pop(),Tn=ws[ws.length-1]||null}let ao=1;function Ma(n,t=!1){ao+=n,n<0&&Tn&&t&&(Tn.hasOnce=!0)}function ap(n){return n.dynamicChildren=ao>0?Tn||gs:null,op(),ao>0&&Tn&&Tn.push(n),n}function Vt(n,t,e,i,s,r){return ap(R(n,t,e,i,s,r,!0))}function $a(n,t,e,i,s){return ap(se(n,t,e,i,s,!0))}function lo(n){return n?n.__v_isVNode===!0:!1}function fs(n,t){return n.type===t.type&&n.key===t.key}const lp=({key:n})=>n??null,aa=({ref:n,ref_key:t,ref_for:e})=>(typeof n=="number"&&(n=""+n),n!=null?De(n)||Qe(n)||Qt(n)?{i:Fn,r:n,k:t,f:!!e}:n:null);function R(n,t=null,e=null,i=0,s=null,r=n===he?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:t,key:t&&lp(t),ref:t&&aa(t),scopeId:Id,slotScopeIds:null,children:e,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:i,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:Fn};return a?(Sa(l,e),r&128&&n.normalize(l)):e&&(l.shapeFlag|=De(e)?8:16),ao>0&&!o&&Tn&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&Tn.push(l),l}const se=g0;function g0(n,t=null,e=null,i=0,s=null,r=!1){if((!n||n===Vg)&&(n=sn),lo(n)){const a=ji(n,t,!0);if(e&&Sa(a,e),ao>0&&!r&&Tn){const l=a.shapeFlag&6?Tn.indexOf(n):-1;l>-1?Tn[l]=a:Tn.push(a)}return a.patchFlag=-2,a}if(T0(n)&&(n=n.__vccOpts),t){t=_0(t);let{class:a,style:l}=t;a&&!De(a)&&(t.class=Jt(a)),xe(l)&&(fu(l)&&!Gt(l)&&(l=ke({},l)),t.style=ys(l))}const o=De(n)?1:rp(n)?128:Va(n)?64:xe(n)?4:Qt(n)?2:0;return R(n,t,e,i,s,o,r,!0)}function _0(n){return n?fu(n)?ke({},n):Zd(n)?ke({},n[pp]||n):n:null}function ji(n,t,e=!1,i=!1){const{props:s,ref:r,patchFlag:o,children:a,transition:l}=n,u=t?v0(s||{},t):s,c={__v_isVNode:!0,__v_skip:!0,type:n.type,props:u,key:u&&lp(u),ref:t&&t.ref?e&&r?Gt(r)?r.concat(aa(t)):[r,aa(t)]:aa(t):r,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:t&&n.type!==he?o===-1?16:o|16:o,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&ji(n.ssContent),ssFallback:n.ssFallback&&ji(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce,cacheIndex:n.cacheIndex};return l&&i&&Ss(c,l.clone(c)),c}function Yt(n=" ",t=0){return se(Xa,null,n,t)}function cp(n,t){const e=se(Zr,null,n);return e.staticCount=t,e}function Bn(n="",t=!1){return t?(kt(),$a(sn,null,n)):se(sn,null,n)}function ni(n){return n==null||typeof n=="boolean"?se(sn):Gt(n)?se(he,null,n.slice()):lo(n)?ii(n):se(Xa,null,String(n))}function ii(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:ji(n)}function Sa(n,t){let e=0;const{shapeFlag:i}=n;if(t==null)t=null;else if(Gt(t))e=16;else if(typeof t=="object")if(i&65){const s=t.default;s&&(s._c&&(s._d=!1),Sa(n,s()),s._c&&(s._d=!0));return}else{e=32;const s=t._;!s&&!Zd(t)?t._ctx=Fn:s===3&&Fn&&(Fn.slots._===1?t._=1:(t._=2,n.patchFlag|=1024))}else if(Qt(t)){if(i&65){Sa(n,{default:t});return}t={default:t,_ctx:Fn},e=32}else t=String(t),i&64?(e=16,t=[Yt(t)]):e=8;n.children=t,n.shapeFlag|=e}function v0(...n){const t={};for(let e=0;e<n.length;e++){const i=n[e];for(const s in i)if(s==="class")t.class!==i.class&&(t.class=Jt([t.class,i.class]));else if(s==="style")t.style=ys([t.style,i.style]);else if(Ua(s)){const r=t[s],o=i[s];o&&r!==o&&!(Gt(r)&&r.includes(o))?t[s]=r?[].concat(r,o):o:o==null&&r==null&&!Na(s)&&(t[s]=o)}else s!==""&&(t[s]=i[s])}return t}function Jn(n,t,e,i=null){zn(n,t,7,[e,i])}const x0=Xd();let up=0;function y0(){return up}function M0(n,t,e){const i=n.type,s=(t?t.appContext:n.appContext)||x0,r={uid:up++,vnode:n,type:i,parent:t,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new cd(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(s.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Qd(i,s),emitsOptions:$d(i,s),emit:null,emitted:null,propsDefaults:be,inheritAttrs:i.inheritAttrs,ctx:be,data:be,props:be,attrs:be,slots:be,refs:be,setupState:be,setupContext:null,suspense:e,suspenseId:e?e.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=t?t.root:r,r.emit=Jg.bind(null,r),n.ce&&n.ce(r),r}let hn=null;const hp=()=>hn||Fn;let wa,co;{const n=Fa(),t=(e,i)=>{let s;return(s=n[e])||(s=n[e]=[]),s.push(i),r=>{s.length>1?s.forEach(o=>o(r)):s[0](r)}};wa=t("__VUE_INSTANCE_SETTERS__",e=>hn=e),co=t("__VUE_SSR_SETTERS__",e=>uo=e)}const yo=n=>{const t=hn;return wa(n),n.scope.on(),()=>{n.scope.off(),wa(t)}},ah=()=>{hn&&hn.scope.off(),wa(null)};function fp(n){return n.vnode.shapeFlag&4}let uo=!1;function S0(n,t=!1,e=!1){t&&co(t);const{props:i,children:s}=n.vnode,r=fp(n);s0(n,i,r,t),l0(n,s,e||t);const o=r?w0(n,t):void 0;return t&&co(!1),o}function w0(n,t){const e=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,Gg);const{setup:i}=e;if(i){ui();const s=n.setupContext=i.length>1?b0(n):null,r=yo(n),o=xo(i,n,0,[n.props,s]),a=ed(o);if(hi(),r(),(a||n.sp)&&!qr(n)&&Hd(n),a){if(o.then(ah,ah),t)return o.then(l=>{co(!0);try{lh(n,l,t)}finally{co(!1)}}).catch(l=>{ka(l,n,0,void 0,!0),n.ssrRender=(u,c)=>c("<!---->")});n.asyncDep=o}else lh(n,o)}else dp(n)}function lh(n,t,e){Qt(t)?n.type.__ssrInlineRender?n.ssrRender=t:n.render=t:xe(t)&&(n.setupState=Td(t)),dp(n)}function dp(n,t,e){const i=n.type;n.render||(n.render=i.render||li);{const s=yo(n);ui();try{Wg(n)}finally{hi(),s()}}}const pp=Symbol(),E0={get(n,t){return Je(n,"get",""),t===pp?n:n[t]}};function b0(n){const t=e=>{n.exposed=e||{}};return{attrs:new Proxy(n.attrs,E0),slots:n.slots,emit:n.emit,expose:t}}function Ya(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(Td(hg(n.exposed)),{get(t,e){if(e in t)return t[e];if(e in jr)return jr[e](n)},has(t,e){return e in t||e in jr}})):n.proxy}function T0(n){return Qt(n)&&"__vccOpts"in n}const vn=(n,t)=>gg(n,t,uo);function A0(n,t,e){try{Ma(-1);const i=arguments.length;return i===2?xe(t)&&!Gt(t)?lo(t)?se(n,null,[t]):se(n,t):se(n,null,t):(i>3?e=Array.prototype.slice.call(arguments,2):i===3&&lo(e)&&(e=[e]),se(n,t,e))}finally{Ma(1)}}const C0="3.5.48";/**
* @vue/runtime-dom v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let lc;const ch=typeof window<"u"&&window.trustedTypes;if(ch)try{lc=ch.createPolicy("vue",{createHTML:n=>n})}catch{}const mp=lc?n=>lc.createHTML(n):n=>n,R0="http://www.w3.org/2000/svg",P0="http://www.w3.org/1998/Math/MathML",bi=typeof document<"u"?document:null,uh=bi&&bi.createElement("template"),L0={insert:(n,t,e)=>{t.insertBefore(n,e||null)},remove:n=>{const t=n.parentNode;t&&t.removeChild(n)},createElement:(n,t,e,i)=>{const s=t==="svg"?bi.createElementNS(R0,n):t==="mathml"?bi.createElementNS(P0,n):e?bi.createElement(n,{is:e}):bi.createElement(n);return n==="select"&&i&&i.multiple!=null&&s.setAttribute("multiple",i.multiple),s},createText:n=>bi.createTextNode(n),createComment:n=>bi.createComment(n),setText:(n,t)=>{n.nodeValue=t},setElementText:(n,t)=>{n.textContent=t},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>bi.querySelector(n),setScopeId(n,t){n.setAttribute(t,"")},insertStaticContent(n,t,e,i,s,r){const o=e?e.previousSibling:t.lastChild;if(s&&(s===r||s.nextSibling))for(;t.insertBefore(s.cloneNode(!0),e),!(s===r||!(s=s.nextSibling)););else{uh.innerHTML=mp(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const a=uh.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}t.insertBefore(a,e)}return[o?o.nextSibling:t.firstChild,e?e.previousSibling:t.lastChild]}},Ui="transition",Cr="animation",ho=Symbol("_vtc"),gp={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},D0=ke({},Fd,gp),I0=n=>(n.displayName="Transition",n.props=D0,n),U0=I0((n,{slots:t})=>A0(Pg,N0(n),t)),es=(n,t=[])=>{Gt(n)?n.forEach(e=>e(...t)):n&&n(...t)},hh=n=>n?Gt(n)?n.some(t=>t.length>1):n.length>1:!1;function N0(n){const t={};for(const z in n)z in gp||(t[z]=n[z]);if(n.css===!1)return t;const{name:e="v",type:i,duration:s,enterFromClass:r=`${e}-enter-from`,enterActiveClass:o=`${e}-enter-active`,enterToClass:a=`${e}-enter-to`,appearFromClass:l=r,appearActiveClass:u=o,appearToClass:c=a,leaveFromClass:h=`${e}-leave-from`,leaveActiveClass:f=`${e}-leave-active`,leaveToClass:d=`${e}-leave-to`}=n,g=O0(s),_=g&&g[0],m=g&&g[1],{onBeforeEnter:p,onEnter:E,onEnterCancelled:S,onLeave:x,onLeaveCancelled:U,onBeforeAppear:P=p,onAppear:T=E,onAppearCancelled:L=S}=t,w=(z,X,st,K)=>{z._enterResolve=void 0,z._enterCancelled=K,ns(z,X?c:a),ns(z,X?u:o),st&&st()},M=(z,X)=>{z._leaveResolve=void 0,z._isLeaving=!1,ns(z,h),ns(z,d),ns(z,f),X&&X()},N=z=>(X,st)=>{const K=z?T:E,H=()=>{X._enterResolve===H&&w(X,z,st)};X._enterResolve=H,es(K,[X,H]),fh(()=>{ns(X,z?l:r),X._enterResolve===H&&(gi(X,z?c:a),hh(K)||dh(X,i,_,H))})};return ke(t,{onBeforeEnter(z){es(p,[z]),gi(z,r),gi(z,o)},onBeforeAppear(z){es(P,[z]),gi(z,l),gi(z,u)},onEnter:N(!1),onAppear:N(!0),onLeave(z,X){z._isLeaving=!0;const st=()=>{z._leaveResolve===st&&M(z,X)};z._leaveResolve=st,gi(z,h),z._enterCancelled?(gi(z,f),gh(z)):(gh(z),gi(z,f)),fh(()=>{z._leaveResolve===st&&(ns(z,h),gi(z,d),hh(x)||dh(z,i,m,st))}),es(x,[z,st])},onEnterCancelled(z){w(z,!1,void 0,!0),es(S,[z])},onAppearCancelled(z){w(z,!0,void 0,!0),es(L,[z])},onLeaveCancelled(z){M(z),es(U,[z])}})}function O0(n){if(n==null)return null;if(xe(n))return[fl(n.enter),fl(n.leave)];{const t=fl(n);return[t,t]}}function fl(n){return Om(n)}function gi(n,t){t.split(/\s+/).forEach(e=>e&&n.classList.add(e)),(n[ho]||(n[ho]=new Set)).add(t)}function ns(n,t){t.split(/\s+/).forEach(i=>i&&n.classList.remove(i));const e=n[ho];e&&(e.delete(t),e.size||(n[ho]=void 0))}function fh(n){requestAnimationFrame(()=>{requestAnimationFrame(n)})}let F0=0;function dh(n,t,e,i){const s=n._endId=++F0,r=()=>{s===n._endId&&i()};if(e!=null)return setTimeout(r,e);const{type:o,timeout:a,propCount:l}=B0(n,t);if(!o)return i();const u=o+"end";let c=0;const h=()=>{n.removeEventListener(u,f),r()},f=d=>{d.target===n&&++c>=l&&h()};setTimeout(()=>{c<l&&h()},a+1),n.addEventListener(u,f)}function B0(n,t){const e=window.getComputedStyle(n),i=g=>(e[g]||"").split(", "),s=i(`${Ui}Delay`),r=i(`${Ui}Duration`),o=ph(s,r),a=i(`${Cr}Delay`),l=i(`${Cr}Duration`),u=ph(a,l);let c=null,h=0,f=0;t===Ui?o>0&&(c=Ui,h=o,f=r.length):t===Cr?u>0&&(c=Cr,h=u,f=l.length):(h=Math.max(o,u),c=h>0?o>u?Ui:Cr:null,f=c?c===Ui?r.length:l.length:0);const d=c===Ui&&/\b(?:transform|all)(?:,|$)/.test(i(`${Ui}Property`).toString());return{type:c,timeout:h,propCount:f,hasTransform:d}}function ph(n,t){for(;n.length<t.length;)n=n.concat(n);return Math.max(...t.map((e,i)=>mh(e)+mh(n[i])))}function mh(n){return n==="auto"?0:Number(n.slice(0,-1).replace(",","."))*1e3}function gh(n){return(n?n.ownerDocument:document).body.offsetHeight}function z0(n,t,e){const i=n[ho];i&&(t=(t?[t,...i]:[...i]).join(" ")),t==null?n.removeAttribute("class"):e?n.setAttribute("class",t):n.className=t}const Ea=Symbol("_vod"),_p=Symbol("_vsh"),_i={name:"show",beforeMount(n,{value:t},e){n[Ea]=k0(n,e);const{transition:i}=e;i&&t?i.beforeEnter(n):Rr(n,t)},mounted(n,{value:t},{transition:e}){e&&t&&e.enter(n)},updated(n,{value:t,oldValue:e},{transition:i}){!t!=!e&&(i?t?(i.beforeEnter(n),Rr(n,!0),i.enter(n)):i.leave(n,()=>{Rr(n,!1)}):Rr(n,t))},beforeUnmount(n,{value:t}){Rr(n,t)}};function Rr(n,t){n.style.display=t?n[Ea]:"none",n[_p]=!t}let Co;function k0(n,{props:t}){let e=n.style.display;const i=t&&t.style;return e==="none"&&i&&(vp(Co||(Co=document.createElement("div")),null,i),e=Co.style.display,Co.style.cssText=""),e==="none"?"":e}const H0=Symbol(""),V0=/(?:^|;)\s*display\s*:/;function vp(n,t,e){const i=n.style,s=De(e);let r=!1;if(e&&!s){if(t)if(De(t))for(const o of t.split(";")){const a=o.slice(0,o.indexOf(":")).trim();e[a]==null&&Vr(i,a,"")}else for(const o in t)e[o]==null&&Vr(i,o,"");for(const o in e){o==="display"&&(r=!0);const a=e[o];a!=null?W0(n,o,!De(t)&&t?t[o]:void 0,a)||Vr(i,o,a):Vr(i,o,"")}}else if(s){if(t!==e){const o=i[H0];o&&(e+=";"+o),i.cssText=e,r=V0.test(e)}}else t&&n.removeAttribute("style");Ea in n&&((!s||t!==e)&&(n[Ea]=r?i.display:""),n[_p]&&(i.display="none"))}const Ro=/\s*!important$/;function Vr(n,t,e){if(Gt(e))e.forEach(i=>Vr(n,t,i));else if(e==null&&(e=""),t.startsWith("--"))Ro.test(e)?n.setProperty(t,e.replace(Ro,""),"important"):n.setProperty(t,e);else{const i=G0(n,t);Ro.test(e)?n.setProperty(Ps(i),e.replace(Ro,""),"important"):n[i]=e}}const _h=["Webkit","Moz","ms"],dl={};function G0(n,t){const e=dl[t];if(e)return e;let i=jn(t);if(i!=="filter"&&i in n)return dl[t]=i;i=sd(i);for(let s=0;s<_h.length;s++){const r=_h[s]+i;if(r in n)return dl[t]=r}return t}function W0(n,t,e,i){return n.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&De(i)&&e===i}const vh="http://www.w3.org/1999/xlink";function xh(n,t,e,i,s,r=Vm(t)){i&&t.startsWith("xlink:")?e==null?n.removeAttributeNS(vh,t.slice(6,t.length)):n.setAttributeNS(vh,t,e):e==null||r&&!od(e)?n.removeAttribute(t):n.setAttribute(t,r?"":ci(e)?String(e):e)}function yh(n,t,e,i,s){if(t==="innerHTML"||t==="textContent"){e!=null&&(n[t]=t==="innerHTML"?mp(e):e);return}const r=n.tagName;if(t==="value"&&r!=="PROGRESS"&&!r.includes("-")){const a=r==="OPTION"?n.getAttribute("value")||"":n.value,l=e==null?n.type==="checkbox"?"on":"":String(e);(a!==l||!("_value"in n))&&(n.value=l),e==null&&n.removeAttribute(t),n._value=e;return}let o=!1;if(e===""||e==null){const a=typeof n[t];a==="boolean"?e=od(e):e==null&&a==="string"?(e="",o=!0):a==="number"&&(e=0,o=!0)}try{n[t]=e}catch{}o&&n.removeAttribute(s||t)}function xp(n,t,e,i){n.addEventListener(t,e,i)}function X0(n,t,e,i){n.removeEventListener(t,e,i)}const Mh=Symbol("_vei");function $0(n,t,e,i,s=null){const r=n[Mh]||(n[Mh]={}),o=r[t];if(i&&o)o.value=i;else{const[a,l]=j0(t);if(i){const u=r[t]=J0(i,s);xp(n,a,u,l)}else o&&(X0(n,a,o,l),r[t]=void 0)}}const Y0=/(Once|Passive|Capture)$/,q0=/^on:?(?:Once|Passive|Capture)$/;function j0(n){let t,e;for(;(e=n.match(Y0))&&!q0.test(n);)t||(t={}),n=n.slice(0,n.length-e[1].length),t[e[1].toLowerCase()]=!0;return[n[2]===":"?n.slice(3):Ps(n.slice(2)),t]}let pl=0;const K0=Promise.resolve(),Z0=()=>pl||(K0.then(()=>pl=0),pl=Date.now());function J0(n,t){const e=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=e.attached)return;const s=e.value;if(Gt(s)){const r=i.stopImmediatePropagation;i.stopImmediatePropagation=()=>{r.call(i),i._stopped=!0};const o=s.slice(),a=[i];for(let l=0;l<o.length&&!i._stopped;l++){const u=o[l];u&&zn(u,t,5,a)}}else zn(s,t,5,[i])};return e.value=n,e.attached=Z0(),e}const Sh=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,Q0=(n,t,e,i,s,r)=>{const o=s==="svg";t==="class"?z0(n,i,o):t==="style"?vp(n,e,i):Ua(t)?Na(t)||$0(n,t,e,i,r):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):t_(n,t,i,o))?(yh(n,t,i),!n.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&xh(n,t,i,o,r,t!=="value")):n._isVueCE&&(e_(n,t)||n._def.__asyncLoader&&(/[A-Z]/.test(t)||!De(i)))?yh(n,jn(t),i,r,t):(t==="true-value"?n._trueValue=i:t==="false-value"&&(n._falseValue=i),xh(n,t,i,o))};function t_(n,t,e,i){if(i)return!!(t==="innerHTML"||t==="textContent"||t in n&&Sh(t)&&Qt(e));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&n.tagName==="IFRAME"||t==="form"||t==="list"&&n.tagName==="INPUT"||t==="type"&&n.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const s=n.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return Sh(t)&&De(e)?!1:t in n}function e_(n,t){const e=n._def.props;if(!e)return!1;const i=jn(t);return Array.isArray(e)?e.some(s=>jn(s)===i):Object.keys(e).some(s=>jn(s)===i)}const wh=n=>{const t=n.props["onUpdate:modelValue"]||!1;return Gt(t)?e=>ra(t,e):t},ml=Symbol("_assign"),n_={deep:!0,created(n,{value:t,modifiers:{number:e}},i){n._modelValue=t,xp(n,"change",()=>{const s=Array.prototype.filter.call(n.options,l=>l.selected).map(l=>e?ru(ba(l)):ba(l)),r=n.multiple,o=r?Es(n._modelValue)?new Set(s):s:s[0],a=n._pendingValue=[r,r?Gt(o)?s.slice():s:o];try{n[ml](o)}finally{Cd(()=>{n._pendingValue===a&&(n._pendingValue=void 0)})}}),n[ml]=wh(i)},mounted(n,{value:t,modifiers:{number:e}}){Eh(n,t,e)},beforeUpdate(n,{value:t},e){n._modelValue=t,n[ml]=wh(e)},updated(n,{value:t,modifiers:{number:e}}){const i=n._pendingValue;n._pendingValue=void 0,(!i||i[0]!==n.multiple||!i_(t,i[1],i[0]))&&Eh(n,t,e)}};function i_(n,t,e){if(!e||Gt(n))return Yi(n,t);if(Es(n)){if(n.size!==t.length)return!1;for(const i of t)if(!n.has(i))return!1;return!0}return!1}function Eh(n,t,e=!1){const i=n.multiple,s=Gt(t);if(!(i&&!s&&!Es(t))){for(let r=0,o=n.options.length;r<o;r++){const a=n.options[r],l=ba(a);if(i)if(s){const u=typeof l;u==="string"||u==="number"?a.selected=t.some(c=>String(c)===String(l)):a.selected=Xm(t,l)>-1}else a.selected=t.has(l)||e&&typeof l=="string"&&t.has(ru(l));else if(Yi(ba(a),t)){n.selectedIndex!==r&&(n.selectedIndex=r);return}}!i&&n.selectedIndex!==-1&&(n.selectedIndex=-1)}}function ba(n){return"_value"in n?n._value:n.value}const s_=["ctrl","shift","alt","meta"],r_={stop:n=>n.stopPropagation(),prevent:n=>n.preventDefault(),self:n=>n.target!==n.currentTarget,ctrl:n=>!n.ctrlKey,shift:n=>!n.shiftKey,alt:n=>!n.altKey,meta:n=>!n.metaKey,left:n=>"button"in n&&n.button!==0,middle:n=>"button"in n&&n.button!==1,right:n=>"button"in n&&n.button!==2,exact:(n,t)=>s_.some(e=>n[`${e}Key`]&&!t.includes(e))},cc=(n,t)=>{if(!n)return n;const e=n._withMods||(n._withMods={}),i=t.join(".");return e[i]||(e[i]=((s,...r)=>{for(let o=0;o<t.length;o++){const a=r_[t[o]];if(a&&a(s,t))return}return n(s,...r)}))},o_=ke({patchProp:Q0},L0);let bh;function a_(){return bh||(bh=u0(o_))}const l_=((...n)=>{const t=a_().createApp(...n),{mount:e}=t;return t.mount=i=>{const s=u_(i);if(!s)return;const r=t._component;!Qt(r)&&!r.render&&!r.template&&(r.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const o=e(s,!1,c_(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),o},t});function c_(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function u_(n){return De(n)?document.querySelector(n):n}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mu="171",or={ROTATE:0,DOLLY:1,PAN:2},er={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},h_=0,Th=1,f_=2,yp=1,Mp=2,Ei=3,Ki=0,fn=1,On=2,Xi=0,ar=1,Ah=2,Ch=3,Rh=4,d_=5,ds=100,p_=101,m_=102,g_=103,__=104,v_=200,x_=201,y_=202,M_=203,uc=204,hc=205,S_=206,w_=207,E_=208,b_=209,T_=210,A_=211,C_=212,R_=213,P_=214,fc=0,dc=1,pc=2,hr=3,mc=4,gc=5,_c=6,vc=7,Sp=0,L_=1,D_=2,$i=0,I_=1,U_=2,N_=3,gu=4,O_=5,F_=6,B_=7,wp=300,fr=301,dr=302,xc=303,yc=304,qa=306,Mc=1e3,_s=1001,Sc=1002,Cn=1003,z_=1004,Po=1005,oi=1006,gl=1007,vs=1008,Li=1009,Ep=1010,bp=1011,fo=1012,_u=1013,Ts=1014,ai=1015,Mo=1016,vu=1017,xu=1018,pr=1020,Tp=35902,Ap=1021,Cp=1022,qn=1023,Rp=1024,Pp=1025,lr=1026,mr=1027,yu=1028,Mu=1029,Lp=1030,Su=1031,wu=1033,la=33776,ca=33777,ua=33778,ha=33779,wc=35840,Ec=35841,bc=35842,Tc=35843,Ac=36196,Cc=37492,Rc=37496,Pc=37808,Lc=37809,Dc=37810,Ic=37811,Uc=37812,Nc=37813,Oc=37814,Fc=37815,Bc=37816,zc=37817,kc=37818,Hc=37819,Vc=37820,Gc=37821,fa=36492,Wc=36494,Xc=36495,Dp=36283,$c=36284,Yc=36285,qc=36286,k_=3200,H_=3201,Ip=0,V_=1,Gi="",Nn="srgb",gr="srgb-linear",Ta="linear",Se="srgb",Os=7680,Ph=519,G_=512,W_=513,X_=514,Up=515,$_=516,Y_=517,q_=518,j_=519,Lh=35044,Dh="300 es",Ci=2e3,Aa=2001;class Ls{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ih=1234567;const Jr=Math.PI/180,po=180/Math.PI;function Ds(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function ne(n,t,e){return Math.max(t,Math.min(e,n))}function Eu(n,t){return(n%t+t)%t}function K_(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Z_(n,t,e){return n!==t?(e-n)/(t-n):0}function Qr(n,t,e){return(1-e)*n+e*t}function J_(n,t,e,i){return Qr(n,t,1-Math.exp(-e*i))}function Q_(n,t=1){return t-Math.abs(Eu(n,t*2)-t)}function tv(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function ev(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function nv(n,t){return n+Math.floor(Math.random()*(t-n+1))}function iv(n,t){return n+Math.random()*(t-n)}function sv(n){return n*(.5-Math.random())}function rv(n){n!==void 0&&(Ih=n);let t=Ih+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ov(n){return n*Jr}function av(n){return n*po}function lv(n){return(n&n-1)===0&&n!==0}function cv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function uv(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function hv(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),u=r((t+i)/2),c=o((t+i)/2),h=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*c,l*h,l*f,a*u);break;case"YZY":n.set(l*f,a*c,l*h,a*u);break;case"ZXZ":n.set(l*h,l*f,a*c,a*u);break;case"XZX":n.set(a*c,l*g,l*d,a*u);break;case"YXY":n.set(l*d,a*c,l*g,a*u);break;case"ZYZ":n.set(l*g,l*d,a*c,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function an(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const So={DEG2RAD:Jr,RAD2DEG:po,generateUUID:Ds,clamp:ne,euclideanModulo:Eu,mapLinear:K_,inverseLerp:Z_,lerp:Qr,damp:J_,pingpong:Q_,smoothstep:tv,smootherstep:ev,randInt:nv,randFloat:iv,randFloatSpread:sv,seededRandom:rv,degToRad:ov,radToDeg:av,isPowerOfTwo:lv,ceilPowerOfTwo:cv,floorPowerOfTwo:uv,setQuaternionFromProperEuler:hv,normalize:an,denormalize:Qs};class St{constructor(t=0,e=0){St.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ee{constructor(t,e,i,s,r,o,a,l,u){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,u)}set(t,e,i,s,r,o,a,l,u){const c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],f=i[2],d=i[5],g=i[8],_=s[0],m=s[3],p=s[6],E=s[1],S=s[4],x=s[7],U=s[2],P=s[5],T=s[8];return r[0]=o*_+a*E+l*U,r[3]=o*m+a*S+l*P,r[6]=o*p+a*x+l*T,r[1]=u*_+c*E+h*U,r[4]=u*m+c*S+h*P,r[7]=u*p+c*x+h*T,r[2]=f*_+d*E+g*U,r[5]=f*m+d*S+g*P,r[8]=f*p+d*x+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8];return e*o*c-e*a*u-i*r*c+i*a*l+s*r*u-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=c*o-a*u,f=a*l-c*r,d=u*r-o*l,g=e*h+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(s*u-c*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(c*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*l-u*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*o+u*a)+o+t,-s*u,s*l,-s*(-u*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_l.makeScale(t,e)),this}rotate(t){return this.premultiply(_l.makeRotation(-t)),this}translate(t,e){return this.premultiply(_l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const _l=new ee;function Np(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ca(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fv(){const n=Ca("canvas");return n.style.display="block",n}const Uh={};function tr(n){n in Uh||(Uh[n]=!0,console.warn(n))}function dv(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function pv(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function mv(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Nh=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oh=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gv(){const n={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?Ta:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[gr]:{primaries:t,whitePoint:i,transfer:Ta,toXYZ:Nh,fromXYZ:Oh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:t,whitePoint:i,transfer:Se,toXYZ:Nh,fromXYZ:Oh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),n}const de=gv();function Pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function cr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Fs;class _v{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fs===void 0&&(Fs=Ca("canvas")),Fs.width=t.width,Fs.height=t.height;const i=Fs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Fs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ca("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Pi(e[i]/255)*255):e[i]=Pi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let vv=0;class Op{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vv++}),this.uuid=Ds(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vl(s[o].image)):r.push(vl(s[o]))}else r=vl(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function vl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_v.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let xv=0;class dn extends Ls{constructor(t=dn.DEFAULT_IMAGE,e=dn.DEFAULT_MAPPING,i=_s,s=_s,r=oi,o=vs,a=qn,l=Li,u=dn.DEFAULT_ANISOTROPY,c=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xv++}),this.uuid=Ds(),this.name="",this.source=new Op(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mc:t.x=t.x-Math.floor(t.x);break;case _s:t.x=t.x<0?0:1;break;case Sc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mc:t.y=t.y-Math.floor(t.y);break;case _s:t.y=t.y<0?0:1;break;case Sc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=wp;dn.DEFAULT_ANISOTROPY=1;class Ee{constructor(t=0,e=0,i=0,s=1){Ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,u=l[0],c=l[4],h=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(c-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(u+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(u+1)/2,x=(d+1)/2,U=(p+1)/2,P=(c+f)/4,T=(h+_)/4,L=(g+m)/4;return S>x&&S>U?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=P/i,r=T/i):x>U?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=P/s,r=L/s):U<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),i=T/r,s=L/r),this.set(i,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(f-c)*(f-c));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(h-_)/E,this.z=(f-c)/E,this.w=Math.acos((u+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yv extends Ls{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new dn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Op(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class As extends yv{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Fp extends dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mv extends dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cs{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],u=i[s+1],c=i[s+2],h=i[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=u,t[e+2]=c,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(h!==_||l!==f||u!==d||c!==g){let m=1-a;const p=l*f+u*d+c*g+h*_,E=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const U=Math.sqrt(S),P=Math.atan2(U,p*E);m=Math.sin(m*P)/U,a=Math.sin(a*P)/U}const x=a*E;if(l=l*m+f*x,u=u*m+d*x,c=c*m+g*x,h=h*m+_*x,m===1-a){const U=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=U,u*=U,c*=U,h*=U}}t[e]=l,t[e+1]=u,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],u=i[s+2],c=i[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+c*h+l*d-u*f,t[e+1]=l*g+c*f+u*h-a*d,t[e+2]=u*g+c*d+a*f-l*h,t[e+3]=c*g-a*h-l*f-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(s/2),h=a(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*c*h+u*d*g,this._y=u*d*h-f*c*g,this._z=u*c*g+f*d*h,this._w=u*c*h-f*d*g;break;case"YXZ":this._x=f*c*h+u*d*g,this._y=u*d*h-f*c*g,this._z=u*c*g-f*d*h,this._w=u*c*h+f*d*g;break;case"ZXY":this._x=f*c*h-u*d*g,this._y=u*d*h+f*c*g,this._z=u*c*g+f*d*h,this._w=u*c*h-f*d*g;break;case"ZYX":this._x=f*c*h-u*d*g,this._y=u*d*h+f*c*g,this._z=u*c*g-f*d*h,this._w=u*c*h+f*d*g;break;case"YZX":this._x=f*c*h+u*d*g,this._y=u*d*h+f*c*g,this._z=u*c*g-f*d*h,this._w=u*c*h-f*d*g;break;case"XZY":this._x=f*c*h-u*d*g,this._y=u*d*h-f*c*g,this._z=u*c*g+f*d*h,this._w=u*c*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],u=e[2],c=e[6],h=e[10],f=i+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-u)*d,this._z=(o-s)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(c-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+u)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(r-u)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+c)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+u)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,u=e._z,c=e._w;return this._x=i*c+o*a+s*u-r*l,this._y=s*c+o*l+r*a-i*u,this._z=r*c+o*u+i*l-s*a,this._w=o*c-i*a-s*l-r*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const u=Math.sqrt(l),c=Math.atan2(u,a),h=Math.sin((1-e)*c)/u,f=Math.sin(e*c)/u;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,i=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,u=2*(o*s-a*i),c=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*u+o*h-a*c,this.y=i+l*c+a*u-r*h,this.z=s+l*h+r*c-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return xl.copy(this).projectOnVector(t),this.sub(xl)}reflect(t){return this.sub(xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xl=new B,Fh=new Cs;class Is{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lo.copy(i.boundingBox)),Lo.applyMatrix4(t.matrixWorld),this.union(Lo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pr),Do.subVectors(this.max,Pr),Bs.subVectors(t.a,Pr),zs.subVectors(t.b,Pr),ks.subVectors(t.c,Pr),Ni.subVectors(zs,Bs),Oi.subVectors(ks,zs),is.subVectors(Bs,ks);let e=[0,-Ni.z,Ni.y,0,-Oi.z,Oi.y,0,-is.z,is.y,Ni.z,0,-Ni.x,Oi.z,0,-Oi.x,is.z,0,-is.x,-Ni.y,Ni.x,0,-Oi.y,Oi.x,0,-is.y,is.x,0];return!yl(e,Bs,zs,ks,Do)||(e=[1,0,0,0,1,0,0,0,1],!yl(e,Bs,zs,ks,Do))?!1:(Io.crossVectors(Ni,Oi),e=[Io.x,Io.y,Io.z],yl(e,Bs,zs,ks,Do))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const vi=[new B,new B,new B,new B,new B,new B,new B,new B],Vn=new B,Lo=new Is,Bs=new B,zs=new B,ks=new B,Ni=new B,Oi=new B,is=new B,Pr=new B,Do=new B,Io=new B,ss=new B;function yl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ss.fromArray(n,r);const a=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=t.dot(ss),u=e.dot(ss),c=i.dot(ss);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const Sv=new Is,Lr=new B,Ml=new B;class Sr{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Sv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lr.subVectors(t,this.center);const e=Lr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Lr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ml.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lr.copy(t.center).add(Ml)),this.expandByPoint(Lr.copy(t.center).sub(Ml))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const xi=new B,Sl=new B,Uo=new B,Fi=new B,wl=new B,No=new B,El=new B;class bu{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Sl.copy(t).add(e).multiplyScalar(.5),Uo.copy(e).sub(t).normalize(),Fi.copy(this.origin).sub(Sl);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Uo),a=Fi.dot(this.direction),l=-Fi.dot(Uo),u=Fi.lengthSq(),c=Math.abs(1-o*o);let h,f,d,g;if(c>0)if(h=o*l-a,f=o*a-l,g=r*c,h>=0)if(f>=-g)if(f<=g){const _=1/c;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+u}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+u;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+u;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+u):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+u):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+u);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Sl).addScaledVector(Uo,f),d}intersectSphere(t,e){xi.subVectors(t.center,this.origin);const i=xi.dot(this.direction),s=xi.dot(xi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(i=(t.min.x-f.x)*u,s=(t.max.x-f.x)*u):(i=(t.max.x-f.x)*u,s=(t.min.x-f.x)*u),c>=0?(r=(t.min.y-f.y)*c,o=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,o=(t.min.y-f.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,i,s,r){wl.subVectors(e,t),No.subVectors(i,t),El.crossVectors(wl,No);let o=this.direction.dot(El),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fi.subVectors(this.origin,t);const l=a*this.direction.dot(No.crossVectors(Fi,No));if(l<0)return null;const u=a*this.direction.dot(wl.cross(Fi));if(u<0||l+u>o)return null;const c=-a*Fi.dot(El);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,i,s,r,o,a,l,u,c,h,f,d,g,_,m){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,u,c,h,f,d,g,_,m)}set(t,e,i,s,r,o,a,l,u,c,h,f,d,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=u,p[6]=c,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),o=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s),c=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*c,d=o*h,g=a*c,_=a*h;e[0]=l*c,e[4]=-l*h,e[8]=u,e[1]=d+g*u,e[5]=f-_*u,e[9]=-a*l,e[2]=_-f*u,e[6]=g+d*u,e[10]=o*l}else if(t.order==="YXZ"){const f=l*c,d=l*h,g=u*c,_=u*h;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*u,e[1]=o*h,e[5]=o*c,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*c,d=l*h,g=u*c,_=u*h;e[0]=f-_*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*c,e[9]=_-f*a,e[2]=-o*u,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*c,d=o*h,g=a*c,_=a*h;e[0]=l*c,e[4]=g*u-d,e[8]=f*u+_,e[1]=l*h,e[5]=_*u+f,e[9]=d*u-g,e[2]=-u,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*u,g=a*l,_=a*u;e[0]=l*c,e[4]=_-f*h,e[8]=g*h+d,e[1]=h,e[5]=o*c,e[9]=-a*c,e[2]=-u*c,e[6]=d*h+g,e[10]=f-_*h}else if(t.order==="XZY"){const f=o*l,d=o*u,g=a*l,_=a*u;e[0]=l*c,e[4]=-h,e[8]=u*c,e[1]=f*h+_,e[5]=o*c,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*c,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wv,t,Ev)}lookAt(t,e,i){const s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Bi.crossVectors(i,Mn),Bi.lengthSq()===0&&(Math.abs(i.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Bi.crossVectors(i,Mn)),Bi.normalize(),Oo.crossVectors(Mn,Bi),s[0]=Bi.x,s[4]=Oo.x,s[8]=Mn.x,s[1]=Bi.y,s[5]=Oo.y,s[9]=Mn.y,s[2]=Bi.z,s[6]=Oo.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],f=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],E=i[3],S=i[7],x=i[11],U=i[15],P=s[0],T=s[4],L=s[8],w=s[12],M=s[1],N=s[5],z=s[9],X=s[13],st=s[2],K=s[6],H=s[10],J=s[14],$=s[3],pt=s[7],wt=s[11],Et=s[15];return r[0]=o*P+a*M+l*st+u*$,r[4]=o*T+a*N+l*K+u*pt,r[8]=o*L+a*z+l*H+u*wt,r[12]=o*w+a*X+l*J+u*Et,r[1]=c*P+h*M+f*st+d*$,r[5]=c*T+h*N+f*K+d*pt,r[9]=c*L+h*z+f*H+d*wt,r[13]=c*w+h*X+f*J+d*Et,r[2]=g*P+_*M+m*st+p*$,r[6]=g*T+_*N+m*K+p*pt,r[10]=g*L+_*z+m*H+p*wt,r[14]=g*w+_*X+m*J+p*Et,r[3]=E*P+S*M+x*st+U*$,r[7]=E*T+S*N+x*K+U*pt,r[11]=E*L+S*z+x*H+U*wt,r[15]=E*w+S*X+x*J+U*Et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],u=t[13],c=t[2],h=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*h-s*u*h-r*a*f+i*u*f+s*a*d-i*l*d)+_*(+e*l*d-e*u*f+r*o*f-s*o*d+s*u*c-r*l*c)+m*(+e*u*h-e*a*d-r*o*h+i*o*d+r*a*c-i*u*c)+p*(-s*a*c-e*l*h+e*a*f+s*o*h-i*o*f+i*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],E=h*m*u-_*f*u+_*l*d-a*m*d-h*l*p+a*f*p,S=g*f*u-c*m*u-g*l*d+o*m*d+c*l*p-o*f*p,x=c*_*u-g*h*u+g*a*d-o*_*d-c*a*p+o*h*p,U=g*h*l-c*_*l-g*a*f+o*_*f+c*a*m-o*h*m,P=e*E+i*S+s*x+r*U;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/P;return t[0]=E*T,t[1]=(_*f*r-h*m*r-_*s*d+i*m*d+h*s*p-i*f*p)*T,t[2]=(a*m*r-_*l*r+_*s*u-i*m*u-a*s*p+i*l*p)*T,t[3]=(h*l*r-a*f*r-h*s*u+i*f*u+a*s*d-i*l*d)*T,t[4]=S*T,t[5]=(c*m*r-g*f*r+g*s*d-e*m*d-c*s*p+e*f*p)*T,t[6]=(g*l*r-o*m*r-g*s*u+e*m*u+o*s*p-e*l*p)*T,t[7]=(o*f*r-c*l*r+c*s*u-e*f*u-o*s*d+e*l*d)*T,t[8]=x*T,t[9]=(g*h*r-c*_*r-g*i*d+e*_*d+c*i*p-e*h*p)*T,t[10]=(o*_*r-g*a*r+g*i*u-e*_*u-o*i*p+e*a*p)*T,t[11]=(c*a*r-o*h*r-c*i*u+e*h*u+o*i*d-e*a*d)*T,t[12]=U*T,t[13]=(c*_*s-g*h*s+g*i*f-e*_*f-c*i*m+e*h*m)*T,t[14]=(g*a*s-o*_*s-g*i*l+e*_*l+o*i*m-e*a*m)*T,t[15]=(o*h*s-c*a*s+c*i*l-e*h*l-o*i*f+e*a*f)*T,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,u=r*o,c=r*a;return this.set(u*o+i,u*a-s*l,u*l+s*a,0,u*a+s*l,c*a+i,c*l-s*o,0,u*l-s*a,c*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,u=r+r,c=o+o,h=a+a,f=r*u,d=r*c,g=r*h,_=o*c,m=o*h,p=a*h,E=l*u,S=l*c,x=l*h,U=i.x,P=i.y,T=i.z;return s[0]=(1-(_+p))*U,s[1]=(d+x)*U,s[2]=(g-S)*U,s[3]=0,s[4]=(d-x)*P,s[5]=(1-(f+p))*P,s[6]=(m+E)*P,s[7]=0,s[8]=(g+S)*T,s[9]=(m-E)*T,s[10]=(1-(f+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Hs.set(s[0],s[1],s[2]).length();const o=Hs.set(s[4],s[5],s[6]).length(),a=Hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Gn.copy(this);const u=1/r,c=1/o,h=1/a;return Gn.elements[0]*=u,Gn.elements[1]*=u,Gn.elements[2]*=u,Gn.elements[4]*=c,Gn.elements[5]*=c,Gn.elements[6]*=c,Gn.elements[8]*=h,Gn.elements[9]*=h,Gn.elements[10]*=h,e.setFromRotationMatrix(Gn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ci){const l=this.elements,u=2*r/(e-t),c=2*r/(i-s),h=(e+t)/(e-t),f=(i+s)/(i-s);let d,g;if(a===Ci)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Aa)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=c,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ci){const l=this.elements,u=1/(e-t),c=1/(i-s),h=1/(o-r),f=(e+t)*u,d=(i+s)*c;let g,_;if(a===Ci)g=(o+r)*h,_=-2*h;else if(a===Aa)g=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Hs=new B,Gn=new _e,wv=new B(0,0,0),Ev=new B(1,1,1),Bi=new B,Oo=new B,Mn=new B,Bh=new _e,zh=new Cs;class fi{constructor(t=0,e=0,i=0,s=fi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],u=s[5],c=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Bh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zh.setFromEuler(this),this.setFromQuaternion(zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fi.DEFAULT_ORDER="XYZ";class Bp{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let bv=0;const kh=new B,Vs=new Cs,yi=new _e,Fo=new B,Dr=new B,Tv=new B,Av=new Cs,Hh=new B(1,0,0),Vh=new B(0,1,0),Gh=new B(0,0,1),Wh={type:"added"},Cv={type:"removed"},Gs={type:"childadded",child:null},bl={type:"childremoved",child:null};class ze extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new B,e=new fi,i=new Cs,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new ee}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(Hh,t)}rotateY(t){return this.rotateOnAxis(Vh,t)}rotateZ(t){return this.rotateOnAxis(Gh,t)}translateOnAxis(t,e){return kh.copy(t).applyQuaternion(this.quaternion),this.position.add(kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hh,t)}translateY(t){return this.translateOnAxis(Vh,t)}translateZ(t){return this.translateOnAxis(Gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Fo.copy(t):Fo.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Dr,Fo,this.up):yi.lookAt(Fo,Dr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(yi),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wh),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cv),bl.child=t,this.dispatchEvent(bl),bl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wh),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,Tv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,Av,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),u=o(t.textures),c=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}ze.DEFAULT_UP=new B(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wn=new B,Mi=new B,Tl=new B,Si=new B,Ws=new B,Xs=new B,Xh=new B,Al=new B,Cl=new B,Rl=new B,Pl=new Ee,Ll=new Ee,Dl=new Ee;class Yn{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Wn.subVectors(t,e),s.cross(Wn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Wn.subVectors(s,e),Mi.subVectors(i,e),Tl.subVectors(t,e);const o=Wn.dot(Wn),a=Wn.dot(Mi),l=Wn.dot(Tl),u=Mi.dot(Mi),c=Mi.dot(Tl),h=o*u-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(u*l-a*c)*f,g=(o*c-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(o,Si.y),l.addScaledVector(a,Si.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Pl.setScalar(0),Ll.setScalar(0),Dl.setScalar(0),Pl.fromBufferAttribute(t,e),Ll.fromBufferAttribute(t,i),Dl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Pl,r.x),o.addScaledVector(Ll,r.y),o.addScaledVector(Dl,r.z),o}static isFrontFacing(t,e,i,s){return Wn.subVectors(i,e),Mi.subVectors(t,e),Wn.cross(Mi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Wn.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Yn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Yn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Yn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Yn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Yn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Ws.subVectors(s,i),Xs.subVectors(r,i),Al.subVectors(t,i);const l=Ws.dot(Al),u=Xs.dot(Al);if(l<=0&&u<=0)return e.copy(i);Cl.subVectors(t,s);const c=Ws.dot(Cl),h=Xs.dot(Cl);if(c>=0&&h<=c)return e.copy(s);const f=l*h-c*u;if(f<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(i).addScaledVector(Ws,o);Rl.subVectors(t,r);const d=Ws.dot(Rl),g=Xs.dot(Rl);if(g>=0&&d<=g)return e.copy(r);const _=d*u-l*g;if(_<=0&&u>=0&&g<=0)return a=u/(u-g),e.copy(i).addScaledVector(Xs,a);const m=c*g-d*h;if(m<=0&&h-c>=0&&d-g>=0)return Xh.subVectors(r,s),a=(h-c)/(h-c+(d-g)),e.copy(s).addScaledVector(Xh,a);const p=1/(m+_+f);return o=_*p,a=f*p,e.copy(i).addScaledVector(Ws,o).addScaledVector(Xs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Bo={h:0,s:0,l:0};function Il(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Bt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=de.workingColorSpace){if(t=Eu(t,1),e=ne(e,0,1),i=ne(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Il(o,r,t+1/3),this.g=Il(o,r,t),this.b=Il(o,r,t-1/3)}return de.toWorkingColorSpace(this,s),this}setStyle(t,e=Nn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){const i=zp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=cr(t.r),this.g=cr(t.g),this.b=cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return de.fromWorkingColorSpace(nn.copy(this),t),Math.round(ne(nn.r*255,0,255))*65536+Math.round(ne(nn.g*255,0,255))*256+Math.round(ne(nn.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(nn.copy(this),e);const i=nn.r,s=nn.g,r=nn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=u,t.l=c,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=Nn){de.fromWorkingColorSpace(nn.copy(this),t);const e=nn.r,i=nn.g,s=nn.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Bo);const i=Qr(zi.h,Bo.h,e),s=Qr(zi.s,Bo.s,e),r=Qr(zi.l,Bo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new Bt;Bt.NAMES=zp;let Rv=0;class wr extends Ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=ar,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uc,this.blendDst=hc,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ar&&(i.blending=this.blending),this.side!==Ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==uc&&(i.blendSrc=this.blendSrc),this.blendDst!==hc&&(i.blendDst=this.blendDst),this.blendEquation!==ds&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==hr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ph&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ja extends wr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Sp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fe=new B,zo=new St;class Rn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Lh,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)zo.fromBufferAttribute(this,e),zo.applyMatrix3(t),this.setXY(e,zo.x,zo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Qs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=an(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qs(e,this.array)),e}setX(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qs(e,this.array)),e}setY(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qs(e,this.array)),e}setW(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),i=an(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),i=an(i,this.array),s=an(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),i=an(i,this.array),s=an(s,this.array),r=an(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lh&&(t.usage=this.usage),t}}class kp extends Rn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Hp extends Rn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ve extends Rn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Pv=0;const Un=new _e,Ul=new ze,$s=new B,Sn=new Is,Ir=new Is,qe=new B;class Xe extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pv++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Np(t)?Hp:kp)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,i){return Un.makeTranslation(t,e,i),this.applyMatrix4(Un),this}scale(t,e,i){return Un.makeScale(t,e,i),this.applyMatrix4(Un),this}lookAt(t){return Ul.lookAt(t),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ve(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(Sn.min,Ir.min),Sn.expandByPoint(qe),qe.addVectors(Sn.max,Ir.max),Sn.expandByPoint(qe)):(Sn.expandByPoint(Ir.min),Sn.expandByPoint(Ir.max))}Sn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(qe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)qe.fromBufferAttribute(a,u),l&&($s.fromBufferAttribute(t,u),qe.add($s)),s=Math.max(s,i.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<i.count;L++)a[L]=new B,l[L]=new B;const u=new B,c=new B,h=new B,f=new St,d=new St,g=new St,_=new B,m=new B;function p(L,w,M){u.fromBufferAttribute(i,L),c.fromBufferAttribute(i,w),h.fromBufferAttribute(i,M),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),c.sub(u),h.sub(u),d.sub(f),g.sub(f);const N=1/(d.x*g.y-g.x*d.y);isFinite(N)&&(_.copy(c).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(N),m.copy(h).multiplyScalar(d.x).addScaledVector(c,-g.x).multiplyScalar(N),a[L].add(_),a[w].add(_),a[M].add(_),l[L].add(m),l[w].add(m),l[M].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let L=0,w=E.length;L<w;++L){const M=E[L],N=M.start,z=M.count;for(let X=N,st=N+z;X<st;X+=3)p(t.getX(X+0),t.getX(X+1),t.getX(X+2))}const S=new B,x=new B,U=new B,P=new B;function T(L){U.fromBufferAttribute(s,L),P.copy(U);const w=a[L];S.copy(w),S.sub(U.multiplyScalar(U.dot(w))).normalize(),x.crossVectors(P,w);const N=x.dot(l[L])<0?-1:1;o.setXYZW(L,S.x,S.y,S.z,N)}for(let L=0,w=E.length;L<w;++L){const M=E[L],N=M.start,z=M.count;for(let X=N,st=N+z;X<st;X+=3)T(t.getX(X+0)),T(t.getX(X+1)),T(t.getX(X+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Rn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new B,r=new B,o=new B,a=new B,l=new B,u=new B,c=new B,h=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),c.subVectors(o,r),h.subVectors(s,r),c.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),u.fromBufferAttribute(i,m),a.add(c),l.add(c),u.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,u.x,u.y,u.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),c.subVectors(o,r),h.subVectors(s,r),c.cross(h),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,l){const u=a.array,c=a.itemSize,h=a.normalized,f=new u.constructor(l.length*c);let d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*c;for(let p=0;p<c;p++)f[g++]=u[d++]}return new Rn(f,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Xe,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],u=t(l,i);e.setAttribute(a,u)}const r=this.morphAttributes;for(const a in r){const l=[],u=r[a];for(let c=0,h=u.length;c<h;c++){const f=u[c],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const u=i[l];t.data.attributes[l]=u.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,f=u.length;h<f;h++){const d=u[h];c.push(d.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const u in s){const c=s[u];this.setAttribute(u,c.clone(e))}const r=t.morphAttributes;for(const u in r){const c=[],h=r[u];for(let f=0,d=h.length;f<d;f++)c.push(h[f].clone(e));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let u=0,c=o.length;u<c;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $h=new _e,rs=new bu,ko=new Sr,Yh=new B,Ho=new B,Vo=new B,Go=new B,Nl=new B,Wo=new B,qh=new B,Xo=new B;class gt extends ze{constructor(t=new Xe,e=new ja){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Wo.set(0,0,0);for(let l=0,u=r.length;l<u;l++){const c=a[l],h=r[l];c!==0&&(Nl.fromBufferAttribute(h,t),o?Wo.addScaledVector(Nl,c):Wo.addScaledVector(Nl.sub(e),c))}e.add(Wo)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ko.copy(i.boundingSphere),ko.applyMatrix4(r),rs.copy(t.ray).recast(t.near),!(ko.containsPoint(rs.origin)===!1&&(rs.intersectSphere(ko,Yh)===null||rs.origin.distanceToSquared(Yh)>(t.far-t.near)**2))&&($h.copy(r).invert(),rs.copy(t.ray).applyMatrix4($h),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],E=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=E,U=S;x<U;x+=3){const P=a.getX(x),T=a.getX(x+1),L=a.getX(x+2);s=$o(this,p,t,i,u,c,h,P,T,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const E=a.getX(m),S=a.getX(m+1),x=a.getX(m+2);s=$o(this,o,t,i,u,c,h,E,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],E=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=E,U=S;x<U;x+=3){const P=x,T=x+1,L=x+2;s=$o(this,p,t,i,u,c,h,P,T,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const E=m,S=m+1,x=m+2;s=$o(this,o,t,i,u,c,h,E,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Lv(n,t,e,i,s,r,o,a){let l;if(t.side===fn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ki,a),l===null)return null;Xo.copy(a),Xo.applyMatrix4(n.matrixWorld);const u=e.ray.origin.distanceTo(Xo);return u<e.near||u>e.far?null:{distance:u,point:Xo.clone(),object:n}}function $o(n,t,e,i,s,r,o,a,l,u){n.getVertexPosition(a,Ho),n.getVertexPosition(l,Vo),n.getVertexPosition(u,Go);const c=Lv(n,t,e,i,Ho,Vo,Go,qh);if(c){const h=new B;Yn.getBarycoord(qh,Ho,Vo,Go,h),s&&(c.uv=Yn.getInterpolatedAttribute(s,a,l,u,h,new St)),r&&(c.uv1=Yn.getInterpolatedAttribute(r,a,l,u,h,new St)),o&&(c.normal=Yn.getInterpolatedAttribute(o,a,l,u,h,new B),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const f={a,b:l,c:u,normal:new B,materialIndex:0};Yn.getNormal(Ho,Vo,Go,f.normal),c.face=f,c.barycoord=h}return c}class re extends Xe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],u=[],c=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(h,2));function g(_,m,p,E,S,x,U,P,T,L,w){const M=x/T,N=U/L,z=x/2,X=U/2,st=P/2,K=T+1,H=L+1;let J=0,$=0;const pt=new B;for(let wt=0;wt<H;wt++){const Et=wt*N-X;for(let ft=0;ft<K;ft++){const qt=ft*M-z;pt[_]=qt*E,pt[m]=Et*S,pt[p]=st,u.push(pt.x,pt.y,pt.z),pt[_]=0,pt[m]=0,pt[p]=P>0?1:-1,c.push(pt.x,pt.y,pt.z),h.push(ft/T),h.push(1-wt/L),J+=1}}for(let wt=0;wt<L;wt++)for(let Et=0;Et<T;Et++){const ft=f+Et+K*wt,qt=f+Et+K*(wt+1),lt=f+(Et+1)+K*(wt+1),dt=f+(Et+1)+K*wt;l.push(ft,qt,dt),l.push(qt,lt,dt),$+=6}a.addGroup(d,$,w),d+=$,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new re(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function _r(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function cn(n){const t={};for(let e=0;e<n.length;e++){const i=_r(n[e]);for(const s in i)t[s]=i[s]}return t}function Dv(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Vp(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const Iv={clone:_r,merge:cn};var Uv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Di extends wr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uv,this.fragmentShader=Nv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_r(t.uniforms),this.uniformsGroups=Dv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Gp extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ki=new B,jh=new St,Kh=new St;class _n extends Gp{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=po*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return po*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,jh,Kh),e.subVectors(Kh,jh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Jr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/u,s*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ys=-90,qs=1;class Ov extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new _n(Ys,qs,t,e);s.layers=this.layers,this.add(s);const r=new _n(Ys,qs,t,e);r.layers=this.layers,this.add(r);const o=new _n(Ys,qs,t,e);o.layers=this.layers,this.add(o);const a=new _n(Ys,qs,t,e);a.layers=this.layers,this.add(a);const l=new _n(Ys,qs,t,e);l.layers=this.layers,this.add(l);const u=new _n(Ys,qs,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const u of e)this.remove(u);if(t===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Aa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,u,c]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,u),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,c),t.setRenderTarget(h,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Wp extends dn{constructor(t,e,i,s,r,o,a,l,u,c){t=t!==void 0?t:[],e=e!==void 0?e:fr,super(t,e,i,s,r,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Fv extends As{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Wp(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:oi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new re(5,5,5),r=new Di({name:"CubemapFromEquirect",uniforms:_r(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:Xi});r.uniforms.tEquirect.value=e;const o=new gt(s,r),a=e.minFilter;return e.minFilter===vs&&(e.minFilter=oi),new Ov(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class Tu{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new Tu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Bv extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class zv extends dn{constructor(t=null,e=1,i=1,s,r,o,a,l,u=Cn,c=Cn,h,f){super(null,o,a,l,u,c,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zh extends Rn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const js=new _e,Jh=new _e,Yo=[],Qh=new Is,kv=new _e,Ur=new gt,Nr=new Sr;class Or extends gt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,kv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Is),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,js),Qh.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(Qh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,js),Nr.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(Nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(i),t.ray.intersectsSphere(Nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),Jh.multiplyMatrices(i,js),Ur.matrixWorld=Jh,Ur.raycast(t,Yo);for(let o=0,a=Yo.length;o<a;o++){const l=Yo[o];l.instanceId=r,l.object=this,e.push(l)}Yo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Zh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new zv(new Float32Array(s*this.count),s,this.count,yu,ai));const r=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Ol=new B,Hv=new B,Vv=new ee;class Vi{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Ol.subVectors(i,e).cross(Hv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ol),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Vv.getNormalMatrix(t),s=this.coplanarPoint(Ol).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const os=new Sr,qo=new B;class Au{constructor(t=new Vi,e=new Vi,i=new Vi,s=new Vi,r=new Vi,o=new Vi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ci){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],u=s[4],c=s[5],h=s[6],f=s[7],d=s[8],g=s[9],_=s[10],m=s[11],p=s[12],E=s[13],S=s[14],x=s[15];if(i[0].setComponents(l-r,f-u,m-d,x-p).normalize(),i[1].setComponents(l+r,f+u,m+d,x+p).normalize(),i[2].setComponents(l+o,f+c,m+g,x+E).normalize(),i[3].setComponents(l-o,f-c,m-g,x-E).normalize(),i[4].setComponents(l-a,f-h,m-_,x-S).normalize(),e===Ci)i[5].setComponents(l+a,f+h,m+_,x+S).normalize();else if(e===Aa)i[5].setComponents(a,h,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){return os.center.set(0,0,0),os.radius=.7071067811865476,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(qo.x=s.normal.x>0?t.max.x:t.min.x,qo.y=s.normal.y>0?t.max.y:t.min.y,qo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ra extends wr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const tf=new _e,jc=new bu,jo=new Sr,Ko=new B;class Kc extends ze{constructor(t=new Xe,e=new Ra){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jo.copy(i.boundingSphere),jo.applyMatrix4(s),jo.radius+=r,t.ray.intersectsSphere(jo)===!1)return;tf.copy(s).invert(),jc.copy(t.ray).applyMatrix4(tf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,_=d;g<_;g++){const m=u.getX(g);Ko.fromBufferAttribute(h,m),ef(Ko,m,l,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,_=d;g<_;g++)Ko.fromBufferAttribute(h,g),ef(Ko,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ef(n,t,e,i,s,r,o){const a=jc.distanceSqToPoint(n);if(a<e){const l=new B;jc.closestPointToPoint(n,l),l.applyMatrix4(i);const u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ge extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Xp extends dn{constructor(t,e,i,s,r,o,a,l,u,c=lr){if(c!==lr&&c!==mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===lr&&(i=Ts),i===void 0&&c===mr&&(i=pr),super(null,s,r,o,a,l,c,i,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Cn,this.minFilter=l!==void 0?l:Cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class di{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,u;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),u=i[s]-o,u<0)a=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const c=i[s],f=i[s+1]-c,d=(o-c)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new St:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new B,s=[],r=[],o=[],a=new B,l=new _e;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let u=Number.MAX_VALUE;const c=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=u&&(u=c,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),f<=u&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ne(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ne(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Cu extends di{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new St){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=u-this.aY;l=f*c-d*h+this.aX,u=f*h+d*c+this.aY}return i.set(l,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Gv extends Cu{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ru(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,u){s(o,a,u*(a-r),u*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,u,c,h){let f=(o-r)/u-(a-r)/(u+c)+(a-o)/c,d=(a-o)/c-(l-o)/(c+h)+(l-a)/h;f*=c,d*=c,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const Zo=new B,Fl=new Ru,Bl=new Ru,zl=new Ru;class Wv extends di{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let u,c;this.closed||a>0?u=s[(a-1)%r]:(Zo.subVectors(s[0],s[1]).add(s[0]),u=Zo);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(Zo.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Zo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(u.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(c),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Fl.initNonuniformCatmullRom(u.x,h.x,f.x,c.x,g,_,m),Bl.initNonuniformCatmullRom(u.y,h.y,f.y,c.y,g,_,m),zl.initNonuniformCatmullRom(u.z,h.z,f.z,c.z,g,_,m)}else this.curveType==="catmullrom"&&(Fl.initCatmullRom(u.x,h.x,f.x,c.x,this.tension),Bl.initCatmullRom(u.y,h.y,f.y,c.y,this.tension),zl.initCatmullRom(u.z,h.z,f.z,c.z,this.tension));return i.set(Fl.calc(l),Bl.calc(l),zl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function nf(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Xv(n,t){const e=1-n;return e*e*t}function $v(n,t){return 2*(1-n)*n*t}function Yv(n,t){return n*n*t}function to(n,t,e,i){return Xv(n,t)+$v(n,e)+Yv(n,i)}function qv(n,t){const e=1-n;return e*e*e*t}function jv(n,t){const e=1-n;return 3*e*e*n*t}function Kv(n,t){return 3*(1-n)*n*n*t}function Zv(n,t){return n*n*n*t}function eo(n,t,e,i,s){return qv(n,t)+jv(n,e)+Kv(n,i)+Zv(n,s)}class $p extends di{constructor(t=new St,e=new St,i=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new St){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(eo(t,s.x,r.x,o.x,a.x),eo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Jv extends di{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(eo(t,s.x,r.x,o.x,a.x),eo(t,s.y,r.y,o.y,a.y),eo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yp extends di{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qv extends di{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qp extends di{constructor(t=new St,e=new St,i=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new St){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(to(t,s.x,r.x,o.x),to(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tx extends di{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(to(t,s.x,r.x,o.x),to(t,s.y,r.y,o.y),to(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jp extends di{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],u=s[o],c=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(nf(a,l.x,u.x,c.x,h.x),nf(a,l.y,u.y,c.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new St().fromArray(s))}return this}}var Zc=Object.freeze({__proto__:null,ArcCurve:Gv,CatmullRomCurve3:Wv,CubicBezierCurve:$p,CubicBezierCurve3:Jv,EllipseCurve:Cu,LineCurve:Yp,LineCurve3:Qv,QuadraticBezierCurve:qp,QuadraticBezierCurve3:tx,SplineCurve:jp});class ex extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Zc[s.type]().fromJSON(s))}return this}}class sf extends ex{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Yp(this.currentPoint.clone(),new St(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new qp(this.currentPoint.clone(),new St(t,e),new St(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new $p(this.currentPoint.clone(),new St(t,e),new St(i,s),new St(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new jp(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+u,e+c,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const u=new Cu(t,e,i,s,r,o,a,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Pa extends Xe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],u=new B,c=new St;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=i+h/e*s;u.x=t*Math.cos(d),u.y=t*Math.sin(d),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[f]/t+1)/2,c.y=(o[f+1]/t+1)/2,l.push(c.x,c.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(a,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pa(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Te extends Xe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const u=this;s=Math.floor(s),r=Math.floor(r);const c=[],h=[],f=[],d=[];let g=0;const _=[],m=i/2;let p=0;E(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new ve(h,3)),this.setAttribute("normal",new ve(f,3)),this.setAttribute("uv",new ve(d,2));function E(){const x=new B,U=new B;let P=0;const T=(e-t)/i;for(let L=0;L<=r;L++){const w=[],M=L/r,N=M*(e-t)+t;for(let z=0;z<=s;z++){const X=z/s,st=X*l+a,K=Math.sin(st),H=Math.cos(st);U.x=N*K,U.y=-M*i+m,U.z=N*H,h.push(U.x,U.y,U.z),x.set(K,T,H).normalize(),f.push(x.x,x.y,x.z),d.push(X,1-M),w.push(g++)}_.push(w)}for(let L=0;L<s;L++)for(let w=0;w<r;w++){const M=_[w][L],N=_[w+1][L],z=_[w+1][L+1],X=_[w][L+1];(t>0||w!==0)&&(c.push(M,N,X),P+=3),(e>0||w!==r-1)&&(c.push(N,z,X),P+=3)}u.addGroup(p,P,0),p+=P}function S(x){const U=g,P=new St,T=new B;let L=0;const w=x===!0?t:e,M=x===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;const N=g;for(let z=0;z<=s;z++){const st=z/s*l+a,K=Math.cos(st),H=Math.sin(st);T.x=w*H,T.y=m*M,T.z=w*K,h.push(T.x,T.y,T.z),f.push(0,M,0),P.x=K*.5+.5,P.y=H*.5*M+.5,d.push(P.x,P.y),g++}for(let z=0;z<s;z++){const X=U+z,st=N+z;x===!0?c.push(st,st+1,X):c.push(st+1,st,X),L+=3}u.addGroup(p,L,x===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Te(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ka extends Te{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ka(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Pu extends Xe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),u(i),c(),this.setAttribute("position",new ve(r,3)),this.setAttribute("normal",new ve(r.slice(),3)),this.setAttribute("uv",new ve(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){const S=new B,x=new B,U=new B;for(let P=0;P<e.length;P+=3)d(e[P+0],S),d(e[P+1],x),d(e[P+2],U),l(S,x,U,E)}function l(E,S,x,U){const P=U+1,T=[];for(let L=0;L<=P;L++){T[L]=[];const w=E.clone().lerp(x,L/P),M=S.clone().lerp(x,L/P),N=P-L;for(let z=0;z<=N;z++)z===0&&L===P?T[L][z]=w:T[L][z]=w.clone().lerp(M,z/N)}for(let L=0;L<P;L++)for(let w=0;w<2*(P-L)-1;w++){const M=Math.floor(w/2);w%2===0?(f(T[L][M+1]),f(T[L+1][M]),f(T[L][M])):(f(T[L][M+1]),f(T[L+1][M+1]),f(T[L+1][M]))}}function u(E){const S=new B;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(E),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function c(){const E=new B;for(let S=0;S<r.length;S+=3){E.x=r[S+0],E.y=r[S+1],E.z=r[S+2];const x=m(E)/2/Math.PI+.5,U=p(E)/Math.PI+.5;o.push(x,1-U)}g(),h()}function h(){for(let E=0;E<o.length;E+=6){const S=o[E+0],x=o[E+2],U=o[E+4],P=Math.max(S,x,U),T=Math.min(S,x,U);P>.9&&T<.1&&(S<.2&&(o[E+0]+=1),x<.2&&(o[E+2]+=1),U<.2&&(o[E+4]+=1))}}function f(E){r.push(E.x,E.y,E.z)}function d(E,S){const x=E*3;S.x=t[x+0],S.y=t[x+1],S.z=t[x+2]}function g(){const E=new B,S=new B,x=new B,U=new B,P=new St,T=new St,L=new St;for(let w=0,M=0;w<r.length;w+=9,M+=6){E.set(r[w+0],r[w+1],r[w+2]),S.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),P.set(o[M+0],o[M+1]),T.set(o[M+2],o[M+3]),L.set(o[M+4],o[M+5]),U.copy(E).add(S).add(x).divideScalar(3);const N=m(U);_(P,M+0,E,N),_(T,M+2,S,N),_(L,M+4,x,N)}}function _(E,S,x,U){U<0&&E.x===1&&(o[S]=E.x-1),x.x===0&&x.z===0&&(o[S]=U/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pu(t.vertices,t.indices,t.radius,t.details)}}class Kp extends sf{constructor(t){super(t),this.uuid=Ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new sf().fromJSON(s))}return this}}const nx={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Zp(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,u,c,h,f,d;if(i&&(r=ax(n,t,r,e)),n.length>80*e){a=u=n[0],l=c=n[1];for(let g=e;g<s;g+=e)h=n[g],f=n[g+1],h<a&&(a=h),f<l&&(l=f),h>u&&(u=h),f>c&&(c=f);d=Math.max(u-a,c-l),d=d!==0?32767/d:0}return mo(r,o,e,a,l,d,0),o}};function Zp(n,t,e,i,s){let r,o;if(s===vx(n,t,e,i)>0)for(r=t;r<e;r+=i)o=rf(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=rf(r,n[r],n[r+1],o);return o&&Za(o,o.next)&&(_o(o),o=o.next),o}function Rs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Za(e,e.next)||Le(e.prev,e,e.next)===0)){if(_o(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function mo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&fx(n,i,s,r);let a=n,l,u;for(;n.prev!==n.next;){if(l=n.prev,u=n.next,r?sx(n,i,s,r):ix(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(u.i/e|0),_o(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=rx(Rs(n),t,e),mo(n,t,e,i,s,r,2)):o===2&&ox(n,t,e,i,s,r):mo(Rs(n),t,e,i,s,r,1);break}}}function ix(n){const t=n.prev,e=n,i=n.next;if(Le(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,u=i.y,c=s<r?s<o?s:o:r<o?r:o,h=a<l?a<u?a:u:l<u?l:u,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>u?a:u:l>u?l:u;let g=i.next;for(;g!==t;){if(g.x>=c&&g.x<=f&&g.y>=h&&g.y<=d&&nr(s,a,r,l,o,u,g.x,g.y)&&Le(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function sx(n,t,e,i){const s=n.prev,r=n,o=n.next;if(Le(s,r,o)>=0)return!1;const a=s.x,l=r.x,u=o.x,c=s.y,h=r.y,f=o.y,d=a<l?a<u?a:u:l<u?l:u,g=c<h?c<f?c:f:h<f?h:f,_=a>l?a>u?a:u:l>u?l:u,m=c>h?c>f?c:f:h>f?h:f,p=Jc(d,g,t,e,i),E=Jc(_,m,t,e,i);let S=n.prevZ,x=n.nextZ;for(;S&&S.z>=p&&x&&x.z<=E;){if(S.x>=d&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&nr(a,c,l,h,u,f,S.x,S.y)&&Le(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&nr(a,c,l,h,u,f,x.x,x.y)&&Le(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&nr(a,c,l,h,u,f,S.x,S.y)&&Le(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=E;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&nr(a,c,l,h,u,f,x.x,x.y)&&Le(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function rx(n,t,e){let i=n;do{const s=i.prev,r=i.next.next;!Za(s,r)&&Jp(s,i,i.next,r)&&go(s,r)&&go(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),_o(i),_o(i.next),i=n=r),i=i.next}while(i!==n);return Rs(i)}function ox(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mx(o,a)){let l=Qp(o,a);o=Rs(o,o.next),l=Rs(l,l.next),mo(o,t,e,i,s,r,0),mo(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function ax(n,t,e,i){const s=[];let r,o,a,l,u;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,u=Zp(n,a,l,i,!1),u===u.next&&(u.steiner=!0),s.push(px(u));for(s.sort(lx),r=0;r<s.length;r++)e=cx(s[r],e);return e}function lx(n,t){return n.x-t.x}function cx(n,t){const e=ux(n,t);if(!e)return t;const i=Qp(e,n);return Rs(i,i.next),Rs(e,e.next)}function ux(n,t){let e=t,i=-1/0,s;const r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,u=s.y;let c=1/0,h;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&nr(o<u?r:i,o,l,u,o<u?i:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),go(e,n)&&(h<c||h===c&&(e.x>s.x||e.x===s.x&&hx(s,e)))&&(s=e,c=h)),e=e.next;while(e!==a);return s}function hx(n,t){return Le(n.prev,n,t.prev)<0&&Le(t.next,n,n.next)<0}function fx(n,t,e,i){let s=n;do s.z===0&&(s.z=Jc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,dx(s)}function dx(n){let t,e,i,s,r,o,a,l,u=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<u&&(a++,i=i.nextZ,!!i);t++);for(l=u;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,u*=2}while(o>1);return n}function Jc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function px(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function nr(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function mx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!gx(n,t)&&(go(n,t)&&go(t,n)&&_x(n,t)&&(Le(n.prev,n,t.prev)||Le(n,t.prev,t))||Za(n,t)&&Le(n.prev,n,n.next)>0&&Le(t.prev,t,t.next)>0)}function Le(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Za(n,t){return n.x===t.x&&n.y===t.y}function Jp(n,t,e,i){const s=Qo(Le(n,t,e)),r=Qo(Le(n,t,i)),o=Qo(Le(e,i,n)),a=Qo(Le(e,i,t));return!!(s!==r&&o!==a||s===0&&Jo(n,e,t)||r===0&&Jo(n,i,t)||o===0&&Jo(e,n,i)||a===0&&Jo(e,t,i))}function Jo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Qo(n){return n>0?1:n<0?-1:0}function gx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Jp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function go(n,t){return Le(n.prev,n,n.next)<0?Le(n,t,n.next)>=0&&Le(n,n.prev,t)>=0:Le(n,t,n.prev)<0||Le(n,n.next,t)<0}function _x(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Qp(n,t){const e=new Qc(n.i,n.x,n.y),i=new Qc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function rf(n,t,e,i){const s=new Qc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function _o(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Qc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function vx(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class no{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return no.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];of(t),af(i,t);let o=t.length;e.forEach(of);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,af(i,e[l]);const a=nx.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function of(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function af(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Lu extends Xe{constructor(t=new Kp([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const u=t[a];o(u)}this.setAttribute("position",new ve(s,3)),this.setAttribute("uv",new ve(r,2)),this.computeVertexNormals();function o(a){const l=[],u=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:xx;let S,x=!1,U,P,T,L;p&&(S=p.getSpacedPoints(c),x=!0,f=!1,U=p.computeFrenetFrames(c,!1),P=new B,T=new B,L=new B),f||(m=0,d=0,g=0,_=0);const w=a.extractPoints(u);let M=w.shape;const N=w.holes;if(!no.isClockWise(M)){M=M.reverse();for(let C=0,I=N.length;C<I;C++){const y=N[C];no.isClockWise(y)&&(N[C]=y.reverse())}}const X=no.triangulateShape(M,N),st=M;for(let C=0,I=N.length;C<I;C++){const y=N[C];M=M.concat(y)}function K(C,I,y){return I||console.error("THREE.ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(I,y)}const H=M.length,J=X.length;function $(C,I,y){let k,O,Q;const V=C.x-I.x,et=C.y-I.y,G=y.x-C.x,b=y.y-C.y,v=V*V+et*et,F=V*b-et*G;if(Math.abs(F)>Number.EPSILON){const q=Math.sqrt(v),rt=Math.sqrt(G*G+b*b),it=I.x-et/q,vt=I.y+V/q,_t=y.x-b/rt,bt=y.y+G/rt,Ot=((_t-it)*b-(bt-vt)*G)/(V*b-et*G);k=it+V*Ot-C.x,O=vt+et*Ot-C.y;const ht=k*k+O*O;if(ht<=2)return new St(k,O);Q=Math.sqrt(ht/2)}else{let q=!1;V>Number.EPSILON?G>Number.EPSILON&&(q=!0):V<-Number.EPSILON?G<-Number.EPSILON&&(q=!0):Math.sign(et)===Math.sign(b)&&(q=!0),q?(k=-et,O=V,Q=Math.sqrt(v)):(k=V,O=et,Q=Math.sqrt(v/2))}return new St(k/Q,O/Q)}const pt=[];for(let C=0,I=st.length,y=I-1,k=C+1;C<I;C++,y++,k++)y===I&&(y=0),k===I&&(k=0),pt[C]=$(st[C],st[y],st[k]);const wt=[];let Et,ft=pt.concat();for(let C=0,I=N.length;C<I;C++){const y=N[C];Et=[];for(let k=0,O=y.length,Q=O-1,V=k+1;k<O;k++,Q++,V++)Q===O&&(Q=0),V===O&&(V=0),Et[k]=$(y[k],y[Q],y[V]);wt.push(Et),ft=ft.concat(Et)}for(let C=0;C<m;C++){const I=C/m,y=d*Math.cos(I*Math.PI/2),k=g*Math.sin(I*Math.PI/2)+_;for(let O=0,Q=st.length;O<Q;O++){const V=K(st[O],pt[O],k);nt(V.x,V.y,-y)}for(let O=0,Q=N.length;O<Q;O++){const V=N[O];Et=wt[O];for(let et=0,G=V.length;et<G;et++){const b=K(V[et],Et[et],k);nt(b.x,b.y,-y)}}}const qt=g+_;for(let C=0;C<H;C++){const I=f?K(M[C],ft[C],qt):M[C];x?(T.copy(U.normals[0]).multiplyScalar(I.x),P.copy(U.binormals[0]).multiplyScalar(I.y),L.copy(S[0]).add(T).add(P),nt(L.x,L.y,L.z)):nt(I.x,I.y,0)}for(let C=1;C<=c;C++)for(let I=0;I<H;I++){const y=f?K(M[I],ft[I],qt):M[I];x?(T.copy(U.normals[C]).multiplyScalar(y.x),P.copy(U.binormals[C]).multiplyScalar(y.y),L.copy(S[C]).add(T).add(P),nt(L.x,L.y,L.z)):nt(y.x,y.y,h/c*C)}for(let C=m-1;C>=0;C--){const I=C/m,y=d*Math.cos(I*Math.PI/2),k=g*Math.sin(I*Math.PI/2)+_;for(let O=0,Q=st.length;O<Q;O++){const V=K(st[O],pt[O],k);nt(V.x,V.y,h+y)}for(let O=0,Q=N.length;O<Q;O++){const V=N[O];Et=wt[O];for(let et=0,G=V.length;et<G;et++){const b=K(V[et],Et[et],k);x?nt(b.x,b.y+S[c-1].y,S[c-1].x+y):nt(b.x,b.y,h+y)}}}lt(),dt();function lt(){const C=s.length/3;if(f){let I=0,y=H*I;for(let k=0;k<J;k++){const O=X[k];At(O[2]+y,O[1]+y,O[0]+y)}I=c+m*2,y=H*I;for(let k=0;k<J;k++){const O=X[k];At(O[0]+y,O[1]+y,O[2]+y)}}else{for(let I=0;I<J;I++){const y=X[I];At(y[2],y[1],y[0])}for(let I=0;I<J;I++){const y=X[I];At(y[0]+H*c,y[1]+H*c,y[2]+H*c)}}i.addGroup(C,s.length/3-C,0)}function dt(){const C=s.length/3;let I=0;ut(st,I),I+=st.length;for(let y=0,k=N.length;y<k;y++){const O=N[y];ut(O,I),I+=O.length}i.addGroup(C,s.length/3-C,1)}function ut(C,I){let y=C.length;for(;--y>=0;){const k=y;let O=y-1;O<0&&(O=C.length-1);for(let Q=0,V=c+m*2;Q<V;Q++){const et=H*Q,G=H*(Q+1),b=I+k+et,v=I+O+et,F=I+O+G,q=I+k+G;xt(b,v,F,q)}}}function nt(C,I,y){l.push(C),l.push(I),l.push(y)}function At(C,I,y){Tt(C),Tt(I),Tt(y);const k=s.length/3,O=E.generateTopUV(i,s,k-3,k-2,k-1);D(O[0]),D(O[1]),D(O[2])}function xt(C,I,y,k){Tt(C),Tt(I),Tt(k),Tt(I),Tt(y),Tt(k);const O=s.length/3,Q=E.generateSideWallUV(i,s,O-6,O-3,O-2,O-1);D(Q[0]),D(Q[1]),D(Q[3]),D(Q[1]),D(Q[2]),D(Q[3])}function Tt(C){s.push(l[C*3+0]),s.push(l[C*3+1]),s.push(l[C*3+2])}function D(C){r.push(C.x),r.push(C.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return yx(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Zc[s.type]().fromJSON(s)),new Lu(i,t.options)}}const xx={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],u=t[s*3],c=t[s*3+1];return[new St(r,o),new St(a,l),new St(u,c)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],u=t[i*3],c=t[i*3+1],h=t[i*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new St(o,1-l),new St(u,1-h),new St(f,1-g),new St(_,1-p)]:[new St(a,1-l),new St(c,1-h),new St(d,1-g),new St(m,1-p)]}};function yx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class vo extends Pu{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new vo(t.radius,t.detail)}}class Ge extends Xe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),u=a+1,c=l+1,h=t/a,f=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<c;p++){const E=p*f-o;for(let S=0;S<u;S++){const x=S*h-r;g.push(x,-E,0),_.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<a;E++){const S=E+u*p,x=E+u*(p+1),U=E+1+u*(p+1),P=E+1+u*p;d.push(S,x,P),d.push(x,U,P)}this.setIndex(d),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(_,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.width,t.height,t.widthSegments,t.heightSegments)}}class Du extends Xe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],u=[],c=[];let h=t;const f=(e-t)/s,d=new B,g=new St;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const p=r+m/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),u.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,c.push(g.x,g.y)}h+=f}for(let _=0;_<s;_++){const m=_*(i+1);for(let p=0;p<i;p++){const E=p+m,S=E,x=E+i+1,U=E+i+2,P=E+1;a.push(S,x,P),a.push(x,U,P)}}this.setIndex(a),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(u,3)),this.setAttribute("uv",new ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Du(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class We extends Xe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],h=new B,f=new B,d=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const E=[],S=p/i;let x=0;p===0&&o===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let U=0;U<=e;U++){const P=U/e;h.x=-t*Math.cos(s+P*r)*Math.sin(o+S*a),h.y=t*Math.cos(o+S*a),h.z=t*Math.sin(s+P*r)*Math.sin(o+S*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(P+x,1-S),E.push(u++)}c.push(E)}for(let p=0;p<i;p++)for(let E=0;E<e;E++){const S=c[p][E+1],x=c[p][E],U=c[p+1][E],P=c[p+1][E+1];(p!==0||o>0)&&d.push(S,x,P),(p!==i-1||l<Math.PI)&&d.push(x,U,P)}this.setIndex(d),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(_,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new We(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class La extends Xe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],u=[],c=new B,h=new B,f=new B;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){const _=g/s*r,m=d/i*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(_),h.y=(t+e*Math.cos(m))*Math.sin(_),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),c.x=t*Math.cos(_),c.y=t*Math.sin(_),f.subVectors(h,c).normalize(),l.push(f.x,f.y,f.z),u.push(g/s),u.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){const _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,E=(s+1)*d+g;o.push(_,m,E),o.push(m,p,E)}this.setIndex(o),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new La(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class It extends wr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ip,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class tm extends It{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Mx extends wr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=k_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Sx extends wr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ja extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class wx extends Ja{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const kl=new _e,lf=new B,cf=new B;class em{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Au,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;lf.setFromMatrixPosition(t.matrixWorld),e.position.copy(lf),cf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cf),e.updateMatrixWorld(),kl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(kl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const uf=new _e,Fr=new B,Hl=new B;class Ex extends em{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new St(4,2),this._viewportCount=6,this._viewports=[new Ee(2,1,1,1),new Ee(0,1,1,1),new Ee(3,1,1,1),new Ee(1,1,1,1),new Ee(3,0,1,1),new Ee(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Fr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Fr),Hl.copy(i.position),Hl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Hl),i.updateMatrixWorld(),s.makeTranslation(-Fr.x,-Fr.y,-Fr.z),uf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uf)}}class hf extends Ja{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ex}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class nm extends Gp{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class bx extends em{constructor(){super(new nm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ff extends Ja{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new bx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Tx extends Ja{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Ax extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class df{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ne(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ne(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Cx extends Ls{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function pf(n,t,e,i){const s=Rx(i);switch(e){case Ap:return n*t;case Rp:return n*t;case Pp:return n*t*2;case yu:return n*t/s.components*s.byteLength;case Mu:return n*t/s.components*s.byteLength;case Lp:return n*t*2/s.components*s.byteLength;case Su:return n*t*2/s.components*s.byteLength;case Cp:return n*t*3/s.components*s.byteLength;case qn:return n*t*4/s.components*s.byteLength;case wu:return n*t*4/s.components*s.byteLength;case la:case ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ua:case ha:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ec:case Tc:return Math.max(n,16)*Math.max(t,8)/4;case wc:case bc:return Math.max(n,8)*Math.max(t,8)/2;case Ac:case Cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case zc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case kc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case fa:case Wc:case Xc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Dp:case $c:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Yc:case qc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rx(n){switch(n){case Li:case Ep:return{byteLength:1,components:1};case fo:case bp:case Mo:return{byteLength:2,components:1};case vu:case xu:return{byteLength:2,components:4};case Ts:case _u:case ai:return{byteLength:4,components:1};case Tp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mu);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function im(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Px(n){const t=new WeakMap;function e(a,l){const u=a.array,c=a.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,u,c),a.onUploadCallback();let d;if(u instanceof Float32Array)d=n.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=n.SHORT;else if(u instanceof Uint32Array)d=n.UNSIGNED_INT;else if(u instanceof Int32Array)d=n.INT;else if(u instanceof Int8Array)d=n.BYTE;else if(u instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],_=h[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const _=h[d];n.bufferSubData(u,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=t.get(a);if(u===void 0)t.set(a,e(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:s,remove:r,update:o}}var Lx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dx=`#ifdef USE_ALPHAHASH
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
#endif`,Ix=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ux=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ox=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fx=`#ifdef USE_AOMAP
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
#endif`,Bx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zx=`#ifdef USE_BATCHING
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
#endif`,kx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wx=`#ifdef USE_IRIDESCENCE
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
#endif`,Xx=`#ifdef USE_BUMPMAP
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
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ty=`#define PI 3.141592653589793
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
} // validated`,ey=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ny=`vec3 transformedNormal = objectNormal;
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
#endif`,iy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ry=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ay="gl_FragColor = linearToOutputTexel( gl_FragColor );",ly=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cy=`#ifdef USE_ENVMAP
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
#endif`,uy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hy=`#ifdef USE_ENVMAP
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
#endif`,fy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dy=`#ifdef USE_ENVMAP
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
#endif`,py=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,my=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_y=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vy=`#ifdef USE_GRADIENTMAP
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
}`,xy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,My=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sy=`uniform bool receiveShadow;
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
#endif`,wy=`#ifdef USE_ENVMAP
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
#endif`,Ey=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ty=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cy=`PhysicalMaterial material;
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
#endif`,Ry=`struct PhysicalMaterial {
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
}`,Py=`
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
#endif`,Ly=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Iy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ny=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,By=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ky=`#if defined( USE_POINTS_UV )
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
#endif`,Hy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$y=`#ifdef USE_MORPHTARGETS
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
#endif`,Yy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qy=`#ifdef USE_NORMALMAP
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
#endif`,tM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,oM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,aM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mM=`float getShadowMask() {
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
}`,gM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_M=`#ifdef USE_SKINNING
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
#endif`,vM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xM=`#ifdef USE_SKINNING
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
#endif`,yM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,MM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,SM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,EM=`#ifdef USE_TRANSMISSION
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
#endif`,bM=`#ifdef USE_TRANSMISSION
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
#endif`,TM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const PM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,LM=`uniform sampler2D t2D;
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
}`,DM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,IM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,UM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OM=`#include <common>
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
}`,FM=`#if DEPTH_PACKING == 3200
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
}`,BM=`#define DISTANCE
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
}`,zM=`#define DISTANCE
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
}`,kM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,HM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VM=`uniform float scale;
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
}`,GM=`uniform vec3 diffuse;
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
}`,WM=`#include <common>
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
}`,XM=`uniform vec3 diffuse;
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
}`,YM=`#define LAMBERT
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
}`,qM=`#define MATCAP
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
}`,jM=`#define MATCAP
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
}`,KM=`#define NORMAL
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
}`,ZM=`#define NORMAL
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
}`,JM=`#define PHONG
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
}`,QM=`#define PHONG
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
}`,tS=`#define STANDARD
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
}`,eS=`#define STANDARD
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
}`,nS=`#define TOON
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
}`,iS=`#define TOON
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
}`,sS=`uniform float size;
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
}`,rS=`uniform vec3 diffuse;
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
}`,oS=`#include <common>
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
}`,aS=`uniform vec3 color;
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
}`,lS=`uniform float rotation;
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
}`,cS=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Lx,alphahash_pars_fragment:Dx,alphamap_fragment:Ix,alphamap_pars_fragment:Ux,alphatest_fragment:Nx,alphatest_pars_fragment:Ox,aomap_fragment:Fx,aomap_pars_fragment:Bx,batching_pars_vertex:zx,batching_vertex:kx,begin_vertex:Hx,beginnormal_vertex:Vx,bsdfs:Gx,iridescence_fragment:Wx,bumpmap_pars_fragment:Xx,clipping_planes_fragment:$x,clipping_planes_pars_fragment:Yx,clipping_planes_pars_vertex:qx,clipping_planes_vertex:jx,color_fragment:Kx,color_pars_fragment:Zx,color_pars_vertex:Jx,color_vertex:Qx,common:ty,cube_uv_reflection_fragment:ey,defaultnormal_vertex:ny,displacementmap_pars_vertex:iy,displacementmap_vertex:sy,emissivemap_fragment:ry,emissivemap_pars_fragment:oy,colorspace_fragment:ay,colorspace_pars_fragment:ly,envmap_fragment:cy,envmap_common_pars_fragment:uy,envmap_pars_fragment:hy,envmap_pars_vertex:fy,envmap_physical_pars_fragment:wy,envmap_vertex:dy,fog_vertex:py,fog_pars_vertex:my,fog_fragment:gy,fog_pars_fragment:_y,gradientmap_pars_fragment:vy,lightmap_pars_fragment:xy,lights_lambert_fragment:yy,lights_lambert_pars_fragment:My,lights_pars_begin:Sy,lights_toon_fragment:Ey,lights_toon_pars_fragment:by,lights_phong_fragment:Ty,lights_phong_pars_fragment:Ay,lights_physical_fragment:Cy,lights_physical_pars_fragment:Ry,lights_fragment_begin:Py,lights_fragment_maps:Ly,lights_fragment_end:Dy,logdepthbuf_fragment:Iy,logdepthbuf_pars_fragment:Uy,logdepthbuf_pars_vertex:Ny,logdepthbuf_vertex:Oy,map_fragment:Fy,map_pars_fragment:By,map_particle_fragment:zy,map_particle_pars_fragment:ky,metalnessmap_fragment:Hy,metalnessmap_pars_fragment:Vy,morphinstance_vertex:Gy,morphcolor_vertex:Wy,morphnormal_vertex:Xy,morphtarget_pars_vertex:$y,morphtarget_vertex:Yy,normal_fragment_begin:qy,normal_fragment_maps:jy,normal_pars_fragment:Ky,normal_pars_vertex:Zy,normal_vertex:Jy,normalmap_pars_fragment:Qy,clearcoat_normal_fragment_begin:tM,clearcoat_normal_fragment_maps:eM,clearcoat_pars_fragment:nM,iridescence_pars_fragment:iM,opaque_fragment:sM,packing:rM,premultiplied_alpha_fragment:oM,project_vertex:aM,dithering_fragment:lM,dithering_pars_fragment:cM,roughnessmap_fragment:uM,roughnessmap_pars_fragment:hM,shadowmap_pars_fragment:fM,shadowmap_pars_vertex:dM,shadowmap_vertex:pM,shadowmask_pars_fragment:mM,skinbase_vertex:gM,skinning_pars_vertex:_M,skinning_vertex:vM,skinnormal_vertex:xM,specularmap_fragment:yM,specularmap_pars_fragment:MM,tonemapping_fragment:SM,tonemapping_pars_fragment:wM,transmission_fragment:EM,transmission_pars_fragment:bM,uv_pars_fragment:TM,uv_pars_vertex:AM,uv_vertex:CM,worldpos_vertex:RM,background_vert:PM,background_frag:LM,backgroundCube_vert:DM,backgroundCube_frag:IM,cube_vert:UM,cube_frag:NM,depth_vert:OM,depth_frag:FM,distanceRGBA_vert:BM,distanceRGBA_frag:zM,equirect_vert:kM,equirect_frag:HM,linedashed_vert:VM,linedashed_frag:GM,meshbasic_vert:WM,meshbasic_frag:XM,meshlambert_vert:$M,meshlambert_frag:YM,meshmatcap_vert:qM,meshmatcap_frag:jM,meshnormal_vert:KM,meshnormal_frag:ZM,meshphong_vert:JM,meshphong_frag:QM,meshphysical_vert:tS,meshphysical_frag:eS,meshtoon_vert:nS,meshtoon_frag:iS,points_vert:sS,points_frag:rS,shadow_vert:oS,shadow_frag:aS,sprite_vert:lS,sprite_frag:cS},Rt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},si={basic:{uniforms:cn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:cn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:cn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:cn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:cn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:cn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:cn([Rt.points,Rt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:cn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:cn([Rt.common,Rt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:cn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:cn([Rt.sprite,Rt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:cn([Rt.common,Rt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:cn([Rt.lights,Rt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};si.physical={uniforms:cn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const ta={r:0,b:0,g:0},as=new fi,uS=new _e;function hS(n,t,e,i,s,r,o){const a=new Bt(0);let l=r===!0?0:1,u,c,h=null,f=0,d=null;function g(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?e:t).get(x)),x}function _(S){let x=!1;const U=g(S);U===null?p(a,l):U&&U.isColor&&(p(U,1),x=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,x){const U=g(x);U&&(U.isCubeTexture||U.mapping===qa)?(c===void 0&&(c=new gt(new re(1,1,1),new Di({name:"BackgroundCubeMaterial",uniforms:_r(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,T,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),as.copy(x.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),c.material.uniforms.envMap.value=U,c.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(uS.makeRotationFromEuler(as)),c.material.toneMapped=de.getTransfer(U.colorSpace)!==Se,(h!==U||f!==U.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=U,f=U.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):U&&U.isTexture&&(u===void 0&&(u=new gt(new Ge(2,2),new Di({name:"BackgroundMaterial",uniforms:_r(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=U,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.toneMapped=de.getTransfer(U.colorSpace)!==Se,U.matrixAutoUpdate===!0&&U.updateMatrix(),u.material.uniforms.uvTransform.value.copy(U.matrix),(h!==U||f!==U.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=U,f=U.version,d=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null))}function p(S,x){S.getRGB(ta,Vp(n)),i.buffers.color.setClear(ta.r,ta.g,ta.b,x,o)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose()),u!==void 0&&(u.geometry.dispose(),u.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(S,x=1){a.set(S),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:_,addToRenderList:m,dispose:E}}function fS(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(M,N,z,X,st){let K=!1;const H=h(X,z,N);r!==H&&(r=H,u(r.object)),K=d(M,X,z,st),K&&g(M,X,z,st),st!==null&&t.update(st,n.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,x(M,N,z,X),st!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(st).buffer))}function l(){return n.createVertexArray()}function u(M){return n.bindVertexArray(M)}function c(M){return n.deleteVertexArray(M)}function h(M,N,z){const X=z.wireframe===!0;let st=i[M.id];st===void 0&&(st={},i[M.id]=st);let K=st[N.id];K===void 0&&(K={},st[N.id]=K);let H=K[X];return H===void 0&&(H=f(l()),K[X]=H),H}function f(M){const N=[],z=[],X=[];for(let st=0;st<e;st++)N[st]=0,z[st]=0,X[st]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:z,attributeDivisors:X,object:M,attributes:{},index:null}}function d(M,N,z,X){const st=r.attributes,K=N.attributes;let H=0;const J=z.getAttributes();for(const $ in J)if(J[$].location>=0){const wt=st[$];let Et=K[$];if(Et===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(Et=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(Et=M.instanceColor)),wt===void 0||wt.attribute!==Et||Et&&wt.data!==Et.data)return!0;H++}return r.attributesNum!==H||r.index!==X}function g(M,N,z,X){const st={},K=N.attributes;let H=0;const J=z.getAttributes();for(const $ in J)if(J[$].location>=0){let wt=K[$];wt===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(wt=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(wt=M.instanceColor));const Et={};Et.attribute=wt,wt&&wt.data&&(Et.data=wt.data),st[$]=Et,H++}r.attributes=st,r.attributesNum=H,r.index=X}function _(){const M=r.newAttributes;for(let N=0,z=M.length;N<z;N++)M[N]=0}function m(M){p(M,0)}function p(M,N){const z=r.newAttributes,X=r.enabledAttributes,st=r.attributeDivisors;z[M]=1,X[M]===0&&(n.enableVertexAttribArray(M),X[M]=1),st[M]!==N&&(n.vertexAttribDivisor(M,N),st[M]=N)}function E(){const M=r.newAttributes,N=r.enabledAttributes;for(let z=0,X=N.length;z<X;z++)N[z]!==M[z]&&(n.disableVertexAttribArray(z),N[z]=0)}function S(M,N,z,X,st,K,H){H===!0?n.vertexAttribIPointer(M,N,z,st,K):n.vertexAttribPointer(M,N,z,X,st,K)}function x(M,N,z,X){_();const st=X.attributes,K=z.getAttributes(),H=N.defaultAttributeValues;for(const J in K){const $=K[J];if($.location>=0){let pt=st[J];if(pt===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor)),pt!==void 0){const wt=pt.normalized,Et=pt.itemSize,ft=t.get(pt);if(ft===void 0)continue;const qt=ft.buffer,lt=ft.type,dt=ft.bytesPerElement,ut=lt===n.INT||lt===n.UNSIGNED_INT||pt.gpuType===_u;if(pt.isInterleavedBufferAttribute){const nt=pt.data,At=nt.stride,xt=pt.offset;if(nt.isInstancedInterleavedBuffer){for(let Tt=0;Tt<$.locationSize;Tt++)p($.location+Tt,nt.meshPerAttribute);M.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Tt=0;Tt<$.locationSize;Tt++)m($.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,qt);for(let Tt=0;Tt<$.locationSize;Tt++)S($.location+Tt,Et/$.locationSize,lt,wt,At*dt,(xt+Et/$.locationSize*Tt)*dt,ut)}else{if(pt.isInstancedBufferAttribute){for(let nt=0;nt<$.locationSize;nt++)p($.location+nt,pt.meshPerAttribute);M.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let nt=0;nt<$.locationSize;nt++)m($.location+nt);n.bindBuffer(n.ARRAY_BUFFER,qt);for(let nt=0;nt<$.locationSize;nt++)S($.location+nt,Et/$.locationSize,lt,wt,Et*dt,Et/$.locationSize*nt*dt,ut)}}else if(H!==void 0){const wt=H[J];if(wt!==void 0)switch(wt.length){case 2:n.vertexAttrib2fv($.location,wt);break;case 3:n.vertexAttrib3fv($.location,wt);break;case 4:n.vertexAttrib4fv($.location,wt);break;default:n.vertexAttrib1fv($.location,wt)}}}}E()}function U(){L();for(const M in i){const N=i[M];for(const z in N){const X=N[z];for(const st in X)c(X[st].object),delete X[st];delete N[z]}delete i[M]}}function P(M){if(i[M.id]===void 0)return;const N=i[M.id];for(const z in N){const X=N[z];for(const st in X)c(X[st].object),delete X[st];delete N[z]}delete i[M.id]}function T(M){for(const N in i){const z=i[N];if(z[M.id]===void 0)continue;const X=z[M.id];for(const st in X)c(X[st].object),delete X[st];delete z[M.id]}}function L(){w(),o=!0,r!==s&&(r=s,u(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:U,releaseStatesOfGeometry:P,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function dS(n,t,e){let i;function s(u){i=u}function r(u,c){n.drawArrays(i,u,c),e.update(c,i,1)}function o(u,c,h){h!==0&&(n.drawArraysInstanced(i,u,c,h),e.update(c,i,h))}function a(u,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,c,0,h);let d=0;for(let g=0;g<h;g++)d+=c[g];e.update(d,i,1)}function l(u,c,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<u.length;g++)o(u[g],c[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,u,0,c,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=c[_]*f[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function pS(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==qn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const L=T===Mo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Li&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ai&&!L)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp";const c=l(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:U,maxSamples:P}}function mS(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Vi,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=c(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?c(null):u();else{const E=r?0:i,S=E*4;let x=p.clippingState||null;l.value=x,x=c(g,f,S,d);for(let U=0;U!==S;++U)x[U]=e[U];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(h,f,d,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=d+_*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,x=d;S!==_;++S,x+=4)o.copy(h[S]).applyMatrix4(E,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function gS(n){let t=new WeakMap;function e(o,a){return a===xc?o.mapping=fr:a===yc&&(o.mapping=dr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===xc||a===yc)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const u=new Fv(l.height);return u.fromEquirectangularTexture(n,o),t.set(o,u),o.addEventListener("dispose",s),e(u.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const ir=4,mf=[.125,.215,.35,.446,.526,.582],ps=20,Vl=new nm,gf=new Bt;let Gl=null,Wl=0,Xl=0,$l=!1;const hs=(1+Math.sqrt(5))/2,Ks=1/hs,_f=[new B(-hs,Ks,0),new B(hs,Ks,0),new B(-Ks,0,hs),new B(Ks,0,hs),new B(0,hs,-Ks),new B(0,hs,Ks),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)];class vf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Gl=this._renderer.getRenderTarget(),Wl=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),$l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Gl,Wl,Xl),this._renderer.xr.enabled=$l,t.scissorTest=!1,ea(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fr||t.mapping===dr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Gl=this._renderer.getRenderTarget(),Wl=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),$l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:Mo,format:qn,colorSpace:gr,depthBuffer:!1},s=xf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xf(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_S(r)),this._blurMaterial=vS(r,t,e)}return s}_compileMaterial(t){const e=new gt(this._lodPlanes[0],t);this._renderer.compile(e,Vl)}_sceneToCubeUV(t,e,i,s){const a=new _n(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,f=c.toneMapping;c.getClearColor(gf),c.toneMapping=$i,c.autoClear=!1;const d=new ja({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),g=new gt(new re,d);let _=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,_=!0):(d.color.copy(gf),_=!0);for(let p=0;p<6;p++){const E=p%3;E===0?(a.up.set(0,l[p],0),a.lookAt(u[p],0,0)):E===1?(a.up.set(0,0,l[p]),a.lookAt(0,u[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,u[p]));const S=this._cubeSize;ea(s,E*S,p>2?S:0,S,S),c.setRenderTarget(s),_&&c.render(g,a),c.render(t,a)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=f,c.autoClear=h,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===fr||t.mapping===dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new gt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;ea(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Vl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_f[(s-r-1)%_f.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,h=new gt(this._lodPlanes[s],u),f=u.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ps-1),_=r/g,m=isFinite(r)?1+Math.floor(c*_):ps;m>ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ps}`);const p=[];let E=0;for(let T=0;T<ps;++T){const L=T/_,w=Math.exp(-L*L/2);p.push(w),T===0?E+=w:T<m&&(E+=2*w)}for(let T=0;T<p.length;T++)p[T]=p[T]/E;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-i;const x=this._sizeLods[s],U=3*x*(s>S-ir?s-S+ir:0),P=4*(this._cubeSize-x);ea(e,U,P,3*x,2*x),l.setRenderTarget(e),l.render(h,Vl)}}function _S(n){const t=[],e=[],i=[];let s=n;const r=n-ir+1+mf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-ir?l=mf[o-n+ir-1]:o===0&&(l=0),i.push(l);const u=1/(a-2),c=-u,h=1+u,f=[c,c,h,c,h,h,c,c,h,h,c,h],d=6,g=6,_=3,m=2,p=1,E=new Float32Array(_*g*d),S=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let P=0;P<d;P++){const T=P%3*2/3-1,L=P>2?0:-1,w=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];E.set(w,_*g*P),S.set(f,m*g*P);const M=[P,P,P,P,P,P];x.set(M,p*g*P)}const U=new Xe;U.setAttribute("position",new Rn(E,_)),U.setAttribute("uv",new Rn(S,m)),U.setAttribute("faceIndex",new Rn(x,p)),t.push(U),s>ir&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function xf(n,t,e){const i=new As(n,t,e);return i.texture.mapping=qa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ea(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function vS(n,t,e){const i=new Float32Array(ps),s=new B(0,1,0);return new Di({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function yf(){return new Di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Mf(){return new Di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Iu(){return`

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
	`}function xS(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,u=l===xc||l===yc,c=l===fr||l===dr;if(u||c){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new vf(n)),h=u?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return u&&d&&d.height>0||c&&d&&s(d)?(e===null&&(e=new vf(n)),h=u?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const u=6;for(let c=0;c<u;c++)a[c]!==void 0&&l++;return l===u}function r(a){const l=a.target;l.removeEventListener("dispose",r);const u=t.get(l);u!==void 0&&(t.delete(l),u.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function yS(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&tr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function MS(n,t,e,i){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function u(h){const f=[],d=h.index,g=h.attributes.position;let _=0;if(d!==null){const E=d.array;_=d.version;for(let S=0,x=E.length;S<x;S+=3){const U=E[S+0],P=E[S+1],T=E[S+2];f.push(U,P,P,T,T,U)}}else if(g!==void 0){const E=g.array;_=g.version;for(let S=0,x=E.length/3-1;S<x;S+=3){const U=S+0,P=S+1,T=S+2;f.push(U,P,P,T,T,U)}}else return;const m=new(Np(f)?Hp:kp)(f,1);m.version=_;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function c(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&u(h)}else u(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:c}}function SS(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function u(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function c(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function h(f,d,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)u(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,_,0,g);let p=0;for(let E=0;E<g;E++)p+=d[E]*_[E];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function wS(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ES(n,t,e){const i=new WeakMap,s=new Ee;function r(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let M=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var d=M;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],E=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let U=a.attributes.position.count*x,P=1;U>t.maxTextureSize&&(P=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);const T=new Float32Array(U*P*4*h),L=new Fp(T,U,P,h);L.type=ai,L.needsUpdate=!0;const w=x*4;for(let N=0;N<h;N++){const z=p[N],X=E[N],st=S[N],K=U*P*4*N;for(let H=0;H<z.count;H++){const J=H*w;g===!0&&(s.fromBufferAttribute(z,H),T[K+J+0]=s.x,T[K+J+1]=s.y,T[K+J+2]=s.z,T[K+J+3]=0),_===!0&&(s.fromBufferAttribute(X,H),T[K+J+4]=s.x,T[K+J+5]=s.y,T[K+J+6]=s.z,T[K+J+7]=0),m===!0&&(s.fromBufferAttribute(st,H),T[K+J+8]=s.x,T[K+J+9]=s.y,T[K+J+10]=s.z,T[K+J+11]=st.itemSize===4?s.w:1)}}f={count:h,texture:L,size:new St(U,P)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<u.length;m++)g+=u[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function bS(n,t,e,i){let s=new WeakMap;function r(l){const u=i.render.frame,c=l.geometry,h=t.get(l,c);if(s.get(h)!==u&&(t.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==u&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function o(){s=new WeakMap}function a(l){const u=l.target;u.removeEventListener("dispose",a),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:o}}const sm=new dn,Sf=new Xp(1,1),rm=new Fp,om=new Mv,am=new Wp,wf=[],Ef=[],bf=new Float32Array(16),Tf=new Float32Array(9),Af=new Float32Array(4);function Er(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=wf[s];if(r===void 0&&(r=new Float32Array(s),wf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function $e(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ye(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Qa(n,t){let e=Ef[t];e===void 0&&(e=new Int32Array(t),Ef[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function TS(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function AS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2fv(this.addr,t),Ye(e,t)}}function CS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;n.uniform3fv(this.addr,t),Ye(e,t)}}function RS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4fv(this.addr,t),Ye(e,t)}}function PS(n,t){const e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if($e(e,i))return;Af.set(i),n.uniformMatrix2fv(this.addr,!1,Af),Ye(e,i)}}function LS(n,t){const e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if($e(e,i))return;Tf.set(i),n.uniformMatrix3fv(this.addr,!1,Tf),Ye(e,i)}}function DS(n,t){const e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if($e(e,i))return;bf.set(i),n.uniformMatrix4fv(this.addr,!1,bf),Ye(e,i)}}function IS(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function US(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2iv(this.addr,t),Ye(e,t)}}function NS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3iv(this.addr,t),Ye(e,t)}}function OS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4iv(this.addr,t),Ye(e,t)}}function FS(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function BS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2uiv(this.addr,t),Ye(e,t)}}function zS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3uiv(this.addr,t),Ye(e,t)}}function kS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4uiv(this.addr,t),Ye(e,t)}}function HS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Sf.compareFunction=Up,r=Sf):r=sm,e.setTexture2D(t||r,s)}function VS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||om,s)}function GS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||am,s)}function WS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||rm,s)}function XS(n){switch(n){case 5126:return TS;case 35664:return AS;case 35665:return CS;case 35666:return RS;case 35674:return PS;case 35675:return LS;case 35676:return DS;case 5124:case 35670:return IS;case 35667:case 35671:return US;case 35668:case 35672:return NS;case 35669:case 35673:return OS;case 5125:return FS;case 36294:return BS;case 36295:return zS;case 36296:return kS;case 35678:case 36198:case 36298:case 36306:case 35682:return HS;case 35679:case 36299:case 36307:return VS;case 35680:case 36300:case 36308:case 36293:return GS;case 36289:case 36303:case 36311:case 36292:return WS}}function $S(n,t){n.uniform1fv(this.addr,t)}function YS(n,t){const e=Er(t,this.size,2);n.uniform2fv(this.addr,e)}function qS(n,t){const e=Er(t,this.size,3);n.uniform3fv(this.addr,e)}function jS(n,t){const e=Er(t,this.size,4);n.uniform4fv(this.addr,e)}function KS(n,t){const e=Er(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ZS(n,t){const e=Er(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function JS(n,t){const e=Er(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function QS(n,t){n.uniform1iv(this.addr,t)}function tw(n,t){n.uniform2iv(this.addr,t)}function ew(n,t){n.uniform3iv(this.addr,t)}function nw(n,t){n.uniform4iv(this.addr,t)}function iw(n,t){n.uniform1uiv(this.addr,t)}function sw(n,t){n.uniform2uiv(this.addr,t)}function rw(n,t){n.uniform3uiv(this.addr,t)}function ow(n,t){n.uniform4uiv(this.addr,t)}function aw(n,t,e){const i=this.cache,s=t.length,r=Qa(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||sm,r[o])}function lw(n,t,e){const i=this.cache,s=t.length,r=Qa(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||om,r[o])}function cw(n,t,e){const i=this.cache,s=t.length,r=Qa(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||am,r[o])}function uw(n,t,e){const i=this.cache,s=t.length,r=Qa(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||rm,r[o])}function hw(n){switch(n){case 5126:return $S;case 35664:return YS;case 35665:return qS;case 35666:return jS;case 35674:return KS;case 35675:return ZS;case 35676:return JS;case 5124:case 35670:return QS;case 35667:case 35671:return tw;case 35668:case 35672:return ew;case 35669:case 35673:return nw;case 5125:return iw;case 36294:return sw;case 36295:return rw;case 36296:return ow;case 35678:case 36198:case 36298:case 36306:case 35682:return aw;case 35679:case 36299:case 36307:return lw;case 35680:case 36300:case 36308:case 36293:return cw;case 36289:case 36303:case 36311:case 36292:return uw}}class fw{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=XS(e.type)}}class dw{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hw(e.type)}}class pw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Yl=/(\w+)(\])?(\[|\.)?/g;function Cf(n,t){n.seq.push(t),n.map[t.id]=t}function mw(n,t,e){const i=n.name,s=i.length;for(Yl.lastIndex=0;;){const r=Yl.exec(i),o=Yl.lastIndex;let a=r[1];const l=r[2]==="]",u=r[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===s){Cf(e,u===void 0?new fw(a,n,t):new dw(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new pw(a),Cf(e,h)),e=h}}}class da{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);mw(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Rf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const gw=37297;let _w=0;function vw(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Pf=new ee;function xw(n){de._getMatrix(Pf,de.workingColorSpace,n);const t=`mat3( ${Pf.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(n)){case Ta:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Lf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+vw(n.getShaderSource(t),o)}else return s}function yw(n,t){const e=xw(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Mw(n,t){let e;switch(t){case I_:e="Linear";break;case U_:e="Reinhard";break;case N_:e="Cineon";break;case gu:e="ACESFilmic";break;case F_:e="AgX";break;case B_:e="Neutral";break;case O_:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const na=new B;function Sw(){de.getLuminanceCoefficients(na);const n=na.x.toFixed(4),t=na.y.toFixed(4),e=na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ww(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function Ew(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function bw(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Gr(n){return n!==""}function Df(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function If(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Tw=/^[ \t]*#include +<([\w\d./]+)>/gm;function tu(n){return n.replace(Tw,Cw)}const Aw=new Map;function Cw(n,t){let e=ie[t];if(e===void 0){const i=Aw.get(t);if(i!==void 0)e=ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return tu(e)}const Rw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uf(n){return n.replace(Rw,Pw)}function Pw(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Lw(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===yp?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Mp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ei&&(t="SHADOWMAP_TYPE_VSM"),t}function Dw(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case fr:case dr:t="ENVMAP_TYPE_CUBE";break;case qa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Iw(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case dr:t="ENVMAP_MODE_REFRACTION";break}return t}function Uw(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Sp:t="ENVMAP_BLENDING_MULTIPLY";break;case L_:t="ENVMAP_BLENDING_MIX";break;case D_:t="ENVMAP_BLENDING_ADD";break}return t}function Nw(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Ow(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Lw(e),u=Dw(e),c=Iw(e),h=Uw(e),f=Nw(e),d=ww(e),g=Ew(r),_=s.createProgram();let m,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gr).join(`
`),p.length>0&&(p+=`
`)):(m=[Nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),p=[Nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?ie.tonemapping_pars_fragment:"",e.toneMapping!==$i?Mw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,yw("linearToOutputTexel",e.outputColorSpace),Sw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gr).join(`
`)),o=tu(o),o=Df(o,e),o=If(o,e),a=tu(a),a=Df(a,e),a=If(a,e),o=Uf(o),a=Uf(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=E+m+o,x=E+p+a,U=Rf(s,s.VERTEX_SHADER,S),P=Rf(s,s.FRAGMENT_SHADER,x);s.attachShader(_,U),s.attachShader(_,P),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(N){if(n.debug.checkShaderErrors){const z=s.getProgramInfoLog(_).trim(),X=s.getShaderInfoLog(U).trim(),st=s.getShaderInfoLog(P).trim();let K=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,U,P);else{const J=Lf(s,U,"vertex"),$=Lf(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+z+`
`+J+`
`+$)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(X===""||st==="")&&(H=!1);H&&(N.diagnostics={runnable:K,programLog:z,vertexShader:{log:X,prefix:m},fragmentShader:{log:st,prefix:p}})}s.deleteShader(U),s.deleteShader(P),L=new da(s,_),w=bw(s,_)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,gw)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_w++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=U,this.fragmentShader=P,this}let Fw=0;class Bw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new zw(t),e.set(t,i)),i}}class zw{constructor(t){this.id=Fw++,this.code=t,this.usedTimes=0}}function kw(n,t,e,i,s,r,o){const a=new Bp,l=new Bw,u=new Set,c=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return u.add(w),w===0?"uv":`uv${w}`}function m(w,M,N,z,X){const st=z.fog,K=X.geometry,H=w.isMeshStandardMaterial?z.environment:null,J=(w.isMeshStandardMaterial?e:t).get(w.envMap||H),$=J&&J.mapping===qa?J.image.height:null,pt=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const wt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Et=wt!==void 0?wt.length:0;let ft=0;K.morphAttributes.position!==void 0&&(ft=1),K.morphAttributes.normal!==void 0&&(ft=2),K.morphAttributes.color!==void 0&&(ft=3);let qt,lt,dt,ut;if(pt){const ye=si[pt];qt=ye.vertexShader,lt=ye.fragmentShader}else qt=w.vertexShader,lt=w.fragmentShader,l.update(w),dt=l.getVertexShaderID(w),ut=l.getFragmentShaderID(w);const nt=n.getRenderTarget(),At=n.state.buffers.depth.getReversed(),xt=X.isInstancedMesh===!0,Tt=X.isBatchedMesh===!0,D=!!w.map,C=!!w.matcap,I=!!J,y=!!w.aoMap,k=!!w.lightMap,O=!!w.bumpMap,Q=!!w.normalMap,V=!!w.displacementMap,et=!!w.emissiveMap,G=!!w.metalnessMap,b=!!w.roughnessMap,v=w.anisotropy>0,F=w.clearcoat>0,q=w.dispersion>0,rt=w.iridescence>0,it=w.sheen>0,vt=w.transmission>0,_t=v&&!!w.anisotropyMap,bt=F&&!!w.clearcoatMap,Ot=F&&!!w.clearcoatNormalMap,ht=F&&!!w.clearcoatRoughnessMap,Ct=rt&&!!w.iridescenceMap,Wt=rt&&!!w.iridescenceThicknessMap,Ht=it&&!!w.sheenColorMap,Pt=it&&!!w.sheenRoughnessMap,oe=!!w.specularMap,Zt=!!w.specularColorMap,Ae=!!w.specularIntensityMap,W=vt&&!!w.transmissionMap,Lt=vt&&!!w.thicknessMap,ct=!!w.gradientMap,mt=!!w.alphaMap,Nt=w.alphaTest>0,Ut=!!w.alphaHash,te=!!w.extensions;let Ie=$i;w.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Ie=n.toneMapping);const tn={shaderID:pt,shaderType:w.type,shaderName:w.name,vertexShader:qt,fragmentShader:lt,defines:w.defines,customVertexShaderID:dt,customFragmentShaderID:ut,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Tt,batchingColor:Tt&&X._colorsTexture!==null,instancing:xt,instancingColor:xt&&X.instanceColor!==null,instancingMorph:xt&&X.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:nt===null?n.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:gr,alphaToCoverage:!!w.alphaToCoverage,map:D,matcap:C,envMap:I,envMapMode:I&&J.mapping,envMapCubeUVHeight:$,aoMap:y,lightMap:k,bumpMap:O,normalMap:Q,displacementMap:f&&V,emissiveMap:et,normalMapObjectSpace:Q&&w.normalMapType===V_,normalMapTangentSpace:Q&&w.normalMapType===Ip,metalnessMap:G,roughnessMap:b,anisotropy:v,anisotropyMap:_t,clearcoat:F,clearcoatMap:bt,clearcoatNormalMap:Ot,clearcoatRoughnessMap:ht,dispersion:q,iridescence:rt,iridescenceMap:Ct,iridescenceThicknessMap:Wt,sheen:it,sheenColorMap:Ht,sheenRoughnessMap:Pt,specularMap:oe,specularColorMap:Zt,specularIntensityMap:Ae,transmission:vt,transmissionMap:W,thicknessMap:Lt,gradientMap:ct,opaque:w.transparent===!1&&w.blending===ar&&w.alphaToCoverage===!1,alphaMap:mt,alphaTest:Nt,alphaHash:Ut,combine:w.combine,mapUv:D&&_(w.map.channel),aoMapUv:y&&_(w.aoMap.channel),lightMapUv:k&&_(w.lightMap.channel),bumpMapUv:O&&_(w.bumpMap.channel),normalMapUv:Q&&_(w.normalMap.channel),displacementMapUv:V&&_(w.displacementMap.channel),emissiveMapUv:et&&_(w.emissiveMap.channel),metalnessMapUv:G&&_(w.metalnessMap.channel),roughnessMapUv:b&&_(w.roughnessMap.channel),anisotropyMapUv:_t&&_(w.anisotropyMap.channel),clearcoatMapUv:bt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Ot&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&_(w.sheenRoughnessMap.channel),specularMapUv:oe&&_(w.specularMap.channel),specularColorMapUv:Zt&&_(w.specularColorMap.channel),specularIntensityMapUv:Ae&&_(w.specularIntensityMap.channel),transmissionMapUv:W&&_(w.transmissionMap.channel),thicknessMapUv:Lt&&_(w.thicknessMap.channel),alphaMapUv:mt&&_(w.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Q||v),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!K.attributes.uv&&(D||mt),fog:!!st,useFog:w.fog===!0,fogExp2:!!st&&st.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:At,skinning:X.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:ft,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ie,decodeVideoTexture:D&&w.map.isVideoTexture===!0&&de.getTransfer(w.map.colorSpace)===Se,decodeVideoTextureEmissive:et&&w.emissiveMap.isVideoTexture===!0&&de.getTransfer(w.emissiveMap.colorSpace)===Se,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===On,flipSided:w.side===fn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:te&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&w.extensions.multiDraw===!0||Tt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return tn.vertexUv1s=u.has(1),tn.vertexUv2s=u.has(2),tn.vertexUv3s=u.has(3),u.clear(),tn}function p(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const N in w.defines)M.push(N),M.push(w.defines[N]);return w.isRawShaderMaterial===!1&&(E(M,w),S(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function E(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function S(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){const M=g[w.type];let N;if(M){const z=si[M];N=Iv.clone(z.uniforms)}else N=w.uniforms;return N}function U(w,M){let N;for(let z=0,X=c.length;z<X;z++){const st=c[z];if(st.cacheKey===M){N=st,++N.usedTimes;break}}return N===void 0&&(N=new Ow(n,M,w,r),c.push(N)),N}function P(w){if(--w.usedTimes===0){const M=c.indexOf(w);c[M]=c[c.length-1],c.pop(),w.destroy()}}function T(w){l.remove(w)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:U,releaseProgram:P,releaseShaderCache:T,programs:c,dispose:L}}function Hw(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Vw(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Of(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ff(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,f,d,g,_,m){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},n[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),t++,p}function a(h,f,d,g,_,m){const p=o(h,f,d,g,_,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(h,f,d,g,_,m){const p=o(h,f,d,g,_,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function u(h,f){e.length>1&&e.sort(h||Vw),i.length>1&&i.sort(f||Of),s.length>1&&s.sort(f||Of)}function c(){for(let h=t,f=n.length;h<f;h++){const d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:c,sort:u}}function Gw(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Ff,n.set(i,[o])):s>=r.length?(o=new Ff,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ww(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Bt};break;case"SpotLight":e={position:new B,direction:new B,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function Xw(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let $w=0;function Yw(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function qw(n){const t=new Ww,e=Xw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new B);const s=new B,r=new _e,o=new _e;function a(u){let c=0,h=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,E=0,S=0,x=0,U=0,P=0,T=0;u.sort(Yw);for(let w=0,M=u.length;w<M;w++){const N=u[w],z=N.color,X=N.intensity,st=N.distance,K=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)c+=z.r*X,h+=z.g*X,f+=z.b*X;else if(N.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(N.sh.coefficients[H],X);T++}else if(N.isDirectionalLight){const H=t.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const J=N.shadow,$=e.get(N);$.shadowIntensity=J.intensity,$.shadowBias=J.bias,$.shadowNormalBias=J.normalBias,$.shadowRadius=J.radius,$.shadowMapSize=J.mapSize,i.directionalShadow[d]=$,i.directionalShadowMap[d]=K,i.directionalShadowMatrix[d]=N.shadow.matrix,E++}i.directional[d]=H,d++}else if(N.isSpotLight){const H=t.get(N);H.position.setFromMatrixPosition(N.matrixWorld),H.color.copy(z).multiplyScalar(X),H.distance=st,H.coneCos=Math.cos(N.angle),H.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),H.decay=N.decay,i.spot[_]=H;const J=N.shadow;if(N.map&&(i.spotLightMap[U]=N.map,U++,J.updateMatrices(N),N.castShadow&&P++),i.spotLightMatrix[_]=J.matrix,N.castShadow){const $=e.get(N);$.shadowIntensity=J.intensity,$.shadowBias=J.bias,$.shadowNormalBias=J.normalBias,$.shadowRadius=J.radius,$.shadowMapSize=J.mapSize,i.spotShadow[_]=$,i.spotShadowMap[_]=K,x++}_++}else if(N.isRectAreaLight){const H=t.get(N);H.color.copy(z).multiplyScalar(X),H.halfWidth.set(N.width*.5,0,0),H.halfHeight.set(0,N.height*.5,0),i.rectArea[m]=H,m++}else if(N.isPointLight){const H=t.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),H.distance=N.distance,H.decay=N.decay,N.castShadow){const J=N.shadow,$=e.get(N);$.shadowIntensity=J.intensity,$.shadowBias=J.bias,$.shadowNormalBias=J.normalBias,$.shadowRadius=J.radius,$.shadowMapSize=J.mapSize,$.shadowCameraNear=J.camera.near,$.shadowCameraFar=J.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=N.shadow.matrix,S++}i.point[g]=H,g++}else if(N.isHemisphereLight){const H=t.get(N);H.skyColor.copy(N.color).multiplyScalar(X),H.groundColor.copy(N.groundColor).multiplyScalar(X),i.hemi[p]=H,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=f;const L=i.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==E||L.numPointShadows!==S||L.numSpotShadows!==x||L.numSpotMaps!==U||L.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=x+U-P,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=T,L.directionalLength=d,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=E,L.numPointShadows=S,L.numSpotShadows=x,L.numSpotMaps=U,L.numLightProbes=T,i.version=$w++)}function l(u,c){let h=0,f=0,d=0,g=0,_=0;const m=c.matrixWorldInverse;for(let p=0,E=u.length;p<E;p++){const S=u[p];if(S.isDirectionalLight){const x=i.directional[h];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(S.isSpotLight){const x=i.spot[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(S.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const x=i.point[f];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function Bf(n){const t=new qw(n),e=[],i=[];function s(c){u.camera=c,e.length=0,i.length=0}function r(c){e.push(c)}function o(c){i.push(c)}function a(){t.setup(e)}function l(c){t.setupView(e,c)}const u={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function jw(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Bf(n),t.set(s,[a])):r>=o.length?(a=new Bf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const Kw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zw=`uniform sampler2D shadow_pass;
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
}`;function Jw(n,t,e){let i=new Au;const s=new St,r=new St,o=new Ee,a=new Mx({depthPacking:H_}),l=new Sx,u={},c=e.maxTextureSize,h={[Ki]:fn,[fn]:Ki,[On]:On},f=new Di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:Kw,fragmentShader:Zw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Xe;g.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new gt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yp;let p=this.type;this.render=function(P,T,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;const w=n.getRenderTarget(),M=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Xi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const X=p!==Ei&&this.type===Ei,st=p===Ei&&this.type!==Ei;for(let K=0,H=P.length;K<H;K++){const J=P[K],$=J.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);const pt=$.getFrameExtents();if(s.multiply(pt),r.copy($.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/pt.x),s.x=r.x*pt.x,$.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/pt.y),s.y=r.y*pt.y,$.mapSize.y=r.y)),$.map===null||X===!0||st===!0){const Et=this.type!==Ei?{minFilter:Cn,magFilter:Cn}:{};$.map!==null&&$.map.dispose(),$.map=new As(s.x,s.y,Et),$.map.texture.name=J.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();const wt=$.getViewportCount();for(let Et=0;Et<wt;Et++){const ft=$.getViewport(Et);o.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),z.viewport(o),$.updateMatrices(J,Et),i=$.getFrustum(),x(T,L,$.camera,J,this.type)}$.isPointLightShadow!==!0&&this.type===Ei&&E($,L),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,M,N)};function E(P,T){const L=t.update(_);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new As(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(T,null,L,f,_,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(T,null,L,d,_,null)}function S(P,T,L,w){let M=null;const N=L.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(N!==void 0)M=N;else if(M=L.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const z=M.uuid,X=T.uuid;let st=u[z];st===void 0&&(st={},u[z]=st);let K=st[X];K===void 0&&(K=M.clone(),st[X]=K,T.addEventListener("dispose",U)),M=K}if(M.visible=T.visible,M.wireframe=T.wireframe,w===Ei?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:h[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const z=n.properties.get(M);z.light=L}return M}function x(P,T,L,w,M){if(P.visible===!1)return;if(P.layers.test(T.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&M===Ei)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,P.matrixWorld);const X=t.update(P),st=P.material;if(Array.isArray(st)){const K=X.groups;for(let H=0,J=K.length;H<J;H++){const $=K[H],pt=st[$.materialIndex];if(pt&&pt.visible){const wt=S(P,pt,w,M);P.onBeforeShadow(n,P,T,L,X,wt,$),n.renderBufferDirect(L,null,X,wt,P,$),P.onAfterShadow(n,P,T,L,X,wt,$)}}}else if(st.visible){const K=S(P,st,w,M);P.onBeforeShadow(n,P,T,L,X,K,null),n.renderBufferDirect(L,null,X,K,P,null),P.onAfterShadow(n,P,T,L,X,K,null)}}const z=P.children;for(let X=0,st=z.length;X<st;X++)x(z[X],T,L,w,M)}function U(P){P.target.removeEventListener("dispose",U);for(const L in u){const w=u[L],M=P.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const Qw={[fc]:dc,[pc]:_c,[mc]:vc,[hr]:gc,[dc]:fc,[_c]:pc,[vc]:mc,[gc]:hr};function t1(n,t){function e(){let W=!1;const Lt=new Ee;let ct=null;const mt=new Ee(0,0,0,0);return{setMask:function(Nt){ct!==Nt&&!W&&(n.colorMask(Nt,Nt,Nt,Nt),ct=Nt)},setLocked:function(Nt){W=Nt},setClear:function(Nt,Ut,te,Ie,tn){tn===!0&&(Nt*=Ie,Ut*=Ie,te*=Ie),Lt.set(Nt,Ut,te,Ie),mt.equals(Lt)===!1&&(n.clearColor(Nt,Ut,te,Ie),mt.copy(Lt))},reset:function(){W=!1,ct=null,mt.set(-1,0,0,0)}}}function i(){let W=!1,Lt=!1,ct=null,mt=null,Nt=null;return{setReversed:function(Ut){if(Lt!==Ut){const te=t.get("EXT_clip_control");Lt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);const Ie=Nt;Nt=null,this.setClear(Ie)}Lt=Ut},getReversed:function(){return Lt},setTest:function(Ut){Ut?nt(n.DEPTH_TEST):At(n.DEPTH_TEST)},setMask:function(Ut){ct!==Ut&&!W&&(n.depthMask(Ut),ct=Ut)},setFunc:function(Ut){if(Lt&&(Ut=Qw[Ut]),mt!==Ut){switch(Ut){case fc:n.depthFunc(n.NEVER);break;case dc:n.depthFunc(n.ALWAYS);break;case pc:n.depthFunc(n.LESS);break;case hr:n.depthFunc(n.LEQUAL);break;case mc:n.depthFunc(n.EQUAL);break;case gc:n.depthFunc(n.GEQUAL);break;case _c:n.depthFunc(n.GREATER);break;case vc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}mt=Ut}},setLocked:function(Ut){W=Ut},setClear:function(Ut){Nt!==Ut&&(Lt&&(Ut=1-Ut),n.clearDepth(Ut),Nt=Ut)},reset:function(){W=!1,ct=null,mt=null,Nt=null,Lt=!1}}}function s(){let W=!1,Lt=null,ct=null,mt=null,Nt=null,Ut=null,te=null,Ie=null,tn=null;return{setTest:function(ye){W||(ye?nt(n.STENCIL_TEST):At(n.STENCIL_TEST))},setMask:function(ye){Lt!==ye&&!W&&(n.stencilMask(ye),Lt=ye)},setFunc:function(ye,kn,pi){(ct!==ye||mt!==kn||Nt!==pi)&&(n.stencilFunc(ye,kn,pi),ct=ye,mt=kn,Nt=pi)},setOp:function(ye,kn,pi){(Ut!==ye||te!==kn||Ie!==pi)&&(n.stencilOp(ye,kn,pi),Ut=ye,te=kn,Ie=pi)},setLocked:function(ye){W=ye},setClear:function(ye){tn!==ye&&(n.clearStencil(ye),tn=ye)},reset:function(){W=!1,Lt=null,ct=null,mt=null,Nt=null,Ut=null,te=null,Ie=null,tn=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,u=new WeakMap;let c={},h={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,E=null,S=null,x=null,U=null,P=null,T=new Bt(0,0,0),L=0,w=!1,M=null,N=null,z=null,X=null,st=null;const K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,J=0;const $=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec($)[1]),H=J>=1):$.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),H=J>=2);let pt=null,wt={};const Et=n.getParameter(n.SCISSOR_BOX),ft=n.getParameter(n.VIEWPORT),qt=new Ee().fromArray(Et),lt=new Ee().fromArray(ft);function dt(W,Lt,ct,mt){const Nt=new Uint8Array(4),Ut=n.createTexture();n.bindTexture(W,Ut),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<ct;te++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(Lt,0,n.RGBA,1,1,mt,0,n.RGBA,n.UNSIGNED_BYTE,Nt):n.texImage2D(Lt+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Nt);return Ut}const ut={};ut[n.TEXTURE_2D]=dt(n.TEXTURE_2D,n.TEXTURE_2D,1),ut[n.TEXTURE_CUBE_MAP]=dt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[n.TEXTURE_2D_ARRAY]=dt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ut[n.TEXTURE_3D]=dt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(n.DEPTH_TEST),o.setFunc(hr),O(!1),Q(Th),nt(n.CULL_FACE),y(Xi);function nt(W){c[W]!==!0&&(n.enable(W),c[W]=!0)}function At(W){c[W]!==!1&&(n.disable(W),c[W]=!1)}function xt(W,Lt){return h[W]!==Lt?(n.bindFramebuffer(W,Lt),h[W]=Lt,W===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Lt),W===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Lt),!0):!1}function Tt(W,Lt){let ct=d,mt=!1;if(W){ct=f.get(Lt),ct===void 0&&(ct=[],f.set(Lt,ct));const Nt=W.textures;if(ct.length!==Nt.length||ct[0]!==n.COLOR_ATTACHMENT0){for(let Ut=0,te=Nt.length;Ut<te;Ut++)ct[Ut]=n.COLOR_ATTACHMENT0+Ut;ct.length=Nt.length,mt=!0}}else ct[0]!==n.BACK&&(ct[0]=n.BACK,mt=!0);mt&&n.drawBuffers(ct)}function D(W){return g!==W?(n.useProgram(W),g=W,!0):!1}const C={[ds]:n.FUNC_ADD,[p_]:n.FUNC_SUBTRACT,[m_]:n.FUNC_REVERSE_SUBTRACT};C[g_]=n.MIN,C[__]=n.MAX;const I={[v_]:n.ZERO,[x_]:n.ONE,[y_]:n.SRC_COLOR,[uc]:n.SRC_ALPHA,[T_]:n.SRC_ALPHA_SATURATE,[E_]:n.DST_COLOR,[S_]:n.DST_ALPHA,[M_]:n.ONE_MINUS_SRC_COLOR,[hc]:n.ONE_MINUS_SRC_ALPHA,[b_]:n.ONE_MINUS_DST_COLOR,[w_]:n.ONE_MINUS_DST_ALPHA,[A_]:n.CONSTANT_COLOR,[C_]:n.ONE_MINUS_CONSTANT_COLOR,[R_]:n.CONSTANT_ALPHA,[P_]:n.ONE_MINUS_CONSTANT_ALPHA};function y(W,Lt,ct,mt,Nt,Ut,te,Ie,tn,ye){if(W===Xi){_===!0&&(At(n.BLEND),_=!1);return}if(_===!1&&(nt(n.BLEND),_=!0),W!==d_){if(W!==m||ye!==w){if((p!==ds||x!==ds)&&(n.blendEquation(n.FUNC_ADD),p=ds,x=ds),ye)switch(W){case ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ah:n.blendFunc(n.ONE,n.ONE);break;case Ch:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ah:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ch:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}E=null,S=null,U=null,P=null,T.set(0,0,0),L=0,m=W,w=ye}return}Nt=Nt||Lt,Ut=Ut||ct,te=te||mt,(Lt!==p||Nt!==x)&&(n.blendEquationSeparate(C[Lt],C[Nt]),p=Lt,x=Nt),(ct!==E||mt!==S||Ut!==U||te!==P)&&(n.blendFuncSeparate(I[ct],I[mt],I[Ut],I[te]),E=ct,S=mt,U=Ut,P=te),(Ie.equals(T)===!1||tn!==L)&&(n.blendColor(Ie.r,Ie.g,Ie.b,tn),T.copy(Ie),L=tn),m=W,w=!1}function k(W,Lt){W.side===On?At(n.CULL_FACE):nt(n.CULL_FACE);let ct=W.side===fn;Lt&&(ct=!ct),O(ct),W.blending===ar&&W.transparent===!1?y(Xi):y(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);const mt=W.stencilWrite;a.setTest(mt),mt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),et(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):At(n.SAMPLE_ALPHA_TO_COVERAGE)}function O(W){M!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),M=W)}function Q(W){W!==h_?(nt(n.CULL_FACE),W!==N&&(W===Th?n.cullFace(n.BACK):W===f_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):At(n.CULL_FACE),N=W}function V(W){W!==z&&(H&&n.lineWidth(W),z=W)}function et(W,Lt,ct){W?(nt(n.POLYGON_OFFSET_FILL),(X!==Lt||st!==ct)&&(n.polygonOffset(Lt,ct),X=Lt,st=ct)):At(n.POLYGON_OFFSET_FILL)}function G(W){W?nt(n.SCISSOR_TEST):At(n.SCISSOR_TEST)}function b(W){W===void 0&&(W=n.TEXTURE0+K-1),pt!==W&&(n.activeTexture(W),pt=W)}function v(W,Lt,ct){ct===void 0&&(pt===null?ct=n.TEXTURE0+K-1:ct=pt);let mt=wt[ct];mt===void 0&&(mt={type:void 0,texture:void 0},wt[ct]=mt),(mt.type!==W||mt.texture!==Lt)&&(pt!==ct&&(n.activeTexture(ct),pt=ct),n.bindTexture(W,Lt||ut[W]),mt.type=W,mt.texture=Lt)}function F(){const W=wt[pt];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function rt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function it(){try{n.texSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function vt(){try{n.texSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _t(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function bt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ot(){try{n.texStorage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ht(){try{n.texStorage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ct(){try{n.texImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Wt(){try{n.texImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ht(W){qt.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),qt.copy(W))}function Pt(W){lt.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),lt.copy(W))}function oe(W,Lt){let ct=u.get(Lt);ct===void 0&&(ct=new WeakMap,u.set(Lt,ct));let mt=ct.get(W);mt===void 0&&(mt=n.getUniformBlockIndex(Lt,W.name),ct.set(W,mt))}function Zt(W,Lt){const mt=u.get(Lt).get(W);l.get(Lt)!==mt&&(n.uniformBlockBinding(Lt,mt,W.__bindingPointIndex),l.set(Lt,mt))}function Ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},pt=null,wt={},h={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,E=null,S=null,x=null,U=null,P=null,T=new Bt(0,0,0),L=0,w=!1,M=null,N=null,z=null,X=null,st=null,qt.set(0,0,n.canvas.width,n.canvas.height),lt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:At,bindFramebuffer:xt,drawBuffers:Tt,useProgram:D,setBlending:y,setMaterial:k,setFlipSided:O,setCullFace:Q,setLineWidth:V,setPolygonOffset:et,setScissorTest:G,activeTexture:b,bindTexture:v,unbindTexture:F,compressedTexImage2D:q,compressedTexImage3D:rt,texImage2D:Ct,texImage3D:Wt,updateUBOMapping:oe,uniformBlockBinding:Zt,texStorage2D:Ot,texStorage3D:ht,texSubImage2D:it,texSubImage3D:vt,compressedTexSubImage2D:_t,compressedTexSubImage3D:bt,scissor:Ht,viewport:Pt,reset:Ae}}function e1(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new St,c=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,v){return d?new OffscreenCanvas(b,v):Ca("canvas")}function _(b,v,F){let q=1;const rt=G(b);if((rt.width>F||rt.height>F)&&(q=F/Math.max(rt.width,rt.height)),q<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const it=Math.floor(q*rt.width),vt=Math.floor(q*rt.height);h===void 0&&(h=g(it,vt));const _t=v?g(it,vt):h;return _t.width=it,_t.height=vt,_t.getContext("2d").drawImage(b,0,0,it,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+it+"x"+vt+")."),_t}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),b;return b}function m(b){return b.generateMipmaps}function p(b){n.generateMipmap(b)}function E(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(b,v,F,q,rt=!1){if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let it=v;if(v===n.RED&&(F===n.FLOAT&&(it=n.R32F),F===n.HALF_FLOAT&&(it=n.R16F),F===n.UNSIGNED_BYTE&&(it=n.R8)),v===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(it=n.R8UI),F===n.UNSIGNED_SHORT&&(it=n.R16UI),F===n.UNSIGNED_INT&&(it=n.R32UI),F===n.BYTE&&(it=n.R8I),F===n.SHORT&&(it=n.R16I),F===n.INT&&(it=n.R32I)),v===n.RG&&(F===n.FLOAT&&(it=n.RG32F),F===n.HALF_FLOAT&&(it=n.RG16F),F===n.UNSIGNED_BYTE&&(it=n.RG8)),v===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(it=n.RG8UI),F===n.UNSIGNED_SHORT&&(it=n.RG16UI),F===n.UNSIGNED_INT&&(it=n.RG32UI),F===n.BYTE&&(it=n.RG8I),F===n.SHORT&&(it=n.RG16I),F===n.INT&&(it=n.RG32I)),v===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(it=n.RGB8UI),F===n.UNSIGNED_SHORT&&(it=n.RGB16UI),F===n.UNSIGNED_INT&&(it=n.RGB32UI),F===n.BYTE&&(it=n.RGB8I),F===n.SHORT&&(it=n.RGB16I),F===n.INT&&(it=n.RGB32I)),v===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),F===n.UNSIGNED_INT&&(it=n.RGBA32UI),F===n.BYTE&&(it=n.RGBA8I),F===n.SHORT&&(it=n.RGBA16I),F===n.INT&&(it=n.RGBA32I)),v===n.RGB&&F===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),v===n.RGBA){const vt=rt?Ta:de.getTransfer(q);F===n.FLOAT&&(it=n.RGBA32F),F===n.HALF_FLOAT&&(it=n.RGBA16F),F===n.UNSIGNED_BYTE&&(it=vt===Se?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(b,v){let F;return b?v===null||v===Ts||v===pr?F=n.DEPTH24_STENCIL8:v===ai?F=n.DEPTH32F_STENCIL8:v===fo&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ts||v===pr?F=n.DEPTH_COMPONENT24:v===ai?F=n.DEPTH_COMPONENT32F:v===fo&&(F=n.DEPTH_COMPONENT16),F}function U(b,v){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==Cn&&b.minFilter!==oi?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function P(b){const v=b.target;v.removeEventListener("dispose",P),L(v),v.isVideoTexture&&c.delete(v)}function T(b){const v=b.target;v.removeEventListener("dispose",T),M(v)}function L(b){const v=i.get(b);if(v.__webglInit===void 0)return;const F=b.source,q=f.get(F);if(q){const rt=q[v.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&w(b),Object.keys(q).length===0&&f.delete(F)}i.remove(b)}function w(b){const v=i.get(b);n.deleteTexture(v.__webglTexture);const F=b.source,q=f.get(F);delete q[v.__cacheKey],o.memory.textures--}function M(b){const v=i.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),i.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(v.__webglFramebuffer[q]))for(let rt=0;rt<v.__webglFramebuffer[q].length;rt++)n.deleteFramebuffer(v.__webglFramebuffer[q][rt]);else n.deleteFramebuffer(v.__webglFramebuffer[q]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[q])}else{if(Array.isArray(v.__webglFramebuffer))for(let q=0;q<v.__webglFramebuffer.length;q++)n.deleteFramebuffer(v.__webglFramebuffer[q]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let q=0;q<v.__webglColorRenderbuffer.length;q++)v.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[q]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const F=b.textures;for(let q=0,rt=F.length;q<rt;q++){const it=i.get(F[q]);it.__webglTexture&&(n.deleteTexture(it.__webglTexture),o.memory.textures--),i.remove(F[q])}i.remove(b)}let N=0;function z(){N=0}function X(){const b=N;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),N+=1,b}function st(b){const v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function K(b,v){const F=i.get(b);if(b.isVideoTexture&&V(b),b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){const q=b.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{lt(F,b,v);return}}e.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+v)}function H(b,v){const F=i.get(b);if(b.version>0&&F.__version!==b.version){lt(F,b,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+v)}function J(b,v){const F=i.get(b);if(b.version>0&&F.__version!==b.version){lt(F,b,v);return}e.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+v)}function $(b,v){const F=i.get(b);if(b.version>0&&F.__version!==b.version){dt(F,b,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+v)}const pt={[Mc]:n.REPEAT,[_s]:n.CLAMP_TO_EDGE,[Sc]:n.MIRRORED_REPEAT},wt={[Cn]:n.NEAREST,[z_]:n.NEAREST_MIPMAP_NEAREST,[Po]:n.NEAREST_MIPMAP_LINEAR,[oi]:n.LINEAR,[gl]:n.LINEAR_MIPMAP_NEAREST,[vs]:n.LINEAR_MIPMAP_LINEAR},Et={[G_]:n.NEVER,[j_]:n.ALWAYS,[W_]:n.LESS,[Up]:n.LEQUAL,[X_]:n.EQUAL,[q_]:n.GEQUAL,[$_]:n.GREATER,[Y_]:n.NOTEQUAL};function ft(b,v){if(v.type===ai&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===oi||v.magFilter===gl||v.magFilter===Po||v.magFilter===vs||v.minFilter===oi||v.minFilter===gl||v.minFilter===Po||v.minFilter===vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,pt[v.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,pt[v.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,pt[v.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,wt[v.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,wt[v.minFilter]),v.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,Et[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Cn||v.minFilter!==Po&&v.minFilter!==vs||v.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");n.texParameterf(b,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function qt(b,v){let F=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",P));const q=v.source;let rt=f.get(q);rt===void 0&&(rt={},f.set(q,rt));const it=st(v);if(it!==b.__cacheKey){rt[it]===void 0&&(rt[it]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,F=!0),rt[it].usedTimes++;const vt=rt[b.__cacheKey];vt!==void 0&&(rt[b.__cacheKey].usedTimes--,vt.usedTimes===0&&w(v)),b.__cacheKey=it,b.__webglTexture=rt[it].texture}return F}function lt(b,v,F){let q=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(q=n.TEXTURE_3D);const rt=qt(b,v),it=v.source;e.bindTexture(q,b.__webglTexture,n.TEXTURE0+F);const vt=i.get(it);if(it.version!==vt.__version||rt===!0){e.activeTexture(n.TEXTURE0+F);const _t=de.getPrimaries(de.workingColorSpace),bt=v.colorSpace===Gi?null:de.getPrimaries(v.colorSpace),Ot=v.colorSpace===Gi||_t===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let ht=_(v.image,!1,s.maxTextureSize);ht=et(v,ht);const Ct=r.convert(v.format,v.colorSpace),Wt=r.convert(v.type);let Ht=S(v.internalFormat,Ct,Wt,v.colorSpace,v.isVideoTexture);ft(q,v);let Pt;const oe=v.mipmaps,Zt=v.isVideoTexture!==!0,Ae=vt.__version===void 0||rt===!0,W=it.dataReady,Lt=U(v,ht);if(v.isDepthTexture)Ht=x(v.format===mr,v.type),Ae&&(Zt?e.texStorage2D(n.TEXTURE_2D,1,Ht,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,Ht,ht.width,ht.height,0,Ct,Wt,null));else if(v.isDataTexture)if(oe.length>0){Zt&&Ae&&e.texStorage2D(n.TEXTURE_2D,Lt,Ht,oe[0].width,oe[0].height);for(let ct=0,mt=oe.length;ct<mt;ct++)Pt=oe[ct],Zt?W&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,Pt.width,Pt.height,Ct,Wt,Pt.data):e.texImage2D(n.TEXTURE_2D,ct,Ht,Pt.width,Pt.height,0,Ct,Wt,Pt.data);v.generateMipmaps=!1}else Zt?(Ae&&e.texStorage2D(n.TEXTURE_2D,Lt,Ht,ht.width,ht.height),W&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht.width,ht.height,Ct,Wt,ht.data)):e.texImage2D(n.TEXTURE_2D,0,Ht,ht.width,ht.height,0,Ct,Wt,ht.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Zt&&Ae&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,Ht,oe[0].width,oe[0].height,ht.depth);for(let ct=0,mt=oe.length;ct<mt;ct++)if(Pt=oe[ct],v.format!==qn)if(Ct!==null)if(Zt){if(W)if(v.layerUpdates.size>0){const Nt=pf(Pt.width,Pt.height,v.format,v.type);for(const Ut of v.layerUpdates){const te=Pt.data.subarray(Ut*Nt/Pt.data.BYTES_PER_ELEMENT,(Ut+1)*Nt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,Ut,Pt.width,Pt.height,1,Ct,te)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,Pt.width,Pt.height,ht.depth,Ct,Pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,Ht,Pt.width,Pt.height,ht.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?W&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,Pt.width,Pt.height,ht.depth,Ct,Wt,Pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,Ht,Pt.width,Pt.height,ht.depth,0,Ct,Wt,Pt.data)}else{Zt&&Ae&&e.texStorage2D(n.TEXTURE_2D,Lt,Ht,oe[0].width,oe[0].height);for(let ct=0,mt=oe.length;ct<mt;ct++)Pt=oe[ct],v.format!==qn?Ct!==null?Zt?W&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,Pt.width,Pt.height,Ct,Pt.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,Ht,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?W&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,Pt.width,Pt.height,Ct,Wt,Pt.data):e.texImage2D(n.TEXTURE_2D,ct,Ht,Pt.width,Pt.height,0,Ct,Wt,Pt.data)}else if(v.isDataArrayTexture)if(Zt){if(Ae&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,Ht,ht.width,ht.height,ht.depth),W)if(v.layerUpdates.size>0){const ct=pf(ht.width,ht.height,v.format,v.type);for(const mt of v.layerUpdates){const Nt=ht.data.subarray(mt*ct/ht.data.BYTES_PER_ELEMENT,(mt+1)*ct/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,mt,ht.width,ht.height,1,Ct,Wt,Nt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Ct,Wt,ht.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ht,ht.width,ht.height,ht.depth,0,Ct,Wt,ht.data);else if(v.isData3DTexture)Zt?(Ae&&e.texStorage3D(n.TEXTURE_3D,Lt,Ht,ht.width,ht.height,ht.depth),W&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Ct,Wt,ht.data)):e.texImage3D(n.TEXTURE_3D,0,Ht,ht.width,ht.height,ht.depth,0,Ct,Wt,ht.data);else if(v.isFramebufferTexture){if(Ae)if(Zt)e.texStorage2D(n.TEXTURE_2D,Lt,Ht,ht.width,ht.height);else{let ct=ht.width,mt=ht.height;for(let Nt=0;Nt<Lt;Nt++)e.texImage2D(n.TEXTURE_2D,Nt,Ht,ct,mt,0,Ct,Wt,null),ct>>=1,mt>>=1}}else if(oe.length>0){if(Zt&&Ae){const ct=G(oe[0]);e.texStorage2D(n.TEXTURE_2D,Lt,Ht,ct.width,ct.height)}for(let ct=0,mt=oe.length;ct<mt;ct++)Pt=oe[ct],Zt?W&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,Ct,Wt,Pt):e.texImage2D(n.TEXTURE_2D,ct,Ht,Ct,Wt,Pt);v.generateMipmaps=!1}else if(Zt){if(Ae){const ct=G(ht);e.texStorage2D(n.TEXTURE_2D,Lt,Ht,ct.width,ct.height)}W&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,Wt,ht)}else e.texImage2D(n.TEXTURE_2D,0,Ht,Ct,Wt,ht);m(v)&&p(q),vt.__version=it.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function dt(b,v,F){if(v.image.length!==6)return;const q=qt(b,v),rt=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+F);const it=i.get(rt);if(rt.version!==it.__version||q===!0){e.activeTexture(n.TEXTURE0+F);const vt=de.getPrimaries(de.workingColorSpace),_t=v.colorSpace===Gi?null:de.getPrimaries(v.colorSpace),bt=v.colorSpace===Gi||vt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const Ot=v.isCompressedTexture||v.image[0].isCompressedTexture,ht=v.image[0]&&v.image[0].isDataTexture,Ct=[];for(let mt=0;mt<6;mt++)!Ot&&!ht?Ct[mt]=_(v.image[mt],!0,s.maxCubemapSize):Ct[mt]=ht?v.image[mt].image:v.image[mt],Ct[mt]=et(v,Ct[mt]);const Wt=Ct[0],Ht=r.convert(v.format,v.colorSpace),Pt=r.convert(v.type),oe=S(v.internalFormat,Ht,Pt,v.colorSpace),Zt=v.isVideoTexture!==!0,Ae=it.__version===void 0||q===!0,W=rt.dataReady;let Lt=U(v,Wt);ft(n.TEXTURE_CUBE_MAP,v);let ct;if(Ot){Zt&&Ae&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,oe,Wt.width,Wt.height);for(let mt=0;mt<6;mt++){ct=Ct[mt].mipmaps;for(let Nt=0;Nt<ct.length;Nt++){const Ut=ct[Nt];v.format!==qn?Ht!==null?Zt?W&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Nt,0,0,Ut.width,Ut.height,Ht,Ut.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Nt,oe,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Nt,0,0,Ut.width,Ut.height,Ht,Pt,Ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Nt,oe,Ut.width,Ut.height,0,Ht,Pt,Ut.data)}}}else{if(ct=v.mipmaps,Zt&&Ae){ct.length>0&&Lt++;const mt=G(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,oe,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(ht){Zt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Ct[mt].width,Ct[mt].height,Ht,Pt,Ct[mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,oe,Ct[mt].width,Ct[mt].height,0,Ht,Pt,Ct[mt].data);for(let Nt=0;Nt<ct.length;Nt++){const te=ct[Nt].image[mt].image;Zt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Nt+1,0,0,te.width,te.height,Ht,Pt,te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Nt+1,oe,te.width,te.height,0,Ht,Pt,te.data)}}else{Zt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Ht,Pt,Ct[mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,oe,Ht,Pt,Ct[mt]);for(let Nt=0;Nt<ct.length;Nt++){const Ut=ct[Nt];Zt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Nt+1,0,0,Ht,Pt,Ut.image[mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Nt+1,oe,Ht,Pt,Ut.image[mt])}}}m(v)&&p(n.TEXTURE_CUBE_MAP),it.__version=rt.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function ut(b,v,F,q,rt,it){const vt=r.convert(F.format,F.colorSpace),_t=r.convert(F.type),bt=S(F.internalFormat,vt,_t,F.colorSpace),Ot=i.get(v),ht=i.get(F);if(ht.__renderTarget=v,!Ot.__hasExternalTextures){const Ct=Math.max(1,v.width>>it),Wt=Math.max(1,v.height>>it);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,it,bt,Ct,Wt,v.depth,0,vt,_t,null):e.texImage2D(rt,it,bt,Ct,Wt,0,vt,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,b),Q(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,rt,ht.__webglTexture,0,O(v)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,rt,ht.__webglTexture,it),e.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(b,v,F){if(n.bindRenderbuffer(n.RENDERBUFFER,b),v.depthBuffer){const q=v.depthTexture,rt=q&&q.isDepthTexture?q.type:null,it=x(v.stencilBuffer,rt),vt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=O(v);Q(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,it,v.width,v.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,it,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,it,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,b)}else{const q=v.textures;for(let rt=0;rt<q.length;rt++){const it=q[rt],vt=r.convert(it.format,it.colorSpace),_t=r.convert(it.type),bt=S(it.internalFormat,vt,_t,it.colorSpace),Ot=O(v);F&&Q(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot,bt,v.width,v.height):Q(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot,bt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,bt,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function At(b,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(v.depthTexture);q.__renderTarget=v,(!q.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),K(v.depthTexture,0);const rt=q.__webglTexture,it=O(v);if(v.depthTexture.format===lr)Q(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(v.depthTexture.format===mr)Q(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function xt(b){const v=i.get(b),F=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){const q=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),q){const rt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,q.removeEventListener("dispose",rt)};q.addEventListener("dispose",rt),v.__depthDisposeCallback=rt}v.__boundDepthTexture=q}if(b.depthTexture&&!v.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");At(v.__webglFramebuffer,b)}else if(F){v.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[q]),v.__webglDepthbuffer[q]===void 0)v.__webglDepthbuffer[q]=n.createRenderbuffer(),nt(v.__webglDepthbuffer[q],b,!1);else{const rt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=v.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,it)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),nt(v.__webglDepthbuffer,b,!1);else{const q=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(b,v,F){const q=i.get(b);v!==void 0&&ut(q.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&xt(b)}function D(b){const v=b.texture,F=i.get(b),q=i.get(v);b.addEventListener("dispose",T);const rt=b.textures,it=b.isWebGLCubeRenderTarget===!0,vt=rt.length>1;if(vt||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=v.version,o.memory.textures++),it){F.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer[_t]=[];for(let bt=0;bt<v.mipmaps.length;bt++)F.__webglFramebuffer[_t][bt]=n.createFramebuffer()}else F.__webglFramebuffer[_t]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer=[];for(let _t=0;_t<v.mipmaps.length;_t++)F.__webglFramebuffer[_t]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(vt)for(let _t=0,bt=rt.length;_t<bt;_t++){const Ot=i.get(rt[_t]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=n.createTexture(),o.memory.textures++)}if(b.samples>0&&Q(b)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let _t=0;_t<rt.length;_t++){const bt=rt[_t];F.__webglColorRenderbuffer[_t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[_t]);const Ot=r.convert(bt.format,bt.colorSpace),ht=r.convert(bt.type),Ct=S(bt.internalFormat,Ot,ht,bt.colorSpace,b.isXRRenderTarget===!0),Wt=O(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,Ct,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,F.__webglColorRenderbuffer[_t])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),nt(F.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(it){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),ft(n.TEXTURE_CUBE_MAP,v);for(let _t=0;_t<6;_t++)if(v.mipmaps&&v.mipmaps.length>0)for(let bt=0;bt<v.mipmaps.length;bt++)ut(F.__webglFramebuffer[_t][bt],b,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,bt);else ut(F.__webglFramebuffer[_t],b,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);m(v)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let _t=0,bt=rt.length;_t<bt;_t++){const Ot=rt[_t],ht=i.get(Ot);e.bindTexture(n.TEXTURE_2D,ht.__webglTexture),ft(n.TEXTURE_2D,Ot),ut(F.__webglFramebuffer,b,Ot,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,0),m(Ot)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let _t=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(_t=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,q.__webglTexture),ft(_t,v),v.mipmaps&&v.mipmaps.length>0)for(let bt=0;bt<v.mipmaps.length;bt++)ut(F.__webglFramebuffer[bt],b,v,n.COLOR_ATTACHMENT0,_t,bt);else ut(F.__webglFramebuffer,b,v,n.COLOR_ATTACHMENT0,_t,0);m(v)&&p(_t),e.unbindTexture()}b.depthBuffer&&xt(b)}function C(b){const v=b.textures;for(let F=0,q=v.length;F<q;F++){const rt=v[F];if(m(rt)){const it=E(b),vt=i.get(rt).__webglTexture;e.bindTexture(it,vt),p(it),e.unbindTexture()}}}const I=[],y=[];function k(b){if(b.samples>0){if(Q(b)===!1){const v=b.textures,F=b.width,q=b.height;let rt=n.COLOR_BUFFER_BIT;const it=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=i.get(b),_t=v.length>1;if(_t)for(let bt=0;bt<v.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let bt=0;bt<v.length;bt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),_t){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,vt.__webglColorRenderbuffer[bt]);const Ot=i.get(v[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ot,0)}n.blitFramebuffer(0,0,F,q,0,0,F,q,rt,n.NEAREST),l===!0&&(I.length=0,y.length=0,I.push(n.COLOR_ATTACHMENT0+bt),b.depthBuffer&&b.resolveDepthBuffer===!1&&(I.push(it),y.push(it),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,y)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,I))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_t)for(let bt=0;bt<v.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,vt.__webglColorRenderbuffer[bt]);const Ot=i.get(v[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,Ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const v=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function O(b){return Math.min(s.maxSamples,b.samples)}function Q(b){const v=i.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function V(b){const v=o.render.frame;c.get(b)!==v&&(c.set(b,v),b.update())}function et(b,v){const F=b.colorSpace,q=b.format,rt=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||F!==gr&&F!==Gi&&(de.getTransfer(F)===Se?(q!==qn||rt!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),v}function G(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(u.width=b.naturalWidth||b.width,u.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(u.width=b.displayWidth,u.height=b.displayHeight):(u.width=b.width,u.height=b.height),u}this.allocateTextureUnit=X,this.resetTextureUnits=z,this.setTexture2D=K,this.setTexture2DArray=H,this.setTexture3D=J,this.setTextureCube=$,this.rebindTextures=Tt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=k,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=Q}function n1(n,t){function e(i,s=Gi){let r;const o=de.getTransfer(s);if(i===Li)return n.UNSIGNED_BYTE;if(i===vu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Tp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ep)return n.BYTE;if(i===bp)return n.SHORT;if(i===fo)return n.UNSIGNED_SHORT;if(i===_u)return n.INT;if(i===Ts)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===Mo)return n.HALF_FLOAT;if(i===Ap)return n.ALPHA;if(i===Cp)return n.RGB;if(i===qn)return n.RGBA;if(i===Rp)return n.LUMINANCE;if(i===Pp)return n.LUMINANCE_ALPHA;if(i===lr)return n.DEPTH_COMPONENT;if(i===mr)return n.DEPTH_STENCIL;if(i===yu)return n.RED;if(i===Mu)return n.RED_INTEGER;if(i===Lp)return n.RG;if(i===Su)return n.RG_INTEGER;if(i===wu)return n.RGBA_INTEGER;if(i===la||i===ca||i===ua||i===ha)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wc||i===Ec||i===bc||i===Tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ac||i===Cc||i===Rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ac||i===Cc)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Rc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Pc||i===Lc||i===Dc||i===Ic||i===Uc||i===Nc||i===Oc||i===Fc||i===Bc||i===zc||i===kc||i===Hc||i===Vc||i===Gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ic)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Oc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fa||i===Wc||i===Xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===fa)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dp||i===$c||i===Yc||i===qc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===fa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const i1={type:"move"};class ql{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(u,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=c.position.distanceTo(h.position),d=.02,g=.005;u.inputState.pinching&&f>d+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&f<=d-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(i1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ge;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const s1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r1=`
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

}`;class o1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new dn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Di({vertexShader:s1,fragmentShader:r1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new gt(new Ge(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class a1 extends Ls{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,u=null,c=null,h=null,f=null,d=null,g=null;const _=new o1,m=e.getContextAttributes();let p=null,E=null;const S=[],x=[],U=new St;let P=null;const T=new _n;T.viewport=new Ee;const L=new _n;L.viewport=new Ee;const w=[T,L],M=new Ax;let N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let dt=S[lt];return dt===void 0&&(dt=new ql,S[lt]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(lt){let dt=S[lt];return dt===void 0&&(dt=new ql,S[lt]=dt),dt.getGripSpace()},this.getHand=function(lt){let dt=S[lt];return dt===void 0&&(dt=new ql,S[lt]=dt),dt.getHandSpace()};function X(lt){const dt=x.indexOf(lt.inputSource);if(dt===-1)return;const ut=S[dt];ut!==void 0&&(ut.update(lt.inputSource,lt.frame,u||o),ut.dispatchEvent({type:lt.type,data:lt.inputSource}))}function st(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",st),s.removeEventListener("inputsourceschange",K);for(let lt=0;lt<S.length;lt++){const dt=x[lt];dt!==null&&(x[lt]=null,S[lt].disconnect(dt))}N=null,z=null,_.reset(),t.setRenderTarget(p),d=null,f=null,h=null,s=null,E=null,qt.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){a=lt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(lt){u=lt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",st),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){const dt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new As(d.framebufferWidth,d.framebufferHeight,{format:qn,type:Li,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let dt=null,ut=null,nt=null;m.depth&&(nt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=m.stencil?mr:lr,ut=m.stencil?pr:Ts);const At={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(At),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new As(f.textureWidth,f.textureHeight,{format:qn,type:Li,depthTexture:new Xp(f.textureWidth,f.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await s.requestReferenceSpace(a),qt.setContext(s),qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(lt){for(let dt=0;dt<lt.removed.length;dt++){const ut=lt.removed[dt],nt=x.indexOf(ut);nt>=0&&(x[nt]=null,S[nt].disconnect(ut))}for(let dt=0;dt<lt.added.length;dt++){const ut=lt.added[dt];let nt=x.indexOf(ut);if(nt===-1){for(let xt=0;xt<S.length;xt++)if(xt>=x.length){x.push(ut),nt=xt;break}else if(x[xt]===null){x[xt]=ut,nt=xt;break}if(nt===-1)break}const At=S[nt];At&&At.connect(ut)}}const H=new B,J=new B;function $(lt,dt,ut){H.setFromMatrixPosition(dt.matrixWorld),J.setFromMatrixPosition(ut.matrixWorld);const nt=H.distanceTo(J),At=dt.projectionMatrix.elements,xt=ut.projectionMatrix.elements,Tt=At[14]/(At[10]-1),D=At[14]/(At[10]+1),C=(At[9]+1)/At[5],I=(At[9]-1)/At[5],y=(At[8]-1)/At[0],k=(xt[8]+1)/xt[0],O=Tt*y,Q=Tt*k,V=nt/(-y+k),et=V*-y;if(dt.matrixWorld.decompose(lt.position,lt.quaternion,lt.scale),lt.translateX(et),lt.translateZ(V),lt.matrixWorld.compose(lt.position,lt.quaternion,lt.scale),lt.matrixWorldInverse.copy(lt.matrixWorld).invert(),At[10]===-1)lt.projectionMatrix.copy(dt.projectionMatrix),lt.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{const G=Tt+V,b=D+V,v=O-et,F=Q+(nt-et),q=C*D/b*G,rt=I*D/b*G;lt.projectionMatrix.makePerspective(v,F,q,rt,G,b),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert()}}function pt(lt,dt){dt===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(dt.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let dt=lt.near,ut=lt.far;_.texture!==null&&(_.depthNear>0&&(dt=_.depthNear),_.depthFar>0&&(ut=_.depthFar)),M.near=L.near=T.near=dt,M.far=L.far=T.far=ut,(N!==M.near||z!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,z=M.far),T.layers.mask=lt.layers.mask|2,L.layers.mask=lt.layers.mask|4,M.layers.mask=T.layers.mask|L.layers.mask;const nt=lt.parent,At=M.cameras;pt(M,nt);for(let xt=0;xt<At.length;xt++)pt(At[xt],nt);At.length===2?$(M,T,L):M.projectionMatrix.copy(T.projectionMatrix),wt(lt,M,nt)};function wt(lt,dt,ut){ut===null?lt.matrix.copy(dt.matrixWorld):(lt.matrix.copy(ut.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(dt.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(dt.projectionMatrix),lt.projectionMatrixInverse.copy(dt.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=po*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(lt){l=lt,f!==null&&(f.fixedFoveation=lt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=lt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let Et=null;function ft(lt,dt){if(c=dt.getViewerPose(u||o),g=dt,c!==null){const ut=c.views;d!==null&&(t.setRenderTargetFramebuffer(E,d.framebuffer),t.setRenderTarget(E));let nt=!1;ut.length!==M.cameras.length&&(M.cameras.length=0,nt=!0);for(let xt=0;xt<ut.length;xt++){const Tt=ut[xt];let D=null;if(d!==null)D=d.getViewport(Tt);else{const I=h.getViewSubImage(f,Tt);D=I.viewport,xt===0&&(t.setRenderTargetTextures(E,I.colorTexture,f.ignoreDepthValues?void 0:I.depthStencilTexture),t.setRenderTarget(E))}let C=w[xt];C===void 0&&(C=new _n,C.layers.enable(xt),C.viewport=new Ee,w[xt]=C),C.matrix.fromArray(Tt.transform.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale),C.projectionMatrix.fromArray(Tt.projectionMatrix),C.projectionMatrixInverse.copy(C.projectionMatrix).invert(),C.viewport.set(D.x,D.y,D.width,D.height),xt===0&&(M.matrix.copy(C.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),nt===!0&&M.cameras.push(C)}const At=s.enabledFeatures;if(At&&At.includes("depth-sensing")){const xt=h.getDepthInformation(ut[0]);xt&&xt.isValid&&xt.texture&&_.init(t,xt,s.renderState)}}for(let ut=0;ut<S.length;ut++){const nt=x[ut],At=S[ut];nt!==null&&At!==void 0&&At.update(nt,dt,u||o)}Et&&Et(lt,dt),dt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:dt}),g=null}const qt=new im;qt.setAnimationLoop(ft),this.setAnimationLoop=function(lt){Et=lt},this.dispose=function(){}}}const ls=new fi,l1=new _e;function c1(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Vp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,S,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,E,S):p.isSpriteMaterial?u(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===fn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===fn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const E=t.get(p),S=E.envMap,x=E.envMapRotation;S&&(m.envMap.value=S,ls.copy(x),ls.x*=-1,ls.y*=-1,ls.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),m.envMapRotation.value.setFromMatrix4(l1.makeRotationFromEuler(ls)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function u1(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,S){const x=S.program;i.uniformBlockBinding(E,x)}function u(E,S){let x=s[E.id];x===void 0&&(g(E),x=c(E),s[E.id]=x,E.addEventListener("dispose",m));const U=S.program;i.updateUBOMapping(E,U);const P=t.render.frame;r[E.id]!==P&&(f(E),r[E.id]=P)}function c(E){const S=h();E.__bindingPointIndex=S;const x=n.createBuffer(),U=E.__size,P=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,U,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,x),x}function h(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){const S=s[E.id],x=E.uniforms,U=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let P=0,T=x.length;P<T;P++){const L=Array.isArray(x[P])?x[P]:[x[P]];for(let w=0,M=L.length;w<M;w++){const N=L[w];if(d(N,P,w,U)===!0){const z=N.__offset,X=Array.isArray(N.value)?N.value:[N.value];let st=0;for(let K=0;K<X.length;K++){const H=X[K],J=_(H);typeof H=="number"||typeof H=="boolean"?(N.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,z+st,N.__data)):H.isMatrix3?(N.__data[0]=H.elements[0],N.__data[1]=H.elements[1],N.__data[2]=H.elements[2],N.__data[3]=0,N.__data[4]=H.elements[3],N.__data[5]=H.elements[4],N.__data[6]=H.elements[5],N.__data[7]=0,N.__data[8]=H.elements[6],N.__data[9]=H.elements[7],N.__data[10]=H.elements[8],N.__data[11]=0):(H.toArray(N.__data,st),st+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(E,S,x,U){const P=E.value,T=S+"_"+x;if(U[T]===void 0)return typeof P=="number"||typeof P=="boolean"?U[T]=P:U[T]=P.clone(),!0;{const L=U[T];if(typeof P=="number"||typeof P=="boolean"){if(L!==P)return U[T]=P,!0}else if(L.equals(P)===!1)return L.copy(P),!0}return!1}function g(E){const S=E.uniforms;let x=0;const U=16;for(let T=0,L=S.length;T<L;T++){const w=Array.isArray(S[T])?S[T]:[S[T]];for(let M=0,N=w.length;M<N;M++){const z=w[M],X=Array.isArray(z.value)?z.value:[z.value];for(let st=0,K=X.length;st<K;st++){const H=X[st],J=_(H),$=x%U,pt=$%J.boundary,wt=$+pt;x+=pt,wt!==0&&U-wt<J.storage&&(x+=U-wt),z.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=J.storage}}}const P=x%U;return P>0&&(x+=U-P),E.__size=x,E.__cache={},this}function _(E){const S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function m(E){const S=E.target;S.removeEventListener("dispose",m);const x=o.indexOf(S.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(const E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:u,dispose:p}}class lm{constructor(t={}){const{canvas:e=fv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const E=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nn,this.toneMapping=$i,this.toneMappingExposure=1;const x=this;let U=!1,P=0,T=0,L=null,w=-1,M=null;const N=new Ee,z=new Ee;let X=null;const st=new Bt(0);let K=0,H=e.width,J=e.height,$=1,pt=null,wt=null;const Et=new Ee(0,0,H,J),ft=new Ee(0,0,H,J);let qt=!1;const lt=new Au;let dt=!1,ut=!1;const nt=new _e,At=new _e,xt=new B,Tt=new Ee,D={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let C=!1;function I(){return L===null?$:1}let y=i;function k(A,Y){return e.getContext(A,Y)}try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${mu}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),y===null){const Y="webgl2";if(y=k(Y,A),y===null)throw k(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let O,Q,V,et,G,b,v,F,q,rt,it,vt,_t,bt,Ot,ht,Ct,Wt,Ht,Pt,oe,Zt,Ae,W;function Lt(){O=new yS(y),O.init(),Zt=new n1(y,O),Q=new pS(y,O,t,Zt),V=new t1(y,O),Q.reverseDepthBuffer&&f&&V.buffers.depth.setReversed(!0),et=new wS(y),G=new Hw,b=new e1(y,O,V,G,Q,Zt,et),v=new gS(x),F=new xS(x),q=new Px(y),Ae=new fS(y,q),rt=new MS(y,q,et,Ae),it=new bS(y,rt,q,et),Ht=new ES(y,Q,b),ht=new mS(G),vt=new kw(x,v,F,O,Q,Ae,ht),_t=new c1(x,G),bt=new Gw,Ot=new jw(O),Wt=new hS(x,v,F,V,it,d,l),Ct=new Jw(x,it,Q),W=new u1(y,et,Q,V),Pt=new dS(y,O,et),oe=new SS(y,O,et),et.programs=vt.programs,x.capabilities=Q,x.extensions=O,x.properties=G,x.renderLists=bt,x.shadowMap=Ct,x.state=V,x.info=et}Lt();const ct=new a1(x,y);this.xr=ct,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){const A=O.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=O.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(A){A!==void 0&&($=A,this.setSize(H,J,!1))},this.getSize=function(A){return A.set(H,J)},this.setSize=function(A,Y,ot=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=A,J=Y,e.width=Math.floor(A*$),e.height=Math.floor(Y*$),ot===!0&&(e.style.width=A+"px",e.style.height=Y+"px"),this.setViewport(0,0,A,Y)},this.getDrawingBufferSize=function(A){return A.set(H*$,J*$).floor()},this.setDrawingBufferSize=function(A,Y,ot){H=A,J=Y,$=ot,e.width=Math.floor(A*ot),e.height=Math.floor(Y*ot),this.setViewport(0,0,A,Y)},this.getCurrentViewport=function(A){return A.copy(N)},this.getViewport=function(A){return A.copy(Et)},this.setViewport=function(A,Y,ot,at){A.isVector4?Et.set(A.x,A.y,A.z,A.w):Et.set(A,Y,ot,at),V.viewport(N.copy(Et).multiplyScalar($).round())},this.getScissor=function(A){return A.copy(ft)},this.setScissor=function(A,Y,ot,at){A.isVector4?ft.set(A.x,A.y,A.z,A.w):ft.set(A,Y,ot,at),V.scissor(z.copy(ft).multiplyScalar($).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(A){V.setScissorTest(qt=A)},this.setOpaqueSort=function(A){pt=A},this.setTransparentSort=function(A){wt=A},this.getClearColor=function(A){return A.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(A=!0,Y=!0,ot=!0){let at=0;if(A){let j=!1;if(L!==null){const Mt=L.texture.format;j=Mt===wu||Mt===Su||Mt===Mu}if(j){const Mt=L.texture.type,Dt=Mt===Li||Mt===Ts||Mt===fo||Mt===pr||Mt===vu||Mt===xu,Ft=Wt.getClearColor(),zt=Wt.getClearAlpha(),jt=Ft.r,Kt=Ft.g,Xt=Ft.b;Dt?(g[0]=jt,g[1]=Kt,g[2]=Xt,g[3]=zt,y.clearBufferuiv(y.COLOR,0,g)):(_[0]=jt,_[1]=Kt,_[2]=Xt,_[3]=zt,y.clearBufferiv(y.COLOR,0,_))}else at|=y.COLOR_BUFFER_BIT}Y&&(at|=y.DEPTH_BUFFER_BIT),ot&&(at|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),y.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),Wt.dispose(),bt.dispose(),Ot.dispose(),G.dispose(),v.dispose(),F.dispose(),it.dispose(),Ae.dispose(),W.dispose(),vt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Ou),ct.removeEventListener("sessionend",Fu),Zi.stop()};function mt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const A=et.autoReset,Y=Ct.enabled,ot=Ct.autoUpdate,at=Ct.needsUpdate,j=Ct.type;Lt(),et.autoReset=A,Ct.enabled=Y,Ct.autoUpdate=ot,Ct.needsUpdate=at,Ct.type=j}function Ut(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function te(A){const Y=A.target;Y.removeEventListener("dispose",te),Ie(Y)}function Ie(A){tn(A),G.remove(A)}function tn(A){const Y=G.get(A).programs;Y!==void 0&&(Y.forEach(function(ot){vt.releaseProgram(ot)}),A.isShaderMaterial&&vt.releaseShaderCache(A))}this.renderBufferDirect=function(A,Y,ot,at,j,Mt){Y===null&&(Y=D);const Dt=j.isMesh&&j.matrixWorld.determinant()<0,Ft=Tm(A,Y,ot,at,j);V.setMaterial(at,Dt);let zt=ot.index,jt=1;if(at.wireframe===!0){if(zt=rt.getWireframeAttribute(ot),zt===void 0)return;jt=2}const Kt=ot.drawRange,Xt=ot.attributes.position;let ae=Kt.start*jt,pe=(Kt.start+Kt.count)*jt;Mt!==null&&(ae=Math.max(ae,Mt.start*jt),pe=Math.min(pe,(Mt.start+Mt.count)*jt)),zt!==null?(ae=Math.max(ae,0),pe=Math.min(pe,zt.count)):Xt!=null&&(ae=Math.max(ae,0),pe=Math.min(pe,Xt.count));const Oe=pe-ae;if(Oe<0||Oe===1/0)return;Ae.setup(j,at,Ft,ot,zt);let Ue,fe=Pt;if(zt!==null&&(Ue=q.get(zt),fe=oe,fe.setIndex(Ue)),j.isMesh)at.wireframe===!0?(V.setLineWidth(at.wireframeLinewidth*I()),fe.setMode(y.LINES)):fe.setMode(y.TRIANGLES);else if(j.isLine){let $t=at.linewidth;$t===void 0&&($t=1),V.setLineWidth($t*I()),j.isLineSegments?fe.setMode(y.LINES):j.isLineLoop?fe.setMode(y.LINE_LOOP):fe.setMode(y.LINE_STRIP)}else j.isPoints?fe.setMode(y.POINTS):j.isSprite&&fe.setMode(y.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)fe.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(O.get("WEBGL_multi_draw"))fe.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const $t=j._multiDrawStarts,Ke=j._multiDrawCounts,me=j._multiDrawCount,Hn=zt?q.get(zt).bytesPerElement:1,Us=G.get(at).currentProgram.getUniforms();for(let yn=0;yn<me;yn++)Us.setValue(y,"_gl_DrawID",yn),fe.render($t[yn]/Hn,Ke[yn])}else if(j.isInstancedMesh)fe.renderInstances(ae,Oe,j.count);else if(ot.isInstancedBufferGeometry){const $t=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Ke=Math.min(ot.instanceCount,$t);fe.renderInstances(ae,Oe,Ke)}else fe.render(ae,Oe)};function ye(A,Y,ot){A.transparent===!0&&A.side===On&&A.forceSinglePass===!1?(A.side=fn,A.needsUpdate=!0,Eo(A,Y,ot),A.side=Ki,A.needsUpdate=!0,Eo(A,Y,ot),A.side=On):Eo(A,Y,ot)}this.compile=function(A,Y,ot=null){ot===null&&(ot=A),p=Ot.get(ot),p.init(Y),S.push(p),ot.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),A!==ot&&A.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();const at=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Mt=j.material;if(Mt)if(Array.isArray(Mt))for(let Dt=0;Dt<Mt.length;Dt++){const Ft=Mt[Dt];ye(Ft,ot,j),at.add(Ft)}else ye(Mt,ot,j),at.add(Mt)}),S.pop(),p=null,at},this.compileAsync=function(A,Y,ot=null){const at=this.compile(A,Y,ot);return new Promise(j=>{function Mt(){if(at.forEach(function(Dt){G.get(Dt).currentProgram.isReady()&&at.delete(Dt)}),at.size===0){j(A);return}setTimeout(Mt,10)}O.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let kn=null;function pi(A){kn&&kn(A)}function Ou(){Zi.stop()}function Fu(){Zi.start()}const Zi=new im;Zi.setAnimationLoop(pi),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(A){kn=A,ct.setAnimationLoop(A),A===null?Zi.stop():Zi.start()},ct.addEventListener("sessionstart",Ou),ct.addEventListener("sessionend",Fu),this.render=function(A,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(Y),Y=ct.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,Y,L),p=Ot.get(A,S.length),p.init(Y),S.push(p),At.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),lt.setFromProjectionMatrix(At),ut=this.localClippingEnabled,dt=ht.init(this.clippingPlanes,ut),m=bt.get(A,E.length),m.init(),E.push(m),ct.enabled===!0&&ct.isPresenting===!0){const Mt=x.xr.getDepthSensingMesh();Mt!==null&&tl(Mt,Y,-1/0,x.sortObjects)}tl(A,Y,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(pt,wt),C=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,C&&Wt.addToRenderList(m,A),this.info.render.frame++,dt===!0&&ht.beginShadows();const ot=p.state.shadowsArray;Ct.render(ot,A,Y),dt===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const at=m.opaque,j=m.transmissive;if(p.setupLights(),Y.isArrayCamera){const Mt=Y.cameras;if(j.length>0)for(let Dt=0,Ft=Mt.length;Dt<Ft;Dt++){const zt=Mt[Dt];zu(at,j,A,zt)}C&&Wt.render(A);for(let Dt=0,Ft=Mt.length;Dt<Ft;Dt++){const zt=Mt[Dt];Bu(m,A,zt,zt.viewport)}}else j.length>0&&zu(at,j,A,Y),C&&Wt.render(A),Bu(m,A,Y);L!==null&&(b.updateMultisampleRenderTarget(L),b.updateRenderTargetMipmap(L)),A.isScene===!0&&A.onAfterRender(x,A,Y),Ae.resetDefaultState(),w=-1,M=null,S.pop(),S.length>0?(p=S[S.length-1],dt===!0&&ht.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function tl(A,Y,ot,at){if(A.visible===!1)return;if(A.layers.test(Y.layers)){if(A.isGroup)ot=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Y);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||lt.intersectsSprite(A)){at&&Tt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(At);const Dt=it.update(A),Ft=A.material;Ft.visible&&m.push(A,Dt,Ft,ot,Tt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||lt.intersectsObject(A))){const Dt=it.update(A),Ft=A.material;if(at&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Tt.copy(A.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Tt.copy(Dt.boundingSphere.center)),Tt.applyMatrix4(A.matrixWorld).applyMatrix4(At)),Array.isArray(Ft)){const zt=Dt.groups;for(let jt=0,Kt=zt.length;jt<Kt;jt++){const Xt=zt[jt],ae=Ft[Xt.materialIndex];ae&&ae.visible&&m.push(A,Dt,ae,ot,Tt.z,Xt)}}else Ft.visible&&m.push(A,Dt,Ft,ot,Tt.z,null)}}const Mt=A.children;for(let Dt=0,Ft=Mt.length;Dt<Ft;Dt++)tl(Mt[Dt],Y,ot,at)}function Bu(A,Y,ot,at){const j=A.opaque,Mt=A.transmissive,Dt=A.transparent;p.setupLightsView(ot),dt===!0&&ht.setGlobalState(x.clippingPlanes,ot),at&&V.viewport(N.copy(at)),j.length>0&&wo(j,Y,ot),Mt.length>0&&wo(Mt,Y,ot),Dt.length>0&&wo(Dt,Y,ot),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function zu(A,Y,ot,at){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[at.id]===void 0&&(p.state.transmissionRenderTarget[at.id]=new As(1,1,{generateMipmaps:!0,type:O.has("EXT_color_buffer_half_float")||O.has("EXT_color_buffer_float")?Mo:Li,minFilter:vs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const Mt=p.state.transmissionRenderTarget[at.id],Dt=at.viewport||N;Mt.setSize(Dt.z,Dt.w);const Ft=x.getRenderTarget();x.setRenderTarget(Mt),x.getClearColor(st),K=x.getClearAlpha(),K<1&&x.setClearColor(16777215,.5),x.clear(),C&&Wt.render(ot);const zt=x.toneMapping;x.toneMapping=$i;const jt=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),p.setupLightsView(at),dt===!0&&ht.setGlobalState(x.clippingPlanes,at),wo(A,ot,at),b.updateMultisampleRenderTarget(Mt),b.updateRenderTargetMipmap(Mt),O.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Xt=0,ae=Y.length;Xt<ae;Xt++){const pe=Y[Xt],Oe=pe.object,Ue=pe.geometry,fe=pe.material,$t=pe.group;if(fe.side===On&&Oe.layers.test(at.layers)){const Ke=fe.side;fe.side=fn,fe.needsUpdate=!0,ku(Oe,ot,at,Ue,fe,$t),fe.side=Ke,fe.needsUpdate=!0,Kt=!0}}Kt===!0&&(b.updateMultisampleRenderTarget(Mt),b.updateRenderTargetMipmap(Mt))}x.setRenderTarget(Ft),x.setClearColor(st,K),jt!==void 0&&(at.viewport=jt),x.toneMapping=zt}function wo(A,Y,ot){const at=Y.isScene===!0?Y.overrideMaterial:null;for(let j=0,Mt=A.length;j<Mt;j++){const Dt=A[j],Ft=Dt.object,zt=Dt.geometry,jt=at===null?Dt.material:at,Kt=Dt.group;Ft.layers.test(ot.layers)&&ku(Ft,Y,ot,zt,jt,Kt)}}function ku(A,Y,ot,at,j,Mt){A.onBeforeRender(x,Y,ot,at,j,Mt),A.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(x,Y,ot,at,A,Mt),j.transparent===!0&&j.side===On&&j.forceSinglePass===!1?(j.side=fn,j.needsUpdate=!0,x.renderBufferDirect(ot,Y,at,j,A,Mt),j.side=Ki,j.needsUpdate=!0,x.renderBufferDirect(ot,Y,at,j,A,Mt),j.side=On):x.renderBufferDirect(ot,Y,at,j,A,Mt),A.onAfterRender(x,Y,ot,at,j,Mt)}function Eo(A,Y,ot){Y.isScene!==!0&&(Y=D);const at=G.get(A),j=p.state.lights,Mt=p.state.shadowsArray,Dt=j.state.version,Ft=vt.getParameters(A,j.state,Mt,Y,ot),zt=vt.getProgramCacheKey(Ft);let jt=at.programs;at.environment=A.isMeshStandardMaterial?Y.environment:null,at.fog=Y.fog,at.envMap=(A.isMeshStandardMaterial?F:v).get(A.envMap||at.environment),at.envMapRotation=at.environment!==null&&A.envMap===null?Y.environmentRotation:A.envMapRotation,jt===void 0&&(A.addEventListener("dispose",te),jt=new Map,at.programs=jt);let Kt=jt.get(zt);if(Kt!==void 0){if(at.currentProgram===Kt&&at.lightsStateVersion===Dt)return Vu(A,Ft),Kt}else Ft.uniforms=vt.getUniforms(A),A.onBeforeCompile(Ft,x),Kt=vt.acquireProgram(Ft,zt),jt.set(zt,Kt),at.uniforms=Ft.uniforms;const Xt=at.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Xt.clippingPlanes=ht.uniform),Vu(A,Ft),at.needsLights=Cm(A),at.lightsStateVersion=Dt,at.needsLights&&(Xt.ambientLightColor.value=j.state.ambient,Xt.lightProbe.value=j.state.probe,Xt.directionalLights.value=j.state.directional,Xt.directionalLightShadows.value=j.state.directionalShadow,Xt.spotLights.value=j.state.spot,Xt.spotLightShadows.value=j.state.spotShadow,Xt.rectAreaLights.value=j.state.rectArea,Xt.ltc_1.value=j.state.rectAreaLTC1,Xt.ltc_2.value=j.state.rectAreaLTC2,Xt.pointLights.value=j.state.point,Xt.pointLightShadows.value=j.state.pointShadow,Xt.hemisphereLights.value=j.state.hemi,Xt.directionalShadowMap.value=j.state.directionalShadowMap,Xt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Xt.spotShadowMap.value=j.state.spotShadowMap,Xt.spotLightMatrix.value=j.state.spotLightMatrix,Xt.spotLightMap.value=j.state.spotLightMap,Xt.pointShadowMap.value=j.state.pointShadowMap,Xt.pointShadowMatrix.value=j.state.pointShadowMatrix),at.currentProgram=Kt,at.uniformsList=null,Kt}function Hu(A){if(A.uniformsList===null){const Y=A.currentProgram.getUniforms();A.uniformsList=da.seqWithValue(Y.seq,A.uniforms)}return A.uniformsList}function Vu(A,Y){const ot=G.get(A);ot.outputColorSpace=Y.outputColorSpace,ot.batching=Y.batching,ot.batchingColor=Y.batchingColor,ot.instancing=Y.instancing,ot.instancingColor=Y.instancingColor,ot.instancingMorph=Y.instancingMorph,ot.skinning=Y.skinning,ot.morphTargets=Y.morphTargets,ot.morphNormals=Y.morphNormals,ot.morphColors=Y.morphColors,ot.morphTargetsCount=Y.morphTargetsCount,ot.numClippingPlanes=Y.numClippingPlanes,ot.numIntersection=Y.numClipIntersection,ot.vertexAlphas=Y.vertexAlphas,ot.vertexTangents=Y.vertexTangents,ot.toneMapping=Y.toneMapping}function Tm(A,Y,ot,at,j){Y.isScene!==!0&&(Y=D),b.resetTextureUnits();const Mt=Y.fog,Dt=at.isMeshStandardMaterial?Y.environment:null,Ft=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:gr,zt=(at.isMeshStandardMaterial?F:v).get(at.envMap||Dt),jt=at.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Kt=!!ot.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Xt=!!ot.morphAttributes.position,ae=!!ot.morphAttributes.normal,pe=!!ot.morphAttributes.color;let Oe=$i;at.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Oe=x.toneMapping);const Ue=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,fe=Ue!==void 0?Ue.length:0,$t=G.get(at),Ke=p.state.lights;if(dt===!0&&(ut===!0||A!==M)){const rn=A===M&&at.id===w;ht.setState(at,A,rn)}let me=!1;at.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Ke.state.version||$t.outputColorSpace!==Ft||j.isBatchedMesh&&$t.batching===!1||!j.isBatchedMesh&&$t.batching===!0||j.isBatchedMesh&&$t.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&$t.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&$t.instancing===!1||!j.isInstancedMesh&&$t.instancing===!0||j.isSkinnedMesh&&$t.skinning===!1||!j.isSkinnedMesh&&$t.skinning===!0||j.isInstancedMesh&&$t.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&$t.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&$t.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&$t.instancingMorph===!1&&j.morphTexture!==null||$t.envMap!==zt||at.fog===!0&&$t.fog!==Mt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==ht.numPlanes||$t.numIntersection!==ht.numIntersection)||$t.vertexAlphas!==jt||$t.vertexTangents!==Kt||$t.morphTargets!==Xt||$t.morphNormals!==ae||$t.morphColors!==pe||$t.toneMapping!==Oe||$t.morphTargetsCount!==fe)&&(me=!0):(me=!0,$t.__version=at.version);let Hn=$t.currentProgram;me===!0&&(Hn=Eo(at,Y,j));let Us=!1,yn=!1,br=!1;const Pe=Hn.getUniforms(),Ln=$t.uniforms;if(V.useProgram(Hn.program)&&(Us=!0,yn=!0,br=!0),at.id!==w&&(w=at.id,yn=!0),Us||M!==A){V.buffers.depth.getReversed()?(nt.copy(A.projectionMatrix),pv(nt),mv(nt),Pe.setValue(y,"projectionMatrix",nt)):Pe.setValue(y,"projectionMatrix",A.projectionMatrix),Pe.setValue(y,"viewMatrix",A.matrixWorldInverse);const mn=Pe.map.cameraPosition;mn!==void 0&&mn.setValue(y,xt.setFromMatrixPosition(A.matrixWorld)),Q.logarithmicDepthBuffer&&Pe.setValue(y,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Pe.setValue(y,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,yn=!0,br=!0)}if(j.isSkinnedMesh){Pe.setOptional(y,j,"bindMatrix"),Pe.setOptional(y,j,"bindMatrixInverse");const rn=j.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Pe.setValue(y,"boneTexture",rn.boneTexture,b))}j.isBatchedMesh&&(Pe.setOptional(y,j,"batchingTexture"),Pe.setValue(y,"batchingTexture",j._matricesTexture,b),Pe.setOptional(y,j,"batchingIdTexture"),Pe.setValue(y,"batchingIdTexture",j._indirectTexture,b),Pe.setOptional(y,j,"batchingColorTexture"),j._colorsTexture!==null&&Pe.setValue(y,"batchingColorTexture",j._colorsTexture,b));const Dn=ot.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&Ht.update(j,ot,Hn),(yn||$t.receiveShadow!==j.receiveShadow)&&($t.receiveShadow=j.receiveShadow,Pe.setValue(y,"receiveShadow",j.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(Ln.envMap.value=zt,Ln.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&Y.environment!==null&&(Ln.envMapIntensity.value=Y.environmentIntensity),yn&&(Pe.setValue(y,"toneMappingExposure",x.toneMappingExposure),$t.needsLights&&Am(Ln,br),Mt&&at.fog===!0&&_t.refreshFogUniforms(Ln,Mt),_t.refreshMaterialUniforms(Ln,at,$,J,p.state.transmissionRenderTarget[A.id]),da.upload(y,Hu($t),Ln,b)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(da.upload(y,Hu($t),Ln,b),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Pe.setValue(y,"center",j.center),Pe.setValue(y,"modelViewMatrix",j.modelViewMatrix),Pe.setValue(y,"normalMatrix",j.normalMatrix),Pe.setValue(y,"modelMatrix",j.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){const rn=at.uniformsGroups;for(let mn=0,el=rn.length;mn<el;mn++){const Ji=rn[mn];W.update(Ji,Hn),W.bind(Ji,Hn)}}return Hn}function Am(A,Y){A.ambientLightColor.needsUpdate=Y,A.lightProbe.needsUpdate=Y,A.directionalLights.needsUpdate=Y,A.directionalLightShadows.needsUpdate=Y,A.pointLights.needsUpdate=Y,A.pointLightShadows.needsUpdate=Y,A.spotLights.needsUpdate=Y,A.spotLightShadows.needsUpdate=Y,A.rectAreaLights.needsUpdate=Y,A.hemisphereLights.needsUpdate=Y}function Cm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(A,Y,ot){G.get(A.texture).__webglTexture=Y,G.get(A.depthTexture).__webglTexture=ot;const at=G.get(A);at.__hasExternalTextures=!0,at.__autoAllocateDepthBuffer=ot===void 0,at.__autoAllocateDepthBuffer||O.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),at.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,Y){const ot=G.get(A);ot.__webglFramebuffer=Y,ot.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(A,Y=0,ot=0){L=A,P=Y,T=ot;let at=!0,j=null,Mt=!1,Dt=!1;if(A){const zt=G.get(A);if(zt.__useDefaultFramebuffer!==void 0)V.bindFramebuffer(y.FRAMEBUFFER,null),at=!1;else if(zt.__webglFramebuffer===void 0)b.setupRenderTarget(A);else if(zt.__hasExternalTextures)b.rebindTextures(A,G.get(A.texture).__webglTexture,G.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Xt=A.depthTexture;if(zt.__boundDepthTexture!==Xt){if(Xt!==null&&G.has(Xt)&&(A.width!==Xt.image.width||A.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(A)}}const jt=A.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Dt=!0);const Kt=G.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Kt[Y])?j=Kt[Y][ot]:j=Kt[Y],Mt=!0):A.samples>0&&b.useMultisampledRTT(A)===!1?j=G.get(A).__webglMultisampledFramebuffer:Array.isArray(Kt)?j=Kt[ot]:j=Kt,N.copy(A.viewport),z.copy(A.scissor),X=A.scissorTest}else N.copy(Et).multiplyScalar($).floor(),z.copy(ft).multiplyScalar($).floor(),X=qt;if(V.bindFramebuffer(y.FRAMEBUFFER,j)&&at&&V.drawBuffers(A,j),V.viewport(N),V.scissor(z),V.setScissorTest(X),Mt){const zt=G.get(A.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+Y,zt.__webglTexture,ot)}else if(Dt){const zt=G.get(A.texture),jt=Y||0;y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,zt.__webglTexture,ot||0,jt)}w=-1},this.readRenderTargetPixels=function(A,Y,ot,at,j,Mt,Dt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=G.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ft=Ft[Dt]),Ft){V.bindFramebuffer(y.FRAMEBUFFER,Ft);try{const zt=A.texture,jt=zt.format,Kt=zt.type;if(!Q.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=A.width-at&&ot>=0&&ot<=A.height-j&&y.readPixels(Y,ot,at,j,Zt.convert(jt),Zt.convert(Kt),Mt)}finally{const zt=L!==null?G.get(L).__webglFramebuffer:null;V.bindFramebuffer(y.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(A,Y,ot,at,j,Mt,Dt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=G.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ft=Ft[Dt]),Ft){const zt=A.texture,jt=zt.format,Kt=zt.type;if(!Q.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=A.width-at&&ot>=0&&ot<=A.height-j){V.bindFramebuffer(y.FRAMEBUFFER,Ft);const Xt=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,Xt),y.bufferData(y.PIXEL_PACK_BUFFER,Mt.byteLength,y.STREAM_READ),y.readPixels(Y,ot,at,j,Zt.convert(jt),Zt.convert(Kt),0);const ae=L!==null?G.get(L).__webglFramebuffer:null;V.bindFramebuffer(y.FRAMEBUFFER,ae);const pe=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await dv(y,pe,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,Xt),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,Mt),y.deleteBuffer(Xt),y.deleteSync(pe),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,Y=null,ot=0){A.isTexture!==!0&&(tr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,A=arguments[1]);const at=Math.pow(2,-ot),j=Math.floor(A.image.width*at),Mt=Math.floor(A.image.height*at),Dt=Y!==null?Y.x:0,Ft=Y!==null?Y.y:0;b.setTexture2D(A,0),y.copyTexSubImage2D(y.TEXTURE_2D,ot,0,0,Dt,Ft,j,Mt),V.unbindTexture()};const Rm=y.createFramebuffer(),Pm=y.createFramebuffer();this.copyTextureToTexture=function(A,Y,ot=null,at=null,j=0,Mt=null){A.isTexture!==!0&&(tr("WebGLRenderer: copyTextureToTexture function signature has changed."),at=arguments[0]||null,A=arguments[1],Y=arguments[2],Mt=arguments[3]||0,ot=null),Mt===null&&(j!==0?(tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=j,j=0):Mt=0);let Dt,Ft,zt,jt,Kt,Xt,ae,pe,Oe;const Ue=A.isCompressedTexture?A.mipmaps[Mt]:A.image;if(ot!==null)Dt=ot.max.x-ot.min.x,Ft=ot.max.y-ot.min.y,zt=ot.isBox3?ot.max.z-ot.min.z:1,jt=ot.min.x,Kt=ot.min.y,Xt=ot.isBox3?ot.min.z:0;else{const Dn=Math.pow(2,-j);Dt=Math.floor(Ue.width*Dn),Ft=Math.floor(Ue.height*Dn),A.isDataArrayTexture?zt=Ue.depth:A.isData3DTexture?zt=Math.floor(Ue.depth*Dn):zt=1,jt=0,Kt=0,Xt=0}at!==null?(ae=at.x,pe=at.y,Oe=at.z):(ae=0,pe=0,Oe=0);const fe=Zt.convert(Y.format),$t=Zt.convert(Y.type);let Ke;Y.isData3DTexture?(b.setTexture3D(Y,0),Ke=y.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(b.setTexture2DArray(Y,0),Ke=y.TEXTURE_2D_ARRAY):(b.setTexture2D(Y,0),Ke=y.TEXTURE_2D),y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,Y.flipY),y.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),y.pixelStorei(y.UNPACK_ALIGNMENT,Y.unpackAlignment);const me=y.getParameter(y.UNPACK_ROW_LENGTH),Hn=y.getParameter(y.UNPACK_IMAGE_HEIGHT),Us=y.getParameter(y.UNPACK_SKIP_PIXELS),yn=y.getParameter(y.UNPACK_SKIP_ROWS),br=y.getParameter(y.UNPACK_SKIP_IMAGES);y.pixelStorei(y.UNPACK_ROW_LENGTH,Ue.width),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,Ue.height),y.pixelStorei(y.UNPACK_SKIP_PIXELS,jt),y.pixelStorei(y.UNPACK_SKIP_ROWS,Kt),y.pixelStorei(y.UNPACK_SKIP_IMAGES,Xt);const Pe=A.isDataArrayTexture||A.isData3DTexture,Ln=Y.isDataArrayTexture||Y.isData3DTexture;if(A.isDepthTexture){const Dn=G.get(A),rn=G.get(Y),mn=G.get(Dn.__renderTarget),el=G.get(rn.__renderTarget);V.bindFramebuffer(y.READ_FRAMEBUFFER,mn.__webglFramebuffer),V.bindFramebuffer(y.DRAW_FRAMEBUFFER,el.__webglFramebuffer);for(let Ji=0;Ji<zt;Ji++)Pe&&(y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,G.get(A).__webglTexture,j,Xt+Ji),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,G.get(Y).__webglTexture,Mt,Oe+Ji)),y.blitFramebuffer(jt,Kt,Dt,Ft,ae,pe,Dt,Ft,y.DEPTH_BUFFER_BIT,y.NEAREST);V.bindFramebuffer(y.READ_FRAMEBUFFER,null),V.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||G.has(A)){const Dn=G.get(A),rn=G.get(Y);V.bindFramebuffer(y.READ_FRAMEBUFFER,Rm),V.bindFramebuffer(y.DRAW_FRAMEBUFFER,Pm);for(let mn=0;mn<zt;mn++)Pe?y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Dn.__webglTexture,j,Xt+mn):y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Dn.__webglTexture,j),Ln?y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,rn.__webglTexture,Mt,Oe+mn):y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,rn.__webglTexture,Mt),j!==0?y.blitFramebuffer(jt,Kt,Dt,Ft,ae,pe,Dt,Ft,y.COLOR_BUFFER_BIT,y.NEAREST):Ln?y.copyTexSubImage3D(Ke,Mt,ae,pe,Oe+mn,jt,Kt,Dt,Ft):y.copyTexSubImage2D(Ke,Mt,ae,pe,jt,Kt,Dt,Ft);V.bindFramebuffer(y.READ_FRAMEBUFFER,null),V.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else Ln?A.isDataTexture||A.isData3DTexture?y.texSubImage3D(Ke,Mt,ae,pe,Oe,Dt,Ft,zt,fe,$t,Ue.data):Y.isCompressedArrayTexture?y.compressedTexSubImage3D(Ke,Mt,ae,pe,Oe,Dt,Ft,zt,fe,Ue.data):y.texSubImage3D(Ke,Mt,ae,pe,Oe,Dt,Ft,zt,fe,$t,Ue):A.isDataTexture?y.texSubImage2D(y.TEXTURE_2D,Mt,ae,pe,Dt,Ft,fe,$t,Ue.data):A.isCompressedTexture?y.compressedTexSubImage2D(y.TEXTURE_2D,Mt,ae,pe,Ue.width,Ue.height,fe,Ue.data):y.texSubImage2D(y.TEXTURE_2D,Mt,ae,pe,Dt,Ft,fe,$t,Ue);y.pixelStorei(y.UNPACK_ROW_LENGTH,me),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,Hn),y.pixelStorei(y.UNPACK_SKIP_PIXELS,Us),y.pixelStorei(y.UNPACK_SKIP_ROWS,yn),y.pixelStorei(y.UNPACK_SKIP_IMAGES,br),Mt===0&&Y.generateMipmaps&&y.generateMipmap(Ke),V.unbindTexture()},this.copyTextureToTexture3D=function(A,Y,ot=null,at=null,j=0){return A.isTexture!==!0&&(tr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,at=arguments[1]||null,A=arguments[2],Y=arguments[3],j=arguments[4]||0),tr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,Y,ot,at,j)},this.initRenderTarget=function(A){G.get(A).__webglFramebuffer===void 0&&b.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?b.setTextureCube(A,0):A.isData3DTexture?b.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?b.setTexture2DArray(A,0):b.setTexture2D(A,0),V.unbindTexture()},this.resetState=function(){P=0,T=0,L=null,V.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}class h1{constructor(t=new Date(2026,11,18,17,24)){this.date=new Date(t),this.speed=60,this.paused=!1}update(t){if(this.paused)return 0;const e=t*this.speed;return this.date=new Date(this.date.getTime()+e*1e3),e/3600}get hour(){const t=this.date;return t.getHours()+t.getMinutes()/60+t.getSeconds()/3600}get clock(){const t=this.date,e=i=>String(i).padStart(2,"0");return`${e(t.getHours())}:${e(t.getMinutes())}`}get dayStr(){const t=this.date,e=i=>String(i).padStart(2,"0");return`${t.getFullYear()}-${e(t.getMonth()+1)}-${e(t.getDate())}`}get dayKey(){const t=this.date;return`${t.getFullYear()}-${t.getMonth()}-${t.getDate()}`}get dayFraction(){return this.hour/24}}const cm=["播种","发芽","幼苗","成长","开花","结果","成熟"],Ze={tomato:{name:"番茄",icon:"🍅",color:"#e8684b",cycleDays:7,stages:["播种","发芽","幼苗","成长","开花","结果","成熟"],yieldKg:[9,16]},cucumber:{name:"黄瓜",icon:"🥒",color:"#4be3b4",cycleDays:5,stages:["播种","发芽","幼苗","成长","开花","结果","成熟"],yieldKg:[8,14]},lettuce:{name:"生菜",icon:"🥬",color:"#9cd65c",cycleDays:3.5,stages:["播种","发芽","幼苗","成长","结球","成熟"],yieldKg:[5,10]}},ia=Object.keys(Ze),xs={7:[0,.06,.2,.42,.6,.78,.999],6:[0,.07,.22,.45,.68,.999]},f1=(n,t,e)=>Math.max(t,Math.min(e,n));class um{constructor(t=7,e=0,i=null){this.type=i,this.cycleDays=i?Ze[i].cycleDays:t,this.g=e,this.ripe=!1}set(t,e=0){this.type=t,this.cycleDays=Ze[t].cycleDays,this.reset(e)}addHour(t,e){if(this.g>=1){this.ripe=!0;return}this.g=Math.min(1,this.g+t/(24*this.cycleDays)*e),this.g>=1&&(this.ripe=!0)}get stages(){return this.type?Ze[this.type].stages:cm}get stage(){const t=xs[this.stages.length]||xs[7],e=this.g;let i=0;for(let s=t.length-1;s>=0;s--)if(e>=t[s]){i=s;break}return i}get stageName(){return this.stages[this.stage]}get stageProgress(){const t=xs[this.stages.length]||xs[7],e=this.stage,i=t[e],s=e+1<t.length?t[e+1]:1;return f1((this.g-i)/(s-i),0,1)}get ageDays(){return this.g*this.cycleDays}get daysLeft(){return Math.max(0,(1-this.g)*this.cycleDays)}reset(t=0){this.g=t,this.ripe=!1}}const hm=[1,60,600,3600],fm={1:"1x",60:"60x",600:"600x",3600:"3600x"},Me={shade:{openHour:6.5,closeHour:18.5,luxOverride:55e3},light:{onLux:1e4,offLux:16e3,from:5,to:23},water:{soilLow:45,soilHigh:72,schedule:[6,18]},fan:{onTemp:30,offTemp:27},weed:{alertCount:6,perPlotMax:5},garden:{soilLow:45,soilHigh:68,schedule:[6,18]},bug:{from:18.5,to:5.5}},je=(n,t,e)=>Math.max(t,Math.min(e,n)),cs=(n,t,e)=>n+(t-n)*e,En=(n,t)=>n+Math.random()*(t-n);class d1{constructor(t,e,i,s,r){this.i=t,this.x=e,this.z=i,this.type=r,this.crop=new um(0,s,r)}}class p1{constructor(t,e,i,s){this.id=t,this.x=e,this.z=i,this.claimed=s,this.crop=new um(10,En(.05,.9)),this.weeds=0}}const zf=[{key:"station",name:"气象站",x:4,z:20},{key:"fert",name:"水肥一体机",x:-10,z:10},{key:"panel",name:"温室控制箱",x:-12,z:7.5}],kf=[{x:-2,z:33},{x:4,z:20},{x:-25,z:9.5},{x:-10,z:11},{x:22,z:21},{x:8,z:30}],Ne={time:new h1,speedOptions:hm,weather:"sunny",weatherTimer:14,simHoursTotal:0,lastDayKey:"",lastHourBucket:0,weedAcc:0,inspectIdx:0,nextInspectAt:4,warnedWeeds:!1,env:{temp:24,humidity:66,lux:8e3,co2:420,soil:58},gh:{temp:26,humidity:72,shadeDeploy:0,shadeMode:"open",lightsOn:!1,fansOn:!1,irrigating:!1,rows:[]},garden:{sprinklersOn:!1,bugsOn:!0,plots:[]},soilSensor:{temp:22.6,moisture:58,ec:1.8,ph:6.4,battery:96},manual:{shade:null,lights:null,fans:null,spray:null,gardenSpray:null,bugs:null},worker:{x:-12,z:10,state:"idle",targetX:0,targetZ:0,task:null,workT:0,arrived:!1,patrolIdx:0},forceWeed:!1,stats:{todayYield:2008,totalYield:42680,onlineRate:98,alerts:2,power:3428,water:156},series:{power24:[],water24:[],yield7:[1780,1920,1856,2010,1988,2104,2008]},events:[],init(){const n=[.12,.34,.55,.72,.93,.02];for(let t=0;t<6;t++)this.gh.rows.push(new d1(t+1,-37+t*4.6,0,n[t],ia[t%3]));for(let t=0;t<4;t++)for(let e=0;e<4;e++){const i=t*4+e+1;this.garden.plots.push(new p1(i,14+e*5,12+t*4.6,i<=12))}for(let t=0;t<24;t++)this.series.power24.push(Math.round(120+90*Math.sin((t-6)/24*Math.PI*2)+En(-12,12))),this.series.water24.push(Math.round(5+4*Math.max(0,Math.sin((t-8)/24*Math.PI*2))+En(-1,1)));this.lastDayKey=this.time.dayKey,this.pushEvent("数字孪生系统已连接，195 台设备在线","ok"),this.pushEvent("温室土壤传感器 S-01 上线：回传土温 / 含水 / EC / pH","ok"),this.pushEvent("自动化策略已加载：遮阳 / 补光 / 浇水 / 通风 / 除草","info")},pushEvent(n,t="info"){this.events.unshift({t:`${this.time.clock} ${this.time.dayStr.slice(5)}`,text:n,level:t}),this.events.length>80&&this.events.pop(),t==="warn"&&this.stats.alerts++},ackAlerts(){this.stats.alerts=0},setSpeed(n){this.time.speed=n,this.pushEvent(`时间倍率切换为 ${fm[n]}（1 秒 ≈ ${n===1?"1 秒":n>=3600?"1 小时":n>=600?"10 分钟":"1 分钟"}）`,"info")},togglePause(){this.time.paused=!this.time.paused,this.pushEvent(this.time.paused?"时间已暂停":"时间继续流动","info")},setManual(n,t){this.manual[n]=t},setCropProgress(n,t){const e=this.gh.rows.find(r=>r.i===Number(n));if(!e)return!1;const i=je(Number(t)||0,0,1);e.crop.reset(i),i>=1&&e.crop.addHour(0,1);const s=Ze[e.type].name;return this.pushEvent(e.crop.ripe?`手动干预：第 ${n} 行${s}已一键成熟，等待采收`:`手动干预：第 ${n} 行${s}生长进度设为 ${Math.round(i*100)}%`,"info"),!0},ripenAllCrops(){for(const n of this.gh.rows)n.crop.reset(1),n.crop.addHour(0,1);return this.pushEvent(`手动干预：${this.gh.rows.length} 行温室作物全部成熟`,"info"),this.gh.rows.length},setPlayerMode(n){const t=this.worker;if(n){if(t.state==="free")return;this._preFree={state:t.state},t.state="free",this.pushEvent("巡园模式：园丁自由行动，自动任务已排队","info")}else{if(t.state!=="free")return;const e=this._preFree&&this._preFree.state;t.state=e==="work"&&t.task?"work":e==="walk"&&t.task||t.task?"walk":"idle",this._preFree=null,this.pushEvent("已退出巡园模式，园丁恢复自动作业","info")}},dispatchWeeding(){const n=this.garden.plots.filter(t=>t.weeds>0).sort((t,e)=>e.weeds-t.weeds)[0];if(!n){this.pushEvent("菜园除草检查：未发现需处理的杂草","ok");return}if(this.worker.task&&this.worker.task.type==="weeding"){this.pushEvent("园丁正在除草，请稍候","info");return}if(this.worker.state==="work"){this.forceWeed=!0,this.pushEvent("园丁正在完成当前任务，除草已排队","info");return}this.worker.task={type:"weeding",label:`清理 ${n.id} 号地块杂草`,plot:n.id,x:n.x,z:n.z+2.2,work:.3},this.worker.targetX=n.x,this.worker.targetZ=n.z+2.2,this.worker.state="walk",this.worker.arrived=!1,this.pushEvent("手动派遣：园丁前往菜园除草","info")},onArrive(){this.worker.arrived=!0},update(n){const t=this.time.update(n);t<=0||(this.simHoursTotal+=t,this.time.dayKey!==this.lastDayKey&&this._rollover(),this._weather(t),this._environment(t),this._automation(t),this._crops(t),this._worker(t),this._meters(t))},_rollover(){this.lastDayKey=this.time.dayKey,this.series.yield7.push(Math.round(this.stats.todayYield||En(1900,2100))),this.series.yield7.length>7&&this.series.yield7.shift(),this.pushEvent(`新的一天开始，昨日产量 ${Math.round(this.stats.todayYield)}kg，水电数据已归档`,"info"),this.stats.todayYield=0,this.stats.power=0,this.stats.water=0},_weather(n){if(this.weatherTimer-=n,this.weatherTimer>0)return;const t=this.weather==="sunny"?Math.random()<.65?"cloudy":"rain":this.weather==="cloudy"?Math.random()<.5?"sunny":"rain":"sunny";this.weather=t,this.weatherTimer=t==="sunny"?En(16,40):t==="cloudy"?En(8,18):En(3,8);const e={sunny:"晴",cloudy:"多云",rain:"降雨"}[t];this.pushEvent(`天气转为「${e}」`,t==="rain"?"warn":"info")},_environment(n){const t=this.time.hour,e=Math.sin((t-6)/12*Math.PI),i={sunny:1,cloudy:.45,rain:.16}[this.weather],s=this.env,r=19+9*je(e,-.5,1)*(this.weather==="rain"?.5:1)+En(-.4,.4),o=Math.max(0,e)**1.2*68e3*i,a=je(78-(r-20)*1.5+(this.weather==="rain"?18:this.weather==="cloudy"?8:0),35,96);s.temp=cs(s.temp,r,je(n*.6,0,1)),s.lux=cs(s.lux,o,je(n*2.5,0,1)),s.humidity=cs(s.humidity,a,je(n*.5,0,1)),s.co2=cs(s.co2,420-(this.gh.lightsOn?30:0)+En(-8,8),je(n,0,1));let l=-(.5+s.lux/68e3*1.1+Math.max(0,s.temp-24)*.08);this.weather==="rain"&&(l+=7),this.gh.irrigating&&(l+=11),this.garden.sprinklersOn&&(l+=6),s.soil=je(s.soil+l*n,12,95);const u=this.gh;u.temp=s.temp+(e>0?6*je(e,0,1)*(1-u.shadeDeploy*.45):2)-(u.fansOn?2.6:0)+(u.lightsOn?1.2:0),u.humidity=je(s.humidity+8-(u.fansOn?5:0)+(u.irrigating?10:0),30,98);const c=this.soilSensor;c.temp=cs(c.temp,u.temp-2.8+En(-.15,.15),je(n*.22,0,1)),c.moisture=je(s.soil+En(-1.5,1.5),10,98),c.ec=cs(c.ec,je(1.4+(70-s.soil)*.03,.8,3),je(n*.4,0,1)),c.ph=6.4+Math.sin(this.simHoursTotal/6)*.15,c.battery=Math.max(5,c.battery-n*.006)},_automation(n){const t=this.gh,e=this.env,i=this.time.hour,s=this.manual;let r;if(s.shade!==null?r=s.shade?"closed":"open":e.lux>Me.shade.luxOverride?r="sun-shade":i>=Me.shade.openHour&&i<Me.shade.closeHour?r="open":r="closed",r!==t.shadeMode){const m={open:`${this.time.clock} 遮阳板自动打开（采光）`,closed:`${this.time.clock} 遮阳板自动关闭（保温）`,"sun-shade":`光照 ${Math.round(e.lux)} lux 超过 ${Me.shade.luxOverride}，遮阳板展开遮阳`};this.pushEvent(m[r],r==="sun-shade"?"warn":"info"),t.shadeMode=r}const o=s.shade!==null?s.shade:r==="open"?0:r==="sun-shade"?.7:1;t.shadeDeploy=cs(t.shadeDeploy,o?1:0,je(n*2.2,0,1));let a;if(s.lights!==null)a=s.lights;else{const m=i>=Me.light.from&&i<Me.light.to;a=t.lightsOn?m&&e.lux<Me.light.offLux:m&&e.lux<Me.light.onLux}if(a!==t.lightsOn){t.lightsOn=a;const m=i>=Me.light.from&&i<Me.light.to;this.pushEvent(a?`光照降至 ${Math.round(e.lux)} lux（<${Me.light.onLux}），补光灯自动开启`:m?`光照恢复 ${Math.round(e.lux)} lux，补光灯自动关闭`:`已过光周期（${Me.light.from}:00–${Me.light.to}:00），补光灯自动关闭`,a?"warn":"info")}let l;s.fans!==null?l=s.fans:l=t.fansOn?t.temp>Me.fan.offTemp:t.temp>Me.fan.onTemp,l!==t.fansOn&&(t.fansOn=l,this.pushEvent(l?`棚内温度 ${t.temp.toFixed(1)}℃ 超过 ${Me.fan.onTemp}℃，风机启动通风`:`棚内温度回落至 ${t.temp.toFixed(1)}℃，风机停止`,l?"warn":"info"));let u;s.spray!==null?u=s.spray:u=t.irrigating?e.soil<Me.water.soilHigh:e.soil<Me.water.soilLow,u!==t.irrigating&&(t.irrigating=u,this.pushEvent(u?`土壤湿度 ${e.soil.toFixed(0)}% 低于阈值 ${Me.water.soilLow}%，自动浇水启动`:`土壤湿度回升至 ${e.soil.toFixed(0)}%，浇水停止`,u?"warn":"info"));const c=Math.floor(i),h=this.garden,f=Me.garden.schedule.includes(c)&&i-c<.5;let d;s.gardenSpray!==null?d=s.gardenSpray:d=f||(h.sprinklersOn?e.soil<Me.garden.soilHigh:e.soil<Me.garden.soilLow),d!==h.sprinklersOn&&(h.sprinklersOn=d,this.pushEvent(d?f?`${c}:00 定时灌溉启动（共享菜园喷灌）`:`土壤湿度 ${e.soil.toFixed(0)}% 低于阈值 ${Me.garden.soilLow}%，菜园喷灌启动`:`菜园喷灌停止，土壤湿度回升至 ${e.soil.toFixed(0)}%`,"info"));let g;for(s.bugs!==null?g=s.bugs:g=i>=Me.bug.from||i<Me.bug.to,g!==this.garden.bugsOn&&(this.garden.bugsOn=g,this.pushEvent(g?"入夜：菜园灭虫灯自动开启（物理灭虫）":"白天：菜园灭虫灯自动关闭","info")),this.weedAcc+=n*.55;this.weedAcc>=1;){this.weedAcc-=1;const m=this.garden.plots[Math.floor(Math.random()*this.garden.plots.length)];m.weeds<Me.weed.perPlotMax&&m.weeds++}const _=this.garden.plots.reduce((m,p)=>m+p.weeds,0);_>=Me.weed.alertCount&&!this.warnedWeeds&&(this.warnedWeeds=!0,this.pushEvent(`菜园杂草累计 ${_} 株，达到处理阈值，已派遣园丁除草`,"warn")),_<Me.weed.alertCount&&(this.warnedWeeds=!1)},_crops(n){const t=this.env,e=this.gh,i=je(t.lux/6e4,0,1),s=e.lightsOn?Math.max(i,.55):i,r=t.soil>=40?1:.35,o=e.temp>14&&e.temp<36?1:.5,a=je(s*.45+r*.35+o*.2,.05,1);for(const u of e.rows)u.crop.addHour(n,a);const l=je(i*.5+r*.3+(t.temp>10?.2:.05),.05,1);for(const u of this.garden.plots)u.claimed&&u.crop.addHour(n,l*(1-u.weeds*.08))},_worker(n){const t=this.worker;if(t.state==="free")return;if(t.state==="work"){t.workT-=n,t.workT<=0&&this._finishTask();return}if(t.state==="walk"){t.arrived&&(t.arrived=!1,t.state="work",t.workT=t.task.work);return}const e=this.gh.rows.find(r=>r.crop.ripe),i=this.garden.plots.filter(r=>r.weeds>0).sort((r,o)=>o.weeds-r.weeds)[0];let s=null;if(this.forceWeed)this.forceWeed=!1,i&&(s={type:"weeding",label:`清理 ${i.id} 号地块杂草`,plot:i.id,x:i.x,z:i.z+2.2,work:.3});else if(e)s={type:"harvest",label:`采收第 ${e.i} 行成熟${Ze[e.type].name}`,row:e.i,x:e.x,z:e.z+2.4,work:.35};else if(i&&this.warnedWeeds)s={type:"weeding",label:`清理 ${i.id} 号地块杂草`,plot:i.id,x:i.x,z:i.z+2.2,work:.3};else if(this.simHoursTotal>=this.nextInspectAt){const r=zf[this.inspectIdx%zf.length];this.inspectIdx++,this.nextInspectAt=this.simHoursTotal+En(5,9),s={type:"inspect",label:`巡检${r.name}`,x:r.x,z:r.z+1.6,work:.25}}else{const r=kf[this.worker.patrolIdx%kf.length];s={type:"patrol",label:"园区环线巡逻",x:r.x,z:r.z,work:.06}}s&&(t.task=s,t.targetX=s.x,t.targetZ=s.z,t.state="walk",s.type!=="patrol"&&this.pushEvent(`园丁出发：${s.label}`,"info"))},_finishTask(){const n=this.worker,t=n.task;if(n.state="idle",n.task=null,!!t){if(t.type==="patrol"){n.patrolIdx++;return}if(t.type==="harvest"){const e=this.gh.rows.find(i=>i.i===t.row);if(e){const i=Ze[e.type].name,[s,r]=Ze[e.type].yieldKg,o=Math.round(En(s,r));this.stats.todayYield+=o,this.stats.totalYield+=o,e.type=ia[(ia.indexOf(e.type)+1)%ia.length],e.crop.set(e.type,.01),this.pushEvent(`采收完成：第 ${t.row} 行${i} +${o}kg，换茬改种${Ze[e.type].name}`,"ok")}}else if(t.type==="weeding"){const e=this.garden.plots.find(s=>s.id===t.plot);e&&(e.weeds=Math.max(0,e.weeds-3));const i=this.garden.plots.reduce((s,r)=>s+r.weeds,0);this.pushEvent(`除草完成：${t.plot} 号地块已清理，园区剩余杂草 ${i} 株`,"ok")}else t.type==="inspect"&&(Math.random()<.18?this.pushEvent(`巡检发现${t.label.replace("巡检","")}通信不稳，已生成告警工单`,"warn"):this.pushEvent(`${t.label}巡检完成，设备运行正常`,"ok"))}},_meters(n){const t=this.gh;this.stats.power+=n*(4+(t.lightsOn?18:0)+(t.fansOn?6:0)+(t.irrigating?3:0)+(this.garden.sprinklersOn?5:0)+(this.garden.bugsOn?1:0)),this.stats.water+=n*((t.irrigating?3:0)+(this.garden.sprinklersOn?5:0));const e=Math.floor(this.simHoursTotal);e!==this.lastHourBucket&&(this.lastHourBucket=e,this.series.power24.push(Math.round(this.stats.power/Math.max(1,this.time.hour)*1)),this.series.water24.push(Math.round(this.stats.water)),this.series.power24.length>24&&this.series.power24.shift(),this.series.water24.length>24&&this.series.water24.shift())},getSnapshot(){const n=this.gh,t=this.env,e=this.garden.plots.reduce((s,r)=>s+r.weeds,0),i=this.garden.plots.filter(s=>s.claimed);return{clock:this.time.clock,dayStr:this.time.dayStr,speed:this.time.speed,paused:this.time.paused,weather:this.weather,env:{temp:t.temp,humidity:t.humidity,lux:t.lux,co2:t.co2,soil:t.soil},gh:{temp:n.temp,humidity:n.humidity,shadeDeploy:n.shadeDeploy,shadeMode:n.shadeMode,lightsOn:n.lightsOn,fansOn:n.fansOn,irrigating:n.irrigating,rows:n.rows.map(s=>({i:s.i,type:s.type,name:Ze[s.type].name,icon:Ze[s.type].icon,color:Ze[s.type].color,stage:s.crop.stageName,stageIdx:s.crop.stage,stageProgress:s.crop.stageProgress,g:s.crop.g,ripe:s.crop.ripe,cycleDays:s.crop.cycleDays,ageDays:s.crop.ageDays,daysLeft:s.crop.daysLeft}))},garden:{sprinklersOn:this.garden.sprinklersOn,bugsOn:this.garden.bugsOn,weeds:e,claimed:i.length,total:this.garden.plots.length,ripeCount:i.filter(s=>s.crop.ripe).length},soilSensor:{...this.soilSensor},devices:{sensors:{run:117+(n.lightsOn?1:0),idle:1,warn:n.irrigating?2:1,off:2},controls:{run:70+(n.fansOn?2:0),idle:2,warn:1,off:1}},stats:{...this.stats,todayYield:Math.round(this.stats.todayYield)},series:{power24:[...this.series.power24],water24:[...this.series.water24],yield7:[...this.series.yield7]},events:this.events.slice(0,40),worker:{state:this.worker.state,task:this.worker.task?this.worker.task.label:null},manual:{...this.manual},rules:Me,stages:cm}}};Ne.init();const tt=za({snap:Ne.getSnapshot(),view:"overview",tour:!1,video:!1,surCam:"01",patrol:!1,nearId:null,modal:null,speeds:hm,speedLabels:fm});let pn=null;function m1(n){pn=n}function dm(n){tt.patrol&&Ia(),tt.view=n,pn&&pn.setView(n)}function Da(){tt.patrol&&Ia(),tt.tour=!tt.tour,pn&&pn.setTour(tt.tour)}function Ia(){tt.patrol=!tt.patrol,pn&&pn.setPatrolMode(tt.patrol),tt.patrol||(tt.nearId=null,tt.modal=null)}function g1(n){tt.nearId=n,n||(tt.modal=null)}function pm(n){tt.modal=n}function ms(){tt.modal=null}function Hf(){tt.video=!tt.video}function _1(n){tt.surCam=n,pn&&pn.setSurCam(n)}function v1(n){pn&&pn.setSurveillance(n,tt.surCam)}function x1(){pn&&pn.stopSurveillance()}function Vf(){pn&&pn.setView(tt.view)}function mm(n){Ne.setSpeed(n)}function vr(){Ne.togglePause()}function sr(){Ne.ackAlerts()}function Gf(){Ne.dispatchWeeding()}function Wf(n,t){Ne.setCropProgress(n,t)}function y1(){Ne.ripenAllCrops()}function gm(n,t){const e=Ne.manual[n];e===null?Ne.setManual(n,!t):e===!0?Ne.setManual(n,!1):Ne.setManual(n,null)}let _m=null;function M1(){_m=setInterval(()=>{tt.snap=Ne.getSnapshot()},200)}function S1(){clearInterval(_m)}const Xf={type:"change"},Uu={type:"start"},vm={type:"end"},sa=new bu,$f=new Vi,w1=Math.cos(70*So.DEG2RAD),Ve=new B,gn=2*Math.PI,we={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},jl=1e-6;class E1 extends Cx{constructor(t,e=null){super(t,e),this.state=we.NONE,this.enabled=!0,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:or.ROTATE,MIDDLE:or.DOLLY,RIGHT:or.PAN},this.touches={ONE:er.ROTATE,TWO:er.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new Cs,this._lastTargetPosition=new B,this._quat=new Cs().setFromUnitVectors(t.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new df,this._sphericalDelta=new df,this._scale=1,this._panOffset=new B,this._rotateStart=new St,this._rotateEnd=new St,this._rotateDelta=new St,this._panStart=new St,this._panEnd=new St,this._panDelta=new St,this._dollyStart=new St,this._dollyEnd=new St,this._dollyDelta=new St,this._dollyDirection=new B,this._mouse=new St,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=T1.bind(this),this._onPointerDown=b1.bind(this),this._onPointerUp=A1.bind(this),this._onContextMenu=U1.bind(this),this._onMouseWheel=P1.bind(this),this._onKeyDown=L1.bind(this),this._onTouchStart=D1.bind(this),this._onTouchMove=I1.bind(this),this._onMouseDown=C1.bind(this),this._onMouseMove=R1.bind(this),this._interceptControlDown=N1.bind(this),this._interceptControlUp=O1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xf),this.update(),this.state=we.NONE}update(t=null){const e=this.object.position;Ve.copy(e).sub(this.target),Ve.applyQuaternion(this._quat),this._spherical.setFromVector3(Ve),this.autoRotate&&this.state===we.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=gn:i>Math.PI&&(i-=gn),s<-Math.PI?s+=gn:s>Math.PI&&(s-=gn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ve.setFromSpherical(this._spherical),Ve.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ve),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Ve.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new B(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const u=new B(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(a),this.object.updateMatrixWorld(),o=Ve.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(sa.origin.copy(this.object.position),sa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(sa.direction))<w1?this.object.lookAt(this.target):($f.setFromNormalAndCoplanarPoint(this.object.up,this.target),sa.intersectPlane($f,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>jl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>jl||this._lastTargetPosition.distanceToSquared(this.target)>jl?(this.dispatchEvent(Xf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?gn/60*this.autoRotateSpeed*t:gn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ve.setFromMatrixColumn(e,0),Ve.multiplyScalar(-t),this._panOffset.add(Ve)}_panUp(t,e){this.screenSpacePanning===!0?Ve.setFromMatrixColumn(e,1):(Ve.setFromMatrixColumn(e,0),Ve.crossVectors(this.object.up,Ve)),Ve.multiplyScalar(t),this._panOffset.add(Ve)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ve.copy(s).sub(this.target);let r=Ve.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(gn*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-gn*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(gn*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-gn*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new St,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function b1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function T1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function A1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(vm),this.state=we.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function C1(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case or.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=we.DOLLY;break;case or.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=we.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=we.ROTATE}break;case or.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=we.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=we.PAN}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(Uu)}function R1(n){switch(this.state){case we.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case we.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case we.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function P1(n){this.enabled===!1||this.enableZoom===!1||this.state!==we.NONE||(n.preventDefault(),this.dispatchEvent(Uu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(vm))}function L1(n){this.enabled!==!1&&this._handleKeyDown(n)}function D1(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case er.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=we.TOUCH_ROTATE;break;case er.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=we.TOUCH_PAN;break;default:this.state=we.NONE}break;case 2:switch(this.touches.TWO){case er.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=we.TOUCH_DOLLY_PAN;break;case er.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=we.TOUCH_DOLLY_ROTATE;break;default:this.state=we.NONE}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(Uu)}function I1(n){switch(this._trackPointer(n),this.state){case we.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case we.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case we.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case we.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=we.NONE}}function U1(n){this.enabled!==!1&&n.preventDefault()}function N1(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function O1(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class pa extends ze{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new St(.5,.5),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this}}const Zs=new B,Yf=new _e,qf=new _e,jf=new B,Kf=new B;class F1{constructor(t={}){const e=this;let i,s,r,o;const a={objects:new WeakMap},l=t.element!==void 0?t.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.getSize=function(){return{width:i,height:s}},this.render=function(g,_){g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),Yf.copy(_.matrixWorldInverse),qf.multiplyMatrices(_.projectionMatrix,Yf),c(g,g,_),d(g)},this.setSize=function(g,_){i=g,s=_,r=i/2,o=s/2,l.style.width=g+"px",l.style.height=_+"px"};function u(g){g.isCSS2DObject&&(g.element.style.display="none");for(let _=0,m=g.children.length;_<m;_++)u(g.children[_])}function c(g,_,m){if(g.visible===!1){u(g);return}if(g.isCSS2DObject){Zs.setFromMatrixPosition(g.matrixWorld),Zs.applyMatrix4(qf);const p=Zs.z>=-1&&Zs.z<=1&&g.layers.test(m.layers)===!0,E=g.element;E.style.display=p===!0?"":"none",p===!0&&(g.onBeforeRender(e,_,m),E.style.transform="translate("+-100*g.center.x+"%,"+-100*g.center.y+"%)translate("+(Zs.x*r+r)+"px,"+(-Zs.y*o+o)+"px)",E.parentNode!==l&&l.appendChild(E),g.onAfterRender(e,_,m));const S={distanceToCameraSquared:h(m,g)};a.objects.set(g,S)}for(let p=0,E=g.children.length;p<E;p++)c(g.children[p],_,m)}function h(g,_){return jf.setFromMatrixPosition(g.matrixWorld),Kf.setFromMatrixPosition(_.matrixWorld),jf.distanceToSquared(Kf)}function f(g){const _=[];return g.traverseVisible(function(m){m.isCSS2DObject&&_.push(m)}),_}function d(g){const _=f(g).sort(function(p,E){if(p.renderOrder!==E.renderOrder)return E.renderOrder-p.renderOrder;const S=a.objects.get(p).distanceToCameraSquared,x=a.objects.get(E).distanceToCameraSquared;return S-x}),m=_.length;for(let p=0,E=_.length;p<E;p++)_[p].element.style.zIndex=m-p}}}class B1{constructor(t){this.container=t,this.scene=new Bv,this.camera=new _n(55,t.clientWidth/t.clientHeight,.1,1200),this.camera.position.set(78,58,92),this.renderer=new lm({antialias:!0}),this.renderer.setSize(t.clientWidth,t.clientHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Mp,this.renderer.toneMapping=gu,this.renderer.toneMappingExposure=1.05,t.appendChild(this.renderer.domElement),this.labelRenderer=new F1,this.labelRenderer.setSize(t.clientWidth,t.clientHeight),Object.assign(this.labelRenderer.domElement.style,{position:"absolute",top:"0",left:"0",pointerEvents:"none"}),t.appendChild(this.labelRenderer.domElement),this.controls=new E1(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.maxPolarAngle=Math.PI*.49,this.controls.minDistance=4,this.controls.maxDistance=220,this.controls.target.set(0,2,0),this._fly=null,this.controls.addEventListener("start",()=>{this._fly=null}),window.addEventListener("resize",()=>this._resize())}_resize(){const t=this.container.clientWidth,e=this.container.clientHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.labelRenderer.setSize(t,e)}flyTo(t,e,i=1.6,s=null){this._fly={t:0,duration:i,onDone:s,fromPos:this.camera.position.clone(),toPos:new B(...t),fromTarget:this.controls.target.clone(),toTarget:new B(...e)}}update(t){if(this._fly){const e=this._fly;e.t=Math.min(1,e.t+t/e.duration);const i=e.t<.5?2*e.t*e.t:1-(-2*e.t+2)**2/2;this.camera.position.lerpVectors(e.fromPos,e.toPos,i),this.controls.target.lerpVectors(e.fromTarget,e.toTarget,i),e.t>=1&&(this._fly=null,e.onDone&&e.onDone())}this.controls.enabled&&this.controls.update()}render(){this.renderer.render(this.scene,this.camera),this.labelRenderer.render(this.scene,this.camera)}}const Br=(n,t,e)=>Math.max(t,Math.min(e,n));function wi(n,t,e,i){return{x0:n-.3,x1:t+.3,z0:e-.3,z1:i+.3}}const z1=[wi(-40.4,-9.6,-8.4,-8.4),wi(-40.4,-26.4,8.4,8.4),wi(-23.6,-9.6,8.4,8.4),wi(-40.4,-40.4,-8.4,8.4),wi(-9.6,-9.6,-8.4,8.4),wi(-38,-12,-32,-32),wi(-38,-12,-20,-20),wi(-38,-38,-32,-20),wi(-12,-12,-32,-20)];class k1{constructor({mgr:t,workerMesh:e,workerPos:i,dom:s,onInteract:r,onEscape:o}){this.mgr=t,this.workerMesh=e,this.pos=i,this.onInteract=r,this.onEscape=o,this._dom=s,this.active=!1,this.blocked=!1,this.moving=!1,this.yaw=0,this.pitch=.42,this.dist=6.5,this.keys=new Set,this._dragging=!1,this._camInit=!1,this._down=a=>{this.active&&(a.isComposing||(this.keys.add(a.code),a.code==="KeyE"&&!this.blocked&&this.onInteract(),a.code==="Escape"&&this.onEscape(),a.code.startsWith("Arrow")&&a.preventDefault()))},this._up=a=>this.keys.delete(a.code),this._blur=()=>this.keys.clear(),this._mdown=a=>{this.active&&a.button===0&&(this._dragging=!0)},this._mup=()=>{this._dragging=!1},this._mmove=a=>{!this.active||!this._dragging||(this.yaw-=a.movementX*.005,this.pitch=Br(this.pitch+a.movementY*.004,.15,.9))},window.addEventListener("keydown",this._down),window.addEventListener("keyup",this._up),window.addEventListener("blur",this._blur),s.addEventListener("mousedown",this._mdown),window.addEventListener("mouseup",this._mup),window.addEventListener("mousemove",this._mmove)}begin(){const t=this.pos.x-this.mgr.camera.position.x,e=this.pos.z-this.mgr.camera.position.z;this.yaw=Math.atan2(t,e),this._camInit=!1,this.active=!0}update(t){if(!this.active)return;const e=this.mgr.camera,i=this.mgr.controls.target;let s=0,r=0;this.blocked||((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(r+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(r-=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(s+=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(s-=1));const a=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")?6.2:2.4;if(this.moving=(s!==0||r!==0)&&!this.blocked,this.moving){const p=Math.sin(this.yaw),E=Math.cos(this.yaw),S=Math.cos(this.yaw),x=-Math.sin(this.yaw),U=Math.hypot(s,r),P=(p*r+S*s)/U,T=(E*r+x*s)/U;this.pos.x=Br(this.pos.x+P*a*t,-150,150),this.pos.z=Br(this.pos.z+T*a*t,-150,150),this._collide(.5),this.workerMesh.rotation.y=Math.atan2(P,T)}const l=Math.cos(this.pitch),u=Math.sin(this.pitch),c=Math.sin(this.yaw)*l,h=Math.cos(this.yaw)*l,f=u,d=this.pos.x,g=1.45,_=this.pos.z,m=[d-c*this.dist,Math.max(.8,g+f*this.dist),_-h*this.dist];if(!this._camInit)e.position.set(...m),i.set(d,g,_),this._camInit=!0;else{const p=1-Math.exp(-t*10);e.position.x+=(m[0]-e.position.x)*p,e.position.y+=(m[1]-e.position.y)*p,e.position.z+=(m[2]-e.position.z)*p,i.x+=(d-i.x)*p,i.y+=(g-i.y)*p,i.z+=(_-i.z)*p}e.lookAt(d,g,_)}_collide(t){const e=this.pos;for(const i of z1){const s=Br(e.x,i.x0,i.x1),r=Br(e.z,i.z0,i.z1),o=e.x-s,a=e.z-r,l=o*o+a*a;if(l<t*t)if(l>1e-6){const u=Math.sqrt(l);e.x=s+o/u*t,e.z=r+a/u*t}else{const u=e.x-i.x0,c=i.x1-e.x,h=e.z-i.z0,f=i.z1-e.z,d=Math.min(u,c,h,f);d===u?e.x=i.x0-t:d===c?e.x=i.x1+t:d===h?e.z=i.z0-t:e.z=i.z1+t}}}destroy(){window.removeEventListener("keydown",this._down),window.removeEventListener("keyup",this._up),window.removeEventListener("blur",this._blur),window.removeEventListener("mouseup",this._mup),window.removeEventListener("mousemove",this._mmove),this._dom.removeEventListener("mousedown",this._mdown)}}function H1(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Xe;let u=0;for(let c=0;c<n.length;++c){const h=n[c];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,d,c),u+=d}}if(e){let c=0;const h=[];for(let f=0;f<n.length;++f){const d=n[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+c);c+=n[f].attributes.position.count}l.setIndex(h)}for(const c in r){const h=Zf(r[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(const c in o){const h=o[c][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<h;++f){const d=[];for(let _=0;_<o[c].length;++_)d.push(o[c][_][f]);const g=Zf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function Zf(n){let t,e,i,s=-1,r=0;for(let u=0;u<n.length;++u){const c=n[u];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}const o=new t(r),a=new Rn(o,e,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const h=l/e;for(let f=0,d=c.count;f<d;f++)for(let g=0;g<e;g++){const _=c.getComponent(f,g);a.setComponent(f+h,g,_)}}else o.set(c.array,l);l+=c.count*e}return s!==void 0&&(a.gpuType=s),a}class V1{constructor(t){this.scene=t;const e=new We(500,32,16),i=new Di({side:fn,depthWrite:!1,uniforms:{uTop:{value:new Bt("#4a8fd4")},uBottom:{value:new Bt("#cfe3ee")},uSunDir:{value:new B(0,1,0)},uSunColor:{value:new Bt("#fff2cc")}},vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        uniform vec3 uTop; uniform vec3 uBottom; uniform vec3 uSunDir; uniform vec3 uSunColor;
        varying vec3 vDir;
        void main() {
          float h = clamp(vDir.y, 0.0, 1.0);
          vec3 col = mix(uBottom, uTop, pow(h, 0.55));
          float sun = pow(max(dot(normalize(vDir), normalize(uSunDir)), 0.0), 24.0);
          col += uSunColor * sun * 0.9;
          float glow = pow(max(dot(normalize(vDir), normalize(uSunDir)), 0.0), 4.0);
          col += uSunColor * glow * 0.12;
          gl_FragColor = vec4(col, 1.0);
        }`});this.dome=new gt(e,i),t.add(this.dome),this.sun=new ff(16777215,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);const s=this.sun.shadow.camera;s.left=-90,s.right=90,s.top=90,s.bottom=-90,s.near=10,s.far=300,this.sun.shadow.bias=-6e-4,t.add(this.sun),t.add(this.sun.target),this.moon=new ff(9417945,0),this.moon.position.set(-60,80,-40),t.add(this.moon),this.hemi=new wx(12573162,3824186,.6),t.add(this.hemi),this.ambient=new Tx(16777215,.18),t.add(this.ambient);const r=new Xe,o=[];for(let u=0;u<400;u++){const c=Math.random()*Math.PI*2,h=400,f=60+Math.random()*330;o.push(Math.cos(c)*h*(.4+Math.random()*.6),f,Math.sin(c)*h*(.4+Math.random()*.6))}r.setAttribute("position",new ve(o,3)),this.stars=new Kc(r,new Ra({color:16777215,size:1.4,transparent:!0,opacity:0,sizeAttenuation:!0})),t.add(this.stars);const a=new Xe,l=[];for(let u=0;u<1400;u++)l.push(wn(-140,140),wn(0,60),wn(-140,140));a.setAttribute("position",new ve(l,3)),this.rain=new Kc(a,new Ra({color:10470621,size:.35,transparent:!0,opacity:0})),t.add(this.rain),t.fog=new Tu(13624302,.0032),this.cloudMat=new It({color:16054266,roughness:1,transparent:!0,opacity:.72,flatShading:!0,fog:!1}),this.clouds=[];for(let u=0;u<9;u++){const c=[],h=3+u%3;for(let _=0;_<h;_++){const m=new vo(wn(6,10),1);m.scale(1,wn(.38,.6),wn(.7,1)),m.translate(wn(-14,14),wn(-2,3),wn(-7,7)),c.push(m)}const f=new gt(H1(c),this.cloudMat);c.forEach(_=>_.dispose());const d=u/9*Math.PI*2+wn(0,.5),g=wn(140,250);f.position.set(Math.cos(d)*g,wn(58,95),Math.sin(d)*g),f.userData.vx=wn(.8,2.4),t.add(f),this.clouds.push(f)}this._cClear=new Bt(16054266),this._cOver=new Bt(9148065),this._hemiSun=new Bt(12573162),this._hemiGray=new Bt(8950428),this._cDayTop=new Bt("#4a8fd4"),this._cDayBot=new Bt("#cfe3ee"),this._cDuskTop=new Bt("#2b3a66"),this._cDuskBot=new Bt("#f0a860"),this._cNightTop=new Bt("#050a18"),this._cNightBot=new Bt("#101c30"),this._cOverTop=new Bt("#5b6672"),this._cOverBot=new Bt("#aeb8bf"),this._tmp=new Bt}update(t,e){const i=(t-6)/12,s=Math.sin(Math.PI*zr(i)),r=zr(s*2.2),o=-.6+i*1.2,a=new B(Math.cos(o*Math.PI)*.7,Math.max(s,.02),Math.sin(o*Math.PI)*.7).normalize();this.sun.position.copy(a).multiplyScalar(140),this.sun.target.position.set(0,0,0);const l=e==="rain"?.25:e==="cloudy"?.55:1;this.sun.intensity=r*3.2*l;const u=1-zr(s*3);this.sun.color.setRGB(1,1-u*.35,1-u*.65),this.moon.intensity=(1-r)*.35,this.hemi.intensity=.12+r*.55*l,this.ambient.intensity=.1+(1-r)*.06;const c=this.dome.material.uniforms,h=zr(1-r*1.6),f=zr(u)*(1-h);e==="rain"||e==="cloudy"?(c.uTop.value.copy(this._cOverTop),c.uBottom.value.copy(this._cOverBot)):(c.uTop.value.copy(this._cDayTop).lerp(this._cNightTop,h).lerp(this._cDuskTop,f*.7),c.uBottom.value.copy(this._cDayBot).lerp(this._cNightBot,h).lerp(this._cDuskBot,f*.8)),c.uSunDir.value.copy(a),c.uSunColor.value.setRGB(1,.85-u*.3,.6-u*.3),this.stars.material.opacity=h*.9,this.rain.material.opacity=e==="rain"?.55:0;const d=e==="rain"?.85:e==="cloudy"?.6:0;this.scene.fog.density=e==="rain"?.0065:e==="cloudy"?.0045:.0032,this.cloudMat.color.copy(this._cClear).lerp(this._cOver,d),this.cloudMat.opacity=d>0?.92:.72,this.hemi.color.copy(this._hemiSun).lerp(this._hemiGray,d);const g=this._tmp.copy(c.uBottom.value);return G1(this.scene,g),{daylight:r,night:h}}updateRain(t){for(const i of this.clouds)i.position.x+=i.userData.vx*t,i.position.x>290&&(i.position.x=-290);if(this.rain.material.opacity<=0)return;const e=this.rain.geometry.attributes.position;for(let i=0;i<e.count;i++){let s=e.getY(i)-t*28;s<0&&(s=60),e.setY(i,s)}e.needsUpdate=!0}}function G1(n,t){n.fog.color.copy(t)}function zr(n){return Math.max(0,Math.min(1,n))}function wn(n,t){return n+Math.random()*(t-n)}const le=(n,t)=>n+Math.random()*(t-n),W1=[[-41,-9,-9,9],[-39,-11,-33,-19],[-85,95,25,39],[-7,3,-53,41],[-8,64,4,12]];function Kl(n,t,e=.8){return(n-66)**2+(t-46)**2<(13.5+e)**2?!0:W1.some(([i,s,r,o])=>n>i-e&&n<s+e&&t>r-e&&t<o+e)}function X1(n){const t=[],e=new ze,i=new Bt,s=new Ge(320,320,64,64),r=s.attributes.position,o=new Float32Array(r.count*3),a=new Bt(4354106),l=new Bt(6132050),u=new Bt;for(let ut=0;ut<r.count;ut++){const nt=r.getX(ut),At=r.getY(ut),xt=(Math.sin(nt*.07)*Math.cos(At*.055)+Math.sin(nt*.021+At*.033))*.25+.5;u.copy(a).lerp(l,Math.max(0,Math.min(1,xt+le(-.12,.12)))),o[ut*3]=u.r,o[ut*3+1]=u.g,o[ut*3+2]=u.b}s.setAttribute("color",new Rn(o,3));const c=new gt(s,new It({vertexColors:!0,roughness:1}));c.rotation.x=-Math.PI/2,c.receiveShadow=!0,n.add(c);const h=new It({color:4155978,roughness:1});for(let ut=0;ut<7;ut++){const nt=30+Math.random()*40,At=new gt(new We(nt,12,8,0,Math.PI*2,0,Math.PI/2),h),xt=ut/7*Math.PI*2+.4;At.position.set(Math.cos(xt)*170,-2,Math.sin(xt)*170),At.scale.y=.35,n.add(At)}const f=new It({color:4804440,roughness:.9}),d=new gt(new Ge(170,9),f);d.rotation.x=-Math.PI/2,d.position.set(5,.03,32),d.receiveShadow=!0,n.add(d);const g=new gt(new Ge(7,90),f);g.rotation.x=-Math.PI/2,g.position.set(-2,.03,-6),g.receiveShadow=!0,n.add(g);const _=new It({color:5923176,roughness:1});for(const ut of[26.9,37.1]){const nt=new gt(new Ge(172,.9),_);nt.rotation.x=-Math.PI/2,nt.position.set(5,.026,ut),n.add(nt)}for(const ut of[-5.9,1.9]){const nt=new gt(new Ge(.8,92),_);nt.rotation.x=-Math.PI/2,nt.position.set(ut,.026,-6),n.add(nt)}const m=new ja({color:14212579});for(let ut=-78;ut<86;ut+=8){const nt=new gt(new Ge(3.2,.25),m);nt.rotation.x=-Math.PI/2,nt.position.set(ut,.05,32),n.add(nt)}const p=new gt(new Pa(13,40),new It({color:3043214,roughness:.12,metalness:.55}));p.rotation.x=-Math.PI/2,p.position.set(66,.06,46),n.add(p);const E=new gt(new Du(12.6,14.2,40),new It({color:9080726,roughness:1}));E.rotation.x=-Math.PI/2,E.position.set(66,.04,46),n.add(E);const S=new It({color:1911348,roughness:.06,metalness:.5,transparent:!0,opacity:.85}),x=new ge;for(const[ut,nt,At]of[[-30,24.4,2.1],[-58,41,1.6],[16,39.4,2.4],[46,24.2,1.8],[62,-8,2.2],[8,-22,1.7],[-44,13,2],[-4,-42,1.6]]){const xt=new gt(new Pa(At,18),S);xt.rotation.x=-Math.PI/2,xt.position.set(ut,.02,nt),x.add(xt)}x.visible=!1,n.add(x);const U=[[-46,14],[-46,22],[-30,16],[-14,20],[6,12],[30,36],[38,34],[52,30],[60,20],[72,12],[-60,-10],[-55,5],[10,-18],[18,-30],[36,-38],[70,-30],[-40,-40],[0,-30],[24,20],[8,26],[-20,26],[44,20],[80,34],[-70,25],[-52,-30],[-58,-42],[-28,-50],[-80,14],[0,44],[20,45],[42,47],[52,58],[68,-48],[78,-8],[-72,4],[86,22]],P=U.length,T=new Te(.22,.32,2.2,6);T.translate(0,1.1,0);const L=new Or(T,new It({color:7031342,roughness:1}),P);L.castShadow=!0;const w=new vo(1,0),M=new Or(w,new It({color:16777215,roughness:1,flatShading:!0}),P*3);M.castShadow=!0;const N=[.31,.34,.29];for(let ut=0;ut<P;ut++){const[nt,At]=U[ut],xt=le(.8,1.5);e.position.set(nt,0,At),e.rotation.set(0,le(0,Math.PI),0),e.scale.setScalar(xt),e.updateMatrix(),L.setMatrixAt(ut,e.matrix);for(let Tt=0;Tt<3;Tt++)e.position.set(nt+le(-.6,.6)*xt,(2.4+Tt*.9)*xt,At+le(-.6,.6)*xt),e.rotation.set(le(-.2,.2),le(0,Math.PI),le(-.2,.2)),e.scale.setScalar((1.5-Tt*.35)*xt),e.updateMatrix(),M.setMatrixAt(ut*3+Tt,e.matrix),i.setHSL(N[Tt]+le(-.02,.02),le(.35,.5),le(.24,.36)),M.setColorAt(ut*3+Tt,i)}L.instanceMatrix.needsUpdate=!0,M.instanceMatrix.needsUpdate=!0,n.add(L,M);const z=new Or(new vo(.5,0),new It({color:16777215,roughness:1,flatShading:!0}),80);z.castShadow=!0;let X=0,st=0;for(;X<80&&st++<4e3;){const ut=le(-96,104),nt=le(-58,56);Kl(ut,nt,.4)||(e.position.set(ut,le(.2,.35),nt),e.rotation.set(0,le(0,Math.PI),0),e.scale.set(le(.7,1.7),le(.5,1.1),le(.7,1.7)),e.updateMatrix(),z.setMatrixAt(X,e.matrix),i.setHSL(le(.28,.36),le(.35,.52),le(.16,.26)),z.setColorAt(X,i),X++)}z.count=X,n.add(z);const K=new Ge(.15,.62);K.translate(0,.31,0);const H=new Or(K,new It({color:16777215,roughness:1,side:On}),3e3);let J=0;for(st=0;J<3e3&&st++<6e4;){const ut=le(-100,108),nt=le(-64,60);Kl(ut,nt)||(e.position.set(ut,0,nt),e.rotation.set(le(-.1,.1),le(0,Math.PI),0),e.scale.setScalar(le(.6,1.35)),e.updateMatrix(),H.setMatrixAt(J,e.matrix),i.setHSL(le(.25,.33),le(.42,.6),le(.22,.38)),H.setColorAt(J,i),J++)}H.count=J,n.add(H);const $=[15913788,15234155,13208537,15791352,15902298],pt=new Or(new We(.075,6,5),new It({color:16777215,roughness:.7}),220);let wt=0;for(st=0;wt<220&&st++<2e4;){const ut=le(-96,104),nt=le(-58,56);Kl(ut,nt)||(e.position.set(ut,le(.12,.4),nt),e.rotation.set(0,0,0),e.scale.setScalar(le(.8,1.6)),e.updateMatrix(),pt.setMatrixAt(wt,e.matrix),pt.setColorAt(wt,i.setHex($[wt%$.length])),wt++)}pt.count=wt,n.add(pt);const Et=new ge,ft=new It({color:15265007,roughness:.8}),qt=new It({color:2764598,roughness:.6,metalness:.4});for(const ut of[-7,7]){const nt=new gt(new re(1.4,5.4,1.4),ft);nt.position.set(ut,2.7,0),nt.castShadow=!0,Et.add(nt);const At=new gt(new re(1.8,.4,1.8),ft);At.position.set(ut,5.6,0),Et.add(At);for(let xt=0;xt<2;xt++){const Tt=new gt(new re(.12,.3,6.4),qt);Tt.position.set(ut*.35,1+xt*2.4,0),Et.add(Tt)}}for(const ut of[-1,1]){const nt=new gt(new re(16,3.2,.7),ft);nt.position.set(ut*15.5,1.6,0),nt.castShadow=!0,Et.add(nt)}Et.position.set(-2,0,36.6),n.add(Et);const lt=new It({color:3159613,roughness:.6}),dt=new It({color:1366,emissive:16771504,emissiveIntensity:0});for(const[ut,nt]of[[-40,28],[-16,28],[12,28],[40,28],[64,28],[-2,12],[-2,-8],[-2,-26]]){const At=new ge,xt=new gt(new Te(.12,.16,4.6,6),lt);xt.position.y=2.3,At.add(xt);const Tt=new gt(new We(.3,10,8),dt.clone());Tt.position.y=4.7,At.add(Tt),At.position.set(ut,0,nt),n.add(At),t.push(Tt)}return{lamps:t,ground:c,roadMat:f,puddles:x,lampNight:!0}}function $1(n){const t=new It({color:14673384,roughness:.5}),e=new It({color:2830648,roughness:.55}),i=new It({color:1915487,roughness:.3,metalness:.6}),s={anemometer:null,camDome:null},r=new ge,o=new gt(new Te(.1,.12,3.2,8),t);o.position.y=1.6,o.castShadow=!0,r.add(o);const a=new gt(new re(.55,.8,.4),t);a.position.y=1.5,a.castShadow=!0,r.add(a);const l=new gt(new re(.9,.05,.6),i);l.position.set(.5,2.4,0),l.rotation.z=-.5,r.add(l);const u=new ge;for(let E=0;E<4;E++){const S=new gt(new Te(.28-E*.03,.3-E*.03,.08,12),t);S.position.y=2.85+E*.12,u.add(S)}u.position.x=-.35,r.add(u);const c=new ge;for(let E=0;E<3;E++){const S=new gt(new re(.5,.03,.06),t);S.rotation.y=E/3*Math.PI*2;const x=new gt(new We(.07,8,6),e);x.position.set(Math.cos(E/3*Math.PI*2)*.25,0,Math.sin(E/3*Math.PI*2)*.25),S.add(x),c.add(S)}c.position.set(0,3.5,0),r.add(c),s.anemometer=c,r.position.set(4,0,20),n.add(r);const h=(E,S)=>{const x=new ge,U=new gt(new Te(.09,.12,4.4,8),t);U.position.y=2.2,U.castShadow=!0,x.add(U);const P=new gt(new re(.55,.28,.24),t);P.position.set(.25,4.3,0),P.rotation.z=-.35,x.add(P);const T=new gt(new Te(.1,.1,.08,12),e);T.position.set(.52,4.22,0),T.rotation.z=Math.PI/2-.35,x.add(T);const L=new gt(new We(.22,12,8,0,Math.PI*2,0,Math.PI/2),t);L.rotation.x=Math.PI,L.position.set(-.15,3.95,0),x.add(L);const w=new gt(new re(.85,.05,.6),i);return w.position.set(0,3.4,-.4),w.rotation.x=-.6,x.add(w),x.position.set(E,0,S),n.add(x),L};s.camDome=h(0,30),h(31,27),h(-9,15);const f=new ge,d=new gt(new re(6,.25,4),t);d.position.y=.12,d.receiveShadow=!0,f.add(d),[3108784,15265007,3108784].forEach((E,S)=>{const x=new gt(new Te(.8,.8,2.2,16),new It({color:E,roughness:.4}));x.position.set(-1.8+S*1.8,1.35,-.6),x.castShadow=!0,f.add(x);const U=new gt(new Te(.85,.85,.15,16),e);U.position.set(-1.8+S*1.8,2.5,-.6),f.add(U)});const _=new gt(new re(1.4,1.2,1),new It({color:3833156,roughness:.5}));_.position.set(0,.85,1.1),_.castShadow=!0,f.add(_);const m=new It({color:10134701,roughness:.4,metalness:.5}),p=new gt(new Te(.07,.07,9,8),m);return p.rotation.z=Math.PI/2,p.position.set(-4.5,.35,1.1),f.add(p),f.position.set(-10,0,10),n.add(f),s}const Xn=So.clamp,Ce={glass:new tm({color:13625583,transparent:!0,opacity:.2,roughness:.08,metalness:0,side:On,depthWrite:!1}),frame:new It({color:13949662,roughness:.35,metalness:.75}),shade:new It({color:3752522,roughness:.95}),concrete:new It({color:12172996,roughness:.9}),channel:new It({color:15659764,roughness:.5}),substrate:new It({color:4863270,roughness:1}),stem:new It({color:4165434,roughness:.8}),stemCuc:new It({color:4954942,roughness:.8}),leaf:new It({color:3112243,roughness:.85}),leafCuc:new It({color:4561722,roughness:.8}),cot:new It({color:10475100,roughness:.85}),lettuceLeafBase:new It({color:10409066,roughness:.85}),lettuceHead:new It({color:12181626,roughness:.8}),flower:new It({color:15913788,roughness:.6,emissive:5587968,emissiveIntensity:.2}),cucumberFlower:new It({color:16767035,roughness:.55,emissive:7034112,emissiveIntensity:.25}),cucumberFruit:new It({color:2914869,roughness:.55})};function Jf(n,{cx:t,cz:e,length:i,width:s,wallH:r=3.6,ridgeH:o=6.2,detail:a=!1,label:l=null,rows:u=[]}){const c=new ge;c.position.set(t,0,e),n.add(c);const h=i/2,f=s/2,d=o-r,g=f,_=Math.hypot(d,g),m=Math.atan2(d,g),p=new gt(new re(i+.6,.35,s+.6),Ce.concrete);p.position.y=.17,p.receiveShadow=!0,c.add(p);for(const K of[-h,h]){const H=new Kp;H.moveTo(-f,0),H.lineTo(f,0),H.lineTo(f,r),H.lineTo(0,o),H.lineTo(-f,r),H.closePath();const J=new gt(new Lu(H,{depth:.12,bevelEnabled:!1}),Ce.glass);J.rotation.y=Math.PI/2,J.position.set(K,.35,0),c.add(J);for(const $ of[-f,0,f]){const pt=new gt(new re(.18,r,.18),Ce.frame);pt.position.set(K,r/2+.35,$),pt.castShadow=!0,c.add(pt)}}for(const K of[-f,f]){const H=new gt(new Ge(i,r),Ce.glass);H.position.set(0,r/2+.35,K),K<0&&(H.rotation.y=Math.PI),c.add(H)}for(const K of[-1,1]){const H=new gt(new Ge(i,_),Ce.glass);H.position.set(0,(r+o)/2+.38,K*g/2),H.rotation.x=-Math.PI/2-K*m,c.add(H)}for(let K=-h;K<=h+.01;K+=i/8){for(const H of[-f,f]){const J=new gt(new re(.14,r,.14),Ce.frame);J.position.set(K,r/2+.35,H),J.castShadow=!0,c.add(J)}for(const H of[-1,1]){const J=new gt(new re(.12,.14,_),Ce.frame);J.position.set(K,(r+o)/2+.42,H*g/2),J.rotation.x=H*m,c.add(J)}}const E=new gt(new re(i,.16,.16),Ce.frame);E.position.set(0,o+.4,0),c.add(E);for(const K of[-1,1]){const H=new gt(new re(i,.1,.1),Ce.frame);H.position.set(0,r+d*.55+.38,K*g*.28),H.rotation.x=0,c.add(H)}const S=[];for(const K of[-1,1]){const H=new Ge(i-.4,_);H.translate(0,_/2,0);const J=new ge;J.position.set(0,r+.45,K*f),J.rotation.x=-Math.PI/2-K*m;const $=new gt(H,Ce.shade);$.scale.y=.001,J.add($),c.add(J),S.push($)}const x=new ge;for(const K of[-1.1,1.1]){const H=new gt(new re(.16,2.6,.16),Ce.frame);H.position.set(K,1.3,0),x.add(H)}const U=new gt(new re(2.5,.16,.16),Ce.frame);U.position.y=2.6,x.add(U);const P=new gt(new Ge(2,2.4),new tm({color:10470612,transparent:!0,opacity:.5,roughness:.1,side:On}));P.position.set(0,1.25,0),x.add(P),x.position.set(0,.35,f+.05),c.add(x);const T={group:c,shades:S,lightsOn:0,fans:[],lightBars:[],pointLights:[],plants:[],rows:[],dripLines:[],substrateMats:[]};let L=null;if(a){const K={stem:new Te(.03,.045,1,6),leaf:new We(.3,8,6),cot:new We(.09,6,5),flower:new We(.065,6,5),cucumberFlower:new Ka(.085,.13,6),tomato:new We(.12,8,6),cucumber:new Te(.055,.08,.6,7),head:new We(.3,10,8)};L=(I,y)=>{for(const et of I.plants)I.group.remove(et.plant);if(I.mats)for(const et of I.mats)et.dispose();I.plants=[],I.mats=[],I.pop=0;const k=I.type,O=-6,Q=1.34,V=10;if(k==="lettuce"){const et=Ce.lettuceLeafBase.clone(),G=new It({color:13034893,roughness:.8});I.leafMat=et,I.mats.push(et,G);for(let b=0;b<V;b++){const v=new ge;v.position.set(y,.99,O+b*Q);const F=[];for(let it=0;it<2;it++){const vt=new gt(K.cot,Ce.cot);vt.scale.set(1.2,.35,.85),v.add(vt),F.push(vt)}const q=[];for(let it=0;it<8;it++){const vt=new gt(K.leaf,et),_t=it/8*Math.PI*2;vt.position.set(Math.cos(_t)*.24,0,Math.sin(_t)*.24),vt.rotation.y=-_t,v.add(vt),q.push({mesh:vt,a:_t,inner:it>=5})}const rt=new gt(K.head,G);rt.visible=!1,v.add(rt),I.group.add(v),I.plants.push({plant:v,cot:F,leaves:q,head:rt,seed:Math.random()})}}else{const et=k==="cucumber",G=et?Ce.cucumberFlower:Ce.flower;for(let b=0;b<V;b++){const v=new ge;v.position.set(y,1,O+b*Q);const F=new gt(K.stem,et?Ce.stemCuc:Ce.stem);v.add(F);const q=[];for(let Ot=0;Ot<2;Ot++){const ht=new gt(K.cot,Ce.cot);ht.scale.set(1.3,.32,.9),v.add(ht),q.push(ht)}const rt=[],it=et?6:5;for(let Ot=0;Ot<it;Ot++){const ht=new gt(K.leaf,et?Ce.leafCuc:Ce.leaf);ht.rotation.y=(Ot%2?1:-1)*.55,v.add(ht),rt.push({mesh:ht,side:Ot%2?1:-1,at:.2+Ot*(et?.055:.075)})}const vt=[];for(let Ot=0;Ot<3;Ot++){const ht=new gt(et?K.cucumberFlower:K.flower,G);ht.visible=!1,et&&(ht.rotation.z=Math.PI),v.add(ht),vt.push({mesh:ht,at:.6+Ot*.03})}const _t=[],bt=[];for(let Ot=0;Ot<4;Ot++){const ht=et?Ce.cucumberFruit:new It({color:5217850,roughness:.42}),Ct=new gt(et?K.cucumber:K.tomato,ht);Ct.visible=!1,v.add(Ct),_t.push({mesh:Ct,mat:et?null:ht,seed:Math.random(),side:Ot%2?1:-1}),et||bt.push(ht)}I.mats.push(...bt),I.group.add(v),I.plants.push({plant:v,stem:F,cot:q,leaves:rt,flowers:vt,fruits:_t,seed:Math.random()})}}};for(const I of u){const y=I.x-t,k=new gt(new re(.8,.28,13),Ce.channel);k.position.set(y,.78,0),k.castShadow=!0,c.add(k);for(const rt of[-6,6]){const it=new gt(new re(.1,.6,.1),Ce.frame);it.position.set(y,.5,rt),c.add(it)}const O=Ce.substrate.clone(),Q=new gt(new re(.6,.1,12.8),O);Q.position.set(y,.95,0),c.add(Q),T.substrateMats.push(O);const V=new gt(new Te(.03,.03,12.8,6),new It({color:3116976,roughness:.4}));V.rotation.x=Math.PI/2,V.position.set(y+.5,1.05,0),c.add(V),T.dripLines.push(V);const et=new It({color:14540253,emissive:16773328,emissiveIntensity:0}),G=new gt(new re(.16,.08,12.6),et);G.position.set(y,3.15,0),c.add(G),T.lightBars.push(et);const b=new ge;c.add(b);const v={row:I,group:b,rx:y,type:I.type,plants:[],leafMat:null};L(v,y);const F=document.createElement("div");F.className="row-tag",F.style.display="none";const q=new pa(F);q.position.set(y,3.45,6.9),c.add(q),v.tagEl=F,v._tagTx="",v.pop=0,T.plants.push(v)}for(const I of[-i/3,0,i/3]){const y=new ge,k=new gt(new La(.55,.12,8,20),Ce.frame);y.add(k);const O=new gt(new Te(.12,.12,.2,10),new It({color:3159613}));O.rotation.x=Math.PI/2,y.add(O);const Q=new ge;for(let V=0;V<5;V++){const et=new gt(new re(.42,.14,.03),new It({color:5594984}));et.position.set(Math.cos(V/5*Math.PI*2)*.26,Math.sin(V/5*Math.PI*2)*.26,0),et.rotation.z=V/5*Math.PI*2,et.rotation.x=.5,Q.add(et)}y.add(Q),y.position.set(I,o-1.1,0),c.add(y),T.fans.push(Q)}for(const I of[-i/4,i/4]){const y=new hf(16771520,0,20,1.8);y.position.set(I,3,0),c.add(y),T.pointLights.push(y);const k=new hf(9417945,0,18,2);k.position.set(I,2.6,0),c.add(k),T.secLights=T.secLights||[],T.secLights.push(k)}const H=new gt(new re(.7,1,.25),new It({color:14673384,roughness:.5}));H.position.set(h-3,1.6,f-.2),c.add(H);const J=new gt(new We(.07,8,6),new It({color:3530913,emissive:3530913,emissiveIntensity:1}));J.position.set(h-3,2.2,f-.08),c.add(J),T.led=J;const $=new ge;$.position.set(-10.4,0,-4.2),c.add($);const pt=new gt(new Te(.035,.045,1.05,8),new It({color:13949662,roughness:.4,metalness:.6}));pt.position.y=.52,$.add(pt);const wt=new gt(new re(.36,.46,.14),new It({color:15913788,roughness:.55}));wt.position.y=1.28,wt.castShadow=!0,$.add(wt);const Et=new It({color:532504,emissive:4973492,emissiveIntensity:1.1}),ft=new gt(new Ge(.28,.22),Et);ft.position.set(0,1.32,.072),$.add(ft);const qt=new gt(new We(.045,8,6),new It({color:1127202,emissive:3530913,emissiveIntensity:2}));qt.position.set(0,1.56,.05),$.add(qt);const lt=new gt(new Te(.025,.032,1.6,6),new It({color:5924208,roughness:.4,metalness:.5}));lt.rotation.z=Math.PI/2,lt.position.set(-.95,.95,0),$.add(lt);const dt=document.createElement("div");dt.className="sensor-tag",dt.style.display="none";const ut=new pa(dt);ut.position.set(-10.4,2.15,-4.2),c.add(ut),T.sensorTag=dt,T.sensorScreen=Et,T.sensorTx=qt.material;const nt=new gt(new Ge(i-1,s-1),new It({color:9936279,roughness:.95}));nt.rotation.x=-Math.PI/2,nt.position.y=.356,nt.receiveShadow=!0,c.add(nt);const At=new It({color:3108784,roughness:.45});for(const[I,y]of[[h-1.5,-f+1.7],[h-1.5,-f+3.2],[h-2.7,-f+2.4]]){const k=new gt(new Te(.45,.45,1.05,12),At);k.position.set(I,.88,y),k.castShadow=!0,c.add(k);const O=new gt(new La(.46,.03,6,14),new It({color:3159613,roughness:.6}));O.rotation.x=Math.PI/2,O.position.set(I,1.2,y),c.add(O)}const xt=new It({color:3833156,roughness:.7}),Tt=new ge;for(const I of[-.8,.8]){const y=new gt(new re(.1,1.7,.1),xt);y.position.set(I,.85,0),Tt.add(y)}const D=new gt(new re(1.8,.1,.12),xt);D.position.y=1.65,Tt.add(D);for(const[I,y]of[[-.5,.9],[.1,1.1],[.6,.8]]){const k=new gt(new Te(.03,.03,y,6),new It({color:7031342,roughness:.9}));k.position.set(I,1.65-y/2,.02),Tt.add(k)}const C=new gt(new re(.4,.42,.3),new It({color:15902298,roughness:.6}));C.position.set(.2,.21,.35),Tt.add(C),Tt.position.set(-h+2.4,.36,f-1),c.add(Tt)}if(l){const K=document.createElement("div");K.className="scene-label";const H=document.createElement("span");H.className="dot",K.appendChild(H),K.appendChild(document.createTextNode(l));const J=new pa(K);J.position.set(0,o+2.2,0),c.add(J)}const w=new Bt(5217850),M=new Bt(14826280),N=new Bt,z=new Bt(10409066),X=new Bt(5021250),st=(K,H)=>{const J=xs[Ze[H].stages.length]||xs[7];let $=0;for(let Et=J.length-1;Et>=0;Et--)if(K>=J[Et]){$=Et;break}const pt=J[$],wt=$+1<J.length?J[$+1]:1;return($+Xn((K-pt)/(wt-pt),0,1))/(J.length-1)};return T.update=(K,H,J,$=0,pt=null)=>{for(const ft of T.shades)ft.scale.y=Math.max(.001,K.shadeDeploy);T.lightsOn=So.lerp(T.lightsOn,K.lightsOn?1:0,Math.min(1,J*4));for(const ft of T.lightBars)ft.emissiveIntensity=T.lightsOn*1.8;for(const ft of T.pointLights)ft.intensity=T.lightsOn*26;if(T.secLights)for(const ft of T.secLights)ft.intensity=$*4;const wt=K.fansOn?14:0;for(const ft of T.fans)ft.rotation.z+=J*wt;for(const ft of T.dripLines)ft.material.emissive.setHex(3116976),ft.material.emissiveIntensity=K.irrigating?.5+Math.sin(performance.now()/180)*.4:0;for(const ft of T.substrateMats)ft.color.lerp(new Bt(H>55?3351578:5915184),Math.min(1,J*2));if(T.led&&(T.led.material.emissiveIntensity=.6+Math.sin(performance.now()/400)*.4),T.sensorScreen&&(T.sensorScreen.emissiveIntensity=.9+Math.sin(performance.now()/500)*.3),T.sensorTx&&(T.sensorTx.emissiveIntensity=1.4+Math.sin(performance.now()/220)*1),T.sensorTag)if(pt){const ft=performance.now();if(T.sensorTag.style.display==="none"||ft-(T._tagT||0)>400){T._tagT=ft,T.sensorTag.textContent="";const qt=document.createElement("b");qt.textContent="土壤传感器 S-01",T.sensorTag.appendChild(qt);for(const[lt,dt]of[["土温",pt.temp.toFixed(1)+"°C"],["含水",pt.moisture.toFixed(0)+"%"],["EC",pt.ec.toFixed(1)+" mS"],["pH",pt.ph.toFixed(1)]]){const ut=document.createElement("span");ut.appendChild(document.createTextNode(lt+" "));const nt=document.createElement("i");nt.textContent=dt,ut.appendChild(nt),T.sensorTag.appendChild(ut)}}T.sensorTag.style.display=""}else T.sensorTag.style.display="none";const Et=!!pt;for(const ft of T.plants){ft.row.type!==ft.type&&(ft.type=ft.row.type,L(ft,ft.rx));const qt=ft.row.crop,lt=qt.g,dt=st(lt,ft.type);if(Et){const nt=`${Ze[ft.type].icon} ${Ze[ft.type].name} · ${qt.stageName} ${Math.round(lt*100)}%`;if(nt!==ft._tagTx){ft._tagTx=nt,ft.tagEl.innerHTML="";const At=document.createElement("b");At.textContent=nt,ft.tagEl.appendChild(At);const xt=document.createElement("div");xt.className="row-prog";const Tt=document.createElement("i");Tt.style.width=(lt*100).toFixed(1)+"%",Tt.style.background=qt.ripe?"#f5c86b":Ze[ft.type].color,xt.appendChild(Tt),ft.tagEl.appendChild(xt)}ft.tagEl.style.display=""}else ft.tagEl.style.display!=="none"&&(ft.tagEl.style.display="none");ft._prevG!==void 0&&lt<ft._prevG-.2&&(ft.pop=1),ft._prevG=lt,ft.pop>0&&(ft.pop=Math.max(0,ft.pop-J*.6));const ut=1-ft.pop;if(ft.type==="lettuce"){const nt=Xn((dt-.01)/.14,0,1)*ut,At=Xn((dt-.14)/.52,0,1),xt=Xn((dt-.68)/.32,0,1);ft.leafMat.color.copy(z).lerp(X,Xn((dt-.2)/.7,0,1));for(const Tt of ft.plants){const D=.92+Tt.seed*.16;Tt.cot.forEach((I,y)=>{I.visible=nt>.02&&At<.85,I.scale.set(1.2*nt,.35*nt,.85*nt),I.position.set(y?.07:-.07,.04+nt*.03,0),I.rotation.z=y?-.35:.35});for(const I of Tt.leaves){const y=I.inner?Xn((At-.45)/.55,0,1):Xn((At-I.a*.008)/.5,0,1),k=Math.max(.001,y*D);I.mesh.visible=y>.02,I.mesh.scale.set(k*(1-xt*.25),k*(.28+xt*.7),k*.62),I.mesh.position.set(Math.cos(I.a)*(.24-xt*.1)*(I.inner?.45:1)*y,.02+y*.08+(I.inner?xt*.14:0),Math.sin(I.a)*(.24-xt*.1)*(I.inner?.45:1)*y),I.mesh.rotation.y=-I.a}Tt.head.visible=xt>.08;const C=Math.max(.001,xt*D);Tt.head.scale.set(C*.82,C*(.78+xt*.3),C*.82),Tt.head.position.y=.1+xt*.16}}else{const nt=ft.type==="cucumber",xt=(.02+dt*(nt?2.75:2.35))*ut,Tt=Xn((dt-.01)/.13,0,1)*ut,D=nt?.14:.16,C=dt>=(nt?.55:.58)&&dt<(nt?.78:.8),I=Xn((dt-(nt?.74:.76))/(nt?.26:.24),0,1);for(const y of ft.plants){const k=.9+y.seed*.2;y.stem.scale.set(.85+dt*.35,Math.max(.001,xt*k),.85+dt*.35),y.stem.position.y=xt*k/2,y.cot.forEach((O,Q)=>{O.visible=Tt>.02&&dt<.35,O.scale.set(1.3*Tt,.32*Tt,.9*Tt),O.position.set(Q?.08:-.08,Math.max(.02,xt*.6),0),O.rotation.z=Q?-.4:.4});for(const O of y.leaves){const Q=Xn((dt-D-O.at*.18)/.18,0,1)*ut;O.mesh.visible=Q>.02;const V=Math.max(.001,Q*k*(nt?.82:1));O.mesh.scale.set(V,V*(nt?.3:.34),V*(nt?.9:.85)),O.mesh.position.set(O.side*(.14+V*.16),xt*k*O.at,O.side>0?.06:-.06),O.mesh.rotation.z=-O.side*.22}for(const O of y.flowers)O.mesh.visible=C,O.mesh.scale.setScalar(.75+y.seed*.4),O.mesh.position.set(O.side*.16,Math.max(.05,xt*k*O.at),0);for(const O of y.fruits)if(O.mesh.visible=I>.02,nt){const Q=.3+I*1.25;O.mesh.scale.set(.55+I*.5,Q,.55+I*.5),O.mesh.position.set(O.side*.18,Math.max(.05,xt*k*(.45+O.seed*.3))-Q*.26,0),O.mesh.rotation.z=O.side*.12}else{const Q=Xn((I-.3-O.seed*.35)/.6,0,1),V=.45+I*(.95+O.seed*.5);O.mesh.scale.setScalar(V),O.mesh.position.set(O.side*.2,Math.max(.05,xt*k*(.4+O.seed*.35)),0),N.copy(w).lerp(M,Q),O.mat.color.copy(N)}}}}},T}function Y1(n,t){const e=new ge;n.add(e);const i=new It({color:13225426,roughness:.8}),s=new Bt(9071178),r=new Bt(4863270),o=[];for(const _ of t){const m=new ge;m.position.set(_.x,0,_.z),e.add(m);const p=new gt(new re(4,.4,3.2),i);p.position.y=.2,p.receiveShadow=!0,m.add(p);const E=new It({color:s.clone(),roughness:1}),S=new gt(new Ge(3.7,2.9),E);S.rotation.x=-Math.PI/2,S.position.y=.41,m.add(S);const x=[],U=new It({color:4890431,roughness:.85});for(let L=0;L<6;L++){const w=new gt(new We(.3,7,5),U);w.scale.set(1,.55,1),w.position.set(-1.4+L%3*1.4,.55,-.7+Math.floor(L/3)*1.4),m.add(w),x.push(w)}const P=[],T=new It({color:2907679,roughness:1});for(let L=0;L<5;L++){const w=new gt(new Ka(.12,.5,5),T);w.position.set((Math.random()-.5)*3.2,.65,(Math.random()-.5)*2.4),w.visible=!1,m.add(w),P.push(w)}if(_.claimed){const L=new gt(new re(.08,.7,.08),new It({color:15265007}));L.position.set(1.8,.75,1.4),m.add(L);const w=new gt(new Ge(.5,.3),new It({color:_.id<=12?3530913:16107627,emissive:666138,roughness:.4}));w.position.set(1.8,1.05,1.41),m.add(w)}o.push({plot:_,soilMat:E,leaves:x,weeds:P,dry:s.clone(),wet:r.clone()})}const a=[],l=new It({color:3108784,roughness:.4,metalness:.3});for(const[_,m]of[[12,10],[32,10],[12,28],[32,28]]){const p=new ge,E=new gt(new Te(.06,.08,.7,8),l);E.position.y=.35,p.add(E);const S=new ge;for(const T of[-1,1]){const L=new gt(new re(.7,.05,.05),l);L.position.x=T*.35,S.add(L)}S.position.y=.75,p.add(S);const x=new Xe,U=[];for(let T=0;T<60;T++)U.push(0,0,0);x.setAttribute("position",new ve(U,3));const P=new Kc(x,new Ra({color:9426162,size:.14,transparent:!0,opacity:0}));p.add(P),p.position.set(_,0,m),e.add(p),a.push({arm:S,drops:P,seed:Math.random()*100})}const u=[],c=new It({color:11553763,emissive:10108880,emissiveIntensity:0}),h=new It({color:5924208,roughness:.6,metalness:.3});for(const[_,m]of[[11,19],[33,19]]){const p=new ge,E=new gt(new Te(.05,.07,2.2,6),h);E.position.y=1.1,p.add(E);const S=new gt(new Te(.22,.14,.4,8),c.clone());S.position.y=2.35,p.add(S);const x=new gt(new We(.3,8,6),new ja({color:13073919,transparent:!0,opacity:0}));x.position.y=2.3,p.add(x),p.position.set(_,0,m),e.add(p),u.push({head:S.material,glow:x})}const f=document.createElement("div");f.className="scene-label";const d=document.createElement("span");d.className="dot",f.appendChild(d),f.appendChild(document.createTextNode("共享菜园"));const g=new pa(f);return g.position.set(22,3.2,19),n.add(g),{update(_,m,p,E){for(const x of o){const P=.25+x.plot.crop.g*1.15;for(const T of x.leaves)T.scale.set(P,P*.55,P),T.position.y=.42+P*.28;x.soilMat.color.copy(x.dry).lerp(x.wet,So.clamp((_-30)/45,0,1)),x.weeds.forEach((T,L)=>{T.visible=L<x.plot.weeds,T.visible&&T.scale.setScalar(.7+Math.min(x.plot.weeds,5)*.12)})}for(const x of a)if(x.arm.rotation.y+=E*(m?5:0),x.drops.material.opacity=m?.8:0,m){const U=x.drops.geometry.attributes.position,P=performance.now()/1e3+x.seed;for(let T=0;T<U.count;T++){const L=(P*1.4+T/U.count)%1,w=T/U.count*Math.PI*2+Math.floor(P)*.7,M=L*3.2;U.setX(T,Math.cos(w)*M),U.setZ(T,Math.sin(w)*M),U.setY(T,.8+L*1.6-L*L*2.4)}U.needsUpdate=!0}const S=p?1.8+Math.sin(performance.now()/500)*.5:0;for(const x of u)x.head.emissiveIntensity=S,x.glow.material.opacity=p?.25+Math.sin(performance.now()/500)*.1:0}}}const Nu=[{id:"ghCtrl",name:"温室控制箱",icon:"🎛",pos:[-13,1.6,7.8],radius:3.2,keys:["shade","lights","fans","spray"]},{id:"soilS01",name:"土壤传感器 S-01",icon:"🌱",pos:[-35.4,1.2,-4.2],radius:2.6,keys:[],readonly:!0},{id:"weather",name:"园区气象站",icon:"🌤",pos:[4,1.5,20],radius:3,keys:[],readonly:!0},{id:"fert",name:"水肥一体机",icon:"🧪",pos:[-10,1.2,10],radius:3.2,keys:["spray"]},{id:"gSpray",name:"菜园喷灌首部",icon:"💦",pos:[22,.9,19],radius:6,keys:["gardenSpray"]},{id:"bugLamp",name:"菜园灭虫灯",icon:"🪲",pos:[11,1.5,19],radius:2.5,keys:["bugs"]}],q1={shade:{label:"遮阳帘",icon:"🁍",on:n=>n.gh.shadeDeploy>.5},lights:{label:"补光灯",icon:"💡",on:n=>n.gh.lightsOn},fans:{label:"风机",icon:"🌀",on:n=>n.gh.fansOn},spray:{label:"喷淋",icon:"💧",on:n=>n.gh.irrigating},gardenSpray:{label:"喷灌",icon:"💦",on:n=>n.garden.sprinklersOn},bugs:{label:"灭虫灯",icon:"🪲",on:n=>n.garden.bugsOn}};function j1(n,t){switch(n){case"ghCtrl":return[["棚内温度",t.gh.temp.toFixed(1)+"°C"],["棚内湿度",t.gh.humidity.toFixed(0)+"%"],["遮阳开度",Math.round(t.gh.shadeDeploy*100)+"%"],["光照",(t.env.lux/1e3).toFixed(1)+" klux"]];case"soilS01":return[["土温",t.soilSensor.temp.toFixed(1)+"°C"],["含水",t.soilSensor.moisture.toFixed(0)+"%"],["EC",t.soilSensor.ec.toFixed(1)+" mS/cm"],["pH",t.soilSensor.ph.toFixed(1)],["电量",t.soilSensor.battery.toFixed(0)+"%"]];case"weather":return[["温度",t.env.temp.toFixed(1)+"°C"],["湿度",t.env.humidity.toFixed(0)+"%"],["光照",(t.env.lux/1e3).toFixed(1)+" klux"],["CO₂",t.env.co2.toFixed(0)+" ppm"],["天气",{sunny:"晴",cloudy:"多云",rain:"降雨"}[t.weather]]];case"fert":return[["土壤湿度",t.env.soil.toFixed(0)+"%"],["EC",t.soilSensor.ec.toFixed(1)+" mS/cm"],["今日用水",t.stats.water.toFixed(0)+" m³"],["配肥比","A:3.2 B:2.8"]];case"gSpray":return[["土壤湿度",t.env.soil.toFixed(0)+"%"],["喷头","4 组 · 轮灌"],["今日用水",t.stats.water.toFixed(0)+" m³"]];case"bugLamp":return[["灯头","2 盏 · 365nm"],["状态",t.garden.bugsOn?"夜间诱虫中":"白天待机"],["今日诱虫","约 "+(t.garden.bugsOn?240:180)+" 只"]];default:return[]}}const kr={overview:{pos:[78,58,92],target:[0,2,0]},greenhouse:{pos:[-34.5,2.1,7.2],target:[-34.5,2.6,-7]},garden:{pos:[22,13,40],target:[22,.5,17]}},Zl={"01":{pos:[4,5,18],look:[-25,3.5,2]},"02":{pos:[31,5,27],look:[21,.8,17]}};function K1(n){const t=new ge,e=new It({color:15251850,roughness:.8}),i=new It({color:3108784,roughness:.85}),s=new It({color:2568508,roughness:.9}),r=new It({color:15913788,roughness:.7}),o=new ge;for(const f of[-.14,.14]){const d=new gt(new Te(.09,.1,.7,8),s);d.position.set(f,.35,0),o.add(d)}t.add(o);const a=new gt(new re(.52,.75,.32),i);a.position.y=1.08,a.castShadow=!0,t.add(a);const l=new gt(new We(.2,12,10),e);l.position.y=1.68,t.add(l);const u=new gt(new Te(.26,.3,.06,12),r);u.position.y=1.8,t.add(u);const c=new gt(new Te(.16,.18,.14,12),r);c.position.y=1.88,t.add(c);const h=[];for(const f of[-.34,.34]){const d=new ge,g=new gt(new Te(.07,.08,.62,8),i);g.position.y=-.31,d.add(g);const _=new gt(new We(.08,8,6),e);_.position.y=-.62,d.add(_),d.position.set(f,1.42,0),t.add(d),h.push(d)}return n.add(t),{mesh:t,arms:h,legs:o}}class Z1{constructor(t){this.mgr=new B1(t),this.scene=this.mgr.scene,this.sky=new V1(this.scene),this.terrain=X1(this.scene),this.props=$1(this.scene),this.ghA=Jf(this.scene,{cx:-25,cz:0,length:30,width:16,detail:!0,label:"智慧温室",rows:Ne.gh.rows}),this.ghB=Jf(this.scene,{cx:-25,cz:-26,length:26,width:12,wallH:3.2,ridgeH:5.4,detail:!1}),this.garden=Y1(this.scene,Ne.garden.plots),this.worker=K1(this.scene),this.workerPos=new B(Ne.worker.x,0,Ne.worker.z),this.view="overview",this.tour=!1,this._t=0,this.surActive=!1,this.surFrames=0,this.surCamKey="01",this.patrol=!1,this._savedCam=null,this._nearId=null,this._tick=0,this.player=new k1({mgr:this.mgr,workerMesh:this.worker.mesh,workerPos:this.workerPos,dom:this.mgr.renderer.domElement,onInteract:()=>{this._nearId&&pm(this._nearId)},onEscape:()=>ms()}),window.__farmScene=this,window.__farmEngine=Ne}setPatrolMode(t){if(t!==this.patrol)if(this.patrol=t,Ne.setPlayerMode(t),ms(),this._setNear(null),t)this._savedCam={pos:this.mgr.camera.position.toArray(),target:this.mgr.controls.target.toArray()},this.mgr.controls.autoRotate=!1,this.mgr.controls.enabled=!1,this.tour&&(this.tour=!1,tt.tour=!1),this.player.begin();else{this.player.active=!1;const e=this._savedCam||kr[this.view]||kr.overview;this.mgr.flyTo(e.pos,e.target,1.2,()=>{this.mgr.controls.enabled=!0})}}_setNear(t){t!==this._nearId&&(this._nearId=t,g1(t))}setSurveillance(t,e){this.surRenderer||(this.surRenderer=new lm({canvas:t,antialias:!1,powerPreference:"low-power"}),this.surRenderer.toneMapping=gu,this.surRenderer.toneMappingExposure=1.05,this.surCamera=new _n(52,16/9,.1,600)),this.surCanvas=t,this.surCamKey=e||this.surCamKey,this._surResize(),this.surActive=!0}stopSurveillance(){this.surActive=!1,this.surRenderer&&(this.surRenderer.dispose(),this.surRenderer=null)}setSurCam(t){Zl[t]&&(this.surCamKey=t)}_surResize(){const t=this.surCanvas.clientWidth||268,e=this.surCanvas.clientHeight||150;this.surRenderer.setSize(t,e,!1),this.surCamera.aspect=t/e,this.surCamera.updateProjectionMatrix()}setView(t){const e=kr[t];e&&(this.patrol&&this.setPatrolMode(!1),this.view=t,this.tour=!1,this.mgr.controls.autoRotate=!1,this.mgr.flyTo(e.pos,e.target,1.8))}setTour(t){t&&this.patrol&&this.setPatrolMode(!1),this.tour=t,this.mgr.controls.autoRotate=t,this.mgr.controls.autoRotateSpeed=.6,t&&this.mgr.flyTo(kr.overview.pos,kr.overview.target,1.4)}start(){let t=performance.now();const e=i=>{this._raf=requestAnimationFrame(e);const s=Math.min(.05,(i-t)/1e3);t=i,this._update(s),this.mgr.update(s),this.mgr.render()};this._raf=requestAnimationFrame(e)}_update(t){Ne.update(t);const e=Ne,i=e.time.hour,{daylight:s,night:r}=this.sky.update(i,e.weather);this.sky.updateRain(t),this.mgr.renderer.toneMappingExposure=.95+s*.15,this._wet=So.lerp(this._wet||0,e.weather==="rain"?1:0,Math.min(1,t*.8)),this.terrain.ground.material.roughness=1-this._wet*.65,this.terrain.roadMat.roughness=.9-this._wet*.62,this.terrain.puddles.visible=this._wet>.2,this.ghA.update(e.gh,e.env.soil,t,r,this.view==="greenhouse"?e.soilSensor:null),this.ghB.update({shadeDeploy:e.gh.shadeDeploy*.8,lightsOn:e.gh.lightsOn,fansOn:!1,irrigating:!1},e.env.soil,t,r),this.garden.update(e.env.soil,e.garden.sprinklersOn,e.garden.bugsOn,t),this.props.anemometer&&(this.props.anemometer.rotation.y+=t*(e.weather==="rain"?9:e.weather==="cloudy"?4:1.5));for(const c of this.terrain.lamps)c.material.emissiveIntensity=r*2.2;const o=e.worker;if(this.patrol){if(this.player.blocked=!!tt.modal,this.player.update(t),++this._tick%3===0&&!tt.modal){let c=null,h=1/0;for(const f of Nu){const d=this.workerPos.x-f.pos[0],g=this.workerPos.z-f.pos[2],_=d*d+g*g;_<f.radius*f.radius&&_<h&&(h=_,c=f.id)}this._setNear(c)}}else if(o.state==="walk"){const c=o.targetX-this.workerPos.x,h=o.targetZ-this.workerPos.z,f=Math.hypot(c,h);if(f<.55)Ne.onArrive();else{const d=Math.min(f,t*2.4);this.workerPos.x+=c/f*d,this.workerPos.z+=h/f*d,this.worker.mesh.rotation.y=Math.atan2(c,h)}}this.worker.mesh.position.set(this.workerPos.x,0,this.workerPos.z),this._t+=t;const a=this.patrol?this.player.moving:o.state==="walk",l=!this.patrol&&o.state==="work",u=a?Math.sin(this._t*9)*.7:l?Math.sin(this._t*7)*1.1:Math.sin(this._t*1.6)*.08;if(this.worker.arms[0].rotation.x=u,this.worker.arms[1].rotation.x=-u*(l?1.4:1),this.worker.legs.position.y=a?Math.abs(Math.sin(this._t*9))*.05:0,this.worker.mesh.rotation.y+=l?Math.sin(this._t*2)*.01:0,this.surActive&&this.surRenderer&&!this.patrol&&(this.surFrames++,this.surFrames%5===0)){const c=Zl[this.surCamKey]||Zl["01"];this.surCamera.position.set(...c.pos),this.surCamera.lookAt(c.look[0],c.look[1],c.look[2]),this.surRenderer.render(this.scene,this.surCamera)}}dispose(){cancelAnimationFrame(this._raf),this.player.destroy(),this.mgr.renderer.dispose()}}function J1(){const n=bs(typeof window<"u"?window.innerWidth:1440),t=bs(typeof window<"u"?window.innerHeight:900),e=()=>{n.value=window.innerWidth,t.value=window.innerHeight};yr(()=>window.addEventListener("resize",e)),Mr(()=>window.removeEventListener("resize",e));const i=vn(()=>n.value<900?"mobile":n.value<1280?"tablet":"desktop");return{width:n,height:t,mode:i,isMobile:vn(()=>i.value==="mobile"),isTablet:vn(()=>i.value==="tablet"),isDesktop:vn(()=>i.value==="desktop")}}const He=(n,t)=>{const e=n.__vccOpts||n;for(const[i,s]of t)e[i]=s;return e},Q1={class:"topbar"},tE={class:"tabs"},eE=["onClick"],nE={class:"right"},iE={class:"wx"},sE={class:"clock"},rE={class:"time"},oE={class:"date"},aE={__name:"TopBar",setup(n){const t=[{key:"overview",label:"园区总览"},{key:"greenhouse",label:"智慧温室"},{key:"garden",label:"共享菜园"}],e={sunny:"☀",cloudy:"☁",rain:"☂"},i={sunny:"晴",cloudy:"多云",rain:"降雨"};return(s,r)=>(kt(),Vt("header",Q1,[r[0]||(r[0]=cp('<div class="brand" data-v-3607877d><svg width="30" height="30" viewBox="0 0 32 32" class="logo" data-v-3607877d><circle cx="16" cy="16" r="14" fill="none" stroke="#4be3b4" stroke-width="1.6" data-v-3607877d></circle><path d="M16 24c0-6 2-10 7-12-1 6-3 10-7 12zM16 24c0-4-1.5-7-5-8.5.8 4.5 2.2 7 5 8.5z" fill="#4be3b4" data-v-3607877d></path></svg><div data-v-3607877d><div class="title" data-v-3607877d>智慧农业 · 数字孪生</div><div class="sub" data-v-3607877d>SMART AGRICULTURE DIGITAL TWIN</div></div></div>',1)),R("nav",tE,[(kt(),Vt(he,null,xn(t,o=>R("button",{key:o.key,class:Jt({on:Z(tt).view===o.key}),onClick:a=>Z(dm)(o.key)},yt(o.label),11,eE)),64))]),R("div",nE,[R("span",iE,yt(e[Z(tt).snap.weather])+" "+yt(Z(tt).snap.env.temp.toFixed(1))+"°C "+yt(i[Z(tt).snap.weather]),1),R("div",sE,[R("div",rE,yt(Z(tt).snap.clock),1),R("div",oE,yt(Z(tt).snap.dayStr),1)])])]))}},lE=He(aE,[["__scopeId","data-v-3607877d"]]),cE={class:"timebar"},uE=["title"],hE={class:"speeds"},fE=["onClick"],dE={class:"now"},pE={key:0,class:"tag"},mE={__name:"TimeControl",setup(n){return(t,e)=>(kt(),Vt("div",cE,[R("button",{class:"pp",title:Z(tt).snap.paused?"继续时间":"暂停时间",onClick:e[0]||(e[0]=(...i)=>Z(vr)&&Z(vr)(...i))},yt(Z(tt).snap.paused?"▶":"⏸"),9,uE),R("div",hE,[(kt(!0),Vt(he,null,xn(Z(tt).speeds,i=>(kt(),Vt("button",{key:i,class:Jt({on:Z(tt).snap.speed===i&&!Z(tt).snap.paused}),onClick:s=>Z(mm)(i)},yt(Z(tt).speedLabels[i]),11,fE))),128))]),R("div",dE,[e[1]||(e[1]=Yt(" 仿真时间 ",-1)),R("b",null,yt(Z(tt).snap.dayStr)+" "+yt(Z(tt).snap.clock),1),Z(tt).snap.speed>=600?(kt(),Vt("span",pE,"≈ 每小时 "+yt(Z(tt).snap.speed>=3600?"1 秒":"6 秒"),1)):Bn("",!0)]),e[2]||(e[2]=R("div",{class:"hint"},"加速观察：遮阳定时开合 · 补光触发 · 浇水 · 作物 7 天生长周期 · 除草",-1))]))}},gE=He(mE,[["__scopeId","data-v-f4fc756e"]]),_E={class:"rail"},vE={class:"stat"},xE={class:"val"},yE={class:"stat"},ME={class:"val"},SE={class:"val"},wE={__name:"StatRail",setup(n){return(t,e)=>(kt(),Vt("aside",_E,[R("div",vE,[e[3]||(e[3]=R("div",{class:"ic green"},[R("svg",{viewBox:"0 0 24 24",width:"20",height:"20"},[R("path",{d:"M12 21c0-7 2-12 8-14-1 7-3 12-8 14zM12 21c0-5-1.5-8.5-5-10 .8 5.5 2 8.5 5 10z",fill:"currentColor"})])],-1)),R("div",null,[e[2]||(e[2]=R("div",{class:"lab"},"今日产量",-1)),R("div",xE,[Yt(yt(Z(tt).snap.stats.todayYield.toLocaleString()),1),e[1]||(e[1]=R("span",{class:"unit"},"kg",-1))])])]),R("div",yE,[e[6]||(e[6]=R("div",{class:"ic blue"},[R("svg",{viewBox:"0 0 24 24",width:"20",height:"20"},[R("circle",{cx:"12",cy:"12",r:"4",fill:"none",stroke:"currentColor","stroke-width":"2"}),R("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round"})])],-1)),R("div",null,[e[5]||(e[5]=R("div",{class:"lab"},"设备在线率",-1)),R("div",ME,[Yt(yt(Z(tt).snap.stats.onlineRate),1),e[4]||(e[4]=R("span",{class:"unit"},"%",-1))])])]),R("div",{class:Jt(["stat",{alert:Z(tt).snap.stats.alerts>0}])},[e[9]||(e[9]=R("div",{class:"ic amber"},[R("svg",{viewBox:"0 0 24 24",width:"20",height:"20"},[R("path",{d:"M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6z",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linejoin":"round"}),R("path",{d:"M10 19a2 2 0 0 0 4 0",stroke:"currentColor","stroke-width":"2"})])],-1)),R("div",null,[e[8]||(e[8]=R("div",{class:"lab"},"待确认告警",-1)),R("div",SE,[Yt(yt(Z(tt).snap.stats.alerts),1),e[7]||(e[7]=R("span",{class:"unit"},"条",-1)),Z(tt).snap.stats.alerts?(kt(),Vt("button",{key:0,class:"ack",onClick:e[0]||(e[0]=(...i)=>Z(sr)&&Z(sr)(...i))},"确认")):Bn("",!0)])])],2)]))}},EE=He(wE,[["__scopeId","data-v-58d97bae"]]),bE={class:"panel"},TE={class:"env"},AE={class:"cell"},CE={class:"v"},RE={class:"cell"},PE={class:"v"},LE={class:"cell"},DE={class:"v"},IE={class:"cell"},UE={class:"v"},NE={class:"v"},OE={class:"thr"},FE={class:"cell"},BE={class:"v"},zE={class:"sensor"},kE={class:"sitem"},HE={class:"sitem"},VE={class:"sitem"},GE={class:"sitem"},WE={class:"sitem bat"},XE={__name:"EnvPanel",setup(n){const t=(e,i=1)=>Number(e).toFixed(i);return(e,i)=>(kt(),Vt("section",bE,[i[19]||(i[19]=R("div",{class:"panel-head"},"园区环境",-1)),R("div",TE,[R("div",AE,[i[1]||(i[1]=R("span",{class:"k"},"温度",-1)),R("span",CE,[Yt(yt(t(Z(tt).snap.env.temp)),1),i[0]||(i[0]=R("i",null,"°C",-1))])]),R("div",RE,[i[3]||(i[3]=R("span",{class:"k"},"湿度",-1)),R("span",PE,[Yt(yt(t(Z(tt).snap.env.humidity,0)),1),i[2]||(i[2]=R("i",null,"%",-1))])]),R("div",LE,[i[5]||(i[5]=R("span",{class:"k"},"CO₂",-1)),R("span",DE,[Yt(yt(t(Z(tt).snap.env.co2,0)),1),i[4]||(i[4]=R("i",null,"ppm",-1))])]),R("div",IE,[i[7]||(i[7]=R("span",{class:"k"},"光照",-1)),R("span",UE,[Yt(yt(t(Z(tt).snap.env.lux/1e3,1)),1),i[6]||(i[6]=R("i",null,"klux",-1))])]),R("div",{class:Jt(["cell",{hot:Z(tt).snap.env.soil<Z(tt).snap.rules.water.soilLow}])},[i[9]||(i[9]=R("span",{class:"k"},"土壤湿度",-1)),R("span",NE,[Yt(yt(t(Z(tt).snap.env.soil,0)),1),i[8]||(i[8]=R("i",null,"%",-1))]),R("span",OE,"阈值 "+yt(Z(tt).snap.rules.water.soilLow)+"%",1)],2),R("div",FE,[i[11]||(i[11]=R("span",{class:"k"},"棚内温度",-1)),R("span",BE,[Yt(yt(t(Z(tt).snap.gh.temp)),1),i[10]||(i[10]=R("i",null,"°C",-1))])])]),R("div",zE,[i[18]||(i[18]=R("span",{class:"stitle"},[R("i",{class:"sdot"}),Yt("土壤传感器 #S-01 · 温室内")],-1)),R("span",kE,[i[12]||(i[12]=Yt("土温 ",-1)),R("b",null,yt(t(Z(tt).snap.soilSensor.temp))+"°C",1)]),R("span",HE,[i[13]||(i[13]=Yt("含水 ",-1)),R("b",{class:Jt({hot:Z(tt).snap.soilSensor.moisture<Z(tt).snap.rules.water.soilLow})},yt(t(Z(tt).snap.soilSensor.moisture,0))+"%",3)]),R("span",VE,[i[14]||(i[14]=Yt("EC ",-1)),R("b",null,yt(t(Z(tt).snap.soilSensor.ec)),1),i[15]||(i[15]=R("i",null,"mS/cm",-1))]),R("span",GE,[i[16]||(i[16]=Yt("pH ",-1)),R("b",null,yt(t(Z(tt).snap.soilSensor.ph)),1)]),R("span",WE,[i[17]||(i[17]=Yt("电量 ",-1)),R("b",null,yt(t(Z(tt).snap.soilSensor.battery,0))+"%",1)])])]))}},xm=He(XE,[["__scopeId","data-v-4af36006"]]),$E={class:"panel crop-panel"},YE={class:"panel-head"},qE={class:"sub-r"},jE={class:"crop-tools"},KE=["value"],ZE={class:"crop-rows"},JE={class:"rno"},QE={class:"rstage"},tb={class:"rbar"},eb={class:"rpct"},nb=["title","onClick"],ib={__name:"CropPanel",setup(n){const t=vn(()=>(tt.snap.gh.rows||[]).map(o=>({...o,ticks:xs[Ze[o.type].stages.length].slice(1,-1)}))),e=vn(()=>t.value.filter(o=>o.ripe).length),i=vn(()=>t.value.length?Math.round(t.value.reduce((o,a)=>o+a.g,0)/t.value.length*100):0),s=[0,25,50,75,100],r=bs(50);return(o,a)=>(kt(),Vt("section",$E,[R("div",YE,[a[3]||(a[3]=Yt("温室作物周期 ",-1)),R("span",qE,[Yt("3 品种 · 平均 "+yt(i.value)+"%",1),e.value?(kt(),Vt(he,{key:0},[Yt(" · 待采收 "+yt(e.value)+" 行",1)],64)):Bn("",!0)])]),R("div",jE,[Qn(R("select",{"onUpdate:modelValue":a[0]||(a[0]=l=>r.value=l),class:"crop-select","aria-label":"选择生长进度"},[(kt(),Vt(he,null,xn(s,l=>R("option",{key:l,value:l},yt(l)+"%",9,KE)),64))],512),[[n_,r.value,void 0,{number:!0}]]),R("button",{class:"crop-btn",onClick:a[1]||(a[1]=l=>t.value.forEach(u=>Z(Wf)(u.i,r.value)))},"设置全部进度"),R("button",{class:"crop-btn primary",onClick:a[2]||(a[2]=l=>Z(y1)())},"⚡ 一键全部成熟")]),R("div",ZE,[(kt(!0),Vt(he,null,xn(t.value,l=>(kt(),Vt("div",{key:l.i,class:Jt(["crop-row",{ripe:l.ripe}])},[R("span",JE,yt(String(l.i).padStart(2,"0")),1),R("span",{class:"rname",style:ys({color:l.color})},yt(l.icon)+" "+yt(l.name),5),R("span",QE,yt(l.stage),1),R("div",tb,[R("i",{style:ys({width:(l.g*100).toFixed(1)+"%",background:l.ripe?"var(--warn)":l.color})},null,4),(kt(!0),Vt(he,null,xn(l.ticks,(u,c)=>(kt(),Vt("em",{key:c,style:ys({left:(u*100).toFixed(1)+"%"})},null,4))),128))]),R("span",eb,yt(l.ripe?"待采收":Math.round(l.g*100)+"%"),1),R("button",{class:"row-ripe",title:`让第 ${l.i} 行${l.name}立即成熟`,onClick:u=>Z(Wf)(l.i,1)},"⚡",8,nb)],2))),128))]),a[4]||(a[4]=R("div",{class:"crop-foot"},[R("span",null,"周期 生菜 3.5天 / 黄瓜 5天 / 番茄 7天（仿真时间）"),R("span",null,"⚡ 手动干预成熟；园丁随后采收并换茬")],-1))]))}},ym=He(ib,[["__scopeId","data-v-aa69056c"]]),sb={class:"panel"},rb={class:"panel-head"},ob={class:"sub-r"},ab={class:"garden"},lb={class:"donut"},cb={viewBox:"0 0 70 70",width:"70",height:"70"},ub=["stroke-dasharray"],hb={x:"35",y:"33","text-anchor":"middle",class:"dn"},fb={class:"grow"},db={class:"row"},pb={class:"row"},mb={class:"row"},gb={class:"amber"},_b={class:"row"},vb={__name:"GardenPanel",setup(n){return(t,e)=>(kt(),Vt("section",sb,[R("div",rb,[e[0]||(e[0]=Yt("共享菜园",-1)),R("span",ob,"灌溉 "+yt(Z(tt).snap.garden.sprinklersOn?"进行中":"定时 06:00/18:00"),1)]),R("div",ab,[R("div",lb,[(kt(),Vt("svg",cb,[e[1]||(e[1]=R("circle",{cx:"35",cy:"35",r:"28",fill:"none",stroke:"rgba(143,180,217,0.18)","stroke-width":"7"},null,-1)),R("circle",{cx:"35",cy:"35",r:"28",fill:"none",stroke:"#4be3b4","stroke-width":"7","stroke-linecap":"round","stroke-dasharray":`${Z(tt).snap.garden.claimed/Z(tt).snap.garden.total*176} 176`,transform:"rotate(-90 35 35)"},null,8,ub),R("text",hb,yt(Z(tt).snap.garden.claimed),1),e[2]||(e[2]=R("text",{x:"35",y:"46","text-anchor":"middle",class:"dl"},"已认领",-1))]))]),R("div",fb,[R("div",db,[e[3]||(e[3]=R("span",null,"地块总数",-1)),R("b",null,yt(Z(tt).snap.garden.total)+" 块",1)]),R("div",pb,[e[4]||(e[4]=R("span",null,"已认领",-1)),R("b",null,yt(Z(tt).snap.garden.claimed)+" 块",1)]),R("div",mb,[e[5]||(e[5]=R("span",null,"待认领",-1)),R("b",gb,yt(Z(tt).snap.garden.total-Z(tt).snap.garden.claimed)+" 块",1)]),R("div",_b,[e[6]||(e[6]=R("span",null,"杂草",-1)),R("b",{class:Jt({amber:Z(tt).snap.garden.weeds>=Z(tt).snap.rules.weed.alertCount})},yt(Z(tt).snap.garden.weeds)+" 株",3)])])])]))}},Mm=He(vb,[["__scopeId","data-v-3f6d5533"]]),xb=["width","height"],yb=["d","fill"],Mb=["d","stroke"];function eu(n,t,e){if(!n||n.length<2)return{line:"",area:""};const i=Math.max(...n),s=Math.min(...n),r=i-s||1,o=n.map((u,c)=>[c/(n.length-1)*(t-4)+2,e-3-(u-s)/r*(e-8)]),a=o.map((u,c)=>`${c?"L":"M"}${u[0].toFixed(1)},${u[1].toFixed(1)}`).join(""),l=`${a}L${o[o.length-1][0].toFixed(1)},${e-1}L${o[0][0].toFixed(1)},${e-1}Z`;return{line:a,area:l}}const Sb={methods:{path:eu}},wb=Object.assign(Sb,{__name:"SparkLine",props:{data:{type:Array,default:()=>[]},color:{type:String,default:"#4be3b4"},width:{type:Number,default:120},height:{type:Number,default:34}},setup(n){return(t,e)=>(kt(),Vt("svg",{width:n.width,height:n.height,class:"spark","aria-hidden":"true"},[R("path",{d:eu(n.data,n.width,n.height).area,fill:n.color,opacity:"0.14"},null,8,yb),R("path",{d:eu(n.data,n.width,n.height).line,stroke:n.color,fill:"none","stroke-width":"1.6","stroke-linecap":"round"},null,8,Mb)],8,xb))}}),Qf=He(wb,[["__scopeId","data-v-d27a70fa"]]),Eb={class:"panel"},bb={class:"util"},Tb={class:"uline"},Ab={class:"uinfo"},Cb={class:"v"},Rb={class:"uline"},Pb={class:"uinfo"},Lb={class:"v"},Db={class:"uline yield"},Ib={class:"uinfo"},Ub={class:"v mini"},Nb={class:"bars"},Ob={__name:"UtilityPanel",setup(n){return(t,e)=>(kt(),Vt("section",Eb,[e[6]||(e[6]=R("div",{class:"panel-head"},[Yt("今日水电"),R("span",{class:"sub-r"},"近 24h 趋势")],-1)),R("div",bb,[R("div",Tb,[R("div",Ab,[e[1]||(e[1]=R("span",{class:"k"},"用电量",-1)),R("span",Cb,[Yt(yt(Math.round(Z(tt).snap.stats.power).toLocaleString()),1),e[0]||(e[0]=R("i",null,"kWh",-1))])]),se(Qf,{data:Z(tt).snap.series.power24,color:"#4be3b4",width:120,height:30},null,8,["data"])]),R("div",Rb,[R("div",Pb,[e[3]||(e[3]=R("span",{class:"k"},"用水量",-1)),R("span",Lb,[Yt(yt(Math.round(Z(tt).snap.stats.water)),1),e[2]||(e[2]=R("i",null,"m³",-1))])]),se(Qf,{data:Z(tt).snap.series.water24,color:"#54a5e6",width:120,height:30},null,8,["data"])]),R("div",Db,[R("div",Ib,[e[5]||(e[5]=R("span",{class:"k"},"近 7 日产量",-1)),R("span",Ub,[Yt(yt(Z(tt).snap.series.yield7[6]||0),1),e[4]||(e[4]=R("i",null,"kg/日",-1))])]),R("div",Nb,[(kt(!0),Vt(he,null,xn(Z(tt).snap.series.yield7,(i,s)=>(kt(),Vt("span",{key:s,style:ys({height:i/Math.max(...Z(tt).snap.series.yield7)*100+"%"})},null,4))),128))])])])]))}},Sm=He(Ob,[["__scopeId","data-v-d898ca19"]]),Fb={class:"dock"},Bb={__name:"BottomBar",setup(n){return(t,e)=>(kt(),Vt("footer",Fb,[se(xm),se(ym),se(Mm),se(Sm)]))}},zb=He(Bb,[["__scopeId","data-v-3b50fc88"]]),kb={class:"events"},Hb={class:"t"},Vb={class:"m"},Gb={__name:"EventPanel",setup(n){return(t,e)=>(kt(),Vt("div",kb,[(kt(!0),Vt(he,null,xn(Z(tt).snap.events,(i,s)=>(kt(),Vt("div",{key:s,class:Jt(["item",i.level])},[R("span",Hb,yt(i.t),1),R("span",Vb,yt(i.text),1)],2))),128))]))}},wm=He(Gb,[["__scopeId","data-v-f66020f1"]]),Wb={class:"lhead"},Xb={class:"cnt"},$b={__name:"EventLog",setup(n){return(t,e)=>(kt(),Vt("aside",{class:Jt(["log",{lowered:Z(tt).video}])},[R("div",Wb,[e[0]||(e[0]=R("span",null,"智能联动事件",-1)),R("span",Xb,yt(Z(tt).snap.events.length),1)]),se(wm)],2))}},Yb=He($b,[["__scopeId","data-v-9422e5cd"]]),qb={class:"dev-controls"},jb=["onClick"],Kb={class:"di"},Zb={class:"st"},Jb={class:"wk"},Qb={__name:"DeviceControls",props:{views:{type:Array,default:null}},setup(n){const t={greenhouse:[{key:"lights",label:"补光灯",icon:"💡",on:()=>tt.snap.gh.lightsOn},{key:"fans",label:"风机",icon:"🌀",on:()=>tt.snap.gh.fansOn},{key:"spray",label:"喷淋",icon:"💧",on:()=>tt.snap.gh.irrigating},{key:"shade",label:"遮阳",icon:"🁍",on:()=>tt.snap.gh.shadeDeploy>.5}],garden:[{key:"gardenSpray",label:"喷灌",icon:"💦",on:()=>tt.snap.garden.sprinklersOn},{key:"bugs",label:"灭虫灯",icon:"🪲",on:()=>tt.snap.garden.bugsOn}]},e=n,i=vn(()=>(e.views||[tt.view]).flatMap(r=>t[r]||[])),s=vn(()=>(e.views||[tt.view]).includes("garden"));return(r,o)=>(kt(),Vt("div",qb,[R("button",{class:"dc reset",onClick:o[0]||(o[0]=(...a)=>Z(Vf)&&Z(Vf)(...a))},"⟲ 视角复位"),(kt(!0),Vt(he,null,xn(i.value,a=>(kt(),Vt("button",{key:a.key,class:Jt(["dc",{active:a.on(),manual:Z(tt).snap.manual[a.key]!==null}]),onClick:l=>Z(gm)(a.key,a.on())},[R("span",Kb,yt(a.icon),1),Yt(yt(a.label)+" ",1),R("span",Zb,yt(Z(tt).snap.manual[a.key]===null?"自动":Z(tt).snap.manual[a.key]?"强制开":"强制关"),1)],10,jb))),128)),s.value?(kt(),Vt("button",{key:0,class:"dc action",onClick:o[1]||(o[1]=(...a)=>Z(Gf)&&Z(Gf)(...a))},"🌿 派园丁除草")):Bn("",!0),R("span",Jb,[R("i",{class:Jt(["wdot",Z(tt).snap.worker.state])},null,2),Yt("园丁："+yt(Z(tt).snap.worker.task||"园区环线巡逻"),1)])]))}},Em=He(Qb,[["__scopeId","data-v-31352f44"]]),tT={class:"chips-top"},eT={key:0,class:"toolbar"},nT={key:1,class:"worker-pill"},iT={__name:"ViewToolbar",setup(n){return(t,e)=>(kt(),Vt(he,null,[R("div",tT,[R("button",{class:Jt(["chipbtn",{on:Z(tt).patrol}]),onClick:e[0]||(e[0]=(...i)=>Z(Ia)&&Z(Ia)(...i))},"🚶 巡园模式",2),R("button",{class:Jt(["chipbtn",{on:Z(tt).tour}]),onClick:e[1]||(e[1]=(...i)=>Z(Da)&&Z(Da)(...i))},"◎ 园区巡游",2),R("button",{class:Jt(["chipbtn",{on:Z(tt).video}]),onClick:e[2]||(e[2]=(...i)=>Z(Hf)&&Z(Hf)(...i))},"🖥 监控模拟",2)]),Z(tt).view!=="overview"&&!Z(tt).patrol?(kt(),Vt("div",eT,[se(Em)])):(kt(),Vt("div",nT,[Z(tt).patrol?(kt(),Vt(he,{key:0},[e[3]||(e[3]=R("span",{class:"wdot walk"},null,-1)),e[4]||(e[4]=Yt(" 巡园中：WASD 移动 · 按住左键转视角 · E 互动设备 ",-1))],64)):(kt(),Vt(he,{key:1},[R("span",{class:Jt(["wdot",Z(tt).snap.worker.state])},null,2),Yt(" 园丁："+yt(Z(tt).snap.worker.task||"园区环线巡逻"),1)],64))]))],64))}},sT=He(iT,[["__scopeId","data-v-8d06b3fd"]]),rT={class:"tabs"},oT=["onClick"],aT={class:"feed"},lT={class:"cname"},cT={class:"ts"},uT={__name:"VideoPanel",props:{fluid:{type:Boolean,default:!1}},setup(n){const t=[{id:"01",name:"温室正面"},{id:"02",name:"田间监控"}],e=bs(null),i=vn(()=>{var s;return((s=t.find(r=>r.id===tt.surCam))==null?void 0:s.name)||""});return yr(()=>v1(e.value)),Mr(()=>x1()),(s,r)=>(kt(),Vt("div",{class:Jt(["cam",{fluid:n.fluid}])},[R("div",rT,[(kt(),Vt(he,null,xn(t,o=>R("button",{key:o.id,class:Jt({on:Z(tt).surCam===o.id}),onClick:a=>Z(_1)(o.id)},yt(o.id)+" "+yt(o.name),11,oT)),64))]),R("div",aT,[R("canvas",{ref_key:"canvas",ref:e,class:"live"},null,512),r[0]||(r[0]=R("div",{class:"scan"},null,-1)),r[1]||(r[1]=R("div",{class:"noise"},null,-1)),r[2]||(r[2]=R("span",{class:"rec"},[R("i"),Yt("LIVE")],-1)),R("span",lT,"CAM "+yt(Z(tt).surCam)+" · "+yt(i.value),1),r[3]||(r[3]=R("span",{class:"sig"},"▮▮▮▯",-1)),R("span",cT,yt(Z(tt).snap.dayStr)+" "+yt(Z(tt).snap.clock),1),r[4]||(r[4]=R("div",{class:"crosshair"},null,-1))]),r[5]||(r[5]=R("div",{class:"foot"},[R("span",null,"接入直播"),R("span",null,"录像"),R("span",null,"标定"),R("span",null,"设置")],-1))],2))}},bm=He(uT,[["__scopeId","data-v-a60213ee"]]),hT={key:0,class:"near-pill"},fT={class:"nicon"},dT={class:"nname"},pT={class:"nact"},mT={__name:"NearHintPill",setup(n){const t=()=>Nu.find(e=>e.id===tt.nearId);return(e,i)=>(kt(),$a(U0,{name:"pill"},{default:Ud(()=>[Z(tt).patrol&&t()&&!Z(tt).modal?(kt(),Vt("div",hT,[i[1]||(i[1]=R("span",{class:"ndot"},null,-1)),R("span",fT,yt(t().icon),1),R("span",dT,yt(t().name),1),i[2]||(i[2]=R("span",{class:"nkey"},"E",-1)),R("span",pT,yt(t().readonly?"查看数据":"调整参数"),1),R("button",{class:"nclick",onClick:i[0]||(i[0]=s=>Z(pm)(t().id))},"互动")])):Bn("",!0)]),_:1}))}},gT=He(mT,[["__scopeId","data-v-294712e9"]]),_T={class:"modal"},vT={class:"head"},xT={class:"icon"},yT={class:"ht"},MT={class:"name"},ST={class:"sub"},wT={class:"reads"},ET={class:"rk"},bT={class:"rv"},TT={key:0,class:"ctrls"},AT={class:"cl"},CT=["onClick"],RT={__name:"DeviceModal",setup(n){const t=vn(()=>Nu.find(o=>o.id===tt.modal)||null),e=vn(()=>t.value?j1(t.value.id,tt.snap):[]),i=vn(()=>t.value?t.value.keys.map(o=>({key:o,...q1[o]})):[]),s=o=>tt.snap.manual[o]===null?"自动":tt.snap.manual[o]?"强制开":"强制关",r=o=>{o.code==="Escape"&&ms()};return yr(()=>window.addEventListener("keydown",r)),Mr(()=>window.removeEventListener("keydown",r)),(o,a)=>t.value?(kt(),Vt("div",{key:0,class:"mask",onClick:a[1]||(a[1]=cc((...l)=>Z(ms)&&Z(ms)(...l),["self"]))},[R("div",_T,[R("div",vT,[R("span",xT,yt(t.value.icon),1),R("div",yT,[R("div",MT,yt(t.value.name),1),R("div",ST,yt(t.value.readonly?"实时监测 · 只读":"智能联动 · 可手动接管"),1)]),R("button",{class:"close",onClick:a[0]||(a[0]=(...l)=>Z(ms)&&Z(ms)(...l))},"✕")]),R("div",wT,[(kt(!0),Vt(he,null,xn(e.value,([l,u])=>(kt(),Vt("div",{key:l,class:"r"},[R("span",ET,yt(l),1),R("span",bT,yt(u),1)]))),128))]),i.value.length?(kt(),Vt("div",TT,[a[2]||(a[2]=R("div",{class:"ct"},"设备接管",-1)),(kt(!0),Vt(he,null,xn(i.value,l=>(kt(),Vt("div",{key:l.key,class:"crow"},[R("span",AT,yt(l.icon)+" "+yt(l.label),1),R("span",{class:Jt(["cs",{on:l.on(Z(tt).snap)}])},yt(l.on(Z(tt).snap)?"运行中":"待机"),3),R("button",{class:Jt(["cb",{manual:Z(tt).snap.manual[l.key]!==null}]),onClick:u=>Z(gm)(l.key,l.on(Z(tt).snap))},yt(s(l.key)),11,CT)]))),128)),a[3]||(a[3]=R("div",{class:"tip"},"点击循环切换：自动 → 强制开 → 强制关；操作已写入联动事件流",-1))])):Bn("",!0),a[4]||(a[4]=R("div",{class:"foot"},[R("span",{class:"esc"},"Esc 关闭"),R("span",{class:"live"},"农场继续运行")],-1))])])):Bn("",!0)}},PT=He(RT,[["__scopeId","data-v-24e0faa8"]]),LT={class:"m-top"},DT={class:"row1"},IT={class:"meta"},UT={class:"wx"},NT={class:"clk"},OT={class:"m-tabs"},FT=["onClick"],BT={__name:"MobileHeader",setup(n){const t=[{key:"overview",label:"园区总览"},{key:"greenhouse",label:"智慧温室"},{key:"garden",label:"共享菜园"}],e={sunny:"☀",cloudy:"☁",rain:"☂"};return(i,s)=>(kt(),Vt("header",LT,[R("div",DT,[s[1]||(s[1]=cp('<div class="brand" data-v-96086e8f><svg width="22" height="22" viewBox="0 0 32 32" class="logo" data-v-96086e8f><circle cx="16" cy="16" r="14" fill="none" stroke="#4be3b4" stroke-width="1.8" data-v-96086e8f></circle><path d="M16 24c0-6 2-10 7-12-1 6-3 10-7 12zM16 24c0-4-1.5-7-5-8.5.8 4.5 2.2 7 5 8.5z" fill="#4be3b4" data-v-96086e8f></path></svg><span class="bt" data-v-96086e8f>智慧农业 · 数字孪生</span></div>',1)),R("div",IT,[R("span",UT,yt(e[Z(tt).snap.weather])+" "+yt(Z(tt).snap.env.temp.toFixed(0))+"°C",1),R("span",NT,[Yt(yt(Z(tt).snap.clock),1),R("i",null,yt(Z(tt).snap.dayStr),1)]),R("button",{class:"pp",onClick:s[0]||(s[0]=(...r)=>Z(vr)&&Z(vr)(...r))},yt(Z(tt).snap.paused?"▶":"⏸"),1)])]),R("nav",OT,[(kt(),Vt(he,null,xn(t,r=>R("button",{key:r.key,class:Jt({on:Z(tt).view===r.key}),onClick:o=>Z(dm)(r.key)},yt(r.label),11,FT)),64))])]))}},zT=He(BT,[["__scopeId","data-v-96086e8f"]]),kT={class:"panel"},HT={class:"dev"},VT={class:"devrow"},GT={class:"dnums"},WT={class:"devrow"},XT={class:"dnums"},$T={class:"devrow"},YT={class:"chips"},qT={class:"devrow"},jT={class:"chips"},KT={__name:"DevicePanel",setup(n){return(t,e)=>(kt(),Vt("section",kT,[e[12]||(e[12]=R("div",{class:"panel-head"},[Yt("设备运行"),R("span",{class:"sub-r"},"共 195 台")],-1)),R("div",HT,[R("div",VT,[e[4]||(e[4]=R("span",{class:"dic sensors"},"监测",-1)),R("div",GT,[R("span",null,[e[0]||(e[0]=R("i",{class:"g"},null,-1)),Yt("运行 "+yt(Z(tt).snap.devices.sensors.run),1)]),R("span",null,[e[1]||(e[1]=R("i",{class:"b"},null,-1)),Yt("待机 "+yt(Z(tt).snap.devices.sensors.idle),1)]),R("span",null,[e[2]||(e[2]=R("i",{class:"a"},null,-1)),Yt("告警 "+yt(Z(tt).snap.devices.sensors.warn),1)]),R("span",null,[e[3]||(e[3]=R("i",{class:"x"},null,-1)),Yt("离线 "+yt(Z(tt).snap.devices.sensors.off),1)])])]),R("div",WT,[e[9]||(e[9]=R("span",{class:"dic controls"},"控制",-1)),R("div",XT,[R("span",null,[e[5]||(e[5]=R("i",{class:"g"},null,-1)),Yt("运行 "+yt(Z(tt).snap.devices.controls.run),1)]),R("span",null,[e[6]||(e[6]=R("i",{class:"b"},null,-1)),Yt("待机 "+yt(Z(tt).snap.devices.controls.idle),1)]),R("span",null,[e[7]||(e[7]=R("i",{class:"a"},null,-1)),Yt("告警 "+yt(Z(tt).snap.devices.controls.warn),1)]),R("span",null,[e[8]||(e[8]=R("i",{class:"x"},null,-1)),Yt("离线 "+yt(Z(tt).snap.devices.controls.off),1)])])]),R("div",$T,[e[10]||(e[10]=R("span",{class:"dic status"},"温室",-1)),R("div",YT,[R("span",{class:Jt(["chip",{on:Z(tt).snap.gh.lightsOn}])},"补光灯",2),R("span",{class:Jt(["chip",{on:Z(tt).snap.gh.fansOn}])},"风机",2),R("span",{class:Jt(["chip",{on:Z(tt).snap.gh.irrigating}])},"喷淋",2),R("span",{class:Jt(["chip",{on:Z(tt).snap.gh.shadeDeploy>.5}])},"遮阳",2)])]),R("div",qT,[e[11]||(e[11]=R("span",{class:"dic status"},"田间",-1)),R("div",jT,[R("span",{class:Jt(["chip",{on:Z(tt).snap.garden.sprinklersOn}])},"喷灌",2),R("span",{class:Jt(["chip",{on:Z(tt).snap.garden.bugsOn}])},"灭虫灯",2)])])])]))}},ZT=He(KT,[["__scopeId","data-v-74724a54"]]),JT={class:"pchips"},QT={class:"pchip"},tA={class:"pchip"},eA={class:"pchip"},nA={class:"handle"},iA={class:"body"},sA={class:"segs"},rA=["onClick"],oA={class:"content"},aA={class:"ov"},lA={class:"cards"},cA={class:"card"},uA={class:"v green"},hA={class:"card"},fA={class:"v blue"},dA={class:"v amber"},pA={class:"linkrow"},mA={class:"wk"},gA={class:"panel ev"},_A={class:"panel-head"},vA={class:"sub-r"},xA={class:"ctrl"},yA={class:"crow"},MA=["onClick"],SA={class:"crow"},wA={__name:"MobileSheet",setup(n){const t=bs(!1),e=bs("overview"),i=[{k:"overview",label:"概览"},{k:"env",label:"环境"},{k:"crop",label:"作物"},{k:"garden",label:"菜园"},{k:"device",label:"设备"},{k:"util",label:"水电"},{k:"events",label:"事件"},{k:"ctrl",label:"控制"},{k:"sur",label:"监控"}],s=r=>e.value=r;return(r,o)=>(kt(),Vt("div",{class:Jt(["sheet",{open:t.value}])},[R("div",{class:"peek",onClick:o[0]||(o[0]=a=>t.value=!t.value)},[R("div",JT,[R("span",QT,[o[6]||(o[6]=Yt("产量 ",-1)),R("b",null,yt(Z(tt).snap.stats.todayYield.toLocaleString())+"kg",1)]),R("span",tA,[o[7]||(o[7]=Yt("在线 ",-1)),R("b",null,yt(Z(tt).snap.stats.onlineRate)+"%",1)]),R("span",{class:Jt(["pchip",{amber:Z(tt).snap.stats.alerts>0}])},[o[8]||(o[8]=Yt("告警 ",-1)),R("b",null,yt(Z(tt).snap.stats.alerts),1)],2),R("span",eA,[o[9]||(o[9]=Yt("土壤 ",-1)),R("b",null,yt(Z(tt).snap.env.soil.toFixed(0))+"%",1)])]),R("span",nA,yt(t.value?"收起 ▾":"数据 ▴"),1)]),Qn(R("div",iA,[R("div",sA,[(kt(),Vt(he,null,xn(i,a=>R("button",{key:a.k,class:Jt({on:e.value===a.k}),onClick:l=>s(a.k)},yt(a.label),11,rA)),64))]),R("div",oA,[Qn(R("div",aA,[R("div",lA,[R("div",cA,[o[11]||(o[11]=R("span",{class:"k"},"今日产量",-1)),R("span",uA,[Yt(yt(Z(tt).snap.stats.todayYield.toLocaleString()),1),o[10]||(o[10]=R("i",null,"kg",-1))])]),R("div",hA,[o[13]||(o[13]=R("span",{class:"k"},"设备在线率",-1)),R("span",fA,[Yt(yt(Z(tt).snap.stats.onlineRate),1),o[12]||(o[12]=R("i",null,"%",-1))])]),R("div",{class:Jt(["card",{alert:Z(tt).snap.stats.alerts>0}])},[o[15]||(o[15]=R("span",{class:"k"},"待确认告警",-1)),R("span",dA,[Yt(yt(Z(tt).snap.stats.alerts),1),o[14]||(o[14]=R("i",null,"条",-1))]),Z(tt).snap.stats.alerts?(kt(),Vt("button",{key:0,class:"ack",onClick:o[1]||(o[1]=cc((...a)=>Z(sr)&&Z(sr)(...a),["stop"]))},"确认")):Bn("",!0)],2)]),R("div",pA,[R("span",{class:Jt(["chip",{on:Z(tt).snap.gh.shadeDeploy>.5}])},"遮阳",2),R("span",{class:Jt(["chip",{on:Z(tt).snap.gh.lightsOn}])},"补光灯",2),R("span",{class:Jt(["chip",{on:Z(tt).snap.gh.fansOn}])},"风机",2),R("span",{class:Jt(["chip",{on:Z(tt).snap.gh.irrigating}])},"喷淋",2),R("span",mA,[R("i",{class:Jt(["wdot",Z(tt).snap.worker.state])},null,2),Yt(yt(Z(tt).snap.worker.task||"园区环线巡逻"),1)])])],512),[[_i,e.value==="overview"]]),Qn(se(xm,null,null,512),[[_i,e.value==="env"]]),Qn(se(ym,null,null,512),[[_i,e.value==="crop"]]),Qn(se(Mm,null,null,512),[[_i,e.value==="garden"]]),Qn(se(ZT,null,null,512),[[_i,e.value==="device"]]),Qn(se(Sm,null,null,512),[[_i,e.value==="util"]]),Qn(R("div",gA,[R("div",_A,[o[17]||(o[17]=Yt("智能联动事件 ",-1)),R("span",vA,[Yt(yt(Z(tt).snap.events.length)+" 条",1),Z(tt).snap.stats.alerts?(kt(),Vt(he,{key:0},[o[16]||(o[16]=Yt(" · ",-1)),R("b",{class:"lk",onClick:o[2]||(o[2]=cc((...a)=>Z(sr)&&Z(sr)(...a),["stop"]))},"确认告警")],64)):Bn("",!0)])]),se(wm)],512),[[_i,e.value==="events"]]),Qn(R("div",xA,[R("div",yA,[R("button",{class:"cbtn pp",onClick:o[3]||(o[3]=(...a)=>Z(vr)&&Z(vr)(...a))},yt(Z(tt).snap.paused?"▶ 继续":"⏸ 暂停"),1),(kt(!0),Vt(he,null,xn(Z(tt).speeds,a=>(kt(),Vt("button",{key:a,class:Jt(["cbtn",{on:Z(tt).snap.speed===a&&!Z(tt).snap.paused}]),onClick:l=>Z(mm)(a)},yt(Z(tt).speedLabels[a]),11,MA))),128))]),R("div",SA,[R("button",{class:Jt(["cbtn",{on:Z(tt).tour}]),onClick:o[4]||(o[4]=(...a)=>Z(Da)&&Z(Da)(...a))},"◎ 园区巡游",2),R("button",{class:Jt(["cbtn",{on:e.value==="sur"}]),onClick:o[5]||(o[5]=a=>s("sur"))},"🖥 监控模拟",2)]),se(Em,{class:"crow",views:["greenhouse","garden"]})],512),[[_i,e.value==="ctrl"]]),e.value==="sur"?(kt(),$a(bm,{key:0,fluid:""})):Bn("",!0)])],512),[[_i,t.value]])],2))}},EA=He(wA,[["__scopeId","data-v-2962f97d"]]),bA={__name:"App",setup(n){const t=bs(null),{mode:e}=J1();let i=null;return yr(()=>{i=new Z1(t.value),m1(i),i.start(),M1()}),Mr(()=>{S1(),i&&i.dispose()}),(s,r)=>(kt(),Vt("div",{class:Jt(["app","mode-"+Z(e)])},[R("div",{ref_key:"stage",ref:t,class:"stage"},null,512),r[0]||(r[0]=R("div",{class:"vignette"},null,-1)),Z(e)==="mobile"?(kt(),Vt(he,{key:0},[se(zT),se(EA)],64)):(kt(),Vt(he,{key:1},[se(lE),se(gE),se(EE),se(Yb),Z(tt).video?(kt(),$a(bm,{key:0})):Bn("",!0),se(sT),se(zb),se(gT),se(PT)],64))],2))}},TA=He(bA,[["__scopeId","data-v-bf4f776d"]]);l_(TA).mount("#app");
