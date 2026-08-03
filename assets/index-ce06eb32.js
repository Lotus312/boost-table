(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function n(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(s){if(s.ep)return;s.ep=!0;const o=n(s);fetch(s.href,o)}})();/*!
 * Vue.js v2.7.16
 * (c) 2014-2023 Evan You
 * Released under the MIT License.
 */var H=Object.freeze({}),w=Array.isArray;function y(t){return t==null}function p(t){return t!=null}function A(t){return t===!0}function xo(t){return t===!1}function fe(t){return typeof t=="string"||typeof t=="number"||typeof t=="symbol"||typeof t=="boolean"}function R(t){return typeof t=="function"}function N(t){return t!==null&&typeof t=="object"}var Tn=Object.prototype.toString;function V(t){return Tn.call(t)==="[object Object]"}function Co(t){return Tn.call(t)==="[object RegExp]"}function bs(t){var e=parseFloat(String(t));return e>=0&&Math.floor(e)===e&&isFinite(t)}function sn(t){return p(t)&&typeof t.then=="function"&&typeof t.catch=="function"}function wo(t){return t==null?"":Array.isArray(t)||V(t)&&t.toString===Tn?JSON.stringify(t,So,2):String(t)}function So(t,e){return e&&e.__v_isRef?e.value:e}function re(t){var e=parseFloat(t);return isNaN(e)?t:e}function Q(t,e){for(var n=Object.create(null),a=t.split(","),s=0;s<a.length;s++)n[a[s]]=!0;return e?function(o){return n[o.toLowerCase()]}:function(o){return n[o]}}Q("slot,component",!0);var ko=Q("key,ref,slot,slot-scope,is");function bt(t,e){var n=t.length;if(n){if(e===t[n-1]){t.length=n-1;return}var a=t.indexOf(e);if(a>-1)return t.splice(a,1)}}var Io=Object.prototype.hasOwnProperty;function F(t,e){return Io.call(t,e)}function Pt(t){var e=Object.create(null);return function(a){var s=e[a];return s||(e[a]=t(a))}}var $o=/-(\w)/g,zt=Pt(function(t){return t.replace($o,function(e,n){return n?n.toUpperCase():""})}),Do=Pt(function(t){return t.charAt(0).toUpperCase()+t.slice(1)}),To=/\B([A-Z])/g,me=Pt(function(t){return t.replace(To,"-$1").toLowerCase()});function Ro(t,e){function n(a){var s=arguments.length;return s?s>1?t.apply(e,arguments):t.call(e,a):t.call(e)}return n._length=t.length,n}function zo(t,e){return t.bind(e)}var _s=Function.prototype.bind?zo:Ro;function on(t,e){e=e||0;for(var n=t.length-e,a=new Array(n);n--;)a[n]=t[n+e];return a}function T(t,e){for(var n in e)t[n]=e[n];return t}function ys(t){for(var e={},n=0;n<t.length;n++)t[n]&&T(e,t[n]);return e}function M(t,e,n){}var _e=function(t,e,n){return!1},xs=function(t){return t};function At(t,e){if(t===e)return!0;var n=N(t),a=N(e);if(n&&a)try{var s=Array.isArray(t),o=Array.isArray(e);if(s&&o)return t.length===e.length&&t.every(function(l,c){return At(l,e[c])});if(t instanceof Date&&e instanceof Date)return t.getTime()===e.getTime();if(!s&&!o){var i=Object.keys(t),r=Object.keys(e);return i.length===r.length&&i.every(function(l){return At(t[l],e[l])})}else return!1}catch{return!1}else return!n&&!a?String(t)===String(e):!1}function Cs(t,e){for(var n=0;n<t.length;n++)if(At(t[n],e))return n;return-1}function Me(t){var e=!1;return function(){e||(e=!0,t.apply(this,arguments))}}function Ao(t,e){return t===e?t===0&&1/t!==1/e:t===t||e===e}var Xn="data-server-rendered",We=["component","directive","filter"],ws=["beforeCreate","created","beforeMount","mounted","beforeUpdate","updated","beforeDestroy","destroyed","activated","deactivated","errorCaptured","serverPrefetch","renderTracked","renderTriggered"],Z={optionMergeStrategies:Object.create(null),silent:!1,productionTip:!1,devtools:!1,performance:!1,errorHandler:null,warnHandler:null,ignoredElements:[],keyCodes:Object.create(null),isReservedTag:_e,isReservedAttr:_e,isUnknownElement:_e,getTagNamespace:M,parsePlatformTagName:xs,mustUseProp:_e,async:!0,_lifecycleHooks:ws},Eo=/a-zA-Z\u00B7\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u037D\u037F-\u1FFF\u200C-\u200D\u203F-\u2040\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD/;function Ss(t){var e=(t+"").charCodeAt(0);return e===36||e===95}function ht(t,e,n,a){Object.defineProperty(t,e,{value:n,enumerable:!!a,writable:!0,configurable:!0})}var Oo=new RegExp("[^".concat(Eo.source,".$_\\d]"));function Mo(t){if(!Oo.test(t)){var e=t.split(".");return function(n){for(var a=0;a<e.length;a++){if(!n)return;n=n[e[a]]}return n}}}var Po="__proto__"in{},W=typeof window<"u",J=W&&window.navigator.userAgent.toLowerCase(),Vt=J&&/msie|trident/.test(J),Ut=J&&J.indexOf("msie 9.0")>0,ks=J&&J.indexOf("edge/")>0;J&&J.indexOf("android")>0;var No=J&&/iphone|ipad|ipod|ios/.test(J),Qn=J&&J.match(/firefox\/(\d+)/),rn={}.watch,Is=!1;if(W)try{var ta={};Object.defineProperty(ta,"passive",{get:function(){Is=!0}}),window.addEventListener("test-passive",null,ta)}catch{}var ye,ve=function(){return ye===void 0&&(!W&&typeof global<"u"?ye=global.process&&global.process.env.VUE_ENV==="server":ye=!1),ye},Pe=W&&window.__VUE_DEVTOOLS_GLOBAL_HOOK__;function Ht(t){return typeof t=="function"&&/native code/.test(t.toString())}var ge=typeof Symbol<"u"&&Ht(Symbol)&&typeof Reflect<"u"&&Ht(Reflect.ownKeys),le;typeof Set<"u"&&Ht(Set)?le=Set:le=function(){function t(){this.set=Object.create(null)}return t.prototype.has=function(e){return this.set[e]===!0},t.prototype.add=function(e){this.set[e]=!0},t.prototype.clear=function(){this.set=Object.create(null)},t}();var $t=null;function ft(t){t===void 0&&(t=null),t||$t&&$t._scope.off(),$t=t,t&&t._scope.on()}var U=function(){function t(e,n,a,s,o,i,r,l){this.tag=e,this.data=n,this.children=a,this.text=s,this.elm=o,this.ns=void 0,this.context=i,this.fnContext=void 0,this.fnOptions=void 0,this.fnScopeId=void 0,this.key=n&&n.key,this.componentOptions=r,this.componentInstance=void 0,this.parent=void 0,this.raw=!1,this.isStatic=!1,this.isRootInsert=!0,this.isComment=!1,this.isCloned=!1,this.isOnce=!1,this.asyncFactory=l,this.asyncMeta=void 0,this.isAsyncPlaceholder=!1}return Object.defineProperty(t.prototype,"child",{get:function(){return this.componentInstance},enumerable:!1,configurable:!0}),t}(),Dt=function(t){t===void 0&&(t="");var e=new U;return e.text=t,e.isComment=!0,e};function jt(t){return new U(void 0,void 0,void 0,String(t))}function ln(t){var e=new U(t.tag,t.data,t.children&&t.children.slice(),t.text,t.elm,t.context,t.componentOptions,t.asyncFactory);return e.ns=t.ns,e.isStatic=t.isStatic,e.key=t.key,e.isComment=t.isComment,e.fnContext=t.fnContext,e.fnOptions=t.fnOptions,e.fnScopeId=t.fnScopeId,e.asyncMeta=t.asyncMeta,e.isCloned=!0,e}var Lo=0,De=[],Fo=function(){for(var t=0;t<De.length;t++){var e=De[t];e.subs=e.subs.filter(function(n){return n}),e._pending=!1}De.length=0},mt=function(){function t(){this._pending=!1,this.id=Lo++,this.subs=[]}return t.prototype.addSub=function(e){this.subs.push(e)},t.prototype.removeSub=function(e){this.subs[this.subs.indexOf(e)]=null,this._pending||(this._pending=!0,De.push(this))},t.prototype.depend=function(e){t.target&&t.target.addDep(this)},t.prototype.notify=function(e){for(var n=this.subs.filter(function(i){return i}),a=0,s=n.length;a<s;a++){var o=n[a];o.update()}},t}();mt.target=null;var Te=[];function Wt(t){Te.push(t),mt.target=t}function Yt(){Te.pop(),mt.target=Te[Te.length-1]}var $s=Array.prototype,Ne=Object.create($s),jo=["push","pop","shift","unshift","splice","sort","reverse"];jo.forEach(function(t){var e=$s[t];ht(Ne,t,function(){for(var a=[],s=0;s<arguments.length;s++)a[s]=arguments[s];var o=e.apply(this,a),i=this.__ob__,r;switch(t){case"push":case"unshift":r=a;break;case"splice":r=a.slice(2);break}return r&&i.observeArray(r),i.dep.notify(),o})});var ea=Object.getOwnPropertyNames(Ne),Ds={},Rn=!0;function vt(t){Rn=t}var Ko={notify:M,depend:M,addSub:M,removeSub:M},na=function(){function t(e,n,a){if(n===void 0&&(n=!1),a===void 0&&(a=!1),this.value=e,this.shallow=n,this.mock=a,this.dep=a?Ko:new mt,this.vmCount=0,ht(e,"__ob__",this),w(e)){if(!a)if(Po)e.__proto__=Ne;else for(var s=0,o=ea.length;s<o;s++){var i=ea[s];ht(e,i,Ne[i])}n||this.observeArray(e)}else for(var r=Object.keys(e),s=0;s<r.length;s++){var i=r[s];Et(e,i,Ds,void 0,n,a)}}return t.prototype.observeArray=function(e){for(var n=0,a=e.length;n<a;n++)lt(e[n],!1,this.mock)},t}();function lt(t,e,n){if(t&&F(t,"__ob__")&&t.__ob__ instanceof na)return t.__ob__;if(Rn&&(n||!ve())&&(w(t)||V(t))&&Object.isExtensible(t)&&!t.__v_skip&&!st(t)&&!(t instanceof U))return new na(t,e,n)}function Et(t,e,n,a,s,o,i){i===void 0&&(i=!1);var r=new mt,l=Object.getOwnPropertyDescriptor(t,e);if(!(l&&l.configurable===!1)){var c=l&&l.get,h=l&&l.set;(!c||h)&&(n===Ds||arguments.length===2)&&(n=t[e]);var m=s?n&&n.__ob__:lt(n,!1,o);return Object.defineProperty(t,e,{enumerable:!0,configurable:!0,get:function(){var b=c?c.call(t):n;return mt.target&&(r.depend(),m&&(m.dep.depend(),w(b)&&Rs(b))),st(b)&&!s?b.value:b},set:function(b){var I=c?c.call(t):n;if(Ao(I,b)){if(h)h.call(t,b);else{if(c)return;if(!s&&st(I)&&!st(b)){I.value=b;return}else n=b}m=s?b&&b.__ob__:lt(b,!1,o),r.notify()}}}),r}}function zn(t,e,n){if(!An(t)){var a=t.__ob__;return w(t)&&bs(e)?(t.length=Math.max(t.length,e),t.splice(e,1,n),a&&!a.shallow&&a.mock&&lt(n,!1,!0),n):e in t&&!(e in Object.prototype)?(t[e]=n,n):t._isVue||a&&a.vmCount?n:a?(Et(a.value,e,n,void 0,a.shallow,a.mock),a.dep.notify(),n):(t[e]=n,n)}}function Ts(t,e){if(w(t)&&bs(e)){t.splice(e,1);return}var n=t.__ob__;t._isVue||n&&n.vmCount||An(t)||F(t,e)&&(delete t[e],n&&n.dep.notify())}function Rs(t){for(var e=void 0,n=0,a=t.length;n<a;n++)e=t[n],e&&e.__ob__&&e.__ob__.dep.depend(),w(e)&&Rs(e)}function zs(t){return Bo(t,!0),ht(t,"__v_isShallow",!0),t}function Bo(t,e){An(t)||lt(t,e,ve())}function An(t){return!!(t&&t.__v_isReadonly)}function st(t){return!!(t&&t.__v_isRef===!0)}function cn(t,e,n){Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:function(){var a=e[n];if(st(a))return a.value;var s=a&&a.__ob__;return s&&s.dep.depend(),a},set:function(a){var s=e[n];st(s)&&!st(a)?s.value=a:e[n]=a}})}var j,Ho=function(){function t(e){e===void 0&&(e=!1),this.detached=e,this.active=!0,this.effects=[],this.cleanups=[],this.parent=j,!e&&j&&(this.index=(j.scopes||(j.scopes=[])).push(this)-1)}return t.prototype.run=function(e){if(this.active){var n=j;try{return j=this,e()}finally{j=n}}},t.prototype.on=function(){j=this},t.prototype.off=function(){j=this.parent},t.prototype.stop=function(e){if(this.active){var n=void 0,a=void 0;for(n=0,a=this.effects.length;n<a;n++)this.effects[n].teardown();for(n=0,a=this.cleanups.length;n<a;n++)this.cleanups[n]();if(this.scopes)for(n=0,a=this.scopes.length;n<a;n++)this.scopes[n].stop(!0);if(!this.detached&&this.parent&&!e){var s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0,this.active=!1}},t}();function Vo(t,e){e===void 0&&(e=j),e&&e.active&&e.effects.push(t)}function Uo(){return j}function Wo(t){var e=t._provided,n=t.$parent&&t.$parent._provided;return n===e?t._provided=Object.create(n):e}var aa=Pt(function(t){var e=t.charAt(0)==="&";t=e?t.slice(1):t;var n=t.charAt(0)==="~";t=n?t.slice(1):t;var a=t.charAt(0)==="!";return t=a?t.slice(1):t,{name:t,once:n,capture:a,passive:e}});function dn(t,e){function n(){var a=n.fns;if(w(a))for(var s=a.slice(),o=0;o<s.length;o++)gt(s[o],null,arguments,e,"v-on handler");else return gt(a,null,arguments,e,"v-on handler")}return n.fns=t,n}function As(t,e,n,a,s,o){var i,r,l,c;for(i in t)r=t[i],l=e[i],c=aa(i),y(r)||(y(l)?(y(r.fns)&&(r=t[i]=dn(r,o)),A(c.once)&&(r=t[i]=s(c.name,r,c.capture)),n(c.name,r,c.capture,c.passive,c.params)):r!==l&&(l.fns=r,t[i]=l));for(i in e)y(t[i])&&(c=aa(i),a(c.name,e[i],c.capture))}function ut(t,e,n){t instanceof U&&(t=t.data.hook||(t.data.hook={}));var a,s=t[e];function o(){n.apply(this,arguments),bt(a.fns,o)}y(s)?a=dn([o]):p(s.fns)&&A(s.merged)?(a=s,a.fns.push(o)):a=dn([s,o]),a.merged=!0,t[e]=a}function Yo(t,e,n){var a=e.options.props;if(!y(a)){var s={},o=t.attrs,i=t.props;if(p(o)||p(i))for(var r in a){var l=me(r);sa(s,i,r,l,!0)||sa(s,o,r,l,!1)}return s}}function sa(t,e,n,a,s){if(p(e)){if(F(e,n))return t[n]=e[n],s||delete e[n],!0;if(F(e,a))return t[n]=e[a],s||delete e[a],!0}return!1}function Go(t){for(var e=0;e<t.length;e++)if(w(t[e]))return Array.prototype.concat.apply([],t);return t}function En(t){return fe(t)?[jt(t)]:w(t)?Es(t):void 0}function Zt(t){return p(t)&&p(t.text)&&xo(t.isComment)}function Es(t,e){var n=[],a,s,o,i;for(a=0;a<t.length;a++)s=t[a],!(y(s)||typeof s=="boolean")&&(o=n.length-1,i=n[o],w(s)?s.length>0&&(s=Es(s,"".concat(e||"","_").concat(a)),Zt(s[0])&&Zt(i)&&(n[o]=jt(i.text+s[0].text),s.shift()),n.push.apply(n,s)):fe(s)?Zt(i)?n[o]=jt(i.text+s):s!==""&&n.push(jt(s)):Zt(s)&&Zt(i)?n[o]=jt(i.text+s.text):(A(t._isVList)&&p(s.tag)&&y(s.key)&&p(e)&&(s.key="__vlist".concat(e,"_").concat(a,"__")),n.push(s)));return n}function qo(t,e){var n=null,a,s,o,i;if(w(t)||typeof t=="string")for(n=new Array(t.length),a=0,s=t.length;a<s;a++)n[a]=e(t[a],a);else if(typeof t=="number")for(n=new Array(t),a=0;a<t;a++)n[a]=e(a+1,a);else if(N(t))if(ge&&t[Symbol.iterator]){n=[];for(var r=t[Symbol.iterator](),l=r.next();!l.done;)n.push(e(l.value,n.length)),l=r.next()}else for(o=Object.keys(t),n=new Array(o.length),a=0,s=o.length;a<s;a++)i=o[a],n[a]=e(t[i],i,a);return p(n)||(n=[]),n._isVList=!0,n}function Zo(t,e,n,a){var s=this.$scopedSlots[t],o;s?(n=n||{},a&&(n=T(T({},a),n)),o=s(n)||(R(e)?e():e)):o=this.$slots[t]||(R(e)?e():e);var i=n&&n.slot;return i?this.$createElement("template",{slot:i},o):o}function Jo(t){return Be(this.$options,"filters",t)||xs}function oa(t,e){return w(t)?t.indexOf(e)===-1:t!==e}function Xo(t,e,n,a,s){var o=Z.keyCodes[e]||n;return s&&a&&!Z.keyCodes[e]?oa(s,a):o?oa(o,t):a?me(a)!==e:t===void 0}function Qo(t,e,n,a,s){if(n&&N(n)){w(n)&&(n=ys(n));var o=void 0,i=function(l){if(l==="class"||l==="style"||ko(l))o=t;else{var c=t.attrs&&t.attrs.type;o=a||Z.mustUseProp(e,c,l)?t.domProps||(t.domProps={}):t.attrs||(t.attrs={})}var h=zt(l),m=me(l);if(!(h in o)&&!(m in o)&&(o[l]=n[l],s)){var v=t.on||(t.on={});v["update:".concat(l)]=function(b){n[l]=b}}};for(var r in n)i(r)}return t}function ti(t,e){var n=this._staticTrees||(this._staticTrees=[]),a=n[t];return a&&!e||(a=n[t]=this.$options.staticRenderFns[t].call(this._renderProxy,this._c,this),Os(a,"__static__".concat(t),!1)),a}function ei(t,e,n){return Os(t,"__once__".concat(e).concat(n?"_".concat(n):""),!0),t}function Os(t,e,n){if(w(t))for(var a=0;a<t.length;a++)t[a]&&typeof t[a]!="string"&&ia(t[a],"".concat(e,"_").concat(a),n);else ia(t,e,n)}function ia(t,e,n){t.isStatic=!0,t.key=e,t.isOnce=n}function ni(t,e){if(e&&V(e)){var n=t.on=t.on?T({},t.on):{};for(var a in e){var s=n[a],o=e[a];n[a]=s?[].concat(s,o):o}}return t}function Ms(t,e,n,a){e=e||{$stable:!n};for(var s=0;s<t.length;s++){var o=t[s];w(o)?Ms(o,e,n):o&&(o.proxy&&(o.fn.proxy=!0),e[o.key]=o.fn)}return a&&(e.$key=a),e}function ai(t,e){for(var n=0;n<e.length;n+=2){var a=e[n];typeof a=="string"&&a&&(t[e[n]]=e[n+1])}return t}function si(t,e){return typeof t=="string"?e+t:t}function Ps(t){t._o=ei,t._n=re,t._s=wo,t._l=qo,t._t=Zo,t._q=At,t._i=Cs,t._m=ti,t._f=Jo,t._k=Xo,t._b=Qo,t._v=jt,t._e=Dt,t._u=Ms,t._g=ni,t._d=ai,t._p=si}function On(t,e){if(!t||!t.length)return{};for(var n={},a=0,s=t.length;a<s;a++){var o=t[a],i=o.data;if(i&&i.attrs&&i.attrs.slot&&delete i.attrs.slot,(o.context===e||o.fnContext===e)&&i&&i.slot!=null){var r=i.slot,l=n[r]||(n[r]=[]);o.tag==="template"?l.push.apply(l,o.children||[]):l.push(o)}else(n.default||(n.default=[])).push(o)}for(var c in n)n[c].every(oi)&&delete n[c];return n}function oi(t){return t.isComment&&!t.asyncFactory||t.text===" "}function ce(t){return t.isComment&&t.asyncFactory}function ae(t,e,n,a){var s,o=Object.keys(n).length>0,i=e?!!e.$stable:!o,r=e&&e.$key;if(!e)s={};else{if(e._normalized)return e._normalized;if(i&&a&&a!==H&&r===a.$key&&!o&&!a.$hasNormal)return a;s={};for(var l in e)e[l]&&l[0]!=="$"&&(s[l]=ii(t,n,l,e[l]))}for(var c in n)c in s||(s[c]=ri(n,c));return e&&Object.isExtensible(e)&&(e._normalized=s),ht(s,"$stable",i),ht(s,"$key",r),ht(s,"$hasNormal",o),s}function ii(t,e,n,a){var s=function(){var o=$t;ft(t);var i=arguments.length?a.apply(null,arguments):a({});i=i&&typeof i=="object"&&!w(i)?[i]:En(i);var r=i&&i[0];return ft(o),i&&(!r||i.length===1&&r.isComment&&!ce(r))?void 0:i};return a.proxy&&Object.defineProperty(e,n,{get:s,enumerable:!0,configurable:!0}),s}function ri(t,e){return function(){return t[e]}}function li(t){var e=t.$options,n=e.setup;if(n){var a=t._setupContext=ci(t);ft(t),Wt();var s=gt(n,null,[t._props||zs({}),a],t,"setup");if(Yt(),ft(),R(s))e.render=s;else if(N(s))if(t._setupState=s,s.__sfc){var i=t._setupProxy={};for(var o in s)o!=="__sfc"&&cn(i,s,o)}else for(var o in s)Ss(o)||cn(t,s,o)}}function ci(t){return{get attrs(){if(!t._attrsProxy){var e=t._attrsProxy={};ht(e,"_v_attr_proxy",!0),Le(e,t.$attrs,H,t,"$attrs")}return t._attrsProxy},get listeners(){if(!t._listenersProxy){var e=t._listenersProxy={};Le(e,t.$listeners,H,t,"$listeners")}return t._listenersProxy},get slots(){return ui(t)},emit:_s(t.$emit,t),expose:function(e){e&&Object.keys(e).forEach(function(n){return cn(t,e,n)})}}}function Le(t,e,n,a,s){var o=!1;for(var i in e)i in t?e[i]!==n[i]&&(o=!0):(o=!0,di(t,i,a,s));for(var i in t)i in e||(o=!0,delete t[i]);return o}function di(t,e,n,a){Object.defineProperty(t,e,{enumerable:!0,configurable:!0,get:function(){return n[a][e]}})}function ui(t){return t._slotsProxy||Ns(t._slotsProxy={},t.$scopedSlots),t._slotsProxy}function Ns(t,e){for(var n in e)t[n]=e[n];for(var n in t)n in e||delete t[n]}function pi(t){t._vnode=null,t._staticTrees=null;var e=t.$options,n=t.$vnode=e._parentVnode,a=n&&n.context;t.$slots=On(e._renderChildren,a),t.$scopedSlots=n?ae(t.$parent,n.data.scopedSlots,t.$slots):H,t._c=function(o,i,r,l){return de(t,o,i,r,l,!1)},t.$createElement=function(o,i,r,l){return de(t,o,i,r,l,!0)};var s=n&&n.data;Et(t,"$attrs",s&&s.attrs||H,null,!0),Et(t,"$listeners",e._parentListeners||H,null,!0)}var Re=null;function hi(t){Ps(t.prototype),t.prototype.$nextTick=function(e){return Mn(e,this)},t.prototype._render=function(){var e=this,n=e.$options,a=n.render,s=n._parentVnode;s&&e._isMounted&&(e.$scopedSlots=ae(e.$parent,s.data.scopedSlots,e.$slots,e.$scopedSlots),e._slotsProxy&&Ns(e._slotsProxy,e.$scopedSlots)),e.$vnode=s;var o=$t,i=Re,r;try{ft(e),Re=e,r=a.call(e._renderProxy,e.$createElement)}catch(l){Ot(l,e,"render"),r=e._vnode}finally{Re=i,ft(o)}return w(r)&&r.length===1&&(r=r[0]),r instanceof U||(r=Dt()),r.parent=s,r}}function qe(t,e){return(t.__esModule||ge&&t[Symbol.toStringTag]==="Module")&&(t=t.default),N(t)?e.extend(t):t}function fi(t,e,n,a,s){var o=Dt();return o.asyncFactory=t,o.asyncMeta={data:e,context:n,children:a,tag:s},o}function mi(t,e){if(A(t.error)&&p(t.errorComp))return t.errorComp;if(p(t.resolved))return t.resolved;var n=Re;if(n&&p(t.owners)&&t.owners.indexOf(n)===-1&&t.owners.push(n),A(t.loading)&&p(t.loadingComp))return t.loadingComp;if(n&&!p(t.owners)){var a=t.owners=[n],s=!0,o=null,i=null;n.$on("hook:destroyed",function(){return bt(a,n)});var r=function(m){for(var v=0,b=a.length;v<b;v++)a[v].$forceUpdate();m&&(a.length=0,o!==null&&(clearTimeout(o),o=null),i!==null&&(clearTimeout(i),i=null))},l=Me(function(m){t.resolved=qe(m,e),s?a.length=0:r(!0)}),c=Me(function(m){p(t.errorComp)&&(t.error=!0,r(!0))}),h=t(l,c);return N(h)&&(sn(h)?y(t.resolved)&&h.then(l,c):sn(h.component)&&(h.component.then(l,c),p(h.error)&&(t.errorComp=qe(h.error,e)),p(h.loading)&&(t.loadingComp=qe(h.loading,e),h.delay===0?t.loading=!0:o=setTimeout(function(){o=null,y(t.resolved)&&y(t.error)&&(t.loading=!0,r(!1))},h.delay||200)),p(h.timeout)&&(i=setTimeout(function(){i=null,y(t.resolved)&&c(null)},h.timeout)))),s=!1,t.loading?t.loadingComp:t.resolved}}function Ls(t){if(w(t))for(var e=0;e<t.length;e++){var n=t[e];if(p(n)&&(p(n.componentOptions)||ce(n)))return n}}var vi=1,Fs=2;function de(t,e,n,a,s,o){return(w(n)||fe(n))&&(s=a,a=n,n=void 0),A(o)&&(s=Fs),gi(t,e,n,a,s)}function gi(t,e,n,a,s){if(p(n)&&p(n.__ob__)||(p(n)&&p(n.is)&&(e=n.is),!e))return Dt();w(a)&&R(a[0])&&(n=n||{},n.scopedSlots={default:a[0]},a.length=0),s===Fs?a=En(a):s===vi&&(a=Go(a));var o,i;if(typeof e=="string"){var r=void 0;i=t.$vnode&&t.$vnode.ns||Z.getTagNamespace(e),Z.isReservedTag(e)?o=new U(Z.parsePlatformTagName(e),n,a,void 0,void 0,t):(!n||!n.pre)&&p(r=Be(t.$options,"components",e))?o=fa(r,n,t,a,e):o=new U(e,n,a,void 0,void 0,t)}else o=fa(e,n,t,a);return w(o)?o:p(o)?(p(i)&&js(o,i),p(n)&&bi(n),o):Dt()}function js(t,e,n){if(t.ns=e,t.tag==="foreignObject"&&(e=void 0,n=!0),p(t.children))for(var a=0,s=t.children.length;a<s;a++){var o=t.children[a];p(o.tag)&&(y(o.ns)||A(n)&&o.tag!=="svg")&&js(o,e,n)}}function bi(t){N(t.style)&&Fe(t.style),N(t.class)&&Fe(t.class)}function L(t,e,n){return de($t,t,e,n,2,!0)}function Ot(t,e,n){Wt();try{if(e)for(var a=e;a=a.$parent;){var s=a.$options.errorCaptured;if(s)for(var o=0;o<s.length;o++)try{var i=s[o].call(a,t,e,n)===!1;if(i)return}catch(r){ra(r,a,"errorCaptured hook")}}ra(t,e,n)}finally{Yt()}}function gt(t,e,n,a,s){var o;try{o=n?t.apply(e,n):t.call(e),o&&!o._isVue&&sn(o)&&!o._handled&&(o.catch(function(i){return Ot(i,a,s+" (Promise/async)")}),o._handled=!0)}catch(i){Ot(i,a,s)}return o}function ra(t,e,n){if(Z.errorHandler)try{return Z.errorHandler.call(null,t,e,n)}catch(a){a!==t&&la(a)}la(t)}function la(t,e,n){if(W&&typeof console<"u")console.error(t);else throw t}var un=!1,pn=[],hn=!1;function xe(){hn=!1;var t=pn.slice(0);pn.length=0;for(var e=0;e<t.length;e++)t[e]()}var ne;if(typeof Promise<"u"&&Ht(Promise)){var _i=Promise.resolve();ne=function(){_i.then(xe),No&&setTimeout(M)},un=!0}else if(!Vt&&typeof MutationObserver<"u"&&(Ht(MutationObserver)||MutationObserver.toString()==="[object MutationObserverConstructor]")){var Ce=1,yi=new MutationObserver(xe),ca=document.createTextNode(String(Ce));yi.observe(ca,{characterData:!0}),ne=function(){Ce=(Ce+1)%2,ca.data=String(Ce)},un=!0}else typeof setImmediate<"u"&&Ht(setImmediate)?ne=function(){setImmediate(xe)}:ne=function(){setTimeout(xe,0)};function Mn(t,e){var n;if(pn.push(function(){if(t)try{t.call(e)}catch(a){Ot(a,e,"nextTick")}else n&&n(e)}),hn||(hn=!0,ne()),!t&&typeof Promise<"u")return new Promise(function(a){n=a})}var xi="2.7.16",da=new le;function Fe(t){return ze(t,da),da.clear(),t}function ze(t,e){var n,a,s=w(t);if(!(!s&&!N(t)||t.__v_skip||Object.isFrozen(t)||t instanceof U)){if(t.__ob__){var o=t.__ob__.dep.id;if(e.has(o))return;e.add(o)}if(s)for(n=t.length;n--;)ze(t[n],e);else if(st(t))ze(t.value,e);else for(a=Object.keys(t),n=a.length;n--;)ze(t[a[n]],e)}}var Ci=0,Pn=function(){function t(e,n,a,s,o){Vo(this,j&&!j._vm?j:e?e._scope:void 0),(this.vm=e)&&o&&(e._watcher=this),s?(this.deep=!!s.deep,this.user=!!s.user,this.lazy=!!s.lazy,this.sync=!!s.sync,this.before=s.before):this.deep=this.user=this.lazy=this.sync=!1,this.cb=a,this.id=++Ci,this.active=!0,this.post=!1,this.dirty=this.lazy,this.deps=[],this.newDeps=[],this.depIds=new le,this.newDepIds=new le,this.expression="",R(n)?this.getter=n:(this.getter=Mo(n),this.getter||(this.getter=M)),this.value=this.lazy?void 0:this.get()}return t.prototype.get=function(){Wt(this);var e,n=this.vm;try{e=this.getter.call(n,n)}catch(a){if(this.user)Ot(a,n,'getter for watcher "'.concat(this.expression,'"'));else throw a}finally{this.deep&&Fe(e),Yt(),this.cleanupDeps()}return e},t.prototype.addDep=function(e){var n=e.id;this.newDepIds.has(n)||(this.newDepIds.add(n),this.newDeps.push(e),this.depIds.has(n)||e.addSub(this))},t.prototype.cleanupDeps=function(){for(var e=this.deps.length;e--;){var n=this.deps[e];this.newDepIds.has(n.id)||n.removeSub(this)}var a=this.depIds;this.depIds=this.newDepIds,this.newDepIds=a,this.newDepIds.clear(),a=this.deps,this.deps=this.newDeps,this.newDeps=a,this.newDeps.length=0},t.prototype.update=function(){this.lazy?this.dirty=!0:this.sync?this.run():Li(this)},t.prototype.run=function(){if(this.active){var e=this.get();if(e!==this.value||N(e)||this.deep){var n=this.value;if(this.value=e,this.user){var a='callback for watcher "'.concat(this.expression,'"');gt(this.cb,this.vm,[e,n],this.vm,a)}else this.cb.call(this.vm,e,n)}}},t.prototype.evaluate=function(){this.value=this.get(),this.dirty=!1},t.prototype.depend=function(){for(var e=this.deps.length;e--;)this.deps[e].depend()},t.prototype.teardown=function(){if(this.vm&&!this.vm._isBeingDestroyed&&bt(this.vm._scope.effects,this),this.active){for(var e=this.deps.length;e--;)this.deps[e].removeSub(this);this.active=!1,this.onStop&&this.onStop()}},t}();function wi(t){t._events=Object.create(null),t._hasHookEvent=!1;var e=t.$options._parentListeners;e&&Ks(t,e)}var ue;function Si(t,e){ue.$on(t,e)}function ki(t,e){ue.$off(t,e)}function Ii(t,e){var n=ue;return function a(){var s=e.apply(null,arguments);s!==null&&n.$off(t,a)}}function Ks(t,e,n){ue=t,As(e,n||{},Si,ki,Ii,t),ue=void 0}function $i(t){var e=/^hook:/;t.prototype.$on=function(n,a){var s=this;if(w(n))for(var o=0,i=n.length;o<i;o++)s.$on(n[o],a);else(s._events[n]||(s._events[n]=[])).push(a),e.test(n)&&(s._hasHookEvent=!0);return s},t.prototype.$once=function(n,a){var s=this;function o(){s.$off(n,o),a.apply(s,arguments)}return o.fn=a,s.$on(n,o),s},t.prototype.$off=function(n,a){var s=this;if(!arguments.length)return s._events=Object.create(null),s;if(w(n)){for(var o=0,i=n.length;o<i;o++)s.$off(n[o],a);return s}var r=s._events[n];if(!r)return s;if(!a)return s._events[n]=null,s;for(var l,c=r.length;c--;)if(l=r[c],l===a||l.fn===a){r.splice(c,1);break}return s},t.prototype.$emit=function(n){var a=this,s=a._events[n];if(s){s=s.length>1?on(s):s;for(var o=on(arguments,1),i='event handler for "'.concat(n,'"'),r=0,l=s.length;r<l;r++)gt(s[r],a,o,a,i)}return a}}var Tt=null;function Bs(t){var e=Tt;return Tt=t,function(){Tt=e}}function Di(t){var e=t.$options,n=e.parent;if(n&&!e.abstract){for(;n.$options.abstract&&n.$parent;)n=n.$parent;n.$children.push(t)}t.$parent=n,t.$root=n?n.$root:t,t.$children=[],t.$refs={},t._provided=n?n._provided:Object.create(null),t._watcher=null,t._inactive=null,t._directInactive=!1,t._isMounted=!1,t._isDestroyed=!1,t._isBeingDestroyed=!1}function Ti(t){t.prototype._update=function(e,n){var a=this,s=a.$el,o=a._vnode,i=Bs(a);a._vnode=e,o?a.$el=a.__patch__(o,e):a.$el=a.__patch__(a.$el,e,n,!1),i(),s&&(s.__vue__=null),a.$el&&(a.$el.__vue__=a);for(var r=a;r&&r.$vnode&&r.$parent&&r.$vnode===r.$parent._vnode;)r.$parent.$el=r.$el,r=r.$parent},t.prototype.$forceUpdate=function(){var e=this;e._watcher&&e._watcher.update()},t.prototype.$destroy=function(){var e=this;if(!e._isBeingDestroyed){X(e,"beforeDestroy"),e._isBeingDestroyed=!0;var n=e.$parent;n&&!n._isBeingDestroyed&&!e.$options.abstract&&bt(n.$children,e),e._scope.stop(),e._data.__ob__&&e._data.__ob__.vmCount--,e._isDestroyed=!0,e.__patch__(e._vnode,null),X(e,"destroyed"),e.$off(),e.$el&&(e.$el.__vue__=null),e.$vnode&&(e.$vnode.parent=null)}}}function Ri(t,e,n){t.$el=e,t.$options.render||(t.$options.render=Dt),X(t,"beforeMount");var a;a=function(){t._update(t._render(),n)};var s={before:function(){t._isMounted&&!t._isDestroyed&&X(t,"beforeUpdate")}};new Pn(t,a,M,s,!0),n=!1;var o=t._preWatchers;if(o)for(var i=0;i<o.length;i++)o[i].run();return t.$vnode==null&&(t._isMounted=!0,X(t,"mounted")),t}function zi(t,e,n,a,s){var o=a.data.scopedSlots,i=t.$scopedSlots,r=!!(o&&!o.$stable||i!==H&&!i.$stable||o&&t.$scopedSlots.$key!==o.$key||!o&&t.$scopedSlots.$key),l=!!(s||t.$options._renderChildren||r),c=t.$vnode;t.$options._parentVnode=a,t.$vnode=a,t._vnode&&(t._vnode.parent=a),t.$options._renderChildren=s;var h=a.data.attrs||H;t._attrsProxy&&Le(t._attrsProxy,h,c.data&&c.data.attrs||H,t,"$attrs")&&(l=!0),t.$attrs=h,n=n||H;var m=t.$options._parentListeners;if(t._listenersProxy&&Le(t._listenersProxy,n,m||H,t,"$listeners"),t.$listeners=t.$options._parentListeners=n,Ks(t,n,m),e&&t.$options.props){vt(!1);for(var v=t._props,b=t.$options._propKeys||[],I=0;I<b.length;I++){var P=b[I],B=t.$options.props;v[P]=Bn(P,B,e,t)}vt(!0),t.$options.propsData=e}l&&(t.$slots=On(s,a.context),t.$forceUpdate())}function Hs(t){for(;t&&(t=t.$parent);)if(t._inactive)return!0;return!1}function Nn(t,e){if(e){if(t._directInactive=!1,Hs(t))return}else if(t._directInactive)return;if(t._inactive||t._inactive===null){t._inactive=!1;for(var n=0;n<t.$children.length;n++)Nn(t.$children[n]);X(t,"activated")}}function Vs(t,e){if(!(e&&(t._directInactive=!0,Hs(t)))&&!t._inactive){t._inactive=!0;for(var n=0;n<t.$children.length;n++)Vs(t.$children[n]);X(t,"deactivated")}}function X(t,e,n,a){a===void 0&&(a=!0),Wt();var s=$t,o=Uo();a&&ft(t);var i=t.$options[e],r="".concat(e," hook");if(i)for(var l=0,c=i.length;l<c;l++)gt(i[l],t,n||null,t,r);t._hasHookEvent&&t.$emit("hook:"+e),a&&(ft(s),o&&o.on()),Yt()}var it=[],Ln=[],je={},fn=!1,Fn=!1,Kt=0;function Ai(){Kt=it.length=Ln.length=0,je={},fn=Fn=!1}var Us=0,mn=Date.now;if(W&&!Vt){var Ze=window.performance;Ze&&typeof Ze.now=="function"&&mn()>document.createEvent("Event").timeStamp&&(mn=function(){return Ze.now()})}var Ei=function(t,e){if(t.post){if(!e.post)return 1}else if(e.post)return-1;return t.id-e.id};function Oi(){Us=mn(),Fn=!0;var t,e;for(it.sort(Ei),Kt=0;Kt<it.length;Kt++)t=it[Kt],t.before&&t.before(),e=t.id,je[e]=null,t.run();var n=Ln.slice(),a=it.slice();Ai(),Ni(n),Mi(a),Fo(),Pe&&Z.devtools&&Pe.emit("flush")}function Mi(t){for(var e=t.length;e--;){var n=t[e],a=n.vm;a&&a._watcher===n&&a._isMounted&&!a._isDestroyed&&X(a,"updated")}}function Pi(t){t._inactive=!1,Ln.push(t)}function Ni(t){for(var e=0;e<t.length;e++)t[e]._inactive=!0,Nn(t[e],!0)}function Li(t){var e=t.id;if(je[e]==null&&!(t===mt.target&&t.noRecurse)){if(je[e]=!0,!Fn)it.push(t);else{for(var n=it.length-1;n>Kt&&it[n].id>t.id;)n--;it.splice(n+1,0,t)}fn||(fn=!0,Mn(Oi))}}function Fi(t){var e=t.$options.provide;if(e){var n=R(e)?e.call(t):e;if(!N(n))return;for(var a=Wo(t),s=ge?Reflect.ownKeys(n):Object.keys(n),o=0;o<s.length;o++){var i=s[o];Object.defineProperty(a,i,Object.getOwnPropertyDescriptor(n,i))}}}function ji(t){var e=Ws(t.$options.inject,t);e&&(vt(!1),Object.keys(e).forEach(function(n){Et(t,n,e[n])}),vt(!0))}function Ws(t,e){if(t){for(var n=Object.create(null),a=ge?Reflect.ownKeys(t):Object.keys(t),s=0;s<a.length;s++){var o=a[s];if(o!=="__ob__"){var i=t[o].from;if(i in e._provided)n[o]=e._provided[i];else if("default"in t[o]){var r=t[o].default;n[o]=R(r)?r.call(e):r}}}return n}}function jn(t,e,n,a,s){var o=this,i=s.options,r;F(a,"_uid")?(r=Object.create(a),r._original=a):(r=a,a=a._original);var l=A(i._compiled),c=!l;this.data=t,this.props=e,this.children=n,this.parent=a,this.listeners=t.on||H,this.injections=Ws(i.inject,a),this.slots=function(){return o.$slots||ae(a,t.scopedSlots,o.$slots=On(n,a)),o.$slots},Object.defineProperty(this,"scopedSlots",{enumerable:!0,get:function(){return ae(a,t.scopedSlots,this.slots())}}),l&&(this.$options=i,this.$slots=this.slots(),this.$scopedSlots=ae(a,t.scopedSlots,this.$slots)),i._scopeId?this._c=function(h,m,v,b){var I=de(r,h,m,v,b,c);return I&&!w(I)&&(I.fnScopeId=i._scopeId,I.fnContext=a),I}:this._c=function(h,m,v,b){return de(r,h,m,v,b,c)}}Ps(jn.prototype);function Ki(t,e,n,a,s){var o=t.options,i={},r=o.props;if(p(r))for(var l in r)i[l]=Bn(l,r,e||H);else p(n.attrs)&&pa(i,n.attrs),p(n.props)&&pa(i,n.props);var c=new jn(n,i,s,a,t),h=o.render.call(null,c._c,c);if(h instanceof U)return ua(h,n,c.parent,o);if(w(h)){for(var m=En(h)||[],v=new Array(m.length),b=0;b<m.length;b++)v[b]=ua(m[b],n,c.parent,o);return v}}function ua(t,e,n,a,s){var o=ln(t);return o.fnContext=n,o.fnOptions=a,e.slot&&((o.data||(o.data={})).slot=e.slot),o}function pa(t,e){for(var n in e)t[zt(n)]=e[n]}function Ke(t){return t.name||t.__name||t._componentTag}var Kn={init:function(t,e){if(t.componentInstance&&!t.componentInstance._isDestroyed&&t.data.keepAlive){var n=t;Kn.prepatch(n,n)}else{var a=t.componentInstance=Bi(t,Tt);a.$mount(e?t.elm:void 0,e)}},prepatch:function(t,e){var n=e.componentOptions,a=e.componentInstance=t.componentInstance;zi(a,n.propsData,n.listeners,e,n.children)},insert:function(t){var e=t.context,n=t.componentInstance;n._isMounted||(n._isMounted=!0,X(n,"mounted")),t.data.keepAlive&&(e._isMounted?Pi(n):Nn(n,!0))},destroy:function(t){var e=t.componentInstance;e._isDestroyed||(t.data.keepAlive?Vs(e,!0):e.$destroy())}},ha=Object.keys(Kn);function fa(t,e,n,a,s){if(!y(t)){var o=n.$options._base;if(N(t)&&(t=o.extend(t)),typeof t=="function"){var i;if(y(t.cid)&&(i=t,t=mi(i,o),t===void 0))return fi(i,e,n,a,s);e=e||{},Vn(t),p(e.model)&&Ui(t.options,e);var r=Yo(e,t);if(A(t.options.functional))return Ki(t,r,e,n,a);var l=e.on;if(e.on=e.nativeOn,A(t.options.abstract)){var c=e.slot;e={},c&&(e.slot=c)}Hi(e);var h=Ke(t.options)||s,m=new U("vue-component-".concat(t.cid).concat(h?"-".concat(h):""),e,void 0,void 0,void 0,n,{Ctor:t,propsData:r,listeners:l,tag:s,children:a},i);return m}}}function Bi(t,e){var n={_isComponent:!0,_parentVnode:t,parent:e},a=t.data.inlineTemplate;return p(a)&&(n.render=a.render,n.staticRenderFns=a.staticRenderFns),new t.componentOptions.Ctor(n)}function Hi(t){for(var e=t.hook||(t.hook={}),n=0;n<ha.length;n++){var a=ha[n],s=e[a],o=Kn[a];s!==o&&!(s&&s._merged)&&(e[a]=s?Vi(o,s):o)}}function Vi(t,e){var n=function(a,s){t(a,s),e(a,s)};return n._merged=!0,n}function Ui(t,e){var n=t.model&&t.model.prop||"value",a=t.model&&t.model.event||"input";(e.attrs||(e.attrs={}))[n]=e.model.value;var s=e.on||(e.on={}),o=s[a],i=e.model.callback;p(o)?(w(o)?o.indexOf(i)===-1:o!==i)&&(s[a]=[i].concat(o)):s[a]=i}var Wi=M,at=Z.optionMergeStrategies;function pe(t,e,n){if(n===void 0&&(n=!0),!e)return t;for(var a,s,o,i=ge?Reflect.ownKeys(e):Object.keys(e),r=0;r<i.length;r++)a=i[r],a!=="__ob__"&&(s=t[a],o=e[a],!n||!F(t,a)?zn(t,a,o):s!==o&&V(s)&&V(o)&&pe(s,o));return t}function ma(t,e,n){return n?function(){var s=R(e)?e.call(n,n):e,o=R(t)?t.call(n,n):t;return s?pe(s,o):o}:e?t?function(){return pe(R(e)?e.call(this,this):e,R(t)?t.call(this,this):t)}:e:t}at.data=function(t,e,n){return n?ma(t,e,n):e&&typeof e!="function"?t:ma(t,e)};function Yi(t,e){var n=e?t?t.concat(e):w(e)?e:[e]:t;return n&&Gi(n)}function Gi(t){for(var e=[],n=0;n<t.length;n++)e.indexOf(t[n])===-1&&e.push(t[n]);return e}ws.forEach(function(t){at[t]=Yi});function qi(t,e,n,a){var s=Object.create(t||null);return e?T(s,e):s}We.forEach(function(t){at[t+"s"]=qi});at.watch=function(t,e,n,a){if(t===rn&&(t=void 0),e===rn&&(e=void 0),!e)return Object.create(t||null);if(!t)return e;var s={};T(s,t);for(var o in e){var i=s[o],r=e[o];i&&!w(i)&&(i=[i]),s[o]=i?i.concat(r):w(r)?r:[r]}return s};at.props=at.methods=at.inject=at.computed=function(t,e,n,a){if(!t)return e;var s=Object.create(null);return T(s,t),e&&T(s,e),s};at.provide=function(t,e){return t?function(){var n=Object.create(null);return pe(n,R(t)?t.call(this):t),e&&pe(n,R(e)?e.call(this):e,!1),n}:e};var Zi=function(t,e){return e===void 0?t:e};function Ji(t,e){var n=t.props;if(n){var a={},s,o,i;if(w(n))for(s=n.length;s--;)o=n[s],typeof o=="string"&&(i=zt(o),a[i]={type:null});else if(V(n))for(var r in n)o=n[r],i=zt(r),a[i]=V(o)?o:{type:o};t.props=a}}function Xi(t,e){var n=t.inject;if(n){var a=t.inject={};if(w(n))for(var s=0;s<n.length;s++)a[n[s]]={from:n[s]};else if(V(n))for(var o in n){var i=n[o];a[o]=V(i)?T({from:o},i):{from:i}}}}function Qi(t){var e=t.directives;if(e)for(var n in e){var a=e[n];R(a)&&(e[n]={bind:a,update:a})}}function Mt(t,e,n){if(R(e)&&(e=e.options),Ji(e),Xi(e),Qi(e),!e._base&&(e.extends&&(t=Mt(t,e.extends,n)),e.mixins))for(var a=0,s=e.mixins.length;a<s;a++)t=Mt(t,e.mixins[a],n);var o={},i;for(i in t)r(i);for(i in e)F(t,i)||r(i);function r(l){var c=at[l]||Zi;o[l]=c(t[l],e[l],n,l)}return o}function Be(t,e,n,a){if(typeof n=="string"){var s=t[e];if(F(s,n))return s[n];var o=zt(n);if(F(s,o))return s[o];var i=Do(o);if(F(s,i))return s[i];var r=s[n]||s[o]||s[i];return r}}function Bn(t,e,n,a){var s=e[t],o=!F(n,t),i=n[t],r=ga(Boolean,s.type);if(r>-1){if(o&&!F(s,"default"))i=!1;else if(i===""||i===me(t)){var l=ga(String,s.type);(l<0||r<l)&&(i=!0)}}if(i===void 0){i=tr(a,s,t);var c=Rn;vt(!0),lt(i),vt(c)}return i}function tr(t,e,n){if(F(e,"default")){var a=e.default;return t&&t.$options.propsData&&t.$options.propsData[n]===void 0&&t._props[n]!==void 0?t._props[n]:R(a)&&vn(e.type)!=="Function"?a.call(t):a}}var er=/^\s*function (\w+)/;function vn(t){var e=t&&t.toString().match(er);return e?e[1]:""}function va(t,e){return vn(t)===vn(e)}function ga(t,e){if(!w(e))return va(e,t)?0:-1;for(var n=0,a=e.length;n<a;n++)if(va(e[n],t))return n;return-1}var dt={enumerable:!0,configurable:!0,get:M,set:M};function Hn(t,e,n){dt.get=function(){return this[e][n]},dt.set=function(s){this[e][n]=s},Object.defineProperty(t,n,dt)}function nr(t){var e=t.$options;if(e.props&&ar(t,e.props),li(t),e.methods&&lr(t,e.methods),e.data)sr(t);else{var n=lt(t._data={});n&&n.vmCount++}e.computed&&rr(t,e.computed),e.watch&&e.watch!==rn&&cr(t,e.watch)}function ar(t,e){var n=t.$options.propsData||{},a=t._props=zs({}),s=t.$options._propKeys=[],o=!t.$parent;o||vt(!1);var i=function(l){s.push(l);var c=Bn(l,e,n,t);Et(a,l,c,void 0,!0),l in t||Hn(t,"_props",l)};for(var r in e)i(r);vt(!0)}function sr(t){var e=t.$options.data;e=t._data=R(e)?or(e,t):e||{},V(e)||(e={});var n=Object.keys(e),a=t.$options.props;t.$options.methods;for(var s=n.length;s--;){var o=n[s];a&&F(a,o)||Ss(o)||Hn(t,"_data",o)}var i=lt(e);i&&i.vmCount++}function or(t,e){Wt();try{return t.call(e,e)}catch(n){return Ot(n,e,"data()"),{}}finally{Yt()}}var ir={lazy:!0};function rr(t,e){var n=t._computedWatchers=Object.create(null),a=ve();for(var s in e){var o=e[s],i=R(o)?o:o.get;a||(n[s]=new Pn(t,i||M,M,ir)),s in t||Ys(t,s,o)}}function Ys(t,e,n){var a=!ve();R(n)?(dt.get=a?ba(e):_a(n),dt.set=M):(dt.get=n.get?a&&n.cache!==!1?ba(e):_a(n.get):M,dt.set=n.set||M),Object.defineProperty(t,e,dt)}function ba(t){return function(){var n=this._computedWatchers&&this._computedWatchers[t];if(n)return n.dirty&&n.evaluate(),mt.target&&n.depend(),n.value}}function _a(t){return function(){return t.call(this,this)}}function lr(t,e){t.$options.props;for(var n in e)t[n]=typeof e[n]!="function"?M:_s(e[n],t)}function cr(t,e){for(var n in e){var a=e[n];if(w(a))for(var s=0;s<a.length;s++)gn(t,n,a[s]);else gn(t,n,a)}}function gn(t,e,n,a){return V(n)&&(a=n,n=n.handler),typeof n=="string"&&(n=t[n]),t.$watch(e,n,a)}function dr(t){var e={};e.get=function(){return this._data};var n={};n.get=function(){return this._props},Object.defineProperty(t.prototype,"$data",e),Object.defineProperty(t.prototype,"$props",n),t.prototype.$set=zn,t.prototype.$delete=Ts,t.prototype.$watch=function(a,s,o){var i=this;if(V(s))return gn(i,a,s,o);o=o||{},o.user=!0;var r=new Pn(i,a,s,o);if(o.immediate){var l='callback for immediate watcher "'.concat(r.expression,'"');Wt(),gt(s,i,[r.value],i,l),Yt()}return function(){r.teardown()}}}var ur=0;function pr(t){t.prototype._init=function(e){var n=this;n._uid=ur++,n._isVue=!0,n.__v_skip=!0,n._scope=new Ho(!0),n._scope.parent=void 0,n._scope._vm=!0,e&&e._isComponent?hr(n,e):n.$options=Mt(Vn(n.constructor),e||{},n),n._renderProxy=n,n._self=n,Di(n),wi(n),pi(n),X(n,"beforeCreate",void 0,!1),ji(n),nr(n),Fi(n),X(n,"created"),n.$options.el&&n.$mount(n.$options.el)}}function hr(t,e){var n=t.$options=Object.create(t.constructor.options),a=e._parentVnode;n.parent=e.parent,n._parentVnode=a;var s=a.componentOptions;n.propsData=s.propsData,n._parentListeners=s.listeners,n._renderChildren=s.children,n._componentTag=s.tag,e.render&&(n.render=e.render,n.staticRenderFns=e.staticRenderFns)}function Vn(t){var e=t.options;if(t.super){var n=Vn(t.super),a=t.superOptions;if(n!==a){t.superOptions=n;var s=fr(t);s&&T(t.extendOptions,s),e=t.options=Mt(n,t.extendOptions),e.name&&(e.components[e.name]=t)}}return e}function fr(t){var e,n=t.options,a=t.sealedOptions;for(var s in n)n[s]!==a[s]&&(e||(e={}),e[s]=n[s]);return e}function z(t){this._init(t)}pr(z);dr(z);$i(z);Ti(z);hi(z);function mr(t){t.use=function(e){var n=this._installedPlugins||(this._installedPlugins=[]);if(n.indexOf(e)>-1)return this;var a=on(arguments,1);return a.unshift(this),R(e.install)?e.install.apply(e,a):R(e)&&e.apply(null,a),n.push(e),this}}function vr(t){t.mixin=function(e){return this.options=Mt(this.options,e),this}}function gr(t){t.cid=0;var e=1;t.extend=function(n){n=n||{};var a=this,s=a.cid,o=n._Ctor||(n._Ctor={});if(o[s])return o[s];var i=Ke(n)||Ke(a.options),r=function(c){this._init(c)};return r.prototype=Object.create(a.prototype),r.prototype.constructor=r,r.cid=e++,r.options=Mt(a.options,n),r.super=a,r.options.props&&br(r),r.options.computed&&_r(r),r.extend=a.extend,r.mixin=a.mixin,r.use=a.use,We.forEach(function(l){r[l]=a[l]}),i&&(r.options.components[i]=r),r.superOptions=a.options,r.extendOptions=n,r.sealedOptions=T({},r.options),o[s]=r,r}}function br(t){var e=t.options.props;for(var n in e)Hn(t.prototype,"_props",n)}function _r(t){var e=t.options.computed;for(var n in e)Ys(t.prototype,n,e[n])}function yr(t){We.forEach(function(e){t[e]=function(n,a){return a?(e==="component"&&V(a)&&(a.name=a.name||n,a=this.options._base.extend(a)),e==="directive"&&R(a)&&(a={bind:a,update:a}),this.options[e+"s"][n]=a,a):this.options[e+"s"][n]}})}function ya(t){return t&&(Ke(t.Ctor.options)||t.tag)}function we(t,e){return w(t)?t.indexOf(e)>-1:typeof t=="string"?t.split(",").indexOf(e)>-1:Co(t)?t.test(e):!1}function xa(t,e){var n=t.cache,a=t.keys,s=t._vnode,o=t.$vnode;for(var i in n){var r=n[i];if(r){var l=r.name;l&&!e(l)&&bn(n,i,a,s)}}o.componentOptions.children=void 0}function bn(t,e,n,a){var s=t[e];s&&(!a||s.tag!==a.tag)&&s.componentInstance.$destroy(),t[e]=null,bt(n,e)}var Ca=[String,RegExp,Array],xr={name:"keep-alive",abstract:!0,props:{include:Ca,exclude:Ca,max:[String,Number]},methods:{cacheVNode:function(){var t=this,e=t.cache,n=t.keys,a=t.vnodeToCache,s=t.keyToCache;if(a){var o=a.tag,i=a.componentInstance,r=a.componentOptions;e[s]={name:ya(r),tag:o,componentInstance:i},n.push(s),this.max&&n.length>parseInt(this.max)&&bn(e,n[0],n,this._vnode),this.vnodeToCache=null}}},created:function(){this.cache=Object.create(null),this.keys=[]},destroyed:function(){for(var t in this.cache)bn(this.cache,t,this.keys)},mounted:function(){var t=this;this.cacheVNode(),this.$watch("include",function(e){xa(t,function(n){return we(e,n)})}),this.$watch("exclude",function(e){xa(t,function(n){return!we(e,n)})})},updated:function(){this.cacheVNode()},render:function(){var t=this.$slots.default,e=Ls(t),n=e&&e.componentOptions;if(n){var a=ya(n),s=this,o=s.include,i=s.exclude;if(o&&(!a||!we(o,a))||i&&a&&we(i,a))return e;var r=this,l=r.cache,c=r.keys,h=e.key==null?n.Ctor.cid+(n.tag?"::".concat(n.tag):""):e.key;l[h]?(e.componentInstance=l[h].componentInstance,bt(c,h),c.push(h)):(this.vnodeToCache=e,this.keyToCache=h),e.data.keepAlive=!0}return e||t&&t[0]}},Cr={KeepAlive:xr};function wr(t){var e={};e.get=function(){return Z},Object.defineProperty(t,"config",e),t.util={warn:Wi,extend:T,mergeOptions:Mt,defineReactive:Et},t.set=zn,t.delete=Ts,t.nextTick=Mn,t.observable=function(n){return lt(n),n},t.options=Object.create(null),We.forEach(function(n){t.options[n+"s"]=Object.create(null)}),t.options._base=t,T(t.options.components,Cr),mr(t),vr(t),gr(t),yr(t)}wr(z);Object.defineProperty(z.prototype,"$isServer",{get:ve});Object.defineProperty(z.prototype,"$ssrContext",{get:function(){return this.$vnode&&this.$vnode.ssrContext}});Object.defineProperty(z,"FunctionalRenderContext",{value:jn});z.version=xi;var Sr=Q("style,class"),kr=Q("input,textarea,option,select,progress"),Ir=function(t,e,n){return n==="value"&&kr(t)&&e!=="button"||n==="selected"&&t==="option"||n==="checked"&&t==="input"||n==="muted"&&t==="video"},Gs=Q("contenteditable,draggable,spellcheck"),$r=Q("events,caret,typing,plaintext-only"),Dr=function(t,e){return He(e)||e==="false"?"false":t==="contenteditable"&&$r(e)?e:"true"},Tr=Q("allowfullscreen,async,autofocus,autoplay,checked,compact,controls,declare,default,defaultchecked,defaultmuted,defaultselected,defer,disabled,enabled,formnovalidate,hidden,indeterminate,inert,ismap,itemscope,loop,multiple,muted,nohref,noresize,noshade,novalidate,nowrap,open,pauseonexit,readonly,required,reversed,scoped,seamless,selected,sortable,truespeed,typemustmatch,visible"),_n="http://www.w3.org/1999/xlink",Un=function(t){return t.charAt(5)===":"&&t.slice(0,5)==="xlink"},qs=function(t){return Un(t)?t.slice(6,t.length):""},He=function(t){return t==null||t===!1};function Rr(t){for(var e=t.data,n=t,a=t;p(a.componentInstance);)a=a.componentInstance._vnode,a&&a.data&&(e=wa(a.data,e));for(;p(n=n.parent);)n&&n.data&&(e=wa(e,n.data));return zr(e.staticClass,e.class)}function wa(t,e){return{staticClass:Wn(t.staticClass,e.staticClass),class:p(t.class)?[t.class,e.class]:e.class}}function zr(t,e){return p(t)||p(e)?Wn(t,Yn(e)):""}function Wn(t,e){return t?e?t+" "+e:t:e||""}function Yn(t){return Array.isArray(t)?Ar(t):N(t)?Er(t):typeof t=="string"?t:""}function Ar(t){for(var e="",n,a=0,s=t.length;a<s;a++)p(n=Yn(t[a]))&&n!==""&&(e&&(e+=" "),e+=n);return e}function Er(t){var e="";for(var n in t)t[n]&&(e&&(e+=" "),e+=n);return e}var Or={svg:"http://www.w3.org/2000/svg",math:"http://www.w3.org/1998/Math/MathML"},Mr=Q("html,body,base,head,link,meta,style,title,address,article,aside,footer,header,h1,h2,h3,h4,h5,h6,hgroup,nav,section,div,dd,dl,dt,figcaption,figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,data,dfn,em,i,kbd,mark,q,rp,rt,rtc,ruby,s,samp,small,span,strong,sub,sup,time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,optgroup,option,output,progress,select,textarea,details,dialog,menu,menuitem,summary,content,element,shadow,template,blockquote,iframe,tfoot"),Gn=Q("svg,animate,circle,clippath,cursor,defs,desc,ellipse,filter,font-face,foreignobject,g,glyph,image,line,marker,mask,missing-glyph,path,pattern,polygon,polyline,rect,switch,symbol,text,textpath,tspan,use,view",!0),Zs=function(t){return Mr(t)||Gn(t)};function Pr(t){if(Gn(t))return"svg";if(t==="math")return"math"}var Se=Object.create(null);function Nr(t){if(!W)return!0;if(Zs(t))return!1;if(t=t.toLowerCase(),Se[t]!=null)return Se[t];var e=document.createElement(t);return t.indexOf("-")>-1?Se[t]=e.constructor===window.HTMLUnknownElement||e.constructor===window.HTMLElement:Se[t]=/HTMLUnknownElement/.test(e.toString())}var yn=Q("text,number,password,search,email,tel,url");function Lr(t){if(typeof t=="string"){var e=document.querySelector(t);return e||document.createElement("div")}else return t}function Fr(t,e){var n=document.createElement(t);return t!=="select"||e.data&&e.data.attrs&&e.data.attrs.multiple!==void 0&&n.setAttribute("multiple","multiple"),n}function jr(t,e){return document.createElementNS(Or[t],e)}function Kr(t){return document.createTextNode(t)}function Br(t){return document.createComment(t)}function Hr(t,e,n){t.insertBefore(e,n)}function Vr(t,e){t.removeChild(e)}function Ur(t,e){t.appendChild(e)}function Wr(t){return t.parentNode}function Yr(t){return t.nextSibling}function Gr(t){return t.tagName}function qr(t,e){t.textContent=e}function Zr(t,e){t.setAttribute(e,"")}var Jr=Object.freeze({__proto__:null,createElement:Fr,createElementNS:jr,createTextNode:Kr,createComment:Br,insertBefore:Hr,removeChild:Vr,appendChild:Ur,parentNode:Wr,nextSibling:Yr,tagName:Gr,setTextContent:qr,setStyleScope:Zr}),Xr={create:function(t,e){Bt(e)},update:function(t,e){t.data.ref!==e.data.ref&&(Bt(t,!0),Bt(e))},destroy:function(t){Bt(t,!0)}};function Bt(t,e){var n=t.data.ref;if(p(n)){var a=t.context,s=t.componentInstance||t.elm,o=e?null:s,i=e?void 0:s;if(R(n)){gt(n,a,[o],a,"template ref function");return}var r=t.data.refInFor,l=typeof n=="string"||typeof n=="number",c=st(n),h=a.$refs;if(l||c){if(r){var m=l?h[n]:n.value;e?w(m)&&bt(m,s):w(m)?m.includes(s)||m.push(s):l?(h[n]=[s],Sa(a,n,h[n])):n.value=[s]}else if(l){if(e&&h[n]!==s)return;h[n]=i,Sa(a,n,o)}else if(c){if(e&&n.value!==s)return;n.value=o}}}}function Sa(t,e,n){var a=t._setupState;a&&F(a,e)&&(st(a[e])?a[e].value=n:a[e]=n)}var pt=new U("",{},[]),Jt=["create","activate","update","remove","destroy"];function kt(t,e){return t.key===e.key&&t.asyncFactory===e.asyncFactory&&(t.tag===e.tag&&t.isComment===e.isComment&&p(t.data)===p(e.data)&&Qr(t,e)||A(t.isAsyncPlaceholder)&&y(e.asyncFactory.error))}function Qr(t,e){if(t.tag!=="input")return!0;var n,a=p(n=t.data)&&p(n=n.attrs)&&n.type,s=p(n=e.data)&&p(n=n.attrs)&&n.type;return a===s||yn(a)&&yn(s)}function tl(t,e,n){var a,s,o={};for(a=e;a<=n;++a)s=t[a].key,p(s)&&(o[s]=a);return o}function el(t){var e,n,a={},s=t.modules,o=t.nodeOps;for(e=0;e<Jt.length;++e)for(a[Jt[e]]=[],n=0;n<s.length;++n)p(s[n][Jt[e]])&&a[Jt[e]].push(s[n][Jt[e]]);function i(u){return new U(o.tagName(u).toLowerCase(),{},[],void 0,u)}function r(u,d){function f(){--f.listeners===0&&l(u)}return f.listeners=d,f}function l(u){var d=o.parentNode(u);p(d)&&o.removeChild(d,u)}function c(u,d,f,g,_,S,x){if(p(u.elm)&&p(S)&&(u=S[x]=ln(u)),u.isRootInsert=!_,!h(u,d,f,g)){var C=u.data,k=u.children,$=u.tag;p($)?(u.elm=u.ns?o.createElementNS(u.ns,$):o.createElement($,u),tt(u),I(u,k,d),p(C)&&B(u,d),b(f,u.elm,g)):A(u.isComment)?(u.elm=o.createComment(u.text),b(f,u.elm,g)):(u.elm=o.createTextNode(u.text),b(f,u.elm,g))}}function h(u,d,f,g){var _=u.data;if(p(_)){var S=p(u.componentInstance)&&_.keepAlive;if(p(_=_.hook)&&p(_=_.init)&&_(u,!1),p(u.componentInstance))return m(u,d),b(f,u.elm,g),A(S)&&v(u,d,f,g),!0}}function m(u,d){p(u.data.pendingInsert)&&(d.push.apply(d,u.data.pendingInsert),u.data.pendingInsert=null),u.elm=u.componentInstance.$el,P(u)?(B(u,d),tt(u)):(Bt(u),d.push(u))}function v(u,d,f,g){for(var _,S=u;S.componentInstance;)if(S=S.componentInstance._vnode,p(_=S.data)&&p(_=_.transition)){for(_=0;_<a.activate.length;++_)a.activate[_](pt,S);d.push(S);break}b(f,u.elm,g)}function b(u,d,f){p(u)&&(p(f)?o.parentNode(f)===u&&o.insertBefore(u,d,f):o.appendChild(u,d))}function I(u,d,f){if(w(d))for(var g=0;g<d.length;++g)c(d[g],f,u.elm,null,!0,d,g);else fe(u.text)&&o.appendChild(u.elm,o.createTextNode(String(u.text)))}function P(u){for(;u.componentInstance;)u=u.componentInstance._vnode;return p(u.tag)}function B(u,d){for(var f=0;f<a.create.length;++f)a.create[f](pt,u);e=u.data.hook,p(e)&&(p(e.create)&&e.create(pt,u),p(e.insert)&&d.push(u))}function tt(u){var d;if(p(d=u.fnScopeId))o.setStyleScope(u.elm,d);else for(var f=u;f;)p(d=f.context)&&p(d=d.$options._scopeId)&&o.setStyleScope(u.elm,d),f=f.parent;p(d=Tt)&&d!==u.context&&d!==u.fnContext&&p(d=d.$options._scopeId)&&o.setStyleScope(u.elm,d)}function Y(u,d,f,g,_,S){for(;g<=_;++g)c(f[g],S,u,d,!1,f,g)}function ot(u){var d,f,g=u.data;if(p(g))for(p(d=g.hook)&&p(d=d.destroy)&&d(u),d=0;d<a.destroy.length;++d)a.destroy[d](u);if(p(d=u.children))for(f=0;f<u.children.length;++f)ot(u.children[f])}function yt(u,d,f){for(;d<=f;++d){var g=u[d];p(g)&&(p(g.tag)?(Gt(g),ot(g)):l(g.elm))}}function Gt(u,d){if(p(d)||p(u.data)){var f,g=a.remove.length+1;for(p(d)?d.listeners+=g:d=r(u.elm,g),p(f=u.componentInstance)&&p(f=f._vnode)&&p(f.data)&&Gt(f,d),f=0;f<a.remove.length;++f)a.remove[f](u,d);p(f=u.data.hook)&&p(f=f.remove)?f(u,d):d()}else l(u.elm)}function xt(u,d,f,g,_){for(var S=0,x=0,C=d.length-1,k=d[0],$=d[C],D=f.length-1,O=f[0],G=f[D],Ct,wt,St,Lt,Ge=!_;S<=C&&x<=D;)y(k)?k=d[++S]:y($)?$=d[--C]:kt(k,O)?(nt(k,O,g,f,x),k=d[++S],O=f[++x]):kt($,G)?(nt($,G,g,f,D),$=d[--C],G=f[--D]):kt(k,G)?(nt(k,G,g,f,D),Ge&&o.insertBefore(u,k.elm,o.nextSibling($.elm)),k=d[++S],G=f[--D]):kt($,O)?(nt($,O,g,f,x),Ge&&o.insertBefore(u,$.elm,k.elm),$=d[--C],O=f[++x]):(y(Ct)&&(Ct=tl(d,S,C)),wt=p(O.key)?Ct[O.key]:et(O,d,S,C),y(wt)?c(O,g,u,k.elm,!1,f,x):(St=d[wt],kt(St,O)?(nt(St,O,g,f,x),d[wt]=void 0,Ge&&o.insertBefore(u,St.elm,k.elm)):c(O,g,u,k.elm,!1,f,x)),O=f[++x]);S>C?(Lt=y(f[D+1])?null:f[D+1].elm,Y(u,Lt,f,x,D,g)):x>D&&yt(d,S,C)}function et(u,d,f,g){for(var _=f;_<g;_++){var S=d[_];if(p(S)&&kt(u,S))return _}}function nt(u,d,f,g,_,S){if(u!==d){p(d.elm)&&p(g)&&(d=g[_]=ln(d));var x=d.elm=u.elm;if(A(u.isAsyncPlaceholder)){p(d.asyncFactory.resolved)?Nt(u.elm,d,f):d.isAsyncPlaceholder=!0;return}if(A(d.isStatic)&&A(u.isStatic)&&d.key===u.key&&(A(d.isCloned)||A(d.isOnce))){d.componentInstance=u.componentInstance;return}var C,k=d.data;p(k)&&p(C=k.hook)&&p(C=C.prepatch)&&C(u,d);var $=u.children,D=d.children;if(p(k)&&P(d)){for(C=0;C<a.update.length;++C)a.update[C](u,d);p(C=k.hook)&&p(C=C.update)&&C(u,d)}y(d.text)?p($)&&p(D)?$!==D&&xt(x,$,D,f,S):p(D)?(p(u.text)&&o.setTextContent(x,""),Y(x,null,D,0,D.length-1,f)):p($)?yt($,0,$.length-1):p(u.text)&&o.setTextContent(x,""):u.text!==d.text&&o.setTextContent(x,d.text),p(k)&&p(C=k.hook)&&p(C=C.postpatch)&&C(u,d)}}function qt(u,d,f){if(A(f)&&p(u.parent))u.parent.data.pendingInsert=d;else for(var g=0;g<d.length;++g)d[g].data.hook.insert(d[g])}var be=Q("attrs,class,staticClass,staticStyle,key");function Nt(u,d,f,g){var _,S=d.tag,x=d.data,C=d.children;if(g=g||x&&x.pre,d.elm=u,A(d.isComment)&&p(d.asyncFactory))return d.isAsyncPlaceholder=!0,!0;if(p(x)&&(p(_=x.hook)&&p(_=_.init)&&_(d,!0),p(_=d.componentInstance)))return m(d,f),!0;if(p(S)){if(p(C))if(!u.hasChildNodes())I(d,C,f);else if(p(_=x)&&p(_=_.domProps)&&p(_=_.innerHTML)){if(_!==u.innerHTML)return!1}else{for(var k=!0,$=u.firstChild,D=0;D<C.length;D++){if(!$||!Nt($,C[D],f,g)){k=!1;break}$=$.nextSibling}if(!k||$)return!1}if(p(x)){var O=!1;for(var G in x)if(!be(G)){O=!0,B(d,f);break}!O&&x.class&&Fe(x.class)}}else u.data!==d.text&&(u.data=d.text);return!0}return function(d,f,g,_){if(y(f)){p(d)&&ot(d);return}var S=!1,x=[];if(y(d))S=!0,c(f,x);else{var C=p(d.nodeType);if(!C&&kt(d,f))nt(d,f,x,null,null,_);else{if(C){if(d.nodeType===1&&d.hasAttribute(Xn)&&(d.removeAttribute(Xn),g=!0),A(g)&&Nt(d,f,x))return qt(f,x,!0),d;d=i(d)}var k=d.elm,$=o.parentNode(k);if(c(f,x,k._leaveCb?null:$,o.nextSibling(k)),p(f.parent))for(var D=f.parent,O=P(f);D;){for(var G=0;G<a.destroy.length;++G)a.destroy[G](D);if(D.elm=f.elm,O){for(var Ct=0;Ct<a.create.length;++Ct)a.create[Ct](pt,D);var wt=D.data.hook.insert;if(wt.merged)for(var St=wt.fns.slice(1),Lt=0;Lt<St.length;Lt++)St[Lt]()}else Bt(D);D=D.parent}p($)?yt([d],0,0):p(d.tag)&&ot(d)}}return qt(f,x,S),f.elm}}var nl={create:Je,update:Je,destroy:function(e){Je(e,pt)}};function Je(t,e){(t.data.directives||e.data.directives)&&al(t,e)}function al(t,e){var n=t===pt,a=e===pt,s=ka(t.data.directives,t.context),o=ka(e.data.directives,e.context),i=[],r=[],l,c,h;for(l in o)c=s[l],h=o[l],c?(h.oldValue=c.value,h.oldArg=c.arg,Xt(h,"update",e,t),h.def&&h.def.componentUpdated&&r.push(h)):(Xt(h,"bind",e,t),h.def&&h.def.inserted&&i.push(h));if(i.length){var m=function(){for(var v=0;v<i.length;v++)Xt(i[v],"inserted",e,t)};n?ut(e,"insert",m):m()}if(r.length&&ut(e,"postpatch",function(){for(var v=0;v<r.length;v++)Xt(r[v],"componentUpdated",e,t)}),!n)for(l in s)o[l]||Xt(s[l],"unbind",t,t,a)}var sl=Object.create(null);function ka(t,e){var n=Object.create(null);if(!t)return n;var a,s;for(a=0;a<t.length;a++){if(s=t[a],s.modifiers||(s.modifiers=sl),n[ol(s)]=s,e._setupState&&e._setupState.__sfc){var o=s.def||Be(e,"_setupState","v-"+s.name);typeof o=="function"?s.def={bind:o,update:o}:s.def=o}s.def=s.def||Be(e.$options,"directives",s.name)}return n}function ol(t){return t.rawName||"".concat(t.name,".").concat(Object.keys(t.modifiers||{}).join("."))}function Xt(t,e,n,a,s){var o=t.def&&t.def[e];if(o)try{o(n.elm,t,n,a,s)}catch(i){Ot(i,n.context,"directive ".concat(t.name," ").concat(e," hook"))}}var il=[Xr,nl];function Ia(t,e){var n=e.componentOptions;if(!(p(n)&&n.Ctor.options.inheritAttrs===!1)&&!(y(t.data.attrs)&&y(e.data.attrs))){var a,s,o,i=e.elm,r=t.data.attrs||{},l=e.data.attrs||{};(p(l.__ob__)||A(l._v_attr_proxy))&&(l=e.data.attrs=T({},l));for(a in l)s=l[a],o=r[a],o!==s&&$a(i,a,s,e.data.pre);(Vt||ks)&&l.value!==r.value&&$a(i,"value",l.value);for(a in r)y(l[a])&&(Un(a)?i.removeAttributeNS(_n,qs(a)):Gs(a)||i.removeAttribute(a))}}function $a(t,e,n,a){a||t.tagName.indexOf("-")>-1?Da(t,e,n):Tr(e)?He(n)?t.removeAttribute(e):(n=e==="allowfullscreen"&&t.tagName==="EMBED"?"true":e,t.setAttribute(e,n)):Gs(e)?t.setAttribute(e,Dr(e,n)):Un(e)?He(n)?t.removeAttributeNS(_n,qs(e)):t.setAttributeNS(_n,e,n):Da(t,e,n)}function Da(t,e,n){if(He(n))t.removeAttribute(e);else{if(Vt&&!Ut&&t.tagName==="TEXTAREA"&&e==="placeholder"&&n!==""&&!t.__ieph){var a=function(s){s.stopImmediatePropagation(),t.removeEventListener("input",a)};t.addEventListener("input",a),t.__ieph=!0}t.setAttribute(e,n)}}var rl={create:Ia,update:Ia};function Ta(t,e){var n=e.elm,a=e.data,s=t.data;if(!(y(a.staticClass)&&y(a.class)&&(y(s)||y(s.staticClass)&&y(s.class)))){var o=Rr(e),i=n._transitionClasses;p(i)&&(o=Wn(o,Yn(i))),o!==n._prevClass&&(n.setAttribute("class",o),n._prevClass=o)}}var ll={create:Ta,update:Ta},Xe="__r",Qe="__c";function cl(t){if(p(t[Xe])){var e=Vt?"change":"input";t[e]=[].concat(t[Xe],t[e]||[]),delete t[Xe]}p(t[Qe])&&(t.change=[].concat(t[Qe],t.change||[]),delete t[Qe])}var he;function dl(t,e,n){var a=he;return function s(){var o=e.apply(null,arguments);o!==null&&Js(t,s,n,a)}}var ul=un&&!(Qn&&Number(Qn[1])<=53);function pl(t,e,n,a){if(ul){var s=Us,o=e;e=o._wrapper=function(i){if(i.target===i.currentTarget||i.timeStamp>=s||i.timeStamp<=0||i.target.ownerDocument!==document)return o.apply(this,arguments)}}he.addEventListener(t,e,Is?{capture:n,passive:a}:n)}function Js(t,e,n,a){(a||he).removeEventListener(t,e._wrapper||e,n)}function tn(t,e){if(!(y(t.data.on)&&y(e.data.on))){var n=e.data.on||{},a=t.data.on||{};he=e.elm||t.elm,cl(n),As(n,a,pl,Js,dl,e.context),he=void 0}}var hl={create:tn,update:tn,destroy:function(t){return tn(t,pt)}},ke;function Ra(t,e){if(!(y(t.data.domProps)&&y(e.data.domProps))){var n,a,s=e.elm,o=t.data.domProps||{},i=e.data.domProps||{};(p(i.__ob__)||A(i._v_attr_proxy))&&(i=e.data.domProps=T({},i));for(n in o)n in i||(s[n]="");for(n in i){if(a=i[n],n==="textContent"||n==="innerHTML"){if(e.children&&(e.children.length=0),a===o[n])continue;s.childNodes.length===1&&s.removeChild(s.childNodes[0])}if(n==="value"&&s.tagName!=="PROGRESS"){s._value=a;var r=y(a)?"":String(a);fl(s,r)&&(s.value=r)}else if(n==="innerHTML"&&Gn(s.tagName)&&y(s.innerHTML)){ke=ke||document.createElement("div"),ke.innerHTML="<svg>".concat(a,"</svg>");for(var l=ke.firstChild;s.firstChild;)s.removeChild(s.firstChild);for(;l.firstChild;)s.appendChild(l.firstChild)}else if(a!==o[n])try{s[n]=a}catch{}}}}function fl(t,e){return!t.composing&&(t.tagName==="OPTION"||ml(t,e)||vl(t,e))}function ml(t,e){var n=!0;try{n=document.activeElement!==t}catch{}return n&&t.value!==e}function vl(t,e){var n=t.value,a=t._vModifiers;if(p(a)){if(a.number)return re(n)!==re(e);if(a.trim)return n.trim()!==e.trim()}return n!==e}var gl={create:Ra,update:Ra},bl=Pt(function(t){var e={},n=/;(?![^(]*\))/g,a=/:(.+)/;return t.split(n).forEach(function(s){if(s){var o=s.split(a);o.length>1&&(e[o[0].trim()]=o[1].trim())}}),e});function en(t){var e=Xs(t.style);return t.staticStyle?T(t.staticStyle,e):e}function Xs(t){return Array.isArray(t)?ys(t):typeof t=="string"?bl(t):t}function _l(t,e){var n={},a;if(e)for(var s=t;s.componentInstance;)s=s.componentInstance._vnode,s&&s.data&&(a=en(s.data))&&T(n,a);(a=en(t.data))&&T(n,a);for(var o=t;o=o.parent;)o.data&&(a=en(o.data))&&T(n,a);return n}var yl=/^--/,za=/\s*!important$/,Aa=function(t,e,n){if(yl.test(e))t.style.setProperty(e,n);else if(za.test(n))t.style.setProperty(me(e),n.replace(za,""),"important");else{var a=xl(e);if(Array.isArray(n))for(var s=0,o=n.length;s<o;s++)t.style[a]=n[s];else t.style[a]=n}},Ea=["Webkit","Moz","ms"],Ie,xl=Pt(function(t){if(Ie=Ie||document.createElement("div").style,t=zt(t),t!=="filter"&&t in Ie)return t;for(var e=t.charAt(0).toUpperCase()+t.slice(1),n=0;n<Ea.length;n++){var a=Ea[n]+e;if(a in Ie)return a}});function Oa(t,e){var n=e.data,a=t.data;if(!(y(n.staticStyle)&&y(n.style)&&y(a.staticStyle)&&y(a.style))){var s,o,i=e.elm,r=a.staticStyle,l=a.normalizedStyle||a.style||{},c=r||l,h=Xs(e.data.style)||{};e.data.normalizedStyle=p(h.__ob__)?T({},h):h;var m=_l(e,!0);for(o in c)y(m[o])&&Aa(i,o,"");for(o in m)s=m[o],Aa(i,o,s??"")}}var Cl={create:Oa,update:Oa},Qs=/\s+/;function to(t,e){if(!(!e||!(e=e.trim())))if(t.classList)e.indexOf(" ")>-1?e.split(Qs).forEach(function(a){return t.classList.add(a)}):t.classList.add(e);else{var n=" ".concat(t.getAttribute("class")||""," ");n.indexOf(" "+e+" ")<0&&t.setAttribute("class",(n+e).trim())}}function eo(t,e){if(!(!e||!(e=e.trim())))if(t.classList)e.indexOf(" ")>-1?e.split(Qs).forEach(function(s){return t.classList.remove(s)}):t.classList.remove(e),t.classList.length||t.removeAttribute("class");else{for(var n=" ".concat(t.getAttribute("class")||""," "),a=" "+e+" ";n.indexOf(a)>=0;)n=n.replace(a," ");n=n.trim(),n?t.setAttribute("class",n):t.removeAttribute("class")}}function no(t){if(t){if(typeof t=="object"){var e={};return t.css!==!1&&T(e,Ma(t.name||"v")),T(e,t),e}else if(typeof t=="string")return Ma(t)}}var Ma=Pt(function(t){return{enterClass:"".concat(t,"-enter"),enterToClass:"".concat(t,"-enter-to"),enterActiveClass:"".concat(t,"-enter-active"),leaveClass:"".concat(t,"-leave"),leaveToClass:"".concat(t,"-leave-to"),leaveActiveClass:"".concat(t,"-leave-active")}}),ao=W&&!Ut,Ft="transition",nn="animation",Ae="transition",Ve="transitionend",xn="animation",so="animationend";ao&&(window.ontransitionend===void 0&&window.onwebkittransitionend!==void 0&&(Ae="WebkitTransition",Ve="webkitTransitionEnd"),window.onanimationend===void 0&&window.onwebkitanimationend!==void 0&&(xn="WebkitAnimation",so="webkitAnimationEnd"));var Pa=W?window.requestAnimationFrame?window.requestAnimationFrame.bind(window):setTimeout:function(t){return t()};function oo(t){Pa(function(){Pa(t)})}function Rt(t,e){var n=t._transitionClasses||(t._transitionClasses=[]);n.indexOf(e)<0&&(n.push(e),to(t,e))}function rt(t,e){t._transitionClasses&&bt(t._transitionClasses,e),eo(t,e)}function io(t,e,n){var a=ro(t,e),s=a.type,o=a.timeout,i=a.propCount;if(!s)return n();var r=s===Ft?Ve:so,l=0,c=function(){t.removeEventListener(r,h),n()},h=function(m){m.target===t&&++l>=i&&c()};setTimeout(function(){l<i&&c()},o+1),t.addEventListener(r,h)}var wl=/\b(transform|all)(,|$)/;function ro(t,e){var n=window.getComputedStyle(t),a=(n[Ae+"Delay"]||"").split(", "),s=(n[Ae+"Duration"]||"").split(", "),o=Na(a,s),i=(n[xn+"Delay"]||"").split(", "),r=(n[xn+"Duration"]||"").split(", "),l=Na(i,r),c,h=0,m=0;e===Ft?o>0&&(c=Ft,h=o,m=s.length):e===nn?l>0&&(c=nn,h=l,m=r.length):(h=Math.max(o,l),c=h>0?o>l?Ft:nn:null,m=c?c===Ft?s.length:r.length:0);var v=c===Ft&&wl.test(n[Ae+"Property"]);return{type:c,timeout:h,propCount:m,hasTransform:v}}function Na(t,e){for(;t.length<e.length;)t=t.concat(t);return Math.max.apply(null,e.map(function(n,a){return La(n)+La(t[a])}))}function La(t){return Number(t.slice(0,-1).replace(",","."))*1e3}function Cn(t,e){var n=t.elm;p(n._leaveCb)&&(n._leaveCb.cancelled=!0,n._leaveCb());var a=no(t.data.transition);if(!y(a)&&!(p(n._enterCb)||n.nodeType!==1)){for(var s=a.css,o=a.type,i=a.enterClass,r=a.enterToClass,l=a.enterActiveClass,c=a.appearClass,h=a.appearToClass,m=a.appearActiveClass,v=a.beforeEnter,b=a.enter,I=a.afterEnter,P=a.enterCancelled,B=a.beforeAppear,tt=a.appear,Y=a.afterAppear,ot=a.appearCancelled,yt=a.duration,Gt=Tt,xt=Tt.$vnode;xt&&xt.parent;)Gt=xt.context,xt=xt.parent;var et=!Gt._isMounted||!t.isRootInsert;if(!(et&&!tt&&tt!=="")){var nt=et&&c?c:i,qt=et&&m?m:l,be=et&&h?h:r,Nt=et&&B||v,u=et&&R(tt)?tt:b,d=et&&Y||I,f=et&&ot||P,g=re(N(yt)?yt.enter:yt),_=s!==!1&&!Ut,S=qn(u),x=n._enterCb=Me(function(){_&&(rt(n,be),rt(n,qt)),x.cancelled?(_&&rt(n,nt),f&&f(n)):d&&d(n),n._enterCb=null});t.data.show||ut(t,"insert",function(){var C=n.parentNode,k=C&&C._pending&&C._pending[t.key];k&&k.tag===t.tag&&k.elm._leaveCb&&k.elm._leaveCb(),u&&u(n,x)}),Nt&&Nt(n),_&&(Rt(n,nt),Rt(n,qt),oo(function(){rt(n,nt),x.cancelled||(Rt(n,be),S||(co(g)?setTimeout(x,g):io(n,o,x)))})),t.data.show&&(e&&e(),u&&u(n,x)),!_&&!S&&x()}}}function lo(t,e){var n=t.elm;p(n._enterCb)&&(n._enterCb.cancelled=!0,n._enterCb());var a=no(t.data.transition);if(y(a)||n.nodeType!==1)return e();if(p(n._leaveCb))return;var s=a.css,o=a.type,i=a.leaveClass,r=a.leaveToClass,l=a.leaveActiveClass,c=a.beforeLeave,h=a.leave,m=a.afterLeave,v=a.leaveCancelled,b=a.delayLeave,I=a.duration,P=s!==!1&&!Ut,B=qn(h),tt=re(N(I)?I.leave:I),Y=n._leaveCb=Me(function(){n.parentNode&&n.parentNode._pending&&(n.parentNode._pending[t.key]=null),P&&(rt(n,r),rt(n,l)),Y.cancelled?(P&&rt(n,i),v&&v(n)):(e(),m&&m(n)),n._leaveCb=null});b?b(ot):ot();function ot(){Y.cancelled||(!t.data.show&&n.parentNode&&((n.parentNode._pending||(n.parentNode._pending={}))[t.key]=t),c&&c(n),P&&(Rt(n,i),Rt(n,l),oo(function(){rt(n,i),Y.cancelled||(Rt(n,r),B||(co(tt)?setTimeout(Y,tt):io(n,o,Y)))})),h&&h(n,Y),!P&&!B&&Y())}}function co(t){return typeof t=="number"&&!isNaN(t)}function qn(t){if(y(t))return!1;var e=t.fns;return p(e)?qn(Array.isArray(e)?e[0]:e):(t._length||t.length)>1}function Fa(t,e){e.data.show!==!0&&Cn(e)}var Sl=W?{create:Fa,activate:Fa,remove:function(t,e){t.data.show!==!0?lo(t,e):e()}}:{},kl=[rl,ll,hl,gl,Cl,Sl],Il=kl.concat(il),$l=el({nodeOps:Jr,modules:Il});Ut&&document.addEventListener("selectionchange",function(){var t=document.activeElement;t&&t.vmodel&&Zn(t,"input")});var uo={inserted:function(t,e,n,a){n.tag==="select"?(a.elm&&!a.elm._vOptions?ut(n,"postpatch",function(){uo.componentUpdated(t,e,n)}):ja(t,e,n.context),t._vOptions=[].map.call(t.options,Ue)):(n.tag==="textarea"||yn(t.type))&&(t._vModifiers=e.modifiers,e.modifiers.lazy||(t.addEventListener("compositionstart",Dl),t.addEventListener("compositionend",Ha),t.addEventListener("change",Ha),Ut&&(t.vmodel=!0)))},componentUpdated:function(t,e,n){if(n.tag==="select"){ja(t,e,n.context);var a=t._vOptions,s=t._vOptions=[].map.call(t.options,Ue);if(s.some(function(i,r){return!At(i,a[r])})){var o=t.multiple?e.value.some(function(i){return Ba(i,s)}):e.value!==e.oldValue&&Ba(e.value,s);o&&Zn(t,"change")}}}};function ja(t,e,n){Ka(t,e),(Vt||ks)&&setTimeout(function(){Ka(t,e)},0)}function Ka(t,e,n){var a=e.value,s=t.multiple;if(!(s&&!Array.isArray(a))){for(var o,i,r=0,l=t.options.length;r<l;r++)if(i=t.options[r],s)o=Cs(a,Ue(i))>-1,i.selected!==o&&(i.selected=o);else if(At(Ue(i),a)){t.selectedIndex!==r&&(t.selectedIndex=r);return}s||(t.selectedIndex=-1)}}function Ba(t,e){return e.every(function(n){return!At(n,t)})}function Ue(t){return"_value"in t?t._value:t.value}function Dl(t){t.target.composing=!0}function Ha(t){t.target.composing&&(t.target.composing=!1,Zn(t.target,"input"))}function Zn(t,e){var n=document.createEvent("HTMLEvents");n.initEvent(e,!0,!0),t.dispatchEvent(n)}function wn(t){return t.componentInstance&&(!t.data||!t.data.transition)?wn(t.componentInstance._vnode):t}var Tl={bind:function(t,e,n){var a=e.value;n=wn(n);var s=n.data&&n.data.transition,o=t.__vOriginalDisplay=t.style.display==="none"?"":t.style.display;a&&s?(n.data.show=!0,Cn(n,function(){t.style.display=o})):t.style.display=a?o:"none"},update:function(t,e,n){var a=e.value,s=e.oldValue;if(!a!=!s){n=wn(n);var o=n.data&&n.data.transition;o?(n.data.show=!0,a?Cn(n,function(){t.style.display=t.__vOriginalDisplay}):lo(n,function(){t.style.display="none"})):t.style.display=a?t.__vOriginalDisplay:"none"}},unbind:function(t,e,n,a,s){s||(t.style.display=t.__vOriginalDisplay)}},Rl={model:uo,show:Tl},po={name:String,appear:Boolean,css:Boolean,mode:String,type:String,enterClass:String,leaveClass:String,enterToClass:String,leaveToClass:String,enterActiveClass:String,leaveActiveClass:String,appearClass:String,appearActiveClass:String,appearToClass:String,duration:[Number,String,Object]};function Sn(t){var e=t&&t.componentOptions;return e&&e.Ctor.options.abstract?Sn(Ls(e.children)):t}function ho(t){var e={},n=t.$options;for(var a in n.propsData)e[a]=t[a];var s=n._parentListeners;for(var a in s)e[zt(a)]=s[a];return e}function Va(t,e){if(/\d-keep-alive$/.test(e.tag))return t("keep-alive",{props:e.componentOptions.propsData})}function zl(t){for(;t=t.parent;)if(t.data.transition)return!0}function Al(t,e){return e.key===t.key&&e.tag===t.tag}var El=function(t){return t.tag||ce(t)},Ol=function(t){return t.name==="show"},Ml={name:"transition",props:po,abstract:!0,render:function(t){var e=this,n=this.$slots.default;if(n&&(n=n.filter(El),!!n.length)){var a=this.mode,s=n[0];if(zl(this.$vnode))return s;var o=Sn(s);if(!o)return s;if(this._leaving)return Va(t,s);var i="__transition-".concat(this._uid,"-");o.key=o.key==null?o.isComment?i+"comment":i+o.tag:fe(o.key)?String(o.key).indexOf(i)===0?o.key:i+o.key:o.key;var r=(o.data||(o.data={})).transition=ho(this),l=this._vnode,c=Sn(l);if(o.data.directives&&o.data.directives.some(Ol)&&(o.data.show=!0),c&&c.data&&!Al(o,c)&&!ce(c)&&!(c.componentInstance&&c.componentInstance._vnode.isComment)){var h=c.data.transition=T({},r);if(a==="out-in")return this._leaving=!0,ut(h,"afterLeave",function(){e._leaving=!1,e.$forceUpdate()}),Va(t,s);if(a==="in-out"){if(ce(o))return l;var m,v=function(){m()};ut(r,"afterEnter",v),ut(r,"enterCancelled",v),ut(h,"delayLeave",function(b){m=b})}}return s}}},fo=T({tag:String,moveClass:String},po);delete fo.mode;var Pl={props:fo,beforeMount:function(){var t=this,e=this._update;this._update=function(n,a){var s=Bs(t);t.__patch__(t._vnode,t.kept,!1,!0),t._vnode=t.kept,s(),e.call(t,n,a)}},render:function(t){for(var e=this.tag||this.$vnode.data.tag||"span",n=Object.create(null),a=this.prevChildren=this.children,s=this.$slots.default||[],o=this.children=[],i=ho(this),r=0;r<s.length;r++){var l=s[r];l.tag&&l.key!=null&&String(l.key).indexOf("__vlist")!==0&&(o.push(l),n[l.key]=l,(l.data||(l.data={})).transition=i)}if(a){for(var c=[],h=[],r=0;r<a.length;r++){var l=a[r];l.data.transition=i,l.data.pos=l.elm.getBoundingClientRect(),n[l.key]?c.push(l):h.push(l)}this.kept=t(e,null,c),this.removed=h}return t(e,null,o)},updated:function(){var t=this.prevChildren,e=this.moveClass||(this.name||"v")+"-move";!t.length||!this.hasMove(t[0].elm,e)||(t.forEach(Nl),t.forEach(Ll),t.forEach(Fl),this._reflow=document.body.offsetHeight,t.forEach(function(n){if(n.data.moved){var a=n.elm,s=a.style;Rt(a,e),s.transform=s.WebkitTransform=s.transitionDuration="",a.addEventListener(Ve,a._moveCb=function o(i){i&&i.target!==a||(!i||/transform$/.test(i.propertyName))&&(a.removeEventListener(Ve,o),a._moveCb=null,rt(a,e))})}}))},methods:{hasMove:function(t,e){if(!ao)return!1;if(this._hasMove)return this._hasMove;var n=t.cloneNode();t._transitionClasses&&t._transitionClasses.forEach(function(s){eo(n,s)}),to(n,e),n.style.display="none",this.$el.appendChild(n);var a=ro(n);return this.$el.removeChild(n),this._hasMove=a.hasTransform}}};function Nl(t){t.elm._moveCb&&t.elm._moveCb(),t.elm._enterCb&&t.elm._enterCb()}function Ll(t){t.data.newPos=t.elm.getBoundingClientRect()}function Fl(t){var e=t.data.pos,n=t.data.newPos,a=e.left-n.left,s=e.top-n.top;if(a||s){t.data.moved=!0;var o=t.elm.style;o.transform=o.WebkitTransform="translate(".concat(a,"px,").concat(s,"px)"),o.transitionDuration="0s"}}var jl={Transition:Ml,TransitionGroup:Pl};z.config.mustUseProp=Ir;z.config.isReservedTag=Zs;z.config.isReservedAttr=Sr;z.config.getTagNamespace=Pr;z.config.isUnknownElement=Nr;T(z.options.directives,Rl);T(z.options.components,jl);z.prototype.__patch__=W?$l:M;z.prototype.$mount=function(t,e){return t=t&&W?Lr(t):void 0,Ri(this,t,e)};W&&setTimeout(function(){Z.devtools&&Pe&&Pe.emit("init",z)},0);function E(t,e,n,a,s,o,i,r){var l=typeof t=="function"?t.options:t;e&&(l.render=e,l.staticRenderFns=n,l._compiled=!0),a&&(l.functional=!0),o&&(l._scopeId="data-v-"+o);var c;if(i?(c=function(v){v=v||this.$vnode&&this.$vnode.ssrContext||this.parent&&this.parent.$vnode&&this.parent.$vnode.ssrContext,!v&&typeof __VUE_SSR_CONTEXT__<"u"&&(v=__VUE_SSR_CONTEXT__),s&&s.call(this,v),v&&v._registeredComponents&&v._registeredComponents.add(i)},l._ssrRegister=c):s&&(c=r?function(){s.call(this,(l.functional?this.parent:this).$root.$options.shadowRoot)}:s),c)if(l.functional){l._injectStyles=c;var h=l.render;l.render=function(b,I){return c.call(I),h(b,I)}}else{var m=l.beforeCreate;l.beforeCreate=m?[].concat(m,c):[c]}return{exports:t,options:l}}const Kl={name:"DemoBox",props:{component:{type:Object,default:null},code:{type:String,default:""},extraFiles:{type:Array,default:()=>[]}},data(){return{codeVisible:!1,copied:!1,activeTab:0}},computed:{allFiles(){const t=[{name:"Demo.vue",code:this.code}];return this.extraFiles.forEach(e=>{e&&e.code&&t.push({name:e.name,code:e.code})}),t},currentCode(){const t=this.allFiles[this.activeTab];return t?t.code:""},highlightedCode(){return this.highlight(this.currentCode)}},watch:{extraFiles(){this.activeTab=0}},methods:{toggleCode(){this.codeVisible=!this.codeVisible},copyCode(){navigator.clipboard.writeText(this.currentCode).then(()=>{this.copied=!0,setTimeout(()=>{this.copied=!1},2e3)})},highlight(t){if(!t)return"";const e=new Set(["import","from","export","default","return","const","let","var","function","if","else","new","this","true","false","null","undefined","void","await","async","class","extends","super","try","catch","finally","throw","typeof","instanceof","components","data","methods","computed","props","watch","mounted","created","beforeDestroy","name","template","script","style","scoped","v-if","v-else","v-else-if","v-for","v-show","v-model","v-bind","v-on","ref","ascend","descend"]),n=new Set(["template","script","style"]),a=t.split(`
`),s=[];for(const o of a){let i="",r=0;for(;r<o.length;){const l=o[r];if(l==="/"&&o[r+1]==="/"){for(i+='<span class="tok-comment">';r<o.length;){const c=o[r];c==="&"?i+="&amp;":c==="<"?i+="&lt;":c===">"?i+="&gt;":i+=c,r++}i+="</span>";break}if(l==="/"&&o[r+1]==="*"){for(i+='<span class="tok-comment">';r<o.length;){const c=o[r];if(c==="&"?i+="&amp;":c==="<"?i+="&lt;":c===">"?i+="&gt;":i+=c,c==="*"&&o[r+1]==="/"){i+="/",r+=2;break}r++}i+="</span>";continue}if(l==="'"||l==='"'||l==="`"){const c=l;for(i+='<span class="tok-string">',i+=this._escapeChar(c),r++;r<o.length&&o[r]!==c;){const h=o[r];if(h==="\\"){i+=this._escapeChar(h),r++,r<o.length&&(i+=this._escapeChar(o[r]),r++);continue}i+=this._escapeChar(h),r++}r<o.length&&(i+=this._escapeChar(c),r++),i+="</span>";continue}if(l==="<"&&(o[r+1]==="/"||/[a-zA-Z]/.test(o[r+1]))){i+="&lt;",r++;let c="";for(;r<o.length&&/[\w-]/.test(o[r]);)c+=o[r],r++;if(c){const h=n.has(c)?"tok-tag tok-vue-tag":"tok-tag";i+='<span class="'+h+'">'+c+"</span>"}for(;r<o.length&&o[r]!==">";){if(/\s/.test(o[r])){i+=o[r],r++;continue}let h="";for(;r<o.length&&/[\w:@.\-]/.test(o[r])&&o[r]!=="=";)h+=o[r],r++;if(h&&o[r]==="="){if(i+='<span class="tok-attr">'+h+"</span>=",r++,o[r]==="'"||o[r]==='"'){const m=o[r];for(i+=this._escapeChar(m),r++;r<o.length&&o[r]!==m;)i+=this._escapeChar(o[r]),r++;r<o.length&&(i+=this._escapeChar(m),r++)}}else h?i+=h:(i+=this._escapeChar(o[r]),r++)}r<o.length&&o[r]===">"&&(i+="&gt;",r++);continue}if(/\d/.test(l)){let c="";for(;r<o.length&&/[\d.]/.test(o[r]);)c+=o[r],r++;i+='<span class="tok-number">'+c+"</span>";continue}if(/[a-zA-Z_$]/.test(l)){let c="";for(;r<o.length&&/[a-zA-Z0-9_$]/.test(o[r]);)c+=o[r],r++;e.has(c)?i+='<span class="tok-keyword">'+c+"</span>":i+=c;continue}i+=this._escapeChar(l),r++}s.push(i)}return s.join(`
`)},_escapeChar(t){return t==="&"?"&amp;":t==="<"?"&lt;":t===">"?"&gt;":t}}};var Bl=function(){var e=this,n=e._self._c;return n("div",{staticClass:"demo-box"},[n("div",{staticClass:"demo-preview"},[e.component?n(e.component,{tag:"component"}):e._t("default")],2),n("div",{staticClass:"demo-meta"},[n("div",{staticClass:"demo-actions"},[n("button",{staticClass:"demo-action-btn",on:{click:e.toggleCode}},[n("svg",{attrs:{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2"}},[n("polyline",{attrs:{points:"16 18 22 12 16 6"}}),n("polyline",{attrs:{points:"8 6 2 12 8 18"}})]),e._v(" "+e._s(e.codeVisible?"收起代码":"显示代码")+" ")]),n("button",{staticClass:"demo-action-btn",on:{click:e.copyCode}},[n("svg",{attrs:{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2"}},[n("rect",{attrs:{x:"9",y:"9",width:"13",height:"13",rx:"2",ry:"2"}}),n("path",{attrs:{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"}})]),e._v(" "+e._s(e.copied?"已复制":"复制代码")+" ")])]),n("transition",{attrs:{name:"code-slide"}},[n("div",{directives:[{name:"show",rawName:"v-show",value:e.codeVisible,expression:"codeVisible"}],staticClass:"demo-code"},[e.allFiles.length>1?n("div",{staticClass:"file-tabs"},e._l(e.allFiles,function(a,s){return n("button",{key:a.name,staticClass:"file-tab",class:{active:e.activeTab===s},on:{click:function(o){e.activeTab=s}}},[e._v(e._s(a.name))])}),0):e._e(),n("pre",[n("code",{domProps:{innerHTML:e._s(e.highlightedCode)}})])])])],1)])},Hl=[],Vl=E(Kl,Bl,Hl,!1,null,null,null,null);const Ul=Vl.exports;function Wl(t){const{total:e,rowHeight:n,viewportHeight:a,scrollTop:s,overscan:o=5}=t,i=e*n;if(i<=a)return{startIndex:0,endIndex:e,offsetY:0,totalHeight:i};const r=Math.max(0,i-a),l=Math.max(0,Math.min(s,r)),c=Math.ceil(a/n),h=Math.floor(l/n),m=Math.max(0,h-o),v=Math.min(e,h+c+o),b=m*n;return{startIndex:m,endIndex:v,offsetY:b,totalHeight:i}}function Yl(t){if(!t||t.length===0)return!0;const e=t.filter(n=>n.width==null);if(e.length>0){const n=e.map(a=>a.dataIndex||a.key||"<unknown>").join(", ");return console.warn(`[BoostTable] 虚拟模式要求所有列必须设置 width，以下列缺失 width: ${n}。将降级为普通渲染器。`,e),!1}return!0}function Gl(t,e={}){var n;const a=[];let s=-1;if(e.fillBeforeFixedRight){const o=t.findIndex(i=>i.fixed==="right");if(o>=0)for(let i=o-1;i>=0;i--){const r=t[i].fixed;if(r!=="left"&&r!=="right"&&r!==!0){s=i;break}}else for(let i=t.length-1;i>=0;i--){const r=t[i].fixed;if(r!=="left"&&r!==!0){s=i;break}}}return"selectionColumnWidth"in e&&a.push(`${(n=e.selectionColumnWidth)!=null?n:48}px`),t.forEach((o,i)=>{const r=typeof o.width=="number"?`${o.width}px`:o.width;a.push(i===s?`minmax(${r}, 1fr)`:r)}),a.join(" ")}function ql(t){const e=t.length,n=new Array(e).fill(0),a=new Array(e).fill(0);let s=0;for(let i=0;i<e;i++)(t[i].fixed==="left"||t[i].fixed===!0)&&(n[i]=s,s+=t[i].width);let o=0;for(let i=e-1;i>=0;i--)t[i].fixed==="right"&&(a[i]=o,o+=t[i].width);return{leftOffsets:n,rightOffsets:a}}function It(t){return t.fixed==="left"||t.fixed===!0}function se(t){return t.fixed==="right"}function ct(t){if(t.key!=null)return t.key;if(t.dataIndex!=null)return t.dataIndex}function Zl(t){if(t!=null)return typeof t=="number"?`${t}px`:t}function Ua(t){const e={},n=Zl(t.width);return n!=null&&(e.width=n),t.align&&(e.textAlign=t.align),e}function Jl(t){return It(t)?"boost-table-cell--fixed-left":se(t)?"boost-table-cell--fixed-right":""}function Xl(t){for(let e=0;e<t.length;e++)if(se(t[e]))return ct(t[e]);return null}function Ql({onVisible:t,onHidden:e}={}){let n=!1,a=null,s=!1;function o(i){if(s)return;const r=i[0];if(!r)return;const l=r.contentRect,c=l.width===0||l.height===0;c&&!n?(n=!0,e&&e()):!c&&n&&(n=!1,t&&t())}return{observe(i){s=!1,a=new ResizeObserver(o),a.observe(i)},disconnect(){s=!0,a&&(a.disconnect(),a=null)},isHidden(){return n}}}const Wa=["descend","ascend"];function tc(t,e){const n=t.sortDirections||e||Wa;return Array.isArray(n)?n:Wa}function ec(t,e){return!t||!e?!1:t.key!=null&&e.key!=null&&t.key===e.key||t.dataIndex!=null&&e.dataIndex!=null&&t.dataIndex===e.dataIndex?!0:t===e}function nc({column:t,currentSortColumn:e,currentSortOrder:n,sortDirections:a}){const s=tc(t,a);let o;if(ec(e,t)&&n!==void 0){const i=s.indexOf(n)+1;o=i===s.length?void 0:s[i]}else o=s[0];return{sortOrder:o,sortColumn:o?t:null}}function Ee(t){const e=(t||[]).find(n=>"sortOrder"in n&&n.sortOrder);return e?{sortColumn:e,sortOrder:e.sortOrder}:{sortColumn:null,sortOrder:null}}function ac(t){const e=Ee(t);if(e.sortColumn)return e;const n=(t||[]).find(a=>a.defaultSortOrder!=null);return n?{sortColumn:n,sortOrder:n.defaultSortOrder}:{sortColumn:null,sortOrder:null}}function Ya(t){return(t||[]).some(e=>"sortOrder"in e)}function Ga(t,e){return!e||!t||typeof t.sorter!="function"?null:(n,a)=>{const s=t.sorter(n,a,e);return s!==0?e==="descend"?-s:s:0}}function sc(t,e,n){const a={};let s=n;return t&&e&&(s=t,a.column=t,a.order=e),s&&(a.field=s.dataIndex,a.columnKey=s.key!=null?s.key:s.dataIndex),a}function Jn(t){return t.key!=null?t.key:t.dataIndex}function oc(t){const e={};return(t||[]).forEach(n=>{const a=Jn(n);if(typeof n.filteredValue<"u"){e[a]=n.filteredValue;return}typeof n.defaultFilteredValue<"u"&&(e[a]=n.defaultFilteredValue)}),e}function qa(t,e,n){if(!e||!t)return t;const a=Object.entries(e).filter(([,o])=>o&&o.length>0);if(a.length===0)return t;const s={};return(n||[]).forEach(o=>{const i=Jn(o);i!=null&&(s[i]=o)}),t.filter(o=>a.every(([i,r])=>{const l=s[i];return!l||typeof l.onFilter!="function"?!0:r.some(c=>l.onFilter(c,o))}))}function ic(t){return t?!!(t.filterDropdown||t.filters&&t.filters.length>0):!1}function Qt(t,e){const n={},a=new Set((e||[]).map(s=>Jn(s)).filter(s=>s!=null).map(s=>String(s)));return Object.keys(t||{}).forEach(s=>{a.has(s)&&(n[s]=t[s])}),n}function rc(t){if(!t||!Array.isArray(t))return[];const e=[],n=a=>{a.forEach(s=>{e.push(s),s.children&&s.children.length>0&&n(s.children)})};return n(t),e}const Za={small:32,middle:40,large:48},lc=48,cc=5,Ja=4,oe={CELL:0,FIXED_CELL:3,HEADER:5,FIXED_HEADER:7,VIRTUAL_HEADER:10,VERTICAL_SCROLLBAR:20,HORIZONTAL_SCROLLBAR:21},dc=["descend","ascend"],_t="children",uc=20,pc="暂无数据";function hc(t,e=_t){if(!t)return!1;const n=t[e];return Array.isArray(n)&&n.length>0}function fc(t,e=_t){return!Array.isArray(t)||t.length===0?!1:t.some(n=>hc(n,e))}function mo(t){return Array.isArray(t)}function vo(t,e,n=_t){if(!Array.isArray(t))return[];const a=[],s=[...t];for(let o=0;o<s.length;o+=1){const i=s[o],r=go(i,e,a.length);a.push(r);const l=i[n];Array.isArray(l)&&l.length>0&&s.push(...l)}return a}function mc(t,e,n={}){const{defaultExpandAllRows:a=!1,defaultExpandedRowKeys:s=[],expandedRowKeys:o,childrenColumnName:i=_t}=n;return mo(o)?[...o]:a?vo(t,e,i):[...s||[]]}function vc(t,e,n,a={}){const{childrenColumnName:s=_t}=a;if(!Array.isArray(t))return[];const o=new Set(e||[]),i=[];let r=0;function l(c,h,m){for(const v of c){const b=go(v,n,r);r+=1;const I=v[s],P=Array.isArray(I)&&I.length>0,B=o.has(b);i.push({record:v,key:b,level:h,ancestorKeys:m,hasChildren:P,isExpanded:B}),P&&B&&l(I,h+1,[...m,b])}}return l(t,0,[]),i}function gc(t,e=_t){if(!Array.isArray(t))return[];const n=[],a=s=>{s.forEach(o=>{n.push(o);const i=o&&o[e];Array.isArray(i)&&i.length>0&&a(i)})};return a(t),n}function kn(t,e,n=_t){return!Array.isArray(t)||typeof e!="function"?t:[...t].sort(e).map(a=>{const s=a&&a[n];return!Array.isArray(s)||s.length===0?a:{...a,[n]:kn(s,e,n)}})}function Xa(t,e,n){const a=t||[];return n?a.includes(e)?a:[...a,e]:a.filter(s=>s!==e)}function go(t,e,n){return typeof e=="function"?e(t,n):e&&t[e]!=null?t[e]:t.key!=null?t.key:n}function bc(t,e){return typeof e=="number"?e:t?1:0}function _c(t,e){if(!t||typeof t!="object")return;if(typeof t.render=="function")return t.render;if(typeof t.customRender=="function")return t.customRender;const n=t.scopedSlots&&typeof t.scopedSlots.customRender=="string"?t.scopedSlots.customRender:void 0;if(n&&e){const s=e[n];if(typeof s=="function")return s}const a=t.slots&&typeof t.slots.customRender=="string"?t.slots.customRender:void 0;if(a&&e){const s=e[a];if(typeof s=="function")return s}}function Ye(t,e,n,a,s,o,i,r){var l=typeof t=="function"?t.options:t;e&&(l.render=e,l.staticRenderFns=n,l._compiled=!0),a&&(l.functional=!0),o&&(l._scopeId="data-v-"+o);var c;if(i?(c=function(v){v=v||this.$vnode&&this.$vnode.ssrContext||this.parent&&this.parent.$vnode&&this.parent.$vnode.ssrContext,!v&&typeof __VUE_SSR_CONTEXT__<"u"&&(v=__VUE_SSR_CONTEXT__),s&&s.call(this,v),v&&v._registeredComponents&&v._registeredComponents.add(i)},l._ssrRegister=c):s&&(c=r?function(){s.call(this,(l.functional?this.parent:this).$root.$options.shadowRoot)}:s),c)if(l.functional){l._injectStyles=c;var h=l.render;l.render=function(v,b){return c.call(b),h(v,b)}}else{var m=l.beforeCreate;l.beforeCreate=m?[].concat(m,c):[c]}return{exports:t,options:l}}const yc={name:"BoostTableCell",functional:!0,props:{text:{default:""},record:{type:Object,default:()=>({})},column:{type:Object,default:()=>({})},index:{type:Number,default:0},slotFn:{type:Function,default:null},compatScopedSlots:{type:Object,default:()=>({})}},render(t,e){const{text:n,record:a,column:s,index:o,slotFn:i,compatScopedSlots:r}=e.props,l=_c(s,r);let c;if(typeof i=="function"){const b=i({text:n,record:a,column:s,index:o});b!==void 0&&(c=b)}if(c===void 0&&(l?c=l({text:n,record:a,column:s,index:o,h:t}):c=n),c!=null&&typeof c=="object")return c;const h=c==null?"":String(c),m={},v=[];return s.ellipsis&&h&&(m["data-boost-tooltip"]=h,v.push("boost-table-cell-content")),t("span",{attrs:m,class:v},h)}},xc=null,Cc=null;var wc=Ye(yc,xc,Cc,!1,null,null,null,null);const Sc=wc.exports,kc="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTZweCIgaGVpZ2h0PSIxNnB4IiB2aWV3Qm94PSIwIDAgMTYgMTYiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8dGl0bGU+aWNfZG93bjwvdGl0bGU+CiAgICA8ZyBpZD0iLS0tLS0tMy40LS3lm77moIflupMiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGlkPSIzLjQuMS4x5Zu+5qCH5bqTIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMTY1MC4wMDAwMDAsIC01NDUuMDAwMDAwKSI+CiAgICAgICAgICAgIDxnIGlkPSJpY19kb3duIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNjUwLjAwMDAwMCwgNTQ1LjAwMDAwMCkiPgogICAgICAgICAgICAgICAgPHJlY3QgaWQ9IuefqeW9oiIgZmlsbD0iI0Q4RDhEOCIgb3BhY2l0eT0iMCIgeD0iMCIgeT0iMCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2Ij48L3JlY3Q+CiAgICAgICAgICAgICAgICA8ZyBpZD0iMS7lm77moIcvMTZweC/ljaDkvY3lm77lpIfku70tNCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTAuMDAwMDAwLCAwLjAwMDAwMCkiIGZpbGw9IiMzRjQ4NUEiPgogICAgICAgICAgICAgICAgICAgIDxnIGlkPSJpY29uLzEycHgvaW52ZXJ0ZWQtdHJpYW5nbGUvYm90dG9t5aSH5Lu9LTciIHRyYW5zZm9ybT0idHJhbnNsYXRlKDguMDAwMDAwLCA4LjAwMDAwMCkgcm90YXRlKC05MC4wMDAwMDApIHRyYW5zbGF0ZSgtOC4wMDAwMDAsIC04LjAwMDAwMCkgdHJhbnNsYXRlKDAuMDAwMDAwLCAwLjAwMDAwMCkiPgogICAgICAgICAgICAgICAgICAgICAgICA8cmVjdCBpZD0i55+p5b2iIiBzdHJva2U9IiMzRjQ4NUEiIHN0cm9rZS13aWR0aD0iMS4zMzMzMzMzMyIgb3BhY2l0eT0iMCIgeD0iMC42NjY2NjY2NjciIHk9IjAuNjY2NjY2NjY3IiB3aWR0aD0iMTQuNjY2NjY2NyIgaGVpZ2h0PSIxNC42NjY2NjY3Ij48L3JlY3Q+CiAgICAgICAgICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik0xMS41NzU2NTU5LDUuNzQ2OTk3MDEgTDEyLjQxNzcwMTEsMTAuNjU0Nzk1OSBDMTIuNDY3NTEwNCwxMC45NDUxMDU4IDEyLjI3MjU0NjIsMTEuMjIwODI2OSAxMS45ODIyMzYzLDExLjI3MDYzNjIgQzExLjkyMjU0NzIsMTEuMjgwODc3MiAxMS44NjE1NDk5LDExLjI4MDg3NzIgMTEuODAxODYwOCwxMS4yNzA2MzYyIEw2Ljg5NDA2MTkyLDEwLjQyODU5MSBDNi42MDM3NTIwMiwxMC4zNzg3ODE3IDYuNDA4Nzg3NzcsMTAuMTAzMDYwNiA2LjQ1ODU5NzA4LDkuODEyNzUwNzUgQzYuNDc3MjQ3NCw5LjcwNDA0ODY4IDYuNTI5MTM4OTMsOS42MDM4MDE5NCA2LjYwNzEyNjAzLDkuNTI1ODE0ODUgTDEwLjY3Mjg3OTgsNS40NjAwNjExMiBDMTAuODgxMTU5NCw1LjI1MTc4MTQ5IDExLjIxODg0NzQsNS4yNTE3ODE0OSAxMS40MjcxMjcsNS40NjAwNjExMiBDMTEuNTA1MTE0MSw1LjUzODA0ODIxIDExLjU1NzAwNTYsNS42MzgyOTQ5NSAxMS41NzU2NTU5LDUuNzQ2OTk3MDEgWiIgaWQ9Iui3r+W+hCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoOS4yMTE5MTIsIDguMDY0ODQ4KSBzY2FsZSgtMSwgMSkgcm90YXRlKC00NS4wMDAwMDApIHRyYW5zbGF0ZSgtOS4yMTE5MTIsIC04LjA2NDg0OCkgIj48L3BhdGg+CiAgICAgICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICA8L2c+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4K",Ic=7,Qa=56,te=4,$c={name:"BoostSizeMenuContent",props:{sizeOptions:{type:Array,required:!0},pageSize:{type:Number,required:!0},highlightedSizeIndex:{type:Number,default:-1},dropUp:{type:Boolean,default:!1},sizeMenuPos:{type:Object,default:()=>({left:0,top:0})}},computed:{menuStyle(){const t={left:`${this.sizeMenuPos.left}px`,zIndex:1060};return this.dropUp?t.bottom=`${this.sizeMenuPos.top}px`:t.top=`${this.sizeMenuPos.top}px`,t}},render(t){const{sizeOptions:e,pageSize:n,highlightedSizeIndex:a,dropUp:s,menuStyle:o}=this;return t("ul",{class:["boost-pagination__size-menu",{"boost-pagination__size-menu--drop-up":s}],style:o,attrs:{role:"listbox","aria-label":"每页条数选项"}},e.map((i,r)=>t("li",{key:i,attrs:{role:"presentation"}},[t("button",{class:["boost-pagination__size-option",{"boost-pagination__size-option--selected":i===n,"boost-pagination__size-option--highlighted":r===a}],attrs:{type:"button",role:"option","aria-selected":String(i===n)},on:{mouseenter:()=>this.$emit("highlight",r),click:()=>this.$emit("select",i)}},[String(i)])])))}},Dc=z.extend($c),Tc={name:"BoostPagination",props:{current:{type:Number,default:1},pageSize:{type:Number,default:10},total:{type:Number,default:0},totalPages:{type:Number,default:1},showTotal:{type:Function,default:null},hideOnSinglePage:{type:Boolean,default:!1},showSizeChanger:{type:Boolean,default:!1},pageSizeOptions:{type:Array,default:()=>["10","20","50","100"]},showQuickJumper:{type:Boolean,default:!1},position:{type:Array,default:()=>["bottomRight"]}},data(){return{jumpValue:"",sizeMenuOpen:!1,dropUp:!1,highlightedSizeIndex:-1,sizeMenuPos:{left:0,top:0},sizeMenuVm:null,icDownIcon:kc}},computed:{shouldRender(){return!(this.hideOnSinglePage&&this.totalPages<=1)},positionClass(){const t=this.position&&this.position[0];return t?`boost-pagination--${t.replace(/([A-Z])/g,"-$1").toLowerCase()}`:"boost-pagination--bottom-right"},showTotalText(){if(typeof this.showTotal!="function")return"";const t=this.total===0?0:(this.current-1)*this.pageSize+1,e=Math.min(this.current*this.pageSize,this.total);return this.showTotal(this.total,[t,e])},sizeOptions(){return this.pageSizeOptions.map(t=>Number(t))},displayPages(){const t=this.totalPages;if(t<=Ic)return Array.from({length:t},(n,a)=>a+1);const e=this.current;return e<=4?[1,2,3,4,5,"...",t]:e>=t-3?[1,"...",t-4,t-3,t-2,t-1,t]:[1,"...",e-1,e,e+1,"...",t]}},watch:{sizeMenuOpen:{immediate:!0,handler(t){typeof document<"u"&&(t?(this.highlightCurrentSize(),this.$nextTick(()=>{this.mountSizeMenu(),this.updateSizeMenuPosition(),this.bindSizeMenuScrollListeners()}),document.addEventListener("pointerdown",this.handleSizeOutsidePointerDown,!0)):(this.unmountSizeMenu(),this.unbindSizeMenuScrollListeners(),document.removeEventListener("pointerdown",this.handleSizeOutsidePointerDown,!0)))}},pageSize(){this.sizeMenuOpen&&this.highlightCurrentSize(),this.syncSizeMenuProps()},highlightedSizeIndex(){this.syncSizeMenuProps()},dropUp(){this.syncSizeMenuProps()},sizeMenuPos(){this.syncSizeMenuProps()},showSizeChanger(t){t||this.closeSizeMenu()}},beforeDestroy(){typeof document<"u"&&document.removeEventListener("pointerdown",this.handleSizeOutsidePointerDown,!0),this.unmountSizeMenu(),this.unbindSizeMenuScrollListeners()},methods:{goTo(t){t!=="..."&&(t=Math.max(1,Math.min(this.totalPages,t)),t!==this.current&&this.$emit("page-change",t,this.pageSize))},highlightCurrentSize(){const t=this.sizeOptions.indexOf(Number(this.pageSize));this.highlightedSizeIndex=t>=0?t:0},mountSizeMenu(){if(this.sizeMenuVm||typeof document>"u")return;const t=this.$el&&this.$el.closest("[data-qiankun]")||document.body,e=document.createElement("div");t.appendChild(e),this.sizeMenuVm=new Dc({propsData:{sizeOptions:this.sizeOptions,pageSize:this.pageSize,highlightedSizeIndex:this.highlightedSizeIndex,dropUp:this.dropUp,sizeMenuPos:this.sizeMenuPos}}),this.sizeMenuVm.$on("highlight",a=>{this.highlightedSizeIndex=a}),this.sizeMenuVm.$on("select",a=>{this.selectPageSize(a)}),this.sizeMenuVm.$mount(e);const n=this.$el.closest(".boost-table");if(n&&this.sizeMenuVm.$el){const a=window.getComputedStyle(n);["--boost-brand-color","--boost-brand-hover-color","--boost-brand-click-color","--boost-bg-grey-color","--boost-bg-white-color","--boost-bg-hover-color","--boost-bg-hover-solid-color","--boost-text-main-color","--boost-text-minor-color","--boost-text-explain-color","--boost-text-weak-color","--boost-border-color","--boost-font-size","--boost-header-font-size","--boost-header-font-weight"].forEach(s=>{const o=a.getPropertyValue(s);o&&this.sizeMenuVm.$el.style.setProperty(s,o)})}},unmountSizeMenu(){this.sizeMenuVm&&(this.sizeMenuVm.$destroy(),this.sizeMenuVm.$el&&this.sizeMenuVm.$el.parentNode&&this.sizeMenuVm.$el.parentNode.removeChild(this.sizeMenuVm.$el),this.sizeMenuVm=null)},syncSizeMenuProps(){this.sizeMenuVm&&(this.sizeMenuVm.pageSize=this.pageSize,this.sizeMenuVm.highlightedSizeIndex=this.highlightedSizeIndex,this.sizeMenuVm.dropUp=this.dropUp,this.sizeMenuVm.sizeMenuPos=this.sizeMenuPos,this.sizeMenuVm.$forceUpdate())},updateSizeMenuPosition(){const t=this.$refs.sizeSelect;if(!t||typeof window>"u")return;const e=t.getBoundingClientRect(),n=this.sizeMenuVm&&this.sizeMenuVm.$el,a=n?n.offsetHeight:this.sizeOptions.length*28+8,s=window.innerHeight,o=s-e.bottom,i=e.top;this.dropUp=o<a+te&&i>o;let r=e.left;r+Qa>window.innerWidth-8&&(r=window.innerWidth-Qa-8),r=Math.max(8,r),this.dropUp?this.sizeMenuPos={left:r,top:s-e.top+te}:this.sizeMenuPos={left:r,top:e.bottom+te},this.syncSizeMenuProps(),n&&this.$nextTick(()=>{const l=n.offsetHeight;if(l&&!this.dropUp&&l>a){const c=s-e.bottom;c<l+te&&i>c&&(this.dropUp=!0,this.sizeMenuPos={left:r,top:s-e.top+te},this.syncSizeMenuProps())}})},bindSizeMenuScrollListeners(){if(typeof window>"u")return;this._sizeRafId=null;const t=()=>{this._sizeRafId==null&&(this._sizeRafId=requestAnimationFrame(()=>{this._sizeRafId=null,this.updateSizeMenuPosition()}))};this._sizeScrollHandler=t,this._sizeResizeHandler=t,window.addEventListener("scroll",this._sizeScrollHandler,!0),window.addEventListener("resize",this._sizeResizeHandler)},unbindSizeMenuScrollListeners(){this._sizeRafId!=null&&(cancelAnimationFrame(this._sizeRafId),this._sizeRafId=null),this._sizeScrollHandler&&(window.removeEventListener("scroll",this._sizeScrollHandler,!0),this._sizeScrollHandler=null),this._sizeResizeHandler&&(window.removeEventListener("resize",this._sizeResizeHandler),this._sizeResizeHandler=null)},openSizeMenu(){this.sizeMenuOpen=!0},closeSizeMenu(){this.sizeMenuOpen=!1,this.dropUp=!1,this.highlightedSizeIndex=-1},toggleSizeMenu(){this.sizeMenuOpen?this.closeSizeMenu():this.openSizeMenu()},moveSizeHighlight(t){if(!this.sizeMenuOpen){this.openSizeMenu();return}const e=this.sizeOptions.length;if(!e)return;const n=this.highlightedSizeIndex<0?0:this.highlightedSizeIndex;this.highlightedSizeIndex=(n+t+e)%e},handleSizeKeydown(t){if(t.key==="ArrowDown"||t.key==="ArrowUp"){t.preventDefault(),this.moveSizeHighlight(t.key==="ArrowDown"?1:-1);return}if(t.key==="Enter"||t.key===" "){if(t.preventDefault(),!this.sizeMenuOpen){this.openSizeMenu();return}const e=this.sizeOptions[this.highlightedSizeIndex];e!==void 0&&this.selectPageSize(e);return}t.key==="Escape"&&this.sizeMenuOpen&&(t.preventDefault(),this.closeSizeMenu())},handleSizeOutsidePointerDown(t){const e=this.$refs.sizeSelect,n=this.sizeMenuVm&&this.sizeMenuVm.$el;e&&e.contains(t.target)||n&&n.contains(t.target)||this.closeSizeMenu()},selectPageSize(t){const e=Number(t);this.closeSizeMenu(),e!==this.pageSize&&this.$emit("size-change",e)},handleJump(){const t=parseInt(this.jumpValue,10);if(isNaN(t)||t<1)return;const e=Math.max(1,Math.min(this.totalPages,t));this.jumpValue="",e!==this.current&&this.$emit("page-change",e,this.pageSize)}}};var Rc=function(){var t=this,e=t._self._c;return t.shouldRender?e("div",{staticClass:"boost-pagination",class:t.positionClass},[t.showTotalText||t.showSizeChanger?e("span",{staticClass:"boost-pagination__info"},[t.showTotalText?e("span",{staticClass:"boost-pagination__total"},[t._v(t._s(t.showTotalText))]):t._e(),t.showSizeChanger?[e("span",{staticClass:"boost-pagination__size-label"},[t._v(t._s(t.showTotalText?"，每页":"每页"))]),e("span",{ref:"sizeSelect",staticClass:"boost-pagination__size-select"},[e("button",{staticClass:"boost-pagination__size-changer",class:{"boost-pagination__size-changer--open":t.sizeMenuOpen},attrs:{type:"button","aria-label":"每页条数","aria-haspopup":"listbox","aria-expanded":String(t.sizeMenuOpen)},on:{click:t.toggleSizeMenu,keydown:t.handleSizeKeydown}},[e("span",[t._v(t._s(t.pageSize))]),e("img",{staticClass:"boost-pagination__size-icon",class:{"boost-pagination__size-icon--open":t.sizeMenuOpen},attrs:{src:t.icDownIcon,alt:"","aria-hidden":"true"}})])]),e("span",{staticClass:"boost-pagination__size-unit"},[t._v("条")])]:t._e()],2):t._e(),e("button",{staticClass:"boost-pagination__prev",attrs:{type:"button",disabled:t.current<=1,"aria-label":"上一页"},on:{click:function(n){return t.goTo(t.current-1)}}},[e("svg",{attrs:{viewBox:"0 0 16 16","aria-hidden":"true"}},[e("path",{attrs:{d:"M10 3.5 5.5 8 10 12.5"}})])]),t._l(t.displayPages,function(n,a){return e("button",{key:`${n}-${a}`,staticClass:"boost-pagination__item",class:{"boost-pagination__item--active":n===t.current,"boost-pagination__item--ellipsis":n==="..."},attrs:{type:"button",disabled:n==="..."},on:{click:function(s){return t.goTo(n)}}},[t._v(" "+t._s(n==="..."?"…":n)+" ")])}),e("button",{staticClass:"boost-pagination__next",attrs:{type:"button",disabled:t.current>=t.totalPages,"aria-label":"下一页"},on:{click:function(n){return t.goTo(t.current+1)}}},[e("svg",{attrs:{viewBox:"0 0 16 16","aria-hidden":"true"}},[e("path",{attrs:{d:"m6 3.5 4.5 4.5L6 12.5"}})])]),t.showQuickJumper?e("span",{staticClass:"boost-pagination__quick-jumper"},[t._v(" 跳至 "),e("input",{attrs:{type:"text"},domProps:{value:t.jumpValue},on:{keydown:function(n){return!n.type.indexOf("key")&&t._k(n.keyCode,"enter",13,n.key,"Enter")?null:t.handleJump.apply(null,arguments)},input:function(n){t.jumpValue=n.target.value}}}),t._v(" 页 ")]):t._e()],2):t._e()},zc=[],Ac=Ye(Tc,Rc,zc,!1,null,null,null,null);const Ec=Ac.exports,an=132,ee=4,Oc={name:"BoostFilterDropdownContent",props:{column:{type:Object,required:!0},tempSelectedKeys:{type:Array,required:!0},filterMultiple:{type:Boolean,default:!0},filterRadioName:{type:String,default:""},filterItems:{type:Array,default:()=>[]},isFiltered:{type:Boolean,default:!1},customFilterDropdown:{type:[Object,Function],default:null},dropUp:{type:Boolean,default:!1},dropdownPos:{type:Object,default:()=>({left:0,top:0})}},computed:{dropdownStyle(){const t={left:`${this.dropdownPos.left}px`,zIndex:1050};return this.dropUp?t.bottom=`${this.dropdownPos.top}px`:t.top=`${this.dropdownPos.top}px`,t},customFd(){const t=this.customFilterDropdown;return t?typeof t=="object"&&(t.tag||t.componentOptions||t.text)?{functional:!0,render:()=>t}:typeof t=="object"?t:typeof t=="function"?{functional:!0,render:(e,n)=>t({prefixCls:"boost-table-filter-custom",setSelectedKeys:n.props.setSelectedKeys,selectedKeys:n.props.selectedKeys,confirm:n.props.confirm,clearFilters:n.props.clearFilters,filters:n.props.filters,visible:!0,column:n.props.column})}:null:null}},methods:{handleLabelClick(t,e){t&&t.target&&t.target.tagName==="INPUT"||(t&&typeof t.preventDefault=="function"&&t.preventDefault(),this.$emit("toggle-item",e))},handleInputChange(t){this.filterMultiple?this.$emit("toggle-item",t):this.$emit("select-single",t)}},render(t){const{dropdownStyle:e,dropUp:n,customFd:a,column:s,filterItems:o,tempSelectedKeys:i,filterMultiple:r,filterRadioName:l}=this;return t("div",{class:["boost-table-filter-dropdown",{"boost-table-filter-dropdown--drop-up":n}],style:e,on:{click:c=>c.stopPropagation()}},a?[t("div",{class:"boost-table-filter-custom"},[t(a,{props:{prefixCls:"boost-table-filter-custom",setSelectedKeys:c=>this.$emit("set-selected-keys",c),selectedKeys:i,confirm:()=>this.$emit("confirm"),clearFilters:()=>this.$emit("reset"),filters:s.filters,visible:!0,column:s}})])]:[t("ul",{class:"boost-table-filter-menu"},o.map(c=>t("li",{key:String(c.value),class:"boost-table-filter-item",style:{paddingLeft:`${16+c._depth*20}px`}},[t("label",{class:"boost-table-filter-label",on:{click:h=>this.handleLabelClick(h,c.value)}},[t("input",{attrs:{type:r?"checkbox":"radio",name:r?void 0:l,checked:i.includes(c.value)},on:{change:()=>this.handleInputChange(c.value)}}),t("span",{class:"boost-table-filter-text"},c.text)])]))),t("div",{class:"boost-table-filter-btns"},[t("button",{class:"boost-table-filter-btn boost-table-filter-reset",on:{click:()=>this.$emit("reset")}},"重置"),t("button",{class:"boost-table-filter-btn boost-table-filter-confirm",attrs:{disabled:!i.length},on:{click:()=>this.$emit("confirm")}},"确定")])])}},Mc=z.extend(Oc),Pc={name:"BoostFilterDropdown",props:{column:{type:Object,required:!0},selectedKeys:{type:Array,default:()=>[]},getPopupContainer:{type:Function,default:null}},data(){return{sVisible:!1,tempSelectedKeys:[...this.selectedKeys||[]],dropUp:!1,dropdownPos:{left:0,top:0},dropdownVm:null}},computed:{visibleControlled(){return this.column&&"filterDropdownVisible"in this.column},isVisible(){return this.visibleControlled?!!this.column.filterDropdownVisible:this.sVisible},filterMultiple(){return this.column&&"filterMultiple"in this.column?this.column.filterMultiple:!0},filterRadioName(){return`boost-filter-${this.column&&this.column.dataIndex?this.column.dataIndex:"default"}`},filterItems(){const t=this.column&&this.column.filters||[];return rc(t).filter(e=>!e.children||e.children.length===0).map(e=>{const n=this.findDepth(t,e.value);return{...e,_depth:n}})},isFiltered(){return this.column?"filtered"in this.column?!!this.column.filtered:this.selectedKeys&&this.selectedKeys.length>0:!1},customFilterDropdown(){return this.column&&this.column.filterDropdown||null},customFilterIcon(){const t=this.column&&this.column.filterIcon;return t?typeof t=="function"?{functional:!0,render:(e,{props:n})=>t({filtered:n.filtered,column:n.column})}:typeof t=="object"&&(t.tag||t.componentOptions||t.text)?{functional:!0,render:()=>t}:t:null}},watch:{selectedKeys(t){this.tempSelectedKeys=[...t||[]],this.syncDropdownProps()},tempSelectedKeys(){this.syncDropdownProps()},dropUp(){this.syncDropdownProps()},dropdownPos(){this.syncDropdownProps()},isVisible:{immediate:!0,handler(t){t?(this.tempSelectedKeys=[...this.selectedKeys||[]],this.$nextTick(()=>{this.mountDropdown(),this.updatePosition(),this.bindOutsideClick(),this.bindScrollListeners()})):(this.unmountDropdown(),this.unbindOutsideClick(),this.unbindScrollListeners())}}},beforeDestroy(){this.unmountDropdown(),this.unbindOutsideClick(),this.unbindScrollListeners()},methods:{findDepth(t,e,n=0){if(!t)return 0;for(const a of t){if(a.value===e)return n;if(a.children&&a.children.length>0){const s=this.findDepth(a.children,e,n+1);if(s>=0)return s}}return-1},mountDropdown(){if(this.dropdownVm||typeof document>"u")return;const t=this.$el&&this.$el.closest("[data-qiankun]")||document.body,e=document.createElement("div");t.appendChild(e),this.dropdownVm=new Mc({propsData:{column:this.column,tempSelectedKeys:this.tempSelectedKeys,filterMultiple:this.filterMultiple,filterRadioName:this.filterRadioName,filterItems:this.filterItems,isFiltered:this.isFiltered,customFilterDropdown:this.customFilterDropdown,dropUp:this.dropUp,dropdownPos:this.dropdownPos}}),this.dropdownVm.$on("toggle-item",a=>this.toggleItem(a)),this.dropdownVm.$on("select-single",a=>this.selectSingle(a)),this.dropdownVm.$on("set-selected-keys",a=>this.setSelectedKeys(a)),this.dropdownVm.$on("confirm",()=>this.handleConfirm()),this.dropdownVm.$on("reset",()=>this.handleReset()),this.dropdownVm.$mount(e);const n=this.$el.closest(".boost-table");if(n&&this.dropdownVm.$el){const a=window.getComputedStyle(n);["--boost-brand-color","--boost-brand-hover-color","--boost-brand-click-color","--boost-bg-grey-color","--boost-bg-white-color","--boost-bg-hover-color","--boost-bg-hover-solid-color","--boost-text-main-color","--boost-text-minor-color","--boost-text-explain-color","--boost-text-weak-color","--boost-border-color","--boost-font-size","--boost-header-font-size","--boost-header-font-weight"].forEach(s=>{const o=a.getPropertyValue(s);o&&this.dropdownVm.$el.style.setProperty(s,o)})}},unmountDropdown(){this.dropdownVm&&(this.dropdownVm.$destroy(),this.dropdownVm.$el&&this.dropdownVm.$el.parentNode&&this.dropdownVm.$el.parentNode.removeChild(this.dropdownVm.$el),this.dropdownVm=null)},syncDropdownProps(){this.dropdownVm&&(this.dropdownVm.tempSelectedKeys=this.tempSelectedKeys,this.dropdownVm.filterItems=this.filterItems,this.dropdownVm.dropUp=this.dropUp,this.dropdownVm.dropdownPos=this.dropdownPos,this.dropdownVm.$forceUpdate())},updatePosition(){const t=this.$refs.triggerRef;if(!t||typeof window>"u")return;const e=t.getBoundingClientRect(),n=this.dropdownVm&&this.dropdownVm.$el,a=n?n.offsetHeight:Math.max(200,this.filterItems.length*28+44),s=window.innerHeight,o=s-e.bottom,i=e.top;this.dropUp=o<a+ee&&i>o;let r=e.right-an+28;r=Math.max(8,r),r+an>window.innerWidth-8&&(r=window.innerWidth-an-8),this.dropUp?this.dropdownPos={left:r,top:s-e.top+ee}:this.dropdownPos={left:r,top:e.bottom+ee},this.syncDropdownProps(),n&&this.$nextTick(()=>{const l=n.offsetHeight;if(l&&!this.dropUp&&l>a){const c=s-e.bottom;c<l+ee&&i>c&&(this.dropUp=!0,this.dropdownPos={left:r,top:s-e.top+ee},this.syncDropdownProps())}})},bindScrollListeners(){if(typeof window>"u")return;this._rafId=null;const t=()=>{this._rafId==null&&(this._rafId=requestAnimationFrame(()=>{this._rafId=null,this.updatePosition()}))};this._scrollHandler=t,this._resizeHandler=t,window.addEventListener("scroll",this._scrollHandler,!0),window.addEventListener("resize",this._resizeHandler)},unbindScrollListeners(){this._rafId!=null&&(cancelAnimationFrame(this._rafId),this._rafId=null),this._scrollHandler&&(window.removeEventListener("scroll",this._scrollHandler,!0),this._scrollHandler=null),this._resizeHandler&&(window.removeEventListener("resize",this._resizeHandler),this._resizeHandler=null)},toggleDropdown(t){t&&typeof t.stopPropagation=="function"&&t.stopPropagation();const e=!this.isVisible;e?this.tempSelectedKeys=[...this.selectedKeys||[]]:this.restoreSelectedKeys(),this.visibleControlled?this.emitVisibleChange(e):(this.sVisible=e,this.emitVisibleChange(this.sVisible))},handleDocumentClick(t){if(!this.isVisible)return;const e=this.$refs.triggerRef,n=this.dropdownVm&&this.dropdownVm.$el;e&&e.contains(t.target)||n&&n.contains(t.target)||(this.restoreSelectedKeys(),this.visibleControlled||(this.sVisible=!1),this.emitVisibleChange(!1))},bindOutsideClick(){document.addEventListener("pointerdown",this.handleDocumentClick,!0)},unbindOutsideClick(){document.removeEventListener("pointerdown",this.handleDocumentClick,!0)},restoreSelectedKeys(){this.tempSelectedKeys=[...this.selectedKeys||[]]},emitVisibleChange(t){this.column&&typeof this.column.onFilterDropdownVisibleChange=="function"&&this.column.onFilterDropdownVisibleChange(t),this.$emit("visible-change",this.column,t)},setSelectedKeys(t){this.tempSelectedKeys=[...t||[]]},toggleItem(t){if(!this.filterMultiple){this.selectSingle(t);return}const e=this.tempSelectedKeys.indexOf(t);e>=0?this.tempSelectedKeys.splice(e,1):this.tempSelectedKeys.push(t)},selectSingle(t){this.tempSelectedKeys=[t]},handleConfirm(){this.visibleControlled||(this.sVisible=!1),this.emitVisibleChange(!1),this.$emit("confirm",this.column,[...this.tempSelectedKeys])},handleReset(){this.tempSelectedKeys=[],this.visibleControlled||(this.sVisible=!1),this.emitVisibleChange(!1),this.$emit("confirm",this.column,[])}}};var Nc=function(){var t=this,e=t._self._c;return e("span",{ref:"triggerRef",staticClass:"boost-table-filter",class:{"boost-table-filter--selected":t.isFiltered,"boost-table-filter--open":t.isVisible}},[e("button",{staticClass:"boost-table-filter-trigger",attrs:{type:"button","aria-expanded":String(t.isVisible),"aria-label":`筛选${t.column&&t.column.title?" "+t.column.title:""}`},on:{click:t.toggleDropdown}},[t.customFilterIcon?[e(t.customFilterIcon,{tag:"component",attrs:{filtered:t.isFiltered,column:t.column}})]:e("svg",{staticClass:"boost-table-filter-icon",attrs:{viewBox:"0 0 12 12",width:"12",height:"12"}},[e("path",{attrs:{d:"M10,0 L2,0 L1.91466211,0.00685481401 C1.53078182,0.0698042302 1.35408805,0.551793755 1.64084427,0.847860832 L4.358,4.686 L4.35806558,11.5 C4.35806558,11.891229 4.78711418,12.130893 5.12024477,11.9257488 L7.4041136,10.5193261 L7.4730492,10.4682402 C7.57941955,10.3742461 7.64193442,10.2382237 7.64193442,10.0935772 L7.641,4.686 L10.3591557,0.847860832 C10.6663945,0.530646106 10.4416117,0 10,0 Z M8.819,1 L6.78277868,4.13547461 L6.72266194,4.21091597 C6.67034621,4.29143568 6.64193442,4.38595338 6.64193442,4.48333544 L6.641,9.814 L5.358,10.604 L5.35806558,4.48333544 L5.34876194,4.38732052 C5.33032162,4.29308511 5.28497213,4.20542525 5.21722132,4.13547461 L3.18,1 L8.819,1 Z",fill:"currentColor"}})])],2)])},Lc=[],Fc=Ye(Pc,Nc,Lc,!1,null,null,null,null);const jc=Fc.exports,Kc={name:"BoostExpandIcon",functional:!0,props:{renderer:{type:Function,required:!0},expanded:{type:Boolean,default:!1},expandable:{type:Boolean,default:!1},needIndentSpaced:{type:Boolean,default:!1},record:{type:Object,required:!0}},render(t,{props:e,listeners:n}){const a=(s,o)=>{o&&typeof o.stopPropagation=="function"&&o.stopPropagation();const i=n.expand;Array.isArray(i)?i.forEach(r=>r(s,o)):typeof i=="function"&&i(s,o)};return e.renderer({prefixCls:"boost-table",expanded:e.expanded,expandable:e.expandable,needIndentSpaced:e.needIndentSpaced,record:e.record,onExpand:a})||t()}},Bc={name:"BoostExpandedRow",functional:!0,props:{render:{type:Function,required:!0},record:{type:Object,required:!0},index:{type:Number,default:0}},render(t,e){const{render:n,record:a,index:s}=e.props,o=n(a,s);return o==null?t():typeof o=="string"?t("span",o):o}};function ts(t,e,n,a,s,o){const i=e?e({...n,column:a,columnIndex:s,text:o}):o;return i==null?[]:Array.isArray(i)?i:typeof i=="object"?[i]:[String(i)]}function Hc(t){return t==null?[]:Array.isArray(t)?t:[t]}const Vc={name:"BoostTableSummary",functional:!0,props:{mode:{type:String,required:!0},columns:{type:Array,default:()=>[]},hasSelection:{type:Boolean,default:!1},selectionFixed:{type:Boolean,default:!1},selectionStyle:{type:Object,default:()=>({})},gridTemplate:{type:String,default:""},values:{type:Object,default:()=>({})},fullContent:{default:null},slotFn:{type:Function,default:null},context:{type:Object,default:()=>({})},cellClasses:{type:Array,default:()=>[]},cellStyles:{type:Array,default:()=>[]}},render(t,{props:e}){const n=e.mode==="virtual",a=n?"div":"td",s=e.columns.length+(e.hasSelection?1:0);if(e.fullContent!=null){const i=t(a,{class:"boost-table-summary__full-cell",attrs:n?{}:{colspan:s},style:n?{gridColumn:"1 / -1"}:{}},Hc(e.fullContent));return n?t("div",{class:["boost-table-summary","boost-table-summary--virtual"],style:{display:"grid",gridTemplateColumns:e.gridTemplate,position:"sticky",bottom:"0px",zIndex:10}},[i]):t("tfoot",{class:["boost-table-summary","boost-table-summary--normal"]},[t("tr",{class:"boost-table-summary__row"},[i])])}const o=[];return e.hasSelection&&o.push(t(a,{key:"__selection__",class:["boost-table-summary__cell","boost-table-cell--selection",e.selectionFixed?"boost-table-cell--fixed-left":""],style:e.selectionStyle},ts(t,e.slotFn,e.context,null,-1,""))),e.columns.forEach((i,r)=>{const l=i.key||i.dataIndex||r,c=e.values[l]!=null?e.values[l]:e.values[i.dataIndex];o.push(t(a,{key:l,class:["boost-table-summary__cell",e.cellClasses[r]],style:e.cellStyles[r]},ts(t,e.slotFn,e.context,i,r,c)))}),n?t("div",{class:["boost-table-summary","boost-table-summary--virtual"],style:{display:"grid",gridTemplateColumns:e.gridTemplate,position:"sticky",bottom:"0px",zIndex:10}},o):t("tfoot",{class:["boost-table-summary","boost-table-summary--normal"]},[t("tr",{class:"boost-table-summary__row"},o)])}},Uc={name:"SlotFnRenderer",functional:!0,props:{fn:{type:Function,required:!0},scope:{type:Object,default:()=>({})}},render(t,e){const{fn:n,scope:a}=e.props,s=n(a);return s==null?t():Array.isArray(s)?s:[s]}},Wc={name:"BoostSorterIcon",functional:!0,props:{active:{type:Boolean,default:!1},order:{type:String,default:null}},render(t,e){const{active:n,order:a}=e.props,s=n&&a==="ascend",o=n&&a==="descend";return t("svg",{class:"boost-table-sorter-icon",attrs:{width:"14",height:"14",viewBox:"0 0 12 12",xmlns:"http://www.w3.org/2000/svg"}},[t("path",{class:{"boost-table-column-sorter-up":!0,on:s},attrs:{d:"M6.35355339,0.353553391 L9.3890873,3.3890873 C9.58434944,3.58434944 9.58434944,3.90093193 9.3890873,4.09619408 C9.29531911,4.18996227 9.16814215,4.24264069 9.03553391,4.24264069 L2.96446609,4.24264069 C2.68832372,4.24264069 2.46446609,4.01878306 2.46446609,3.74264069 C2.46446609,3.61003244 2.51714451,3.48285549 2.6109127,3.3890873 L5.64644661,0.353553391 C5.84170876,0.158291245 6.15829124,0.158291245 6.35355339,0.353553391 Z"}}),t("path",{class:{"boost-table-column-sorter-down":!0,on:o},attrs:{d:"M5.64644661,11.6464466 L2.6109127,8.6109127 C2.41565056,8.41565056 2.41565056,8.09906807 2.6109127,7.90380592 C2.70468089,7.81003773 2.83185785,7.75735931 2.96446609,7.75735931 L9.03553391,7.75735931 C9.31167628,7.75735931 9.53553391,7.98121694 9.53553391,8.25735931 C9.53553391,8.38996756 9.48285549,8.51714451 9.3890873,8.6109127 L6.35355339,11.6464466 C6.15829124,11.8417088 5.84170876,11.8417088 5.64644661,11.6464466 Z"}})])}};function Yc(t){return!!(t&&typeof t=="object"&&(Object.prototype.hasOwnProperty.call(t,"tag")||Object.prototype.hasOwnProperty.call(t,"text")||Object.prototype.hasOwnProperty.call(t,"componentOptions")))}function Gc(t){return t==null?[]:Array.isArray(t)?t:Yc(t)?[t]:typeof t=="string"||typeof t=="number"?[String(t)]:[String(t)]}const qc={name:"BoostColumnTitle",functional:!0,props:{column:{type:Object,default:()=>({})},scopedSlots:{type:Object,default:()=>({})},normalSlots:{type:Object,default:()=>({})}},render(t,e){const{column:n,scopedSlots:a,normalSlots:s}=e.props,o=n&&n.slots&&typeof n.slots.title=="string"?n.slots.title:void 0;let i;return o&&(i=s&&s[o],i==null&&a&&typeof a[o]=="function"&&(i=a[o]({title:n.title,column:n}))),i==null&&(i=typeof n.title=="function"?n.title({title:n.title,column:n,h:t}):n.title),t("span",{class:"boost-table-column-title"},Gc(i))}};let q=null,In=null,$n=null;const Zc=100,Jc=100,es=6,ns=4;function bo(){if(q)return q;q=document.createElement("div"),q.className="boost-table-tooltip",q.style.cssText=["position: fixed","z-index: 9999","max-width: 480px","min-height: 32px","padding: 6px 12px","font-size: 12px","line-height: 1.6","color: #fff","background: rgba(0, 0, 0, 0.75)","border-radius: 4px","box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15)","pointer-events: none","opacity: 0","transform: translateY(-4px)","transition: opacity 0.15s, transform 0.15s","word-break: break-all","white-space: normal","box-sizing: border-box"].join(";");const t=document.createElement("div");t.className="boost-table-tooltip__arrow",t.style.cssText=["position: absolute","left: 50%","bottom: -5px","width: 0","height: 0","border-left: 5px solid transparent","border-right: 5px solid transparent","border-top: 6px solid rgba(0, 0, 0, 0.75)","transform: translateX(-50%)"].join(";"),q.appendChild(t);const e=document.createElement("div");return e.className="boost-table-tooltip__content",q.appendChild(e),document.body.appendChild(q),q}function Xc(t){const e=bo();e.querySelector(".boost-table-tooltip__content");const n=e.querySelector(".boost-table-tooltip__arrow"),a=t.getBoundingClientRect(),s=e.getBoundingClientRect(),o=s.width,i=s.height,r=window.innerWidth;let l=a.left+(a.width-o)/2;l=Math.max(8,Math.min(l,r-o-8));let c=a.top-i-ns-es,h="top";c<8&&(c=a.bottom+ns+es,h="bottom");const m=a.left+a.width/2-l;n.style.left=`${Math.max(12,Math.min(m,o-12))}px`,h==="top"?(n.style.top="auto",n.style.bottom="-5px",n.style.borderTop="6px solid rgba(0, 0, 0, 0.75)",n.style.borderBottom="none"):(n.style.top="-5px",n.style.bottom="auto",n.style.borderBottom="6px solid rgba(0, 0, 0, 0.75)",n.style.borderTop="none"),e.style.left=`${l}px`,e.style.top=`${c}px`}function _o(t,e){clearTimeout(In),clearTimeout($n),In=setTimeout(()=>{const n=bo(),a=n.querySelector(".boost-table-tooltip__content");a.textContent=e,n.style.opacity="0",n.style.transform="translateY(-4px)",requestAnimationFrame(()=>{Xc(t),n.style.opacity="1",n.style.transform="translateY(0)"})},Zc)}function Oe(){clearTimeout(In),clearTimeout($n),$n=setTimeout(()=>{q&&(q.style.opacity="0",q.style.transform="translateY(-4px)")},Jc)}function Qc(t,e){!t||!e||(t.addEventListener("mouseenter",()=>_o(t,e)),t.addEventListener("mouseleave",Oe),t.addEventListener("DOMMouseScroll",Oe,!1),t.addEventListener("mousewheel",Oe,!1))}const $e={show:_o,hide:Oe,bind:Qc};function td(t=[]){const e=new Set(t);return{rawSet:e,has(n){return e.has(n)},add(n){e.add(n)},remove(n){e.delete(n)},selectAll(n){n.forEach(a=>e.add(a))},invert(n){n.forEach(a=>{e.has(a)?e.delete(a):e.add(a)})},clear(){e.clear()},getKeys(){return Array.from(e)},diff(n){const a=new Set(n),s=[],o=[];return n.forEach(i=>{e.has(i)||s.push(i)}),e.forEach(i=>{a.has(i)||o.push(i)}),{added:s,removed:o}},setKeys(n){const a=this.diff(n);return e.clear(),n.forEach(s=>e.add(s)),a},get size(){return e.size}}}function ed(){return{data(){return{selectionSet:td(),selectionVersion:0}},computed:{isControlled(){return!!(this.rowSelection&&Object.prototype.hasOwnProperty.call(this.rowSelection,"selectedRowKeys"))},selectionType(){return this.rowSelection&&this.rowSelection.type||"checkbox"},hasSelection(){return!!this.rowSelection},isMultiple(){return this.selectionType!=="radio"},selectionColumnWidth(){return this.rowSelection&&this.rowSelection.columnWidth||lc},isSelectionFixed(){if(this.rowSelection&&this.rowSelection.fixed)return!0;if(this.rowSelection!=null){for(let t=0;t<this.columns.length;t++)if(It(this.columns[t]))return!0}return!1},selectableEntries(){if(!this.hasSelection)return[];const t=this.rowSelection&&this.rowSelection.getCheckboxProps;return this.renderRows.map((e,n)=>({record:e.record,index:this.getDisplayIndex(n),key:e.key})).filter(({record:e})=>typeof t!="function"?!0:!(t(e)||{}).disabled)},selectableRecords(){return this.selectableEntries.map(({record:t})=>t)},selectionRecordSource(){return this.hasTreeDataSource?gc(this.dataSource,this.childrenColumnName):this.usePagination&&this.paginationMode==="server"?this.displayData:this.dataSource},isAllSelected(){return this.selectionVersion,this.selectableEntries.length===0?!1:this.selectableEntries.every(({key:t})=>this.selectionSet.has(t))},isIndeterminate(){if(this.selectionVersion,this.selectableEntries.length===0)return!1;const t=this.selectableEntries.filter(({key:e})=>this.selectionSet.has(e)).length;return t>0&&t<this.selectableEntries.length},selectionCellStyle(){const t={width:`${this.selectionColumnWidth}px`,textAlign:"center",boxSizing:"border-box"};return this.isSelectionFixed&&(t.position="sticky",t.left="0px",t.zIndex=oe.FIXED_CELL),t},selectionHeaderCellStyle(){const t={...this.selectionCellStyle};return this.isSelectionFixed&&(t.zIndex=oe.FIXED_HEADER),t}},watch:{"rowSelection.selectedRowKeys":{immediate:!0,handler(t){this.isControlled&&Array.isArray(t)&&(this.selectionSet.setKeys(t),this.selectionVersion++)}}},methods:{getCheckboxPropsFor(t){return!this.rowSelection||typeof this.rowSelection.getCheckboxProps!="function"?{}:this.rowSelection.getCheckboxProps(t)||{}},isRowDisabled(t){return!!this.getCheckboxPropsFor(t).disabled},isRowSelected(t,e){return this.selectionVersion,this.selectionSet.has(this.getRowKey(t,e))},isRowKeySelected(t){return this.selectionVersion,this.selectionSet.has(t)},getSelectedRowKeys(){return this.selectionSet.getKeys()},getSelectedRows(){return this.selectionVersion,this.selectionRecordSource.filter((t,e)=>this.selectionSet.has(this.getRowKey(t,e)))},setSelectedRowKeys(t){this.selectionSet.setKeys(t),this.selectionVersion++},clearSelected(){this.applySelectionChange([],!1,{isClear:!0})},handleSelectAll(t){const e=t.target.checked,n=new Set(this.selectionSet.getKeys()),a=this.selectableEntries.filter(({key:o})=>e?!n.has(o):n.has(o)).map(({record:o})=>o);e?this.selectableEntries.forEach(({key:o})=>{n.add(o)}):this.selectableEntries.forEach(({key:o})=>{n.delete(o)});const s=Array.from(n);this.applySelectionChange(s,e,{isSelectAll:!0,changeRows:a}),this.isControlled&&this.$nextTick(()=>{t.target.checked=this.isAllSelected})},handleSelectRow(t,e,n){if(this.isRowDisabled(e))return;const a=this.selectionType==="radio",s=a||!this.selectionSet.has(t);let o;if(a)o=[t];else{const i=new Set(this.selectionSet.getKeys());s?i.add(t):i.delete(t),o=Array.from(i)}this.applySelectionChange(o,s,{record:e,nativeEvent:n}),this.isControlled&&this.$nextTick(()=>{n.target.checked=this.selectionSet.has(t)})},applySelectionChange(t,e,n){this.isControlled||this.selectionSet.setKeys(t),this.selectionVersion++;const a=new Set(t),s=this.selectionRecordSource.filter((o,i)=>a.has(this.getRowKey(o,i)));this.$emit("update:selectedRowKeys",t),this.rowSelection&&(typeof this.rowSelection.onChange=="function"&&this.rowSelection.onChange(t,s),n.isSelectAll&&typeof this.rowSelection.onSelectAll=="function"?this.rowSelection.onSelectAll(e,s,n.changeRows||[]):n.record&&typeof this.rowSelection.onSelect=="function"&&this.rowSelection.onSelect(n.record,e,s,n.nativeEvent))}}}}function nd(){return{computed:{usePagination(){return this.pagination!=null&&this.pagination!==!1},paginationMode(){return this.usePagination?this.pagination.mode==="client"||this.pagination.mode==="server"?this.pagination.mode:this.pagination.total!=null&&this.pagination.total>this.dataSource.length?"server":"client":"client"},pageSize(){return this.usePagination&&this.pagination.pageSize||10},paginationTotal(){return this.usePagination?this.paginationMode==="server"?this.pagination.total!=null?this.pagination.total:this.dataSource.length:this.localData.length:0},totalPages(){return this.usePagination?Math.max(1,Math.ceil(this.paginationTotal/this.pageSize)):1},currentPage(){if(!this.usePagination)return 1;const t=this.pagination.current,e=t&&t>0?t:1;return Math.min(e,this.totalPages)},shouldShowPagination(){return!(!this.usePagination||this.pagination.hideOnSinglePage&&this.totalPages<=1)},paginationPositions(){const t=this.pagination&&this.pagination.position;return Array.isArray(t)&&t.length>0?t:typeof t=="string"&&t?[t]:["bottomRight"]},topPaginationPositions(){return this.shouldShowPagination?this.paginationPositions.filter(t=>t.startsWith("top")):[]},bottomPaginationPositions(){return this.shouldShowPagination?this.paginationPositions.filter(t=>t.startsWith("bottom")):[]},paginationOnTop(){return this.topPaginationPositions.length>0},paginationOnBottom(){return this.bottomPaginationPositions.length>0},displayStartIndex(){return!this.usePagination||this.paginationMode==="server"?0:(this.currentPage-1)*this.pageSize}},methods:{handlePageChange(t,e){this.$emit("update:current",t),this.emitTableChange("paginate",{pagination:{current:t,pageSize:e}}),this.pagination&&typeof this.pagination.onChange=="function"&&this.pagination.onChange(t,e)},handleSizeChange(t){this.$emit("update:pageSize",t),this.$emit("update:current",1),this.emitTableChange("paginate",{pagination:{current:1,pageSize:t}}),this.pagination&&(typeof this.pagination.onShowSizeChange=="function"&&this.pagination.onShowSizeChange(1,t),typeof this.pagination.onChange=="function"&&this.pagination.onChange(1,t))},getDisplayData(t){if(!this.usePagination||this.paginationMode==="server")return t;const e=(Math.min(this.currentPage,this.totalPages)-1)*this.pageSize,n=e+this.pageSize;return t.slice(e,n)}}}}const ad={name:"BoostTable",mixins:[ed(),nd()],components:{BoostTableCell:Sc,BoostPagination:Ec,BoostFilterDropdown:jc,BoostExpandIcon:Kc,BoostExpandedRow:Bc,BoostTableSummary:Vc,SlotFnRenderer:Uc,BoostSorterIcon:Wc,BoostColumnTitle:qc},props:{columns:{type:Array,default:()=>[]},dataSource:{type:Array,default:()=>[]},rowKey:{type:[String,Function],default:"key"},showHeader:{type:Boolean,default:!0},bordered:{type:Boolean,default:!1},size:{type:String,default:"small"},virtual:{type:Boolean,default:!1},rowHeight:{type:Number,default:0},immutableData:{type:Boolean,default:!1},scroll:{type:Object,default:()=>({})},locale:{type:Object,default:()=>({})},emptyText:{type:[String,Function],default:void 0},rowSelection:{type:Object,default:null},pagination:{type:[Object,Boolean],default:null},sortDirections:{type:Array,default:()=>dc},childrenColumnName:{type:String,default:_t},indentSize:{type:Number,default:uc},defaultExpandAllRows:{type:Boolean,default:!1},defaultExpandedRowKeys:{type:Array,default:()=>[]},expandedRowKeys:{type:Array,default:void 0},expandRowByClick:{type:Boolean,default:!1},expandIconColumnIndex:{type:Number,default:void 0},expandIcon:{type:Function,default:null},expandedRowRender:{type:Function,default:null},showSummary:{type:Boolean,default:!1},summary:{type:[Object,Function],default:null},loading:{type:Boolean,default:!1}},data(){const t=ac(this.columns||[]);return{scrollTop:0,sSortColumn:t.sortColumn,sSortOrder:t.sortOrder||void 0,sFilters:oc(this.columns||[]),sExpandedRowKeys:mc(this.dataSource,this.rowKey,{defaultExpandAllRows:this.defaultExpandAllRows,defaultExpandedRowKeys:this.defaultExpandedRowKeys,expandedRowKeys:this.expandedRowKeys,childrenColumnName:this.childrenColumnName})}},computed:{sortControlled(){return Ya(this.columns)},hasTreeDataSource(){return fc(this.dataSource,this.childrenColumnName)},isTreeData(){return this.hasTreeDataSource},expandControlled(){return mo(this.expandedRowKeys)},currentExpandedRowKeys(){return this.expandControlled?this.expandedRowKeys||[]:this.sExpandedRowKeys||[]},flattenedTreeRows(){if(!this.isTreeData)return[];const t=this.usePagination&&this.paginationMode==="client"?this.displayData:this.localData;return vc(t,this.currentExpandedRowKeys,this.rowKey,{childrenColumnName:this.childrenColumnName})},renderRows(){if(!this.isTreeData){const t=new Set(this.currentExpandedRowKeys);return this.displayData.map((e,n)=>{const a=this.getRowKey(e,this.getDisplayIndex(n));return{record:e,key:a,level:0,hasChildren:!1,isExpanded:!!this.resolvedExpandedRowRender&&t.has(a),ancestorKeys:[]}})}return this.flattenedTreeRows},expandIconColIndex(){const t=bc(this.hasSelection,this.expandIconColumnIndex);return this.hasSelection?Math.max(0,t-1):t},needIndent(){return this.isTreeData||!!this.resolvedExpandedRowRender},totalColCount(){return(this.hasSelection?1:0)+(this.columns||[]).length},showExpandControl(){return!!this.expandIcon||!this.expandRowByClick},currentFilters(){const t={...this.sFilters};return(this.columns||[]).forEach(e=>{if(typeof e.filteredValue<"u"){const n=ct(e);t[n]=e.filteredValue}}),Qt(t,this.columns)},currentSortColumn(){return this.sortControlled?Ee(this.columns).sortColumn:this.sSortColumn},currentSortOrder(){return this.sortControlled?Ee(this.columns).sortOrder||void 0:this.sSortOrder},sortedData(){if(this.usePagination&&this.paginationMode==="server")return this.dataSource;const t=Ga(this.currentSortColumn,this.currentSortOrder);return t?kn(this.dataSource,t,this.childrenColumnName):this.dataSource},localData(){return this.usePagination&&this.paginationMode==="server"?this.dataSource:qa(this.sortedData,this.currentFilters,this.columns)},displayData(){return this.getDisplayData(this.localData)},hasData(){return this.renderRows&&this.renderRows.length>0},emptyTextContent(){return this.emptyTextSlot?"__SLOT__":this.emptyText!=null?typeof this.emptyText=="function"?this.emptyText():this.emptyText:this.locale&&this.locale.emptyText||pc},hasEmptyTextSlot(){return!!this.emptyTextSlot},tableClass(){return{[`boost-table--${this.size}`]:!0,"boost-table--bordered":this.bordered,"boost-table--virtual":this.useVirtual,"boost-table--without-header":!this.showHeader,"boost-table--has-horizontal-scroll":this.hasHorizontalScroll,"boost-table--empty":!this.hasData}},lastFixedLeftKey(){const t=this.hasSelection?[{key:"__selection__",fixed:this.isSelectionFixed?"left":!1},...this.columns]:this.columns;let e=null;for(let n=0;n<t.length;n++)It(t[n])&&(e=ct(t[n])||t[n].key);return e},firstFixedRightKey(){return Xl(this.columns)},fixedLeftWidth(){let t=this.isSelectionFixed?this.selectionColumnWidth:0;return this.columns.forEach(e=>{It(e)&&(t+=Number(e.width)||0)}),t},fixedRightWidth(){return this.columns.reduce((t,e)=>t+(se(e)&&Number(e.width)||0),0)},hasHorizontalScroll(){return!!(this.scroll&&this.scroll.x)},hasVerticalScroll(){return!!(this.scroll&&this.scroll.y)},fixedHeaderHeight(){return this.showHeader?Za[this.size]||Za.small:0},tableContentWidth(){const t=this.columns.reduce((n,a)=>n+(Number(a.width)||0),0)+(this.hasSelection?this.selectionColumnWidth:0),e=this.scroll&&typeof this.scroll.x=="number"?this.scroll.x:0;return Math.max(t,e)},showLeftFixedShadow(){return!!(this.hasHorizontalScroll&&this.lastFixedLeftKey)},showRightFixedShadow(){return!!(this.hasHorizontalScroll&&this.firstFixedRightKey)},bodyCellSlot(){return this.$scopedSlots.bodyCell||null},headerCellSlot(){return this.$scopedSlots.headerCell||null},emptyTextSlot(){return this.$scopedSlots.emptyText||(this.$slots&&this.$slots.emptyText?()=>this.$slots.emptyText:null)},summarySlotFn(){return this.$scopedSlots.summary||null},resolvedExpandedRowRender(){const t=this.$scopedSlots.expandedRowRender;return t?(e,n)=>t({record:e,index:n}):this.expandedRowRender},hasSummary(){return!!(this.showSummary||this.summary||this.summarySlotFn)},summaryContext(){return this.selectionVersion,{dataSource:this.localData,columns:this.columns,total:this.usePagination?this.paginationTotal:this.localData.length,currentPage:this.currentPage,pageSize:this.pageSize,selectedRowKeys:this.selectionSet.getKeys(),selectedRows:this.selectionRecordSource.filter((t,e)=>this.selectionSet.has(this.getRowKey(t,e)))}},resolvedSummary(){return this.summary==null?null:typeof this.summary=="function"?this.summary(this.localData,this.summaryContext):this.summary},summaryFullContent(){const t=this.resolvedSummary;return t==null||this.isSummaryValueMap(t)?null:t},summaryValues(){return this.isSummaryValueMap(this.resolvedSummary)?this.resolvedSummary:{}},summaryCellClasses(){return this.columns.map(t=>this.getFixedClass(t))},summaryCellStyles(){return this.columns.map((t,e)=>({...this.tdStyle(t),...this.virtualCellStyle(t,e)}))},useVirtual(){return!this.virtual||!this.rowHeight||!this.scroll||!this.scroll.y||!Yl(this.columns)||this.isTreeData?!1:!this.resolvedExpandedRowRender},visibleRange(){return this.useVirtual?Wl({total:this.displayData.length,rowHeight:this.rowHeight,viewportHeight:this.scroll.y,scrollTop:this.scrollTop,overscan:cc}):{startIndex:0,endIndex:0,offsetY:0,totalHeight:0}},visibleData(){return this.useVirtual?this.displayData.slice(this.visibleRange.startIndex,this.visibleRange.endIndex):[]},gridTemplate(){const t={};return this.hasSelection&&(t.selectionColumnWidth=this.selectionColumnWidth),t.fillBeforeFixedRight=!0,Gl(this.columns,t)},stickyOffsets(){const t=this.hasSelection?[{width:this.selectionColumnWidth,fixed:this.isSelectionFixed?"left":!1},...this.columns]:this.columns;return ql(t)},scrollContainerStyle(){const t=this.showHeader?this.fixedHeaderHeight:0;return{height:this.scroll&&this.scroll.y?`${this.scroll.y+t}px`:"auto",overflowX:"hidden",overflowY:"auto"}},virtualHeaderStyle(){const t={"grid-template-columns":this.gridTemplate,position:"sticky",top:0,"z-index":oe.VIRTUAL_HEADER};return this.scroll&&this.scroll.x&&(t.minWidth=typeof this.scroll.x=="number"?`${this.scroll.x}px`:this.scroll.x),t},virtualRowStyle(){const t={"grid-template-columns":this.gridTemplate,height:`${this.rowHeight}px`};return this.scroll&&this.scroll.x&&(t.minWidth=typeof this.scroll.x=="number"?`${this.scroll.x}px`:this.scroll.x),t},placeholderStyle(){return{height:`${this.visibleRange.totalHeight}px`,"padding-top":`${this.visibleRange.offsetY}px`,position:"relative","box-sizing":"border-box"}},tableStyle(){const t={};return this.scroll&&this.scroll.x&&(t.width=typeof this.scroll.x=="number"?`${this.scroll.x}px`:this.scroll.x),t},scrollWrapperStyle(){const t={overflowX:"hidden",overflowY:"auto"};if(this.scroll&&this.scroll.y){const e=this.showHeader?this.fixedHeaderHeight:0;t.maxHeight=`${this.scroll.y+e}px`}return t}},mounted(){this.useVirtual&&this.$refs.scrollRef&&(this._sentinel=Ql({onVisible:()=>{this._savedScroll&&(this.$refs.scrollRef.scrollTop=this._savedScroll.top,this.$refs.scrollRef.scrollLeft=this._savedScroll.left||0,this.scrollTop=this._savedScroll.top)}}),this._sentinel.observe(this.$refs.scrollRef)),this.$nextTick(this.scheduleCustomScrollbarMetrics),typeof ResizeObserver<"u"&&this.$refs.scrollRef&&(this._scrollResizeObserver=new ResizeObserver(this.scheduleCustomScrollbarMetrics),this._refreshScrollbarResizeTargets()),this._bindTooltipEvents()},updated(){const t=this._refreshScrollbarResizeTargets();(!this._scrollResizeObserver||t)&&this.scheduleCustomScrollbarMetrics()},beforeDestroy(){this._sentinel&&this._sentinel.disconnect(),this._scrollResizeObserver&&this._scrollResizeObserver.disconnect(),this._scrollRafId&&(cancelAnimationFrame(this._scrollRafId),this._scrollRafId=0),this._metricsRafId&&(cancelAnimationFrame(this._metricsRafId),this._metricsRafId=0),this._metricsTimerId&&(clearTimeout(this._metricsTimerId),this._metricsTimerId=0),this._unbindTooltipEvents(),$e.hide()},watch:{"rowSelection.selectedRowKeys":{handler(t){!this.hasSelection||!t||(this.selectionSet.setKeys(t),this.selectionVersion++)},immediate:!0},columns:{handler(t){const e={};if((t||[]).forEach(n=>{typeof n.filteredValue<"u"&&(e[ct(n)]=n.filteredValue)}),Object.keys(e).length>0&&(this.sFilters=Qt({...this.sFilters,...e},t)),Ya(t)){const n=Ee(t);this.sSortColumn=n.sortColumn,this.sSortOrder=n.sortOrder||void 0}},deep:!0},expandedRowKeys(t){this.expandControlled&&(this.sExpandedRowKeys=[...t||[]])}},methods:{_bindTooltipEvents(){this._tooltipMouseOverHandler=t=>{const e=t.target.closest("[data-boost-tooltip]");if(e&&this.$el.contains(e)){const n=e.getAttribute("data-boost-tooltip");n&&$e.show(e,n)}},this._tooltipMouseOutHandler=t=>{const e=t.target.closest("[data-boost-tooltip]");e&&this.$el.contains(e)&&$e.hide()},this._tooltipScrollHandler=()=>{$e.hide()},this.$el.addEventListener("mouseover",this._tooltipMouseOverHandler,!0),this.$el.addEventListener("mouseout",this._tooltipMouseOutHandler,!0),(this.$refs.scrollRef||this.$el).addEventListener("scroll",this._tooltipScrollHandler,!0)},_unbindTooltipEvents(){this._tooltipMouseOverHandler&&(this.$el.removeEventListener("mouseover",this._tooltipMouseOverHandler,!0),this._tooltipMouseOverHandler=null),this._tooltipMouseOutHandler&&(this.$el.removeEventListener("mouseout",this._tooltipMouseOutHandler,!0),this._tooltipMouseOutHandler=null),this._tooltipScrollHandler&&((this.$refs.scrollRef||this.$el).removeEventListener("scroll",this._tooltipScrollHandler,!0),this._tooltipScrollHandler=null)},isSummaryValueMap(t){return!t||Array.isArray(t)||typeof t!="object"?!1:!(Object.prototype.hasOwnProperty.call(t,"context")&&(Object.prototype.hasOwnProperty.call(t,"tag")||Object.prototype.hasOwnProperty.call(t,"text")||Object.prototype.hasOwnProperty.call(t,"componentOptions")))},getRowKey(t,e){return typeof this.rowKey=="function"?this.rowKey(t,e):t[this.rowKey]!=null?t[this.rowKey]:e},getDisplayIndex(t){return this.displayStartIndex+t},handleToggleSort(t){if(!t.sorter)return;const e=nc({column:t,currentSortColumn:this.currentSortColumn,currentSortOrder:this.currentSortOrder,sortDirections:this.sortDirections});this.sortControlled||(this.sSortColumn=e.sortColumn,this.sSortOrder=e.sortOrder),this.emitTableChange("sort",{sortColumn:e.sortColumn,sortOrder:e.sortOrder,clickedColumn:t})},handleFilter(t,e){const n=ct(t),a=Qt({...this.currentFilters,[n]:e},this.columns);typeof t.filteredValue>"u"&&(this.sFilters=Qt({...this.sFilters,[n]:e},this.columns)),this.usePagination&&(this.$emit("update:current",1),this.pagination&&typeof this.pagination.onChange=="function"&&this.pagination.onChange(1,this.pageSize)),this.emitTableChange("filter",{pagination:{current:1,pageSize:this.pageSize},filters:a})},emitTableChange(t,e={}){const n=Qt(e.filters||this.currentFilters,this.columns),a=Object.prototype.hasOwnProperty.call(e,"sortColumn")?e.sortColumn:this.currentSortColumn,s=Object.prototype.hasOwnProperty.call(e,"sortOrder")?e.sortOrder:this.currentSortOrder,o=this.getLocalDataForState({sortColumn:a,sortOrder:s,filters:n}),i=this.usePagination&&this.paginationMode==="server"?this.paginationTotal:o.length,r={current:this.currentPage,pageSize:this.pageSize,total:i,...e.pagination||{}},l=sc(a,s,e.clickedColumn),c={action:t,currentDataSource:o};this.$emit("change",r,n,l,c)},getLocalDataForState({sortColumn:t,sortOrder:e,filters:n}){if(this.usePagination&&this.paginationMode==="server")return this.dataSource;const a=Ga(t,e),s=a?kn(this.dataSource,a,this.childrenColumnName):this.dataSource;return qa(s,n,this.columns)},handleScroll(t){const e=t.target,n=this.$refs.horizontalScrollRef;n&&n.scrollLeft!==e.scrollLeft&&(n.scrollLeft=e.scrollLeft);const a=this.$refs.verticalScrollRef;if(a&&a.scrollTop!==e.scrollTop&&(a.scrollTop=e.scrollTop),this._savedScroll={top:e.scrollTop,left:e.scrollLeft},!this.useVirtual)return;const s=e.scrollTop;this._pendingScrollTop=s,this._scrollRafId||(this.scrollTop=s,this._scrollRafId=requestAnimationFrame(()=>{this._scrollRafId=0,this._pendingScrollTop!==this.scrollTop&&(this.scrollTop=this._pendingScrollTop)}))},handleHorizontalScroll(t){const e=this.$refs.scrollRef;e&&e.scrollLeft!==t.target.scrollLeft&&(e.scrollLeft=t.target.scrollLeft)},handleVerticalScroll(t){const e=this.$refs.scrollRef;e&&e.scrollTop!==t.target.scrollTop&&(e.scrollTop=t.target.scrollTop)},getHorizontalScrollbarSpacerStyle(){const t=Math.max(0,this.tableContentWidth-this.fixedLeftWidth-this.fixedRightWidth);return{width:`${this._measuredHorizontalScrollbarContentWidth||t}px`}},getVerticalScrollbarSpacerStyle(){return{height:`${this._measuredVerticalScrollbarContentHeight||1}px`}},getScrollShellStyle(){return{"--boost-fixed-left-width":`${this.fixedLeftWidth}px`,"--boost-fixed-right-width":`${this.fixedRightWidth}px`,"--boost-horizontal-scrollbar-height":this.hasHorizontalScroll?`${Ja}px`:"0px","--boost-vertical-scrollbar-width":this.hasVerticalScroll?`${Ja}px`:"0px","--boost-fixed-top-height":`${this._measuredVerticalScrollbarTopOffset||this.fixedHeaderHeight}px`}},handleWheel(t){if(!this.hasHorizontalScroll)return;const e=t.currentTarget,n=t.deltaX||(t.shiftKey?t.deltaY:0);if(!e||!n)return;const a=Math.max(0,e.scrollWidth-e.clientWidth),s=Math.max(0,Math.min(a,e.scrollLeft+n));if(s===e.scrollLeft)return;e.scrollLeft=s;const o=this.$refs.horizontalScrollRef;o&&(o.scrollLeft=s),t.shiftKey&&t.cancelable&&t.preventDefault()},_refreshScrollbarResizeTargets(){if(!this._scrollResizeObserver||!this.$refs.scrollRef)return!1;const t=this.$refs.scrollRef,e=t.querySelector(this.useVirtual?".boost-table-placeholder":".boost-table-content"),n=this.showHeader?t.querySelector(this.useVirtual?".boost-table-header":"thead"):null,a=[t,e,n].filter(Boolean),s=this._scrollResizeTargets||[];return a.length===s.length&&a.every((o,i)=>o===s[i])?!1:(this._scrollResizeObserver.disconnect(),a.forEach(o=>this._scrollResizeObserver.observe(o)),this._scrollResizeTargets=a,!0)},scheduleCustomScrollbarMetrics(){if(this._isBeingDestroyed||this._isDestroyed||this._metricsRafId||this._metricsTimerId)return;const t=()=>{this._metricsRafId=0,this._metricsTimerId=0,!this._isBeingDestroyed&&!this._isDestroyed&&this.updateCustomScrollbarMetrics()};typeof requestAnimationFrame=="function"?this._metricsRafId=requestAnimationFrame(t):this._metricsTimerId=setTimeout(t,0)},updateCustomScrollbarMetrics(){const t=this.$refs.scrollRef;if(!t)return;const e=this.$refs.horizontalScrollRef,n=this.$refs.verticalScrollRef;let a=0,s=0,o=0;if(this.hasHorizontalScroll&&e&&(a=e.clientWidth+Math.max(0,t.scrollWidth-t.clientWidth)),this.hasVerticalScroll&&n){const i=t.parentElement,r=this.showHeader?t.querySelector(this.useVirtual?".boost-table-header":"thead"):null;o=r&&i?Math.max(0,Math.round(r.getBoundingClientRect().bottom-i.getBoundingClientRect().top)):0,s=n.clientHeight+Math.max(0,t.scrollHeight-t.clientHeight)}a>0&&e.firstElementChild&&(this._measuredHorizontalScrollbarContentWidth=a,e.firstElementChild.style.width=`${a}px`),s>0&&n.firstElementChild&&(this._measuredVerticalScrollbarContentHeight=s,n.firstElementChild.style.height=`${s}px`),o>0&&t.parentElement&&(this._measuredVerticalScrollbarTopOffset=o,t.parentElement.style.setProperty("--boost-fixed-top-height",`${o}px`)),e&&e.scrollLeft!==t.scrollLeft&&(e.scrollLeft=t.scrollLeft),n&&n.scrollTop!==t.scrollTop&&(n.scrollTop=t.scrollTop)},getFixedClass(t){const e=Jl(t);if(!e)return"";const n=ct(t);let a="";return It(t)&&n===this.lastFixedLeftKey&&(a=" boost-table-cell--shadow-right"),se(t)&&n===this.firstFixedRightKey&&(a=" boost-table-cell--shadow-left"),e+a},getCellClass(t,e=!1){const n=[];e?(n.push("boost-table-row__cell"),t.ellipsis&&n.push("boost-table-row__cell--ellipsis")):(n.push("boost-table-td"),t.ellipsis&&n.push("boost-table-td--ellipsis"));const a=this.getFixedClass(t);return a&&n.push(a),n},getSelectionCellClass(){const t="boost-table-cell--selection";if(!this.isSelectionFixed)return t;const e=this.lastFixedLeftKey==="__selection__";return`${t} boost-table-cell--fixed-left${e?" boost-table-cell--shadow-right":""}`},getColumnKey(t){return ct(t)},virtualCellStyle(t,e,n=!1){return this.fixedCellStyle(t,e,n)},thStyle(t,e){return{...Ua(t),...this.fixedCellStyle(t,e,!0)}},tdStyle(t,e){return{...Ua(t),...this.fixedCellStyle(t,e,!1)}},fixedCellStyle(t,e,n=!1){const a=this.hasSelection?e+1:e,s={};return(It(t)||se(t))&&(s.position="sticky",s.zIndex=n?oe.FIXED_HEADER:oe.FIXED_CELL,It(t)?s.left=`${this.stickyOffsets.leftOffsets[a]}px`:s.right=`${this.stickyOffsets.rightOffsets[a]}px`),s},hasSorter(t){return!!t.sorter},isSortColumn(t){return this.currentSortColumn===t},getSortClass(t){return!this.hasSorter(t)||!this.isSortColumn(t)?"":this.currentSortOrder==="ascend"?"boost-table-column-sort--ascend":this.currentSortOrder==="descend"?"boost-table-column-sort--descend":""},hasFilter(t){return ic(t)},getFilterSelectedKeys(t){if(typeof t.filteredValue<"u")return t.filteredValue||[];const e=ct(t);return this.sFilters&&this.sFilters[e]||[]},emitExpandedRowsChange(t){this.$emit("expandedRowsChange",t),this.$emit("expanded-rows-change",t)},handleToggleExpand(t){const{record:e,key:n,isExpanded:a}=t,s=!a,o=Xa(this.currentExpandedRowKeys,n,s);this.expandControlled||(this.sExpandedRowKeys=o),this.$emit("update:expandedRowKeys",o),this.emitExpandedRowsChange(o),this.$emit("expand",s,e)},handleRowClick(t){this.expandRowByClick&&this.isRowExpandable(t)&&this.handleToggleExpand(t)},handleExpandIconClick(t){this.isRowExpandable(t)&&this.handleToggleExpand(t)},isRowExpandable(t){return!!(t.hasChildren||this.resolvedExpandedRowRender)},isExpandIconColumn(t){return this.needIndent&&this.showExpandControl&&t===this.expandIconColIndex},getIndentStyle(t){return{paddingLeft:`${this.indentSize*t}px`}},getExpandIconClass(t){return this.isRowExpandable(t)?t.isExpanded?"boost-table-row-expand-icon boost-table-row-expanded":"boost-table-row-expand-icon boost-table-row-collapsed":"boost-table-row-expand-icon boost-table-row-spaced"},getPageData(){return this.displayData},getFilteredData(){return this.localData},getSelectedRows(){this.selectionVersion;const t=new Set(this.selectionSet.getKeys());return this.selectionRecordSource.filter((e,n)=>t.has(this.getRowKey(e,n)))},setSelectedRowKeys(t){const e=Array.isArray(t)?t:[];this.isControlled||this.selectionSet.setKeys(e),this.selectionVersion++;const n=new Set(e),a=this.selectionRecordSource.filter((s,o)=>n.has(this.getRowKey(s,o)));this.$emit("update:selectedRowKeys",e),this.rowSelection&&typeof this.rowSelection.onChange=="function"&&this.rowSelection.onChange(e,a)},clearSelected(){this.setSelectedRowKeys([])},setExpandedRowKeys(t){const e=Array.isArray(t)?t:[];this.expandControlled||(this.sExpandedRowKeys=[...e]),this.$emit("update:expandedRowKeys",e),this.emitExpandedRowsChange(e)},toggleRowExpanded(t,e){const n=this.currentExpandedRowKeys,a=typeof e=="boolean"?e:!n.includes(t),s=Xa(n,t,a);this.expandControlled||(this.sExpandedRowKeys=s),this.$emit("update:expandedRowKeys",s),this.emitExpandedRowsChange(s);const o=this.findRecordByKey(t);this.$emit("expand",a,o)},expandAll(){const t=vo(this.dataSource,this.rowKey,this.childrenColumnName);this.setExpandedRowKeys(t)},collapseAll(){this.setExpandedRowKeys([])},getScrollContainer(){return this.$refs.scrollRef||null},getScroll(){const t=this.getScrollContainer();return t?{top:t.scrollTop,left:t.scrollLeft}:{top:0,left:0}},scrollTo(t={}){const e=this.getScrollContainer();if(!e)return;const n=t&&typeof t=="object"?t:{},{top:a,left:s,key:o,behavior:i}=n;let r=typeof a=="number"?a:void 0;const l=typeof s=="number"?s:void 0;if(typeof r>"u"&&typeof o<"u"){const c=this.displayData.findIndex((h,m)=>this.getRowKey(h,this.getDisplayIndex(m))===o);c>=0&&(r=c*this.rowHeight)}if(i==="smooth"&&typeof e.scrollTo=="function")try{e.scrollTo({top:typeof r=="number"?r:e.scrollTop,left:typeof l=="number"?l:e.scrollLeft,behavior:"smooth"});return}catch{}typeof r=="number"&&(e.scrollTop=r),typeof l=="number"&&(e.scrollLeft=l),this._scrollRafId&&(cancelAnimationFrame(this._scrollRafId),this._scrollRafId=0),this.scrollTop=e.scrollTop,this._savedScroll={top:e.scrollTop,left:e.scrollLeft}},focus(){const t=this.getScrollContainer();t&&typeof t.focus=="function"&&t.focus()},findRecordByKey(t){const e=this.selectionRecordSource;for(let n=0;n<e.length;n+=1)if(this.getRowKey(e[n],n)===t)return e[n];return null}}};var sd=function(){var t=this,e=t._self._c;return e("div",{staticClass:"boost-table",class:t.tableClass},[t._l(t.topPaginationPositions,function(n){return e("boost-pagination",{key:`pagination-${n}`,attrs:{current:t.currentPage,"page-size":t.pageSize,total:t.paginationTotal,"total-pages":t.totalPages,"show-total":t.pagination.showTotal,"hide-on-single-page":t.pagination.hideOnSinglePage,"show-size-changer":t.pagination.showSizeChanger,"page-size-options":t.pagination.pageSizeOptions,"show-quick-jumper":t.pagination.showQuickJumper,position:[n]},on:{"page-change":t.handlePageChange,"size-change":t.handleSizeChange}})}),t.useVirtual?e("div",{staticClass:"boost-table-scroll-shell",style:t.getScrollShellStyle()},[e("div",{ref:"scrollRef",staticClass:"boost-table-scroll-container",style:t.scrollContainerStyle,attrs:{tabindex:"-1"},on:{scroll:t.handleScroll,wheel:t.handleWheel}},[t.showHeader?e("div",{staticClass:"boost-table-header",style:t.virtualHeaderStyle},[t.hasSelection?e("div",{class:["boost-table-header__cell",t.getSelectionCellClass()],style:t.selectionHeaderCellStyle},[t.selectionType==="checkbox"?e("input",{staticClass:"boost-table-checkbox",attrs:{type:"checkbox"},domProps:{checked:t.isAllSelected,indeterminate:t.isIndeterminate},on:{change:t.handleSelectAll}}):t._e()]):t._e(),t._l(t.columns,function(n,a){return e("div",{key:t.getColumnKey(n),staticClass:"boost-table-header__cell",class:[t.getFixedClass(n),t.getSortClass(n)],style:t.virtualCellStyle(n,a,!0)},[t.hasSorter(n)?e("span",{staticClass:"boost-table-column-sorters",on:{click:function(s){return t.handleToggleSort(n)}}},[t.headerCellSlot?e("span",{staticClass:"boost-table-column-title"},[e("SlotFnRenderer",{attrs:{fn:t.headerCellSlot,scope:{title:n.title,column:n}}})],1):e("boost-column-title",{attrs:{column:n,"scoped-slots":t.$scopedSlots,"normal-slots":t.$slots}}),e("span",{staticClass:"boost-table-column-sorter"},[e("boost-sorter-icon",{attrs:{active:t.isSortColumn(n),order:t.currentSortOrder}})],1)],1):t.headerCellSlot?e("span",{staticClass:"boost-table-column-title"},[e("SlotFnRenderer",{attrs:{fn:t.headerCellSlot,scope:{title:n.title,column:n}}})],1):e("boost-column-title",{attrs:{column:n,"scoped-slots":t.$scopedSlots,"normal-slots":t.$slots}}),t.hasFilter(n)?e("boost-filter-dropdown",{attrs:{column:n,"selected-keys":t.getFilterSelectedKeys(n)},on:{confirm:t.handleFilter}}):t._e()],1)})],2):t._e(),e("div",{staticClass:"boost-table-placeholder",style:t.placeholderStyle},t._l(t.visibleData,function(n,a){return e("div",{key:t.getRowKey(n,t.getDisplayIndex(t.visibleRange.startIndex+a)),staticClass:"boost-table-row boost-table-row--virtual",style:t.virtualRowStyle,attrs:{"data-row-key":t.getRowKey(n,t.getDisplayIndex(t.visibleRange.startIndex+a))}},[t.hasSelection?e("div",{class:["boost-table-row__cell",t.getSelectionCellClass()],style:t.selectionCellStyle},[t.selectionType==="checkbox"||t.selectionType==="radio"?e("input",{class:t.selectionType==="radio"?"boost-table-radio":"boost-table-checkbox",attrs:{type:t.selectionType,disabled:t.isRowDisabled(n)},domProps:{checked:t.isRowSelected(n,t.getDisplayIndex(t.visibleRange.startIndex+a))},on:{change:function(s){t.handleSelectRow(t.getRowKey(n,t.getDisplayIndex(t.visibleRange.startIndex+a)),n,s)}}}):t._e()]):t._e(),t._l(t.columns,function(s,o){return e("div",{key:t.getColumnKey(s),class:t.getCellClass(s,!0),style:t.virtualCellStyle(s,o)},[e("boost-table-cell",{attrs:{text:n[s.dataIndex],record:n,column:s,index:t.visibleRange.startIndex+a,"slot-fn":t.bodyCellSlot,"compat-scoped-slots":t.$scopedSlots}})],1)})],2)}),0),t.hasSummary?e("boost-table-summary",{attrs:{mode:"virtual",columns:t.columns,"has-selection":t.hasSelection,"selection-fixed":t.isSelectionFixed,"selection-style":t.selectionCellStyle,"grid-template":t.gridTemplate,values:t.summaryValues,"full-content":t.summaryFullContent,"slot-fn":t.summarySlotFn,context:t.summaryContext,"cell-classes":t.summaryCellClasses,"cell-styles":t.summaryCellStyles}}):t._e()],1),t.hasHorizontalScroll?e("div",{ref:"horizontalScrollRef",staticClass:"boost-table-horizontal-scrollbar",on:{scroll:t.handleHorizontalScroll}},[e("div",{staticClass:"boost-table-horizontal-scrollbar__spacer",style:t.getHorizontalScrollbarSpacerStyle()})]):t._e(),t.hasVerticalScroll?e("div",{ref:"verticalScrollRef",staticClass:"boost-table-vertical-scrollbar",on:{scroll:t.handleVerticalScroll}},[e("div",{staticClass:"boost-table-vertical-scrollbar__spacer",style:t.getVerticalScrollbarSpacerStyle()})]):t._e(),t.showLeftFixedShadow?e("div",{staticClass:"boost-table-fixed-shadow boost-table-fixed-shadow--left"}):t._e(),t.showRightFixedShadow?e("div",{staticClass:"boost-table-fixed-shadow boost-table-fixed-shadow--right"}):t._e(),t.loading?e("div",{staticClass:"boost-table-loading"},[e("div",{staticClass:"boost-table-loading__spinner"})]):t._e(),!t.loading&&!t.hasData?e("div",{staticClass:"boost-table-empty-placeholder"},[t.hasEmptyTextSlot?t._e():e("div",{staticClass:"boost-table-empty__icon"},[e("svg",{attrs:{viewBox:"0 0 64 64",width:"64",height:"64",fill:"none"}},[e("rect",{attrs:{x:"8",y:"12",width:"48",height:"40",rx:"4",stroke:"#DCDFE6","stroke-width":"2",fill:"#F5F7FA"}}),e("line",{attrs:{x1:"8",y1:"24",x2:"56",y2:"24",stroke:"#DCDFE6","stroke-width":"2"}}),e("line",{attrs:{x1:"20",y1:"12",x2:"20",y2:"24",stroke:"#DCDFE6","stroke-width":"2"}}),e("line",{attrs:{x1:"8",y1:"34",x2:"56",y2:"34",stroke:"#EBEEF5","stroke-width":"1"}}),e("line",{attrs:{x1:"8",y1:"42",x2:"40",y2:"42",stroke:"#EBEEF5","stroke-width":"1"}}),e("circle",{attrs:{cx:"46",cy:"44",r:"8",fill:"#fff",stroke:"#C0C4CC","stroke-width":"1.5"}}),e("line",{attrs:{x1:"42",y1:"40",x2:"50",y2:"48",stroke:"#C0C4CC","stroke-width":"1.5","stroke-linecap":"round"}})])]),t.hasEmptyTextSlot?e("div",{staticClass:"boost-table-empty__description"},[e("SlotFnRenderer",{attrs:{fn:t.emptyTextSlot,scope:{}}})],1):e("div",{staticClass:"boost-table-empty__description"},[t._v(t._s(t.emptyTextContent))])]):t._e()]):t._e(),t.useVirtual?t._e():e("div",{staticClass:"boost-table-scroll-shell",style:t.getScrollShellStyle()},[e("div",{ref:"scrollRef",staticClass:"boost-table-scroll-wrapper",style:t.scrollWrapperStyle,on:{scroll:t.handleScroll,wheel:t.handleWheel}},[e("table",{staticClass:"boost-table-content",style:t.tableStyle},[t.showHeader?e("thead",[e("tr",[t.hasSelection?e("th",{class:["boost-table-th",t.getSelectionCellClass()],style:t.selectionHeaderCellStyle},[t.selectionType==="checkbox"?e("input",{staticClass:"boost-table-checkbox",attrs:{type:"checkbox"},domProps:{checked:t.isAllSelected},on:{change:t.handleSelectAll}}):t._e()]):t._e(),t._l(t.columns,function(n,a){return e("th",{key:t.getColumnKey(n),class:["boost-table-th",t.getFixedClass(n),t.getSortClass(n)],style:t.thStyle(n,a)},[t.hasSorter(n)?e("span",{staticClass:"boost-table-column-sorters",on:{click:function(s){return t.handleToggleSort(n)}}},[t.headerCellSlot?e("span",{staticClass:"boost-table-column-title"},[e("SlotFnRenderer",{attrs:{fn:t.headerCellSlot,scope:{title:n.title,column:n}}})],1):e("boost-column-title",{attrs:{column:n,"scoped-slots":t.$scopedSlots,"normal-slots":t.$slots}}),e("span",{staticClass:"boost-table-column-sorter"},[e("boost-sorter-icon",{attrs:{active:t.isSortColumn(n),order:t.currentSortOrder}})],1)],1):t.headerCellSlot?e("span",{staticClass:"boost-table-column-title"},[e("SlotFnRenderer",{attrs:{fn:t.headerCellSlot,scope:{title:n.title,column:n}}})],1):e("boost-column-title",{attrs:{column:n,"scoped-slots":t.$scopedSlots,"normal-slots":t.$slots}}),t.hasFilter(n)?e("boost-filter-dropdown",{attrs:{column:n,"selected-keys":t.getFilterSelectedKeys(n)},on:{confirm:t.handleFilter}}):t._e()],1)})],2)]):t._e(),e("tbody",[t._l(t.renderRows,function(n,a){return[e("tr",{key:n.key,staticClass:"boost-table-row",class:{"boost-table-row--expanded":n.isExpanded},style:{cursor:t.expandRowByClick&&t.isRowExpandable(n)?"pointer":"default"},attrs:{"data-row-key":n.key},on:{click:function(s){return t.handleRowClick(n)}}},[t.hasSelection?e("td",{class:["boost-table-td",t.getSelectionCellClass()],style:t.selectionCellStyle},[t.selectionType==="checkbox"||t.selectionType==="radio"?e("input",{class:t.selectionType==="radio"?"boost-table-radio":"boost-table-checkbox",attrs:{type:t.selectionType,disabled:t.isRowDisabled(n.record)},domProps:{checked:t.isRowKeySelected(n.key)},on:{click:function(s){s.stopPropagation()},change:function(s){return t.handleSelectRow(n.key,n.record,s)}}}):t._e()]):t._e(),t._l(t.columns,function(s,o){return e("td",{key:t.getColumnKey(s),class:t.getCellClass(s,!1),style:t.tdStyle(s,o)},[t.isExpandIconColumn(o)?e("span",{staticClass:"boost-table-row-indent",style:t.getIndentStyle(n.level)}):t._e(),t.isExpandIconColumn(o)&&t.expandIcon?e("boost-expand-icon",{attrs:{renderer:t.expandIcon,expanded:n.isExpanded,expandable:t.isRowExpandable(n),"need-indent-spaced":t.needIndent,record:n.record},on:{expand:function(i){return t.handleExpandIconClick(n)}}}):t.isExpandIconColumn(o)?e("span",{class:t.getExpandIconClass(n),on:{click:function(i){return i.stopPropagation(),t.handleExpandIconClick(n)}}}):t._e(),e("boost-table-cell",{attrs:{text:n.record[s.dataIndex],record:n.record,column:s,index:a,"slot-fn":t.bodyCellSlot,"compat-scoped-slots":t.$scopedSlots}})],1)})],2),t.resolvedExpandedRowRender&&n.isExpanded?e("tr",{key:`${n.key}-expanded`,staticClass:"boost-table-expanded-row"},[e("td",{staticClass:"boost-table-expanded-row-cell",attrs:{colspan:t.totalColCount}},[e("boost-expanded-row",{attrs:{render:t.resolvedExpandedRowRender,record:n.record,index:a}})],1)]):t._e()]})],2),t.hasSummary?e("boost-table-summary",{attrs:{mode:"normal",columns:t.columns,"has-selection":t.hasSelection,"selection-fixed":t.isSelectionFixed,"selection-style":t.selectionCellStyle,values:t.summaryValues,"full-content":t.summaryFullContent,"slot-fn":t.summarySlotFn,context:t.summaryContext,"cell-classes":t.summaryCellClasses,"cell-styles":t.summaryCellStyles}}):t._e()],1)]),t.hasHorizontalScroll?e("div",{ref:"horizontalScrollRef",staticClass:"boost-table-horizontal-scrollbar",on:{scroll:t.handleHorizontalScroll}},[e("div",{staticClass:"boost-table-horizontal-scrollbar__spacer",style:t.getHorizontalScrollbarSpacerStyle()})]):t._e(),t.hasVerticalScroll?e("div",{ref:"verticalScrollRef",staticClass:"boost-table-vertical-scrollbar",on:{scroll:t.handleVerticalScroll}},[e("div",{staticClass:"boost-table-vertical-scrollbar__spacer",style:t.getVerticalScrollbarSpacerStyle()})]):t._e(),t.showLeftFixedShadow?e("div",{staticClass:"boost-table-fixed-shadow boost-table-fixed-shadow--left"}):t._e(),t.showRightFixedShadow?e("div",{staticClass:"boost-table-fixed-shadow boost-table-fixed-shadow--right"}):t._e(),t.loading?e("div",{staticClass:"boost-table-loading"},[e("div",{staticClass:"boost-table-loading__spinner"})]):t._e(),!t.loading&&!t.hasData?e("div",{staticClass:"boost-table-empty-placeholder"},[t.hasEmptyTextSlot?t._e():e("div",{staticClass:"boost-table-empty__icon"},[e("svg",{attrs:{viewBox:"0 0 64 64",width:"64",height:"64",fill:"none"}},[e("rect",{attrs:{x:"8",y:"12",width:"48",height:"40",rx:"4",stroke:"#DCDFE6","stroke-width":"2",fill:"#F5F7FA"}}),e("line",{attrs:{x1:"8",y1:"24",x2:"56",y2:"24",stroke:"#DCDFE6","stroke-width":"2"}}),e("line",{attrs:{x1:"20",y1:"12",x2:"20",y2:"24",stroke:"#DCDFE6","stroke-width":"2"}}),e("line",{attrs:{x1:"8",y1:"34",x2:"56",y2:"34",stroke:"#EBEEF5","stroke-width":"1"}}),e("line",{attrs:{x1:"8",y1:"42",x2:"40",y2:"42",stroke:"#EBEEF5","stroke-width":"1"}}),e("circle",{attrs:{cx:"46",cy:"44",r:"8",fill:"#fff",stroke:"#C0C4CC","stroke-width":"1.5"}}),e("line",{attrs:{x1:"42",y1:"40",x2:"50",y2:"48",stroke:"#C0C4CC","stroke-width":"1.5","stroke-linecap":"round"}})])]),t.hasEmptyTextSlot?e("div",{staticClass:"boost-table-empty__description"},[e("SlotFnRenderer",{attrs:{fn:t.emptyTextSlot,scope:{}}})],1):e("div",{staticClass:"boost-table-empty__description"},[t._v(t._s(t.emptyTextContent))])]):t._e()]),t._l(t.bottomPaginationPositions,function(n){return e("boost-pagination",{key:`pagination-${n}`,attrs:{current:t.currentPage,"page-size":t.pageSize,total:t.paginationTotal,"total-pages":t.totalPages,"show-total":t.pagination.showTotal,"hide-on-single-page":t.pagination.hideOnSinglePage,"show-size-changer":t.pagination.showSizeChanger,"page-size-options":t.pagination.pageSizeOptions,"show-quick-jumper":t.pagination.showQuickJumper,position:[n]},on:{"page-change":t.handlePageChange,"size-change":t.handleSizeChange}})})],2)},od=[],id=Ye(ad,sd,od,!1,null,null,null,null);const K=id.exports,rd={name:"Demo01Basic",components:{BoostTable:K},data(){return{size:"small",bordered:!1,showHeader:!0,loading:!1,showData:!0,columns:[{title:"账户名称",dataIndex:"name",width:200},{title:"账号",dataIndex:"account",width:180},{title:"余额",dataIndex:"balance",width:150,align:"right"},{title:"开户行",dataIndex:"bank",width:120},{title:"状态",dataIndex:"status",width:100,align:"center"}],data:[{id:1,name:"招商银行深圳分行",account:"6225****8888",balance:12568005e-1,bank:"招商银行",status:"active"},{id:2,name:"工商银行上海分行",account:"6222****6666",balance:-23500,bank:"工商银行",status:"frozen"},{id:3,name:"建设银行北京分行",account:"6227****9999",balance:89e5,bank:"建设银行",status:"active"},{id:4,name:"中国银行广州分行",account:"6217****5555",balance:450000.75,bank:"中国银行",status:"inactive"},{id:5,name:"农业银行成都分行",account:"6228****3333",balance:0,bank:"农业银行",status:"active"}]}}};var ld=function(){var e=this,n=e._self._c;return n("div",[n("div",{staticClass:"demo-toolbar"},[n("button",{on:{click:function(a){e.size="small"}}},[e._v("small")]),n("button",{on:{click:function(a){e.size="middle"}}},[e._v("middle")]),n("button",{on:{click:function(a){e.size="large"}}},[e._v("large")]),n("button",{on:{click:function(a){e.bordered=!e.bordered}}},[e._v("bordered: "+e._s(e.bordered))]),n("button",{on:{click:function(a){e.showHeader=!e.showHeader}}},[e._v("showHeader: "+e._s(e.showHeader))]),n("button",{on:{click:function(a){e.loading=!e.loading}}},[e._v("loading: "+e._s(e.loading))]),n("button",{on:{click:function(a){e.showData=!e.showData}}},[e._v(" data: "+e._s(e.showData?"有数据":"空数据")+" ")])]),n("boost-table",{attrs:{columns:e.columns,"data-source":e.showData?e.data:[],"row-key":a=>`row-${a.id}`,size:e.size,bordered:e.bordered,"show-header":e.showHeader,loading:e.loading,"empty-text":"暂无数据（自定义文案）",locale:{emptyText:"locale 中的空文案"}}})],1)},cd=[],dd=E(rd,ld,cd,!1,null,null,null,null);const as=dd.exports,ud={name:"Demo02Column",components:{BoostTable:K},data(){return{eventLog:null,columns:[{title:"ID",dataIndex:"id",width:60,fixed:"left"},{title:"账户名称",dataIndex:"name",width:200,ellipsis:!0},{title:"账号",key:"acct",dataIndex:"account",width:160,ellipsis:!0},{title:"部门",dataIndex:"dept",width:100,align:"center",key:"deptCol"},{title:"余额",dataIndex:"balance",width:150,align:"right",sorter:!0},{title:"开户银行",dataIndex:"bank",width:120,ellipsis:!0},{title:"状态",dataIndex:"status",width:100,align:"center"},{title:"创建时间",dataIndex:"createTime",width:130,align:"center"},{title:"操作",key:"action",dataIndex:"id",width:100,align:"center",fixed:"right"}],data:[{id:1,name:"招商银行深圳分行",account:"6225****8888",balance:12568005e-1,bank:"招商银行",status:"active",dept:"深圳",createTime:"2025-01-15"},{id:2,name:"工商银行上海分行",account:"6222****6666",balance:-23500,bank:"工商银行",status:"frozen",dept:"上海",createTime:"2025-03-20"},{id:3,name:"建设银行北京分行",account:"6227****9999",balance:89e5,bank:"建设银行",status:"active",dept:"北京",createTime:"2024-11-08"},{id:4,name:"中国银行广州分行",account:"6217****5555",balance:450000.75,bank:"中国银行",status:"inactive",dept:"广州",createTime:"2025-06-01"}]}},methods:{handleChange(t,e,n,a){this.eventLog={pag:t,filters:e,sorter:n,extra:a}}}};var pd=function(){var e=this,n=e._self._c;return n("div",[n("boost-table",{attrs:{columns:e.columns,"data-source":e.data,"row-key":"id",scroll:{x:1200}},on:{change:e.handleChange}}),e.eventLog?n("p",{staticClass:"demo-info"},[e._v("@change 事件: "+e._s(JSON.stringify(e.eventLog)))]):e._e()],1)},hd=[],fd=E(ud,pd,hd,!1,null,null,null,null);const ss=fd.exports;const md={name:"MoneyText",props:{value:{type:[Number,String],default:0},colored:{type:Boolean,default:!0}},computed:{numeric(){const t=Number(this.value);return Number.isFinite(t)?t:0},sign(){return this.numeric>=0?"+":""},formatted(){return Math.abs(this.numeric).toLocaleString("zh-CN",{minimumFractionDigits:2,maximumFractionDigits:2})},moneyStyle(){return this.colored?{color:this.numeric>=0?"#52c41a":"#f5222d",fontWeight:600}:{}}}};var vd=function(){var e=this,n=e._self._c;return n("span",{staticClass:"money-text",style:e.moneyStyle},[e._v(" "+e._s(e.sign)+e._s(e.formatted)),n("small",{staticClass:"unit"},[e._v("元")])])},gd=[],bd=E(md,vd,gd,!1,null,"d35b8b6b",null,null);const _d=bd.exports;const yd={active:{label:"正常",color:"#52c41a"},frozen:{label:"冻结",color:"#f5222d"},inactive:{label:"停用",color:"#faad14"}},xd={name:"StatusTag",props:{type:{type:String,default:""}},computed:{meta(){return yd[this.type]||{label:this.type,color:"#666"}},label(){return this.meta.label},pillStyle(){return{color:this.meta.color,border:`1px solid ${this.meta.color}`,background:`${this.meta.color}10`}}}};var Cd=function(){var e=this,n=e._self._c;return n("span",{staticClass:"status-pill",style:e.pillStyle},[e._v(e._s(e.label))])},wd=[],Sd=E(xd,Cd,wd,!1,null,"d2192c16",null,null);const kd=Sd.exports;function Id({text:t}){return L("span",{style:{color:"#165DFF",fontWeight:600}},[t])}function $d({text:t}){return L(kd,{attrs:{type:t}})}const Dd={name:"Demo03Render",components:{BoostTable:K,MoneyText:_d},data(){return{columns:[{title:"名称",dataIndex:"name",width:200,render:Id},{title:"状态",dataIndex:"status",width:120,customRender:$d},{title:"余额",dataIndex:"balance",width:150,align:"right"},{title:"银行",dataIndex:"bank",width:120,ellipsis:!0}],data:[{id:1,name:"招商银行深圳分行",balance:12568005e-1,bank:"招商银行",status:"active"},{id:2,name:"工商银行上海分行",balance:-23500,bank:"工商银行",status:"frozen"},{id:3,name:"建设银行北京分行",balance:89e5,bank:"建设银行",status:"active"},{id:4,name:"中国银行广州分行",balance:450000.75,bank:"中国银行",status:"inactive"}]}}};var Td=function(){var e=this,n=e._self._c;return n("boost-table",{attrs:{columns:e.columns,"data-source":e.data,"row-key":"id"},scopedSlots:e._u([{key:"bodyCell",fn:function({text:a,record:s,column:o}){return[o.dataIndex==="balance"?n("div",[n("MoneyText",{attrs:{value:s.balance}})],1):e._e()]}}])})},Rd=[],zd=E(Dd,Td,Rd,!1,null,null,null,null);const os=zd.exports,Ad={name:"Demo04Sort",components:{BoostTable:K},data(){return{data:[{id:1,name:"招商银行深圳分行",balance:12568005e-1,createTime:"2025-01-15"},{id:2,name:"工商银行上海分行",balance:-23500,createTime:"2025-03-20"},{id:3,name:"建设银行北京分行",balance:89e5,createTime:"2024-11-08"},{id:4,name:"中国银行广州分行",balance:450000.75,createTime:"2025-06-01"}],uncontrolledCols:[{title:"名称",dataIndex:"name",width:200},{title:"余额",dataIndex:"balance",width:150,align:"right",sorter:!0,defaultSortOrder:"descend"},{title:"创建时间",dataIndex:"createTime",width:130,sorter:(e,n)=>new Date(e.createTime)-new Date(n.createTime)}],controlledCols:[{title:"名称",dataIndex:"name",width:200},{title:"余额",dataIndex:"balance",width:150,align:"right",sorter:!0,sortOrder:"ascend"},{title:"创建时间",dataIndex:"createTime",width:130,sorter:!0}]}},methods:{resetSort(){}}};var Ed=function(){var e=this,n=e._self._c;return n("div",[n("div",{staticClass:"demo-toolbar"},[n("button",{on:{click:e.resetSort}},[e._v("重置排序（受控非受控对比）")])]),n("h4",[e._v("非受控排序（defaultSortOrder）")]),n("boost-table",{attrs:{columns:e.uncontrolledCols,"data-source":e.data,"row-key":"id","sort-directions":["ascend","descend"]}}),n("h4",{staticStyle:{"margin-top":"20px"}},[e._v("受控排序（sortOrder）")]),n("boost-table",{attrs:{columns:e.controlledCols,"data-source":e.data,"row-key":"id"}})],1)},Od=[],Md=E(Ad,Ed,Od,!1,null,null,null,null);const is=Md.exports,Pd={name:"Demo05Filter",components:{BoostTable:K},data(){return{controlledFilterValue:["active"],data:[{id:1,name:"招商银行深圳分行",status:"active",dept:"深圳"},{id:2,name:"工商银行上海分行",status:"frozen",dept:"上海"},{id:3,name:"建设银行北京分行",status:"active",dept:"北京"},{id:4,name:"中国银行广州分行",status:"inactive",dept:"广州"}],uncontrolledCols:[{title:"名称",dataIndex:"name",width:200},{title:"状态",dataIndex:"status",width:120,filters:[{text:"正常",value:"active"},{text:"冻结",value:"frozen"},{text:"停用",value:"inactive"}],onFilter:(t,e)=>e.status===t,defaultFilteredValue:["active"]},{title:"部门",dataIndex:"dept",width:100,filters:[{text:"深圳",value:"深圳"},{text:"上海",value:"上海"},{text:"北京",value:"北京"}],onFilter:(t,e)=>e.dept===t}]}},computed:{controlledCols(){return[{title:"名称",dataIndex:"name",width:200},{title:"状态(受控)",dataIndex:"status",width:130,filters:[{text:"正常",value:"active"},{text:"冻结",value:"frozen"},{text:"停用",value:"inactive"}],onFilter:(t,e)=>e.status===t,filteredValue:this.controlledFilterValue},{title:"部门",dataIndex:"dept",width:100}]}},methods:{handleChange(t,e,n,a){console.log("Demo05 change:",{pag:t,filters:e,sorter:n,extra:a}),e&&e.status&&(this.controlledFilterValue=e.status)}}};var Nd=function(){var e=this,n=e._self._c;return n("div",[n("h4",[e._v("非受控筛选")]),n("boost-table",{attrs:{columns:e.uncontrolledCols,"data-source":e.data,"row-key":"id"}}),n("h4",{staticStyle:{"margin-top":"20px"}},[e._v("受控筛选（filteredValue + @change）")]),n("boost-table",{attrs:{columns:e.controlledCols,"data-source":e.data,"row-key":"id"},on:{change:e.handleChange}})],1)},Ld=[],Fd=E(Pd,Nd,Ld,!1,null,null,null,null);const rs=Fd.exports,jd={name:"Demo06Pagination",components:{BoostTable:K},data(){const t=["招商银行","工商银行","建设银行","中国银行","农业银行","交通银行","浦发银行","兴业银行","民生银行","中信银行"],e=["深圳","上海","北京","广州","成都","杭州","南京","武汉","重庆","西安"],n=["active","frozen","inactive"],a=[];for(let s=0;s<50;s++){const o=(Math.random()-.3)*1e7;a.push({id:s+1,name:`${t[s%t.length]}${e[s%e.length]}分行`,balance:Math.round(o*100)/100,status:n[s%3]})}return{allData:a,displayData:a,columns:[{title:"ID",dataIndex:"id",width:60},{title:"名称",dataIndex:"name",width:200,ellipsis:!0},{title:"余额",dataIndex:"balance",width:160,align:"right"},{title:"状态",dataIndex:"status",width:100,align:"center"}],pagination:{current:1,pageSize:5,total:50,mode:"client",showSizeChanger:!0,showQuickJumper:!0,showTotal:s=>`共 ${s} 条`,pageSizeOptions:["5","10","20"],hideOnSinglePage:!1},eventLog:"无"}},methods:{enablePagination(){this.pagination={current:1,pageSize:5,total:50,mode:"client",showSizeChanger:!0,showQuickJumper:!0,showTotal:t=>`共 ${t} 条`,pageSizeOptions:["5","10","20"],hideOnSinglePage:!1},this.displayData=this.allData},setMode(t){this.pagination.mode=t,this.pagination.current=1,t==="server"?this.displayData=this.allData.slice(0,this.pagination.pageSize):this.displayData=this.allData},toggleShowTotal(){this.pagination.showTotal=this.pagination.showTotal?!1:(t,e)=>`共 ${t} 条，当前 ${e[0]}-${e[1]}`},handleChange(t){if(!t)return;this.pagination.current=t.current,this.pagination.pageSize=t.pageSize;const e=this.pagination.mode||"client";if(this.eventLog=`分页变化: current=${t.current}, pageSize=${t.pageSize}, total=${t.total}, mode=${e}`,e==="server"){const n=(t.current-1)*t.pageSize;this.displayData=this.allData.slice(n,n+t.pageSize)}else this.displayData=this.allData}}};var Kd=function(){var e=this,n=e._self._c;return n("div",[n("div",{staticClass:"demo-toolbar"},[e.pagination!==!1?n("button",{on:{click:function(a){e.pagination=!1}}},[e._v("关闭分页")]):e._e(),e.pagination===!1?n("button",{on:{click:e.enablePagination}},[e._v("开启分页")]):e._e(),n("button",{on:{click:function(a){return e.setMode("client")}}},[e._v("client 模式")]),n("button",{on:{click:function(a){return e.setMode("server")}}},[e._v("server 模式")]),n("button",{on:{click:function(a){e.pagination.showSizeChanger=!e.pagination.showSizeChanger}}},[e._v("showSizeChanger")]),n("button",{on:{click:function(a){e.pagination.showQuickJumper=!e.pagination.showQuickJumper}}},[e._v("showQuickJumper")]),n("button",{on:{click:e.toggleShowTotal}},[e._v("showTotal")]),n("button",{on:{click:function(a){e.pagination.pageSizeOptions=["3","6","9"]}}},[e._v("自定义条数选项")]),n("button",{on:{click:function(a){e.pagination.hideOnSinglePage=!e.pagination.hideOnSinglePage}}},[e._v("hideOnSinglePage")])]),n("boost-table",{attrs:{columns:e.columns,"data-source":e.displayData,"row-key":"id",pagination:e.pagination},on:{change:e.handleChange}}),n("p",{staticClass:"demo-info"},[e._v("@change 事件: "+e._s(e.eventLog))])],1)},Bd=[],Hd=E(jd,Kd,Bd,!1,null,null,null,null);const ls=Hd.exports,Vd={name:"Demo07Selection",components:{BoostTable:K},data(){return{selectionType:"checkbox",hideSelectAll:!1,selectedKeys:[],columns:[{title:"名称",dataIndex:"name",width:200},{title:"余额",dataIndex:"balance",width:150,align:"right"},{title:"银行",dataIndex:"bank",width:120}],data:[{id:1,name:"招商银行深圳分行",balance:12568005e-1,bank:"招商银行",status:"active"},{id:2,name:"工商银行上海分行",balance:-23500,bank:"工商银行",status:"frozen"},{id:3,name:"建设银行北京分行",balance:89e5,bank:"建设银行",status:"active"},{id:4,name:"中国银行广州分行",balance:450000.75,bank:"中国银行",status:"inactive"}]}},computed:{rowSelectionConfig(){return{type:this.selectionType,selectedRowKeys:this.selectedKeys,columnWidth:50,fixed:!1,hideDefaultSelections:this.hideSelectAll,getCheckboxProps:t=>({disabled:t.status==="frozen"}),onChange:(t,e)=>{this.selectedKeys=t,console.log("selectedRows:",e.map(n=>n.name))}}}}};var Ud=function(){var e=this,n=e._self._c;return n("div",[n("div",{staticClass:"demo-toolbar"},[n("button",{on:{click:function(a){e.selectionType="checkbox"}}},[e._v("checkbox")]),n("button",{on:{click:function(a){e.selectionType="radio"}}},[e._v("radio")]),n("button",{on:{click:function(a){e.hideSelectAll=!e.hideSelectAll}}},[e._v("hideDefaultSelections")])]),n("boost-table",{ref:"tableRef",attrs:{columns:e.columns,"data-source":e.data,"row-key":"id","row-selection":e.rowSelectionConfig}}),n("p",{staticClass:"demo-info"},[e._v("选中 keys: "+e._s(e.selectedKeys.length?e.selectedKeys.join(", "):"无"))])],1)},Wd=[],Yd=E(Vd,Ud,Wd,!1,null,null,null,null);const cs=Yd.exports;function Gd({expanded:t}){return L("span",{style:{cursor:"pointer",fontSize:"14px",marginRight:"6px"}},[t?"📂":"📁"])}const qd={name:"Demo08Tree",components:{BoostTable:K},data(){return{renderExpandIcon:Gd,childrenColumnName:"children",indentSize:24,defaultExpandedKeys:[1],expandedRowKeys:[1],expandRowByClick:!1,expandIconColIndex:0,expandLog:"",columns:[{title:"名称",dataIndex:"name",width:250},{title:"余额",dataIndex:"balance",width:200,align:"right"}],data:[{id:1,name:"华南区域",balance:58e5,children:[{id:11,name:"招商银行深圳分行",balance:12568005e-1},{id:12,name:"中国银行广州分行",balance:450000.75},{id:13,name:"深圳子公司",balance:408319875e-2,children:[{id:131,name:"子公司-账户A",balance:2e6},{id:132,name:"子公司-账户B",balance:208319875e-2}]}]},{id:2,name:"华东区域",balance:236e4,children:[{id:21,name:"工商银行上海分行",balance:-23500},{id:22,name:"交通银行杭州分行",balance:67234002e-1}]},{id:3,name:"华北区域",balance:89e5,children:[{id:31,name:"建设银行北京分行",balance:89e5}]}]}},methods:{onExpand(t,e){this.expandLog=`${t?"展开":"收起"}: ${e.name}`},onExpandedRowsChange(t){this.expandedRowKeys=t},onUpdateExpandedKeys(t){},expandAll(){this.expandedRowKeys=[1,2,3,13]},collapseAll(){this.expandedRowKeys=[]}}};var Zd=function(){var e=this,n=e._self._c;return n("div",[n("div",{staticClass:"demo-toolbar"},[n("button",{on:{click:e.expandAll}},[e._v("展开全部")]),n("button",{on:{click:e.collapseAll}},[e._v("收起全部")]),n("button",{on:{click:function(a){e.expandRowByClick=!e.expandRowByClick}}},[e._v("expandRowByClick: "+e._s(e.expandRowByClick))])]),n("boost-table",{attrs:{columns:e.columns,"data-source":e.data,"row-key":"id","children-column-name":e.childrenColumnName,"indent-size":e.indentSize,"default-expanded-row-keys":e.defaultExpandedKeys,"expanded-row-keys":e.expandedRowKeys,"expand-row-by-click":e.expandRowByClick,"expand-icon-column-index":e.expandIconColIndex,"expand-icon":e.renderExpandIcon},on:{expand:e.onExpand,"expanded-rows-change":e.onExpandedRowsChange,"update:expandedRowKeys":e.onUpdateExpandedKeys}}),n("p",{staticClass:"demo-info"},[e._v("展开的 keys: "+e._s(e.expandedRowKeys.join(", ")))]),e.expandLog?n("p",{staticClass:"demo-info"},[e._v("@expand: "+e._s(e.expandLog))]):e._e()],1)},Jd=[],Xd=E(qd,Zd,Jd,!1,null,null,null,null);const ds=Xd.exports;const Qd={name:"ExpandedRowPanel",props:{record:{type:Object,required:!0}}};var tu=function(){var e=this,n=e._self._c;return n("div",{staticClass:"expanded-panel"},[n("span",[n("strong",[e._v("开户行：")]),e._v(e._s(e.record.bank))]),n("span",[n("strong",[e._v("账号：")]),e._v(e._s(e.record.account))]),n("span",[n("strong",[e._v("创建时间：")]),e._v(e._s(e.record.createTime))]),n("span",[n("strong",[e._v("标签：")]),e._v(e._s((e.record.tags||[]).join(", ")||"无"))])])},eu=[],nu=E(Qd,tu,eu,!1,null,"f2d2c47d",null,null);const yo=nu.exports;function au(t){return L(yo,{attrs:{record:t}})}const su={name:"Demo09ExpandedRow",components:{BoostTable:K,ExpandedRowPanel:yo},data(){return{expandedRowRender:au,columns:[{title:"名称",dataIndex:"name",width:200},{title:"余额",dataIndex:"balance",width:150,align:"right"},{title:"银行",dataIndex:"bank",width:120}],data:[{id:1,name:"招商银行深圳分行",account:"6225****8888",balance:12568005e-1,bank:"招商银行",createTime:"2025-01-15"},{id:2,name:"工商银行上海分行",account:"6222****6666",balance:-23500,bank:"工商银行",createTime:"2025-03-20"},{id:3,name:"建设银行北京分行",account:"6227****9999",balance:89e5,bank:"建设银行",createTime:"2024-11-08"},{id:4,name:"中国银行广州分行",account:"6217****5555",balance:450000.75,bank:"中国银行",createTime:"2025-06-01"}]}}};var ou=function(){var e=this,n=e._self._c;return n("div",[n("h4",[e._v("prop 方式")]),n("boost-table",{attrs:{columns:e.columns,"data-source":e.data,"row-key":"id","expanded-row-render":e.expandedRowRender}}),n("h4",{staticStyle:{"margin-top":"20px"}},[e._v("slot 方式")]),n("boost-table",{attrs:{columns:e.columns,"data-source":e.data,"row-key":"id"},scopedSlots:e._u([{key:"expandedRowRender",fn:function({record:a}){return[n("ExpandedRowPanel",{attrs:{record:a}})]}}])})],1)},iu=[],ru=E(su,ou,iu,!1,null,null,null,null);const us=ru.exports,lu={name:"Demo10Slots",components:{BoostTable:K},data(){return{columns:[{title:"名称",dataIndex:"name",width:200},{title:"金额",dataIndex:"balance",width:160,align:"right"},{title:"部门",dataIndex:"dept",width:100,align:"center"}],data:[{id:1,name:"招商银行深圳分行",balance:12568005e-1,dept:"深圳"},{id:2,name:"工商银行上海分行",balance:-23500,dept:"上海"},{id:3,name:"建设银行北京分行",balance:89e5,dept:"北京"},{id:4,name:"中国银行广州分行",balance:450000.75,dept:"广州"}]}}};var cu=function(){var e=this,n=e._self._c;return n("div",[n("h4",[e._v("bodyCell + headerCell slot")]),n("boost-table",{attrs:{columns:e.columns,"data-source":e.data,"row-key":"id",bordered:""},scopedSlots:e._u([{key:"headerCell",fn:function({title:a,column:s}){return[s.dataIndex==="balance"?n("span",{staticStyle:{color:"#f5222d"}},[e._v(" 🔥 "+e._s(a)+" ")]):n("span",[e._v(e._s(a))])]}},{key:"bodyCell",fn:function({text:a,record:s,column:o}){return[o.dataIndex==="name"?n("span",{staticStyle:{color:"#165DFF",cursor:"pointer"}},[e._v(" "+e._s(a)+" ")]):o.dataIndex==="balance"?n("span",{staticStyle:{"font-weight":"600"}},[e._v(" ¥"+e._s(a.toLocaleString())+" ")]):e._e()]}}])}),n("h4",{staticStyle:{"margin-top":"20px"}},[e._v("emptyText slot（数据为空时）")]),n("boost-table",{attrs:{columns:e.columns,"data-source":[],"row-key":"id"},scopedSlots:e._u([{key:"emptyText",fn:function(){return[n("div",{staticStyle:{padding:"40px","text-align":"center",color:"#8c8c8c"}},[n("div",{staticStyle:{"font-size":"48px","margin-bottom":"8px"}},[e._v("📭")]),n("div",[e._v("自定义空状态，暂无记录")])])]},proxy:!0}])})],1)},du=[],uu=E(lu,cu,du,!1,null,null,null,null);const ps=uu.exports;function pu(t){const e=t.reduce((n,a)=>n+(a.balance||0),0);return L("tr",[L("td",["总计"]),L("td",{style:{textAlign:"right",fontWeight:600}},["¥",e.toLocaleString("zh-CN")]),L("td",[t.length," 条"]),L("td")])}function hu(t){const e=t.reduce((n,a)=>n+(a.balance||0),0);return L("tr",[L("td",["总计"]),L("td"),L("td",{style:{textAlign:"right",fontWeight:600}},["¥",e.toLocaleString("zh-CN")]),L("td"),L("td",[t.length," 条"])])}const fu={name:"Demo11SummaryVirtual",components:{BoostTable:K},data(){const t=["招商银行","工商银行","建设银行","中国银行","农业银行"],e=["深圳","上海","北京","广州","成都"],n=["active","frozen","inactive"],a=[];for(let s=0;s<1e3;s++){const o=(Math.random()-.3)*1e7;a.push({id:s+1,name:`${t[s%t.length]}${e[s%e.length]}分行`,balance:Math.round(o*100)/100,bank:t[s%t.length],status:n[s%3],dept:e[s%e.length]})}return{showSummary:!0,virtual:!1,showVirtual:!0,virtualData:Object.freeze(a),renderSummaryRow:pu,renderSummaryRowVirtual:hu,columns:[{title:"名称",dataIndex:"name",width:200},{title:"余额",dataIndex:"balance",width:160,align:"right"},{title:"银行",dataIndex:"bank",width:120},{title:"状态",dataIndex:"status",width:100,align:"center"}],data:[{id:1,name:"招商银行深圳分行",balance:12568005e-1,bank:"招商银行",status:"active"},{id:2,name:"工商银行上海分行",balance:-23500,bank:"工商银行",status:"frozen"},{id:3,name:"建设银行北京分行",balance:89e5,bank:"建设银行",status:"active"},{id:4,name:"中国银行广州分行",balance:450000.75,bank:"中国银行",status:"inactive"}],virtualCols:[{title:"ID",dataIndex:"id",width:80},{title:"名称",dataIndex:"name",width:200},{title:"余额",dataIndex:"balance",width:160,align:"right"},{title:"状态",dataIndex:"status",width:100,align:"center"},{title:"部门",dataIndex:"dept",width:100,align:"center"}]}},methods:{reinitVirtual(){this.showVirtual=!1,this.$nextTick(()=>{this.showVirtual=!0})}}};var mu=function(){var e=this,n=e._self._c;return n("div",[n("div",{staticClass:"demo-toolbar"},[n("button",{on:{click:function(a){e.showSummary=!e.showSummary}}},[e._v("showSummary: "+e._s(e.showSummary))]),n("button",{on:{click:function(a){e.virtual=!e.virtual,e.reinitVirtual()}}},[e._v("virtual: "+e._s(e.virtual))])]),n("h4",[e._v("普通模式（总计行）")]),n("boost-table",{attrs:{columns:e.columns,"data-source":e.data,"row-key":"id","show-summary":e.showSummary,summary:e.showSummary?e.renderSummaryRow:null,scroll:{x:800},bordered:""}}),n("h4",{staticStyle:{"margin-top":"20px"}},[e._v("虚拟滚动模式（"+e._s(e.virtualData.length)+" 条数据，当前："+e._s(e.virtual?"虚拟":"普通")+"）")]),e.showVirtual?n("boost-table",{ref:"virtualTable",attrs:{columns:e.virtualCols,"data-source":e.virtualData,"row-key":"id",virtual:e.virtual,"row-height":40,scroll:{y:300,x:800},"immutable-data":!0,"show-summary":!0,summary:e.renderSummaryRowVirtual}}):e._e()],1)},vu=[],gu=E(fu,mu,vu,!1,null,null,null,null);const hs=gu.exports,bu={name:"Demo12Methods",components:{BoostTable:K},data(){const t=[{id:1,name:"招商银行深圳分行",balance:12568005e-1,bank:"招商银行"},{id:2,name:"工商银行上海分行",balance:-23500,bank:"工商银行"},{id:3,name:"建设银行北京分行",balance:89e5,bank:"建设银行"},{id:4,name:"中国银行广州分行",balance:450000.75,bank:"中国银行"},{id:5,name:"农业银行成都分行",balance:0,bank:"农业银行"},{id:6,name:"交通银行杭州分行",balance:67234002e-1,bank:"交通银行"},{id:7,name:"浦发银行南京分行",balance:156e3,bank:"浦发银行"},{id:8,name:"兴业银行武汉分行",balance:-8900,bank:"兴业银行"}];return{methodLog:"点击按钮调用方法...",allData:t,displayData:t,selectedKeys:[],columns:[{title:"名称",dataIndex:"name",width:200},{title:"余额",dataIndex:"balance",width:150,align:"right",sorter:!0},{title:"银行",dataIndex:"bank",width:120,filters:[{text:"招商",value:"招商银行"},{text:"工商",value:"工商银行"}],onFilter:(e,n)=>n.bank===e}],pagination:{current:1,pageSize:4,total:8}}},computed:{rowSelectionConfig(){return{type:"checkbox",selectedRowKeys:this.selectedKeys,onChange:t=>{this.selectedKeys=t},getCheckboxProps:()=>({})}}},methods:{expandRender(t){return"展开详情: "+t.name+" | 账号: ****"+t.id+" | 余额: ¥"+t.balance.toLocaleString()},handleChange(t){t&&(this.pagination.current=t.current,this.pagination.pageSize=t.pageSize,this.pagination.total=t.total),this.displayData=this.allData},callScrollTo(){const t=this.$refs.tableRef;t?(t.scrollTo({key:3,behavior:"smooth"}),this.methodLog="scrollTo({ key: 3, behavior: 'smooth' }) — 已调用"):this.methodLog="ref(tableRef) 未取到，请检查组件引用"},callScrollToTop(){const t=this.$refs.tableRef;t?(t.scrollTo({top:0,behavior:"smooth"}),this.methodLog="scrollTo({ top: 0 }) — 已调用"):this.methodLog="ref 未取到"},callGetScroll(){const t=this.$refs.tableRef;if(t){const e=t.getScroll();this.methodLog="getScroll() = { top: "+e.top+", left: "+e.left+" }"}else this.methodLog="ref 未取到"},callGetSelectedRows(){const t=this.$refs.tableRef;if(t){const e=t.getSelectedRows();this.methodLog="getSelectedRows() = ["+e.map(n=>n.name).join(", ")+"] (共 "+e.length+" 行)"}else this.methodLog="ref 未取到"},callSetSelectedRowKeys(){const t=this.$refs.tableRef;t?(t.setSelectedRowKeys([1,3]),this.methodLog="setSelectedRowKeys([1, 3]) — 已调用"):this.methodLog="ref 未取到"},callClearSelected(){const t=this.$refs.tableRef;t?(t.clearSelected(),this.methodLog="clearSelected() — 已调用"):this.methodLog="ref 未取到"},callSetExpandedRowKeys(){const t=this.$refs.tableRef;t?(t.setExpandedRowKeys([1]),this.methodLog="setExpandedRowKeys([1]) — 已调用"):this.methodLog="ref 未取到"},callToggleRowExpanded(){const t=this.$refs.tableRef;t?(t.toggleRowExpanded(2),this.methodLog="toggleRowExpanded(2) — 已调用"):this.methodLog="ref 未取到"},callExpandAll(){const t=this.$refs.tableRef;t?(t.expandAll(),this.methodLog="expandAll() — 已调用"):this.methodLog="ref 未取到"},callCollapseAll(){const t=this.$refs.tableRef;t?(t.collapseAll(),this.methodLog="collapseAll() — 已调用"):this.methodLog="ref 未取到"},callGetPageData(){const t=this.$refs.tableRef;if(t){const e=t.getPageData();this.methodLog="getPageData() = ["+e.map(n=>n.name).join(", ")+"] (共 "+e.length+" 行)"}else this.methodLog="ref 未取到"},callGetFilteredData(){const t=this.$refs.tableRef;if(t){const e=t.getFilteredData();this.methodLog="getFilteredData() = ["+e.map(n=>n.name).join(", ")+"] (共 "+e.length+" 行)"}else this.methodLog="ref 未取到"}}};var _u=function(){var e=this,n=e._self._c;return n("div",[n("div",{staticClass:"demo-toolbar"},[n("button",{on:{click:e.callScrollTo}},[e._v("scrollTo(key=3)")]),n("button",{on:{click:e.callScrollToTop}},[e._v("scrollTo(top=0)")]),n("button",{on:{click:e.callGetScroll}},[e._v("getScroll()")]),n("button",{on:{click:e.callGetSelectedRows}},[e._v("getSelectedRows()")]),n("button",{on:{click:e.callSetSelectedRowKeys}},[e._v("setSelectedRowKeys([1,3])")]),n("button",{on:{click:e.callClearSelected}},[e._v("clearSelected()")]),n("button",{on:{click:e.callSetExpandedRowKeys}},[e._v("setExpandedRowKeys([1])")]),n("button",{on:{click:e.callToggleRowExpanded}},[e._v("toggleRowExpanded(2)")]),n("button",{on:{click:e.callExpandAll}},[e._v("expandAll()")]),n("button",{on:{click:e.callCollapseAll}},[e._v("collapseAll()")]),n("button",{on:{click:e.callGetPageData}},[e._v("getPageData()")]),n("button",{on:{click:e.callGetFilteredData}},[e._v("getFilteredData()")])]),n("boost-table",{ref:"tableRef",attrs:{columns:e.columns,"data-source":e.displayData,"row-key":"id","row-selection":e.rowSelectionConfig,scroll:{y:200},pagination:e.pagination,"expanded-row-render":e.expandRender},on:{change:e.handleChange}}),n("div",{staticClass:"demo-info",staticStyle:{"white-space":"pre-wrap"}},[e._v(e._s(e.methodLog))])],1)},yu=[],xu=E(bu,_u,yu,!1,null,null,null,null);const fs=xu.exports;const Cu=["收入","支出","转账","结息"],wu=["借","贷"],Su=["CNY","USD","EUR","HKD"],ku=["待处理","处理中","已完成","已拒绝"],Iu=["pending","processing","completed","rejected"],$u=["网银","柜台","手机银行","API"],ms=["张三","李四","王五","赵六","钱七","孙八","周九","吴十"],Du=["工商银行","建设银行","农业银行","中国银行","交通银行","招商银行","浦发银行","民生银行"];function ie(t){return String(t).padStart(2,"0")}function Dn(t,e){const n=new Date(t);return n.setDate(n.getDate()+e),`${n.getFullYear()}-${ie(n.getMonth()+1)}-${ie(n.getDate())}`}function Tu(t,e,n,a,s){return`${Dn(t,e)} ${ie(n)}:${ie(a)}:${ie(s)}`}function Ru(t){const e=new Date("2026-01-01"),n=Array.from({length:t},(a,s)=>{const o=s%4;return Object.freeze({id:`TR${String(s+1).padStart(8,"0")}`,accountName:`账户 ${String(s%500+1).padStart(4,"0")}`,tradeType:Cu[s%4],direction:wu[s%2],amount:Math.round(Math.random()*1e7)/100,currency:Su[s%4],status:ku[o],statusValue:Iu[o],counterparty:`对方账户 ${String(s%300+1).padStart(4,"0")}`,counterpartyBank:Du[s%8],tradeDate:Dn(e,s%365),settleDate:Dn(e,s%365+s%7),summary:`交易摘要 ${s+1}`,operator:ms[s%8],reviewer:ms[(s+3)%8],channel:$u[s%4],remark:s%3===0?`备注信息 ${s}`:"",voucherNo:`V${String(s+1).padStart(10,"0")}`,serialNo:`S${String(s+1).padStart(12,"0")}`,createTime:Tu(e,s%365,s%24,s*7%60,s*13%60)})});return Object.freeze(n)}const zu={name:"Demo13Complex",components:{BoostTable:K},data(){return{tableData:Ru(1e4),selectedKeys:[],scrollY:360,paginationConfig:{mode:"client",current:1,pageSize:20,showSizeChanger:!0,pageSizeOptions:["20","50","100","500"],showQuickJumper:!0,showTotal:t=>`共 ${t} 条`,hideOnSinglePage:!1},toast:{visible:!1,message:"",timer:null},_resizeObserver:null}},computed:{columns(){return[{title:"编号",dataIndex:"id",fixed:"left",width:130},{title:"账户名称",dataIndex:"accountName",width:160},{title:"交易类型",dataIndex:"tradeType",width:130,filters:[{text:"收入",value:"收入"},{text:"支出",value:"支出"},{text:"转账",value:"转账"},{text:"结息",value:"结息"}],onFilter:(t,e)=>e.tradeType===t},{title:"交易方向",dataIndex:"direction",width:110,align:"center",filters:[{text:"借",value:"借"},{text:"贷",value:"贷"}],onFilter:(t,e)=>e.direction===t},{title:"金额",dataIndex:"amount",width:150,align:"right",sorter:(t,e)=>t.amount-e.amount},{title:"币种",dataIndex:"currency",width:80,align:"center",filters:[{text:"CNY",value:"CNY"},{text:"USD",value:"USD"},{text:"EUR",value:"EUR"},{text:"HKD",value:"HKD"}],onFilter:(t,e)=>e.currency===t},{title:"状态",dataIndex:"status",width:100,align:"center",filters:[{text:"待处理",value:"pending"},{text:"处理中",value:"processing"},{text:"已完成",value:"completed"},{text:"已拒绝",value:"rejected"}],onFilter:(t,e)=>e.statusValue===t},{title:"对方账户",dataIndex:"counterparty",width:160},{title:"对方开户行",dataIndex:"counterpartyBank",width:140},{title:"交易日期",dataIndex:"tradeDate",width:120,sorter:(t,e)=>t.tradeDate.localeCompare(e.tradeDate)},{title:"结算日期",dataIndex:"settleDate",width:120},{title:"摘要",dataIndex:"summary",width:200},{title:"经办人",dataIndex:"operator",width:90},{title:"复核人",dataIndex:"reviewer",width:90},{title:"渠道",dataIndex:"channel",width:100,align:"center",filters:[{text:"网银",value:"网银"},{text:"柜台",value:"柜台"},{text:"手机银行",value:"手机银行"},{text:"API",value:"API"}],onFilter:(t,e)=>e.channel===t},{title:"备注",dataIndex:"remark",width:180},{title:"凭证号",dataIndex:"voucherNo",width:150},{title:"交易流水号",dataIndex:"serialNo",width:180},{title:"创建时间",dataIndex:"createTime",width:180,sorter:(t,e)=>t.createTime.localeCompare(e.createTime)},{title:"操作",dataIndex:"action",fixed:"right",align:"center",width:130}]},rowSelection(){return{type:"checkbox",selectedRowKeys:this.selectedKeys,onChange:t=>{this.selectedKeys=t}}},scrollConfig(){return{x:this.columns.reduce((e,n)=>e+(Number(n.width)||0),0)+48,y:this.scrollY}}},mounted(){this.updateScrollY(),typeof ResizeObserver<"u"&&this.$refs.tableRef&&(this._resizeObserver=new ResizeObserver(()=>this.updateScrollY()),this._resizeObserver.observe(this.$refs.tableRef)),window.addEventListener("resize",this.updateScrollY)},beforeDestroy(){this._resizeObserver&&(this._resizeObserver.disconnect(),this._resizeObserver=null),window.removeEventListener("resize",this.updateScrollY),this.toast.timer&&clearTimeout(this.toast.timer)},methods:{updateScrollY(){this.$nextTick(()=>{const t=this.$refs.tableRef;if(!t)return;const e=t.clientHeight;this.scrollY=Math.max(100,e-32-38-4-4)})},formatAmount(t){return`¥${Number(t).toLocaleString("zh-CN",{minimumFractionDigits:2,maximumFractionDigits:2})}`},handleChange(t){this.paginationConfig.current=t.current,this.paginationConfig.pageSize=t.pageSize},handleLinkClick(t){this.showToast(`查看编号 ${t.id} 的详情`)},handleAction(t,e){const n={view:`查看：${e.id} - ${e.accountName}`,edit:`编辑：${e.id} - ${e.accountName}`,copy:`复制：${e.id} - ${e.accountName}`,delete:`删除：${e.id} - ${e.accountName}`};this.showToast(n[t])},showToast(t){this.toast.timer&&clearTimeout(this.toast.timer),this.toast.message=t,this.toast.visible=!0,this.toast.timer=setTimeout(()=>{this.toast.visible=!1},2500)},clearSelection(){const t=this.$refs.boostTableRef;t&&t.clearSelected(),this.selectedKeys=[]}}};var Au=function(){var e=this,n=e._self._c;return n("div",{staticClass:"demo-13"},[n("div",{staticClass:"demo-13__viewport"},[n("div",{ref:"tableRef",staticClass:"demo-13__table"},[n("boost-table",{ref:"boostTableRef",attrs:{columns:e.columns,"data-source":e.tableData,"row-key":a=>a.id,"row-selection":e.rowSelection,scroll:e.scrollConfig,pagination:e.paginationConfig,"immutable-data":!0,size:"small"},on:{change:e.handleChange},scopedSlots:e._u([{key:"bodyCell",fn:function({text:a,record:s,column:o}){return[o.dataIndex==="id"?[n("a",{staticClass:"d13-link",on:{click:function(i){return e.handleLinkClick(s)}}},[e._v(e._s(a))])]:o.dataIndex==="status"?[n("span",{class:["d13-status",`d13-status--${s.statusValue}`]},[e._v(e._s(a))])]:o.dataIndex==="amount"?[n("span",{staticClass:"d13-amount"},[e._v(e._s(e.formatAmount(a)))])]:o.dataIndex==="action"?[n("span",{staticClass:"d13-actions"},[n("a",{staticClass:"d13-action",on:{click:function(i){return e.handleAction("view",s)}}},[e._v("查看")]),n("a",{staticClass:"d13-action",on:{click:function(i){return e.handleAction("edit",s)}}},[e._v("编辑")]),n("a",{staticClass:"d13-action",on:{click:function(i){return e.handleAction("copy",s)}}},[e._v("复制")]),n("a",{staticClass:"d13-action d13-action--danger",on:{click:function(i){return e.handleAction("delete",s)}}},[e._v("删除")])])]:[e._v(e._s(a))]]}}])})],1)]),n("div",{staticClass:"demo-13__footer"},[n("span",{staticClass:"d13-selection"},[e._v("已选 "+e._s(e.selectedKeys.length)+" 条")]),e.selectedKeys.length?n("a",{staticClass:"d13-clear",on:{click:e.clearSelection}},[e._v("清空选择")]):e._e()]),n("transition",{attrs:{name:"d13-toast"}},[e.toast.visible?n("div",{staticClass:"d13-toast"},[e._v(e._s(e.toast.message))]):e._e()])],1)},Eu=[],Ou=E(zu,Au,Eu,!1,null,"2400e3e2",null,null);const vs=Ou.exports;const Mu={name:"Demo14LegacyColumnSlots",components:{BoostTable:K},data(){return{columns:[{dataIndex:"recAccountName",title:"收款户名",titleText:"收款户名",requiredRelate:!0,slots:{title:"recAccountName"},scopedSlots:{customRender:"recAccountName"},width:220},{dataIndex:"recCurrency",title:"收款币种",titleText:"收款币种",requiredRelate:!0,slots:{title:"recCurrency"},scopedSlots:{customRender:"recCurrency"},width:150},{dataIndex:"bankName",title:"收款银行",width:220},{dataIndex:"amount",title:"金额",width:160,align:"right"}],data:[{id:1,recAccountName:"集团总公司人民币户",recCurrency:"CNY",bankName:"兴业银行",amount:"1,280,000.00"},{id:2,recAccountName:"海外业务美元户",recCurrency:"USD",bankName:"中国银行",amount:"86,500.00"},{id:3,recAccountName:"供应链结算户",recCurrency:"CNY",bankName:"招商银行",amount:"356,800.00"}],currencyName:{CNY:"人民币",USD:"美元"}}}};var Pu=function(){var e=this,n=e._self._c;return n("div",[e._m(0),n("boost-table",{attrs:{columns:e.columns,"data-source":e.data,"row-key":"id",bordered:""},scopedSlots:e._u([{key:"recAccountName",fn:function(a){return[a.title!==void 0?n("span",{staticClass:"legacy-column-title"},[n("b",[e._v("*")]),e._v(e._s(a.title)+" ")]):n("a",{staticClass:"legacy-account-link",attrs:{href:"#"},on:{click:function(s){s.preventDefault()}}},[e._v(" "+e._s(a.text)+" ")])]}},{key:"recCurrency",fn:function(a){return[a.title!==void 0?n("span",{staticClass:"legacy-column-title"},[n("b",[e._v("*")]),e._v(e._s(a.title)+" ")]):n("span",{staticClass:"currency-tag"},[e._v(e._s(e.currencyName[a.text]))])]}}])})],1)},Nu=[function(){var t=this,e=t._self._c;return e("div",{staticClass:"legacy-note"},[t._v(" 下方 columns 保留 antd-vue 1.x 的 "),e("code",[t._v("slots.title")]),t._v(" + "),e("code",[t._v("scopedSlots.customRender")]),t._v(" 结构，无需逐列改写。 ")])}],Lu=E(Mu,Pu,Nu,!1,null,"4726df24",null,null);const gs=Lu.exports,Fu=`<template>
  <div>
    <div class="demo-toolbar">
      <button @click="size = 'small'">small</button>
      <button @click="size = 'middle'">middle</button>
      <button @click="size = 'large'">large</button>
      <button @click="bordered = !bordered">bordered: {{ bordered }}</button>
      <button @click="showHeader = !showHeader">showHeader: {{ showHeader }}</button>
      <button @click="loading = !loading">loading: {{ loading }}</button>
      <button @click="showData = !showData">
        data: {{ showData ? '有数据' : '空数据' }}
      </button>
    </div>
    <boost-table
      :columns="columns"
      :data-source="showData ? data : []"
      :row-key="(record) => \`row-\${record.id}\`"
      :size="size"
      :bordered="bordered"
      :show-header="showHeader"
      :loading="loading"
      :empty-text="'暂无数据（自定义文案）'"
      :locale="{ emptyText: 'locale 中的空文案' }"
    />
  </div>
</template>

<script>
import { BoostTable } from 'boost-table';

export default {
  name: 'Demo01Basic',
  components: { BoostTable },
  data() {
    return {
      size: 'small',
      bordered: false,
      showHeader: true,
      loading: false,
      showData: true,
      columns: [
        { title: '账户名称', dataIndex: 'name', width: 200 },
        { title: '账号', dataIndex: 'account', width: 180 },
        { title: '余额', dataIndex: 'balance', width: 150, align: 'right' },
        { title: '开户行', dataIndex: 'bank', width: 120 },
        { title: '状态', dataIndex: 'status', width: 100, align: 'center' },
      ],
      data: [
        { id: 1, name: '招商银行深圳分行', account: '6225****8888', balance: 1256800.50, bank: '招商银行', status: 'active' },
        { id: 2, name: '工商银行上海分行', account: '6222****6666', balance: -23500.00, bank: '工商银行', status: 'frozen' },
        { id: 3, name: '建设银行北京分行', account: '6227****9999', balance: 8900000.00, bank: '建设银行', status: 'active' },
        { id: 4, name: '中国银行广州分行', account: '6217****5555', balance: 450000.75, bank: '中国银行', status: 'inactive' },
        { id: 5, name: '农业银行成都分行', account: '6228****3333', balance: 0.00, bank: '农业银行', status: 'active' },
      ],
    };
  },
};
<\/script>
`,ju=`<template>
  <div>
    <boost-table
      :columns="columns"
      :data-source="data"
      row-key="id"
      :scroll="{ x: 1200 }"
      @change="handleChange"
    />
    <p v-if="eventLog" class="demo-info">@change 事件: {{ JSON.stringify(eventLog) }}</p>
  </div>
</template>

<script>
import { BoostTable } from 'boost-table';

export default {
  name: 'Demo02Column',
  components: { BoostTable },
  data() {
    return {
      eventLog: null,
      columns: [
        { title: 'ID', dataIndex: 'id', width: 60, fixed: 'left' },
        { title: '账户名称', dataIndex: 'name', width: 200, ellipsis: true },
        { title: '账号', key: 'acct', dataIndex: 'account', width: 160, ellipsis: true },
        { title: '部门', dataIndex: 'dept', width: 100, align: 'center', key: 'deptCol' },
        { title: '余额', dataIndex: 'balance', width: 150, align: 'right', sorter: true },
        { title: '开户银行', dataIndex: 'bank', width: 120, ellipsis: true },
        { title: '状态', dataIndex: 'status', width: 100, align: 'center' },
        { title: '创建时间', dataIndex: 'createTime', width: 130, align: 'center' },
        { title: '操作', key: 'action', dataIndex: 'id', width: 100, align: 'center', fixed: 'right' },
      ],
      data: [
        { id: 1, name: '招商银行深圳分行', account: '6225****8888', balance: 1256800.50, bank: '招商银行', status: 'active', dept: '深圳', createTime: '2025-01-15' },
        { id: 2, name: '工商银行上海分行', account: '6222****6666', balance: -23500.00, bank: '工商银行', status: 'frozen', dept: '上海', createTime: '2025-03-20' },
        { id: 3, name: '建设银行北京分行', account: '6227****9999', balance: 8900000.00, bank: '建设银行', status: 'active', dept: '北京', createTime: '2024-11-08' },
        { id: 4, name: '中国银行广州分行', account: '6217****5555', balance: 450000.75, bank: '中国银行', status: 'inactive', dept: '广州', createTime: '2025-06-01' },
      ],
    };
  },
  methods: {
    handleChange(pag, filters, sorter, extra) {
      this.eventLog = { pag, filters, sorter, extra };
    },
  },
};
<\/script>
`,Ku=`<template>
  <boost-table
    :columns="columns"
    :data-source="data"
    row-key="id"
  >
    <template #bodyCell="{ text, record, column }">
      <div v-if="column.dataIndex === 'balance'">
        <MoneyText :value="record.balance" />
      </div>
    </template>
  </boost-table>
</template>

<script>
import { BoostTable } from 'boost-table';
import MoneyText from './MoneyText.vue';
import { renderName, renderStatus } from './renders.jsx';

export default {
  name: 'Demo03Render',
  components: { BoostTable, MoneyText },
  data() {
    return {
      // 名称列：JSX 写法（render）
      // 状态列：JSX 调用 Vue 组件（customRender 兼容）
      // 余额列：#bodyCell 插槽 + MoneyText 组件
      // 银行列：默认文本，ellipsis 自动 tooltip
      columns: [
        { title: '名称', dataIndex: 'name', width: 200, render: renderName },
        { title: '状态', dataIndex: 'status', width: 120, customRender: renderStatus },
        { title: '余额', dataIndex: 'balance', width: 150, align: 'right' },
        { title: '银行', dataIndex: 'bank', width: 120, ellipsis: true },
      ],
      data: [
        { id: 1, name: '招商银行深圳分行', balance: 1256800.50, bank: '招商银行', status: 'active' },
        { id: 2, name: '工商银行上海分行', balance: -23500.00, bank: '工商银行', status: 'frozen' },
        { id: 3, name: '建设银行北京分行', balance: 8900000.00, bank: '建设银行', status: 'active' },
        { id: 4, name: '中国银行广州分行', balance: 450000.75, bank: '中国银行', status: 'inactive' },
      ],
    };
  },
};
<\/script>
`,Bu=`<template>
  <div>
    <div class="demo-toolbar">
      <button @click="resetSort">重置排序（受控非受控对比）</button>
    </div>
    <h4>非受控排序（defaultSortOrder）</h4>
    <boost-table
      :columns="uncontrolledCols"
      :data-source="data"
      row-key="id"
      :sort-directions="['ascend', 'descend']"
    />
    <h4 style="margin-top: 20px">受控排序（sortOrder）</h4>
    <boost-table
      :columns="controlledCols"
      :data-source="data"
      row-key="id"
    />
  </div>
</template>

<script>
import { BoostTable } from 'boost-table';

export default {
  name: 'Demo04Sort',
  components: { BoostTable },
  data() {
    const baseData = [
      { id: 1, name: '招商银行深圳分行', balance: 1256800.50, createTime: '2025-01-15' },
      { id: 2, name: '工商银行上海分行', balance: -23500.00, createTime: '2025-03-20' },
      { id: 3, name: '建设银行北京分行', balance: 8900000.00, createTime: '2024-11-08' },
      { id: 4, name: '中国银行广州分行', balance: 450000.75, createTime: '2025-06-01' },
    ];
    return {
      data: baseData,
      uncontrolledCols: [
        { title: '名称', dataIndex: 'name', width: 200 },
        { title: '余额', dataIndex: 'balance', width: 150, align: 'right', sorter: true, defaultSortOrder: 'descend' },
        { title: '创建时间', dataIndex: 'createTime', width: 130, sorter: (a, b) => new Date(a.createTime) - new Date(b.createTime) },
      ],
      controlledCols: [
        { title: '名称', dataIndex: 'name', width: 200 },
        { title: '余额', dataIndex: 'balance', width: 150, align: 'right', sorter: true, sortOrder: 'ascend' },
        { title: '创建时间', dataIndex: 'createTime', width: 130, sorter: true },
      ],
    };
  },
  methods: {
    resetSort() {
      // 触发重置逻辑
    },
  },
};
<\/script>
`,Hu=`<template>
  <div>
    <h4>非受控筛选</h4>
    <boost-table
      :columns="uncontrolledCols"
      :data-source="data"
      row-key="id"
    />
    <h4 style="margin-top: 20px">受控筛选（filteredValue + @change）</h4>
    <boost-table
      :columns="controlledCols"
      :data-source="data"
      row-key="id"
      @change="handleChange"
    />
  </div>
</template>

<script>
import { BoostTable } from 'boost-table';

export default {
  name: 'Demo05Filter',
  components: { BoostTable },
  data() {
    return {
      controlledFilterValue: ['active'],
      data: [
        { id: 1, name: '招商银行深圳分行', status: 'active', dept: '深圳' },
        { id: 2, name: '工商银行上海分行', status: 'frozen', dept: '上海' },
        { id: 3, name: '建设银行北京分行', status: 'active', dept: '北京' },
        { id: 4, name: '中国银行广州分行', status: 'inactive', dept: '广州' },
      ],
      uncontrolledCols: [
        { title: '名称', dataIndex: 'name', width: 200 },
        {
          title: '状态', dataIndex: 'status', width: 120,
          filters: [{ text: '正常', value: 'active' }, { text: '冻结', value: 'frozen' }, { text: '停用', value: 'inactive' }],
          onFilter: (value, record) => record.status === value,
          defaultFilteredValue: ['active'],
        },
        { title: '部门', dataIndex: 'dept', width: 100,
          filters: [{ text: '深圳', value: '深圳' }, { text: '上海', value: '上海' }, { text: '北京', value: '北京' }],
          onFilter: (value, record) => record.dept === value,
        },
      ],
    };
  },
  computed: {
    controlledCols() {
      return [
        { title: '名称', dataIndex: 'name', width: 200 },
        {
          title: '状态(受控)', dataIndex: 'status', width: 130,
          filters: [{ text: '正常', value: 'active' }, { text: '冻结', value: 'frozen' }, { text: '停用', value: 'inactive' }],
          onFilter: (value, record) => record.status === value,
          filteredValue: this.controlledFilterValue,
        },
        { title: '部门', dataIndex: 'dept', width: 100 },
      ];
    },
  },
  methods: {
    handleChange(pag, filters, sorter, extra) {
      console.log('Demo05 change:', { pag, filters, sorter, extra });
      if (filters && filters.status) {
        this.controlledFilterValue = filters.status;
      }
    },
  },
};
<\/script>
`,Vu=`<template>
  <div>
    <div class="demo-toolbar">
      <button @click="pagination = false" v-if="pagination !== false">关闭分页</button>
      <button @click="enablePagination" v-if="pagination === false">开启分页</button>
      <button @click="setMode('client')">client 模式</button>
      <button @click="setMode('server')">server 模式</button>
      <button @click="pagination.showSizeChanger = !pagination.showSizeChanger">showSizeChanger</button>
      <button @click="pagination.showQuickJumper = !pagination.showQuickJumper">showQuickJumper</button>
      <button @click="toggleShowTotal">showTotal</button>
      <button @click="pagination.pageSizeOptions = ['3','6','9']">自定义条数选项</button>
      <button @click="pagination.hideOnSinglePage = !pagination.hideOnSinglePage">hideOnSinglePage</button>
    </div>
    <boost-table
      :columns="columns"
      :data-source="displayData"
      row-key="id"
      :pagination="pagination"
      @change="handleChange"
    />
    <p class="demo-info">@change 事件: {{ eventLog }}</p>
  </div>
</template>

<script>
import { BoostTable } from 'boost-table';

export default {
  name: 'Demo06Pagination',
  components: { BoostTable },
  data() {
    const banks = ['招商银行', '工商银行', '建设银行', '中国银行', '农业银行', '交通银行', '浦发银行', '兴业银行', '民生银行', '中信银行'];
    const cities = ['深圳', '上海', '北京', '广州', '成都', '杭州', '南京', '武汉', '重庆', '西安'];
    const statuses = ['active', 'frozen', 'inactive'];
    const allData = [];
    for (let i = 0; i < 50; i++) {
      const bal = (Math.random() - 0.3) * 10000000;
      allData.push({
        id: i + 1,
        name: \`\${banks[i % banks.length]}\${cities[i % cities.length]}分行\`,
        balance: Math.round(bal * 100) / 100,
        status: statuses[i % 3],
      });
    }
    return {
      allData,
      displayData: allData,
      columns: [
        { title: 'ID', dataIndex: 'id', width: 60 },
        { title: '名称', dataIndex: 'name', width: 200, ellipsis: true },
        { title: '余额', dataIndex: 'balance', width: 160, align: 'right' },
        { title: '状态', dataIndex: 'status', width: 100, align: 'center' },
      ],
      pagination: {
        current: 1,
        pageSize: 5,
        total: 50,
        mode: 'client',
        showSizeChanger: true,
        showQuickJumper: true,
        showTotal: (total) => \`共 \${total} 条\`,
        pageSizeOptions: ['5', '10', '20'],
        hideOnSinglePage: false,
      },
      eventLog: '无',
    };
  },
  methods: {
    enablePagination() {
      this.pagination = { current: 1, pageSize: 5, total: 50, mode: 'client', showSizeChanger: true, showQuickJumper: true, showTotal: (total) => \`共 \${total} 条\`, pageSizeOptions: ['5','10','20'], hideOnSinglePage: false };
      this.displayData = this.allData;
    },
    setMode(mode) {
      this.pagination.mode = mode;
      this.pagination.current = 1;
      if (mode === 'server') {
        this.displayData = this.allData.slice(0, this.pagination.pageSize);
      } else {
        this.displayData = this.allData;
      }
    },
    toggleShowTotal() {
      this.pagination.showTotal = this.pagination.showTotal
        ? false
        : ((total, range) => \`共 \${total} 条，当前 \${range[0]}-\${range[1]}\`);
    },
    handleChange(pag) {
      if (!pag) return;
      this.pagination.current = pag.current;
      this.pagination.pageSize = pag.pageSize;
      const mode = this.pagination.mode || 'client';
      this.eventLog = \`分页变化: current=\${pag.current}, pageSize=\${pag.pageSize}, total=\${pag.total}, mode=\${mode}\`;
      if (mode === 'server') {
        const start = (pag.current - 1) * pag.pageSize;
        this.displayData = this.allData.slice(start, start + pag.pageSize);
      } else {
        this.displayData = this.allData;
      }
    },
  },
};
<\/script>
`,Uu=`<template>
  <div>
    <div class="demo-toolbar">
      <button @click="selectionType = 'checkbox'">checkbox</button>
      <button @click="selectionType = 'radio'">radio</button>
      <button @click="hideSelectAll = !hideSelectAll">hideDefaultSelections</button>
    </div>
    <boost-table
      ref="tableRef"
      :columns="columns"
      :data-source="data"
      row-key="id"
      :row-selection="rowSelectionConfig"
    />
    <p class="demo-info">选中 keys: {{ selectedKeys.length ? selectedKeys.join(', ') : '无' }}</p>
  </div>
</template>

<script>
import { BoostTable } from 'boost-table';

export default {
  name: 'Demo07Selection',
  components: { BoostTable },
  data() {
    return {
      selectionType: 'checkbox',
      hideSelectAll: false,
      selectedKeys: [],
      columns: [
        { title: '名称', dataIndex: 'name', width: 200 },
        { title: '余额', dataIndex: 'balance', width: 150, align: 'right' },
        { title: '银行', dataIndex: 'bank', width: 120 },
      ],
      data: [
        { id: 1, name: '招商银行深圳分行', balance: 1256800.50, bank: '招商银行', status: 'active' },
        { id: 2, name: '工商银行上海分行', balance: -23500.00, bank: '工商银行', status: 'frozen' },
        { id: 3, name: '建设银行北京分行', balance: 8900000.00, bank: '建设银行', status: 'active' },
        { id: 4, name: '中国银行广州分行', balance: 450000.75, bank: '中国银行', status: 'inactive' },
      ],
    };
  },
  computed: {
    rowSelectionConfig() {
      return {
        type: this.selectionType,
        selectedRowKeys: this.selectedKeys,
        columnWidth: 50,
        fixed: false,
        hideDefaultSelections: this.hideSelectAll,
        getCheckboxProps: (record) => ({ disabled: record.status === 'frozen' }),
        onChange: (keys, rows) => {
          this.selectedKeys = keys;
          console.log('selectedRows:', rows.map(r => r.name));
        },
      };
    },
  },
};
<\/script>
`,Wu=`<template>
  <div>
    <div class="demo-toolbar">
      <button @click="expandAll">展开全部</button>
      <button @click="collapseAll">收起全部</button>
      <button @click="expandRowByClick = !expandRowByClick">expandRowByClick: {{ expandRowByClick }}</button>
    </div>
    <boost-table
      :columns="columns"
      :data-source="data"
      row-key="id"
      :children-column-name="childrenColumnName"
      :indent-size="indentSize"
      :default-expanded-row-keys="defaultExpandedKeys"
      :expanded-row-keys="expandedRowKeys"
      :expand-row-by-click="expandRowByClick"
      :expand-icon-column-index="expandIconColIndex"
      :expand-icon="renderExpandIcon"
      @expand="onExpand"
      @expanded-rows-change="onExpandedRowsChange"
      @update:expandedRowKeys="onUpdateExpandedKeys"
    />
    <p class="demo-info">展开的 keys: {{ expandedRowKeys.join(', ') }}</p>
    <p class="demo-info" v-if="expandLog">@expand: {{ expandLog }}</p>
  </div>
</template>

<script>
import { BoostTable } from 'boost-table';
import { renderExpandIcon } from './renders.jsx';

export default {
  name: 'Demo08Tree',
  components: { BoostTable },
  data() {
    return {
      renderExpandIcon,
      childrenColumnName: 'children',
      indentSize: 24,
      defaultExpandedKeys: [1],
      expandedRowKeys: [1],
      expandRowByClick: false,
      expandIconColIndex: 0,
      expandLog: '',
      columns: [
        { title: '名称', dataIndex: 'name', width: 250 },
        { title: '余额', dataIndex: 'balance', width: 200, align: 'right' },
      ],
      data: [
        {
          id: 1, name: '华南区域', balance: 5800000,
          children: [
            { id: 11, name: '招商银行深圳分行', balance: 1256800.50 },
            { id: 12, name: '中国银行广州分行', balance: 450000.75 },
            {
              id: 13, name: '深圳子公司', balance: 4083198.75,
              children: [
                { id: 131, name: '子公司-账户A', balance: 2000000 },
                { id: 132, name: '子公司-账户B', balance: 2083198.75 },
              ],
            },
          ],
        },
        { id: 2, name: '华东区域', balance: 2360000,
          children: [
            { id: 21, name: '工商银行上海分行', balance: -23500 },
            { id: 22, name: '交通银行杭州分行', balance: 6723400.20 },
          ],
        },
        { id: 3, name: '华北区域', balance: 8900000,
          children: [
            { id: 31, name: '建设银行北京分行', balance: 8900000 },
          ],
        },
      ],
    };
  },
  methods: {
    onExpand(expanded, record) {
      this.expandLog = \`\${expanded ? '展开' : '收起'}: \${record.name}\`;
    },
    onExpandedRowsChange(keys) {
      this.expandedRowKeys = keys;
    },
    onUpdateExpandedKeys(keys) {
      // .sync 自动更新
    },
    expandAll() {
      this.expandedRowKeys = [1, 2, 3, 13];
    },
    collapseAll() {
      this.expandedRowKeys = [];
    },
  },
};
<\/script>
`,Yu=`<template>
  <div>
    <h4>prop 方式</h4>
    <boost-table
      :columns="columns"
      :data-source="data"
      row-key="id"
      :expanded-row-render="expandedRowRender"
    />
    <h4 style="margin-top: 20px">slot 方式</h4>
    <boost-table
      :columns="columns"
      :data-source="data"
      row-key="id"
    >
      <template #expandedRowRender="{ record }">
        <ExpandedRowPanel :record="record" />
      </template>
    </boost-table>
  </div>
</template>

<script>
import { BoostTable } from 'boost-table';
import ExpandedRowPanel from './ExpandedRowPanel.vue';
import { renderExpandedRow } from './renders.jsx';

export default {
  name: 'Demo09ExpandedRow',
  components: { BoostTable, ExpandedRowPanel },
  data() {
    return {
      // prop 方式直接引用 JSX 渲染函数
      expandedRowRender: renderExpandedRow,
      columns: [
        { title: '名称', dataIndex: 'name', width: 200 },
        { title: '余额', dataIndex: 'balance', width: 150, align: 'right' },
        { title: '银行', dataIndex: 'bank', width: 120 },
      ],
      data: [
        { id: 1, name: '招商银行深圳分行', account: '6225****8888', balance: 1256800.50, bank: '招商银行', createTime: '2025-01-15' },
        { id: 2, name: '工商银行上海分行', account: '6222****6666', balance: -23500.00, bank: '工商银行', createTime: '2025-03-20' },
        { id: 3, name: '建设银行北京分行', account: '6227****9999', balance: 8900000.00, bank: '建设银行', createTime: '2024-11-08' },
        { id: 4, name: '中国银行广州分行', account: '6217****5555', balance: 450000.75, bank: '中国银行', createTime: '2025-06-01' },
      ],
    };
  },
};
<\/script>
`,Gu=`<template>
  <div>
    <h4>bodyCell + headerCell slot</h4>
    <boost-table
      :columns="columns"
      :data-source="data"
      row-key="id"
      bordered
    >
      <template #headerCell="{ title, column }">
        <span v-if="column.dataIndex === 'balance'" style="color: #f5222d;">
          🔥 {{ title }}
        </span>
        <span v-else>{{ title }}</span>
      </template>
      <template #bodyCell="{ text, record, column }">
        <span v-if="column.dataIndex === 'name'" style="color: #165DFF; cursor: pointer;">
          {{ text }}
        </span>
        <span v-else-if="column.dataIndex === 'balance'" style="font-weight: 600;">
          ¥{{ text.toLocaleString() }}
        </span>
      </template>
    </boost-table>

    <h4 style="margin-top: 20px">emptyText slot（数据为空时）</h4>
    <boost-table
      :columns="columns"
      :data-source="[]"
      row-key="id"
    >
      <template #emptyText>
        <div style="padding: 40px; text-align: center; color: #8c8c8c;">
          <div style="font-size: 48px; margin-bottom: 8px;">📭</div>
          <div>自定义空状态，暂无记录</div>
        </div>
      </template>
    </boost-table>
  </div>
</template>

<script>
import { BoostTable } from 'boost-table';

export default {
  name: 'Demo10Slots',
  components: { BoostTable },
  data() {
    return {
      columns: [
        { title: '名称', dataIndex: 'name', width: 200 },
        { title: '金额', dataIndex: 'balance', width: 160, align: 'right' },
        { title: '部门', dataIndex: 'dept', width: 100, align: 'center' },
      ],
      data: [
        { id: 1, name: '招商银行深圳分行', balance: 1256800.50, dept: '深圳' },
        { id: 2, name: '工商银行上海分行', balance: -23500.00, dept: '上海' },
        { id: 3, name: '建设银行北京分行', balance: 8900000.00, dept: '北京' },
        { id: 4, name: '中国银行广州分行', balance: 450000.75, dept: '广州' },
      ],
    };
  },
};
<\/script>
`,qu=`<template>
  <div>
    <div class="demo-toolbar">
      <button @click="showSummary = !showSummary">showSummary: {{ showSummary }}</button>
      <button @click="virtual = !virtual; reinitVirtual()">virtual: {{ virtual }}</button>
    </div>
    <h4>普通模式（总计行）</h4>
    <boost-table
      :columns="columns"
      :data-source="data"
      row-key="id"
      :show-summary="showSummary"
      :summary="showSummary ? renderSummaryRow : null"
      :scroll="{ x: 800 }"
      bordered
    />
    <h4 style="margin-top: 20px">虚拟滚动模式（{{ virtualData.length }} 条数据，当前：{{ virtual ? '虚拟' : '普通' }}）</h4>
    <boost-table
      v-if="showVirtual"
      ref="virtualTable"
      :columns="virtualCols"
      :data-source="virtualData"
      row-key="id"
      :virtual="virtual"
      :row-height="40"
      :scroll="{ y: 300, x: 800 }"
      :immutable-data="true"
      :show-summary="true"
      :summary="renderSummaryRowVirtual"
    />
  </div>
</template>

<script>
import { BoostTable } from 'boost-table';
import { renderSummaryRow, renderSummaryRowVirtual } from './renders.jsx';

export default {
  name: 'Demo11SummaryVirtual',
  components: { BoostTable },
  data() {
    const banks = ['招商银行', '工商银行', '建设银行', '中国银行', '农业银行'];
    const cities = ['深圳', '上海', '北京', '广州', '成都'];
    const statuses = ['active', 'frozen', 'inactive'];
    const virtualData = [];
    for (let i = 0; i < 1000; i++) {
      const bal = (Math.random() - 0.3) * 10000000;
      virtualData.push({
        id: i + 1,
        name: \`\${banks[i % banks.length]}\${cities[i % cities.length]}分行\`,
        balance: Math.round(bal * 100) / 100,
        bank: banks[i % banks.length],
        status: statuses[i % 3],
        dept: cities[i % cities.length],
      });
    }
    return {
      showSummary: true,
      virtual: false,
      showVirtual: true,
      virtualData: Object.freeze(virtualData),
      renderSummaryRow,
      renderSummaryRowVirtual,
      columns: [
        { title: '名称', dataIndex: 'name', width: 200 },
        { title: '余额', dataIndex: 'balance', width: 160, align: 'right' },
        { title: '银行', dataIndex: 'bank', width: 120 },
        { title: '状态', dataIndex: 'status', width: 100, align: 'center' },
      ],
      data: [
        { id: 1, name: '招商银行深圳分行', balance: 1256800.50, bank: '招商银行', status: 'active' },
        { id: 2, name: '工商银行上海分行', balance: -23500.00, bank: '工商银行', status: 'frozen' },
        { id: 3, name: '建设银行北京分行', balance: 8900000.00, bank: '建设银行', status: 'active' },
        { id: 4, name: '中国银行广州分行', balance: 450000.75, bank: '中国银行', status: 'inactive' },
      ],
      virtualCols: [
        { title: 'ID', dataIndex: 'id', width: 80 },
        { title: '名称', dataIndex: 'name', width: 200 },
        { title: '余额', dataIndex: 'balance', width: 160, align: 'right' },
        { title: '状态', dataIndex: 'status', width: 100, align: 'center' },
        { title: '部门', dataIndex: 'dept', width: 100, align: 'center' },
      ],
    };
  },
  methods: {
    reinitVirtual() {
      this.showVirtual = false;
      this.$nextTick(() => { this.showVirtual = true; });
    },
  },
};
<\/script>
`,Zu=`<template>
  <div>
    <div class="demo-toolbar">
      <button @click="callScrollTo">scrollTo(key=3)</button>
      <button @click="callScrollToTop">scrollTo(top=0)</button>
      <button @click="callGetScroll">getScroll()</button>
      <button @click="callGetSelectedRows">getSelectedRows()</button>
      <button @click="callSetSelectedRowKeys">setSelectedRowKeys([1,3])</button>
      <button @click="callClearSelected">clearSelected()</button>
      <button @click="callSetExpandedRowKeys">setExpandedRowKeys([1])</button>
      <button @click="callToggleRowExpanded">toggleRowExpanded(2)</button>
      <button @click="callExpandAll">expandAll()</button>
      <button @click="callCollapseAll">collapseAll()</button>
      <button @click="callGetPageData">getPageData()</button>
      <button @click="callGetFilteredData">getFilteredData()</button>
    </div>
    <boost-table
      ref="tableRef"
      :columns="columns"
      :data-source="displayData"
      row-key="id"
      :row-selection="rowSelectionConfig"
      :scroll="{ y: 200 }"
      :pagination="pagination"
      :expanded-row-render="expandRender"
      @change="handleChange"
    />
    <div class="demo-info" style="white-space: pre-wrap;">{{ methodLog }}</div>
  </div>
</template>

<script>
import { BoostTable } from 'boost-table';

export default {
  name: 'Demo12Methods',
  components: { BoostTable },
  data() {
    const allData = [
      { id: 1, name: '招商银行深圳分行', balance: 1256800.50, bank: '招商银行' },
      { id: 2, name: '工商银行上海分行', balance: -23500.00, bank: '工商银行' },
      { id: 3, name: '建设银行北京分行', balance: 8900000.00, bank: '建设银行' },
      { id: 4, name: '中国银行广州分行', balance: 450000.75, bank: '中国银行' },
      { id: 5, name: '农业银行成都分行', balance: 0.00, bank: '农业银行' },
      { id: 6, name: '交通银行杭州分行', balance: 6723400.20, bank: '交通银行' },
      { id: 7, name: '浦发银行南京分行', balance: 156000.00, bank: '浦发银行' },
      { id: 8, name: '兴业银行武汉分行', balance: -8900.00, bank: '兴业银行' },
    ];
    return {
      methodLog: '点击按钮调用方法...',
      allData,
      displayData: allData,
      selectedKeys: [],
      columns: [
        { title: '名称', dataIndex: 'name', width: 200 },
        { title: '余额', dataIndex: 'balance', width: 150, align: 'right', sorter: true },
        { title: '银行', dataIndex: 'bank', width: 120,
          filters: [{ text: '招商', value: '招商银行' }, { text: '工商', value: '工商银行' }],
          onFilter: (value, record) => record.bank === value,
        },
      ],
      pagination: { current: 1, pageSize: 4, total: 8 },
    };
  },
  computed: {
    rowSelectionConfig() {
      return {
        type: 'checkbox',
        selectedRowKeys: this.selectedKeys,
        onChange: (keys) => { this.selectedKeys = keys; },
        getCheckboxProps: () => ({}),
      };
    },
  },
  methods: {
    expandRender(record) {
      return '展开详情: ' + record.name + ' | 账号: ****' + record.id + ' | 余额: ¥' + record.balance.toLocaleString();
    },
    handleChange(pag) {
      if (pag) {
        this.pagination.current = pag.current;
        this.pagination.pageSize = pag.pageSize;
        this.pagination.total = pag.total;
      }
      this.displayData = this.allData;
    },
    callScrollTo() {
      const table = this.$refs.tableRef;
      if (table) {
        table.scrollTo({ key: 3, behavior: 'smooth' });
        this.methodLog = "scrollTo({ key: 3, behavior: 'smooth' }) — 已调用";
      } else { this.methodLog = 'ref(tableRef) 未取到，请检查组件引用'; }
    },
    callScrollToTop() {
      const table = this.$refs.tableRef;
      if (table) {
        table.scrollTo({ top: 0, behavior: 'smooth' });
        this.methodLog = 'scrollTo({ top: 0 }) — 已调用';
      } else { this.methodLog = 'ref 未取到'; }
    },
    callGetScroll() {
      const table = this.$refs.tableRef;
      if (table) {
        const pos = table.getScroll();
        this.methodLog = 'getScroll() = { top: ' + pos.top + ', left: ' + pos.left + ' }';
      } else { this.methodLog = 'ref 未取到'; }
    },
    callGetSelectedRows() {
      const table = this.$refs.tableRef;
      if (table) {
        const rows = table.getSelectedRows();
        this.methodLog = 'getSelectedRows() = [' + rows.map(r => r.name).join(', ') + '] (共 ' + rows.length + ' 行)';
      } else { this.methodLog = 'ref 未取到'; }
    },
    callSetSelectedRowKeys() {
      const table = this.$refs.tableRef;
      if (table) {
        table.setSelectedRowKeys([1, 3]);
        this.methodLog = 'setSelectedRowKeys([1, 3]) — 已调用';
      } else { this.methodLog = 'ref 未取到'; }
    },
    callClearSelected() {
      const table = this.$refs.tableRef;
      if (table) {
        table.clearSelected();
        this.methodLog = 'clearSelected() — 已调用';
      } else { this.methodLog = 'ref 未取到'; }
    },
    callSetExpandedRowKeys() {
      const table = this.$refs.tableRef;
      if (table) {
        table.setExpandedRowKeys([1]);
        this.methodLog = 'setExpandedRowKeys([1]) — 已调用';
      } else { this.methodLog = 'ref 未取到'; }
    },
    callToggleRowExpanded() {
      const table = this.$refs.tableRef;
      if (table) {
        table.toggleRowExpanded(2);
        this.methodLog = 'toggleRowExpanded(2) — 已调用';
      } else { this.methodLog = 'ref 未取到'; }
    },
    callExpandAll() {
      const table = this.$refs.tableRef;
      if (table) {
        table.expandAll();
        this.methodLog = 'expandAll() — 已调用';
      } else { this.methodLog = 'ref 未取到'; }
    },
    callCollapseAll() {
      const table = this.$refs.tableRef;
      if (table) {
        table.collapseAll();
        this.methodLog = 'collapseAll() — 已调用';
      } else { this.methodLog = 'ref 未取到'; }
    },
    callGetPageData() {
      const table = this.$refs.tableRef;
      if (table) {
        const data = table.getPageData();
        this.methodLog = 'getPageData() = [' + data.map(r => r.name).join(', ') + '] (共 ' + data.length + ' 行)';
      } else { this.methodLog = 'ref 未取到'; }
    },
    callGetFilteredData() {
      const table = this.$refs.tableRef;
      if (table) {
        const data = table.getFilteredData();
        this.methodLog = 'getFilteredData() = [' + data.map(r => r.name).join(', ') + '] (共 ' + data.length + ' 行)';
      } else { this.methodLog = 'ref 未取到'; }
    },
  },
};
<\/script>
`,Ju=`<template>
  <div class="demo-13">
    <!-- 模拟外部容器：宽度 100% / 固定高度，内部表格撑满 -->
    <div class="demo-13__viewport">
      <div class="demo-13__table" ref="tableRef">
        <boost-table
          ref="boostTableRef"
          :columns="columns"
          :data-source="tableData"
          :row-key="(record) => record.id"
          :row-selection="rowSelection"
          :scroll="scrollConfig"
          :pagination="paginationConfig"
          :immutable-data="true"
          size="small"
          @change="handleChange"
        >
          <template #bodyCell="{ text, record, column }">
            <!-- 编号列：链接样式，点击提示 -->
            <template v-if="column.dataIndex === 'id'">
              <a class="d13-link" @click="handleLinkClick(record)">{{ text }}</a>
            </template>
            <!-- 状态列：彩色标签 -->
            <template v-else-if="column.dataIndex === 'status'">
              <span :class="['d13-status', \`d13-status--\${record.statusValue}\`]">{{ text }}</span>
            </template>
            <!-- 金额列：格式化 -->
            <template v-else-if="column.dataIndex === 'amount'">
              <span class="d13-amount">{{ formatAmount(text) }}</span>
            </template>
            <!-- 操作列：4 个操作项 -->
            <template v-else-if="column.dataIndex === 'action'">
              <span class="d13-actions">
                <a class="d13-action" @click="handleAction('view', record)">查看</a>
                <a class="d13-action" @click="handleAction('edit', record)">编辑</a>
                <a class="d13-action" @click="handleAction('copy', record)">复制</a>
                <a class="d13-action d13-action--danger" @click="handleAction('delete', record)">删除</a>
              </span>
            </template>
            <template v-else>{{ text }}</template>
          </template>
        </boost-table>
      </div>
    </div>

    <!-- 选中信息 + toast 提示 -->
    <div class="demo-13__footer">
      <span class="d13-selection">已选 {{ selectedKeys.length }} 条</span>
      <a v-if="selectedKeys.length" class="d13-clear" @click="clearSelection">清空选择</a>
    </div>

    <transition name="d13-toast">
      <div v-if="toast.visible" class="d13-toast">{{ toast.message }}</div>
    </transition>
  </div>
</template>

<script>
import { BoostTable } from 'boost-table';

// ==================== 数据生成常量 ====================
const TRADE_TYPES = ['收入', '支出', '转账', '结息'];
const DIRECTIONS = ['借', '贷'];
const CURRENCIES = ['CNY', 'USD', 'EUR', 'HKD'];
const STATUSES = ['待处理', '处理中', '已完成', '已拒绝'];
const STATUS_VALUES = ['pending', 'processing', 'completed', 'rejected'];
const CHANNELS = ['网银', '柜台', '手机银行', 'API'];
const OPERATORS = ['张三', '李四', '王五', '赵六', '钱七', '孙八', '周九', '吴十'];
const BANKS = ['工商银行', '建设银行', '农业银行', '中国银行', '交通银行', '招商银行', '浦发银行', '民生银行'];

function padZero(n) {
  return String(n).padStart(2, '0');
}

function formatDate(baseDate, offsetDays) {
  const d = new Date(baseDate);
  d.setDate(d.getDate() + offsetDays);
  return \`\${d.getFullYear()}-\${padZero(d.getMonth() + 1)}-\${padZero(d.getDate())}\`;
}

function formatDateTime(baseDate, offsetDays, hours, minutes, seconds) {
  return \`\${formatDate(baseDate, offsetDays)} \${padZero(hours)}:\${padZero(minutes)}:\${padZero(seconds)}\`;
}

// 生成 10000 条冻结数据，优化 Vue 2 响应式性能
function generateData(count) {
  const baseDate = new Date('2026-01-01');
  const rows = Array.from({ length: count }, (_, i) => {
    const statusIdx = i % 4;
    return Object.freeze({
      id: \`TR\${String(i + 1).padStart(8, '0')}\`,
      accountName: \`账户 \${String((i % 500) + 1).padStart(4, '0')}\`,
      tradeType: TRADE_TYPES[i % 4],
      direction: DIRECTIONS[i % 2],
      amount: Math.round(Math.random() * 10000000) / 100,
      currency: CURRENCIES[i % 4],
      status: STATUSES[statusIdx],
      statusValue: STATUS_VALUES[statusIdx],
      counterparty: \`对方账户 \${String((i % 300) + 1).padStart(4, '0')}\`,
      counterpartyBank: BANKS[i % 8],
      tradeDate: formatDate(baseDate, i % 365),
      settleDate: formatDate(baseDate, (i % 365) + (i % 7)),
      summary: \`交易摘要 \${i + 1}\`,
      operator: OPERATORS[i % 8],
      reviewer: OPERATORS[(i + 3) % 8],
      channel: CHANNELS[i % 4],
      remark: i % 3 === 0 ? \`备注信息 \${i}\` : '',
      voucherNo: \`V\${String(i + 1).padStart(10, '0')}\`,
      serialNo: \`S\${String(i + 1).padStart(12, '0')}\`,
      createTime: formatDateTime(baseDate, i % 365, i % 24, (i * 7) % 60, (i * 13) % 60),
    });
  });
  return Object.freeze(rows);
}

export default {
  name: 'Demo13Complex',
  components: { BoostTable },
  data() {
    return {
      tableData: generateData(10000),
      selectedKeys: [],
      // 动态计算的纵向滚动高度（撑满容器）
      scrollY: 360,
      // 前端分页：单页条数 20/50/100/500，默认 20
      paginationConfig: {
        mode: 'client',
        current: 1,
        pageSize: 20,
        showSizeChanger: true,
        pageSizeOptions: ['20', '50', '100', '500'],
        showQuickJumper: true,
        showTotal: (total) => \`共 \${total} 条\`,
        hideOnSinglePage: false,
      },
      toast: {
        visible: false,
        message: '',
        timer: null,
      },
      _resizeObserver: null,
    };
  },
  computed: {
    // 20 列定义：含固定列、筛选、排序、对齐
    columns() {
      return [
        { title: '编号', dataIndex: 'id', fixed: 'left', width: 130 },
        { title: '账户名称', dataIndex: 'accountName', width: 160 },
        {
          title: '交易类型', dataIndex: 'tradeType', width: 130,
          filters: [
            { text: '收入', value: '收入' },
            { text: '支出', value: '支出' },
            { text: '转账', value: '转账' },
            { text: '结息', value: '结息' },
          ],
          onFilter: (value, record) => record.tradeType === value,
        },
        {
          title: '交易方向', dataIndex: 'direction', width: 110, align: 'center',
          filters: [
            { text: '借', value: '借' },
            { text: '贷', value: '贷' },
          ],
          onFilter: (value, record) => record.direction === value,
        },
        {
          title: '金额', dataIndex: 'amount', width: 150, align: 'right',
          sorter: (a, b) => a.amount - b.amount,
        },
        {
          title: '币种', dataIndex: 'currency', width: 80, align: 'center',
          filters: [
            { text: 'CNY', value: 'CNY' },
            { text: 'USD', value: 'USD' },
            { text: 'EUR', value: 'EUR' },
            { text: 'HKD', value: 'HKD' },
          ],
          onFilter: (value, record) => record.currency === value,
        },
        {
          title: '状态', dataIndex: 'status', width: 100, align: 'center',
          filters: [
            { text: '待处理', value: 'pending' },
            { text: '处理中', value: 'processing' },
            { text: '已完成', value: 'completed' },
            { text: '已拒绝', value: 'rejected' },
          ],
          onFilter: (value, record) => record.statusValue === value,
        },
        { title: '对方账户', dataIndex: 'counterparty', width: 160 },
        { title: '对方开户行', dataIndex: 'counterpartyBank', width: 140 },
        {
          title: '交易日期', dataIndex: 'tradeDate', width: 120,
          sorter: (a, b) => a.tradeDate.localeCompare(b.tradeDate),
        },
        { title: '结算日期', dataIndex: 'settleDate', width: 120 },
        { title: '摘要', dataIndex: 'summary', width: 200 },
        { title: '经办人', dataIndex: 'operator', width: 90 },
        { title: '复核人', dataIndex: 'reviewer', width: 90 },
        {
          title: '渠道', dataIndex: 'channel', width: 100, align: 'center',
          filters: [
            { text: '网银', value: '网银' },
            { text: '柜台', value: '柜台' },
            { text: '手机银行', value: '手机银行' },
            { text: 'API', value: 'API' },
          ],
          onFilter: (value, record) => record.channel === value,
        },
        { title: '备注', dataIndex: 'remark', width: 180 },
        { title: '凭证号', dataIndex: 'voucherNo', width: 150 },
        { title: '交易流水号', dataIndex: 'serialNo', width: 180 },
        {
          title: '创建时间', dataIndex: 'createTime', width: 180,
          sorter: (a, b) => a.createTime.localeCompare(b.createTime),
        },
        { title: '操作', dataIndex: 'action', fixed: 'right', align: 'center', width: 130 },
      ];
    },
    rowSelection() {
      return {
        type: 'checkbox',
        selectedRowKeys: this.selectedKeys,
        onChange: (keys) => {
          this.selectedKeys = keys;
        },
      };
    },
    // 滚动配置：横向固定宽度，纵向动态撑满容器
    scrollConfig() {
      const columnsWidth = this.columns.reduce((sum, col) => sum + (Number(col.width) || 0), 0);
      return { x: columnsWidth + 48, y: this.scrollY };
    },
  },
  mounted() {
    this.updateScrollY();
    if (typeof ResizeObserver !== 'undefined' && this.$refs.tableRef) {
      this._resizeObserver = new ResizeObserver(() => this.updateScrollY());
      this._resizeObserver.observe(this.$refs.tableRef);
    }
    window.addEventListener('resize', this.updateScrollY);
  },
  beforeDestroy() {
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }
    window.removeEventListener('resize', this.updateScrollY);
    if (this.toast.timer) {
      clearTimeout(this.toast.timer);
    }
  },
  methods: {
    // 根据容器高度动态计算 scroll.y，实现撑满效果
    updateScrollY() {
      this.$nextTick(() => {
        const el = this.$refs.tableRef;
        if (!el) return;
        const height = el.clientHeight;
        // 减去表头(32) + 分页器(38) + 横向滚动条(4) + 缓冲(4)
        this.scrollY = Math.max(100, height - 32 - 38 - 4 - 4);
      });
    },
    formatAmount(value) {
      return \`¥\${Number(value).toLocaleString('zh-CN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}\`;
    },
    handleChange(pagination) {
      this.paginationConfig.current = pagination.current;
      this.paginationConfig.pageSize = pagination.pageSize;
    },
    handleLinkClick(record) {
      this.showToast(\`查看编号 \${record.id} 的详情\`);
    },
    handleAction(type, record) {
      const messages = {
        view: \`查看：\${record.id} - \${record.accountName}\`,
        edit: \`编辑：\${record.id} - \${record.accountName}\`,
        copy: \`复制：\${record.id} - \${record.accountName}\`,
        delete: \`删除：\${record.id} - \${record.accountName}\`,
      };
      this.showToast(messages[type]);
    },
    showToast(message) {
      if (this.toast.timer) {
        clearTimeout(this.toast.timer);
      }
      this.toast.message = message;
      this.toast.visible = true;
      this.toast.timer = setTimeout(() => {
        this.toast.visible = false;
      }, 2500);
    },
    clearSelection() {
      const ref = this.$refs.boostTableRef;
      if (ref) ref.clearSelected();
      this.selectedKeys = [];
    },
  },
};
<\/script>

<style scoped>
.demo-13 {
  position: relative;
  width: 100%;
}

/* 模拟外部容器：宽度 100% + 固定高度，内部表格撑满 */
.demo-13__viewport {
  width: 100%;
  height: 520px;
  border: 1px dashed #d9d9d9;
  border-radius: 4px;
  padding: 4px;
  box-sizing: border-box;
}

.demo-13__table {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.demo-13__footer {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
  font-size: 13px;
  color: #666;
}

.d13-selection {
  font-weight: 500;
}

.d13-clear {
  color: #f5222d;
  cursor: pointer;
}

.d13-link {
  color: #165dff;
  cursor: pointer;
  text-decoration: none;
}

.d13-link:hover {
  text-decoration: underline;
}

.d13-amount {
  font-variant-numeric: tabular-nums;
  color: #242933;
}

.d13-status {
  display: inline-block;
  padding: 0 8px;
  border-radius: 2px;
  font-size: 12px;
  line-height: 20px;
}

.d13-status--pending {
  background: #fff7e6;
  color: #fa8c16;
}

.d13-status--processing {
  background: #e6f7ff;
  color: #165dff;
}

.d13-status--completed {
  background: #f6ffed;
  color: #52c41a;
}

.d13-status--rejected {
  background: #fff1f0;
  color: #f5222d;
}

/* 操作列：双行 2×2 布局，参照设计稿「操作双行」链接样式 */
.d13-actions {
  display: grid;
  grid-template-columns: repeat(2, auto);
  gap: 0 8px;
  justify-content: center;
  align-content: center;
}

.d13-action {
  padding: 0 4px;
  border-radius: 2px;
  cursor: pointer;
  font-size: 14px;
  line-height: 22px;
  color: #165dff;
  white-space: nowrap;
}

.d13-action:hover {
  color: #165dff;
  text-decoration: underline;
  background: #e8efff;
}

.d13-action--danger {
  color: #ff4542;
}

.d13-action--danger:hover {
  color: #ff4542;
  background: #fff1f0;
}

.d13-toast {
  position: absolute;
  top: 12px;
  left: 50%;
  transform: translateX(-50%);
  padding: 8px 20px;
  border-radius: 6px;
  font-size: 14px;
  color: #fff;
  background: #165dff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 9999;
  white-space: nowrap;
}

.d13-toast-enter-active,
.d13-toast-leave-active {
  transition: opacity 0.25s, transform 0.25s;
}

.d13-toast-enter,
.d13-toast-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(-8px);
}
</style>
`,Xu=`<template>
  <div>
    <div class="legacy-note">
      下方 columns 保留 antd-vue 1.x 的
      <code>slots.title</code> + <code>scopedSlots.customRender</code> 结构，无需逐列改写。
    </div>
    <boost-table
      :columns="columns"
      :data-source="data"
      row-key="id"
      bordered
    >
      <!-- 表头与单元格故意共用与旧业务一致的插槽名 -->
      <template #recAccountName="scope">
        <span v-if="scope.title !== undefined" class="legacy-column-title">
          <b>*</b>{{ scope.title }}
        </span>
        <a v-else class="legacy-account-link" href="#" @click.prevent>
          {{ scope.text }}
        </a>
      </template>

      <template #recCurrency="scope">
        <span v-if="scope.title !== undefined" class="legacy-column-title">
          <b>*</b>{{ scope.title }}
        </span>
        <span v-else class="currency-tag">{{ currencyName[scope.text] }}</span>
      </template>
    </boost-table>
  </div>
</template>

<script>
import { BoostTable } from 'boost-table';

export default {
  name: 'Demo14LegacyColumnSlots',
  components: { BoostTable },
  data() {
    return {
      columns: [
        {
          dataIndex: 'recAccountName',
          title: '收款户名',
          titleText: '收款户名',
          requiredRelate: true,
          slots: { title: 'recAccountName' },
          scopedSlots: { customRender: 'recAccountName' },
          width: 220,
        },
        {
          dataIndex: 'recCurrency',
          title: '收款币种',
          titleText: '收款币种',
          requiredRelate: true,
          slots: { title: 'recCurrency' },
          scopedSlots: { customRender: 'recCurrency' },
          width: 150,
        },
        { dataIndex: 'bankName', title: '收款银行', width: 220 },
        { dataIndex: 'amount', title: '金额', width: 160, align: 'right' },
      ],
      data: [
        { id: 1, recAccountName: '集团总公司人民币户', recCurrency: 'CNY', bankName: '兴业银行', amount: '1,280,000.00' },
        { id: 2, recAccountName: '海外业务美元户', recCurrency: 'USD', bankName: '中国银行', amount: '86,500.00' },
        { id: 3, recAccountName: '供应链结算户', recCurrency: 'CNY', bankName: '招商银行', amount: '356,800.00' },
      ],
      currencyName: {
        CNY: '人民币',
        USD: '美元',
      },
    };
  },
};
<\/script>

<style scoped>
.legacy-note {
  margin-bottom: 12px;
  padding: 10px 12px;
  color: #595959;
  background: #fafafa;
  border: 1px solid #f0f0f0;
  border-radius: 4px;
}

.legacy-column-title b {
  margin-right: 4px;
  color: #f5222d;
}

.legacy-account-link {
  color: #1890ff;
}

.currency-tag {
  display: inline-block;
  padding: 1px 8px;
  color: #096dd9;
  background: #e6f7ff;
  border: 1px solid #91d5ff;
  border-radius: 10px;
}
</style>
`,Qu=`/**
 * Demo 03 — 自定义渲染
 * JSX 渲染函数集合
 *
 * 用于 BoostTable 的 column.render / customRender。
 * Vue 2 JSX 通过 @vitejs/plugin-vue2-jsx 转译。
 */

import StatusTag from './StatusTag.vue';

/**
 * 名称列：蓝色加粗
 */
export function renderName({ text }) {
  return <span style={{ color: '#165DFF', fontWeight: 600 }}>{text}</span>;
}

/**
 * 状态列：使用 Vue 组件
 */
export function renderStatus({ text }) {
  return <StatusTag type={text} />;
}
`,tp=`<template>
  <span class="money-text" :style="moneyStyle">
    {{ sign }}{{ formatted }}<small class="unit">元</small>
  </span>
</template>

<script>
export default {
  name: 'MoneyText',
  props: {
    value: { type: [Number, String], default: 0 },
    colored: { type: Boolean, default: true },
  },
  computed: {
    numeric() {
      const n = Number(this.value);
      return Number.isFinite(n) ? n : 0;
    },
    sign() {
      return this.numeric >= 0 ? '+' : '';
    },
    formatted() {
      return Math.abs(this.numeric).toLocaleString('zh-CN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
    },
    moneyStyle() {
      if (!this.colored) return {};
      const color = this.numeric >= 0 ? '#52c41a' : '#f5222d';
      return { color, fontWeight: 600 };
    },
  },
};
<\/script>

<style scoped>
.money-text .unit {
  font-size: 11px;
  color: #8c8c8c;
  margin-left: 4px;
  font-weight: 400;
}
</style>
`,ep=`<template>
  <span class="status-pill" :style="pillStyle">{{ label }}</span>
</template>

<script>
const STATUS_MAP = {
  active: { label: '正常', color: '#52c41a' },
  frozen: { label: '冻结', color: '#f5222d' },
  inactive: { label: '停用', color: '#faad14' },
};

export default {
  name: 'StatusTag',
  props: {
    type: { type: String, default: '' },
  },
  computed: {
    meta() {
      return STATUS_MAP[this.type] || { label: this.type, color: '#666' };
    },
    label() {
      return this.meta.label;
    },
    pillStyle() {
      return {
        color: this.meta.color,
        border: \`1px solid \${this.meta.color}\`,
        background: \`\${this.meta.color}10\`,
      };
    },
  },
};
<\/script>

<style scoped>
.status-pill {
  display: inline-block;
  padding: 0 8px;
  border-radius: 2px;
  font-size: 12px;
  line-height: 20px;
}
</style>
`,np=`/**
 * Demo 08 — 树形数据
 * JSX 渲染函数：自定义展开图标
 */

/**
 * 自定义 expand 图标（树形数据）
 * expand-icon 签名：({ expanded, record }) => VNode
 */
export function renderExpandIcon({ expanded }) {
  return (
    <span style={{ cursor: 'pointer', fontSize: '14px', marginRight: '6px' }}>
      {expanded ? '📂' : '📁'}
    </span>
  );
}
`,ap=`/**
 * Demo 09 — 展开行
 * JSX 渲染函数：展开行内容
 */

import ExpandedRowPanel from './ExpandedRowPanel.vue';

/**
 * 展开行内容（expanded-row-render）
 * 签名：(record, index) => VNode
 */
export function renderExpandedRow(record) {
  return <ExpandedRowPanel record={record} />;
}
`,sp=`<template>
  <div class="expanded-panel">
    <span><strong>开户行：</strong>{{ record.bank }}</span>
    <span><strong>账号：</strong>{{ record.account }}</span>
    <span><strong>创建时间：</strong>{{ record.createTime }}</span>
    <span><strong>标签：</strong>{{ (record.tags || []).join(', ') || '无' }}</span>
  </div>
</template>

<script>
export default {
  name: 'ExpandedRowPanel',
  props: {
    record: { type: Object, required: true },
  },
};
<\/script>

<style scoped>
.expanded-panel {
  padding: 12px 24px;
  background: #fafafa;
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
}
.expanded-panel strong {
  color: #595959;
  margin-right: 4px;
}
</style>
`,op=`/**
 * Demo 11 — 总计行 & 虚拟滚动
 * JSX 渲染函数：Summary 总计行
 */

/**
 * Summary 总计行（普通模式 - tr，4 列）
 * 签名：(data) => VNode
 */
export function renderSummaryRow(data) {
  const total = data.reduce((sum, r) => sum + (r.balance || 0), 0);
  return (
    <tr>
      <td>总计</td>
      <td style={{ textAlign: 'right', fontWeight: 600 }}>
        ¥{total.toLocaleString('zh-CN')}
      </td>
      <td>{data.length} 条</td>
      <td></td>
    </tr>
  );
}

/**
 * Summary 总计行（虚拟滚动模式 - tr，5 列）
 */
export function renderSummaryRowVirtual(data) {
  const total = data.reduce((sum, r) => sum + (r.balance || 0), 0);
  return (
    <tr>
      <td>总计</td>
      <td></td>
      <td style={{ textAlign: 'right', fontWeight: 600 }}>
        ¥{total.toLocaleString('zh-CN')}
      </td>
      <td></td>
      <td>{data.length} 条</td>
    </tr>
  );
}
`;const ip={name:"DemoPage",components:{DemoBox:Ul,Demo01:as,Demo02:ss,Demo03:os,Demo04:is,Demo05:rs,Demo06:ls,Demo07:cs,Demo08:ds,Demo09:us,Demo10:ps,Demo11:hs,Demo12:fs,Demo13:vs,Demo14:gs},data(){return{Demo01:as,Demo02:ss,Demo03:os,Demo04:is,Demo05:rs,Demo06:ls,Demo07:cs,Demo08:ds,Demo09:us,Demo10:ps,Demo11:hs,Demo12:fs,Demo13:vs,Demo14:gs,demo01Code:Fu,demo02Code:ju,demo03Code:Ku,demo04Code:Bu,demo05Code:Hu,demo06Code:Vu,demo07Code:Uu,demo08Code:Wu,demo09Code:Yu,demo10Code:Gu,demo11Code:qu,demo12Code:Zu,demo13Code:Ju,demo14Code:Xu,demo03Extra:[{name:"renders.jsx",code:Qu},{name:"MoneyText.vue",code:tp},{name:"StatusTag.vue",code:ep}],demo08Extra:[{name:"renders.jsx",code:np}],demo09Extra:[{name:"renders.jsx",code:ap},{name:"ExpandedRowPanel.vue",code:sp}],demo11Extra:[{name:"renders.jsx",code:op}]}}};var rp=function(){var e=this,n=e._self._c;return n("div",{staticClass:"demo-page"},[n("section",{staticClass:"section",attrs:{id:"demo-basic"}},[n("h2",[e._v("Demo 01 — 基础表格")]),n("p",[e._v("覆盖 API：columns, data-source, row-key, size, bordered, show-header, loading, empty-text, locale")]),n("DemoBox",{attrs:{component:e.Demo01,code:e.demo01Code}})],1),n("section",{staticClass:"section",attrs:{id:"demo-column"}},[n("h2",[e._v("Demo 02 — 列特性（对齐、固定列、ellipsis、嵌套 dataIndex）")]),n("p",[e._v("覆盖 API：title, width, key, dataIndex(nested), align, fixed, ellipsis, @change")]),n("DemoBox",{attrs:{component:e.Demo02,code:e.demo02Code}})],1),n("section",{staticClass:"section",attrs:{id:"demo-render"}},[n("h2",[e._v("Demo 03 — 自定义渲染 & 渲染优先级 & 兼容 customRender")]),n("p",[e._v("覆盖 API：render, customRender, slots, data-boost-tooltip, 渲染优先级验证")]),n("DemoBox",{attrs:{component:e.Demo03,code:e.demo03Code,"extra-files":e.demo03Extra}}),e._m(0)],1),n("section",{staticClass:"section",attrs:{id:"demo-sort"}},[n("h2",[e._v("Demo 04 — 排序（受控/非受控/sort-directions）")]),n("p",[e._v("覆盖 API：sorter(true/Function), sortOrder, defaultSortOrder, sort-directions")]),n("DemoBox",{attrs:{component:e.Demo04,code:e.demo04Code}})],1),n("section",{staticClass:"section",attrs:{id:"demo-filter"}},[n("h2",[e._v("Demo 05 — 筛选（受控/非受控）")]),n("p",[e._v("覆盖 API：filters, onFilter, filteredValue, defaultFilteredValue, @change")]),n("DemoBox",{attrs:{component:e.Demo05,code:e.demo05Code}})],1),n("section",{staticClass:"section",attrs:{id:"demo-pagination"}},[n("h2",[e._v("Demo 06 — 分页")]),n("p",[e._v("覆盖 API：pagination 全部属性 + @change")]),n("DemoBox",{attrs:{component:e.Demo06,code:e.demo06Code}})],1),n("section",{staticClass:"section",attrs:{id:"demo-selection"}},[n("h2",[e._v("Demo 07 — 行选择（Checkbox/Radio）")]),n("p",[e._v("覆盖 API：row-selection 全部属性 + update:selectedRowKeys")]),n("DemoBox",{attrs:{component:e.Demo07,code:e.demo07Code}})],1),n("section",{staticClass:"section",attrs:{id:"demo-tree"}},[n("h2",[e._v("Demo 08 — 树形数据")]),n("p",[e._v("覆盖 API：children-column-name, indent-size, default-expand-all-rows, default-expanded-row-keys, expanded-row-keys(.sync), expand-row-by-click, expand-icon-column-index, expand-icon, @expand, @expanded-rows-change")]),n("DemoBox",{attrs:{component:e.Demo08,code:e.demo08Code,"extra-files":e.demo08Extra}})],1),n("section",{staticClass:"section",attrs:{id:"demo-expanded-row"}},[n("h2",[e._v("Demo 09 — 展开行（expandedRowRender + slot）")]),n("p",[e._v("覆盖 API：expanded-row-render (prop) + expandedRowRender (slot)")]),n("DemoBox",{attrs:{component:e.Demo09,code:e.demo09Code,"extra-files":e.demo09Extra}})],1),n("section",{staticClass:"section",attrs:{id:"demo-slots"}},[n("h2",[e._v("Demo 10 — Slots 插槽")]),n("p",[e._v("覆盖 API：bodyCell, headerCell, summary (slot), emptyText (slot)")]),n("DemoBox",{attrs:{component:e.Demo10,code:e.demo10Code}})],1),n("section",{staticClass:"section",attrs:{id:"demo-summary-virtual"}},[n("h2",[e._v("Demo 11 — 总计行 & 虚拟滚动")]),n("p",[e._v("覆盖 API：show-summary, summary(Function/Object), virtual, row-height, scroll, immutable-data")]),n("DemoBox",{attrs:{component:e.Demo11,code:e.demo11Code,"extra-files":e.demo11Extra}})],1),n("section",{staticClass:"section",attrs:{id:"demo-methods"}},[n("h2",[e._v("Demo 12 — 实例方法")]),n("p",[e._v("覆盖 API：scrollTo, getScroll, getSelectedRows, setSelectedRowKeys, clearSelected, setExpandedRowKeys, toggleRowExpanded, expandAll, collapseAll, getPageData, getFilteredData")]),n("DemoBox",{attrs:{component:e.Demo12,code:e.demo12Code}})],1),n("section",{staticClass:"section",attrs:{id:"demo-complex"}},[n("h2",[e._v("Demo 13 — 综合示例（10000 条 × 20 列 · 撑满容器）")]),n("p",[e._v("覆盖 API：scroll.x/y 动态撑满、前端分页(20/50/100/500)、row-selection、fixed 固定列、filters+onFilter、sorter、bodyCell 插槽（链接列/操作列/状态标签/金额格式化）、immutable-data")]),n("DemoBox",{attrs:{component:e.Demo13,code:e.demo13Code}})],1),n("section",{staticClass:"section",attrs:{id:"demo-legacy-column-slots"}},[n("h2",[e._v("Demo 14 — antd-vue 1.x 列插槽原样兼容")]),n("p",[e._v("覆盖 API：column.slots.title, column.scopedSlots.customRender，以及表头/单元格共用同名作用域插槽。")]),n("DemoBox",{attrs:{component:e.Demo14,code:e.demo14Code}}),e._m(1)],1)])},lp=[function(){var t=this,e=t._self._c;return e("div",{staticClass:"alert alert-info"},[e("p",[t._v("渲染优先级：bodyCell 插槽 > render > customRender > slots > 原始 text")]),e("p",[t._v('→ "名称"列用 render（显示蓝色），"状态"列用 customRender（带标签，自动兼容），"余额"列用 #bodyCell（绿色/红色+元），"银行"列回退到原值。hover "银行"列查看 ellipsis tooltip。')])])},function(){var t=this,e=t._self._c;return e("div",{staticClass:"alert alert-success"},[t._v(" 旧列配置可直接传给 BoostTable；VNode 表头通过渲染器输出，不会再被 "),e("code",[t._v("JSON.stringify")]),t._v(" 字符串化。 ")])}],cp=E(ip,rp,lp,!1,null,"f9a5ab6c",null,null);const dp=cp.exports;const up={name:"App",components:{DemoPage:dp},data(){return{searchKeyword:"",activeSection:"#intro",menuGroups:[{title:"开始",items:[{href:"#intro",label:"介绍"},{href:"#install",label:"安装"},{href:"#quick-start",label:"快速开始"}]},{title:"API",items:[{href:"#props",label:"Props 属性"},{href:"#column",label:"Column 列属性"},{href:"#events",label:"Events 事件"},{href:"#slots",label:"Slots 插槽"},{href:"#methods",label:"Methods 方法"},{href:"#row-selection",label:"rowSelection"},{href:"#pagination",label:"pagination"}]},{title:"示例",items:[{href:"#demo-basic",label:"Demo 01 - 基础表格"},{href:"#demo-column",label:"Demo 02 - 列特性"},{href:"#demo-render",label:"Demo 03 - 自定义渲染"},{href:"#demo-sort",label:"Demo 04 - 排序"},{href:"#demo-filter",label:"Demo 05 - 筛选"},{href:"#demo-pagination",label:"Demo 06 - 分页"},{href:"#demo-selection",label:"Demo 07 - 行选择"},{href:"#demo-tree",label:"Demo 08 - 树形数据"},{href:"#demo-expanded-row",label:"Demo 09 - 展开行"},{href:"#demo-slots",label:"Demo 10 - Slots 插槽"},{href:"#demo-summary-virtual",label:"Demo 11 - 总计行&虚拟滚动"},{href:"#demo-methods",label:"Demo 12 - 实例方法"},{href:"#demo-complex",label:"Demo 13 - 综合示例"},{href:"#demo-legacy-column-slots",label:"Demo 14 - 1.x 列插槽"}]},{title:"进阶",items:[{href:"#virtual",label:"虚拟滚动"},{href:"#performance",label:"性能优化"},{href:"#migration",label:"迁移指南"},{href:"#faq",label:"常见问题"}]}]}},computed:{filteredMenu(){if(!this.searchKeyword)return this.menuGroups;const t=this.searchKeyword.toLowerCase();return this.menuGroups.map(e=>({...e,items:e.items.filter(n=>n.label.toLowerCase().includes(t))})).filter(e=>e.items.length>0)},anchorList(){return[{href:"#intro",label:"介绍"},{href:"#install",label:"安装"},{href:"#quick-start",label:"快速开始"},{href:"#props",label:"Props 属性"},{href:"#column",label:"Column 列属性"},{href:"#events",label:"Events 事件"},{href:"#slots",label:"Slots 插槽"},{href:"#methods",label:"Methods 方法"},{href:"#row-selection",label:"rowSelection"},{href:"#pagination",label:"pagination"},{href:"#virtual",label:"虚拟滚动"},{href:"#performance",label:"性能优化"},{href:"#migration",label:"迁移指南"},{href:"#faq",label:"常见问题"},{href:"#demo-basic",label:"Demo 01 - 基础表格"},{href:"#demo-column",label:"Demo 02 - 列特性"},{href:"#demo-render",label:"Demo 03 - 自定义渲染"},{href:"#demo-sort",label:"Demo 04 - 排序"},{href:"#demo-filter",label:"Demo 05 - 筛选"},{href:"#demo-pagination",label:"Demo 06 - 分页"},{href:"#demo-selection",label:"Demo 07 - 行选择"},{href:"#demo-tree",label:"Demo 08 - 树形数据"},{href:"#demo-expanded-row",label:"Demo 09 - 展开行"},{href:"#demo-slots",label:"Demo 10 - Slots 插槽"},{href:"#demo-summary-virtual",label:"Demo 11 - 总计行&虚拟滚动"},{href:"#demo-methods",label:"Demo 12 - 实例方法"},{href:"#demo-complex",label:"Demo 13 - 综合示例"},{href:"#demo-legacy-column-slots",label:"Demo 14 - 1.x 列插槽"}]}},mounted(){window.addEventListener("scroll",this.handleScroll),this.handleScroll()},beforeDestroy(){window.removeEventListener("scroll",this.handleScroll)},methods:{scrollToSection(t){const e=document.querySelector(t);if(e){const n=e.offsetTop-80;window.scrollTo({top:n,behavior:"smooth"})}},handleScroll(){const t=window.scrollY+100,e=document.querySelectorAll(".section");let n="";e.forEach(a=>{a.offsetTop<=t&&(n="#"+a.id)}),n&&(this.activeSection=n)},copyStatic(t){const n=t.target.closest(".code-block").querySelector("pre").innerText;navigator.clipboard.writeText(n).then(()=>{const a=t.target,s=a.textContent;a.textContent="已复制",a.classList.add("copied"),setTimeout(()=>{a.textContent=s,a.classList.remove("copied")},2e3)})}}};var pp=function(){var e=this,n=e._self._c;return n("div",[n("header",{staticClass:"header"},[e._m(0),n("span",{staticClass:"header-version"},[e._v("v0.1.2")]),n("div",{staticClass:"header-search"},[n("svg",{staticClass:"icon",attrs:{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2"}},[n("circle",{attrs:{cx:"11",cy:"11",r:"8"}}),n("path",{attrs:{d:"m21 21-4.35-4.35"}})]),n("input",{directives:[{name:"model",rawName:"v-model",value:e.searchKeyword,expression:"searchKeyword"}],attrs:{type:"text",placeholder:"搜索文档..."},domProps:{value:e.searchKeyword},on:{input:function(a){a.target.composing||(e.searchKeyword=a.target.value)}}})])]),n("aside",{staticClass:"sider"},e._l(e.filteredMenu,function(a){return n("div",{key:a.title,staticClass:"menu-group"},[n("div",{staticClass:"menu-group-title"},[e._v(e._s(a.title))]),e._l(a.items,function(s){return n("a",{key:s.href,staticClass:"menu-item",class:{active:e.activeSection===s.href},on:{click:function(o){return e.scrollToSection(s.href)}}},[e._v(e._s(s.label))])})],2)}),0),n("main",{staticClass:"main"},[n("div",{staticClass:"main-content"},[e._m(1),n("section",{staticClass:"section",attrs:{id:"install"}},[n("h2",[e._v("安装")]),n("div",{staticClass:"code-block"},[n("div",{staticClass:"code-block-header"},[n("span",{staticClass:"code-block-lang"},[e._v("bash")]),n("button",{staticClass:"copy-btn",on:{click:function(a){return e.copyStatic(a)}}},[e._v("复制")])]),n("pre",[e._v(`# npm
npm install boost-table

# yarn
yarn add boost-table`)])]),n("h3",[e._v("按需引入")]),n("div",{staticClass:"code-block"},[n("div",{staticClass:"code-block-header"},[n("span",{staticClass:"code-block-lang"},[e._v("javascript")]),n("button",{staticClass:"copy-btn",on:{click:function(a){return e.copyStatic(a)}}},[e._v("复制")])]),n("pre",[e._v(`import { BoostTable } from 'boost-table';
import 'boost-table/dist/boost-table.css';

export default {
  components: { BoostTable },
};`)])])]),n("section",{staticClass:"section",attrs:{id:"quick-start"}},[n("h2",[e._v("快速开始")]),n("div",{staticClass:"code-block"},[n("div",{staticClass:"code-block-header"},[n("span",{staticClass:"code-block-lang"},[e._v("vue")]),n("button",{staticClass:"copy-btn",on:{click:function(a){return e.copyStatic(a)}}},[e._v("复制")])]),n("pre",[e._v(`<template>
  <boost-table
    :columns="columns"
    :data-source="data"
    :pagination="pagination"
    @change="handleChange"
  />
</template>

<script>
export default {
  data() {
    return {
      columns: [
        { title: '名称', dataIndex: 'name', width: 200 },
        { title: '金额', dataIndex: 'amount', align: 'right', width: 150 },
      ],
      data: [
        { key: 1, name: '示例', amount: 1000 },
      ],
      pagination: { current: 1, pageSize: 20, total: 1 },
    };
  },
  methods: {
    handleChange(pagination) {
      this.pagination.current = pagination.current;
    },
  },
};
<\/script>`)])])]),e._m(2),e._m(3),e._m(4),e._m(5),e._m(6),e._m(7),e._m(8),n("section",{staticClass:"section",attrs:{id:"virtual"}},[n("h2",[e._v("虚拟滚动")]),n("p",[e._v("适用于大数据量渲染场景，通过只渲染可见区域数据提升性能。")]),n("h3",[e._v("使用条件（显式开启）")]),e._m(9),n("div",{staticClass:"code-block"},[n("div",{staticClass:"code-block-header"},[n("span",{staticClass:"code-block-lang"},[e._v("vue")]),n("button",{staticClass:"copy-btn",on:{click:function(a){return e.copyStatic(a)}}},[e._v("复制")])]),n("pre",[e._v(`<boost-table
  :columns="columns"
  :data-source="largeData"
  :virtual="true"
  :row-height="40"
  :scroll="{ y: 500 }"
  :immutable-data="true"
/>`)])]),e._m(10)]),n("section",{staticClass:"section",attrs:{id:"performance"}},[n("h2",[e._v("性能优化")]),n("h3",[e._v("1. 使用虚拟滚动")]),e._m(11),n("h3",[e._v("2. 数据冻结（immutableData）")]),e._m(12),n("div",{staticClass:"code-block"},[n("div",{staticClass:"code-block-header"},[n("span",{staticClass:"code-block-lang"},[e._v("javascript")]),n("button",{staticClass:"copy-btn",on:{click:function(a){return e.copyStatic(a)}}},[e._v("复制")])]),n("pre",[e._v(`data() {
  return {
    largeData: Object.freeze(
      Array.from({ length: 10000 }, (_, i) => ({
        key: i,
        name: \`项目 \${i}\`,
      }))
    ),
  };
}`)])]),n("h3",[e._v("3. 保持 columns 引用稳定")]),e._m(13)]),e._m(14),e._m(15),n("DemoPage")],1)]),n("aside",{staticClass:"anchor"},[n("div",{staticClass:"anchor-title"},[e._v("本页目录")]),e._l(e.anchorList,function(a){return n("a",{key:a.href,staticClass:"anchor-item",class:{active:e.activeSection===a.href},on:{click:function(s){return e.scrollToSection(a.href)}}},[e._v(e._s(a.label))])})],2)])},hp=[function(){var t=this,e=t._self._c;return e("div",{staticClass:"header-logo"},[t._v("Boost"),e("span",{staticClass:"accent"},[t._v("Table")])])},function(){var t=this,e=t._self._c;return e("section",{staticClass:"section",attrs:{id:"intro"}},[e("h1",[t._v("BoostTable")]),e("p",[t._v("财资云自研表格组件，替代 antd-vue 1.x table。基于 Vue 2 + qiankun 2.10.16，解决大数据量交互卡顿、翻页卡顿、虚拟滚动白屏三大性能问题。")]),e("h2",[t._v("核心特性")]),e("ul",[e("li",[e("strong",[t._v("虚拟滚动")]),t._v("：单滚动容器 + CSS Grid，10000 行固定行高数据快速滚动无白屏，p95 ≤ 8ms")]),e("li",[e("strong",[t._v("固定列")]),t._v("："),e("code",[t._v("position: sticky")]),t._v(" 实现左右固定列，横向滚动列边界无错位")]),e("li",[e("strong",[t._v("排序筛选")]),t._v("：单列排序、多列筛选、受控/非受控模式")]),e("li",[e("strong",[t._v("树形数据")]),t._v("：递归展平渲染，受控展开、缩进图标")]),e("li",[e("strong",[t._v("展开行")]),t._v("："),e("code",[t._v("expandedRowRender")]),t._v(" 自定义展开内容")]),e("li",[e("strong",[t._v("行选择")]),t._v("：Checkbox/Radio，跨页选择，"),e("code",[t._v("Set<Key>")]),t._v(" 非响应式状态")]),e("li",[e("strong",[t._v("分页")]),t._v("：client/server/兼容推断三种模式")]),e("li",[e("strong",[t._v("Summary 总计行")]),t._v("：普通模式 "),e("code",[t._v("<tfoot>")]),t._v("，虚拟模式独立 Grid 对齐")]),e("li",[e("strong",[t._v("空数据状态")]),t._v("：保留表头，tbody 内展示空状态占位，支持自定义 emptyText")]),e("li",[e("strong",[t._v("超长省略 Tooltip")]),t._v("：ellipsis 列超长截断+hover 浮窗显示完整内容")]),e("li",[e("strong",[t._v("迁移兼容")]),t._v("：自动适配 antd-vue 1.x "),e("code",[t._v("customRender")]),t._v("、"),e("code",[t._v("slots.title")]),t._v(" 与 "),e("code",[t._v("scopedSlots.customRender")])]),e("li",[e("strong",[t._v("TypeScript")]),t._v("：完整 "),e("code",[t._v(".d.ts")]),t._v(" 类型声明，泛型 "),e("code",[t._v("<T>")])])]),e("div",{staticClass:"alert alert-success"},[e("div",{staticClass:"alert-title"},[t._v("性能基准")]),t._v(" 10000 行虚拟滚动：p95 = 3.4ms、Long Task = 0、白屏帧 = 0、DOM 节点 ~200（Object.freeze 优化后） ")])])},function(){var t=this,e=t._self._c;return e("section",{staticClass:"section",attrs:{id:"props"}},[e("h2",[t._v("Props 属性")]),e("table",{staticClass:"api-table"},[e("thead",[e("tr",[e("th",[t._v("属性")]),e("th",[t._v("说明")]),e("th",[t._v("类型")]),e("th",[t._v("默认值")])])]),e("tbody",[e("tr",[e("td",{staticClass:"col-name"},[t._v("columns")]),e("td",[t._v("表格列配置")]),e("td",{staticClass:"col-type"},[t._v("Column[]")]),e("td",{staticClass:"col-default"},[t._v("[]")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("data-source")]),e("td",[t._v("数据数组")]),e("td",{staticClass:"col-type"},[t._v("Object[]")]),e("td",{staticClass:"col-default"},[t._v("[]")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("row-key")]),e("td",[t._v("行的 key")]),e("td",{staticClass:"col-type"},[t._v("string | Function(record): string")]),e("td",{staticClass:"col-default"},[t._v("'key'")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("row-selection")]),e("td",[t._v("行选择配置")]),e("td",{staticClass:"col-type"},[t._v("Object")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("pagination")]),e("td",[t._v("分页配置，false 关闭")]),e("td",{staticClass:"col-type"},[t._v("Object | false")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("scroll")]),e("td",[t._v("滚动配置，设置 scroll.y 启用固定高度滚动")]),e("td",{staticClass:"col-type"},[t._v("{ x?: number|string, y?: number }")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("virtual")]),e("td",[t._v("显式开启虚拟滚动（需配合 rowHeight + scroll.y）")]),e("td",{staticClass:"col-type"},[t._v("boolean")]),e("td",{staticClass:"col-default"},[t._v("false")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("row-height")]),e("td",[t._v("行高（虚拟滚动必要条件）")]),e("td",{staticClass:"col-type"},[t._v("number")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("immutable-data")]),e("td",[t._v("数据不可变模式（Object.freeze），大幅提升性能")]),e("td",{staticClass:"col-type"},[t._v("boolean")]),e("td",{staticClass:"col-default"},[t._v("false")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("bordered")]),e("td",[t._v("是否展示外边框和列边框")]),e("td",{staticClass:"col-type"},[t._v("boolean")]),e("td",{staticClass:"col-default"},[t._v("false")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("size")]),e("td",[t._v("表格大小")]),e("td",{staticClass:"col-type"},[t._v("'small' | 'middle' | 'large'")]),e("td",{staticClass:"col-default"},[t._v("'small'")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("show-header")]),e("td",[t._v("是否显示表头")]),e("td",{staticClass:"col-type"},[t._v("boolean")]),e("td",{staticClass:"col-default"},[t._v("true")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("children-column-name")]),e("td",[t._v("树形子节点字段名")]),e("td",{staticClass:"col-type"},[t._v("string")]),e("td",{staticClass:"col-default"},[t._v("'children'")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("indent-size")]),e("td",[t._v("树形缩进大小（px）")]),e("td",{staticClass:"col-type"},[t._v("number")]),e("td",{staticClass:"col-default"},[t._v("15")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("default-expand-all-rows")]),e("td",[t._v("初始展开所有树形行")]),e("td",{staticClass:"col-type"},[t._v("boolean")]),e("td",{staticClass:"col-default"},[t._v("false")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("default-expanded-row-keys")]),e("td",[t._v("初始展开的行 key（非受控）")]),e("td",{staticClass:"col-type"},[t._v("string[] | number[]")]),e("td",{staticClass:"col-default"},[t._v("[]")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("expanded-row-keys")]),e("td",[t._v("展开的行 key（受控，配合 .sync 使用）")]),e("td",{staticClass:"col-type"},[t._v("string[] | number[]")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("expand-row-by-click")]),e("td",[t._v("点击整行触发展开/收起")]),e("td",{staticClass:"col-type"},[t._v("boolean")]),e("td",{staticClass:"col-default"},[t._v("false")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("expand-icon-column-index")]),e("td",[t._v("展开图标所在列索引（含选择列）")]),e("td",{staticClass:"col-type"},[t._v("number")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("expand-icon")]),e("td",[t._v("自定义展开图标渲染")]),e("td",{staticClass:"col-type"},[t._v("Function({ expanded, record }): VNode")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("expanded-row-render")]),e("td",[t._v("自定义展开行内容")]),e("td",{staticClass:"col-type"},[t._v("Function(record, index): VNode")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("show-summary")]),e("td",[t._v("是否显示总计行")]),e("td",{staticClass:"col-type"},[t._v("boolean")]),e("td",{staticClass:"col-default"},[t._v("false")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("summary")]),e("td",[t._v("总计行渲染函数或固定值对象")]),e("td",{staticClass:"col-type"},[t._v("Function(data) | Object")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("loading")]),e("td",[t._v("是否显示加载中遮罩")]),e("td",{staticClass:"col-type"},[t._v("boolean")]),e("td",{staticClass:"col-default"},[t._v("false")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("empty-text")]),e("td",[t._v("空数据时显示的文案（优先级高于 locale.emptyText）")]),e("td",{staticClass:"col-type"},[t._v("string | Function")]),e("td",{staticClass:"col-default"},[t._v("'暂无数据'")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("locale")]),e("td",[t._v("国际化配置（含 emptyText、filterConfirm 等）")]),e("td",{staticClass:"col-type"},[t._v("Object")]),e("td",{staticClass:"col-default"},[t._v("{}")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("sort-directions")]),e("td",[t._v("支持的排序方向循环顺序")]),e("td",{staticClass:"col-type"},[t._v("Array<'ascend'|'descend'>")]),e("td",{staticClass:"col-default"},[t._v("['descend','ascend']")])])])])])},function(){var t=this,e=t._self._c;return e("section",{staticClass:"section",attrs:{id:"column"}},[e("h2",[t._v("Column 列属性")]),e("table",{staticClass:"api-table"},[e("thead",[e("tr",[e("th",[t._v("属性")]),e("th",[t._v("说明")]),e("th",[t._v("类型")]),e("th",[t._v("默认值")])])]),e("tbody",[e("tr",[e("td",{staticClass:"col-name"},[t._v("title")]),e("td",[t._v("列头文字")]),e("td",{staticClass:"col-type"},[t._v("string | VNode | slot")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("key")]),e("td",[t._v("列唯一标识（dataIndex 相同时必填）")]),e("td",{staticClass:"col-type"},[t._v("string")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("dataIndex")]),e("td",[t._v("数据字段路径，支持嵌套如 'user.name'")]),e("td",{staticClass:"col-type"},[t._v("string | string[]")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("width")]),e("td",[t._v("列宽度（虚拟滚动要求所有列设置 width）")]),e("td",{staticClass:"col-type"},[t._v("string | number")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("fixed")]),e("td",[t._v("列是否固定")]),e("td",{staticClass:"col-type"},[t._v("boolean | 'left' | 'right'")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("align")]),e("td",[t._v("对齐方式")]),e("td",{staticClass:"col-type"},[t._v("'left' | 'center' | 'right'")]),e("td",{staticClass:"col-default"},[t._v("'left'")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("ellipsis")]),e("td",[t._v("超宽省略（单行截断+hover 浮窗显示全文）")]),e("td",{staticClass:"col-type"},[t._v("boolean")]),e("td",{staticClass:"col-default"},[t._v("false")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("sorter")]),e("td",[t._v("排序函数或 true 使用默认比较")]),e("td",{staticClass:"col-type"},[t._v("boolean | Function(a, b): number")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("sortOrder")]),e("td",[t._v("排序顺序（受控模式）")]),e("td",{staticClass:"col-type"},[t._v("'ascend' | 'descend' | null | false")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("defaultSortOrder")]),e("td",[t._v("默认排序顺序（非受控模式）")]),e("td",{staticClass:"col-type"},[t._v("'ascend' | 'descend'")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("filters")]),e("td",[t._v("筛选菜单项")]),e("td",{staticClass:"col-type"},[t._v("Array<{ text: string, value: any }>")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("onFilter")]),e("td",[t._v("本地过滤函数（返回 true 保留该行）")]),e("td",{staticClass:"col-type"},[t._v("Function(value, record): boolean")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("filteredValue")]),e("td",[t._v("筛选选中值（受控模式）")]),e("td",{staticClass:"col-type"},[t._v("any[]")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("defaultFilteredValue")]),e("td",[t._v("默认筛选值（非受控模式）")]),e("td",{staticClass:"col-type"},[t._v("any[]")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("render")]),e("td",[t._v("自定义单元格渲染（推荐）"),e("span",{staticClass:"badge badge-new"},[t._v("推荐")])]),e("td",{staticClass:"col-type"},[t._v("Function({ text, record, index, column }): VNode|string")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("customRender")]),e("td",[t._v("antd-vue 1.x 兼容字段"),e("span",{staticClass:"badge badge-b"},[t._v("自动兼容")])]),e("td",{staticClass:"col-type"},[t._v("Function({ text, record, index, column })")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("slots")]),e("td",[t._v("antd-vue 1.x 普通列插槽"),e("span",{staticClass:"badge badge-b"},[t._v("自动兼容")])]),e("td",{staticClass:"col-type"},[t._v("{ title?: string; customRender?: string }")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("scopedSlots")]),e("td",[t._v("antd-vue 1.x 作用域列插槽"),e("span",{staticClass:"badge badge-b"},[t._v("自动兼容")])]),e("td",{staticClass:"col-type"},[t._v("{ customRender?: string }")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("children")]),e("td",[t._v("表头分组子列")]),e("td",{staticClass:"col-type"},[t._v("Column[]")]),e("td",{staticClass:"col-default"},[t._v("-")])])])]),e("div",{staticClass:"alert alert-info"},[e("div",{staticClass:"alert-title"},[t._v("渲染优先级")]),e("code",[t._v("bodyCell 插槽 > column.render > column.customRender > column.scopedSlots.customRender > column.slots.customRender > 原始 text")]),e("p",{staticStyle:{"margin-top":"8px"}},[t._v("自定义 render/slot 返回 "),e("code",[t._v("undefined")]),t._v("/"),e("code",[t._v("null")]),t._v("/"),e("code",[t._v("''")]),t._v(" 时回退到默认文本渲染（自动支持 ellipsis+tooltip）。")])]),e("div",{staticClass:"alert alert-tip"},[e("div",{staticClass:"alert-title"},[t._v("自定义内容 Tooltip")]),t._v(" 若使用 "),e("code",[t._v("#bodyCell")]),t._v(" 插槽或 "),e("code",[t._v("render")]),t._v(" 自定义单元格内容，且需要 ellipsis+tooltip 效果，请在根元素上添加 "),e("code",[t._v(':data-boost-tooltip="完整文本"')]),t._v(" 属性。 ")])])},function(){var t=this,e=t._self._c;return e("section",{staticClass:"section",attrs:{id:"events"}},[e("h2",[t._v("Events 事件")]),e("table",{staticClass:"api-table"},[e("thead",[e("tr",[e("th",[t._v("事件")]),e("th",[t._v("说明")]),e("th",[t._v("参数")])])]),e("tbody",[e("tr",[e("td",{staticClass:"col-name"},[t._v("change")]),e("td",[t._v("分页/排序/筛选变化时触发")]),e("td",{staticClass:"col-type"},[t._v("(pagination, filters, sorter, extra: { action, currentDataSource })")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("expand")]),e("td",[t._v("展开/收起行时触发")]),e("td",{staticClass:"col-type"},[t._v("(expanded: boolean, record: Object)")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("expanded-rows-change")]),e("td",[t._v("展开行 key 列表变化")]),e("td",{staticClass:"col-type"},[t._v("(expandedRows: Key[])")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("update:expandedRowKeys")]),e("td",[t._v("展开行受控更新（支持 .sync 修饰符）")]),e("td",{staticClass:"col-type"},[t._v("(expandedRowKeys: Key[])")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("update:selectedRowKeys")]),e("td",[t._v("选中行受控更新（支持 .sync 修饰符）")]),e("td",{staticClass:"col-type"},[t._v("(selectedRowKeys: Key[])")])])])])])},function(){var t=this,e=t._self._c;return e("section",{staticClass:"section",attrs:{id:"slots"}},[e("h2",[t._v("Slots 插槽")]),e("table",{staticClass:"api-table"},[e("thead",[e("tr",[e("th",[t._v("插槽名")]),e("th",[t._v("说明")]),e("th",[t._v("作用域参数")])])]),e("tbody",[e("tr",[e("td",{staticClass:"col-name"},[t._v("bodyCell")]),e("td",[t._v("自定义单元格内容（优先级最高）")]),e("td",{staticClass:"col-type"},[t._v("{ text, record, index, column }")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("headerCell")]),e("td",[t._v("自定义表头单元格")]),e("td",{staticClass:"col-type"},[t._v("{ title, column }")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("summary")]),e("td",[t._v("自定义总计行内容")]),e("td",{staticClass:"col-type"},[t._v("{ data }")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("expandedRowRender")]),e("td",[t._v("展开行内容（同 props.expandedRowRender）")]),e("td",{staticClass:"col-type"},[t._v("{ record, index }")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("emptyText")]),e("td",[t._v("自定义空数据状态内容")]),e("td",{staticClass:"col-type"},[t._v("-")])])])])])},function(){var t=this,e=t._self._c;return e("section",{staticClass:"section",attrs:{id:"methods"}},[e("h2",[t._v("Methods 实例方法")]),e("p",[t._v("通过 "),e("code",[t._v("ref")]),t._v(" 获取组件实例后调用。")]),e("table",{staticClass:"api-table"},[e("thead",[e("tr",[e("th",[t._v("方法")]),e("th",[t._v("说明")]),e("th",[t._v("参数")]),e("th",[t._v("返回值")])])]),e("tbody",[e("tr",[e("td",{staticClass:"col-name"},[t._v("scrollTo(options)")]),e("td",[t._v("滚动到指定位置")]),e("td",{staticClass:"col-type"},[t._v("{ top?: number, left?: number, key?: Key, behavior?: 'smooth'|'auto' }")]),e("td",{staticClass:"col-type"},[t._v("void")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("getScroll()")]),e("td",[t._v("获取当前滚动位置")]),e("td",{staticClass:"col-type"},[t._v("-")]),e("td",{staticClass:"col-type"},[t._v("{ top: number, left: number }")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("getSelectedRows()")]),e("td",[t._v("获取选中行数据")]),e("td",{staticClass:"col-type"},[t._v("-")]),e("td",{staticClass:"col-type"},[t._v("Object[]")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("setSelectedRowKeys(keys)")]),e("td",[t._v("设置选中行 key")]),e("td",{staticClass:"col-type"},[t._v("string[] | number[]")]),e("td",{staticClass:"col-type"},[t._v("void")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("clearSelected()")]),e("td",[t._v("清空选中状态")]),e("td",{staticClass:"col-type"},[t._v("-")]),e("td",{staticClass:"col-type"},[t._v("void")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("setExpandedRowKeys(keys)")]),e("td",[t._v("设置展开行 key")]),e("td",{staticClass:"col-type"},[t._v("string[] | number[]")]),e("td",{staticClass:"col-type"},[t._v("void")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("toggleRowExpanded(key, expanded?)")]),e("td",[t._v("切换单行展开状态")]),e("td",{staticClass:"col-type"},[t._v("key: string|number, expanded?: boolean")]),e("td",{staticClass:"col-type"},[t._v("void")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("expandAll()")]),e("td",[t._v("展开所有树形行")]),e("td",{staticClass:"col-type"},[t._v("-")]),e("td",{staticClass:"col-type"},[t._v("void")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("collapseAll()")]),e("td",[t._v("收起所有树形行")]),e("td",{staticClass:"col-type"},[t._v("-")]),e("td",{staticClass:"col-type"},[t._v("void")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("getPageData()")]),e("td",[t._v("获取当前页渲染数据")]),e("td",{staticClass:"col-type"},[t._v("-")]),e("td",{staticClass:"col-type"},[t._v("Object[]")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("getFilteredData()")]),e("td",[t._v("获取过滤后全量数据")]),e("td",{staticClass:"col-type"},[t._v("-")]),e("td",{staticClass:"col-type"},[t._v("Object[]")])])])])])},function(){var t=this,e=t._self._c;return e("section",{staticClass:"section",attrs:{id:"row-selection"}},[e("h2",[t._v("rowSelection 行选择配置")]),e("table",{staticClass:"api-table"},[e("thead",[e("tr",[e("th",[t._v("属性")]),e("th",[t._v("说明")]),e("th",[t._v("类型")]),e("th",[t._v("默认值")])])]),e("tbody",[e("tr",[e("td",{staticClass:"col-name"},[t._v("type")]),e("td",[t._v("选择类型")]),e("td",{staticClass:"col-type"},[t._v("'checkbox' | 'radio'")]),e("td",{staticClass:"col-default"},[t._v("'checkbox'")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("selectedRowKeys")]),e("td",[t._v("选中行 key（受控）")]),e("td",{staticClass:"col-type"},[t._v("Key[]")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("defaultSelectedRowKeys")]),e("td",[t._v("默认选中行 key（非受控）")]),e("td",{staticClass:"col-type"},[t._v("Key[]")]),e("td",{staticClass:"col-default"},[t._v("[]")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("onChange")]),e("td",[t._v("选中项变化回调")]),e("td",{staticClass:"col-type"},[t._v("(selectedRowKeys, selectedRows) => void")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("getCheckboxProps")]),e("td",[t._v("选择框属性配置（支持 disabled）")]),e("td",{staticClass:"col-type"},[t._v("(record) => { disabled?: boolean }")]),e("td",{staticClass:"col-default"},[t._v("-")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("columnWidth")]),e("td",[t._v("选择列宽度")]),e("td",{staticClass:"col-type"},[t._v("number")]),e("td",{staticClass:"col-default"},[t._v("50")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("fixed")]),e("td",[t._v("选择列是否固定")]),e("td",{staticClass:"col-type"},[t._v("boolean")]),e("td",{staticClass:"col-default"},[t._v("false")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("hideDefaultSelections")]),e("td",[t._v("隐藏全选复选框（radio 模式下无效）")]),e("td",{staticClass:"col-type"},[t._v("boolean")]),e("td",{staticClass:"col-default"},[t._v("false")])])])])])},function(){var t=this,e=t._self._c;return e("section",{staticClass:"section",attrs:{id:"pagination"}},[e("h2",[t._v("pagination 分页配置")]),e("p",[t._v("传 "),e("code",[t._v("false")]),t._v(" 关闭分页。传对象时支持以下属性：")]),e("table",{staticClass:"api-table"},[e("thead",[e("tr",[e("th",[t._v("属性")]),e("th",[t._v("说明")]),e("th",[t._v("类型")]),e("th",[t._v("默认值")])])]),e("tbody",[e("tr",[e("td",{staticClass:"col-name"},[t._v("current")]),e("td",[t._v("当前页码（受控）")]),e("td",{staticClass:"col-type"},[t._v("number")]),e("td",{staticClass:"col-default"},[t._v("1")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("pageSize")]),e("td",[t._v("每页条数")]),e("td",{staticClass:"col-type"},[t._v("number")]),e("td",{staticClass:"col-default"},[t._v("10")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("total")]),e("td",[t._v("数据总数")]),e("td",{staticClass:"col-type"},[t._v("number")]),e("td",{staticClass:"col-default"},[t._v("0")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("mode")]),e("td",[t._v("分页模式")]),e("td",{staticClass:"col-type"},[t._v("'client' | 'server'")]),e("td",{staticClass:"col-default"},[t._v("自动推断")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("showSizeChanger")]),e("td",[t._v("是否显示每页条数切换")]),e("td",{staticClass:"col-type"},[t._v("boolean")]),e("td",{staticClass:"col-default"},[t._v("false")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("showQuickJumper")]),e("td",[t._v("是否显示快速跳转")]),e("td",{staticClass:"col-type"},[t._v("boolean")]),e("td",{staticClass:"col-default"},[t._v("false")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("showTotal")]),e("td",[t._v("是否显示总数")]),e("td",{staticClass:"col-type"},[t._v("boolean | Function(total, range)")]),e("td",{staticClass:"col-default"},[t._v("false")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("pageSizeOptions")]),e("td",[t._v("每页条数选项")]),e("td",{staticClass:"col-type"},[t._v("string[]")]),e("td",{staticClass:"col-default"},[t._v("['10','20','50','100']")])]),e("tr",[e("td",{staticClass:"col-name"},[t._v("hideOnSinglePage")]),e("td",[t._v("只有一页时是否隐藏分页器")]),e("td",{staticClass:"col-type"},[t._v("boolean")]),e("td",{staticClass:"col-default"},[t._v("false")])])])])])},function(){var t=this,e=t._self._c;return e("ol",[e("li",[t._v("设置 "),e("code",[t._v("virtual: true")])]),e("li",[t._v("设置 "),e("code",[t._v("rowHeight")]),t._v("（固定行高，必要条件）")]),e("li",[t._v("设置 "),e("code",[t._v("scroll.y")]),t._v("（滚动容器高度，必要条件）")]),e("li",[t._v("所有列必须设置 "),e("code",[t._v("width")])])])},function(){var t=this,e=t._self._c;return e("div",{staticClass:"alert alert-warning"},[e("div",{staticClass:"alert-title"},[t._v("注意")]),t._v(" 虚拟滚动不支持：树形表格、展开行（expandedRowRender）、合并行（rowSpan）、动态行高。这些场景会自动降级为普通渲染器并在 console 输出警告。 ")])},function(){var t=this,e=t._self._c;return e("p",[t._v("大数据量场景（>1000 行）显式开启虚拟滚动（需 "),e("code",[t._v("virtual")]),t._v(" + "),e("code",[t._v("rowHeight")]),t._v(" + "),e("code",[t._v("scroll.y")]),t._v("）。")])},function(){var t=this,e=t._self._c;return e("p",[t._v("业务侧在数据进入 Vue 响应式系统前 "),e("code",[t._v("Object.freeze")]),t._v("，p95 降低 76%。")])},function(){var t=this,e=t._self._c;return e("p",[e("code",[t._v("columns")]),t._v(" 应定义在 "),e("code",[t._v("data()")]),t._v(" 中或使用常量，避免在 "),e("code",[t._v("computed")]),t._v(" 中每次重建数组引用。")])},function(){var t=this,e=t._self._c;return e("section",{staticClass:"section",attrs:{id:"migration"}},[e("h2",[t._v("迁移指南")]),e("p",[t._v("从 antd-vue 1.x "),e("code",[t._v("a-table")]),t._v(" 迁移到 "),e("code",[t._v("boost-table")]),t._v("。")]),e("h3",[t._v("兼容性分级")]),e("table",{staticClass:"api-table"},[e("thead",[e("tr",[e("th",[t._v("级别")]),e("th",[t._v("说明")]),e("th",[t._v("迁移动作")])])]),e("tbody",[e("tr",[e("td",[e("span",{staticClass:"badge badge-a"},[t._v("A 级")])]),e("td",[t._v("Props/Events 名称一致")]),e("td",[t._v("仅改标签名 a-table → boost-table")])]),e("tr",[e("td",[e("span",{staticClass:"badge badge-b"},[t._v("B 级（自动）")])]),e("td",[t._v("运行时自动适配")]),e("td",[t._v("改标签名即可，无需改业务代码")])]),e("tr",[e("td",[e("span",{staticClass:"badge badge-b"},[t._v("B 级（手动）")])]),e("td",[t._v("语法变更需改代码")]),e("td",[t._v("改标签名 + 调整模板/样式")])]),e("tr",[e("td",[e("span",{staticClass:"badge badge-c"},[t._v("C 级")])]),e("td",[t._v("不支持")]),e("td",[t._v("功能缺失，需业务侧处理")])])])]),e("h3",[t._v("自动兼容（无需改业务代码）")]),e("ul",[e("li",[e("code",[t._v("customRender → render")]),t._v("：兼容层自动转换字段名和参数格式")]),e("li",[e("code",[t._v("column.scopedSlots.customRender → render")]),t._v("：按 antd-vue 1.x 列配置原样适配")]),e("li",[e("code",[t._v("column.slots.title")]),t._v("：命名表头插槽直接渲染 VNode，避免循环序列化")]),e("li",[e("code",[t._v("column.slots.customRender")]),t._v("：保留 BoostTable 早期迁移配置兼容")])]),e("h3",[t._v("手动适配")]),e("ul",[e("li",[t._v("新业务仍建议使用 "),e("code",[t._v("#bodyCell")]),t._v("/"),e("code",[t._v("#headerCell")]),t._v("；存量 antd-vue 1.x 列插槽可保持原配置")]),e("li",[t._v("CSS 类名前缀："),e("code",[t._v(".ant-table-* → .boost-table-*")]),t._v("，如自定义了表格样式需替换")]),e("li",[e("code",[t._v("customCell")]),t._v("/"),e("code",[t._v("customRow")]),t._v("：暂不支持，需通过其他方式实现")]),e("li",[e("code",[t._v("rowSpan")]),t._v("/"),e("code",[t._v("colSpan")]),t._v("：虚拟滚动模式不支持")])])])},function(){var t=this,e=t._self._c;return e("section",{staticClass:"section",attrs:{id:"faq"}},[e("h2",[t._v("常见问题")]),e("h3",[t._v("1. customRender 不生效？")]),e("p",[t._v("检查渲染优先级："),e("code",[t._v("bodyCell > render > customRender > scopedSlots.customRender > slots.customRender")]),t._v("。若列同时配置 "),e("code",[t._v("slots.title")]),t._v(" 和 "),e("code",[t._v("scopedSlots.customRender")]),t._v("，BoostTable 0.1.2 起可原样识别。")]),e("h3",[t._v("2. 虚拟模式列宽错位或白屏？")]),e("p",[t._v("虚拟滚动要求所有列设置 "),e("code",[t._v("width")]),t._v("（数字或带 px 的字符串）。未设置 width 的列会导致自动降级为普通渲染器并输出 console.warn。")]),e("h3",[t._v("3. 大数据量滚动卡顿？")]),e("p",[t._v("开启 "),e("code",[t._v("immutable-data: true")]),t._v("，并对 data 数组使用 "),e("code",[t._v("Object.freeze()")]),t._v("，避免 Vue 响应式追踪开销，p95 可降低 76%。同时确保启用 "),e("code",[t._v("virtual: true")]),t._v(" + "),e("code",[t._v("rowHeight")]),t._v("。")]),e("h3",[t._v("4. 空数据时看不到空状态提示？")]),e("p",[t._v("未设置 "),e("code",[t._v("scroll.y")]),t._v(" 时表格容器最小高度为 160px 以确保空状态可见。设置了 "),e("code",[t._v("scroll.y")]),t._v(" 时空状态在固定高度容器内居中显示。空状态保留表头，通过 "),e("code",[t._v("empty-text")]),t._v(" 自定义文案。")]),e("h3",[t._v("5. ellipsis 列 hover 没有浮窗？")]),e("ul",[e("li",[t._v("纯文本列：设置 "),e("code",[t._v("ellipsis: true")]),t._v(" 即可自动生效")]),e("li",[t._v("自定义渲染（render/bodyCell 插槽）：需在根元素添加 "),e("code",[t._v(':data-boost-tooltip="完整文本"')]),t._v(" 属性")]),e("li",[t._v("虚拟模式下所有单元格固定行高，overflow:hidden 会裁剪超出内容，请确保 rowHeight 足够")])]),e("h3",[t._v("6. 固定列（fixed）阴影不显示？")]),e("p",[t._v("固定列阴影自动在最右侧左固定列和最左侧右固定列显示，无需额外配置。横向滚动时阴影可见。")])])}],fp=E(up,pp,hp,!1,null,null,null,null);const mp=fp.exports;z.config.productionTip=!1;new z({render:t=>t(mp)}).$mount("#app");
