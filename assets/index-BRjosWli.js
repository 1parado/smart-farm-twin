(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
* @vue/shared v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function jc(n){const t=Object.create(null);for(const e of n.split(","))t[e]=1;return e=>e in t}const Te={},ds=[],oi=()=>{},$f=()=>!1,Ta=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),Aa=n=>n.startsWith("onUpdate:"),ke=Object.assign,Kc=(n,t)=>{const e=n.indexOf(t);e>-1&&n.splice(e,1)},ym=Object.prototype.hasOwnProperty,he=(n,t)=>ym.call(n,t),Xt=Array.isArray,Gi=n=>pr(n)==="[object Map]",oa=n=>pr(n)==="[object Set]",Fu=n=>pr(n)==="[object Date]",Qt=n=>typeof n=="function",Le=n=>typeof n=="string",ai=n=>typeof n=="symbol",ye=n=>n!==null&&typeof n=="object",Yf=n=>(ye(n)||Qt(n))&&Qt(n.then)&&Qt(n.catch),qf=Object.prototype.toString,pr=n=>qf.call(n),Mm=n=>pr(n).slice(8,-1),jf=n=>pr(n)==="[object Object]",Zc=n=>Le(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,zr=jc(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Sm=1e4,Ca=n=>{let t=Object.create(null),e=0;return(i=>{const s=t[i];return s!==void 0?s:(++e>Sm&&(t=Object.create(null),e=1),t[i]=n(i))})},wm=/-\w/g,$n=Ca(n=>n.replace(wm,t=>t.slice(1).toUpperCase())),Em=/\B([A-Z])/g,ws=Ca(n=>n.replace(Em,"-$1").toLowerCase()),Kf=Ca(n=>n.charAt(0).toUpperCase()+n.slice(1)),ja=Ca(n=>n?`on${Kf(n)}`:""),ii=(n,t)=>!Object.is(n,t),Ka=(n,...t)=>{for(let e=0;e<n.length;e++)n[e](...t)},Zf=(n,t,e,i=!1)=>{Object.defineProperty(n,t,{configurable:!0,enumerable:!1,writable:i,value:e})},bm=n=>{const t=parseFloat(n);return isNaN(t)?n:t},Tm=n=>{const t=Le(n)?Number(n):NaN;return isNaN(t)?n:t};let Bu;const Ra=()=>Bu||(Bu=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Pa(n){if(Xt(n)){const t={};for(let e=0;e<n.length;e++){const i=n[e],s=Le(i)?Pm(i):Pa(i);if(s)for(const r in s)t[r]=s[r]}return t}else if(Le(n)||ye(n))return n}const Am=/;(?![^(]*\))/g,Cm=/:([^]+)/,Rm=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Pm(n){const t={};return n.replace(Rm,e=>e.startsWith("/*")?"":e).split(Am).forEach(e=>{if(e){const i=e.split(Cm);i.length>1&&(t[i[0].trim()]=i[1].trim())}}),t}function Jt(n){let t="";if(Le(n))t=n;else if(Xt(n))for(let e=0;e<n.length;e++){const i=Jt(n[e]);i&&(t+=i+" ")}else if(ye(n))for(const e in n)n[e]&&(t+=e+" ");return t.trim()}const Lm="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",Dm=jc(Lm);function Jf(n){return!!n||n===""}function Im(n,t,e){if(n.length!==t.length)return!1;let i=!0;for(let s=0;i&&s<n.length;s++)i=La(n[s],t[s],e);return i}function zu(n,t,e){if(n.size!==t.size)return!1;const i=Array.from(t),s=new Uint8Array(i.length);for(const r of n){let o=-1;for(let a=0;a<i.length;a++)if(!s[a]&&La(r,i[a],e)){o=a;break}if(o<0)return!1;s[o]=1}return!0}function Um(n,t,e){let i=Gi(n),s=Gi(t);if(i||s||(i=oa(n),s=oa(t),i||s))return i&&s?zu(n,t,e):!1;const r=Object.keys(n).length,o=Object.keys(t).length;if(r!==o)return!1;for(const a in n){const l=he(n,a),u=he(t,a);if(l&&!u||!l&&u||!La(n[a],t[a],e))return!1}return Hu(n)===Hu(t)}function ku(n,t,e,i){e||(e=[new Map,new Map]);const[s,r]=e;if(s.has(n)||r.has(t))return s.get(n)===t&&r.get(t)===n;s.set(n,t),r.set(t,n);const o=i(n,t,e);return s.delete(n),r.delete(t),o}function La(n,t,e){if(n===t)return!0;let i=Fu(n),s=Fu(t);return i||s?i&&s?n.getTime()===t.getTime():!1:(i=ai(n),s=ai(t),i||s?n===t:(i=Xt(n),s=Xt(t),i||s?i&&s?ku(n,t,e,Im):!1:(i=ye(n),s=ye(t),i||s?!i||!s?!1:ku(n,t,e,Um):String(n)===String(t))))}function Hu(n){return Object.getPrototypeOf(n)===null&&n[Symbol.toPrimitive]==null&&typeof n.toString!="function"&&typeof n.valueOf!="function"?pr(n):String(n)}const Qf=n=>!!(n&&n.__v_isRef===!0),wt=n=>Le(n)?n:n==null?"":Xt(n)||ye(n)&&(n.toString===qf||!Qt(n.toString))?Qf(n)?wt(n.value):JSON.stringify(n,td,2):String(n),td=(n,t)=>Qf(t)?td(n,t.value):Gi(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[i,s],r)=>(e[Za(i,r)+" =>"]=s,e),{})}:oa(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>Za(e))}:ai(t)?Za(t):ye(t)&&!Xt(t)&&!jf(t)?String(t):t,Za=(n,t="")=>{var e;return ai(n)?`Symbol(${(e=n.description)!=null?e:t})`:n};/**
* @vue/reactivity v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Fe;class ed{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&Fe&&(Fe.active?(this.parent=Fe,this.index=(Fe.scopes||(Fe.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,e;if(this.scopes){const i=this.scopes.slice();for(t=0,e=i.length;t<e;t++)i[t].pause()}for(t=0,e=this.effects.length;t<e;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,e;if(this.scopes){const s=this.scopes.slice();for(t=0,e=s.length;t<e;t++)s[t].resume()}const i=this.effects.slice();for(t=0,e=i.length;t<e;t++)i[t].resume()}}run(t){if(this._active){const e=Fe;try{return Fe=this,t()}finally{Fe=e}}}on(){++this._on===1&&(this.prevScope=Fe,Fe=this)}off(){if(this._on>0&&--this._on===0){if(Fe===this)Fe=this.prevScope;else{let t=Fe;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let e,i;for(e=0,i=this.effects.length;e<i;e++)this.effects[e].stop();for(this.effects.length=0,e=0,i=this.cleanups.length;e<i;e++)this.cleanups[e]();if(this.cleanups.length=0,this.scopes){const s=this.scopes.slice();for(e=0,i=s.length;e<i;e++)s[e].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function nd(){return Fe}function Nm(n,t=!1){Fe&&(Fe.active?Fe.cleanups.push(n):n())}let Ce;const Ja=new WeakSet;class id{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Fe&&(Fe.active?Fe.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Ja.has(this)&&(Ja.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||rd(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Vu(this),od(this);const t=Ce,e=Yn;Ce=this,Yn=!0;try{return this.fn()}finally{ad(this),Ce=t,Yn=e,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)tu(t);this.deps=this.depsTail=void 0,Vu(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Ja.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Xl(this)&&this.run()}get dirty(){return Xl(this)}}let sd=0,kr,Hr;function rd(n,t=!1){if(n.flags|=8,t){n.next=Hr,Hr=n;return}n.next=kr,kr=n}function Jc(){sd++}function Qc(){if(--sd>0)return;if(Hr){let t=Hr;for(Hr=void 0;t;){const e=t.next;t.next=void 0,t.flags&=-9,t=e}}let n;for(;kr;){let t=kr;for(kr=void 0;t;){const e=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(i){n||(n=i)}t=e}}if(n)throw n}function od(n){for(let t=n.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function ad(n){let t,e=n.depsTail,i=e;for(;i;){const s=i.prevDep;i.version===-1?(i===e&&(e=s),tu(i),Om(i)):t=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=s}n.deps=t,n.depsTail=e}function Xl(n){for(let t=n.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(ld(t.dep.computed)||t.dep.version!==t.version))return!0;return!!n._dirty}function ld(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===Jr)||(n.globalVersion=Jr,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!Xl(n))))return;n.flags|=2;const t=n.dep,e=Ce,i=Yn;Ce=n,Yn=!0;try{od(n);const s=n.fn(n._value);(t.version===0||ii(s,n._value))&&(n.flags|=128,n._value=s,t.version++)}catch(s){throw t.version++,s}finally{Ce=e,Yn=i,ad(n),n.flags&=-3}}function tu(n,t=!1){const{dep:e,prevSub:i,nextSub:s}=n;if(i&&(i.nextSub=s,n.prevSub=void 0),s&&(s.prevSub=i,n.nextSub=void 0),e.subs===n&&(e.subs=i,!i&&e.computed)){e.computed.flags&=-5;for(let r=e.computed.deps;r;r=r.nextDep)tu(r,!0)}!t&&!--e.sc&&e.map&&e.map.delete(e.key)}function Om(n){const{prevDep:t,nextDep:e}=n;t&&(t.nextDep=e,n.prevDep=void 0),e&&(e.prevDep=t,n.nextDep=void 0)}let Yn=!0;const cd=[];function li(){cd.push(Yn),Yn=!1}function ci(){const n=cd.pop();Yn=n===void 0?!0:n}function Vu(n){const{cleanup:t}=n;if(n.cleanup=void 0,t){const e=Ce;Ce=void 0;try{t()}finally{Ce=e}}}let Jr=0;class Fm{constructor(t,e){this.sub=t,this.dep=e,this.version=e.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class eu{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!Ce||!Yn||Ce===this.computed)return;let e=this.activeLink;if(e===void 0||e.sub!==Ce)e=this.activeLink=new Fm(Ce,this),Ce.deps?(e.prevDep=Ce.depsTail,Ce.depsTail.nextDep=e,Ce.depsTail=e):Ce.deps=Ce.depsTail=e,ud(e);else if(e.version===-1&&(e.version=this.version,e.nextDep)){const i=e.nextDep;i.prevDep=e.prevDep,e.prevDep&&(e.prevDep.nextDep=i),e.prevDep=Ce.depsTail,e.nextDep=void 0,Ce.depsTail.nextDep=e,Ce.depsTail=e,Ce.deps===e&&(Ce.deps=i)}return e}trigger(t){this.version++,Jr++,this.notify(t)}notify(t){Jc();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{Qc()}}}function ud(n){if(n.dep.sc++,n.sub.flags&4){const t=n.dep.computed;if(t&&!n.dep.subs){t.flags|=20;for(let i=t.deps;i;i=i.nextDep)ud(i)}const e=n.dep.subs;e!==n&&(n.prevSub=e,e&&(e.nextSub=n)),n.dep.subs=n}}const $l=new WeakMap,gs=Symbol(""),Yl=Symbol(""),sr=Symbol("");function Ze(n,t,e){if(Yn&&Ce){let i=$l.get(n);i||$l.set(n,i=new Map);let s=i.get(e);s||(i.set(e,s=new eu),s.map=i,s.key=e),s.track()}}function wi(n,t,e,i,s,r){const o=$l.get(n);if(!o){Jr++;return}const a=l=>{l&&l.trigger()};if(Jc(),t==="clear")o.forEach(a);else{const l=Xt(n),u=l&&Zc(e);if(l&&e==="length"){const c=Number(i);o.forEach((h,f)=>{(f==="length"||f===sr||!ai(f)&&f>=c)&&a(h)})}else switch((e!==void 0||o.has(void 0))&&a(o.get(e)),u&&a(o.get(sr)),t){case"add":l?u&&a(o.get("length")):(a(o.get(gs)),Gi(n)&&a(o.get(Yl)));break;case"delete":l||(a(o.get(gs)),Gi(n)&&a(o.get(Yl)));break;case"set":Gi(n)&&a(o.get(gs));break}}Qc()}function Cs(n){const t=ue(n);return t===n||(Ze(t,"iterate",sr),bn(n))?t:jn(n)?bi(n)?t.map(e=>$i(Cn(e))):t.map($i):t.map(Cn)}function Da(n){return Ze(n=ue(n),"iterate",sr),n}const Bm=n=>$i(Cn(n));function Si(n){return jn(n)?bi(n)?Bm:$i:Cn}const zm={__proto__:null,[Symbol.iterator](){return Qa(this,Symbol.iterator,Si(this))},concat(...n){return Cs(this).concat(...n.map(t=>Xt(t)?Cs(t):t))},entries(){const n=Si(this);return Qa(this,"entries",t=>(t[1]=n(t[1]),t))},every(n,t){return di(this,"every",n,t,void 0,arguments)},filter(n,t){return di(this,"filter",n,t,e=>e.map(Si(this)),arguments)},find(n,t){return di(this,"find",n,t,e=>Si(this)(e),arguments)},findIndex(n,t){return di(this,"findIndex",n,t,void 0,arguments)},findLast(n,t){return di(this,"findLast",n,t,e=>Si(this)(e),arguments)},findLastIndex(n,t){return di(this,"findLastIndex",n,t,void 0,arguments)},forEach(n,t){return di(this,"forEach",n,t,void 0,arguments)},includes(...n){return tl(this,"includes",n)},indexOf(...n){return tl(this,"indexOf",n)},join(n){return Cs(this).join(n)},lastIndexOf(...n){return tl(this,"lastIndexOf",n)},map(n,t){return di(this,"map",n,t,void 0,arguments)},pop(){return Mr(this,"pop")},push(...n){return Mr(this,"push",n)},reduce(n,...t){return Wu(this,"reduce",n,t)},reduceRight(n,...t){return Wu(this,"reduceRight",n,t)},shift(){return Mr(this,"shift")},some(n,t){return di(this,"some",n,t,void 0,arguments)},splice(...n){return Mr(this,"splice",n)},toReversed(){return Cs(this).toReversed()},toSorted(n){return Cs(this).toSorted(n)},toSpliced(...n){return Cs(this).toSpliced(...n)},unshift(...n){return Mr(this,"unshift",n)},values(){return Qa(this,"values",Si(this))}};function Qa(n,t,e){const i=Da(n),s=i[t],r=s.call(i);if(i!==n&&!bn(n)){if(r[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(r));return o.next=()=>Gu(r.next(),e),s!==hd[t]&&Object.defineProperties(o,{return:{get(){const a=r.return;return typeof a=="function"?a.bind(r):a}},throw:{get(){const a=r.throw;return typeof a=="function"?a.bind(r):a}}}),o}r._next=r.next,r.next=()=>Gu(r._next(),e)}return r}function Gu(n,t){return n.done||(n.value=t(n.value)),n}const hd=Array.prototype;function di(n,t,e,i,s,r){const o=Da(n),a=o!==n&&!bn(n),l=o[t];if(l!==hd[t]){const h=l.apply(n,r);return a?Cn(h):h}let u=e;if(o!==n)if(a){const h=Si(n);u=function(f,d){return e.call(this,h(f),d,n)}}else e.length>2&&(u=function(h,f){return e.call(this,h,f,n)});const c=l.call(o,u,i);return a&&s?s(c):c}function Wu(n,t,e,i){const s=Da(n),r=s!==n&&!bn(n);let o=e,a=!1;if(s!==n)if(r){const u=Si(n);a=i.length===0,o=function(c,h,f){return a&&(a=!1,c=u(c)),e.call(this,c,u(h),f,n)}}else e.length>3&&(o=function(u,c,h){return e.call(this,u,c,h,n)});const l=s[t](o,...i);return a?Si(n)(l):l}function tl(n,t,e){const i=ue(n);Ze(i,"iterate",sr);const s=i[t](...e);return(s===-1||s===!1)&&su(e[0])?(e[0]=ue(e[0]),i[t](...e)):s}function Mr(n,t,e=[]){li(),Jc();const i=ue(n)[t].apply(n,e);return Qc(),ci(),i}const km=jc("__proto__,__v_isRef,__isVue"),fd=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(ai));function Hm(n){ai(n)||(n=String(n));const t=ue(this);return Ze(t,"has",n),t.hasOwnProperty(n)}class dd{constructor(t=!1,e=!1){this._isReadonly=t,this._isShallow=e}get(t,e,i){if(e==="__v_skip")return t.__v_skip;const s=this._isReadonly,r=this._isShallow;if(e==="__v_isReactive")return!s;if(e==="__v_isReadonly")return s;if(e==="__v_isShallow")return r;if(e==="__v_raw")return i===(s?r?Zm:_d:r?gd:md).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(i)?t:void 0;const o=Xt(t);if(!s){let l;if(o&&(l=zm[e]))return l;if(e==="hasOwnProperty")return Hm}const a=Reflect.get(t,e,Je(t)?t:i);if((ai(e)?fd.has(e):km(e))||(s||Ze(t,"get",e),r))return a;if(Je(a)){const l=o&&Zc(e)?a:a.value;return s&&ye(l)?jl(l):l}return ye(a)?s?jl(a):Ia(a):a}}class pd extends dd{constructor(t=!1){super(!1,t)}set(t,e,i,s){let r=t[e];const o=Xt(t)&&Zc(e);if(!this._isShallow){const u=jn(r);if(!bn(i)&&!jn(i)&&(r=ue(r),i=ue(i)),!o&&Je(r)&&!Je(i))return u||(r.value=i),!0}const a=o?Number(e)<t.length:he(t,e),l=Reflect.set(t,e,i,Je(t)?t:s);return t===ue(s)&&l&&(a?ii(i,r)&&wi(t,"set",e,i):wi(t,"add",e,i)),l}deleteProperty(t,e){const i=he(t,e);t[e];const s=Reflect.deleteProperty(t,e);return s&&i&&wi(t,"delete",e,void 0),s}has(t,e){const i=Reflect.has(t,e);return(!ai(e)||!fd.has(e))&&Ze(t,"has",e),i}ownKeys(t){return Ze(t,"iterate",Xt(t)?"length":gs),Reflect.ownKeys(t)}}class Vm extends dd{constructor(t=!1){super(!0,t)}set(t,e){return!0}deleteProperty(t,e){return!0}}const Gm=new pd,Wm=new Vm,Xm=new pd(!0);const ql=n=>n,xo=n=>Reflect.getPrototypeOf(n);function $m(n,t,e){return function(...i){const s=this.__v_raw,r=ue(s),o=Gi(r),a=n==="entries"||n===Symbol.iterator&&o,l=n==="keys"&&o,u=s[n](...i),c=e?ql:t?$i:Cn;return!t&&Ze(r,"iterate",l?Yl:gs),ke(Object.create(u),{next(){const{value:h,done:f}=u.next();return f?{value:h,done:f}:{value:a?[c(h[0]),c(h[1])]:c(h),done:f}}})}}function yo(n){return function(...t){return n==="delete"?!1:n==="clear"?void 0:this}}function Ym(n,t){const e={get(s){const r=this.__v_raw,o=ue(r),a=ue(s);n||(ii(s,a)&&Ze(o,"get",s),Ze(o,"get",a));const{has:l}=xo(o),u=t?ql:n?$i:Cn;if(l.call(o,s))return u(r.get(s));if(l.call(o,a))return u(r.get(a));r!==o&&r.get(s)},get size(){const s=this.__v_raw;return!n&&Ze(ue(s),"iterate",gs),s.size},has(s){const r=this.__v_raw,o=ue(r),a=ue(s);return n||(ii(s,a)&&Ze(o,"has",s),Ze(o,"has",a)),s===a?r.has(s):r.has(s)||r.has(a)},forEach(s,r){const o=this,a=o.__v_raw,l=ue(a),u=t?ql:n?$i:Cn;return!n&&Ze(l,"iterate",gs),a.forEach((c,h)=>s.call(r,u(c),u(h),o))}};return ke(e,n?{add:yo("add"),set:yo("set"),delete:yo("delete"),clear:yo("clear")}:{add(s){const r=ue(this),o=xo(r),a=ue(s),l=!t&&!bn(s)&&!jn(s)?a:s;return o.has.call(r,l)||ii(s,l)&&o.has.call(r,s)||ii(a,l)&&o.has.call(r,a)||(r.add(l),wi(r,"add",l,l)),this},set(s,r){!t&&!bn(r)&&!jn(r)&&(r=ue(r));const o=ue(this),{has:a,get:l}=xo(o);let u=a.call(o,s);u||(s=ue(s),u=a.call(o,s));const c=l.call(o,s);return o.set(s,r),u?ii(r,c)&&wi(o,"set",s,r):wi(o,"add",s,r),this},delete(s){const r=ue(this),{has:o,get:a}=xo(r);let l=o.call(r,s);l||(s=ue(s),l=o.call(r,s)),a&&a.call(r,s);const u=r.delete(s);return l&&wi(r,"delete",s,void 0),u},clear(){const s=ue(this),r=s.size!==0,o=s.clear();return r&&wi(s,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(s=>{e[s]=$m(s,n,t)}),e}function nu(n,t){const e=Ym(n,t);return(i,s,r)=>s==="__v_isReactive"?!n:s==="__v_isReadonly"?n:s==="__v_isShallow"?t:s==="__v_raw"?i:Reflect.get(he(e,s)&&s in i?e:i,s,r)}const qm={get:nu(!1,!1)},jm={get:nu(!1,!0)},Km={get:nu(!0,!1)};const md=new WeakMap,gd=new WeakMap,_d=new WeakMap,Zm=new WeakMap;function Jm(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Ia(n){return jn(n)?n:iu(n,!1,Gm,qm,md)}function Qm(n){return iu(n,!1,Xm,jm,gd)}function jl(n){return iu(n,!0,Wm,Km,_d)}function iu(n,t,e,i,s){if(!ye(n)||n.__v_raw&&!(t&&n.__v_isReactive)||n.__v_skip||!Object.isExtensible(n))return n;const r=s.get(n);if(r)return r;const o=Jm(Mm(n));if(o===0)return n;const a=new Proxy(n,o===2?i:e);return s.set(n,a),a}function bi(n){return jn(n)?bi(n.__v_raw):!!(n&&n.__v_isReactive)}function jn(n){return!!(n&&n.__v_isReadonly)}function bn(n){return!!(n&&n.__v_isShallow)}function su(n){return n?!!n.__v_raw:!1}function ue(n){const t=n&&n.__v_raw;return t?ue(t):n}function tg(n){return!he(n,"__v_skip")&&Object.isExtensible(n)&&Zf(n,"__v_skip",!0),n}const Cn=n=>ye(n)?Ia(n):n,$i=n=>ye(n)?jl(n):n;function Je(n){return n?n.__v_isRef===!0:!1}function rr(n){return eg(n,!1)}function eg(n,t){return Je(n)?n:new ng(n,t)}class ng{constructor(t,e){this.dep=new eu,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=e?t:ue(t),this._value=e?t:Cn(t),this.__v_isShallow=e}get value(){return this.dep.track(),this._value}set value(t){const e=this._rawValue,i=this.__v_isShallow||bn(t)||jn(t);t=i?t:ue(t),ii(t,e)&&(this._rawValue=t,this._value=i?t:Cn(t),this.dep.trigger())}}function Z(n){return Je(n)?n.value:n}const ig={get:(n,t,e)=>t==="__v_raw"?n:Z(Reflect.get(n,t,e)),set:(n,t,e,i)=>{const s=n[t];return Je(s)&&!Je(e)?(s.value=e,!0):Reflect.set(n,t,e,i)}};function vd(n){return bi(n)?n:new Proxy(n,ig)}class sg{constructor(t,e,i){this.fn=t,this.setter=e,this._value=void 0,this.dep=new eu(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Jr-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!e,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&Ce!==this)return rd(this,!0),!0}get value(){const t=this.dep.track();return ld(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function rg(n,t,e=!1){let i,s;return Qt(n)?i=n:(i=n.get,s=n.set),new sg(i,s,e)}const Mo={},aa=new WeakMap;let as;function og(n,t=!1,e=as){if(e){let i=aa.get(e);i||aa.set(e,i=[]),i.push(n)}}function ag(n,t,e=Te){const{immediate:i,deep:s,once:r,scheduler:o,augmentJob:a,call:l,onStop:u}=e,c=P=>s?P:bn(P)||s===!1||s===0?Jn(P,1):Jn(P);let h,f,d,m,_=!1,g=!1;if(Je(n)?(f=()=>n.value,_=bn(n)):bi(n)?(f=()=>c(n),_=!0):Xt(n)?(g=!0,_=n.some(P=>bi(P)||bn(P)),f=()=>n.map(P=>{if(Je(P))return P.value;if(bi(P))return c(P);if(Qt(P))return l?l(P,2):P()})):Qt(n)?t?f=l?()=>l(n,2):n:f=()=>{if(d){li();try{d()}finally{ci()}}const P=as;as=h;try{return l?l(n,3,[m]):n(m)}finally{as=P}}:f=oi,t&&s){const P=f,T=s===!0?1/0:s;f=()=>Jn(P(),g?T+1:T)}const p=nd(),E=()=>{h.stop(),p&&p.active&&Kc(p.effects,h)};let M=!1;if(r&&t){const P=t;t=(...T)=>{M=!0;try{return P(...T)}finally{E()}}}let v=g?new Array(n.length).fill(Mo):Mo;const U=P=>{if(!(M||!(h.flags&1)||!h.dirty&&!P))if(t){const T=h.run();if(P||s||_||(g?T.some((D,S)=>ii(D,v[S])):ii(T,v))){const D=as;li();try{d&&d(),as=h;const S=[T,v===Mo?void 0:g&&v[0]===Mo?[]:v,m];v=T,l?l(t,3,S):t(...S)}finally{as=D,ci()}}}else h.run()};return a&&a(U),h=new id(f),h.scheduler=o?()=>o(U,!1):U,m=P=>og(P,!1,h),d=h.onStop=()=>{const P=aa.get(h);if(P){if(l)l(P,4);else for(const T of P)T();aa.delete(h)}},u&&(h.onStop=()=>{d(),u()}),t?i?U(!0):v=h.run():o?o(U.bind(null,!0),!0):h.run(),E.pause=h.pause.bind(h),E.resume=h.resume.bind(h),E.stop=E,E}function Jn(n,t=1/0,e){if(t<=0||!ye(n)||n.__v_skip||(e=e||new Map,(e.get(n)||0)>=t))return n;if(e.set(n,t),t--,Je(n))Jn(n.value,t,e);else if(Xt(n))if(bi(n)&&!jn(n)&&!bn(n)){const i=ue(n);Ze(i,"iterate",sr);for(let s=0;s<i.length;s++){const r=i[s];Jn(Je(r)?r:Cn(r),t,e)}}else for(let i=0;i<n.length;i++)Jn(n[i],t,e);else if(oa(n)||Gi(n))n.forEach(i=>{Jn(i,t,e)});else if(jf(n)){for(const s in n)Jn(n[s],t,e);const i=ue(n);for(const s of Object.getOwnPropertySymbols(i))Object.prototype.propertyIsEnumerable.call(i,s)&&Jn(n[s],t,e)}return n}/**
* @vue/runtime-core v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function po(n,t,e,i){try{return i?n(...i):n()}catch(s){Ua(s,t,e)}}function On(n,t,e,i){if(Qt(n)){const s=po(n,t,e,i);return s&&Yf(s)&&s.catch(r=>{Ua(r,t,e,void 0,!0)}),s}if(Xt(n)){const s=[];for(let r=0;r<n.length;r++)s.push(On(n[r],t,e,i));return s}}function Ua(n,t,e,i=!0,s=!1){const r=t?t.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:a}=t&&t.appContext.config||Te;if(t){let l=t.parent;const u=t.proxy,c=`https://vuejs.org/error-reference/#runtime-${e}`;for(;l;){const h=l.ec;if(h&&!l.isUnmounted&&(!s||l.scope.active)){for(let f=0;f<h.length;f++)if(h[f](n,u,c)===!1)return}l=l.parent}if(o){li(),po(o,null,10,[n,u,c]),ci();return}}lg(n,e,r,i,a)}function lg(n,t,e,i=!0,s=!1){if(s)throw n;console.error(n)}const cn=[];let Vn=-1;const Qn=[];let ki=null,Xs=0;const xd=Promise.resolve();let la=null;function cg(n){const t=la||xd;return n?t.then(this?n.bind(this):n):t}function ug(n){let t=Vn+1,e=cn.length;for(;t<e;){const i=t+e>>>1,s=cn[i],r=Qr(s);r<n||r===n&&s.flags&2?t=i+1:e=i}return t}function Na(n){if(!(n.flags&1)){const t=Qr(n),e=cn[cn.length-1];!e||!(n.flags&2)&&t>=Qr(e)?cn.push(n):cn.splice(ug(t),0,n),n.flags|=1,yd()}}function yd(){la||(la=xd.then(wd))}function hg(n){if(!Xt(n))ki&&n.id===-1?ki.splice(Xs+1,0,n):n.flags&1||(Qn.push(n),n.flags|=1);else for(let t=0;t<n.length;t++)Qn.push(n[t]);yd()}function Md(n,t,e,i=Vn+1){for(;i<cn.length;i++){const s=cn[i];if(s&&s.flags&2){if(n&&s.id!==n.uid||t!==void 0&&!(s.id>=t))continue;cn.splice(i,1),i=n?i-1:Vn,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function Sd(n,t,e=0){if(Qn.length){let i=Qn,s=0;if(t){i=[];for(let o=0;o<Qn.length;o++){const a=Qn[o];(a.i!==void 0?!a.i||a.i.uid<e:t.has(a))?Qn[s++]=a:i.push(a)}}const r=[...new Set(i)].sort((o,a)=>Qr(o)-Qr(a));if(Qn.length=s,ki){for(let o=0;o<r.length;o++)ki.push(r[o]);return}for(ki=r,Xs=0;Xs<ki.length;Xs++){const o=ki[Xs];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}ki=null,Xs=0}}let el=!1;function fg(n,t){if(el){n();return}const e=t===void 0?void 0:new Set(Qn);n(),el=!0;try{Md(void 0,t),Sd(void 0,e,t)}finally{el=!1}}const Qr=n=>n.id==null?n.flags&2?-1:1/0:n.id;function wd(n){try{for(Vn=0;Vn<cn.length;Vn++){const t=cn[Vn];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),po(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;Vn<cn.length;Vn++){const t=cn[Vn];t&&(t.flags&=-2)}Vn=-1,cn.length=0,Sd(),la=null,(cn.length||Qn.length)&&wd()}}let Nn=null,Ed=null;function ca(n){const t=Nn;return Nn=n,Ed=n&&n.type.__scopeId||null,t}function bd(n,t=Nn,e){if(!t||n._n)return n;const i=(...s)=>{i._d&&da(-1);const r=ca(t),o=vs.length;let a;try{a=n(...s)}finally{for(let l=vs.length;l>o;l--)Zd();ca(r),i._d&&da(1)}return a};return i._n=!0,i._c=!0,i._d=!0,i}function Pi(n,t){if(Nn===null)return n;const e=Ha(Nn),i=n.dirs||(n.dirs=[]);for(let s=0;s<t.length;s++){const r=t[s];let o=r[0];const a=r[1],l=r[2],u=r[3]===void 0?Te:r[3];o&&(Qt(o)&&(o={mounted:o,updated:o}),o.deep&&Jn(a),i.push({dir:o,instance:e,value:a,oldValue:void 0,arg:l,modifiers:u}))}return n}function Zi(n,t,e,i){let s=n;if(i==="beforeMount")n._mount=n;else if(i==="beforeUpdate"){const a=t&&t._mount;a&&(a._latest=n,n._mount=a)}else if(i==="mounted"){const a=n._latest;n._mount=n._latest=void 0,a&&(s=a,a._mount=void 0)}const r=s.dirs,o=t&&t.dirs;for(let a=0;a<r.length;a++){let l=r[a];o?l.oldValue=o[a].value:i==="mounted"&&l.oldValue!==void 0&&(l=ke({},l,{oldValue:void 0}));let u=l.dir[i];u&&(li(),On(u,e,8,[n.el,l,s,t]),ci())}}function dg(n,t){if(un){let e=un.provides;const i=un.parent&&un.parent.provides;i===e&&(e=un.provides=Object.create(i)),e[n]=t}}function Jo(n,t,e=!1){const i=np();if(i||Js){let s=Js?Js._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(s&&n in s)return s[n];if(arguments.length>1)return e&&Qt(t)?t.call(i&&i.proxy):t}}const pg=Symbol.for("v-scx"),mg=()=>Jo(pg);function nl(n,t,e){return Td(n,t,e)}function Td(n,t,e=Te){const{immediate:i,deep:s,flush:r,once:o}=e,a=ke({},e),l=t&&i||!t&&r!=="post";let u;if(ro){if(r==="sync"){const m=mg();u=m.__watcherHandles||(m.__watcherHandles=[])}else if(!l){const m=()=>{};return m.stop=oi,m.resume=oi,m.pause=oi,m}}let c=un,h;if(c&&nd()!==c.scope)if(c.scope.active){const m=c.scope.run(()=>new ed);m.run(()=>Nm(()=>Promise.resolve().then(()=>{c=null,h&&(h.i=null)}))),a.onStop=()=>m.stop()}else c=null;a.call=(m,_,g)=>On(m,c,_,g);let f=!1;r==="post"?a.scheduler=m=>{m.i=c,an(m,c&&c.suspense)}:r!=="sync"&&(f=!0,a.scheduler=(m,_)=>{_?m():Na(m)}),a.augmentJob=m=>{h=m,t&&(m.flags|=4),f&&(m.flags|=2,c&&(m.id=c.uid,m.i=c))};const d=ag(n,t,a);return ro&&(u?u.push(d):l&&d()),d}function gg(n,t,e){const i=this.proxy,s=Le(n)?n.includes(".")?Ad(i,n):()=>i[n]:n.bind(i,i);let r;Qt(t)?r=t:(r=t.handler,e=t);const o=mo(this),a=Td(s,r.bind(i),e);return o(),a}function Ad(n,t){const e=t.split(".");return()=>{let i=n;for(let s=0;s<e.length&&i;s++)i=i[e[s]];return i}}const _g=Symbol("_vte"),Oa=n=>n.__isTeleport,wn=Symbol("_leaveCb"),Sr=Symbol("_enterCb");function vg(){const n={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return mr(()=>{n.isMounted=!0}),gr(()=>{n.isUnmounting=!0}),n}const Ln=[Function,Array],Cd={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Ln,onEnter:Ln,onAfterEnter:Ln,onEnterCancelled:Ln,onBeforeLeave:Ln,onLeave:Ln,onAfterLeave:Ln,onLeaveCancelled:Ln,onBeforeAppear:Ln,onAppear:Ln,onAfterAppear:Ln,onAppearCancelled:Ln},xg={name:"BaseTransition",props:Cd,setup(n,{slots:t}){const e=np(),i=vg();return()=>{const s=t.default&&Ld(t.default(),!0),r=s&&s.length?Rd(s):e.subTree?qn():void 0;if(!r)return;const o=ue(n),{mode:a}=o;if(i.isLeaving)return il(r);const l=ua(r);if(!l)return il(r);const u=Kl(l,o,i,e);l.type!==nn&&_s(l,u);let c=e.subTree&&ua(e.subTree);if(c&&c.type!==nn&&!cs(c,l)&&to(e.subTree)){let h=Kl(c,o,i,e);if(_s(c,h),a==="out-in"&&l.type!==nn)return i.isLeaving=!0,h.afterLeave=()=>{if(i.isLeaving=!1,!(e.job.flags&8))if(e.effect.flags&2){const f=()=>{e.job.flags&8||e.update()};f.i=e,Na(f)}else e.update();delete h.afterLeave,c=void 0},il(r);a==="in-out"&&l.type!==nn?h.delayLeave=(f,d,m)=>{const _=Pd(i,c);_[String(c.key)]=c,f[wn]=()=>{d(),f[wn]=void 0,delete u.delayedLeave,delete h.delayLeave,c=void 0},u.delayedLeave=()=>{m(),delete u.delayedLeave,delete h.delayLeave,c=void 0}}:c=void 0}else c&&(c=void 0);return r}}};function Rd(n){let t=n[0];if(n.length>1){for(const e of n)if(e.type!==nn){t=e;break}}return t}const yg=xg;function Pd(n,t){const{leavingVNodes:e}=n;let i=e.get(t.type);return i||(i=Object.create(null),e.set(t.type,i)),i}function Kl(n,t,e,i){const{appear:s,mode:r,persisted:o=!1,onBeforeEnter:a,onEnter:l,onAfterEnter:u,onEnterCancelled:c,onBeforeLeave:h,onLeave:f,onAfterLeave:d,onLeaveCancelled:m,onBeforeAppear:_,onAppear:g,onAfterAppear:p,onAppearCancelled:E}=t,M=String(n.key),v=Pd(e,n),U=(D,S)=>{D&&On(D,i,9,S)},P=(D,S)=>{const y=S[1];U(D,S),Xt(D)?D.every(L=>L.length<=1)&&y():D.length<=1&&y()},T={mode:r,persisted:o,beforeEnter(D){let S=a;if(!e.isMounted)if(s)S=_||a;else return;D[wn]&&D[wn](!0);const y=v[M];if(y&&cs(n,y)){let L=y.el[wn];if(!L){const N=to(y);L=N&&N.el[wn]}L&&L()}U(S,[D])},enter(D){if(D[wn]){T.delayedLeave&&T.delayedLeave();return}let S=l,y=u,L=c;if(!e.isMounted)if(s)S=g||l,y=p||u,L=E||c;else return;let N=!1;D[Sr]=$=>{N||(N=!0,$?U(L,[D]):U(y,[D]),T.delayedLeave&&T.delayedLeave(),D[Sr]=void 0)};const B=D[Sr].bind(null,!1);S?P(S,[D,B]):B()},leave(D,S){const y=String(n.key);if(D[Sr]&&D[Sr](!0),e.isUnmounting)return S();U(h,[D]);let L=!1;D[wn]=B=>{L||(L=!0,S(),B?U(m,[D]):U(d,[D]),D[wn]=void 0,v[y]===n&&delete v[y])};const N=D[wn].bind(null,!1);v[y]=n,f?P(f,[D,N]):N()},clone(D){const S=Kl(D,t,e,i);return S.afterLeave=()=>{T.afterLeave&&T.afterLeave()},S.delayLeave=(y,L,N)=>{T.delayLeave?T.delayLeave(y,L,N):N()},S.delayedLeave=()=>{T.delayedLeave&&T.delayedLeave()},S}};return T}function il(n){if(Fa(n))return n=Yi(n),n.children=null,n}function ua(n){if(!Fa(n))return Oa(n.type)&&n.children?Rd(n.children):n;if(n.component)return n.component.subTree;const{shapeFlag:t,children:e}=n;if(e){if(t&16)return e[0];if(t&32&&Qt(e.default))return e.default()}}function _s(n,t){if(n.shapeFlag&6&&n.component){n.transition=t;const e=n.component.subTree;_s(Oa(e.type)&&ua(e)||e,t)}else if(n.shapeFlag&128){const e=n.suspense;if(e){const i=e.isHydrating?e.pendingBranch:e.activeBranch;i&&_s(i,t.clone(i))}else n.ssContent.transition=t.clone(n.ssContent),n.ssFallback.transition=t.clone(n.ssFallback)}else if(n.transition=t,n.type===Se&&Xt(n.children)){const e=Bd(n.children,!1);e&&_s(e,t)}}function Ld(n,t=!1,e){let i=[],s=0;for(let r=0;r<n.length;r++){let o=n[r];const a=e==null?o.key:String(e)+String(o.key!=null?o.key:r);o.type===Se?(o.patchFlag&128&&s++,i=i.concat(Ld(o.children,t,a))):(t||o.type!==nn)&&i.push(a!=null?Yi(o,{key:a}):o)}if(s>1)for(let r=0;r<i.length;r++)i[r].patchFlag=-2;return i}function to(n){if(n.component)return to(n.component.subTree);if(n.type===Se){const t=Xt(n.children)&&Bd(n.children,!1);return t?to(t):void 0}if(n.type!==nn)return n}function Dd(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function Xu(n,t){let e;return!!((e=Object.getOwnPropertyDescriptor(n,t))&&!e.configurable)}const ha=new WeakMap;function Vr(n,t,e,i,s=!1){if(Xt(n)){n.forEach((_,g)=>Vr(_,t&&(Xt(t)?t[g]:t),e,i,s));return}if(Gr(i)&&!s){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&Vr(n,t,e,i.component.subTree);return}const r=i.shapeFlag&4?Ha(i.component):i.el,o=s?null:r,{i:a,r:l}=n,u=t&&t.r,c=a.refs===Te?a.refs={}:a.refs,h=a.setupState,f=ue(h),d=h===Te?$f:_=>Xu(c,_)?!1:he(f,_),m=(_,g)=>!(g&&Xu(c,g));if(u!=null&&u!==l){if($u(t),Le(u))c[u]=null,d(u)&&(h[u]=null);else if(Je(u)){const _=t;m(u,_.k)&&(u.value=null),_.k&&(c[_.k]=null)}}if(Qt(l))po(l,a,12,[o,c]);else{const _=Le(l),g=Je(l);if(_||g){const p=()=>{if(n.f){const E=_?d(l)?h[l]:c[l]:m()||!n.k?l.value:c[n.k];if(s)Xt(E)&&Kc(E,r);else if(Xt(E))E.includes(r)||E.push(r);else if(_)c[l]=[r],d(l)&&(h[l]=c[l]);else{const M=[r];m(l,n.k)&&(l.value=M),n.k&&(c[n.k]=M)}}else _?(c[l]=o,d(l)&&(h[l]=o)):g&&(m(l,n.k)&&(l.value=o),n.k&&(c[n.k]=o))};if(o){const E=()=>{p(),ha.delete(n)};E.id=-1,ha.set(n,E),an(E,e)}else $u(n),p()}}}function $u(n){const t=ha.get(n);t&&(t.flags|=8,ha.delete(n))}Ra().requestIdleCallback;Ra().cancelIdleCallback;const Gr=n=>!!n.type.__asyncLoader,Fa=n=>n.type.__isKeepAlive;function Mg(n,t){Id(n,"a",t)}function Sg(n,t){Id(n,"da",t)}function Id(n,t,e=un){const i=n.__wdc||(n.__wdc=()=>{let s=e;for(;s;){if(s.isDeactivated)return;s=s.parent}return n()});if(eo(t,i,e),e){let s=e.parent;for(;s&&s.parent;)Fa(s.parent.vnode)&&wg(i,t,e,s),s=s.parent}}function wg(n,t,e,i){const s=eo(t,n,i,!0),r=eo("um",()=>Kc(i[t],s),e);r.flags=16}function eo(n,t,e=un,i=!1){if(e){const s=e[n]||(e[n]=[]),r=t.__weh||(t.__weh=(...o)=>{li();const a=mo(e),l=On(t,e,n,o);return a(),ci(),l});return i?s.unshift(r):s.push(r),r}}const Ri=n=>(t,e=un)=>{(!ro||n==="sp")&&eo(n,(...i)=>t(...i),e)},Eg=Ri("bm"),mr=Ri("m"),bg=Ri("bu"),Tg=Ri("u"),gr=Ri("bum"),Ag=Ri("um"),Cg=Ri("sp"),Rg=Ri("rtg"),Pg=Ri("rtc");function Lg(n,t=un){eo("ec",n,t)}const Dg=Symbol.for("v-ndc");function Kn(n,t,e,i){let s;const r=e,o=Xt(n);if(o||Le(n)){const a=o&&bi(n);let l=!1,u=!1;a&&(l=!bn(n),u=jn(n),n=Da(n)),s=new Array(n.length);for(let c=0,h=n.length;c<h;c++)s[c]=t(l?u?$i(Cn(n[c])):Cn(n[c]):n[c],c,void 0,r)}else if(typeof n=="number")if(!Number.isInteger(n)||n<0)s=[];else{s=new Array(n);for(let a=0;a<n;a++)s[a]=t(a+1,a,void 0,r)}else if(ye(n))if(n[Symbol.iterator])s=Array.from(n,(a,l)=>t(a,l,void 0,r));else{const a=Object.keys(n);s=new Array(a.length);for(let l=0,u=a.length;l<u;l++){const c=a[l];s[l]=t(n[c],c,l,r)}}else s=[];return s}const Zl=n=>n?ip(n)?Ha(n):Zl(n.parent):null,Wr=ke(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>Zl(n.parent),$root:n=>Zl(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>Nd(n),$forceUpdate:n=>n.f||(n.f=()=>{Na(n.update)}),$nextTick:n=>n.n||(n.n=cg.bind(n.proxy)),$watch:n=>gg.bind(n)}),sl=(n,t)=>n!==Te&&!n.__isScriptSetup&&he(n,t),Ig={get({_:n},t){if(t==="__v_skip")return!0;const{ctx:e,setupState:i,data:s,props:r,accessCache:o,type:a,appContext:l}=n;if(t[0]!=="$"){const f=o[t];if(f!==void 0)switch(f){case 1:return i[t];case 2:return s[t];case 4:return e[t];case 3:return r[t]}else{if(sl(i,t))return o[t]=1,i[t];if(s!==Te&&he(s,t))return o[t]=2,s[t];if(he(r,t))return o[t]=3,r[t];if(e!==Te&&he(e,t))return o[t]=4,e[t];Jl&&(o[t]=0)}}const u=Wr[t];let c,h;if(u)return t==="$attrs"&&Ze(n.attrs,"get",""),u(n);if((c=a.__cssModules)&&(c=c[t]))return c;if(e!==Te&&he(e,t))return o[t]=4,e[t];if(h=l.config.globalProperties,he(h,t))return h[t]},set({_:n},t,e){const{data:i,setupState:s,ctx:r}=n;return sl(s,t)?(s[t]=e,!0):i!==Te&&he(i,t)?(i[t]=e,!0):he(n.props,t)||t[0]==="$"&&t.slice(1)in n?!1:(r[t]=e,!0)},has({_:{data:n,setupState:t,accessCache:e,ctx:i,appContext:s,props:r,type:o}},a){let l;return!!(e[a]||n!==Te&&a[0]!=="$"&&he(n,a)||sl(t,a)||he(r,a)||he(i,a)||he(Wr,a)||he(s.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(n,t,e){return e.get!=null?n._.accessCache[t]=0:he(e,"value")&&this.set(n,t,e.value,null),Reflect.defineProperty(n,t,e)}};function Yu(n){return Xt(n)?n.reduce((t,e)=>(t[e]=null,t),{}):n}let Jl=!0;function Ug(n){const t=Nd(n),e=n.proxy,i=n.ctx;Jl=!1,t.beforeCreate&&qu(t.beforeCreate,n,"bc");const{data:s,computed:r,methods:o,watch:a,provide:l,inject:u,created:c,beforeMount:h,mounted:f,beforeUpdate:d,updated:m,activated:_,deactivated:g,beforeDestroy:p,beforeUnmount:E,destroyed:M,unmounted:v,render:U,renderTracked:P,renderTriggered:T,errorCaptured:D,serverPrefetch:S,expose:y,inheritAttrs:L,components:N,directives:B,filters:$}=t;if(u&&Ng(u,i,null),o)for(const tt in o){const X=o[tt];Qt(X)&&(i[tt]=X.bind(e))}if(s){const tt=s.call(e,e);ye(tt)&&(n.data=Ia(tt))}if(Jl=!0,r)for(const tt in r){const X=r[tt],pt=Qt(X)?X.bind(e,e):Qt(X.get)?X.get.bind(e,e):oi,_t=!Qt(X)&&Qt(X.set)?X.set.bind(e):oi,xt=Wn({get:pt,set:_t});Object.defineProperty(i,tt,{enumerable:!0,configurable:!0,get:()=>xt.value,set:It=>xt.value=It})}if(a)for(const tt in a)Ud(a[tt],i,e,tt);if(l){const tt=Qt(l)?l.call(e):l;Reflect.ownKeys(tt).forEach(X=>{dg(X,tt[X])})}c&&qu(c,n,"c");function J(tt,X){Xt(X)?X.forEach(pt=>tt(pt.bind(e))):X&&tt(X.bind(e))}if(J(Eg,h),J(mr,f),J(bg,d),J(Tg,m),J(Mg,_),J(Sg,g),J(Lg,D),J(Pg,P),J(Rg,T),J(gr,E),J(Ag,v),J(Cg,S),Xt(y))if(y.length){const tt=n.exposed||(n.exposed={});y.forEach(X=>{Object.defineProperty(tt,X,{get:()=>e[X],set:pt=>e[X]=pt,enumerable:!0})})}else n.exposed||(n.exposed={});U&&n.render===oi&&(n.render=U),L!=null&&(n.inheritAttrs=L),N&&(n.components=N),B&&(n.directives=B),S&&Dd(n)}function Ng(n,t,e=oi){Xt(n)&&(n=Ql(n));for(const i in n){const s=n[i];let r;ye(s)?"default"in s?r=Jo(s.from||i,s.default,!0):r=Jo(s.from||i):r=Jo(s),Je(r)?Object.defineProperty(t,i,{enumerable:!0,configurable:!0,get:()=>r.value,set:o=>r.value=o}):t[i]=r}}function qu(n,t,e){On(Xt(n)?n.map(i=>i.bind(t.proxy)):n.bind(t.proxy),t,e)}function Ud(n,t,e,i){let s=i.includes(".")?Ad(e,i):()=>e[i];if(Le(n)){const r=t[n];Qt(r)&&nl(s,r)}else if(Qt(n))nl(s,n.bind(e));else if(ye(n))if(Xt(n))n.forEach(r=>Ud(r,t,e,i));else{const r=Qt(n.handler)?n.handler.bind(e):t[n.handler];Qt(r)&&nl(s,r,n)}}function Nd(n){const t=n.type,{mixins:e,extends:i}=t,{mixins:s,optionsCache:r,config:{optionMergeStrategies:o}}=n.appContext,a=r.get(t);let l;return a?l=a:!s.length&&!e&&!i?l=t:(l={},s.length&&s.forEach(u=>fa(l,u,o,!0)),fa(l,t,o)),ye(t)&&r.set(t,l),l}function fa(n,t,e,i=!1){const{mixins:s,extends:r}=t;r&&fa(n,r,e,!0),s&&s.forEach(o=>fa(n,o,e,!0));for(const o in t)if(!(i&&o==="expose")){const a=Og[o]||e&&e[o];n[o]=a?a(n[o],t[o]):t[o]}return n}const Og={data:ju,props:Ku,emits:Ku,methods:Or,computed:Or,beforeCreate:rn,created:rn,beforeMount:rn,mounted:rn,beforeUpdate:rn,updated:rn,beforeDestroy:rn,beforeUnmount:rn,destroyed:rn,unmounted:rn,activated:rn,deactivated:rn,errorCaptured:rn,serverPrefetch:rn,components:Or,directives:Or,watch:Bg,provide:ju,inject:Fg};function ju(n,t){return t?n?function(){return ke(Qt(n)?n.call(this,this):n,Qt(t)?t.call(this,this):t)}:t:n}function Fg(n,t){return Or(Ql(n),Ql(t))}function Ql(n){if(Xt(n)){const t={};for(let e=0;e<n.length;e++)t[n[e]]=n[e];return t}return n}function rn(n,t){return n?[...new Set([].concat(n,t))]:t}function Or(n,t){return n?ke(Object.create(null),n,t):t}function Ku(n,t){return n?Xt(n)&&Xt(t)?[...new Set([...n,...t])]:ke(Object.create(null),Yu(n),Yu(t??{})):t}function Bg(n,t){if(!n)return t;if(!t)return n;const e=ke(Object.create(null),n);for(const i in t)e[i]=rn(n[i],t[i]);return e}function Od(){return{app:null,config:{isNativeTag:$f,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let zg=0;function kg(n,t){return function(i,s=null){Qt(i)||(i=ke({},i)),s!=null&&!ye(s)&&(s=null);const r=Od(),o=new WeakSet,a=[];let l=!1;const u=r.app={_uid:zg++,_component:i,_props:s,_container:null,_context:r,_instance:null,version:v0,get config(){return r.config},set config(c){},use(c,...h){return o.has(c)||(c&&Qt(c.install)?(o.add(c),c.install(u,...h)):Qt(c)&&(o.add(c),c(u,...h))),u},mixin(c){return r.mixins.includes(c)||r.mixins.push(c),u},component(c,h){return h?(r.components[c]=h,u):r.components[c]},directive(c,h){return h?(r.directives[c]=h,u):r.directives[c]},mount(c,h,f){if(!l){const d=u._ceVNode||re(i,s);return d.appContext=r,f===!0?f="svg":f===!1&&(f=void 0),n(d,c,f),l=!0,u._container=c,c.__vue_app__=u,Ha(d.component)}},onUnmount(c){a.push(c)},unmount(){l&&(On(a,u._instance,16),n(null,u._container),delete u._container.__vue_app__)},provide(c,h){return r.provides[c]=h,u},runWithContext(c){const h=Js;Js=u;try{return c()}finally{Js=h}}};return u}}let Js=null;const Hg=(n,t)=>t==="modelValue"||t==="model-value"?n.modelModifiers:n[`${t}Modifiers`]||n[`${$n(t)}Modifiers`]||n[`${ws(t)}Modifiers`];function Vg(n,t,...e){if(n.isUnmounted)return;const i=n.vnode.props||Te;let s=e;const r=t.startsWith("update:"),o=r&&Hg(i,t.slice(7));o&&(o.trim&&(s=e.map(c=>Le(c)?c.trim():c)),o.number&&(s=s.map(bm)));let a,l=i[a=ja(t)]||i[a=ja($n(t))];!l&&r&&(l=i[a=ja(ws(t))]),l&&On(l,n,6,s);const u=i[a+"Once"];if(u){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,On(u,n,6,s)}}const Gg=new WeakMap;function Fd(n,t,e=!1){const i=e?Gg:t.emitsCache,s=i.get(n);if(s!==void 0)return s;const r=n.emits;let o={},a=!1;if(!Qt(n)){const l=u=>{const c=Fd(u,t,!0);c&&(a=!0,ke(o,c))};!e&&t.mixins.length&&t.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!r&&!a?(ye(n)&&i.set(n,null),null):(Xt(r)?r.forEach(l=>o[l]=null):ke(o,r),ye(n)&&i.set(n,o),o)}function Ba(n,t){return!n||!Ta(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),he(n,t[0].toLowerCase()+t.slice(1))||he(n,ws(t))||he(n,t))}function Zu(n){const{type:t,vnode:e,proxy:i,withProxy:s,propsOptions:[r],slots:o,attrs:a,emit:l,render:u,renderCache:c,props:h,data:f,setupState:d,ctx:m,inheritAttrs:_}=n,g=ca(n);let p,E;try{if(e.shapeFlag&4){const v=s||i,U=v;p=ti(u.call(U,v,c,h,d,f,m)),E=a}else{const v=t;p=ti(v.length>1?v(h,{attrs:a,slots:o,emit:l}):v(h,null)),E=t.props?a:Wg(a)}}catch(v){vs.length=0,Ua(v,n,1),p=re(nn)}let M=p;if(E&&_!==!1){const v=Object.keys(E),{shapeFlag:U}=M;v.length&&U&7&&(r&&v.some(Aa)&&(E=Xg(E,r)),M=Yi(M,E,!1,!0))}if(e.dirs&&(M=Yi(M,null,!1,!0),M.dirs=M.dirs?M.dirs.concat(e.dirs):e.dirs),e.transition){const v=Oa(M.type)&&ua(M)||M;_s(v,e.transition)}return p=M,ca(g),p}function Bd(n,t=!0){let e;for(let i=0;i<n.length;i++){const s=n[i];if(io(s)){if(s.type!==nn||s.children==="v-if"){if(e)return;e=s}}else return}return e}const Wg=n=>{let t;for(const e in n)(e==="class"||e==="style"||Ta(e))&&((t||(t={}))[e]=n[e]);return t},Xg=(n,t)=>{const e={};for(const i in n)(!Aa(i)||!(i.slice(9)in t))&&(e[i]=n[i]);return e};function $g(n,t,e){const{props:i,children:s,component:r}=n,{props:o,children:a,patchFlag:l}=t,u=r.emitsOptions;if(t.dirs||t.transition)return!0;if(e&&l>=0){if(l&1024)return!0;if(l&16)return i?Ju(i,o,u):!!o;if(l&8){const c=t.dynamicProps;for(let h=0;h<c.length;h++){const f=c[h];if(zd(o,i,f)&&!Ba(u,f))return!0}}}else return(s||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?Ju(i,o,u):!0:!!o;return!1}function Ju(n,t,e){const i=Object.keys(t);if(i.length!==Object.keys(n).length)return!0;for(let s=0;s<i.length;s++){const r=i[s];if(!he(n,r)||zd(t,n,r)&&!Ba(e,r))return!0}return!1}function zd(n,t,e){const i=n[e],s=t[e];return e==="style"&&ye(i)&&ye(s)?!La(i,s):i!==s}function Yg({vnode:n,parent:t,suspense:e},i){for(;t;){const s=t.subTree;if(s.suspense&&s.suspense.activeBranch===n&&(s.suspense.vnode.el=s.el=i,n=s),s===n)(n=t.vnode).el=i,t=t.parent;else break}e&&e.activeBranch===n&&(e.vnode.el=i)}const kd={},Hd=()=>Object.create(kd),Vd=n=>Object.getPrototypeOf(n)===kd;function qg(n,t,e,i=!1){const s={},r=Hd();n.propsDefaults=Object.create(null),Gd(n,t,s,r);for(const o in n.propsOptions[0])o in s||(s[o]=void 0);e?n.props=i?s:Qm(s):n.type.props?n.props=s:n.props=r,n.attrs=r}function jg(n,t,e,i){const{props:s,attrs:r,vnode:{patchFlag:o}}=n,a=ue(s),[l]=n.propsOptions;let u=!1;if((i||o>0)&&!(o&16)){if(o&8){const c=n.vnode.dynamicProps;for(let h=0;h<c.length;h++){let f=c[h];if(Ba(n.emitsOptions,f))continue;const d=t[f];if(l)if(he(r,f))d!==r[f]&&(r[f]=d,u=!0);else{const m=$n(f);s[m]=tc(l,a,m,d,n,!1)}else d!==r[f]&&(r[f]=d,u=!0)}}}else{Gd(n,t,s,r)&&(u=!0);let c;for(const h in a)(!t||!he(t,h)&&((c=ws(h))===h||!he(t,c)))&&(l?e&&(e[h]!==void 0||e[c]!==void 0)&&(s[h]=tc(l,a,h,void 0,n,!0)):delete s[h]);if(r!==a)for(const h in r)(!t||!he(t,h))&&(delete r[h],u=!0)}u&&wi(n.attrs,"set","")}function Gd(n,t,e,i){const[s,r]=n.propsOptions;let o=!1,a;if(t)for(let l in t){if(zr(l))continue;const u=t[l];let c;s&&he(s,c=$n(l))?!r||!r.includes(c)?e[c]=u:(a||(a={}))[c]=u:Ba(n.emitsOptions,l)||(!(l in i)||u!==i[l])&&(i[l]=u,o=!0)}if(r){const l=ue(e),u=a||Te;for(let c=0;c<r.length;c++){const h=r[c];e[h]=tc(s,l,h,u[h],n,!he(u,h))}}return o}function tc(n,t,e,i,s,r){const o=n[e];if(o!=null){const a=he(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&Qt(l)){const{propsDefaults:u}=s;if(e in u)i=u[e];else{const c=mo(s);i=u[e]=l.call(null,t),c()}}else i=l;s.ce&&s.ce._setProp(e,i)}o[0]&&(r&&!a?i=!1:o[1]&&(i===""||i===ws(e))&&(i=!0))}return i}const Kg=new WeakMap;function Wd(n,t,e=!1){const i=e?Kg:t.propsCache,s=i.get(n);if(s)return s;const r=n.props,o={},a=[];let l=!1;if(!Qt(n)){const c=h=>{l=!0;const[f,d]=Wd(h,t,!0);ke(o,f),d&&a.push(...d)};!e&&t.mixins.length&&t.mixins.forEach(c),n.extends&&c(n.extends),n.mixins&&n.mixins.forEach(c)}if(!r&&!l)return ye(n)&&i.set(n,ds),ds;if(Xt(r))for(let c=0;c<r.length;c++){const h=$n(r[c]);Qu(h)&&(o[h]=Te)}else if(r)for(const c in r){const h=$n(c);if(Qu(h)){const f=r[c],d=o[h]=Xt(f)||Qt(f)?{type:f}:ke({},f),m=d.type;let _=!1,g=!0;if(Xt(m))for(let p=0;p<m.length;++p){const E=m[p],M=Qt(E)&&E.name;if(M==="Boolean"){_=!0;break}else M==="String"&&(g=!1)}else _=Qt(m)&&m.name==="Boolean";d[0]=_,d[1]=g,(_||he(d,"default"))&&a.push(h)}}const u=[o,a];return ye(n)&&i.set(n,u),u}function Qu(n){return n[0]!=="$"&&!zr(n)}const ru=n=>n==="_"||n==="_ctx"||n==="$stable",ou=n=>Xt(n)?n.map(ti):[ti(n)],Zg=(n,t,e)=>{if(t._n)return t;const i=bd((...s)=>ou(t(...s)),e);return i._c=!1,i},Xd=(n,t,e)=>{const i=n._ctx;for(const s in n){if(ru(s))continue;const r=n[s];if(Qt(r))t[s]=Zg(s,r,i);else if(r!=null){const o=ou(r);t[s]=()=>o}}},$d=(n,t)=>{const e=ou(t);n.slots.default=()=>e},Yd=(n,t,e)=>{for(const i in t)(e||!ru(i))&&(n[i]=t[i])},Jg=(n,t,e)=>{const i=n.slots=Hd();if(n.vnode.shapeFlag&32){const s=t._;s?(Yd(i,t,e),e&&Zf(i,"_",s,!0)):Xd(t,i)}else t&&$d(n,t)},Qg=(n,t,e)=>{const{vnode:i,slots:s}=n;let r=!0,o=Te;if(i.shapeFlag&32){const a=t._;a?e&&a===1?r=!1:Yd(s,t,e):(r=!t.$stable,Xd(t,s)),o=t}else t&&($d(n,t),o={default:1});if(r)for(const a in s)!ru(a)&&o[a]==null&&delete s[a]},an=r0;function t0(n){return e0(n)}function e0(n,t){const e=Ra();e.__VUE__=!0;const{insert:i,remove:s,patchProp:r,createElement:o,createText:a,createComment:l,setText:u,setElementText:c,parentNode:h,nextSibling:f,setScopeId:d=oi,insertStaticContent:m}=n,_=(R,C,O,w=null,j=null,k=null,et=void 0,K=null,ot=!!C.dynamicChildren)=>{if(R===C)return;R&&!cs(R,C)&&(w=at(R),It(R,j,k,!0),R=null),C.patchFlag===-2&&(ot=!1,C.dynamicChildren=null),C.dynamicChildren&&R&&R.dynamicChildren&&R.dynamicChildren.hasOnce&&(C.dynamicChildren===ds&&(C.dynamicChildren=[]),C.dynamicChildren.hasOnce=!0);const{type:V,ref:b,shapeFlag:x}=C;switch(V){case za:g(R,C,O,w);break;case nn:p(R,C,O,w);break;case $r:R==null&&E(C,O,w,et);break;case Se:N(R,C,O,w,j,k,et,K,ot);break;default:x&1?U(R,C,O,w,j,k,et,K,ot):x&6?B(R,C,O,w,j,k,et,K,ot):(x&64||x&128)&&V.process(R,C,O,w,j,k,et,K,ot,gt)}b!=null&&j?Vr(b,R&&R.ref,k,C||R,!C):b==null&&R&&R.ref!=null&&Vr(R.ref,null,k,R,!0)},g=(R,C,O,w)=>{if(R==null)i(C.el=a(C.children),O,w);else{const j=C.el=R.el;C.children!==R.children&&u(j,C.children)}},p=(R,C,O,w)=>{R==null?i(C.el=l(C.children||""),O,w):C.el=R.el},E=(R,C,O,w)=>{[R.el,R.anchor]=m(R.children,C,O,w,R.el,R.anchor)},M=({el:R,anchor:C},O,w)=>{let j;for(;R&&R!==C;)j=f(R),i(R,O,w),R=j;i(C,O,w)},v=({el:R,anchor:C})=>{let O;for(;R&&R!==C;)O=f(R),s(R),R=O;s(C)},U=(R,C,O,w,j,k,et,K,ot)=>{if(C.type==="svg"?et="svg":C.type==="math"&&(et="mathml"),R==null)P(C,O,w,j,k,et,K,ot);else{const V=R.el&&R.el._isVueCE?R.el:null;try{V&&V._beginPatch(),S(R,C,j,k,et,K,ot)}finally{V&&V._endPatch()}}},P=(R,C,O,w,j,k,et,K)=>{let ot,V;const{props:b,shapeFlag:x,transition:z,dirs:G}=R;if(ot=R.el=o(R.type,k,b&&b.is,b),x&8?c(ot,R.children):x&16&&D(R.children,ot,null,w,j,rl(R,k),et,K),G&&Zi(R,null,w,"created"),T(ot,R,R.scopeId,et,w),b){for(const it in b)it!=="value"&&!zr(it)&&r(ot,it,null,b[it],k,w);"value"in b&&r(ot,"value",null,b.value,k),(V=b.onVnodeBeforeMount)&&Zn(V,w,R)}G&&Zi(R,null,w,"beforeMount");const nt=n0(j,z);nt?z.beforeEnter(ot):z&&!z.persisted&&(ot[s0]=!0),i(ot,C,O),((V=b&&b.onVnodeMounted)||nt||G)&&an(()=>{try{V&&Zn(V,w,R),nt&&z.enter(ot),G&&Zi(R,null,w,"mounted")}finally{}},j)},T=(R,C,O,w,j)=>{if(O&&d(R,O),w)for(let k=0;k<w.length;k++)d(R,w[k]);if(j){let k=j.subTree;if(C===k||Kd(k.type)&&(k.ssContent===C||k.ssFallback===C)){const et=j.vnode;T(R,et,et.scopeId,et.slotScopeIds,j.parent)}}},D=(R,C,O,w,j,k,et,K,ot=0)=>{for(let V=ot;V<R.length;V++){const b=R[V]=K?ei(R[V]):ti(R[V]);_(null,b,C,O,w,j,k,et,K)}},S=(R,C,O,w,j,k,et)=>{const K=C.el=R.el;let{patchFlag:ot,dynamicChildren:V,dirs:b}=C;ot|=R.patchFlag&16;const x=R.props||Te,z=C.props||Te;let G;if(O&&Ji(O,!1),(G=z.onVnodeBeforeUpdate)&&Zn(G,O,C,R),b&&Zi(C,R,O,"beforeUpdate"),O&&Ji(O,!0),V&&(!R.dynamicChildren||R.dynamicChildren.length!==V.length)&&(ot=0,et=!1,V=null),(x.innerHTML&&z.innerHTML==null||x.textContent&&z.textContent==null)&&c(K,""),V?y(R.dynamicChildren,V,K,O,w,rl(C,j),k):et||X(R,C,K,null,O,w,rl(C,j),k,!1),ot>0){if(ot&16)L(K,x,z,O,j);else if(ot&2&&x.class!==z.class&&r(K,"class",null,z.class,j),ot&4&&r(K,"style",x.style,z.style,j),ot&8){const nt=C.dynamicProps;for(let it=0;it<nt.length;it++){const yt=nt[it],vt=x[yt],bt=z[yt];(bt!==vt||yt==="value")&&r(K,yt,vt,bt,j,O)}}ot&1&&R.children!==C.children&&c(K,C.children)}else!et&&V==null&&L(K,x,z,O,j);((G=z.onVnodeUpdated)||b)&&an(()=>{G&&Zn(G,O,C,R),b&&Zi(C,R,O,"updated")},w)},y=(R,C,O,w,j,k,et)=>{for(let K=0;K<C.length;K++){const ot=R[K],V=C[K],b=ot.el||Xr(ot),x=b&&(ot.type===Se||!cs(ot,V)||ot.shapeFlag&198)?h(b):O;_(ot,V,x,null,w,j,k,et,!0)}},L=(R,C,O,w,j)=>{if(C!==O){if(C!==Te)for(const k in C)!zr(k)&&!(k in O)&&r(R,k,C[k],null,j,w);for(const k in O){if(zr(k))continue;const et=O[k],K=C[k];et!==K&&k!=="value"&&r(R,k,K,et,j,w)}"value"in O&&r(R,"value",C.value,O.value,j)}},N=(R,C,O,w,j,k,et,K,ot)=>{const V=C.el=R?R.el:a(""),b=C.anchor=R?R.anchor:a("");let{patchFlag:x,dynamicChildren:z,slotScopeIds:G}=C;G&&(K=K?K.concat(G):G),R==null?(i(V,O,w),i(b,O,w),D(C.children||[],O,b,j,k,et,K,ot)):x>0&&x&64&&z&&R.dynamicChildren&&R.dynamicChildren.length===z.length?(y(R.dynamicChildren,z,O,j,k,et,K),(C.key!=null||j&&C===j.subTree)&&qd(R,C,!0)):X(R,C,O,b,j,k,et,K,ot)},B=(R,C,O,w,j,k,et,K,ot)=>{C.slotScopeIds=K,R==null?C.shapeFlag&512?j.ctx.activate(C,O,w,et,ot):$(C,O,w,j,k,et,ot):Q(R,C,ot)},$=(R,C,O,w,j,k,et)=>{const K=R.component=h0(R,w,j);if(Fa(R)&&(K.ctx.renderer=gt),f0(K,!1,et),K.asyncDep){if(j&&j.registerDep(K,J,et,k),!R.el){const ot=K.subTree=re(nn);p(null,ot,C,O),R.placeholder=ot.el}}else J(K,R,C,O,j,k,et)},Q=(R,C,O)=>{const w=C.component=R.component;if($g(R,C,O))if(w.asyncDep&&!w.asyncResolved){C.el=R.el,C.placeholder=R.placeholder,tt(w,C,O);return}else w.next=C,w.update();else C.el=R.el,C.placeholder=R.placeholder,w.vnode=C},J=(R,C,O,w,j,k,et)=>{const K=()=>{if(R.isMounted){let{next:x,bu:z,u:G,parent:nt,vnode:it}=R;{const mt=jd(R);if(mt){x&&(x.el=it.el,tt(R,x,et)),mt.asyncDep.then(()=>{const Pt=()=>{R.job.flags&8||(j&&j.pendingBranch?an(Pt,j):V())};Pt.flags=48,an(Pt,j)});return}}let yt=x,vt;Ji(R,!1),x?(x.el=it.el,tt(R,x,et)):x=it,z&&Ka(z),(vt=x.props&&x.props.onVnodeBeforeUpdate)&&Zn(vt,nt,x,it),Ji(R,!0);const bt=Zu(R),Yt=R.subTree;R.subTree=bt,_(Yt,bt,h(Yt.el||Xr(Yt)),at(Yt),R,j,k),x.el=bt.el,yt===null&&Yg(R,bt.el),G&&an(G,j),(vt=x.props&&x.props.onVnodeUpdated)&&an(()=>Zn(vt,nt,x,it),j)}else{let x;const{el:z,props:G}=C,{bm:nt,m:it,parent:yt,root:vt,type:bt}=R,Yt=Gr(C);Ji(R,!1),nt&&Ka(nt),!Yt&&(x=G&&G.onVnodeBeforeMount)&&Zn(x,yt,C),Ji(R,!0);{vt.ce&&vt.ce._hasShadowRoot()&&vt.ce._injectChildStyle(bt,R.parent?R.parent.type:void 0);const mt=R.subTree=Zu(R);_(null,mt,O,w,R,j,k),C.el=mt.el}if(it&&an(it,j),!Yt&&(x=G&&G.onVnodeMounted)){const mt=C;an(()=>Zn(x,yt,mt),j)}(C.shapeFlag&256||yt&&Gr(yt.vnode)&&yt.vnode.shapeFlag&256)&&R.a&&an(R.a,j),R.isMounted=!0,C=O=w=null}};R.scope.on();const ot=R.effect=new id(K);R.scope.off();const V=R.update=ot.run.bind(ot),b=R.job=ot.runIfDirty.bind(ot);b.i=R,b.id=R.uid,ot.scheduler=()=>Na(b),Ji(R,!0),V()},tt=(R,C,O)=>{C.component=R;const w=R.vnode.props;R.vnode=C,R.next=null,jg(R,C.props,w,O),Qg(R,C.children,O),li(),Md(R),ci()},X=(R,C,O,w,j,k,et,K,ot=!1)=>{const V=R&&R.children,b=R?R.shapeFlag:0,x=C.children,{patchFlag:z,shapeFlag:G}=C;if(z>0){if(z&128){_t(V,x,O,w,j,k,et,K,ot);return}else if(z&256){pt(V,x,O,w,j,k,et,K,ot);return}}G&8?(b&16&&Tt(V,j,k),x!==V&&c(O,x)):b&16?G&16?_t(V,x,O,w,j,k,et,K,ot):Tt(V,j,k,!0):(b&8&&c(O,""),G&16&&D(x,O,w,j,k,et,K,ot))},pt=(R,C,O,w,j,k,et,K,ot)=>{R=R||ds,C=C||ds;const V=R.length,b=C.length,x=Math.min(V,b);let z;for(z=0;z<x;z++){const G=C[z]=ot?ei(C[z]):ti(C[z]);_(R[z],G,O,null,j,k,et,K,ot)}V>b?Tt(R,j,k,!0,!1,x):D(C,O,w,j,k,et,K,ot,x)},_t=(R,C,O,w,j,k,et,K,ot)=>{let V=0;const b=C.length;let x=R.length-1,z=b-1;for(;V<=x&&V<=z;){const G=R[V],nt=C[V]=ot?ei(C[V]):ti(C[V]);if(cs(G,nt))_(G,nt,O,null,j,k,et,K,ot);else break;V++}for(;V<=x&&V<=z;){const G=R[x],nt=C[z]=ot?ei(C[z]):ti(C[z]);if(cs(G,nt))_(G,nt,O,null,j,k,et,K,ot);else break;x--,z--}if(V>x){if(V<=z){const G=z+1,nt=G<b?C[G].el:w;for(;V<=z;)_(null,C[V]=ot?ei(C[V]):ti(C[V]),O,nt,j,k,et,K,ot),V++}}else if(V>z)for(;V<=x;)It(R[V],j,k,!0),V++;else{const G=V,nt=V,it=new Map;for(V=nt;V<=z;V++){const zt=C[V]=ot?ei(C[V]):ti(C[V]);zt.key!=null&&it.set(zt.key,V)}let yt,vt=0;const bt=z-nt+1;let Yt=!1,mt=0;const Pt=new Array(bt);for(V=0;V<bt;V++)Pt[V]=0;for(V=G;V<=x;V++){const zt=R[V];if(vt>=bt){It(zt,j,k,!0);continue}let Ct;if(zt.key!=null)Ct=it.get(zt.key);else for(yt=nt;yt<=z;yt++)if(Pt[yt-nt]===0&&cs(zt,C[yt])){Ct=yt;break}Ct===void 0?It(zt,j,k,!0):(Pt[Ct-nt]=V+1,Ct>=mt?mt=Ct:Yt=!0,_(zt,C[Ct],O,null,j,k,et,K,ot),vt++)}const Ht=Yt?i0(Pt):ds;for(yt=Ht.length-1,V=bt-1;V>=0;V--){const zt=nt+V,Ct=C[zt],oe=C[zt+1],Zt=zt+1<b?oe.el||Xr(oe):w;Pt[V]===0?_(null,Ct,O,Zt,j,k,et,K,ot):Yt&&(yt<0||V!==Ht[yt]?xt(Ct,O,Zt,2):yt--)}}},xt=(R,C,O,w,j=null)=>{const{el:k,type:et,transition:K,children:ot,shapeFlag:V}=R;if(V&6){xt(R.component.subTree,C,O,w);return}if(V&128){R.suspense.move(C,O,w);return}if(V&64){et.move(R,C,O,gt);return}if(et===Se){i(k,C,O);for(let x=0;x<ot.length;x++)xt(ot[x],C,O,w);i(R.anchor,C,O);return}if(et===$r){M(R,C,O);return}if(w!==2&&V&1&&K)if(w===0)K.persisted&&!k[wn]?i(k,C,O):(K.beforeEnter(k),i(k,C,O),an(()=>K.enter(k),j));else{const{leave:x,delayLeave:z,afterLeave:G}=K,nt=()=>{R.ctx.isUnmounted?s(k):i(k,C,O)},it=()=>{const yt=k._isLeaving||!!k[wn];k._isLeaving&&k[wn](!0),K.persisted&&!yt?nt():x(k,()=>{nt(),G&&G()})};z?z(k,nt,it):it()}else i(k,C,O)},It=(R,C,O,w=!1,j=!1)=>{const{type:k,props:et,ref:K,children:ot,dynamicChildren:V,shapeFlag:b,patchFlag:x,dirs:z,cacheIndex:G,memo:nt}=R;if((x===-2||V&&V.hasOnce)&&(j=!1),K!=null&&(li(),Vr(K,null,O,R,!0),ci()),G!=null&&(!R.ctx||R.ctx===C)&&(C.renderCache[G]=void 0),b&256&&C.ctx.deactivate(R))return;const it=b&1&&z,yt=!Gr(R);let vt;if(yt&&(vt=et&&et.onVnodeBeforeUnmount)&&Zn(vt,C,R),b&6)ht(R.component,O,w);else{if(b&128){R.suspense.unmount(O,w);return}it&&Zi(R,null,C,"beforeUnmount"),b&64?R.type.remove(R,C,O,gt,w):V&&!V.hasOnce&&(k!==Se||x>0&&x&64)?Tt(V,C,O,!1,!0):(k===Se&&x&384||!j&&b&16)&&Tt(ot,C,O),w&&te(R)}const bt=nt!=null&&G==null;(yt&&(vt=et&&et.onVnodeUnmounted)||it||bt)&&an(()=>{vt&&Zn(vt,C,R),it&&Zi(R,null,C,"unmounted"),bt&&(R.el=null)},O)},te=R=>{const{type:C,el:O,anchor:w,transition:j}=R,k=C===Se;if(k&&!j){ct(O,w);return}if(C===$r){v(R),j&&!j.persisted&&j.afterLeave&&j.afterLeave();return}const et=k?to(R):R,K=()=>{k?h(O)&&ct(O,w):s(O),j&&!j.persisted&&j.afterLeave&&j.afterLeave()};if(et&&et.shapeFlag&1&&j&&!j.persisted){const{leave:ot,delayLeave:V}=j,b=et.el,x=()=>ot(b,K);V?V(b,K,x):x()}else K()},ct=(R,C)=>{let O;for(;R!==C;)O=f(R),s(R),R=O;s(C)},ht=(R,C,O)=>{const{bum:w,scope:j,job:k,subTree:et,um:K,m:ot,a:V}=R;th(ot),th(V),w&&Ka(w),j.stop(),k?(k.flags|=8,It(et,R,C,O)):et&&(et.transition=R.vnode.transition,It(et,R,C,O)),K&&an(K,C);const b=()=>{R.isUnmounted=!0};b.flags=16,an(b,C)},Tt=(R,C,O,w=!1,j=!1,k=0)=>{for(let et=k;et<R.length;et++)It(R[et],C,O,w,j)},at=R=>{if(R.shapeFlag&6)return at(R.component.subTree);if(R.shapeFlag&128)return R.suspense.next();const C=f(R.anchor||R.el),O=C&&C[_g];return O?f(O):C},ft=(R,C,O)=>{const w=R&&C._vnode?void 0:R&&R.component?R.component.uid:u0();fg(()=>{R==null?C._vnode&&It(C._vnode,null,null,!0):_(C._vnode||null,R,C,null,null,null,O),C._vnode=R},w)},gt={p:_,um:It,m:xt,r:te,mt:$,mc:D,pc:X,pbc:y,n:at,o:n};return{render:ft,hydrate:void 0,createApp:kg(ft)}}function rl({type:n,props:t},e){return e==="svg"&&n==="foreignObject"||e==="mathml"&&n==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:e}function Ji({effect:n,job:t},e){e?(n.flags|=32,t.flags|=4):(n.flags&=-33,t.flags&=-5)}function n0(n,t){return(!n||n&&!n.pendingBranch)&&t&&!t.persisted}function qd(n,t,e=!1){const i=n.children,s=t.children;if(Xt(i)&&Xt(s))for(let r=0;r<i.length;r++){const o=i[r];let a=s[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=s[r]=ei(s[r]),a.el=o.el),!e&&a.patchFlag!==-2&&qd(o,a)),a.type===za&&(a.patchFlag===-1&&(a=s[r]=ei(a)),a.el=o.el),a.type===$r&&(a=s[r]=ei(a),a.el=o.el,a.anchor=o.anchor),a.type===nn&&!a.el&&(a.el=o.el)}}function i0(n){const t=n.slice(),e=[0];let i,s,r,o,a;const l=n.length;for(i=0;i<l;i++){const u=n[i];if(u!==0){if(s=e[e.length-1],n[s]<u){t[i]=s,e.push(i);continue}for(r=0,o=e.length-1;r<o;)a=r+o>>1,n[e[a]]<u?r=a+1:o=a;u<n[e[r]]&&(r>0&&(t[i]=e[r-1]),e[r]=i)}}for(r=e.length,o=e[r-1];r-- >0;)e[r]=o,o=t[o];return e}function jd(n){const t=n.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:jd(t)}function th(n){if(n)for(let t=0;t<n.length;t++)n[t].flags|=8}function Xr(n){if(n.placeholder)return n.placeholder;const t=n.component;if(t)return Xr(t.subTree);const e=n.suspense;return e&&e.activeBranch?Xr(e.activeBranch):null}const Kd=n=>n.__isSuspense,s0=Symbol("_deferredEnter");function r0(n,t){t&&t.pendingBranch?Xt(n)?t.effects.push(...n):t.effects.push(n):hg(n)}const Se=Symbol.for("v-fgt"),za=Symbol.for("v-txt"),nn=Symbol.for("v-cmt"),$r=Symbol.for("v-stc"),vs=[];let En=null;function kt(n=!1){vs.push(En=n?null:[])}function Zd(){vs.pop(),En=vs[vs.length-1]||null}let no=1;function da(n,t=!1){no+=n,n<0&&En&&t&&(En.hasOnce=!0)}function Jd(n){return n.dynamicChildren=no>0?En||ds:null,Zd(),no>0&&En&&En.push(n),n}function Wt(n,t,e,i,s,r){return Jd(I(n,t,e,i,s,r,!0))}function ka(n,t,e,i,s){return Jd(re(n,t,e,i,s,!0))}function io(n){return n?n.__v_isVNode===!0:!1}function cs(n,t){return n.type===t.type&&n.key===t.key}const Qd=({key:n})=>n??null,Qo=({ref:n,ref_key:t,ref_for:e})=>(typeof n=="number"&&(n=""+n),n!=null?Le(n)||Je(n)||Qt(n)?{i:Nn,r:n,k:t,f:!!e}:n:null);function I(n,t=null,e=null,i=0,s=null,r=n===Se?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:t,key:t&&Qd(t),ref:t&&Qo(t),scopeId:Ed,slotScopeIds:null,children:e,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:i,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:Nn};return a?(pa(l,e),r&128&&n.normalize(l)):e&&(l.shapeFlag|=Le(e)?8:16),no>0&&!o&&En&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&En.push(l),l}const re=o0;function o0(n,t=null,e=null,i=0,s=null,r=!1){if((!n||n===Dg)&&(n=nn),io(n)){const a=Yi(n,t,!0);if(e&&pa(a,e),no>0&&!r&&En){const l=a.shapeFlag&6?En.indexOf(n):-1;l>-1?En[l]=a:En.push(a)}return a.patchFlag=-2,a}if(g0(n)&&(n=n.__vccOpts),t){t=a0(t);let{class:a,style:l}=t;a&&!Le(a)&&(t.class=Jt(a)),ye(l)&&(su(l)&&!Xt(l)&&(l=ke({},l)),t.style=Pa(l))}const o=Le(n)?1:Kd(n)?128:Oa(n)?64:ye(n)?4:Qt(n)?2:0;return I(n,t,e,i,s,o,r,!0)}function a0(n){return n?su(n)?ke({},n):Vd(n)?ke({},n[rp]||n):n:null}function Yi(n,t,e=!1,i=!1){const{props:s,ref:r,patchFlag:o,children:a,transition:l}=n,u=t?l0(s||{},t):s,c={__v_isVNode:!0,__v_skip:!0,type:n.type,props:u,key:u&&Qd(u),ref:t&&t.ref?e&&r?Xt(r)?r.concat(Qo(t)):[r,Qo(t)]:Qo(t):r,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:t&&n.type!==Se?o===-1?16:o|16:o,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&Yi(n.ssContent),ssFallback:n.ssFallback&&Yi(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce,cacheIndex:n.cacheIndex};return l&&i&&_s(c,l.clone(c)),c}function qt(n=" ",t=0){return re(za,null,n,t)}function tp(n,t){const e=re($r,null,n);return e.staticCount=t,e}function qn(n="",t=!1){return t?(kt(),ka(nn,null,n)):re(nn,null,n)}function ti(n){return n==null||typeof n=="boolean"?re(nn):Xt(n)?re(Se,null,n.slice()):io(n)?ei(n):re(za,null,String(n))}function ei(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:Yi(n)}function pa(n,t){let e=0;const{shapeFlag:i}=n;if(t==null)t=null;else if(Xt(t))e=16;else if(typeof t=="object")if(i&65){const s=t.default;s&&(s._c&&(s._d=!1),pa(n,s()),s._c&&(s._d=!0));return}else{e=32;const s=t._;!s&&!Vd(t)?t._ctx=Nn:s===3&&Nn&&(Nn.slots._===1?t._=1:(t._=2,n.patchFlag|=1024))}else if(Qt(t)){if(i&65){pa(n,{default:t});return}t={default:t,_ctx:Nn},e=32}else t=String(t),i&64?(e=16,t=[qt(t)]):e=8;n.children=t,n.shapeFlag|=e}function l0(...n){const t={};for(let e=0;e<n.length;e++){const i=n[e];for(const s in i)if(s==="class")t.class!==i.class&&(t.class=Jt([t.class,i.class]));else if(s==="style")t.style=Pa([t.style,i.style]);else if(Ta(s)){const r=t[s],o=i[s];o&&r!==o&&!(Xt(r)&&r.includes(o))?t[s]=r?[].concat(r,o):o:o==null&&r==null&&!Aa(s)&&(t[s]=o)}else s!==""&&(t[s]=i[s])}return t}function Zn(n,t,e,i=null){On(n,t,7,[e,i])}const c0=Od();let ep=0;function u0(){return ep}function h0(n,t,e){const i=n.type,s=(t?t.appContext:n.appContext)||c0,r={uid:ep++,vnode:n,type:i,parent:t,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new ed(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(s.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Wd(i,s),emitsOptions:Fd(i,s),emit:null,emitted:null,propsDefaults:Te,inheritAttrs:i.inheritAttrs,ctx:Te,data:Te,props:Te,attrs:Te,slots:Te,refs:Te,setupState:Te,setupContext:null,suspense:e,suspenseId:e?e.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=t?t.root:r,r.emit=Vg.bind(null,r),n.ce&&n.ce(r),r}let un=null;const np=()=>un||Nn;let ma,so;{const n=Ra(),t=(e,i)=>{let s;return(s=n[e])||(s=n[e]=[]),s.push(i),r=>{s.length>1?s.forEach(o=>o(r)):s[0](r)}};ma=t("__VUE_INSTANCE_SETTERS__",e=>un=e),so=t("__VUE_SSR_SETTERS__",e=>ro=e)}const mo=n=>{const t=un;return ma(n),n.scope.on(),()=>{n.scope.off(),ma(t)}},eh=()=>{un&&un.scope.off(),ma(null)};function ip(n){return n.vnode.shapeFlag&4}let ro=!1;function f0(n,t=!1,e=!1){t&&so(t);const{props:i,children:s}=n.vnode,r=ip(n);qg(n,i,r,t),Jg(n,s,e||t);const o=r?d0(n,t):void 0;return t&&so(!1),o}function d0(n,t){const e=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,Ig);const{setup:i}=e;if(i){li();const s=n.setupContext=i.length>1?m0(n):null,r=mo(n),o=po(i,n,0,[n.props,s]),a=Yf(o);if(ci(),r(),(a||n.sp)&&!Gr(n)&&Dd(n),a){if(o.then(eh,eh),t)return o.then(l=>{so(!0);try{nh(n,l,t)}finally{so(!1)}}).catch(l=>{Ua(l,n,0,void 0,!0),n.ssrRender=(u,c)=>c("<!---->")});n.asyncDep=o}else nh(n,o)}else sp(n)}function nh(n,t,e){Qt(t)?n.type.__ssrInlineRender?n.ssrRender=t:n.render=t:ye(t)&&(n.setupState=vd(t)),sp(n)}function sp(n,t,e){const i=n.type;n.render||(n.render=i.render||oi);{const s=mo(n);li();try{Ug(n)}finally{ci(),s()}}}const rp=Symbol(),p0={get(n,t){return Ze(n,"get",""),t===rp?n:n[t]}};function m0(n){const t=e=>{n.exposed=e||{}};return{attrs:new Proxy(n.attrs,p0),slots:n.slots,emit:n.emit,expose:t}}function Ha(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(vd(tg(n.exposed)),{get(t,e){if(e in t)return t[e];if(e in Wr)return Wr[e](n)},has(t,e){return e in t||e in Wr}})):n.proxy}function g0(n){return Qt(n)&&"__vccOpts"in n}const Wn=(n,t)=>rg(n,t,ro);function _0(n,t,e){try{da(-1);const i=arguments.length;return i===2?ye(t)&&!Xt(t)?io(t)?re(n,null,[t]):re(n,t):re(n,null,t):(i>3?e=Array.prototype.slice.call(arguments,2):i===3&&io(e)&&(e=[e]),re(n,t,e))}finally{da(1)}}const v0="3.5.48";/**
* @vue/runtime-dom v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let ec;const ih=typeof window<"u"&&window.trustedTypes;if(ih)try{ec=ih.createPolicy("vue",{createHTML:n=>n})}catch{}const op=ec?n=>ec.createHTML(n):n=>n,x0="http://www.w3.org/2000/svg",y0="http://www.w3.org/1998/Math/MathML",Mi=typeof document<"u"?document:null,sh=Mi&&Mi.createElement("template"),M0={insert:(n,t,e)=>{t.insertBefore(n,e||null)},remove:n=>{const t=n.parentNode;t&&t.removeChild(n)},createElement:(n,t,e,i)=>{const s=t==="svg"?Mi.createElementNS(x0,n):t==="mathml"?Mi.createElementNS(y0,n):e?Mi.createElement(n,{is:e}):Mi.createElement(n);return n==="select"&&i&&i.multiple!=null&&s.setAttribute("multiple",i.multiple),s},createText:n=>Mi.createTextNode(n),createComment:n=>Mi.createComment(n),setText:(n,t)=>{n.nodeValue=t},setElementText:(n,t)=>{n.textContent=t},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>Mi.querySelector(n),setScopeId(n,t){n.setAttribute(t,"")},insertStaticContent(n,t,e,i,s,r){const o=e?e.previousSibling:t.lastChild;if(s&&(s===r||s.nextSibling))for(;t.insertBefore(s.cloneNode(!0),e),!(s===r||!(s=s.nextSibling)););else{sh.innerHTML=op(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const a=sh.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}t.insertBefore(a,e)}return[o?o.nextSibling:t.firstChild,e?e.previousSibling:t.lastChild]}},Li="transition",wr="animation",oo=Symbol("_vtc"),ap={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},S0=ke({},Cd,ap),w0=n=>(n.displayName="Transition",n.props=S0,n),E0=w0((n,{slots:t})=>_0(yg,b0(n),t)),Qi=(n,t=[])=>{Xt(n)?n.forEach(e=>e(...t)):n&&n(...t)},rh=n=>n?Xt(n)?n.some(t=>t.length>1):n.length>1:!1;function b0(n){const t={};for(const N in n)N in ap||(t[N]=n[N]);if(n.css===!1)return t;const{name:e="v",type:i,duration:s,enterFromClass:r=`${e}-enter-from`,enterActiveClass:o=`${e}-enter-active`,enterToClass:a=`${e}-enter-to`,appearFromClass:l=r,appearActiveClass:u=o,appearToClass:c=a,leaveFromClass:h=`${e}-leave-from`,leaveActiveClass:f=`${e}-leave-active`,leaveToClass:d=`${e}-leave-to`}=n,m=T0(s),_=m&&m[0],g=m&&m[1],{onBeforeEnter:p,onEnter:E,onEnterCancelled:M,onLeave:v,onLeaveCancelled:U,onBeforeAppear:P=p,onAppear:T=E,onAppearCancelled:D=M}=t,S=(N,B,$,Q)=>{N._enterResolve=void 0,N._enterCancelled=Q,ts(N,B?c:a),ts(N,B?u:o),$&&$()},y=(N,B)=>{N._leaveResolve=void 0,N._isLeaving=!1,ts(N,h),ts(N,d),ts(N,f),B&&B()},L=N=>(B,$)=>{const Q=N?T:E,J=()=>{B._enterResolve===J&&S(B,N,$)};B._enterResolve=J,Qi(Q,[B,J]),oh(()=>{ts(B,N?l:r),B._enterResolve===J&&(pi(B,N?c:a),rh(Q)||ah(B,i,_,J))})};return ke(t,{onBeforeEnter(N){Qi(p,[N]),pi(N,r),pi(N,o)},onBeforeAppear(N){Qi(P,[N]),pi(N,l),pi(N,u)},onEnter:L(!1),onAppear:L(!0),onLeave(N,B){N._isLeaving=!0;const $=()=>{N._leaveResolve===$&&y(N,B)};N._leaveResolve=$,pi(N,h),N._enterCancelled?(pi(N,f),uh(N)):(uh(N),pi(N,f)),oh(()=>{N._leaveResolve===$&&(ts(N,h),pi(N,d),rh(v)||ah(N,i,g,$))}),Qi(v,[N,$])},onEnterCancelled(N){S(N,!1,void 0,!0),Qi(M,[N])},onAppearCancelled(N){S(N,!0,void 0,!0),Qi(D,[N])},onLeaveCancelled(N){y(N),Qi(U,[N])}})}function T0(n){if(n==null)return null;if(ye(n))return[ol(n.enter),ol(n.leave)];{const t=ol(n);return[t,t]}}function ol(n){return Tm(n)}function pi(n,t){t.split(/\s+/).forEach(e=>e&&n.classList.add(e)),(n[oo]||(n[oo]=new Set)).add(t)}function ts(n,t){t.split(/\s+/).forEach(i=>i&&n.classList.remove(i));const e=n[oo];e&&(e.delete(t),e.size||(n[oo]=void 0))}function oh(n){requestAnimationFrame(()=>{requestAnimationFrame(n)})}let A0=0;function ah(n,t,e,i){const s=n._endId=++A0,r=()=>{s===n._endId&&i()};if(e!=null)return setTimeout(r,e);const{type:o,timeout:a,propCount:l}=C0(n,t);if(!o)return i();const u=o+"end";let c=0;const h=()=>{n.removeEventListener(u,f),r()},f=d=>{d.target===n&&++c>=l&&h()};setTimeout(()=>{c<l&&h()},a+1),n.addEventListener(u,f)}function C0(n,t){const e=window.getComputedStyle(n),i=m=>(e[m]||"").split(", "),s=i(`${Li}Delay`),r=i(`${Li}Duration`),o=lh(s,r),a=i(`${wr}Delay`),l=i(`${wr}Duration`),u=lh(a,l);let c=null,h=0,f=0;t===Li?o>0&&(c=Li,h=o,f=r.length):t===wr?u>0&&(c=wr,h=u,f=l.length):(h=Math.max(o,u),c=h>0?o>u?Li:wr:null,f=c?c===Li?r.length:l.length:0);const d=c===Li&&/\b(?:transform|all)(?:,|$)/.test(i(`${Li}Property`).toString());return{type:c,timeout:h,propCount:f,hasTransform:d}}function lh(n,t){for(;n.length<t.length;)n=n.concat(n);return Math.max(...t.map((e,i)=>ch(e)+ch(n[i])))}function ch(n){return n==="auto"?0:Number(n.slice(0,-1).replace(",","."))*1e3}function uh(n){return(n?n.ownerDocument:document).body.offsetHeight}function R0(n,t,e){const i=n[oo];i&&(t=(t?[t,...i]:[...i]).join(" ")),t==null?n.removeAttribute("class"):e?n.setAttribute("class",t):n.className=t}const ga=Symbol("_vod"),lp=Symbol("_vsh"),Di={name:"show",beforeMount(n,{value:t},e){n[ga]=P0(n,e);const{transition:i}=e;i&&t?i.beforeEnter(n):Er(n,t)},mounted(n,{value:t},{transition:e}){e&&t&&e.enter(n)},updated(n,{value:t,oldValue:e},{transition:i}){!t!=!e&&(i?t?(i.beforeEnter(n),Er(n,!0),i.enter(n)):i.leave(n,()=>{Er(n,!1)}):Er(n,t))},beforeUnmount(n,{value:t}){Er(n,t)}};function Er(n,t){n.style.display=t?n[ga]:"none",n[lp]=!t}let So;function P0(n,{props:t}){let e=n.style.display;const i=t&&t.style;return e==="none"&&i&&(cp(So||(So=document.createElement("div")),null,i),e=So.style.display,So.style.cssText=""),e==="none"?"":e}const L0=Symbol(""),D0=/(?:^|;)\s*display\s*:/;function cp(n,t,e){const i=n.style,s=Le(e);let r=!1;if(e&&!s){if(t)if(Le(t))for(const o of t.split(";")){const a=o.slice(0,o.indexOf(":")).trim();e[a]==null&&Fr(i,a,"")}else for(const o in t)e[o]==null&&Fr(i,o,"");for(const o in e){o==="display"&&(r=!0);const a=e[o];a!=null?U0(n,o,!Le(t)&&t?t[o]:void 0,a)||Fr(i,o,a):Fr(i,o,"")}}else if(s){if(t!==e){const o=i[L0];o&&(e+=";"+o),i.cssText=e,r=D0.test(e)}}else t&&n.removeAttribute("style");ga in n&&((!s||t!==e)&&(n[ga]=r?i.display:""),n[lp]&&(i.display="none"))}const wo=/\s*!important$/;function Fr(n,t,e){if(Xt(e))e.forEach(i=>Fr(n,t,i));else if(e==null&&(e=""),t.startsWith("--"))wo.test(e)?n.setProperty(t,e.replace(wo,""),"important"):n.setProperty(t,e);else{const i=I0(n,t);wo.test(e)?n.setProperty(ws(i),e.replace(wo,""),"important"):n[i]=e}}const hh=["Webkit","Moz","ms"],al={};function I0(n,t){const e=al[t];if(e)return e;let i=$n(t);if(i!=="filter"&&i in n)return al[t]=i;i=Kf(i);for(let s=0;s<hh.length;s++){const r=hh[s]+i;if(r in n)return al[t]=r}return t}function U0(n,t,e,i){return n.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&Le(i)&&e===i}const fh="http://www.w3.org/1999/xlink";function dh(n,t,e,i,s,r=Dm(t)){i&&t.startsWith("xlink:")?e==null?n.removeAttributeNS(fh,t.slice(6,t.length)):n.setAttributeNS(fh,t,e):e==null||r&&!Jf(e)?n.removeAttribute(t):n.setAttribute(t,r?"":ai(e)?String(e):e)}function ph(n,t,e,i,s){if(t==="innerHTML"||t==="textContent"){e!=null&&(n[t]=t==="innerHTML"?op(e):e);return}const r=n.tagName;if(t==="value"&&r!=="PROGRESS"&&!r.includes("-")){const a=r==="OPTION"?n.getAttribute("value")||"":n.value,l=e==null?n.type==="checkbox"?"on":"":String(e);(a!==l||!("_value"in n))&&(n.value=l),e==null&&n.removeAttribute(t),n._value=e;return}let o=!1;if(e===""||e==null){const a=typeof n[t];a==="boolean"?e=Jf(e):e==null&&a==="string"?(e="",o=!0):a==="number"&&(e=0,o=!0)}try{n[t]=e}catch{}o&&n.removeAttribute(s||t)}function N0(n,t,e,i){n.addEventListener(t,e,i)}function O0(n,t,e,i){n.removeEventListener(t,e,i)}const mh=Symbol("_vei");function F0(n,t,e,i,s=null){const r=n[mh]||(n[mh]={}),o=r[t];if(i&&o)o.value=i;else{const[a,l]=k0(t);if(i){const u=r[t]=G0(i,s);N0(n,a,u,l)}else o&&(O0(n,a,o,l),r[t]=void 0)}}const B0=/(Once|Passive|Capture)$/,z0=/^on:?(?:Once|Passive|Capture)$/;function k0(n){let t,e;for(;(e=n.match(B0))&&!z0.test(n);)t||(t={}),n=n.slice(0,n.length-e[1].length),t[e[1].toLowerCase()]=!0;return[n[2]===":"?n.slice(3):ws(n.slice(2)),t]}let ll=0;const H0=Promise.resolve(),V0=()=>ll||(H0.then(()=>ll=0),ll=Date.now());function G0(n,t){const e=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=e.attached)return;const s=e.value;if(Xt(s)){const r=i.stopImmediatePropagation;i.stopImmediatePropagation=()=>{r.call(i),i._stopped=!0};const o=s.slice(),a=[i];for(let l=0;l<o.length&&!i._stopped;l++){const u=o[l];u&&On(u,t,5,a)}}else On(s,t,5,[i])};return e.value=n,e.attached=V0(),e}const gh=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,W0=(n,t,e,i,s,r)=>{const o=s==="svg";t==="class"?R0(n,i,o):t==="style"?cp(n,e,i):Ta(t)?Aa(t)||F0(n,t,e,i,r):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):X0(n,t,i,o))?(ph(n,t,i),!n.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&dh(n,t,i,o,r,t!=="value")):n._isVueCE&&($0(n,t)||n._def.__asyncLoader&&(/[A-Z]/.test(t)||!Le(i)))?ph(n,$n(t),i,r,t):(t==="true-value"?n._trueValue=i:t==="false-value"&&(n._falseValue=i),dh(n,t,i,o))};function X0(n,t,e,i){if(i)return!!(t==="innerHTML"||t==="textContent"||t in n&&gh(t)&&Qt(e));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&n.tagName==="IFRAME"||t==="form"||t==="list"&&n.tagName==="INPUT"||t==="type"&&n.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const s=n.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return gh(t)&&Le(e)?!1:t in n}function $0(n,t){const e=n._def.props;if(!e)return!1;const i=$n(t);return Array.isArray(e)?e.some(s=>$n(s)===i):Object.keys(e).some(s=>$n(s)===i)}const Y0=["ctrl","shift","alt","meta"],q0={stop:n=>n.stopPropagation(),prevent:n=>n.preventDefault(),self:n=>n.target!==n.currentTarget,ctrl:n=>!n.ctrlKey,shift:n=>!n.shiftKey,alt:n=>!n.altKey,meta:n=>!n.metaKey,left:n=>"button"in n&&n.button!==0,middle:n=>"button"in n&&n.button!==1,right:n=>"button"in n&&n.button!==2,exact:(n,t)=>Y0.some(e=>n[`${e}Key`]&&!t.includes(e))},nc=(n,t)=>{if(!n)return n;const e=n._withMods||(n._withMods={}),i=t.join(".");return e[i]||(e[i]=((s,...r)=>{for(let o=0;o<t.length;o++){const a=q0[t[o]];if(a&&a(s,t))return}return n(s,...r)}))},j0=ke({patchProp:W0},M0);let _h;function K0(){return _h||(_h=t0(j0))}const Z0=((...n)=>{const t=K0().createApp(...n),{mount:e}=t;return t.mount=i=>{const s=Q0(i);if(!s)return;const r=t._component;!Qt(r)&&!r.render&&!r.template&&(r.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const o=e(s,!1,J0(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),o},t});function J0(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function Q0(n){return Le(n)?document.querySelector(n):n}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const au="171",Qs={ROTATE:0,DOLLY:1,PAN:2},qs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},t_=0,vh=1,e_=2,up=1,hp=2,yi=3,qi=0,hn=1,Un=2,Wi=0,tr=1,xh=2,yh=3,Mh=4,n_=5,us=100,i_=101,s_=102,r_=103,o_=104,a_=200,l_=201,c_=202,u_=203,ic=204,sc=205,h_=206,f_=207,d_=208,p_=209,m_=210,g_=211,__=212,v_=213,x_=214,rc=0,oc=1,ac=2,or=3,lc=4,cc=5,uc=6,hc=7,fp=0,y_=1,M_=2,Xi=0,S_=1,w_=2,E_=3,lu=4,b_=5,T_=6,A_=7,dp=300,ar=301,lr=302,fc=303,dc=304,Va=306,pc=1e3,ps=1001,mc=1002,Tn=1003,C_=1004,Eo=1005,si=1006,cl=1007,ms=1008,Ai=1009,pp=1010,mp=1011,ao=1012,cu=1013,xs=1014,ri=1015,go=1016,uu=1017,hu=1018,cr=1020,gp=35902,_p=1021,vp=1022,Xn=1023,xp=1024,yp=1025,er=1026,ur=1027,fu=1028,du=1029,Mp=1030,pu=1031,mu=1033,ta=33776,ea=33777,na=33778,ia=33779,gc=35840,_c=35841,vc=35842,xc=35843,yc=36196,Mc=37492,Sc=37496,wc=37808,Ec=37809,bc=37810,Tc=37811,Ac=37812,Cc=37813,Rc=37814,Pc=37815,Lc=37816,Dc=37817,Ic=37818,Uc=37819,Nc=37820,Oc=37821,sa=36492,Fc=36494,Bc=36495,Sp=36283,zc=36284,kc=36285,Hc=36286,R_=3200,P_=3201,wp=0,L_=1,Vi="",In="srgb",hr="srgb-linear",_a="linear",we="srgb",Rs=7680,Sh=519,D_=512,I_=513,U_=514,Ep=515,N_=516,O_=517,F_=518,B_=519,wh=35044,Eh="300 es",Ei=2e3,va=2001;class Es{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bh=1234567;const Yr=Math.PI/180,lo=180/Math.PI;function bs(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function ie(n,t,e){return Math.max(t,Math.min(e,n))}function gu(n,t){return(n%t+t)%t}function z_(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function k_(n,t,e){return n!==t?(e-n)/(t-n):0}function qr(n,t,e){return(1-e)*n+e*t}function H_(n,t,e,i){return qr(n,t,1-Math.exp(-e*i))}function V_(n,t=1){return t-Math.abs(gu(n,t*2)-t)}function G_(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function W_(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function X_(n,t){return n+Math.floor(Math.random()*(t-n+1))}function $_(n,t){return n+Math.random()*(t-n)}function Y_(n){return n*(.5-Math.random())}function q_(n){n!==void 0&&(bh=n);let t=bh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function j_(n){return n*Yr}function K_(n){return n*lo}function Z_(n){return(n&n-1)===0&&n!==0}function J_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Q_(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function tv(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),u=r((t+i)/2),c=o((t+i)/2),h=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*c,l*h,l*f,a*u);break;case"YZY":n.set(l*f,a*c,l*h,a*u);break;case"ZXZ":n.set(l*h,l*f,a*c,a*u);break;case"XZX":n.set(a*c,l*m,l*d,a*u);break;case"YXY":n.set(l*d,a*c,l*m,a*u);break;case"ZYZ":n.set(l*m,l*d,a*c,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $s(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function on(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const nr={DEG2RAD:Yr,RAD2DEG:lo,generateUUID:bs,clamp:ie,euclideanModulo:gu,mapLinear:z_,inverseLerp:k_,lerp:qr,damp:H_,pingpong:V_,smoothstep:G_,smootherstep:W_,randInt:X_,randFloat:$_,randFloatSpread:Y_,seededRandom:q_,degToRad:j_,radToDeg:K_,isPowerOfTwo:Z_,ceilPowerOfTwo:J_,floorPowerOfTwo:Q_,setQuaternionFromProperEuler:tv,normalize:on,denormalize:$s};class St{constructor(t=0,e=0){St.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ne{constructor(t,e,i,s,r,o,a,l,u){ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,u)}set(t,e,i,s,r,o,a,l,u){const c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],f=i[2],d=i[5],m=i[8],_=s[0],g=s[3],p=s[6],E=s[1],M=s[4],v=s[7],U=s[2],P=s[5],T=s[8];return r[0]=o*_+a*E+l*U,r[3]=o*g+a*M+l*P,r[6]=o*p+a*v+l*T,r[1]=u*_+c*E+h*U,r[4]=u*g+c*M+h*P,r[7]=u*p+c*v+h*T,r[2]=f*_+d*E+m*U,r[5]=f*g+d*M+m*P,r[8]=f*p+d*v+m*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8];return e*o*c-e*a*u-i*r*c+i*a*l+s*r*u-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=c*o-a*u,f=a*l-c*r,d=u*r-o*l,m=e*h+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=h*_,t[1]=(s*u-c*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(c*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*l-u*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*o+u*a)+o+t,-s*u,s*l,-s*(-u*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ul.makeScale(t,e)),this}rotate(t){return this.premultiply(ul.makeRotation(-t)),this}translate(t,e){return this.premultiply(ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ul=new ne;function bp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function xa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ev(){const n=xa("canvas");return n.style.display="block",n}const Th={};function Ys(n){n in Th||(Th[n]=!0,console.warn(n))}function nv(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function iv(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function sv(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ah=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ch=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rv(){const n={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?_a:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[hr]:{primaries:t,whitePoint:i,transfer:_a,toXYZ:Ah,fromXYZ:Ch,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:t,whitePoint:i,transfer:we,toXYZ:Ah,fromXYZ:Ch,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),n}const de=rv();function Ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ps;class ov{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ps===void 0&&(Ps=xa("canvas")),Ps.width=t.width,Ps.height=t.height;const i=Ps.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ps}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=xa("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ti(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ti(e[i]/255)*255):e[i]=Ti(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let av=0;class Tp{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:av++}),this.uuid=bs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hl(s[o].image)):r.push(hl(s[o]))}else r=hl(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function hl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ov.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lv=0;class fn extends Es{constructor(t=fn.DEFAULT_IMAGE,e=fn.DEFAULT_MAPPING,i=ps,s=ps,r=si,o=ms,a=Xn,l=Ai,u=fn.DEFAULT_ANISOTROPY,c=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=bs(),this.name="",this.source=new Tp(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pc:t.x=t.x-Math.floor(t.x);break;case ps:t.x=t.x<0?0:1;break;case mc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pc:t.y=t.y-Math.floor(t.y);break;case ps:t.y=t.y<0?0:1;break;case mc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=dp;fn.DEFAULT_ANISOTROPY=1;class be{constructor(t=0,e=0,i=0,s=1){be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,u=l[0],c=l[4],h=l[8],f=l[1],d=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(c-f)<.01&&Math.abs(h-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(c+f)<.1&&Math.abs(h+_)<.1&&Math.abs(m+g)<.1&&Math.abs(u+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(u+1)/2,v=(d+1)/2,U=(p+1)/2,P=(c+f)/4,T=(h+_)/4,D=(m+g)/4;return M>v&&M>U?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=P/i,r=T/i):v>U?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=P/s,r=D/s):U<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),i=T/r,s=D/r),this.set(i,s,r,e),this}let E=Math.sqrt((g-m)*(g-m)+(h-_)*(h-_)+(f-c)*(f-c));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(h-_)/E,this.z=(f-c)/E,this.w=Math.acos((u+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cv extends Es{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new fn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Tp(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ys extends cv{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ap extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class uv extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ms{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],u=i[s+1],c=i[s+2],h=i[s+3];const f=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=u,t[e+2]=c,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=_;return}if(h!==_||l!==f||u!==d||c!==m){let g=1-a;const p=l*f+u*d+c*m+h*_,E=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const U=Math.sqrt(M),P=Math.atan2(U,p*E);g=Math.sin(g*P)/U,a=Math.sin(a*P)/U}const v=a*E;if(l=l*g+f*v,u=u*g+d*v,c=c*g+m*v,h=h*g+_*v,g===1-a){const U=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=U,u*=U,c*=U,h*=U}}t[e]=l,t[e+1]=u,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],u=i[s+2],c=i[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+c*h+l*d-u*f,t[e+1]=l*m+c*f+u*h-a*d,t[e+2]=u*m+c*d+a*f-l*h,t[e+3]=c*m-a*h-l*f-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(s/2),h=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*c*h+u*d*m,this._y=u*d*h-f*c*m,this._z=u*c*m+f*d*h,this._w=u*c*h-f*d*m;break;case"YXZ":this._x=f*c*h+u*d*m,this._y=u*d*h-f*c*m,this._z=u*c*m-f*d*h,this._w=u*c*h+f*d*m;break;case"ZXY":this._x=f*c*h-u*d*m,this._y=u*d*h+f*c*m,this._z=u*c*m+f*d*h,this._w=u*c*h-f*d*m;break;case"ZYX":this._x=f*c*h-u*d*m,this._y=u*d*h+f*c*m,this._z=u*c*m-f*d*h,this._w=u*c*h+f*d*m;break;case"YZX":this._x=f*c*h+u*d*m,this._y=u*d*h+f*c*m,this._z=u*c*m-f*d*h,this._w=u*c*h-f*d*m;break;case"XZY":this._x=f*c*h-u*d*m,this._y=u*d*h-f*c*m,this._z=u*c*m+f*d*h,this._w=u*c*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],u=e[2],c=e[6],h=e[10],f=i+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-u)*d,this._z=(o-s)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(c-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+u)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(r-u)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+c)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+u)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,u=e._z,c=e._w;return this._x=i*c+o*a+s*u-r*l,this._y=s*c+o*l+r*a-i*u,this._z=r*c+o*u+i*l-s*a,this._w=o*c-i*a-s*l-r*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const u=Math.sqrt(l),c=Math.atan2(u,a),h=Math.sin((1-e)*c)/u,f=Math.sin(e*c)/u;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,i=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,u=2*(o*s-a*i),c=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*u+o*h-a*c,this.y=i+l*c+a*u-r*h,this.z=s+l*h+r*c-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return fl.copy(this).projectOnVector(t),this.sub(fl)}reflect(t){return this.sub(fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fl=new F,Rh=new Ms;class Ts{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bo.copy(i.boundingBox)),bo.applyMatrix4(t.matrixWorld),this.union(bo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(br),To.subVectors(this.max,br),Ls.subVectors(t.a,br),Ds.subVectors(t.b,br),Is.subVectors(t.c,br),Ii.subVectors(Ds,Ls),Ui.subVectors(Is,Ds),es.subVectors(Ls,Is);let e=[0,-Ii.z,Ii.y,0,-Ui.z,Ui.y,0,-es.z,es.y,Ii.z,0,-Ii.x,Ui.z,0,-Ui.x,es.z,0,-es.x,-Ii.y,Ii.x,0,-Ui.y,Ui.x,0,-es.y,es.x,0];return!dl(e,Ls,Ds,Is,To)||(e=[1,0,0,0,1,0,0,0,1],!dl(e,Ls,Ds,Is,To))?!1:(Ao.crossVectors(Ii,Ui),e=[Ao.x,Ao.y,Ao.z],dl(e,Ls,Ds,Is,To))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const mi=[new F,new F,new F,new F,new F,new F,new F,new F],zn=new F,bo=new Ts,Ls=new F,Ds=new F,Is=new F,Ii=new F,Ui=new F,es=new F,br=new F,To=new F,Ao=new F,ns=new F;function dl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ns.fromArray(n,r);const a=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),l=t.dot(ns),u=e.dot(ns),c=i.dot(ns);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const hv=new Ts,Tr=new F,pl=new F;class _r{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):hv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);const e=Tr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Tr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(pl)),this.expandByPoint(Tr.copy(t.center).sub(pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const gi=new F,ml=new F,Co=new F,Ni=new F,gl=new F,Ro=new F,_l=new F;class _u{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ml.copy(t).add(e).multiplyScalar(.5),Co.copy(e).sub(t).normalize(),Ni.copy(this.origin).sub(ml);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Co),a=Ni.dot(this.direction),l=-Ni.dot(Co),u=Ni.lengthSq(),c=Math.abs(1-o*o);let h,f,d,m;if(c>0)if(h=o*l-a,f=o*a-l,m=r*c,h>=0)if(f>=-m)if(f<=m){const _=1/c;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+u}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+u;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+u;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+u):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+u):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+u);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ml).addScaledVector(Co,f),d}intersectSphere(t,e){gi.subVectors(t.center,this.origin);const i=gi.dot(this.direction),s=gi.dot(gi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(i=(t.min.x-f.x)*u,s=(t.max.x-f.x)*u):(i=(t.max.x-f.x)*u,s=(t.min.x-f.x)*u),c>=0?(r=(t.min.y-f.y)*c,o=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,o=(t.min.y-f.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,i,s,r){gl.subVectors(e,t),Ro.subVectors(i,t),_l.crossVectors(gl,Ro);let o=this.direction.dot(_l),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,t);const l=a*this.direction.dot(Ro.crossVectors(Ni,Ro));if(l<0)return null;const u=a*this.direction.dot(gl.cross(Ni));if(u<0||l+u>o)return null;const c=-a*Ni.dot(_l);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ve{constructor(t,e,i,s,r,o,a,l,u,c,h,f,d,m,_,g){ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,u,c,h,f,d,m,_,g)}set(t,e,i,s,r,o,a,l,u,c,h,f,d,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=u,p[6]=c,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ve().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Us.setFromMatrixColumn(t,0).length(),r=1/Us.setFromMatrixColumn(t,1).length(),o=1/Us.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s),c=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*c,d=o*h,m=a*c,_=a*h;e[0]=l*c,e[4]=-l*h,e[8]=u,e[1]=d+m*u,e[5]=f-_*u,e[9]=-a*l,e[2]=_-f*u,e[6]=m+d*u,e[10]=o*l}else if(t.order==="YXZ"){const f=l*c,d=l*h,m=u*c,_=u*h;e[0]=f+_*a,e[4]=m*a-d,e[8]=o*u,e[1]=o*h,e[5]=o*c,e[9]=-a,e[2]=d*a-m,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*c,d=l*h,m=u*c,_=u*h;e[0]=f-_*a,e[4]=-o*h,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*c,e[9]=_-f*a,e[2]=-o*u,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*c,d=o*h,m=a*c,_=a*h;e[0]=l*c,e[4]=m*u-d,e[8]=f*u+_,e[1]=l*h,e[5]=_*u+f,e[9]=d*u-m,e[2]=-u,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*u,m=a*l,_=a*u;e[0]=l*c,e[4]=_-f*h,e[8]=m*h+d,e[1]=h,e[5]=o*c,e[9]=-a*c,e[2]=-u*c,e[6]=d*h+m,e[10]=f-_*h}else if(t.order==="XZY"){const f=o*l,d=o*u,m=a*l,_=a*u;e[0]=l*c,e[4]=-h,e[8]=u*c,e[1]=f*h+_,e[5]=o*c,e[9]=d*h-m,e[2]=m*h-d,e[6]=a*c,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fv,t,dv)}lookAt(t,e,i){const s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Oi.crossVectors(i,vn),Oi.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Oi.crossVectors(i,vn)),Oi.normalize(),Po.crossVectors(vn,Oi),s[0]=Oi.x,s[4]=Po.x,s[8]=vn.x,s[1]=Oi.y,s[5]=Po.y,s[9]=vn.y,s[2]=Oi.z,s[6]=Po.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],f=i[9],d=i[13],m=i[2],_=i[6],g=i[10],p=i[14],E=i[3],M=i[7],v=i[11],U=i[15],P=s[0],T=s[4],D=s[8],S=s[12],y=s[1],L=s[5],N=s[9],B=s[13],$=s[2],Q=s[6],J=s[10],tt=s[14],X=s[3],pt=s[7],_t=s[11],xt=s[15];return r[0]=o*P+a*y+l*$+u*X,r[4]=o*T+a*L+l*Q+u*pt,r[8]=o*D+a*N+l*J+u*_t,r[12]=o*S+a*B+l*tt+u*xt,r[1]=c*P+h*y+f*$+d*X,r[5]=c*T+h*L+f*Q+d*pt,r[9]=c*D+h*N+f*J+d*_t,r[13]=c*S+h*B+f*tt+d*xt,r[2]=m*P+_*y+g*$+p*X,r[6]=m*T+_*L+g*Q+p*pt,r[10]=m*D+_*N+g*J+p*_t,r[14]=m*S+_*B+g*tt+p*xt,r[3]=E*P+M*y+v*$+U*X,r[7]=E*T+M*L+v*Q+U*pt,r[11]=E*D+M*N+v*J+U*_t,r[15]=E*S+M*B+v*tt+U*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],u=t[13],c=t[2],h=t[6],f=t[10],d=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*h-s*u*h-r*a*f+i*u*f+s*a*d-i*l*d)+_*(+e*l*d-e*u*f+r*o*f-s*o*d+s*u*c-r*l*c)+g*(+e*u*h-e*a*d-r*o*h+i*o*d+r*a*c-i*u*c)+p*(-s*a*c-e*l*h+e*a*f+s*o*h-i*o*f+i*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=t[9],f=t[10],d=t[11],m=t[12],_=t[13],g=t[14],p=t[15],E=h*g*u-_*f*u+_*l*d-a*g*d-h*l*p+a*f*p,M=m*f*u-c*g*u-m*l*d+o*g*d+c*l*p-o*f*p,v=c*_*u-m*h*u+m*a*d-o*_*d-c*a*p+o*h*p,U=m*h*l-c*_*l-m*a*f+o*_*f+c*a*g-o*h*g,P=e*E+i*M+s*v+r*U;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/P;return t[0]=E*T,t[1]=(_*f*r-h*g*r-_*s*d+i*g*d+h*s*p-i*f*p)*T,t[2]=(a*g*r-_*l*r+_*s*u-i*g*u-a*s*p+i*l*p)*T,t[3]=(h*l*r-a*f*r-h*s*u+i*f*u+a*s*d-i*l*d)*T,t[4]=M*T,t[5]=(c*g*r-m*f*r+m*s*d-e*g*d-c*s*p+e*f*p)*T,t[6]=(m*l*r-o*g*r-m*s*u+e*g*u+o*s*p-e*l*p)*T,t[7]=(o*f*r-c*l*r+c*s*u-e*f*u-o*s*d+e*l*d)*T,t[8]=v*T,t[9]=(m*h*r-c*_*r-m*i*d+e*_*d+c*i*p-e*h*p)*T,t[10]=(o*_*r-m*a*r+m*i*u-e*_*u-o*i*p+e*a*p)*T,t[11]=(c*a*r-o*h*r-c*i*u+e*h*u+o*i*d-e*a*d)*T,t[12]=U*T,t[13]=(c*_*s-m*h*s+m*i*f-e*_*f-c*i*g+e*h*g)*T,t[14]=(m*a*s-o*_*s-m*i*l+e*_*l+o*i*g-e*a*g)*T,t[15]=(o*h*s-c*a*s+c*i*l-e*h*l-o*i*f+e*a*f)*T,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,u=r*o,c=r*a;return this.set(u*o+i,u*a-s*l,u*l+s*a,0,u*a+s*l,c*a+i,c*l-s*o,0,u*l-s*a,c*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,u=r+r,c=o+o,h=a+a,f=r*u,d=r*c,m=r*h,_=o*c,g=o*h,p=a*h,E=l*u,M=l*c,v=l*h,U=i.x,P=i.y,T=i.z;return s[0]=(1-(_+p))*U,s[1]=(d+v)*U,s[2]=(m-M)*U,s[3]=0,s[4]=(d-v)*P,s[5]=(1-(f+p))*P,s[6]=(g+E)*P,s[7]=0,s[8]=(m+M)*T,s[9]=(g-E)*T,s[10]=(1-(f+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Us.set(s[0],s[1],s[2]).length();const o=Us.set(s[4],s[5],s[6]).length(),a=Us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],kn.copy(this);const u=1/r,c=1/o,h=1/a;return kn.elements[0]*=u,kn.elements[1]*=u,kn.elements[2]*=u,kn.elements[4]*=c,kn.elements[5]*=c,kn.elements[6]*=c,kn.elements[8]*=h,kn.elements[9]*=h,kn.elements[10]*=h,e.setFromRotationMatrix(kn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ei){const l=this.elements,u=2*r/(e-t),c=2*r/(i-s),h=(e+t)/(e-t),f=(i+s)/(i-s);let d,m;if(a===Ei)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===va)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=c,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ei){const l=this.elements,u=1/(e-t),c=1/(i-s),h=1/(o-r),f=(e+t)*u,d=(i+s)*c;let m,_;if(a===Ei)m=(o+r)*h,_=-2*h;else if(a===va)m=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Us=new F,kn=new ve,fv=new F(0,0,0),dv=new F(1,1,1),Oi=new F,Po=new F,vn=new F,Ph=new ve,Lh=new Ms;class ui{constructor(t=0,e=0,i=0,s=ui.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],u=s[5],c=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ph.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ph,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lh.setFromEuler(this),this.setFromQuaternion(Lh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ui.DEFAULT_ORDER="XYZ";class Cp{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let pv=0;const Dh=new F,Ns=new Ms,_i=new ve,Lo=new F,Ar=new F,mv=new F,gv=new Ms,Ih=new F(1,0,0),Uh=new F(0,1,0),Nh=new F(0,0,1),Oh={type:"added"},_v={type:"removed"},Os={type:"childadded",child:null},vl={type:"childremoved",child:null};class ze extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new F,e=new ui,i=new Ms,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new ne}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(Ih,t)}rotateY(t){return this.rotateOnAxis(Uh,t)}rotateZ(t){return this.rotateOnAxis(Nh,t)}translateOnAxis(t,e){return Dh.copy(t).applyQuaternion(this.quaternion),this.position.add(Dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ih,t)}translateY(t){return this.translateOnAxis(Uh,t)}translateZ(t){return this.translateOnAxis(Nh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Lo.copy(t):Lo.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Ar,Lo,this.up):_i.lookAt(Lo,Ar,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(_i),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Oh),Os.child=t,this.dispatchEvent(Os),Os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_v),vl.child=t,this.dispatchEvent(vl),vl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Oh),Os.child=t,this.dispatchEvent(Os),Os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,t,mv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,gv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),u=o(t.textures),c=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}ze.DEFAULT_UP=new F(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hn=new F,vi=new F,xl=new F,xi=new F,Fs=new F,Bs=new F,Fh=new F,yl=new F,Ml=new F,Sl=new F,wl=new be,El=new be,bl=new be;class Gn{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Hn.subVectors(t,e),s.cross(Hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Hn.subVectors(s,e),vi.subVectors(i,e),xl.subVectors(t,e);const o=Hn.dot(Hn),a=Hn.dot(vi),l=Hn.dot(xl),u=vi.dot(vi),c=vi.dot(xl),h=o*u-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(u*l-a*c)*f,m=(o*c-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(o,xi.y),l.addScaledVector(a,xi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return wl.setScalar(0),El.setScalar(0),bl.setScalar(0),wl.fromBufferAttribute(t,e),El.fromBufferAttribute(t,i),bl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wl,r.x),o.addScaledVector(El,r.y),o.addScaledVector(bl,r.z),o}static isFrontFacing(t,e,i,s){return Hn.subVectors(i,e),vi.subVectors(t,e),Hn.cross(vi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Hn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Gn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Fs.subVectors(s,i),Bs.subVectors(r,i),yl.subVectors(t,i);const l=Fs.dot(yl),u=Bs.dot(yl);if(l<=0&&u<=0)return e.copy(i);Ml.subVectors(t,s);const c=Fs.dot(Ml),h=Bs.dot(Ml);if(c>=0&&h<=c)return e.copy(s);const f=l*h-c*u;if(f<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(i).addScaledVector(Fs,o);Sl.subVectors(t,r);const d=Fs.dot(Sl),m=Bs.dot(Sl);if(m>=0&&d<=m)return e.copy(r);const _=d*u-l*m;if(_<=0&&u>=0&&m<=0)return a=u/(u-m),e.copy(i).addScaledVector(Bs,a);const g=c*m-d*h;if(g<=0&&h-c>=0&&d-m>=0)return Fh.subVectors(r,s),a=(h-c)/(h-c+(d-m)),e.copy(s).addScaledVector(Fh,a);const p=1/(g+_+f);return o=_*p,a=f*p,e.copy(i).addScaledVector(Fs,o).addScaledVector(Bs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},Do={h:0,s:0,l:0};function Tl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Ft{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=In){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=de.workingColorSpace){if(t=gu(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Tl(o,r,t+1/3),this.g=Tl(o,r,t),this.b=Tl(o,r,t-1/3)}return de.toWorkingColorSpace(this,s),this}setStyle(t,e=In){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=In){const i=Rp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=In){return de.fromWorkingColorSpace(en.copy(this),t),Math.round(ie(en.r*255,0,255))*65536+Math.round(ie(en.g*255,0,255))*256+Math.round(ie(en.b*255,0,255))}getHexString(t=In){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(en.copy(this),e);const i=en.r,s=en.g,r=en.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=u,t.l=c,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=In){de.fromWorkingColorSpace(en.copy(this),t);const e=en.r,i=en.g,s=en.b;return t!==In?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(Do);const i=qr(Fi.h,Do.h,e),s=qr(Fi.s,Do.s,e),r=qr(Fi.l,Do.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new Ft;Ft.NAMES=Rp;let vv=0;class vr extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vv++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=tr,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ic,this.blendDst=sc,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(i.blending=this.blending),this.side!==qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ic&&(i.blendSrc=this.blendSrc),this.blendDst!==sc&&(i.blendDst=this.blendDst),this.blendEquation!==us&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ga extends vr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=fp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Oe=new F,Io=new St;class An{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=wh,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Io.fromBufferAttribute(this,e),Io.applyMatrix3(t),this.setXY(e,Io.x,Io.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=$s(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=on(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$s(e,this.array)),e}setX(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$s(e,this.array)),e}setY(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$s(e,this.array)),e}setZ(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$s(e,this.array)),e}setW(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array),s=on(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array),s=on(s,this.array),r=on(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wh&&(t.usage=this.usage),t}}class Pp extends An{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Lp extends An{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class xe extends An{constructor(t,e,i){super(new Float32Array(t),e,i)}}let xv=0;const Dn=new ve,Al=new ze,zs=new F,xn=new Ts,Cr=new Ts,Ye=new F;class Ge extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xv++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bp(t)?Lp:Pp)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,i){return Dn.makeTranslation(t,e,i),this.applyMatrix4(Dn),this}scale(t,e,i){return Dn.makeScale(t,e,i),this.applyMatrix4(Dn),this}lookAt(t){return Al.lookAt(t),Al.updateMatrix(),this.applyMatrix4(Al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xe(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ts);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _r);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const i=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Cr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(xn.min,Cr.min),xn.expandByPoint(Ye),Ye.addVectors(xn.max,Cr.max),xn.expandByPoint(Ye)):(xn.expandByPoint(Cr.min),xn.expandByPoint(Cr.max))}xn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ye));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)Ye.fromBufferAttribute(a,u),l&&(zs.fromBufferAttribute(t,u),Ye.add(zs)),s=Math.max(s,i.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new An(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new F,l[D]=new F;const u=new F,c=new F,h=new F,f=new St,d=new St,m=new St,_=new F,g=new F;function p(D,S,y){u.fromBufferAttribute(i,D),c.fromBufferAttribute(i,S),h.fromBufferAttribute(i,y),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,y),c.sub(u),h.sub(u),d.sub(f),m.sub(f);const L=1/(d.x*m.y-m.x*d.y);isFinite(L)&&(_.copy(c).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(L),g.copy(h).multiplyScalar(d.x).addScaledVector(c,-m.x).multiplyScalar(L),a[D].add(_),a[S].add(_),a[y].add(_),l[D].add(g),l[S].add(g),l[y].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,S=E.length;D<S;++D){const y=E[D],L=y.start,N=y.count;for(let B=L,$=L+N;B<$;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const M=new F,v=new F,U=new F,P=new F;function T(D){U.fromBufferAttribute(s,D),P.copy(U);const S=a[D];M.copy(S),M.sub(U.multiplyScalar(U.dot(S))).normalize(),v.crossVectors(P,S);const L=v.dot(l[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,L)}for(let D=0,S=E.length;D<S;++D){const y=E[D],L=y.start,N=y.count;for(let B=L,$=L+N;B<$;B+=3)T(t.getX(B+0)),T(t.getX(B+1)),T(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new F,r=new F,o=new F,a=new F,l=new F,u=new F,c=new F,h=new F;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),c.subVectors(o,r),h.subVectors(s,r),c.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),u.fromBufferAttribute(i,g),a.add(c),l.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),c.subVectors(o,r),h.subVectors(s,r),c.cross(h),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,l){const u=a.array,c=a.itemSize,h=a.normalized,f=new u.constructor(l.length*c);let d=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*c;for(let p=0;p<c;p++)f[m++]=u[d++]}return new An(f,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ge,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],u=t(l,i);e.setAttribute(a,u)}const r=this.morphAttributes;for(const a in r){const l=[],u=r[a];for(let c=0,h=u.length;c<h;c++){const f=u[c],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const u=i[l];t.data.attributes[l]=u.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,f=u.length;h<f;h++){const d=u[h];c.push(d.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const u in s){const c=s[u];this.setAttribute(u,c.clone(e))}const r=t.morphAttributes;for(const u in r){const c=[],h=r[u];for(let f=0,d=h.length;f<d;f++)c.push(h[f].clone(e));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let u=0,c=o.length;u<c;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bh=new ve,is=new _u,Uo=new _r,zh=new F,No=new F,Oo=new F,Fo=new F,Cl=new F,Bo=new F,kh=new F,zo=new F;class ut extends ze{constructor(t=new Ge,e=new Ga){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Bo.set(0,0,0);for(let l=0,u=r.length;l<u;l++){const c=a[l],h=r[l];c!==0&&(Cl.fromBufferAttribute(h,t),o?Bo.addScaledVector(Cl,c):Bo.addScaledVector(Cl.sub(e),c))}e.add(Bo)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Uo.copy(i.boundingSphere),Uo.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(Uo.containsPoint(is.origin)===!1&&(is.intersectSphere(Uo,zh)===null||is.origin.distanceToSquared(zh)>(t.far-t.near)**2))&&(Bh.copy(r).invert(),is.copy(t.ray).applyMatrix4(Bh),!(i.boundingBox!==null&&is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=o[g.materialIndex],E=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=E,U=M;v<U;v+=3){const P=a.getX(v),T=a.getX(v+1),D=a.getX(v+2);s=ko(this,p,t,i,u,c,h,P,T,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const E=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);s=ko(this,o,t,i,u,c,h,E,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=o[g.materialIndex],E=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=E,U=M;v<U;v+=3){const P=v,T=v+1,D=v+2;s=ko(this,p,t,i,u,c,h,P,T,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const E=g,M=g+1,v=g+2;s=ko(this,o,t,i,u,c,h,E,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function yv(n,t,e,i,s,r,o,a){let l;if(t.side===hn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===qi,a),l===null)return null;zo.copy(a),zo.applyMatrix4(n.matrixWorld);const u=e.ray.origin.distanceTo(zo);return u<e.near||u>e.far?null:{distance:u,point:zo.clone(),object:n}}function ko(n,t,e,i,s,r,o,a,l,u){n.getVertexPosition(a,No),n.getVertexPosition(l,Oo),n.getVertexPosition(u,Fo);const c=yv(n,t,e,i,No,Oo,Fo,kh);if(c){const h=new F;Gn.getBarycoord(kh,No,Oo,Fo,h),s&&(c.uv=Gn.getInterpolatedAttribute(s,a,l,u,h,new St)),r&&(c.uv1=Gn.getInterpolatedAttribute(r,a,l,u,h,new St)),o&&(c.normal=Gn.getInterpolatedAttribute(o,a,l,u,h,new F),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const f={a,b:l,c:u,normal:new F,materialIndex:0};Gn.getNormal(No,Oo,Fo,f.normal),c.face=f,c.barycoord=h}return c}class $t extends Ge{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],u=[],c=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(h,2));function m(_,g,p,E,M,v,U,P,T,D,S){const y=v/T,L=U/D,N=v/2,B=U/2,$=P/2,Q=T+1,J=D+1;let tt=0,X=0;const pt=new F;for(let _t=0;_t<J;_t++){const xt=_t*L-B;for(let It=0;It<Q;It++){const te=It*y-N;pt[_]=te*E,pt[g]=xt*M,pt[p]=$,u.push(pt.x,pt.y,pt.z),pt[_]=0,pt[g]=0,pt[p]=P>0?1:-1,c.push(pt.x,pt.y,pt.z),h.push(It/T),h.push(1-_t/D),tt+=1}}for(let _t=0;_t<D;_t++)for(let xt=0;xt<T;xt++){const It=f+xt+Q*_t,te=f+xt+Q*(_t+1),ct=f+(xt+1)+Q*(_t+1),ht=f+(xt+1)+Q*_t;l.push(It,te,ht),l.push(te,ct,ht),X+=6}a.addGroup(d,X,S),d+=X,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $t(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function fr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ln(n){const t={};for(let e=0;e<n.length;e++){const i=fr(n[e]);for(const s in i)t[s]=i[s]}return t}function Mv(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Dp(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const Sv={clone:fr,merge:ln};var wv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ev=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ci extends vr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wv,this.fragmentShader=Ev,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fr(t.uniforms),this.uniformsGroups=Mv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Ip extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bi=new F,Hh=new St,Vh=new St;class gn extends Ip{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,Hh,Vh),e.subVectors(Vh,Hh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Yr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/u,s*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ks=-90,Hs=1;class bv extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new gn(ks,Hs,t,e);s.layers=this.layers,this.add(s);const r=new gn(ks,Hs,t,e);r.layers=this.layers,this.add(r);const o=new gn(ks,Hs,t,e);o.layers=this.layers,this.add(o);const a=new gn(ks,Hs,t,e);a.layers=this.layers,this.add(a);const l=new gn(ks,Hs,t,e);l.layers=this.layers,this.add(l);const u=new gn(ks,Hs,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const u of e)this.remove(u);if(t===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===va)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,u,c]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,u),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,c),t.setRenderTarget(h,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Up extends fn{constructor(t,e,i,s,r,o,a,l,u,c){t=t!==void 0?t:[],e=e!==void 0?e:ar,super(t,e,i,s,r,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Tv extends ys{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Up(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:si}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $t(5,5,5),r=new Ci({name:"CubemapFromEquirect",uniforms:fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:Wi});r.uniforms.tEquirect.value=e;const o=new ut(s,r),a=e.minFilter;return e.minFilter===ms&&(e.minFilter=si),new bv(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class vu{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new vu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Av extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Cv extends fn{constructor(t=null,e=1,i=1,s,r,o,a,l,u=Tn,c=Tn,h,f){super(null,o,a,l,u,c,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gh extends An{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Vs=new ve,Wh=new ve,Ho=[],Xh=new Ts,Rv=new ve,Rr=new ut,Pr=new _r;class Lr extends ut{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Rv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ts),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vs),Xh.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Xh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _r),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vs),Pr.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(i),t.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),Wh.multiplyMatrices(i,Vs),Rr.matrixWorld=Wh,Rr.raycast(t,Ho);for(let o=0,a=Ho.length;o<a;o++){const l=Ho[o];l.instanceId=r,l.object=this,e.push(l)}Ho.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Gh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Cv(new Float32Array(s*this.count),s,this.count,fu,ri));const r=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Rl=new F,Pv=new F,Lv=new ne;class Hi{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Rl.subVectors(i,e).cross(Pv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Rl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Lv.getNormalMatrix(t),s=this.coplanarPoint(Rl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ss=new _r,Vo=new F;class xu{constructor(t=new Hi,e=new Hi,i=new Hi,s=new Hi,r=new Hi,o=new Hi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ei){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],u=s[4],c=s[5],h=s[6],f=s[7],d=s[8],m=s[9],_=s[10],g=s[11],p=s[12],E=s[13],M=s[14],v=s[15];if(i[0].setComponents(l-r,f-u,g-d,v-p).normalize(),i[1].setComponents(l+r,f+u,g+d,v+p).normalize(),i[2].setComponents(l+o,f+c,g+m,v+E).normalize(),i[3].setComponents(l-o,f-c,g-m,v-E).normalize(),i[4].setComponents(l-a,f-h,g-_,v-M).normalize(),e===Ei)i[5].setComponents(l+a,f+h,g+_,v+M).normalize();else if(e===va)i[5].setComponents(a,h,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Vo.x=s.normal.x>0?t.max.x:t.min.x,Vo.y=s.normal.y>0?t.max.y:t.min.y,Vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ya extends vr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const $h=new ve,Vc=new _u,Go=new _r,Wo=new F;class Gc extends ze{constructor(t=new Ge,e=new ya){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Go.copy(i.boundingSphere),Go.applyMatrix4(s),Go.radius+=r,t.ray.intersectsSphere(Go)===!1)return;$h.copy(s).invert(),Vc.copy(t.ray).applyMatrix4($h);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,_=d;m<_;m++){const g=u.getX(m);Wo.fromBufferAttribute(h,g),Yh(Wo,g,l,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,_=d;m<_;m++)Wo.fromBufferAttribute(h,m),Yh(Wo,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Yh(n,t,e,i,s,r,o){const a=Vc.distanceSqToPoint(n);if(a<e){const l=new F;Vc.closestPointToPoint(n,l),l.applyMatrix4(i);const u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class pe extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Np extends fn{constructor(t,e,i,s,r,o,a,l,u,c=er){if(c!==er&&c!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===er&&(i=xs),i===void 0&&c===ur&&(i=cr),super(null,s,r,o,a,l,c,i,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Tn,this.minFilter=l!==void 0?l:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class hi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,u;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),u=i[s]-o,u<0)a=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const c=i[s],f=i[s+1]-c,d=(o-c)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new St:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new F,s=[],r=[],o=[],a=new F,l=new ve;for(let d=0;d<=t;d++){const m=d/t;s[d]=this.getTangentAt(m,new F)}r[0]=new F,o[0]=new F;let u=Number.MAX_VALUE;const c=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=u&&(u=c,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),f<=u&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(ie(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ie(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class yu extends hi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new St){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=u-this.aY;l=f*c-d*h+this.aX,u=f*h+d*c+this.aY}return i.set(l,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Dv extends yu{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Mu(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,u){s(o,a,u*(a-r),u*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,u,c,h){let f=(o-r)/u-(a-r)/(u+c)+(a-o)/c,d=(a-o)/c-(l-o)/(c+h)+(l-a)/h;f*=c,d*=c,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const Xo=new F,Pl=new Mu,Ll=new Mu,Dl=new Mu;class Iv extends hi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let u,c;this.closed||a>0?u=s[(a-1)%r]:(Xo.subVectors(s[0],s[1]).add(s[0]),u=Xo);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(Xo.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Xo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(u.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(c),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Pl.initNonuniformCatmullRom(u.x,h.x,f.x,c.x,m,_,g),Ll.initNonuniformCatmullRom(u.y,h.y,f.y,c.y,m,_,g),Dl.initNonuniformCatmullRom(u.z,h.z,f.z,c.z,m,_,g)}else this.curveType==="catmullrom"&&(Pl.initCatmullRom(u.x,h.x,f.x,c.x,this.tension),Ll.initCatmullRom(u.y,h.y,f.y,c.y,this.tension),Dl.initCatmullRom(u.z,h.z,f.z,c.z,this.tension));return i.set(Pl.calc(l),Ll.calc(l),Dl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function qh(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Uv(n,t){const e=1-n;return e*e*t}function Nv(n,t){return 2*(1-n)*n*t}function Ov(n,t){return n*n*t}function jr(n,t,e,i){return Uv(n,t)+Nv(n,e)+Ov(n,i)}function Fv(n,t){const e=1-n;return e*e*e*t}function Bv(n,t){const e=1-n;return 3*e*e*n*t}function zv(n,t){return 3*(1-n)*n*n*t}function kv(n,t){return n*n*n*t}function Kr(n,t,e,i,s){return Fv(n,t)+Bv(n,e)+zv(n,i)+kv(n,s)}class Op extends hi{constructor(t=new St,e=new St,i=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new St){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Kr(t,s.x,r.x,o.x,a.x),Kr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hv extends hi{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Kr(t,s.x,r.x,o.x,a.x),Kr(t,s.y,r.y,o.y,a.y),Kr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Fp extends hi{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vv extends hi{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bp extends hi{constructor(t=new St,e=new St,i=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new St){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(jr(t,s.x,r.x,o.x),jr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gv extends hi{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(jr(t,s.x,r.x,o.x),jr(t,s.y,r.y,o.y),jr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zp extends hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],u=s[o],c=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(qh(a,l.x,u.x,c.x,h.x),qh(a,l.y,u.y,c.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new St().fromArray(s))}return this}}var Wc=Object.freeze({__proto__:null,ArcCurve:Dv,CatmullRomCurve3:Iv,CubicBezierCurve:Op,CubicBezierCurve3:Hv,EllipseCurve:yu,LineCurve:Fp,LineCurve3:Vv,QuadraticBezierCurve:Bp,QuadraticBezierCurve3:Gv,SplineCurve:zp});class Wv extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Wc[s.type]().fromJSON(s))}return this}}class jh extends Wv{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Fp(this.currentPoint.clone(),new St(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new Bp(this.currentPoint.clone(),new St(t,e),new St(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new Op(this.currentPoint.clone(),new St(t,e),new St(i,s),new St(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new zp(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+u,e+c,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const u=new yu(t,e,i,s,r,o,a,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ma extends Ge{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],u=new F,c=new St;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=i+h/e*s;u.x=t*Math.cos(d),u.y=t*Math.sin(d),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[f]/t+1)/2,c.y=(o[f+1]/t+1)/2,l.push(c.x,c.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(a,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ma(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class _e extends Ge{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const u=this;s=Math.floor(s),r=Math.floor(r);const c=[],h=[],f=[],d=[];let m=0;const _=[],g=i/2;let p=0;E(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(c),this.setAttribute("position",new xe(h,3)),this.setAttribute("normal",new xe(f,3)),this.setAttribute("uv",new xe(d,2));function E(){const v=new F,U=new F;let P=0;const T=(e-t)/i;for(let D=0;D<=r;D++){const S=[],y=D/r,L=y*(e-t)+t;for(let N=0;N<=s;N++){const B=N/s,$=B*l+a,Q=Math.sin($),J=Math.cos($);U.x=L*Q,U.y=-y*i+g,U.z=L*J,h.push(U.x,U.y,U.z),v.set(Q,T,J).normalize(),f.push(v.x,v.y,v.z),d.push(B,1-y),S.push(m++)}_.push(S)}for(let D=0;D<s;D++)for(let S=0;S<r;S++){const y=_[S][D],L=_[S+1][D],N=_[S+1][D+1],B=_[S][D+1];(t>0||S!==0)&&(c.push(y,L,B),P+=3),(e>0||S!==r-1)&&(c.push(L,N,B),P+=3)}u.addGroup(p,P,0),p+=P}function M(v){const U=m,P=new St,T=new F;let D=0;const S=v===!0?t:e,y=v===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,g*y,0),f.push(0,y,0),d.push(.5,.5),m++;const L=m;for(let N=0;N<=s;N++){const $=N/s*l+a,Q=Math.cos($),J=Math.sin($);T.x=S*J,T.y=g*y,T.z=S*Q,h.push(T.x,T.y,T.z),f.push(0,y,0),P.x=Q*.5+.5,P.y=J*.5*y+.5,d.push(P.x,P.y),m++}for(let N=0;N<s;N++){const B=U+N,$=L+N;v===!0?c.push($,$+1,B):c.push($+1,$,B),D+=3}u.addGroup(p,D,v===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Su extends _e{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Su(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wu extends Ge{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),u(i),c(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){const M=new F,v=new F,U=new F;for(let P=0;P<e.length;P+=3)d(e[P+0],M),d(e[P+1],v),d(e[P+2],U),l(M,v,U,E)}function l(E,M,v,U){const P=U+1,T=[];for(let D=0;D<=P;D++){T[D]=[];const S=E.clone().lerp(v,D/P),y=M.clone().lerp(v,D/P),L=P-D;for(let N=0;N<=L;N++)N===0&&D===P?T[D][N]=S:T[D][N]=S.clone().lerp(y,N/L)}for(let D=0;D<P;D++)for(let S=0;S<2*(P-D)-1;S++){const y=Math.floor(S/2);S%2===0?(f(T[D][y+1]),f(T[D+1][y]),f(T[D][y])):(f(T[D][y+1]),f(T[D+1][y+1]),f(T[D+1][y]))}}function u(E){const M=new F;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(E),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function c(){const E=new F;for(let M=0;M<r.length;M+=3){E.x=r[M+0],E.y=r[M+1],E.z=r[M+2];const v=g(E)/2/Math.PI+.5,U=p(E)/Math.PI+.5;o.push(v,1-U)}m(),h()}function h(){for(let E=0;E<o.length;E+=6){const M=o[E+0],v=o[E+2],U=o[E+4],P=Math.max(M,v,U),T=Math.min(M,v,U);P>.9&&T<.1&&(M<.2&&(o[E+0]+=1),v<.2&&(o[E+2]+=1),U<.2&&(o[E+4]+=1))}}function f(E){r.push(E.x,E.y,E.z)}function d(E,M){const v=E*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function m(){const E=new F,M=new F,v=new F,U=new F,P=new St,T=new St,D=new St;for(let S=0,y=0;S<r.length;S+=9,y+=6){E.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),P.set(o[y+0],o[y+1]),T.set(o[y+2],o[y+3]),D.set(o[y+4],o[y+5]),U.copy(E).add(M).add(v).divideScalar(3);const L=g(U);_(P,y+0,E,L),_(T,y+2,M,L),_(D,y+4,v,L)}}function _(E,M,v,U){U<0&&E.x===1&&(o[M]=E.x-1),v.x===0&&v.z===0&&(o[M]=U/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wu(t.vertices,t.indices,t.radius,t.details)}}class kp extends jh{constructor(t){super(t),this.uuid=bs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new jh().fromJSON(s))}return this}}const Xv={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Hp(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,u,c,h,f,d;if(i&&(r=Kv(n,t,r,e)),n.length>80*e){a=u=n[0],l=c=n[1];for(let m=e;m<s;m+=e)h=n[m],f=n[m+1],h<a&&(a=h),f<l&&(l=f),h>u&&(u=h),f>c&&(c=f);d=Math.max(u-a,c-l),d=d!==0?32767/d:0}return co(r,o,e,a,l,d,0),o}};function Hp(n,t,e,i,s){let r,o;if(s===ax(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Kh(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Kh(r,n[r],n[r+1],o);return o&&Wa(o,o.next)&&(ho(o),o=o.next),o}function Ss(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Wa(e,e.next)||Pe(e.prev,e,e.next)===0)){if(ho(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function co(n,t,e,i,s,r,o){if(!n)return;!o&&r&&ex(n,i,s,r);let a=n,l,u;for(;n.prev!==n.next;){if(l=n.prev,u=n.next,r?Yv(n,i,s,r):$v(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(u.i/e|0),ho(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=qv(Ss(n),t,e),co(n,t,e,i,s,r,2)):o===2&&jv(n,t,e,i,s,r):co(Ss(n),t,e,i,s,r,1);break}}}function $v(n){const t=n.prev,e=n,i=n.next;if(Pe(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,u=i.y,c=s<r?s<o?s:o:r<o?r:o,h=a<l?a<u?a:u:l<u?l:u,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>u?a:u:l>u?l:u;let m=i.next;for(;m!==t;){if(m.x>=c&&m.x<=f&&m.y>=h&&m.y<=d&&js(s,a,r,l,o,u,m.x,m.y)&&Pe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Yv(n,t,e,i){const s=n.prev,r=n,o=n.next;if(Pe(s,r,o)>=0)return!1;const a=s.x,l=r.x,u=o.x,c=s.y,h=r.y,f=o.y,d=a<l?a<u?a:u:l<u?l:u,m=c<h?c<f?c:f:h<f?h:f,_=a>l?a>u?a:u:l>u?l:u,g=c>h?c>f?c:f:h>f?h:f,p=Xc(d,m,t,e,i),E=Xc(_,g,t,e,i);let M=n.prevZ,v=n.nextZ;for(;M&&M.z>=p&&v&&v.z<=E;){if(M.x>=d&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&js(a,c,l,h,u,f,M.x,M.y)&&Pe(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&js(a,c,l,h,u,f,v.x,v.y)&&Pe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&js(a,c,l,h,u,f,M.x,M.y)&&Pe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=E;){if(v.x>=d&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&js(a,c,l,h,u,f,v.x,v.y)&&Pe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function qv(n,t,e){let i=n;do{const s=i.prev,r=i.next.next;!Wa(s,r)&&Vp(s,i,i.next,r)&&uo(s,r)&&uo(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),ho(i),ho(i.next),i=n=r),i=i.next}while(i!==n);return Ss(i)}function jv(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&sx(o,a)){let l=Gp(o,a);o=Ss(o,o.next),l=Ss(l,l.next),co(o,t,e,i,s,r,0),co(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Kv(n,t,e,i){const s=[];let r,o,a,l,u;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,u=Hp(n,a,l,i,!1),u===u.next&&(u.steiner=!0),s.push(ix(u));for(s.sort(Zv),r=0;r<s.length;r++)e=Jv(s[r],e);return e}function Zv(n,t){return n.x-t.x}function Jv(n,t){const e=Qv(n,t);if(!e)return t;const i=Gp(e,n);return Ss(i,i.next),Ss(e,e.next)}function Qv(n,t){let e=t,i=-1/0,s;const r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,u=s.y;let c=1/0,h;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&js(o<u?r:i,o,l,u,o<u?i:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),uo(e,n)&&(h<c||h===c&&(e.x>s.x||e.x===s.x&&tx(s,e)))&&(s=e,c=h)),e=e.next;while(e!==a);return s}function tx(n,t){return Pe(n.prev,n,t.prev)<0&&Pe(t.next,n,n.next)<0}function ex(n,t,e,i){let s=n;do s.z===0&&(s.z=Xc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,nx(s)}function nx(n){let t,e,i,s,r,o,a,l,u=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<u&&(a++,i=i.nextZ,!!i);t++);for(l=u;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,u*=2}while(o>1);return n}function Xc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function ix(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function js(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function sx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!rx(n,t)&&(uo(n,t)&&uo(t,n)&&ox(n,t)&&(Pe(n.prev,n,t.prev)||Pe(n,t.prev,t))||Wa(n,t)&&Pe(n.prev,n,n.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Wa(n,t){return n.x===t.x&&n.y===t.y}function Vp(n,t,e,i){const s=Yo(Pe(n,t,e)),r=Yo(Pe(n,t,i)),o=Yo(Pe(e,i,n)),a=Yo(Pe(e,i,t));return!!(s!==r&&o!==a||s===0&&$o(n,e,t)||r===0&&$o(n,i,t)||o===0&&$o(e,n,i)||a===0&&$o(e,t,i))}function $o(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Yo(n){return n>0?1:n<0?-1:0}function rx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Vp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function uo(n,t){return Pe(n.prev,n,n.next)<0?Pe(n,t,n.next)>=0&&Pe(n,n.prev,t)>=0:Pe(n,t,n.prev)<0||Pe(n,n.next,t)<0}function ox(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Gp(n,t){const e=new $c(n.i,n.x,n.y),i=new $c(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Kh(n,t,e,i){const s=new $c(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ho(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function $c(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ax(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class Zr{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Zr.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Zh(t),Jh(i,t);let o=t.length;e.forEach(Zh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Jh(i,e[l]);const a=Xv.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Zh(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Jh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Eu extends Ge{constructor(t=new kp([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const u=t[a];o(u)}this.setAttribute("position",new xe(s,3)),this.setAttribute("uv",new xe(r,2)),this.computeVertexNormals();function o(a){const l=[],u=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:lx;let M,v=!1,U,P,T,D;p&&(M=p.getSpacedPoints(c),v=!0,f=!1,U=p.computeFrenetFrames(c,!1),P=new F,T=new F,D=new F),f||(g=0,d=0,m=0,_=0);const S=a.extractPoints(u);let y=S.shape;const L=S.holes;if(!Zr.isClockWise(y)){y=y.reverse();for(let C=0,O=L.length;C<O;C++){const w=L[C];Zr.isClockWise(w)&&(L[C]=w.reverse())}}const B=Zr.triangulateShape(y,L),$=y;for(let C=0,O=L.length;C<O;C++){const w=L[C];y=y.concat(w)}function Q(C,O,w){return O||console.error("THREE.ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(O,w)}const J=y.length,tt=B.length;function X(C,O,w){let j,k,et;const K=C.x-O.x,ot=C.y-O.y,V=w.x-C.x,b=w.y-C.y,x=K*K+ot*ot,z=K*b-ot*V;if(Math.abs(z)>Number.EPSILON){const G=Math.sqrt(x),nt=Math.sqrt(V*V+b*b),it=O.x-ot/G,yt=O.y+K/G,vt=w.x-b/nt,bt=w.y+V/nt,Yt=((vt-it)*b-(bt-yt)*V)/(K*b-ot*V);j=it+K*Yt-C.x,k=yt+ot*Yt-C.y;const mt=j*j+k*k;if(mt<=2)return new St(j,k);et=Math.sqrt(mt/2)}else{let G=!1;K>Number.EPSILON?V>Number.EPSILON&&(G=!0):K<-Number.EPSILON?V<-Number.EPSILON&&(G=!0):Math.sign(ot)===Math.sign(b)&&(G=!0),G?(j=-ot,k=K,et=Math.sqrt(x)):(j=K,k=ot,et=Math.sqrt(x/2))}return new St(j/et,k/et)}const pt=[];for(let C=0,O=$.length,w=O-1,j=C+1;C<O;C++,w++,j++)w===O&&(w=0),j===O&&(j=0),pt[C]=X($[C],$[w],$[j]);const _t=[];let xt,It=pt.concat();for(let C=0,O=L.length;C<O;C++){const w=L[C];xt=[];for(let j=0,k=w.length,et=k-1,K=j+1;j<k;j++,et++,K++)et===k&&(et=0),K===k&&(K=0),xt[j]=X(w[j],w[et],w[K]);_t.push(xt),It=It.concat(xt)}for(let C=0;C<g;C++){const O=C/g,w=d*Math.cos(O*Math.PI/2),j=m*Math.sin(O*Math.PI/2)+_;for(let k=0,et=$.length;k<et;k++){const K=Q($[k],pt[k],j);at(K.x,K.y,-w)}for(let k=0,et=L.length;k<et;k++){const K=L[k];xt=_t[k];for(let ot=0,V=K.length;ot<V;ot++){const b=Q(K[ot],xt[ot],j);at(b.x,b.y,-w)}}}const te=m+_;for(let C=0;C<J;C++){const O=f?Q(y[C],It[C],te):y[C];v?(T.copy(U.normals[0]).multiplyScalar(O.x),P.copy(U.binormals[0]).multiplyScalar(O.y),D.copy(M[0]).add(T).add(P),at(D.x,D.y,D.z)):at(O.x,O.y,0)}for(let C=1;C<=c;C++)for(let O=0;O<J;O++){const w=f?Q(y[O],It[O],te):y[O];v?(T.copy(U.normals[C]).multiplyScalar(w.x),P.copy(U.binormals[C]).multiplyScalar(w.y),D.copy(M[C]).add(T).add(P),at(D.x,D.y,D.z)):at(w.x,w.y,h/c*C)}for(let C=g-1;C>=0;C--){const O=C/g,w=d*Math.cos(O*Math.PI/2),j=m*Math.sin(O*Math.PI/2)+_;for(let k=0,et=$.length;k<et;k++){const K=Q($[k],pt[k],j);at(K.x,K.y,h+w)}for(let k=0,et=L.length;k<et;k++){const K=L[k];xt=_t[k];for(let ot=0,V=K.length;ot<V;ot++){const b=Q(K[ot],xt[ot],j);v?at(b.x,b.y+M[c-1].y,M[c-1].x+w):at(b.x,b.y,h+w)}}}ct(),ht();function ct(){const C=s.length/3;if(f){let O=0,w=J*O;for(let j=0;j<tt;j++){const k=B[j];ft(k[2]+w,k[1]+w,k[0]+w)}O=c+g*2,w=J*O;for(let j=0;j<tt;j++){const k=B[j];ft(k[0]+w,k[1]+w,k[2]+w)}}else{for(let O=0;O<tt;O++){const w=B[O];ft(w[2],w[1],w[0])}for(let O=0;O<tt;O++){const w=B[O];ft(w[0]+J*c,w[1]+J*c,w[2]+J*c)}}i.addGroup(C,s.length/3-C,0)}function ht(){const C=s.length/3;let O=0;Tt($,O),O+=$.length;for(let w=0,j=L.length;w<j;w++){const k=L[w];Tt(k,O),O+=k.length}i.addGroup(C,s.length/3-C,1)}function Tt(C,O){let w=C.length;for(;--w>=0;){const j=w;let k=w-1;k<0&&(k=C.length-1);for(let et=0,K=c+g*2;et<K;et++){const ot=J*et,V=J*(et+1),b=O+j+ot,x=O+k+ot,z=O+k+V,G=O+j+V;gt(b,x,z,G)}}}function at(C,O,w){l.push(C),l.push(O),l.push(w)}function ft(C,O,w){Et(C),Et(O),Et(w);const j=s.length/3,k=E.generateTopUV(i,s,j-3,j-2,j-1);R(k[0]),R(k[1]),R(k[2])}function gt(C,O,w,j){Et(C),Et(O),Et(j),Et(O),Et(w),Et(j);const k=s.length/3,et=E.generateSideWallUV(i,s,k-6,k-3,k-2,k-1);R(et[0]),R(et[1]),R(et[3]),R(et[1]),R(et[2]),R(et[3])}function Et(C){s.push(l[C*3+0]),s.push(l[C*3+1]),s.push(l[C*3+2])}function R(C){r.push(C.x),r.push(C.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return cx(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Wc[s.type]().fromJSON(s)),new Eu(i,t.options)}}const lx={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],u=t[s*3],c=t[s*3+1];return[new St(r,o),new St(a,l),new St(u,c)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],u=t[i*3],c=t[i*3+1],h=t[i*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new St(o,1-l),new St(u,1-h),new St(f,1-m),new St(_,1-p)]:[new St(a,1-l),new St(c,1-h),new St(d,1-m),new St(g,1-p)]}};function cx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class fo extends wu{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fo(t.radius,t.detail)}}class Ue extends Ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),u=a+1,c=l+1,h=t/a,f=e/l,d=[],m=[],_=[],g=[];for(let p=0;p<c;p++){const E=p*f-o;for(let M=0;M<u;M++){const v=M*h-r;m.push(v,-E,0),_.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<a;E++){const M=E+u*p,v=E+u*(p+1),U=E+1+u*(p+1),P=E+1+u*p;d.push(M,v,P),d.push(v,U,P)}this.setIndex(d),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.width,t.height,t.widthSegments,t.heightSegments)}}class bu extends Ge{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],u=[],c=[];let h=t;const f=(e-t)/s,d=new F,m=new St;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){const p=r+g/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),u.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,c.push(m.x,m.y)}h+=f}for(let _=0;_<s;_++){const g=_*(i+1);for(let p=0;p<i;p++){const E=p+g,M=E,v=E+i+1,U=E+i+2,P=E+1;a.push(M,v,P),a.push(v,U,P)}}this.setIndex(a),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class je extends Ge{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],h=new F,f=new F,d=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){const E=[],M=p/i;let v=0;p===0&&o===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let U=0;U<=e;U++){const P=U/e;h.x=-t*Math.cos(s+P*r)*Math.sin(o+M*a),h.y=t*Math.cos(o+M*a),h.z=t*Math.sin(s+P*r)*Math.sin(o+M*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),g.push(P+v,1-M),E.push(u++)}c.push(E)}for(let p=0;p<i;p++)for(let E=0;E<e;E++){const M=c[p][E+1],v=c[p][E],U=c[p+1][E],P=c[p+1][E+1];(p!==0||o>0)&&d.push(M,v,P),(p!==i-1||l<Math.PI)&&d.push(v,U,P)}this.setIndex(d),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new je(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Sa extends Ge{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],u=[],c=new F,h=new F,f=new F;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){const _=m/s*r,g=d/i*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(_),h.y=(t+e*Math.cos(g))*Math.sin(_),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),c.x=t*Math.cos(_),c.y=t*Math.sin(_),f.subVectors(h,c).normalize(),l.push(f.x,f.y,f.z),u.push(m/s),u.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){const _=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,E=(s+1)*d+m;o.push(_,g,E),o.push(g,p,E)}this.setIndex(o),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sa(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Rt extends vr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wp,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Tu extends Rt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class ux extends vr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=R_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class hx extends vr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Xa extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class fx extends Xa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Il=new ve,Qh=new F,tf=new F;class Wp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xu,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qh),tf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tf),e.updateMatrixWorld(),Il.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Il),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Il)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ef=new ve,Dr=new F,Ul=new F;class dx extends Wp{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new St(4,2),this._viewportCount=6,this._viewports=[new be(2,1,1,1),new be(0,1,1,1),new be(3,1,1,1),new be(1,1,1,1),new be(3,0,1,1),new be(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Dr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Dr),Ul.copy(i.position),Ul.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ul),i.updateMatrixWorld(),s.makeTranslation(-Dr.x,-Dr.y,-Dr.z),ef.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ef)}}class nf extends Xa{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new dx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Xp extends Ip{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class px extends Wp{constructor(){super(new Xp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sf extends Xa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new px}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class mx extends Xa{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class gx extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class rf{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ie(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class _x extends Es{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function of(n,t,e,i){const s=vx(i);switch(e){case _p:return n*t;case xp:return n*t;case yp:return n*t*2;case fu:return n*t/s.components*s.byteLength;case du:return n*t/s.components*s.byteLength;case Mp:return n*t*2/s.components*s.byteLength;case pu:return n*t*2/s.components*s.byteLength;case vp:return n*t*3/s.components*s.byteLength;case Xn:return n*t*4/s.components*s.byteLength;case mu:return n*t*4/s.components*s.byteLength;case ta:case ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _c:case xc:return Math.max(n,16)*Math.max(t,8)/4;case gc:case vc:return Math.max(n,8)*Math.max(t,8)/2;case yc:case Mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case bc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case sa:case Fc:case Bc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Sp:case zc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case kc:case Hc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vx(n){switch(n){case Ai:case pp:return{byteLength:1,components:1};case ao:case mp:case go:return{byteLength:2,components:1};case uu:case hu:return{byteLength:2,components:4};case xs:case cu:case ri:return{byteLength:4,components:1};case gp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:au}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=au);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $p(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function xx(n){const t=new WeakMap;function e(a,l){const u=a.array,c=a.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,u,c),a.onUploadCallback();let d;if(u instanceof Float32Array)d=n.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=n.SHORT;else if(u instanceof Uint32Array)d=n.UNSIGNED_INT;else if(u instanceof Int32Array)d=n.INT;else if(u instanceof Int8Array)d=n.BYTE;else if(u instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],_=h[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const _=h[d];n.bufferSubData(u,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=t.get(a);if(u===void 0)t.set(a,e(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:s,remove:r,update:o}}var yx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mx=`#ifdef USE_ALPHAHASH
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
#endif`,Sx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ex=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tx=`#ifdef USE_AOMAP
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
#endif`,Ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cx=`#ifdef USE_BATCHING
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
#endif`,Rx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Px=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ix=`#ifdef USE_IRIDESCENCE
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
#endif`,Ux=`#ifdef USE_BUMPMAP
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
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gx=`#define PI 3.141592653589793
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
} // validated`,Wx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xx=`vec3 transformedNormal = objectNormal;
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
#endif`,$x=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ty=`#ifdef USE_ENVMAP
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
#endif`,ey=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ny=`#ifdef USE_ENVMAP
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
#endif`,iy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ry=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,oy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ay=`#ifdef USE_GRADIENTMAP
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
}`,ly=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hy=`uniform bool receiveShadow;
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
#endif`,fy=`#ifdef USE_ENVMAP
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
#endif`,dy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,my=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_y=`PhysicalMaterial material;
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
#endif`,vy=`struct PhysicalMaterial {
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
}`,xy=`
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
#endif`,yy=`#if defined( RE_IndirectDiffuse )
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
#endif`,My=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ey=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,by=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ty=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ay=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ry=`#if defined( USE_POINTS_UV )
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
#endif`,Py=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ly=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Iy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Uy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ny=`#ifdef USE_MORPHTARGETS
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
#endif`,Oy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,By=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vy=`#ifdef USE_NORMALMAP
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
#endif`,Gy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$y=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ky=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sM=`float getShadowMask() {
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
}`,rM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oM=`#ifdef USE_SKINNING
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
#endif`,aM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lM=`#ifdef USE_SKINNING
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
#endif`,cM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dM=`#ifdef USE_TRANSMISSION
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
#endif`,pM=`#ifdef USE_TRANSMISSION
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
#endif`,mM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yM=`uniform sampler2D t2D;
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
}`,MM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bM=`#include <common>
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
}`,TM=`#if DEPTH_PACKING == 3200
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
}`,AM=`#define DISTANCE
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
}`,CM=`#define DISTANCE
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
}`,RM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,PM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LM=`uniform float scale;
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
}`,DM=`uniform vec3 diffuse;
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
}`,IM=`#include <common>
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
}`,UM=`uniform vec3 diffuse;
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
}`,NM=`#define LAMBERT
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
}`,OM=`#define LAMBERT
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
}`,FM=`#define MATCAP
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
}`,BM=`#define MATCAP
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
}`,zM=`#define NORMAL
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
}`,kM=`#define NORMAL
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
}`,HM=`#define PHONG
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
}`,VM=`#define PHONG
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
}`,GM=`#define STANDARD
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
}`,WM=`#define STANDARD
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
}`,XM=`#define TOON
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
}`,$M=`#define TOON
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
}`,YM=`uniform float size;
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
}`,qM=`uniform vec3 diffuse;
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
}`,jM=`#include <common>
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
}`,KM=`uniform vec3 color;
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
}`,ZM=`uniform float rotation;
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
}`,JM=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:yx,alphahash_pars_fragment:Mx,alphamap_fragment:Sx,alphamap_pars_fragment:wx,alphatest_fragment:Ex,alphatest_pars_fragment:bx,aomap_fragment:Tx,aomap_pars_fragment:Ax,batching_pars_vertex:Cx,batching_vertex:Rx,begin_vertex:Px,beginnormal_vertex:Lx,bsdfs:Dx,iridescence_fragment:Ix,bumpmap_pars_fragment:Ux,clipping_planes_fragment:Nx,clipping_planes_pars_fragment:Ox,clipping_planes_pars_vertex:Fx,clipping_planes_vertex:Bx,color_fragment:zx,color_pars_fragment:kx,color_pars_vertex:Hx,color_vertex:Vx,common:Gx,cube_uv_reflection_fragment:Wx,defaultnormal_vertex:Xx,displacementmap_pars_vertex:$x,displacementmap_vertex:Yx,emissivemap_fragment:qx,emissivemap_pars_fragment:jx,colorspace_fragment:Kx,colorspace_pars_fragment:Zx,envmap_fragment:Jx,envmap_common_pars_fragment:Qx,envmap_pars_fragment:ty,envmap_pars_vertex:ey,envmap_physical_pars_fragment:fy,envmap_vertex:ny,fog_vertex:iy,fog_pars_vertex:sy,fog_fragment:ry,fog_pars_fragment:oy,gradientmap_pars_fragment:ay,lightmap_pars_fragment:ly,lights_lambert_fragment:cy,lights_lambert_pars_fragment:uy,lights_pars_begin:hy,lights_toon_fragment:dy,lights_toon_pars_fragment:py,lights_phong_fragment:my,lights_phong_pars_fragment:gy,lights_physical_fragment:_y,lights_physical_pars_fragment:vy,lights_fragment_begin:xy,lights_fragment_maps:yy,lights_fragment_end:My,logdepthbuf_fragment:Sy,logdepthbuf_pars_fragment:wy,logdepthbuf_pars_vertex:Ey,logdepthbuf_vertex:by,map_fragment:Ty,map_pars_fragment:Ay,map_particle_fragment:Cy,map_particle_pars_fragment:Ry,metalnessmap_fragment:Py,metalnessmap_pars_fragment:Ly,morphinstance_vertex:Dy,morphcolor_vertex:Iy,morphnormal_vertex:Uy,morphtarget_pars_vertex:Ny,morphtarget_vertex:Oy,normal_fragment_begin:Fy,normal_fragment_maps:By,normal_pars_fragment:zy,normal_pars_vertex:ky,normal_vertex:Hy,normalmap_pars_fragment:Vy,clearcoat_normal_fragment_begin:Gy,clearcoat_normal_fragment_maps:Wy,clearcoat_pars_fragment:Xy,iridescence_pars_fragment:$y,opaque_fragment:Yy,packing:qy,premultiplied_alpha_fragment:jy,project_vertex:Ky,dithering_fragment:Zy,dithering_pars_fragment:Jy,roughnessmap_fragment:Qy,roughnessmap_pars_fragment:tM,shadowmap_pars_fragment:eM,shadowmap_pars_vertex:nM,shadowmap_vertex:iM,shadowmask_pars_fragment:sM,skinbase_vertex:rM,skinning_pars_vertex:oM,skinning_vertex:aM,skinnormal_vertex:lM,specularmap_fragment:cM,specularmap_pars_fragment:uM,tonemapping_fragment:hM,tonemapping_pars_fragment:fM,transmission_fragment:dM,transmission_pars_fragment:pM,uv_pars_fragment:mM,uv_pars_vertex:gM,uv_vertex:_M,worldpos_vertex:vM,background_vert:xM,background_frag:yM,backgroundCube_vert:MM,backgroundCube_frag:SM,cube_vert:wM,cube_frag:EM,depth_vert:bM,depth_frag:TM,distanceRGBA_vert:AM,distanceRGBA_frag:CM,equirect_vert:RM,equirect_frag:PM,linedashed_vert:LM,linedashed_frag:DM,meshbasic_vert:IM,meshbasic_frag:UM,meshlambert_vert:NM,meshlambert_frag:OM,meshmatcap_vert:FM,meshmatcap_frag:BM,meshnormal_vert:zM,meshnormal_frag:kM,meshphong_vert:HM,meshphong_frag:VM,meshphysical_vert:GM,meshphysical_frag:WM,meshtoon_vert:XM,meshtoon_frag:$M,points_vert:YM,points_frag:qM,shadow_vert:jM,shadow_frag:KM,sprite_vert:ZM,sprite_frag:JM},At={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},ni={basic:{uniforms:ln([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:ln([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ft(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:ln([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:ln([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:ln([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Ft(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:ln([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:ln([At.points,At.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:ln([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:ln([At.common,At.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:ln([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:ln([At.sprite,At.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:ln([At.common,At.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:ln([At.lights,At.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};ni.physical={uniforms:ln([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const qo={r:0,b:0,g:0},rs=new ui,QM=new ve;function tS(n,t,e,i,s,r,o){const a=new Ft(0);let l=r===!0?0:1,u,c,h=null,f=0,d=null;function m(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1;const U=m(M);U===null?p(a,l):U&&U.isColor&&(p(U,1),v=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,v){const U=m(v);U&&(U.isCubeTexture||U.mapping===Va)?(c===void 0&&(c=new ut(new $t(1,1,1),new Ci({name:"BackgroundCubeMaterial",uniforms:fr(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,T,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),rs.copy(v.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),c.material.uniforms.envMap.value=U,c.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(QM.makeRotationFromEuler(rs)),c.material.toneMapped=de.getTransfer(U.colorSpace)!==we,(h!==U||f!==U.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=U,f=U.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):U&&U.isTexture&&(u===void 0&&(u=new ut(new Ue(2,2),new Ci({name:"BackgroundMaterial",uniforms:fr(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=U,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.toneMapped=de.getTransfer(U.colorSpace)!==we,U.matrixAutoUpdate===!0&&U.updateMatrix(),u.material.uniforms.uvTransform.value.copy(U.matrix),(h!==U||f!==U.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=U,f=U.version,d=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null))}function p(M,v){M.getRGB(qo,Dp(n)),i.buffers.color.setClear(qo.r,qo.g,qo.b,v,o)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose()),u!==void 0&&(u.geometry.dispose(),u.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:_,addToRenderList:g,dispose:E}}function eS(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(y,L,N,B,$){let Q=!1;const J=h(B,N,L);r!==J&&(r=J,u(r.object)),Q=d(y,B,N,$),Q&&m(y,B,N,$),$!==null&&t.update($,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,v(y,L,N,B),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return n.createVertexArray()}function u(y){return n.bindVertexArray(y)}function c(y){return n.deleteVertexArray(y)}function h(y,L,N){const B=N.wireframe===!0;let $=i[y.id];$===void 0&&($={},i[y.id]=$);let Q=$[L.id];Q===void 0&&(Q={},$[L.id]=Q);let J=Q[B];return J===void 0&&(J=f(l()),Q[B]=J),J}function f(y){const L=[],N=[],B=[];for(let $=0;$<e;$++)L[$]=0,N[$]=0,B[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:B,object:y,attributes:{},index:null}}function d(y,L,N,B){const $=r.attributes,Q=L.attributes;let J=0;const tt=N.getAttributes();for(const X in tt)if(tt[X].location>=0){const _t=$[X];let xt=Q[X];if(xt===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(xt=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(xt=y.instanceColor)),_t===void 0||_t.attribute!==xt||xt&&_t.data!==xt.data)return!0;J++}return r.attributesNum!==J||r.index!==B}function m(y,L,N,B){const $={},Q=L.attributes;let J=0;const tt=N.getAttributes();for(const X in tt)if(tt[X].location>=0){let _t=Q[X];_t===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(_t=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(_t=y.instanceColor));const xt={};xt.attribute=_t,_t&&_t.data&&(xt.data=_t.data),$[X]=xt,J++}r.attributes=$,r.attributesNum=J,r.index=B}function _(){const y=r.newAttributes;for(let L=0,N=y.length;L<N;L++)y[L]=0}function g(y){p(y,0)}function p(y,L){const N=r.newAttributes,B=r.enabledAttributes,$=r.attributeDivisors;N[y]=1,B[y]===0&&(n.enableVertexAttribArray(y),B[y]=1),$[y]!==L&&(n.vertexAttribDivisor(y,L),$[y]=L)}function E(){const y=r.newAttributes,L=r.enabledAttributes;for(let N=0,B=L.length;N<B;N++)L[N]!==y[N]&&(n.disableVertexAttribArray(N),L[N]=0)}function M(y,L,N,B,$,Q,J){J===!0?n.vertexAttribIPointer(y,L,N,$,Q):n.vertexAttribPointer(y,L,N,B,$,Q)}function v(y,L,N,B){_();const $=B.attributes,Q=N.getAttributes(),J=L.defaultAttributeValues;for(const tt in Q){const X=Q[tt];if(X.location>=0){let pt=$[tt];if(pt===void 0&&(tt==="instanceMatrix"&&y.instanceMatrix&&(pt=y.instanceMatrix),tt==="instanceColor"&&y.instanceColor&&(pt=y.instanceColor)),pt!==void 0){const _t=pt.normalized,xt=pt.itemSize,It=t.get(pt);if(It===void 0)continue;const te=It.buffer,ct=It.type,ht=It.bytesPerElement,Tt=ct===n.INT||ct===n.UNSIGNED_INT||pt.gpuType===cu;if(pt.isInterleavedBufferAttribute){const at=pt.data,ft=at.stride,gt=pt.offset;if(at.isInstancedInterleavedBuffer){for(let Et=0;Et<X.locationSize;Et++)p(X.location+Et,at.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Et=0;Et<X.locationSize;Et++)g(X.location+Et);n.bindBuffer(n.ARRAY_BUFFER,te);for(let Et=0;Et<X.locationSize;Et++)M(X.location+Et,xt/X.locationSize,ct,_t,ft*ht,(gt+xt/X.locationSize*Et)*ht,Tt)}else{if(pt.isInstancedBufferAttribute){for(let at=0;at<X.locationSize;at++)p(X.location+at,pt.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let at=0;at<X.locationSize;at++)g(X.location+at);n.bindBuffer(n.ARRAY_BUFFER,te);for(let at=0;at<X.locationSize;at++)M(X.location+at,xt/X.locationSize,ct,_t,xt*ht,xt/X.locationSize*at*ht,Tt)}}else if(J!==void 0){const _t=J[tt];if(_t!==void 0)switch(_t.length){case 2:n.vertexAttrib2fv(X.location,_t);break;case 3:n.vertexAttrib3fv(X.location,_t);break;case 4:n.vertexAttrib4fv(X.location,_t);break;default:n.vertexAttrib1fv(X.location,_t)}}}}E()}function U(){D();for(const y in i){const L=i[y];for(const N in L){const B=L[N];for(const $ in B)c(B[$].object),delete B[$];delete L[N]}delete i[y]}}function P(y){if(i[y.id]===void 0)return;const L=i[y.id];for(const N in L){const B=L[N];for(const $ in B)c(B[$].object),delete B[$];delete L[N]}delete i[y.id]}function T(y){for(const L in i){const N=i[L];if(N[y.id]===void 0)continue;const B=N[y.id];for(const $ in B)c(B[$].object),delete B[$];delete N[y.id]}}function D(){S(),o=!0,r!==s&&(r=s,u(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:S,dispose:U,releaseStatesOfGeometry:P,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:g,disableUnusedAttributes:E}}function nS(n,t,e){let i;function s(u){i=u}function r(u,c){n.drawArrays(i,u,c),e.update(c,i,1)}function o(u,c,h){h!==0&&(n.drawArraysInstanced(i,u,c,h),e.update(c,i,h))}function a(u,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];e.update(d,i,1)}function l(u,c,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<u.length;m++)o(u[m],c[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,u,0,c,0,f,0,h);let m=0;for(let _=0;_<h;_++)m+=c[_]*f[_];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function iS(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Xn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const D=T===go&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Ai&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ri&&!D)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp";const c=l(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=m>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:U,maxSamples:P}}function sS(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Hi,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=c(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?c(null):u();else{const E=r?0:i,M=E*4;let v=p.clippingState||null;l.value=v,v=c(m,f,M,d);for(let U=0;U!==M;++U)v[U]=e[U];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(h,f,d,m){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=d+_*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,v=d;M!==_;++M,v+=4)o.copy(h[M]).applyMatrix4(E,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function rS(n){let t=new WeakMap;function e(o,a){return a===fc?o.mapping=ar:a===dc&&(o.mapping=lr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===fc||a===dc)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const u=new Tv(l.height);return u.fromEquirectangularTexture(n,o),t.set(o,u),o.addEventListener("dispose",s),e(u.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Ks=4,af=[.125,.215,.35,.446,.526,.582],hs=20,Nl=new Xp,lf=new Ft;let Ol=null,Fl=0,Bl=0,zl=!1;const ls=(1+Math.sqrt(5))/2,Gs=1/ls,cf=[new F(-ls,Gs,0),new F(ls,Gs,0),new F(-Gs,0,ls),new F(Gs,0,ls),new F(0,ls,-Gs),new F(0,ls,Gs),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class uf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Ol=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ol,Fl,Bl),this._renderer.xr.enabled=zl,t.scissorTest=!1,jo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ar||t.mapping===lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ol=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:si,minFilter:si,generateMipmaps:!1,type:go,format:Xn,colorSpace:hr,depthBuffer:!1},s=hf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hf(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=oS(r)),this._blurMaterial=aS(r,t,e)}return s}_compileMaterial(t){const e=new ut(this._lodPlanes[0],t);this._renderer.compile(e,Nl)}_sceneToCubeUV(t,e,i,s){const a=new gn(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,f=c.toneMapping;c.getClearColor(lf),c.toneMapping=Xi,c.autoClear=!1;const d=new Ga({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),m=new ut(new $t,d);let _=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,_=!0):(d.color.copy(lf),_=!0);for(let p=0;p<6;p++){const E=p%3;E===0?(a.up.set(0,l[p],0),a.lookAt(u[p],0,0)):E===1?(a.up.set(0,0,l[p]),a.lookAt(0,u[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,u[p]));const M=this._cubeSize;jo(s,E*M,p>2?M:0,M,M),c.setRenderTarget(s),_&&c.render(m,a),c.render(t,a)}m.geometry.dispose(),m.material.dispose(),c.toneMapping=f,c.autoClear=h,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===ar||t.mapping===lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=df()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ff());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;jo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Nl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=cf[(s-r-1)%cf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,h=new ut(this._lodPlanes[s],u),f=u.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*hs-1),_=r/m,g=isFinite(r)?1+Math.floor(c*_):hs;g>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hs}`);const p=[];let E=0;for(let T=0;T<hs;++T){const D=T/_,S=Math.exp(-D*D/2);p.push(S),T===0?E+=S:T<g&&(E+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/E;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=m,f.mipInt.value=M-i;const v=this._sizeLods[s],U=3*v*(s>M-Ks?s-M+Ks:0),P=4*(this._cubeSize-v);jo(e,U,P,3*v,2*v),l.setRenderTarget(e),l.render(h,Nl)}}function oS(n){const t=[],e=[],i=[];let s=n;const r=n-Ks+1+af.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Ks?l=af[o-n+Ks-1]:o===0&&(l=0),i.push(l);const u=1/(a-2),c=-u,h=1+u,f=[c,c,h,c,h,h,c,c,h,h,c,h],d=6,m=6,_=3,g=2,p=1,E=new Float32Array(_*m*d),M=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let P=0;P<d;P++){const T=P%3*2/3-1,D=P>2?0:-1,S=[T,D,0,T+2/3,D,0,T+2/3,D+1,0,T,D,0,T+2/3,D+1,0,T,D+1,0];E.set(S,_*m*P),M.set(f,g*m*P);const y=[P,P,P,P,P,P];v.set(y,p*m*P)}const U=new Ge;U.setAttribute("position",new An(E,_)),U.setAttribute("uv",new An(M,g)),U.setAttribute("faceIndex",new An(v,p)),t.push(U),s>Ks&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function hf(n,t,e){const i=new ys(n,t,e);return i.texture.mapping=Va,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function jo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function aS(n,t,e){const i=new Float32Array(hs),s=new F(0,1,0);return new Ci({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Au(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function ff(){return new Ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Au(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function df(){return new Ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Au(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Au(){return`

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
	`}function lS(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,u=l===fc||l===dc,c=l===ar||l===lr;if(u||c){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new uf(n)),h=u?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return u&&d&&d.height>0||c&&d&&s(d)?(e===null&&(e=new uf(n)),h=u?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const u=6;for(let c=0;c<u;c++)a[c]!==void 0&&l++;return l===u}function r(a){const l=a.target;l.removeEventListener("dispose",r);const u=t.get(l);u!==void 0&&(t.delete(l),u.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function cS(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ys("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function uS(n,t,e,i){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function u(h){const f=[],d=h.index,m=h.attributes.position;let _=0;if(d!==null){const E=d.array;_=d.version;for(let M=0,v=E.length;M<v;M+=3){const U=E[M+0],P=E[M+1],T=E[M+2];f.push(U,P,P,T,T,U)}}else if(m!==void 0){const E=m.array;_=m.version;for(let M=0,v=E.length/3-1;M<v;M+=3){const U=M+0,P=M+1,T=M+2;f.push(U,P,P,T,T,U)}}else return;const g=new(bp(f)?Lp:Pp)(f,1);g.version=_;const p=r.get(h);p&&t.remove(p),r.set(h,g)}function c(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&u(h)}else u(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:c}}function hS(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function u(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),e.update(d,i,m))}function c(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,i,1)}function h(f,d,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)u(f[p]/o,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,_,0,m);let p=0;for(let E=0;E<m;E++)p+=d[E]*_[E];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function fS(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function dS(n,t,e){const i=new WeakMap,s=new be;function r(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let y=function(){D.dispose(),i.delete(a),a.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],E=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let U=a.attributes.position.count*v,P=1;U>t.maxTextureSize&&(P=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);const T=new Float32Array(U*P*4*h),D=new Ap(T,U,P,h);D.type=ri,D.needsUpdate=!0;const S=v*4;for(let L=0;L<h;L++){const N=p[L],B=E[L],$=M[L],Q=U*P*4*L;for(let J=0;J<N.count;J++){const tt=J*S;m===!0&&(s.fromBufferAttribute(N,J),T[Q+tt+0]=s.x,T[Q+tt+1]=s.y,T[Q+tt+2]=s.z,T[Q+tt+3]=0),_===!0&&(s.fromBufferAttribute(B,J),T[Q+tt+4]=s.x,T[Q+tt+5]=s.y,T[Q+tt+6]=s.z,T[Q+tt+7]=0),g===!0&&(s.fromBufferAttribute($,J),T[Q+tt+8]=s.x,T[Q+tt+9]=s.y,T[Q+tt+10]=s.z,T[Q+tt+11]=$.itemSize===4?s.w:1)}}f={count:h,texture:D,size:new St(U,P)},i.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<u.length;g++)m+=u[g];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function pS(n,t,e,i){let s=new WeakMap;function r(l){const u=i.render.frame,c=l.geometry,h=t.get(l,c);if(s.get(h)!==u&&(t.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==u&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function o(){s=new WeakMap}function a(l){const u=l.target;u.removeEventListener("dispose",a),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:o}}const Yp=new fn,pf=new Np(1,1),qp=new Ap,jp=new uv,Kp=new Up,mf=[],gf=[],_f=new Float32Array(16),vf=new Float32Array(9),xf=new Float32Array(4);function xr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=mf[s];if(r===void 0&&(r=new Float32Array(s),mf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function We(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Xe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function $a(n,t){let e=gf[t];e===void 0&&(e=new Int32Array(t),gf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function mS(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function gS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2fv(this.addr,t),Xe(e,t)}}function _S(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;n.uniform3fv(this.addr,t),Xe(e,t)}}function vS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4fv(this.addr,t),Xe(e,t)}}function xS(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;xf.set(i),n.uniformMatrix2fv(this.addr,!1,xf),Xe(e,i)}}function yS(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;vf.set(i),n.uniformMatrix3fv(this.addr,!1,vf),Xe(e,i)}}function MS(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;_f.set(i),n.uniformMatrix4fv(this.addr,!1,_f),Xe(e,i)}}function SS(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function wS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2iv(this.addr,t),Xe(e,t)}}function ES(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3iv(this.addr,t),Xe(e,t)}}function bS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4iv(this.addr,t),Xe(e,t)}}function TS(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function AS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2uiv(this.addr,t),Xe(e,t)}}function CS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3uiv(this.addr,t),Xe(e,t)}}function RS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4uiv(this.addr,t),Xe(e,t)}}function PS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(pf.compareFunction=Ep,r=pf):r=Yp,e.setTexture2D(t||r,s)}function LS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||jp,s)}function DS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Kp,s)}function IS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||qp,s)}function US(n){switch(n){case 5126:return mS;case 35664:return gS;case 35665:return _S;case 35666:return vS;case 35674:return xS;case 35675:return yS;case 35676:return MS;case 5124:case 35670:return SS;case 35667:case 35671:return wS;case 35668:case 35672:return ES;case 35669:case 35673:return bS;case 5125:return TS;case 36294:return AS;case 36295:return CS;case 36296:return RS;case 35678:case 36198:case 36298:case 36306:case 35682:return PS;case 35679:case 36299:case 36307:return LS;case 35680:case 36300:case 36308:case 36293:return DS;case 36289:case 36303:case 36311:case 36292:return IS}}function NS(n,t){n.uniform1fv(this.addr,t)}function OS(n,t){const e=xr(t,this.size,2);n.uniform2fv(this.addr,e)}function FS(n,t){const e=xr(t,this.size,3);n.uniform3fv(this.addr,e)}function BS(n,t){const e=xr(t,this.size,4);n.uniform4fv(this.addr,e)}function zS(n,t){const e=xr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function kS(n,t){const e=xr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function HS(n,t){const e=xr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function VS(n,t){n.uniform1iv(this.addr,t)}function GS(n,t){n.uniform2iv(this.addr,t)}function WS(n,t){n.uniform3iv(this.addr,t)}function XS(n,t){n.uniform4iv(this.addr,t)}function $S(n,t){n.uniform1uiv(this.addr,t)}function YS(n,t){n.uniform2uiv(this.addr,t)}function qS(n,t){n.uniform3uiv(this.addr,t)}function jS(n,t){n.uniform4uiv(this.addr,t)}function KS(n,t,e){const i=this.cache,s=t.length,r=$a(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Yp,r[o])}function ZS(n,t,e){const i=this.cache,s=t.length,r=$a(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||jp,r[o])}function JS(n,t,e){const i=this.cache,s=t.length,r=$a(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Kp,r[o])}function QS(n,t,e){const i=this.cache,s=t.length,r=$a(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||qp,r[o])}function tw(n){switch(n){case 5126:return NS;case 35664:return OS;case 35665:return FS;case 35666:return BS;case 35674:return zS;case 35675:return kS;case 35676:return HS;case 5124:case 35670:return VS;case 35667:case 35671:return GS;case 35668:case 35672:return WS;case 35669:case 35673:return XS;case 5125:return $S;case 36294:return YS;case 36295:return qS;case 36296:return jS;case 35678:case 36198:case 36298:case 36306:case 35682:return KS;case 35679:case 36299:case 36307:return ZS;case 35680:case 36300:case 36308:case 36293:return JS;case 36289:case 36303:case 36311:case 36292:return QS}}class ew{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=US(e.type)}}class nw{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tw(e.type)}}class iw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const kl=/(\w+)(\])?(\[|\.)?/g;function yf(n,t){n.seq.push(t),n.map[t.id]=t}function sw(n,t,e){const i=n.name,s=i.length;for(kl.lastIndex=0;;){const r=kl.exec(i),o=kl.lastIndex;let a=r[1];const l=r[2]==="]",u=r[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===s){yf(e,u===void 0?new ew(a,n,t):new nw(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new iw(a),yf(e,h)),e=h}}}class ra{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);sw(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Mf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const rw=37297;let ow=0;function aw(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Sf=new ne;function lw(n){de._getMatrix(Sf,de.workingColorSpace,n);const t=`mat3( ${Sf.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(n)){case _a:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function wf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+aw(n.getShaderSource(t),o)}else return s}function cw(n,t){const e=lw(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function uw(n,t){let e;switch(t){case S_:e="Linear";break;case w_:e="Reinhard";break;case E_:e="Cineon";break;case lu:e="ACESFilmic";break;case T_:e="AgX";break;case A_:e="Neutral";break;case b_:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ko=new F;function hw(){de.getLuminanceCoefficients(Ko);const n=Ko.x.toFixed(4),t=Ko.y.toFixed(4),e=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function dw(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function pw(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Br(n){return n!==""}function Ef(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const mw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(n){return n.replace(mw,_w)}const gw=new Map;function _w(n,t){let e=se[t];if(e===void 0){const i=gw.get(t);if(i!==void 0)e=se[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Yc(e)}const vw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tf(n){return n.replace(vw,xw)}function xw(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Af(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function yw(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===up?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===hp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===yi&&(t="SHADOWMAP_TYPE_VSM"),t}function Mw(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ar:case lr:t="ENVMAP_TYPE_CUBE";break;case Va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Sw(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case lr:t="ENVMAP_MODE_REFRACTION";break}return t}function ww(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case fp:t="ENVMAP_BLENDING_MULTIPLY";break;case y_:t="ENVMAP_BLENDING_MIX";break;case M_:t="ENVMAP_BLENDING_ADD";break}return t}function Ew(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function bw(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=yw(e),u=Mw(e),c=Sw(e),h=ww(e),f=Ew(e),d=fw(e),m=dw(r),_=s.createProgram();let g,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Br).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Br).join(`
`),p.length>0&&(p+=`
`)):(g=[Af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),p=[Af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xi?"#define TONE_MAPPING":"",e.toneMapping!==Xi?se.tonemapping_pars_fragment:"",e.toneMapping!==Xi?uw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,cw("linearToOutputTexel",e.outputColorSpace),hw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Br).join(`
`)),o=Yc(o),o=Ef(o,e),o=bf(o,e),a=Yc(a),a=Ef(a,e),a=bf(a,e),o=Tf(o),a=Tf(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=E+g+o,v=E+p+a,U=Mf(s,s.VERTEX_SHADER,M),P=Mf(s,s.FRAGMENT_SHADER,v);s.attachShader(_,U),s.attachShader(_,P),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(L){if(n.debug.checkShaderErrors){const N=s.getProgramInfoLog(_).trim(),B=s.getShaderInfoLog(U).trim(),$=s.getShaderInfoLog(P).trim();let Q=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,U,P);else{const tt=wf(s,U,"vertex"),X=wf(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+tt+`
`+X)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(B===""||$==="")&&(J=!1);J&&(L.diagnostics={runnable:Q,programLog:N,vertexShader:{log:B,prefix:g},fragmentShader:{log:$,prefix:p}})}s.deleteShader(U),s.deleteShader(P),D=new ra(s,_),S=pw(s,_)}let D;this.getUniforms=function(){return D===void 0&&T(this),D};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,rw)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ow++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=U,this.fragmentShader=P,this}let Tw=0;class Aw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Cw(t),e.set(t,i)),i}}class Cw{constructor(t){this.id=Tw++,this.code=t,this.usedTimes=0}}function Rw(n,t,e,i,s,r,o){const a=new Cp,l=new Aw,u=new Set,c=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return u.add(S),S===0?"uv":`uv${S}`}function g(S,y,L,N,B){const $=N.fog,Q=B.geometry,J=S.isMeshStandardMaterial?N.environment:null,tt=(S.isMeshStandardMaterial?e:t).get(S.envMap||J),X=tt&&tt.mapping===Va?tt.image.height:null,pt=m[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const _t=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,xt=_t!==void 0?_t.length:0;let It=0;Q.morphAttributes.position!==void 0&&(It=1),Q.morphAttributes.normal!==void 0&&(It=2),Q.morphAttributes.color!==void 0&&(It=3);let te,ct,ht,Tt;if(pt){const Me=ni[pt];te=Me.vertexShader,ct=Me.fragmentShader}else te=S.vertexShader,ct=S.fragmentShader,l.update(S),ht=l.getVertexShaderID(S),Tt=l.getFragmentShaderID(S);const at=n.getRenderTarget(),ft=n.state.buffers.depth.getReversed(),gt=B.isInstancedMesh===!0,Et=B.isBatchedMesh===!0,R=!!S.map,C=!!S.matcap,O=!!tt,w=!!S.aoMap,j=!!S.lightMap,k=!!S.bumpMap,et=!!S.normalMap,K=!!S.displacementMap,ot=!!S.emissiveMap,V=!!S.metalnessMap,b=!!S.roughnessMap,x=S.anisotropy>0,z=S.clearcoat>0,G=S.dispersion>0,nt=S.iridescence>0,it=S.sheen>0,yt=S.transmission>0,vt=x&&!!S.anisotropyMap,bt=z&&!!S.clearcoatMap,Yt=z&&!!S.clearcoatNormalMap,mt=z&&!!S.clearcoatRoughnessMap,Pt=nt&&!!S.iridescenceMap,Ht=nt&&!!S.iridescenceThicknessMap,zt=it&&!!S.sheenColorMap,Ct=it&&!!S.sheenRoughnessMap,oe=!!S.specularMap,Zt=!!S.specularColorMap,Ae=!!S.specularIntensityMap,H=yt&&!!S.transmissionMap,Lt=yt&&!!S.thicknessMap,lt=!!S.gradientMap,dt=!!S.alphaMap,Nt=S.alphaTest>0,Ut=!!S.alphaHash,ee=!!S.extensions;let De=Xi;S.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(De=n.toneMapping);const Qe={shaderID:pt,shaderType:S.type,shaderName:S.name,vertexShader:te,fragmentShader:ct,defines:S.defines,customVertexShaderID:ht,customFragmentShaderID:Tt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Et,batchingColor:Et&&B._colorsTexture!==null,instancing:gt,instancingColor:gt&&B.instanceColor!==null,instancingMorph:gt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:at===null?n.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:hr,alphaToCoverage:!!S.alphaToCoverage,map:R,matcap:C,envMap:O,envMapMode:O&&tt.mapping,envMapCubeUVHeight:X,aoMap:w,lightMap:j,bumpMap:k,normalMap:et,displacementMap:f&&K,emissiveMap:ot,normalMapObjectSpace:et&&S.normalMapType===L_,normalMapTangentSpace:et&&S.normalMapType===wp,metalnessMap:V,roughnessMap:b,anisotropy:x,anisotropyMap:vt,clearcoat:z,clearcoatMap:bt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:mt,dispersion:G,iridescence:nt,iridescenceMap:Pt,iridescenceThicknessMap:Ht,sheen:it,sheenColorMap:zt,sheenRoughnessMap:Ct,specularMap:oe,specularColorMap:Zt,specularIntensityMap:Ae,transmission:yt,transmissionMap:H,thicknessMap:Lt,gradientMap:lt,opaque:S.transparent===!1&&S.blending===tr&&S.alphaToCoverage===!1,alphaMap:dt,alphaTest:Nt,alphaHash:Ut,combine:S.combine,mapUv:R&&_(S.map.channel),aoMapUv:w&&_(S.aoMap.channel),lightMapUv:j&&_(S.lightMap.channel),bumpMapUv:k&&_(S.bumpMap.channel),normalMapUv:et&&_(S.normalMap.channel),displacementMapUv:K&&_(S.displacementMap.channel),emissiveMapUv:ot&&_(S.emissiveMap.channel),metalnessMapUv:V&&_(S.metalnessMap.channel),roughnessMapUv:b&&_(S.roughnessMap.channel),anisotropyMapUv:vt&&_(S.anisotropyMap.channel),clearcoatMapUv:bt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&_(S.sheenRoughnessMap.channel),specularMapUv:oe&&_(S.specularMap.channel),specularColorMapUv:Zt&&_(S.specularColorMap.channel),specularIntensityMapUv:Ae&&_(S.specularIntensityMap.channel),transmissionMapUv:H&&_(S.transmissionMap.channel),thicknessMapUv:Lt&&_(S.thicknessMap.channel),alphaMapUv:dt&&_(S.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(et||x),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Q.attributes.uv&&(R||dt),fog:!!$,useFog:S.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ft,skinning:B.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:It,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:De,decodeVideoTexture:R&&S.map.isVideoTexture===!0&&de.getTransfer(S.map.colorSpace)===we,decodeVideoTextureEmissive:ot&&S.emissiveMap.isVideoTexture===!0&&de.getTransfer(S.emissiveMap.colorSpace)===we,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Un,flipSided:S.side===hn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ee&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&S.extensions.multiDraw===!0||Et)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Qe.vertexUv1s=u.has(1),Qe.vertexUv2s=u.has(2),Qe.vertexUv3s=u.has(3),u.clear(),Qe}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)y.push(L),y.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(E(y,S),M(y,S),y.push(n.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function E(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const y=m[S.type];let L;if(y){const N=ni[y];L=Sv.clone(N.uniforms)}else L=S.uniforms;return L}function U(S,y){let L;for(let N=0,B=c.length;N<B;N++){const $=c[N];if($.cacheKey===y){L=$,++L.usedTimes;break}}return L===void 0&&(L=new bw(n,y,S,r),c.push(L)),L}function P(S){if(--S.usedTimes===0){const y=c.indexOf(S);c[y]=c[c.length-1],c.pop(),S.destroy()}}function T(S){l.remove(S)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:U,releaseProgram:P,releaseShaderCache:T,programs:c,dispose:D}}function Pw(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Lw(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Cf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Rf(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,f,d,m,_,g){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:_,group:g},n[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=_,p.group=g),t++,p}function a(h,f,d,m,_,g){const p=o(h,f,d,m,_,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(h,f,d,m,_,g){const p=o(h,f,d,m,_,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function u(h,f){e.length>1&&e.sort(h||Lw),i.length>1&&i.sort(f||Cf),s.length>1&&s.sort(f||Cf)}function c(){for(let h=t,f=n.length;h<f;h++){const d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:c,sort:u}}function Dw(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Rf,n.set(i,[o])):s>=r.length?(o=new Rf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Iw(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Ft};break;case"SpotLight":e={position:new F,direction:new F,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function Uw(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Nw=0;function Ow(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Fw(n){const t=new Iw,e=Uw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new F);const s=new F,r=new ve,o=new ve;function a(u){let c=0,h=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,E=0,M=0,v=0,U=0,P=0,T=0;u.sort(Ow);for(let S=0,y=u.length;S<y;S++){const L=u[S],N=L.color,B=L.intensity,$=L.distance,Q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)c+=N.r*B,h+=N.g*B,f+=N.b*B;else if(L.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(L.sh.coefficients[J],B);T++}else if(L.isDirectionalLight){const J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const tt=L.shadow,X=e.get(L);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,i.directionalShadow[d]=X,i.directionalShadowMap[d]=Q,i.directionalShadowMatrix[d]=L.shadow.matrix,E++}i.directional[d]=J,d++}else if(L.isSpotLight){const J=t.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(N).multiplyScalar(B),J.distance=$,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,i.spot[_]=J;const tt=L.shadow;if(L.map&&(i.spotLightMap[U]=L.map,U++,tt.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[_]=tt.matrix,L.castShadow){const X=e.get(L);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,i.spotShadow[_]=X,i.spotShadowMap[_]=Q,v++}_++}else if(L.isRectAreaLight){const J=t.get(L);J.color.copy(N).multiplyScalar(B),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=J,g++}else if(L.isPointLight){const J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){const tt=L.shadow,X=e.get(L);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,X.shadowCameraNear=tt.camera.near,X.shadowCameraFar=tt.camera.far,i.pointShadow[m]=X,i.pointShadowMap[m]=Q,i.pointShadowMatrix[m]=L.shadow.matrix,M++}i.point[m]=J,m++}else if(L.isHemisphereLight){const J=t.get(L);J.skyColor.copy(L.color).multiplyScalar(B),J.groundColor.copy(L.groundColor).multiplyScalar(B),i.hemi[p]=J,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=f;const D=i.hash;(D.directionalLength!==d||D.pointLength!==m||D.spotLength!==_||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==E||D.numPointShadows!==M||D.numSpotShadows!==v||D.numSpotMaps!==U||D.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+U-P,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=T,D.directionalLength=d,D.pointLength=m,D.spotLength=_,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=E,D.numPointShadows=M,D.numSpotShadows=v,D.numSpotMaps=U,D.numLightProbes=T,i.version=Nw++)}function l(u,c){let h=0,f=0,d=0,m=0,_=0;const g=c.matrixWorldInverse;for(let p=0,E=u.length;p<E;p++){const M=u[p];if(M.isDirectionalLight){const v=i.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(M.isSpotLight){const v=i.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(M.isRectAreaLight){const v=i.rectArea[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function Pf(n){const t=new Fw(n),e=[],i=[];function s(c){u.camera=c,e.length=0,i.length=0}function r(c){e.push(c)}function o(c){i.push(c)}function a(){t.setup(e)}function l(c){t.setupView(e,c)}const u={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Bw(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Pf(n),t.set(s,[a])):r>=o.length?(a=new Pf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const zw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kw=`uniform sampler2D shadow_pass;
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
}`;function Hw(n,t,e){let i=new xu;const s=new St,r=new St,o=new be,a=new ux({depthPacking:P_}),l=new hx,u={},c=e.maxTextureSize,h={[qi]:hn,[hn]:qi,[Un]:Un},f=new Ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:zw,fragmentShader:kw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Ge;m.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ut(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=up;let p=this.type;this.render=function(P,T,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||P.length===0)return;const S=n.getRenderTarget(),y=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Wi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const B=p!==yi&&this.type===yi,$=p===yi&&this.type!==yi;for(let Q=0,J=P.length;Q<J;Q++){const tt=P[Q],X=tt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const pt=X.getFrameExtents();if(s.multiply(pt),r.copy(X.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/pt.x),s.x=r.x*pt.x,X.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/pt.y),s.y=r.y*pt.y,X.mapSize.y=r.y)),X.map===null||B===!0||$===!0){const xt=this.type!==yi?{minFilter:Tn,magFilter:Tn}:{};X.map!==null&&X.map.dispose(),X.map=new ys(s.x,s.y,xt),X.map.texture.name=tt.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();const _t=X.getViewportCount();for(let xt=0;xt<_t;xt++){const It=X.getViewport(xt);o.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),N.viewport(o),X.updateMatrices(tt,xt),i=X.getFrustum(),v(T,D,X.camera,tt,this.type)}X.isPointLightShadow!==!0&&this.type===yi&&E(X,D),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(S,y,L)};function E(P,T){const D=t.update(_);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new ys(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(T,null,D,f,_,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(T,null,D,d,_,null)}function M(P,T,D,S){let y=null;const L=D.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(L!==void 0)y=L;else if(y=D.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const N=y.uuid,B=T.uuid;let $=u[N];$===void 0&&($={},u[N]=$);let Q=$[B];Q===void 0&&(Q=y.clone(),$[B]=Q,T.addEventListener("dispose",U)),y=Q}if(y.visible=T.visible,y.wireframe=T.wireframe,S===yi?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:h[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const N=n.properties.get(y);N.light=D}return y}function v(P,T,D,S,y){if(P.visible===!1)return;if(P.layers.test(T.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&y===yi)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,P.matrixWorld);const B=t.update(P),$=P.material;if(Array.isArray($)){const Q=B.groups;for(let J=0,tt=Q.length;J<tt;J++){const X=Q[J],pt=$[X.materialIndex];if(pt&&pt.visible){const _t=M(P,pt,S,y);P.onBeforeShadow(n,P,T,D,B,_t,X),n.renderBufferDirect(D,null,B,_t,P,X),P.onAfterShadow(n,P,T,D,B,_t,X)}}}else if($.visible){const Q=M(P,$,S,y);P.onBeforeShadow(n,P,T,D,B,Q,null),n.renderBufferDirect(D,null,B,Q,P,null),P.onAfterShadow(n,P,T,D,B,Q,null)}}const N=P.children;for(let B=0,$=N.length;B<$;B++)v(N[B],T,D,S,y)}function U(P){P.target.removeEventListener("dispose",U);for(const D in u){const S=u[D],y=P.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const Vw={[rc]:oc,[ac]:uc,[lc]:hc,[or]:cc,[oc]:rc,[uc]:ac,[hc]:lc,[cc]:or};function Gw(n,t){function e(){let H=!1;const Lt=new be;let lt=null;const dt=new be(0,0,0,0);return{setMask:function(Nt){lt!==Nt&&!H&&(n.colorMask(Nt,Nt,Nt,Nt),lt=Nt)},setLocked:function(Nt){H=Nt},setClear:function(Nt,Ut,ee,De,Qe){Qe===!0&&(Nt*=De,Ut*=De,ee*=De),Lt.set(Nt,Ut,ee,De),dt.equals(Lt)===!1&&(n.clearColor(Nt,Ut,ee,De),dt.copy(Lt))},reset:function(){H=!1,lt=null,dt.set(-1,0,0,0)}}}function i(){let H=!1,Lt=!1,lt=null,dt=null,Nt=null;return{setReversed:function(Ut){if(Lt!==Ut){const ee=t.get("EXT_clip_control");Lt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);const De=Nt;Nt=null,this.setClear(De)}Lt=Ut},getReversed:function(){return Lt},setTest:function(Ut){Ut?at(n.DEPTH_TEST):ft(n.DEPTH_TEST)},setMask:function(Ut){lt!==Ut&&!H&&(n.depthMask(Ut),lt=Ut)},setFunc:function(Ut){if(Lt&&(Ut=Vw[Ut]),dt!==Ut){switch(Ut){case rc:n.depthFunc(n.NEVER);break;case oc:n.depthFunc(n.ALWAYS);break;case ac:n.depthFunc(n.LESS);break;case or:n.depthFunc(n.LEQUAL);break;case lc:n.depthFunc(n.EQUAL);break;case cc:n.depthFunc(n.GEQUAL);break;case uc:n.depthFunc(n.GREATER);break;case hc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}dt=Ut}},setLocked:function(Ut){H=Ut},setClear:function(Ut){Nt!==Ut&&(Lt&&(Ut=1-Ut),n.clearDepth(Ut),Nt=Ut)},reset:function(){H=!1,lt=null,dt=null,Nt=null,Lt=!1}}}function s(){let H=!1,Lt=null,lt=null,dt=null,Nt=null,Ut=null,ee=null,De=null,Qe=null;return{setTest:function(Me){H||(Me?at(n.STENCIL_TEST):ft(n.STENCIL_TEST))},setMask:function(Me){Lt!==Me&&!H&&(n.stencilMask(Me),Lt=Me)},setFunc:function(Me,Fn,fi){(lt!==Me||dt!==Fn||Nt!==fi)&&(n.stencilFunc(Me,Fn,fi),lt=Me,dt=Fn,Nt=fi)},setOp:function(Me,Fn,fi){(Ut!==Me||ee!==Fn||De!==fi)&&(n.stencilOp(Me,Fn,fi),Ut=Me,ee=Fn,De=fi)},setLocked:function(Me){H=Me},setClear:function(Me){Qe!==Me&&(n.clearStencil(Me),Qe=Me)},reset:function(){H=!1,Lt=null,lt=null,dt=null,Nt=null,Ut=null,ee=null,De=null,Qe=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,u=new WeakMap;let c={},h={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,E=null,M=null,v=null,U=null,P=null,T=new Ft(0,0,0),D=0,S=!1,y=null,L=null,N=null,B=null,$=null;const Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let J=!1,tt=0;const X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(X)[1]),J=tt>=1):X.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),J=tt>=2);let pt=null,_t={};const xt=n.getParameter(n.SCISSOR_BOX),It=n.getParameter(n.VIEWPORT),te=new be().fromArray(xt),ct=new be().fromArray(It);function ht(H,Lt,lt,dt){const Nt=new Uint8Array(4),Ut=n.createTexture();n.bindTexture(H,Ut),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ee=0;ee<lt;ee++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(Lt,0,n.RGBA,1,1,dt,0,n.RGBA,n.UNSIGNED_BYTE,Nt):n.texImage2D(Lt+ee,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Nt);return Ut}const Tt={};Tt[n.TEXTURE_2D]=ht(n.TEXTURE_2D,n.TEXTURE_2D,1),Tt[n.TEXTURE_CUBE_MAP]=ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[n.TEXTURE_2D_ARRAY]=ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Tt[n.TEXTURE_3D]=ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(n.DEPTH_TEST),o.setFunc(or),k(!1),et(vh),at(n.CULL_FACE),w(Wi);function at(H){c[H]!==!0&&(n.enable(H),c[H]=!0)}function ft(H){c[H]!==!1&&(n.disable(H),c[H]=!1)}function gt(H,Lt){return h[H]!==Lt?(n.bindFramebuffer(H,Lt),h[H]=Lt,H===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Lt),H===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Lt),!0):!1}function Et(H,Lt){let lt=d,dt=!1;if(H){lt=f.get(Lt),lt===void 0&&(lt=[],f.set(Lt,lt));const Nt=H.textures;if(lt.length!==Nt.length||lt[0]!==n.COLOR_ATTACHMENT0){for(let Ut=0,ee=Nt.length;Ut<ee;Ut++)lt[Ut]=n.COLOR_ATTACHMENT0+Ut;lt.length=Nt.length,dt=!0}}else lt[0]!==n.BACK&&(lt[0]=n.BACK,dt=!0);dt&&n.drawBuffers(lt)}function R(H){return m!==H?(n.useProgram(H),m=H,!0):!1}const C={[us]:n.FUNC_ADD,[i_]:n.FUNC_SUBTRACT,[s_]:n.FUNC_REVERSE_SUBTRACT};C[r_]=n.MIN,C[o_]=n.MAX;const O={[a_]:n.ZERO,[l_]:n.ONE,[c_]:n.SRC_COLOR,[ic]:n.SRC_ALPHA,[m_]:n.SRC_ALPHA_SATURATE,[d_]:n.DST_COLOR,[h_]:n.DST_ALPHA,[u_]:n.ONE_MINUS_SRC_COLOR,[sc]:n.ONE_MINUS_SRC_ALPHA,[p_]:n.ONE_MINUS_DST_COLOR,[f_]:n.ONE_MINUS_DST_ALPHA,[g_]:n.CONSTANT_COLOR,[__]:n.ONE_MINUS_CONSTANT_COLOR,[v_]:n.CONSTANT_ALPHA,[x_]:n.ONE_MINUS_CONSTANT_ALPHA};function w(H,Lt,lt,dt,Nt,Ut,ee,De,Qe,Me){if(H===Wi){_===!0&&(ft(n.BLEND),_=!1);return}if(_===!1&&(at(n.BLEND),_=!0),H!==n_){if(H!==g||Me!==S){if((p!==us||v!==us)&&(n.blendEquation(n.FUNC_ADD),p=us,v=us),Me)switch(H){case tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xh:n.blendFunc(n.ONE,n.ONE);break;case yh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case yh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}E=null,M=null,U=null,P=null,T.set(0,0,0),D=0,g=H,S=Me}return}Nt=Nt||Lt,Ut=Ut||lt,ee=ee||dt,(Lt!==p||Nt!==v)&&(n.blendEquationSeparate(C[Lt],C[Nt]),p=Lt,v=Nt),(lt!==E||dt!==M||Ut!==U||ee!==P)&&(n.blendFuncSeparate(O[lt],O[dt],O[Ut],O[ee]),E=lt,M=dt,U=Ut,P=ee),(De.equals(T)===!1||Qe!==D)&&(n.blendColor(De.r,De.g,De.b,Qe),T.copy(De),D=Qe),g=H,S=!1}function j(H,Lt){H.side===Un?ft(n.CULL_FACE):at(n.CULL_FACE);let lt=H.side===hn;Lt&&(lt=!lt),k(lt),H.blending===tr&&H.transparent===!1?w(Wi):w(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const dt=H.stencilWrite;a.setTest(dt),dt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ot(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?at(n.SAMPLE_ALPHA_TO_COVERAGE):ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function k(H){y!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),y=H)}function et(H){H!==t_?(at(n.CULL_FACE),H!==L&&(H===vh?n.cullFace(n.BACK):H===e_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ft(n.CULL_FACE),L=H}function K(H){H!==N&&(J&&n.lineWidth(H),N=H)}function ot(H,Lt,lt){H?(at(n.POLYGON_OFFSET_FILL),(B!==Lt||$!==lt)&&(n.polygonOffset(Lt,lt),B=Lt,$=lt)):ft(n.POLYGON_OFFSET_FILL)}function V(H){H?at(n.SCISSOR_TEST):ft(n.SCISSOR_TEST)}function b(H){H===void 0&&(H=n.TEXTURE0+Q-1),pt!==H&&(n.activeTexture(H),pt=H)}function x(H,Lt,lt){lt===void 0&&(pt===null?lt=n.TEXTURE0+Q-1:lt=pt);let dt=_t[lt];dt===void 0&&(dt={type:void 0,texture:void 0},_t[lt]=dt),(dt.type!==H||dt.texture!==Lt)&&(pt!==lt&&(n.activeTexture(lt),pt=lt),n.bindTexture(H,Lt||Tt[H]),dt.type=H,dt.texture=Lt)}function z(){const H=_t[pt];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function G(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function nt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function it(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function yt(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function vt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function bt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Yt(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pt(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ht(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function zt(H){te.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),te.copy(H))}function Ct(H){ct.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),ct.copy(H))}function oe(H,Lt){let lt=u.get(Lt);lt===void 0&&(lt=new WeakMap,u.set(Lt,lt));let dt=lt.get(H);dt===void 0&&(dt=n.getUniformBlockIndex(Lt,H.name),lt.set(H,dt))}function Zt(H,Lt){const dt=u.get(Lt).get(H);l.get(Lt)!==dt&&(n.uniformBlockBinding(Lt,dt,H.__bindingPointIndex),l.set(Lt,dt))}function Ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},pt=null,_t={},h={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,E=null,M=null,v=null,U=null,P=null,T=new Ft(0,0,0),D=0,S=!1,y=null,L=null,N=null,B=null,$=null,te.set(0,0,n.canvas.width,n.canvas.height),ct.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:ft,bindFramebuffer:gt,drawBuffers:Et,useProgram:R,setBlending:w,setMaterial:j,setFlipSided:k,setCullFace:et,setLineWidth:K,setPolygonOffset:ot,setScissorTest:V,activeTexture:b,bindTexture:x,unbindTexture:z,compressedTexImage2D:G,compressedTexImage3D:nt,texImage2D:Pt,texImage3D:Ht,updateUBOMapping:oe,uniformBlockBinding:Zt,texStorage2D:Yt,texStorage3D:mt,texSubImage2D:it,texSubImage3D:yt,compressedTexSubImage2D:vt,compressedTexSubImage3D:bt,scissor:zt,viewport:Ct,reset:Ae}}function Ww(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new St,c=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,x){return d?new OffscreenCanvas(b,x):xa("canvas")}function _(b,x,z){let G=1;const nt=V(b);if((nt.width>z||nt.height>z)&&(G=z/Math.max(nt.width,nt.height)),G<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const it=Math.floor(G*nt.width),yt=Math.floor(G*nt.height);h===void 0&&(h=m(it,yt));const vt=x?m(it,yt):h;return vt.width=it,vt.height=yt,vt.getContext("2d").drawImage(b,0,0,it,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+it+"x"+yt+")."),vt}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),b;return b}function g(b){return b.generateMipmaps}function p(b){n.generateMipmap(b)}function E(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(b,x,z,G,nt=!1){if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let it=x;if(x===n.RED&&(z===n.FLOAT&&(it=n.R32F),z===n.HALF_FLOAT&&(it=n.R16F),z===n.UNSIGNED_BYTE&&(it=n.R8)),x===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(it=n.R8UI),z===n.UNSIGNED_SHORT&&(it=n.R16UI),z===n.UNSIGNED_INT&&(it=n.R32UI),z===n.BYTE&&(it=n.R8I),z===n.SHORT&&(it=n.R16I),z===n.INT&&(it=n.R32I)),x===n.RG&&(z===n.FLOAT&&(it=n.RG32F),z===n.HALF_FLOAT&&(it=n.RG16F),z===n.UNSIGNED_BYTE&&(it=n.RG8)),x===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(it=n.RG8UI),z===n.UNSIGNED_SHORT&&(it=n.RG16UI),z===n.UNSIGNED_INT&&(it=n.RG32UI),z===n.BYTE&&(it=n.RG8I),z===n.SHORT&&(it=n.RG16I),z===n.INT&&(it=n.RG32I)),x===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(it=n.RGB8UI),z===n.UNSIGNED_SHORT&&(it=n.RGB16UI),z===n.UNSIGNED_INT&&(it=n.RGB32UI),z===n.BYTE&&(it=n.RGB8I),z===n.SHORT&&(it=n.RGB16I),z===n.INT&&(it=n.RGB32I)),x===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),z===n.UNSIGNED_INT&&(it=n.RGBA32UI),z===n.BYTE&&(it=n.RGBA8I),z===n.SHORT&&(it=n.RGBA16I),z===n.INT&&(it=n.RGBA32I)),x===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),x===n.RGBA){const yt=nt?_a:de.getTransfer(G);z===n.FLOAT&&(it=n.RGBA32F),z===n.HALF_FLOAT&&(it=n.RGBA16F),z===n.UNSIGNED_BYTE&&(it=yt===we?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function v(b,x){let z;return b?x===null||x===xs||x===cr?z=n.DEPTH24_STENCIL8:x===ri?z=n.DEPTH32F_STENCIL8:x===ao&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===xs||x===cr?z=n.DEPTH_COMPONENT24:x===ri?z=n.DEPTH_COMPONENT32F:x===ao&&(z=n.DEPTH_COMPONENT16),z}function U(b,x){return g(b)===!0||b.isFramebufferTexture&&b.minFilter!==Tn&&b.minFilter!==si?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function P(b){const x=b.target;x.removeEventListener("dispose",P),D(x),x.isVideoTexture&&c.delete(x)}function T(b){const x=b.target;x.removeEventListener("dispose",T),y(x)}function D(b){const x=i.get(b);if(x.__webglInit===void 0)return;const z=b.source,G=f.get(z);if(G){const nt=G[x.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&S(b),Object.keys(G).length===0&&f.delete(z)}i.remove(b)}function S(b){const x=i.get(b);n.deleteTexture(x.__webglTexture);const z=b.source,G=f.get(z);delete G[x.__cacheKey],o.memory.textures--}function y(b){const x=i.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),i.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(x.__webglFramebuffer[G]))for(let nt=0;nt<x.__webglFramebuffer[G].length;nt++)n.deleteFramebuffer(x.__webglFramebuffer[G][nt]);else n.deleteFramebuffer(x.__webglFramebuffer[G]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[G])}else{if(Array.isArray(x.__webglFramebuffer))for(let G=0;G<x.__webglFramebuffer.length;G++)n.deleteFramebuffer(x.__webglFramebuffer[G]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let G=0;G<x.__webglColorRenderbuffer.length;G++)x.__webglColorRenderbuffer[G]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[G]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const z=b.textures;for(let G=0,nt=z.length;G<nt;G++){const it=i.get(z[G]);it.__webglTexture&&(n.deleteTexture(it.__webglTexture),o.memory.textures--),i.remove(z[G])}i.remove(b)}let L=0;function N(){L=0}function B(){const b=L;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),L+=1,b}function $(b){const x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function Q(b,x){const z=i.get(b);if(b.isVideoTexture&&K(b),b.isRenderTargetTexture===!1&&b.version>0&&z.__version!==b.version){const G=b.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ct(z,b,x);return}}e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+x)}function J(b,x){const z=i.get(b);if(b.version>0&&z.__version!==b.version){ct(z,b,x);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+x)}function tt(b,x){const z=i.get(b);if(b.version>0&&z.__version!==b.version){ct(z,b,x);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+x)}function X(b,x){const z=i.get(b);if(b.version>0&&z.__version!==b.version){ht(z,b,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+x)}const pt={[pc]:n.REPEAT,[ps]:n.CLAMP_TO_EDGE,[mc]:n.MIRRORED_REPEAT},_t={[Tn]:n.NEAREST,[C_]:n.NEAREST_MIPMAP_NEAREST,[Eo]:n.NEAREST_MIPMAP_LINEAR,[si]:n.LINEAR,[cl]:n.LINEAR_MIPMAP_NEAREST,[ms]:n.LINEAR_MIPMAP_LINEAR},xt={[D_]:n.NEVER,[B_]:n.ALWAYS,[I_]:n.LESS,[Ep]:n.LEQUAL,[U_]:n.EQUAL,[F_]:n.GEQUAL,[N_]:n.GREATER,[O_]:n.NOTEQUAL};function It(b,x){if(x.type===ri&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===si||x.magFilter===cl||x.magFilter===Eo||x.magFilter===ms||x.minFilter===si||x.minFilter===cl||x.minFilter===Eo||x.minFilter===ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,pt[x.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,pt[x.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,pt[x.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,_t[x.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,_t[x.minFilter]),x.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,xt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Tn||x.minFilter!==Eo&&x.minFilter!==ms||x.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(b,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function te(b,x){let z=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",P));const G=x.source;let nt=f.get(G);nt===void 0&&(nt={},f.set(G,nt));const it=$(x);if(it!==b.__cacheKey){nt[it]===void 0&&(nt[it]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),nt[it].usedTimes++;const yt=nt[b.__cacheKey];yt!==void 0&&(nt[b.__cacheKey].usedTimes--,yt.usedTimes===0&&S(x)),b.__cacheKey=it,b.__webglTexture=nt[it].texture}return z}function ct(b,x,z){let G=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(G=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(G=n.TEXTURE_3D);const nt=te(b,x),it=x.source;e.bindTexture(G,b.__webglTexture,n.TEXTURE0+z);const yt=i.get(it);if(it.version!==yt.__version||nt===!0){e.activeTexture(n.TEXTURE0+z);const vt=de.getPrimaries(de.workingColorSpace),bt=x.colorSpace===Vi?null:de.getPrimaries(x.colorSpace),Yt=x.colorSpace===Vi||vt===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let mt=_(x.image,!1,s.maxTextureSize);mt=ot(x,mt);const Pt=r.convert(x.format,x.colorSpace),Ht=r.convert(x.type);let zt=M(x.internalFormat,Pt,Ht,x.colorSpace,x.isVideoTexture);It(G,x);let Ct;const oe=x.mipmaps,Zt=x.isVideoTexture!==!0,Ae=yt.__version===void 0||nt===!0,H=it.dataReady,Lt=U(x,mt);if(x.isDepthTexture)zt=v(x.format===ur,x.type),Ae&&(Zt?e.texStorage2D(n.TEXTURE_2D,1,zt,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,zt,mt.width,mt.height,0,Pt,Ht,null));else if(x.isDataTexture)if(oe.length>0){Zt&&Ae&&e.texStorage2D(n.TEXTURE_2D,Lt,zt,oe[0].width,oe[0].height);for(let lt=0,dt=oe.length;lt<dt;lt++)Ct=oe[lt],Zt?H&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,Ct.width,Ct.height,Pt,Ht,Ct.data):e.texImage2D(n.TEXTURE_2D,lt,zt,Ct.width,Ct.height,0,Pt,Ht,Ct.data);x.generateMipmaps=!1}else Zt?(Ae&&e.texStorage2D(n.TEXTURE_2D,Lt,zt,mt.width,mt.height),H&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt.width,mt.height,Pt,Ht,mt.data)):e.texImage2D(n.TEXTURE_2D,0,zt,mt.width,mt.height,0,Pt,Ht,mt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Zt&&Ae&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,zt,oe[0].width,oe[0].height,mt.depth);for(let lt=0,dt=oe.length;lt<dt;lt++)if(Ct=oe[lt],x.format!==Xn)if(Pt!==null)if(Zt){if(H)if(x.layerUpdates.size>0){const Nt=of(Ct.width,Ct.height,x.format,x.type);for(const Ut of x.layerUpdates){const ee=Ct.data.subarray(Ut*Nt/Ct.data.BYTES_PER_ELEMENT,(Ut+1)*Nt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,Ut,Ct.width,Ct.height,1,Pt,ee)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,Ct.width,Ct.height,mt.depth,Pt,Ct.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,lt,zt,Ct.width,Ct.height,mt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?H&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,Ct.width,Ct.height,mt.depth,Pt,Ht,Ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,lt,zt,Ct.width,Ct.height,mt.depth,0,Pt,Ht,Ct.data)}else{Zt&&Ae&&e.texStorage2D(n.TEXTURE_2D,Lt,zt,oe[0].width,oe[0].height);for(let lt=0,dt=oe.length;lt<dt;lt++)Ct=oe[lt],x.format!==Xn?Pt!==null?Zt?H&&e.compressedTexSubImage2D(n.TEXTURE_2D,lt,0,0,Ct.width,Ct.height,Pt,Ct.data):e.compressedTexImage2D(n.TEXTURE_2D,lt,zt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?H&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,Ct.width,Ct.height,Pt,Ht,Ct.data):e.texImage2D(n.TEXTURE_2D,lt,zt,Ct.width,Ct.height,0,Pt,Ht,Ct.data)}else if(x.isDataArrayTexture)if(Zt){if(Ae&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,zt,mt.width,mt.height,mt.depth),H)if(x.layerUpdates.size>0){const lt=of(mt.width,mt.height,x.format,x.type);for(const dt of x.layerUpdates){const Nt=mt.data.subarray(dt*lt/mt.data.BYTES_PER_ELEMENT,(dt+1)*lt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,dt,mt.width,mt.height,1,Pt,Ht,Nt)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Pt,Ht,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,zt,mt.width,mt.height,mt.depth,0,Pt,Ht,mt.data);else if(x.isData3DTexture)Zt?(Ae&&e.texStorage3D(n.TEXTURE_3D,Lt,zt,mt.width,mt.height,mt.depth),H&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Pt,Ht,mt.data)):e.texImage3D(n.TEXTURE_3D,0,zt,mt.width,mt.height,mt.depth,0,Pt,Ht,mt.data);else if(x.isFramebufferTexture){if(Ae)if(Zt)e.texStorage2D(n.TEXTURE_2D,Lt,zt,mt.width,mt.height);else{let lt=mt.width,dt=mt.height;for(let Nt=0;Nt<Lt;Nt++)e.texImage2D(n.TEXTURE_2D,Nt,zt,lt,dt,0,Pt,Ht,null),lt>>=1,dt>>=1}}else if(oe.length>0){if(Zt&&Ae){const lt=V(oe[0]);e.texStorage2D(n.TEXTURE_2D,Lt,zt,lt.width,lt.height)}for(let lt=0,dt=oe.length;lt<dt;lt++)Ct=oe[lt],Zt?H&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,Pt,Ht,Ct):e.texImage2D(n.TEXTURE_2D,lt,zt,Pt,Ht,Ct);x.generateMipmaps=!1}else if(Zt){if(Ae){const lt=V(mt);e.texStorage2D(n.TEXTURE_2D,Lt,zt,lt.width,lt.height)}H&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Pt,Ht,mt)}else e.texImage2D(n.TEXTURE_2D,0,zt,Pt,Ht,mt);g(x)&&p(G),yt.__version=it.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function ht(b,x,z){if(x.image.length!==6)return;const G=te(b,x),nt=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+z);const it=i.get(nt);if(nt.version!==it.__version||G===!0){e.activeTexture(n.TEXTURE0+z);const yt=de.getPrimaries(de.workingColorSpace),vt=x.colorSpace===Vi?null:de.getPrimaries(x.colorSpace),bt=x.colorSpace===Vi||yt===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const Yt=x.isCompressedTexture||x.image[0].isCompressedTexture,mt=x.image[0]&&x.image[0].isDataTexture,Pt=[];for(let dt=0;dt<6;dt++)!Yt&&!mt?Pt[dt]=_(x.image[dt],!0,s.maxCubemapSize):Pt[dt]=mt?x.image[dt].image:x.image[dt],Pt[dt]=ot(x,Pt[dt]);const Ht=Pt[0],zt=r.convert(x.format,x.colorSpace),Ct=r.convert(x.type),oe=M(x.internalFormat,zt,Ct,x.colorSpace),Zt=x.isVideoTexture!==!0,Ae=it.__version===void 0||G===!0,H=nt.dataReady;let Lt=U(x,Ht);It(n.TEXTURE_CUBE_MAP,x);let lt;if(Yt){Zt&&Ae&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,oe,Ht.width,Ht.height);for(let dt=0;dt<6;dt++){lt=Pt[dt].mipmaps;for(let Nt=0;Nt<lt.length;Nt++){const Ut=lt[Nt];x.format!==Xn?zt!==null?Zt?H&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt,0,0,Ut.width,Ut.height,zt,Ut.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt,oe,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt,0,0,Ut.width,Ut.height,zt,Ct,Ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt,oe,Ut.width,Ut.height,0,zt,Ct,Ut.data)}}}else{if(lt=x.mipmaps,Zt&&Ae){lt.length>0&&Lt++;const dt=V(Pt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,oe,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(mt){Zt?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Pt[dt].width,Pt[dt].height,zt,Ct,Pt[dt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,oe,Pt[dt].width,Pt[dt].height,0,zt,Ct,Pt[dt].data);for(let Nt=0;Nt<lt.length;Nt++){const ee=lt[Nt].image[dt].image;Zt?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt+1,0,0,ee.width,ee.height,zt,Ct,ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt+1,oe,ee.width,ee.height,0,zt,Ct,ee.data)}}else{Zt?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,zt,Ct,Pt[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,oe,zt,Ct,Pt[dt]);for(let Nt=0;Nt<lt.length;Nt++){const Ut=lt[Nt];Zt?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt+1,0,0,zt,Ct,Ut.image[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt+1,oe,zt,Ct,Ut.image[dt])}}}g(x)&&p(n.TEXTURE_CUBE_MAP),it.__version=nt.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function Tt(b,x,z,G,nt,it){const yt=r.convert(z.format,z.colorSpace),vt=r.convert(z.type),bt=M(z.internalFormat,yt,vt,z.colorSpace),Yt=i.get(x),mt=i.get(z);if(mt.__renderTarget=x,!Yt.__hasExternalTextures){const Pt=Math.max(1,x.width>>it),Ht=Math.max(1,x.height>>it);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,it,bt,Pt,Ht,x.depth,0,yt,vt,null):e.texImage2D(nt,it,bt,Pt,Ht,0,yt,vt,null)}e.bindFramebuffer(n.FRAMEBUFFER,b),et(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,nt,mt.__webglTexture,0,k(x)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,G,nt,mt.__webglTexture,it),e.bindFramebuffer(n.FRAMEBUFFER,null)}function at(b,x,z){if(n.bindRenderbuffer(n.RENDERBUFFER,b),x.depthBuffer){const G=x.depthTexture,nt=G&&G.isDepthTexture?G.type:null,it=v(x.stencilBuffer,nt),yt=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=k(x);et(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt,it,x.width,x.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt,it,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,it,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,b)}else{const G=x.textures;for(let nt=0;nt<G.length;nt++){const it=G[nt],yt=r.convert(it.format,it.colorSpace),vt=r.convert(it.type),bt=M(it.internalFormat,yt,vt,it.colorSpace),Yt=k(x);z&&et(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt,bt,x.width,x.height):et(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt,bt,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,bt,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ft(b,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const G=i.get(x.depthTexture);G.__renderTarget=x,(!G.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Q(x.depthTexture,0);const nt=G.__webglTexture,it=k(x);if(x.depthTexture.format===er)et(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(x.depthTexture.format===ur)et(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function gt(b){const x=i.get(b),z=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){const G=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),G){const nt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,G.removeEventListener("dispose",nt)};G.addEventListener("dispose",nt),x.__depthDisposeCallback=nt}x.__boundDepthTexture=G}if(b.depthTexture&&!x.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");ft(x.__webglFramebuffer,b)}else if(z){x.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[G]),x.__webglDepthbuffer[G]===void 0)x.__webglDepthbuffer[G]=n.createRenderbuffer(),at(x.__webglDepthbuffer[G],b,!1);else{const nt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer[G];n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,it)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),at(x.__webglDepthbuffer,b,!1);else{const G=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,G,n.RENDERBUFFER,nt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(b,x,z){const G=i.get(b);x!==void 0&&Tt(G.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&gt(b)}function R(b){const x=b.texture,z=i.get(b),G=i.get(x);b.addEventListener("dispose",T);const nt=b.textures,it=b.isWebGLCubeRenderTarget===!0,yt=nt.length>1;if(yt||(G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture()),G.__version=x.version,o.memory.textures++),it){z.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer[vt]=[];for(let bt=0;bt<x.mipmaps.length;bt++)z.__webglFramebuffer[vt][bt]=n.createFramebuffer()}else z.__webglFramebuffer[vt]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer=[];for(let vt=0;vt<x.mipmaps.length;vt++)z.__webglFramebuffer[vt]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(yt)for(let vt=0,bt=nt.length;vt<bt;vt++){const Yt=i.get(nt[vt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=n.createTexture(),o.memory.textures++)}if(b.samples>0&&et(b)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let vt=0;vt<nt.length;vt++){const bt=nt[vt];z.__webglColorRenderbuffer[vt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[vt]);const Yt=r.convert(bt.format,bt.colorSpace),mt=r.convert(bt.type),Pt=M(bt.internalFormat,Yt,mt,bt.colorSpace,b.isXRRenderTarget===!0),Ht=k(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,Pt,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,z.__webglColorRenderbuffer[vt])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),at(z.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(it){e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture),It(n.TEXTURE_CUBE_MAP,x);for(let vt=0;vt<6;vt++)if(x.mipmaps&&x.mipmaps.length>0)for(let bt=0;bt<x.mipmaps.length;bt++)Tt(z.__webglFramebuffer[vt][bt],b,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,bt);else Tt(z.__webglFramebuffer[vt],b,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);g(x)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let vt=0,bt=nt.length;vt<bt;vt++){const Yt=nt[vt],mt=i.get(Yt);e.bindTexture(n.TEXTURE_2D,mt.__webglTexture),It(n.TEXTURE_2D,Yt),Tt(z.__webglFramebuffer,b,Yt,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,0),g(Yt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let vt=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(vt=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,G.__webglTexture),It(vt,x),x.mipmaps&&x.mipmaps.length>0)for(let bt=0;bt<x.mipmaps.length;bt++)Tt(z.__webglFramebuffer[bt],b,x,n.COLOR_ATTACHMENT0,vt,bt);else Tt(z.__webglFramebuffer,b,x,n.COLOR_ATTACHMENT0,vt,0);g(x)&&p(vt),e.unbindTexture()}b.depthBuffer&&gt(b)}function C(b){const x=b.textures;for(let z=0,G=x.length;z<G;z++){const nt=x[z];if(g(nt)){const it=E(b),yt=i.get(nt).__webglTexture;e.bindTexture(it,yt),p(it),e.unbindTexture()}}}const O=[],w=[];function j(b){if(b.samples>0){if(et(b)===!1){const x=b.textures,z=b.width,G=b.height;let nt=n.COLOR_BUFFER_BIT;const it=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=i.get(b),vt=x.length>1;if(vt)for(let bt=0;bt<x.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let bt=0;bt<x.length;bt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),vt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,yt.__webglColorRenderbuffer[bt]);const Yt=i.get(x[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Yt,0)}n.blitFramebuffer(0,0,z,G,0,0,z,G,nt,n.NEAREST),l===!0&&(O.length=0,w.length=0,O.push(n.COLOR_ATTACHMENT0+bt),b.depthBuffer&&b.resolveDepthBuffer===!1&&(O.push(it),w.push(it),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,w)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,O))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),vt)for(let bt=0;bt<x.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,yt.__webglColorRenderbuffer[bt]);const Yt=i.get(x[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,Yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const x=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function k(b){return Math.min(s.maxSamples,b.samples)}function et(b){const x=i.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function K(b){const x=o.render.frame;c.get(b)!==x&&(c.set(b,x),b.update())}function ot(b,x){const z=b.colorSpace,G=b.format,nt=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||z!==hr&&z!==Vi&&(de.getTransfer(z)===we?(G!==Xn||nt!==Ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),x}function V(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(u.width=b.naturalWidth||b.width,u.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(u.width=b.displayWidth,u.height=b.displayHeight):(u.width=b.width,u.height=b.height),u}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=Q,this.setTexture2DArray=J,this.setTexture3D=tt,this.setTextureCube=X,this.rebindTextures=Et,this.setupRenderTarget=R,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=et}function Xw(n,t){function e(i,s=Vi){let r;const o=de.getTransfer(s);if(i===Ai)return n.UNSIGNED_BYTE;if(i===uu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pp)return n.BYTE;if(i===mp)return n.SHORT;if(i===ao)return n.UNSIGNED_SHORT;if(i===cu)return n.INT;if(i===xs)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===go)return n.HALF_FLOAT;if(i===_p)return n.ALPHA;if(i===vp)return n.RGB;if(i===Xn)return n.RGBA;if(i===xp)return n.LUMINANCE;if(i===yp)return n.LUMINANCE_ALPHA;if(i===er)return n.DEPTH_COMPONENT;if(i===ur)return n.DEPTH_STENCIL;if(i===fu)return n.RED;if(i===du)return n.RED_INTEGER;if(i===Mp)return n.RG;if(i===pu)return n.RG_INTEGER;if(i===mu)return n.RGBA_INTEGER;if(i===ta||i===ea||i===na||i===ia)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gc||i===_c||i===vc||i===xc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yc||i===Mc||i===Sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yc||i===Mc)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===wc||i===Ec||i===bc||i===Tc||i===Ac||i===Cc||i===Rc||i===Pc||i===Lc||i===Dc||i===Ic||i===Uc||i===Nc||i===Oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ec)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ac)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ic)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Oc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sa||i===Fc||i===Bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===sa)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sp||i===zc||i===kc||i===Hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===sa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===cr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const $w={type:"move"};class Hl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,i),p=this._getHandJoint(u,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=c.position.distanceTo(h.position),d=.02,m=.005;u.inputState.pinching&&f>d+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&f<=d-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($w)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new pe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Yw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qw=`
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

}`;class jw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new fn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ci({vertexShader:Yw,fragmentShader:qw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ut(new Ue(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Kw extends Es{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,u=null,c=null,h=null,f=null,d=null,m=null;const _=new jw,g=e.getContextAttributes();let p=null,E=null;const M=[],v=[],U=new St;let P=null;const T=new gn;T.viewport=new be;const D=new gn;D.viewport=new be;const S=[T,D],y=new gx;let L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let ht=M[ct];return ht===void 0&&(ht=new Hl,M[ct]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(ct){let ht=M[ct];return ht===void 0&&(ht=new Hl,M[ct]=ht),ht.getGripSpace()},this.getHand=function(ct){let ht=M[ct];return ht===void 0&&(ht=new Hl,M[ct]=ht),ht.getHandSpace()};function B(ct){const ht=v.indexOf(ct.inputSource);if(ht===-1)return;const Tt=M[ht];Tt!==void 0&&(Tt.update(ct.inputSource,ct.frame,u||o),Tt.dispatchEvent({type:ct.type,data:ct.inputSource}))}function $(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",Q);for(let ct=0;ct<M.length;ct++){const ht=v[ct];ht!==null&&(v[ct]=null,M[ct].disconnect(ht))}L=null,N=null,_.reset(),t.setRenderTarget(p),d=null,f=null,h=null,s=null,E=null,te.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){a=ct,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(ct){u=ct},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",$),s.addEventListener("inputsourceschange",Q),g.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){const ht={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new ys(d.framebufferWidth,d.framebufferHeight,{format:Xn,type:Ai,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ht=null,Tt=null,at=null;g.depth&&(at=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=g.stencil?ur:er,Tt=g.stencil?cr:xs);const ft={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(ft),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new ys(f.textureWidth,f.textureHeight,{format:Xn,type:Ai,depthTexture:new Np(f.textureWidth,f.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Q(ct){for(let ht=0;ht<ct.removed.length;ht++){const Tt=ct.removed[ht],at=v.indexOf(Tt);at>=0&&(v[at]=null,M[at].disconnect(Tt))}for(let ht=0;ht<ct.added.length;ht++){const Tt=ct.added[ht];let at=v.indexOf(Tt);if(at===-1){for(let gt=0;gt<M.length;gt++)if(gt>=v.length){v.push(Tt),at=gt;break}else if(v[gt]===null){v[gt]=Tt,at=gt;break}if(at===-1)break}const ft=M[at];ft&&ft.connect(Tt)}}const J=new F,tt=new F;function X(ct,ht,Tt){J.setFromMatrixPosition(ht.matrixWorld),tt.setFromMatrixPosition(Tt.matrixWorld);const at=J.distanceTo(tt),ft=ht.projectionMatrix.elements,gt=Tt.projectionMatrix.elements,Et=ft[14]/(ft[10]-1),R=ft[14]/(ft[10]+1),C=(ft[9]+1)/ft[5],O=(ft[9]-1)/ft[5],w=(ft[8]-1)/ft[0],j=(gt[8]+1)/gt[0],k=Et*w,et=Et*j,K=at/(-w+j),ot=K*-w;if(ht.matrixWorld.decompose(ct.position,ct.quaternion,ct.scale),ct.translateX(ot),ct.translateZ(K),ct.matrixWorld.compose(ct.position,ct.quaternion,ct.scale),ct.matrixWorldInverse.copy(ct.matrixWorld).invert(),ft[10]===-1)ct.projectionMatrix.copy(ht.projectionMatrix),ct.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const V=Et+K,b=R+K,x=k-ot,z=et+(at-ot),G=C*R/b*V,nt=O*R/b*V;ct.projectionMatrix.makePerspective(x,z,G,nt,V,b),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert()}}function pt(ct,ht){ht===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(ht.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let ht=ct.near,Tt=ct.far;_.texture!==null&&(_.depthNear>0&&(ht=_.depthNear),_.depthFar>0&&(Tt=_.depthFar)),y.near=D.near=T.near=ht,y.far=D.far=T.far=Tt,(L!==y.near||N!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,N=y.far),T.layers.mask=ct.layers.mask|2,D.layers.mask=ct.layers.mask|4,y.layers.mask=T.layers.mask|D.layers.mask;const at=ct.parent,ft=y.cameras;pt(y,at);for(let gt=0;gt<ft.length;gt++)pt(ft[gt],at);ft.length===2?X(y,T,D):y.projectionMatrix.copy(T.projectionMatrix),_t(ct,y,at)};function _t(ct,ht,Tt){Tt===null?ct.matrix.copy(ht.matrixWorld):(ct.matrix.copy(Tt.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(ht.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(ht.projectionMatrix),ct.projectionMatrixInverse.copy(ht.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=lo*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ct){l=ct,f!==null&&(f.fixedFoveation=ct),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ct)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let xt=null;function It(ct,ht){if(c=ht.getViewerPose(u||o),m=ht,c!==null){const Tt=c.views;d!==null&&(t.setRenderTargetFramebuffer(E,d.framebuffer),t.setRenderTarget(E));let at=!1;Tt.length!==y.cameras.length&&(y.cameras.length=0,at=!0);for(let gt=0;gt<Tt.length;gt++){const Et=Tt[gt];let R=null;if(d!==null)R=d.getViewport(Et);else{const O=h.getViewSubImage(f,Et);R=O.viewport,gt===0&&(t.setRenderTargetTextures(E,O.colorTexture,f.ignoreDepthValues?void 0:O.depthStencilTexture),t.setRenderTarget(E))}let C=S[gt];C===void 0&&(C=new gn,C.layers.enable(gt),C.viewport=new be,S[gt]=C),C.matrix.fromArray(Et.transform.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale),C.projectionMatrix.fromArray(Et.projectionMatrix),C.projectionMatrixInverse.copy(C.projectionMatrix).invert(),C.viewport.set(R.x,R.y,R.width,R.height),gt===0&&(y.matrix.copy(C.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),at===!0&&y.cameras.push(C)}const ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")){const gt=h.getDepthInformation(Tt[0]);gt&&gt.isValid&&gt.texture&&_.init(t,gt,s.renderState)}}for(let Tt=0;Tt<M.length;Tt++){const at=v[Tt],ft=M[Tt];at!==null&&ft!==void 0&&ft.update(at,ht,u||o)}xt&&xt(ct,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),m=null}const te=new $p;te.setAnimationLoop(It),this.setAnimationLoop=function(ct){xt=ct},this.dispose=function(){}}}const os=new ui,Zw=new ve;function Jw(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Dp(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,E,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),c(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,E,M):p.isSpriteMaterial?u(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===hn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===hn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const E=t.get(p),M=E.envMap,v=E.envMapRotation;M&&(g.envMap.value=M,os.copy(v),os.x*=-1,os.y*=-1,os.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),g.envMapRotation.value.setFromMatrix4(Zw.makeRotationFromEuler(os)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,E,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const E=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Qw(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,M){const v=M.program;i.uniformBlockBinding(E,v)}function u(E,M){let v=s[E.id];v===void 0&&(m(E),v=c(E),s[E.id]=v,E.addEventListener("dispose",g));const U=M.program;i.updateUBOMapping(E,U);const P=t.render.frame;r[E.id]!==P&&(f(E),r[E.id]=P)}function c(E){const M=h();E.__bindingPointIndex=M;const v=n.createBuffer(),U=E.__size,P=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,U,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function h(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){const M=s[E.id],v=E.uniforms,U=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let P=0,T=v.length;P<T;P++){const D=Array.isArray(v[P])?v[P]:[v[P]];for(let S=0,y=D.length;S<y;S++){const L=D[S];if(d(L,P,S,U)===!0){const N=L.__offset,B=Array.isArray(L.value)?L.value:[L.value];let $=0;for(let Q=0;Q<B.length;Q++){const J=B[Q],tt=_(J);typeof J=="number"||typeof J=="boolean"?(L.__data[0]=J,n.bufferSubData(n.UNIFORM_BUFFER,N+$,L.__data)):J.isMatrix3?(L.__data[0]=J.elements[0],L.__data[1]=J.elements[1],L.__data[2]=J.elements[2],L.__data[3]=0,L.__data[4]=J.elements[3],L.__data[5]=J.elements[4],L.__data[6]=J.elements[5],L.__data[7]=0,L.__data[8]=J.elements[6],L.__data[9]=J.elements[7],L.__data[10]=J.elements[8],L.__data[11]=0):(J.toArray(L.__data,$),$+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(E,M,v,U){const P=E.value,T=M+"_"+v;if(U[T]===void 0)return typeof P=="number"||typeof P=="boolean"?U[T]=P:U[T]=P.clone(),!0;{const D=U[T];if(typeof P=="number"||typeof P=="boolean"){if(D!==P)return U[T]=P,!0}else if(D.equals(P)===!1)return D.copy(P),!0}return!1}function m(E){const M=E.uniforms;let v=0;const U=16;for(let T=0,D=M.length;T<D;T++){const S=Array.isArray(M[T])?M[T]:[M[T]];for(let y=0,L=S.length;y<L;y++){const N=S[y],B=Array.isArray(N.value)?N.value:[N.value];for(let $=0,Q=B.length;$<Q;$++){const J=B[$],tt=_(J),X=v%U,pt=X%tt.boundary,_t=X+pt;v+=pt,_t!==0&&U-_t<tt.storage&&(v+=U-_t),N.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=tt.storage}}}const P=v%U;return P>0&&(v+=U-P),E.__size=v,E.__cache={},this}function _(E){const M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function g(E){const M=E.target;M.removeEventListener("dispose",g);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:u,dispose:p}}class Zp{constructor(t={}){const{canvas:e=ev(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const E=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=In,this.toneMapping=Xi,this.toneMappingExposure=1;const v=this;let U=!1,P=0,T=0,D=null,S=-1,y=null;const L=new be,N=new be;let B=null;const $=new Ft(0);let Q=0,J=e.width,tt=e.height,X=1,pt=null,_t=null;const xt=new be(0,0,J,tt),It=new be(0,0,J,tt);let te=!1;const ct=new xu;let ht=!1,Tt=!1;const at=new ve,ft=new ve,gt=new F,Et=new be,R={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let C=!1;function O(){return D===null?X:1}let w=i;function j(A,W){return e.getContext(A,W)}try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${au}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),w===null){const W="webgl2";if(w=j(W,A),w===null)throw j(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let k,et,K,ot,V,b,x,z,G,nt,it,yt,vt,bt,Yt,mt,Pt,Ht,zt,Ct,oe,Zt,Ae,H;function Lt(){k=new cS(w),k.init(),Zt=new Xw(w,k),et=new iS(w,k,t,Zt),K=new Gw(w,k),et.reverseDepthBuffer&&f&&K.buffers.depth.setReversed(!0),ot=new fS(w),V=new Pw,b=new Ww(w,k,K,V,et,Zt,ot),x=new rS(v),z=new lS(v),G=new xx(w),Ae=new eS(w,G),nt=new uS(w,G,ot,Ae),it=new pS(w,nt,G,ot),zt=new dS(w,et,b),mt=new sS(V),yt=new Rw(v,x,z,k,et,Ae,mt),vt=new Jw(v,V),bt=new Dw,Yt=new Bw(k),Ht=new tS(v,x,z,K,it,d,l),Pt=new Hw(v,it,et),H=new Qw(w,ot,et,K),Ct=new nS(w,k,ot),oe=new hS(w,k,ot),ot.programs=yt.programs,v.capabilities=et,v.extensions=k,v.properties=V,v.renderLists=bt,v.shadowMap=Pt,v.state=K,v.info=ot}Lt();const lt=new Kw(v,w);this.xr=lt,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){const A=k.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=k.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(A){A!==void 0&&(X=A,this.setSize(J,tt,!1))},this.getSize=function(A){return A.set(J,tt)},this.setSize=function(A,W,st=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=A,tt=W,e.width=Math.floor(A*X),e.height=Math.floor(W*X),st===!0&&(e.style.width=A+"px",e.style.height=W+"px"),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(J*X,tt*X).floor()},this.setDrawingBufferSize=function(A,W,st){J=A,tt=W,X=st,e.width=Math.floor(A*st),e.height=Math.floor(W*st),this.setViewport(0,0,A,W)},this.getCurrentViewport=function(A){return A.copy(L)},this.getViewport=function(A){return A.copy(xt)},this.setViewport=function(A,W,st,rt){A.isVector4?xt.set(A.x,A.y,A.z,A.w):xt.set(A,W,st,rt),K.viewport(L.copy(xt).multiplyScalar(X).round())},this.getScissor=function(A){return A.copy(It)},this.setScissor=function(A,W,st,rt){A.isVector4?It.set(A.x,A.y,A.z,A.w):It.set(A,W,st,rt),K.scissor(N.copy(It).multiplyScalar(X).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(A){K.setScissorTest(te=A)},this.setOpaqueSort=function(A){pt=A},this.setTransparentSort=function(A){_t=A},this.getClearColor=function(A){return A.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor.apply(Ht,arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha.apply(Ht,arguments)},this.clear=function(A=!0,W=!0,st=!0){let rt=0;if(A){let Y=!1;if(D!==null){const Mt=D.texture.format;Y=Mt===mu||Mt===pu||Mt===du}if(Y){const Mt=D.texture.type,Dt=Mt===Ai||Mt===xs||Mt===ao||Mt===cr||Mt===uu||Mt===hu,Ot=Ht.getClearColor(),Bt=Ht.getClearAlpha(),jt=Ot.r,Kt=Ot.g,Vt=Ot.b;Dt?(m[0]=jt,m[1]=Kt,m[2]=Vt,m[3]=Bt,w.clearBufferuiv(w.COLOR,0,m)):(_[0]=jt,_[1]=Kt,_[2]=Vt,_[3]=Bt,w.clearBufferiv(w.COLOR,0,_))}else rt|=w.COLOR_BUFFER_BIT}W&&(rt|=w.DEPTH_BUFFER_BIT),st&&(rt|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),Ht.dispose(),bt.dispose(),Yt.dispose(),V.dispose(),x.dispose(),z.dispose(),it.dispose(),Ae.dispose(),H.dispose(),yt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Pu),lt.removeEventListener("sessionend",Lu),ji.stop()};function dt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const A=ot.autoReset,W=Pt.enabled,st=Pt.autoUpdate,rt=Pt.needsUpdate,Y=Pt.type;Lt(),ot.autoReset=A,Pt.enabled=W,Pt.autoUpdate=st,Pt.needsUpdate=rt,Pt.type=Y}function Ut(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ee(A){const W=A.target;W.removeEventListener("dispose",ee),De(W)}function De(A){Qe(A),V.remove(A)}function Qe(A){const W=V.get(A).programs;W!==void 0&&(W.forEach(function(st){yt.releaseProgram(st)}),A.isShaderMaterial&&yt.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,st,rt,Y,Mt){W===null&&(W=R);const Dt=Y.isMesh&&Y.matrixWorld.determinant()<0,Ot=mm(A,W,st,rt,Y);K.setMaterial(rt,Dt);let Bt=st.index,jt=1;if(rt.wireframe===!0){if(Bt=nt.getWireframeAttribute(st),Bt===void 0)return;jt=2}const Kt=st.drawRange,Vt=st.attributes.position;let le=Kt.start*jt,me=(Kt.start+Kt.count)*jt;Mt!==null&&(le=Math.max(le,Mt.start*jt),me=Math.min(me,(Mt.start+Mt.count)*jt)),Bt!==null?(le=Math.max(le,0),me=Math.min(me,Bt.count)):Vt!=null&&(le=Math.max(le,0),me=Math.min(me,Vt.count));const Ne=me-le;if(Ne<0||Ne===1/0)return;Ae.setup(Y,rt,Ot,st,Bt);let Ie,fe=Ct;if(Bt!==null&&(Ie=G.get(Bt),fe=oe,fe.setIndex(Ie)),Y.isMesh)rt.wireframe===!0?(K.setLineWidth(rt.wireframeLinewidth*O()),fe.setMode(w.LINES)):fe.setMode(w.TRIANGLES);else if(Y.isLine){let Gt=rt.linewidth;Gt===void 0&&(Gt=1),K.setLineWidth(Gt*O()),Y.isLineSegments?fe.setMode(w.LINES):Y.isLineLoop?fe.setMode(w.LINE_LOOP):fe.setMode(w.LINE_STRIP)}else Y.isPoints?fe.setMode(w.POINTS):Y.isSprite&&fe.setMode(w.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)fe.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(k.get("WEBGL_multi_draw"))fe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Gt=Y._multiDrawStarts,Ke=Y._multiDrawCounts,ge=Y._multiDrawCount,Bn=Bt?G.get(Bt).bytesPerElement:1,As=V.get(rt).currentProgram.getUniforms();for(let _n=0;_n<ge;_n++)As.setValue(w,"_gl_DrawID",_n),fe.render(Gt[_n]/Bn,Ke[_n])}else if(Y.isInstancedMesh)fe.renderInstances(le,Ne,Y.count);else if(st.isInstancedBufferGeometry){const Gt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Ke=Math.min(st.instanceCount,Gt);fe.renderInstances(le,Ne,Ke)}else fe.render(le,Ne)};function Me(A,W,st){A.transparent===!0&&A.side===Un&&A.forceSinglePass===!1?(A.side=hn,A.needsUpdate=!0,vo(A,W,st),A.side=qi,A.needsUpdate=!0,vo(A,W,st),A.side=Un):vo(A,W,st)}this.compile=function(A,W,st=null){st===null&&(st=A),p=Yt.get(st),p.init(W),M.push(p),st.traverseVisible(function(Y){Y.isLight&&Y.layers.test(W.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),A!==st&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(W.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();const rt=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Mt=Y.material;if(Mt)if(Array.isArray(Mt))for(let Dt=0;Dt<Mt.length;Dt++){const Ot=Mt[Dt];Me(Ot,st,Y),rt.add(Ot)}else Me(Mt,st,Y),rt.add(Mt)}),M.pop(),p=null,rt},this.compileAsync=function(A,W,st=null){const rt=this.compile(A,W,st);return new Promise(Y=>{function Mt(){if(rt.forEach(function(Dt){V.get(Dt).currentProgram.isReady()&&rt.delete(Dt)}),rt.size===0){Y(A);return}setTimeout(Mt,10)}k.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Fn=null;function fi(A){Fn&&Fn(A)}function Pu(){ji.stop()}function Lu(){ji.start()}const ji=new $p;ji.setAnimationLoop(fi),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(A){Fn=A,lt.setAnimationLoop(A),A===null?ji.stop():ji.start()},lt.addEventListener("sessionstart",Pu),lt.addEventListener("sessionend",Lu),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(W),W=lt.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,W,D),p=Yt.get(A,M.length),p.init(W),M.push(p),ft.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),ct.setFromProjectionMatrix(ft),Tt=this.localClippingEnabled,ht=mt.init(this.clippingPlanes,Tt),g=bt.get(A,E.length),g.init(),E.push(g),lt.enabled===!0&&lt.isPresenting===!0){const Mt=v.xr.getDepthSensingMesh();Mt!==null&&Ya(Mt,W,-1/0,v.sortObjects)}Ya(A,W,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(pt,_t),C=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,C&&Ht.addToRenderList(g,A),this.info.render.frame++,ht===!0&&mt.beginShadows();const st=p.state.shadowsArray;Pt.render(st,A,W),ht===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const rt=g.opaque,Y=g.transmissive;if(p.setupLights(),W.isArrayCamera){const Mt=W.cameras;if(Y.length>0)for(let Dt=0,Ot=Mt.length;Dt<Ot;Dt++){const Bt=Mt[Dt];Iu(rt,Y,A,Bt)}C&&Ht.render(A);for(let Dt=0,Ot=Mt.length;Dt<Ot;Dt++){const Bt=Mt[Dt];Du(g,A,Bt,Bt.viewport)}}else Y.length>0&&Iu(rt,Y,A,W),C&&Ht.render(A),Du(g,A,W);D!==null&&(b.updateMultisampleRenderTarget(D),b.updateRenderTargetMipmap(D)),A.isScene===!0&&A.onAfterRender(v,A,W),Ae.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],ht===!0&&mt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function Ya(A,W,st,rt){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)st=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ct.intersectsSprite(A)){rt&&Et.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ft);const Dt=it.update(A),Ot=A.material;Ot.visible&&g.push(A,Dt,Ot,st,Et.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ct.intersectsObject(A))){const Dt=it.update(A),Ot=A.material;if(rt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Et.copy(A.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Et.copy(Dt.boundingSphere.center)),Et.applyMatrix4(A.matrixWorld).applyMatrix4(ft)),Array.isArray(Ot)){const Bt=Dt.groups;for(let jt=0,Kt=Bt.length;jt<Kt;jt++){const Vt=Bt[jt],le=Ot[Vt.materialIndex];le&&le.visible&&g.push(A,Dt,le,st,Et.z,Vt)}}else Ot.visible&&g.push(A,Dt,Ot,st,Et.z,null)}}const Mt=A.children;for(let Dt=0,Ot=Mt.length;Dt<Ot;Dt++)Ya(Mt[Dt],W,st,rt)}function Du(A,W,st,rt){const Y=A.opaque,Mt=A.transmissive,Dt=A.transparent;p.setupLightsView(st),ht===!0&&mt.setGlobalState(v.clippingPlanes,st),rt&&K.viewport(L.copy(rt)),Y.length>0&&_o(Y,W,st),Mt.length>0&&_o(Mt,W,st),Dt.length>0&&_o(Dt,W,st),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Iu(A,W,st,rt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[rt.id]===void 0&&(p.state.transmissionRenderTarget[rt.id]=new ys(1,1,{generateMipmaps:!0,type:k.has("EXT_color_buffer_half_float")||k.has("EXT_color_buffer_float")?go:Ai,minFilter:ms,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const Mt=p.state.transmissionRenderTarget[rt.id],Dt=rt.viewport||L;Mt.setSize(Dt.z,Dt.w);const Ot=v.getRenderTarget();v.setRenderTarget(Mt),v.getClearColor($),Q=v.getClearAlpha(),Q<1&&v.setClearColor(16777215,.5),v.clear(),C&&Ht.render(st);const Bt=v.toneMapping;v.toneMapping=Xi;const jt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),p.setupLightsView(rt),ht===!0&&mt.setGlobalState(v.clippingPlanes,rt),_o(A,st,rt),b.updateMultisampleRenderTarget(Mt),b.updateRenderTargetMipmap(Mt),k.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Vt=0,le=W.length;Vt<le;Vt++){const me=W[Vt],Ne=me.object,Ie=me.geometry,fe=me.material,Gt=me.group;if(fe.side===Un&&Ne.layers.test(rt.layers)){const Ke=fe.side;fe.side=hn,fe.needsUpdate=!0,Uu(Ne,st,rt,Ie,fe,Gt),fe.side=Ke,fe.needsUpdate=!0,Kt=!0}}Kt===!0&&(b.updateMultisampleRenderTarget(Mt),b.updateRenderTargetMipmap(Mt))}v.setRenderTarget(Ot),v.setClearColor($,Q),jt!==void 0&&(rt.viewport=jt),v.toneMapping=Bt}function _o(A,W,st){const rt=W.isScene===!0?W.overrideMaterial:null;for(let Y=0,Mt=A.length;Y<Mt;Y++){const Dt=A[Y],Ot=Dt.object,Bt=Dt.geometry,jt=rt===null?Dt.material:rt,Kt=Dt.group;Ot.layers.test(st.layers)&&Uu(Ot,W,st,Bt,jt,Kt)}}function Uu(A,W,st,rt,Y,Mt){A.onBeforeRender(v,W,st,rt,Y,Mt),A.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(v,W,st,rt,A,Mt),Y.transparent===!0&&Y.side===Un&&Y.forceSinglePass===!1?(Y.side=hn,Y.needsUpdate=!0,v.renderBufferDirect(st,W,rt,Y,A,Mt),Y.side=qi,Y.needsUpdate=!0,v.renderBufferDirect(st,W,rt,Y,A,Mt),Y.side=Un):v.renderBufferDirect(st,W,rt,Y,A,Mt),A.onAfterRender(v,W,st,rt,Y,Mt)}function vo(A,W,st){W.isScene!==!0&&(W=R);const rt=V.get(A),Y=p.state.lights,Mt=p.state.shadowsArray,Dt=Y.state.version,Ot=yt.getParameters(A,Y.state,Mt,W,st),Bt=yt.getProgramCacheKey(Ot);let jt=rt.programs;rt.environment=A.isMeshStandardMaterial?W.environment:null,rt.fog=W.fog,rt.envMap=(A.isMeshStandardMaterial?z:x).get(A.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,jt===void 0&&(A.addEventListener("dispose",ee),jt=new Map,rt.programs=jt);let Kt=jt.get(Bt);if(Kt!==void 0){if(rt.currentProgram===Kt&&rt.lightsStateVersion===Dt)return Ou(A,Ot),Kt}else Ot.uniforms=yt.getUniforms(A),A.onBeforeCompile(Ot,v),Kt=yt.acquireProgram(Ot,Bt),jt.set(Bt,Kt),rt.uniforms=Ot.uniforms;const Vt=rt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Vt.clippingPlanes=mt.uniform),Ou(A,Ot),rt.needsLights=_m(A),rt.lightsStateVersion=Dt,rt.needsLights&&(Vt.ambientLightColor.value=Y.state.ambient,Vt.lightProbe.value=Y.state.probe,Vt.directionalLights.value=Y.state.directional,Vt.directionalLightShadows.value=Y.state.directionalShadow,Vt.spotLights.value=Y.state.spot,Vt.spotLightShadows.value=Y.state.spotShadow,Vt.rectAreaLights.value=Y.state.rectArea,Vt.ltc_1.value=Y.state.rectAreaLTC1,Vt.ltc_2.value=Y.state.rectAreaLTC2,Vt.pointLights.value=Y.state.point,Vt.pointLightShadows.value=Y.state.pointShadow,Vt.hemisphereLights.value=Y.state.hemi,Vt.directionalShadowMap.value=Y.state.directionalShadowMap,Vt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Vt.spotShadowMap.value=Y.state.spotShadowMap,Vt.spotLightMatrix.value=Y.state.spotLightMatrix,Vt.spotLightMap.value=Y.state.spotLightMap,Vt.pointShadowMap.value=Y.state.pointShadowMap,Vt.pointShadowMatrix.value=Y.state.pointShadowMatrix),rt.currentProgram=Kt,rt.uniformsList=null,Kt}function Nu(A){if(A.uniformsList===null){const W=A.currentProgram.getUniforms();A.uniformsList=ra.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function Ou(A,W){const st=V.get(A);st.outputColorSpace=W.outputColorSpace,st.batching=W.batching,st.batchingColor=W.batchingColor,st.instancing=W.instancing,st.instancingColor=W.instancingColor,st.instancingMorph=W.instancingMorph,st.skinning=W.skinning,st.morphTargets=W.morphTargets,st.morphNormals=W.morphNormals,st.morphColors=W.morphColors,st.morphTargetsCount=W.morphTargetsCount,st.numClippingPlanes=W.numClippingPlanes,st.numIntersection=W.numClipIntersection,st.vertexAlphas=W.vertexAlphas,st.vertexTangents=W.vertexTangents,st.toneMapping=W.toneMapping}function mm(A,W,st,rt,Y){W.isScene!==!0&&(W=R),b.resetTextureUnits();const Mt=W.fog,Dt=rt.isMeshStandardMaterial?W.environment:null,Ot=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:hr,Bt=(rt.isMeshStandardMaterial?z:x).get(rt.envMap||Dt),jt=rt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Kt=!!st.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Vt=!!st.morphAttributes.position,le=!!st.morphAttributes.normal,me=!!st.morphAttributes.color;let Ne=Xi;rt.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ne=v.toneMapping);const Ie=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,fe=Ie!==void 0?Ie.length:0,Gt=V.get(rt),Ke=p.state.lights;if(ht===!0&&(Tt===!0||A!==y)){const sn=A===y&&rt.id===S;mt.setState(rt,A,sn)}let ge=!1;rt.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Ke.state.version||Gt.outputColorSpace!==Ot||Y.isBatchedMesh&&Gt.batching===!1||!Y.isBatchedMesh&&Gt.batching===!0||Y.isBatchedMesh&&Gt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Gt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Gt.instancing===!1||!Y.isInstancedMesh&&Gt.instancing===!0||Y.isSkinnedMesh&&Gt.skinning===!1||!Y.isSkinnedMesh&&Gt.skinning===!0||Y.isInstancedMesh&&Gt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Gt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Gt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Gt.instancingMorph===!1&&Y.morphTexture!==null||Gt.envMap!==Bt||rt.fog===!0&&Gt.fog!==Mt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==mt.numPlanes||Gt.numIntersection!==mt.numIntersection)||Gt.vertexAlphas!==jt||Gt.vertexTangents!==Kt||Gt.morphTargets!==Vt||Gt.morphNormals!==le||Gt.morphColors!==me||Gt.toneMapping!==Ne||Gt.morphTargetsCount!==fe)&&(ge=!0):(ge=!0,Gt.__version=rt.version);let Bn=Gt.currentProgram;ge===!0&&(Bn=vo(rt,W,Y));let As=!1,_n=!1,yr=!1;const Re=Bn.getUniforms(),Rn=Gt.uniforms;if(K.useProgram(Bn.program)&&(As=!0,_n=!0,yr=!0),rt.id!==S&&(S=rt.id,_n=!0),As||y!==A){K.buffers.depth.getReversed()?(at.copy(A.projectionMatrix),iv(at),sv(at),Re.setValue(w,"projectionMatrix",at)):Re.setValue(w,"projectionMatrix",A.projectionMatrix),Re.setValue(w,"viewMatrix",A.matrixWorldInverse);const pn=Re.map.cameraPosition;pn!==void 0&&pn.setValue(w,gt.setFromMatrixPosition(A.matrixWorld)),et.logarithmicDepthBuffer&&Re.setValue(w,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Re.setValue(w,"isOrthographic",A.isOrthographicCamera===!0),y!==A&&(y=A,_n=!0,yr=!0)}if(Y.isSkinnedMesh){Re.setOptional(w,Y,"bindMatrix"),Re.setOptional(w,Y,"bindMatrixInverse");const sn=Y.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Re.setValue(w,"boneTexture",sn.boneTexture,b))}Y.isBatchedMesh&&(Re.setOptional(w,Y,"batchingTexture"),Re.setValue(w,"batchingTexture",Y._matricesTexture,b),Re.setOptional(w,Y,"batchingIdTexture"),Re.setValue(w,"batchingIdTexture",Y._indirectTexture,b),Re.setOptional(w,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Re.setValue(w,"batchingColorTexture",Y._colorsTexture,b));const Pn=st.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&zt.update(Y,st,Bn),(_n||Gt.receiveShadow!==Y.receiveShadow)&&(Gt.receiveShadow=Y.receiveShadow,Re.setValue(w,"receiveShadow",Y.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(Rn.envMap.value=Bt,Rn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&W.environment!==null&&(Rn.envMapIntensity.value=W.environmentIntensity),_n&&(Re.setValue(w,"toneMappingExposure",v.toneMappingExposure),Gt.needsLights&&gm(Rn,yr),Mt&&rt.fog===!0&&vt.refreshFogUniforms(Rn,Mt),vt.refreshMaterialUniforms(Rn,rt,X,tt,p.state.transmissionRenderTarget[A.id]),ra.upload(w,Nu(Gt),Rn,b)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(ra.upload(w,Nu(Gt),Rn,b),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Re.setValue(w,"center",Y.center),Re.setValue(w,"modelViewMatrix",Y.modelViewMatrix),Re.setValue(w,"normalMatrix",Y.normalMatrix),Re.setValue(w,"modelMatrix",Y.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const sn=rt.uniformsGroups;for(let pn=0,qa=sn.length;pn<qa;pn++){const Ki=sn[pn];H.update(Ki,Bn),H.bind(Ki,Bn)}}return Bn}function gm(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function _m(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(A,W,st){V.get(A.texture).__webglTexture=W,V.get(A.depthTexture).__webglTexture=st;const rt=V.get(A);rt.__hasExternalTextures=!0,rt.__autoAllocateDepthBuffer=st===void 0,rt.__autoAllocateDepthBuffer||k.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,W){const st=V.get(A);st.__webglFramebuffer=W,st.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,st=0){D=A,P=W,T=st;let rt=!0,Y=null,Mt=!1,Dt=!1;if(A){const Bt=V.get(A);if(Bt.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(w.FRAMEBUFFER,null),rt=!1;else if(Bt.__webglFramebuffer===void 0)b.setupRenderTarget(A);else if(Bt.__hasExternalTextures)b.rebindTextures(A,V.get(A.texture).__webglTexture,V.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Vt=A.depthTexture;if(Bt.__boundDepthTexture!==Vt){if(Vt!==null&&V.has(Vt)&&(A.width!==Vt.image.width||A.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(A)}}const jt=A.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Dt=!0);const Kt=V.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Kt[W])?Y=Kt[W][st]:Y=Kt[W],Mt=!0):A.samples>0&&b.useMultisampledRTT(A)===!1?Y=V.get(A).__webglMultisampledFramebuffer:Array.isArray(Kt)?Y=Kt[st]:Y=Kt,L.copy(A.viewport),N.copy(A.scissor),B=A.scissorTest}else L.copy(xt).multiplyScalar(X).floor(),N.copy(It).multiplyScalar(X).floor(),B=te;if(K.bindFramebuffer(w.FRAMEBUFFER,Y)&&rt&&K.drawBuffers(A,Y),K.viewport(L),K.scissor(N),K.setScissorTest(B),Mt){const Bt=V.get(A.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+W,Bt.__webglTexture,st)}else if(Dt){const Bt=V.get(A.texture),jt=W||0;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,Bt.__webglTexture,st||0,jt)}S=-1},this.readRenderTargetPixels=function(A,W,st,rt,Y,Mt,Dt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=V.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ot=Ot[Dt]),Ot){K.bindFramebuffer(w.FRAMEBUFFER,Ot);try{const Bt=A.texture,jt=Bt.format,Kt=Bt.type;if(!et.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-rt&&st>=0&&st<=A.height-Y&&w.readPixels(W,st,rt,Y,Zt.convert(jt),Zt.convert(Kt),Mt)}finally{const Bt=D!==null?V.get(D).__webglFramebuffer:null;K.bindFramebuffer(w.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(A,W,st,rt,Y,Mt,Dt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=V.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ot=Ot[Dt]),Ot){const Bt=A.texture,jt=Bt.format,Kt=Bt.type;if(!et.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=A.width-rt&&st>=0&&st<=A.height-Y){K.bindFramebuffer(w.FRAMEBUFFER,Ot);const Vt=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Vt),w.bufferData(w.PIXEL_PACK_BUFFER,Mt.byteLength,w.STREAM_READ),w.readPixels(W,st,rt,Y,Zt.convert(jt),Zt.convert(Kt),0);const le=D!==null?V.get(D).__webglFramebuffer:null;K.bindFramebuffer(w.FRAMEBUFFER,le);const me=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await nv(w,me,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Vt),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,Mt),w.deleteBuffer(Vt),w.deleteSync(me),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,W=null,st=0){A.isTexture!==!0&&(Ys("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,A=arguments[1]);const rt=Math.pow(2,-st),Y=Math.floor(A.image.width*rt),Mt=Math.floor(A.image.height*rt),Dt=W!==null?W.x:0,Ot=W!==null?W.y:0;b.setTexture2D(A,0),w.copyTexSubImage2D(w.TEXTURE_2D,st,0,0,Dt,Ot,Y,Mt),K.unbindTexture()};const vm=w.createFramebuffer(),xm=w.createFramebuffer();this.copyTextureToTexture=function(A,W,st=null,rt=null,Y=0,Mt=null){A.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture function signature has changed."),rt=arguments[0]||null,A=arguments[1],W=arguments[2],Mt=arguments[3]||0,st=null),Mt===null&&(Y!==0?(Ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=Y,Y=0):Mt=0);let Dt,Ot,Bt,jt,Kt,Vt,le,me,Ne;const Ie=A.isCompressedTexture?A.mipmaps[Mt]:A.image;if(st!==null)Dt=st.max.x-st.min.x,Ot=st.max.y-st.min.y,Bt=st.isBox3?st.max.z-st.min.z:1,jt=st.min.x,Kt=st.min.y,Vt=st.isBox3?st.min.z:0;else{const Pn=Math.pow(2,-Y);Dt=Math.floor(Ie.width*Pn),Ot=Math.floor(Ie.height*Pn),A.isDataArrayTexture?Bt=Ie.depth:A.isData3DTexture?Bt=Math.floor(Ie.depth*Pn):Bt=1,jt=0,Kt=0,Vt=0}rt!==null?(le=rt.x,me=rt.y,Ne=rt.z):(le=0,me=0,Ne=0);const fe=Zt.convert(W.format),Gt=Zt.convert(W.type);let Ke;W.isData3DTexture?(b.setTexture3D(W,0),Ke=w.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(b.setTexture2DArray(W,0),Ke=w.TEXTURE_2D_ARRAY):(b.setTexture2D(W,0),Ke=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,W.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,W.unpackAlignment);const ge=w.getParameter(w.UNPACK_ROW_LENGTH),Bn=w.getParameter(w.UNPACK_IMAGE_HEIGHT),As=w.getParameter(w.UNPACK_SKIP_PIXELS),_n=w.getParameter(w.UNPACK_SKIP_ROWS),yr=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,Ie.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Ie.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,jt),w.pixelStorei(w.UNPACK_SKIP_ROWS,Kt),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Vt);const Re=A.isDataArrayTexture||A.isData3DTexture,Rn=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){const Pn=V.get(A),sn=V.get(W),pn=V.get(Pn.__renderTarget),qa=V.get(sn.__renderTarget);K.bindFramebuffer(w.READ_FRAMEBUFFER,pn.__webglFramebuffer),K.bindFramebuffer(w.DRAW_FRAMEBUFFER,qa.__webglFramebuffer);for(let Ki=0;Ki<Bt;Ki++)Re&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,V.get(A).__webglTexture,Y,Vt+Ki),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,V.get(W).__webglTexture,Mt,Ne+Ki)),w.blitFramebuffer(jt,Kt,Dt,Ot,le,me,Dt,Ot,w.DEPTH_BUFFER_BIT,w.NEAREST);K.bindFramebuffer(w.READ_FRAMEBUFFER,null),K.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||V.has(A)){const Pn=V.get(A),sn=V.get(W);K.bindFramebuffer(w.READ_FRAMEBUFFER,vm),K.bindFramebuffer(w.DRAW_FRAMEBUFFER,xm);for(let pn=0;pn<Bt;pn++)Re?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Pn.__webglTexture,Y,Vt+pn):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Pn.__webglTexture,Y),Rn?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,sn.__webglTexture,Mt,Ne+pn):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,sn.__webglTexture,Mt),Y!==0?w.blitFramebuffer(jt,Kt,Dt,Ot,le,me,Dt,Ot,w.COLOR_BUFFER_BIT,w.NEAREST):Rn?w.copyTexSubImage3D(Ke,Mt,le,me,Ne+pn,jt,Kt,Dt,Ot):w.copyTexSubImage2D(Ke,Mt,le,me,jt,Kt,Dt,Ot);K.bindFramebuffer(w.READ_FRAMEBUFFER,null),K.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else Rn?A.isDataTexture||A.isData3DTexture?w.texSubImage3D(Ke,Mt,le,me,Ne,Dt,Ot,Bt,fe,Gt,Ie.data):W.isCompressedArrayTexture?w.compressedTexSubImage3D(Ke,Mt,le,me,Ne,Dt,Ot,Bt,fe,Ie.data):w.texSubImage3D(Ke,Mt,le,me,Ne,Dt,Ot,Bt,fe,Gt,Ie):A.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,Mt,le,me,Dt,Ot,fe,Gt,Ie.data):A.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,Mt,le,me,Ie.width,Ie.height,fe,Ie.data):w.texSubImage2D(w.TEXTURE_2D,Mt,le,me,Dt,Ot,fe,Gt,Ie);w.pixelStorei(w.UNPACK_ROW_LENGTH,ge),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Bn),w.pixelStorei(w.UNPACK_SKIP_PIXELS,As),w.pixelStorei(w.UNPACK_SKIP_ROWS,_n),w.pixelStorei(w.UNPACK_SKIP_IMAGES,yr),Mt===0&&W.generateMipmaps&&w.generateMipmap(Ke),K.unbindTexture()},this.copyTextureToTexture3D=function(A,W,st=null,rt=null,Y=0){return A.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture3D function signature has changed."),st=arguments[0]||null,rt=arguments[1]||null,A=arguments[2],W=arguments[3],Y=arguments[4]||0),Ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,W,st,rt,Y)},this.initRenderTarget=function(A){V.get(A).__webglFramebuffer===void 0&&b.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?b.setTextureCube(A,0):A.isData3DTexture?b.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?b.setTexture2DArray(A,0):b.setTexture2D(A,0),K.unbindTexture()},this.resetState=function(){P=0,T=0,D=null,K.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}class t1{constructor(t=new Date(2026,11,18,17,24)){this.date=new Date(t),this.speed=60,this.paused=!1}update(t){if(this.paused)return 0;const e=t*this.speed;return this.date=new Date(this.date.getTime()+e*1e3),e/3600}get hour(){const t=this.date;return t.getHours()+t.getMinutes()/60+t.getSeconds()/3600}get clock(){const t=this.date,e=i=>String(i).padStart(2,"0");return`${e(t.getHours())}:${e(t.getMinutes())}`}get dayStr(){const t=this.date,e=i=>String(i).padStart(2,"0");return`${t.getFullYear()}-${e(t.getMonth()+1)}-${e(t.getDate())}`}get dayKey(){const t=this.date;return`${t.getFullYear()}-${t.getMonth()}-${t.getDate()}`}get dayFraction(){return this.hour/24}}const Jp=["播种","发芽","幼苗","成长","开花","结果","成熟"],Lf=[0,.06,.2,.42,.6,.78,.999];class Qp{constructor(t=7,e=0){this.cycleDays=t,this.g=e,this.ripe=!1}addHour(t,e){if(this.g>=1){this.ripe=!0;return}this.g=Math.min(1,this.g+t/(24*this.cycleDays)*e),this.g>=1&&(this.ripe=!0)}get stage(){const t=this.g;let e=0;for(let i=Lf.length-1;i>=0;i--)if(t>=Lf[i]){e=i;break}return e}get stageName(){return Jp[this.stage]}reset(t=0){this.g=t,this.ripe=!1}}const tm=[1,60,600,3600],em={1:"1x",60:"60x",600:"600x",3600:"3600x"},ae={shade:{openHour:6.5,closeHour:18.5,luxOverride:55e3},light:{onLux:1e4,offLux:16e3,from:5,to:23},water:{soilLow:45,soilHigh:72,schedule:[6,18]},fan:{onTemp:30,offTemp:27},weed:{alertCount:6,perPlotMax:5},garden:{soilLow:45,soilHigh:68,schedule:[6,18]},bug:{from:18.5,to:5.5},factory:{lightFrom:6,lightTo:22,fanOnTemp:26,fanOffTemp:24,nutrientEveryH:2}},qe=(n,t,e)=>Math.max(t,Math.min(e,n)),zi=(n,t,e)=>n+(t-n)*e,Sn=(n,t)=>n+Math.random()*(t-n);class e1{constructor(t,e,i,s){this.i=t,this.x=e,this.z=i,this.crop=new Qp(7,s)}}class n1{constructor(t,e,i,s){this.id=t,this.x=e,this.z=i,this.claimed=s,this.crop=new Qp(10,Sn(.05,.9)),this.weeds=0}}const Df=[{key:"station",name:"气象站",x:4,z:20},{key:"fert",name:"水肥一体机",x:-10,z:10},{key:"panel",name:"温室控制箱",x:-12,z:7.5}],If=[{x:-2,z:33},{x:4,z:20},{x:-25,z:9.5},{x:-10,z:11},{x:22,z:21},{x:8,z:30}],Be={time:new t1,speedOptions:tm,weather:"sunny",weatherTimer:14,simHoursTotal:0,lastDayKey:"",lastHourBucket:0,weedAcc:0,inspectIdx:0,nextInspectAt:4,warnedWeeds:!1,env:{temp:24,humidity:66,lux:8e3,co2:420,soil:58},gh:{temp:26,humidity:72,shadeDeploy:0,shadeMode:"open",lightsOn:!1,fansOn:!1,irrigating:!1,rows:[]},garden:{sprinklersOn:!1,bugsOn:!0,plots:[]},factory:{lightsOn:!0,fansOn:!1,nutrientOn:!1,temp:27},soilSensor:{temp:22.6,moisture:58,ec:1.8,ph:6.4,battery:96},manual:{shade:null,lights:null,fans:null,spray:null,gardenSpray:null,bugs:null,fLights:null,fFans:null,fNutrient:null},worker:{x:-12,z:10,state:"idle",targetX:0,targetZ:0,task:null,workT:0,arrived:!1,patrolIdx:0},forceWeed:!1,stats:{todayYield:2008,totalYield:42680,onlineRate:98,alerts:2,power:3428,water:156},series:{power24:[],water24:[],yield7:[1780,1920,1856,2010,1988,2104,2008]},events:[],init(){const n=[.12,.34,.55,.72,.93,.02];for(let t=0;t<6;t++)this.gh.rows.push(new e1(t+1,-37+t*4.6,0,n[t]));for(let t=0;t<4;t++)for(let e=0;e<4;e++){const i=t*4+e+1;this.garden.plots.push(new n1(i,14+e*5,12+t*4.6,i<=12))}for(let t=0;t<24;t++)this.series.power24.push(Math.round(120+90*Math.sin((t-6)/24*Math.PI*2)+Sn(-12,12))),this.series.water24.push(Math.round(5+4*Math.max(0,Math.sin((t-8)/24*Math.PI*2))+Sn(-1,1)));this.lastDayKey=this.time.dayKey,this.pushEvent("数字孪生系统已连接，207 台设备在线","ok"),this.pushEvent("温室土壤传感器 S-01 上线：回传土温 / 含水 / EC / pH","ok"),this.pushEvent("自动化策略已加载：遮阳 / 补光 / 浇水 / 通风 / 除草","info")},pushEvent(n,t="info"){this.events.unshift({t:`${this.time.clock} ${this.time.dayStr.slice(5)}`,text:n,level:t}),this.events.length>80&&this.events.pop(),t==="warn"&&this.stats.alerts++},ackAlerts(){this.stats.alerts=0},setSpeed(n){this.time.speed=n,this.pushEvent(`时间倍率切换为 ${em[n]}（1 秒 ≈ ${n===1?"1 秒":n>=3600?"1 小时":n>=600?"10 分钟":"1 分钟"}）`,"info")},togglePause(){this.time.paused=!this.time.paused,this.pushEvent(this.time.paused?"时间已暂停":"时间继续流动","info")},setManual(n,t){this.manual[n]=t},setPlayerMode(n){const t=this.worker;if(n){if(t.state==="free")return;this._preFree={state:t.state},t.state="free",this.pushEvent("巡园模式：园丁自由行动，自动任务已排队","info")}else{if(t.state!=="free")return;const e=this._preFree&&this._preFree.state;t.state=e==="work"&&t.task?"work":e==="walk"&&t.task||t.task?"walk":"idle",this._preFree=null,this.pushEvent("已退出巡园模式，园丁恢复自动作业","info")}},dispatchWeeding(){const n=this.garden.plots.filter(t=>t.weeds>0).sort((t,e)=>e.weeds-t.weeds)[0];if(!n){this.pushEvent("菜园除草检查：未发现需处理的杂草","ok");return}if(this.worker.task&&this.worker.task.type==="weeding"){this.pushEvent("园丁正在除草，请稍候","info");return}if(this.worker.state==="work"){this.forceWeed=!0,this.pushEvent("园丁正在完成当前任务，除草已排队","info");return}this.worker.task={type:"weeding",label:`清理 ${n.id} 号地块杂草`,plot:n.id,x:n.x,z:n.z+2.2,work:.3},this.worker.targetX=n.x,this.worker.targetZ=n.z+2.2,this.worker.state="walk",this.worker.arrived=!1,this.pushEvent("手动派遣：园丁前往菜园除草","info")},onArrive(){this.worker.arrived=!0},update(n){const t=this.time.update(n);t<=0||(this.simHoursTotal+=t,this.time.dayKey!==this.lastDayKey&&this._rollover(),this._weather(t),this._environment(t),this._automation(t),this._crops(t),this._worker(t),this._meters(t))},_rollover(){this.lastDayKey=this.time.dayKey,this.series.yield7.push(Math.round(this.stats.todayYield||Sn(1900,2100))),this.series.yield7.length>7&&this.series.yield7.shift(),this.pushEvent(`新的一天开始，昨日产量 ${Math.round(this.stats.todayYield)}kg，水电数据已归档`,"info"),this.stats.todayYield=0,this.stats.power=0,this.stats.water=0},_weather(n){if(this.weatherTimer-=n,this.weatherTimer>0)return;const t=this.weather==="sunny"?Math.random()<.65?"cloudy":"rain":this.weather==="cloudy"?Math.random()<.5?"sunny":"rain":"sunny";this.weather=t,this.weatherTimer=t==="sunny"?Sn(16,40):t==="cloudy"?Sn(8,18):Sn(3,8);const e={sunny:"晴",cloudy:"多云",rain:"降雨"}[t];this.pushEvent(`天气转为「${e}」`,t==="rain"?"warn":"info")},_environment(n){const t=this.time.hour,e=Math.sin((t-6)/12*Math.PI),i={sunny:1,cloudy:.45,rain:.16}[this.weather],s=this.env,r=19+9*qe(e,-.5,1)*(this.weather==="rain"?.5:1)+Sn(-.4,.4),o=Math.max(0,e)**1.2*68e3*i,a=qe(78-(r-20)*1.5+(this.weather==="rain"?18:this.weather==="cloudy"?8:0),35,96);s.temp=zi(s.temp,r,qe(n*.6,0,1)),s.lux=zi(s.lux,o,qe(n*2.5,0,1)),s.humidity=zi(s.humidity,a,qe(n*.5,0,1)),s.co2=zi(s.co2,420-(this.gh.lightsOn?30:0)+Sn(-8,8),qe(n,0,1));let l=-(.5+s.lux/68e3*1.1+Math.max(0,s.temp-24)*.08);this.weather==="rain"&&(l+=7),this.gh.irrigating&&(l+=11),this.garden.sprinklersOn&&(l+=6),s.soil=qe(s.soil+l*n,12,95);const u=this.gh;u.temp=s.temp+(e>0?6*qe(e,0,1)*(1-u.shadeDeploy*.45):2)-(u.fansOn?2.6:0)+(u.lightsOn?1.2:0),u.humidity=qe(s.humidity+8-(u.fansOn?5:0)+(u.irrigating?10:0),30,98);const c=this.soilSensor;c.temp=zi(c.temp,u.temp-2.8+Sn(-.15,.15),qe(n*.22,0,1)),c.moisture=qe(s.soil+Sn(-1.5,1.5),10,98),c.ec=zi(c.ec,qe(1.4+(70-s.soil)*.03,.8,3),qe(n*.4,0,1)),c.ph=6.4+Math.sin(this.simHoursTotal/6)*.15,c.battery=Math.max(5,c.battery-n*.006)},_automation(n){const t=this.gh,e=this.env,i=this.time.hour,s=this.manual;let r;if(s.shade!==null?r=s.shade?"closed":"open":e.lux>ae.shade.luxOverride?r="sun-shade":i>=ae.shade.openHour&&i<ae.shade.closeHour?r="open":r="closed",r!==t.shadeMode){const v={open:`${this.time.clock} 遮阳板自动打开（采光）`,closed:`${this.time.clock} 遮阳板自动关闭（保温）`,"sun-shade":`光照 ${Math.round(e.lux)} lux 超过 ${ae.shade.luxOverride}，遮阳板展开遮阳`};this.pushEvent(v[r],r==="sun-shade"?"warn":"info"),t.shadeMode=r}const o=s.shade!==null?s.shade:r==="open"?0:r==="sun-shade"?.7:1;t.shadeDeploy=zi(t.shadeDeploy,o?1:0,qe(n*2.2,0,1));let a;if(s.lights!==null)a=s.lights;else{const v=i>=ae.light.from&&i<ae.light.to;a=t.lightsOn?v&&e.lux<ae.light.offLux:v&&e.lux<ae.light.onLux}if(a!==t.lightsOn){t.lightsOn=a;const v=i>=ae.light.from&&i<ae.light.to;this.pushEvent(a?`光照降至 ${Math.round(e.lux)} lux（<${ae.light.onLux}），补光灯自动开启`:v?`光照恢复 ${Math.round(e.lux)} lux，补光灯自动关闭`:`已过光周期（${ae.light.from}:00–${ae.light.to}:00），补光灯自动关闭`,a?"warn":"info")}let l;s.fans!==null?l=s.fans:l=t.fansOn?t.temp>ae.fan.offTemp:t.temp>ae.fan.onTemp,l!==t.fansOn&&(t.fansOn=l,this.pushEvent(l?`棚内温度 ${t.temp.toFixed(1)}℃ 超过 ${ae.fan.onTemp}℃，风机启动通风`:`棚内温度回落至 ${t.temp.toFixed(1)}℃，风机停止`,l?"warn":"info"));let u;s.spray!==null?u=s.spray:u=t.irrigating?e.soil<ae.water.soilHigh:e.soil<ae.water.soilLow,u!==t.irrigating&&(t.irrigating=u,this.pushEvent(u?`土壤湿度 ${e.soil.toFixed(0)}% 低于阈值 ${ae.water.soilLow}%，自动浇水启动`:`土壤湿度回升至 ${e.soil.toFixed(0)}%，浇水停止`,u?"warn":"info"));const c=Math.floor(i),h=this.garden,f=ae.garden.schedule.includes(c)&&i-c<.5;let d;s.gardenSpray!==null?d=s.gardenSpray:d=f||(h.sprinklersOn?e.soil<ae.garden.soilHigh:e.soil<ae.garden.soilLow),d!==h.sprinklersOn&&(h.sprinklersOn=d,this.pushEvent(d?f?`${c}:00 定时灌溉启动（共享菜园喷灌）`:`土壤湿度 ${e.soil.toFixed(0)}% 低于阈值 ${ae.garden.soilLow}%，菜园喷灌启动`:`菜园喷灌停止，土壤湿度回升至 ${e.soil.toFixed(0)}%`,"info"));let m;s.bugs!==null?m=s.bugs:m=i>=ae.bug.from||i<ae.bug.to,m!==this.garden.bugsOn&&(this.garden.bugsOn=m,this.pushEvent(m?"入夜：菜园灭虫灯自动开启（物理灭虫）":"白天：菜园灭虫灯自动关闭","info"));const _=this.factory;let g;s.fLights!==null?g=s.fLights:g=i>=ae.factory.lightFrom&&i<ae.factory.lightTo,g!==_.lightsOn&&(_.lightsOn=g,this.pushEvent(g?`工厂进入光照期（${ae.factory.lightFrom}:00–${ae.factory.lightTo}:00），LED 层架开启`:"工厂光照期结束，LED 层架关闭","info")),_.temp=zi(_.temp,e.temp+2+(_.lightsOn?4:0)-(_.fansOn?3:0),qe(n,0,1));let p;s.fFans!==null?p=s.fFans:p=_.fansOn?_.temp>ae.factory.fanOffTemp:_.temp>ae.factory.fanOnTemp,p!==_.fansOn&&(_.fansOn=p,this.pushEvent(p?`工厂温度 ${_.temp.toFixed(1)}℃ 偏高，通风空调启动`:`工厂温度回落至 ${_.temp.toFixed(1)}℃，通风空调停机`,p?"warn":"info"));let E;for(s.fNutrient!==null?E=s.fNutrient:E=c%ae.factory.nutrientEveryH===0&&i-c<.5,E!==_.nutrientOn&&(_.nutrientOn=E,this.pushEvent(E?"营养液循环泵启动（水肥一体化供给层架）":"营养液循环完成，泵组待机","info")),this.weedAcc+=n*.55;this.weedAcc>=1;){this.weedAcc-=1;const v=this.garden.plots[Math.floor(Math.random()*this.garden.plots.length)];v.weeds<ae.weed.perPlotMax&&v.weeds++}const M=this.garden.plots.reduce((v,U)=>v+U.weeds,0);M>=ae.weed.alertCount&&!this.warnedWeeds&&(this.warnedWeeds=!0,this.pushEvent(`菜园杂草累计 ${M} 株，达到处理阈值，已派遣园丁除草`,"warn")),M<ae.weed.alertCount&&(this.warnedWeeds=!1)},_crops(n){const t=this.env,e=this.gh,i=qe(t.lux/6e4,0,1),s=e.lightsOn?Math.max(i,.55):i,r=t.soil>=40?1:.35,o=e.temp>14&&e.temp<36?1:.5,a=qe(s*.45+r*.35+o*.2,.05,1);for(const u of e.rows)u.crop.addHour(n,a);const l=qe(i*.5+r*.3+(t.temp>10?.2:.05),.05,1);for(const u of this.garden.plots)u.claimed&&u.crop.addHour(n,l*(1-u.weeds*.08))},_worker(n){const t=this.worker;if(t.state==="free")return;if(t.state==="work"){t.workT-=n,t.workT<=0&&this._finishTask();return}if(t.state==="walk"){t.arrived&&(t.arrived=!1,t.state="work",t.workT=t.task.work);return}const e=this.gh.rows.find(r=>r.crop.ripe),i=this.garden.plots.filter(r=>r.weeds>0).sort((r,o)=>o.weeds-r.weeds)[0];let s=null;if(this.forceWeed)this.forceWeed=!1,i&&(s={type:"weeding",label:`清理 ${i.id} 号地块杂草`,plot:i.id,x:i.x,z:i.z+2.2,work:.3});else if(e)s={type:"harvest",label:`采收第 ${e.i} 行成熟番茄`,row:e.i,x:e.x,z:e.z+2.4,work:.35};else if(i&&this.warnedWeeds)s={type:"weeding",label:`清理 ${i.id} 号地块杂草`,plot:i.id,x:i.x,z:i.z+2.2,work:.3};else if(this.simHoursTotal>=this.nextInspectAt){const r=Df[this.inspectIdx%Df.length];this.inspectIdx++,this.nextInspectAt=this.simHoursTotal+Sn(5,9),s={type:"inspect",label:`巡检${r.name}`,x:r.x,z:r.z+1.6,work:.25}}else{const r=If[this.worker.patrolIdx%If.length];s={type:"patrol",label:"园区环线巡逻",x:r.x,z:r.z,work:.06}}s&&(t.task=s,t.targetX=s.x,t.targetZ=s.z,t.state="walk",s.type!=="patrol"&&this.pushEvent(`园丁出发：${s.label}`,"info"))},_finishTask(){const n=this.worker,t=n.task;if(n.state="idle",n.task=null,!!t){if(t.type==="patrol"){n.patrolIdx++;return}if(t.type==="harvest"){const e=Math.round(Sn(8,15));this.stats.todayYield+=e,this.stats.totalYield+=e;const i=this.gh.rows.find(s=>s.i===t.row);i&&i.crop.reset(.01),this.pushEvent(`采收完成：第 ${t.row} 行番茄 +${e}kg，已重新补苗`,"ok")}else if(t.type==="weeding"){const e=this.garden.plots.find(s=>s.id===t.plot);e&&(e.weeds=Math.max(0,e.weeds-3));const i=this.garden.plots.reduce((s,r)=>s+r.weeds,0);this.pushEvent(`除草完成：${t.plot} 号地块已清理，园区剩余杂草 ${i} 株`,"ok")}else t.type==="inspect"&&(Math.random()<.18?this.pushEvent(`巡检发现${t.label.replace("巡检","")}通信不稳，已生成告警工单`,"warn"):this.pushEvent(`${t.label}巡检完成，设备运行正常`,"ok"))}},_meters(n){const t=this.gh,e=this.factory;this.stats.power+=n*(4+(t.lightsOn?18:0)+(t.fansOn?6:0)+(t.irrigating?3:0)+(this.garden.sprinklersOn?5:0)+(e.lightsOn?25:0)+(e.fansOn?8:0)+(e.nutrientOn?4:0)+(this.garden.bugsOn?1:0)),this.stats.water+=n*((t.irrigating?3:0)+(this.garden.sprinklersOn?5:0)+(e.nutrientOn?2:0));const i=Math.floor(this.simHoursTotal);i!==this.lastHourBucket&&(this.lastHourBucket=i,this.series.power24.push(Math.round(this.stats.power/Math.max(1,this.time.hour)*1)),this.series.water24.push(Math.round(this.stats.water)),this.series.power24.length>24&&this.series.power24.shift(),this.series.water24.length>24&&this.series.water24.shift())},getSnapshot(){const n=this.gh,t=this.env,e=this.garden.plots.reduce((s,r)=>s+r.weeds,0),i=this.garden.plots.filter(s=>s.claimed);return{clock:this.time.clock,dayStr:this.time.dayStr,speed:this.time.speed,paused:this.time.paused,weather:this.weather,env:{temp:t.temp,humidity:t.humidity,lux:t.lux,co2:t.co2,soil:t.soil},gh:{temp:n.temp,humidity:n.humidity,shadeDeploy:n.shadeDeploy,shadeMode:n.shadeMode,lightsOn:n.lightsOn,fansOn:n.fansOn,irrigating:n.irrigating,rows:n.rows.map(s=>({i:s.i,stage:s.crop.stageName,g:s.crop.g,ripe:s.crop.ripe}))},garden:{sprinklersOn:this.garden.sprinklersOn,bugsOn:this.garden.bugsOn,weeds:e,claimed:i.length,total:this.garden.plots.length,ripeCount:i.filter(s=>s.crop.ripe).length},factory:{...this.factory},soilSensor:{...this.soilSensor},devices:{sensors:{run:117+(n.lightsOn?1:0),idle:1,warn:n.irrigating?2:1,off:2},controls:{run:80+(n.fansOn?2:0)+(this.factory.fansOn?1:0)+(this.factory.nutrientOn?1:0),idle:3,warn:1,off:2}},stats:{...this.stats,todayYield:Math.round(this.stats.todayYield)},series:{power24:[...this.series.power24],water24:[...this.series.water24],yield7:[...this.series.yield7]},events:this.events.slice(0,40),worker:{state:this.worker.state,task:this.worker.task?this.worker.task.label:null},manual:{...this.manual},rules:ae,stages:Jp}}};Be.init();const q=Ia({snap:Be.getSnapshot(),view:"overview",tour:!1,video:!1,surCam:"01",patrol:!1,nearId:null,modal:null,speeds:tm,speedLabels:em});let dn=null;function i1(n){dn=n}function nm(n){q.patrol&&Ea(),q.view=n,dn&&dn.setView(n)}function wa(){q.patrol&&Ea(),q.tour=!q.tour,dn&&dn.setTour(q.tour)}function Ea(){q.patrol=!q.patrol,dn&&dn.setPatrolMode(q.patrol),q.patrol||(q.nearId=null,q.modal=null)}function s1(n){q.nearId=n,n||(q.modal=null)}function im(n){q.modal=n}function fs(){q.modal=null}function Uf(){q.video=!q.video}function r1(n){q.surCam=n,dn&&dn.setSurCam(n)}function o1(n){dn&&dn.setSurveillance(n,q.surCam)}function a1(){dn&&dn.stopSurveillance()}function Nf(){dn&&dn.setView(q.view)}function sm(n){Be.setSpeed(n)}function dr(){Be.togglePause()}function Zs(){Be.ackAlerts()}function Of(){Be.dispatchWeeding()}function rm(n,t){const e=Be.manual[n];e===null?Be.setManual(n,!t):e===!0?Be.setManual(n,!1):Be.setManual(n,null)}let om=null;function l1(){om=setInterval(()=>{q.snap=Be.getSnapshot()},200)}function c1(){clearInterval(om)}const Ff={type:"change"},Cu={type:"start"},am={type:"end"},Zo=new _u,Bf=new Hi,u1=Math.cos(70*nr.DEG2RAD),He=new F,mn=2*Math.PI,Ee={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Vl=1e-6;class h1 extends _x{constructor(t,e=null){super(t,e),this.state=Ee.NONE,this.enabled=!0,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qs.ROTATE,MIDDLE:Qs.DOLLY,RIGHT:Qs.PAN},this.touches={ONE:qs.ROTATE,TWO:qs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Ms,this._lastTargetPosition=new F,this._quat=new Ms().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new rf,this._sphericalDelta=new rf,this._scale=1,this._panOffset=new F,this._rotateStart=new St,this._rotateEnd=new St,this._rotateDelta=new St,this._panStart=new St,this._panEnd=new St,this._panDelta=new St,this._dollyStart=new St,this._dollyEnd=new St,this._dollyDelta=new St,this._dollyDirection=new F,this._mouse=new St,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=d1.bind(this),this._onPointerDown=f1.bind(this),this._onPointerUp=p1.bind(this),this._onContextMenu=M1.bind(this),this._onMouseWheel=_1.bind(this),this._onKeyDown=v1.bind(this),this._onTouchStart=x1.bind(this),this._onTouchMove=y1.bind(this),this._onMouseDown=m1.bind(this),this._onMouseMove=g1.bind(this),this._interceptControlDown=S1.bind(this),this._interceptControlUp=w1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ff),this.update(),this.state=Ee.NONE}update(t=null){const e=this.object.position;He.copy(e).sub(this.target),He.applyQuaternion(this._quat),this._spherical.setFromVector3(He),this.autoRotate&&this.state===Ee.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=mn:i>Math.PI&&(i-=mn),s<-Math.PI?s+=mn:s>Math.PI&&(s-=mn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(He.setFromSpherical(this._spherical),He.applyQuaternion(this._quatInverse),e.copy(this.target).add(He),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=He.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const u=new F(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(a),this.object.updateMatrixWorld(),o=He.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Zo.origin.copy(this.object.position),Zo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Zo.direction))<u1?this.object.lookAt(this.target):(Bf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Zo.intersectPlane(Bf,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Vl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Vl||this._lastTargetPosition.distanceToSquared(this.target)>Vl?(this.dispatchEvent(Ff),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?mn/60*this.autoRotateSpeed*t:mn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){He.setFromMatrixColumn(e,0),He.multiplyScalar(-t),this._panOffset.add(He)}_panUp(t,e){this.screenSpacePanning===!0?He.setFromMatrixColumn(e,1):(He.setFromMatrixColumn(e,0),He.crossVectors(this.object.up,He)),He.multiplyScalar(t),this._panOffset.add(He)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;He.copy(s).sub(this.target);let r=He.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(mn*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-mn*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(mn*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-mn*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new St,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function f1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function d1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function p1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(am),this.state=Ee.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function m1(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Qs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ee.DOLLY;break;case Qs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ee.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ee.ROTATE}break;case Qs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ee.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ee.PAN}break;default:this.state=Ee.NONE}this.state!==Ee.NONE&&this.dispatchEvent(Cu)}function g1(n){switch(this.state){case Ee.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ee.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ee.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function _1(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ee.NONE||(n.preventDefault(),this.dispatchEvent(Cu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(am))}function v1(n){this.enabled!==!1&&this._handleKeyDown(n)}function x1(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case qs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Ee.TOUCH_ROTATE;break;case qs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Ee.TOUCH_PAN;break;default:this.state=Ee.NONE}break;case 2:switch(this.touches.TWO){case qs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ee.TOUCH_DOLLY_PAN;break;case qs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ee.TOUCH_DOLLY_ROTATE;break;default:this.state=Ee.NONE}break;default:this.state=Ee.NONE}this.state!==Ee.NONE&&this.dispatchEvent(Cu)}function y1(n){switch(this._trackPointer(n),this.state){case Ee.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ee.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ee.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ee.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ee.NONE}}function M1(n){this.enabled!==!1&&n.preventDefault()}function S1(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function w1(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class ba extends ze{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new St(.5,.5),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this}}const Ws=new F,zf=new ve,kf=new ve,Hf=new F,Vf=new F;class E1{constructor(t={}){const e=this;let i,s,r,o;const a={objects:new WeakMap},l=t.element!==void 0?t.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.getSize=function(){return{width:i,height:s}},this.render=function(m,_){m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),zf.copy(_.matrixWorldInverse),kf.multiplyMatrices(_.projectionMatrix,zf),c(m,m,_),d(m)},this.setSize=function(m,_){i=m,s=_,r=i/2,o=s/2,l.style.width=m+"px",l.style.height=_+"px"};function u(m){m.isCSS2DObject&&(m.element.style.display="none");for(let _=0,g=m.children.length;_<g;_++)u(m.children[_])}function c(m,_,g){if(m.visible===!1){u(m);return}if(m.isCSS2DObject){Ws.setFromMatrixPosition(m.matrixWorld),Ws.applyMatrix4(kf);const p=Ws.z>=-1&&Ws.z<=1&&m.layers.test(g.layers)===!0,E=m.element;E.style.display=p===!0?"":"none",p===!0&&(m.onBeforeRender(e,_,g),E.style.transform="translate("+-100*m.center.x+"%,"+-100*m.center.y+"%)translate("+(Ws.x*r+r)+"px,"+(-Ws.y*o+o)+"px)",E.parentNode!==l&&l.appendChild(E),m.onAfterRender(e,_,g));const M={distanceToCameraSquared:h(g,m)};a.objects.set(m,M)}for(let p=0,E=m.children.length;p<E;p++)c(m.children[p],_,g)}function h(m,_){return Hf.setFromMatrixPosition(m.matrixWorld),Vf.setFromMatrixPosition(_.matrixWorld),Hf.distanceToSquared(Vf)}function f(m){const _=[];return m.traverseVisible(function(g){g.isCSS2DObject&&_.push(g)}),_}function d(m){const _=f(m).sort(function(p,E){if(p.renderOrder!==E.renderOrder)return E.renderOrder-p.renderOrder;const M=a.objects.get(p).distanceToCameraSquared,v=a.objects.get(E).distanceToCameraSquared;return M-v}),g=_.length;for(let p=0,E=_.length;p<E;p++)_[p].element.style.zIndex=g-p}}}class b1{constructor(t){this.container=t,this.scene=new Av,this.camera=new gn(55,t.clientWidth/t.clientHeight,.1,1200),this.camera.position.set(78,58,92),this.renderer=new Zp({antialias:!0}),this.renderer.setSize(t.clientWidth,t.clientHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=hp,this.renderer.toneMapping=lu,this.renderer.toneMappingExposure=1.05,t.appendChild(this.renderer.domElement),this.labelRenderer=new E1,this.labelRenderer.setSize(t.clientWidth,t.clientHeight),Object.assign(this.labelRenderer.domElement.style,{position:"absolute",top:"0",left:"0",pointerEvents:"none"}),t.appendChild(this.labelRenderer.domElement),this.controls=new h1(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.maxPolarAngle=Math.PI*.49,this.controls.minDistance=4,this.controls.maxDistance=220,this.controls.target.set(0,2,0),this._fly=null,this.controls.addEventListener("start",()=>{this._fly=null}),window.addEventListener("resize",()=>this._resize())}_resize(){const t=this.container.clientWidth,e=this.container.clientHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.labelRenderer.setSize(t,e)}flyTo(t,e,i=1.6,s=null){this._fly={t:0,duration:i,onDone:s,fromPos:this.camera.position.clone(),toPos:new F(...t),fromTarget:this.controls.target.clone(),toTarget:new F(...e)}}update(t){if(this._fly){const e=this._fly;e.t=Math.min(1,e.t+t/e.duration);const i=e.t<.5?2*e.t*e.t:1-(-2*e.t+2)**2/2;this.camera.position.lerpVectors(e.fromPos,e.toPos,i),this.controls.target.lerpVectors(e.fromTarget,e.toTarget,i),e.t>=1&&(this._fly=null,e.onDone&&e.onDone())}this.controls.enabled&&this.controls.update()}render(){this.renderer.render(this.scene,this.camera),this.labelRenderer.render(this.scene,this.camera)}}const Ir=(n,t,e)=>Math.max(t,Math.min(e,n));function yn(n,t,e,i){return{x0:n-.3,x1:t+.3,z0:e-.3,z1:i+.3}}const T1=[yn(-40.4,-9.6,-8.4,-8.4),yn(-40.4,-26.4,8.4,8.4),yn(-23.6,-9.6,8.4,8.4),yn(-40.4,-40.4,-8.4,8.4),yn(-9.6,-9.6,-8.4,8.4),yn(-38,-12,-32,-32),yn(-38,-12,-20,-20),yn(-38,-38,-32,-20),yn(-12,-12,-32,-20),yn(35,61,-24.5,-24.5),yn(35,61,-11.5,-11.5),yn(35,35,-24.5,-11.5),yn(61,61,-24.5,-11.5)];class A1{constructor({mgr:t,workerMesh:e,workerPos:i,dom:s,onInteract:r,onEscape:o}){this.mgr=t,this.workerMesh=e,this.pos=i,this.onInteract=r,this.onEscape=o,this._dom=s,this.active=!1,this.blocked=!1,this.moving=!1,this.yaw=0,this.pitch=.42,this.dist=6.5,this.keys=new Set,this._dragging=!1,this._camInit=!1,this._down=a=>{this.active&&(a.isComposing||(this.keys.add(a.code),a.code==="KeyE"&&!this.blocked&&this.onInteract(),a.code==="Escape"&&this.onEscape(),a.code.startsWith("Arrow")&&a.preventDefault()))},this._up=a=>this.keys.delete(a.code),this._blur=()=>this.keys.clear(),this._mdown=a=>{this.active&&a.button===0&&(this._dragging=!0)},this._mup=()=>{this._dragging=!1},this._mmove=a=>{!this.active||!this._dragging||(this.yaw-=a.movementX*.005,this.pitch=Ir(this.pitch+a.movementY*.004,.15,.9))},window.addEventListener("keydown",this._down),window.addEventListener("keyup",this._up),window.addEventListener("blur",this._blur),s.addEventListener("mousedown",this._mdown),window.addEventListener("mouseup",this._mup),window.addEventListener("mousemove",this._mmove)}begin(){const t=this.pos.x-this.mgr.camera.position.x,e=this.pos.z-this.mgr.camera.position.z;this.yaw=Math.atan2(t,e),this._camInit=!1,this.active=!0}update(t){if(!this.active)return;const e=this.mgr.camera,i=this.mgr.controls.target;let s=0,r=0;this.blocked||((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(r+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(r-=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(s-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(s+=1));const a=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")?6.2:2.4;if(this.moving=(s!==0||r!==0)&&!this.blocked,this.moving){const p=Math.sin(this.yaw),E=Math.cos(this.yaw),M=Math.cos(this.yaw),v=-Math.sin(this.yaw),U=Math.hypot(s,r),P=(p*r+M*s)/U,T=(E*r+v*s)/U;this.pos.x=Ir(this.pos.x+P*a*t,-150,150),this.pos.z=Ir(this.pos.z+T*a*t,-150,150),this._collide(.5),this.workerMesh.rotation.y=Math.atan2(P,T)}const l=Math.cos(this.pitch),u=Math.sin(this.pitch),c=Math.sin(this.yaw)*l,h=Math.cos(this.yaw)*l,f=u,d=this.pos.x,m=1.45,_=this.pos.z,g=[d-c*this.dist,Math.max(.8,m+f*this.dist),_-h*this.dist];if(!this._camInit)e.position.set(...g),i.set(d,m,_),this._camInit=!0;else{const p=1-Math.exp(-t*10);e.position.x+=(g[0]-e.position.x)*p,e.position.y+=(g[1]-e.position.y)*p,e.position.z+=(g[2]-e.position.z)*p,i.x+=(d-i.x)*p,i.y+=(m-i.y)*p,i.z+=(_-i.z)*p}e.lookAt(d,m,_)}_collide(t){const e=this.pos;for(const i of T1){const s=Ir(e.x,i.x0,i.x1),r=Ir(e.z,i.z0,i.z1),o=e.x-s,a=e.z-r,l=o*o+a*a;if(l<t*t)if(l>1e-6){const u=Math.sqrt(l);e.x=s+o/u*t,e.z=r+a/u*t}else{const u=e.x-i.x0,c=i.x1-e.x,h=e.z-i.z0,f=i.z1-e.z,d=Math.min(u,c,h,f);d===u?e.x=i.x0-t:d===c?e.x=i.x1+t:d===h?e.z=i.z0-t:e.z=i.z1+t}}}destroy(){window.removeEventListener("keydown",this._down),window.removeEventListener("keyup",this._up),window.removeEventListener("blur",this._blur),window.removeEventListener("mouseup",this._mup),window.removeEventListener("mousemove",this._mmove),this._dom.removeEventListener("mousedown",this._mdown)}}function C1(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ge;let u=0;for(let c=0;c<n.length;++c){const h=n[c];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,d,c),u+=d}}if(e){let c=0;const h=[];for(let f=0;f<n.length;++f){const d=n[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+c);c+=n[f].attributes.position.count}l.setIndex(h)}for(const c in r){const h=Gf(r[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(const c in o){const h=o[c][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<h;++f){const d=[];for(let _=0;_<o[c].length;++_)d.push(o[c][_][f]);const m=Gf(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}return l}function Gf(n){let t,e,i,s=-1,r=0;for(let u=0;u<n.length;++u){const c=n[u];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}const o=new t(r),a=new An(o,e,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const h=l/e;for(let f=0,d=c.count;f<d;f++)for(let m=0;m<e;m++){const _=c.getComponent(f,m);a.setComponent(f+h,m,_)}}else o.set(c.array,l);l+=c.count*e}return s!==void 0&&(a.gpuType=s),a}class R1{constructor(t){this.scene=t;const e=new je(500,32,16),i=new Ci({side:hn,depthWrite:!1,uniforms:{uTop:{value:new Ft("#4a8fd4")},uBottom:{value:new Ft("#cfe3ee")},uSunDir:{value:new F(0,1,0)},uSunColor:{value:new Ft("#fff2cc")}},vertexShader:`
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
        }`});this.dome=new ut(e,i),t.add(this.dome),this.sun=new sf(16777215,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);const s=this.sun.shadow.camera;s.left=-90,s.right=90,s.top=90,s.bottom=-90,s.near=10,s.far=300,this.sun.shadow.bias=-6e-4,t.add(this.sun),t.add(this.sun.target),this.moon=new sf(9417945,0),this.moon.position.set(-60,80,-40),t.add(this.moon),this.hemi=new fx(12573162,3824186,.6),t.add(this.hemi),this.ambient=new mx(16777215,.18),t.add(this.ambient);const r=new Ge,o=[];for(let u=0;u<400;u++){const c=Math.random()*Math.PI*2,h=400,f=60+Math.random()*330;o.push(Math.cos(c)*h*(.4+Math.random()*.6),f,Math.sin(c)*h*(.4+Math.random()*.6))}r.setAttribute("position",new xe(o,3)),this.stars=new Gc(r,new ya({color:16777215,size:1.4,transparent:!0,opacity:0,sizeAttenuation:!0})),t.add(this.stars);const a=new Ge,l=[];for(let u=0;u<1400;u++)l.push(Mn(-140,140),Mn(0,60),Mn(-140,140));a.setAttribute("position",new xe(l,3)),this.rain=new Gc(a,new ya({color:10470621,size:.35,transparent:!0,opacity:0})),t.add(this.rain),t.fog=new vu(13624302,.0032),this.cloudMat=new Rt({color:16054266,roughness:1,transparent:!0,opacity:.72,flatShading:!0,fog:!1}),this.clouds=[];for(let u=0;u<9;u++){const c=[],h=3+u%3;for(let _=0;_<h;_++){const g=new fo(Mn(6,10),1);g.scale(1,Mn(.38,.6),Mn(.7,1)),g.translate(Mn(-14,14),Mn(-2,3),Mn(-7,7)),c.push(g)}const f=new ut(C1(c),this.cloudMat);c.forEach(_=>_.dispose());const d=u/9*Math.PI*2+Mn(0,.5),m=Mn(140,250);f.position.set(Math.cos(d)*m,Mn(58,95),Math.sin(d)*m),f.userData.vx=Mn(.8,2.4),t.add(f),this.clouds.push(f)}this._cClear=new Ft(16054266),this._cOver=new Ft(9148065),this._hemiSun=new Ft(12573162),this._hemiGray=new Ft(8950428),this._cDayTop=new Ft("#4a8fd4"),this._cDayBot=new Ft("#cfe3ee"),this._cDuskTop=new Ft("#2b3a66"),this._cDuskBot=new Ft("#f0a860"),this._cNightTop=new Ft("#050a18"),this._cNightBot=new Ft("#101c30"),this._cOverTop=new Ft("#5b6672"),this._cOverBot=new Ft("#aeb8bf"),this._tmp=new Ft}update(t,e){const i=(t-6)/12,s=Math.sin(Math.PI*Ur(i)),r=Ur(s*2.2),o=-.6+i*1.2,a=new F(Math.cos(o*Math.PI)*.7,Math.max(s,.02),Math.sin(o*Math.PI)*.7).normalize();this.sun.position.copy(a).multiplyScalar(140),this.sun.target.position.set(0,0,0);const l=e==="rain"?.25:e==="cloudy"?.55:1;this.sun.intensity=r*3.2*l;const u=1-Ur(s*3);this.sun.color.setRGB(1,1-u*.35,1-u*.65),this.moon.intensity=(1-r)*.35,this.hemi.intensity=.12+r*.55*l,this.ambient.intensity=.1+(1-r)*.06;const c=this.dome.material.uniforms,h=Ur(1-r*1.6),f=Ur(u)*(1-h);e==="rain"||e==="cloudy"?(c.uTop.value.copy(this._cOverTop),c.uBottom.value.copy(this._cOverBot)):(c.uTop.value.copy(this._cDayTop).lerp(this._cNightTop,h).lerp(this._cDuskTop,f*.7),c.uBottom.value.copy(this._cDayBot).lerp(this._cNightBot,h).lerp(this._cDuskBot,f*.8)),c.uSunDir.value.copy(a),c.uSunColor.value.setRGB(1,.85-u*.3,.6-u*.3),this.stars.material.opacity=h*.9,this.rain.material.opacity=e==="rain"?.55:0;const d=e==="rain"?.85:e==="cloudy"?.6:0;this.scene.fog.density=e==="rain"?.0065:e==="cloudy"?.0045:.0032,this.cloudMat.color.copy(this._cClear).lerp(this._cOver,d),this.cloudMat.opacity=d>0?.92:.72,this.hemi.color.copy(this._hemiSun).lerp(this._hemiGray,d);const m=this._tmp.copy(c.uBottom.value);return P1(this.scene,m),{daylight:r,night:h}}updateRain(t){for(const i of this.clouds)i.position.x+=i.userData.vx*t,i.position.x>290&&(i.position.x=-290);if(this.rain.material.opacity<=0)return;const e=this.rain.geometry.attributes.position;for(let i=0;i<e.count;i++){let s=e.getY(i)-t*28;s<0&&(s=60),e.setY(i,s)}e.needsUpdate=!0}}function P1(n,t){n.fog.color.copy(t)}function Ur(n){return Math.max(0,Math.min(1,n))}function Mn(n,t){return n+Math.random()*(t-n)}const ce=(n,t)=>n+Math.random()*(t-n),L1=[[-41,-9,-9,9],[-39,-11,-33,-19],[34,62,-25,-11],[-85,95,25,39],[-7,3,-53,41],[-8,64,4,12]];function Gl(n,t,e=.8){return(n-66)**2+(t-46)**2<(13.5+e)**2?!0:L1.some(([i,s,r,o])=>n>i-e&&n<s+e&&t>r-e&&t<o+e)}function D1(n){const t=[],e=new ze,i=new Ft,s=new Ue(320,320,64,64),r=s.attributes.position,o=new Float32Array(r.count*3),a=new Ft(4354106),l=new Ft(6132050),u=new Ft;for(let at=0;at<r.count;at++){const ft=r.getX(at),gt=r.getY(at),Et=(Math.sin(ft*.07)*Math.cos(gt*.055)+Math.sin(ft*.021+gt*.033))*.25+.5;u.copy(a).lerp(l,Math.max(0,Math.min(1,Et+ce(-.12,.12)))),o[at*3]=u.r,o[at*3+1]=u.g,o[at*3+2]=u.b}s.setAttribute("color",new An(o,3));const c=new ut(s,new Rt({vertexColors:!0,roughness:1}));c.rotation.x=-Math.PI/2,c.receiveShadow=!0,n.add(c);const h=new Rt({color:4155978,roughness:1});for(let at=0;at<7;at++){const ft=30+Math.random()*40,gt=new ut(new je(ft,12,8,0,Math.PI*2,0,Math.PI/2),h),Et=at/7*Math.PI*2+.4;gt.position.set(Math.cos(Et)*170,-2,Math.sin(Et)*170),gt.scale.y=.35,n.add(gt)}const f=new Rt({color:4804440,roughness:.9}),d=new ut(new Ue(170,9),f);d.rotation.x=-Math.PI/2,d.position.set(5,.03,32),d.receiveShadow=!0,n.add(d);const m=new ut(new Ue(7,90),f);m.rotation.x=-Math.PI/2,m.position.set(-2,.03,-6),m.receiveShadow=!0,n.add(m);const _=new ut(new Ue(70,6),f);_.rotation.x=-Math.PI/2,_.position.set(28,.03,8),_.receiveShadow=!0,n.add(_);const g=new Rt({color:5923176,roughness:1});for(const at of[26.9,37.1]){const ft=new ut(new Ue(172,.9),g);ft.rotation.x=-Math.PI/2,ft.position.set(5,.026,at),n.add(ft)}for(const at of[-5.9,1.9]){const ft=new ut(new Ue(.8,92),g);ft.rotation.x=-Math.PI/2,ft.position.set(at,.026,-6),n.add(ft)}const p=new Ga({color:14212579});for(let at=-78;at<86;at+=8){const ft=new ut(new Ue(3.2,.25),p);ft.rotation.x=-Math.PI/2,ft.position.set(at,.05,32),n.add(ft)}const E=new ut(new Ma(13,40),new Rt({color:3043214,roughness:.12,metalness:.55}));E.rotation.x=-Math.PI/2,E.position.set(66,.06,46),n.add(E);const M=new ut(new bu(12.6,14.2,40),new Rt({color:9080726,roughness:1}));M.rotation.x=-Math.PI/2,M.position.set(66,.04,46),n.add(M);const v=new Rt({color:1911348,roughness:.06,metalness:.5,transparent:!0,opacity:.85}),U=new pe;for(const[at,ft,gt]of[[-30,24.4,2.1],[-58,41,1.6],[16,39.4,2.4],[46,24.2,1.8],[62,-8,2.2],[8,-22,1.7],[-44,13,2],[-4,-42,1.6]]){const Et=new ut(new Ma(gt,18),v);Et.rotation.x=-Math.PI/2,Et.position.set(at,.02,ft),U.add(Et)}U.visible=!1,n.add(U);const P=[[-46,14],[-46,22],[-30,16],[-14,20],[6,12],[30,36],[38,34],[52,30],[60,20],[72,12],[-60,-10],[-55,5],[10,-18],[18,-30],[36,-38],[70,-30],[-40,-40],[0,-30],[24,20],[8,26],[-20,26],[44,20],[80,34],[-70,25],[-52,-30],[-58,-42],[-28,-50],[-80,14],[0,44],[20,45],[42,47],[52,58],[68,-48],[78,-8],[-72,4],[86,22]],T=P.length,D=new _e(.22,.32,2.2,6);D.translate(0,1.1,0);const S=new Lr(D,new Rt({color:7031342,roughness:1}),T);S.castShadow=!0;const y=new fo(1,0),L=new Lr(y,new Rt({color:16777215,roughness:1,flatShading:!0}),T*3);L.castShadow=!0;const N=[.31,.34,.29];for(let at=0;at<T;at++){const[ft,gt]=P[at],Et=ce(.8,1.5);e.position.set(ft,0,gt),e.rotation.set(0,ce(0,Math.PI),0),e.scale.setScalar(Et),e.updateMatrix(),S.setMatrixAt(at,e.matrix);for(let R=0;R<3;R++)e.position.set(ft+ce(-.6,.6)*Et,(2.4+R*.9)*Et,gt+ce(-.6,.6)*Et),e.rotation.set(ce(-.2,.2),ce(0,Math.PI),ce(-.2,.2)),e.scale.setScalar((1.5-R*.35)*Et),e.updateMatrix(),L.setMatrixAt(at*3+R,e.matrix),i.setHSL(N[R]+ce(-.02,.02),ce(.35,.5),ce(.24,.36)),L.setColorAt(at*3+R,i)}S.instanceMatrix.needsUpdate=!0,L.instanceMatrix.needsUpdate=!0,n.add(S,L);const B=new Lr(new fo(.5,0),new Rt({color:16777215,roughness:1,flatShading:!0}),80);B.castShadow=!0;let $=0,Q=0;for(;$<80&&Q++<4e3;){const at=ce(-96,104),ft=ce(-58,56);Gl(at,ft,.4)||(e.position.set(at,ce(.2,.35),ft),e.rotation.set(0,ce(0,Math.PI),0),e.scale.set(ce(.7,1.7),ce(.5,1.1),ce(.7,1.7)),e.updateMatrix(),B.setMatrixAt($,e.matrix),i.setHSL(ce(.28,.36),ce(.35,.52),ce(.16,.26)),B.setColorAt($,i),$++)}B.count=$,n.add(B);const J=new Ue(.15,.62);J.translate(0,.31,0);const tt=new Lr(J,new Rt({color:16777215,roughness:1,side:Un}),3e3);let X=0;for(Q=0;X<3e3&&Q++<6e4;){const at=ce(-100,108),ft=ce(-64,60);Gl(at,ft)||(e.position.set(at,0,ft),e.rotation.set(ce(-.1,.1),ce(0,Math.PI),0),e.scale.setScalar(ce(.6,1.35)),e.updateMatrix(),tt.setMatrixAt(X,e.matrix),i.setHSL(ce(.25,.33),ce(.42,.6),ce(.22,.38)),tt.setColorAt(X,i),X++)}tt.count=X,n.add(tt);const pt=[15913788,15234155,13208537,15791352,15902298],_t=new Lr(new je(.075,6,5),new Rt({color:16777215,roughness:.7}),220);let xt=0;for(Q=0;xt<220&&Q++<2e4;){const at=ce(-96,104),ft=ce(-58,56);Gl(at,ft)||(e.position.set(at,ce(.12,.4),ft),e.rotation.set(0,0,0),e.scale.setScalar(ce(.8,1.6)),e.updateMatrix(),_t.setMatrixAt(xt,e.matrix),_t.setColorAt(xt,i.setHex(pt[xt%pt.length])),xt++)}_t.count=xt,n.add(_t);const It=new pe,te=new Rt({color:15265007,roughness:.8}),ct=new Rt({color:2764598,roughness:.6,metalness:.4});for(const at of[-7,7]){const ft=new ut(new $t(1.4,5.4,1.4),te);ft.position.set(at,2.7,0),ft.castShadow=!0,It.add(ft);const gt=new ut(new $t(1.8,.4,1.8),te);gt.position.set(at,5.6,0),It.add(gt);for(let Et=0;Et<2;Et++){const R=new ut(new $t(.12,.3,6.4),ct);R.position.set(at*.35,1+Et*2.4,0),It.add(R)}}for(const at of[-1,1]){const ft=new ut(new $t(16,3.2,.7),te);ft.position.set(at*15.5,1.6,0),ft.castShadow=!0,It.add(ft)}It.position.set(-2,0,36.6),n.add(It);const ht=new Rt({color:3159613,roughness:.6}),Tt=new Rt({color:1366,emissive:16771504,emissiveIntensity:0});for(const[at,ft]of[[-40,28],[-16,28],[12,28],[40,28],[64,28],[-2,12],[-2,-8],[-2,-26]]){const gt=new pe,Et=new ut(new _e(.12,.16,4.6,6),ht);Et.position.y=2.3,gt.add(Et);const R=new ut(new je(.3,10,8),Tt.clone());R.position.y=4.7,gt.add(R),gt.position.set(at,0,ft),n.add(gt),t.push(R)}return{lamps:t,ground:c,roadMat:f,puddles:U,lampNight:!0}}function I1(n){const t=new Rt({color:14673384,roughness:.5}),e=new Rt({color:2830648,roughness:.55}),i=new Rt({color:1915487,roughness:.3,metalness:.6}),s={anemometer:null,camDome:null},r=new pe,o=new ut(new _e(.1,.12,3.2,8),t);o.position.y=1.6,o.castShadow=!0,r.add(o);const a=new ut(new $t(.55,.8,.4),t);a.position.y=1.5,a.castShadow=!0,r.add(a);const l=new ut(new $t(.9,.05,.6),i);l.position.set(.5,2.4,0),l.rotation.z=-.5,r.add(l);const u=new pe;for(let E=0;E<4;E++){const M=new ut(new _e(.28-E*.03,.3-E*.03,.08,12),t);M.position.y=2.85+E*.12,u.add(M)}u.position.x=-.35,r.add(u);const c=new pe;for(let E=0;E<3;E++){const M=new ut(new $t(.5,.03,.06),t);M.rotation.y=E/3*Math.PI*2;const v=new ut(new je(.07,8,6),e);v.position.set(Math.cos(E/3*Math.PI*2)*.25,0,Math.sin(E/3*Math.PI*2)*.25),M.add(v),c.add(M)}c.position.set(0,3.5,0),r.add(c),s.anemometer=c,r.position.set(4,0,20),n.add(r);const h=(E,M)=>{const v=new pe,U=new ut(new _e(.09,.12,4.4,8),t);U.position.y=2.2,U.castShadow=!0,v.add(U);const P=new ut(new $t(.55,.28,.24),t);P.position.set(.25,4.3,0),P.rotation.z=-.35,v.add(P);const T=new ut(new _e(.1,.1,.08,12),e);T.position.set(.52,4.22,0),T.rotation.z=Math.PI/2-.35,v.add(T);const D=new ut(new je(.22,12,8,0,Math.PI*2,0,Math.PI/2),t);D.rotation.x=Math.PI,D.position.set(-.15,3.95,0),v.add(D);const S=new ut(new $t(.85,.05,.6),i);return S.position.set(0,3.4,-.4),S.rotation.x=-.6,v.add(S),v.position.set(E,0,M),n.add(v),D};s.camDome=h(0,30),h(31,27),h(-9,15);const f=new pe,d=new ut(new $t(6,.25,4),t);d.position.y=.12,d.receiveShadow=!0,f.add(d),[3108784,15265007,3108784].forEach((E,M)=>{const v=new ut(new _e(.8,.8,2.2,16),new Rt({color:E,roughness:.4}));v.position.set(-1.8+M*1.8,1.35,-.6),v.castShadow=!0,f.add(v);const U=new ut(new _e(.85,.85,.15,16),e);U.position.set(-1.8+M*1.8,2.5,-.6),f.add(U)});const _=new ut(new $t(1.4,1.2,1),new Rt({color:3833156,roughness:.5}));_.position.set(0,.85,1.1),_.castShadow=!0,f.add(_);const g=new Rt({color:10134701,roughness:.4,metalness:.5}),p=new ut(new _e(.07,.07,9,8),g);return p.rotation.z=Math.PI/2,p.position.set(-4.5,.35,1.1),f.add(p),f.position.set(-10,0,10),n.add(f),s}const Ve={glass:new Tu({color:13625583,transparent:!0,opacity:.2,roughness:.08,metalness:0,side:Un,depthWrite:!1}),frame:new Rt({color:13949662,roughness:.35,metalness:.75}),shade:new Rt({color:3752522,roughness:.95}),concrete:new Rt({color:12172996,roughness:.9}),channel:new Rt({color:15659764,roughness:.5}),substrate:new Rt({color:4863270,roughness:1}),stem:new Rt({color:4165434,roughness:.8}),leaf:new Rt({color:3112243,roughness:.85}),flower:new Rt({color:15913788,roughness:.6,emissive:5587968,emissiveIntensity:.2})};function Wf(n,{cx:t,cz:e,length:i,width:s,wallH:r=3.6,ridgeH:o=6.2,detail:a=!1,label:l=null,rows:u=[]}){const c=new pe;c.position.set(t,0,e),n.add(c);const h=i/2,f=s/2,d=o-r,m=f,_=Math.hypot(d,m),g=Math.atan2(d,m),p=new ut(new $t(i+.6,.35,s+.6),Ve.concrete);p.position.y=.17,p.receiveShadow=!0,c.add(p);for(const L of[-h,h]){const N=new kp;N.moveTo(-f,0),N.lineTo(f,0),N.lineTo(f,r),N.lineTo(0,o),N.lineTo(-f,r),N.closePath();const B=new ut(new Eu(N,{depth:.12,bevelEnabled:!1}),Ve.glass);B.rotation.y=Math.PI/2,B.position.set(L,.35,0),c.add(B);for(const $ of[-f,0,f]){const Q=new ut(new $t(.18,r,.18),Ve.frame);Q.position.set(L,r/2+.35,$),Q.castShadow=!0,c.add(Q)}}for(const L of[-f,f]){const N=new ut(new Ue(i,r),Ve.glass);N.position.set(0,r/2+.35,L),L<0&&(N.rotation.y=Math.PI),c.add(N)}for(const L of[-1,1]){const N=new ut(new Ue(i,_),Ve.glass);N.position.set(0,(r+o)/2+.38,L*m/2),N.rotation.x=-Math.PI/2-L*g,c.add(N)}for(let L=-h;L<=h+.01;L+=i/8){for(const N of[-f,f]){const B=new ut(new $t(.14,r,.14),Ve.frame);B.position.set(L,r/2+.35,N),B.castShadow=!0,c.add(B)}for(const N of[-1,1]){const B=new ut(new $t(.12,.14,_),Ve.frame);B.position.set(L,(r+o)/2+.42,N*m/2),B.rotation.x=N*g,c.add(B)}}const E=new ut(new $t(i,.16,.16),Ve.frame);E.position.set(0,o+.4,0),c.add(E);for(const L of[-1,1]){const N=new ut(new $t(i,.1,.1),Ve.frame);N.position.set(0,r+d*.55+.38,L*m*.28),N.rotation.x=0,c.add(N)}const M=[];for(const L of[-1,1]){const N=new Ue(i-.4,_);N.translate(0,_/2,0);const B=new pe;B.position.set(0,r+.45,L*f),B.rotation.x=-Math.PI/2-L*g;const $=new ut(N,Ve.shade);$.scale.y=.001,B.add($),c.add(B),M.push($)}const v=new pe;for(const L of[-1.1,1.1]){const N=new ut(new $t(.16,2.6,.16),Ve.frame);N.position.set(L,1.3,0),v.add(N)}const U=new ut(new $t(2.5,.16,.16),Ve.frame);U.position.y=2.6,v.add(U);const P=new ut(new Ue(2,2.4),new Tu({color:10470612,transparent:!0,opacity:.5,roughness:.1,side:Un}));P.position.set(0,1.25,0),v.add(P),v.position.set(0,.35,f+.05),c.add(v);const T={group:c,shades:M,lightsOn:0,fans:[],lightBars:[],pointLights:[],plants:[],rows:[],dripLines:[],substrateMats:[]};if(a){for(const ft of u){const gt=ft.x-t,Et=new ut(new $t(.8,.28,13),Ve.channel);Et.position.set(gt,.78,0),Et.castShadow=!0,c.add(Et);for(const et of[-6,6]){const K=new ut(new $t(.1,.6,.1),Ve.frame);K.position.set(gt,.5,et),c.add(K)}const R=Ve.substrate.clone(),C=new ut(new $t(.6,.1,12.8),R);C.position.set(gt,.95,0),c.add(C),T.substrateMats.push(R);const O=new ut(new _e(.03,.03,12.8,6),new Rt({color:3116976,roughness:.4}));O.rotation.x=Math.PI/2,O.position.set(gt+.5,1.05,0),c.add(O),T.dripLines.push(O);const w=new Rt({color:14540253,emissive:16773328,emissiveIntensity:0}),j=new ut(new $t(.16,.08,12.6),w);j.position.set(gt,3.15,0),c.add(j),T.lightBars.push(w);const k=[];for(let et=0;et<10;et++){const K=-6+et*1.34,ot=new pe;ot.position.set(gt,1,K);const V=new ut(new _e(.035,.05,1,6),Ve.stem);ot.add(V);const b=[];for(let G=0;G<3;G++){const nt=new ut(new je(.3,8,6),Ve.leaf);nt.scale.set(1,.35,1),nt.position.set(G%2?.22:-.22,0,(G-1)*.3),ot.add(nt),b.push(nt)}const x=[];for(let G=0;G<2;G++){const nt=new ut(new je(.06,6,5),Ve.flower);nt.position.set(.15-G*.3,0,.2-G*.4),nt.visible=!1,ot.add(nt),x.push(nt)}const z=[];for(let G=0;G<4;G++){const nt=new Rt({color:4165434,roughness:.4}),it=new ut(new je(.12,8,6),nt),yt=G/4*Math.PI*2;it.position.set(Math.cos(yt)*.22,0,Math.sin(yt)*.22),it.visible=!1,ot.add(it),z.push({mesh:it,mat:nt,seed:Math.random()})}c.add(ot),k.push({plant:ot,stem:V,leaves:b,fruits:z,flowers:x,row:ft})}T.plants.push({row:ft,plants:k})}for(const ft of[-i/3,0,i/3]){const gt=new pe,Et=new ut(new Sa(.55,.12,8,20),Ve.frame);gt.add(Et);const R=new ut(new _e(.12,.12,.2,10),new Rt({color:3159613}));R.rotation.x=Math.PI/2,gt.add(R);const C=new pe;for(let O=0;O<5;O++){const w=new ut(new $t(.42,.14,.03),new Rt({color:5594984}));w.position.set(Math.cos(O/5*Math.PI*2)*.26,Math.sin(O/5*Math.PI*2)*.26,0),w.rotation.z=O/5*Math.PI*2,w.rotation.x=.5,C.add(w)}gt.add(C),gt.position.set(ft,o-1.1,0),c.add(gt),T.fans.push(C)}for(const ft of[-i/4,i/4]){const gt=new nf(16771520,0,20,1.8);gt.position.set(ft,3,0),c.add(gt),T.pointLights.push(gt);const Et=new nf(9417945,0,18,2);Et.position.set(ft,2.6,0),c.add(Et),T.secLights=T.secLights||[],T.secLights.push(Et)}const L=new ut(new $t(.7,1,.25),new Rt({color:14673384,roughness:.5}));L.position.set(h-3,1.6,f-.2),c.add(L);const N=new ut(new je(.07,8,6),new Rt({color:3530913,emissive:3530913,emissiveIntensity:1}));N.position.set(h-3,2.2,f-.08),c.add(N),T.led=N;const B=new pe;B.position.set(-10.4,0,-4.2),c.add(B);const $=new ut(new _e(.035,.045,1.05,8),new Rt({color:13949662,roughness:.4,metalness:.6}));$.position.y=.52,B.add($);const Q=new ut(new $t(.36,.46,.14),new Rt({color:15913788,roughness:.55}));Q.position.y=1.28,Q.castShadow=!0,B.add(Q);const J=new Rt({color:532504,emissive:4973492,emissiveIntensity:1.1}),tt=new ut(new Ue(.28,.22),J);tt.position.set(0,1.32,.072),B.add(tt);const X=new ut(new je(.045,8,6),new Rt({color:1127202,emissive:3530913,emissiveIntensity:2}));X.position.set(0,1.56,.05),B.add(X);const pt=new ut(new _e(.025,.032,1.6,6),new Rt({color:5924208,roughness:.4,metalness:.5}));pt.rotation.z=Math.PI/2,pt.position.set(-.95,.95,0),B.add(pt);const _t=document.createElement("div");_t.className="sensor-tag",_t.style.display="none";const xt=new ba(_t);xt.position.set(-10.4,2.15,-4.2),c.add(xt),T.sensorTag=_t,T.sensorScreen=J,T.sensorTx=X.material;const It=new ut(new Ue(i-1,s-1),new Rt({color:9936279,roughness:.95}));It.rotation.x=-Math.PI/2,It.position.y=.356,It.receiveShadow=!0,c.add(It);const te=new Rt({color:3108784,roughness:.45});for(const[ft,gt]of[[h-1.5,-f+1.7],[h-1.5,-f+3.2],[h-2.7,-f+2.4]]){const Et=new ut(new _e(.45,.45,1.05,12),te);Et.position.set(ft,.88,gt),Et.castShadow=!0,c.add(Et);const R=new ut(new Sa(.46,.03,6,14),new Rt({color:3159613,roughness:.6}));R.rotation.x=Math.PI/2,R.position.set(ft,1.2,gt),c.add(R)}const ct=new Rt({color:3833156,roughness:.7}),ht=new pe;for(const ft of[-.8,.8]){const gt=new ut(new $t(.1,1.7,.1),ct);gt.position.set(ft,.85,0),ht.add(gt)}const Tt=new ut(new $t(1.8,.1,.12),ct);Tt.position.y=1.65,ht.add(Tt);for(const[ft,gt]of[[-.5,.9],[.1,1.1],[.6,.8]]){const Et=new ut(new _e(.03,.03,gt,6),new Rt({color:7031342,roughness:.9}));Et.position.set(ft,1.65-gt/2,.02),ht.add(Et)}const at=new ut(new $t(.4,.42,.3),new Rt({color:15902298,roughness:.6}));at.position.set(.2,.21,.35),ht.add(at),ht.position.set(-h+2.4,.36,f-1),c.add(ht)}if(l){const L=document.createElement("div");L.className="scene-label";const N=document.createElement("span");N.className="dot",L.appendChild(N),L.appendChild(document.createTextNode(l));const B=new ba(L);B.position.set(0,o+2.2,0),c.add(B)}const D=new Ft(4165434),S=new Ft(14236459),y=new Ft;return T.update=(L,N,B,$=0,Q=null)=>{for(const tt of T.shades)tt.scale.y=Math.max(.001,L.shadeDeploy);T.lightsOn=nr.lerp(T.lightsOn,L.lightsOn?1:0,Math.min(1,B*4));for(const tt of T.lightBars)tt.emissiveIntensity=T.lightsOn*1.8;for(const tt of T.pointLights)tt.intensity=T.lightsOn*26;if(T.secLights)for(const tt of T.secLights)tt.intensity=$*4;const J=L.fansOn?14:0;for(const tt of T.fans)tt.rotation.z+=B*J;for(const tt of T.dripLines)tt.material.emissive.setHex(3116976),tt.material.emissiveIntensity=L.irrigating?.5+Math.sin(performance.now()/180)*.4:0;for(const tt of T.substrateMats)tt.color.lerp(new Ft(N>55?3351578:5915184),Math.min(1,B*2));if(T.led&&(T.led.material.emissiveIntensity=.6+Math.sin(performance.now()/400)*.4),T.sensorScreen&&(T.sensorScreen.emissiveIntensity=.9+Math.sin(performance.now()/500)*.3),T.sensorTx&&(T.sensorTx.emissiveIntensity=1.4+Math.sin(performance.now()/220)*1),T.sensorTag)if(Q){const tt=performance.now();if(T.sensorTag.style.display==="none"||tt-(T._tagT||0)>400){T._tagT=tt,T.sensorTag.textContent="";const X=document.createElement("b");X.textContent="土壤传感器 S-01",T.sensorTag.appendChild(X);for(const[pt,_t]of[["土温",Q.temp.toFixed(1)+"°C"],["含水",Q.moisture.toFixed(0)+"%"],["EC",Q.ec.toFixed(1)+" mS"],["pH",Q.ph.toFixed(1)]]){const xt=document.createElement("span");xt.appendChild(document.createTextNode(pt+" "));const It=document.createElement("i");It.textContent=_t,xt.appendChild(It),T.sensorTag.appendChild(xt)}}T.sensorTag.style.display=""}else T.sensorTag.style.display="none";for(const{row:tt,plants:X}of T.plants){const pt=tt.crop.g,_t=.12+pt*2.2;for(const xt of X){xt.stem.scale.y=_t,xt.stem.position.y=_t/2;const It=Math.max(.001,(pt-.05)*1.5);for(let ht=0;ht<xt.leaves.length;ht++){const Tt=xt.leaves[ht];Tt.scale.setScalar(It*(.8+ht*.12)),Tt.position.y=_t*(.45+ht*.22)}const te=pt>=.58&&pt<.8;xt.flowers.forEach(ht=>{ht.visible=te,ht.position.y=_t*.85});const ct=nr.clamp((pt-.72)/.28,0,1);for(const ht of xt.fruits){ht.mesh.visible=ct>.02;const Tt=nr.clamp((ct-.35-ht.seed*.3)/.65,0,1),at=.5+ct*(.9+ht.seed*.5);ht.mesh.scale.setScalar(at),ht.mesh.position.y=_t*(.5+ht.seed*.3),y.copy(D).lerp(S,Tt),ht.mat.color.copy(y)}}}},T}function U1(n,{cx:t,cz:e}){const i=new pe;i.position.set(t,0,e),n.add(i);const s=new Rt({color:15659507,roughness:.6}),r=new Tu({color:10469592,transparent:!0,opacity:.45,roughness:.15,metalness:.2}),o=new Rt({color:2830648,roughness:.6}),a=new ut(new $t(26,12,13),s);a.position.y=6,a.castShadow=!0,a.receiveShadow=!0,i.add(a);for(let $=-12;$<=12;$+=1.5){const Q=new ut(new $t(.18,11,.3),s);Q.position.set($,6,6.7),i.add(Q)}const l=new Rt({color:1708080,emissive:11553763,emissiveIntensity:1.4}),u=r,c=new ut(new Ue(16,7),u);c.position.set(3,6.2,6.72),i.add(c);const h=[];for(let $=0;$<4;$++){const Q=new ut(new $t(15,.12,4),l.clone());Q.position.set(3,3.4+$*1.9,4.5),i.add(Q),h.push(Q.material);const J=new ut(new $t(14.6,.5,1.6),new Rt({color:3112243,roughness:.9}));J.position.set(3,3.8+$*1.9,4.5),i.add(J)}const f=[];for(const[$,Q]of[[-8,2],[-4,2],[0,2],[-6,-2],[-2,-2]]){const J=new ut(new $t(2.4,1.2,1.8),new Rt({color:13620955,roughness:.5,metalness:.4}));J.position.set($,12.6,Q),J.castShadow=!0,i.add(J);const tt=new pe,X=new Rt({color:9082014,roughness:.5,metalness:.5});for(let pt=0;pt<3;pt++){const _t=new ut(new $t(.9,.04,.16),X);_t.rotation.y=pt*Math.PI*2/3,tt.add(_t)}tt.position.set($,13.28,Q),i.add(tt),f.push(tt)}const d=new pe;d.position.set(-15.5,0,6),i.add(d);const m=new ut(new $t(1.6,1.8,1.1),new Rt({color:14673385,roughness:.5,metalness:.3}));m.position.y=.9,m.castShadow=!0,d.add(m);const _=new Rt({color:5547494,roughness:.4,metalness:.4}),g=new ut(new _e(.08,.08,4.5,6),_);g.rotation.z=Math.PI/2,g.position.set(2.4,.5,.4),d.add(g);const p=new ut(new _e(.08,.08,3.2,6),_);p.position.set(4.5,1.6,.4),d.add(p);const E=new Rt({color:1127202,emissive:4973492,emissiveIntensity:0}),M=new ut(new je(.12,8,6),E);M.position.set(0,1.55,.6),d.add(M);const v=new ut(new $t(6,.25,3),s);v.position.set(-10,3.4,7.6),i.add(v);for(const $ of[-12.5,-7.5]){const Q=new ut(new _e(.14,.14,3.4,8),o);Q.position.set($,1.7,8.8),i.add(Q)}const U=new pe;U.position.set(-2,0,26),i.add(U);const P=new ut(new $t(20,5.4,11),r);P.position.y=2.7,U.add(P);const T=new ut(new _e(6.4,6.4,20.4,24,1,!1,0,Math.PI),s);T.rotation.z=Math.PI/2,T.rotation.y=Math.PI/2,T.scale.set(1,1,.55),T.position.y=5.4,T.castShadow=!0,U.add(T);const D=new ut(new $t(21,.3,12),new Rt({color:14212577,roughness:.8}));D.position.y=.15,U.add(D);const S=new Rt({color:16773840,emissive:16769704,emissiveIntensity:0}),y=new ut(new $t(19.4,4.6,.1),S);y.position.set(0,2.7,5.6),U.add(y);const L=document.createElement("div");L.className="scene-label";const N=document.createElement("span");N.className="dot",L.appendChild(N),L.appendChild(document.createTextNode("植物工厂"));const B=new ba(L);return B.position.set(0,15.5,0),i.add(B),{update($,Q){const J=1.2+Math.sin(performance.now()/900)*.25,tt=Q&&Q.lightsOn?1:.04;for(const X of h)X.emissiveIntensity=J*(.7+$*.6)*tt;if(Q&&Q.fansOn)for(const X of f)X.rotation.y+=.5;E.emissiveIntensity=Q&&Q.nutrientOn?2.2+Math.sin(performance.now()/300)*.8:.05,S.emissiveIntensity=$*1.6}}}function N1(n,t){const e=new pe;n.add(e);const i=new Rt({color:13225426,roughness:.8}),s=new Ft(9071178),r=new Ft(4863270),o=[];for(const _ of t){const g=new pe;g.position.set(_.x,0,_.z),e.add(g);const p=new ut(new $t(4,.4,3.2),i);p.position.y=.2,p.receiveShadow=!0,g.add(p);const E=new Rt({color:s.clone(),roughness:1}),M=new ut(new Ue(3.7,2.9),E);M.rotation.x=-Math.PI/2,M.position.y=.41,g.add(M);const v=[],U=new Rt({color:4890431,roughness:.85});for(let D=0;D<6;D++){const S=new ut(new je(.3,7,5),U);S.scale.set(1,.55,1),S.position.set(-1.4+D%3*1.4,.55,-.7+Math.floor(D/3)*1.4),g.add(S),v.push(S)}const P=[],T=new Rt({color:2907679,roughness:1});for(let D=0;D<5;D++){const S=new ut(new Su(.12,.5,5),T);S.position.set((Math.random()-.5)*3.2,.65,(Math.random()-.5)*2.4),S.visible=!1,g.add(S),P.push(S)}if(_.claimed){const D=new ut(new $t(.08,.7,.08),new Rt({color:15265007}));D.position.set(1.8,.75,1.4),g.add(D);const S=new ut(new Ue(.5,.3),new Rt({color:_.id<=12?3530913:16107627,emissive:666138,roughness:.4}));S.position.set(1.8,1.05,1.41),g.add(S)}o.push({plot:_,soilMat:E,leaves:v,weeds:P,dry:s.clone(),wet:r.clone()})}const a=[],l=new Rt({color:3108784,roughness:.4,metalness:.3});for(const[_,g]of[[12,10],[32,10],[12,28],[32,28]]){const p=new pe,E=new ut(new _e(.06,.08,.7,8),l);E.position.y=.35,p.add(E);const M=new pe;for(const T of[-1,1]){const D=new ut(new $t(.7,.05,.05),l);D.position.x=T*.35,M.add(D)}M.position.y=.75,p.add(M);const v=new Ge,U=[];for(let T=0;T<60;T++)U.push(0,0,0);v.setAttribute("position",new xe(U,3));const P=new Gc(v,new ya({color:9426162,size:.14,transparent:!0,opacity:0}));p.add(P),p.position.set(_,0,g),e.add(p),a.push({arm:M,drops:P,seed:Math.random()*100})}const u=[],c=new Rt({color:11553763,emissive:10108880,emissiveIntensity:0}),h=new Rt({color:5924208,roughness:.6,metalness:.3});for(const[_,g]of[[11,19],[33,19]]){const p=new pe,E=new ut(new _e(.05,.07,2.2,6),h);E.position.y=1.1,p.add(E);const M=new ut(new _e(.22,.14,.4,8),c.clone());M.position.y=2.35,p.add(M);const v=new ut(new je(.3,8,6),new Ga({color:13073919,transparent:!0,opacity:0}));v.position.y=2.3,p.add(v),p.position.set(_,0,g),e.add(p),u.push({head:M.material,glow:v})}const f=document.createElement("div");f.className="scene-label";const d=document.createElement("span");d.className="dot",f.appendChild(d),f.appendChild(document.createTextNode("共享菜园"));const m=new ba(f);return m.position.set(22,3.2,19),n.add(m),{update(_,g,p,E){for(const v of o){const P=.25+v.plot.crop.g*1.15;for(const T of v.leaves)T.scale.set(P,P*.55,P),T.position.y=.42+P*.28;v.soilMat.color.copy(v.dry).lerp(v.wet,nr.clamp((_-30)/45,0,1)),v.weeds.forEach((T,D)=>{T.visible=D<v.plot.weeds,T.visible&&T.scale.setScalar(.7+Math.min(v.plot.weeds,5)*.12)})}for(const v of a)if(v.arm.rotation.y+=E*(g?5:0),v.drops.material.opacity=g?.8:0,g){const U=v.drops.geometry.attributes.position,P=performance.now()/1e3+v.seed;for(let T=0;T<U.count;T++){const D=(P*1.4+T/U.count)%1,S=T/U.count*Math.PI*2+Math.floor(P)*.7,y=D*3.2;U.setX(T,Math.cos(S)*y),U.setZ(T,Math.sin(S)*y),U.setY(T,.8+D*1.6-D*D*2.4)}U.needsUpdate=!0}const M=p?1.8+Math.sin(performance.now()/500)*.5:0;for(const v of u)v.head.emissiveIntensity=M,v.glow.material.opacity=p?.25+Math.sin(performance.now()/500)*.1:0}}}const Ru=[{id:"ghCtrl",name:"温室控制箱",icon:"🎛",pos:[-13,1.6,7.8],radius:3.2,keys:["shade","lights","fans","spray"]},{id:"soilS01",name:"土壤传感器 S-01",icon:"🌱",pos:[-35.4,1.2,-4.2],radius:2.6,keys:[],readonly:!0},{id:"weather",name:"园区气象站",icon:"🌤",pos:[4,1.5,20],radius:3,keys:[],readonly:!0},{id:"fert",name:"水肥一体机",icon:"🧪",pos:[-10,1.2,10],radius:3.2,keys:["spray"]},{id:"gSpray",name:"菜园喷灌首部",icon:"💦",pos:[22,.9,19],radius:6,keys:["gardenSpray"]},{id:"bugLamp",name:"菜园灭虫灯",icon:"🪲",pos:[11,1.5,19],radius:2.5,keys:["bugs"]},{id:"factCtrl",name:"植物工厂控制柜",icon:"🏭",pos:[32.5,1.2,-12],radius:3,keys:["fLights","fFans","fNutrient"]}],O1={shade:{label:"遮阳帘",icon:"🁍",on:n=>n.gh.shadeDeploy>.5},lights:{label:"补光灯",icon:"💡",on:n=>n.gh.lightsOn},fans:{label:"风机",icon:"🌀",on:n=>n.gh.fansOn},spray:{label:"喷淋",icon:"💧",on:n=>n.gh.irrigating},gardenSpray:{label:"喷灌",icon:"💦",on:n=>n.garden.sprinklersOn},bugs:{label:"灭虫灯",icon:"🪲",on:n=>n.garden.bugsOn},fLights:{label:"LED 补光",icon:"🌈",on:n=>n.factory.lightsOn},fFans:{label:"通风空调",icon:"🌀",on:n=>n.factory.fansOn},fNutrient:{label:"营养液泵",icon:"🧪",on:n=>n.factory.nutrientOn}};function F1(n,t){switch(n){case"ghCtrl":return[["棚内温度",t.gh.temp.toFixed(1)+"°C"],["棚内湿度",t.gh.humidity.toFixed(0)+"%"],["遮阳开度",Math.round(t.gh.shadeDeploy*100)+"%"],["光照",(t.env.lux/1e3).toFixed(1)+" klux"]];case"soilS01":return[["土温",t.soilSensor.temp.toFixed(1)+"°C"],["含水",t.soilSensor.moisture.toFixed(0)+"%"],["EC",t.soilSensor.ec.toFixed(1)+" mS/cm"],["pH",t.soilSensor.ph.toFixed(1)],["电量",t.soilSensor.battery.toFixed(0)+"%"]];case"weather":return[["温度",t.env.temp.toFixed(1)+"°C"],["湿度",t.env.humidity.toFixed(0)+"%"],["光照",(t.env.lux/1e3).toFixed(1)+" klux"],["CO₂",t.env.co2.toFixed(0)+" ppm"],["天气",{sunny:"晴",cloudy:"多云",rain:"降雨"}[t.weather]]];case"fert":return[["土壤湿度",t.env.soil.toFixed(0)+"%"],["EC",t.soilSensor.ec.toFixed(1)+" mS/cm"],["今日用水",t.stats.water.toFixed(0)+" m³"],["配肥比","A:3.2 B:2.8"]];case"gSpray":return[["土壤湿度",t.env.soil.toFixed(0)+"%"],["喷头","4 组 · 轮灌"],["今日用水",t.stats.water.toFixed(0)+" m³"]];case"bugLamp":return[["灯头","2 盏 · 365nm"],["状态",t.garden.bugsOn?"夜间诱虫中":"白天待机"],["今日诱虫","约 "+(t.garden.bugsOn?240:180)+" 只"]];case"factCtrl":return[["舱温",t.factory.temp.toFixed(1)+"°C"],["LED 功率",(t.factory.lightsOn?42:0)+" kW"],["光照期","06:00–22:00"],["循环周期","2h 一轮 / 30min"]];default:return[]}}const Nr={overview:{pos:[78,58,92],target:[0,2,0]},greenhouse:{pos:[-34.5,2.1,7.2],target:[-34.5,2.6,-7]},factory:{pos:[76,15,4],target:[48,6,-14]},garden:{pos:[22,13,40],target:[22,.5,17]}},Wl={"01":{pos:[4,5,18],look:[-25,3.5,2]},"02":{pos:[31,5,27],look:[21,.8,17]}};function B1(n){const t=new pe,e=new Rt({color:15251850,roughness:.8}),i=new Rt({color:3108784,roughness:.85}),s=new Rt({color:2568508,roughness:.9}),r=new Rt({color:15913788,roughness:.7}),o=new pe;for(const f of[-.14,.14]){const d=new ut(new _e(.09,.1,.7,8),s);d.position.set(f,.35,0),o.add(d)}t.add(o);const a=new ut(new $t(.52,.75,.32),i);a.position.y=1.08,a.castShadow=!0,t.add(a);const l=new ut(new je(.2,12,10),e);l.position.y=1.68,t.add(l);const u=new ut(new _e(.26,.3,.06,12),r);u.position.y=1.8,t.add(u);const c=new ut(new _e(.16,.18,.14,12),r);c.position.y=1.88,t.add(c);const h=[];for(const f of[-.34,.34]){const d=new pe,m=new ut(new _e(.07,.08,.62,8),i);m.position.y=-.31,d.add(m);const _=new ut(new je(.08,8,6),e);_.position.y=-.62,d.add(_),d.position.set(f,1.42,0),t.add(d),h.push(d)}return n.add(t),{mesh:t,arms:h,legs:o}}class z1{constructor(t){this.mgr=new b1(t),this.scene=this.mgr.scene,this.sky=new R1(this.scene),this.terrain=D1(this.scene),this.props=I1(this.scene),this.ghA=Wf(this.scene,{cx:-25,cz:0,length:30,width:16,detail:!0,label:"智慧温室",rows:Be.gh.rows}),this.ghB=Wf(this.scene,{cx:-25,cz:-26,length:26,width:12,wallH:3.2,ridgeH:5.4,detail:!1}),this.factory=U1(this.scene,{cx:48,cz:-18}),this.garden=N1(this.scene,Be.garden.plots),this.worker=B1(this.scene),this.workerPos=new F(Be.worker.x,0,Be.worker.z),this.view="overview",this.tour=!1,this._t=0,this.surActive=!1,this.surFrames=0,this.surCamKey="01",this.patrol=!1,this._savedCam=null,this._nearId=null,this._tick=0,this.player=new A1({mgr:this.mgr,workerMesh:this.worker.mesh,workerPos:this.workerPos,dom:this.mgr.renderer.domElement,onInteract:()=>{this._nearId&&im(this._nearId)},onEscape:()=>fs()}),window.__farmScene=this,window.__farmEngine=Be}setPatrolMode(t){if(t!==this.patrol)if(this.patrol=t,Be.setPlayerMode(t),fs(),this._setNear(null),t)this._savedCam={pos:this.mgr.camera.position.toArray(),target:this.mgr.controls.target.toArray()},this.mgr.controls.autoRotate=!1,this.mgr.controls.enabled=!1,this.tour&&(this.tour=!1,q.tour=!1),this.player.begin();else{this.player.active=!1;const e=this._savedCam||Nr[this.view]||Nr.overview;this.mgr.flyTo(e.pos,e.target,1.2,()=>{this.mgr.controls.enabled=!0})}}_setNear(t){t!==this._nearId&&(this._nearId=t,s1(t))}setSurveillance(t,e){this.surRenderer||(this.surRenderer=new Zp({canvas:t,antialias:!1,powerPreference:"low-power"}),this.surRenderer.toneMapping=lu,this.surRenderer.toneMappingExposure=1.05,this.surCamera=new gn(52,16/9,.1,600)),this.surCanvas=t,this.surCamKey=e||this.surCamKey,this._surResize(),this.surActive=!0}stopSurveillance(){this.surActive=!1,this.surRenderer&&(this.surRenderer.dispose(),this.surRenderer=null)}setSurCam(t){Wl[t]&&(this.surCamKey=t)}_surResize(){const t=this.surCanvas.clientWidth||268,e=this.surCanvas.clientHeight||150;this.surRenderer.setSize(t,e,!1),this.surCamera.aspect=t/e,this.surCamera.updateProjectionMatrix()}setView(t){const e=Nr[t];e&&(this.patrol&&this.setPatrolMode(!1),this.view=t,this.tour=!1,this.mgr.controls.autoRotate=!1,this.mgr.flyTo(e.pos,e.target,1.8))}setTour(t){t&&this.patrol&&this.setPatrolMode(!1),this.tour=t,this.mgr.controls.autoRotate=t,this.mgr.controls.autoRotateSpeed=.6,t&&this.mgr.flyTo(Nr.overview.pos,Nr.overview.target,1.4)}start(){let t=performance.now();const e=i=>{this._raf=requestAnimationFrame(e);const s=Math.min(.05,(i-t)/1e3);t=i,this._update(s),this.mgr.update(s),this.mgr.render()};this._raf=requestAnimationFrame(e)}_update(t){Be.update(t);const e=Be,i=e.time.hour,{daylight:s,night:r}=this.sky.update(i,e.weather);this.sky.updateRain(t),this.mgr.renderer.toneMappingExposure=.95+s*.15,this._wet=nr.lerp(this._wet||0,e.weather==="rain"?1:0,Math.min(1,t*.8)),this.terrain.ground.material.roughness=1-this._wet*.65,this.terrain.roadMat.roughness=.9-this._wet*.62,this.terrain.puddles.visible=this._wet>.2,this.ghA.update(e.gh,e.env.soil,t,r,this.view==="greenhouse"?e.soilSensor:null),this.ghB.update({shadeDeploy:e.gh.shadeDeploy*.8,lightsOn:e.gh.lightsOn,fansOn:!1,irrigating:!1},e.env.soil,t,r),this.garden.update(e.env.soil,e.garden.sprinklersOn,e.garden.bugsOn,t),this.factory.update(r,e.factory),this.props.anemometer&&(this.props.anemometer.rotation.y+=t*(e.weather==="rain"?9:e.weather==="cloudy"?4:1.5));for(const c of this.terrain.lamps)c.material.emissiveIntensity=r*2.2;const o=e.worker;if(this.patrol){if(this.player.blocked=!!q.modal,this.player.update(t),++this._tick%3===0&&!q.modal){let c=null,h=1/0;for(const f of Ru){const d=this.workerPos.x-f.pos[0],m=this.workerPos.z-f.pos[2],_=d*d+m*m;_<f.radius*f.radius&&_<h&&(h=_,c=f.id)}this._setNear(c)}}else if(o.state==="walk"){const c=o.targetX-this.workerPos.x,h=o.targetZ-this.workerPos.z,f=Math.hypot(c,h);if(f<.55)Be.onArrive();else{const d=Math.min(f,t*2.4);this.workerPos.x+=c/f*d,this.workerPos.z+=h/f*d,this.worker.mesh.rotation.y=Math.atan2(c,h)}}this.worker.mesh.position.set(this.workerPos.x,0,this.workerPos.z),this._t+=t;const a=this.patrol?this.player.moving:o.state==="walk",l=!this.patrol&&o.state==="work",u=a?Math.sin(this._t*9)*.7:l?Math.sin(this._t*7)*1.1:Math.sin(this._t*1.6)*.08;if(this.worker.arms[0].rotation.x=u,this.worker.arms[1].rotation.x=-u*(l?1.4:1),this.worker.legs.position.y=a?Math.abs(Math.sin(this._t*9))*.05:0,this.worker.mesh.rotation.y+=l?Math.sin(this._t*2)*.01:0,this.surActive&&this.surRenderer&&!this.patrol&&(this.surFrames++,this.surFrames%5===0)){const c=Wl[this.surCamKey]||Wl["01"];this.surCamera.position.set(...c.pos),this.surCamera.lookAt(c.look[0],c.look[1],c.look[2]),this.surRenderer.render(this.scene,this.surCamera)}}dispose(){cancelAnimationFrame(this._raf),this.player.destroy(),this.mgr.renderer.dispose()}}function k1(){const n=rr(typeof window<"u"?window.innerWidth:1440),t=rr(typeof window<"u"?window.innerHeight:900),e=()=>{n.value=window.innerWidth,t.value=window.innerHeight};mr(()=>window.addEventListener("resize",e)),gr(()=>window.removeEventListener("resize",e));const i=Wn(()=>n.value<900?"mobile":n.value<1280?"tablet":"desktop");return{width:n,height:t,mode:i,isMobile:Wn(()=>i.value==="mobile"),isTablet:Wn(()=>i.value==="tablet"),isDesktop:Wn(()=>i.value==="desktop")}}const $e=(n,t)=>{const e=n.__vccOpts||n;for(const[i,s]of t)e[i]=s;return e},H1={class:"topbar"},V1={class:"tabs"},G1=["onClick"],W1={class:"right"},X1={class:"wx"},$1={class:"clock"},Y1={class:"time"},q1={class:"date"},j1={__name:"TopBar",setup(n){const t=[{key:"overview",label:"园区总览"},{key:"greenhouse",label:"智慧温室"},{key:"garden",label:"共享菜园"},{key:"factory",label:"植物工厂"}],e={sunny:"☀",cloudy:"☁",rain:"☂"},i={sunny:"晴",cloudy:"多云",rain:"降雨"};return(s,r)=>(kt(),Wt("header",H1,[r[0]||(r[0]=tp('<div class="brand" data-v-89f8d8f8><svg width="30" height="30" viewBox="0 0 32 32" class="logo" data-v-89f8d8f8><circle cx="16" cy="16" r="14" fill="none" stroke="#4be3b4" stroke-width="1.6" data-v-89f8d8f8></circle><path d="M16 24c0-6 2-10 7-12-1 6-3 10-7 12zM16 24c0-4-1.5-7-5-8.5.8 4.5 2.2 7 5 8.5z" fill="#4be3b4" data-v-89f8d8f8></path></svg><div data-v-89f8d8f8><div class="title" data-v-89f8d8f8>智慧农业 · 数字孪生</div><div class="sub" data-v-89f8d8f8>SMART AGRICULTURE DIGITAL TWIN</div></div></div>',1)),I("nav",V1,[(kt(),Wt(Se,null,Kn(t,o=>I("button",{key:o.key,class:Jt({on:Z(q).view===o.key}),onClick:a=>Z(nm)(o.key)},wt(o.label),11,G1)),64))]),I("div",W1,[I("span",X1,wt(e[Z(q).snap.weather])+" "+wt(Z(q).snap.env.temp.toFixed(1))+"°C "+wt(i[Z(q).snap.weather]),1),I("div",$1,[I("div",Y1,wt(Z(q).snap.clock),1),I("div",q1,wt(Z(q).snap.dayStr),1)])])]))}},K1=$e(j1,[["__scopeId","data-v-89f8d8f8"]]),Z1={class:"timebar"},J1=["title"],Q1={class:"speeds"},tE=["onClick"],eE={class:"now"},nE={key:0,class:"tag"},iE={__name:"TimeControl",setup(n){return(t,e)=>(kt(),Wt("div",Z1,[I("button",{class:"pp",title:Z(q).snap.paused?"继续时间":"暂停时间",onClick:e[0]||(e[0]=(...i)=>Z(dr)&&Z(dr)(...i))},wt(Z(q).snap.paused?"▶":"⏸"),9,J1),I("div",Q1,[(kt(!0),Wt(Se,null,Kn(Z(q).speeds,i=>(kt(),Wt("button",{key:i,class:Jt({on:Z(q).snap.speed===i&&!Z(q).snap.paused}),onClick:s=>Z(sm)(i)},wt(Z(q).speedLabels[i]),11,tE))),128))]),I("div",eE,[e[1]||(e[1]=qt(" 仿真时间 ",-1)),I("b",null,wt(Z(q).snap.dayStr)+" "+wt(Z(q).snap.clock),1),Z(q).snap.speed>=600?(kt(),Wt("span",nE,"≈ 每小时 "+wt(Z(q).snap.speed>=3600?"1 秒":"6 秒"),1)):qn("",!0)]),e[2]||(e[2]=I("div",{class:"hint"},"加速观察：遮阳定时开合 · 补光触发 · 浇水 · 作物 7 天生长周期 · 除草",-1))]))}},sE=$e(iE,[["__scopeId","data-v-f4fc756e"]]),rE={class:"rail"},oE={class:"stat"},aE={class:"val"},lE={class:"stat"},cE={class:"val"},uE={class:"val"},hE={__name:"StatRail",setup(n){return(t,e)=>(kt(),Wt("aside",rE,[I("div",oE,[e[3]||(e[3]=I("div",{class:"ic green"},[I("svg",{viewBox:"0 0 24 24",width:"20",height:"20"},[I("path",{d:"M12 21c0-7 2-12 8-14-1 7-3 12-8 14zM12 21c0-5-1.5-8.5-5-10 .8 5.5 2 8.5 5 10z",fill:"currentColor"})])],-1)),I("div",null,[e[2]||(e[2]=I("div",{class:"lab"},"今日产量",-1)),I("div",aE,[qt(wt(Z(q).snap.stats.todayYield.toLocaleString()),1),e[1]||(e[1]=I("span",{class:"unit"},"kg",-1))])])]),I("div",lE,[e[6]||(e[6]=I("div",{class:"ic blue"},[I("svg",{viewBox:"0 0 24 24",width:"20",height:"20"},[I("circle",{cx:"12",cy:"12",r:"4",fill:"none",stroke:"currentColor","stroke-width":"2"}),I("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round"})])],-1)),I("div",null,[e[5]||(e[5]=I("div",{class:"lab"},"设备在线率",-1)),I("div",cE,[qt(wt(Z(q).snap.stats.onlineRate),1),e[4]||(e[4]=I("span",{class:"unit"},"%",-1))])])]),I("div",{class:Jt(["stat",{alert:Z(q).snap.stats.alerts>0}])},[e[9]||(e[9]=I("div",{class:"ic amber"},[I("svg",{viewBox:"0 0 24 24",width:"20",height:"20"},[I("path",{d:"M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6z",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linejoin":"round"}),I("path",{d:"M10 19a2 2 0 0 0 4 0",stroke:"currentColor","stroke-width":"2"})])],-1)),I("div",null,[e[8]||(e[8]=I("div",{class:"lab"},"待确认告警",-1)),I("div",uE,[qt(wt(Z(q).snap.stats.alerts),1),e[7]||(e[7]=I("span",{class:"unit"},"条",-1)),Z(q).snap.stats.alerts?(kt(),Wt("button",{key:0,class:"ack",onClick:e[0]||(e[0]=(...i)=>Z(Zs)&&Z(Zs)(...i))},"确认")):qn("",!0)])])],2)]))}},fE=$e(hE,[["__scopeId","data-v-58d97bae"]]),dE={class:"panel"},pE={class:"env"},mE={class:"cell"},gE={class:"v"},_E={class:"cell"},vE={class:"v"},xE={class:"cell"},yE={class:"v"},ME={class:"cell"},SE={class:"v"},wE={class:"v"},EE={class:"thr"},bE={class:"cell"},TE={class:"v"},AE={class:"sensor"},CE={class:"sitem"},RE={class:"sitem"},PE={class:"sitem"},LE={class:"sitem"},DE={class:"sitem bat"},IE={__name:"EnvPanel",setup(n){const t=(e,i=1)=>Number(e).toFixed(i);return(e,i)=>(kt(),Wt("section",dE,[i[19]||(i[19]=I("div",{class:"panel-head"},"园区环境",-1)),I("div",pE,[I("div",mE,[i[1]||(i[1]=I("span",{class:"k"},"温度",-1)),I("span",gE,[qt(wt(t(Z(q).snap.env.temp)),1),i[0]||(i[0]=I("i",null,"°C",-1))])]),I("div",_E,[i[3]||(i[3]=I("span",{class:"k"},"湿度",-1)),I("span",vE,[qt(wt(t(Z(q).snap.env.humidity,0)),1),i[2]||(i[2]=I("i",null,"%",-1))])]),I("div",xE,[i[5]||(i[5]=I("span",{class:"k"},"CO₂",-1)),I("span",yE,[qt(wt(t(Z(q).snap.env.co2,0)),1),i[4]||(i[4]=I("i",null,"ppm",-1))])]),I("div",ME,[i[7]||(i[7]=I("span",{class:"k"},"光照",-1)),I("span",SE,[qt(wt(t(Z(q).snap.env.lux/1e3,1)),1),i[6]||(i[6]=I("i",null,"klux",-1))])]),I("div",{class:Jt(["cell",{hot:Z(q).snap.env.soil<Z(q).snap.rules.water.soilLow}])},[i[9]||(i[9]=I("span",{class:"k"},"土壤湿度",-1)),I("span",wE,[qt(wt(t(Z(q).snap.env.soil,0)),1),i[8]||(i[8]=I("i",null,"%",-1))]),I("span",EE,"阈值 "+wt(Z(q).snap.rules.water.soilLow)+"%",1)],2),I("div",bE,[i[11]||(i[11]=I("span",{class:"k"},"棚内温度",-1)),I("span",TE,[qt(wt(t(Z(q).snap.gh.temp)),1),i[10]||(i[10]=I("i",null,"°C",-1))])])]),I("div",AE,[i[18]||(i[18]=I("span",{class:"stitle"},[I("i",{class:"sdot"}),qt("土壤传感器 #S-01 · 温室内")],-1)),I("span",CE,[i[12]||(i[12]=qt("土温 ",-1)),I("b",null,wt(t(Z(q).snap.soilSensor.temp))+"°C",1)]),I("span",RE,[i[13]||(i[13]=qt("含水 ",-1)),I("b",{class:Jt({hot:Z(q).snap.soilSensor.moisture<Z(q).snap.rules.water.soilLow})},wt(t(Z(q).snap.soilSensor.moisture,0))+"%",3)]),I("span",PE,[i[14]||(i[14]=qt("EC ",-1)),I("b",null,wt(t(Z(q).snap.soilSensor.ec)),1),i[15]||(i[15]=I("i",null,"mS/cm",-1))]),I("span",LE,[i[16]||(i[16]=qt("pH ",-1)),I("b",null,wt(t(Z(q).snap.soilSensor.ph)),1)]),I("span",DE,[i[17]||(i[17]=qt("电量 ",-1)),I("b",null,wt(t(Z(q).snap.soilSensor.battery,0))+"%",1)])])]))}},lm=$e(IE,[["__scopeId","data-v-4af36006"]]),UE={class:"panel"},NE={class:"panel-head"},OE={class:"sub-r"},FE={class:"garden"},BE={class:"donut"},zE={viewBox:"0 0 70 70",width:"70",height:"70"},kE=["stroke-dasharray"],HE={x:"35",y:"33","text-anchor":"middle",class:"dn"},VE={class:"grow"},GE={class:"row"},WE={class:"row"},XE={class:"row"},$E={class:"amber"},YE={class:"row"},qE={__name:"GardenPanel",setup(n){return(t,e)=>(kt(),Wt("section",UE,[I("div",NE,[e[0]||(e[0]=qt("共享菜园",-1)),I("span",OE,"灌溉 "+wt(Z(q).snap.garden.sprinklersOn?"进行中":"定时 06:00/18:00"),1)]),I("div",FE,[I("div",BE,[(kt(),Wt("svg",zE,[e[1]||(e[1]=I("circle",{cx:"35",cy:"35",r:"28",fill:"none",stroke:"rgba(143,180,217,0.18)","stroke-width":"7"},null,-1)),I("circle",{cx:"35",cy:"35",r:"28",fill:"none",stroke:"#4be3b4","stroke-width":"7","stroke-linecap":"round","stroke-dasharray":`${Z(q).snap.garden.claimed/Z(q).snap.garden.total*176} 176`,transform:"rotate(-90 35 35)"},null,8,kE),I("text",HE,wt(Z(q).snap.garden.claimed),1),e[2]||(e[2]=I("text",{x:"35",y:"46","text-anchor":"middle",class:"dl"},"已认领",-1))]))]),I("div",VE,[I("div",GE,[e[3]||(e[3]=I("span",null,"地块总数",-1)),I("b",null,wt(Z(q).snap.garden.total)+" 块",1)]),I("div",WE,[e[4]||(e[4]=I("span",null,"已认领",-1)),I("b",null,wt(Z(q).snap.garden.claimed)+" 块",1)]),I("div",XE,[e[5]||(e[5]=I("span",null,"待认领",-1)),I("b",$E,wt(Z(q).snap.garden.total-Z(q).snap.garden.claimed)+" 块",1)]),I("div",YE,[e[6]||(e[6]=I("span",null,"杂草",-1)),I("b",{class:Jt({amber:Z(q).snap.garden.weeds>=Z(q).snap.rules.weed.alertCount})},wt(Z(q).snap.garden.weeds)+" 株",3)])])])]))}},cm=$e(qE,[["__scopeId","data-v-3f6d5533"]]),jE={class:"panel"},KE={class:"dev"},ZE={class:"devrow"},JE={class:"dnums"},QE={class:"devrow"},tb={class:"dnums"},eb={class:"devrow"},nb={class:"chips"},ib={class:"devrow"},sb={class:"chips"},rb={__name:"DevicePanel",setup(n){return(t,e)=>(kt(),Wt("section",jE,[e[12]||(e[12]=I("div",{class:"panel-head"},[qt("设备运行"),I("span",{class:"sub-r"},"共 207 台")],-1)),I("div",KE,[I("div",ZE,[e[4]||(e[4]=I("span",{class:"dic sensors"},"监测",-1)),I("div",JE,[I("span",null,[e[0]||(e[0]=I("i",{class:"g"},null,-1)),qt("运行 "+wt(Z(q).snap.devices.sensors.run),1)]),I("span",null,[e[1]||(e[1]=I("i",{class:"b"},null,-1)),qt("待机 "+wt(Z(q).snap.devices.sensors.idle),1)]),I("span",null,[e[2]||(e[2]=I("i",{class:"a"},null,-1)),qt("告警 "+wt(Z(q).snap.devices.sensors.warn),1)]),I("span",null,[e[3]||(e[3]=I("i",{class:"x"},null,-1)),qt("离线 "+wt(Z(q).snap.devices.sensors.off),1)])])]),I("div",QE,[e[9]||(e[9]=I("span",{class:"dic controls"},"控制",-1)),I("div",tb,[I("span",null,[e[5]||(e[5]=I("i",{class:"g"},null,-1)),qt("运行 "+wt(Z(q).snap.devices.controls.run),1)]),I("span",null,[e[6]||(e[6]=I("i",{class:"b"},null,-1)),qt("待机 "+wt(Z(q).snap.devices.controls.idle),1)]),I("span",null,[e[7]||(e[7]=I("i",{class:"a"},null,-1)),qt("告警 "+wt(Z(q).snap.devices.controls.warn),1)]),I("span",null,[e[8]||(e[8]=I("i",{class:"x"},null,-1)),qt("离线 "+wt(Z(q).snap.devices.controls.off),1)])])]),I("div",eb,[e[10]||(e[10]=I("span",{class:"dic status"},"温室",-1)),I("div",nb,[I("span",{class:Jt(["chip",{on:Z(q).snap.gh.lightsOn}])},"补光灯",2),I("span",{class:Jt(["chip",{on:Z(q).snap.gh.fansOn}])},"风机",2),I("span",{class:Jt(["chip",{on:Z(q).snap.gh.irrigating}])},"喷淋",2),I("span",{class:Jt(["chip",{on:Z(q).snap.gh.shadeDeploy>.5}])},"遮阳",2)])]),I("div",ib,[e[11]||(e[11]=I("span",{class:"dic factory"},"工厂",-1)),I("div",sb,[I("span",{class:Jt(["chip",{on:Z(q).snap.factory.lightsOn}])},"LED 补光",2),I("span",{class:Jt(["chip",{on:Z(q).snap.factory.fansOn}])},"通风",2),I("span",{class:Jt(["chip",{on:Z(q).snap.factory.nutrientOn}])},"营养液",2),I("span",{class:Jt(["chip",{on:Z(q).snap.garden.bugsOn}])},"灭虫灯",2)])])])]))}},um=$e(rb,[["__scopeId","data-v-3f62cab8"]]),ob=["width","height"],ab=["d","fill"],lb=["d","stroke"];function qc(n,t,e){if(!n||n.length<2)return{line:"",area:""};const i=Math.max(...n),s=Math.min(...n),r=i-s||1,o=n.map((u,c)=>[c/(n.length-1)*(t-4)+2,e-3-(u-s)/r*(e-8)]),a=o.map((u,c)=>`${c?"L":"M"}${u[0].toFixed(1)},${u[1].toFixed(1)}`).join(""),l=`${a}L${o[o.length-1][0].toFixed(1)},${e-1}L${o[0][0].toFixed(1)},${e-1}Z`;return{line:a,area:l}}const cb={methods:{path:qc}},ub=Object.assign(cb,{__name:"SparkLine",props:{data:{type:Array,default:()=>[]},color:{type:String,default:"#4be3b4"},width:{type:Number,default:120},height:{type:Number,default:34}},setup(n){return(t,e)=>(kt(),Wt("svg",{width:n.width,height:n.height,class:"spark","aria-hidden":"true"},[I("path",{d:qc(n.data,n.width,n.height).area,fill:n.color,opacity:"0.14"},null,8,ab),I("path",{d:qc(n.data,n.width,n.height).line,stroke:n.color,fill:"none","stroke-width":"1.6","stroke-linecap":"round"},null,8,lb)],8,ob))}}),Xf=$e(ub,[["__scopeId","data-v-d27a70fa"]]),hb={class:"panel"},fb={class:"util"},db={class:"uline"},pb={class:"uinfo"},mb={class:"v"},gb={class:"uline"},_b={class:"uinfo"},vb={class:"v"},xb={class:"uline yield"},yb={class:"uinfo"},Mb={class:"v mini"},Sb={class:"bars"},wb={__name:"UtilityPanel",setup(n){return(t,e)=>(kt(),Wt("section",hb,[e[6]||(e[6]=I("div",{class:"panel-head"},[qt("今日水电"),I("span",{class:"sub-r"},"近 24h 趋势")],-1)),I("div",fb,[I("div",db,[I("div",pb,[e[1]||(e[1]=I("span",{class:"k"},"用电量",-1)),I("span",mb,[qt(wt(Math.round(Z(q).snap.stats.power).toLocaleString()),1),e[0]||(e[0]=I("i",null,"kWh",-1))])]),re(Xf,{data:Z(q).snap.series.power24,color:"#4be3b4",width:120,height:30},null,8,["data"])]),I("div",gb,[I("div",_b,[e[3]||(e[3]=I("span",{class:"k"},"用水量",-1)),I("span",vb,[qt(wt(Math.round(Z(q).snap.stats.water)),1),e[2]||(e[2]=I("i",null,"m³",-1))])]),re(Xf,{data:Z(q).snap.series.water24,color:"#54a5e6",width:120,height:30},null,8,["data"])]),I("div",xb,[I("div",yb,[e[5]||(e[5]=I("span",{class:"k"},"近 7 日产量",-1)),I("span",Mb,[qt(wt(Z(q).snap.series.yield7[6]||0),1),e[4]||(e[4]=I("i",null,"kg/日",-1))])]),I("div",Sb,[(kt(!0),Wt(Se,null,Kn(Z(q).snap.series.yield7,(i,s)=>(kt(),Wt("span",{key:s,style:Pa({height:i/Math.max(...Z(q).snap.series.yield7)*100+"%"})},null,4))),128))])])])]))}},hm=$e(wb,[["__scopeId","data-v-d898ca19"]]),Eb={class:"dock"},bb={__name:"BottomBar",setup(n){return(t,e)=>(kt(),Wt("footer",Eb,[re(lm),re(cm),re(um),re(hm)]))}},Tb=$e(bb,[["__scopeId","data-v-440fae3a"]]),Ab={class:"events"},Cb={class:"t"},Rb={class:"m"},Pb={__name:"EventPanel",setup(n){return(t,e)=>(kt(),Wt("div",Ab,[(kt(!0),Wt(Se,null,Kn(Z(q).snap.events,(i,s)=>(kt(),Wt("div",{key:s,class:Jt(["item",i.level])},[I("span",Cb,wt(i.t),1),I("span",Rb,wt(i.text),1)],2))),128))]))}},fm=$e(Pb,[["__scopeId","data-v-f66020f1"]]),Lb={class:"lhead"},Db={class:"cnt"},Ib={__name:"EventLog",setup(n){return(t,e)=>(kt(),Wt("aside",{class:Jt(["log",{lowered:Z(q).video}])},[I("div",Lb,[e[0]||(e[0]=I("span",null,"智能联动事件",-1)),I("span",Db,wt(Z(q).snap.events.length),1)]),re(fm)],2))}},Ub=$e(Ib,[["__scopeId","data-v-9422e5cd"]]),Nb={class:"dev-controls"},Ob=["onClick"],Fb={class:"di"},Bb={class:"st"},zb={class:"wk"},kb={__name:"DeviceControls",props:{views:{type:Array,default:null}},setup(n){const t={greenhouse:[{key:"lights",label:"补光灯",icon:"💡",on:()=>q.snap.gh.lightsOn},{key:"fans",label:"风机",icon:"🌀",on:()=>q.snap.gh.fansOn},{key:"spray",label:"喷淋",icon:"💧",on:()=>q.snap.gh.irrigating},{key:"shade",label:"遮阳",icon:"🁍",on:()=>q.snap.gh.shadeDeploy>.5}],garden:[{key:"gardenSpray",label:"喷灌",icon:"💦",on:()=>q.snap.garden.sprinklersOn},{key:"bugs",label:"灭虫灯",icon:"🪲",on:()=>q.snap.garden.bugsOn}],factory:[{key:"fLights",label:"补光",icon:"🌈",on:()=>q.snap.factory.lightsOn},{key:"fFans",label:"通风",icon:"🌀",on:()=>q.snap.factory.fansOn},{key:"fNutrient",label:"营养液",icon:"🧪",on:()=>q.snap.factory.nutrientOn}]},e=n,i=Wn(()=>(e.views||[q.view]).flatMap(r=>t[r]||[])),s=Wn(()=>(e.views||[q.view]).includes("garden"));return(r,o)=>(kt(),Wt("div",Nb,[I("button",{class:"dc reset",onClick:o[0]||(o[0]=(...a)=>Z(Nf)&&Z(Nf)(...a))},"⟲ 视角复位"),(kt(!0),Wt(Se,null,Kn(i.value,a=>(kt(),Wt("button",{key:a.key,class:Jt(["dc",{active:a.on(),manual:Z(q).snap.manual[a.key]!==null}]),onClick:l=>Z(rm)(a.key,a.on())},[I("span",Fb,wt(a.icon),1),qt(wt(a.label)+" ",1),I("span",Bb,wt(Z(q).snap.manual[a.key]===null?"自动":Z(q).snap.manual[a.key]?"强制开":"强制关"),1)],10,Ob))),128)),s.value?(kt(),Wt("button",{key:0,class:"dc action",onClick:o[1]||(o[1]=(...a)=>Z(Of)&&Z(Of)(...a))},"🌿 派园丁除草")):qn("",!0),I("span",zb,[I("i",{class:Jt(["wdot",Z(q).snap.worker.state])},null,2),qt("园丁："+wt(Z(q).snap.worker.task||"园区环线巡逻"),1)])]))}},dm=$e(kb,[["__scopeId","data-v-699f04e4"]]),Hb={class:"chips-top"},Vb={key:0,class:"toolbar"},Gb={key:1,class:"worker-pill"},Wb={__name:"ViewToolbar",setup(n){return(t,e)=>(kt(),Wt(Se,null,[I("div",Hb,[I("button",{class:Jt(["chipbtn",{on:Z(q).patrol}]),onClick:e[0]||(e[0]=(...i)=>Z(Ea)&&Z(Ea)(...i))},"🚶 巡园模式",2),I("button",{class:Jt(["chipbtn",{on:Z(q).tour}]),onClick:e[1]||(e[1]=(...i)=>Z(wa)&&Z(wa)(...i))},"◎ 园区巡游",2),I("button",{class:Jt(["chipbtn",{on:Z(q).video}]),onClick:e[2]||(e[2]=(...i)=>Z(Uf)&&Z(Uf)(...i))},"🖥 监控模拟",2)]),Z(q).view!=="overview"&&!Z(q).patrol?(kt(),Wt("div",Vb,[re(dm)])):(kt(),Wt("div",Gb,[Z(q).patrol?(kt(),Wt(Se,{key:0},[e[3]||(e[3]=I("span",{class:"wdot walk"},null,-1)),e[4]||(e[4]=qt(" 巡园中：WASD 移动 · 按住左键转视角 · E 互动设备 ",-1))],64)):(kt(),Wt(Se,{key:1},[I("span",{class:Jt(["wdot",Z(q).snap.worker.state])},null,2),qt(" 园丁："+wt(Z(q).snap.worker.task||"园区环线巡逻"),1)],64))]))],64))}},Xb=$e(Wb,[["__scopeId","data-v-8d06b3fd"]]),$b={class:"tabs"},Yb=["onClick"],qb={class:"feed"},jb={class:"cname"},Kb={class:"ts"},Zb={__name:"VideoPanel",props:{fluid:{type:Boolean,default:!1}},setup(n){const t=[{id:"01",name:"温室正面"},{id:"02",name:"田间监控"}],e=rr(null),i=Wn(()=>{var s;return((s=t.find(r=>r.id===q.surCam))==null?void 0:s.name)||""});return mr(()=>o1(e.value)),gr(()=>a1()),(s,r)=>(kt(),Wt("div",{class:Jt(["cam",{fluid:n.fluid}])},[I("div",$b,[(kt(),Wt(Se,null,Kn(t,o=>I("button",{key:o.id,class:Jt({on:Z(q).surCam===o.id}),onClick:a=>Z(r1)(o.id)},wt(o.id)+" "+wt(o.name),11,Yb)),64))]),I("div",qb,[I("canvas",{ref_key:"canvas",ref:e,class:"live"},null,512),r[0]||(r[0]=I("div",{class:"scan"},null,-1)),r[1]||(r[1]=I("div",{class:"noise"},null,-1)),r[2]||(r[2]=I("span",{class:"rec"},[I("i"),qt("LIVE")],-1)),I("span",jb,"CAM "+wt(Z(q).surCam)+" · "+wt(i.value),1),r[3]||(r[3]=I("span",{class:"sig"},"▮▮▮▯",-1)),I("span",Kb,wt(Z(q).snap.dayStr)+" "+wt(Z(q).snap.clock),1),r[4]||(r[4]=I("div",{class:"crosshair"},null,-1))]),r[5]||(r[5]=I("div",{class:"foot"},[I("span",null,"接入直播"),I("span",null,"录像"),I("span",null,"标定"),I("span",null,"设置")],-1))],2))}},pm=$e(Zb,[["__scopeId","data-v-a60213ee"]]),Jb={key:0,class:"near-pill"},Qb={class:"nicon"},tT={class:"nname"},eT={class:"nact"},nT={__name:"NearHintPill",setup(n){const t=()=>Ru.find(e=>e.id===q.nearId);return(e,i)=>(kt(),ka(E0,{name:"pill"},{default:bd(()=>[Z(q).patrol&&t()&&!Z(q).modal?(kt(),Wt("div",Jb,[i[1]||(i[1]=I("span",{class:"ndot"},null,-1)),I("span",Qb,wt(t().icon),1),I("span",tT,wt(t().name),1),i[2]||(i[2]=I("span",{class:"nkey"},"E",-1)),I("span",eT,wt(t().readonly?"查看数据":"调整参数"),1),I("button",{class:"nclick",onClick:i[0]||(i[0]=s=>Z(im)(t().id))},"互动")])):qn("",!0)]),_:1}))}},iT=$e(nT,[["__scopeId","data-v-294712e9"]]),sT={class:"modal"},rT={class:"head"},oT={class:"icon"},aT={class:"ht"},lT={class:"name"},cT={class:"sub"},uT={class:"reads"},hT={class:"rk"},fT={class:"rv"},dT={key:0,class:"ctrls"},pT={class:"cl"},mT=["onClick"],gT={__name:"DeviceModal",setup(n){const t=Wn(()=>Ru.find(o=>o.id===q.modal)||null),e=Wn(()=>t.value?F1(t.value.id,q.snap):[]),i=Wn(()=>t.value?t.value.keys.map(o=>({key:o,...O1[o]})):[]),s=o=>q.snap.manual[o]===null?"自动":q.snap.manual[o]?"强制开":"强制关",r=o=>{o.code==="Escape"&&fs()};return mr(()=>window.addEventListener("keydown",r)),gr(()=>window.removeEventListener("keydown",r)),(o,a)=>t.value?(kt(),Wt("div",{key:0,class:"mask",onClick:a[1]||(a[1]=nc((...l)=>Z(fs)&&Z(fs)(...l),["self"]))},[I("div",sT,[I("div",rT,[I("span",oT,wt(t.value.icon),1),I("div",aT,[I("div",lT,wt(t.value.name),1),I("div",cT,wt(t.value.readonly?"实时监测 · 只读":"智能联动 · 可手动接管"),1)]),I("button",{class:"close",onClick:a[0]||(a[0]=(...l)=>Z(fs)&&Z(fs)(...l))},"✕")]),I("div",uT,[(kt(!0),Wt(Se,null,Kn(e.value,([l,u])=>(kt(),Wt("div",{key:l,class:"r"},[I("span",hT,wt(l),1),I("span",fT,wt(u),1)]))),128))]),i.value.length?(kt(),Wt("div",dT,[a[2]||(a[2]=I("div",{class:"ct"},"设备接管",-1)),(kt(!0),Wt(Se,null,Kn(i.value,l=>(kt(),Wt("div",{key:l.key,class:"crow"},[I("span",pT,wt(l.icon)+" "+wt(l.label),1),I("span",{class:Jt(["cs",{on:l.on(Z(q).snap)}])},wt(l.on(Z(q).snap)?"运行中":"待机"),3),I("button",{class:Jt(["cb",{manual:Z(q).snap.manual[l.key]!==null}]),onClick:u=>Z(rm)(l.key,l.on(Z(q).snap))},wt(s(l.key)),11,mT)]))),128)),a[3]||(a[3]=I("div",{class:"tip"},"点击循环切换：自动 → 强制开 → 强制关；操作已写入联动事件流",-1))])):qn("",!0),a[4]||(a[4]=I("div",{class:"foot"},[I("span",{class:"esc"},"Esc 关闭"),I("span",{class:"live"},"农场继续运行")],-1))])])):qn("",!0)}},_T=$e(gT,[["__scopeId","data-v-24e0faa8"]]),vT={class:"m-top"},xT={class:"row1"},yT={class:"meta"},MT={class:"wx"},ST={class:"clk"},wT={class:"m-tabs"},ET=["onClick"],bT={__name:"MobileHeader",setup(n){const t=[{key:"overview",label:"园区总览"},{key:"greenhouse",label:"智慧温室"},{key:"garden",label:"共享菜园"},{key:"factory",label:"植物工厂"}],e={sunny:"☀",cloudy:"☁",rain:"☂"};return(i,s)=>(kt(),Wt("header",vT,[I("div",xT,[s[1]||(s[1]=tp('<div class="brand" data-v-81b2bfdb><svg width="22" height="22" viewBox="0 0 32 32" class="logo" data-v-81b2bfdb><circle cx="16" cy="16" r="14" fill="none" stroke="#4be3b4" stroke-width="1.8" data-v-81b2bfdb></circle><path d="M16 24c0-6 2-10 7-12-1 6-3 10-7 12zM16 24c0-4-1.5-7-5-8.5.8 4.5 2.2 7 5 8.5z" fill="#4be3b4" data-v-81b2bfdb></path></svg><span class="bt" data-v-81b2bfdb>智慧农业 · 数字孪生</span></div>',1)),I("div",yT,[I("span",MT,wt(e[Z(q).snap.weather])+" "+wt(Z(q).snap.env.temp.toFixed(0))+"°C",1),I("span",ST,[qt(wt(Z(q).snap.clock),1),I("i",null,wt(Z(q).snap.dayStr),1)]),I("button",{class:"pp",onClick:s[0]||(s[0]=(...r)=>Z(dr)&&Z(dr)(...r))},wt(Z(q).snap.paused?"▶":"⏸"),1)])]),I("nav",wT,[(kt(),Wt(Se,null,Kn(t,r=>I("button",{key:r.key,class:Jt({on:Z(q).view===r.key}),onClick:o=>Z(nm)(r.key)},wt(r.label),11,ET)),64))])]))}},TT=$e(bT,[["__scopeId","data-v-81b2bfdb"]]),AT={class:"pchips"},CT={class:"pchip"},RT={class:"pchip"},PT={class:"pchip"},LT={class:"handle"},DT={class:"body"},IT={class:"segs"},UT=["onClick"],NT={class:"content"},OT={class:"ov"},FT={class:"cards"},BT={class:"card"},zT={class:"v green"},kT={class:"card"},HT={class:"v blue"},VT={class:"v amber"},GT={class:"linkrow"},WT={class:"wk"},XT={class:"panel ev"},$T={class:"panel-head"},YT={class:"sub-r"},qT={class:"ctrl"},jT={class:"crow"},KT=["onClick"],ZT={class:"crow"},JT={__name:"MobileSheet",setup(n){const t=rr(!1),e=rr("overview"),i=[{k:"overview",label:"概览"},{k:"env",label:"环境"},{k:"garden",label:"菜园"},{k:"device",label:"设备"},{k:"util",label:"水电"},{k:"events",label:"事件"},{k:"ctrl",label:"控制"},{k:"sur",label:"监控"}],s=r=>e.value=r;return(r,o)=>(kt(),Wt("div",{class:Jt(["sheet",{open:t.value}])},[I("div",{class:"peek",onClick:o[0]||(o[0]=a=>t.value=!t.value)},[I("div",AT,[I("span",CT,[o[6]||(o[6]=qt("产量 ",-1)),I("b",null,wt(Z(q).snap.stats.todayYield.toLocaleString())+"kg",1)]),I("span",RT,[o[7]||(o[7]=qt("在线 ",-1)),I("b",null,wt(Z(q).snap.stats.onlineRate)+"%",1)]),I("span",{class:Jt(["pchip",{amber:Z(q).snap.stats.alerts>0}])},[o[8]||(o[8]=qt("告警 ",-1)),I("b",null,wt(Z(q).snap.stats.alerts),1)],2),I("span",PT,[o[9]||(o[9]=qt("土壤 ",-1)),I("b",null,wt(Z(q).snap.env.soil.toFixed(0))+"%",1)])]),I("span",LT,wt(t.value?"收起 ▾":"数据 ▴"),1)]),Pi(I("div",DT,[I("div",IT,[(kt(),Wt(Se,null,Kn(i,a=>I("button",{key:a.k,class:Jt({on:e.value===a.k}),onClick:l=>s(a.k)},wt(a.label),11,UT)),64))]),I("div",NT,[Pi(I("div",OT,[I("div",FT,[I("div",BT,[o[11]||(o[11]=I("span",{class:"k"},"今日产量",-1)),I("span",zT,[qt(wt(Z(q).snap.stats.todayYield.toLocaleString()),1),o[10]||(o[10]=I("i",null,"kg",-1))])]),I("div",kT,[o[13]||(o[13]=I("span",{class:"k"},"设备在线率",-1)),I("span",HT,[qt(wt(Z(q).snap.stats.onlineRate),1),o[12]||(o[12]=I("i",null,"%",-1))])]),I("div",{class:Jt(["card",{alert:Z(q).snap.stats.alerts>0}])},[o[15]||(o[15]=I("span",{class:"k"},"待确认告警",-1)),I("span",VT,[qt(wt(Z(q).snap.stats.alerts),1),o[14]||(o[14]=I("i",null,"条",-1))]),Z(q).snap.stats.alerts?(kt(),Wt("button",{key:0,class:"ack",onClick:o[1]||(o[1]=nc((...a)=>Z(Zs)&&Z(Zs)(...a),["stop"]))},"确认")):qn("",!0)],2)]),I("div",GT,[I("span",{class:Jt(["chip",{on:Z(q).snap.gh.shadeDeploy>.5}])},"遮阳",2),I("span",{class:Jt(["chip",{on:Z(q).snap.gh.lightsOn}])},"补光灯",2),I("span",{class:Jt(["chip",{on:Z(q).snap.gh.fansOn}])},"风机",2),I("span",{class:Jt(["chip",{on:Z(q).snap.gh.irrigating}])},"喷淋",2),I("span",WT,[I("i",{class:Jt(["wdot",Z(q).snap.worker.state])},null,2),qt(wt(Z(q).snap.worker.task||"园区环线巡逻"),1)])])],512),[[Di,e.value==="overview"]]),Pi(re(lm,null,null,512),[[Di,e.value==="env"]]),Pi(re(cm,null,null,512),[[Di,e.value==="garden"]]),Pi(re(um,null,null,512),[[Di,e.value==="device"]]),Pi(re(hm,null,null,512),[[Di,e.value==="util"]]),Pi(I("div",XT,[I("div",$T,[o[17]||(o[17]=qt("智能联动事件 ",-1)),I("span",YT,[qt(wt(Z(q).snap.events.length)+" 条",1),Z(q).snap.stats.alerts?(kt(),Wt(Se,{key:0},[o[16]||(o[16]=qt(" · ",-1)),I("b",{class:"lk",onClick:o[2]||(o[2]=nc((...a)=>Z(Zs)&&Z(Zs)(...a),["stop"]))},"确认告警")],64)):qn("",!0)])]),re(fm)],512),[[Di,e.value==="events"]]),Pi(I("div",qT,[I("div",jT,[I("button",{class:"cbtn pp",onClick:o[3]||(o[3]=(...a)=>Z(dr)&&Z(dr)(...a))},wt(Z(q).snap.paused?"▶ 继续":"⏸ 暂停"),1),(kt(!0),Wt(Se,null,Kn(Z(q).speeds,a=>(kt(),Wt("button",{key:a,class:Jt(["cbtn",{on:Z(q).snap.speed===a&&!Z(q).snap.paused}]),onClick:l=>Z(sm)(a)},wt(Z(q).speedLabels[a]),11,KT))),128))]),I("div",ZT,[I("button",{class:Jt(["cbtn",{on:Z(q).tour}]),onClick:o[4]||(o[4]=(...a)=>Z(wa)&&Z(wa)(...a))},"◎ 园区巡游",2),I("button",{class:Jt(["cbtn",{on:e.value==="sur"}]),onClick:o[5]||(o[5]=a=>s("sur"))},"🖥 监控模拟",2)]),re(dm,{class:"crow",views:["greenhouse","garden","factory"]})],512),[[Di,e.value==="ctrl"]]),e.value==="sur"?(kt(),ka(pm,{key:0,fluid:""})):qn("",!0)])],512),[[Di,t.value]])],2))}},QT=$e(JT,[["__scopeId","data-v-7a0a7d4d"]]),tA={__name:"App",setup(n){const t=rr(null),{mode:e}=k1();let i=null;return mr(()=>{i=new z1(t.value),i1(i),i.start(),l1()}),gr(()=>{c1(),i&&i.dispose()}),(s,r)=>(kt(),Wt("div",{class:Jt(["app","mode-"+Z(e)])},[I("div",{ref_key:"stage",ref:t,class:"stage"},null,512),r[0]||(r[0]=I("div",{class:"vignette"},null,-1)),Z(e)==="mobile"?(kt(),Wt(Se,{key:0},[re(TT),re(QT)],64)):(kt(),Wt(Se,{key:1},[re(K1),re(sE),re(fE),re(Ub),Z(q).video?(kt(),ka(pm,{key:0})):qn("",!0),re(Xb),re(Tb),re(iT),re(_T)],64))],2))}},eA=$e(tA,[["__scopeId","data-v-bf4f776d"]]);Z0(eA).mount("#app");
