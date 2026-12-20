var ZS=Object.create;var um=Object.defineProperty;var JS=Object.getOwnPropertyDescriptor;var QS=Object.getOwnPropertyNames;var eb=Object.getPrototypeOf,tb=Object.prototype.hasOwnProperty;var ss=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var nb=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of QS(e))!tb.call(n,r)&&r!==t&&um(n,r,{get:()=>e[r],enumerable:!(i=JS(e,r))||i.enumerable});return n};var N=(n,e,t)=>(t=n!=null?ZS(eb(n)):{},nb(e||!n||!n.__esModule?um(t,"default",{value:n,enumerable:!0}):t,n));var xg=ss(se=>{"use strict";var sd=Symbol.for("react.transitional.element"),qb=Symbol.for("react.portal"),$b=Symbol.for("react.fragment"),Xb=Symbol.for("react.strict_mode"),Yb=Symbol.for("react.profiler"),jb=Symbol.for("react.consumer"),Kb=Symbol.for("react.context"),Zb=Symbol.for("react.forward_ref"),Jb=Symbol.for("react.suspense"),Qb=Symbol.for("react.memo"),fg=Symbol.for("react.lazy"),ew=Symbol.for("react.activity"),tw=Symbol.for("react.view_transition"),lg=Symbol.iterator;function nw(n){return n===null||typeof n!="object"?null:(n=lg&&n[lg]||n["@@iterator"],typeof n=="function"?n:null)}var hg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},pg=Object.assign,mg={};function ys(n,e,t){this.props=n,this.context=e,this.refs=mg,this.updater=t||hg}ys.prototype.isReactComponent={};ys.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};ys.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function gg(){}gg.prototype=ys.prototype;function od(n,e,t){this.props=n,this.context=e,this.refs=mg,this.updater=t||hg}var ad=od.prototype=new gg;ad.constructor=od;pg(ad,ys.prototype);ad.isPureReactComponent=!0;var cg=Array.isArray;function rd(){}var Ce={H:null,A:null,T:null,S:null},vg=Object.prototype.hasOwnProperty;function ld(n,e,t){var i=t.ref;return{$$typeof:sd,type:n,key:e,ref:i!==void 0?i:null,props:t}}function iw(n,e){return ld(n.type,e,n.props)}function cd(n){return typeof n=="object"&&n!==null&&n.$$typeof===sd}function rw(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var ug=/\/+/g;function id(n,e){return typeof n=="object"&&n!==null&&n.key!=null?rw(""+n.key):e.toString(36)}function sw(n){switch(n.status){case"fulfilled":return n.value;case"rejected":throw n.reason;default:switch(typeof n.status=="string"?n.then(rd,rd):(n.status="pending",n.then(function(e){n.status==="pending"&&(n.status="fulfilled",n.value=e)},function(e){n.status==="pending"&&(n.status="rejected",n.reason=e)})),n.status){case"fulfilled":return n.value;case"rejected":throw n.reason}}throw n}function _s(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"bigint":case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case sd:case qb:o=!0;break;case fg:return o=n._init,_s(o(n._payload),e,t,i,r)}}if(o)return r=r(n),o=i===""?"."+id(n,0):i,cg(r)?(t="",o!=null&&(t=o.replace(ug,"$&/")+"/"),_s(r,e,t,"",function(c){return c})):r!=null&&(cd(r)&&(r=iw(r,t+(r.key==null||n&&n.key===r.key?"":(""+r.key).replace(ug,"$&/")+"/")+o)),e.push(r)),1;o=0;var a=i===""?".":i+":";if(cg(n))for(var l=0;l<n.length;l++)i=n[l],s=a+id(i,l),o+=_s(i,e,t,s,r);else if(l=nw(n),typeof l=="function")for(n=l.call(n),l=0;!(i=n.next()).done;)i=i.value,s=a+id(i,l++),o+=_s(i,e,t,s,r);else if(s==="object"){if(typeof n.then=="function")return _s(sw(n),e,t,i,r);throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return o}function Sl(n,e,t){if(n==null)return n;var i=[],r=0;return _s(n,i,"","",function(s){return e.call(t,s,r++)}),i}function ow(n){if(n._status===-1){var e=n._result,t=e();t.then(function(i){(n._status===0||n._status===-1)&&(n._status=1,n._result=i,t.status===void 0&&(t.status="fulfilled",t.value=i))},function(i){(n._status===0||n._status===-1)&&(n._status=2,n._result=i,t.status===void 0&&(t.status="rejected",t.reason=i))}),n._status===-1&&(n._status=0,n._result=t)}if(n._status===1)return n._result.default;throw n._result}var dg=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)};function _g(n){var e=Ce.T,t={};t.types=e!==null?e.types:null,Ce.T=t;try{var i=n(),r=Ce.S;r!==null&&r(t,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(rd,dg)}catch(s){dg(s)}finally{e!==null&&t.types!==null&&(e.types=t.types),Ce.T=e}}function yg(n){var e=Ce.T;if(e!==null){var t=e.types;t===null?e.types=[n]:t.indexOf(n)===-1&&t.push(n)}else _g(yg.bind(null,n))}var aw={map:Sl,forEach:function(n,e,t){Sl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Sl(n,function(){e++}),e},toArray:function(n){return Sl(n,function(e){return e})||[]},only:function(n){if(!cd(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};se.Activity=ew;se.Children=aw;se.Component=ys;se.Fragment=$b;se.Profiler=Yb;se.PureComponent=od;se.StrictMode=Xb;se.Suspense=Jb;se.ViewTransition=tw;se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ce;se.__COMPILER_RUNTIME={__proto__:null,c:function(n){return Ce.H.useMemoCache(n)}};se.addTransitionType=yg;se.cache=function(n){return function(){return n.apply(null,arguments)}};se.cacheSignal=function(){return null};se.cloneElement=function(n,e,t){if(n==null)throw Error("The argument must be a React element, but you passed "+n+".");var i=pg({},n.props),r=n.key;if(e!=null)for(s in e.key!==void 0&&(r=""+e.key),e)!vg.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(i[s]=e[s]);var s=arguments.length-2;if(s===1)i.children=t;else if(1<s){for(var o=Array(s),a=0;a<s;a++)o[a]=arguments[a+2];i.children=o}return ld(n.type,r,i)};se.createContext=function(n){return n={$$typeof:Kb,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null},n.Provider=n,n.Consumer={$$typeof:jb,_context:n},n};se.createElement=function(n,e,t){var i,r={},s=null;if(e!=null)for(i in e.key!==void 0&&(s=""+e.key),e)vg.call(e,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var a=Array(o),l=0;l<o;l++)a[l]=arguments[l+2];r.children=a}if(n&&n.defaultProps)for(i in o=n.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return ld(n,s,r)};se.createRef=function(){return{current:null}};se.forwardRef=function(n){return{$$typeof:Zb,render:n}};se.isValidElement=cd;se.lazy=function(n){return{$$typeof:fg,_payload:{_status:-1,_result:n},_init:ow}};se.memo=function(n,e){return{$$typeof:Qb,type:n,compare:e===void 0?null:e}};se.startTransition=_g;se.unstable_useCacheRefresh=function(){return Ce.H.useCacheRefresh()};se.use=function(n){return Ce.H.use(n)};se.useActionState=function(n,e,t){return Ce.H.useActionState(n,e,t)};se.useCallback=function(n,e){return Ce.H.useCallback(n,e)};se.useContext=function(n){return Ce.H.useContext(n)};se.useDebugValue=function(){};se.useDeferredValue=function(n,e){return Ce.H.useDeferredValue(n,e)};se.useEffect=function(n,e){return Ce.H.useEffect(n,e)};se.useEffectEvent=function(n){return Ce.H.useEffectEvent(n)};se.useId=function(){return Ce.H.useId()};se.useImperativeHandle=function(n,e,t){return Ce.H.useImperativeHandle(n,e,t)};se.useInsertionEffect=function(n,e){return Ce.H.useInsertionEffect(n,e)};se.useLayoutEffect=function(n,e){return Ce.H.useLayoutEffect(n,e)};se.useMemo=function(n,e){return Ce.H.useMemo(n,e)};se.useOptimistic=function(n,e){return Ce.H.useOptimistic(n,e)};se.useReducer=function(n,e,t){return Ce.H.useReducer(n,e,t)};se.useRef=function(n){return Ce.H.useRef(n)};se.useState=function(n){return Ce.H.useState(n)};se.useSyncExternalStore=function(n,e,t){return Ce.H.useSyncExternalStore(n,e,t)};se.useTransition=function(){return Ce.H.useTransition()};se.version="19.3.1"});var B=ss((qN,Sg)=>{"use strict";Sg.exports=xg()});var Mg=ss(dt=>{"use strict";var lw=B();function wg(n){var e="https://react.dev/errors/"+n;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ti(){}var St={d:{f:Ti,r:function(){throw Error(wg(522))},D:Ti,C:Ti,L:Ti,m:Ti,X:Ti,S:Ti,M:Ti},p:0,findDOMNode:null},cw=Symbol.for("react.portal"),uw=Symbol.for("react.recoverable"),bg=Symbol.for("react.optimistic_key");function dw(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:cw,key:i==null?null:i===bg?bg:""+i,children:n,containerInfo:e,implementation:t}}var Oo=lw.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function bl(n,e){if(n==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}dt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=St;dt.browser=function(n){return{$$typeof:uw,_reason:n}};dt.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(wg(299));return dw(n,e,null,t)};dt.flushSync=function(n){var e=Oo.T,t=St.p;try{if(Oo.T=null,St.p=2,n)return n()}finally{Oo.T=e,St.p=t,St.d.f()}};dt.preconnect=function(n,e){typeof n=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,St.d.C(n,e))};dt.prefetchDNS=function(n){typeof n=="string"&&St.d.D(n)};dt.preinit=function(n,e){if(typeof n=="string"&&e&&typeof e.as=="string"){var t=e.as,i=bl(t,e.crossOrigin),r=typeof e.integrity=="string"?e.integrity:void 0,s=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;t==="style"?St.d.S(n,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:i,integrity:r,fetchPriority:s}):t==="script"&&St.d.X(n,{crossOrigin:i,integrity:r,fetchPriority:s,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};dt.preinitModule=function(n,e){if(typeof n=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var t=bl(e.as,e.crossOrigin);St.d.M(n,{crossOrigin:t,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}}else e==null&&St.d.M(n)};dt.preload=function(n,e){if(typeof n=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var t=e.as,i=bl(t,e.crossOrigin);St.d.L(n,t,{crossOrigin:i,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};dt.preloadModule=function(n,e){if(typeof n=="string")if(e){var t=bl(e.as,e.crossOrigin);St.d.m(n,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:t,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}else St.d.m(n)};dt.requestFormReset=function(n){St.d.r(n)};dt.unstable_batchedUpdates=function(n,e){return n(e)};dt.useFormState=function(n,e,t){return Oo.H.useFormState(n,e,t)};dt.useFormStatus=function(){return Oo.H.useHostTransitionStatus()};dt.version="19.3.1"});var ud=ss((XN,Tg)=>{"use strict";function Eg(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Eg)}catch(n){console.error(n)}}Eg(),Tg.exports=Mg()});var Ag=ss(wl=>{"use strict";var fw=Symbol.for("react.transitional.element"),hw=Symbol.for("react.fragment");function Cg(n,e,t){var i=null;if(t!==void 0&&(i=""+t),e.key!==void 0&&(i=""+e.key),"key"in e){t={};for(var r in e)r!=="key"&&(t[r]=e[r])}else t=e;return e=t.ref,{$$typeof:fw,type:n,key:i,ref:e!==void 0?e:null,props:t}}wl.Fragment=hw;wl.jsx=Cg;wl.jsxs=Cg});var ie=ss((jN,Rg)=>{"use strict";Rg.exports=Ag()});function hr(n){return!!n}function dm(){return["NOD","E_EN","V"].join("")}var fm=()=>["e","nv"].join(""),tn=()=>{let n=typeof window<"u"&&window.remotion_isPlayer,e=typeof window<"u"&&typeof window.process<"u"&&typeof window.process.env<"u"&&(window.process[fm()][dm()]==="test"||window.process[fm()][dm()]==="production"&&typeof window<"u"&&typeof window.remotion_puppeteerTimeout<"u"),t=typeof window<"u"&&window.remotion_isStudio,i=typeof window<"u"&&window.remotion_isReadOnlyStudio;return{isStudio:t,isRendering:e,isPlayer:n,isReadOnlyStudio:i,isClientSideRendering:!1}},Ou="remotion-date:",Ao="remotion-file:",ib=({data:n,indent:e,staticBase:t})=>{let i=!1,r=!1,s=!1,o=!1;try{return{serializedString:JSON.stringify(n,function(l,c){let u=this[l];return u instanceof Date?(i=!0,`${Ou}${u.toISOString()}`):u instanceof Map?(s=!0,c):u instanceof Set?(o=!0,c):typeof u=="string"&&t!==null&&t!==""&&u.startsWith(t)?(r=!0,`${Ao}${u.replace(t+"/","")}`):c},e),customDateUsed:i,customFileUsed:r,mapUsed:s,setUsed:o}}catch(a){throw new Error("Could not serialize the passed input props to JSON: "+a.message)}},Vu=n=>{let e=n.replace(Ao,""),t=e;try{t=e.split("/").map(decodeURIComponent).join("/")}catch{}let i=window.remotion_staticFiles?.find(r=>r.name===t);return i?i.src:`${window.remotion_staticBase}/${e}`},zu=n=>JSON.parse(n,(e,t)=>typeof t=="string"&&t.startsWith(Ou)?new Date(t.replace(Ou,"")):typeof t=="string"&&t.startsWith(Ao)?Vu(t):t),rb=n=>zu(ib({data:n,indent:2,staticBase:window.remotion_staticBase}).serializedString),hl=n=>tn().isStudio?rb(n):n,Hu=(n,e,t)=>{if(n!=null){if(typeof n!="object")throw new Error(`"${e}" must be an object, but you passed a value of type ${typeof n}`);if(Array.isArray(n))throw new Error(`"${e}" must be an object, an array was passed ${t?`for composition "${t}"`:""}`)}};function pr(n,e,t){if(typeof n!="number")throw new Error(`The "${e}" prop ${t} must be a number, but you passed a value of type ${typeof n}`);if(isNaN(n))throw new TypeError(`The "${e}" prop ${t} must not be NaN, but is NaN.`);if(!Number.isFinite(n))throw new TypeError(`The "${e}" prop ${t} must be finite, but is ${n}.`);if(n%1!==0)throw new TypeError(`The "${e}" prop ${t} must be an integer, but is ${n}.`);if(n<=0)throw new TypeError(`The "${e}" prop ${t} must be positive, but got ${n}.`)}function ni(n,e){let{allowFloats:t,component:i}=e;if(typeof n>"u")throw new Error(`The "durationInFrames" prop ${i} is missing.`);if(typeof n!="number")throw new Error(`The "durationInFrames" prop ${i} must be a number, but you passed a value of type ${typeof n}`);if(n<=0)throw new TypeError(`The "durationInFrames" prop ${i} must be positive, but got ${n}.`);if(!Number.isFinite(n))throw new TypeError(`The "durationInFrames" prop ${i} must be finite, but got ${n}.`);if(!t&&n%1!==0)throw new TypeError(`The "durationInFrames" prop ${i} must be an integer, but got ${n}.`)}function Ro(n,e,t){if(typeof n!="number")throw new Error(`"fps" must be a number, but you passed a value of type ${typeof n} ${e}`);if(!Number.isFinite(n))throw new Error(`"fps" must be a finite, but you passed ${n} ${e}`);if(isNaN(n))throw new Error(`"fps" must not be NaN, but got ${n} ${e}`);if(n<=0)throw new TypeError(`"fps" must be positive, but got ${n} ${e}`);if(t&&n>50)throw new TypeError("The FPS for a GIF cannot be higher than 50. Use the --every-nth-frame option to lower the FPS: https://remotion.dev/docs/render-as-gif")}var Pm="The delayRender was called:",Nm="Retries left: ",Lm="- Rendering the frame will be retried.",Fm="handle was cleared after",pl=!1,ds=n=>n??pl,Dm=pl?2:0;var fs=1/0,Om={captions:{type:"remotion-captions",default:void 0,description:"Captions",keyframable:!1}},Vt={"style.transformOrigin":{type:"transform-origin",step:1,default:"50% 50%",description:"Origin"},"style.translate":{type:"translate",step:1,default:"0px 0px",description:"Offset"},"style.scale":{type:"scale",max:100,step:.01,default:1,description:"Scale",defaultKeyframeOutput:"perceptual-scale"},"style.rotate":{type:"rotation-css",step:1,default:"0deg",description:"Rotation"},"style.opacity":{type:"number",min:0,max:1,step:.01,default:1,description:"Opacity",hiddenFromList:!1}},Um=Vt,hs={"style.color":{type:"color",default:void 0,description:"Color"},"style.fontFamily":{type:"font-family",default:void 0,description:"Font family",keyframable:!1},"style.fontSize":{type:"number",default:void 0,min:0,step:1,description:"Font size",hiddenFromList:!1},"style.lineHeight":{type:"number",default:void 0,min:0,step:.05,description:"Line height",hiddenFromList:!1},"style.fontWeight":{type:"font-weight",default:400,description:"Font weight"},"style.fontStyle":{type:"enum",default:"normal",description:"Font style",variants:{normal:{},italic:{},oblique:{}}},"style.textAlign":{type:"enum",default:"left",description:"Text align",variants:{left:{},center:{},right:{},justify:{},start:{},end:{}}},"style.letterSpacing":{type:"number",default:void 0,step:.1,description:"Letter spacing",hiddenFromList:!1}},In={"style.borderWidth":{type:"number",default:void 0,min:0,step:1,description:"Border width",hiddenFromList:!1},"style.borderStyle":{type:"enum",default:"none",description:"Border style",variants:{none:{},hidden:{},solid:{},dashed:{},dotted:{},double:{},groove:{},ridge:{},inset:{},outset:{}}},"style.borderColor":{type:"color",default:void 0,description:"Border color"}},Pn={"style.borderRadius":{type:"number",default:0,min:0,step:1,description:"Border radius",hiddenFromList:!1,keyframable:!0},"style.borderTopLeftRadius":{type:"number",default:0,min:0,step:1,description:"Top left radius",hiddenFromList:!1},"style.borderTopRightRadius":{type:"number",default:0,min:0,step:1,description:"Top right radius",hiddenFromList:!1},"style.borderBottomRightRadius":{type:"number",default:0,min:0,step:1,description:"Bottom right radius",hiddenFromList:!1},"style.borderBottomLeftRadius":{type:"number",default:0,min:0,step:1,description:"Bottom left radius",hiddenFromList:!1}},Nn={"style.backgroundColor":{type:"color",default:"transparent",description:"Color"}},sb={color:{type:"color",default:void 0,description:"Current color"}},ml={...sb,stroke:{type:"color",default:"none",description:"Stroke"},strokeWidth:{type:"number",default:1,description:"Stroke width",min:0,step:1,hiddenFromList:!1}},Io={fill:{type:"color",default:void 0,description:"Fill"},...ml},ps={children:{type:"string",default:"",description:"Text",keyframable:!1}},gl={premountFor:{type:"number",default:void 0,description:"Premount For",min:0,step:1,hiddenFromList:!1,keyframable:!1},postmountFor:{type:"number",default:0,min:0,step:1,hiddenFromList:!0,keyframable:!1}},km={...gl},Ln={cropLeft:{type:"number",default:0,description:"Crop left",min:0,max:1,step:.01,hiddenFromList:!1,keyframable:!0},cropRight:{type:"number",default:0,description:"Crop right",min:0,max:1,step:.01,hiddenFromList:!1,keyframable:!0},cropTop:{type:"number",default:0,description:"Crop top",min:0,max:1,step:.01,hiddenFromList:!1,keyframable:!0},cropBottom:{type:"number",default:0,description:"Crop bottom",min:0,max:1,step:.01,hiddenFromList:!1,keyframable:!0}},Gu=Ln,Wu={...Gu,...Vt,...Nn,...In,...Pn},Po={type:"boolean",default:!1,description:"Hidden"},qu={type:"hidden"},vl={type:"hidden"},Bm=n=>({name:vl,...n}),ms={type:"number",default:void 0,min:1,step:1,hiddenFromList:!0},No={type:"number",default:0,step:1,hiddenFromList:!0},_l={type:"number",default:0,min:0,step:1,hiddenFromList:!0},gs={from:{...No,description:"From",hiddenFromList:!1,keyframable:!1},durationInFrames:{...ms,description:"Duration",hiddenFromList:!1,keyframable:!1},trimBefore:{..._l,description:"Trim before",hiddenFromList:!1,keyframable:!1}},Vm={type:"number",default:void 0,min:1,step:1,hiddenFromList:!0},zm={type:"boolean",default:!1,description:"Loop",keyframable:!1},Lo={type:"number",default:null,step:1,hiddenFromList:!0},Hm={type:"number",default:1,min:.01,step:.1,description:"Playback rate",hiddenFromList:!1,keyframable:!1},Fn={durationInFrames:ms,from:No,trimBefore:_l,playbackRate:Hm,freeze:Lo,hidden:Po,name:vl,showInTimeline:qu},$u={durationInFrames:ms,from:No,trimBefore:_l,freeze:Lo,hidden:Po,name:vl,showInTimeline:qu},Ei={...Fn,layout:{type:"enum",default:"absolute-fill",description:"Layout",variants:{"absolute-fill":Wu,none:{}}}},ob={durationInFrames:ms,trimBefore:_l,playbackRate:Hm,freeze:Lo,hidden:Po,name:vl,showInTimeline:qu},Gm={...ob,layout:Ei.layout},Wm={...Ei,layout:{...Ei.layout,default:"none"}},Mi=(n,e)=>{if(typeof n=="number")return n;if(n.type==="literal")return n.value;if(n.type==="binary"){let i=Mi(n.left,e),r=Mi(n.right,e);switch(n.operator){case"+":return i+r;case"-":return i-r;case"*":return i*r;case"/":return i/r;default:throw new Error("Unknown source expression operator")}}let t=n.binding.type==="constant"?n.binding.value:e?.[n.binding.field]??NaN;return n.type==="video-config-multiplication"?t*n.multiplier:n.type==="video-config-subtraction"?t-n.subtrahend:t},hm=new WeakMap,qm=(n,e,t)=>{let i=(t?"callback:":"")+(e===null?"":`${e.durationInFrames}:${e.fps}:${e.width}:${e.height}`),r=hm.get(n)??new Map,s=r.get(i);if(s)return s;let o=Object.fromEntries(Object.entries(n).map(([a,l])=>{if(l.status==="computed")return[a,l];if(!t&&l.status==="keyframed"&&l.keyframeSyntax==="frame-callback")return[a,{status:"computed"}];let c=l.keyframeDisplayOffsetAdjustment===null?null:Mi(l.keyframeDisplayOffsetAdjustment,e),u=Mi(l.keyframePlaybackRateAdjustment??1,e);if(c!==null&&!Number.isFinite(c)||!Number.isFinite(u)||u<=0)return[a,{status:"computed"}];let d={keyframeDisplayOffsetAdjustment:c,...l.keyframePlaybackRateAdjustment===void 0?{}:{keyframePlaybackRateAdjustment:u}};if(l.status==="static"){let h=l.numericExpression===void 0?l.codeValue:Mi(l.numericExpression,e);return[a,l.numericExpression!==void 0&&!Number.isFinite(h)?{status:"computed"}:{...l,...d,codeValue:h}]}let f=l.keyframes.map(h=>({...h,frame:Mi(h.frame,e)}));return f.some((h,m)=>!Number.isFinite(h.frame)||m>0&&h.frame<=f[m-1].frame)?[a,{status:"computed"}]:[a,{...l,keyframeSyntax:l.keyframeSyntax??"expression",...d,keyframes:f}]}));return r.set(i,o),r.size>8&&r.delete(r.keys().next().value),hm.set(n,r),o},Fo=(n,e)=>qm(n,e,!1),Xu=(n,e)=>qm(n,e,!0),Yu=({schema:n,key:e,value:t})=>{let i=n[e];if(!i)throw new Error("Key "+JSON.stringify(e)+" not found in schema");if(typeof t!="string")throw new Error("Value must be a string, but is "+JSON.stringify(t));if(i.type!=="enum")throw new Error("Key "+JSON.stringify(e)+" is not an enum");if(!i.variants[t])throw new Error("Value for "+JSON.stringify(e)+" must be one of "+Object.keys(i.variants).map(a=>JSON.stringify(a)).join(", ")+", got "+JSON.stringify(t));let s=Object.keys(i.variants).filter(a=>a!==t),o=new Set;for(let a of s){let l=i.variants[a],c=Object.keys(l);for(let u of c)o.add(u)}return[...o]},ab=4,lb=.001,cb=1e-7,ub=10,Eo=11,rl=1/(Eo-1),db=typeof Float32Array=="function";function $m(n,e){return 1-3*e+3*n}function Xm(n,e){return 3*e-6*n}function Ym(n){return 3*n}function fl(n,e,t){return(($m(e,t)*n+Xm(e,t))*n+Ym(e))*n}function jm(n,e,t){return 3*$m(e,t)*n*n+2*Xm(e,t)*n+Ym(e)}function fb({aX:n,_aA:e,_aB:t,mX1:i,mX2:r}){let s,o,a=0,l=e,c=t;do o=l+(c-l)/2,s=fl(o,i,r)-n,s>0?c=o:l=o;while(Math.abs(s)>cb&&++a<ub);return o}function hb(n,e,t,i){let r=e;for(let s=0;s<ab;++s){let o=jm(r,t,i);if(o===0)return r;let a=fl(r,t,i)-n;r-=a/o}return r}function ju(n,e,t,i){if(!(n>=0&&n<=1&&t>=0&&t<=1))throw new Error("bezier x values must be in [0, 1] range");let r=db?new Float32Array(Eo):new Array(Eo);if(n!==e||t!==i)for(let o=0;o<Eo;++o)r[o]=fl(o*rl,n,t);function s(o){let a=0,l=1,c=Eo-1;for(;l!==c&&r[l]<=o;++l)a+=rl;--l;let u=(o-r[l])/(r[l+1]-r[l]),d=a+u*rl,f=jm(d,n,t);return f>=lb?hb(o,d,n,t):f===0?d:fb({aX:o,_aA:a,_aB:a+rl,mX1:n,mX2:t})}return function(o){let a=Math.min(1,Math.max(0,o));return n===e&&t===i?a:a===0?0:a===1?1:fl(s(a),e,i)}}var pb=n=>Math.round(n*1e6)/1e6,mb=new Set(["deg","rad","grad","turn"]),Km=new Set(["%","cap","ch","cm","cqb","cqh","cqi","cqmax","cqmin","cqw","dvh","dvw","em","ex","ic","in","lh","lvh","lvw","mm","pc","pt","px","q","rem","rlh","svh","svw","vb","vh","vi","vmax","vmin","vw"]),yl=/^([+-]?(?:\d+\.?\d*|\.\d+))([a-zA-Z%]+)?$/,Uu=new Set(["left","center","right","top","bottom"]),ls=n=>n==="left"?[{axis:"x",value:{value:0,unit:"%"}}]:n==="right"?[{axis:"x",value:{value:100,unit:"%"}}]:n==="top"?[{axis:"y",value:{value:0,unit:"%"}}]:n==="bottom"?[{axis:"y",value:{value:100,unit:"%"}}]:[{axis:"x",value:{value:50,unit:"%"}},{axis:"y",value:{value:50,unit:"%"}}],xo={value:50,unit:"%"},os=n=>String(pb(n)),To=class extends TypeError{},ku=(n,e)=>{let t=yl.exec(n);if(t===null)throw new To(`Cannot interpolate "${e}" because "${n}" is not a supported scale, translate, or rotate value`);let i=t[2]??null,r=Number(t[1]);if(!Number.isFinite(r))throw new TypeError(`Cannot interpolate "${e}" because "${n}" is not finite`);if(i===null)return{kind:"scale",value:r,unit:null};if(mb.has(i))return{kind:"rotate",value:r,unit:i};if(Km.has(i))return{kind:"translate",value:r,unit:i};throw new TypeError(`Cannot interpolate "${e}" because "${i}" is not a supported translate or rotate unit`)},Zm=({component:n,value:e,allowPercentage:t})=>{let i=yl.exec(n);if(i===null)throw new TypeError(`Cannot interpolate "${e}" because "${n}" is not a supported transform-origin ${t?"length-percentage":"z length"}`);let r=i[2]??null,s=Number(i[1]);if(!Number.isFinite(s))throw new TypeError(`Cannot interpolate "${e}" because "${n}" is not finite`);if(r===null||!Km.has(r)||!t&&r==="%")throw new TypeError(`Cannot interpolate "${e}" because "${n}" is not a supported transform-origin ${t?"length-percentage":"z length"}`);return{value:s,unit:r}},Nu=(n,e)=>{let t=n.toLowerCase();return Uu.has(t)?{type:"keyword",keyword:t}:{type:"length-percentage",parsed:Zm({component:n,value:e,allowPercentage:!0})}},gb=(n,e,t)=>{let i=[];for(let r of ls(n))for(let s of ls(e))r.axis!==s.axis&&i.push(r.axis==="x"?[r.value,s.value]:[s.value,r.value]);if(i.length===0)throw new TypeError(`Cannot interpolate "${t}" because "${n} ${e}" is not a valid transform-origin keyword pair`);return i[0]},vb=(n,e)=>{if(n.length===1){let a=Nu(n[0],e);return a.type==="length-percentage"?[a.parsed,xo]:a.keyword==="top"||a.keyword==="bottom"?[xo,ls(a.keyword)[0].value]:[ls(a.keyword)[0].value,xo]}let t=Nu(n[0],e),i=Nu(n[1],e);if(t.type==="length-percentage"&&i.type==="length-percentage")return[t.parsed,i.parsed];if(t.type==="keyword"&&i.type==="keyword")return gb(t.keyword,i.keyword,e);let r=t.type==="keyword"?t:i.type==="keyword"?i:null,s=t.type==="length-percentage"?t.parsed:i.type==="length-percentage"?i.parsed:null;if(r===null||s===null)throw new Error("Expected a keyword and a length-percentage value");let o=t.type==="keyword";if(r.keyword==="left"||r.keyword==="right"){if(!o)throw new TypeError(`Cannot interpolate "${e}" because horizontal transform-origin keywords must come before a length-percentage value`);return[ls(r.keyword)[0].value,s]}return r.keyword==="top"||r.keyword==="bottom"?[s,ls(r.keyword)[0].value]:o?[xo,s]:[s,xo]},pm=(n,e)=>{let[t,i]=vb(e.slice(0,2),n),r=e[2]===void 0?{value:0,unit:null}:Zm({component:e[2],value:n,allowPercentage:!1});return{kind:"translate",values:[t.value,i.value,r.value,0],units:[t.unit,i.unit,r.unit,null],dimensions:e[2]===void 0?2:3,axisRotation:!1}},_b=n=>{let e=n.trim().split(/\s+/),t=e.length===2?e[0].toLowerCase():null;if(t==="x"||t==="y"||t==="z"){let s=ku(e[1],n);return s.kind!=="rotate"?null:{kind:"rotate",values:t==="x"?[1,0,0,s.value]:t==="y"?[0,1,0,s.value]:[0,0,1,s.value],units:[null,null,null,s.unit],dimensions:4,axisRotation:!0}}if(e.length!==4)return null;let i=e.slice(0,3).map(Number);if(!i.every(Number.isFinite))return null;let r=ku(e[3],n);return r.kind!=="rotate"?null:{kind:"rotate",values:[i[0],i[1],i[2],r.value],units:[null,null,null,r.unit],dimensions:4,axisRotation:!0}},Jm=(n,e)=>{if(typeof n=="number"){if(!Number.isFinite(n))throw new Error(`outputRange must contain only finite numbers, but got [${n}]`);return{kind:"scale",values:[n,n,1,0],units:[null,null,null,null],dimensions:1,axisRotation:!1}}if(e==="transform-origin"){let o=n.trim().split(/\s+/);if(o.length<1||o.length>3||o[0]==="")throw new TypeError(`String outputRange values must contain 1 to 3 components, but got "${n}"`);return pm(n,o)}let t=_b(n);if(t!==null){if(e!==void 0&&e!=="rotate")throw new TypeError(`Cannot interpolate "${n}" as ${e} because it is a rotate value`);return t}let i=n.trim().split(/\s+/);if(i.length<1||i.length>3||i[0]===""){let o=e===void 0&&i.some(a=>!yl.test(a)&&!Uu.has(a.toLowerCase()))?To:TypeError;throw new o(`String outputRange values must contain 1 to 3 components, but got "${n}"`)}if(i.some(o=>Uu.has(o.toLowerCase()))){if(e!==void 0)throw new TypeError(`Cannot interpolate "${n}" as ${e} because it is a transform-origin value`);return pm(n,i)}let r=i.map(o=>ku(o,n)),[{kind:s}]=r;for(let o of r)if(o.kind!==s)throw new TypeError(`Cannot interpolate "${n}" because it mixes ${s} and ${o.kind} values`);if(e!==void 0&&e!==s)throw new TypeError(`Cannot interpolate "${n}" as ${e} because it is a ${s} value`);if(s==="scale"){let o=r[0].value,a=r[1]?.value??o,l=r[2]?.value??1;return{kind:s,values:[o,a,l,0],units:[null,null,null,null],dimensions:r.length,axisRotation:!1}}return{kind:s,values:[r[0].value,r[1]?.value??0,r[2]?.value??0,0],units:[r[0].unit,r[1]?.unit??null,r[2]?.unit??null,null],dimensions:r.length,axisRotation:!1}},yb=({kind:n,values:e,units:t,dimensions:i,axisRotation:r})=>r?`${os(e[0])} ${os(e[1])} ${os(e[2])} ${os(e[3])}${t[3]}`:n==="scale"?e.slice(0,i).map(s=>os(s)).join(" "):e.slice(0,i).map((s,o)=>`${os(s)}${t[o]}`).join(" "),mm=n=>n===0?0:Math.sign(n)*n*n,xb=n=>n===0?0:Math.sign(n)*Math.sqrt(Math.abs(n));function Sb(n,e,t,i){let{extrapolateLeft:r,extrapolateRight:s,easing:o,output:a}=i,l=n,[c,u]=e,[d,f]=t;if(l<c){if(r==="identity")return l;if(r==="clamp")l=c;else if(r==="wrap"){let h=u-c;l=((l-c)%h+h)%h+c}}if(l>u){if(s==="identity")return l;if(s==="clamp")l=u;else if(s==="wrap"){let h=u-c;l=((l-c)%h+h)%h+c}}if(d===f)return d;if(l=(l-c)/(u-c),l=o(l),a==="perceptual-scale"){let h=mm(d),m=mm(f);l=xb(l*(m-h)+h)}else l=l*(f-d)+d;return l}function Ku(n,e){let t;for(t=1;t<e.length-1&&!(e[t]>=n);++t);return t-1}var bb=n=>n,wb=n=>n??"linear",Qm=n=>n.remotionShouldExtendRight===!0,Bu=({easing:n,segmentIndex:e})=>n===void 0?bb:typeof n=="function"?n:n[e],gm=({input:n,inputRange:e,outputRange:t,easing:i,extrapolateLeft:r,extrapolateRight:s,output:o})=>Sb(n,e,t,{easing:i,extrapolateLeft:r,extrapolateRight:n>e[1]&&s==="clamp"&&Qm(i)?"extend":s,output:o}),Zu=({input:n,inputRange:e,options:t})=>{let i=t?.posterize===void 0?n:Math.floor(n/t.posterize)*t.posterize,r=e[0],s=e[e.length-1];if(e.length===1||!(i<r&&t?.extrapolateLeft==="wrap"||i>s&&t?.extrapolateRight==="wrap"))return i;let o=s-r;return((i-r)%o+o)%o+r},Do=({input:n,inputRange:e,outputRange:t,options:i})=>{let r=wb(i?.output);if(e.length===1)return t[0];let s=i?.easing,o="extend";i?.extrapolateLeft!==void 0&&(o=i.extrapolateLeft);let a="extend";i?.extrapolateRight!==void 0&&(a=i.extrapolateRight);let l=Zu({input:n,inputRange:e,options:i??null}),c=Ku(l,e),u=Bu({easing:s,segmentIndex:c}),d=gm({input:l,inputRange:[e[c],e[c+1]],outputRange:[t[c],t[c+1]],easing:u,extrapolateLeft:o,extrapolateRight:a,output:r});for(let f=0;f<c;f++){let h=Bu({easing:s,segmentIndex:f});if(!Qm(h))continue;let m=e[f+1];if(l<=m)continue;let p=gm({input:l,inputRange:[e[f],m],outputRange:[t[f],t[f+1]],easing:h,extrapolateLeft:o,extrapolateRight:"extend",output:r});d+=p-t[f+1]}return d},Mb=({input:n,inputRange:e,outputRange:t,options:i,outputType:r})=>{let s=t.map(m=>Jm(m,r)),o=s.some(m=>m.axisRotation),a=Zu({input:n,inputRange:e,options:i??null}),l=e.length===1?0:Ku(a,e),c=o?s.map((m,p)=>{if(m.kind!=="rotate"||m.axisRotation)return m;if(m.dimensions!==1)throw new TypeError("Cannot interpolate a multi-angle rotate value with an axis rotation");let g=m.values[0]===0?p===0?s.find(v=>v.axisRotation):p===s.length-1?[...s].reverse().find(v=>v.axisRotation):p===l?s[p+1]:p===l+1?s[p-1]:void 0:void 0,y=g?.axisRotation?g.values:[0,0,1];return{kind:"rotate",values:[y[0],y[1],y[2],m.values[0]],units:[null,null,null,m.units[0]],dimensions:4,axisRotation:!0}}):s,u=c[0]?.kind;if(u===void 0)throw new Error("outputRange must have at least 1 element");for(let m of c)if(m.kind!==u)throw new TypeError(`Cannot interpolate ${u} values with ${m.kind} values`);let d=Math.max(...c.map(m=>m.dimensions)),f=[null,null,null,null];if(u!=="scale"){for(let m=0;m<d;m++)if(!(o&&m<3)){for(let p of c){let g=p.units[m];if(g!==null){if(f[m]===null){f[m]=g;continue}if(f[m]!==g)throw new TypeError(`Cannot interpolate ${u} values with different units on axis ${m+1}: ${f[m]} and ${g}`)}}if(f[m]===null)throw new TypeError(`Cannot interpolate ${u} values because axis ${m+1} has no unit`)}}let h=[0,0,0,0];for(let m=0;m<d;m++)h[m]=Do({input:n,inputRange:e,outputRange:c.map(p=>p.values[m]),options:i});return yb({kind:u,values:h,units:f,dimensions:d,axisRotation:o})},Eb=({input:n,inputRange:e,outputRange:t,options:i})=>{let r=t.map(s=>{if(typeof s=="string"){let l=s.toLowerCase();if(l==="normal")return 400;if(l==="bold")return 700}let o=typeof s=="string"?yl.exec(s):null,a=typeof s=="number"?s:o!==null&&o[2]===void 0?Number(o[1]):Number.NaN;if(!Number.isFinite(a)||a<1||a>1e3)throw new TypeError(`Cannot interpolate font weight "${s}". Expected "normal", "bold", or a number between 1 and 1000`);return a});return Do({input:n,inputRange:e,outputRange:r,options:i})},vm=({input:n,inputRange:e,outputRange:t,options:i})=>{if(e.length===1)return t[0];for(let l=0;l<e.length-1;l++)if(Bu({easing:i?.easing,segmentIndex:l})!==fr.step1)throw new TypeError(typeof t[0]=="boolean"?"Booleans can only be interpolated using Easing.step1":"Non-numeric strings can only be interpolated using Easing.step1");let r=Zu({input:n,inputRange:e,options:i??null}),s=e[0],o=e[e.length-1];if(r<s){if(i?.extrapolateLeft==="identity")throw new TypeError(typeof t[0]=="boolean"?'extrapolateLeft: "identity" is not supported for booleans':'extrapolateLeft: "identity" is not supported for non-numeric strings');return t[0]}if(r>o){if(i?.extrapolateRight==="identity")throw new TypeError(typeof t[0]=="boolean"?'extrapolateRight: "identity" is not supported for booleans':'extrapolateRight: "identity" is not supported for non-numeric strings');return t[t.length-1]}let a=Ku(r,e);return r>=e[a+1]?t[a+1]:t[a]},Tb=n=>{let e=n[0]?.length;if(e===void 0)throw new Error("outputRange must have at least 1 element");if(e===0)throw new TypeError("outputRange tuples must contain at least 1 number");for(let t of n){if(t.length!==e)throw new TypeError(`outputRange tuples must all have the same length, but got ${e} and ${t.length}`);for(let i of t)if(typeof i!="number"||!Number.isFinite(i))throw new TypeError(`outputRange tuples must contain only finite numbers, but got [${t.join(",")}]`)}return e},Cb=({input:n,inputRange:e,outputRange:t,options:i})=>{let r=Tb(t);return new Array(r).fill(!0).map((s,o)=>Do({input:n,inputRange:e,outputRange:t.map(a=>a[o]),options:i}))};function Ab(n){for(let e=1;e<n.length;++e)if(!(n[e]>n[e-1]))throw new Error(`inputRange must be strictly monotonically increasing but got [${n.join(",")}]`)}function _m(n,e){if(e.length<1)throw new Error(n+" must have at least 1 element");for(let t of e){if(typeof t!="number")throw new Error(`${n} must contain only numbers`);if(!Number.isFinite(t))throw new Error(`${n} must contain only finite numbers, but got [${e.join(",")}]`)}}function eg(n,e){if(n===void 0||typeof n=="function")return;let t=e-1;if(n.length!==t)throw new Error(`When easing is an array, it must have one entry per segment between keyframes (length inputRange.length - 1 = ${t}), but got length ${n.length}`);for(let i=0;i<n.length;i++)if(typeof n[i]!="function")throw new Error(`easing[${i}] must be a function`)}function tg(n){if(n!==void 0&&(typeof n!="number"||!Number.isFinite(n)||n<=0))throw new Error(`posterize must be a positive finite number, but got ${n}`)}function Rb(n){if(!(n===void 0||n==="linear"||n==="perceptual-scale"))throw new Error(`output must be "linear" or "perceptual-scale", but got ${String(n)}`)}function Ib(n){if(!(n===void 0||n==="font-weight"||n==="scale"||n==="translate"||n==="rotate"||n==="transform-origin"))throw new Error(`outputType must be "font-weight", "scale", "translate", "rotate", or "transform-origin", but got ${String(n)}`)}function vs(n,e,t,i){if(typeof n>"u")throw new Error("input can not be undefined");if(typeof e>"u")throw new Error("inputRange can not be undefined");if(typeof t>"u")throw new Error("outputRange can not be undefined");if(e.length!==t.length)throw new Error("inputRange ("+e.length+") and outputRange ("+t.length+") must have the same length");if(_m("inputRange",e),Ab(e),eg(i?.easing,e.length),tg(i?.posterize),Rb(i?.output),Ib(i?.outputType),typeof n!="number")throw new TypeError("Cannot interpolate an input which is not a number");if(!Array.isArray(t))throw new Error("outputRange must contain only numbers");let r=i?.outputType;if(t.some(o=>typeof o=="boolean")){if(!t.every(o=>typeof o=="boolean"))throw new TypeError("Boolean outputRange must contain only booleans");if(r!==void 0)throw new TypeError("Boolean outputRange cannot use outputType");return vm({input:n,inputRange:e,outputRange:t,options:i})}if(r==="font-weight"){if(!t.every(o=>typeof o=="number"||typeof o=="string"))throw new TypeError("Font weight outputRange must contain only numbers or strings");return Eb({input:n,inputRange:e,outputRange:t,options:i})}let s=t.some(o=>typeof o=="string");if(r!==void 0&&r!=="scale"&&!s)throw new TypeError(`${r} outputRange must contain strings with the appropriate CSS units`);if(s){if(!t.every(o=>typeof o=="string"||typeof o=="number"))throw new TypeError("outputRange must contain only numbers, or supported scale, translate, and rotate strings");try{return Mb({input:n,inputRange:e,outputRange:t,options:i,outputType:r})}catch(o){if(!t.every(l=>typeof l=="string")||!t.some(l=>{try{return Jm(l,r),!1}catch(c){return c instanceof To}}))throw o;return vm({input:n,inputRange:e,outputRange:t,options:i})}}if(t.every(o=>Array.isArray(o)))return Cb({input:n,inputRange:e,outputRange:t,options:i});if(!t.every(o=>typeof o=="number"))throw new TypeError("outputRange must contain only numbers, numeric tuples, or supported scale, translate, and rotate strings");return _m("outputRange",t),Do({input:n,inputRange:e,outputRange:t,options:i})}var ng=({inputRange:n,outputRange:e,options:t})=>(vs(n[0],n,e,t),i=>Do({input:i,inputRange:n,outputRange:e,options:t})),Pb=({allowFloats:n,durationInFrames:e,frame:t})=>{if(typeof t>"u")throw new TypeError('Argument missing for parameter "frame"');if(typeof t!="number")throw new TypeError(`Argument passed for "frame" is not a number: ${t}`);if(!Number.isFinite(t))throw new RangeError(`Frame ${t} is not finite`);if(t%1!==0&&!n)throw new RangeError(`Argument for frame must be an integer, but got ${t}`);if(t<0&&t<-e)throw new RangeError(`Cannot use frame ${t}: Duration of composition is ${e}, therefore the lowest frame that can be rendered is ${-e}`);if(t>e-1)throw new RangeError(`Cannot use frame ${t}: Duration of composition is ${e}, therefore the highest frame that can be rendered is ${e-1}`)},Nb=n=>{if(!(typeof n>"u")){if(typeof n!="number")throw new TypeError(`A "duration" of a spring must be a "number" but is "${typeof n}"`);if(Number.isNaN(n))throw new TypeError('A "duration" of a spring is NaN, which it must not be');if(!Number.isFinite(n))throw new TypeError('A "duration" of a spring must be finite, but is '+n);if(n<=0)throw new TypeError('A "duration" of a spring must be positive, but is '+n)}},sl={damping:10,mass:1,stiffness:100,overshootClamping:!1},Lu={};function ym({animation:n,now:e,config:t}){let{toValue:i,lastTimestamp:r,current:s,velocity:o}=n,a=Math.min(e-r,64);if(t.damping<=0)throw new Error("Spring damping must be greater than 0, otherwise the spring() animation will never end, causing an infinite loop.");let l=t.damping,c=t.mass,u=t.stiffness,d=[i,r,s,o,l,c,u,e].join("-");if(Lu[d])return Lu[d];let f=-o,h=i-s,m=l/(2*Math.sqrt(u*c)),p=Math.sqrt(u/c),g=p*Math.sqrt(1-m**2),y=a/1e3,v=Math.sin(g*y),_=Math.cos(g*y),S=Math.exp(-m*p*y),x=S*(v*((f+m*p*h)/g)+h*_),b=i-x,w=m*p*x-S*(_*(f+m*p*h)-g*h*v),M=Math.exp(-p*y),T=i-M*(h+(f+p*h)*y),C=M*(f*(y*p-1)+y*h*p*p),R={toValue:i,prevPosition:s,lastTimestamp:e,current:m<1?b:T,velocity:m<1?w:C};return Lu[d]=R,R}var ol={};function ig({frame:n,fps:e,config:t={}}){let s={damping:t.damping??sl.damping,mass:t.mass??sl.mass,stiffness:t.stiffness??sl.stiffness,overshootClamping:t.overshootClamping??sl.overshootClamping},o=[e,s.damping,s.mass,s.overshootClamping,s.stiffness].join("-"),a=`${n}-${o}`;if(ol[a])return ol[a];let l=Math.max(0,n),c=Math.ceil(l)-1,u=c>=0?ol[`${c}-${o}`]:void 0,d=u??{lastTimestamp:0,current:0,toValue:1,velocity:0,prevPosition:0},f=l%1,h=u?c+1:0;for(let m=h;m<=Math.floor(l);m++){let p=m/e*1e3;d=ym({animation:d,now:p,config:s})}return f>0&&(d=ym({animation:d,now:l/e*1e3,config:s})),ol[a]=d,d}var Fu=new Map;function Ju({fps:n,config:e={},threshold:t=.005}){if(typeof t!="number")throw new TypeError(`threshold must be a number, got ${t} of type ${typeof t}`);if(t===0)return 1/0;if(t===1)return 0;if(isNaN(t))throw new TypeError("Threshold is NaN");if(!Number.isFinite(t))throw new TypeError("Threshold is not finite");if(t<0)throw new TypeError("Threshold is below 0");let i=[n,e.damping,e.mass,e.overshootClamping,e.stiffness,t].join("-");if(Fu.has(i))return Fu.get(i);Ro(n,"to the measureSpring() function",!1);let r=0,s=0,o=()=>ig({fps:n,frame:r,config:e}),a=o(),l=()=>Math.abs(a.current-a.toValue),c=l();for(;c>=t;)r++,a=o(),c=l();s=r;for(let u=0;u<20;u++)r++,a=o(),c=l(),c>=t&&(u=0,s=r+1);return Fu.set(i,s),s}function Co({frame:n,fps:e,config:t={},from:i=0,to:r=1,durationInFrames:s,durationRestThreshold:o,delay:a=0,reverse:l=!1}){Nb(s),Pb({frame:n,durationInFrames:1/0,allowFloats:!0}),Ro(e,"to spring()",!1);let c=l||typeof s<"u",u=c?Ju({fps:e,config:t,threshold:o}):void 0,d=c?{get:()=>u}:{get:()=>{throw new Error("did not calculate natural duration, this is an error with Remotion. Please report")}},h=(l?(s??d.get())-n:n)+(l?a:-a),m=s===void 0?h:h/(s/d.get());if(s&&h>s)return r;let p=ig({fps:e,frame:m,config:t}),g=t.overshootClamping?Math.min(p.current,1):p.current;return i===0&&r===1?g:vs(g,[0,1],[i,r])}var xm=n=>Math.min(1,Math.max(0,n)),So=30,Sm=null,fr=class n{static step0(e){return e>0?1:0}static step1(e){return e>=1?1:0}static linear(e){return e}static ease(e){return Sm??=n.bezier(.42,0,1,1),Sm(e)}static quad(e){return e*e}static cubic(e){return e*e*e}static poly(e){return t=>t**e}static sin(e){return 1-Math.cos(e*Math.PI/2)}static circle(e){let t=xm(e);return 1-Math.sqrt(1-t*t)}static exp(e){return 2**(10*(e-1))}static elastic(e=1){let t=e*Math.PI;return i=>1-Math.cos(i*Math.PI/2)**3*Math.cos(i*t)}static back(e=1.70158){return t=>t*t*((e+1)*t-e)}static spring({allowTail:e=!1,durationRestThreshold:t,...i}={}){return Object.assign(s=>s<=0?0:!e&&s>=1?1:Co(e?{fps:So,frame:s*Ju({fps:So,config:i,threshold:t}),config:i}:{fps:So,frame:s*So,config:i,durationInFrames:So,durationRestThreshold:t}),{remotionShouldExtendRight:e})}static bounce(e){let t=xm(e);if(t<1/2.75)return 7.5625*t*t;if(t<2/2.75){let r=t-.5454545454545454;return 7.5625*r*r+.75}if(t<2.5/2.75){let r=t-.8181818181818182;return 7.5625*r*r+.9375}let i=t-2.625/2.75;return 7.5625*i*i+.984375}static bezier(e,t,i,r){return ju(e,t,i,r)}static in(e){return e}static out(e){return t=>1-e(1-t)}static inOut(e){return t=>t<.5?e(t*2)/2:1-e((1-t)*2)/2}},yn="[-+]?\\d*\\.?\\d+",al=yn+"%";function ll(...n){return"\\(\\s*("+n.join(")\\s*,\\s*(")+")\\s*\\)"}var cl="(?:none|[-+]?\\d*\\.?\\d+(?:%|deg|rad|grad|turn)?)";function bo(n){return new RegExp(n+"\\(\\s*("+cl+")\\s+("+cl+")\\s+("+cl+")(?:\\s*\\/\\s*("+cl+"))?\\s*\\)")}var xt={rgb:void 0,rgba:void 0,hsl:void 0,hsla:void 0,hex3:void 0,hex4:void 0,hex5:void 0,hex6:void 0,hex8:void 0,oklch:void 0,oklab:void 0,lab:void 0,lch:void 0,hwb:void 0};function Lb(){return xt.rgb===void 0&&(xt.rgb=new RegExp("rgb"+ll(yn,yn,yn)),xt.rgba=new RegExp("rgba"+ll(yn,yn,yn,yn)),xt.hsl=new RegExp("hsl"+ll(yn,al,al)),xt.hsla=new RegExp("hsla"+ll(yn,al,al,yn)),xt.hex3=/^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,xt.hex4=/^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,xt.hex6=/^#([0-9a-fA-F]{6})$/,xt.hex8=/^#([0-9a-fA-F]{8})$/,xt.oklch=bo("oklch"),xt.oklab=bo("oklab"),xt.lab=bo("lab"),xt.lch=bo("lch"),xt.hwb=bo("hwb")),xt}function cs(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*(2/3-t)*6:n}function bm(n,e,t){let i=t<.5?t*(1+e):t+e-t*e,r=2*t-i,s=cs(r,i,n+1/3),o=cs(r,i,n),a=cs(r,i,n-1/3);return Math.round(s*255)<<24|Math.round(o*255)<<16|Math.round(a*255)<<8}function as(n){let e=Math.round(Number.parseFloat(n));return e<0?0:e>255?255:e}function wm(n){return(Number.parseFloat(n)%360+360)%360/360}function Mm(n){let e=Number.parseFloat(n);return e<0?0:e>1?255:Math.round(e*255)}function ul(n){let e=Number.parseFloat(n);return e<0?0:e>100?1:e/100}function en(n,e){return n==="none"?0:n.endsWith("%")?Number.parseFloat(n)/100*e:Number.parseFloat(n)}function Du(n){if(n==="none")return 0;let e=Number.parseFloat(n);n.endsWith("grad")?e*=.9:n.endsWith("rad")?e=e*180/Math.PI:n.endsWith("turn")&&(e*=360);let t=e%360;return t<0?(t+360)%360:t}function wo(n){return n===void 0||n==="none"?1:n.endsWith("%")?Math.max(0,Math.min(1,Number.parseFloat(n)/100)):Math.max(0,Math.min(1,Number.parseFloat(n)))}function us(n){return n<=.0031308?12.92*n:1.055*n**(1/2.4)-.055}function dl(n){return Math.max(0,Math.min(1,n))}function Mo(n,e,t,i){let r=Math.round(dl(n)*255),s=Math.round(dl(e)*255),o=Math.round(dl(t)*255),a=Math.round(dl(i)*255);return(r<<24|s<<16|o<<8|a)>>>0}function Em(n,e,t){let i=n+.3963377774*e+.2158037573*t,r=n-.1055613458*e-.0638541728*t,s=n-.0894841775*e-1.291485548*t,o=i*i*i,a=r*r*r,l=s*s*s,c=4.0767416621*o-3.3077115913*a+.2309699292*l,u=-1.2684380046*o+2.6097574011*a-.3413193965*l,d=-.0041960863*o-.7034186147*a+1.707614701*l;return[us(c),us(u),us(d)]}function Tm(n,e,t){let i=.008856451679035631,r=24389/27,s=.95047,o=1,a=1.08883,l=(n+16)/116,c=e/500+l,u=l-t/200,d=c*c*c,f=u*u*u,h=d>i?d:(116*c-16)/r,m=n>r*i?((n+16)/116)**3:n/r,p=f>i?f:(116*u-16)/r,g=h*s,y=m*o,v=p*a,_=3.2404542*g-1.5371385*y-.4985314*v,S=-.969266*g+1.8760108*y+.041556*v,x=.0556434*g-.2040259*y+1.0572252*v;return[us(_),us(S),us(x)]}function Fb(n,e,t){if(e+t>=1){let c=e/(e+t);return[c,c,c]}let i=1,r=0,s=cs(r,i,n+1/3),o=cs(r,i,n),a=cs(r,i,n-1/3),l=1-e-t;return[s*l+e,o*l+e,a*l+e]}var Cm={transparent:0,aliceblue:4042850303,antiquewhite:4209760255,aqua:16777215,aquamarine:2147472639,azure:4043309055,beige:4126530815,bisque:4293182719,black:255,blanchedalmond:4293643775,blue:65535,blueviolet:2318131967,brown:2771004159,burlywood:3736635391,burntsienna:3934150143,cadetblue:1604231423,chartreuse:2147418367,chocolate:3530104575,coral:4286533887,cornflowerblue:1687547391,cornsilk:4294499583,crimson:3692313855,cyan:16777215,darkblue:35839,darkcyan:9145343,darkgoldenrod:3095792639,darkgray:2846468607,darkgreen:6553855,darkgrey:2846468607,darkkhaki:3182914559,darkmagenta:2332068863,darkolivegreen:1433087999,darkorange:4287365375,darkorchid:2570243327,darkred:2332033279,darksalmon:3918953215,darkseagreen:2411499519,darkslateblue:1211993087,darkslategray:793726975,darkslategrey:793726975,darkturquoise:13554175,darkviolet:2483082239,deeppink:4279538687,deepskyblue:12582911,dimgray:1768516095,dimgrey:1768516095,dodgerblue:512819199,firebrick:2988581631,floralwhite:4294635775,forestgreen:579543807,fuchsia:4278255615,gainsboro:3705462015,ghostwhite:4177068031,gold:4292280575,goldenrod:3668254975,gray:2155905279,green:8388863,greenyellow:2919182335,grey:2155905279,honeydew:4043305215,hotpink:4285117695,indianred:3445382399,indigo:1258324735,ivory:4294963455,khaki:4041641215,lavender:3873897215,lavenderblush:4293981695,lawngreen:2096890111,lemonchiffon:4294626815,lightblue:2916673279,lightcoral:4034953471,lightcyan:3774873599,lightgoldenrodyellow:4210742015,lightgray:3553874943,lightgreen:2431553791,lightgrey:3553874943,lightpink:4290167295,lightsalmon:4288707327,lightseagreen:548580095,lightskyblue:2278488831,lightslategray:2005441023,lightslategrey:2005441023,lightsteelblue:2965692159,lightyellow:4294959359,lime:16711935,limegreen:852308735,linen:4210091775,magenta:4278255615,maroon:2147483903,mediumaquamarine:1724754687,mediumblue:52735,mediumorchid:3126187007,mediumpurple:2473647103,mediumseagreen:1018393087,mediumslateblue:2070474495,mediumspringgreen:16423679,mediumturquoise:1221709055,mediumvioletred:3340076543,midnightblue:421097727,mintcream:4127193855,mistyrose:4293190143,moccasin:4293178879,navajowhite:4292783615,navy:33023,oldlace:4260751103,olive:2155872511,olivedrab:1804477439,orange:4289003775,orangered:4282712319,orchid:3664828159,palegoldenrod:4008225535,palegreen:2566625535,paleturquoise:2951671551,palevioletred:3681588223,papayawhip:4293907967,peachpuff:4292524543,peru:3448061951,pink:4290825215,plum:3718307327,powderblue:2967529215,purple:2147516671,rebeccapurple:1714657791,red:4278190335,rosybrown:3163525119,royalblue:1097458175,saddlebrown:2336560127,salmon:4202722047,sandybrown:4104413439,seagreen:780883967,seashell:4294307583,sienna:2689740287,silver:3233857791,skyblue:2278484991,slateblue:1784335871,slategray:1887473919,slategrey:1887473919,snow:4294638335,springgreen:16744447,steelblue:1182971135,tan:3535047935,teal:8421631,thistle:3636451583,tomato:4284696575,turquoise:1088475391,violet:4001558271,wheat:4125012991,white:4294967295,whitesmoke:4126537215,yellow:4294902015,yellowgreen:2597139199};function Db(n){let e=Lb(),t;if(e.hex6&&(t=e.hex6.exec(n)))return Number.parseInt(t[1]+"ff",16)>>>0;if(Cm[n]!==void 0)return Cm[n];if(e.rgb&&(t=e.rgb.exec(n)))return(as(t[1])<<24|as(t[2])<<16|as(t[3])<<8|255)>>>0;if(e.rgba&&(t=e.rgba.exec(n)))return(as(t[1])<<24|as(t[2])<<16|as(t[3])<<8|Mm(t[4]))>>>0;if(e.hex3&&(t=e.hex3.exec(n)))return Number.parseInt(t[1]+t[1]+t[2]+t[2]+t[3]+t[3]+"ff",16)>>>0;if(e.hex8&&(t=e.hex8.exec(n)))return Number.parseInt(t[1],16)>>>0;if(e.hex4&&(t=e.hex4.exec(n)))return Number.parseInt(t[1]+t[1]+t[2]+t[2]+t[3]+t[3]+t[4]+t[4],16)>>>0;if(e.hsl&&(t=e.hsl.exec(n)))return(bm(wm(t[1]),ul(t[2]),ul(t[3]))|255)>>>0;if(e.hsla&&(t=e.hsla.exec(n)))return(bm(wm(t[1]),ul(t[2]),ul(t[3]))|Mm(t[4]))>>>0;if(e.oklch&&(t=e.oklch.exec(n))){let i=en(t[1],1),r=en(t[2],.4),s=Du(t[3]),o=wo(t[4]),a=s*Math.PI/180,[l,c,u]=Em(i,r*Math.cos(a),r*Math.sin(a));return Mo(l,c,u,o)}if(e.oklab&&(t=e.oklab.exec(n))){let i=en(t[1],1),r=en(t[2],.4),s=en(t[3],.4),o=wo(t[4]),[a,l,c]=Em(i,r,s);return Mo(a,l,c,o)}if(e.lab&&(t=e.lab.exec(n))){let i=en(t[1],100),r=en(t[2],125),s=en(t[3],125),o=wo(t[4]),[a,l,c]=Tm(i,r,s);return Mo(a,l,c,o)}if(e.lch&&(t=e.lch.exec(n))){let i=en(t[1],100),r=en(t[2],150),s=Du(t[3]),o=wo(t[4]),a=s*Math.PI/180,[l,c,u]=Tm(i,r*Math.cos(a),r*Math.sin(a));return Mo(l,c,u,o)}if(e.hwb&&(t=e.hwb.exec(n))){let i=Du(t[1]),r=en(t[2],1),s=en(t[3],1),o=wo(t[4]),[a,l,c]=Fb(i/360,r,s);return Mo(a,l,c,o)}throw new Error(`invalid color string ${n} provided`)}var Am=n=>(n>>24&255)/255,Ob=n=>n>>16&255,Ub=n=>n>>8&255,kb=n=>n&255,Bb=(n,e,t,i)=>`rgba(${n}, ${e}, ${t}, ${i})`;function Vb(n){let e=Db(n);return(e<<24|e>>>8)>>>0}var zb=(n,e,t,i)=>{let[r,s,o,a]=[Ob,Ub,kb,Am].map(l=>{let c=vs(n,e,t.map(u=>l(u)),{easing:i?.easing,extrapolateLeft:"clamp",extrapolateRight:"clamp",posterize:i?.posterize});return l===Am?Number(c.toFixed(3)):Math.round(c)});return Bb(r,s,o,a)},rg=(n,e,t,i)=>{if(typeof n>"u")throw new TypeError("input can not be undefined");if(typeof e>"u")throw new TypeError("inputRange can not be undefined");if(typeof t>"u")throw new TypeError("outputRange can not be undefined");if(e.length!==t.length)throw new TypeError("inputRange ("+e.length+" values provided) and outputRange ("+t.length+" values provided) must have the same length");let r=t.map(s=>Vb(s));return zb(n,e,r,i)},Qu=n=>{if(n!=="auto"&&n!=="webgpu"&&n!=="webgl2"&&n!=="2d")throw new TypeError(`preferredEffectBackend must be "auto", "webgpu", "webgl2" or "2d", got ${String(n)}`);return n},Hb=n=>{if(typeof n!="string")throw new TypeError(`The "filename" must be a string, but you passed a value of type ${typeof n}`);if(n.trim()==="")throw new Error("The `filename` must not be empty");if(!n.match(/^([0-9a-zA-Z-!_.*'()/:&$@=;+,?]+)$/))throw new Error('The `filename` must match "/^([0-9a-zA-Z-!_.*\'()/:&$@=;+,?]+)$/". Use forward slashes only, even on Windows.');if(n.startsWith("/")||/^[a-z]:/i.test(n)||n.split("/").includes(".."))throw new Error("The `filename` must be a relative path without `..` segments.")},Gb=n=>{if(typeof n!="string"&&!(n instanceof Uint8Array))throw new TypeError(`The "content" must be a string or Uint8Array, but you passed a value of type ${typeof n}`);if(typeof n=="string"&&n.trim()==="")throw new Error("The `content` must not be empty")},ed=n=>{n.type==="artifact"&&(Hb(n.filename),n.contentType!=="thumbnail"&&Gb(n.content))},xn=n=>typeof window>"u"||n.startsWith("http://")||n.startsWith("https://")||n.startsWith("file://")||n.startsWith("blob:")||n.startsWith("data:")?n:new URL(n,document.baseURI).href,sg=n=>{if(n!=="suspend-when-idle"&&n!=="keep-alive")throw new TypeError(`audioContextMode must be "suspend-when-idle" or "keep-alive", got ${String(n)}`);return n},td=({frame:n,playbackRate:e,startFrom:t})=>vs(n,[-1,t,t+1],[-1,t,t+e]),nd=({fps:n,frame:e,playbackRate:t,startFrom:i})=>{let r=td({frame:e,playbackRate:t,startFrom:i}),s=1e3/n;return r*s/1e3};function Rm(n){let e=n+1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wb(n){let e=0,t=0,i=0;for(e=0;e<n.length;e++)t=n.charCodeAt(e),i=(i<<5)-i+t,i|=0;return i}var xl=(n,e)=>{if(e!==void 0)throw new TypeError("random() takes only one argument");if(n===null)return Math.random();if(typeof n=="string")return Rm(Wb(n));if(typeof n=="number")return Rm(n*1e10);throw new Error("random() argument must be a number or a string")},Im=["h264","h265","vp8","vp9","av1","mp3","aac","wav","prores","h264-mkv","h264-ts","gif"];function og(n,e,t){if(!(typeof n>"u")){if(typeof n!="string")throw new TypeError(`The "${t}" prop ${e} must be a string, but you passed a value of type ${typeof n}.`);if(!Im.includes(n))throw new Error(`The "${t}" prop ${e} must be one of ${Im.join(", ")}, but you passed ${n}.`)}}var ag=({src:n,transparent:e,currentTime:t,toneMapped:i})=>`http://localhost:${window.remotion_proxyPort}/proxy?src=${encodeURIComponent(xn(n))}&time=${encodeURIComponent(Math.max(0,t))}&transparent=${String(e)}&toneMapped=${String(i)}`;var hv=N(B(),1),Gt=N(B(),1),bd=N(ud(),1),pv=N(B(),1),mv=N(ie(),1),gv=N(B(),1),Ed=N(B(),1),ac=N(B(),1),Qd=N(ie(),1),Gn=N(B(),1),wv=N(B(),1),Ev=N(B(),1),cc=N(B(),1),Fi=N(B(),1),Iv=N(ie(),1),dc=N(B(),1),Pv=N(ie(),1),Sr=N(B(),1),Lv=N(ie(),1),Ni=N(B(),1),fc=N(B(),1),Fv=N(B(),1),pc=N(B(),1),Dv=N(B(),1),Cr=N(B(),1),bn=N(B(),1),hi=N(B(),1),Uv=N(ie(),1),Bv=N(ie(),1),Di=N(ie(),1),Wt=N(B(),1),$v=N(B(),1),df=N(B(),1),wn=N(B(),1),Wn=N(B(),1),rn=N(ie(),1),ee=N(B(),1),i_=N(B(),1),Bn=N(B(),1),pi=N(B(),1),qt=N(B(),1),Ve=N(B(),1),Jo=N(B(),1),Vo=N(ie(),1),s_=N(B(),1),o_=N(B(),1),Ld=N(B(),1),h_=N(B(),1),zo=N(ie(),1),g_=N(B(),1),y_=N(B(),1),on=N(B(),1),Ri=N(ie(),1),We=N(B(),1),Dd=N(ie(),1),Z=N(B(),1),un=N(B(),1),di=N(B(),1),M_=N(ie(),1),br=N(B(),1),T_=N(ie(),1),me=N(B(),1),Ms=N(ie(),1),ft=N(ie(),1),U_=N(B(),1),As=N(B(),1),k_=N(B(),1),At=N(B(),1),ye=N(B(),1),V_=N(B(),1),Lf=N(B(),1),Ye=N(ie(),1),J_=N(B(),1),Is=N(ie(),1),Ee=N(B(),1),et=N(B(),1),e0=N(B(),1),mi=N(B(),1),a0=N(B(),1),Dr=N(B(),1),l0=N(ie(),1),Ge=N(B(),1),c0=N(B(),1),Rt=N(B(),1),Mn=N(B(),1),y0=N(B(),1),S0=N(ie(),1),Un=N(ie(),1),M0=N(B(),1),Bs=N(B(),1),wt=N(B(),1),C0=N(ie(),1),fi=N(B(),1),Vn=N(B(),1),Hl=N(ie(),1),I0=N(B(),1),Vs=N(B(),1),P0=N(ie(),1),zs=N(B(),1),F0=N(ie(),1),U0=N(B(),1),lt=N(B(),1),Ui=N(B(),1),ne=N(B(),1),Lc=N(B(),1),Hs=N(B(),1),Sa=N(ie(),1),Gl=N(B(),1),H0=N(B(),1),Ht=N(B(),1),Ls=N(B(),1),li=N(B(),1),Ws=N(B(),1),Pi=N(B(),1),$e=N(B(),1),$0=N(ie(),1),Y0=N(B(),1),j0=N(B(),1),Oc=N(B(),1),qs=N(B(),1),qe=N(B(),1),J0=N(ud(),1),Xo=N(ie(),1),Ke=N(B(),1),Xf=N(ie(),1),ri=N(ie(),1),Mt=N(B(),1),kc=N(B(),1),Ts=N(ie(),1),re=N(B(),1),ry=N(B(),1),Fs=N(ie(),1),Qe=N(ie(),1),Ne=N(B(),1),Cs=N(ie(),1),Hn=N(B(),1),hy=N(ie(),1),Ie=N(B(),1),ai=N(ie(),1),Yn=N(B(),1),sa=N(ie(),1),by=N(B(),1),wy=N(B(),1),at=N(B(),1),Re=N(B(),1),Ey=N(ie(),1),Wo=N(ie(),1),Bi=N(B(),1),Ay=N(ie(),1),Ry=N(B(),1),Py=N(B(),1),Ny=N(B(),1),nn=N(ie(),1),Ly=N(B(),1),Oy=N(B(),1),Hc=N(B(),1),oc=N(ie(),1),eh=N(B(),1),Uy=N(B(),1),ky=N(B(),1),tt=N(B(),1),By=N(ie(),1),be=N(B(),1),Yo=N(ie(),1),_r=N(ie(),1),oe=N(B(),1),_e=N(ie(),1),js=N(B(),1),Zd=N(B(),1),kn=N(ie(),1),Hy=N(B(),1),Ks=N(B(),1),nt=N(B(),1),Gy=N(ie(),1),oi=N(ie(),1),pw=Object.defineProperty,mw=n=>n;function gw(n,e){this[n]=mw.bind(null,e)}var dv=(n,e)=>{for(var t in e)pw(n,t,{get:e[t],enumerable:!0,configurable:!0,set:gw.bind(e,t)})},Sd={};dv(Sd,{clampFrameToCompositionRange:()=>u_,getFrameForComposition:()=>c_,getInitialFrameState:()=>l_,persistCurrentFrame:()=>a_,useAbsoluteTimelinePosition:()=>d_,useBuffering:()=>mf,useIsInsideFreeze:()=>xf,usePlaybackRate:()=>_f,usePlaying:()=>pf,useTimelineContext:()=>Nr,useTimelinePosition:()=>Lr,useTimelinePositionWithOptionalSubscription:()=>yf,useTimelineSeekFrame:()=>EM,useTimelineSetFrameWithoutSeek:()=>f_});var fv={};dv(fv,{OBJECTFIT_CONTAIN_CLASS_NAME:()=>oa,injectCSS:()=>q1,makeDefaultPreviewCSS:()=>$1});if(typeof hv.createContext!="function"){let n=['Remotion requires React.createContext, but it is "undefined".','If you are in a React Server Component, turn it into a client component by adding "use client" at the top of the file.',"","Before:",'  import {useCurrentFrame} from "remotion";',"","After:",'  "use client";','  import {useCurrentFrame} from "remotion";'];throw new Error(n.join(`
`))}var Vi=(0,pv.createContext)(!1),wd=({children:n})=>(0,mv.jsx)(Vi.Provider,{value:!0,children:n}),vw="_remotionCommitMetadata",Md="remotion:commit-order",xr="remotion:commit-registration-error",vv=Symbol.for("remotion.commit-order-observer-installed"),_v=Symbol.for("remotion.commit-registration-observer-failed"),Jd=()=>{if(typeof window>"u")return!1;let n=Reflect.get(window,"__REACT_DEVTOOLS_GLOBAL_HOOK__");return typeof n=="object"&&n!==null&&Reflect.get(n,"isDisabled")!==!0&&Reflect.get(n,vv)===!0&&Reflect.get(n,_v)!==!0},Ig=n=>`${n.type}:${n.id}`,Xl=({name:n,parent:e})=>[e,n].filter(Boolean).join("/"),Er=n=>n,aa=Er((0,gv.createContext)(null).Provider),_w={metadataProp:vw,eventName:Md,installationMarker:vv,failureMarker:_v,registrationErrorEventName:xr},lc=(0,ac.createContext)(!1),yw=({children:n})=>(0,Qd.jsx)(lc.Provider,{value:!0,children:n}),ef=({children:n})=>(0,Qd.jsx)(lc.Provider,{value:!1,children:n}),xw=()=>{if(!ac.default.useContext(lc))throw new Error("This component must be inside a <Series /> component.")},yv=null,Sw=n=>{yv=n},tf=n=>yv?.(n)??n,nf=n=>{let e=Ed.default.Children.toArray(n);if(e.length!==1)return null;let t=e[0];return Ed.default.isValidElement(t)?t.type===ef?nf(t.props.children):typeof t.type!="function"&&typeof t.type!="object"?null:t:null},xv=n=>{let e=nf(n);return e===null?null:tf(e.type)},bw=n=>nf(n)?.props??null,Sv=(0,Gn.createContext)(null),Pg=typeof window>"u"?Gn.useEffect:Gn.useLayoutEffect,ww=(n,e)=>{if(n!==null)return()=>{n.entries.delete(e),n.notifyCommit()}},bv=n=>{let e=(0,Gn.useContext)(Sv),t=(0,Gn.useRef)({});Pg(()=>{e!==null&&(n===null?e.entries.delete(t.current):e.entries.set(t.current,n),e.notifyCommit())},[n,e]),Pg(ww.bind(null,e,t.current),[e])},Mv=(0,wv.createContext)({setError:()=>{},clearError:()=>{}}),Ng=()=>{try{return typeof __webpack_module__>"u"?null:__webpack_module__.hot??null}catch{return null}},Td=class extends Ev.default.Component{state={hasError:!1};hmrStatusHandler=null;static getDerivedStateFromError(){return{hasError:!0}}componentDidCatch(e){this.props.onError(e),this.subscribeToHmrReset()}componentDidMount(){this.state.hasError||this.props.onClear()}componentDidUpdate(e,t){t.hasError&&!this.state.hasError&&this.props.onClear()}componentWillUnmount(){this.unsubscribeFromHmrReset()}subscribeToHmrReset(){if(this.hmrStatusHandler)return;let e=Ng();if(!e)return;let t=i=>{i==="idle"&&(this.unsubscribeFromHmrReset(),this.setState({hasError:!1}))};this.hmrStatusHandler=t,e.addStatusHandler(t)}unsubscribeFromHmrReset(){let e=this.hmrStatusHandler;if(!e)return;this.hmrStatusHandler=null;let t=Ng();t&&t.removeStatusHandler(e)}render(){return this.state.hasError?null:this.props.children}},Tv=n=>`asset:${n}`,Cv={compositions:[],folders:[],currentCompositionMetadata:null,currentAssetMetadata:null,canvasContent:null},Tr=(0,cc.createContext)(Cv),uc=(0,cc.createContext)({current:Cv}),rf=(0,cc.createContext)({setCanvasContent:()=>{},setCurrentAssetMetadata:()=>{},onlyRenderComposition:null}),Av=()=>/^([a-zA-Z0-9-\u4E00-\u9FFF])+$/g,Rv=n=>n.match(Av()),Mw=n=>{if(n==null)throw new TypeError("You must pass a name to a <Folder />.");if(typeof n!="string")throw new TypeError(`The "name" you pass into <Folder /> must be a string. Got: ${typeof n}`);if(!Rv(n))throw new Error(`Folder name can only contain a-z, A-Z, 0-9 and -. You passed ${n}`)},Ew=`Folder name must match ${String(Av())}`,sf=(0,Fi.createContext)({folderName:null,parentName:null}),Tw=Er(sf.Provider),Cw=n=>{let{name:e,children:t}=n,i=(0,Fi.useContext)(sf),r=n._remotionInternalStack??null;Mw(e);let s=[i.parentName,i.folderName].filter(hr),o=s.length===0?null:s.join("/"),a=(0,Fi.useMemo)(()=>({folderName:e,parentName:o}),[e,o]),l=(0,Fi.useMemo)(()=>({name:e,parent:o,order:null,stack:r}),[e,o,r]),c=(0,Fi.useMemo)(()=>({type:"folder",id:Xl({name:e,parent:o}),value:l}),[e,o,l]);return bv(c),(0,Iv.jsx)(Tw,{value:a,_remotionCommitMetadata:c,children:t})},Nv=(0,dc.createContext)(!1),Aw=({children:n})=>(0,Pv.jsx)(Nv.Provider,{value:!0,children:n}),of=()=>(0,dc.useContext)(Nv),Ci=({className:n,classPrefix:e,type:t})=>{if(!n)return!1;if(t==="exact"){let i=n.split(" ");return e.some(r=>i.some(s=>s.trim()===r||s.trim().endsWith(`:${r}`)||s.trim().endsWith(`!${r}`)))}return e.some(i=>n.startsWith(i)||n.includes(` ${i}`)||n.includes(`!${i}`)||n.includes(`:${i}`))},Rw=(n,e)=>{let{style:t,...i}=n,r=(0,Sr.useMemo)(()=>({position:"absolute",top:Ci({className:i.className,classPrefix:["top-","inset-"],type:"prefix"})?void 0:0,left:Ci({className:i.className,classPrefix:["left-","inset-"],type:"prefix"})?void 0:0,right:Ci({className:i.className,classPrefix:["right-","inset-"],type:"prefix"})?void 0:0,bottom:Ci({className:i.className,classPrefix:["bottom-","inset-"],type:"prefix"})?void 0:0,width:Ci({className:i.className,classPrefix:["w-"],type:"prefix"})?void 0:"100%",height:Ci({className:i.className,classPrefix:["h-"],type:"prefix"})?void 0:"100%",display:Ci({className:i.className,classPrefix:["block","inline-block","inline","flex","inline-flex","flow-root","grid","inline-grid","contents","list-item","hidden"],type:"exact"})?void 0:"flex",flexDirection:Ci({className:i.className,classPrefix:["flex-row","flex-col","flex-row-reverse","flex-col-reverse"],type:"exact"})?void 0:"column"}),[i.className]),s=(0,Sr.useMemo)(()=>({...r,...t}),[r,t]);return(0,Lv.jsx)("div",{ref:e,style:s,...i})},la=Sr.default.memo((0,Sr.forwardRef)(Rw)),zt=null,Cd=1,Pl=[],Lg=()=>Cd,Iw=n=>(Pl.push(n),()=>{Pl=Pl.filter(e=>e!==n)}),Pw=n=>{if(Cd!==n){Cd=n;for(let e of Pl)e()}},Ad=()=>{if(!zt){if(typeof document>"u")throw new Error("Tried to call an API that only works in the browser from outside the browser");zt=document.createElement("div"),zt.style.position="absolute",zt.style.top="0px",zt.style.left="0px",zt.style.right="0px",zt.style.bottom="0px",zt.style.width="100%",zt.style.height="100%",zt.style.display="flex",zt.style.flexDirection="column";let n=document.createElement("div");n.style.position="fixed",n.style.top="-999999px",n.appendChild(zt),document.body.appendChild(n)}return zt},hc=Fv.default.createContext(null),de=()=>{let n=(0,fc.useContext)(hc),[e]=(0,fc.useState)(()=>tn());return n??e},xe=(0,Dv.createContext)(null),Rd=()=>"remotion_inputPropsOverride"+window.location.origin,Ov=()=>{if(typeof localStorage>"u")return null;let n=localStorage.getItem(Rd());return n?JSON.parse(n):null},Nw=n=>{if(!(typeof localStorage>"u")){if(n===null){localStorage.removeItem(Rd());return}localStorage.setItem(Rd(),JSON.stringify(n))}},Fg=!1,Lw=()=>{Fg||(Fg=!0,console.warn("Called `getInputProps()` on the server. This function is not available server-side and has returned an empty object."),console.warn("To hide this warning, don't call this function on the server:"),console.warn("  typeof window === 'undefined' ? {} : getInputProps()"))},Fw=()=>{if(typeof window>"u")return Lw(),{};if(tn().isPlayer)throw new Error("You cannot call `getInputProps()` from a <Player>. Instead, the props are available as React props from component that you passed as `component` prop.");let n=Ov();if(n)return n;if(typeof window>"u"||typeof window.remotion_inputProps>"u")throw new Error("Cannot call `getInputProps()` - window.remotion_inputProps is not set. This API is only available if you are in the Studio, or while you are rendering server-side.");let e=window.remotion_inputProps;if(!e)return{};let t=zu(e);return Hu(t,"inputProps",null),t},af=(0,hi.createContext)({props:{},updateProps:()=>{throw new Error("Not implemented")}}),Dw=hi.default.createRef(),kv=({children:n})=>{let[e,t]=hi.default.useState({}),i=(0,hi.useCallback)(({defaultProps:s,id:o,newProps:a})=>{t(l=>({...l,[o]:typeof a=="function"?a(l[o]??s):a}))},[]),r=(0,hi.useMemo)(()=>({props:e,updateProps:i}),[e,i]);return(0,Uv.jsx)(af.Provider,{value:r,children:n})},mc=(0,bn.createContext)(null),Ow=(0,bn.createRef)(),Uw=n=>!!n.calculateMetadata,lf=n=>{let e=(0,bn.useContext)(mc),{props:t}=(0,bn.useContext)(af),{compositions:i,canvasContent:r,currentCompositionMetadata:s,currentAssetMetadata:o}=(0,bn.useContext)(Tr),a=r?.type==="composition"?r.compositionId:null,l=n??a,c=i.find(f=>f.id===l),u=(0,bn.useMemo)(()=>c?t[c.id]??{}:{},[t,c]),d=de();return(0,bn.useMemo)(()=>n===null&&r?.type==="asset"&&o?.asset===r.asset?{type:"success",metadataSource:null,result:{...o,id:Tv(r.asset),defaultProps:{}}}:c?s?{type:"success",metadataSource:null,result:{...s,id:c.id,defaultProps:c.defaultProps??{}}}:Uw(c)?!e||!e[c.id]?null:e[c.id]:(ni(c.durationInFrames,{allowFloats:!1,component:`in <Composition id="${c.id}">`}),Ro(c.fps,`in <Composition id="${c.id}">`,!1),pr(c.width,"width",`in <Composition id="${c.id}">`),pr(c.height,"height",`in <Composition id="${c.id}">`),{type:"success",metadataSource:null,result:{width:c.width,height:c.height,fps:c.fps,id:c.id,durationInFrames:c.durationInFrames,defaultProps:c.defaultProps??{},props:{...c.defaultProps??{},...u??{},...typeof window>"u"||d.isPlayer||!window.remotion_inputProps?{}:Fw()??{}},defaultCodec:null,defaultOutName:null,defaultVideoImageFormat:null,defaultPixelFormat:null,defaultProResProfile:null,defaultSampleRate:null}}):null,[c,r,e,o,s,n,u,d.isPlayer])},kw=()=>null,gc=(0,Cr.createContext)(null),Vv=({children:n})=>{let{canvasContent:e,compositions:t,currentCompositionMetadata:i,currentAssetMetadata:r}=(0,Cr.useContext)(Tr),s=t.find(l=>e?.type==="composition"&&l.id===e.compositionId),o=lf(s?.id??null),a=(0,Cr.useMemo)(()=>e?.type==="asset"&&r?.asset===e.asset?{...r,id:Tv(e.asset),defaultProps:{},component:kw}:!o||o.type==="error"||o.type==="loading"||!s?null:{...o.result,defaultProps:s.defaultProps??{},id:s.id,...i??{},component:s.component},[e,r,i,o,s]);return(0,Bv.jsx)(gc.Provider,{value:a,children:n})},Ds=()=>(0,Cr.useContext)(gc),Ar=()=>{let n=(0,pc.useContext)(xe),e=n?.width??null,t=n?.height??null,i=n?.durationInFrames??null,r=Ds();return(0,pc.useMemo)(()=>{if(!r)return null;let{id:s,durationInFrames:o,fps:a,height:l,width:c,defaultProps:u,props:d,defaultCodec:f,defaultOutName:h,defaultVideoImageFormat:m,defaultPixelFormat:p,defaultProResProfile:g,defaultSampleRate:y}=r;return{id:s,width:e??c,height:t??l,fps:a,durationInFrames:i??o,defaultProps:u,props:d,defaultCodec:f,defaultOutName:h,defaultVideoImageFormat:m,defaultPixelFormat:p,defaultProResProfile:g,defaultSampleRate:y}},[i,t,e,r])},zv=Ni.default.createContext(null),Hv=(0,Ni.createContext)({setSize:()=>{},size:{size:"auto",translation:{x:0,y:0}}}),Bw=({canvasSize:n,compositionHeight:e,compositionWidth:t,previewSize:i})=>{let r=n.height/e,s=n.width/t,o=Math.min(r,s);return i==="auto"?o===0?1:o:Number(i)},Gv=n=>{let e=Ni.default.useContext(zv),t=Ni.default.useContext(Hv),i=Ar(),r=de(),[s,o]=Ni.default.useState(Lg);if(Ni.default.useEffect(()=>{let a=()=>o(Lg());return a(),Iw(a)},[]),e===null||i===null||t===null){if(n?.dontThrowIfOutsideOfRemotion||r.isRendering)return 1;throw new Error(["useCurrentScale() was called outside of a Remotion context.","This hook can only be called in a component that is being rendered by Remotion.","If you want to this hook to return 1 outside of Remotion, pass {dontThrowIfOutsideOfRemotion: true} as an option.","If you think you called this hook in a Remotion component, make sure all versions of Remotion are aligned."].join(`
`))}return e.type==="scale"?e.scale:s},Vw={transform:"rotate(90deg)"},Dg=40,zw=14,Hw={color:"rgba(255, 255, 255, 0.8)",fontFamily:"sans-serif"},Gw={justifyContent:"center",alignItems:"center",backgroundColor:"#1f2428"},Ww={display:"flex",flexDirection:"column",alignItems:"center",animation:"anim 2s",animationFillMode:"forwards"},qw=()=>{let n=Gv({dontThrowIfOutsideOfRemotion:!0});return(0,Di.jsxs)(la,{style:Gw,id:"remotion-comp-loading",children:[(0,Di.jsx)("style",{type:"text/css",children:`
				@keyframes anim {
					from {
						opacity: 0
					}
					to {
						opacity: 1
					}
				}
			`}),(0,Di.jsxs)("div",{id:"remotion-comp-loading-content",style:Ww,children:[(0,Di.jsx)("svg",{width:Dg/n,height:Dg/n,viewBox:"-100 -100 400 400",style:Vw,children:(0,Di.jsx)("path",{fill:"#555",stroke:"#555",strokeWidth:"100",strokeLinejoin:"round",d:"M 2 172 a 196 100 0 0 0 195 5 A 196 240 0 0 0 100 2.259 A 196 240 0 0 0 2 172 z"})}),(0,Di.jsxs)("p",{style:{...Hw,fontSize:zw/n},children:["Resolving ","<Suspense>","..."]})]})]})},Wv=n=>{let e=n.stack??"";return e.startsWith("Error:")?e:`${n.message}
${e}`},$w=n=>n instanceof Error?!0:!(n===null||typeof n!="object"||!("stack"in n)||typeof n.stack!="string"||!("message"in n)||typeof n.message!="string"),cf=n=>{let e;return $w(n)?(e=n,e.stack||(e.stack=new Error(e.message).stack)):typeof n=="string"?e=Error(n):e=Error("Rendering was cancelled"),e},uf=(n,e)=>{throw n&&(n.remotion_cancelledErrorObject=e,n.remotion_cancelledError=Wv(e)),e};function qv(n,e,t){let i=cf(e);if(t)throw t(i),i;return uf(n,i)}function Xw(n,e,t){let i=cf(e);if(t){t(i);return}uf(n,i)}function Yw(n){return uf(typeof window<"u"?window:void 0,cf(n))}var jw=["trace","verbose","info","warn","error"],Og=n=>jw.indexOf(n),vc=(n,e)=>Og(n)<=Og(e),ca=({args:n,logLevel:e,tag:t})=>{let i=[...n];return tn().isRendering&&!tn().isClientSideRendering&&i.unshift(Symbol.for(`__remotion_level_${e}`)),t&&tn().isRendering&&!tn().isClientSideRendering&&i.unshift(Symbol.for(`__remotion_tag_${t}`)),i},Kw=(n,...e)=>{if(vc(n.logLevel,"verbose"))return console.debug(...ca({args:e,logLevel:"verbose",tag:n.tag}))},Zw=(n,...e)=>{if(vc(n.logLevel,"trace"))return console.debug(...ca({args:e,logLevel:"trace",tag:n.tag}))},Jw=(n,...e)=>{if(vc(n.logLevel,"info"))return console.log(...ca({args:e,logLevel:"info",tag:n.tag}))},Qw=(n,...e)=>{if(vc(n.logLevel,"warn"))return console.warn(...ca({args:e,logLevel:"warn",tag:n.tag}))},eM=(n,...e)=>console.error(...ca({args:e,logLevel:"error",tag:n.tag})),Ae={trace:Zw,verbose:Kw,info:Jw,warn:Qw,error:eM};typeof window<"u"&&(window.remotion_renderReady=!1,window.remotion_delayRenderTimeouts||(window.remotion_delayRenderTimeouts={}),window.remotion_delayRenderHandles=[]);var jo=new WeakMap,tM=n=>{let e=jo.get(n);return e?e.elapsed+(e.active>0?Date.now()-e.startedAt:0):0},nM=(n,e)=>jo.get(n)?.handles.get(e)?.suspend()??(()=>{}),iM=3e4,rM=({scope:n,environment:e,label:t,options:i})=>{if(typeof t!="string"&&t!==null)throw new Error("The label parameter of delayRender() must be a string or undefined, got: "+JSON.stringify(t));let r=Math.random();n.remotion_delayRenderHandles.push(r);let s=Error().stack?.replace(/^Error/g,"")??"";if(e.isRendering){let o=Math.max(0,(i?.timeoutInMilliseconds??n.remotion_puppeteerTimeout??iM)-2e3),a=(i?.retries??0)-(n.remotion_attempt-1),l=o,c=Date.now(),u=0,d=!0,f=jo.get(n)??{active:0,startedAt:0,elapsed:0,handles:new Map};jo.set(n,f);let h=()=>{f.active--,f.active===0&&(f.elapsed+=Date.now()-f.startedAt)},m=()=>{d&&(d=!1,u>0&&h(),f.handles.delete(r))},p=()=>{m();let g=["A delayRender()",t?`"${t}"`:null,`was called but not cleared after ${o}ms. See https://remotion.dev/docs/timeout for help.`,a>0?Nm+a:null,a>0?Lm:null,Pm,s].filter(hr).join(" ");if(e.isClientSideRendering){let y=Error(g);n.remotion_cancelledErrorObject=y,n.remotion_cancelledError=Wv(y)}else qv(n,Error(g),null)};n.remotion_delayRenderTimeouts[r]={label:t??null,startTime:Date.now(),timeout:setTimeout(p,l)},f.handles.set(r,{cancel:m,suspend:()=>{u++===0&&(clearTimeout(n.remotion_delayRenderTimeouts[r].timeout),l=Math.max(0,l-(Date.now()-c)),f.active++===0&&(f.startedAt=Date.now()));let g=!1;return()=>{g||!d||(g=!0,--u===0&&(h(),c=Date.now(),n.remotion_delayRenderTimeouts[r].timeout=setTimeout(p,l)))}}})}return n.remotion_renderReady=!1,r};var sM=({scope:n,handle:e,environment:t,logLevel:i})=>{if(typeof e>"u")throw new TypeError("The continueRender() method must be called with a parameter that is the return value of delayRender(). No value was passed.");if(typeof e!="number")throw new TypeError("The parameter passed into continueRender() must be the return value of delayRender() which is a number. Got: "+JSON.stringify(e));let r=n.remotion_delayRenderHandles.includes(e),s=n.remotion_delayRenderTimeouts[e];if(r&&t.isRendering&&s){let{label:o,startTime:a,timeout:l}=s;jo.get(n)?.handles.get(e)?.cancel(),clearTimeout(l);let c=[o?`"${o}"`:"A handle",Fm,`${Date.now()-a}ms`].filter(hr).join(" ");Ae.verbose({logLevel:i,tag:"delayRender()"},c),delete n.remotion_delayRenderTimeouts[e]}n.remotion_delayRenderHandles=n.remotion_delayRenderHandles.filter(o=>o!==e),n.remotion_delayRenderHandles.length===0&&n.remotion_cancelledError===void 0&&(n.remotion_renderReady=!0)};var Rr=(0,$v.createContext)({logLevel:"info",mountTime:0}),En=()=>{let{logLevel:n}=df.useContext(Rr);if(n===null)throw new Error("useLogLevel must be used within a LogLevelProvider");return n},ua=()=>{let{mountTime:n}=df.useContext(Rr);if(n===null)throw new Error("useMountTime must be used within a LogLevelProvider");return n},da=(0,Wt.createContext)(null),fa=(0,Wt.createContext)(null),ln=()=>{let n=de(),e=(0,Wt.useContext)(da),t=(0,Wt.useContext)(fa)??(typeof window<"u"?window:void 0),i=En(),r=(0,Wt.useCallback)((a,l)=>t?rM({scope:t,environment:n,label:a??null,options:l??{}}):Math.random(),[n,t]),s=(0,Wt.useCallback)(a=>{t&&sM({scope:t,handle:a,environment:n,logLevel:i})},[n,i,t]),o=(0,Wt.useCallback)(a=>qv(t??(typeof window<"u"?window:void 0),a,e),[t,e]);return{delayRender:r,continueRender:s,cancelRender:o}},Os=()=>{let n=(0,Wt.useContext)(da),e=(0,Wt.useContext)(fa)??(typeof window<"u"?window:void 0);return(0,Wt.useCallback)(t=>{Xw(e,t,n)},[e,n])},ff=(n,e)=>{let t=Object.keys(n);return t.length===Object.keys(e).length&&t.every(i=>Object.prototype.hasOwnProperty.call(e,i)&&Object.is(Reflect.get(n,i),Reflect.get(e,i)))},Id=({current:n,entries:e,previousDescriptors:t,previousKeys:i,nextKeys:r,getKey:s,order:o,orderProperty:a})=>{let l=new Map(n.map(u=>[s(u),u])),c=e.map(u=>{let d=s(u),f=l.get(d),h=o.get(d)??null;if(f&&t.get(d)===u&&f[a]===h)return f;let m={...u,[a]:h};return f&&ff(f,m)?f:m});for(let u of n){let d=s(u);if(!i.has(d)&&!r.has(d)){let f=o.get(d)??u[a];c.push(u[a]===f?u:{...u,[a]:f})}}return c.length===n.length&&c.every((u,d)=>u===n[d])?n:c},_c=n=>{let e=n,t=new Set;return{getSnapshot:()=>e,subscribe:i=>(t.add(i),()=>{t.delete(i)}),setSnapshot:i=>{let r=i(e);if(r!==e){e=r;for(let s of[...t])s()}}}},oM=typeof Object.is=="function"?Object.is:(n,e)=>n===e&&(n!==0||1/n===1/e)||Number.isNaN(n)&&Number.isNaN(e),dd=n=>{try{return!oM(n.value,n.getSnapshot())}catch{return!0}},aM=(n,e)=>{let t=e(),[{instance:i},r]=Wn.useState({instance:{value:t,getSnapshot:e}});return Wn.useLayoutEffect(()=>{i.value=t,i.getSnapshot=e,dd(i)&&r({instance:i})},[e,i,n,t]),Wn.useEffect(()=>(dd(i)&&r({instance:i}),n(()=>{dd(i)&&r({instance:i})})),[i,n]),Wn.useDebugValue(t),t},lM=(n,e)=>e(),cM=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?lM:aM,cn=Wn.useSyncExternalStore??cM,uM=typeof window>"u"?wn.useEffect:wn.useLayoutEffect,dM=n=>t=>{let i=cn(n.subscribe,n.getSnapshot,n.getSnapshot);return wn.default.createElement(i,t)},Xv=({compProps:n,componentName:e,noSuspense:t})=>{let i="component"in n?n.component:null;if(i===void 0&&typeof document<"u"&&!t)throw new Error(`A value of \`undefined\` was passed to the \`component\` prop. Check the value you are passing to the <${e}/> component.`);let r="lazyComponent"in n?n.lazyComponent:null,s=(0,wn.useMemo)(()=>_c(i??null),[r]);uM(()=>{i!=null&&s.setSnapshot(()=>i)},[i,s]);let a=(0,wn.useMemo)(dM.bind(null,s),[s]),l=(0,wn.useMemo)(()=>{if("component"in n)return a;if("lazyComponent"in n&&typeof n.lazyComponent<"u"){if(typeof n.lazyComponent>"u")throw new Error(`A value of \`undefined\` was passed to the \`lazyComponent\` prop. Check the value you are passing to the <${e}/> component.`);return wn.default.lazy(n.lazyComponent)}throw new Error("You must pass either 'component' or 'lazyComponent'")},[r,s,a]);return"component"in n&&(typeof document>"u"||t)?{component:n.component,componentStore:s,usesCommittedComponent:!1,renderingOwner:n.component??null}:{component:l,componentStore:s,usesCommittedComponent:"component"in n,renderingOwner:r??null}},Yv=n=>Xv(n).component,fM=n=>{let e=Xv(n),t=cn(e.componentStore.subscribe,e.componentStore.getSnapshot,e.componentStore.getSnapshot),i=e.usesCommittedComponent?t:e.renderingOwner;return{component:e.component,renderingOwner:i,isReplacingComponent:e.usesCommittedComponent&&"component"in n.compProps&&!Object.is(t,n.compProps.component)}},jv=()=>/^([a-zA-Z0-9-\u4E00-\u9FFF])+$/g,Kv=n=>n.match(jv()),hM=n=>{if(!Kv(n))throw new Error(`Composition id can only contain a-z, A-Z, 0-9, CJK characters and -. You passed ${n}`)},pM=`Composition ID must match ${String(jv())}`,mM=()=>{let{continueRender:n,delayRender:e}=ln();return(0,Gt.useEffect)(()=>{let t=e("Waiting for Root component to unsuspend");return()=>n(t)},[n,e]),null},gM=({width:n,height:e,fps:t,durationInFrames:i,id:r,defaultProps:s,schema:o,...a})=>{let l=Ds(),c=Yv({compProps:a,componentName:"Composition",noSuspense:!1}),u=of(),d=de(),f=(0,Gt.useContext)(Vi);if(typeof window<"u"&&(window.remotion_seenCompositionIds=Array.from(new Set([...window.remotion_seenCompositionIds??[],r]))),f)throw u?new Error("<Composition> was mounted inside the `component` that was passed to the <Player>. See https://remotion.dev/docs/wrong-composition-mount for help."):new Error("<Composition> mounted inside another composition. See https://remotion.dev/docs/wrong-composition-mount for help.");let{folderName:h,parentName:m}=(0,Gt.useContext)(sf),p=a._remotionInternalStack??null,g="component"in a?tf(a.component):null,y=(0,Gt.useMemo)(()=>{if(!r)throw new Error("No id for composition passed.");return hM(r),Hu(s,"defaultProps",r),{durationInFrames:i??void 0,fps:t??void 0,height:e??void 0,width:n??void 0,id:r,folderName:h,component:c,defaultProps:hl(s??{}),order:null,parentFolderName:m,componentFromProps:g,schema:o??null,calculateMetadata:a.calculateMetadata??null,stack:p}},[i,t,e,c,r,h,s,n,m,g,o,a.calculateMetadata,p]),v=(0,Gt.useMemo)(()=>({type:"composition",id:r,value:y}),[r,y]);bv(v);let _=lf(r),{setError:S,clearError:x}=(0,Gt.useContext)(Mv),b=w=>(0,rn.jsx)(aa,{value:null,_remotionCommitMetadata:v,children:w});if(d.isStudio&&l&&l.component===c&&l.id===r){let w=c;return _===null||_.type!=="success"&&_.type!=="success-and-refreshing"?b(null):b((0,bd.createPortal)((0,rn.jsx)(wd,{children:(0,rn.jsx)(Td,{onError:S,onClear:x,children:(0,rn.jsx)(Gt.Suspense,{fallback:(0,rn.jsx)(qw,{}),children:(0,rn.jsx)(w,{..._.result.props??{}})})})}),Ad()))}if(d.isRendering&&l&&l.component===c&&l.id===r){let w=c;return _===null||_.type!=="success"&&_.type!=="success-and-refreshing"?b(null):b((0,bd.createPortal)((0,rn.jsx)(wd,{children:(0,rn.jsx)(Gt.Suspense,{fallback:(0,rn.jsx)(mM,{}),children:(0,rn.jsx)(w,{..._.result.props??{}})})}),Ad()))}return b(null)},Zv=n=>{let{onlyRenderComposition:e}=(0,Gt.useContext)(rf);return e&&e!==n.id?null:(0,rn.jsx)(gM,{...n})},Jv=[],Qv=null,vM=n=>{Qv=n},_M=()=>Qv,Pd=new WeakMap,e_="_remotionInternalStack",yM="studio-original://",xM=/\(studio-original:\/\/([^\r\n]+):(\d+):(\d+)\)/,t_=({fileName:n,lineNumber:e,columnNumber:t},i=null)=>{let r=`Error
    at remotionOriginalSource (${yM}${encodeURIComponent(n)}:${e}:${t})`;return i===null?r:`${r}
    at remotionCompiledSource (remotion-source-sha256:${i})`},SM=n=>{if(!n)return null;let e=n.match(xM);return e?{fileName:decodeURIComponent(e[1]),line:Number(e[2]),column:Number(e[3])}:null},n_=()=>Jv,je=n=>{Jv.push(n)},Ug=(n,e)=>{if(e===void 0){Pd.delete(n);return}Pd.set(n,e)},Us=n=>Pd.get(n)??null,Bo="4.0.550",bM=()=>{if(typeof globalThis>"u")return;let n=()=>{globalThis.remotion_imported=Bo,typeof window<"u"&&(window.remotion_imported=Bo)},e=globalThis.remotion_imported||typeof window<"u"&&window.remotion_imported;if(e){if(e===Bo)return;if(typeof e=="string"&&e.includes("webcodecs")){n();return}throw new TypeError(`\u{1F6A8} Multiple versions of Remotion detected: ${[Bo,typeof e=="string"?e:"an older version"].filter(hr).join(" and ")}. This will cause things to break in an unexpected way.
Check that all your Remotion packages are on the same version. If your dependencies depend on Remotion, make them peer dependencies. You can also run \`npx remotion versions\` from your terminal to see which versions are mismatching.`)}n()};var ui=(0,i_.createContext)(Dm),Ir=(0,pi.createContext)(!1),an=(0,pi.createContext)(!1),yc=(0,pi.createContext)(!1),xc=(0,pi.createContext)(null),Ko=(0,pi.createContext)(null),Nd=(0,pi.createContext)(null),Pr=({children:n})=>(0,pi.useContext)(an)?null:n,Zo=n=>{let e=n,t=new Set;return{store:{getSnapshot:()=>e,subscribe:r=>(t.add(r),()=>{t.delete(r)})},setSnapshot:r=>{if(e!==r){e=r;for(let s of t)s(e)}}}},r_=n=>{let e=(0,Jo.useRef)(0),t=(0,Jo.useRef)(new Set);return(0,Jo.useMemo)(()=>({revision:e,seekFrame:i=>{e.current++;for(let r of t.current)r();n(i)},subscribe:i=>(t.current.add(i),()=>{t.current.delete(i)})}),[n])},Ml=()=>{throw new Error("SetTimelineContext is missing. This is likely caused by a Remotion version mismatch.")},It=(0,Ve.createContext)({seek:null,setFrameWithoutSeek:Ml,setPlaying:Ml,setBuffering:Ml,subscribePlaying:()=>()=>{},subscribeBuffering:()=>()=>{},isPlaying:()=>!1,isBuffering:Ml,frameRef:{current:{}},audioAndVideoTags:{current:[]}}),zn=(0,Ve.createContext)(null),hf=(0,Ve.createContext)(null),Qo=(0,Ve.createContext)(null),wM=({children:n,frameState:e})=>{let t=(0,Ve.useMemo)(()=>Zo({playing:!1}),[]),i=(0,Ve.useMemo)(()=>Zo({buffering:!1}),[]),[r,s]=(0,Ve.useState)(1),o=(0,Ve.useRef)([]),[a,l]=(0,Ve.useState)(()=>l_()),c=r_(l),{isStudio:u}=de(),d=u?c:null,f=e??a,h=(0,Ve.useRef)(f);h.current=f;let m=(0,Ve.useCallback)(()=>t.store.getSnapshot().playing,[t]),p=(0,Ve.useCallback)(()=>i.store.getSnapshot().buffering,[i]),{delayRender:g,continueRender:y}=ln();typeof window<"u"&&(0,Ve.useLayoutEffect)(()=>{window.remotion_setFrame=(x,b,w)=>{window.remotion_attempt=w;let M=g(`Setting the current frame to ${x}`),T=!0;l(C=>(C[b]??window.remotion_initialFrame)===x?(T=!1,C):{...C,[b]:x}),T?requestAnimationFrame(()=>y(M)):y(M)},window.remotion_isPlayer=!1},[y,g]);let v=(0,Ve.useMemo)(()=>({frame:f,isPlaying:m,isInsideFreeze:!1,audioAndVideoTags:o}),[f,m]),_=(0,Ve.useMemo)(()=>({playbackRate:r,setPlaybackRate:s}),[r]),S=(0,Ve.useMemo)(()=>({setFrameWithoutSeek:l,seek:d,setPlaying:x=>{let b=t.store.getSnapshot().playing,w=typeof x=="function"?x(b):x;b!==w&&t.setSnapshot({playing:w})},setBuffering:x=>{p()!==x&&i.setSnapshot({buffering:x})},subscribePlaying:t.store.subscribe,subscribeBuffering:i.store.subscribe,isPlaying:m,isBuffering:p,frameRef:h,audioAndVideoTags:o}),[i,t,p,m,d]);return(0,Vo.jsx)(Qo.Provider,{value:v,children:(0,Vo.jsx)(hf.Provider,{value:_,children:(0,Vo.jsx)(zn.Provider,{value:v,children:(0,Vo.jsx)(It.Provider,{value:S,children:n})})})})},pf=()=>{let{isPlaying:n}=Nr(),{subscribePlaying:e}=(0,s_.useContext)(It);return cn(e,n,n)},mf=()=>{let{isBuffering:n,subscribeBuffering:e}=(0,o_.useContext)(It);return cn(e,n,n)},MM=(0,qt.createContext)(null),gf=()=>"remotion.time-all",a_=n=>{localStorage.setItem(gf(),JSON.stringify(n))},l_=()=>{let n=localStorage.getItem(gf())??"{}";return JSON.parse(n)},c_=n=>{let e=localStorage.getItem(gf())??"{}",t=JSON.parse(e);return t[n]!==void 0?Number(t[n]):typeof window>"u"?0:window.remotion_initialFrame??0},u_=(n,e)=>Math.max(0,Math.min(Math.max(0,e-1),n)),vf=n=>{let e=Ds(),t=de(),i=(0,qt.useContext)(an);if(n===null)return 0;if(!e)return typeof window>"u"?0:window.remotion_initialFrame??0;let r=n.frame[e.id]??(t.isPlayer?0:c_(e.id));return i?r:u_(r,e.durationInFrames)},Nr=()=>{let n=(0,qt.useContext)(an),e=(0,qt.useContext)(n?Ko:zn);if(e===null)throw new Error("TimelineContext is not available. This hook must be used inside a <Player> or the Remotion Studio.");return e},_f=()=>{let n=(0,qt.useContext)(hf);if(n===null)throw new Error("PlaybackRateContext is not available. This hook must be used inside a <Player> or the Remotion Studio.");return n},Lr=()=>{let n=Nr();return vf(n)},yf=n=>{let e=(0,qt.useContext)(an),t=(0,qt.useContext)(n?e?Ko:zn:MM),i=vf(t);if(n&&t===null)throw new Error("TimelineContext is not available. This hook must be used inside a <Player> or the Remotion Studio.");return i},xf=()=>Nr().isInsideFreeze,d_=()=>{let n=(0,qt.useContext)(an),e=(0,qt.useContext)(n?Nd:Qo);if(e===null)throw new Error("AbsoluteTimeContext is not available. This hook must be used inside a <Player> or the Remotion Studio.");return vf(e)},f_=()=>{let{setFrameWithoutSeek:n}=(0,qt.useContext)(It);return n},EM=()=>{let{seek:n,setFrameWithoutSeek:e}=(0,qt.useContext)(It);return n?.seekFrame??e},Sc=n=>{let e=(0,Ld.useContext)(Vi),t=de();if(!e)throw t.isPlayer?new Error("useCurrentFrame can only be called inside a component that was passed to <Player>. See: https://www.remotion.dev/docs/player/examples"):new Error("useCurrentFrame() can only be called inside a component that was registered as a composition. See https://www.remotion.dev/docs/the-fundamentals#defining-compositions");let i=yf(n),r=(0,Ld.useContext)(xe);if(!n)return 0;let s=r?r.cumulatedFrom+r.relativeFrom:0;return(i-s)*(r?.playbackRate??1)},qn=()=>Sc(!0),Pt=()=>{let n=Ar(),e=(0,h_.useContext)(Vi),t=of();if(!n)throw typeof window<"u"&&window.remotion_isPlayer||t?new Error(["No video config found. Likely reasons:","- You are probably calling useVideoConfig() from outside the component passed to <Player />. See https://www.remotion.dev/docs/player/examples for how to set up the Player correctly.","- You have multiple versions of Remotion installed which causes the React context to get lost."].join("-")):new Error("No video config found. You are probably calling useVideoConfig() from a component which has not been registered as a <Composition />. See https://www.remotion.dev/docs/the-fundamentals#defining-compositions for more information.");if(!e)throw new Error("Called useVideoConfig() outside a Remotion composition.");return n},p_=(0,Bn.createContext)(!1),Sf=()=>(0,Bn.useContext)(p_),$n=({frame:n,children:e,active:t=!0,_remotionInternalIsPremounting:i=!1})=>{let r=qn(),s=Pt();if(typeof n>"u")throw new Error("The <Freeze /> component requires a 'frame' prop, but none was passed.");if(typeof n!="number")throw new Error(`The 'frame' prop of <Freeze /> must be a number, but is of type ${typeof n}`);if(Number.isNaN(n))throw new Error("The 'frame' prop of <Freeze /> must be a real number, but it is NaN.");if(!Number.isFinite(n))throw new Error(`The 'frame' prop of <Freeze /> must be a finite number, but it is ${n}.`);let o=(0,Bn.useMemo)(()=>{if(typeof t=="boolean")return t;if(typeof t=="function")return t(r)},[t,r]),a=Nr(),l=(0,Bn.useContext)(an),c=(0,Bn.useContext)(xe),u=Sf(),d=c?.relativeFrom??0,f=c?.playbackRate??1,{audioAndVideoTags:h}=a,m=(0,Bn.useMemo)(()=>({audioAndVideoTags:h,isPlaying:()=>!1,isInsideFreeze:!0,frame:{[s.id]:n/f+d}}),[h,s.id,n,d,f]),p=(0,Bn.useMemo)(()=>c?o?{...c,cumulatedFrom:0,localFrameEnd:Math.max(c.localFrameEnd,n+1)}:c:null,[c,o,n]),g=o?m:a;return(0,zo.jsx)(p_.Provider,{value:u||!!o&&!i,children:(0,zo.jsx)(zn.Provider,{value:g,children:(0,zo.jsx)(Ko.Provider,{value:l?g:null,children:(0,zo.jsx)(xe.Provider,{value:p,children:e})})})})},m_=({absoluteFrame:n,cumulatedFrom:e,from:t,parentPlaybackRate:i,durationInFrames:r})=>Math.min(r/2,Number.EPSILON*Math.max(Math.abs(n*i),Math.abs(e*i),Math.abs(t))*4),Yl=(0,g_.createContext)(null),TM=({durationInFrames:n})=>n??1/0,Tn=({durationInFrames:n,playbackRate:e,loop:t})=>t?1/0:TM({durationInFrames:n})/(e??1),kg=n=>Math.min(1,Math.max(0,n??0)),Bg=(n,e)=>{let t=kg(n),i=kg(e);return t+i>1?[.5,.5]:[t,i]},bf=({cropLeft:n,cropRight:e,cropTop:t,cropBottom:i})=>{let[r,s]=Bg(n,e),[o,a]=Bg(t,i);return{left:r,right:s,top:o,bottom:a}},v_=({left:n,right:e,top:t,bottom:i,style:r})=>{if(n===0&&e===0&&t===0&&i===0)return null;let s=u=>typeof u=="number"?`${u}px`:u,o=s(r?.borderRadius),a=[r?.borderTopLeftRadius,r?.borderTopRightRadius,r?.borderBottomRightRadius,r?.borderBottomLeftRadius],l=o||(a.some(u=>u!==void 0)?a.map(u=>s(u)??"0px").join(" "):void 0),c=l?` round ${l}`:"";return`inset(${t*100}% ${e*100}% ${i*100}% ${n*100}%${c})`},__=(n,e="<Sequence />")=>{for(let[t,i]of Object.entries(n))if(i!==void 0){if(typeof i!="number"||!Number.isFinite(i))throw new TypeError(`The "${t}" prop of ${e} must be a finite number, but got ${String(i)}.`);if(i>100)throw new RangeError(`The "${t}" prop of ${e} must be between 0 and 1, but got ${i}. The crop range is 0 to 1, not 0 to 100.`)}},wf=y_.default.createContext(!1),El=new WeakMap,Mf={createRef:()=>{let n={current:null};return El.set(n,[]),n},getNodes:n=>El.get(n)??null,setNodes:(n,e)=>{let t=El.get(n);t?.length===e.length&&t.every((i,r)=>i===e[r])||(n.current=e.length===1&&e[0].nodeType===1?e[0]:null,El.set(n,e))}},CM={then:()=>{}},AM=({children:n,dormant:e})=>{let t=(0,on.useContext)(yc);if(e&&t)throw CM;return n},Fd=(n,e)=>{if(Object.is(n,e))return!0;if(Array.isArray(n)&&Array.isArray(e))return n.length===e.length&&n.every((i,r)=>Fd(i,e[r]));if(!on.default.isValidElement(n)||!on.default.isValidElement(e)||n.type!==e.type||n.key!==e.key)return!1;let t=Object.keys(n.props);return t.length===Object.keys(e.props).length&&t.every(i=>Object.prototype.hasOwnProperty.call(e.props,i)&&(i==="children"?Fd(n.props.children,e.props.children):Object.is(n.props[i],e.props[i])))},RM=on.default.memo(({children:n})=>n,(n,e)=>n.dormant&&e.dormant&&Fd(n.children,e.children)),IM=({children:n,dormant:e,frame:t})=>{let i=(0,on.useContext)(an),r=(0,on.useContext)(i?Ko:zn),s=(0,on.useContext)(i?Nd:Qo),{id:o}=Pt();if(r===null)throw new Error("TimelineContext is missing");let{audioAndVideoTags:a}=r,l=(0,on.useMemo)(()=>({frame:{[o]:t},isPlaying:()=>!1,isInsideFreeze:!0,audioAndVideoTags:a}),[a,t,o]);return(0,Ri.jsx)(an.Provider,{value:e,children:(0,Ri.jsx)(Ko.Provider,{value:e?l:null,children:(0,Ri.jsx)(Nd.Provider,{value:e?l:null,children:(0,Ri.jsx)(zn.Provider,{value:e?l:r,children:(0,Ri.jsx)(Qo.Provider,{value:e?l:s,children:(0,Ri.jsx)(on.default.Activity,{mode:e&&!i?"hidden":"visible",children:(0,Ri.jsx)(AM,{dormant:e,children:n})})})})})})})},x_=We.default.useInsertionEffect??We.default.useLayoutEffect,PM=()=>{let n=_c(new Set),e=new Map,t={},i=fs,r=!1,s=!1,o=()=>{r||s||(r=!0,queueMicrotask(()=>{if(r=!1,s)return;let a=[...e.values()].filter(c=>c.end>c.from).map(c=>{let u=t[c.compositionId]??0;return{candidate:c,distance:Math.max(0,c.from-u,u-c.end)}}).sort((c,u)=>c.distance-u.distance),l=new Set;for(let{candidate:c}of a){let u=[],d=c;for(;d&&!l.has(d.id)&&(u.push(d.id),!(l.size+u.length>i));)d=d.parent===null?void 0:e.get(d.parent);if(!(l.size+u.length>i)){for(let f of u)l.add(f);if(l.size===i)break}}n.setSnapshot(c=>c.size===l.size&&[...c].every(u=>l.has(u))?c:l)}))};return{...n,setSuspended:a=>{s!==a&&(s=a,o())},setLimit:a=>{i!==a&&(i=a,o())},setFrame:a=>{t=a,o()},register:a=>(e.set(a.id,a),o(),()=>{e.delete(a.id),o()})}},S_=(0,We.createContext)(null),NM=(0,We.createContext)(null),b_=new Set,w_=(0,We.createContext)(b_),LM=({children:n})=>{let e=(0,We.useContext)(Ir),t=(0,We.useContext)(xc),i=(0,We.useContext)(yc),r=t?.limit??fs,s=e&&r>0&&r!==1/0,[o]=(0,We.useState)(PM),a=(0,We.useContext)(s&&!i?zn:NM),l=cn(o.subscribe,o.getSnapshot,o.getSnapshot),c=(0,We.useMemo)(()=>s?l.size>r?new Set([...l].slice(0,r)):l:b_,[s,r,l]);return x_(()=>{o.setSuspended(i),o.setLimit(s?r:0),s&&a!==null&&o.setFrame(a.frame)},[s,o,r,i,a]),(0,Dd.jsx)(S_.Provider,{value:s?o:null,children:(0,Dd.jsx)(w_.Provider,{value:c,children:n})})},FM=n=>{let e=(0,We.useContext)(S_),t=(0,We.useContext)(Ir),i=(0,We.useContext)(xc),r=t&&(i?.limit??fs)===1/0,s=(0,We.useContext)(w_),o=n?.id??null,a=n?.parent??null,l=n?.compositionId??null,c=n?.from??null,u=n?.end??null,d=(0,We.useMemo)(()=>o!==null&&l!==null&&c!==null&&u!==null?{id:o,parent:a,compositionId:l,from:c,end:u}:null,[o,a,l,c,u]);return x_(()=>{if(e!==null&&d!==null)return e.register(d)},[e,d]),o!==null&&(r||s.has(o))},DM={registerSequence:()=>{throw new Error("SequenceManagerActionsContext not initialized")},updateSequence:()=>{throw new Error("SequenceManagerActionsContext not initialized")},unregisterSequence:()=>{throw new Error("SequenceManagerActionsContext not initialized")}},zi=un.default.createContext(DM),ha=un.default.createContext(null),OM=()=>()=>{},UM=[],Vg=()=>UM,bc=un.default.createContext(!1),Ef=un.default.createContext(null),kM=()=>{let n=(0,un.useContext)(ha);return cn(n?.subscribe??OM,n?.getSnapshot??Vg,n?.getSnapshot??Vg)},pa=un.default.createContext({current:[]}),Fr=un.default.createContext(!1),ea=un.default.createContext(!1),BM=({children:n,disabled:e})=>{let t=(0,un.useContext)(ea);return un.default.createElement(ea.Provider,{value:t||e},n)},ks=di.default.createContext({setPreview:()=>{},subscribe:()=>()=>{},getSnapshot:()=>null}),VM=({children:n})=>{let[e]=(0,di.useState)(()=>{let t=null,i=new Map;return{setPreview:r=>{if(t?.runtimeValues===r?.runtimeValues&&t?.effect===r?.effect)return;let s=t?.runtimeValues;t=r;let o=new Set([s,r?.runtimeValues]);for(let a of o)if(a!==void 0)for(let l of i.get(a)??[])l()},subscribe:(r,s)=>{if(r===null)return()=>{};let o=i.get(r);return o===void 0&&(o=new Set,i.set(r,o)),o.add(s),()=>{o.delete(s),o.size===0&&i.delete(r)}},getSnapshot:r=>t?.runtimeValues===r?t.effect:null}});return(0,M_.jsx)(ks.Provider,{value:e,children:n})},E_=n=>{let e=(0,di.useContext)(ks),t=(0,di.useCallback)(r=>e.subscribe(n,r),[n,e]),i=(0,di.useCallback)(()=>e.getSnapshot(n),[n,e]);return cn(t,i,i)},zM=({children:n})=>{let e=(0,br.useContext)(Ir),{isPlaying:t,subscribePlaying:i,seek:r}=(0,br.useContext)(It),[s,o]=(0,br.useState)(!1);return(0,br.useEffect)(()=>{if(!e){o(!1);return}let a=null,l=()=>{o(t()||a!==null)},c=i(l),u=r?.subscribe(()=>{o(!0),a!==null&&clearTimeout(a),a=setTimeout(()=>{a=null,l()},150)});return l(),()=>{c(),u?.(),a!==null&&clearTimeout(a)}},[e,t,r,i]),(0,T_.jsx)(yc.Provider,{value:s,children:n})},HM=typeof window>"u"?me.default.useEffect:me.default.useLayoutEffect,GM=Er(pa.Provider),WM=({children:n})=>{let{isStudio:e}=de(),t=En(),i=(0,me.useContext)(Fr),r=e||i,[s]=(0,me.useState)(()=>String(Math.random())),[o,a]=(0,me.useState)(()=>r&&Jd()),l=(0,me.useRef)(!1),c=(0,me.useRef)(!1),u=(0,me.useRef)(new Set),d=(0,me.useRef)(new Map),f=(0,me.useRef)(new Map),h=(0,me.useRef)(new Map([[s,{sequences:[],sequenceIds:[]}]])),m=(0,me.useRef)(!1),p=(0,me.useRef)(!1),g=(0,me.useRef)(null),y=(0,me.useRef)(null),[v]=(0,me.useState)(()=>_c([])),_=v.setSnapshot,S=(0,me.useMemo)(()=>({get current(){return v.getSnapshot()}}),[v]),x=(0,me.useCallback)((A,E,I)=>{if(m.current||p.current)return;let O=f.current.get(A)??h.current.get(A);if(O?.sequences===E&&O.sequenceIds===I)return;let P=f.current.size>0;f.current.set(A,{sequences:E,sequenceIds:I}),!P&&queueMicrotask(()=>{let k=f.current;if(f.current=new Map,k.size===0||m.current||p.current)return;let W=u.current,$=d.current;for(let[F,D]of k)F!==s&&D.sequenceIds.length===0?h.current.delete(F):h.current.set(F,D);let V=[...h.current.values()],G=V.flatMap(F=>F.sequences),j=V.flatMap(F=>F.sequenceIds);d.current=new Map(G.map(F=>[F.id,F]));let Y=new Set(G.map(F=>F.id)),U=new Map(j.map((F,D)=>[F,D]));if(y.current=j,g.current=U,u.current=Y,e&&t==="trace")for(let F of G)W.has(F.id)||Ae.trace({logLevel:t,tag:null},`[Sequence registration] Registered "${F.displayName}" (${F.id}) after commit`,F);_(F=>Id({current:F,entries:G,previousDescriptors:$,previousKeys:W,nextKeys:Y,getKey:D=>D.id,order:U,orderProperty:"timelineOrder"}))})},[e,t,s,_]),b=(0,me.useCallback)((A,E)=>{c.current||(l.current=!0,x(s,A,E))},[x,s]),w=(0,me.useMemo)(()=>({onCommitSequences:x,commitRegistrationRequested:r}),[x,r]);HM(()=>{if(!r)return;let A=!1;p.current=!1;let E=()=>{m.current||(m.current=!0,f.current.clear(),queueMicrotask(()=>{if(p.current)return;let O=u.current;u.current=new Set,h.current.clear(),_(P=>P.filter(k=>!O.has(k.id))),a(!1)}))},I=O=>{let{detail:P}=O,k=P.sequenceManagers.find(V=>V.managerId===s);if(!k||o)return;let W=y.current;if(W===k.sequenceIds||W!==null&&W.length===k.sequenceIds.length&&W.every((V,G)=>V===k.sequenceIds[G]))return;let $=new Map(k.sequenceIds.map((V,G)=>[V,G]));y.current=k.sequenceIds,g.current=$,queueMicrotask(()=>{A||_(V=>{let G=!1,j=V.map(Y=>{let U=$.get(Y.id)??null;return Y.timelineOrder===U?Y:(G=!0,{...Y,timelineOrder:U})});return G?j:V})})};return window.addEventListener(Md,I),window.addEventListener(xr,E),o&&queueMicrotask(()=>{A||l.current||m.current||(c.current=!0,x(s,[],[]),a(!1))}),()=>{A=!0,p.current=!0,window.removeEventListener(Md,I),window.removeEventListener(xr,E)}},[r,s,_,o,x]);let M=(0,me.useCallback)(A=>{e&&Ae.trace({logLevel:t,tag:null},`[Sequence registration] Registered "${A.displayName}" (${A.id}) after commit`,A),_(E=>[...E,{...A,timelineOrder:g.current?.get(A.id)??null}])},[e,t,_]),T=(0,me.useCallback)(A=>{_(E=>{let I=E.findIndex(k=>k.id===A.id);if(I===-1)return E;let O={...A,timelineOrder:g.current?.get(A.id)??null};if(ff(E[I],O))return E;let P=[...E];return P[I]=O,P})},[_]),C=(0,me.useCallback)(A=>{_(E=>E.filter(I=>I.id!==A))},[_]),R=(0,me.useMemo)(()=>({registerSequence:M,updateSequence:T,unregisterSequence:C}),[M,C,T]),L=(0,me.useMemo)(()=>r?{type:"sequence-manager",id:s,onCommit:o?b:null}:null,[o,b,s,r]);return(0,Ms.jsx)(GM,{value:S,_remotionCommitMetadata:L,children:(0,Ms.jsx)(Ef.Provider,{value:w,children:(0,Ms.jsx)(zi.Provider,{value:R,children:(0,Ms.jsx)(ha.Provider,{value:v,children:(0,Ms.jsx)(bc.Provider,{value:o,children:n})})})})})},Ho=typeof window>"u"?Z.default.useEffect:Z.default.useLayoutEffect,qM=Z.default.useInsertionEffect??Ho,Tf=Z.default.createContext(null),C_=Z.default.createContext(null),$M=({children:n,dragOverridesSubscription:e,fromKeys:t})=>{let{isStudio:i}=de(),r=(0,Z.useContext)(xc),s=(0,Z.useContext)(bc),o=(0,Z.useContext)(zi),a=(0,Z.useMemo)(()=>({...e,manager:o}),[e,o]),l=(0,Z.useMemo)(()=>({manager:o,keys:t}),[t,o]);return(0,ft.jsx)(C_.Provider,{value:l,children:(0,ft.jsx)(Tf.Provider,{value:a,children:(0,ft.jsx)(Ir.Provider,{value:(r?.limit??fs)>0&&i&&s&&typeof Z.default.Activity<"u",children:(0,ft.jsx)(zM,{children:(0,ft.jsx)(LM,{children:n})})})})})},Go={},XM=new Set,Od={},ot=n=>`${n.absolutePath}\0${n.nodePath.join(".")}\0${n.sequenceKeys.join(".")}\0${n.effectKeys.map(e=>e.join(".")).join(".")}`,A_=Z.default.createContext({propStatuses:{}}),wc=Z.default.createContext({current:{}}),Cf=Z.default.createContext({subscribe:()=>()=>{},getSnapshot:()=>null}),R_={getDragOverrides:()=>{throw new Error("VisualModeDragOverridesContext not initialized")},getEffectDragOverrides:()=>{throw new Error("VisualModeDragOverridesContext not initialized")}},I_=Z.default.createContext(R_),P_=Z.default.createContext({current:R_}),Af=(n,e)=>{let t=(0,Z.useContext)(an),[,i]=(0,Z.useState)(0),r=cn(n,e,e);return qM(()=>{if(t)return n(()=>i(s=>s+1))},[t,n]),r},N_=n=>{let e=(0,Z.useContext)(Tf),t=(0,Z.useContext)(zi),i=e?.manager===t?e:null,r=n===null?null:ot(n),s=(0,Z.useCallback)(a=>i?.subscribe(r,a)??(()=>{}),[r,i]),o=(0,Z.useCallback)(()=>i?.getSnapshot(r)??Go,[r,i]);return Af(s,o)},L_=n=>{let e=(0,Z.useContext)(Cf),t=n===null?null:ot(n),i=(0,Z.useCallback)(s=>e.subscribe(t,s),[t,e]),r=(0,Z.useCallback)(()=>e.getSnapshot(t),[t,e]);return Af(i,r)},YM=()=>{let n=(0,Z.useContext)(C_),e=(0,Z.useContext)(zi);return n?.manager===e?n.keys:XM},jM=n=>{let e=(0,Z.useContext)(Tf),t=(0,Z.useContext)(zi),i=e?.manager===t?e:null,r=n===null?null:ot(n),s=(0,Z.useCallback)(a=>i?.subscribeEffects(r,a)??(()=>{}),[r,i]),o=(0,Z.useCallback)(()=>i?.getEffectSnapshot(r)??Od,[r,i]);return Af(s,o)},F_=Z.default.createContext({setDragOverrides:()=>{throw new Error("VisualModeSettersContext not initialized")},updateDragOverrides:()=>{throw new Error("VisualModeSettersContext not initialized")},updateDragOverridesBatch:()=>{throw new Error("VisualModeSettersContext not initialized")},remapDragOverrideFields:()=>{throw new Error("VisualModeSettersContext not initialized")},clearDragOverrides:()=>{throw new Error("VisualModeSettersContext not initialized")},setEffectDragOverrides:()=>{throw new Error("VisualModeSettersContext not initialized")},updateEffectDragOverridesBatch:()=>{throw new Error("VisualModeSettersContext not initialized")},remapEffectDragOverrideFields:()=>{throw new Error("VisualModeSettersContext not initialized")},clearEffectDragOverrides:()=>{throw new Error("VisualModeSettersContext not initialized")},setPropStatuses:()=>{throw new Error("VisualModeSettersContext not initialized")},setPropStatusesBatch:()=>{throw new Error("VisualModeSettersContext not initialized")},remapPropStatuses:()=>{throw new Error("VisualModeSettersContext not initialized")}}),D_=Z.default.createContext(null),xs=(n,e)=>`${ot(n)}.effects.${e}`,O_=({children:n})=>{let[e,t]=(0,Z.useState)(()=>({overrides:{},fromKeys:new Set})),i=e.overrides,r=(0,Z.useRef)({snapshot:i,listeners:new Map}),[s,o]=(0,Z.useState)({}),a=(0,Z.useRef)({snapshot:s,byNode:new Map,listeners:new Map}),[l,c]=(0,Z.useState)({}),u=(0,Z.useRef)(l),d=(0,Z.useRef)(l),f=(0,Z.useRef)(new Map);Ho(()=>{let U=u.current;u.current=l;for(let[F,D]of f.current)if(U[F]!==l[F])for(let z of D)z()},[l]);let h=(0,Z.useCallback)(U=>{t(F=>{let D=F.overrides,z=null,K=F.fromKeys;for(let{nodePath:H,key:q,value:X}of U){let te=ot(H),ce=(z??D)[te]?.[q];ce===X||ce?.type==="static"&&X.type==="static"&&Object.is(ce.value,X.value)||(z===null&&(z={...D}),z[te]===D[te]&&(z[te]={...D[te]}),z[te][q]=X,q==="from"&&!K.has(te)&&(K=new Set(K),K.add(te)))}return z===null?F:{overrides:z,fromKeys:K}})},[]),m=(0,Z.useCallback)((U,F,D)=>h([{nodePath:U,key:F,value:D}]),[h]),p=(0,Z.useCallback)(U=>{U.length!==0&&t(F=>{let{overrides:D,fromKeys:z}=F;for(let{nodePath:K,update:H}of U){let q=ot(K),X=D[q]??Go,te=H(X);if(te===X)continue;let ce=Object.keys(te).length>0;if(!ce&&D[q]===void 0)continue;D===F.overrides&&(D={...D}),ce?D[q]=te:delete D[q];let ge=te.from!==void 0;z.has(q)!==ge&&(z===F.fromKeys&&(z=new Set(z)),ge?z.add(q):z.delete(q))}return D===F.overrides?F:{overrides:D,fromKeys:z}})},[]),g=(0,Z.useCallback)((U,F)=>p([{nodePath:U,update:F}]),[p]),y=(0,Z.useCallback)(U=>{t(F=>{let D=U.flatMap(X=>{let te=ot(X.previousNodePath),ce=X.nodePath?ot(X.nodePath):null;if(te===ce)return[];let ge=Object.entries(X.fields).filter(([vn,Jt])=>F.overrides[te]?.[vn]===Jt);return ge.length>0?[{previousKey:te,key:ce,fields:ge}]:[]});if(D.length===0)return F;let z={...F.overrides},K=new Set,H=X=>(K.has(X)||(K.add(X),z[X]={...z[X]}),z[X]);for(let{previousKey:X,fields:te}of D){let ce=H(X);for(let[ge]of te)delete ce[ge]}for(let{key:X,fields:te}of D)if(X!==null)for(let[ce,ge]of te)z[X]?.[ce]===void 0&&(H(X)[ce]=ge);let{fromKeys:q}=F;for(let X of K){let te=z[X].from!==void 0;Object.keys(z[X]).length===0&&delete z[X],q.has(X)!==te&&(q===F.fromKeys&&(q=new Set(q)),te?q.add(X):q.delete(X))}return{overrides:z,fromKeys:q}})},[]),v=(0,Z.useCallback)((U,F)=>{if(U===null)return()=>{};let D=r.current.listeners.get(U);return D||(D=new Set,r.current.listeners.set(U,D)),D.add(F),()=>{D.delete(F),D.size===0&&r.current.listeners.delete(U)}},[]),_=(0,Z.useCallback)(U=>U===null?Go:r.current.snapshot[U]??Go,[]);Ho(()=>{let U=r.current.snapshot;r.current.snapshot=i;for(let F of new Set([...Object.keys(U),...Object.keys(i)]))if(U[F]!==i[F])for(let D of r.current.listeners.get(F)??[])D()},[i]);let S=(0,Z.useCallback)((U,F)=>{if(U===null)return()=>{};let D=a.current.listeners.get(U);return D||(D=new Set,a.current.listeners.set(U,D)),D.add(F),()=>{D.delete(F),D.size===0&&a.current.listeners.delete(U)}},[]),x=(0,Z.useCallback)(U=>U===null?Od:a.current.byNode.get(U)??Od,[]);Ho(()=>{let U=a.current.snapshot,F=new Map(a.current.byNode),D=new Set;for(let z of new Set([...Object.keys(U),...Object.keys(s)])){if(U[z]===s[z])continue;let K=z.lastIndexOf(".effects.");if(K===-1)throw new Error("Invalid effect drag override key");let H=z.slice(0,K),q=z.slice(K+9);D.has(H)||(F.set(H,{...F.get(H)}),D.add(H));let X=F.get(H);s[z]===void 0?delete X[q]:X[q]=s[z]}for(let z of D)Object.keys(F.get(z)).length===0&&F.delete(z);a.current.snapshot=s,a.current.byNode=F;for(let z of D)for(let K of a.current.listeners.get(z)??[])K()},[s]);let b=(0,Z.useCallback)(U=>{t(F=>{let D=F.overrides,z=ot(U);if(!D[z])return F;let K={...D};delete K[z];let H=F.fromKeys.has(z)?new Set(F.fromKeys):F.fromKeys;return H.delete(z),{overrides:K,fromKeys:H}})},[]),w=(0,Z.useCallback)(U=>{o(F=>{let D=null;for(let{nodePath:z,effectIndex:K,key:H,value:q}of U){let X=xs(z,K),te=(D??F)[X]?.[H];te===q||te?.type==="static"&&q.type==="static"&&Object.is(te.value,q.value)||(D===null&&(D={...F}),D[X]===F[X]&&(D[X]={...F[X]}),D[X][H]=q)}return D??F})},[]),M=(0,Z.useCallback)((U,F,D,z)=>w([{nodePath:U,effectIndex:F,key:D,value:z}]),[w]),T=(0,Z.useCallback)(U=>{U.length!==0&&o(F=>{let D=F;for(let{nodePath:z,effectIndex:K,update:H}of U){let q=xs(z,K),X=D[q]??Go,te=H(X);if(te===X)continue;let ce=Object.keys(te).length>0;!ce&&D[q]===void 0||(D===F&&(D={...F}),ce?D[q]=te:delete D[q])}return D})},[]),C=(0,Z.useCallback)(U=>{o(F=>{let D=U.flatMap(q=>{let X=xs(q.previousNodePath,q.effectIndex),te=q.nodePath?xs(q.nodePath,q.effectIndex):null;if(X===te)return[];let ce=Object.entries(q.fields).filter(([ge,vn])=>F[X]?.[ge]===vn);return ce.length>0?[{previousKey:X,key:te,fields:ce}]:[]});if(D.length===0)return F;let z={...F},K=new Set,H=q=>(K.has(q)||(K.add(q),z[q]={...z[q]}),z[q]);for(let{previousKey:q,fields:X}of D){let te=H(q);for(let[ce]of X)delete te[ce]}for(let{key:q,fields:X}of D)if(q!==null)for(let[te,ce]of X)z[q]?.[te]===void 0&&(H(q)[te]=ce);for(let q of K)Object.keys(z[q]).length===0&&delete z[q];return z})},[]),R=(0,Z.useCallback)((U,F)=>{o(D=>{let z=xs(U,F);if(!D[z])return D;let K={...D};return delete K[z],K})},[]),L=(0,Z.useCallback)(U=>{let F=d.current,D=U(F);D!==F&&(d.current=D,c(D))},[]),A=(0,Z.useCallback)(U=>{U.length!==0&&L(F=>{let D=F;for(let{nodePath:z,update:K}of U){let H=ot(z),q=D[H],X=K(q);X!==q&&(D===F&&(D={...F}),D[H]=X)}return D})},[L]),E=(0,Z.useCallback)((U,F)=>A([{nodePath:U,update:F}]),[A]),I=(0,Z.useCallback)(U=>{L(F=>{let D={...F};for(let z of U)delete D[ot(z.previousNodePath)];for(let z of U)z.nodePath!==null&&z.result!==null&&(D[ot(z.nodePath)]=z.result);return D})},[L]),O=(0,Z.useMemo)(()=>({subscribe:v,getSnapshot:_,subscribeEffects:S,getEffectSnapshot:x}),[_,x,v,S]),P=(0,Z.useCallback)(U=>i[ot(U)]??{},[i]),k=(0,Z.useCallback)((U,F)=>s[xs(U,F)]??{},[s]),W=(0,Z.useMemo)(()=>({propStatuses:l}),[l]),$=(0,Z.useMemo)(()=>({subscribe:(U,F)=>{if(U===null)return()=>{};let D=f.current.get(U);return D||(D=new Set,f.current.set(U,D)),D.add(F),()=>{D.delete(F),D.size===0&&f.current.delete(U)}},getSnapshot:U=>U===null?null:d.current[U]??null}),[]),V=(0,Z.useMemo)(()=>({getDragOverrides:P,getEffectDragOverrides:k}),[P,k]),G=(0,Z.useRef)(V);Ho(()=>{G.current=V},[V]);let j=(0,Z.useMemo)(()=>({setDragOverrides:m,updateDragOverrides:g,updateDragOverridesBatch:p,remapDragOverrideFields:y,clearDragOverrides:b,setEffectDragOverrides:M,updateEffectDragOverridesBatch:T,remapEffectDragOverrideFields:C,clearEffectDragOverrides:R,setPropStatuses:E,setPropStatusesBatch:A,remapPropStatuses:I}),[m,g,p,y,b,M,T,C,R,E,A,I]),Y=(0,Z.useMemo)(()=>({setDragOverridesBatch:h,setEffectDragOverridesBatch:w}),[h,w]);return(0,ft.jsx)(WM,{children:(0,ft.jsx)(VM,{children:(0,ft.jsx)(wc.Provider,{value:u,children:(0,ft.jsx)(Cf.Provider,{value:$,children:(0,ft.jsx)(A_.Provider,{value:W,children:(0,ft.jsx)($M,{dragOverridesSubscription:O,fromKeys:e.fromKeys,children:(0,ft.jsx)(I_.Provider,{value:V,children:(0,ft.jsx)(P_.Provider,{value:G,children:(0,ft.jsx)(F_.Provider,{value:j,children:(0,ft.jsx)(D_.Provider,{value:Y,children:n})})})})})})})})})})},wr=(0,U_.createContext)(null),B_=(0,k_.createContext)({premountFramesRemaining:0}),Xn=({from:n,durationInFrames:e,premountFor:t,postmountFor:i,style:r,styleWhilePremounted:s,styleWhilePostmounted:o,hideWhilePremounted:a})=>{let l=(0,As.useContext)(B_),c=de(),{fps:u}=Pt(),d=(0,As.useContext)(ui),f=t??Math.round(d*u),h=i??0,m=!c.isRendering&&(f!==0||h!==0),p=Sc(m)-l.premountFramesRemaining,g=n+e,y=(0,As.useContext)(xe),v=m_({absoluteFrame:yf(m),cumulatedFrom:y?y.cumulatedFrom+y.relativeFrom:0,from:n,parentPlaybackRate:y?.playbackRate??1,durationInFrames:e}),_=!c.isRendering&&p-n<-v&&p-(n-f)>=-v,S=!c.isRendering&&p-g>=-v&&p-(g+h)<-v,x=_||S,b=_?n:S?n+e-1:0,w=(0,As.useMemo)(()=>x?{...r,...a==="opacity"?{opacity:0}:{display:"none"},pointerEvents:"none",..._?s:{},...S?o:{}}:r,[x,a,S,_,r,o,s]);return{effectivePremountFor:f,effectivePostmountFor:h,premountingActive:_,postmountingActive:S,isPremountingOrPostmounting:x,freezeFrame:b,premountingStyle:w}},zg=typeof window>"u"?At.useEffect:At.useLayoutEffect,Rf=({getSequence:n,id:e})=>{let{registerSequence:t,unregisterSequence:i,updateSequence:r}=(0,At.useContext)(zi),s=(0,At.useContext)(ea),o=(0,At.useContext)(bc),a=(0,At.useRef)(n);zg(()=>{a.current=n},[n]);let l=(0,At.useRef)(null),c=n!==null&&!s&&!o,u=(0,At.useMemo)(()=>o&&!s&&n!==null?n():null,[o,n,s]);return(0,At.useEffect)(()=>{if(!c)return;let d=a.current;if(d===null)throw new Error("Expected a sequence registration getter");return t(d()),l.current=d,()=>{l.current=null,i(e)}},[e,t,c,i]),zg(()=>{o||s||n===null||l.current===null||l.current===n||(r(n()),l.current=n)},[o,n,s,r]),u},KM=(n,e)=>{for(let t of e){let i=t.split("."),r=[n],s=n;for(let o=0;o<i.length-1;o++){let a=i[o],l=s[a];if(l==null){s=null;break}s=l,r.push(s)}if(s!==null){delete s[i[i.length-1]];for(let o=r.length-1;o>0;o--){let a=r[o];if(Object.keys(a).length===0){let l=i[o-1];delete r[o-1][l]}else break}}}return n},If=(n,e)=>{let t={};for(let i of Object.keys(n)){let r=n[i];if(r.type!=="hidden")if(r.type==="enum"){t[i]=r;let s=e(i)??r.default,o=r.variants[s];o&&Object.assign(t,If(o,e))}else t[i]=r}return t},Pf=n=>{let e={},t=(i,r)=>{i in e||(e[i]=r)};for(let i of Object.keys(n)){let r=n[i];if(t(i,r),r.type==="enum")for(let s of Object.values(r.variants)){let o=Pf(s);for(let a of Object.keys(o))t(a,o[a])}}return e},bt=new Map,fd=new Map,Ud=new Set,jl=new Set,Rs=jl,Ai=n=>JSON.stringify([n.absolutePath,n.nodePath]),mr=(n=!1)=>{let e=new Set([...bt].filter(([,t])=>t.deleted).map(([t])=>t));if(!(!n&&e.size===Rs.size&&[...e].every(t=>Rs.has(t)))){Rs=e.size===0?jl:e;for(let t of Ud)t()}},ZM=n=>(Ud.add(n),()=>{Ud.delete(n)}),Nf=()=>{let n=de(),e=cn(ZM,()=>Rs,()=>jl);return n.isStudio&&!n.isRendering?e:jl},Kl={getSnapshot:()=>Rs,register:(n,e)=>{if(n===null||e===null)return;let t=Ai(e);fd.get(n)!==t&&(fd.set(n,t),Rs.size>0&&mr(!0))},isDeleted:(n,e)=>n!==null&&e.has(Ai(n)),isElementDeleted:(n,e)=>{if(!(0,V_.isValidElement)(n))return!1;let t=n.props._remotionInternalStack,i=t===void 0?void 0:fd.get(t);return i!==void 0&&e.has(i)},set:(n,e,t)=>{for(let i of n){let r=Ai(i),s=bt.get(r);s&&s.revision>e||bt.set(r,{id:e,revision:e,deleted:t})}mr()},rollback:(n,e)=>{for(let t of n){let i=Ai(t);bt.get(i)?.revision===e&&bt.delete(i)}mr()},rollbackRevision:n=>{for(let[e,t]of bt)t.revision===n&&bt.delete(e);mr()},remap:n=>{let e=n.flatMap(t=>{let i=Ai(t.previousNodePath),r=bt.get(i);if(r?.id!==t.revision)return[];let s=t.nodePath===null?null:Ai(t.nodePath);return i===s?[]:[{oldKey:i,newKey:s,deletion:r}]});if(e.length!==0){for(let{oldKey:t}of e)bt.delete(t);for(let{newKey:t,deletion:i}of e){if(t===null)continue;let r=bt.get(t);r&&r.revision>i.revision||bt.set(t,i)}mr()}},restore:(n,e,t)=>{for(let i of n){let r=Ai(i),s=bt.get(r);s&&s.revision<=e&&bt.set(r,{...s,revision:e,deleted:t})}mr()},prepareRetirement:(n,e)=>{let t=n.map(Ai);return()=>{let i=!1;for(let r of t){let s=bt.get(r);s!==void 0&&s.id<=e&&(i=bt.delete(r)||i)}i&&mr()}}},z_="remotion-react-refresh-started",JM="remotion-react-refresh-finished",Ff=(0,Lf.createContext)({overrideIdToNodePathMappings:{}}),QM=(0,Lf.createContext)({setOverrideIdToNodePath:()=>{throw new Error("OverrideIdsToNodePathsSettersContext not initialized")}}),kd=null,eE=n=>{kd=n},qo=({easing:n,forceSpringAllowTail:e})=>{switch(n.type){case"linear":return fr.linear;case"step1":return fr.step1;case"spring":return fr.spring({allowTail:e??n.allowTail??void 0,damping:n.damping,durationRestThreshold:n.durationRestThreshold??void 0,mass:n.mass,overshootClamping:n.overshootClamping,stiffness:n.stiffness});case"bezier":return ju(n.x1,n.y1,n.x2,n.y2);default:throw new TypeError(`Unsupported easing: ${JSON.stringify(n)}`)}},H_=({forceSpringAllowTail:n,status:e})=>{if(e.interpolationFunction!=="interpolate"||e.keyframes.length===0)return null;let t=[...e.keyframes].sort((s,o)=>s.frame-o.frame),i=t.map(s=>s.frame),r=t.map(s=>s.value);if(!r.every(s=>typeof s=="number"))return null;try{let s=ng({inputRange:i,outputRange:r,options:{easing:e.easing.map(o=>qo({easing:o,forceSpringAllowTail:n})),extrapolateLeft:e.clamping.left,extrapolateRight:e.clamping.right,output:e.output,posterize:e.posterize}});return o=>{try{return s(o)}catch{return null}}}catch{return null}},ma=({frame:n,forceSpringAllowTail:e,status:t})=>{let{keyframes:i,easing:r,clamping:s,interpolationFunction:o}=t;if(i.length===0)return null;let a=[...i].sort((u,d)=>u.frame-d.frame),l=a.map(u=>u.frame),c=a.map(u=>u.value);if(o==="interpolatePaths"){if(!c.every(u=>typeof u=="string"))return null;if(i.length===1)return c[0];if(!kd||s.left==="identity"||s.right==="identity")return null;try{return kd(n,l,c,{easing:r.map(u=>qo({easing:u,forceSpringAllowTail:e})),extrapolateLeft:s.left,extrapolateRight:s.right,posterize:t.posterize})}catch{return null}}if(o==="interpolateColors"){if(!c.every(u=>typeof u=="string"))return null;if(i.length===1)return c[0];try{return rg(n,l,c,{easing:r.map(u=>qo({easing:u,forceSpringAllowTail:e})),posterize:t.posterize})}catch{return null}}if(o!=="interpolate")return null;try{return vs(n,l,c,{easing:r.map(u=>qo({easing:u,forceSpringAllowTail:e})),extrapolateLeft:s.left,extrapolateRight:s.right,output:t.output,posterize:t.posterize})}catch{return null}},Mc=({frame:n,status:e})=>n*(e.keyframePlaybackRateAdjustment??1)-(e.keyframeDisplayOffsetAdjustment??0),ta=({dragOverrideValue:n,frame:e})=>{if(n===void 0)return{type:"none"};if(n.type==="static")return{type:"resolved",value:n.value};if(e===null)return{type:"none"};let t=ma({forceSpringAllowTail:null,frame:Mc({frame:e,status:n.status}),status:n.status});return t===null?{type:"none"}:{type:"resolved",value:t}},G_=({propStatus:n,dragOverrideValue:e,defaultValue:t,frame:i=null,shouldResortToDefaultValueIfUndefined:r=!1})=>{let s=ta({dragOverrideValue:e,frame:i});return s.type==="resolved"&&s.value!==void 0?s.value:n.status==="keyframed"?i!==null?ma({forceSpringAllowTail:null,frame:Mc({frame:i,status:n}),status:n}):r?t:void 0:n.codeValue===void 0&&r?t:n.codeValue},tE={type:"linear"},nE=({insertedKeyframeIndex:n,easingLength:e,keyframeCount:t})=>!(n>0&&n<t-1)||e===0?null:Math.min(n-1,e-1),iE=n=>({type:"static",value:n}),rE=({status:n,frame:e,value:t,defaultEasing:i=tE})=>{let r=n.keyframes.findIndex(a=>a.frame===e),s=r===-1?[...n.keyframes,{frame:e,value:t}].sort((a,l)=>a.frame-l.frame):n.keyframes.map((a,l)=>l===r?{frame:e,value:t}:a),o=[...n.easing];if(r===-1){let a=s.findIndex(u=>u.frame===e),l=nE({insertedKeyframeIndex:a,easingLength:o.length,keyframeCount:s.length}),c=l===null?i:o[l];o.splice(a,0,c)}for(;o.length<s.length-1;)o.push(i);return o.length>s.length-1&&(o.length=s.length-1),{type:"keyframed",status:{...n,keyframes:s,easing:o}}},sE=n=>{if(n?.type==="static")return n.value},Hg=n=>n!==null&&n.status==="keyframed",W_=(n,e)=>{if(e in n)return n[e];for(let t of Object.values(n))if(t.type==="enum")for(let i of Object.values(t.variants)){let r=W_(i,e);if(r)return r}},q_=({schema:n,currentValue:e,overrideValues:t,propStatus:i,frame:r})=>{let s={},o=new Set;for(let a of Object.keys(e)){let l=i?.[a]??null,c=W_(n,a);if(c?.type==="hidden")continue;let u;if(l===null){let d=ta({dragOverrideValue:t[a],frame:r});u=d.type==="resolved"?d.value:e[a]}else if(Hg(l)&&l.keyframeSyntax==="frame-callback"){let d=t[a],f=e[a];if(a==="volume"&&typeof f=="function"){let h=H_({status:d?.type==="keyframed"?d.status:l,forceSpringAllowTail:null});u=d?.type==="static"?d.value:h===null?f:m=>h(m)??f(m)}else u=e[a]}else if(Hg(l))if(c?.type==="array")u=e[a];else{let d=ta({dragOverrideValue:t[a],frame:r});d.type==="resolved"?u=d.value:r!==null?u=ma({forceSpringAllowTail:null,frame:Mc({frame:r,status:l}),status:l})??e[a]:u=e[a]}else l.status==="computed"?u=e[a]:u=G_({propStatus:l,dragOverrideValue:t[a],defaultValue:c?.default,frame:r,shouldResortToDefaultValueIfUndefined:!1});c?.type==="asset"&&typeof u=="string"&&u.startsWith(Ao)&&(u=Vu(u)),u===void 0&&o.add(a),s[a]=u}for(let a of Object.keys(t))if(n[a]?.type==="enum"){let l=Yu({schema:n,key:a,value:s[a]});for(let c of l)o.add(c)}return{merged:s,propsToDelete:o}},Nl=0;typeof window<"u"&&window.addEventListener(z_,()=>{Nl++});var $_=(n,e)=>{let t=e.split("."),i=n;for(let r of t){if(i==null||typeof i!="object")return;i=i[r]}return i},X_=({flatSchema:n,key:e,props:t})=>{let i=$_(t,e);if(!((n[e]?.type==="string"||n[e]?.type==="text-content")&&typeof i!="string"))return i},oE=(n,e,t)=>{let i={};for(let r of e)i[r]=t?X_({flatSchema:t,key:r,props:n}):$_(n,r);return i},aE=(n,e)=>Object.keys(If(n,t=>e[t])),lE=({flatSchema:n,props:e,valuesDotNotation:t,schemaKeys:i,propsToDelete:r})=>{let s={...e};for(let a of i){let l=t[a];if((n[a]?.type==="string"||n[a]?.type==="text-content")&&l===void 0)continue;let c=a.split(".");if(c.length===1){s[a]=l;continue}let u=s;for(let d=0;d<c.length-1;d++){let f=c[d];typeof u[f]=="object"&&u[f]!==null?u[f]={...u[f]}:u[f]={},u=u[f]}u[c[c.length-1]]=l}let o=new Set([...r].filter(a=>!((n[a]?.type==="string"||n[a]?.type==="text-content")&&t[a]===void 0)));return KM(s,o),s},Y_=(0,ye.createContext)(!1),cE=({children:n})=>ye.default.createElement(Y_.Provider,{value:!0},n),j_=(0,ye.createContext)(!1),uE=({children:n})=>ye.default.createElement(j_.Provider,{value:!0},n),$t=({Component:n,componentName:e,componentIdentity:t=null,schema:i,supportsEffects:r})=>{let s=Bm(i),o=Pf(s),a=Object.keys(o),l={},c=Nl,u=(0,ye.forwardRef)((d,f)=>{let{_remotionInternalStack:h,...m}=d,p=m,g=de(),y=Nf(),v=(0,ye.useContext)(Vi),_=(0,ye.useContext)(Y_),S=(0,ye.useContext)(j_);if(!g.isStudio&&!S||g.isRendering||!v||_)return ye.default.createElement(n,{...p,controls:null,ref:f});let x=(0,ye.useContext)(Ff),b=Ar(),w=b?.durationInFrames,M=b?.fps,T=b?.height,C=b?.width,R=(0,ye.useMemo)(()=>w===void 0||M===void 0||T===void 0||C===void 0?null:{durationInFrames:w,fps:M,height:T,width:C},[w,M,T,C]),L=p.controls,A=(0,ye.useMemo)(()=>{if(!L||Us(L)!==null||h===void 0)return L;let H={...L};return Ug(H,h),H},[h,L]);if(A)return ye.default.createElement(n,{...p,controls:A,ref:f});let[E]=(0,ye.useState)(()=>{if(!h)return String(Math.random());c!==Nl&&(l={},c=Nl);let H=l[h];if(H)return H;let q=String(Math.random());return l[h]=q,q}),I=g.isReadOnlyStudio?null:x.overrideIdToNodePathMappings[E]??null,O=N_(I),P=L_(I),k=(0,ye.useMemo)(()=>P?.canUpdate?Xu(P.props,R):void 0,[P,R]),W=a.some(H=>k?.[H]?.status==="keyframed"&&k[H].keyframeSyntax==="expression"||O[H]?.type==="keyframed"&&O[H].status.keyframeSyntax!=="frame-callback"),$=Sc(W),V=a.map(H=>X_({flatSchema:o,key:H,props:p})),G=(0,ye.useMemo)(()=>oE(p,a,o),V),[j]=(0,ye.useState)(()=>Zo(G));(0,ye.useLayoutEffect)(()=>{j.setSnapshot(G)},[G,j]);let Y=(0,ye.useMemo)(()=>{let H={schema:s,currentRuntimeValueDotNotation:G,runtimeValues:j.store,videoConfigValues:R,overrideId:E,supportsEffects:r,componentIdentity:t,componentName:e};return Ug(H,h),H},[G,h,E,j.store,R]);(0,ye.useLayoutEffect)(()=>{Kl.register(h??null,I)},[h,I]);let{merged:U,propsToDelete:F}=(0,ye.useMemo)(()=>q_({schema:s,currentValue:G,overrideValues:O,propStatus:k,frame:$}),[G,O,k,$]),D=aE(s,U),z=lE({flatSchema:o,props:p,valuesDotNotation:U,schemaKeys:D,propsToDelete:F}),K=k?.name;return o.name?.type==="hidden"&&K?.status==="static"&&(z.name=typeof K.codeValue=="string"?K.codeValue:void 0),Kl.isDeleted(I,y)?null:ye.default.createElement(n,{...z,controls:Y,ref:f})});return u.displayName=`withInteractivitySchema(${n.displayName||n.name||"Component"})`,u},K_=(0,ee.createContext)(!0),Gg=Er(xe.Provider),hd=[],dE=n=>n,fE=n=>n,hE=n=>n.current,pE=(n,e,t)=>{e.current=t,typeof n=="function"?n(t):n&&(n.current=t)},mE=n=>bw(n.current),gE=({timing:n,from:e=0,trimBefore:t=0,playbackRate:i=1,loop:r=!1,freeze:s,durationInFrames:o,children:a,name:l,height:c,width:u,showInTimeline:d=!0,hidden:f=!1,controls:h,refForOutline:m=null,_remotionInternalEffects:p,_remotionInternalTimelineTrack:g,_remotionInternalLoopDisplay:y,_remotionInternalStack:v,_remotionInternalSingleChildComponent:_,_remotionInternalSingleChildren:S,documentationLink:x,_remotionInternalPremountDisplay:b,_remotionInternalPostmountDisplay:w,_remotionInternalIsMedia:M,cropLeft:T,cropRight:C,cropTop:R,cropBottom:L,...A},E)=>{let{layout:I="absolute-fill"}=A,[O]=(0,ee.useState)(()=>String(Math.random())),P=(0,ee.useContext)(xe),k=(0,ee.useContext)(Yl),W=(0,ee.useContext)(Ir),$=(0,ee.useContext)(an),V=(0,ee.useContext)(yc),G=(0,ee.useRef)(!1),j=de(),Y=W&&j.isStudio&&!j.isRendering,U=(0,ee.useContext)(wr),F=g?.role??"clip",D=g?.seriesOffset??null,z=P?.playbackRate??1,K=z*i,H=P?P.cumulatedFrom+P.relativeFrom:0;if(I!=="absolute-fill"&&I!=="none")throw new TypeError(`The layout prop of <Sequence /> expects either "absolute-fill" or "none", but you passed: ${I}`);let q={cropLeft:T,cropRight:C,cropTop:R,cropBottom:L},X=Object.values(q).some(yo=>yo!==void 0);if(I==="none"&&X)throw new TypeError('The cropLeft, cropRight, cropTop and cropBottom props of <Sequence /> are only supported with layout="absolute-fill".');__(q);let{left:te,right:ce,top:ge,bottom:vn}=bf(q);if(I==="none"&&typeof A.style<"u")throw new TypeError('If layout="none", you may not pass a style. Passed: '+JSON.stringify(A.style));let{effectiveDurationInFrames:Jt,actualDurationInFrames:kt,loopPeriod:Qt,loopIteration:Zr,contentVisible:sr,inheritedFrozenFrame:Jr,currentFrameRef:Q}=n,pe=Pt(),De=o??1/0,le=De===1/0?pe.durationInFrames:De;if(typeof le!="number")throw new TypeError(`You passed to durationInFrames an argument of type ${typeof le}, but it must be a number.`);if(le<=0)throw new TypeError(`durationInFrames must be positive, but got ${le}`);if(typeof e!="number")throw new TypeError(`You passed to the "from" props of your <Sequence> an argument of type ${typeof e}, but it must be a number.`);if(!Number.isFinite(e))throw new TypeError(`The "from" prop of a sequence must be finite, but got ${e}.`);if(typeof t!="number")throw new TypeError(`You passed to the "trimBefore" prop of your <Sequence> an argument of type ${typeof t}, but it must be a number.`);if(t<0)throw new TypeError(`The "trimBefore" prop of <Sequence /> must be greater than or equal to 0, but got ${t}.`);if(Number.isNaN(t))throw new TypeError('The "trimBefore" prop of <Sequence /> must be a real number, but it is NaN.');if(!Number.isFinite(t))throw new TypeError(`The "trimBefore" prop of <Sequence /> must be finite, but it is ${t}.`);if(typeof r!="boolean")throw new TypeError(`The "loop" prop of <Sequence /> must be a boolean, but is of type ${typeof r}.`);if(r&&!Number.isFinite(o))throw new Error('The "loop" prop of <Sequence /> requires a finite "durationInFrames" prop, because a <Sequence /> has no intrinsic duration.');if(typeof s<"u"&&s!==null){if(typeof s!="number")throw new TypeError(`The "freeze" prop of <Sequence /> must be a number, but is of type ${typeof s}.`);if(Number.isNaN(s))throw new TypeError('The "freeze" prop of <Sequence /> must be a real number, but it is NaN.');if(!Number.isFinite(s))throw new TypeError(`The "freeze" prop of <Sequence /> must be finite, but it is ${s}.`)}let or=Qt===null?0:Zr*Qt,Qn=e+or,ar=(Qn-t/i)/z,lr=(P?.absoluteFrom??0)+ar,es=(0,ee.useContext)(Fr),_n=(0,ee.useContext)(wf),Bt=j.isStudio||_n,ts=(0,ee.useMemo)(()=>Bt&&I==="none"&&m===null?Mf.createRef():null,[Bt,I,m]),ei=(0,ee.useRef)(null),cr=m??(I==="none"?ts:ei),st=(0,ee.useMemo)(()=>P?.premounting||!!A._remotionInternalIsPremounting,[A._remotionInternalIsPremounting,P?.premounting]),Rn=(0,ee.useMemo)(()=>P?.postmounting||!!A._remotionInternalIsPostmounting,[A._remotionInternalIsPostmounting,P?.postmounting]),Je=H+ar,go=P?P.cumulatedFrom+P.relativeFrom:0,vo=P?go-P.cumulatedNegativeFrom/z:0,ur=Math.max(0,vo,H+Qn/z),dr=(Je-ur)*K,WS=P?.localFrameEnd??pe.durationInFrames,Yp=t+Math.min(De,Math.max(0,WS-Qn)*i),jp=(0,ee.useMemo)(()=>({playbackRate:K,absoluteFrom:lr,cumulatedFrom:H,relativeFrom:ar,cumulatedNegativeFrom:dr,durationInFrames:le,localFrameEnd:Yp,parentFrom:P?.relativeFrom??0,id:O,height:c??P?.height??null,width:u??P?.width??null,premounting:st,postmounting:Rn,premountDisplay:b??null,postmountDisplay:w??null}),[H,lr,ar,K,le,Yp,P,O,c,u,st,Rn,b,w,dr]),qS=(0,ee.useMemo)(()=>Qt===null?null:{iteration:Zr,durationInFrames:le},[le,Zr,Qt]),ns=(0,ee.useMemo)(()=>y||Qt===null?y:{numberOfTimes:kt/Qt,startOffset:0,durationInFrames:Qt},[kt,y,Qt]),qa=(0,ee.useMemo)(()=>l??"",[l]),$a=x??"https://www.remotion.dev/docs/sequence",Xa=(0,ee.useContext)(lc),_o=S===void 0?a:S,Ya=(0,ee.useMemo)(()=>_===void 0?xv(_o):_,[_o,_]),Kp=(0,ee.useRef)(_o);(0,ee.useLayoutEffect)(()=>{Kp.current=_o},[_o]);let ja=(0,ee.useMemo)(()=>_===void 0?mE.bind(null,Kp):null,[_]),Zp=h?Us(h)??v??null:v??null,Ka=(0,ee.useMemo)(()=>fE.bind(null,Zp),[Zp]),is=typeof s=="number"?s:null,Za=(0,ee.useMemo)(()=>hE.bind(null,Q),[Q]),Ja=t===0?null:t,Jp=P?.cumulatedNegativeFrom??0,Qp=M&&M.type!=="image"?M.data.startMediaFrom+Jp-dr:null,Qa=M&&M.type!=="image"?M.data.startMediaFrom+Jp:null,xu=is??(sr&&!$&&!st&&!Rn?Jr:null),em=M&&M.type!=="image"&&Qa!==null&&xu!==null?Qa+(ns?xu%ns.durationInFrames:xu)*M.data.playbackRate:null,Su=h?.schema,bu=h?.runtimeValues,wu=h?.overrideId,Mu=h?.supportsEffects,ti=h?.componentIdentity,Eu=h?.componentName,Tu=h?.videoConfigValues,el=(ti==="dev.remotion.remotion.Series"||ti==="dev.remotion.transitions.TransitionSeries")&&!r&&is===null&&Jr===null&&!f,tm=el&&o===void 0,nm=ti==="dev.remotion.remotion.Series.Sequence"||ti==="dev.remotion.transitions.TransitionSeries.Sequence"||ti==="dev.remotion.transitions.TransitionSeries.Transition"||ti==="dev.remotion.transitions.TransitionSeries.Overlay",tl=(0,ee.useMemo)(()=>p?.runtimeValues??null,[p]),nl=(0,ee.useMemo)(()=>Su===void 0||bu===void 0||wu===void 0||Mu===void 0||ti===void 0||Eu===void 0||Tu===void 0?null:{schema:Su,runtimeValues:bu,overrideId:wu,supportsEffects:Mu,componentIdentity:ti,componentName:Eu,videoConfigValues:Tu},[ti,Eu,Tu,wu,bu,Su,Mu]),im=(0,ee.useMemo)(()=>{let yo=U?{timelineTrack:{...U,role:F,seriesOffset:D}}:{};return M?M.type==="image"?{...yo,sequencePlaybackRate:i,type:"image",controls:nl,effects:p??hd,effectRuntimeValues:tl,displayName:qa,documentationLink:$a,duration:kt,from:e,trimBefore:Ja,id:O,loopDisplay:ns,parent:P?.id??null,postmountDisplay:w??null,premountDisplay:b??null,showInTimeline:d,timelineOrder:null,src:M.src,animated:M.animated,getStack:Ka,getCurrentFrame:Za,marker:null,refForOutline:cr??null,isInsideSeries:Xa,frozenFrame:is,singleChildComponent:Ya??null,getSingleChildProps:ja}:{...yo,type:M.type,loopVolumeCurveBehavior:M.loopVolumeCurveBehavior,sequencePlaybackRate:i,controls:nl,effects:p??hd,effectRuntimeValues:tl,displayName:qa,documentationLink:$a,duration:kt,from:e,trimBefore:Ja,id:O,loopDisplay:ns,parent:P?.id??null,playbackRate:M.data.playbackRate,postmountDisplay:w??null,premountDisplay:b??null,showInTimeline:d,timelineOrder:null,src:M.data.src,getStack:Ka,getCurrentFrame:Za,startMediaFrom:Qp??M.data.startMediaFrom,mediaFrameAtSequenceZero:Qa,muted:M.data.muted,marker:null,refForOutline:cr??null,isInsideSeries:Xa,frozenFrame:is,frozenMediaFrame:em,singleChildComponent:Ya??null,getSingleChildProps:ja}:{...yo,from:e,sequencePlaybackRate:i,trimBefore:Ja,duration:kt,...tm?{autoDuration:!0}:{},...el?{canInferDuration:!0}:{},...nm?{unclippedDuration:Jt}:{},id:O,displayName:qa,documentationLink:$a,parent:P?.id??null,type:"sequence",showInTimeline:d,timelineOrder:null,loopDisplay:ns,getStack:Ka,getCurrentFrame:Za,premountDisplay:b??null,postmountDisplay:w??null,controls:nl,effects:p??hd,effectRuntimeValues:tl,marker:null,refForOutline:cr??null,isInsideSeries:Xa,frozenFrame:is,singleChildComponent:Ya??null,getSingleChildProps:ja}},[O,U,F,D,Za,Ka,qa,i,P?.id,kt,tm,el,nm,Jt,e,Ja,d,ns,b,w,nl,p,tl,M,$a,cr,Xa,is,Qp,Qa,em,Ya,ja]),$S=(0,ee.useMemo)(()=>dE.bind(null,im),[im]),il=Rf({getSequence:j.isStudio||es?$S:null,id:O}),Cu=$||!sr,XS=FM(Y&&!f?{id:O,parent:P?.id??null,compositionId:pe.id,from:ur,end:H+(e+kt)/z}:null),rs=Y&&(!Cu||XS||V&&G.current);(ee.default.useInsertionEffect??ee.useLayoutEffect)(()=>{G.current=rs},[rs]);let Au=(Y?rs:sr)?a:null,rm=Au===null||typeof s>"u"||s===null?Au:(0,Ye.jsx)($n,{frame:s,children:Au}),Ru=rm===null?null:(0,Ye.jsx)(Yl.Provider,{value:qS??k,children:rm}),Iu=A.layout==="none"?void 0:A.style,Pu=v_({left:te,right:ce,top:ge,bottom:vn,style:Iu}),YS=(0,ee.useMemo)(()=>pE.bind(null,E,ei),[E,ei]),jS=(0,ee.useMemo)(()=>({flexDirection:void 0,...u?{width:u}:{},...c?{height:c}:{},...Iu??{},...Pu?{clipPath:Pu}:{}}),[Pu,c,Iu,u]);if(E!==null&&I==="none")throw new TypeError('It is not supported to pass both a `ref` and `layout="none"` to <Sequence />.');let sm=(0,ee.useMemo)(()=>Bt||il!==null?{type:"sequence",id:O,value:il,outlineChildrenRef:ts}:null,[ts,O,il,Bt]);if(f)return Bt||il!==null?(0,Ye.jsx)(Gg,{value:jp,_remotionCommitMetadata:sm,children:null}):null;let om=j.isStudio&&el,am=rs?(0,Ye.jsx)(RM,{dormant:Cu,children:Ru}):Ru,lm=Ru===null?om?a:null:A.layout==="none"?am:(0,Ye.jsx)(la,{ref:YS,style:jS,className:A.className,children:am}),cm=rs?(0,Ye.jsx)(IM,{dormant:Cu,frame:ur,children:lm}):lm,KS=(0,Ye.jsx)(Gg,{value:jp,_remotionCommitMetadata:sm,children:om?(0,Ye.jsx)(K_.Provider,{value:rs||sr,children:cm}):cm});return(0,Ye.jsx)(wr.Provider,{value:F==="track"||F==="clip"&&!d?U:null,children:KS})},vE=ee.default.memo((0,ee.forwardRef)(gE)),_E=({currentFrame:n,currentFrameRef:e})=>((0,ee.useLayoutEffect)(()=>{e.current=n},[n,e]),null),yE=(n,e)=>{let{from:t=0,trimBefore:i=0,playbackRate:r=1,loop:s=!1,durationInFrames:o=1/0,freeze:a}=n,l=(0,ee.useContext)(xe),c=l?.playbackRate??1,u=l?l.cumulatedFrom+l.relativeFrom:0,d=(0,ee.useContext)(Ir),f=(0,ee.useContext)(an),h=de(),m=d&&h.isStudio&&!h.isRendering,p=(0,ee.useContext)(K_),g=Pt(),y=Ds()?.durationInFrames??g.durationInFrames,v=Lr(),_=(0,ee.useRef)({playbackRate:r,frame:v});if(typeof r!="number"||!Number.isFinite(r)||r<=0)throw new TypeError(`The "playbackRate" prop of <Sequence /> must be a positive finite number, but got ${r}.`);if(_.current.frame!==v&&_.current.playbackRate!==r)throw new Error('The "playbackRate" prop of <Sequence /> must be constant. Animating playbackRate is not supported.');(0,ee.useLayoutEffect)(()=>{_.current={playbackRate:r,frame:v}},[v,r]);let S=Tn({durationInFrames:o,playbackRate:r,loop:s}),x=(v-u)*c,b=s&&Number.isFinite(o)?o/r:null,w=Number.isFinite(S)?S:Math.max(0,(y-u)*c-t),M=0;if(b!==null&&(!m||!f&&x>=t&&x<t+w)){let k=(x-t)/b,W=Math.round(k),$=Math.abs(k-W)<=Number.EPSILON*Math.max(1,Math.abs(k))*4,V=Math.ceil(w/b)-1;M=Math.max(0,Math.min(V,$?W:Math.floor(k)))}let T=t+S,C=m_({absoluteFrame:v,cumulatedFrom:u,from:t,parentPlaybackRate:c,durationInFrames:S}),R=p&&x-t>=-C&&x-T<-C,L=b===null?0:M*b,A=u+(t+L-i/r)/c,E=typeof a=="number"?a:(v-A)*(c*r),I=Sf()?E:null,O=(0,ee.useRef)(E),P=(0,ee.useMemo)(()=>({effectiveDurationInFrames:S,actualDurationInFrames:w,loopPeriod:b,loopIteration:M,contentVisible:R,inheritedFrozenFrame:I,currentFrameRef:O}),[S,w,b,M,R,I]);return(0,Ye.jsxs)(ee.default.Fragment,{children:[(0,Ye.jsx)(_E,{currentFrame:E,currentFrameRef:O}),(0,Ye.jsx)(vE,{...n,ref:e,timing:P})]})},Z_=(0,ee.forwardRef)(yE),xE=({freezeFrame:n,isPremountingOrPostmounting:e,premountingActive:t,postmountingActive:i,premountingStyle:r,from:s=0,durationInFrames:o,premountFor:a=0,postmountFor:l=0,style:c,styleWhilePremounted:u,styleWhilePostmounted:d,...f},h)=>(0,Ye.jsx)($n,{frame:n,active:e,_remotionInternalIsPremounting:t,children:(0,Ye.jsx)(Z_,{ref:h,from:s,durationInFrames:o,style:r??void 0,_remotionInternalPremountDisplay:a,_remotionInternalPostmountDisplay:l,_remotionInternalIsPremounting:t,_remotionInternalIsPostmounting:i,...f})}),SE=ee.default.memo((0,ee.forwardRef)(xE)),bE=(n,e)=>{if(n.layout==="none")throw new Error('`<Sequence>` with `premountFor` and `postmountFor` props does not support layout="none"');let{style:t,from:i=0,durationInFrames:r,premountFor:s=0,postmountFor:o=0,styleWhilePremounted:a,styleWhilePostmounted:l,...c}=n,{freezeFrame:u,isPremountingOrPostmounting:d,postmountingActive:f,premountingActive:h,premountingStyle:m}=Xn({from:i,durationInFrames:Tn({durationInFrames:r,playbackRate:c.playbackRate,loop:c.loop}),premountFor:s,postmountFor:o,style:t??null,styleWhilePremounted:a??null,styleWhilePostmounted:l??null,hideWhilePremounted:"opacity"});return(0,Ye.jsx)(SE,{...n,ref:e,freezeFrame:u,isPremountingOrPostmounting:d,postmountingActive:f,premountingActive:h,premountingStyle:m})},wE=(0,ee.forwardRef)(bE),ME=(n,e)=>{let t=de(),{fps:i}=Pt(),r=(0,ee.useContext)(ui);if(n.layout!=="none"&&!t.isRendering){let s=n.premountFor??Math.round(r*i);if(s||n.postmountFor)return(0,Ye.jsx)(wE,{ref:e,...n,premountFor:s})}return(0,Ye.jsx)(Z_,{...n,ref:e})},Df=(0,ee.forwardRef)(ME),Ec=Df,Nt=$t({Component:Df,componentName:"<Sequence>",componentIdentity:"dev.remotion.remotion.Sequence",schema:Ei,supportsEffects:!1}),ZN=$t({Component:Df,componentName:"<Sequence>",componentIdentity:null,schema:Gm,supportsEffects:!1}),EE={...Fn,...Vt,...Nn,...In,...Pn,...hs,...ps},TE=({elementRef:n,from:e,premountFor:t,postmountFor:i,styleWhilePremounted:r,styleWhilePostmounted:s,trimBefore:o,playbackRate:a,loop:l,freeze:c,durationInFrames:u,hidden:d,name:f,showInTimeline:h,stack:m,controls:p,children:g,...y})=>{let{effectivePremountFor:v,effectivePostmountFor:_,freezeFrame:S,isPremountingOrPostmounting:x,premountingActive:b,postmountingActive:w,premountingStyle:M}=Xn({from:e??0,durationInFrames:Tn({durationInFrames:u,playbackRate:a,loop:l}),premountFor:t??null,postmountFor:i??null,style:y.style??null,styleWhilePremounted:r??null,styleWhilePostmounted:s??null,hideWhilePremounted:"opacity"});return(0,Is.jsx)($n,{frame:S,active:x,_remotionInternalIsPremounting:b,children:(0,Is.jsx)(Nt,{layout:"none",from:e??0,trimBefore:o,playbackRate:a,loop:l,freeze:c,durationInFrames:u,hidden:d,name:f??"<AbsoluteFill>",showInTimeline:h??!0,controls:p,_remotionInternalStack:m,documentationLink:"https://www.remotion.dev/docs/absolute-fill",_remotionInternalPremountDisplay:v||null,_remotionInternalPostmountDisplay:_||null,_remotionInternalIsPremounting:b,_remotionInternalIsPostmounting:w,children:(0,Is.jsx)(la,{ref:n,...y,style:M??void 0,children:g})})})},Q_=(0,J_.forwardRef)((n,e)=>{if(Ar()!==null)return(0,Is.jsx)(TE,{...n,elementRef:e});let{from:i,premountFor:r,postmountFor:s,styleWhilePremounted:o,styleWhilePostmounted:a,trimBefore:l,playbackRate:c,loop:u,freeze:d,durationInFrames:f,hidden:h,name:m,showInTimeline:p,stack:g,controls:y,...v}=n;return h?null:(0,Is.jsx)(la,{...v,ref:e})});Q_.displayName="AbsoluteFillInner";var CE=$t({Component:Q_,componentName:"<AbsoluteFill>",componentIdentity:"dev.remotion.remotion.AbsoluteFill",schema:EE,supportsEffects:!1});je(CE);var ii=new Map,Ss=new Set,bs=n=>JSON.stringify([n.absolutePath,n.nodePath]),Dn={get:(n,e)=>ii.get(bs(n))?.get(e)??null,set:(n,e,t)=>{let i=bs(n),r=ii.get(i);if((r?.get(e)??null)!==t){if(t===null)r?.delete(e),r?.size===0&&ii.delete(i);else{let s=r??new Map;s.set(e,t),ii.set(i,s)}for(let s of Ss)s(n)}},copy:(n,e,t)=>{let i=Dn.get(n,e);i!==null&&Dn.set(n,t,i)},removeNode:n=>{if(ii.delete(bs(n)))for(let e of Ss)e(n)},remap:n=>{let e=n.map(({oldNodePath:t,nodePath:i})=>({oldNodePath:t,nodePath:i,props:ii.get(bs(t))}));for(let{oldNodePath:t}of e)ii.delete(bs(t));for(let{nodePath:t,props:i}of e)t!==null&&i&&ii.set(bs(t),i);for(let{oldNodePath:t,nodePath:i}of e){for(let r of Ss)r(t);if(i!==null)for(let r of Ss)r(i)}},clear:()=>ii.clear(),subscribe:n=>(Ss.add(n),()=>{Ss.delete(n)})},Se=new Map,Bd=new Set,Ll=new Map,Vd=new Set,Zl=new Set,Es=null,Fl=0,AE=0,Of=[],RE=[],Oe=n=>JSON.stringify([n.absolutePath,n.nodePath]),Jl=(n,e,t)=>{let{action:i}=t;if(i.type==="restore"){let a=new Set(i.fromItems.map(d=>d.id)),l=new Set(i.items.map(d=>d.id)),c=new Map(e.filter(d=>i.movedIds.includes(d.id)).map(d=>[d.id,d])),u=e.filter(d=>(!a.has(d.id)||l.has(d.id))&&!c.has(d.id));for(let d=0;d<i.items.length;d++){let f=i.items[d],h=u.findIndex(_=>_.id===f.id);if(!c.has(f.id)&&(a.has(f.id)||h!==-1))continue;let p=c.get(f.id)??n.recipes.get(f.id)??f,g=i.items.slice(d+1).find(_=>u.some(S=>S.id===_.id)),y=i.items.slice(0,d).reverse().find(_=>u.some(S=>S.id===_.id)),v=g?u.findIndex(_=>_.id===g.id):y?u.findIndex(_=>_.id===y.id)+1:u.length;u.splice(v,0,p)}return u}if(i.type==="delete")return i.ids.some(a=>!e.some(l=>l.id===a))?null:e.filter(a=>!i.ids.includes(a.id));if(i.type==="duplicate")return i.ids.some(a=>!e.some(l=>l.id===a))?null:e.flatMap(a=>{let l=i.ids.indexOf(a.id);return l===-1?[a]:[a,n.recipes.get(t.addedIds[l])]});if(i.beforeId!==null&&!e.some(a=>a.id===i.beforeId))return null;if(i.type==="add"){let a=i.beforeId===null?e.length:e.findIndex(l=>l.id===i.beforeId);return[...e.slice(0,a),n.recipes.get(t.addedIds[0]),...e.slice(a)]}let r=e.filter(a=>i.ids.includes(a.id));if(r.length!==i.ids.length)return null;if(i.beforeId!==null&&i.ids.includes(i.beforeId))return e;let s=e.filter(a=>!i.ids.includes(a.id)),o=i.beforeId===null?s.length:s.findIndex(a=>a.id===i.beforeId);return[...s.slice(0,o),...r,...s.slice(o)]},On=n=>{let e=n.compiled,t=n.compiled;for(let o of n.operations){if(o.status!=="queued"&&o.status!=="acknowledged")continue;let a=Jl(n,e,o);if(a===null){o.status="cancelled";continue}o.beforeItems=e,o.afterItems=a,e=a,o.status==="acknowledged"&&(t=Jl(n,t,o)??t)}n.operations.some(o=>o.status==="queued"||o.status==="acknowledged")||(n.frozenRuntime=!1,n.refreshMutationIds.clear());let i=new Map(n.compiled.map((o,a)=>[o.id,a])),r=new Map(t.map((o,a)=>[o.id,a])),s=o=>{let a=o,l=new Set;for(;!i.has(a.id)&&a.originId!==null&&!l.has(a.id);){l.add(a.id);let u=n.recipes.get(a.originId);if(!u)break;a=u}let c=i.get(a.id)??null;return{...o,descriptor:c===null?a.descriptor:null,sourceIndex:c,runtimeSourceIndex:c,persistedIndex:r.get(o.id)??null,propStatuses:Dn.get(n.nodePath,o.id)}};n.snapshot={nodePath:n.nodePath,compiledItems:n.compiled.map(s),persistedItems:t.map(s),items:e.map(s),operations:[...n.operations]}},sn=n=>{Of=[...Se.values()].map(e=>e.snapshot);for(let e of new Set(n))for(let t of Ll.get(e)??[])t();for(let e of Bd)e()},t0=n=>{let e=-1;for(let i=0;i<n.operations.length;i++){let r=n.operations[i];if(r.status==="queued")break;r.status==="acknowledged"&&r.mutationId!==null&&Vd.has(r.mutationId)&&(e=i)}if(e===-1)return!1;let{compiled:t}=n;for(let i of n.operations.splice(0,e+1))i.status==="acknowledged"&&(t=Jl(n,t,i)??t,i.status="settled");n.compiled=t.map(i=>({...i,originId:i.id,descriptor:null}));for(let i of n.compiled)n.recipes.set(i.id,i);return On(n),!0},n0=(n,e)=>{if(n===null)return()=>{};let t=Ll.get(n)??new Set;return t.add(e),Ll.set(n,t),()=>{t.delete(e),t.size===0&&Ll.delete(n)}},Wg=(n,e)=>{let t=Oe(n),i=Se.get(t);if(i)return i;let r=e.map(o=>{let a=`effect-${++Fl}`;return{id:a,definition:o,originId:a,descriptor:null}}),s={nodePath:n,compiled:r,operations:[],recipes:new Map(r.map(o=>[o.id,o])),frozenRuntime:!1,refreshPending:!1,refreshMutationIds:new Set,refreshSourceRevision:null,snapshot:{nodePath:n,compiledItems:[],persistedItems:[],items:[],operations:[]}};return On(s),Se.set(t,s),Of=[...Se.values()].map(o=>o.snapshot),s};Dn.subscribe(n=>{let e=Se.get(Oe(n));e&&(On(e),sn([Oe(n)]))});var qg=(n,e)=>{let t=Se.get(Oe(n));return t?.recipes.has(e)?t:[...Se.values()].find(i=>i.recipes.has(e))},Dl=()=>{let n=[];for(let[e,t]of Se)!t.frozenRuntime||t.refreshPending||t.refreshSourceRevision!==null&&t.refreshSourceRevision===Es&&[...t.refreshMutationIds].some(i=>!Zl.has(i))||(t.frozenRuntime=!1,t.refreshMutationIds.clear(),On(t),n.push(e));return n},$g=(n,e)=>{let t=new Set;for(let r of n){let s=Se.get(Oe(r.nodePath));!s||r.status!=="queued"||(r.status="acknowledged",r.mutationId=e,t.add(s))}Zl.add(e);let i=[];for(let r of t)On(r),t0(r),i.push(Oe(r.nodePath));i.push(...Dl()),i.length>0&&sn(i)},Ol={get:n=>Se.get(Oe(n))?.snapshot??null,getItems:(n,e)=>(e===null?Se.get(Oe(n)):Wg(n,e))?.snapshot.items??RE,getSnapshot:()=>Of,startSourceMutation:n=>{Es=n},finishSourceMutation:n=>{Es===n&&(Es=null);let e=Dl();e.length>0&&sn(e)},startRefresh:()=>{for(let n of Se.values())n.operations.some(e=>e.status==="queued"||e.status==="acknowledged")&&(n.frozenRuntime=!0,n.refreshPending=!0,n.refreshSourceRevision=Es)},acknowledgeMutation:n=>{Zl.add(n);let e=Dl();e.length>0&&sn(e)},getPropStatuses:(n,e)=>{let t=qg(n,e);return t?Dn.get(t.nodePath,e):null},setPropStatuses:(n,e,t)=>{let i=qg(n,e);i&&Dn.set(i.nodePath,e,t)},subscribe:n=>(Bd.add(n),()=>{Bd.delete(n)}),subscribeToNode:(n,e)=>n0(Oe(n),e),begin:({nodePath:n,definitions:e,action:t})=>{let i=Wg(n,e);if(t.type==="restore")for(let o of t.items)i.recipes.has(o.id)||i.recipes.set(o.id,o);let r=t.type==="add"?[{id:`effect-${++Fl}`,definition:t.definition,originId:null,descriptor:t.descriptor}]:t.type==="duplicate"?t.ids.map(o=>{let a=i.snapshot.items.find(l=>l.id===o);if(!a)throw new Error("The effect is no longer available.");return{id:`effect-${++Fl}`,definition:a.definition,originId:o,descriptor:null}}):[];for(let o of r)i.recipes.set(o.id,o);let s={id:++AE,get nodePath(){return i.nodePath},addedIds:r.map(o=>o.id),action:t.type==="add"?{type:"add",beforeId:t.index===null?null:i.snapshot.items[t.index]?.id??null}:t,status:"queued",mutationId:null,beforeItems:i.snapshot.items,afterItems:i.snapshot.items};return i.operations.push(s),t.type==="duplicate"&&t.ids.forEach((o,a)=>Dn.copy(i.nodePath,o,r[a].id)),On(i),sn([Oe(i.nodePath)]),s},resolveIndex:(n,e)=>{let t=Se.get(Oe(n))?.snapshot.persistedItems.findIndex(i=>i.id===e)??-1;return t<0?null:t},getItemsAfterOperation:n=>{let e=Se.get(Oe(n.nodePath));if(!e)return null;let t=e.compiled;for(let i of e.operations){if(i.status==="queued"||i.status==="acknowledged"){let r=Jl(e,t,i);if(r===null)return null;t=r}if(i===n)return t}return null},getOperationStatus:n=>n.status,setAddedDescriptor:(n,e)=>{let t=Se.get(Oe(n.nodePath));if(!t||n.action.type!=="add"||n.status==="failed"||n.status==="cancelled"||n.status==="settled")return;let i=n.addedIds[0];if(t.recipes.get(i)){for(let s of t.recipes.values()){let o=s,a=new Set;for(;o.id!==i&&o.originId!==null&&!a.has(o.id);){a.add(o.id);let l=t.recipes.get(o.originId);if(!l)break;o=l}o.id===i&&t.recipes.set(s.id,{...s,definition:e.definition,descriptor:s.id===i?e:s.descriptor})}On(t),sn([Oe(t.nodePath)])}},acknowledge:(n,e)=>$g([n],e),acknowledgeOperations:$g,settle:n=>{for(let t of n)Vd.add(t);let e=[];for(let[t,i]of Se){if(i.frozenRuntime){i.refreshPending=!1;for(let r of n)i.refreshMutationIds.add(r)}t0(i)&&e.push(t)}e.push(...Dl()),e.length>0&&sn(e)},rollback:n=>{let e=Se.get(Oe(n.nodePath));!e||n.status==="settled"||n.status==="failed"||n.status==="cancelled"||(n.status="failed",On(e),sn([Oe(e.nodePath)]))},remap:n=>{let e=n.map(({oldNodePath:i,nodePath:r})=>({oldKey:Oe(i),nodePath:r,entry:Se.get(Oe(i))}));for(let{oldKey:i}of e)Se.delete(i);Dn.remap(n);let t=[];for(let{oldKey:i,nodePath:r,entry:s}of e){if(!s)continue;if(t.push(i),r===null){for(let a of s.operations)a.status==="queued"&&(a.status="cancelled");continue}s.nodePath=r;let o=Oe(r);Se.set(o,s),t.push(o),On(s)}sn(t)},clear:()=>{let n=[...Se.keys()];for(let e of Se.values())for(let t of e.operations)t.status==="queued"&&(t.status="cancelled");Se.clear(),Dn.clear(),Vd.clear(),Zl.clear(),Es=null,sn(n)},invalidateFile:n=>{let e=[];for(let[t,i]of Se)if(i.nodePath.absolutePath===n){for(let r of i.operations)(r.status==="queued"||r.status==="acknowledged")&&(r.status="cancelled");Se.delete(t),Dn.removeNode(i.nodePath),e.push(t)}e.length>0&&sn(e)},reconcile:(n,e)=>{let t=Se.get(Oe(n));if(!t||t.operations.some(s=>s.status==="queued"||s.status==="acknowledged")||t.compiled.length===e.length&&t.compiled.every((s,o)=>s.definition===e[o]))return;let i=[...t.compiled],r=t.compiled.length===e.length&&t.compiled.every((s,o)=>s.definition.type===e[o].type);t.compiled=e.map((s,o)=>{if(r)return{...t.compiled[o],definition:s};let a=i.findIndex(u=>u.definition===s);if(a!==-1)return i.splice(a,1)[0];let l=i.findIndex(u=>u.definition.type===s.type);if(l!==-1)return{...i.splice(l,1)[0],definition:s};let c=`effect-${++Fl}`;return{id:c,definition:s,originId:c,descriptor:null}}),t.operations=[],t.recipes=new Map(t.compiled.map(s=>[s.id,s])),On(t),sn([Oe(t.nodePath)])},projectEffects:(n,e,t)=>{let i=n===null?null:Se.get(Oe(n));if(i&&t&&!i.frozenRuntime&&i.compiled.length===e.length&&i.compiled.every((a,l)=>a.definition===e[l].definition)&&i.compiled.forEach((a,l)=>t.set(a.id,e[l])),!i||!i.operations.some(a=>a.status==="queued"||a.status==="acknowledged"))return{effects:e,sourceIndices:null,itemIds:i?.snapshot.items.map(a=>a.id)??null};let r=[],s=[],o=[];for(let a of i.snapshot.items){let l=a.sourceIndex===null?null:i.compiled[a.sourceIndex]?.id,c=l!==null&&i.frozenRuntime?t?.get(l):a.sourceIndex===null?a.descriptor??t?.get(a.originId??a.id)??null:e[a.sourceIndex];c&&(t?.set(a.id,c),r.push(c),s.push(a.sourceIndex),o.push(a.id))}return{effects:r,sourceIndices:s,itemIds:o}}},i0=n=>{let e=n===null?null:Oe(n),t=(0,e0.useMemo)(()=>({subscribe:i=>n0(e,i),getSnapshot:()=>e===null?null:Se.get(e)?.snapshot??null}),[e]);return cn(t.subscribe,t.getSnapshot,()=>null)},Oi=new Map,Ul=new Map,zd=new WeakMap,Ql=new WeakMap,Hd=new Map,IE=mi.default.useInsertionEffect??mi.useLayoutEffect,PE=({sequenceKey:n,effectIndex:e,onSource:t})=>{let i=Oi.get(n);i||(i=new Map,Oi.set(n,i));let r=i.get(e);return r||(r=new Set,i.set(e,r)),r.add(t),Ul.get(n)?.forEach(s=>s()),()=>{r.delete(t),r.size===0&&i.delete(e),i.size===0&&Oi.delete(n)}},NE=(n,e,t)=>{if(Oi.size===0)return;let i=zd.get(n);if(!i)return;let r=Oi.get(i.sequenceKey)?.get(i.effectIndex);if(!r||r.size===0)return;let s=Ql.get(t);s||(s=new Map,Ql.set(t,s));let o=`${i.sequenceKey}\0${i.effectIndex}`;s.set(o,i),Hd.set(o,t),r.forEach(a=>{try{a(e)}catch{}})},LE=n=>{let e=Ql.get(n);Ql.delete(n),e?.forEach((t,i)=>{Hd.get(i)===n&&(Hd.delete(i),Oi.get(t.sequenceKey)?.get(t.effectIndex)?.forEach(r=>{try{r(null)}catch{}}))})},FE=(n,e)=>{let[t,i]=(0,mi.useState)(0);return(0,mi.useLayoutEffect)(()=>{if(e===null)return;let r=Ul.get(e);r||(r=new Set,Ul.set(e,r));let s=()=>i(o=>o+1);return r.add(s),Oi.has(e)&&s(),()=>{r.delete(s),r.size===0&&(Ul.delete(e),Oi.get(e)?.forEach(o=>{o.forEach(a=>{try{a(null)}catch{}})}))}},[e]),IE(()=>{if(e!==null)return n.forEach((r,s)=>{zd.set(r,{sequenceKey:e,effectIndex:s})}),()=>{n.forEach(r=>zd.delete(r))}},[n,e]),(0,mi.useMemo)(()=>e===null||t===0?n:n.slice(),[n,t,e])},pd={},r0=et.default.useInsertionEffect??et.useLayoutEffect,kl=(n,e)=>Object.is(n,e)?!0:n===null||e===null||typeof n!="object"||typeof e!="object"||Object.getPrototypeOf(n)!==Object.prototype||Object.getPrototypeOf(e)!==Object.prototype?!1:ff(n,e),DE=({descriptor:n,propStatusOverrides:e,dragOverrides:t,frame:i})=>{if(!e&&!t)return{params:n.params,effectKey:n.effectKey};let r={...n.params};if(e)for(let[s,o]of Object.entries(e))o!==void 0&&(r[s]=o);if(t)for(let[s,o]of Object.entries(t)){let a=ta({dragOverrideValue:o,frame:i});a.type==="resolved"&&(r[s]=a.value)}return{params:r,effectKey:n.definition.calculateKey(r)}},OE=(n,e)=>{if(!n)return null;let t={},i=!1;for(let[r,s]of Object.entries(n)){if(s.status==="static"){t[r]=s.codeValue,i=!0;continue}if(s.status==="keyframed"){let o=ma({forceSpringAllowTail:null,frame:Mc({frame:e,status:s}),status:s});o!==null&&(t[r]=o,i=!0)}}return i?t:null},ga=n=>{let e=(0,et.useContext)(an),t=(0,et.useRef)(null),i=t.current,r=i!==null&&i.definitions.length===n.length&&i.definitions.every((a,l)=>a===n[l].definition),s=r?i.controllers:n.map(a=>Zo(a.params)),o=r?i.definitions:Object.assign(n.map(a=>a.definition),{runtimeValues:s.map(a=>a.store)});return r0(()=>{if(t.current={definitions:o,controllers:s},!e||s.length===0||s.every((l,c)=>kl(l.store.getSnapshot(),n[c]?.params)))return;let a=!1;return queueMicrotask(()=>{a||s.forEach((l,c)=>{let u=n[c]?.params,d=l.store.getSnapshot();kl(u,d)||l.setSnapshot(u)})}),()=>{a=!0}},[e,s,n,o]),(0,et.useLayoutEffect)(()=>{o.forEach((a,l)=>{let c=n[l]?.params;kl(s[l].store.getSnapshot(),c)||s[l].setSnapshot(c)})},[s,n,o]),o},s0=({status:n,effectIndex:e,videoConfigValues:t})=>{if(!n)return{type:"cannot-update-sequence",reason:"not-found"};if(!n.canUpdate)return{type:"cannot-update-sequence",reason:n.reason};let i=n.effects.find(r=>r.effectIndex===e);return i?i.canUpdate?{type:"can-update-effect",props:Fo(i.props,t)}:{type:"cannot-update-effect",reason:i.reason}:{type:"cannot-update-effect",reason:"not-found"}},UE=({propStatuses:n,nodePath:e,effectIndex:t})=>s0({status:n[ot(e)]??null,effectIndex:t,videoConfigValues:e.videoConfigValues}),kE=(n,e)=>{if(n&&n.canUpdate)return Fo(n.props,e)},BE=(n,e)=>kE(n[ot(e)]??null,e.videoConfigValues),va=({effects:n,runtimeValues:e,overrideId:t,videoConfigValues:i})=>{let r=(0,et.useRef)(null),s=E_(e),{isStudio:o,isRendering:a}=de(),{overrideIdToNodePathMappings:l}=(0,et.useContext)(Ff),c=r.current,u=t?l[t]??null:null,d=o&&!a?u:null,f=i0(d),h=(0,et.useRef)(new Map),m=(0,et.useMemo)(()=>Ol.projectEffects(f?.nodePath??d,n,h.current),[f,d,n]),{effects:p}=m;(0,et.useLayoutEffect)(()=>{d!==null&&Ol.reconcile(d,n.map(C=>C.definition))},[d,f,n]);let g=jM(u),y=L_(u),v=(0,et.useMemo)(()=>Array.from({length:p.length},(C,R)=>{if(u===null)return null;let L=m.sourceIndices===null?R:m.sourceIndices[R],A=L==null?null:s0({status:y,effectIndex:L,videoConfigValues:i}),E=A?.type==="can-update-effect"?A.props:null,I=m.itemIds?.[R],O=I?Ol.getPropStatuses(u,I):null;return O===null?E:{...E,...Fo(O,i)}}),[p.length,u,y,i,m.sourceIndices,m.itemIds]),_=(0,et.useMemo)(()=>v.map((C,R)=>Object.values(C??{}).some(L=>L.status==="keyframed")||Object.values(g[R]??pd).some(L=>L.type==="keyframed")),[g,v]),S=Sc(_.some(Boolean)),b=(s===null?p:[...p,s]).map((C,R)=>{let L=v[R]??null,A=R<p.length?g[R]??pd:pd,E=Object.keys(A).length===0?null:A,I=_[R]?S:null,O=c?.prepared[R];if(O&&O.definition===C.definition&&O.sourceKey===C.effectKey&&kl(O.params,C.params)&&O.propStatus===L&&O.dragOverrides===E&&O.frame===I)return O;let P=OE(L??void 0,S),k=DE({descriptor:C,propStatusOverrides:P,dragOverrides:E,frame:S}),{params:W,effectKey:$}=k;return{definition:C.definition,sourceKey:C.effectKey,params:C.params!==null&&typeof C.params=="object"&&Object.getPrototypeOf(C.params)===Object.prototype?{...C.params}:C.params,propStatus:L,dragOverrides:E,frame:I,value:O&&O.value.definition===C.definition&&O.value.effectKey===$?O.value:{definition:C.definition,effectKey:$,params:W,memoized:!0}}}),M=c!==null&&c.effects.length===b.length&&c.effects.every((C,R)=>C===b[R].value)?c.effects:b.map(C=>C.value);r0(()=>{r.current={prepared:b,effects:M}},[M,b]);let T=(0,et.useMemo)(()=>o&&u!==null?ot(u):null,[o,u]);return FE(M,T)},o0=n=>{let e={},t=e;for(let i in n)Object.prototype.hasOwnProperty.call(n,i)&&(i.startsWith("data-")||i.startsWith("aria-"))&&(t[i]=n[i]);return e},Hi=({cropLeft:n,cropRight:e,cropTop:t,cropBottom:i,style:r,componentName:s})=>(__({cropLeft:n,cropRight:e,cropTop:t,cropBottom:i},s),(0,a0.useMemo)(()=>{let o=v_({...bf({cropLeft:n,cropRight:e,cropTop:t,cropBottom:i}),style:r});return o===null?r:{...r,clipPath:o}},[i,n,e,t,r])),_a=(0,Dr.createContext)(null),Gi=()=>{let n=(0,Dr.useContext)(_a);return n&&n.videoEnabled!==null?n.videoEnabled:typeof window>"u"?!0:window.remotion_videoEnabled!==!1},Tc=()=>{let n=(0,Dr.useContext)(_a);return!n||n.audioEnabled===null?typeof window>"u"?!0:window.remotion_audioEnabled:n.audioEnabled},VE=({children:n,videoEnabled:e,audioEnabled:t})=>{let i=(0,Dr.useMemo)(()=>({videoEnabled:e,audioEnabled:t}),[e,t]);return(0,l0.jsx)(_a.Provider,{value:i,children:n})},u0=(0,c0.createContext)(null),Xg=(n,e,t)=>{if(!(n.ref===e&&n.canvas===t)&&(n.canvas!==null&&(n.cleanup?n.cleanup():typeof n.ref=="function"?n.ref(null):n.ref&&(n.ref.current=null)),n.ref=e,n.canvas=t,n.cleanup=null,t!==null))if(typeof e=="function"){let i=e(t);n.cleanup=typeof i=="function"?i:null}else e&&(e.current=t)},d0=({sourceKey:n,contentKey:e,forwardedRef:t,onVideoFrame:i})=>{let r=(0,Ge.useContext)(u0),s=(0,Ge.useRef)(null),o=(0,Ge.useRef)({ref:t,canvas:null,cleanup:null}),[a,l]=(0,Ge.useState)(!1),c=i!==null,[u,d]=(0,Ge.useState)(c),f=(0,Ge.useRef)(i);f.current=i;let h=(0,Ge.useRef)(null),m=(0,Ge.useRef)(null),p=(0,Ge.useRef)(null),g=(0,Ge.useRef)(null),y=(0,Ge.useRef)(null);(0,Ge.useLayoutEffect)(()=>{Xg(o.current,t,s.current)},[t]),(0,Ge.useLayoutEffect)(()=>{if(r===null)return;let{sampleIndex:x,isPrimarySample:b,registry:w}=r,{canvases:M}=w,T=M.get(n)??[];M.set(n,T);let C=T.find(E=>!E.registrations.has(x));C||(C={registrations:new Map,primary:null,canvas:null,frame:null},T.push(C));let R={isPrimarySample:b,setPrimary:l,setHasFrameCallbacks:d,onVideoFrame:c?E=>f.current?.(E):null,draw:E=>{let I=s.current,O=I?.getContext("2d");!I||!O||(E&&(I.width!==E.width&&(I.width=E.width),I.height!==E.height&&(I.height=E.height),I.style.aspectRatio=`${E.width} / ${E.height}`),O.clearRect(0,0,I.width,I.height),E&&E.width>0&&E.height>0&&O.drawImage(E,0,0))}};if(C.registrations.set(x,R),C.primary===null||b&&!C.primary.isPrimarySample){C.primary?.setPrimary(!1),C.primary=R,C.canvas=h.current?.contentKey===e?h.current.canvas:null,C.frame=m.current?.contentKey===e?m.current.canvas:null;for(let E of C.registrations.values())E!==R&&(E.draw(C.canvas),C.frame&&E.onVideoFrame?.(C.frame))}let L=[...C.registrations.values()].some(E=>E.onVideoFrame!==null);!L&&C.primary===R&&(m.current=null,C.frame=null);for(let E of C.registrations.values())E.setHasFrameCallbacks(L);l(C.primary===R),C.primary!==R&&R.draw(C.canvas);let A=C;return A.frame&&R.onVideoFrame&&queueMicrotask(()=>{A.registrations.get(x)===R&&A.frame&&R.onVideoFrame?.(A.frame)}),g.current=()=>{A.primary!==R&&R.draw(A.canvas)},p.current=E=>{if(A.primary===R){A.canvas=E,h.current=E===null?null:{contentKey:e,canvas:E};for(let I of A.registrations.values())I!==R&&I.draw(E)}},y.current=E=>{if(A.primary!==R)return;let I="displayWidth"in E?E.displayWidth:"videoWidth"in E?E.videoWidth:"naturalWidth"in E?E.naturalWidth:E.width,O="displayHeight"in E?E.displayHeight:"videoHeight"in E?E.videoHeight:"naturalHeight"in E?E.naturalHeight:E.height;if(typeof I=="number"&&typeof O=="number"&&I>0&&O>0){let P=m.current?.canvas??document.createElement("canvas");P.width!==I&&(P.width=I),P.height!==O&&(P.height=O);let k=P.getContext("2d");k&&(k.clearRect(0,0,I,O),k.drawImage(E,0,0),m.current={contentKey:e,canvas:P},A.frame=P)}for(let P of A.registrations.values())P.onVideoFrame?.(E)},()=>{if(p.current=null,y.current=null,g.current=null,A.registrations.delete(x),A.registrations.size===0){T.splice(T.indexOf(A),1),T.length===0&&M.delete(n);return}if(A.primary===R){A.canvas=null,A.frame=null,A.primary=A.registrations.values().next().value;for(let I of A.registrations.values())I.draw(null),I.setPrimary(I===A.primary)}let E=[...A.registrations.values()].some(I=>I.onVideoFrame!==null);for(let I of A.registrations.values())I.setHasFrameCallbacks(E)}},[e,c,r,n]);let v=(0,Ge.useCallback)(x=>{s.current=x,Xg(o.current,o.current.ref,x),x===null?p.current?.(null):g.current?.()},[]),_=(0,Ge.useCallback)(x=>{p.current?.(x)},[]),S=(0,Ge.useCallback)(x=>{y.current?.(x)},[]);return{primary:r===null||a,canvasRef:v,onCanvasUpdated:r===null?null:_,onVideoFrame:r===null?i:u?S:null}},f0=(n,e,t)=>{switch(n){case"fill":return[0,0,e.width,e.height,0,0,t.width,t.height];case"contain":{let i=Math.min(t.width/e.width,t.height/e.height),r=(t.width-e.width*i)/2,s=(t.height-e.height*i)/2;return[0,0,e.width,e.height,r,s,e.width*i,e.height*i]}case"cover":{let i=Math.max(t.width/e.width,t.height/e.height),r=(t.width-e.width*i)/2,s=(t.height-e.height*i)/2;return[0,0,e.width,e.height,r,s,e.width*i,e.height*i]}default:throw new Error("Unknown fit: "+n)}},zE=(n,e)=>{let t=[n.BACK],i=[n.BLEND,n.DEPTH_TEST,n.STENCIL_TEST,n.CULL_FACE,n.SCISSOR_TEST,n.RASTERIZER_DISCARD,n.POLYGON_OFFSET_FILL,n.SAMPLE_ALPHA_TO_COVERAGE,n.SAMPLE_COVERAGE],r=[n.PACK_ROW_LENGTH,n.PACK_SKIP_PIXELS,n.PACK_SKIP_ROWS,n.UNPACK_ROW_LENGTH,n.UNPACK_IMAGE_HEIGHT,n.UNPACK_SKIP_PIXELS,n.UNPACK_SKIP_ROWS,n.UNPACK_SKIP_IMAGES];return(s,o,a)=>{n.bindFramebuffer(n.FRAMEBUFFER,null),n.drawBuffers(t),n.readBuffer(n.BACK),n.viewport(0,0,s,o),n.scissor(0,0,s,o);for(let l of i)n.disable(l);n.enable(n.DITHER),n.colorMask(!0,!0,!0,!0),n.depthMask(!0),n.stencilMask(4294967295),n.clearColor(0,0,0,0),n.clearDepth(1),n.clearStencil(0),n.useProgram(null),n.bindVertexArray(null),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindBuffer(n.PIXEL_PACK_BUFFER,null),n.bindBuffer(n.PIXEL_UNPACK_BUFFER,null);for(let l=0;l<e;l++)n.bindSampler(l,null);n.activeTexture(n.TEXTURE0),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4);for(let l of r)n.pixelStorei(l,0);n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,a),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL)}},yr=class extends Error{canvas;constructor(e){super("WebGL context was lost while rendering effects"),this.name="WebGLContextLostError",this.canvas=e}},HE="https://remotion.dev/docs/troubleshooting/webgl2-context",ec=class extends Error{},h0=(n,e)=>`Failed to acquire ${n} context for ${e}. Pass --gl=angle when using the CLI, set chromiumOptions: { gl: "angle" } when using SSR APIs, or set "OpenGL render backend" to "angle" in the Advanced section when rendering in the Studio. See ${HE}`,GE=n=>new Error(h0("WebGL",n)),p0=n=>new ec(h0("WebGL2",n)),Yg=n=>{setTimeout(()=>{n.getExtension("WEBGL_lose_context")?.loseContext()},0)},tc=class{width;height;pairs=new Map;allocated=new Map;lostContexts=new Set;onContextLost;disposed=!1;constructor(e,t,i){this.width=e,this.height=t,this.onContextLost=i}resize(e,t){this.width=e,this.height=t;for(let i of this.allocated.keys())i.width!==e&&(i.width=e),i.height!==t&&(i.height=t)}owns(e){return this.allocated.has(e)}assertWebGLContextsNotLost(){for(let[e,t]of this.allocated)t.gl&&this.getCheckedEntry(e)}getCanvas(e,t){if(this.disposed)throw new Error("Effect chain state was used after it had been cleaned up");let i=this.pairs.get(e);return i||(i=[null,null],this.pairs.set(e,i)),i[t]??=this.allocateCanvas(e),i[t]}getPair(e){return this.getCanvas(e,0),this.getCanvas(e,1),this.pairs.get(e)}getCheckedEntry(e){let t=this.allocated.get(e);if(this.lostContexts.has(e)||t?.gl?.isContextLost())throw new yr(e);return t??null}assertContextNotLost(e){this.getCheckedEntry(e)}prepareWebGL(e,t){let i=this.getCheckedEntry(e);if(!i?.reset)throw new Error("WebGL effect target is not owned by this pool");i.reset(e.width,e.height,t)}retireWebGL(e){let t=this.allocated.get(e);if(!t)return;let{gl:i}=t;this.allocated.delete(e);let r=this.pairs.get("webgl2");r&&(r[0]===e&&(r[0]=null),r[1]===e&&(r[1]=null));try{i&&Yg(i),this.onContextLost(e)}finally{e.width=0,e.height=0,this.lostContexts.delete(e)}}dispose(){if(!this.disposed){this.disposed=!0;for(let[e,{gl:t}]of this.allocated)t&&Yg(t),e.width=0,e.height=0;this.allocated.clear(),this.pairs.clear(),this.lostContexts.clear()}}allocateCanvas(e){let t=document.createElement("canvas");switch(t.width=this.width,t.height=this.height,e){case"2d":{if(!t.getContext("2d",{colorSpace:"srgb"}))throw new Error("Failed to acquire 2D context for effects");return this.allocated.set(t,{gl:null,reset:null}),t}case"webgl2":{let i=[],r=o=>{let{statusMessage:a}=o;o.isTrusted&&a&&i.push(a)};t.addEventListener("webglcontextcreationerror",r);let s=t.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(t.removeEventListener("webglcontextcreationerror",r),!s){let o=p0("effects");throw i.length>0&&(o.message+=` Browser reported "${i.join(" | ")}".`),o}return t.addEventListener("webglcontextlost",()=>{this.disposed||!this.allocated.has(t)||(this.lostContexts.add(t),this.onContextLost(t))}),t.addEventListener("webglcontextrestored",()=>{this.disposed||!this.allocated.has(t)||(s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),this.lostContexts.delete(t))}),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),this.allocated.set(t,{gl:s,reset:zE(s,s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS))}),t}case"webgpu":{if(typeof navigator>"u"||!("gpu"in navigator)||!t.getContext("webgpu"))throw new Error("WebGPU is not available in this environment for effects");return this.allocated.set(t,{gl:null,reset:null}),t}default:{let i=e;throw new Error(`Unknown effect backend: ${i}`)}}}},WE=n=>{let e=[],t=[],i=null;for(let r of n){let{backend:s}=r.definition;i===null||s===i?(t.push(r),i=s):(e.push({backend:i,effects:t}),t=[r],i=s)}return i!==null&&t.length>0&&e.push({backend:i,effects:t}),e},jg=!1,Uo=null,m0=()=>{if(jg&&typeof window<"u"&&window.remotion_puppeteerTimeout!==void 0)throw new Error('WebGPU device was lost during rendering. Retry the render or use preferredEffectBackend: "webgl2".');return Uo||(Uo=(async()=>{if(typeof navigator>"u"||!("gpu"in navigator))return null;let{gpu:n}=navigator,e=await n.requestAdapter();if(!e)return null;let t=await e.requestDevice(),i=!1;try{let r=document.createElement("canvas");r.width=1,r.height=1;let s=r.getContext("webgpu");if(!s)return null;let o=null;try{t.pushErrorScope("validation");try{s.configure({device:t,format:n.getPreferredCanvasFormat(),alphaMode:"premultiplied"}),s.getCurrentTexture().createView()}finally{o=await t.popErrorScope()}}finally{s.unconfigure()}if(o)return null;i=!0}finally{i||t.destroy()}return t.lost?.then(()=>{jg=!0,Uo=Promise.resolve(null)}),t})().catch(()=>null),Uo)},Ii=[],na=!1,g0=[],Gd=[],Bl=new Set,Vl=()=>{let n=[];try{for(;Gd.length>0;)try{Gd.shift()()}catch(e){n.push(e)}}finally{let e=g0.shift();e?e():na=!1}if(n.length===1)throw n[0];if(n.length>1)throw new AggregateError(n,"Shared WebGL cleanup failed")},Uf=n=>{Gd.push(n),na||(na=!0,Vl())},qE=n=>(Bl.add(n),()=>{if(Bl.delete(n),Bl.size===0){for(let e of Ii)e.pool.dispose();Ii.length=0}}),$E=async(n,e)=>{await new Promise(t=>{na?g0.push(t):(na=!0,t())});try{let t=Ii.findIndex(o=>o.width===n&&o.height===e),r=(t===-1?null:Ii.splice(t,1)[0])??(Ii.length===2?Ii.shift():null);if(r)return r.pool.resize(n,e),r.width=n,r.height=e,Ii.push(r),{pool:r.pool,release:Vl};let s=new tc(n,e,o=>{let a=[];for(let l of[...Bl])try{l(o)}catch(c){a.push(c)}if(s.owns(o)&&Uf(()=>s.retireWebGL(o)),a.length===1)throw a[0];if(a.length>1)throw new AggregateError(a,"Shared WebGL invalidation failed")});return Ii.push({pool:s,width:n,height:e}),{pool:s,release:Vl}}catch(t){throw Vl(),t}},$o=n=>{let e=[];for(let t of n)try{t.definition.cleanup(t.state)}catch(i){e.push(i)}if(e.length===1)throw e[0];if(e.length>1)throw new AggregateError(e,"Effect cleanup failed")},Wd=n=>{let e=n.cleanupRegistry;n.cleanupRegistry=[],n.setupCache=new WeakMap;try{$o(e)}finally{try{n.unsubscribeWebGL?.(),n.unsubscribeWebGL=null,n.webglPool=null,n.requestRedraw=null}finally{n.pool.dispose()}}},v0=(n,e,t=null)=>{let i={width:n,height:e,contentRect:t??{x:0,y:0,width:n,height:e},preferredEffectBackend:typeof window>"u"?"auto":window.remotion_preferredEffectBackend??"auto",gpuDevice:null,selections:new WeakMap,pool:new tc(n,e,()=>{}),webglPool:null,releaseWebGL:null,unsubscribeWebGL:null,webglGeneration:0,lastLostWebGLCanvas:null,requestRedraw:null,onWebGLContextLost:r=>{let s=i.cleanupRegistry.filter(o=>o.target===r);if(!(s.length===0&&!(i.releaseWebGL&&i.webglPool?.owns(r)))){i.webglGeneration++,i.lastLostWebGLCanvas=r,i.cleanupRegistry=i.cleanupRegistry.filter(o=>o.target!==r);for(let o of s)i.setupCache.get(o.definition)?.delete(r);try{$o(s)}finally{!i.pendingRun&&!i.cleanupRequested&&i.requestRedraw?.()}}},setupCache:new WeakMap,cleanupRegistry:[],currentRunId:0,pendingRun:null,cleanupRequested:!1};return i},qd=n=>{n.cleanupRequested||(n.cleanupRequested=!0,n.currentRunId++,LE(n),n.pendingRun||(n.webglPool?Uf(()=>Wd(n)):Wd(n)))},XE=(n,e,t,i)=>{let r=e,s=n.setupCache.get(r);if(s||(s=new WeakMap,n.setupCache.set(r,s)),s.has(t))return s.get(t);i==="webgl2"&&n.webglPool.prepareWebGL(t,!1);let o;try{o=e.setup(t)}catch(a){if(i==="webgl2"){n.webglPool.assertContextNotLost(t);try{n.webglPool.retireWebGL(t)}catch(l){throw new AggregateError([a,l],"Effect setup and cleanup failed")}}throw a}return s.set(t,o),n.cleanupRegistry.push({backend:i,definition:r,state:o,target:t}),o},_0=new WeakMap,YE=n=>_0.get(n)??null,$d=async(n,e,t,i)=>{let{state:r,source:s,output:o,width:a,height:l}=n,{resolved:c,gpuDevice:u,rerunIfInvalid:d}=i,f=()=>r.currentRunId!==t,{webglGeneration:h}=r,m=()=>{if(r.releaseWebGL){if(r.webglGeneration!==h&&r.lastLostWebGLCanvas)throw new yr(r.lastLostWebGLCanvas);r.webglPool.assertWebGLContextsNotLost()}},p=WE(c),g=s,y=null;if(p.length===0){if(s===o)return!0;let w=o.getContext("2d");if(!w)throw new Error("Failed to acquire 2D context for output canvas");return w.clearRect(0,0,a,l),w.drawImage(g,0,0,a,l),!0}let v=e,_=null,S=[],x=!0;try{for(let w=0;w<p.length;w++){let M=p[w],T=0;for(let R of M.effects){if(f())return!1;let L=M.backend==="webgl2"?r.webglPool:r.pool,A=L.getCanvas(M.backend,T),E=R.implementation,I=XE(r,E,A,M.backend);if(f()||(m(),NE(R.original,g,r),f()))return!1;M.backend==="webgl2"&&L.prepareWebGL(A,v);let O={contentRect:r.contentRect,final:w===p.length-1&&R===M.effects[M.effects.length-1],precise:null,check:null};_0.set(A,O);try{E.apply({source:g,target:A,state:I,params:R.params,width:r.width,height:r.height,outputWidth:a,outputHeight:l,contentRect:r.contentRect,gpuDevice:u,flipSourceY:M.backend==="webgl2"?v:!1})}finally{O.check&&S.push(O.check)}if(M.backend==="webgl2"&&L.assertContextNotLost(A),f())return!1;_?.close(),_=null,M.backend==="webgl2"&&(v=!0),g=A,T=T===0?1:0}if(S.length>0&&(x=(await Promise.all(S)).every(Boolean),S.length=0,!x||f()))break;y=g??y;let C=p[w+1];if(C&&C.backend!==M.backend&&y)if(M.backend==="2d"&&C.backend==="webgl2")g=y,v=!0;else{if(_=await createImageBitmap(y,{imageOrientation:C.backend==="webgl2"?"flipY":"none"}),f())return!1;m(),g=_,C.backend==="webgl2"&&(v=!1)}}}finally{_?.close(),S.length>0&&await Promise.all(S)}if(f())return!1;if(!x){if(!d)throw new Error("Effect chain validation failed after retrying in 8-bit");return $d(n,e,t,{...i,rerunIfInvalid:!1})}if(m(),!y)return!0;let b=o.getContext("2d");if(!b)throw new Error("Failed to acquire 2D context for output canvas");return b.clearRect(0,0,a,l),b.drawImage(y,0,0,a,l),!0},jE=async(n,e,t)=>{let{state:i,source:r,width:s,height:o,effects:a}=n,l=["webgpu","webgl2","2d"];i.preferredEffectBackend!=="auto"&&(l.splice(l.indexOf(i.preferredEffectBackend),1),l.unshift(i.preferredEffectBackend));let c=[],u=null;for(let g of a){if(g.params.disabled)continue;let y=g.definition.implementations??{[g.definition.backend]:g.definition},v=!1,_=null,S=i.selections.get(g.definition),x=S===void 0?l:[S.backend,...l.filter(b=>b!==S.backend)];for(let b of x){let w=y[b];if(w){if(b==="webgpu"){if(typeof window<"u"&&window.remotion_disableWebGpuEffects)continue;if(u=await m0(),i.currentRunId!==e)return!1;if(!u)continue;let{limits:M}=u;if(M&&(i.width>M.maxTextureDimension2D||i.height>M.maxTextureDimension2D))continue}if(b==="webgl2"&&!i.releaseWebGL){i.unsubscribeWebGL??=qE(i.onWebGLContextLost);let M=await $E(i.width,i.height);if(i.webglPool=M.pool,i.releaseWebGL=M.release,i.currentRunId!==e)return!1}if(Object.keys(y).length>1)try{(b==="webgl2"?i.webglPool:i.pool).getCanvas(b,0)}catch(M){if(!t)throw M;_=M;continue}i.selections.set(g.definition,{backend:b,implementation:w}),c.push({definition:{backend:b},implementation:w,original:g,params:g.params}),v=!0;break}}if(!v)throw _??new Error(`No supported implementation for effect "${g.definition.type}" (preferred backend: ${i.preferredEffectBackend})`)}let d=u!==i.gpuDevice,f=new Set(c.map(g=>g.implementation)),h=i.cleanupRegistry.filter(g=>d||!f.has(g.definition));if(h.length>0){let g=new Set(h.filter(v=>v.backend==="webgpu").map(v=>v.target));g.size>0&&(h=i.cleanupRegistry.filter(v=>d||!f.has(v.definition)||g.has(v.target)));let y=new Set(h);i.cleanupRegistry=i.cleanupRegistry.filter(v=>!y.has(v));for(let v of h)i.setupCache.get(v.definition)?.delete(v.target);if(i.webglPool&&!i.releaseWebGL)try{$o(h.filter(v=>v.backend!=="webgl2"))}finally{let v=h.filter(_=>_.backend==="webgl2");v.length>0&&Uf(()=>$o(v))}else $o(h)}if(i.gpuDevice=u,i.currentRunId!==e)return!1;if(i.width===s&&i.height===o||typeof OffscreenCanvas<"u"&&r instanceof OffscreenCanvas&&r.width===i.width&&r.height===i.height||!a.some(g=>!g.params.disabled))return $d(n,!0,e,{resolved:c,gpuDevice:u,rerunIfInvalid:!0});let m=c[0],p=await createImageBitmap(r,{resizeWidth:i.width,resizeHeight:i.height,imageOrientation:m.definition.backend==="webgl2"?"flipY":"none"});try{return i.currentRunId!==e?!1:await $d({...n,source:p},!1,e,{resolved:c,gpuDevice:u,rerunIfInvalid:!0})}finally{p.close()}},ya=async n=>{let{state:e}=n;if(e.cleanupRequested)throw new Error("Effect chain state was used after it had been cleaned up");let t=++e.currentRunId,i=e.pendingRun,r,s=new Promise(o=>{r=o});e.pendingRun=s;try{if(i&&await i,e.currentRunId!==t)return!1;for(let o=0;;o++)try{return await jE(n,t,o===0)}catch(a){if(e.currentRunId!==t)return!1;let l=a;if(e.releaseWebGL)try{e.webglPool.assertWebGLContextsNotLost()}catch(c){l=c}if(!(l instanceof yr)&&!(l instanceof ec))throw l;if(o===2)throw l instanceof yr&&e.webglPool.retireWebGL(l.canvas),new Error("WebGL context remained unavailable while rendering effects. Recovery failed after two retries. Try reducing rendering concurrency or GPU memory usage. "+l.message,{cause:l});if(l instanceof yr&&e.webglPool.retireWebGL(l.canvas),await new Promise(c=>setTimeout(c,o*50)),e.currentRunId!==t)return!1}}finally{try{e.pendingRun===s&&(e.pendingRun=null,e.cleanupRequested&&Wd(e))}finally{try{let{releaseWebGL:o}=e;e.releaseWebGL=null,o?.()}finally{r()}}}},x0=(0,y0.createContext)(null),xa=(n=null,e=null)=>{let t=Qu((0,Mn.useContext)(x0)??(typeof window>"u"?"auto":window.remotion_preferredEffectBackend??"auto")),i=n?.width,r=n?.height;n&&(pr(i,"effectsOutputSize.width","on an effect-capable component"),pr(r,"effectsOutputSize.height","on an effect-capable component"));let s=(0,Mn.useRef)(null),o=(0,Mn.useRef)(!1),[a,l]=(0,Mn.useState)(0);return(0,Mn.useEffect)(()=>(o.current=!1,()=>{o.current=!0,s.current&&(qd(s.current),s.current=null)}),[]),(0,Mn.useMemo)(()=>({recoveryRevision:a,get:(c,u)=>{if(c=e?.width??i??c,u=e?.height??r??u,o.current)return null;let d=s.current,f=e?.contentRect??null;return(!d||d.width!==c||d.height!==u||d.contentRect.x!==(f?.x??0)||d.contentRect.y!==(f?.y??0)||d.contentRect.width!==(f?.width??c)||d.contentRect.height!==(f?.height??u)||d.preferredEffectBackend!==t)&&(d&&qd(d),s.current=v0(c,u,f),s.current.requestRedraw=()=>{o.current||l(h=>h+1)},s.current.preferredEffectBackend=t),s.current}}),[i,r,t,a,e])},KE=({width:n,height:e,fit:t,className:i,style:r,effects:s,effectsOutputSize:o,onCanvasUpdated:a,...l},c)=>{let u=(0,Rt.useRef)(null),d=xa(o),f=(0,Rt.useRef)(null),h=(0,Rt.useRef)(0),m=(0,Rt.useMemo)(()=>typeof document>"u"?null:document.createElement("canvas"),[]),p=(0,Rt.useCallback)(g=>{let y=u.current,v=n??g.displayWidth,_=e??g.displayHeight;if(!y)throw new Error("Canvas ref is not set");if(!m)throw new Error("Source canvas is not available");let S=f.current;if(S&&S.canvas===y&&S.chainState===d&&S.imageData===g&&S.effects===s&&S.fit===t&&S.canvasWidth===v&&S.canvasHeight===_)return Promise.resolve(!0);f.current=null;let x=++h.current;m.width=v,m.height=_;let b=m.getContext("2d");if(!b)throw new Error("Could not get 2d context for source canvas");return b.drawImage(g,...f0(t,{height:g.displayHeight,width:g.displayWidth},{width:v,height:_})),y.width=v,y.height=_,ya({state:d.get(v,_),source:m,effects:s,output:y,width:v,height:_}).then(w=>(w&&h.current===x&&(f.current={canvas:y,chainState:d,imageData:g,effects:s,fit:t,canvasWidth:v,canvasHeight:_},a?.(y)),w))},[d,s,t,e,a,m,n]);return(0,Rt.useEffect)(()=>{let g=u.current;if(!g)return;let y=()=>{f.current=null,h.current++};return g.addEventListener("contextrestored",y),()=>{g.removeEventListener("contextrestored",y)}},[]),(0,Rt.useImperativeHandle)(c,()=>({draw:p,getCanvas:()=>{if(!u.current)throw new Error("Canvas ref is not set");return u.current},clear:()=>{let g=u.current?.getContext("2d");if(!g)throw new Error("Could not get 2d context");f.current=null,h.current++,g.clearRect(0,0,u.current.width,u.current.height),a?.(u.current)}}),[p,a]),(0,S0.jsx)("canvas",{ref:u,className:i,style:r,...l})},ZE=Rt.default.forwardRef(KE),b0=async({resolvedSrc:n,signal:e,requestInit:t,contentType:i})=>{if(typeof ImageDecoder>"u")throw new Error("Your browser does not support the WebCodecs ImageDecoder API.");let r=await fetch(n,{...t,signal:e}),{body:s}=r;if(!s)throw new Error("Got no body");let o=new ImageDecoder({data:s,type:i??r.headers.get("Content-Type")??"image/gif"});await Promise.all([o.completed,o.tracks.ready]);let{selectedTrack:a}=o.tracks;if(!a)throw o.close(),new Error("No selected track");return{decoder:o,selectedTrack:a}},JE=5,Kg=({loopBehavior:n,durationFound:e,timeInSec:t})=>n==="loop"?e?t%e:t:Math.min(t,e||1/0),QE=async({resolvedSrc:n,signal:e,requestInit:t,currentTime:i,initialLoopBehavior:r})=>{let{decoder:s,selectedTrack:o}=await b0({resolvedSrc:n,signal:e,requestInit:t,contentType:null}),a=[],l=null,c=async h=>{let m=a.find(g=>g.frameIndex===h);if(m&&m.frame)return m;let p=await s.decode({frameIndex:h,completeFramesOnly:!0});return m?m.frame=p.image:a.push({frame:p.image,frameIndex:h,timeInSeconds:p.image.timestamp/1e6}),{frame:p.image,frameIndex:h,timeInSeconds:p.image.timestamp/1e6}},u=h=>{let p=a.filter(g=>g.frame).sort((g,y)=>{let v=Math.abs(g.timeInSeconds-h),_=Math.abs(y.timeInSeconds-h);return v-_});for(let g=0;g<p.length;g++){if(g<JE)continue;let y=p[g];y.frame?.close(),y.frame=null}},d=async({timeInSec:h,loopBehavior:m})=>{let p=Kg({durationFound:l,loopBehavior:m,timeInSec:h}),y=a.filter(_=>_.timeInSeconds<=p).map(_=>_.frameIndex).reduce((_,S)=>Math.max(_,S),0),v=y;for(;;){let _=await c(v);if(v++,!_.frame)throw new Error("No frame found");if(!_.frame.duration||(v===o.frameCount&&l===null&&(l=(_.frame.timestamp+_.frame.duration)/1e6),_.timeInSeconds>p||v===o.frameCount))break}o.frameCount-y<3&&m==="loop"&&await c(0),u(p)};return await d({timeInSec:i,loopBehavior:r}),await d({timeInSec:i,loopBehavior:r}),{close:()=>{for(let h of a)h.frame?.close(),h.frame=null;s.close()},getFrame:async(h,m)=>{if(l!==null&&h>l&&m==="clear-after-finish")return null;let p=Kg({loopBehavior:m,durationFound:l,timeInSec:h});await d({timeInSec:p,loopBehavior:m});let y=a.filter(v=>v.frame).reduce((v,_)=>{let S=Math.abs(v.timeInSeconds-p),x=Math.abs(_.timeInSeconds-p);return S<x?v:_});if(!y.frame)throw new Error("No frame found");return y},frameCount:o.frameCount}},eT=({frame:n,playbackRate:e,fps:t})=>n*e/t,w0=async({resolvedSrc:n,signal:e,requestInit:t,contentType:i})=>{let{decoder:r,selectedTrack:s}=await b0({resolvedSrc:n,signal:e,requestInit:t,contentType:i});try{let{image:o}=await r.decode({frameIndex:s.frameCount-1,completeFramesOnly:!0});try{if(o.duration===null)throw new Error("Could not determine animated image duration");return(o.timestamp+o.duration)/1e6}finally{o.close()}}finally{r.close()}},zl=n=>{if(!n)return null;let e={...n};delete e.signal;let{headers:t,...i}=e;return JSON.stringify({...i,headers:t?Array.from(new Headers(t).entries()):null})},Ps=n=>typeof window>"u"?n:new URL(n,document.baseURI).href,tT={src:{type:"asset",assetType:"image",default:void 0,description:"Source",keyframable:!1},...Fn,loop:zm,...Ln,...Vt,...Nn,...In,...Pn},E0=(0,Ee.forwardRef)(({src:n,width:e,height:t,onError:i,loopBehavior:r="loop",playbackRate:s=1,fit:o="fill",requestInit:a,effects:l,effectsOutputSize:c,controls:u,onCanvasUpdated:d,...f},h)=>{let m=Ps(n),[p,g]=(0,Ee.useState)(null),y=p?.decoder??null,v=(0,Ee.useRef)(null),{delayRender:_,continueRender:S}=ln(),x=Os(),b=qn(),{fps:w}=Pt(),M=eT({frame:b,playbackRate:s,fps:w}),T=(0,Ee.useRef)(M);T.current=M;let C=zl(a),R=(0,Ee.useRef)(a);R.current=a;let L=(0,Ee.useRef)(null),A=va({effects:l,overrideId:u?.overrideId??null,runtimeValues:u?.runtimeValues??null,videoConfigValues:u?.videoConfigValues??null});(0,Ee.useImperativeHandle)(h,()=>{let I=L.current?.getCanvas();if(!I)throw new Error("Canvas ref is not set");return I},[]);let[E]=(0,Ee.useState)(()=>r);return(0,Ee.useLayoutEffect)(()=>{let I=_(`Rendering <AnimatedImage/> with src="${m}"`),O=new AbortController,P=!1,k=!1,W=null,$=()=>{k||(k=!0,S(I))};return QE({resolvedSrc:m,signal:O.signal,requestInit:R.current,currentTime:T.current,initialLoopBehavior:E}).then(V=>{if(P){V.close();return}W=V,v.current=V,g({decoder:V,handle:I})}).catch(V=>{if(!P){if(V.name==="AbortError"){$();return}i?(i?.(V),$()):x(V)}}),()=>{P=!0,v.current=null,W?.close(),O.abort(),$()}},[m,i,C,E,S,_,x]),(0,Ee.useLayoutEffect)(()=>{if(!y||!p||v.current!==y)return;let I=_(`Rendering frame at ${M} of <AnimatedImage src="${n}"/>`);S(p.handle);let O=!1;return y.getFrame(M,r).then(async P=>{if(O)return;if(P===null){L.current?.clear(),S(I);return}await L.current?.draw(P.frame)&&!O&&S(I)}).catch(P=>{O||(i?(i(P),S(I)):x(P))}),()=>{O=!0,S(I)}},[M,y,p,r,i,n,S,_,A,o,e,t,x,c?.width,c?.height]),(0,Un.jsx)(ZE,{ref:L,width:e,height:t,fit:o,effects:A,effectsOutputSize:c??null,onCanvasUpdated:d,...f})});E0.displayName="AnimatedImageContent";var Xd=({src:n,width:e,height:t,onError:i,fit:r,playbackRate:s,loopBehavior:o,id:a,className:l,style:c,durationInFrames:u,from:d,premountFor:f,postmountFor:h,styleWhilePremounted:m,styleWhilePostmounted:p,cropLeft:g,cropRight:y,cropTop:v,cropBottom:_,requestInit:S,effects:x=[],effectsOutputSize:b,controls:w,motionBlur:M,...T})=>{let C=(0,Ee.useMemo)(()=>({type:"image",src:Ps(n),animated:{loopBehavior:o??"loop",requestInit:S??null}}),[n,o,S]),R=ga(x),{effectivePostmountFor:L,effectivePremountFor:A,freezeFrame:E,isPremountingOrPostmounting:I,postmountingActive:O,premountingActive:P,premountingStyle:k}=Xn({from:d??0,durationInFrames:Tn({durationInFrames:u,playbackRate:s,loop:T.loop}),premountFor:f??null,postmountFor:h??null,style:c??null,styleWhilePremounted:m??null,styleWhilePostmounted:p??null,hideWhilePremounted:"display-none"}),W=Hi({cropLeft:g,cropRight:y,cropTop:v,cropBottom:_,style:k,componentName:"<AnimatedImage />"}),$=o0(T),V={src:n,width:e,height:t,onError:i,fit:r,loopBehavior:o,id:a,className:l,style:W??void 0,requestInit:S,...$};return(0,Un.jsx)($n,{frame:E,active:I,_remotionInternalIsPremounting:P,children:(0,Un.jsx)(Nt,{layout:"none",from:d??0,playbackRate:s,durationInFrames:u,name:"<AnimatedImage>",documentationLink:"https://www.remotion.dev/docs/animatedimage",controls:w,_remotionInternalEffects:R,_remotionInternalPremountDisplay:A||null,_remotionInternalPostmountDisplay:L||null,_remotionInternalIsPremounting:P,_remotionInternalIsPostmounting:O,_remotionInternalIsMedia:C,...T,children:(0,Un.jsx)(Pr,{children:M.primary?(0,Un.jsx)(E0,{...V,ref:M.canvasRef,effects:x,effectsOutputSize:b??null,controls:w,onCanvasUpdated:M.onCanvasUpdated}):(0,Un.jsx)("canvas",{...$,ref:M.canvasRef,id:a,className:l,width:e,height:t,style:{width:e,height:t,...W}})})})})},nT=n=>{let{fps:e}=Pt(),{delayRender:t,continueRender:i}=ln(),r=Os(),{src:s,requestInit:o,trimBefore:a}=n,l=(0,Ee.useRef)(o);l.current=o;let c=(0,Ee.useRef)(n.onError);c.current=n.onError;let[u,d]=(0,Ee.useState)(null),[f,h]=(0,Ee.useState)(null);return(0,Ee.useLayoutEffect)(()=>{let m=t(`Finding duration of <AnimatedImage src="${s}" />`),p=new AbortController,g=!1;return w0({resolvedSrc:Ps(s),signal:p.signal,requestInit:l.current,contentType:null}).then(y=>{g||d({durationInFrames:Math.ceil(y*e)-(a??0),handle:m})}).catch(y=>{g||(c.current?(c.current(y),h(m)):r(y))}),()=>{g=!0,p.abort(),i(m)}},[r,i,t,e,s,a]),(0,Ee.useLayoutEffect)(()=>{u!==null&&i(u.handle),f!==null&&i(f)},[i,u,f]),u===null||f!==null?null:(0,Un.jsx)(Xd,{...n,durationInFrames:u.durationInFrames})},iT=(n,e)=>{let t=Gi(),i=(0,Ee.useContext)(xe),r=n.controls?Us(n.controls):null,s=(0,Ee.useMemo)(()=>JSON.stringify(["animated-image",Ps(n.src),zl(n.requestInit),r,i?.absoluteFrom,i?.playbackRate,n.from,n.trimBefore,n.durationInFrames,n.playbackRate,n.loop,n.loopBehavior,n.freeze]),[r,i?.absoluteFrom,i?.playbackRate,n.src,n.requestInit,n.from,n.trimBefore,n.durationInFrames,n.playbackRate,n.loop,n.loopBehavior,n.freeze]),o=d0({sourceKey:s,contentKey:JSON.stringify([Ps(n.src),zl(n.requestInit)]),forwardedRef:e,onVideoFrame:null});if(t===!1)return null;if(!o.primary)return(0,Un.jsx)(Xd,{...n,motionBlur:o,loop:!1,durationInFrames:n.loop?void 0:n.durationInFrames});if(n.loop&&n.durationInFrames===void 0){let a=Ps(n.src),l=zl(n.requestInit);return(0,M0.createElement)(nT,{...n,key:`${a}-${l}-${n.trimBefore??0}`,motionBlur:o})}return(0,Un.jsx)(Xd,{...n,motionBlur:o})},T0=$t({Component:(0,Ee.forwardRef)(iT),componentName:"<AnimatedImage>",componentIdentity:"dev.remotion.remotion.AnimatedImage",schema:tT,supportsEffects:!0});T0.displayName="AnimatedImage";je(T0);var rT={type:"boolean",default:!1,description:"Disabled"},sT=n=>n,oT=n=>{let e="backend"in n?n.backend:["webgpu","webgl2","2d"].find(a=>n.implementations[a]);if(!e)throw new Error(`Effect "${n.type}" must provide at least one implementation`);let t="backend"in n?n:{...n,...n.implementations[e],backend:e},{calculateKey:i,validateParams:r}=t,s={...t,documentationLink:t.documentationLink??null,calculateKey:a=>{let l=a.disabled??!1;return`${i(a)}-disabled-${l}`},schema:{disabled:rT,...t.schema}};return(a={})=>(r(a),{definition:s,params:a,effectKey:s.calculateKey(a),memoized:!1})},Wi=(0,wt.createContext)({registerRenderAsset:()=>{},unregisterRenderAsset:()=>{},renderAssets:[]}),aT=({children:n,collectAssets:e})=>{let[t,i]=(0,wt.useState)([]),r=(0,wt.useRef)([]),s=(0,wt.useCallback)(l=>{ed(l),r.current=[...r.current,l],i(r.current)},[]);e&&(0,wt.useImperativeHandle)(e,()=>({collectAssets:()=>{let l=r.current;return r.current=[],i([]),l}}),[]);let o=(0,wt.useCallback)(l=>{r.current=r.current.filter(c=>c.id!==l),i(r.current)},[]);(0,wt.useLayoutEffect)(()=>{typeof window<"u"&&(window.remotion_collectAssets=()=>{let l=r.current;return r.current=[],i([]),l})},[]);let a=(0,wt.useMemo)(()=>({registerRenderAsset:s,unregisterRenderAsset:o,renderAssets:t}),[t,s,o]);return(0,C0.jsx)(Wi.Provider,{value:a,children:n})},A0=Symbol("Thumbnail"),lT=n=>{if("toBase64"in n&&typeof n.toBase64=="function")return n.toBase64();let e="";for(let t=0;t<n.length;t+=32768)e+=String.fromCharCode(...n.subarray(t,t+32768));return btoa(e)},cT=({filename:n,content:e,downloadBehavior:t})=>{let{registerRenderAsset:i,unregisterRenderAsset:r}=(0,Bs.useContext)(Wi),s=de(),o=qn(),[a]=(0,Bs.useState)(()=>String(Math.random()));return(0,Bs.useLayoutEffect)(()=>{if(s.isRendering)return e instanceof Uint8Array?i({type:"artifact",id:a,content:lT(e),filename:n,frame:o,contentType:"binary",downloadBehavior:t??null}):i(e===A0?{type:"artifact",id:a,filename:n,frame:o,contentType:"thumbnail",downloadBehavior:t??null}:{type:"artifact",id:a,content:e,filename:n,frame:o,contentType:"text",downloadBehavior:t??null}),()=>r(a)},[e,s.isRendering,n,o,a,i,r,t]),null};cT.Thumbnail=A0;var Cc=({trimAfter:n,mediaDurationInFrames:e,playbackRate:t,trimBefore:i})=>{let r=e;return typeof n<"u"&&(r=n),typeof i<"u"&&(r-=i),r/t},kf=({durationInFrames:n,trimAfter:e,trimBefore:t})=>{let i=n===void 0?void 0:(t??0)+n;return i===void 0?e:e===void 0?i:Math.min(e,i)},R0=(0,Vn.createContext)(null),uT=()=>Vn.default.useContext(Yl),Ac=({durationInFrames:n,times:e=1/0,children:t,name:i,showInTimeline:r,playbackRate:s,...o})=>{let a=qn(),l=Pt(),c=Ds()?.durationInFrames??l.durationInFrames,u=(0,Vn.useContext)(xe),d=u?.playbackRate??1,h=n/(s??1),m=u?u.cumulatedFrom+u.relativeFrom:0,p=Math.max(0,(c-m)*d),g=m-(u?.cumulatedNegativeFrom??0)/d,y=m+Math.min(p,h*e)/d;if(ni(n,{component:"of the <Loop /> component",allowFloats:!0}),typeof e!="number")throw new TypeError(`You passed to "times" an argument of type ${typeof e}, but it must be a number.`);if(e!==1/0&&e%1!==0)throw new TypeError(`The "times" prop of a loop must be an integer, but got ${e}.`);if(e<0)throw new TypeError(`The "times" prop of a loop must be at least 0, but got ${e}`);let v=Math.ceil(p/h),_=Math.min(v,e),S=h*(_-1),x=a/h,b=Math.round(x),w=Math.abs(x-b)<=Number.EPSILON*Math.max(1,Math.abs(x))*4,M=Math.max(0,Math.min(_-1,w?b:Math.floor(x))),T=w?a:M*h,C=Math.max(0,Math.min(T,S)),R=(0,Vn.useMemo)(()=>({numberOfTimes:Math.min(p/h,e),startOffset:-C,durationInFrames:h}),[p,C,h,e]),L=(0,Vn.useMemo)(()=>({iteration:M,durationInFrames:n}),[M,n]),A=(0,Vn.useMemo)(()=>({startFrame:m,firstVisibleFrame:g,endFrame:y,playbackRate:d}),[m,g,y,d]);return _===0?null:(0,Hl.jsx)(R0.Provider,{value:A,children:(0,Hl.jsx)(Yl.Provider,{value:L,children:(0,Hl.jsx)(Nt,{durationInFrames:n,from:C,name:i??"<Loop>",documentationLink:"https://www.remotion.dev/docs/loop",_remotionInternalLoopDisplay:R,...o,showInTimeline:r,playbackRate:s,children:t})})})};Ac.useLoop=uT;var ht=({logLevel:n,tag:e,message:t,mountTime:i})=>{let r=[i?Date.now()-i+"ms ":null,e].filter(Boolean).join(" ");Ae.trace({logLevel:n,tag:null},`[${r}]`,t)},Rc=(0,Vs.createContext)({}),Zg={},md=[];var N0=({children:n})=>{let[e,t]=(0,Vs.useState)(()=>Zg);return(0,Vs.useEffect)(()=>{let i=()=>{t(Zg)};return md.push(i),()=>{md=md.filter(r=>r!==i)}},[]),(0,P0.jsx)(Rc.Provider,{value:e,children:n})},L0=n=>{let e=n.indexOf("#");return e===-1?null:e},dT=n=>{let e=L0(n);return e===null?n:n.slice(0,e)},Or=n=>{let e=(0,I0.useContext)(Rc),t=L0(n),i=dT(n);return e[i]?t!==null?e[i]+n.slice(t):e[i]:n};var Ic=(n,e)=>{if(typeof n.volume!="number"&&typeof n.volume!="function"&&typeof n.volume<"u")throw new TypeError(`You have passed a volume of type ${typeof n.volume} to your <${e} /> component. Volume must be a number or a function with the signature '(frame: number) => number' undefined.`);if(typeof n.volume=="number"&&!Number.isFinite(n.volume))throw new TypeError(`You have passed a volume of ${n.volume} to your <${e} /> component. Volume must be a real number.`);if(typeof n.volume=="number"&&n.volume<0)throw new TypeError(`You have passed a volume below 0 to your <${e} /> component. Volume must be between 0 and 1`);if(typeof n.playbackRate!="number"&&typeof n.playbackRate<"u")throw new TypeError(`You have passed a playbackRate of type ${typeof n.playbackRate} to your <${e} /> component. Playback rate must a real number or undefined.`);if(typeof n.playbackRate=="number"&&(isNaN(n.playbackRate)||!Number.isFinite(n.playbackRate)||n.playbackRate<=0))throw new TypeError(`You have passed a playbackRate of ${n.playbackRate} to your <${e} /> component. Playback rate must be a real number above 0.`);if(typeof n.preservePitch!="boolean"&&typeof n.preservePitch<"u")throw new TypeError(`'preservePitch' must be a boolean or undefined but got '${typeof n.preservePitch}' instead`)},fT=(n,e)=>{if(typeof n<"u"){if(typeof n!="number")throw new TypeError(`type of startFrom prop must be a number, instead got type ${typeof n}.`);if(isNaN(n)||n===1/0)throw new TypeError("startFrom prop can not be NaN or Infinity.");if(n<0)throw new TypeError(`startFrom must be greater than equal to 0 instead got ${n}.`)}if(typeof e<"u"){if(typeof e!="number")throw new TypeError(`type of endAt prop must be a number, instead got type ${typeof e}.`);if(isNaN(e))throw new TypeError("endAt prop can not be NaN.");if(e<=0)throw new TypeError(`endAt must be a positive number, instead got ${e}.`)}if(e<n)throw new TypeError("endAt prop must be greater than startFrom prop.")},hT=(n,e)=>{if(typeof n<"u"){if(typeof n!="number")throw new TypeError(`type of trimBefore prop must be a number, instead got type ${typeof n}.`);if(isNaN(n)||n===1/0)throw new TypeError("trimBefore prop can not be NaN or Infinity.");if(n<0)throw new TypeError(`trimBefore must be greater than equal to 0 instead got ${n}.`)}if(typeof e<"u"){if(typeof e!="number")throw new TypeError(`type of trimAfter prop must be a number, instead got type ${typeof e}.`);if(isNaN(e))throw new TypeError("trimAfter prop can not be NaN.");if(e<=0)throw new TypeError(`trimAfter must be a positive number, instead got ${e}.`)}if(e<=n)throw new TypeError("trimAfter prop must be greater than trimBefore prop.")},Pc=({startFrom:n,endAt:e,trimBefore:t,trimAfter:i})=>{if(typeof n<"u"&&typeof t<"u")throw new TypeError("Cannot use both startFrom and trimBefore props. Use trimBefore instead as startFrom is deprecated.");if(typeof e<"u"&&typeof i<"u")throw new TypeError("Cannot use both endAt and trimAfter props. Use trimAfter instead as endAt is deprecated.");typeof t<"u"||typeof i<"u"?hT(t,i):(typeof n<"u"||typeof e<"u")&&fT(n,e)},Nc=({startFrom:n,endAt:e,trimBefore:t,trimAfter:i})=>({trimBeforeValue:t??n??void 0,trimAfterValue:i??e??void 0}),pT=(n,e)=>{if(e.type==="got-duration"){let t=xn(e.src);return n[t]===e.durationInSeconds?n:{...n,[t]:e.durationInSeconds}}else return n},D0=(n,e,t)=>{n({type:"got-duration",durationInSeconds:t,src:e})},Bf=(0,zs.createContext)({durations:{},setDurations:()=>{throw new Error("context missing")}}),O0=({children:n})=>{let[e,t]=(0,zs.useReducer)(pT,{}),i=(0,zs.useMemo)(()=>({durations:e,setDurations:t}),[e]);return(0,F0.jsx)(Bf.Provider,{value:i,children:n})},Vf=({crossOrigin:n,requestsVideoFrame:e,isClientSideRendering:t})=>{if(n!=null)return n;if(t||e)return"anonymous"},nc=({mediaRef:n,mediaType:e,onAutoPlayError:t,logLevel:i,mountTime:r,reason:s,isPlayer:o})=>{let{current:a}=n;if(!a)return;ht({logLevel:i,tag:"play",message:`Attempting to play ${a.src}. Reason: ${s}`,mountTime:r});let l=a.play();l.catch&&l.catch(c=>{if(a&&!c.message.includes("request was interrupted by a call to pause")&&!c.message.includes("The operation was aborted.")&&!c.message.includes("The fetching process for the media resource was aborted by the user agent")&&!c.message.includes("request was interrupted by a new load request")&&!c.message.includes("because the media was removed from the document")&&!(c.message.includes("user didn't interact with the document")&&a.muted)&&(console.log(`Could not play ${e} due to following error: `,c),!a.muted)){if(t){t();return}e==="video"&&o&&(Ae.info({logLevel:i,tag:"<"+e+">"},"The video will be muted and we'll retry playing it."),Ae.info({logLevel:i,tag:"<"+e+">"},"Use onAutoPlayError() to handle this error yourself."),a.muted=!0,a.play())}})},ki=typeof window>"u"?Lc.useEffect:Lc.useLayoutEffect,zf=({audioContext:n,ref:e})=>{let t=null,i=!1,r=n;return{setAudioContext:s=>{r=s},attemptToConnect:()=>{if(i)throw new Error("SharedElementSourceNode has been disposed");!t&&e.current&&r&&(t=r.createMediaElementSource(e.current))},get:()=>{if(!t)throw new Error("Audio element not connected");return t},cleanup:()=>{t&&(t.disconnect(),t=null),i=!0}}},Jg=!1,mT=n=>{Jg||(Jg=!0,typeof window<"u"&&Ae.warn({logLevel:n,tag:null},"AudioContext is not supported in this browser"))},gT=({logLevel:n,latencyHint:e,audioEnabled:t,sampleRate:i})=>{let r=de(),s=(0,Hs.useRef)(i);if(i!==s.current)throw new Error(`Changing the AudioContext sample rate dynamically is not supported. The sample rate was initialized with ${s.current} Hz, but ${i} Hz was passed later.`);let[o,a]=(0,Hs.useState)(null);return(0,Hs.useEffect)(()=>{if(r.isRendering){a(null);return}if(!t){a(null);return}if(typeof AudioContext>"u"){mT(n),a(null);return}let l=new AudioContext({latencyHint:e,sampleRate:i}),c=l.createGain();c.connect(l.destination),Ae.trace({logLevel:n,tag:"audio"},"Creating new audio context"),l.suspend().catch(g=>{Ae.verbose({logLevel:n,tag:"audio"},"Initial AudioContext suspend() was rejected",g)});let u=null,d=0,f=null;return a({audioContext:l,gainNode:c,getState:()=>{let g=l.state;return u==="running"&&g!=="running"?"suspended-to-running":u==="suspended"&&g!=="suspended"?"running-to-suspended":g},resume:()=>{let g=++d;u="running";let y=l.resume();return f=y,y.finally(()=>{f===y&&(f=null),d===g&&(u=null)})},suspend:()=>{let g=++d;return u="suspended",(f?f.catch(()=>{}).then(()=>{if(d===g)return l.suspend()}):l.suspend()).finally(()=>{d===g&&(u=null)})}}),()=>{d++,u=null,c.disconnect(l.destination),l.close().catch(g=>{Ae.verbose({logLevel:n,tag:"audio"},"AudioContext close() was rejected",g)})}},[n,e,r.isRendering,t,i]),o},vT=1e3,_T=(n,e,t,i)=>new Promise(r=>{let s=n.currentTime,a=n.getOutputTimestamp().performanceTime,l=performance.now(),c=null,u=null,d=!1,f=()=>{},h=g=>{d||(d=!0,c!==null&&cancelAnimationFrame(c),u!==null&&clearTimeout(u),t.removeEventListener("abort",f),r(g))};f=()=>h("cancelled");let m=g=>{let y=n.getOutputTimestamp();return g!==void 0&&y.performanceTime!==void 0&&y.performanceTime>g&&y.contextTime!==void 0&&y.contextTime>s},p=()=>{c=null;let{currentTime:g}=n,y=n.getOutputTimestamp(),v=performance.now()-l;if(m(a)){Ae.verbose({logLevel:e,tag:"audio"},`waitUntilActuallyResumed: getOutputTimestamp.performanceTime advanced from ${a.toFixed(6)} to ${y.performanceTime?.toFixed(6)} after ${v.toFixed(1)}ms. currentTime=${g.toFixed(6)} (advanced by ${(g-s).toFixed(6)}), getOutputTimestamp.performanceTime=${y.performanceTime?.toFixed(1)??"undefined"}`),h("resumed");return}c=requestAnimationFrame(p)};if(t.aborted){h("cancelled");return}t.addEventListener("abort",f,{once:!0}),i&&(u=setTimeout(()=>{if(m(a)){h("resumed");return}Ae.warn({logLevel:e,tag:"audio"},"WARNING: You enabled autoPlay on an unmuted <Player /> and the browser did not allow the video to be started. Remotion muted the <Player /> so it can play. To properly handle this, either set the `muted` prop or remove the `autoPlay` prop"),h("failed")},vT)),c=requestAnimationFrame(p)}),gd="data:audio/mp3;base64,/+MYxAAJcAV8AAgAABn//////+/gQ5BAMA+D4Pg+BAQBAEAwD4Pg+D4EBAEAQDAPg++hYBH///hUFQVBUFREDQNHmf///////+MYxBUGkAGIMAAAAP/29Xt6lUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV/+MYxDUAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV",yT=(n,e)=>{let t=Object.keys(n);return t.length===Object.keys(e).length&&t.every(i=>Object.prototype.hasOwnProperty.call(e,i)&&n[i]===e[i])},xT=(n,e,t)=>n==="src"&&!t.startsWith("data:")&&!e.startsWith("data:")?new URL(t,document.baseURI).toString()!==new URL(e,document.baseURI).toString():t!==e,Ur=(0,ne.createContext)(null),ba=(0,ne.createContext)(null),ST=n=>{if(n==="suspended"||n==="running-to-suspended"||n==="interrupted")return!0;if(n==="running"||n==="suspended-to-running")return!1;throw new Error(`Unexpected audio context state: ${n}`)},k0=({children:n,audioLatencyHint:e,audioEnabled:t,previewSampleRate:i,audioContextMode:r})=>{let s=En(),o=de(),a=i??48e3,l=gT({logLevel:s,latencyHint:e,audioEnabled:t,sampleRate:a}),c=(0,ne.useRef)(null),u=(0,ne.useRef)(!1);if(sg(r),(0,ne.useRef)(r).current!==r)throw new Error("`audioContextMode` cannot be changed dynamically.");let f=(0,ne.useRef)(null),h=(0,ne.useRef)(0),m=(0,ne.useRef)(!1),p=(0,ne.useMemo)(()=>({value:0}),[]),g=(0,ne.useRef)([]),y=(0,ne.useMemo)(()=>({dispatch:P=>{g.current.forEach(k=>k(P))},subscribe:P=>(g.current.push(P),{remove:()=>{g.current=g.current.filter(k=>k!==P)}})}),[]),v=(0,ne.useRef)({scheduledEndTime:null,mediaEndTime:null}),_=(0,ne.useRef)(new Map),S=(0,ne.useCallback)(P=>_.current.delete(P),[]),x=(0,ne.useMemo)(()=>({node:P,mediaTimestamp:k,sourceOffset:W,scheduledTime:$,duration:V,offset:G,originalUnloopedMediaTimestamp:j})=>{if(!l)throw new Error("Audio context not found");let Y=l.getState();if(Y==="closed")return{type:"not-started",reason:"audio context is closed"};let U=ST(Y)||r==="keep-alive"&&c.current!==l.audioContext;V>0&&(U?_.current.set(P,{scheduledTime:$,offset:G,duration:V}):(P.start($,G),P.stop($+V/P.playbackRate.value)));let F=$+V/P.playbackRate.value,D=k+G-W,z=D+V,K=l.audioContext.baseLatency+l.audioContext.outputLatency,H=$-l.audioContext.currentTime,q=v.current,X=q.scheduledEndTime!==null&&Math.abs($-q.scheduledEndTime)>.001,te=q.mediaEndTime!==null&&Math.abs(D-q.mediaEndTime)>.001;return Ae.verbose({logLevel:s,tag:"audio-scheduling"},"scheduled %c%s%c %s %c%s%c %s %c%s%c %s %s %s %s %s",X?"color: red; font-weight: bold":"",$.toFixed(4),"",F.toFixed(4),te?"color: red; font-weight: bold":"",D.toFixed(4),"",z.toFixed(4),V<0||H<0?"color: red; font-weight: bold":"color: blue; font-weight: bold",V<0?"missed "+Math.abs(G).toFixed(2)+"s":Math.abs(H).toFixed(2)+(H<0?" delay":" ahead"),"","current="+l.audioContext.currentTime.toFixed(4),"offset="+G.toFixed(4),"latency="+K.toFixed(4),"state="+l.audioContext.state,j!==D?"original_ts="+j.toFixed(4):"","action="+(U?"schedule":"start"),""),q.scheduledEndTime=F,q.mediaEndTime=z,V>0?{type:"started",scheduledTime:$}:{type:"not-started",reason:"missed "+Math.abs(G).toFixed(2)+"s"}},[l,r,s]),b=(0,ne.useRef)(null),w=(0,ne.useRef)(null),M=(0,ne.useRef)(null),T=(0,ne.useCallback)(()=>{if(!l||M.current===null)return;let P=l.audioContext.currentTime,k=b.current,W=M.current+.03,{gain:$}=l.gainNode;if($.cancelScheduledValues(P),!u.current||k!==null&&k<=P){$.setValueAtTime(0,P);return}if($.setValueAtTime(Math.min(1,(P-M.current)/.03),P),P<W){let V=k===null?W:Math.min(W,k);$.linearRampToValueAtTime((V-M.current)/.03,V)}k!==null&&$.setValueAtTime(0,k)},[l]),C=(0,ne.useCallback)((P,k)=>{w.current=k,b.current!==P&&(b.current=P,T())},[T]),R=(0,ne.useCallback)(()=>{if(u.current=!0,!l)return Promise.resolve();let P=m.current;if(m.current=!1,c.current===l.audioContext)return Promise.resolve();c.current=l.audioContext,b.current=w.current?.()??null,M.current=l.audioContext.currentTime,T();let k=l.audioContext.currentTime;if(_.current.forEach((j,Y)=>{let U=Y.playbackRate.value,F=Math.max(0,k-j.scheduledTime);j.duration-F*U<=0||(Y.start(j.scheduledTime+F,j.offset+F*U),Y.stop(j.scheduledTime+j.duration/U))}),_.current.clear(),r==="keep-alive"&&l.audioContext.state==="running")return Promise.resolve();let W=l.resume(),$=new AbortController,V=h.current++,G=new Promise(j=>{_T(l.audioContext,s,$.signal,P).then(j),W.catch(Y=>{Ae.warn({logLevel:s,tag:"audio"},"AudioContext resume rejected, muting playback and continuing without audio",Y),$.abort(),j("failed")})}).finally(()=>{f.current?.id===V&&(f.current=null)});return f.current={abortController:$,id:V,promise:G},W.catch(()=>{})},[l,r,s,T]),L=(0,ne.useCallback)(()=>(m.current=!0,R()),[R]),A=(0,ne.useCallback)(()=>f.current?.promise??null,[]),E=(0,ne.useCallback)(()=>(u.current=!1,m.current=!1,f.current?.abortController.abort(),!l||c.current!==l.audioContext?Promise.resolve():(c.current=null,r==="keep-alive"?(l.gainNode.gain.cancelScheduledValues(l.audioContext.currentTime),l.gainNode.gain.setValueAtTime(0,l.audioContext.currentTime),Promise.resolve()):l.suspend().catch(P=>{Ae.verbose({logLevel:s,tag:"audio"},"AudioContext suspend rejected",P)}))),[l,r,s]);ki(()=>{if(r!=="keep-alive"||!l||typeof window>"u")return;let P=()=>{l.audioContext.state!=="running"&&l.resume().catch(()=>{})};return P(),window.addEventListener("pointerdown",P,{capture:!0,passive:!0}),window.addEventListener("keydown",P,{capture:!0,passive:!0}),()=>{window.removeEventListener("pointerdown",P,{capture:!0}),window.removeEventListener("keydown",P,{capture:!0})}},[l,r]);let I=t&&!o.isRendering&&typeof AudioContext<"u"&&l===null,O=(0,ne.useMemo)(()=>({sampleRate:a,audioContextPending:I,audioContext:l?.audioContext??null,getAudioContextState:()=>l?.getState()??null,gainNode:l?.gainNode??null,audioSyncAnchor:p,audioSyncAnchorEmitter:y,scheduleAudioNode:x,resume:R,resumeAsAutoPlay:L,setPlaybackEnd:C,suspend:E,getIsResumingAudioContext:A,unscheduleAudioNode:S,audioContextMode:r}),[a,I,l,p,y,x,R,L,C,E,A,S,r]);return ki(()=>{let P=_.current;return u.current&&R(),()=>{f.current?.abortController.abort(),P.clear()}},[R]),(0,Sa.jsx)(Ur.Provider,{value:O,children:n})},B0=({children:n,numberOfAudioTags:e})=>{let t=(0,ne.useRef)(new Map),[i]=(0,ne.useState)(e);if(e!==i)throw new Error("The number of shared audio tags has changed dynamically. Once you have set this property, you cannot change it afterwards.");let r=En(),s=ua(),o=de(),a=(0,ne.useContext)(Ur),l=a?.audioContext??null,c=a?.resume,[u]=(0,ne.useState)(()=>new Array(e).fill(!0).map(()=>{let v=(0,ne.createRef)();return{id:Math.random(),ref:v,mediaElementSourceNode:zf({audioContext:l,ref:v})}}));for(let{mediaElementSourceNode:v}of u)v.setAudioContext(l);(ne.default.useInsertionEffect??ne.default.useLayoutEffect)(()=>()=>{requestAnimationFrame(()=>{u.forEach(({mediaElementSourceNode:v})=>{v.cleanup()})})},[u]);let f=(0,ne.useCallback)(()=>{let v=u.find(_=>!t.current.has(_));if(!v)throw new Error(`Tried to simultaneously mount ${e+1} <Html5Audio /> tags at the same time. With the current settings, the maximum amount of <Html5Audio /> tags is limited to ${e} at the same time. Remotion pre-mounts silent audio tags to help avoid browser autoplay restrictions. See https://remotion.dev/docs/player/autoplay#using-the-numberofsharedaudiotags-prop for more information on how to increase this limit.`);return t.current.set(v,null),v},[e,u]),h=(0,ne.useCallback)(v=>{t.current.delete(v);let _=v.ref.current;_&&_.src!==gd&&(_.src=gd)},[]),m=(0,ne.useCallback)((v,_)=>{let S=t.current.get(v);t.current.set(v,_);let x=v.ref.current;!x||S&&yT(_.aud,S.aud)||Object.keys(_.aud).forEach(b=>{xT(b,_.aud[b],x[b])&&(x[b]=_.aud[b])})},[]),p=(0,ne.useCallback)(()=>{u.forEach(v=>{t.current.get(v)?.premounting||nc({mediaRef:v.ref,mediaType:"audio",onAutoPlayError:null,logLevel:r,mountTime:s,reason:"playing all audios",isPlayer:o.isPlayer})}),c?.()},[r,s,u,o.isPlayer,c]),g=(0,ne.useMemo)(()=>({registerAudio:f,unregisterAudio:h,updateAudio:m,playAllAudios:p,numberOfAudioTags:e}),[e,p,f,h,m]),y=(0,ne.useMemo)(()=>u.map(({id:v,ref:_})=>(0,Sa.jsx)("audio",{ref:_,preload:"metadata",src:gd},v)),[u]);return(0,Sa.jsxs)(ba.Provider,{value:g,children:[y,n]})},bT=({aud:n,premounting:e})=>{let t=(0,ne.useContext)(Ur),i=(0,ne.useContext)(ba),r=i&&i.numberOfAudioTags>0?i:null,s=r?.registerAudio??null,o=r?.unregisterAudio??null,a=r?.updateAudio??null,l=(0,ne.useRef)(null),c=(0,ne.useRef)(null),u=t?.audioContext??null,[d]=(0,ne.useState)(()=>r?null:zf({audioContext:u,ref:l}));d?.setAudioContext(u),ki(()=>{if(!s||!o)return;let h=s();return c.current=h,l.current=h.ref.current,()=>{l.current=null,c.current=null,o(h)}},[s,o]),ki(()=>{c.current&&a?.(c.current,{aud:n,premounting:e})},[n,e,s,o,a]);let f=(0,ne.useCallback)(()=>c.current?.mediaElementSourceNode??d,[d]);return{el:l,getSource:f,cleanupOnMediaTagUnmount:d?.cleanup??null}},wT=1e-5,ic=(n,e)=>Math.abs(n-e)<wT,V0=(n,e)=>Math.round(n/e*100)/100,rc=()=>{if(typeof window>"u")return!1;let{userAgent:n}=window.navigator;return/AppleWebKit/.test(n)&&!/Chrome\/|Chromium\/|Android/.test(n)},Fc=()=>{if(typeof window>"u")return!1;let{userAgent:n,platform:e,maxTouchPoints:t}=window.navigator,i=/iP(ad|od|hone)/i.test(n),r=e==="MacIntel"&&t>1;return(i||r)&&rc()},MT=n=>Fc()&&n.startsWith("blob:"),Yd=({actualFrom:n,fps:e})=>V0(Math.max(0,-n),e),jd=({duration:n,fps:e})=>V0(n,e),ET=({actualSrc:n,actualFrom:e,duration:t,fps:i})=>{if(MT(n)||n.startsWith("data:")||!!new URL(n,(typeof window>"u"?null:window.location.href)??"http://localhost:3000").hash||!Number.isFinite(e))return n;let s=`${n}#t=${Yd({actualFrom:e,fps:i})}`;return Number.isFinite(t)?`${s},${jd({duration:t,fps:i})}`:s},TT=({prevStartFrom:n,newStartFrom:e,prevDuration:t,newDuration:i,fps:r})=>{let s=Yd({actualFrom:n,fps:r}),o=Yd({actualFrom:e,fps:r}),a=jd({duration:t,fps:r}),l=jd({duration:i,fps:r});return!(o<s||l>a)},CT=({actualSrc:n,actualFrom:e,duration:t,fps:i})=>{let r=(0,Gl.useRef)(e),s=(0,Gl.useRef)(t),o=(0,Gl.useRef)(n);return(!TT({prevStartFrom:r.current,newStartFrom:e,prevDuration:s.current,newDuration:t,fps:i})||n!==o.current)&&(r.current=e,s.current=t,o.current=n),ET({actualSrc:o.current,actualFrom:r.current,duration:s.current,fps:i})},Qg=!1,AT=n=>{Qg||(Qg=!0,Ae.warn({logLevel:n,tag:null},"In Safari, setting a volume and a playback rate at the same time is buggy."),Ae.warn({logLevel:n,tag:null},"In Desktop Safari, only volumes <= 1 will be applied."),Ae.warn({logLevel:n,tag:null},n,"In Mobile Safari, the volume will be ignored and set to 1 if a playbackRate is set."))},z0=({mediaRef:n,volume:e,logLevel:t,getSource:i,shouldUseWebAudioApi:r})=>{let s=(0,Ui.useRef)(null),o=(0,Ui.useRef)(e);o.current=e;let a=(0,Ui.useContext)(Ur);if(!a)throw new Error("useAmplification must be used within a SharedAudioContext");let{audioContext:l,gainNode:c}=a;if(typeof window<"u"&&(0,Ui.useLayoutEffect)(()=>{if(!l||!n.current||!r)return;if(n.current.playbackRate!==1&&rc()){AT(t);return}let u=i();if(!u||!c)return;let d=new GainNode(l,{gain:o.current});return u.attemptToConnect(),u.get().connect(d),d.connect(c),s.current={gainNode:d},Ae.trace({logLevel:t,tag:null},`Starting to amplify ${n.current?.src}. Gain = ${o.current}, playbackRate = ${n.current?.playbackRate}`),()=>{s.current=null,d.disconnect(),u.get().disconnect()}},[t,n,l,i,r,c]),s.current){let u=e;ic(s.current.gainNode.gain.value,u)||(s.current.gainNode.gain.value=u,Ae.trace({logLevel:t,tag:null},`Setting gain to ${u} for ${n.current?.src}`))}return typeof window<"u"&&(0,Ui.useLayoutEffect)(()=>{let u=n.current;if(!u)return;(rc()&&u.playbackRate!==1||!r)&&!ic(e,u.volume)&&(u.volume=Math.min(e,1))}),s},RT=(n,e,t)=>{let{current:i}=n;if(!i)return;if(i.duration){e.current?.(t??i.src,i.duration);return}let r=()=>{e.current?.(t??i.src,i.duration)};return i.addEventListener("loadedmetadata",r),()=>{i.removeEventListener("loadedmetadata",r)}},G0=(n,e,t,i)=>{let r=(0,H0.useRef)(e);r.current=e,ki(RT.bind(null,n,r,i?null:t),[n,t,i])},W0=n=>{requestAnimationFrame(()=>n?.())},qi=(0,Ls.createContext)(0),Hf=()=>(0,Ls.useContext)(xe)?.cumulatedNegativeFrom??0,Gs=n=>{let e=Ac.useLoop(),t=(0,Ls.useContext)(R0),i=(0,Ls.useContext)(xe),r=qn(),s=Hf();return n==="repeat"||e===null?r+s:r+s+e.durationInFrames*e.iteration*(i?.playbackRate??1)/(t?.playbackRate??1)},Gf=n=>{if(n.startsWith("data:"))return"Data URL";if(n.startsWith("blob:")){let i=typeof window>"u"?void 0:window.remotion_staticFiles?.find(r=>r.src===n);return i?Gf(i.name):"Blob URL"}let e=n.split("/").map(i=>i.split("\\")).flat(1),t=e[e.length-1];try{return decodeURIComponent(t)}catch{return t}},IT=({compositionDurationInFrames:n,playbackRate:e,trimBefore:t,trimAfter:i,parentSequenceDurationInFrames:r,loop:s})=>{if(s)return n;let o=Cc({mediaDurationInFrames:n*e+(t??0),playbackRate:e,trimBefore:t,trimAfter:i});if(r!==null){let a=Math.min(r,o);return Number(a.toFixed(10))}return o},PT=[],q0=({src:n,displayName:e,trimBefore:t,trimAfter:i,playbackRate:r,sequenceDurationInFrames:s,mediaStartsAt:o,loop:a,muted:l})=>{if(!n)throw new Error("No src passed");let c=(0,Ht.useContext)(xe),u=IT({compositionDurationInFrames:s,playbackRate:r,trimBefore:t,trimAfter:i,parentSequenceDurationInFrames:c?.localFrameEnd??null,loop:a}),d=0-o+(t??0);return(0,Ht.useMemo)(()=>({duration:u,finalDisplayName:e??Gf(n),startMediaFrom:d,src:n,playbackRate:r,muted:l}),[u,e,n,d,r,l])},Wf=({src:n,mediaType:e,playbackRate:t,displayName:i,id:r,getStack:s,showInTimeline:o,premountDisplay:a,postmountDisplay:l,loopDisplay:c,loopVolumeCurveBehavior:u,documentationLink:d,muted:f})=>{let h=(0,Ht.useContext)(xe),m=(0,Ht.useContext)(wr),p=(0,Ht.useContext)(qi),g=(0,Ht.useContext)(Fr),{durationInFrames:y}=Pt(),v=Hf(),_=(0,Ht.useContext)(wf),{isStudio:S}=de(),x=s(),b=(0,Ht.useCallback)(()=>x,[x]),w=(0,Ht.useMemo)(()=>e==="video"&&(S||_)?Mf.createRef():null,[_,S,e]),{duration:M,finalDisplayName:T}=q0({src:n,displayName:i,trimAfter:void 0,trimBefore:void 0,playbackRate:t,sequenceDurationInFrames:h?.localFrameEnd??y,mediaStartsAt:v,loop:!1,muted:f}),C=(0,Ht.useCallback)(()=>{if(!n)throw new Error("No src passed");return{effectRuntimeValues:null,...m?{timelineTrack:{...m,role:"clip",seriesOffset:null}}:{},type:e,src:n,id:r,duration:M,from:0,trimBefore:null,parent:h?.id??null,displayName:T,documentationLink:d,muted:f,showInTimeline:!0,timelineOrder:null,startMediaFrom:p,mediaFrameAtSequenceZero:p*(1-t),loopDisplay:c,loopVolumeCurveBehavior:u,playbackRate:t,sequencePlaybackRate:1,getStack:b,premountDisplay:a,postmountDisplay:l,controls:null,effects:PT,marker:null,refForOutline:w,isInsideSeries:!1,frozenFrame:null,frozenMediaFrame:null}},[M,r,m,h?.id,n,e,p,t,b,a,l,c,u,d,T,w,f]),R=S||g||typeof window<"u"&&window.process?.env?.NODE_ENV==="test",L=Rf({getSequence:R&&o?C:null,id:r});return{automaticOutlineRef:w,registration:L}},ia={audioIteratorsCreated:0,mediabunnySinksOpen:0,bufferingHandlesCreated:0,bufferingStatesTriggered:0},ev=100,Tl=50,gr=[],ws={panel:!1,webmcp:!1},NT=1,LT=1,vr=0,vd=0,Sn={isEnabled:()=>ws.panel||ws.webmcp,setEnabled:(n,e)=>{ws[n]!==e&&(ws[n]=e,vr++)},createHandle:n=>Sn.isEnabled()?{...n?.()??{compositionId:null,frame:0,stack:null,owners:[]},id:NT++,createdAt:performance.now(),releasedAt:null,releasedFrame:null}:null,releaseHandle:(n,e)=>{n.releasedAt===null&&(n.releasedAt=performance.now(),n.releasedFrame=e,vr++)},startEvent:({compositionId:n,frame:e,handles:t,untracedHandles:i})=>{if(!Sn.isEnabled())return null;let r={id:LT++,compositionId:n,frame:e,startedAt:performance.now(),endedAt:null,endReason:null,handles:t.slice(0,Tl),omittedHandles:i+Math.max(0,t.length-Tl)};return gr.push(r),gr.length>ev&&(gr.shift(),vd++),vr++,r},addHandle:(n,e)=>{e&&n.handles.length<Tl?n.handles.push(e):n.omittedHandles++,vr++},endEvent:(n,e)=>{n.endedAt===null&&(n.endedAt=performance.now(),n.endReason=e,vr++)},clear:()=>{for(let n=gr.length-1;n>=0;n--)gr[n].endedAt!==null&&gr.splice(n,1);vd=0,vr++},getSnapshot:()=>({enabled:Sn.isEnabled(),panelEnabled:ws.panel,webmcpEnabled:ws.webmcp,revision:vr,maxEvents:ev,maxHandlesPerEvent:Tl,droppedEvents:vd,events:gr.map(n=>({...n,handles:n.handles.map(e=>({...e,owners:e.owners.map(t=>({...t}))}))}))})},FT=n=>{let e=n.disposed;return e||ia.mediabunnySinksOpen++,()=>{e||(e=!0,ia.mediabunnySinksOpen--)}},DT=(n,e,t,i)=>{let[{blockCount:r,handles:s},o]=(0,$e.useState)({blockCount:0,handles:[]}),a=(0,$e.useRef)(null),l=(0,$e.useContext)(uc),{frameRef:c}=(0,$e.useContext)(It),u=(0,$e.useCallback)(()=>{let m=l.current.canvasContent,p=m?.type==="composition"?m.compositionId:null;return{compositionId:p,frame:p===null?0:c.current[p]??0}},[l,c]),f=de().isRendering,h=(0,$e.useCallback)(m=>{if(f)return{unblock:()=>{}};ia.bufferingHandlesCreated++;let p=Sn.createHandle(m);a.current&&a.current.endedAt===null&&Sn.addHandle(a.current,p);let g=!1;return o(y=>({blockCount:y.blockCount+1,handles:p?[...y.handles,p]:y.handles})),{unblock:()=>{g||(g=!0,p&&Sn.releaseHandle(p,u().frame),o(y=>({blockCount:y.blockCount-1,handles:p?y.handles.filter(v=>v!==p):y.handles})))}}},[u,f]);return(0,$e.useEffect)(()=>{f||r>0&&!i()&&(ia.bufferingStatesTriggered++,a.current=Sn.startEvent({...u(),handles:s,untracedHandles:r-s.length}),t(!0),ht({logLevel:n,message:"Player is entering buffer state",mountTime:e,tag:"player"}))},[r]),typeof window<"u"&&(0,$e.useLayoutEffect)(()=>{f||r===0&&i()&&(a.current&&(Sn.endEvent(a.current,"resumed"),a.current=null),t(!1),ht({logLevel:n,message:"Player is exiting buffer state",mountTime:e,tag:"player"}))},[r]),(0,$e.useEffect)(()=>()=>{a.current&&(Sn.endEvent(a.current,"unmounted"),a.current=null)},[]),(0,$e.useMemo)(()=>({addBlock:h}),[h])},wa=$e.default.createContext(null),X0=({children:n})=>{let{logLevel:e,mountTime:t}=(0,$e.useContext)(Rr),{isBuffering:i,setBuffering:r}=(0,$e.useContext)(It),s=DT(e??"info",t,r,i);return(0,$0.jsx)(wa.Provider,{value:s,children:n})},Dc=()=>{let n=(0,Pi.useContext)(wa),e=En(),t=(0,Pi.useContext)(xe)?.id??null,i=(0,Pi.useContext)(pa),r=(0,Pi.useContext)(uc),{frameRef:s}=(0,Pi.useContext)(It),o=n?n.addBlock:null;return(0,Pi.useMemo)(()=>({delayPlayback:()=>{if(!o)throw new Error("Tried to enable the buffering state, but a Remotion context was not found. This API can only be called in a component that was passed to the Remotion Player or a <Composition>. Or you might have experienced a version mismatch - run `npx remotion versions` and ensure all packages have the same version. This error is thrown by the buffer state https://remotion.dev/docs/player/buffer-state");let a=Sn.isEnabled()||e==="trace"?new Error().stack??null:null;Ae.trace({logLevel:e,tag:"[buffer-state]"},"Adding buffer handle",a);let{unblock:l}=o(()=>{let u=r.current.canvasContent,d=u?.type==="composition"?u.compositionId:null,f=[],h=t;for(;h!==null&&f.length<16;){let m=i.current.find(p=>p.id===h);if(!m)break;f.push({sequenceId:m.id,name:m.displayName||m.type,source:"src"in m?m.src:null,stack:m.getStack(),overrideId:m.controls?.overrideId??null}),h=m.parent}return{compositionId:d,frame:d===null?0:s.current[d]??0,stack:a,owners:f}}),c=!1;return{unblock:()=>{c||(c=!0,Ae.trace({logLevel:e,tag:"[buffer-state]"},"Removing buffer handle"),l())}}}}),[o,e,t,i,r,s])},OT=({mediaRef:n,mediaType:e,onVariableFpsVideoDetected:t,pauseWhenBuffering:i,logLevel:r,mountTime:s})=>{let o=(0,Ws.useRef)(!1),{delayPlayback:a}=Dc(),l=(0,Ws.useCallback)(c=>{if(e!=="video"||!i)return;let u=n.current;if(!u)return;if(u.readyState>=u.HAVE_FUTURE_DATA&&!rc()){ht({logLevel:r,message:`Not using buffer until first frame, because readyState is ${u.readyState} and is not Safari or Desktop Chrome`,mountTime:s,tag:"buffer"});return}if(!u.requestVideoFrameCallback){ht({logLevel:r,message:"Not using buffer until first frame, because requestVideoFrameCallback is not supported",mountTime:s,tag:"buffer"});return}o.current=!0,ht({logLevel:r,message:`Buffering ${n.current?.src} until the first frame is received`,mountTime:s,tag:"buffer"});let d=a(),f=()=>{d.unblock(),u.removeEventListener("ended",f,{once:!0}),u.removeEventListener("pause",f,{once:!0}),o.current=!1},h=()=>{f()};u.requestVideoFrameCallback((m,p)=>{Math.abs(p.mediaTime-c)>.5&&t(),f()}),u.addEventListener("ended",h,{once:!0}),u.addEventListener("pause",h,{once:!0}),u.addEventListener("canplay",h,{once:!0})},[a,r,n,e,s,t,i]);return(0,Ws.useMemo)(()=>({isBuffering:()=>o.current,bufferUntilFirstFrame:l}),[l])},UT=n=>{let{duration:e,currentTime:t,paused:i,ended:r,desiredUnclampedTime:s,mediaTagTime:o,rvcTime:a,isVariableFpsVideo:l,acceptableTimeShift:c,lastSeekDueToShift:u,playing:d,playbackRate:f,mediaTagBufferingOrStalled:h,playerBuffering:m,absoluteFrame:p,onlyWarnForMediaSeekingError:g,isPremounting:y,isPostmounting:v,pauseWhenBuffering:_,mediaType:S}=n,x=!Number.isNaN(e)&&Number.isFinite(e)?Math.min(e,s):s,b=Math.abs(x-o);if(b>c&&u!==x)return{type:"seek-due-to-shift",shouldBeTime:x,why:`because time shift is too big. shouldBeTime = ${x}, isTime = ${o}, requestVideoCallbackTime = ${a}, timeShift = ${b}${l?", isVariableFpsVideo = true":""}, isPremounting = ${y}, isPostmounting = ${v}, pauseWhenBuffering = ${_}`,bufferUntilFirstFrame:d&&f>0,playReason:d&&i?"player is playing but media tag is paused, and just seeked":null,warnAboutNonSeekable:!g};let w=d?.15:.01,M=Math.abs(t-x)>w,T=t-x,C=S==="audio"&&d&&f>0&&M&&T>0&&T<=c;if(!d||m&&!h)return{type:"seek-if-not-playing",shouldBeTime:x,why:M&&!C?`not playing or something else is buffering. time offset is over seek threshold (${w})`:null};if(!d||m)return{type:"none"};let L=i&&!r;if(L&&C)return{type:"none"};if(L||p===0){let E=L?"media tag is paused":"absolute frame is 0";return{type:"play-and-seek",shouldBeTime:x,why:M?`is over timeshift threshold (threshold = ${w}) and ${E}`:null,playReason:`player is playing and ${E}`,bufferUntilFirstFrame:!l&&f>0}}return{type:"none"}},kT=n=>{let e=Y0.default.useRef({time:n.current?.currentTime??0}),t=n.current?.currentTime??null;return t!==null&&(e.current.time=t),e},Wl=({mediaRef:n,time:e,logLevel:t,why:i,mountTime:r})=>{let s=Fc()?Number(e.toFixed(1)):e;return ht({logLevel:t,tag:"seek",message:`Seeking from ${n.currentTime} to ${s}. src= ${n.src} Reason: ${i}`,mountTime:r}),n.currentTime=s,s},BT=({element:n,shouldBuffer:e,isPremounting:t,isPostmounting:i,logLevel:r,mountTime:s,src:o})=>{let a=Dc(),[l,c]=(0,j0.useState)(!1);return ki(()=>{let u=[],{current:d}=n;if(!d||!e)return;if(t||i){if((t||i)&&d.readyState<d.HAVE_FUTURE_DATA&&!navigator.userAgent.includes("Firefox/")){ht({logLevel:r,message:`Calling .load() on ${d.src} because readyState is ${d.readyState} and it is not Firefox. Element is premounted ${d.playbackRate}`,tag:"load",mountTime:s});let p=d.playbackRate;d.load(),d.playbackRate=p}return}let f=p=>{let g=!1;u.forEach(y=>{y(p),g=!0}),u=[],c(y=>(y&&(g=!0),!1)),g&&ht({logLevel:r,message:`Unmarking as buffering: ${d.src}. Reason: ${p}`,tag:"buffer",mountTime:s})},h=p=>{c(!0),ht({logLevel:r,message:`Marking as buffering: ${d.src}. Reason: ${p}`,tag:"buffer",mountTime:s});let{unblock:g}=a.delayPlayback(),y=()=>{f('"canplay" was fired'),m()},v=()=>{f('"error" event was occurred'),m()};d.addEventListener("canplay",y,{once:!0}),u.push(()=>{d.removeEventListener("canplay",y)}),d.addEventListener("error",v,{once:!0}),u.push(()=>{d.removeEventListener("error",v)}),u.push(_=>{ht({logLevel:r,message:`Unblocking ${d.src} from buffer. Reason: ${_}`,tag:"buffer",mountTime:s}),g()})},m=()=>{if(d.readyState<d.HAVE_FUTURE_DATA){if(h(`readyState is ${d.readyState}, which is less than HAVE_FUTURE_DATA`),!navigator.userAgent.includes("Firefox/")){ht({logLevel:r,message:`Calling .load() on ${o} because readyState is ${d.readyState} and it is not Firefox. ${d.playbackRate}`,tag:"load",mountTime:s});let p=d.playbackRate;d.load(),d.playbackRate=p}}else{let p=()=>{h('"waiting" event was fired')};d.addEventListener("waiting",p),u.push(()=>{d.removeEventListener("waiting",p)})}};return m(),()=>{f("element was unmounted or prop changed")}},[a,o,n,t,i,r,e,s]),l},VT=({mediaRef:n,mediaType:e,lastSeek:t,onVariableFpsVideoDetected:i})=>{let r=(0,Oc.useRef)(null);return(0,Oc.useEffect)(()=>{let{current:s}=n;if(s)r.current={time:s.currentTime};else{r.current=null;return}if(e!=="video"){r.current=null;return}let o=s;if(!o.requestVideoFrameCallback)return;let a=()=>{},l=()=>{if(!o)return;let c=o.requestVideoFrameCallback((u,d)=>{if(r.current!==null){let f=Math.abs(r.current.time-d.mediaTime),h=Math.abs(t.current===null?1/0:d.mediaTime-t.current);f>.5&&h>.5&&d.mediaTime>r.current.time&&i()}r.current={time:d.mediaTime},l()});a=()=>{o.cancelVideoFrameCallback(c),a=()=>{}}};return l(),()=>{a()}},[t,n,e,i]),r},tv={},zT=(n,e)=>{if(n===null||n.seekable.length===0||n.seekable.length>1||tv[n.src])return;let t={start:n.seekable.start(0),end:n.seekable.end(0)};if(t.start===0&&t.end===0){let i=[`The media ${n.src} cannot be seeked. This could be one of few reasons:`,"1) The media resource was replaced while the video is playing but it was not loaded yet.","2) The media does not support seeking.","3) The media was loaded with security headers prventing it from being included.","Please see https://remotion.dev/docs/non-seekable-media for assistance."].join(`
`);if(e==="console-error")console.error(i);else if(e==="console-warning")console.warn(`The media ${n.src} does not support seeking. The video will render fine, but may not play correctly in the Remotion Studio and in the <Player>. See https://remotion.dev/docs/non-seekable-media for an explanation.`);else throw new Error(i);tv[n.src]=!0}},nv=.65,HT=({reason:n,isPremounting:e,isPostmounting:t})=>n==="buffering"?"player is buffering but media tag is not":e?"media is premounting":t?"media is postmounting":"Player is not playing",K0=({mediaRef:n,src:e,mediaType:t,playbackRate:i,preservePitch:r=!0,onlyWarnForMediaSeekingError:s,acceptableTimeshift:o,pauseWhenBuffering:a,isPremounting:l,isPostmounting:c,onAutoPlayError:u})=>{let{playbackRate:d}=_f(),f=qn(),h=Lr(),m=pf(),p=mf(),{fps:g}=Pt(),y=(0,li.useContext)(qi),v=(0,li.useRef)(null),_=(0,li.useRef)(null),S=En(),x=ua(),b=(0,li.useRef)({}),w=(0,li.useCallback)(()=>{e&&(b.current[e]||(Ae.verbose({logLevel:S,tag:null},`Detected ${e} as a variable FPS video. Disabling buffering while seeking.`),b.current[e]=!0))},[S,e]),M=VT({mediaRef:n,mediaType:t,lastSeek:_,onVariableFpsVideoDetected:w}),T=kT(n),C=nd({frame:f,playbackRate:i,startFrom:y,fps:g}),R=BT({element:n,shouldBuffer:a,isPremounting:l,isPostmounting:c,logLevel:S,mountTime:x,src:e??null}),{bufferUntilFirstFrame:L,isBuffering:A}=OT({mediaRef:n,mediaType:t,onVariableFpsVideoDetected:w,pauseWhenBuffering:a,logLevel:S,mountTime:x}),E=(0,li.useContext)(xe),I=i*d*(E?.playbackRate??1),O=n.current?.duration?Math.min(n.current.duration,o??nv):o??nv,P=de();ki(()=>{let k=Math.max(0,I);n.current&&n.current.defaultPlaybackRate!==k&&(n.current.defaultPlaybackRate=k),n.current&&n.current.playbackRate!==k&&(n.current.playbackRate=k),n.current&&n.current.preservesPitch!==r&&(n.current.preservesPitch=r)},[n,I,r]),ki(()=>{let k=t==="audio"?"<Html5Audio>":"<Html5Video>",{current:W}=n;if(!W)return;if(!e)throw new Error(`No 'src' attribute was passed to the ${k} element.`);let $=R||A(),V=null;m?p&&!$&&(V="buffering"):V="not-playing",!W.paused&&V!==null&&(ht({logLevel:S,tag:"pause",message:`Pausing ${W.src} because ${HT({reason:V,isPremounting:l,isPostmounting:c})}`,mountTime:x}),W.pause());let G=UT({duration:W.duration,currentTime:W.currentTime,paused:W.paused,ended:W.ended,desiredUnclampedTime:C,mediaTagTime:T.current.time,rvcTime:M.current?.time??null,isVariableFpsVideo:!!b.current[e],acceptableTimeShift:O,lastSeekDueToShift:v.current,playing:m,playbackRate:I,mediaTagBufferingOrStalled:$,playerBuffering:p,absoluteFrame:h,onlyWarnForMediaSeekingError:s,isPremounting:l,isPostmounting:c,pauseWhenBuffering:a,mediaType:t});if(G.type!=="none"){if(G.type==="seek-due-to-shift"){_.current=Wl({mediaRef:W,time:G.shouldBeTime,logLevel:S,why:G.why,mountTime:x}),v.current=_.current,G.bufferUntilFirstFrame&&L(G.shouldBeTime),G.playReason!==null&&nc({mediaRef:n,mediaType:t,onAutoPlayError:u,logLevel:S,mountTime:x,reason:G.playReason,isPlayer:P.isPlayer}),G.warnAboutNonSeekable&&zT(W,"console-error");return}if(G.type==="seek-if-not-playing"){G.why!==null&&(_.current=Wl({mediaRef:W,time:G.shouldBeTime,logLevel:S,why:G.why,mountTime:x}));return}G.why!==null&&(_.current=Wl({mediaRef:W,time:G.shouldBeTime,logLevel:S,why:G.why,mountTime:x})),nc({mediaRef:n,mediaType:t,onAutoPlayError:u,logLevel:S,mountTime:x,reason:G.playReason,isPlayer:P.isPlayer}),G.bufferUntilFirstFrame&&L(G.shouldBeTime)}},[h,O,L,M,S,C,A,R,n,t,s,I,p,m,e,u,l,c,a,x,T,P.isPlayer])},Z0=({mediaRef:n,id:e,mediaType:t,onAutoPlayError:i,isPremounting:r,isPostmounting:s})=>{let{audioAndVideoTags:o,isPlaying:a}=Nr(),{subscribePlaying:l}=(0,qs.useContext)(It),c=(0,qs.useRef)(a);c.current=a;let u=En(),d=ua(),f=de();(0,qs.useEffect)(()=>{let h={id:e,play:p=>{if(c.current()&&!(r||s))return nc({mediaRef:n,mediaType:t,onAutoPlayError:i,logLevel:u,mountTime:d,reason:p,isPlayer:f.isPlayer})}};o.current.push(h);let m=l(p=>{if(p.playing)return;let g=n.current;!g||g.paused||(ht({logLevel:u,tag:"pause",message:`Pausing ${g.src} because Player is not playing`,mountTime:d}),g.pause())});return()=>{m(),o.current=o.current.filter(p=>p.id!==e)}},[o,e,n,t,i,r,s,u,d,f.isPlayer,l])},Uc=(0,qe.createContext)({playerMuted:!1,mediaVolume:1}),qf=(0,qe.createContext)({setPlayerMuted:()=>{throw new Error("default")},setMediaVolume:()=>{throw new Error("default")}}),Q0=()=>{let n=(0,qe.useContext)(Uc),e=(0,qe.useContext)(Ur),t=(0,qe.useContext)(ba),{isPlaying:i}=(0,qe.useContext)(It),r=(0,qe.useRef)({volume:n,audioContext:e,audioTags:t});return r.current={volume:n,audioContext:e,audioTags:t},(0,qe.useCallback)(s=>{let o=r.current.volume;if(!i()||!o.playerMuted&&o.mediaVolume>0){s();return}(0,J0.flushSync)(s);let a=r.current;a.volume.playerMuted||a.volume.mediaVolume===0||(a.audioContext?.resume(),a.audioTags?.playAllAudios())},[i])},$f=()=>{let{mediaVolume:n}=(0,qe.useContext)(Uc),{setMediaVolume:e}=(0,qe.useContext)(qf),t=Q0(),i=(0,qe.useCallback)(r=>t(()=>e(r)),[e,t]);return(0,qe.useMemo)(()=>[n,i],[n,i])},ey=()=>{let{playerMuted:n}=(0,qe.useContext)(Uc),{setPlayerMuted:e}=(0,qe.useContext)(qf),t=Q0(),i=(0,qe.useCallback)(r=>t(()=>e(r)),[e,t]);return(0,qe.useMemo)(()=>[n,i],[n,i])},$s=({frame:n,volume:e,mediaVolume:t=1})=>{if(typeof e=="number")return e*t;if(typeof e>"u")return Number(t);let i=e(n)*t;if(typeof i!="number")throw new TypeError(`You passed in a a function to the volume prop but it did not return a number but a value of type ${typeof i} for frame ${n}`);if(Number.isNaN(i))throw new TypeError(`You passed in a function to the volume prop but it returned NaN for frame ${n}.`);if(!Number.isFinite(i))throw new TypeError(`You passed in a function to the volume prop but it returned a non-finite number for frame ${n}.`);return Math.max(0,i)},Xs=n=>{if(n>=100)throw new Error(`Volume was set to ${n}, but regular volume is 1, not 100. Did you forget to divide by 100? Set a volume of less than 100 to dismiss this error.`)},GT=({muted:n,playerMuted:e,volume:t,isInsideFreeze:i,audioEnabled:r})=>{let s=n||i,o=s||e||t!==null&&t<=0;return{isMutedForTimeline:s,isMutedForPlayback:o,shouldUseAudio:r&&!o}},Ys=({muted:n,volume:e,audioEnabled:t})=>{let[i]=ey(),r=xf();return GT({muted:n,playerMuted:i,volume:e,isInsideFreeze:r,audioEnabled:t})},WT=(n,e)=>{let[t]=(0,lt.useState)(n.shouldPreMountAudioTags);if(n.shouldPreMountAudioTags!==t)throw new Error("Cannot change the behavior for pre-mounting audio tags dynamically.");let i=En(),{timelineId:r,userPreferredVolume:s,isMutedForPlayback:o,volume:a,muted:l,playbackRate:c,preservePitch:u,shouldPreMountAudioTags:d,src:f,onDuration:h,acceptableTimeShiftInSeconds:m,_remotionInternalNeedsDurationCalculation:p,_remotionInternalNativeLoopPassed:g,_remotionInternalStack:y,allowAmplificationDuringRender:v,name:_,pauseWhenBuffering:S,showInTimeline:x,loopVolumeCurveBehavior:b,crossOrigin:w,delayRenderRetries:M,delayRenderTimeoutInMilliseconds:T,toneFrequency:C,useWebAudioApi:R,onError:L,onNativeError:A,audioStreamIndex:E,...I}=n;if(!!0)throw new Error("typecheck error");if(!f)throw new TypeError("No 'src' was passed to <Html5Audio>.");let P=Or(f),k=(0,lt.useContext)(xe);Xs(s);let W=Vf({crossOrigin:w,requestsVideoFrame:!1,isClientSideRendering:!1}),$=(0,lt.useMemo)(()=>({muted:o,src:P,loop:g,crossOrigin:W,...I}),[g,o,I,P,W]),{el:V,getSource:G,cleanupOnMediaTagUnmount:j}=bT({aud:$,premounting:!!k?.premounting});return K0({mediaRef:V,src:f,mediaType:"audio",playbackRate:c??1,preservePitch:u,onlyWarnForMediaSeekingError:!1,acceptableTimeshift:m??null,isPremounting:!!k?.premounting,isPostmounting:!!k?.postmounting,pauseWhenBuffering:S,onAutoPlayError:null}),Z0({id:r,isPostmounting:!!k?.postmounting,isPremounting:!!k?.premounting,mediaRef:V,mediaType:"audio",onAutoPlayError:null}),z0({logLevel:i,mediaRef:V,getSource:G,volume:s,shouldUseWebAudioApi:R??!1}),(lt.default.useInsertionEffect??lt.default.useLayoutEffect)(()=>W0.bind(null,j),[j]),(0,lt.useImperativeHandle)(e,()=>V.current,[V]),G0(V,h,f,!0),t?null:(0,Xo.jsx)("audio",{ref:V,preload:"metadata",crossOrigin:W,...$})},qT=(0,lt.forwardRef)(WT),$T=(n,e)=>{let{volume:t,muted:i,playbackRate:r,src:s,name:o,_remotionInternalStack:a,showInTimeline:l,loopVolumeCurveBehavior:c}=n,[u]=(0,lt.useState)(()=>String(Math.random())),d=(0,lt.useContext)(xe),{isStudio:f}=de(),[h]=$f(),m=Gs(c??"repeat"),p=$s({frame:m,volume:t,mediaVolume:h}),{isMutedForTimeline:g,isMutedForPlayback:y}=Ys({muted:i??!1,volume:p,audioEnabled:!0}),v=(0,U0.useCallback)(()=>a??null,[a]),{registration:_}=Wf({loopVolumeCurveBehavior:c??"repeat",src:s,mediaType:"audio",playbackRate:r??1,displayName:o??null,id:u,getStack:v,showInTimeline:l,premountDisplay:d?.premountDisplay??null,postmountDisplay:d?.postmountDisplay??null,loopDisplay:void 0,documentationLink:"https://www.remotion.dev/docs/html5-audio",muted:g}),S=(0,lt.useMemo)(()=>f||_!==null?{type:"sequence",id:u,value:_,outlineChildrenRef:null}:null,[f,_,u]);return(0,Xo.jsx)(aa,{value:null,_remotionCommitMetadata:S,children:(0,Xo.jsx)(Pr,{children:(0,Xo.jsx)(qT,{...n,ref:e,timelineId:u,userPreferredVolume:p,isMutedForPlayback:y})})})},ty=(0,lt.forwardRef)($T),XT=(n,e)=>{let t=(0,Ke.useRef)(null),{registerRenderAsset:i,unregisterRenderAsset:r,volume:s,playbackRate:o,allowAmplificationDuringRender:a,onDuration:l,toneFrequency:c,_remotionInternalNeedsDurationCalculation:u,_remotionInternalNativeLoopPassed:d,acceptableTimeShiftInSeconds:f,name:h,onNativeError:m,delayRenderRetries:p,delayRenderTimeoutInMilliseconds:g,loopVolumeCurveBehavior:y,pauseWhenBuffering:v,audioStreamIndex:_,preservePitch:S,...x}=n,b=Lr(),w=Gs(y??"repeat"),M=qn(),T=(0,Ke.useContext)(xe),C=T?.playbackRate??1,R=(0,Ke.useContext)(qi),{delayRender:L,continueRender:A}=ln(),E=(0,Ke.useMemo)(()=>`audio-${xl(n.src??"")}-${T?.relativeFrom}-${T?.cumulatedFrom}-${T?.durationInFrames}`,[n.src,T?.relativeFrom,T?.cumulatedFrom,T?.durationInFrames]),I=$s({volume:s,frame:w,mediaVolume:1});Xs(I);let O=Tc(),{shouldUseAudio:P}=Ys({muted:n.muted??!1,volume:I,audioEnabled:O});(0,Ke.useImperativeHandle)(e,()=>t.current,[]),(0,Ke.useEffect)(()=>{if(!n.src)throw new Error("No src passed");if(P)return i({type:"audio",src:xn(n.src),id:E,frame:b,volume:I,mediaFrame:R+(M-R)/C,playbackRate:(n.playbackRate??1)*C,toneFrequency:c??1,audioStartFrame:R,audioStreamIndex:_??0,preservePitch:S??!0}),()=>r(E)},[P,n.src,i,b,E,r,I,w,M,o,n.playbackRate,c,R,C,_,S]);let{src:k}=n,W=e||u;return(0,Ke.useLayoutEffect)(()=>{if(window.process?.env?.NODE_ENV==="test"||!W)return;let $=L("Loading <Html5Audio> duration with src="+k,{retries:p??void 0,timeoutInMilliseconds:g??void 0}),{current:V}=t,G=()=>{V?.duration&&l(V.src,V.duration),A($)};return V?.duration?(l(V.src,V.duration),A($)):V?.addEventListener("loadedmetadata",G,{once:!0}),()=>{V?.removeEventListener("loadedmetadata",G),A($)}},[k,l,W,p,g,A,L]),W?(0,Xf.jsx)("audio",{ref:t,...x,onError:m}):null},YT=Ke.default.memo((0,Ke.forwardRef)(XT)),jT=(0,Ke.forwardRef)((n,e)=>{let{registerRenderAsset:t,unregisterRenderAsset:i}=(0,Ke.useContext)(Wi);return(0,Xf.jsx)(YT,{...n,ref:e,registerRenderAsset:t,unregisterRenderAsset:i})}),KT=(n,e)=>{let t=(0,fi.useContext)(ba),i=n,{startFrom:r,endAt:s,trimBefore:o,trimAfter:a,durationInFrames:l,name:c,_remotionInternalStack:u,pauseWhenBuffering:d,showInTimeline:f,onError:h,freeze:m,...p}=i,{loop:g,freeze:y,...v}=i,{fps:_}=Pt(),S=de(),x=ds(d);if(S.isClientSideRendering)throw new Error("<Html5Audio> is not supported in @remotion/web-renderer. Use <Audio> from @remotion/media instead. See https://remotion.dev/docs/client-side-rendering/limitations");if(typeof m<"u")throw new TypeError('The "freeze" prop is not supported on <Html5Audio />. Use <Sequence freeze={...}> to freeze media playback.');let{durations:b,setDurations:w}=(0,fi.useContext)(Bf);if(typeof n.src!="string")throw new TypeError(`The \`<Html5Audio>\` tag requires a string for \`src\`, but got ${JSON.stringify(n.src)} instead.`);let M=Or(n.src),T=(0,fi.useCallback)(O=>{console.log(O.currentTarget.error);let P=`Could not play audio with src ${M}: ${O.currentTarget.error}. See https://remotion.dev/docs/media-playback-error for help.`;if(g){if(h){h(new Error(P));return}Yw(new Error(P))}else h?.(new Error(P)),console.warn(P)},[g,h,M]),C=(0,fi.useMemo)(()=>D0.bind(null,w),[w]),R=b[xn(M)]??b[xn(n.src)];Pc({startFrom:r,endAt:s,trimBefore:o,trimAfter:a}),l!==void 0&&ni(l,{component:"of the <Html5Audio /> component",allowFloats:!0});let{trimBeforeValue:L,trimAfterValue:A}=Nc({startFrom:r,endAt:s,trimBefore:o,trimAfter:a}),E=kf({durationInFrames:l,trimAfter:A,trimBefore:L}),I=E??(R===void 0?void 0:R*_);return g&&I!==void 0?Number.isFinite(I)?(0,ri.jsx)(Ac,{layout:"none",durationInFrames:Cc({trimAfter:E,mediaDurationInFrames:I,playbackRate:n.playbackRate??1,trimBefore:L}),children:(0,ri.jsx)(ql,{...v,ref:e,_remotionInternalNativeLoopPassed:!0})}):(0,ri.jsx)(ql,{...v,ref:e,_remotionInternalNativeLoopPassed:!0}):typeof L<"u"||typeof E<"u"?(0,ri.jsx)(qi.Provider,{value:L??0,children:(0,ri.jsx)(Nt,{layout:"none",from:0-(L??0),showInTimeline:!1,durationInFrames:E===void 0?void 0:(L??0)+(E-(L??0))/(n.playbackRate??1),name:c,children:(0,ri.jsx)(ql,{_remotionInternalNeedsDurationCalculation:!!g,pauseWhenBuffering:x,...p,ref:e})})}):(Ic({playbackRate:n.playbackRate,preservePitch:n.preservePitch,volume:n.volume},"Html5Audio"),S.isRendering?(0,ri.jsx)(jT,{onDuration:C,...n,ref:e,onNativeError:T,_remotionInternalNeedsDurationCalculation:!!g}):(0,ri.jsx)(ty,{_remotionInternalNativeLoopPassed:n._remotionInternalNativeLoopPassed??!1,_remotionInternalStack:u??null,shouldPreMountAudioTags:t!==null&&t.numberOfAudioTags>0,...n,ref:e,onNativeError:T,onDuration:C,pauseWhenBuffering:x,_remotionInternalNeedsDurationCalculation:!!g,showInTimeline:f??!0}))},ql=(0,fi.forwardRef)(KT);je(ql);var sc=n=>{let e=(0,kc.useRef)(null);(0,kc.useEffect)(()=>{let t=n&&"current"in n?n.current:n;if(t)return e.current=t,()=>{e.current=null,queueMicrotask(()=>{!t.isConnected&&e.current!==t&&(t.width=0,t.height=0)})}},[n])},ZT=n=>{if(n===void 0)return 1;if(typeof n!="number"||!Number.isFinite(n)||n<=0)throw new Error(`<Solid>: \`pixelDensity\` must be a positive finite number. Received: ${String(n)}.`);return n},JT={...Fn,color:{type:"color",default:"transparent",description:"Color"},width:{type:"number",min:1,step:1,default:1920,description:"Width",hiddenFromList:!1},height:{type:"number",min:1,step:1,default:1080,description:"Height",hiddenFromList:!1},pixelDensity:{type:"number",min:1,max:3,step:.1,default:1,description:"Pixel density",hiddenFromList:!1},...Vt,...Nn,...In,...Pn,...Ln},QT=({color:n,width:e,height:t,effects:i=[],effectsOutputSize:r=null,className:s,style:o,pixelDensity:a,overrideId:l,runtimeValues:c,videoConfigValues:u,reference:d,canvasProps:f})=>{let{delayRender:h,continueRender:m,cancelRender:p}=ln(),g=Os(),y=ZT(a),v=Math.ceil(e*y),_=Math.ceil(t*y),[S,x]=(0,Mt.useState)(null),b=va({effects:i,overrideId:l??null,runtimeValues:c,videoConfigValues:u}),w=(0,Mt.useMemo)(()=>{if(typeof document>"u")return null;let R=document.createElement("canvas");return R.width=1,R.height=1,R},[]),M=xa(r);sc(S);let T=(0,Mt.useCallback)(R=>{x(R),typeof d=="function"?d(R):d&&(d.current=R)},[d]);(0,Mt.useEffect)(()=>{if(!S||!w)return;let R=h("Solid effect chain");if(!M)return m(R),()=>{m(R)};let L=!1;try{let A=w.getContext("2d",{colorSpace:"srgb"});if(!A)throw new Error("Failed to acquire 2D context for <Solid> source");A.clearRect(0,0,1,1),n!==void 0&&(A.fillStyle=n,A.fillRect(0,0,1,1)),ya({state:M.get(v,_),source:w,effects:b,output:S,width:v,height:_}).then(E=>{E&&!L&&m(R)}).catch(E=>{L||g(E)})}catch(A){m(R),p(A)}return()=>{L=!0,m(R)}},[n,S,w,M,v,_,h,m,p,g,b]);let C=(0,Mt.useMemo)(()=>({width:e,height:t,...o??{}}),[t,o,e]);return(0,Ts.jsx)("canvas",{...f,ref:T,width:v,height:_,className:s,style:C})},e1=(0,Mt.forwardRef)(({effects:n=[],effectsOutputSize:e=null,controls:t,color:i,height:r,width:s,className:o,durationInFrames:a,style:l,name:c,from:u,premountFor:d,postmountFor:f,styleWhilePremounted:h,styleWhilePostmounted:m,trimBefore:p,playbackRate:g,loop:y,freeze:v,hidden:_,showInTimeline:S,pixelDensity:x,cropLeft:b,cropRight:w,cropTop:M,cropBottom:T,...C},R)=>{let L=ga(n),A=(0,Mt.useRef)(null),E=Gi();(0,Mt.useImperativeHandle)(R,()=>E?A.current:null,[E]);let{effectivePremountFor:I,effectivePostmountFor:O,freezeFrame:P,isPremountingOrPostmounting:k,premountingActive:W,postmountingActive:$,premountingStyle:V}=Xn({from:u??0,durationInFrames:Tn({durationInFrames:a,playbackRate:g,loop:y}),premountFor:d??null,postmountFor:f??null,style:l??null,styleWhilePremounted:h??null,styleWhilePostmounted:m??null,hideWhilePremounted:"opacity"}),G=Hi({cropLeft:b,cropRight:w,cropTop:M,cropBottom:T,style:V,componentName:"<Solid />"});return E?(0,Ts.jsx)($n,{frame:P,active:k,_remotionInternalIsPremounting:W,children:(0,Ts.jsx)(Nt,{layout:"none",from:u,trimBefore:p,playbackRate:g,loop:y,freeze:v,hidden:_,showInTimeline:S,controls:t,_remotionInternalEffects:L,durationInFrames:a,name:c??"<Solid>",documentationLink:"https://www.remotion.dev/docs/solid",...C,_remotionInternalPremountDisplay:I||null,_remotionInternalPostmountDisplay:O||null,_remotionInternalIsPremounting:W,_remotionInternalIsPostmounting:$,children:(0,Ts.jsx)(Pr,{children:(0,Ts.jsx)(QT,{canvasProps:o0(C),reference:A,videoConfigValues:t?.videoConfigValues??null,overrideId:t?.overrideId??null,runtimeValues:t?.runtimeValues??null,color:i,height:r,width:s,className:o,style:G??void 0,effects:n,effectsOutputSize:e,pixelDensity:x})})})}):null}),ny=$t({Component:e1,componentName:"<Solid>",componentIdentity:"dev.remotion.remotion.Solid",schema:JT,supportsEffects:!0});ny.displayName="Solid";je(ny);var iy=()=>{if(typeof navigator>"u")return!1;let n=navigator.userAgent.match(/(?:Chrome|Chromium)\/(\d+)\.(\d+)\.(\d+)\.(\d+)/);if(!n)return!1;let e=[158,0,8127,2],t=n.slice(1).map(Number);for(let i=0;i<e.length;i++)if(t[i]!==e[i])return t[i]>e[i];return!0},ra=new WeakMap,Mr=(0,ry.createContext)(null),sy=({children:n,style:e,label:t,title:i="HTML-in-canvas is not available"})=>{let r=Gv({dontThrowIfOutsideOfRemotion:!0}),s=r>0?r:1;return(0,Fs.jsxs)("div",{style:{position:"relative",...e},children:[n,(0,Fs.jsxs)("div",{className:"css-reset",style:{position:"absolute",top:8/s,right:8/s,zIndex:1e3,transform:`scale(${1/s})`,transformOrigin:"top right",maxWidth:`calc(${s*100}% - 16px)`,padding:"8px 10px",borderRadius:6,border:"1px solid #7f3540",backgroundColor:"#2b171c",boxShadow:"0 2px 8px #0003",pointerEvents:"none",textAlign:"left"},children:[(0,Fs.jsx)("div",{style:{fontFamily:"Arial, Helvetica, sans-serif",fontSize:12,fontWeight:600,lineHeight:1.5,color:"#ffabb5"},children:i}),(0,Fs.jsx)("div",{style:{fontFamily:"Arial, Helvetica, sans-serif",fontSize:11,fontWeight:400,lineHeight:1.5,color:"#e8bdc3"},children:t})]})]})},iv=new WeakMap,t1=n=>{let e=iv.get(n);if(e)return e;let t=n.transferControlToOffscreen();return iv.set(n,t),t},Cl=null,Bc=()=>{if(Cl!==null)return Cl;if(typeof document>"u")return!1;let n=document.createElement("canvas");return Cl=typeof n.getContext("2d")?.drawElementImage=="function"&&typeof n.requestPaint=="function"&&typeof n.captureElementImage=="function"&&"transferControlToOffscreen"in HTMLCanvasElement.prototype,Cl},Yf=157,Vc=()=>{if(!Bc()||typeof navigator>"u")return!1;let n=navigator.userAgent.match(/(?:Chrome|Chromium)\/(\d+)/)?.[1];return n!==void 0&&Number(n)>=Yf},n1="HTML in Canvas requires Chrome 149 or newer with Canvas Draw Element enabled at chrome://flags/#canvas-draw-element.",oy=()=>{if(typeof document>"u")return`HTML in Canvas is unavailable because there is no browser document. ${n1}`;let n=typeof navigator>"u"?"":navigator.userAgent,e=n.match(/(?:Chrome|Chromium)\/(\d+)/)?.[1],t="this browser";return n.includes("Edg/")?t="Microsoft Edge":n.includes("Chromium/")?t="Chromium":e?t="Chrome":n.includes("Firefox/")?t="Firefox":n.includes("Safari/")&&(t="Safari"),e&&Number(e)>=149?`HTML in Canvas is unavailable. Enable Canvas Draw Element at ${t==="Microsoft Edge"?"edge://flags/#canvas-draw-element":"chrome://flags/#canvas-draw-element"} and fully restart ${t}.`:e?`HTML in Canvas is not supported in ${t} ${e}. Use a Chromium-based browser running version 149 or newer.`:`HTML in Canvas is not supported in ${t}. Use Chrome 149 or newer.`};function i1(n,e){if(typeof n!="number"||typeof e!="number")throw new Error(`HtmlInCanvas: \`width\` and \`height\` must be numbers. Received width=${String(n)}, height=${String(e)}.`);if(!Number.isInteger(n)||n<=0)throw new Error(`HtmlInCanvas: \`width\` must be a positive integer. Received: ${String(n)}.`);if(!Number.isInteger(e)||e<=0)throw new Error(`HtmlInCanvas: \`height\` must be a positive integer. Received: ${String(e)}.`)}function ay(n){if(n===void 0)return 1;if(typeof n!="number"||!Number.isFinite(n)||n<=0)throw new Error(`HtmlInCanvas: \`pixelDensity\` must be a positive finite number. Received: ${String(n)}.`);return n}var Al=n=>n instanceof DOMException&&n.name==="InvalidStateError",rv="HtmlInCanvas: Expected the element to be inside the viewport during rendering, but Chrome had no cached paint record for it.",ko=({target:n,width:e,height:t})=>{n.width!==e&&(n.width=e),n.height!==t&&(n.height=t)},sv=({canvas:n,elementImage:e})=>{let t=n.getContext("2d");if(!t)throw new Error("Failed to acquire 2D context for <HtmlInCanvas> canvas");t.reset(),t.drawElementImage(e,0,0)},ly=()=>{let n=(0,re.useContext)(Mr);return Bc()?n&&!Vc()?`Nested <HtmlInCanvas> components require Chrome ${Yf} or newer with HTML-in-canvas enabled.`:null:oy()},jf=(0,re.forwardRef)(({width:n,height:e,growBounds:t,effects:i,effectsOutputSize:r,children:s,canvasSiblings:o,onPaint:a,onInit:l,pixelDensity:c,controls:u,style:d,renderFrame:f},h)=>{let m=(0,re.useContext)(Mr),p=(0,re.useContext)(ui),g=(0,re.useMemo)(iy,[]);if(m&&!Vc())throw new Error(`Nested <HtmlInCanvas> components require Chrome ${Yf} or newer with HTML-in-canvas enabled.`);let y=ay(c),v=Math.ceil(n*y),_=Math.ceil(e*y),S=`${v}x${_}@${y}`,x=(0,re.useRef)(S),{delayRender:b,continueRender:w,cancelRender:M}=ln(),T=Os(),{isClientSideRendering:C,isRendering:R}=de(),L=!R||C,E=m?"copied":a===void 0&&l===void 0?"direct":R?"copied":"transferred";Bc()||M(new Error(oy()));let I=(0,re.useRef)(null),O=(0,re.useRef)(null),P=(0,re.useRef)(null),k=(0,re.useRef)(null),W=(0,re.useMemo)(()=>{let Q={pendingChildren:0,generation:0,release:null,blockPaint:()=>{if(Q.pendingChildren++,Q.generation++,Q.release===null){let De=b("waiting for nested HtmlInCanvas paint"),ve=m?.blockPaint();Q.release=()=>{w(De),ve?.()}}let pe=!1;return()=>{pe||(pe=!0,Q.pendingChildren--,Q.pendingChildren===0&&I.current?.requestPaint?.())}}};return Q},[w,b,m]),$=(0,re.useCallback)(Q=>{E==="copied"?O.current=Q:I.current=Q,typeof h=="function"?h(Q):h&&(h.current=Q)},[h,E]),V=r?.width,G=r?.height,j=(0,re.useMemo)(()=>{if(t===0&&(V??v)*e===(G??_)*n)return null;let Q=V===void 0?v:Math.ceil(V*n/(n-2*t)),pe=G===void 0?_:Math.ceil(G*e/(e-2*t)),De=t*Q/n,ve=t*pe/e;return{width:Q,height:pe,contentRect:{x:De,y:ve,width:Q-2*De,height:pe-2*ve}}},[v,_,n,e,t,V,G]),Y=xa(r,j);(0,re.useLayoutEffect)(()=>{let Q=E==="copied"?O.current:I.current;if(!(!Q||j===null))return ra.set(Q,j),()=>{ra.delete(Q)}},[j,E]);let U=va({effects:i,overrideId:u?.overrideId??null,runtimeValues:u?.runtimeValues??null,videoConfigValues:u?.videoConfigValues??null}),F=(0,re.useRef)(U);F.current=U;let D=(0,re.useRef)(a);D.current=a;let z=(0,re.useRef)(l);z.current=l;let K=(0,re.useRef)(null),H=(0,re.useRef)(null),q=(0,re.useRef)(!1),X=(0,re.useRef)(new Set),te=(0,re.useRef)({reportRenderError:T,retired:!1}),ce=(0,re.useRef)(null),ge=(0,re.useRef)(null),vn=(0,re.useRef)(null),Jt=(0,re.useRef)(0),kt=(0,re.useRef)(new WeakMap);(0,re.useLayoutEffect)(()=>{let Q={reportRenderError:T,retired:!1};te.current=Q;let pe=X.current,De=kt.current;return()=>{Q.retired=!0,ce.current===Q&&(ce.current=null,K.current=null);for(let le of pe)le();let ve=P.current;ve&&De.get(ve)?.owner===Q&&De.delete(ve)}},[T]);let Qt=(0,re.useCallback)(async()=>{let Q=te.current;if(Q.retired||Q.reportRenderError!==T)return;let pe=()=>te.current===Q&&!Q.retired;if(R&&W.pendingChildren>0)return;let De=W.generation,ve=k.current;if(!ve)throw new Error("Canvas or scene element not found");let le=P.current;if(!le)throw new Error("HtmlInCanvas: paint target is not ready because the canvas is remounting");let or=kt.current.get(le),Qn=R||z.current!==void 0;if(Qn&&or){or.repaint=!0;return}let Qr={repaint:!1,owner:Q};Qn&&kt.current.set(le,Qr),ko({target:le,width:v,height:_});let ar=R?m?.blockPaint():null,lr=!1,es=null,_n=()=>{es!==null&&(w(es),es=null),ar?.(),X.current.delete(_n)};try{let Bt=I.current;if(!Bt)throw new Error("Canvas not found");let ts=O.current;if(es=b("onPaint"),X.current.add(_n),K.current!==S){H.current?.(),H.current=null,K.current=null;let st=z.current;if(!st)K.current=S;else{let Rn;try{Rn=Bt.captureElementImage(ve)}catch(Je){if(Al(Je)&&L){lr=!0,_n();return}throw Al(Je)?new Error(rv):Je}K.current=S;try{if(le instanceof HTMLCanvasElement)throw new Error("HtmlInCanvas: onInit requires an OffscreenCanvas paint target");ce.current=Q;let Je=await st({canvas:le,element:ve,elementImage:Rn,pixelDensity:y});if(typeof Je!="function")throw new Error("HtmlInCanvas: when `onInit` is provided, it must return a cleanup function, or a Promise that resolves to one.");if(!pe()||q.current||P.current!==le||x.current!==S){Je(),ce.current===Q&&P.current===le&&(ce.current=null,K.current=null),Qr.repaint=!0,_n();return}ce.current=null,H.current=Je}finally{Rn.close()}}}let ei;try{ei=Bt.captureElementImage(ve)}catch(st){if(Al(st)&&L){lr=!0,_n();return}throw Al(st)?new Error(rv):st}let cr=null;try{let st=D.current;if(st){if(le instanceof HTMLCanvasElement)throw new Error("HtmlInCanvas: onPaint requires an OffscreenCanvas paint target");let Je=st({canvas:le,element:ve,elementImage:ei,pixelDensity:y});if(Je&&await Je,!pe()||x.current!==S){Qr.repaint=!0,_n();return}}else if(le instanceof HTMLCanvasElement&&F.current.some(Je=>!Je.params.disabled)){ge.current??={source:document.createElement("canvas"),previousOutput:document.createElement("canvas")};let{source:Je,previousOutput:go}=ge.current;ko({target:Je,width:v,height:_}),ko({target:go,width:v,height:_});let vo=Je.getContext("2d"),ur=go.getContext("2d"),dr=le.getContext("2d");if(!vo||!ur||!dr)throw new Error("Failed to acquire 2D context for <HtmlInCanvas> canvas");ur.reset(),ur.drawImage(le,0,0),sv({canvas:le,element:ve,elementImage:ei,pixelDensity:y}),vo.reset(),vo.drawImage(le,0,0),dr.reset(),dr.drawImage(go,0,0),cr=Je}else sv({canvas:le,element:ve,elementImage:ei,pixelDensity:y});let Rn=Y.get(v,_);Rn&&await ya({state:Rn,source:cr??le,effects:F.current,output:le,width:v,height:_})}finally{ei.close()}if(!pe()){_n();return}if(E==="copied"&&P.current===le&&ts){let st=ts.getContext("2d");if(!st)throw new Error("HtmlInCanvas: could not get layout canvas context");st.reset(),st.drawImage(le,0,0)}lr=!0,_n()}catch(Bt){!pe()||q.current||P.current!==le?_n():T(Bt)}finally{if(lr&&pe()&&W.pendingChildren===0&&W.generation===De){let{release:Bt}=W;W.release=null,Bt?.()}ar?.(),kt.current.get(le)===Qr&&kt.current.delete(le),pe()&&Qr.repaint&&P.current===le&&I.current?.requestPaint?.()}},[_,v,S,Y,w,T,b,y,L,E,R,W,m]);(0,re.useLayoutEffect)(()=>()=>{W.release?.(),W.release=null},[W]),(0,re.useLayoutEffect)(()=>{let Q=I.current;if(!Q)throw new Error("Canvas not found");Q.setAttribute("content","drawable"),Q.layoutSubtree=!0,k.current?.setAttribute("drawable","");let pe=E==="direct"?Q:t1(Q);P.current=pe,Jt.current=0,K.current=null,q.current=!1;let De=X.current;return()=>{P.current=null,K.current=null,q.current=!0;for(let ve of De)ve();H.current?.(),H.current=null}},[E]),(0,re.useLayoutEffect)(()=>{x.current=S;let Q=P.current,pe=null;if(E==="direct"&&(Q.width!==v||Q.height!==_)){vn.current??=document.createElement("canvas"),pe=vn.current,ko({target:pe,width:Q.width,height:Q.height});let ve=pe.getContext("2d");if(!ve)throw new Error("Failed to acquire 2D context for canvas resize");ve.reset(),ve.drawImage(Q,0,0)}ko({target:Q,width:v,height:_});let De=t*y;if(pe){let ve=Q.getContext("2d");if(!ve)throw new Error("Failed to acquire 2D context for canvas resize");let le=Jt.current,or=(v-2*De)/(pe.width-2*le),Qn=(_-2*De)/(pe.height-2*le);ve.drawImage(pe,De-le*or,De-le*Qn,pe.width*or,pe.height*Qn)}Jt.current=De},[v,_,S,E,t,y]),(0,re.useLayoutEffect)(()=>{let Q=I.current;return Q.addEventListener("paint",Qt),()=>{Q.removeEventListener("paint",Qt)}},[Qt,E]);let Zr=(0,re.useRef)(!1);(0,re.useLayoutEffect)(()=>{if(!Zr.current){Zr.current=!0;return}let Q=I.current;Q&&Q.requestPaint?.()},[a,U]),(0,re.useLayoutEffect)(()=>{let Q=I.current;if(!Q)return;let pe=b("waiting for HtmlInCanvas paint"),De=R?m?.blockPaint():null,ve=()=>{w(pe),De?.()};return Q.addEventListener("paint",ve,{once:!0}),Q.requestPaint?.(),()=>{Q.removeEventListener("paint",ve),ve()}},[n,e,w,b,v,_,S,E,f,R,m]);let sr=(0,re.useMemo)(()=>({width:n,height:e}),[n,e]),Jr=(0,re.useMemo)(()=>({width:n,height:e,...d??{}}),[e,d,n]);return(0,Qe.jsxs)(Mr.Provider,{value:W,children:[(0,Qe.jsx)("canvas",{ref:E==="copied"?I:$,style:E==="copied"?{...Jr,position:"absolute",visibility:"hidden",pointerEvents:"none"}:Jr,children:(0,Qe.jsxs)(ui.Provider,{value:g?p:0,children:[(0,Qe.jsx)("div",{ref:k,style:E==="copied"?{...sr,visibility:"visible"}:sr,children:s}),o]})},E),E==="copied"?(0,Qe.jsx)("canvas",{ref:$,width:v,height:_,style:Jr},"output"):null]})});jf.displayName="HtmlInCanvasContent";var cy=(0,re.forwardRef)((n,e)=>{let t=qn();return(0,Qe.jsx)(jf,{...n,ref:e,renderFrame:t})});cy.displayName="HtmlInCanvasContentForRendering";var uy=(0,re.forwardRef)(({width:n,height:e,effects:t=[],effectsOutputSize:i,children:r,onPaint:s,onInit:o,pixelDensity:a,growBounds:l,_remotionInternalCanvasSiblings:c,_remotionInternalFallbackLabel:u="Effects are not visible",controls:d,style:f,cropLeft:h,cropRight:m,cropTop:p,cropBottom:g,durationInFrames:y,premountFor:v,postmountFor:_,styleWhilePremounted:S,styleWhilePostmounted:x,name:b,...w},M)=>{let{isRendering:T}=de(),C=Gi(),R=ly(),L=!T&&R!==null,E=!!((0,re.useContext)(Mr)&&!Vc());if(i1(n,e),ay(a),l!==void 0&&(!Number.isFinite(l)||l<0))throw new Error(`HtmlInCanvas: \`growBounds\` must be a non-negative finite number. Received: ${String(l)}.`);let I=T?cy:jf,O=ga(t),P=(0,re.useRef)(null),k=(0,re.useCallback)(q=>{P.current=q,typeof M=="function"?M(q):M&&(M.current=q)},[M]),{effectivePremountFor:W,effectivePostmountFor:$,freezeFrame:V,isPremountingOrPostmounting:G,premountingActive:j,postmountingActive:Y,premountingStyle:U}=Xn({from:w.from??0,durationInFrames:Tn({durationInFrames:y,playbackRate:w.playbackRate,loop:w.loop}),premountFor:v??null,postmountFor:_??null,style:f??null,styleWhilePremounted:S??null,styleWhilePostmounted:x??null,hideWhilePremounted:"opacity"}),F=Hi({cropLeft:h,cropRight:m,cropTop:p,cropBottom:g,style:U,componentName:"<HtmlInCanvas />"}),D=l??0,z=n+D*2,K=e+D*2,H=(0,Qe.jsx)(I,{ref:k,renderFrame:null,width:z,height:K,growBounds:D,effects:t,effectsOutputSize:i??null,onPaint:s,onInit:o,pixelDensity:a,canvasSiblings:c??null,controls:d,style:l===void 0?F??void 0:{position:"absolute",left:0,top:0,transform:`translate(${-D}px, ${-D}px)`,width:`calc(100% + ${D*2}px)`,height:`calc(100% + ${D*2}px)`},children:l===void 0?r:(0,Qe.jsx)("div",{style:{position:"relative",transform:`translate(${D}px, ${D}px)`,width:n,height:e},children:r})});return(0,Qe.jsx)($n,{frame:V,active:G,_remotionInternalIsPremounting:j,children:(0,Qe.jsx)(Nt,{layout:"none",durationInFrames:y,name:b??"<HtmlInCanvas>",documentationLink:"https://www.remotion.dev/docs/remotion/html-in-canvas",controls:d,_remotionInternalEffects:O,...w,refForOutline:l!==void 0&&C&&!L?P:null,_remotionInternalPremountDisplay:W||null,_remotionInternalPostmountDisplay:$||null,_remotionInternalIsPremounting:j,_remotionInternalIsPostmounting:Y,children:C?L?(0,Qe.jsx)(sy,{style:{width:n,height:e,...F},title:E?"Nested HTML-in-canvas is unavailable":"HTML-in-canvas is not available",label:u,children:(0,Qe.jsx)(ui.Provider,{value:0,children:(0,Qe.jsx)("div",{style:{width:n,height:e},children:r})})}):l===void 0?H:(0,Qe.jsx)("div",{style:{width:n,height:e,...F,display:!F?.display||F.display==="inline"?"inline-block":F.display},children:(0,Qe.jsx)("div",{style:{position:"relative",width:"100%",height:"100%",aspectRatio:`${n} / ${e}`},children:H})}):(0,Qe.jsx)(ui.Provider,{value:0,children:r})})})});uy.displayName="HtmlInCanvas";var r1={...Fn,pixelDensity:{type:"number",min:1,max:3,step:.1,default:1,description:"Pixel density",hiddenFromList:!1},growBounds:{type:"number",min:0,step:1,default:0,description:"Grow bounds",hiddenFromList:!1,keyframable:!1},...Vt,...Nn,...In,...Pn,...Ln},s1=$t({Component:uy,componentName:"<HtmlInCanvas>",componentIdentity:"dev.remotion.remotion.HtmlInCanvas",schema:r1,supportsEffects:!0}),dy=Object.assign(s1,{isSupported:Bc,isNestingSupported:Vc});dy.displayName="HtmlInCanvas";je(dy);function ci(n){return typeof n!="string"?String(n):n.length>100&&(n.startsWith("data:")||n.startsWith("blob:"))?n.slice(0,60)+"...["+n.length+" chars total]":n}var o1=(n,e)=>{switch(e.type){case"load-started":return n.type==="loading"?n:{type:"loading"};case"image-decoded":return{type:"applying-effects",image:e.image};case"presented":return n.type==="applying-effects"?{type:"ready",image:n.image}:n;case"load-failed":return n.type==="loading"?{type:"load-failed"}:n;default:throw new Error("Unknown event "+JSON.stringify(e))}},a1={src:{type:"asset",assetType:"image",default:void 0,description:"Source",keyframable:!1},...$u,...Ln,fit:{type:"enum",default:"fill",description:"Fit",variants:{fill:{},contain:{},cover:{}}},...Vt,...Nn,...In,...Pn},l1=(n,e)=>{let t=n.current;t!==null&&(n.current=null,e(t))},c1=(n,e,t)=>{n(t),typeof e=="function"?e(t):e&&(e.current=t)},u1=()=>{if(typeof DOMException<"u")return new DOMException("Image loading was aborted","AbortError");let n=new Error("Image loading was aborted");return n.name="AbortError",n},d1=({src:n,signal:e,crossOrigin:t})=>new Promise((i,r)=>{let s=new Image,o=!1;function a(){s.onload=null,s.onerror=null}function l(u){o||(o=!0,a(),u())}function c(){l(()=>r(u1()))}if(s.onload=()=>{Promise.resolve(s.decode?.()).catch(()=>{}).then(()=>{let u=s.naturalWidth||s.width,d=s.naturalHeight||s.height;if(u<=0||d<=0){l(()=>r(new Error(`Could not determine dimensions for <CanvasImage> with src="${ci(n)}"`)));return}l(()=>i({element:s,width:u,height:d}))})},s.onerror=()=>{l(()=>r(new Error(`Could not load <CanvasImage> with src="${ci(n)}"`)))},e.addEventListener("abort",c,{once:!0}),e.aborted){c();return}s.crossOrigin=t||"anonymous",s.src=n});function f1(n){return 1e3*2**(n-1)}var h1=({onFrame:n})=>{if(typeof requestAnimationFrame>"u")return n(),()=>{};let e=requestAnimationFrame(n);return()=>cancelAnimationFrame(e)},fy=(0,Ne.forwardRef)(({src:n,crossOrigin:e,width:t,height:i,fit:r="fill",effects:s,effectsOutputSize:o,controls:a,onError:l,className:c,style:u,id:d,pauseWhenLoading:f,maxRetries:h=2,delayRenderRetries:m,delayRenderTimeoutInMilliseconds:p,...g},y)=>{let{delayRender:v,continueRender:_,cancelRender:S}=ln(),x=Os(),{delayPlayback:b}=Dc(),[w,M]=(0,Ne.useState)(null),[T,C]=(0,Ne.useReducer)(o1,{type:"idle"}),R=T.type==="applying-effects"||T.type==="ready"?T.image:null,L=T.type==="loading"||T.type==="applying-effects",A=(0,Ne.useRef)(l);A.current=l;let E=Or(n),I=xa(o),O=va({effects:s,overrideId:a?.overrideId??null,runtimeValues:a?.runtimeValues??null,videoConfigValues:a?.videoConfigValues??null}),P=(0,Ne.useContext)(xe),k=(0,Ne.useRef)(null),W=!!P?.premounting,$=!!P?.postmounting,V=(0,Ne.useMemo)(()=>l1.bind(null,k,_),[_]),G=(0,Ne.useMemo)(()=>typeof document>"u"?null:document.createElement("canvas"),[]),j=(0,Ne.useMemo)(()=>c1.bind(null,M,y),[y]);return sc(G),sc(w),(0,Ne.useLayoutEffect)(()=>{if(!(!f||!L||W||$))return b().unblock},[b,L,$,W,f]),(0,Ne.useLayoutEffect)(()=>{let Y=v(`Rendering <CanvasImage> with src="${ci(E)}"`,{retries:m??void 0,timeoutInMilliseconds:p??void 0}),U=new AbortController,F=!1,D=0,z=null;C({type:"load-started"}),k.current=Y;let K=()=>{d1({src:E,signal:U.signal,crossOrigin:e}).then(H=>{F||C({type:"image-decoded",image:H})}).catch(H=>{if(!F&&H.name!=="AbortError")if(D++,D<=h){let q=f1(D);console.warn(`Could not load <CanvasImage> with src="${ci(E)}", retrying in ${q}ms`),z=setTimeout(()=>{F||K()},q)}else A.current?(A.current(H),C({type:"load-failed"}),V()):x(H)})};return K(),()=>{F=!0,z!==null&&clearTimeout(z),U.abort(),V()}},[E,x,V,e,v,m,p,h]),(0,Ne.useLayoutEffect)(()=>{if(!R||!w||!G)return;let Y=v(`Applying effects to <CanvasImage> with src="${ci(E)}"`),U=!1,F=!1,D=()=>{},z=()=>{F||(F=!0,_(Y))},K=t??R.width,H=i??R.height,q=G.getContext("2d",{colorSpace:"srgb"});if(!q){let X=new Error("Could not get 2D context for <CanvasImage> source canvas");try{A.current?(A.current(X),C({type:"presented"}),V()):S(X)}finally{z()}return()=>{z()}}return G.width=K,G.height=H,w.width=K,w.height=H,q.clearRect(0,0,K,H),q.drawImage(R.element,...f0(r,{width:R.width,height:R.height},{width:K,height:H})),ya({state:I.get(K,H),source:G,effects:O,output:w,width:K,height:H}).then(X=>{X&&!U&&(D=h1({onFrame:()=>{U||(z(),C({type:"presented"}),V())}}))}).catch(X=>{U||(A.current?(A.current(X),z(),C({type:"presented"}),V()):S(X))}),()=>{U=!0,D(),z()}},[E,S,I,_,V,v,r,i,R,O,w,G,t]),(0,Cs.jsx)("canvas",{...g,ref:j,width:t,height:i,className:c,style:u,id:d})});fy.displayName="CanvasImageContent";var p1=(0,Ne.forwardRef)(({src:n,crossOrigin:e,width:t,height:i,fit:r,effects:s=[],effectsOutputSize:o,className:a,style:l,id:c,onError:u,pauseWhenLoading:d,maxRetries:f,delayRenderRetries:h,delayRenderTimeoutInMilliseconds:m,durationInFrames:p,from:g,trimBefore:y,loop:v,freeze:_,premountFor:S,postmountFor:x,styleWhilePremounted:b,styleWhilePostmounted:w,hidden:M,name:T,showInTimeline:C,cropLeft:R,cropRight:L,cropTop:A,cropBottom:E,controls:I,_remotionInternalDocumentationLink:O="https://www.remotion.dev/docs/canvasimage",_remotionInternalCropComponentName:P,...k},W)=>{if(!n)throw new Error('No "src" prop was passed to <CanvasImage>.');let $=(0,Ne.useMemo)(()=>({type:"image",src:n,animated:null}),[n]),V=ga(s),G=(0,Ne.useRef)(null),j=Gi();(0,Ne.useImperativeHandle)(W,()=>j?G.current:null,[j]);let{effectivePostmountFor:Y,effectivePremountFor:U,freezeFrame:F,isPremountingOrPostmounting:D,postmountingActive:z,premountingActive:K,premountingStyle:H}=Xn({from:g??0,durationInFrames:Tn({durationInFrames:p,playbackRate:void 0,loop:v}),premountFor:S??null,postmountFor:x??null,style:l??null,styleWhilePremounted:b??null,styleWhilePostmounted:w??null,hideWhilePremounted:"display-none"}),q=Hi({cropLeft:R,cropRight:L,cropTop:A,cropBottom:E,style:H,componentName:P??"<CanvasImage />"});return j===!1?null:(0,Cs.jsx)($n,{frame:F,active:D,_remotionInternalIsPremounting:K,children:(0,Cs.jsx)(Nt,{layout:"none",from:g??0,trimBefore:y,loop:v,durationInFrames:p,freeze:_,hidden:M,showInTimeline:C??!0,name:T??"<CanvasImage>",documentationLink:O,controls:I,_remotionInternalEffects:V,_remotionInternalIsMedia:$,_remotionInternalPremountDisplay:U||null,_remotionInternalPostmountDisplay:Y||null,_remotionInternalIsPremounting:K,_remotionInternalIsPostmounting:z,children:(0,Cs.jsx)(Pr,{children:(0,Cs.jsx)(fy,{ref:G,src:n,crossOrigin:e,width:t,height:i,fit:r,effects:s,effectsOutputSize:o??null,controls:I,className:a,style:q??void 0,id:c,onError:u,pauseWhenLoading:d,maxRetries:f,delayRenderRetries:h,delayRenderTimeoutInMilliseconds:m,...k})})})})}),Kf=$t({Component:p1,componentName:"<CanvasImage>",componentIdentity:"dev.remotion.remotion.CanvasImage",schema:a1,supportsEffects:!0});Kf.displayName="CanvasImage";je(Kf);var m1=({onLoad:n,onError:e,delayRenderRetries:t,delayRenderTimeoutInMilliseconds:i,...r},s)=>{let{delayRender:o,continueRender:a}=ln(),l=(0,Hn.useRef)(null),c=(0,Hn.useRef)(null),{src:u,srcDoc:d}=r;(0,Hn.useLayoutEffect)(()=>{if(c.current?.src===u&&c.current?.srcDoc===d&&c.current!==null)return;let m=o(`Loading <IFrame> with source ${u}`,{retries:t??void 0,timeoutInMilliseconds:i??void 0});return c.current=null,l.current=m,()=>{a(m),l.current=null}},[a,o,t,i,u,d]);let f=(0,Hn.useCallback)(m=>{c.current={src:u,srcDoc:d},l.current!==null&&(a(l.current),l.current=null),n?.(m)},[n,a,u,d]),h=(0,Hn.useCallback)(m=>{c.current={src:u,srcDoc:d},l.current!==null&&(a(l.current),l.current=null),e?e(m):console.error("Error loading iframe:",m,"Handle the event using the onError() prop to make this message disappear.")},[e,a,u,d]);return(0,hy.jsx)("iframe",{referrerPolicy:"strict-origin-when-cross-origin",...r,ref:s,onError:h,onLoad:f})},JN=(0,Hn.forwardRef)(m1),py=n=>{if(!n)return null;let e=null;try{let t=n.ownerDocument.defaultView;if(!t)return null;let r=["CANVAS","IMG","VIDEO"].includes(n.tagName)?[n]:Array.from(n.querySelectorAll("canvas, img, video")).filter(_=>{let S=_.parentElement?.closest("canvas");if(S&&n.contains(S))return!1;for(let x=_;x&&x!==n;x=x.parentElement){let b=t.getComputedStyle(x);if(b.display==="none"||b.visibility==="hidden"||b.opacity==="0")return!1}return!0});if(r.length!==1)return null;let s=r[0],o,a;if(s.tagName==="IMG"){let _=s;if(!_.complete)return null;o=_.naturalWidth,a=_.naturalHeight}else if(s.tagName==="VIDEO"){let _=s;if(_.readyState<2)return null;o=_.videoWidth,a=_.videoHeight}else o=s.width,a=s.height;if(o<=0||a<=0)return null;let l=t.getComputedStyle(s),c=Number.parseFloat(l.width)-(l.boxSizing==="border-box"?Number.parseFloat(l.paddingLeft)+Number.parseFloat(l.paddingRight)+Number.parseFloat(l.borderLeftWidth)+Number.parseFloat(l.borderRightWidth):0),u=Number.parseFloat(l.height)-(l.boxSizing==="border-box"?Number.parseFloat(l.paddingTop)+Number.parseFloat(l.paddingBottom)+Number.parseFloat(l.borderTopWidth)+Number.parseFloat(l.borderBottomWidth):0),d=s.tagName==="CANVAS"?o:Number.isFinite(c)?c:o,f=s.tagName==="CANVAS"?a:Number.isFinite(u)?u:a;if(!Number.isFinite(d)||!Number.isFinite(f)||d<=0||f<=0)return null;e=n.ownerDocument.createElement("canvas"),e.width=Math.max(1,Math.round(d)),e.height=Math.max(1,Math.round(f));let h=e.getContext("2d");if(!h)return null;let m=e.width,p=e.height;if(s.tagName!=="CANVAS"&&l.objectFit!=="fill"){let _=Math.min(e.width/o,e.height/a),S=l.objectFit==="cover"?Math.max(e.width/o,e.height/a):l.objectFit==="contain"?_:l.objectFit==="scale-down"?Math.min(1,_):l.objectFit==="none"?1:null;S!==null&&(m=o*S,p=a*S)}let g=s.tagName==="CANVAS"?["0px","0px"]:l.objectPosition.split(" "),y=[e.width-m,e.height-p].map((_,S)=>{let x=g[S]??"50%";return x.endsWith("%")?_*Number.parseFloat(x)/100:x.endsWith("px")?Number.parseFloat(x):_/2});h.drawImage(s,y[0],y[1],m,p),h.getImageData(0,0,1,1);let v=ra.get(s);return v&&ra.set(e,v),e}catch{return e&&(e.width=0,e.height=0),null}};function g1(n){return 1e3*2**(n-1)}var my=(n,e,t)=>{n.current=t,typeof e=="function"?e(t):e&&(e.current=t)},v1=(n,e)=>{if(!n.current)return;let t=n.current.src;setTimeout(()=>{if(!n.current)return;let i=n.current?.src;i===t&&(n.current.removeAttribute("src"),n.current.setAttribute("src",i))},e)},_1=({errors:n,imageRef:e,onError:t,onImageError:i,maxRetries:r,cancelRender:s,retryIn:o},a)=>{if(!n.current)return;n.current[e.current?.src]=(n.current[e.current?.src]??0)+1;let l="Error loading image with src: "+ci(e.current?.src)+`. Failed ${r+1} times (maxRetries: ${r}). Check that the URL is reachable and returns a valid image. During server-side rendering, the browser may have logged the failed request and its HTTP status code above.`;if((t||i)&&(n.current[e.current?.src]??0)>r){t?.(a),i?.(new Error(l));return}if((n.current[e.current?.src]??0)<=r){let c=g1(n.current[e.current?.src]??0);console.warn(`Could not load image with source ${ci(e.current?.src)}, retrying again in ${c}ms`),o(c);return}try{s(`${l} Pass onError to handle the failure.`)}catch{}},y1=({imageRef:n,errors:e,actualSrc:t,delayRenderRetries:i,delayRenderTimeoutInMilliseconds:r,onImageFrame:s,delayRender:o,continueRender:a,setIsLoading:l})=>{if(window.process?.env?.NODE_ENV==="test"){n.current&&(n.current.src=t);return}let{current:c}=n;if(!c)return;l(!0);let u=o("Loading <Img> with src="+ci(t),{retries:i??void 0,timeoutInMilliseconds:r??void 0}),d=!1,f=()=>{if(d){a(u);return}(e.current[n.current?.src]??0)>0&&(delete e.current[n.current?.src],console.info(`Retry successful - ${ci(n.current?.src)} is now loaded`)),c&&s?.(c),l(!1),a(u)};if(!n.current){f();return}return c.src=t,c.decode().then(f).catch(()=>{c.complete&&c.naturalWidth>0&&c.naturalHeight>0?f():c.addEventListener("load",f)}),()=>{d=!0,c.removeEventListener("load",f),a(u)}},x1=({onError:n,onImageError:e,maxRetries:t=2,src:i,pauseWhenLoading:r,delayRenderRetries:s,delayRenderTimeoutInMilliseconds:o,onImageFrame:a,crossOrigin:l,decoding:c,elementRef:u,...d})=>{let f=(0,Ie.useRef)(null),h=(0,Ie.useRef)({}),{delayPlayback:m}=Dc(),p=(0,Ie.useContext)(xe),g=(0,Ie.useContext)(Mr),[y,v]=(0,Ie.useState)(!1),{isClientSideRendering:_,isRendering:S}=de(),x=Vf({crossOrigin:l??(g===null?void 0:"anonymous"),requestsVideoFrame:!1,isClientSideRendering:_});if(!!0)throw new Error("typecheck error");let w=(0,Ie.useMemo)(()=>my.bind(null,f,u),[u]),M=Or(i),T=(0,Ie.useMemo)(()=>v1.bind(null,f),[]),{delayRender:C,continueRender:R,cancelRender:L}=ln(),A=!!p?.premounting,E=!!p?.postmounting,I=(0,Ie.useMemo)(()=>_1.bind(null,{errors:h,imageRef:f,onError:n??null,onImageError:e??null,maxRetries:t,cancelRender:L,retryIn:T}),[L,t,n,e,T]);return typeof window<"u"&&((0,Ie.useLayoutEffect)(()=>{if(!(!r||!y||A||E))return m().unblock},[m,y,E,A,r]),(0,Ie.useLayoutEffect)(y1.bind(null,{imageRef:f,errors:h,actualSrc:M,delayRenderRetries:s??null,delayRenderTimeoutInMilliseconds:o??null,onImageFrame:a??null,delayRender:C,continueRender:R,setIsLoading:v}),[M,x,s,o,a,R,C])),(0,ai.jsx)("img",{...d,ref:w,crossOrigin:x,onError:I,decoding:S?"sync":c})},S1=({hidden:n,name:e,showInTimeline:t,src:i,from:r,trimBefore:s,loop:o,durationInFrames:a,freeze:l,premountFor:c,postmountFor:u,style:d,styleWhilePremounted:f,styleWhilePostmounted:h,cropLeft:m,cropRight:p,cropTop:g,cropBottom:y,controls:v,..._})=>{if(!i)throw new Error('No "src" prop was passed to <Img>.');let S=(0,Ie.useMemo)(()=>({type:"image",src:i,animated:null}),[i]),{effectivePostmountFor:x,effectivePremountFor:b,freezeFrame:w,isPremountingOrPostmounting:M,postmountingActive:T,premountingActive:C,premountingStyle:R}=Xn({from:r??0,durationInFrames:Tn({durationInFrames:a,playbackRate:void 0,loop:o}),premountFor:c??null,postmountFor:u??null,style:d??null,styleWhilePremounted:f??null,styleWhilePostmounted:h??null,hideWhilePremounted:"display-none"}),L=Hi({cropLeft:m,cropRight:p,cropTop:g,cropBottom:y,style:R,componentName:"<Img />"});return(0,ai.jsx)($n,{frame:w,active:M,_remotionInternalIsPremounting:C,children:(0,ai.jsx)(Nt,{layout:"none",from:r??0,trimBefore:s,loop:o,durationInFrames:a,freeze:l,documentationLink:"https://www.remotion.dev/docs/img",_remotionInternalIsMedia:S,_remotionInternalPremountDisplay:b||null,_remotionInternalPostmountDisplay:x||null,_remotionInternalIsPremounting:C,_remotionInternalIsPostmounting:T,name:e??"<Img>",controls:v,showInTimeline:t??!0,hidden:n,children:(0,ai.jsx)(Pr,{children:(0,ai.jsx)(x1,{src:i,style:L??void 0,..._})})})})},b1=Kf,w1={src:{type:"asset",assetType:"image",default:void 0,description:"Source",keyframable:!1},...$u,...Ln,...Vt,...Nn,...In,...Pn},gy=new Set(["alt","decoding","fetchPriority","loading","onError","onImageFrame","onLoad","sizes","srcSet","useMap"]),M1=n=>Object.keys(n).filter(e=>n[e]!==void 0&&gy.has(e)),E1=n=>n.map(e=>`"${e}"`).join(", "),T1=({props:n,ref:e,width:t,height:i})=>{if(typeof t=="string"||typeof i=="string")throw new Error('The "width" and "height" props must be numbers on <Img> when effects are passed, because <Img> renders a <CanvasImage>. Use numeric props or CSS dimensions in "style".');let r=M1(n);if(e!==null&&r.unshift("ref"),r.length!==0)throw new Error(`The ${E1(r)} prop${r.length===1?"":"s"} cannot be used on <Img> when effects are passed, because <Img> renders a <canvas> instead of a native <img>. Remove ${r.length===1?"this prop":"these props"}.`)},C1=n=>{let e=n?.objectFit;if(e==="fill"||e==="contain"||e==="cover")return e},A1=({effects:n=[],effectsOutputSize:e,elementRef:t,hidden:i,name:r,showInTimeline:s,src:o,from:a,trimBefore:l,durationInFrames:c,freeze:u,premountFor:d,postmountFor:f,styleWhilePremounted:h,styleWhilePostmounted:m,controls:p,width:g,height:y,className:v,style:_,cropLeft:S,cropRight:x,cropTop:b,cropBottom:w,id:M,pauseWhenLoading:T,maxRetries:C,delayRenderRetries:R,delayRenderTimeoutInMilliseconds:L,onImageError:A,...E})=>{let I=ds(T),O=(0,Ie.useRef)(null),P=(0,Ie.useMemo)(()=>my.bind(null,O,t),[t]),[k,W]=(0,Ie.useState)(null),$=E_(p?.runtimeValues??null),V=(0,Ie.useContext)(ks),G=(0,Ie.useCallback)(()=>{V.getSnapshot(p?.runtimeValues??null)!==null&&V.setPreview(null)},[p?.runtimeValues,V]);(0,Ie.useLayoutEffect)(()=>{if($===null||n.length>0){W(null);return}let H=O.current;if(H===null)return;let q=()=>{let X=py(H);if(X===null){G();return}try{let te=H.ownerDocument.defaultView.getComputedStyle(H);W({source:o,srcSet:E.srcSet??null,sizes:E.sizes??null,snapshotSrc:X.toDataURL(),width:X.width,height:X.height,cssWidth:te.width,cssHeight:te.height})}catch{G()}finally{X.width=0,X.height=0}};return H.complete&&H.naturalWidth>0?q():H.addEventListener("load",q),()=>H.removeEventListener("load",q)},[n.length,G,$,E.sizes,E.srcSet,o]);let j=k!==null&&k.source===o&&k.srcSet===(E.srcSet??null)&&k.sizes===(E.sizes??null),Y=n.length===0&&$!==null&&j?k:null;if(n.length===0&&Y===null)return(0,ai.jsx)(S1,{...E,elementRef:P,hidden:i,name:r,showInTimeline:s,src:o,from:a,trimBefore:l,durationInFrames:c,freeze:u,premountFor:d,postmountFor:f,styleWhilePremounted:h,styleWhilePostmounted:m,controls:p,width:g,height:y,className:v,style:_,cropLeft:S,cropRight:x,cropTop:b,cropBottom:w,id:M,pauseWhenLoading:I,maxRetries:C,delayRenderRetries:R,delayRenderTimeoutInMilliseconds:L,onImageError:A});if(!o)throw new Error('No "src" prop was passed to <Img>.');n.length>0&&T1({props:E,ref:t,width:g,height:y});let U=Y?.width??(typeof g=="number"?g:void 0),F=Y?.height??(typeof y=="number"?y:void 0),D=n.length===0?Object.fromEntries(Object.entries(E).filter(([H])=>!gy.has(H))):E,z=Y===null?C1(_)??"fill":"fill",K=Y===null?_:{width:Y.cssWidth,height:Y.cssHeight,..._};return(0,ai.jsx)(b1,{src:Y?.snapshotSrc??o,width:U,height:F,fit:z,effects:n,effectsOutputSize:e,className:v,style:K,cropLeft:S,cropRight:x,cropTop:b,cropBottom:w,id:M,onError:$===null?A:G,pauseWhenLoading:I,maxRetries:$===null?C:0,delayRenderRetries:R,delayRenderTimeoutInMilliseconds:L,from:a,trimBefore:l,durationInFrames:c,freeze:u,premountFor:d,postmountFor:f,styleWhilePremounted:h,styleWhilePostmounted:m,hidden:i,name:r??"<Img>",showInTimeline:s,_remotionInternalDocumentationLink:"https://www.remotion.dev/docs/img",_remotionInternalCropComponentName:"<Img />",controls:p,...D})},vy=(0,Ie.forwardRef)((n,e)=>Gi()===!1?null:(0,ai.jsx)(A1,{...n,elementRef:e}));vy.displayName="ImgInner";var _y=$t({Component:vy,componentName:"<Img>",componentIdentity:"dev.remotion.remotion.Img",schema:w1,supportsEffects:!0});je(_y);var R1=n=>{if(n==="remotion")return"dev.remotion.remotion";if(n.startsWith("@remotion/"))return`dev.remotion.${n.slice(10).replace(/-([a-z])/g,(t,i)=>i.toUpperCase())}`;throw new Error(`Unsupported Remotion package name: ${n}`)},yy=({packageName:n,componentName:e})=>`${R1(n)}.${e}`,zc={...Fn,...Vt,...Ln},I1={...zc,...Nn},xy={...I1,...In,...Pn},P1={...xy,...hs,...ps},N1={...zc,...Io,...hs,...ps},Sy={...zc,...Io},L1={...Sy,d:{type:"svg-path",default:void 0,description:"Path",keyframable:!0}},F1={...zc,...ml},D1={...xy,...Io},O1=(n,e)=>{typeof n=="function"?n(e):n&&(n.current=e)},Zf=n=>{let e=n;if(!e.wrapInSequence){let d=$t(e);return je(d),d}let{Component:t,componentName:i,schema:r,wrapInSequence:s,documentationLink:o,layout:a="none",...l}=e,c=(0,Yn.forwardRef)((d,f)=>{let{canvasContent:h,compositions:m}=(0,Yn.useContext)(Tr),p=tf(u),g=m.some(te=>h?.type==="composition"&&te.id===h.compositionId&&te.componentFromProps===p),{width:y,height:v,..._}=d,{durationInFrames:S,from:x,trimBefore:b,playbackRate:w,loop:M,freeze:T,hidden:C,name:R,showInTimeline:L,controls:A,premountFor:E,postmountFor:I,styleWhilePremounted:O,styleWhilePostmounted:P,...k}=a==="absolute-fill"?_:d,{cropLeft:W,cropRight:$,cropTop:V,cropBottom:G,style:j,...Y}=k,{effectivePremountFor:U,effectivePostmountFor:F,freezeFrame:D,isPremountingOrPostmounting:z,premountingActive:K,postmountingActive:H,premountingStyle:q}=Xn({from:x??0,durationInFrames:Tn({durationInFrames:S,playbackRate:w,loop:M}),premountFor:E??null,postmountFor:I??null,style:j??null,styleWhilePremounted:O??null,styleWhilePostmounted:P??null,hideWhilePremounted:"opacity"}),X=Hi({cropLeft:W,cropRight:$,cropTop:V,cropBottom:G,style:q,componentName:i});return(0,sa.jsx)($n,{frame:D,active:z,children:(0,sa.jsx)(Ec,{_remotionInternalSingleChildComponent:g?null:p,layout:a,...a==="absolute-fill"?{width:y,height:v,style:{overflow:"hidden",...X},ref:f}:{},durationInFrames:S,from:x,trimBefore:b,playbackRate:w,loop:M,freeze:T,hidden:C,name:R??i,documentationLink:o??"https://www.remotion.dev/docs/interactive-create",showInTimeline:g?!1:L,controls:A,_remotionInternalPremountDisplay:U||null,_remotionInternalPostmountDisplay:F||null,_remotionInternalIsPremounting:K,_remotionInternalIsPostmounting:H,children:Yn.default.createElement(t,{...Y,...a==="none"?{style:X??void 0,ref:f}:{}})})})}),u=$t({...l,Component:c,componentName:i,schema:{...r,...Vt,...Fn,...Ln},supportsEffects:!1});return je(u),u},U1=n=>{let e=n;return Zf({...e,wrapInSequence:!0,schema:e.schema??{},componentName:e.componentName??(e.Component.displayName||e.Component.name?.replace(/(.+)Inner$/,"$1")||"Component")})},Ns=(n,e,t)=>{let i=(0,Yn.forwardRef)((s,o)=>{let{durationInFrames:a,from:l,premountFor:c,postmountFor:u,styleWhilePremounted:d,styleWhilePostmounted:f,trimBefore:h,playbackRate:m,loop:p,freeze:g,hidden:y,name:v,showInTimeline:_,controls:S,cropLeft:x,cropRight:b,cropTop:w,cropBottom:M,style:T,...C}=s,{effectivePremountFor:R,effectivePostmountFor:L,freezeFrame:A,isPremountingOrPostmounting:E,premountingActive:I,postmountingActive:O,premountingStyle:P}=Xn({from:l??0,durationInFrames:Tn({durationInFrames:a,playbackRate:m,loop:p}),premountFor:c??null,postmountFor:u??null,style:T??null,styleWhilePremounted:d??null,styleWhilePostmounted:f??null,hideWhilePremounted:"opacity"}),k=Hi({cropLeft:x,cropRight:b,cropTop:w,cropBottom:M,style:P,componentName:e}),W=(0,Yn.useCallback)($=>{O1(o,$)},[o]);return(0,sa.jsx)($n,{frame:A,active:E,_remotionInternalIsPremounting:I,children:(0,sa.jsx)(Nt,{layout:"none",from:l??0,trimBefore:h,playbackRate:m,loop:p,durationInFrames:a,freeze:g,hidden:y,name:v??e,showInTimeline:_??!0,controls:S,documentationLink:"https://www.remotion.dev/docs/interactive",_remotionInternalPremountDisplay:R||null,_remotionInternalPostmountDisplay:L||null,_remotionInternalIsPremounting:I,_remotionInternalIsPostmounting:O,children:Yn.default.createElement(n,{...C,style:k??void 0,ref:W})})})});i.displayName=e;let r=Zf({Component:i,componentName:e,componentIdentity:yy({packageName:"remotion",componentName:e.slice(1,-1)}),schema:t,supportsEffects:!1});return r.displayName=e,r},Me=(n,e)=>Ns(n,e,P1),Rl=(n,e)=>Ns(n,e,Sy),k1=(n,e)=>Ns(n,e,F1),si={baseSchema:Fn,captionsSchema:Om,childrenSchema:ps,transformSchema:Vt,textSchema:hs,backgroundSchema:Nn,borderSchema:In,borderRadiusSchema:Pn,cropSchema:Ln,svgPaintSchema:Io,svgStrokeSchema:ml,premountSchema:gl,sequenceSchema:Ei,withSchema:Zf,create:U1,_internalMakeRemotionComponentIdentity:yy,A:Me("a","<Interactive.A>"),Article:Me("article","<Interactive.Article>"),Aside:Me("aside","<Interactive.Aside>"),Button:Me("button","<Interactive.Button>"),Circle:Rl("circle","<Interactive.Circle>"),Code:Me("code","<Interactive.Code>"),Div:Me("div","<Interactive.Div>"),Ellipse:Rl("ellipse","<Interactive.Ellipse>"),Em:Me("em","<Interactive.Em>"),Footer:Me("footer","<Interactive.Footer>"),G:Rl("g","<Interactive.G>"),H1:Me("h1","<Interactive.H1>"),H2:Me("h2","<Interactive.H2>"),H3:Me("h3","<Interactive.H3>"),H4:Me("h4","<Interactive.H4>"),H5:Me("h5","<Interactive.H5>"),H6:Me("h6","<Interactive.H6>"),Header:Me("header","<Interactive.Header>"),Label:Me("label","<Interactive.Label>"),Li:Me("li","<Interactive.Li>"),Line:k1("line","<Interactive.Line>"),Main:Me("main","<Interactive.Main>"),Nav:Me("nav","<Interactive.Nav>"),Ol:Me("ol","<Interactive.Ol>"),P:Me("p","<Interactive.P>"),Path:Ns("path","<Interactive.Path>",L1),Pre:Me("pre","<Interactive.Pre>"),Rect:Rl("rect","<Interactive.Rect>"),Section:Me("section","<Interactive.Section>"),Small:Me("small","<Interactive.Small>"),Span:Me("span","<Interactive.Span>"),Strong:Me("strong","<Interactive.Strong>"),Svg:Ns("svg","<Interactive.Svg>",D1),Text:Ns("text","<Interactive.Text>",N1),Ul:Me("ul","<Interactive.Ul>")},B1=.1,V1=n=>{let{baseLatency:e,outputLatency:t}=n,i=t===0?.3:t;return B1+e+i},My=wy.default.createRef(),ov=typeof window>"u"?Re.useEffect:Re.useLayoutEffect,z1=Er(Sv.Provider),Ty=(0,Re.forwardRef)(({children:n,onSnapshot:e},t)=>{let{isStudio:i}=de(),[r]=(0,Re.useState)(()=>String(Math.random())),[s,o]=(0,Re.useState)(()=>i&&Jd()),a=(0,Re.useRef)(!1),l=(0,Re.useRef)(!1),c=(0,Re.useRef)(!1),u=(0,Re.useRef)(e),d=(0,Re.useRef)(null),f=(0,Re.useRef)(null),h=(0,Re.useCallback)(()=>{let v=f.current;if(f.current=null,v===null||c.current)return;let _=typeof v=="function"?v():v,S=d.current;S!==null&&(S.compositions===_.compositions||S.compositions.length===_.compositions.length&&S.compositions.every((x,b)=>x===_.compositions[b]))&&(S.folders===_.folders||S.folders.length===_.folders.length&&S.folders.every((x,b)=>x===_.folders[b]))&&(S.orderIds===_.orderIds||S.orderIds.length===_.orderIds.length&&S.orderIds.every((x,b)=>x===_.orderIds[b]))||(d.current=_,u.current(_))},[]);(0,Re.useImperativeHandle)(t,()=>h,[h]);let m=(0,Re.useCallback)(v=>{let _=f.current!==null;f.current=v,!_&&queueMicrotask(h)},[h]),p=(0,Re.useCallback)(v=>{l.current||(a.current=!0,m(v))},[m]),g=(0,Re.useMemo)(()=>{let v=new Map,_=()=>{let S=[],x=[],b=[];for(let w of v.values())w.type==="composition"?(S.push(w.value),b.push(Ig({type:"composition",id:w.value.id}))):(x.push(w.value),b.push(Ig({type:"folder",id:Xl(w.value)})));return{compositions:S,folders:x,orderIds:b}};return{entries:v,notifyCommit:()=>m(_)}},[m]);ov(()=>{if(u.current!==e){let v=d.current;d.current=null,s&&v!==null&&m(v)}u.current=e,s||g.notifyCommit()},[g,e,m,s]),ov(()=>{c.current=!1;let v=!1,_=()=>{l.current||(l.current=!0,f.current=null,queueMicrotask(()=>{c.current||o(!1)}))};return i&&(window.addEventListener(xr,_),s&&queueMicrotask(()=>{!v&&!a.current&&_()})),()=>{v=!0,c.current=!0,i&&window.removeEventListener(xr,_)}},[i,s]);let y=(0,Re.useMemo)(()=>i?{type:"composition-manager",id:r,onCommit:s?p:null}:null,[i,r,p,s]);return(0,Ey.jsx)(z1,{value:s?null:g,_remotionCommitMetadata:y,children:n})}),H1=({children:n,onlyRenderComposition:e,currentCompositionMetadata:t,initialCompositions:i,initialCanvasContent:r})=>{let s=(0,at.useRef)(new Set),o=(0,at.useRef)(null),a=(0,at.useRef)(new Map),[l,c]=(0,at.useState)(null),[u]=(0,at.useState)(()=>_c({compositions:i.map((x,b)=>({...x,order:b})),folders:[]})),{compositions:d,folders:f}=cn(u.subscribe,u.getSnapshot,u.getSnapshot),[h,m]=(0,at.useState)(r),[p,g]=(0,at.useState)(null),y=(0,at.useCallback)(x=>{let b=s.current,w=a.current,M=new Set(u.getSnapshot().compositions.map(L=>L.id)),T=new Map;for(let L of x.compositions){let A=`composition:${L.id}`;if(T.has(A)||!b.has(A)&&M.has(L.id)){c(new Error(`Multiple composition with id ${L.id} are registered.`));return}T.set(A,L)}for(let L of x.folders)T.set(`folder:${Xl(L)}`,L);let C=new Set(T.keys()),R=new Map(x.orderIds.map((L,A)=>[L,A]));s.current=C,a.current=T,u.setSnapshot(L=>{let A=Id({current:L.compositions,entries:x.compositions,previousDescriptors:w,previousKeys:b,nextKeys:C,getKey:I=>`composition:${I.id}`,order:R,orderProperty:"order"}),E=Id({current:L.folders,entries:x.folders,previousDescriptors:w,previousKeys:b,nextKeys:C,getKey:I=>`folder:${Xl(I)}`,order:R,orderProperty:"order"});return A===L.compositions&&E===L.folders?L:{compositions:A,folders:E}})},[u]);(0,at.useImperativeHandle)(My,()=>({getCompositions:()=>(o.current?.(),u.getSnapshot().compositions)}),[u]);let v=(0,at.useMemo)(()=>({setCanvasContent:m,setCurrentAssetMetadata:g,onlyRenderComposition:e}),[e]),_=(0,at.useMemo)(()=>({compositions:d,folders:f,currentCompositionMetadata:t,currentAssetMetadata:p,canvasContent:h}),[d,f,t,p,h]),S=(0,at.useRef)(_);if(S.current=_,l!==null)throw l;return(0,Wo.jsx)(Ty,{ref:o,onSnapshot:y,children:(0,Wo.jsx)(Tr.Provider,{value:_,children:(0,Wo.jsx)(uc.Provider,{value:S,children:(0,Wo.jsx)(rf.Provider,{value:v,children:n})})})})},G1=n_(),av=e_,W1=(n,e,t)=>new Proxy(n,{apply(i,r,s){let o=s[0];if(G1.includes(o)){let[a,l,...c]=s,u=e===null?null:s[e],d=l?.[av],f=!d&&o===_M()&&l?.controls?Us(l.controls):null,h=d||f;if(!h)if(u&&typeof u.fileName=="string"&&typeof u.lineNumber=="number"&&typeof u.columnNumber=="number")h=t_({fileName:t(u.fileName),lineNumber:u.lineNumber,columnNumber:u.columnNumber-1},typeof u.__remotionCompiledSourceHash=="string"?u.__remotionCompiledSourceHash:null);else{let{stackTraceLimit:p}=Error,g=typeof p=="number"&&p>2&&Object.getOwnPropertyDescriptor(Error,"stackTraceLimit")?.writable,y;try{g&&(Error.stackTraceLimit=2),y=new Error}finally{g&&(Error.stackTraceLimit=p)}let v=y.stack;if(v){let _=v.indexOf(`
`,v.startsWith(`Error
`)?6:0),S=_===-1?-1:v.indexOf(`
`,_+1);h=S===-1?v:v.slice(0,S)}else h=v}let m=d?{...l}:{...l??{},[av]:h};return Reflect.apply(i,r,[a,m,...c])}return Reflect.apply(i,r,s)}}),Il={},q1=n=>{if(typeof document>"u")return()=>{};if(Il[n])return()=>{};let e=document.head||document.getElementsByTagName("head")[0],t=document.createElement("style");return t.appendChild(document.createTextNode(n)),e.prepend(t),Il[n]=t,()=>{let i=Il[n];i&&(i.parentNode&&i.parentNode.removeChild(i),delete Il[n])}},oa="__remotion_objectfitcontain",$1=(n,e)=>n?`
    ${n} * {
      box-sizing: border-box;
    }
    ${n} *:-webkit-full-screen {
      width: 100%;
      height: 100%;
    }
    ${n} .${oa} {
      object-fit: contain;
    }
  `:`
    * {
      box-sizing: border-box;
    }
    body {
      margin: 0;
	    background-color: ${e};
    }
    .${oa} {
      object-fit: contain;
    }
    `,X1=(n,e,t)=>{let i=r=>{Ae.warn({logLevel:e,tag:t},"Failed to dispose media input:",r)};try{Promise.resolve(n.dispose()).catch(i)}catch(r){i(r)}},Y1=(n,e)=>{let t=n.slice(1).map((r,s)=>Math.hypot(r[0]-n[s][0],r[1]-n[s][1])),i=n.map(()=>[0,0]);if(e==="smooth"&&n.length>2){for(let r=0;r<2;r++){let s=t.map((l,c)=>(n[c+1][r]-n[c][r])/l),o=new Array(n.length).fill(0),a=new Array(n.length).fill(0);for(let l=1;l<n.length-1;l++){let c=2*(t[l-1]+t[l])-t[l-1]*a[l-1];a[l]=t[l]/c,o[l]=(6*(s[l]-s[l-1])-t[l-1]*o[l-1])/c}for(let l=n.length-2;l>0;l--)o[l]-=a[l]*o[l+1];for(let l=0;l<n.length;l++)i[l][r]=l===0?s[0]-t[0]*o[1]/6:s[l-1]+t[l-1]*(o[l-1]+2*o[l])/6}for(let r=0;r<n.length;r++){let s=3*Math.min(r===0?1/0:(n[r][0]-n[r-1][0])/t[r-1],r===n.length-1?1/0:(n[r+1][0]-n[r][0])/t[r]);i[r][0]>s&&(i[r][1]*=s/i[r][0]),i[r][0]=Math.max(0,Math.min(s,i[r][0]))}}return r=>{if(r<=n[0][0])return n[0][1];if(r>=n[n.length-1][0])return n[n.length-1][1];let s=n.findIndex(v=>v[0]>r)-1,o=n[s],a=n[s+1];if(r===o[0])return o[1];if(e==="linear"||n.length===2)return o[1]+(a[1]-o[1])*((r-o[0])/(a[0]-o[0]));let l=t[s]/3,c=o[0]+l*i[s][0],u=a[0]-l*i[s+1][0],d=0,f=1;for(let v=0;v<32;v++){let _=(d+f)/2,S=1-_;S**3*o[0]+3*S**2*_*c+3*S*_**2*u+_**3*a[0]<r?d=_:f=_}let h=(d+f)/2,m=1-h,p=o[1]+l*i[s][1],g=a[1]-l*i[s+1][1],y=m**3*o[1]+3*m**2*h*p+3*m*h**2*g+h**3*a[1];return Math.max(0,Math.min(1,y))}},Cy="__remotion-studio-container",j1=()=>document.getElementById(Cy),Jf="#0b84f3",K1={from:{...gs.from,default:void 0},durationInFrames:{...gs.durationInFrames,default:1},...ps,color:{type:"color",default:Jf,description:"Color",keyframable:!1}},Z1=[],J1=({from:n,durationInFrames:e=1,name:t,children:i,color:r,controls:s})=>{if(typeof n!="number"||!Number.isFinite(n))throw new TypeError(`The "from" prop of <Marker /> must be a finite number, but got ${JSON.stringify(n)}.`);if(ni(e,{component:"of <Marker />",allowFloats:!1}),t!==void 0&&typeof t!="string")throw new TypeError(`The "name" prop of <Marker /> must be a string, but got ${JSON.stringify(t)}.`);if(i!==void 0&&typeof i!="string")throw new TypeError("The children of <Marker> must be a string.");if(r!==void 0&&typeof r!="string")throw new TypeError(`The "color" prop of <Marker /> must be a string, but got ${JSON.stringify(r)}.`);let[o]=(0,Bi.useState)(()=>String(Math.random())),a=de(),l=(0,Bi.useContext)(xe),c=(0,Bi.useContext)(Fr),u=l?.id??null,d=(0,Bi.useMemo)(()=>{let m=s?Us(s):null,p={type:"sequence",marker:{color:r??Jf,durationInFrames:e,children:i||null},id:o,from:n,duration:e,sequencePlaybackRate:1,trimBefore:null,displayName:t??"",documentationLink:"https://www.remotion.dev/docs/marker",parent:u,showInTimeline:!1,timelineOrder:null,loopDisplay:void 0,getStack:()=>m,premountDisplay:null,postmountDisplay:null,controls:s?{schema:s.schema,runtimeValues:s.runtimeValues,overrideId:s.overrideId,supportsEffects:s.supportsEffects,componentIdentity:s.componentIdentity,componentName:s.componentName,videoConfigValues:s.videoConfigValues}:null,refForOutline:null,effects:Z1,effectRuntimeValues:null,isInsideSeries:!1,frozenFrame:null};return()=>p},[i,r,s,e,n,o,t,u]),f=Rf({getSequence:a.isStudio||c?d:null,id:o}),h=(0,Bi.useMemo)(()=>a.isStudio||f!==null?{type:"sequence",id:o,value:f,outlineChildrenRef:null}:null,[a.isStudio,o,f]);return h===null?null:(0,Ay.jsx)(aa,{value:null,_remotionCommitMetadata:h,children:null})},Q1=$t({Component:J1,componentName:"<Marker>",componentIdentity:"dev.remotion.remotion.Marker",schema:K1,supportsEffects:!1});je(Q1);var eC=Ry.default.createContext(null),_d=n=>{n.disposed||(n.disposed=!0,n.values.clear(),n.dispose())},Iy=()=>{let n=new Map,e=!1;return{acquire:({key:t,create:i})=>{if(e)throw new Error("Media resource manager has already been disposed");let r=n.get(t);if(!r){let o=i();r={resource:o.resource,dispose:o.dispose,refCount:0,disposeGeneration:0,disposed:!1,values:new Map},n.set(t,r)}r.refCount++,r.disposeGeneration++;let s=!1;return{resource:r.resource,getOrCreateValue:(o,a)=>{if(r.values.has(o))return r.values.get(o);let l=a();return r.values.set(o,l),l},release:()=>{if(s||(s=!0,r.refCount--,r.refCount!==0))return;let o=++r.disposeGeneration;queueMicrotask(()=>{r.refCount!==0||r.disposeGeneration!==o||(n.get(t)===r&&n.delete(t),_d(r))})}}},invalidate:t=>{let i=n.get(t);i&&(n.delete(t),i.disposeGeneration++,i.refCount===0&&_d(i))},dispose:()=>{if(e)return;e=!0;let t=Array.from(n.values());n.clear();let i=null;for(let r of t)try{_d(r)}catch(s){i??=s}if(i!==null)throw i}}},tC=({src:n,credentials:e,requestInitFingerprint:t,revision:i})=>JSON.stringify(["mediabunny-input",n,e,t,i]),nC="mediabunny-duration",iC=Iy(),rC=(0,Py.createContext)(!1),Kd=null,yd=[];var sC=()=>Kd,oC=n=>Kd?(n(Kd),()=>{}):(yd.push(n),()=>{yd=yd.filter(e=>e!==n)}),aC=({children:n,numberOfAudioTags:e,logLevel:t,audioLatencyHint:i,previewSampleRate:r,videoEnabled:s,audioEnabled:o,frameState:a,audioContextMode:l})=>{let c=(0,Ny.useMemo)(()=>({logLevel:t,mountTime:Date.now()}),[t]);return(0,nn.jsx)(Rr.Provider,{value:c,children:(0,nn.jsx)(wM,{frameState:a,children:(0,nn.jsx)(VE,{videoEnabled:s,audioEnabled:o,children:(0,nn.jsx)(kv,{children:(0,nn.jsx)(N0,{children:(0,nn.jsx)(O_,{children:(0,nn.jsx)(O0,{children:(0,nn.jsx)(X0,{children:(0,nn.jsx)(k0,{audioLatencyHint:i,audioEnabled:o,previewSampleRate:r,audioContextMode:l,children:(0,nn.jsx)(B0,{numberOfAudioTags:e,children:(0,nn.jsx)(Vv,{children:n})})})})})})})})})})})},lC=()=>{let n=new Map,e=!1;return{getOrCreateResource:({key:t,create:i})=>{if(e)throw new Error("Render resource manager has already been disposed");let r=n.get(t);if(r)return r.resource;let s=i();return n.set(t,s),s.resource},onFrameCommit:()=>{for(let t of n.values())t.onFrameCommit?.()},dispose:()=>{if(e)return;e=!0;let t=Array.from(n.values());n.clear();let i=null;for(let r of t)try{r.dispose()}catch(s){i??=s}if(i!==null)throw i}}},cC=Ly.default.createContext(null),uC=({calculated:n,compositionId:e,compositionFps:t,compositionHeight:i,compositionWidth:r,compositionDurationInFrames:s})=>{let o=`calculated by calculateMetadata() for the composition "${e}"`,a=`of the "<Composition />" component with the id "${e}"`,l=n?.width??r??void 0;pr(l,"width",n?.width?o:a);let c=n?.height??i??void 0;pr(c,"height",n?.height?o:a);let u=n?.fps??t??null;Ro(u,n?.fps?o:a,!1);let d=n?.durationInFrames??s??null;ni(d,{allowFloats:!1,component:`of the "<Composition />" component with the id "${e}"`});let f=n?.defaultCodec;og(f,o,"defaultCodec");let h=n?.defaultOutName,m=n?.defaultVideoImageFormat,p=n?.defaultPixelFormat,g=n?.defaultProResProfile,y=n?.defaultSampleRate;return{width:l,height:c,fps:u,durationInFrames:d,defaultCodec:f,defaultOutName:h,defaultVideoImageFormat:m,defaultPixelFormat:p,defaultProResProfile:g,defaultSampleRate:y}},lv=({calculated:n,compositionDurationInFrames:e,compositionFps:t,compositionHeight:i,compositionId:r,compositionWidth:s,defaultProps:o,originalProps:a})=>{let l=uC({calculated:n,compositionDurationInFrames:e,compositionFps:t,compositionHeight:i,compositionWidth:s,compositionId:r});return{metadataSource:{durationInFrames:n?.durationInFrames===void 0?"composition":"calculate-metadata",fps:n?.fps===void 0?"composition":"calculate-metadata",height:n?.height===void 0?"composition":"calculate-metadata",width:n?.width===void 0?"composition":"calculate-metadata"},videoConfig:{...l,id:r,defaultProps:hl(o??{}),props:hl(n?.props??a),defaultCodec:l.defaultCodec??null,defaultOutName:l.defaultOutName??null,defaultVideoImageFormat:l.defaultVideoImageFormat??null,defaultPixelFormat:l.defaultPixelFormat??null,defaultProResProfile:l.defaultProResProfile??null,defaultSampleRate:l.defaultSampleRate??null}}},Fy=({calculateMetadata:n,signal:e,defaultProps:t,inputProps:i,compositionId:r,compositionDurationInFrames:s,compositionFps:o,compositionHeight:a,compositionWidth:l,schema:c})=>{if(c&&tn().isRendering){let d=c.safeParse(i);if(!d.success){let f=d.error.issues.map(m=>`  - ${m.path.length===0?"(root)":m.path.map(String).join(".")}: ${m.message}`).join(`
`),h=`The props of the composition "${r}" do not match its schema:
${f}`;if(pl)throw new Error(h);Ae.warn({logLevel:window.remotion_logLevel??"info",tag:null},`${h}
Rendering continues with these props. In Remotion 5.0, this will be an error.`)}}let u=n?n({defaultProps:t,props:i,abortSignal:e,compositionId:r,isRendering:tn().isRendering}):null;return u!==null&&typeof u=="object"&&"then"in u?u.then(d=>lv({calculated:d,compositionDurationInFrames:s,compositionFps:o,compositionHeight:a,compositionWidth:l,compositionId:r,defaultProps:t,originalProps:i})):lv({calculated:u,compositionDurationInFrames:s,compositionFps:o,compositionHeight:a,compositionWidth:l,compositionId:r,defaultProps:t,originalProps:i})},Dy=n=>{let e=Fy(n);return typeof e=="object"&&"then"in e?e.then(({videoConfig:t})=>t):e.videoConfig},dC=n=>{try{return{type:"success",result:Fy(n)}}catch(e){return{type:"error",error:e}}},fC=n=>{try{return{type:"success",result:Dy(n)}}catch(e){return{type:"error",error:e}}},hC=Oy.default.createContext(()=>{}),pC=()=>{if(tn().isRendering){let n=window.remotion_envVariables;return n?{...JSON.parse(n),NODE_ENV:"production"}:{}}return{NODE_ENV:"production"}},mC=()=>{let n=pC();window.process||(window.process={}),window.process.env||(window.process.env={}),Object.keys(n).forEach(e=>{window.process.env[e]=n[e]})},{freeze:QN,layout:eL,...gC}=Ei,vC={...gC,...gs},Qf=({name:n="Track",children:e,layout:t="none",...i})=>{let[r]=(0,Hc.useState)(()=>String(Math.random())),s=(0,Hc.useMemo)(()=>({id:r,name:n}),[r,n]);return(0,oc.jsx)(wr.Provider,{value:s,children:(0,oc.jsx)(Ec,{documentationLink:"https://www.remotion.dev/docs/track",...i,name:n,layout:t,_remotionInternalTimelineTrack:{role:"track",seriesOffset:null},children:e})})},_C=$t({Component:n=>(0,oc.jsx)(Qf,{...n,layout:"none"}),componentName:"<Track>",componentIdentity:"dev.remotion.remotion.Track",schema:vC,supportsEffects:!1});je(_C);var yC=eh.default.createContext(null);var th=({ref:n,onVideoFrame:e})=>{(0,Uy.useEffect)(()=>{let{current:t}=n;if(!t||!e)return;let i=0,r=(s,o)=>{n.current&&(e(n.current,s,o),i=n.current.requestVideoFrameCallback(r))};if(e(t),!!t.requestVideoFrameCallback)return i=t.requestVideoFrameCallback(r),()=>{i&&t.cancelVideoFrameCallback(i)}},[e,n])},xC=({onError:n,volume:e,playbackRate:t,src:i,muted:r,allowAmplificationDuringRender:s,transparent:o,toneMapped:a,toneFrequency:l,name:c,loopVolumeCurveBehavior:u,delayRenderRetries:d,delayRenderTimeoutInMilliseconds:f,onVideoFrame:h,crossOrigin:m,audioStreamIndex:p,preservePitch:g,...y})=>{let v=Lr(),_=qn(),S=Gs(u),x=Ar(),b=(0,tt.useContext)(xe),w=b?.playbackRate??1,M=(0,tt.useContext)(qi),{registerRenderAsset:T,unregisterRenderAsset:C}=(0,tt.useContext)(Wi);if(!i)throw new TypeError("No `src` was passed to <OffthreadVideo>.");let R=(0,tt.useMemo)(()=>`offthreadvideo-${xl(i)}-${b?.cumulatedFrom}-${b?.relativeFrom}-${b?.durationInFrames}`,[i,b?.cumulatedFrom,b?.relativeFrom,b?.durationInFrames]),L=$s({volume:e,frame:S,mediaVolume:1});Xs(L);let A=Tc(),E=Gi(),{shouldUseAudio:I}=Ys({muted:r,volume:L,audioEnabled:A});if(!x)throw new Error("No video config found");(0,tt.useEffect)(()=>{if(!i)throw new Error("No src passed");if(I)return T({type:"video",src:xn(i),id:R,frame:v,volume:L,mediaFrame:M+(_-M)/w,playbackRate:t*w,toneFrequency:l,audioStartFrame:M,audioStreamIndex:p,preservePitch:g??!0}),()=>C(R)},[I,i,T,R,C,L,_,v,t,l,M,w,p,g]);let O=(0,tt.useMemo)(()=>td({frame:_,playbackRate:t||1,startFrom:M})/x.fps,[_,M,t,x.fps]),P=(0,tt.useMemo)(()=>ag({src:i,currentTime:O,transparent:o,toneMapped:a}),[a,O,i,o]),[k,W]=(0,tt.useState)(null),{delayRender:$,continueRender:V,cancelRender:G}=ln();(0,tt.useLayoutEffect)(()=>{if(W(null),!E)return;let F=[],D=new AbortController,z=$(`Fetching ${P} from server`,{retries:d??void 0,timeoutInMilliseconds:f??void 0});return(async()=>{try{let H=await fetch(P,{signal:D.signal,cache:"no-store"});if(H.status!==200){if(H.status===500){let te=await H.json();if(te.error){let ce=te.error.replace(/^Error: /,"");throw new Error(ce)}}throw new Error(`Server returned status ${H.status} while fetching ${P}`)}let q=new Blob([await H.arrayBuffer()],{type:H.headers.get("Content-Type")??""}),X=URL.createObjectURL(q);F.push(()=>URL.revokeObjectURL(X)),W({src:X,handle:z})}catch(H){if(H.message.includes("aborted")){V(z);return}if(D.signal.aborted){V(z);return}H.message.includes("Failed to fetch")&&(H=new Error(`Failed to fetch ${P}. This could be caused by Chrome rejecting the request because the disk space is low. Consider increasing the disk size of your environment.`,{cause:H})),n?n(H):G(H)}})(),F.push(()=>{D.signal.aborted||D.abort()}),()=>{F.forEach(H=>H())}},[P,E,d,f,n,V,G,$]);let j=(0,tt.useCallback)(()=>{n?n?.(new Error("Failed to load image with src "+k)):G("Failed to load image with src "+k)},[k,n,G]),Y=(0,tt.useMemo)(()=>[oa,y.className].filter(hr).join(" "),[y.className]),U=(0,tt.useCallback)(F=>{h&&h(F)},[h]);return!k||!E?null:(V(k.handle),(0,By.jsx)(_y,{src:k.src,delayRenderRetries:d,delayRenderTimeoutInMilliseconds:f,onImageFrame:U,...y,onError:j,className:Y}))},Li=class extends Error{src;constructor({message:e,src:t}){super(e),this.name="MediaPlaybackError",this.src=t}},SC=(n,e)=>{let t=(0,be.useContext)(Ur);if(!t)throw new Error("SharedAudioContext not found");let i=(0,be.useRef)(null),r=(0,be.useMemo)(()=>t.audioContext?zf({audioContext:t.audioContext,ref:i}):null,[t.audioContext]),s=(0,be.useCallback)(()=>r,[r]);(be.default.useInsertionEffect??be.default.useLayoutEffect)(()=>W0.bind(null,r?.cleanup??null),[r]);let{timelineId:a,userPreferredVolume:l,isMutedForPlayback:c,volume:u,muted:d,playbackRate:f,preservePitch:h,onlyWarnForMediaSeekingError:m,src:p,onDuration:g,acceptableTimeShift:y,acceptableTimeShiftInSeconds:v,toneFrequency:_,name:S,_remotionInternalNativeLoopPassed:x,_remotionInternalStack:b,style:w,pauseWhenBuffering:M,showInTimeline:T,loopVolumeCurveBehavior:C,onError:R,onAutoPlayError:L,onVideoFrame:A,crossOrigin:E,delayRenderRetries:I,delayRenderTimeoutInMilliseconds:O,allowAmplificationDuringRender:P,useWebAudioApi:k,audioStreamIndex:W,...$}=n;if(!!0)throw new Error("typecheck error");let{fps:G,durationInFrames:j}=Pt(),Y=(0,be.useContext)(xe),U=(0,be.useContext)(Mr),F=En(),D=ua();if(typeof y<"u")throw new Error("acceptableTimeShift has been removed. Use acceptableTimeShiftInSeconds instead.");Xs(l),K0({mediaRef:i,src:p,mediaType:"video",playbackRate:n.playbackRate??1,preservePitch:h,onlyWarnForMediaSeekingError:m,acceptableTimeshift:v??null,isPremounting:!!Y?.premounting,isPostmounting:!!Y?.postmounting,pauseWhenBuffering:M,onAutoPlayError:L??null}),Z0({id:a,isPostmounting:!!Y?.postmounting,isPremounting:!!Y?.premounting,mediaRef:i,mediaType:"video",onAutoPlayError:L??null}),z0({logLevel:F,mediaRef:i,volume:l,getSource:s,shouldUseWebAudioApi:k??!1});let z=Y?Y.relativeFrom:0,K=Y?.localFrameEnd??j,H=Or(p),q=CT({actualSrc:H,actualFrom:z,duration:K,fps:G});(0,be.useImperativeHandle)(e,()=>i.current,[]),(0,be.useState)(()=>ht({logLevel:F,message:`Mounting video with source = ${q}, v=${Bo}, user agent=${typeof navigator>"u"?"server":navigator.userAgent}`,tag:"video",mountTime:D})),(0,be.useEffect)(()=>{let{current:ge}=i;if(!ge)return;let vn=()=>{if(ge.error){if(console.error("Error occurred in video",ge?.error),R){let Jt=new Li({message:`Code ${ge.error.code}: ${ge.error.message}`,src:p});R(Jt);return}throw new Li({message:`The browser threw an error while playing the video ${p}: Code ${ge.error.code} - ${ge?.error?.message}. See https://remotion.dev/docs/media-playback-error for help. Pass an onError() prop to handle the error.`,src:p})}else{if(R){let Jt=new Li({message:`The browser threw an error while playing the video ${p}`,src:p});R(Jt);return}throw new Li({message:"The browser threw an error while playing the video",src:p})}};return ge.addEventListener("error",vn,{once:!0}),()=>{ge.removeEventListener("error",vn)}},[R,p]),th({ref:i,onVideoFrame:A}),G0(i,g,p,!1),(0,be.useEffect)(()=>{let{current:ge}=i;ge&&(Fc()?ge.preload="metadata":ge.preload="auto")},[]);let X=(0,be.useMemo)(()=>({...w}),[w]),te=Vf({crossOrigin:E??(U===null?void 0:"anonymous"),requestsVideoFrame:!!A,isClientSideRendering:!1});return(0,Yo.jsx)("video",{...$,ref:i,muted:c,playsInline:!0,src:q,loop:x,style:X,disableRemotePlayback:!0,crossOrigin:te,controls:!1})},bC=(0,be.forwardRef)(SC),wC=(n,e)=>{let{volume:t,muted:i,playbackRate:r,src:s,name:o,_remotionInternalStack:a,showInTimeline:l,loopVolumeCurveBehavior:c,onlyWarnForMediaSeekingError:u}=n,[d]=(0,be.useState)(()=>String(Math.random())),f=(0,be.useContext)(xe),{isStudio:h}=de(),[m]=$f(),p=Gs(c??"repeat"),g=$s({frame:p,volume:t,mediaVolume:m}),{isMutedForTimeline:y,isMutedForPlayback:v}=Ys({muted:i??!1,volume:g,audioEnabled:!0}),_=(0,be.useCallback)(()=>a??null,[a]),{automaticOutlineRef:S,registration:x}=Wf({loopVolumeCurveBehavior:c??"repeat",mediaType:"video",src:s,playbackRate:r??1,displayName:o??null,id:d,getStack:_,showInTimeline:l,premountDisplay:f?.premountDisplay??null,postmountDisplay:f?.postmountDisplay??null,loopDisplay:void 0,documentationLink:u?"https://www.remotion.dev/docs/offthreadvideo":"https://www.remotion.dev/docs/html5-video",muted:y}),b=(0,be.useMemo)(()=>h||S||x!==null?{type:"sequence",id:d,value:x,outlineChildrenRef:S}:null,[S,h,x,d]);return(0,Yo.jsx)(aa,{value:null,_remotionCommitMetadata:b,children:(0,Yo.jsx)(Pr,{children:(0,Yo.jsx)(bC,{...n,ref:e,timelineId:d,userPreferredVolume:g,isMutedForPlayback:v})})})},nh=(0,be.forwardRef)(wC),ih=n=>{let{startFrom:e,endAt:t,trimBefore:i,trimAfter:r,durationInFrames:s,name:o,pauseWhenBuffering:a,_remotionInternalStack:l,showInTimeline:c,...u}=n,d=de(),f=ds(a);if(d.isClientSideRendering)throw new Error("<OffthreadVideo> is not supported in @remotion/web-renderer. Use <Video> from @remotion/media instead. See https://remotion.dev/docs/client-side-rendering/limitations");let h=(0,ky.useCallback)(()=>{},[]);if(typeof n.src!="string")throw new TypeError(`The \`<OffthreadVideo>\` tag requires a string for \`src\`, but got ${JSON.stringify(n.src)} instead.`);Pc({startFrom:e,endAt:t,trimBefore:i,trimAfter:r}),s!==void 0&&ni(s,{component:"of the <OffthreadVideo /> component",allowFloats:!0});let{trimBeforeValue:m,trimAfterValue:p}=Nc({startFrom:e,endAt:t,trimBefore:i,trimAfter:r}),g=kf({durationInFrames:s,trimAfter:p,trimBefore:m});if(typeof m<"u"||typeof g<"u")return(0,_r.jsx)(qi.Provider,{value:m??0,children:(0,_r.jsx)(Nt,{layout:"none",from:0-(m??0),showInTimeline:!1,durationInFrames:g===void 0?void 0:(m??0)+(g-(m??0))/(n.playbackRate??1),name:o,children:(0,_r.jsx)(ih,{pauseWhenBuffering:f,...u,trimAfter:void 0,durationInFrames:void 0,name:void 0,showInTimeline:c,trimBefore:void 0,_remotionInternalStack:void 0,startFrom:void 0,endAt:void 0})})});if(Ic(n,"Video"),d.isRendering)return(0,_r.jsx)(xC,{pauseWhenBuffering:f,...u,trimAfter:void 0,durationInFrames:void 0,name:void 0,showInTimeline:c,trimBefore:void 0,_remotionInternalStack:void 0,startFrom:void 0,endAt:void 0});let{transparent:y,toneMapped:v,onAutoPlayError:_,onVideoFrame:S,crossOrigin:x,delayRenderRetries:b,delayRenderTimeoutInMilliseconds:w,...M}=u;return(0,_r.jsx)(nh,{_remotionInternalStack:l??null,onDuration:h,onlyWarnForMediaSeekingError:!0,pauseWhenBuffering:f,showInTimeline:c??!0,onAutoPlayError:_??void 0,onVideoFrame:S??null,crossOrigin:x,...M,_remotionInternalNativeLoopPassed:!1})},MC=({src:n,acceptableTimeShiftInSeconds:e,allowAmplificationDuringRender:t,audioStreamIndex:i,crossOrigin:r,delayRenderRetries:s,delayRenderTimeoutInMilliseconds:o,loopVolumeCurveBehavior:a,muted:l,name:c,onAutoPlayError:u,onError:d,onVideoFrame:f,pauseWhenBuffering:h,playbackRate:m,preservePitch:p,showInTimeline:g,style:y,toneFrequency:v,toneMapped:_,transparent:S,trimAfter:x,durationInFrames:b,trimBefore:w,useWebAudioApi:M,volume:T,_remotionInternalNativeLoopPassed:C,endAt:R,_remotionInternalStack:L,startFrom:A,imageFormat:E,...I})=>{if(E)throw new TypeError("The `<OffthreadVideo>` tag does no longer accept `imageFormat`. Use the `transparent` prop if you want to render a transparent video.");return(0,_r.jsx)(ih,{acceptableTimeShiftInSeconds:e,allowAmplificationDuringRender:t??!0,audioStreamIndex:i??0,crossOrigin:r,delayRenderRetries:s,delayRenderTimeoutInMilliseconds:o,loopVolumeCurveBehavior:a??"repeat",muted:l??!1,name:c,onAutoPlayError:u??null,onError:d,onVideoFrame:f,pauseWhenBuffering:ds(h),playbackRate:m??1,preservePitch:p,toneFrequency:v??1,showInTimeline:g??!0,src:n,_remotionInternalStack:L,startFrom:A,_remotionInternalNativeLoopPassed:C??!1,endAt:R,style:y,toneMapped:_??!0,transparent:S??!1,trimAfter:x,durationInFrames:b,trimBefore:w,useWebAudioApi:M??!1,volume:T,...I})};je(MC);var EC="remotion_staticFilesChanged";function TC(){let n=oe.default.useContext(da),e=oe.default.useContext(fa),t=oe.default.useContext(_a),i=oe.default.useContext(Tr),r=oe.default.useContext(gc),s=oe.default.useContext(zn),o=oe.default.useContext(It),a=oe.default.useContext(xe),l=oe.default.useContext(ui),c=oe.default.useContext(wr),u=oe.default.useContext(Vi),d=oe.default.useContext(Rc),f=oe.default.useContext(mc),h=oe.default.useContext(Wi),m=oe.default.useContext(zi),p=oe.default.useContext(pa),g=oe.default.useContext(ha),y=oe.default.useContext(Ef),v=oe.default.useContext(Fr),_=oe.default.useContext(ea),S=oe.default.useContext(hc),x=oe.default.useContext(wc),b=oe.default.useContext(wa),w=oe.default.useContext(Rr),M=oe.default.useContext(ks);return(0,oe.useMemo)(()=>({cancelRenderContext:n,delayRenderContext:e,mediaEnabledContext:t,compositionManagerCtx:i,videoContext:r,timelineContext:s,setTimelineContext:o,sequenceContext:a,defaultPremountInSeconds:l,timelineTrackContext:c,canUseRemotionHooksContext:u,preloadContext:d,resolveCompositionContext:f,renderAssetManagerContext:h,sequenceManagerActionsContext:m,sequenceManagerRefContext:p,sequenceRegistryContext:g,sequenceRegistryScopeContext:y,sequenceRegistrationContext:v,disableSequenceRegistrationContext:_,remotionEnvironmentContext:S,visualModePropStatusesRefContext:x,bufferManagerContext:b,logLevelContext:w,effectPreviewContext:M}),[n,e,t,i,r,a,l,c,o,s,u,d,f,h,m,p,g,y,v,_,S,x,b,w,M])}var CC=Er(Ef.Provider),AC=({contexts:n,children:e})=>{let[t]=(0,oe.useState)(()=>String(Math.random())),[i,r]=(0,oe.useState)(Jd),s=(0,oe.useRef)(!1),o=(0,oe.useRef)(!1),a=(0,oe.useRef)(!1),l=(0,oe.useRef)(0),c=n.sequenceRegistryContext,u=n.sequenceRegistryScopeContext,d=(0,oe.useRef)(c),f=u?.commitRegistrationRequested===!0&&c!==null&&i,h=(0,oe.useCallback)((g,y)=>{o.current&&y.length>0||(s.current=!0,u?.onCommitSequences(t,g,y))},[u,t]);(typeof window>"u"?oe.default.useEffect:oe.default.useLayoutEffect)(()=>{if(u===null||typeof window>"u")return;let g=++l.current;a.current=!1,d.current=c;let y=()=>{o.current||(o.current=!0,queueMicrotask(()=>{u.onCommitSequences(t,[],[]),queueMicrotask(()=>{a.current||r(!1)})}))};return window.addEventListener(xr,y),f&&queueMicrotask(()=>{l.current===g&&!a.current&&!s.current&&y()}),()=>{a.current=!0,window.removeEventListener(xr,y),queueMicrotask(()=>{(d.current!==c||l.current===g&&a.current)&&u.onCommitSequences(t,[],[])})}},[u,t,c,f]);let p=(0,oe.useMemo)(()=>({type:"sequence-manager",id:t,onCommit:f?h:null}),[f,h,t]);return(0,_e.jsx)(CC,{value:u,_remotionCommitMetadata:p,children:(0,_e.jsx)(zi.Provider,{value:n.sequenceManagerActionsContext,children:(0,_e.jsx)(ha.Provider,{value:c,children:(0,_e.jsx)(bc.Provider,{value:f,children:e})})})})},RC=n=>{let{children:e,contexts:t}=n;return(0,_e.jsx)(da.Provider,{value:t.cancelRenderContext,children:(0,_e.jsx)(fa.Provider,{value:t.delayRenderContext,children:(0,_e.jsx)(Rr.Provider,{value:t.logLevelContext,children:(0,_e.jsx)(Vi.Provider,{value:t.canUseRemotionHooksContext,children:(0,_e.jsx)(Rc.Provider,{value:t.preloadContext,children:(0,_e.jsx)(Tr.Provider,{value:t.compositionManagerCtx,children:(0,_e.jsx)(pa.Provider,{value:t.sequenceManagerRefContext,children:(0,_e.jsx)(hc.Provider,{value:t.remotionEnvironmentContext,children:(0,_e.jsx)(Fr.Provider,{value:t.sequenceRegistrationContext,children:(0,_e.jsx)(ea.Provider,{value:t.disableSequenceRegistrationContext,children:(0,_e.jsx)(AC,{contexts:t,children:(0,_e.jsx)(wc.Provider,{value:t.visualModePropStatusesRefContext,children:(0,_e.jsx)(Wi.Provider,{value:t.renderAssetManagerContext,children:(0,_e.jsx)(mc.Provider,{value:t.resolveCompositionContext,children:(0,_e.jsx)(zn.Provider,{value:t.timelineContext,children:(0,_e.jsx)(It.Provider,{value:t.setTimelineContext,children:(0,_e.jsx)(xe.Provider,{value:t.sequenceContext,children:(0,_e.jsx)(wa.Provider,{value:t.bufferManagerContext,children:(0,_e.jsx)(wr.Provider,{value:t.timelineTrackContext,children:(0,_e.jsx)(ui.Provider,{value:t.defaultPremountInSeconds,children:(0,_e.jsx)(gc.Provider,{value:t.videoContext,children:(0,_e.jsx)(_a.Provider,{value:t.mediaEnabledContext,children:(0,_e.jsx)(ks.Provider,{value:t.effectPreviewContext,children:(0,_e.jsx)(Ir.Provider,{value:!1,children:e})})})})})})})})})})})})})})})})})})})})})})})})},IC=(0,by.createRef)(),PC={MotionBlurContext:u0,useMotionBlurCanvas:d0,useReleaseCanvas:sc,getDelayRenderSuspendedTime:tM,suspendDelayRenderTimeout:nM,bufferingDiagnostics:Sn,playbackDiagnostics:ia,registerMediabunnySink:FT,HtmlInCanvasFallback:sy,canPremountInHtmlInCanvas:iy,useHtmlInCanvasUnsupportedMessage:ly,OptimisticEffects:Ol,useOptimisticEffects:i0,OptimisticSequenceDeletion:Kl,usePendingSequenceDeletions:Nf,createElementSourceProxy:W1,CommittedMetadataProvider:aa,withCommittedMetadata:Er,DefaultPremountContext:ui,evaluateSourceNumericValue:Mi,evaluateSourcePropStatuses:Fo,evaluateSourcePropStatusesWithCallbacks:Xu,AbsoluteFillElement:la,MaxMediaCacheSizeContext:eC,disposeMediabunnyInput:X1,getMediabunnyInputResourceKey:tC,globalMediaResourceManager:iC,makeMediaResourceManager:Iy,MEDIABUNNY_DURATION_VALUE_KEY:nC,makeRenderResourceManager:lC,RenderResourceManagerContext:cC,createRuntimeValueStore:Zo,useUnsafeVideoConfig:Ar,useFrameForVolumeProp:Gs,useTimelinePosition:Lr,useAbsoluteTimelinePosition:d_,useIsInsideFreeze:xf,useIsInsideNonPremountFreeze:Sf,useMediaAudioState:Ys,useEmitVideoFrame:th,evaluateVolume:$s,getAbsoluteSrc:xn,getAnimatedImageDurationInSeconds:w0,getAssetDisplayName:Gf,Timeline:Sd,validateMediaTrimProps:Pc,validateMediaProps:Ic,resolveTrimProps:Nc,VideoForPreview:nh,CompositionManager:Tr,CompositionManagerRefContext:uc,CompositionSetters:rf,VisualModePropStatusesContext:A_,VisualModePropStatusesRefContext:wc,VisualModePropStatusesSubscriptionContext:Cf,VisualModeBatchSettersContext:D_,VisualModeDragOverridesContext:I_,VisualModeDragOverridesRefContext:P_,VisualModeSettersContext:F_,SequenceManagerProvider:O_,SequenceManagerRefContext:pa,SequenceRegistryContext:ha,useActiveFromDragOverrideKeys:YM,useDragOverridesForNodePath:N_,useSequenceManagerSequences:kM,SequenceRegistrationContext:Fr,DisableSequenceRegistrationProvider:BM,CommittedMetadataInternals:_w,SequenceOutlineInternals:Mf,SequenceOutlineContext:wf,SequenceStackTracesUpdateContext:hC,baseSchema:Fn,sequenceSchema:Ei,sequenceTimingSchema:gs,SequenceContent:Pr,DEFAULT_SEQUENCE_ACTIVITY_LIMIT:fs,DEFAULT_MARKER_COLOR:Jf,SequenceActivitySettingsContext:xc,SequenceWithoutSchema:Ec,sequenceStyleSchema:Wu,sequenceVisualStyleSchema:Um,sequencePremountSchema:km,sequenceCropSchema:Gu,textSchema:hs,transformSchema:Vt,premountSchema:gl,flattenActiveSchema:If,getFlatSchemaWithAllKeys:Pf,RemotionRootContexts:aC,CompositionManagerProvider:H1,CompositionRegistryProvider:Ty,useVideo:Ds,VideoProvider:Vv,getRoot:sC,useMediaVolumeState:$f,usePlayerMutedState:ey,useMediaInTimeline:Wf,useLazyComponent:Yv,useLazyComponentWithOwner:fM,truthy:hr,SequenceContext:xe,TimelineTrackContext:wr,TrackWithoutSchema:Qf,PremountContext:B_,usePremounting:Xn,resolveSequenceDuration:Tn,useRemotionContexts:TC,RemotionContextProvider:RC,CSSUtils:fv,setupEnvVariables:mC,MediaVolumeContext:Uc,SetMediaVolumeContext:qf,getRemotionEnvironment:tn,SharedAudioContext:Ur,SharedAudioContextProvider:k0,SharedAudioTagsContext:ba,SharedAudioTagsContextProvider:B0,getAudioSyncAnchorTolerance:V1,invalidCompositionErrorMessage:pM,invalidFolderNameErrorMessage:Ew,calculateMediaDuration:Cc,isCompositionIdValid:Kv,isFolderNameValid:Rv,getPreviewDomElement:j1,compositionsRef:My,portalNode:Ad,setPortalNodeCurrentScale:Pw,waitForRoot:oC,SetTimelineContext:It,CanUseRemotionHooksProvider:wd,CanUseRemotionHooks:Vi,DisableInteractivityProvider:cE,EnableInteractivityProvider:uE,PrefetchProvider:N0,DurationsContextProvider:O0,IsPlayerContextProvider:Aw,useIsPlayer:of,EditorPropsProvider:kv,EditorPropsContext:af,usePreload:Or,resolveVideoConfig:Dy,resolveVideoConfigOrCatch:fC,resolveVideoConfigWithMetadataOrCatch:dC,ResolveCompositionContext:mc,useResolvedVideoConfig:lf,resolveCompositionsRef:Ow,REMOTION_STUDIO_CONTAINER_ELEMENT:Cy,RenderAssetManager:Wi,persistCurrentFrame:a_,usePlaybackRate:_f,useTimelineContext:Nr,useTimelineSetFrameWithoutSeek:f_,isIosSafari:Fc,WATCH_REMOTION_STATIC_FILES:EC,REACT_REFRESH_STARTED_EVENT:z_,REACT_REFRESH_FINISHED_EVENT:JM,addSequenceStackTraces:je,useMediaStartsAt:Hf,BufferingProvider:X0,BufferingContextReact:wa,getComponentsToAddStacksTo:n_,getSingleChildComponent:xv,getStackForControls:Us,makeOriginalSourceStack:t_,parseOriginalSourceStack:SM,REMOTION_INTERNAL_STACK_PROP:e_,setComponentIdentityResolver:Sw,CurrentScaleContext:zv,PixelDensityContext:yC,PreviewSizeContext:Hv,calculateScale:Bw,validateRenderAsset:ed,Log:Ae,LogLevelContext:Rr,useLogLevel:En,playbackLogging:ht,timeValueRef:Dw,compositionSelectorRef:IC,RemotionEnvironmentContext:hc,warnAboutTooHighVolume:Xs,AudioForPreview:ty,OBJECTFIT_CONTAIN_CLASS_NAME:oa,InnerOffthreadVideo:ih,useBasicMediaInTimeline:q0,getInputPropsOverride:Ov,setInputPropsOverride:Nw,useVideoEnabled:Gi,useAudioEnabled:Tc,useBuffering:mf,TimelinePosition:Sd,useTimelineSeek:r_,DelayRenderContextType:fa,CancelRenderContext:da,useReportRenderError:Os,TimelineContext:zn,usePlaying:pf,PlaybackPitchContext:rC,PlaybackRateContext:hf,AbsoluteTimeContext:Qo,RenderAssetManagerProvider:aT,getEffectiveVisualModeValue:G_,CompositionRenderErrorContext:Mv,useEffectChainState:xa,createEffectChainState:v0,cleanupEffectChainState:qd,runEffectChain:ya,getEffectChainLink:YE,useMemoizedEffects:va,getGpuDevice:m0,subscribeToEffectSource:PE,useMemoizedEffectDefinitions:ga,PreferredEffectBackendContext:x0,validatePreferredEffectBackend:Qu,createEffect:oT,EffectPreviewContext:ks,effectCanvasGeometries:ra,captureEffectPreviewSnapshot:py,createEffectImplementation:sT,createCurveSampler:Y1,createWebGLContextError:GE,createWebGL2ContextError:p0,computeEffectiveSchemaValuesDotNotation:q_,easingToFn:qo,interpolateKeyframedStatus:ma,prepareNumericKeyframedStatus:H_,setInterpolatePaths:eE,makeStaticDragOverride:iE,makeKeyframedDragOverride:rE,resolveDragOverrideValue:ta,getStaticDragOverrideValue:sE,OverrideIdsToNodePathsGettersContext:Ff,OverrideIdsToNodePathsSettersContext:QM,findPropsToDelete:Yu,makeSequencePropsSubscriptionKey:ot,getPropStatusesCtx:BE,getEffectPropStatusesCtx:UE,hiddenField:Po,durationInFramesField:ms,freezeField:Lo,fromField:No,trimAfterField:Vm,resolveSequenceCrop:bf,useCropStyle:Hi};Object.assign(PC,{useSyncExternalStore:cn});var Vy=n=>Zd.default.Children.toArray(n).reduce((t,i)=>i.type===Zd.default.Fragment?t.concat(Vy(i.props.children)):(t.push(i),t),[]),NC={durationInFrames:si.baseSchema.durationInFrames,name:si.sequenceSchema.name,hidden:si.sequenceSchema.hidden,showInTimeline:si.sequenceSchema.showInTimeline,freeze:si.baseSchema.freeze,trimBefore:si.sequenceSchema.trimBefore,playbackRate:si.sequenceSchema.playbackRate,layout:si.sequenceSchema.layout},LC=(0,js.forwardRef)(({offset:n=0,className:e="",_remotionInternalRender:t=null,...i},r)=>(xw(),t?t({...i,offset:n,className:e||void 0},r):(0,kn.jsx)(ef,{children:i.children}))),zy=si.withSchema({Component:LC,componentName:"<Series.Sequence>",componentIdentity:"dev.remotion.remotion.Series.Sequence",schema:NC,supportsEffects:!1}),FC=Ec,cv=({durationInFrames:n,offset:e,index:t,childrenLength:i})=>{let r=`index = ${t}, duration = ${n}`;(t!==i-1||n!==1/0)&&ni(n,{component:"of a <Series.Sequence /> component",allowFloats:!0});let s=e??0;if(Number.isNaN(s))throw new TypeError(`The "offset" property of a <Series.Sequence /> must not be NaN, but got NaN (${r}).`);if(!Number.isFinite(s))throw new TypeError(`The "offset" property of a <Series.Sequence /> must be finite, but got ${s} (${r}).`);if(s%1!==0)throw new TypeError(`The "offset" property of a <Series.Sequence /> must be finite, but got ${s} (${r}).`);return s},DC=n=>{let e=Nf(),t=(0,js.useMemo)(()=>{let i=Vy(n.children).filter(s=>!Kl.isElementDeleted(s,e)),r=(s,o)=>{if(s===i.length)return null;let l=i[s];if(typeof l=="string"){if(l.trim()==="")return r(s+1,o);throw new TypeError(`The <Series /> component only accepts a list of <Series.Sequence /> components as its children, but you passed a string "${l}"`)}if(l.type!==zy)throw new TypeError(`The <Series /> component only accepts a list of <Series.Sequence /> components as its children, but got ${l} instead`);let c=l;return cv({durationInFrames:c.props.durationInFrames,offset:c.props.offset,index:s,childrenLength:i.length}),js.default.cloneElement(c,{_remotionInternalRender:(u,d)=>{let f=u.durationInFrames,h=f/(u.playbackRate??1);if(u.loop)throw new Error("<Series.Sequence> does not accept `loop`. Put a looping <Sequence> inside the <Series.Sequence> instead.");let{durationInFrames:m,children:p,offset:g,controls:y,from:v,name:_,...S}=u,x=cv({durationInFrames:f,offset:g,index:s,childrenLength:i.length}),b=o+x,w=o+h+x;return(0,kn.jsxs)(kn.Fragment,{children:[(0,kn.jsx)(FC,{ref:d,name:_||"<Series.Sequence>",documentationLink:"https://www.remotion.dev/docs/series",controls:y??void 0,from:b,durationInFrames:f,...S,_remotionInternalTimelineTrack:{role:"clip",seriesOffset:x},children:(0,kn.jsx)(ef,{children:p})}),r(s+1,w)]})}})};return r(0,0)},[n.children,e]);return(0,kn.jsx)(Qf,{layout:"none",documentationLink:"https://www.remotion.dev/docs/series",...n,name:n.name??"<Series>",children:(0,kn.jsx)(yw,{children:t})})},OC=Object.assign($t({Component:DC,componentName:"<Series>",componentIdentity:"dev.remotion.remotion.Series",schema:{...Wm,...gs},supportsEffects:!1}),{Sequence:zy});je(OC);var UC=n=>{let e={...n,durationInFrames:1,fps:1};return Hy.default.createElement(Zv,e)};je(UC);var uv=n=>Math.round(n*1e5)/1e5,xd=({element:n,desiredTime:e,logLevel:t,mountTime:i})=>{if(ic(n.currentTime,e))return{wait:Promise.resolve(e),cancel:()=>{}};let r,s=null,o=new Promise(l=>{r=n.requestVideoFrameCallback((c,u)=>{let d=u.expectedDisplayTime-c;if(d<=0){l(u.mediaTime);return}setTimeout(()=>{l(u.mediaTime)},d+150)})}),a=new Promise(l=>{let c=()=>{l()};n.addEventListener("seeked",c,{once:!0}),s=()=>{n.removeEventListener("seeked",c)}});return Wl({logLevel:t,mediaRef:n,time:e,why:"Seeking during rendering",mountTime:i}),{wait:Promise.all([o,a]).then(([l])=>l),cancel:()=>{s?.(),n.cancelVideoFrameCallback(r)}}},kC=({element:n,desiredTime:e,fps:t,logLevel:i,mountTime:r})=>{let s=1/t/2,o=()=>{};return Number.isFinite(n.duration)&&n.currentTime>=n.duration&&e>=n.duration?{prom:Promise.resolve(),cancel:()=>{}}:{prom:new Promise((l,c)=>{let u=xd({element:n,desiredTime:e+s,logLevel:i,mountTime:r});u.wait.then(d=>{if(Math.abs(e-d)<=s)return l();let h=e>d?1:-1,m=xd({element:n,desiredTime:d+s*h,logLevel:i,mountTime:r});o=m.cancel,m.wait.then(p=>{let g=Math.abs(e-p);if(uv(g)<=uv(s))return l();let y=xd({element:n,desiredTime:e+s,logLevel:i,mountTime:r});return o=y.cancel,y.wait.then(()=>{l()}).catch(v=>{c(v)})}).catch(p=>{c(p)})}),o=u.cancel}),cancel:()=>{o()}}},BC=({onError:n,volume:e,allowAmplificationDuringRender:t,playbackRate:i,onDuration:r,toneFrequency:s,name:o,acceptableTimeShiftInSeconds:a,delayRenderRetries:l,delayRenderTimeoutInMilliseconds:c,loopVolumeCurveBehavior:u,audioStreamIndex:d,onVideoFrame:f,preservePitch:h,crossOrigin:m,...p},g)=>{let y=Lr(),v=qn(),_=Gs(u??"repeat"),S=Ar(),x=(0,nt.useRef)(null),b=(0,nt.useContext)(xe),w=(0,nt.useContext)(Mr),M=b?.playbackRate??1,T=(0,nt.useContext)(qi),C=de(),R=En(),L=ua(),{delayRender:A,continueRender:E}=ln(),{registerRenderAsset:I,unregisterRenderAsset:O}=(0,nt.useContext)(Wi),P=(0,nt.useMemo)(()=>`video-${xl(p.src??"")}-${b?.cumulatedFrom}-${b?.relativeFrom}-${b?.durationInFrames}`,[p.src,b?.cumulatedFrom,b?.relativeFrom,b?.durationInFrames]),k=$s({volume:e,frame:_,mediaVolume:1});Xs(k);let W=Tc(),$=Gi(),{shouldUseAudio:V}=Ys({muted:p.muted??!1,volume:k,audioEnabled:W});if(!S)throw new Error("No video config found");(0,nt.useEffect)(()=>{if(!p.src)throw new Error("No src passed");if(V)return I({type:"video",src:xn(p.src),id:P,frame:y,volume:k,mediaFrame:T+(v-T)/M,playbackRate:(i??1)*M,toneFrequency:s??1,audioStartFrame:T,audioStreamIndex:d??0,preservePitch:h??!0}),()=>O(P)},[V,p.src,I,P,O,k,v,y,i,s,T,M,d,h]),(0,nt.useImperativeHandle)(g,()=>x.current,[]),th({ref:x,onVideoFrame:$?f:null}),(0,nt.useEffect)(()=>{if(!$)return;let{current:j}=x;if(!j)return;let Y=nd({frame:v,playbackRate:i||1,startFrom:T,fps:S.fps}),U=A(`Rendering <Html5Video /> with src="${p.src}" at time ${Y}`,{retries:l??void 0,timeoutInMilliseconds:c??void 0});if(window.process?.env?.NODE_ENV==="test"){E(U);return}if(ic(j.currentTime,Y)){if(j.readyState>=2){E(U);return}let K=()=>{E(U)};return j.addEventListener("loadeddata",K,{once:!0}),()=>{j.removeEventListener("loadeddata",K)}}let F=()=>{E(U)},D=kC({element:j,desiredTime:Y,fps:S.fps,logLevel:R,mountTime:L});D.prom.then(()=>{E(U)}),j.addEventListener("ended",F,{once:!0});let z=()=>{if(j?.error){if(console.error("Error occurred in video",j?.error),n)return;throw new Li({message:`The browser threw an error while playing the video ${p.src}: Code ${j.error.code} - ${j?.error?.message}. See https://remotion.dev/docs/media-playback-error for help. Pass an onError() prop to handle the error.`,src:p.src})}else throw new Li({message:"The browser threw an error",src:p.src})};return j.addEventListener("error",z,{once:!0}),()=>{D.cancel(),j.removeEventListener("ended",F),j.removeEventListener("error",z),E(U)}},[$,_,p.src,i,S.fps,v,T,n,l,c,R,L,E,A]);let{src:G}=p;return C.isRendering&&(0,nt.useLayoutEffect)(()=>{if(window.process?.env?.NODE_ENV==="test"||!$&&!V)return;let j=A("Loading <Html5Video> duration with src="+G,{retries:l??void 0,timeoutInMilliseconds:c??void 0}),{current:Y}=x,U=()=>{Y?.duration&&r(G,Y.duration),E(j)};return Y?.duration?(r(G,Y.duration),E(j)):Y?.addEventListener("loadedmetadata",U,{once:!0}),()=>{Y?.removeEventListener("loadedmetadata",U),E(j)}},[G,$,V,r,l,c,E,A]),(0,Gy.jsx)("video",{ref:x,disableRemotePlayback:!0,...p,crossOrigin:m??(w===null?void 0:"anonymous")})},VC=(0,nt.forwardRef)(BC),zC=(n,e)=>{let{startFrom:t,endAt:i,trimBefore:r,trimAfter:s,durationInFrames:o,name:a,pauseWhenBuffering:l,_remotionInternalStack:c,_remotionInternalNativeLoopPassed:u,showInTimeline:d,onAutoPlayError:f,onVideoFrame:h,...m}=n,{loop:p,...g}=n,{fps:y}=Pt(),v=de(),_=ds(l);if(v.isClientSideRendering)throw new Error("<Html5Video> is not supported in @remotion/web-renderer. Use <Video> from @remotion/media instead. See https://remotion.dev/docs/client-side-rendering/limitations");let{durations:S,setDurations:x}=(0,Ks.useContext)(Bf);if(typeof e=="string")throw new Error("string refs are not supported");if(typeof n.src!="string")throw new TypeError(`The \`<Html5Video>\` tag requires a string for \`src\`, but got ${JSON.stringify(n.src)} instead.`);let b=Or(n.src),w=(0,Ks.useMemo)(()=>D0.bind(null,x),[x]),M=S[xn(b)]??S[xn(n.src)];Pc({startFrom:t,endAt:i,trimBefore:r,trimAfter:s}),o!==void 0&&ni(o,{component:"of the <Html5Video /> component",allowFloats:!0});let{trimBeforeValue:T,trimAfterValue:C}=Nc({startFrom:t,endAt:i,trimBefore:r,trimAfter:s}),R=kf({durationInFrames:o,trimAfter:C,trimBefore:T}),L=R??(M===void 0?void 0:M*y);return p&&L!==void 0?Number.isFinite(L)?(0,oi.jsx)(Ac,{durationInFrames:Cc({trimAfter:R,mediaDurationInFrames:L,playbackRate:n.playbackRate??1,trimBefore:T}),layout:"none",name:a,showInTimeline:!1,children:(0,oi.jsx)($l,{...g,ref:e,_remotionInternalStack:c,_remotionInternalNativeLoopPassed:!0})}):(0,oi.jsx)($l,{...g,ref:e,_remotionInternalStack:c,_remotionInternalNativeLoopPassed:!0}):typeof T<"u"||typeof R<"u"?(0,oi.jsx)(qi.Provider,{value:T??0,children:(0,oi.jsx)(Nt,{layout:"none",from:0-(T??0),showInTimeline:!1,durationInFrames:R===void 0?void 0:(T??0)+(R-(T??0))/(n.playbackRate??1),name:a,children:(0,oi.jsx)($l,{pauseWhenBuffering:_,onVideoFrame:h,...m,ref:e,showInTimeline:d,_remotionInternalStack:c})})}):(Ic({playbackRate:n.playbackRate,preservePitch:n.preservePitch,volume:n.volume},"Html5Video"),v.isRendering?(0,oi.jsx)(VC,{onDuration:w,onVideoFrame:h??null,...m,ref:e}):(0,oi.jsx)(nh,{onlyWarnForMediaSeekingError:!1,...m,ref:e,onVideoFrame:h??null,pauseWhenBuffering:_,onDuration:w,_remotionInternalStack:c??null,_remotionInternalNativeLoopPassed:u??!1,showInTimeline:d??!0,onAutoPlayError:f??void 0}))},$l=(0,Ks.forwardRef)(zC);je($l);bM();var HC={},GC=new Proxy(HC,{get(n,e){return e==="Bundling"||e==="Rendering"||e==="Log"||e==="Puppeteer"||e==="Output"?GC:()=>{console.warn("\u26A0\uFE0F  The CLI configuration has been extracted from Remotion Core."),console.warn("Update the import from the config file:"),console.warn(),console.warn("- Delete:"),console.warn('import {Config} from "remotion";'),console.warn("+ Replace:"),console.warn('import {Config} from "@remotion/cli/config";'),console.warn(),console.warn("For more information, see https://www.remotion.dev/docs/4-0-migration."),process.exit(1)}}});Nt.displayName="Sequence";je(Nt);vM(Nt);je(Zv);je(Cw);function gi(n){if(n===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}function Jy(n,e){n.prototype=Object.create(e.prototype),n.prototype.constructor=n,n.__proto__=e}var Ot={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ra={duration:.5,overwrite:!1,delay:0},yh,ct,Le,fn=1e8,we=1/fn,dh=Math.PI*2,WC=dh/4,qC=0,Qy=Math.sqrt,$C=Math.cos,XC=Math.sin,Ze=function(e){return typeof e=="string"},ze=function(e){return typeof e=="function"},_i=function(e){return typeof e=="number"},eu=function(e){return typeof e>"u"},Zn=function(e){return typeof e=="object"},Dt=function(e){return e!==!1},xh=function(){return typeof window<"u"},Gc=function(e){return ze(e)||Ze(e)},ex=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},mt=Array.isArray,YC=/random\([^)]+\)/g,jC=/,\s*/g,Wy=/(?:-?\.?\d|\.)+/gi,Sh=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,zr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,rh=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,bh=/[+-]=-?[.\d]+/,KC=/[^,'"\[\]\s]+/gi,ZC=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ke,jn,fh,wh,Yt={},Xc={},tx,nx=function(e){return(Xc=Js(e,Yt))&&gt},tu=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Ia=function(e,t){return!t&&console.warn(e)},ix=function(e,t){return e&&(Yt[e]=t)&&Xc&&(Xc[e]=t)||Yt},Pa=function(){return 0},JC={suppressEvents:!0,isStart:!0,kill:!1},Wc={suppressEvents:!0,kill:!1},QC={suppressEvents:!0},Mh={},Xi=[],hh={},rx,Lt={},sh={},qy=30,qc=[],Eh="",Th=function(e){var t=e[0],i,r;if(Zn(t)||ze(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(r=qc.length;r--&&!qc[r].targetTest(t););i=qc[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new Ih(e[r],i)))||e.splice(r,1);return e},Yi=function(e){return e._gsap||Th(hn(e))[0]._gsap},Ch=function(e,t,i){return(i=e[t])&&ze(i)?e[t]():eu(i)&&e.getAttribute&&e.getAttribute(t)||i},Et=function(e,t){return(e=e.split(",")).forEach(t)||e},He=function(e){return Math.round(e*1e5)/1e5||0},Ue=function(e){return Math.round(e*1e7)/1e7||0},Hr=function(e,t){var i=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+r:i==="-"?e-r:i==="*"?e*r:e/r},eA=function(e,t){for(var i=t.length,r=0;e.indexOf(t[r])<0&&++r<i;);return r<i},Yc=function(){var e=Xi.length,t=Xi.slice(0),i,r;for(hh={},Xi.length=0,i=0;i<e;i++)r=t[i],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Ah=function(e){return!!(e._initted||e._startAt||e.add)},sx=function(e,t,i,r){Xi.length&&!ct&&Yc(),e.render(t,i,r||!!(ct&&t<0&&Ah(e))),Xi.length&&!ct&&Yc()},ox=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(KC).length<2?t:Ze(e)?e.trim():e},ax=function(e){return e},jt=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},tA=function(e){return function(t,i){for(var r in i)r in t||r==="duration"&&e||r==="ease"||(t[r]=i[r])}},Js=function(e,t){for(var i in t)e[i]=t[i];return e},$y=function n(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=Zn(t[i])?n(e[i]||(e[i]={}),t[i]):t[i]);return e},jc=function(e,t){var i={},r;for(r in e)r in t||(i[r]=e[r]);return i},Ta=function(e){var t=e.parent||ke,i=e.keyframes?tA(mt(e.keyframes)):jt;if(Dt(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},nA=function(e,t){for(var i=e.length,r=i===t.length;r&&i--&&e[i]===t[i];);return i<0},lx=function(e,t,i,r,s){i===void 0&&(i="_first"),r===void 0&&(r="_last");var o=e[r],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[r]=t,t._prev=o,t.parent=t._dp=e,t},nu=function(e,t,i,r){i===void 0&&(i="_first"),r===void 0&&(r="_last");var s=t._prev,o=t._next;s?s._next=o:e[i]===t&&(e[i]=o),o?o._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},ji=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},kr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},iA=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},ph=function(e,t,i,r){return e._startAt&&(ct?e._startAt.revert(Wc):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},rA=function n(e){return!e||e._ts&&n(e.parent)},Xy=function(e){return e._repeat?Qs(e._tTime,e=e.duration()+e._rDelay)*e:0},Qs=function(e,t){var i=Math.floor(e=Ue(e/t));return e&&i===e?i-1:i},Kc=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},iu=function(e){return e._end=Ue(e._start+(e._tDur/Math.abs(e._ts||e._rts||we)||0))},ru=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=Ue(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),iu(e),i._dirty||kr(i,e)),e},cx=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=Kc(e.rawTime(),t),(!t._dur||Da(0,t.totalDuration(),i)-t._tTime>we)&&t.render(i,!0)),kr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-we}},Kn=function(e,t,i,r){return t.parent&&ji(t),t._start=Ue((_i(i)?i:!i&&Zc(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==ke?dn(e,i,t):e._time)+t._delay),t._end=Ue(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),lx(e,t,"_first","_last",e._sort?"_start":0),Zc(t)||(e._recent=t),r||cx(e,t),e._ts<0&&ru(e,e._tTime),e},ux=function(e,t){return(Yt.ScrollTrigger||tu("scrollTrigger",t))&&Yt.ScrollTrigger.create(t,e)},dx=function(e,t,i,r,s){if(Lh(e,t,s),!e._initted)return 1;if(!i&&e._pt&&!ct&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&rx!==Ft.frame)return Xi.push(e),e._lazy=[s,r],1},sA=function n(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||n(t))},Zc=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},oA=function(e,t,i,r){var s=e.ratio,o=t<0||!t&&(!e._start&&sA(e)&&!(!e._initted&&Zc(e))||(e._ts<0||e._dp._ts<0)&&!Zc(e))?0:1,a=e._rDelay,l=0,c,u,d;if(a&&e._repeat&&(l=Da(0,e._tDur,t),u=Qs(l,a),e._yoyo&&u&1&&(o=1-o),u!==Qs(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||ct||r||e._zTime===we||!t&&e._zTime){if(!e._initted&&dx(e,t,r,i,l))return;for(d=e._zTime,e._zTime=t||(i?we:0),i||(i=t&&!d),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&ph(e,t,i,!0),e._onUpdate&&!i&&Xt(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&Xt(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&ji(e,1),!i&&!ct&&(Xt(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},aA=function(e,t,i){var r;if(i>t)for(r=e._first;r&&r._start<=i;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=i;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},eo=function(e,t,i,r){var s=e._repeat,o=Ue(t)||0,a=e._tTime/e._tDur;return a&&!r&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:Ue(o*(s+1)+e._rDelay*s):o,a>0&&!r&&ru(e,e._tTime=e._tDur*a),e.parent&&iu(e),i||kr(e.parent,e),e},Yy=function(e){return e instanceof pt?kr(e):eo(e,e._dur)},lA={_start:0,endTime:Pa,totalDuration:Pa},dn=function n(e,t,i){var r=e.labels,s=e._recent||lA,o=e.duration()>=fn?s.endTime(!1):e._dur,a,l,c;return Ze(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:i).totalDuration()/100:1)):a<0?(t in r||(r[t]=o),r[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&i&&(l=l/100*(mt(i)?i[0]:i).totalDuration()),a>1?n(e,t.substr(0,a-1),i)+l:o+l)):t==null?o:+t},Ca=function(e,t,i){var r=_i(t[1]),s=(r?2:1)+(e<2?0:1),o=t[s],a,l;if(r&&(o.duration=t[1]),o.parent=i,e){for(a=o,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Dt(l.vars.inherit)&&l.parent;o.immediateRender=Dt(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new Xe(t[0],o,t[s+1])},Ki=function(e,t){return e||e===0?t(e):t},Da=function(e,t,i){return i<e?e:i>t?t:i},ut=function(e,t){return!Ze(e)||!(t=ZC.exec(e))?"":t[1]},cA=function(e,t,i){return Ki(i,function(r){return Da(e,t,r)})},mh=[].slice,fx=function(e,t){return e&&Zn(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Zn(e[0]))&&!e.nodeType&&e!==jn},uA=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(r){var s;return Ze(r)&&!t||fx(r,1)?(s=i).push.apply(s,hn(r)):i.push(r)})||i},hn=function(e,t,i){return Le&&!t&&Le.selector?Le.selector(e):Ze(e)&&!i&&(fh||!to())?mh.call((t||wh).querySelectorAll(e),0):mt(e)?uA(e,i):fx(e)?mh.call(e,0):e?[e]:[]},gh=function(e){return e=hn(e)[0]||Ia("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return hn(t,i.querySelectorAll?i:i===e?Ia("Invalid scope")||wh.createElement("div"):e)}},hx=function(e){return e.sort(function(){return .5-Math.random()})},px=function(e){if(ze(e))return e;var t=Zn(e)?e:{each:e},i=Br(t.ease),r=t.from||0,s=parseFloat(t.base)||0,o={},a=r>0&&r<1,l=isNaN(r)||a,c=t.axis,u=r,d=r;return Ze(r)?u=d={center:.5,edges:.5,end:1}[r]||0:!a&&l&&(u=r[0],d=r[1]),function(f,h,m){var p=(m||t).length,g=o[p],y,v,_,S,x,b,w,M,T;if(!g){if(T=t.grid==="auto"?0:(t.grid||[1,fn])[1],!T){for(w=-fn;w<(w=m[T++].getBoundingClientRect().left)&&T<p;);T<p&&T--}for(g=o[p]=[],y=l?Math.min(T,p)*u-.5:r%T,v=T===fn?0:l?p*d/T-.5:r/T|0,w=0,M=fn,b=0;b<p;b++)_=b%T-y,S=v-(b/T|0),g[b]=x=c?Math.abs(c==="y"?S:_):Qy(_*_+S*S),x>w&&(w=x),x<M&&(M=x);r==="random"&&hx(g),g.max=w-M,g.min=M,g.v=p=(parseFloat(t.amount)||parseFloat(t.each)*(T>p?p-1:c?c==="y"?p/T:T:Math.max(T,p/T))||0)*(r==="edges"?-1:1),g.b=p<0?s-p:s,g.u=ut(t.amount||t.each)||0,i=i&&p<0?wA(i):i}return p=(g[f]-g.min)/g.max||0,Ue(g.b+(i?i(p):p)*g.v)+g.u}},vh=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var r=Ue(Math.round(parseFloat(i)/e)*e*t);return(r-r%1)/t+(_i(i)?0:ut(i))}},mx=function(e,t){var i=mt(e),r,s;return!i&&Zn(e)&&(r=i=e.radius||fn,e.values?(e=hn(e.values),(s=!_i(e[0]))&&(r*=r)):e=vh(e.increment)),Ki(t,i?ze(e)?function(o){return s=e(o),Math.abs(s-o)<=r?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=fn,u=0,d=e.length,f,h;d--;)s?(f=e[d].x-a,h=e[d].y-l,f=f*f+h*h):f=Math.abs(e[d]-a),f<c&&(c=f,u=d);return u=!r||c<=r?e[u]:o,s||u===o||_i(o)?u:u+ut(o)}:vh(e))},gx=function(e,t,i,r){return Ki(mt(e)?!t:i===!0?!!(i=0):!r,function(){return mt(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(r=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*r)/r})},dA=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(r){return t.reduce(function(s,o){return o(s)},r)}},fA=function(e,t){return function(i){return e(parseFloat(i))+(t||ut(i))}},hA=function(e,t,i){return _x(e,t,0,1,i)},vx=function(e,t,i){return Ki(i,function(r){return e[~~t(r)]})},pA=function n(e,t,i){var r=t-e;return mt(e)?vx(e,n(0,e.length),t):Ki(i,function(s){return(r+(s-e)%r)%r+e})},mA=function n(e,t,i){var r=t-e,s=r*2;return mt(e)?vx(e,n(0,e.length-1),t):Ki(i,function(o){return o=(s+(o-e)%s)%s||0,e+(o>r?s-o:o)})},no=function(e){return e.replace(YC,function(t){var i=t.indexOf("[")+1,r=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(jC);return gx(i?r:+r[0],i?0:+r[1],+r[2]||1e-5)})},_x=function(e,t,i,r,s){var o=t-e,a=r-i;return Ki(s,function(l){return i+((l-e)/o*a||0)})},gA=function n(e,t,i,r){var s=isNaN(e+t)?0:function(h){return(1-h)*e+h*t};if(!s){var o=Ze(e),a={},l,c,u,d,f;if(i===!0&&(r=1)&&(i=null),o)e={p:e},t={p:t};else if(mt(e)&&!mt(t)){for(u=[],d=e.length,f=d-2,c=1;c<d;c++)u.push(n(e[c-1],e[c]));d--,s=function(m){m*=d;var p=Math.min(f,~~m);return u[p](m-p)},i=t}else r||(e=Js(mt(e)?[]:{},e));if(!u){for(l in t)Ph.call(a,e,l,"get",t[l]);s=function(m){return Oh(m,a)||(o?e.p:e)}}}return Ki(i,s)},jy=function(e,t,i){var r=e.labels,s=fn,o,a,l;for(o in r)a=r[o]-t,a<0==!!i&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},Xt=function(e,t,i){var r=e.vars,s=r[t],o=Le,a=e._ctx,l,c,u;if(s)return l=r[t+"Params"],c=r.callbackScope||e,i&&Xi.length&&Yc(),a&&(Le=a),u=l?s.apply(c,l):s.call(c),Le=o,u},Ma=function(e){return ji(e),e.scrollTrigger&&e.scrollTrigger.kill(!!ct),e.progress()<1&&Xt(e,"onInterrupt"),e},Zs,yx=[],xx=function(e){if(e)if(e=!e.name&&e.default||e,xh()||e.headless){var t=e.name,i=ze(e),r=t&&!i&&e.init?function(){this._props=[]}:e,s={init:Pa,render:Oh,add:Ph,kill:LA,modifier:NA,rawVars:0},o={targetTest:0,get:0,getSetter:su,aliases:{},register:0};if(to(),e!==r){if(Lt[t])return;jt(r,jt(jc(e,s),o)),Js(r.prototype,Js(s,jc(e,o))),Lt[r.prop=t]=r,e.targetTest&&(qc.push(r),Mh[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}ix(t,r),e.register&&e.register(gt,r,Tt)}else yx.push(e)},Te=255,Ea={aqua:[0,Te,Te],lime:[0,Te,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Te],navy:[0,0,128],white:[Te,Te,Te],olive:[128,128,0],yellow:[Te,Te,0],orange:[Te,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Te,0,0],pink:[Te,192,203],cyan:[0,Te,Te],transparent:[Te,Te,Te,0]},oh=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*Te+.5|0},Sx=function(e,t,i){var r=e?_i(e)?[e>>16,e>>8&Te,e&Te]:0:Ea.black,s,o,a,l,c,u,d,f,h,m;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Ea[e])r=Ea[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Te,r&Te,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Te,e&Te]}else if(e.substr(0,3)==="hsl"){if(r=m=e.match(Wy),!t)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,r.length>3&&(r[3]*=1),r[0]=oh(l+1/3,s,o),r[1]=oh(l,s,o),r[2]=oh(l-1/3,s,o);else if(~e.indexOf("="))return r=e.match(Sh),i&&r.length<4&&(r[3]=1),r}else r=e.match(Wy)||Ea.transparent;r=r.map(Number)}return t&&!m&&(s=r[0]/Te,o=r[1]/Te,a=r[2]/Te,d=Math.max(s,o,a),f=Math.min(s,o,a),u=(d+f)/2,d===f?l=c=0:(h=d-f,c=u>.5?h/(2-d-f):h/(d+f),l=d===s?(o-a)/h+(o<a?6:0):d===o?(a-s)/h+2:(s-o)/h+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),i&&r.length<4&&(r[3]=1),r},bx=function(e){var t=[],i=[],r=-1;return e.split(vi).forEach(function(s){var o=s.match(zr)||[];t.push.apply(t,o),i.push(r+=o.length+1)}),t.c=i,t},Ky=function(e,t,i){var r="",s=(e+r).match(vi),o=t?"hsla(":"rgba(",a=0,l,c,u,d;if(!s)return e;if(s=s.map(function(f){return(f=Sx(f,t,1))&&o+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),i&&(u=bx(e),l=i.c,l.join(r)!==u.c.join(r)))for(c=e.replace(vi,"1").split(zr),d=c.length-1;a<d;a++)r+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:i).shift());if(!c)for(c=e.split(vi),d=c.length-1;a<d;a++)r+=c[a]+s[a];return r+c[d]},vi=(function(){var n="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Ea)n+="|"+e+"\\b";return new RegExp(n+")","gi")})(),vA=/hsl[a]?\(/,Rh=function(e){var t=e.join(" "),i;if(vi.lastIndex=0,vi.test(t))return i=vA.test(t),e[1]=Ky(e[1],i),e[0]=Ky(e[0],i,bx(e[1])),!0},Na,Ft=(function(){var n=Date.now,e=500,t=33,i=n(),r=i,s=1e3/240,o=s,a=[],l,c,u,d,f,h,m=function p(g){var y=n()-r,v=g===!0,_,S,x,b;if((y>e||y<0)&&(i+=y-t),r+=y,x=r-i,_=x-o,(_>0||v)&&(b=++d.frame,f=x-d.time*1e3,d.time=x=x/1e3,o+=_+(_>=s?0:s-_),S=1),v||(l=c(p)),S)for(h=0;h<a.length;h++)a[h](x,f,b,g)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(g){return f/(1e3/(g||60))},wake:function(){tx&&(!fh&&xh()&&(jn=fh=window,wh=jn.document||{},Yt.gsap=gt,(jn.gsapVersions||(jn.gsapVersions=[])).push(gt.version),nx(Xc||jn.GreenSockGlobals||!jn.gsap&&jn||{}),yx.forEach(xx)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(g){return setTimeout(g,o-d.time*1e3+1|0)},Na=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Na=0,c=Pa},lagSmoothing:function(g,y){e=g||1/0,t=Math.min(y||33,e)},fps:function(g){s=1e3/(g||240),o=d.time*1e3+s},add:function(g,y,v){var _=y?function(S,x,b,w){g(S,x,b,w),d.remove(_)}:g;return d.remove(g),a[v?"unshift":"push"](_),to(),_},remove:function(g,y){~(y=a.indexOf(g))&&a.splice(y,1)&&h>=y&&h--},_listeners:a},d})(),to=function(){return!Na&&Ft.wake()},fe={},_A=/^[\d.\-M][\d.\-,\s]/,yA=/["']/g,xA=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),r=i[0],s=1,o=i.length,a,l,c;s<o;s++)l=i[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[r]=isNaN(c)?c.replace(yA,"").trim():+c,r=l.substr(a+1).trim();return t},SA=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<i?e.indexOf(")",i+1):i)},bA=function(e){var t=(e+"").split("("),i=fe[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[xA(t[1])]:SA(e).split(",").map(ox)):fe._CE&&_A.test(e)?fe._CE("",e):i},wA=function(e){return function(t){return 1-e(1-t)}},Br=function(e,t){return e&&(ze(e)?e:fe[e]||bA(e))||t},Gr=function(e,t,i,r){i===void 0&&(i=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:i,easeInOut:r},o;return Et(e,function(a){fe[a]=Yt[a]=s,fe[o=a.toLowerCase()]=i;for(var l in s)fe[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=fe[a+"."+l]=s[l]}),s},wx=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},ah=function n(e,t,i){var r=t>=1?t:1,s=(i||(e?.3:.45))/(t<1?t:1),o=s/dh*(Math.asin(1/r)||0),a=function(u){return u===1?1:r*Math.pow(2,-10*u)*XC((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:wx(a);return s=dh/s,l.config=function(c,u){return n(e,c,u)},l},lh=function n(e,t){t===void 0&&(t=1.70158);var i=function(o){return o?--o*o*((t+1)*o+t)+1:0},r=e==="out"?i:e==="in"?function(s){return 1-i(1-s)}:wx(i);return r.config=function(s){return n(e,s)},r};Et("Linear,Quad,Cubic,Quart,Quint,Strong",function(n,e){var t=e<5?e+1:e;Gr(n+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});fe.Linear.easeNone=fe.none=fe.Linear.easeIn;Gr("Elastic",ah("in"),ah("out"),ah());(function(n,e){var t=1/e,i=2*t,r=2.5*t,s=function(a){return a<t?n*a*a:a<i?n*Math.pow(a-1.5/e,2)+.75:a<r?n*(a-=2.25/e)*a+.9375:n*Math.pow(a-2.625/e,2)+.984375};Gr("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Gr("Expo",function(n){return Math.pow(2,10*(n-1))*n+n*n*n*n*n*n*(1-n)});Gr("Circ",function(n){return-(Qy(1-n*n)-1)});Gr("Sine",function(n){return n===1?1:-$C(n*WC)+1});Gr("Back",lh("in"),lh("out"),lh());fe.SteppedEase=fe.steps=Yt.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,r=e+(t?0:1),s=t?1:0,o=1-we;return function(a){return((r*Da(0,o,a)|0)+s)*i}}};Ra.ease=fe["quad.out"];Et("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(n){return Eh+=n+","+n+"Params,"});var Ih=function(e,t){this.id=qC++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Ch,this.set=t?t.getSetter:su},La=(function(){function n(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,eo(this,+t.duration,1,1),this.data=t.data,Le&&(this._ctx=Le,Le.data.push(this)),Na||Ft.wake()}var e=n.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,eo(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,r){if(to(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(ru(this,i),!s._dp||s.parent||cx(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&Kn(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===we||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),sx(this,i,r)),this},e.time=function(i,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+Xy(this))%(this._dur+this._rDelay)||(i?this._dur:0),r):this._time},e.totalProgress=function(i,r){return arguments.length?this.totalTime(this.totalDuration()*i,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+Xy(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,r):this._repeat?Qs(this._tTime,s)+1:1},e.timeScale=function(i,r){if(!arguments.length)return this._rts===-we?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?Kc(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-we?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(Da(-Math.abs(this._delay),a,s),r!==!1),iu(this),iA(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{to(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==we,o;if(s)for(this._tTime-=we,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=r+we){s=!1;break}o=o._next}this.totalTime(r,s)}return this},e.startTime=function(i){if(arguments.length){this._start=Ue(i);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&Kn(r,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(Dt(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var r=this.parent||this._dp;return r?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Kc(r.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=QC);var r=ct;return ct=i,Ah(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),ct=r,this},e.globalTime=function(i){for(var r=this,s=arguments.length?i:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,Yy(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var r=this._time;return this._rDelay=i,Yy(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,r){return this.totalTime(dn(this,i),Dt(r))},e.restart=function(i,r){return this.play().totalTime(i?-this._delay:0,Dt(r)),this._dur||(this._zTime=-we),this},e.play=function(i,r){return i!=null&&this.seek(i,r),this.reversed(!1).paused(!1)},e.reverse=function(i,r){return i!=null&&this.seek(i||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(i,r){return i!=null&&this.seek(i,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-we:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-we,this},e.isActive=function(){var i=this.parent||this._dp,r=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=r&&s<this.endTime(!0)-we)},e.eventCallback=function(i,r,s){var o=this.vars;return arguments.length>1?(r?(o[i]=r,s&&(o[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=r)):delete o[i],this):o[i]},e.then=function(i){var r=this,s=r._prom;return new Promise(function(o){var a=ze(i)?i:ax,l=function(){var u=r.then;r.then=null,s&&s(),ze(a)&&(a=a(r))&&(a.then||a===r)&&(r.then=u),o(a),r.then=u};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){Ma(this)},n})();jt(La.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-we,_prom:0,_ps:!1,_rts:1});var pt=(function(n){Jy(e,n);function e(i,r){var s;return i===void 0&&(i={}),s=n.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=Dt(i.sortChildren),ke&&Kn(i.parent||ke,gi(s),r),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&ux(gi(s),i.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,o){return Ca(0,arguments,this),this},t.from=function(r,s,o){return Ca(1,arguments,this),this},t.fromTo=function(r,s,o,a){return Ca(2,arguments,this),this},t.set=function(r,s,o){return s.duration=0,s.parent=this,Ta(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Xe(r,s,dn(this,o),1),this},t.call=function(r,s,o){return Kn(this,Xe.delayedCall(0,r,s),o)},t.staggerTo=function(r,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new Xe(r,o,dn(this,l)),this},t.staggerFrom=function(r,s,o,a,l,c,u){return o.runBackwards=1,Ta(o).immediateRender=Dt(o.immediateRender),this.staggerTo(r,s,o,a,l,c,u)},t.staggerFromTo=function(r,s,o,a,l,c,u,d){return a.startAt=o,Ta(a).immediateRender=Dt(a.immediateRender),this.staggerTo(r,s,a,l,c,u,d)},t.render=function(r,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:Ue(r),d=this._zTime<0!=r<0&&(this._initted||!c),f,h,m,p,g,y,v,_,S,x,b,w;if(this!==ke&&u>l&&r>=0&&(u=l),u!==this._tTime||o||d){if(a!==this._time&&c&&(u+=this._time-a,r+=this._time-a),f=u,S=this._start,_=this._ts,y=!_,d&&(c||(a=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(b=this._yoyo,g=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(g*100+r,s,o);if(f=Ue(u%g),u===l?(p=this._repeat,f=c):(x=Ue(u/g),p=~~x,p&&p===x&&(f=c,p--),f>c&&(f=c)),x=Qs(this._tTime,g),!a&&this._tTime&&x!==p&&this._tTime-x*g-this._dur<=0&&(x=p),b&&p&1&&(f=c-f,w=1),p!==x&&!this._lock){var M=b&&x&1,T=M===(b&&p&1);if(p<x&&(M=!M),a=M?0:u%c?c:u,this._lock=1,this.render(a||(w?0:Ue(p*g)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&Xt(this,"onRepeat"),this.vars.repeatRefresh&&!w&&(this.invalidate()._lock=1,x=p),a&&a!==this._time||y!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,T&&(this._lock=2,a=M?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!w&&this.invalidate()),this._lock=0,!this._ts&&!y)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=aA(this,Ue(a),Ue(f)),v&&(u-=f-(f=v._start))),this._tTime=u,this._time=f,this._act=!!_,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,a=0),!a&&u&&c&&!s&&!x&&(Xt(this,"onStart"),this._tTime!==u))return this;if(f>=a&&r>=0)for(h=this._first;h;){if(m=h._next,(h._act||f>=h._start)&&h._ts&&v!==h){if(h.parent!==this)return this.render(r,s,o);if(h.render(h._ts>0?(f-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(f-h._start)*h._ts,s,o),f!==this._time||!this._ts&&!y){v=0,m&&(u+=this._zTime=-we);break}}h=m}else{h=this._last;for(var C=r<0?r:f;h;){if(m=h._prev,(h._act||C<=h._end)&&h._ts&&v!==h){if(h.parent!==this)return this.render(r,s,o);if(h.render(h._ts>0?(C-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(C-h._start)*h._ts,s,o||ct&&Ah(h)),f!==this._time||!this._ts&&!y){v=0,m&&(u+=this._zTime=C?-we:we);break}}h=m}}if(v&&!s&&(this.pause(),v.render(f>=a?0:-we)._zTime=f>=a?1:-1,this._ts))return this._start=S,iu(this),this.render(r,s,o);this._onUpdate&&!s&&Xt(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(S===this._start||Math.abs(_)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&ji(this,1),!s&&!(r<0&&!a)&&(u||a||!l)&&(Xt(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var o=this;if(_i(s)||(s=dn(this,s,r)),!(r instanceof La)){if(mt(r))return r.forEach(function(a){return o.add(a,s)}),this;if(Ze(r))return this.addLabel(r,s);if(ze(r))r=Xe.delayedCall(0,r);else return this}return this!==r?Kn(this,r,s):this},t.getChildren=function(r,s,o,a){r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-fn);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Xe?s&&l.push(c):(o&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===r)return s[o]},t.remove=function(r){return Ze(r)?this.removeLabel(r):ze(r)?this.killTweensOf(r):(r.parent===this&&nu(this,r),r===this._recent&&(this._recent=this._last),kr(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ue(Ft.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),n.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=dn(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,o){var a=Xe.delayedCall(0,s||Pa,o);return a.data="isPause",this._hasPause=1,Kn(this,a,dn(this,r))},t.removePause=function(r){var s=this._first;for(r=dn(this,r);s;)s._start===r&&s.data==="isPause"&&ji(s),s=s._next},t.killTweensOf=function(r,s,o){for(var a=this.getTweensOf(r,o),l=a.length;l--;)$i!==a[l]&&a[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var o=[],a=hn(r),l=this._first,c=_i(s),u;l;)l instanceof Xe?eA(l._targets,a)&&(c?(!$i||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(r,s){s=s||{};var o=this,a=dn(o,r),l=s,c=l.startAt,u=l.onStart,d=l.onStartParams,f=l.immediateRender,h,m=Xe.to(o,jt({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||we,onStart:function(){if(o.pause(),!h){var g=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());m._dur!==g&&eo(m,g,0,1).render(m._time,!0,!0),h=1}u&&u.apply(m,d||[])}},s));return f?m.render(0):m},t.tweenFromTo=function(r,s,o){return this.tweenTo(s,jt({startAt:{time:dn(this,r)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),jy(this,dn(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),jy(this,dn(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+we)},t.shiftChildren=function(r,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(r=Ue(r);a;)a._start>=o&&(a._start+=r,a._end+=r),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=r);return kr(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return n.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),kr(this)},t.totalDuration=function(r){var s=0,o=this,a=o._last,l=fn,c,u,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Kn(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=Ue(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;eo(o,o===ke&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(r){if(ke._ts&&(sx(ke,Kc(r,ke)),rx=Ft.frame),Ft.frame>=qy){qy+=Ot.autoSleep||120;var s=ke._first;if((!s||!s._ts)&&Ot.autoSleep&&Ft._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Ft.sleep()}}},e})(La);jt(pt.prototype,{_lock:0,_hasPause:0,_forcing:0});var MA=function(e,t,i,r,s,o,a){var l=new Tt(this._pt,e,t,0,1,Dh,null,s),c=0,u=0,d,f,h,m,p,g,y,v;for(l.b=i,l.e=r,i+="",r+="",(y=~r.indexOf("random("))&&(r=no(r)),o&&(v=[i,r],o(v,e,t),i=v[0],r=v[1]),f=i.match(rh)||[];d=rh.exec(r);)m=d[0],p=r.substring(c,d.index),h?h=(h+1)%5:p.substr(-5)==="rgba("&&(h=1),m!==f[u++]&&(g=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:p||u===1?p:",",s:g,c:m.charAt(1)==="="?Hr(g,m)-g:parseFloat(m)-g,m:h&&h<4?Math.round:0},c=rh.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=a,(bh.test(r)||y)&&(l.e=0),this._pt=l,l},Ph=function(e,t,i,r,s,o,a,l,c,u){ze(r)&&(r=r(s||0,e,o));var d=e[t],f=i!=="get"?i:ze(d)?c?e[t.indexOf("set")||!ze(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,h=ze(d)?c?RA:Ex:Fh,m;if(Ze(r)&&(~r.indexOf("random(")&&(r=no(r)),r.charAt(1)==="="&&(m=Hr(f,r)+(ut(f)||0),(m||m===0)&&(r=m))),!u||f!==r||_h)return!isNaN(f*r)&&r!==""?(m=new Tt(this._pt,e,t,+f||0,r-(f||0),typeof d=="boolean"?PA:Tx,0,h),c&&(m.fp=c),a&&m.modifier(a,this,e),this._pt=m):(!d&&!(t in e)&&tu(t,r),MA.call(this,e,t,f,r,h,l||Ot.stringFilter,c))},EA=function(e,t,i,r,s){if(ze(e)&&(e=Aa(e,s,t,i,r)),!Zn(e)||e.style&&e.nodeType||mt(e)||ex(e))return Ze(e)?Aa(e,s,t,i,r):e;var o={},a;for(a in e)o[a]=Aa(e[a],s,t,i,r);return o},Nh=function(e,t,i,r,s,o){var a,l,c,u;if(Lt[e]&&(a=new Lt[e]).init(s,a.rawVars?t[e]:EA(t[e],r,s,o,i),i,r,o)!==!1&&(i._pt=l=new Tt(i._pt,s,e,0,1,a.render,a,0,a.priority),i!==Zs))for(c=i._ptLookup[i._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},$i,_h,Lh=function n(e,t,i){var r=e.vars,s=r.ease,o=r.startAt,a=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,d=r.yoyoEase,f=r.keyframes,h=r.autoRevert,m=e._dur,p=e._startAt,g=e._targets,y=e.parent,v=y&&y.data==="nested"?y.vars.targets:g,_=e._overwrite==="auto"&&!yh,S=e.timeline,x=r.easeReverse||d,b,w,M,T,C,R,L,A,E,I,O,P,k;if(S&&(!f||!s)&&(s="none"),e._ease=Br(s,Ra.ease),e._rEase=x&&(Br(x)||e._ease),e._from=!S&&!!r.runBackwards,e._from&&(e.ratio=1),!S||f&&!r.stagger){if(A=g[0]?Yi(g[0]).harness:0,P=A&&r[A.prop],b=jc(r,Mh),p&&(p._zTime<0&&p.progress(1),t<0&&u&&a&&!h?p.render(-1,!0):p.revert(u&&m?Wc:JC),p._lazy=0),o){if(ji(e._startAt=Xe.set(g,jt({data:"isStart",overwrite:!1,parent:y,immediateRender:!0,lazy:!p&&Dt(l),startAt:null,delay:0,onUpdate:c&&function(){return Xt(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(ct||!a&&!h)&&e._startAt.revert(Wc),a&&m&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(u&&m&&!p){if(t&&(a=!1),M=jt({overwrite:!1,data:"isFromStart",lazy:a&&!p&&Dt(l),immediateRender:a,stagger:0,parent:y},b),P&&(M[A.prop]=P),ji(e._startAt=Xe.set(g,M)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(ct?e._startAt.revert(Wc):e._startAt.render(-1,!0)),e._zTime=t,!a)n(e._startAt,we,we);else if(!t)return}for(e._pt=e._ptCache=0,l=m&&Dt(l)||l&&!m,w=0;w<g.length;w++){if(C=g[w],L=C._gsap||Th(g)[w]._gsap,e._ptLookup[w]=I={},hh[L.id]&&Xi.length&&Yc(),O=v===g?w:v.indexOf(C),A&&(E=new A).init(C,P||b,e,O,v)!==!1&&(e._pt=T=new Tt(e._pt,C,E.name,0,1,E.render,E,0,E.priority),E._props.forEach(function(W){I[W]=T}),E.priority&&(R=1)),!A||P)for(M in b)Lt[M]&&(E=Nh(M,b,e,O,C,v))?E.priority&&(R=1):I[M]=T=Ph.call(e,C,M,"get",b[M],O,v,0,r.stringFilter);e._op&&e._op[w]&&e.kill(C,e._op[w]),_&&e._pt&&($i=e,ke.killTweensOf(C,I,e.globalTime(t)),k=!e.parent,$i=0),e._pt&&l&&(hh[L.id]=1)}R&&Uh(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!k,f&&t<=0&&S.render(fn,!0,!0)},TA=function(e,t,i,r,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,d,f,h;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,h=e._targets.length;h--;){if(u=f[h][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return _h=1,e.vars[t]="+=0",Lh(e,a),_h=0,l?Ia(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(h=c.length;h--;)d=c[h],u=d._pt||d,u.s=(r||r===0)&&!s?r:u.s+(r||0)+o*u.c,u.c=i-u.s,d.e&&(d.e=He(i)+ut(d.e)),d.b&&(d.b=u.s+ut(d.b))},CA=function(e,t){var i=e[0]?Yi(e[0]).harness:0,r=i&&i.aliases,s,o,a,l;if(!r)return t;s=Js({},t);for(o in r)if(o in s)for(l=r[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},AA=function(e,t,i,r){var s=t.ease||r||"power1.inOut",o,a;if(mt(t))a=i[e]||(i[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},Aa=function(e,t,i,r,s){return ze(e)?e.call(t,i,r,s):Ze(e)&&~e.indexOf("random(")?no(e):e},Jc=Eh+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Mx={};Et(Jc+",id,stagger,delay,duration,paused,scrollTrigger",function(n){return Mx[n]=1});Jc=Jc.split(",");var Xe=(function(n){Jy(e,n);function e(i,r,s,o){var a;typeof r=="number"&&(s.duration=r,r=s,s=null),a=n.call(this,o?r:Ta(r))||this;var l=a.vars,c=l.duration,u=l.delay,d=l.immediateRender,f=l.stagger,h=l.overwrite,m=l.keyframes,p=l.defaults,g=l.scrollTrigger,y=r.parent||ke,v=(mt(i)||ex(i)?_i(i[0]):"length"in r)?[i]:hn(i),_,S,x,b,w,M,T,C;if(a._targets=v.length?Th(v):Ia("GSAP target "+i+" not found. https://gsap.com",!Ot.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=h,m||f||Gc(c)||Gc(u)){r=a.vars;var R=r.easeReverse||r.yoyoEase;if(_=a.timeline=new pt({data:"nested",defaults:p||{},targets:y&&y.data==="nested"?y.vars.targets:v}),_.kill(),_.parent=_._dp=gi(a),_._start=0,f||Gc(c)||Gc(u)){if(b=v.length,T=f&&px(f),Zn(f))for(w in f)~Jc.indexOf(w)&&(C||(C={}),C[w]=f[w]);for(S=0;S<b;S++)x=jc(r,Mx),x.stagger=0,R&&(x.easeReverse=R),C&&Js(x,C),M=v[S],x.duration=+Aa(c,gi(a),S,M,v),x.delay=(+Aa(u,gi(a),S,M,v)||0)-a._delay,!f&&b===1&&x.delay&&(a._delay=u=x.delay,a._start+=u,x.delay=0),_.to(M,x,T?T(S,M,v):0),_._ease=fe.none;_.duration()?c=u=0:a.timeline=0}else if(m){Ta(jt(_.vars.defaults,{ease:"none"})),_._ease=Br(m.ease||r.ease||"none");var L=0,A,E,I;if(mt(m))m.forEach(function(O){return _.to(v,O,">")}),_.duration();else{x={};for(w in m)w==="ease"||w==="easeEach"||AA(w,m[w],x,m.easeEach);for(w in x)for(A=x[w].sort(function(O,P){return O.t-P.t}),L=0,S=0;S<A.length;S++)E=A[S],I={ease:E.e,duration:(E.t-(S?A[S-1].t:0))/100*c},I[w]=E.v,_.to(v,I,L),L+=I.duration;_.duration()<c&&_.to({},{duration:c-_.duration()})}}c||a.duration(c=_.duration())}else a.timeline=0;return h===!0&&!yh&&($i=gi(a),ke.killTweensOf(v),$i=0),Kn(y,gi(a),s),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(d||!c&&!m&&a._start===Ue(y._time)&&Dt(d)&&rA(gi(a))&&y.data!=="nested")&&(a._tTime=-we,a.render(Math.max(0,-u)||0)),g&&ux(gi(a),g),a}var t=e.prototype;return t.render=function(r,s,o){var a=this._time,l=this._tDur,c=this._dur,u=r<0,d=r>l-we&&!u?l:r<we?0:r,f,h,m,p,g,y,v,_;if(!c)oA(this,r,s,o);else if(d!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=d,_=this.timeline,this._repeat){if(p=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(p*100+r,s,o);if(f=Ue(d%p),d===l?(m=this._repeat,f=c):(g=Ue(d/p),m=~~g,m&&m===g?(f=c,m--):f>c&&(f=c)),y=this._yoyo&&m&1,y&&(f=c-f),g=Qs(this._tTime,p),f===a&&!o&&this._initted&&m===g)return this._tTime=d,this;m!==g&&this.vars.repeatRefresh&&!y&&!this._lock&&f!==p&&this._initted&&(this._lock=o=1,this.render(Ue(p*m),!0).invalidate()._lock=0)}if(!this._initted){if(dx(this,u?r:f,o,s,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&m!==g))return this;if(c!==this._dur)return this.render(r,s,o)}if(this._rEase){var S=f<a;if(S!==this._inv){var x=S?a:c-a;this._inv=S,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=x?(S?-1:1)/x:0,this._invScale=S?-this.ratio:1-this.ratio,this._invEase=S?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(f/c);if(this._from&&(this.ratio=v=1-v),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&d&&!s&&!g&&(Xt(this,"onStart"),this._tTime!==d))return this;for(h=this._pt;h;)h.r(v,h.d),h=h._next;_&&_.render(r<0?r:_._dur*_._ease(f/this._dur),s,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&ph(this,r,s,o),Xt(this,"onUpdate")),this._repeat&&m!==g&&this.vars.onRepeat&&!s&&this.parent&&Xt(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&ph(this,r,!0,!0),(r||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&ji(this,1),!s&&!(u&&!a)&&(d||a||y)&&(Xt(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),n.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,o,a,l){Na||Ft.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Lh(this,c),u=this._ease(c/this._dur),TA(this,r,s,o,a,u,c,l)?this.resetTo(r,s,o,a,1):(ru(this,0),this.parent||lx(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Ma(this):this.scrollTrigger&&this.scrollTrigger.kill(!!ct),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,$i&&$i.vars.overwrite!==!0)._first||Ma(this),this.parent&&o!==this.timeline.totalDuration()&&eo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=r?hn(r):a,c=this._ptLookup,u=this._pt,d,f,h,m,p,g,y;if((!s||s==="all")&&nA(a,l))return s==="all"&&(this._pt=0),Ma(this);for(d=this._op=this._op||[],s!=="all"&&(Ze(s)&&(p={},Et(s,function(v){return p[v]=1}),s=p),s=CA(a,s)),y=a.length;y--;)if(~l.indexOf(a[y])){f=c[y],s==="all"?(d[y]=s,m=f,h={}):(h=d[y]=d[y]||{},m=s);for(p in m)g=f&&f[p],g&&((!("kill"in g.d)||g.d.kill(p)===!0)&&nu(this,g,"_pt"),delete f[p]),h!=="all"&&(h[p]=1)}return this._initted&&!this._pt&&u&&Ma(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return Ca(1,arguments)},e.delayedCall=function(r,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(r,s,o){return Ca(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,o){return ke.killTweensOf(r,s,o)},e})(La);jt(Xe.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Et("staggerTo,staggerFrom,staggerFromTo",function(n){Xe[n]=function(){var e=new pt,t=mh.call(arguments,0);return t.splice(n==="staggerFromTo"?5:4,0,0),e[n].apply(e,t)}});var Fh=function(e,t,i){return e[t]=i},Ex=function(e,t,i){return e[t](i)},RA=function(e,t,i,r){return e[t](r.fp,i)},IA=function(e,t,i){return e.setAttribute(t,i)},su=function(e,t){return ze(e[t])?Ex:eu(e[t])&&e.setAttribute?IA:Fh},Tx=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},PA=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Dh=function(e,t){var i=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;i;)r=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+r,i=i._next;r+=t.c}t.set(t.t,t.p,r,t)},Oh=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},NA=function(e,t,i,r){for(var s=this._pt,o;s;)o=s._next,s.p===r&&s.modifier(e,t,i),s=o},LA=function(e){for(var t=this._pt,i,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?nu(this,t,"_pt"):t.dep||(i=1),t=r;return!i},FA=function(e,t,i,r){r.mSet(e,t,r.m.call(r.tween,i,r.mt),r)},Uh=function(e){for(var t=e._pt,i,r,s,o;t;){for(i=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:o)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:o=t,t=i}e._pt=s},Tt=(function(){function n(t,i,r,s,o,a,l,c,u){this.t=i,this.s=s,this.c=o,this.p=r,this.r=a||Tx,this.d=l||this,this.set=c||Fh,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=n.prototype;return e.modifier=function(i,r,s){this.mSet=this.mSet||this.set,this.set=FA,this.m=i,this.mt=s,this.tween=r},n})();Et(Eh+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(n){return Mh[n]=1});Yt.TweenMax=Yt.TweenLite=Xe;Yt.TimelineLite=Yt.TimelineMax=pt;ke=new pt({sortChildren:!1,defaults:Ra,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Ot.stringFilter=Rh;var Vr=[],$c={},DA=[],Zy=0,OA=0,ch=function(e){return($c[e]||DA).map(function(t){return t()})},Fa=function(){var e=Date.now(),t=[];e-Zy>2&&(ch("matchMediaInit"),Vr.forEach(function(i){var r=i.queries,s=i.conditions,o,a,l,c;for(a in r)o=jn.matchMedia(r[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(i.revert(),l&&t.push(i))}),ch("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(r){return i.add(null,r)})}),Zy=e,ch("matchMedia"))},Cx=(function(){function n(t,i){this.selector=i&&gh(i),this.data=[],this._r=[],this.isReverted=!1,this.id=OA++,t&&this.add(t)}var e=n.prototype;return e.add=function(i,r,s){ze(i)&&(s=r,r=i,i=ze);var o=this,a=function(){var c=Le,u=o.selector,d;return c&&c!==o&&c.data.push(o),s&&(o.selector=gh(s)),Le=o,d=r.apply(o,arguments),ze(d)&&o._r.push(d),Le=c,o.selector=u,o.isReverted=!1,d};return o.last=a,i===ze?a(o,function(l){return o.add(null,l)}):i?o[i]=a:a},e.ignore=function(i){var r=Le;Le=null,i(this),Le=r},e.getTweens=function(){var i=[];return this.data.forEach(function(r){return r instanceof n?i.push.apply(i,r.getTweens()):r instanceof Xe&&!(r.parent&&r.parent.data==="nested")&&i.push(r)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,r){var s=this;if(i?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(i)}),l=s.data.length;l--;)c=s.data[l],c instanceof pt?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Xe)&&c.revert&&c.revert(i);s._r.forEach(function(u){return u(i,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),r){for(var o=Vr.length;o--;)Vr[o].id===this.id&&Vr.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Fa):a.removeEventListener("change",Fa)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},n})(),UA=(function(){function n(t){this.contexts=[],this.scope=t,Le&&Le.data.push(this)}var e=n.prototype;return e.add=function(i,r,s){Zn(i)||(i={matches:i});var o=new Cx(0,s||this.scope),a=o.conditions={},l,c,u;Le&&!o.selector&&(o.selector=Le.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=i;for(c in i)c==="all"?u=1:(l=jn.matchMedia(i[c]),l&&(Vr.indexOf(o)<0&&Vr.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Fa):l.addEventListener("change",Fa),(o._mqs||(o._mqs=[])).push(l)));return u&&r(o,function(d){return o.add(null,d)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(r){return r.kill(i,!0)})},n})(),Qc={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(r){return xx(r)})},timeline:function(e){return new pt(e)},getTweensOf:function(e,t){return ke.getTweensOf(e,t)},getProperty:function(e,t,i,r){Ze(e)&&(e=hn(e)[0]);var s=Yi(e||{}).get,o=i?ax:ox;return i==="native"&&(i=""),e&&(t?o((Lt[t]&&Lt[t].get||s)(e,t,i,r)):function(a,l,c){return o((Lt[a]&&Lt[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,i){if(e=hn(e),e.length>1){var r=e.map(function(u){return gt.quickSetter(u,t,i)}),s=r.length;return function(u){for(var d=s;d--;)r[d](u)}}e=e[0]||{};var o=Lt[t],a=Yi(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var d=new o;Zs._pt=0,d.init(e,i?u+i:u,Zs,0,[e]),d.render(1,d),Zs._pt&&Oh(1,Zs)}:a.set(e,l);return o?c:function(u){return c(e,l,i?u+i:u,a,1)}},quickTo:function(e,t,i){var r,s=gt.to(e,jt((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),i||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return ke.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Br(e.ease,Ra.ease)),$y(Ra,e||{})},config:function(e){return $y(Ot,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,r=e.plugins,s=e.defaults,o=e.extendTimeline;(r||"").split(",").forEach(function(a){return a&&!Lt[a]&&!Yt[a]&&Ia(t+" effect requires "+a+" plugin.")}),sh[t]=function(a,l,c){return i(hn(a),jt(l||{},s),c)},o&&(pt.prototype[t]=function(a,l,c){return this.add(sh[t](a,Zn(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){fe[e]=Br(t)},parseEase:function(e,t){return arguments.length?Br(e,t):fe},getById:function(e){return ke.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new pt(e),r,s;for(i.smoothChildTiming=Dt(e.smoothChildTiming),ke.remove(i),i._dp=0,i._time=i._tTime=ke._time,r=ke._first;r;)s=r._next,(t||!(!r._dur&&r instanceof Xe&&r.vars.onComplete===r._targets[0]))&&Kn(i,r,r._start-r._delay),r=s;return Kn(ke,i,0),i},context:function(e,t){return e?new Cx(e,t):Le},matchMedia:function(e){return new UA(e)},matchMediaRefresh:function(){return Vr.forEach(function(e){var t=e.conditions,i,r;for(r in t)t[r]&&(t[r]=!1,i=1);i&&e.revert()})||Fa()},addEventListener:function(e,t){var i=$c[e]||($c[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=$c[e],r=i&&i.indexOf(t);r>=0&&i.splice(r,1)},utils:{wrap:pA,wrapYoyo:mA,distribute:px,random:gx,snap:mx,normalize:hA,getUnit:ut,clamp:cA,splitColor:Sx,toArray:hn,selector:gh,mapRange:_x,pipe:dA,unitize:fA,interpolate:gA,shuffle:hx},install:nx,effects:sh,ticker:Ft,updateRoot:pt.updateRoot,plugins:Lt,globalTimeline:ke,core:{PropTween:Tt,globals:ix,Tween:Xe,Timeline:pt,Animation:La,getCache:Yi,_removeLinkedListItem:nu,reverting:function(){return ct},context:function(e){return e&&Le&&(Le.data.push(e),e._ctx=Le),Le},suppressOverwrites:function(e){return yh=e}}};Et("to,from,fromTo,delayedCall,set,killTweensOf",function(n){return Qc[n]=Xe[n]});Ft.add(pt.updateRoot);Zs=Qc.to({},{duration:0});var kA=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},BA=function(e,t){var i=e._targets,r,s,o;for(r in t)for(s=i.length;s--;)o=e._ptLookup[s][r],o&&(o=o.d)&&(o._pt&&(o=kA(o,r)),o&&o.modifier&&o.modifier(t[r],e,i[s],r))},uh=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,o){o._onInit=function(a){var l,c;if(Ze(s)&&(l={},Et(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}BA(a,s)}}}},gt=Qc.registerPlugin({name:"attr",init:function(e,t,i,r,s){var o,a,l;this.tween=i;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],r,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var i=t._pt;i;)ct?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},uh("roundProps",vh),uh("modifiers"),uh("snap",mx))||Qc;Xe.version=pt.version=gt.version="3.15.1";tx=1;xh()&&to();var VA=fe.Power0,zA=fe.Power1,HA=fe.Power2,GA=fe.Power3,WA=fe.Power4,qA=fe.Linear,$A=fe.Quad,XA=fe.Cubic,YA=fe.Quart,jA=fe.Quint,KA=fe.Strong,ZA=fe.Elastic,JA=fe.Back,QA=fe.SteppedEase,eR=fe.Bounce,tR=fe.Sine,nR=fe.Expo,iR=fe.Circ;var Ax,Zi,ro,Gh,Xr,rR,Rx,Wh,sR=function(){return typeof window<"u"},xi={},$r=180/Math.PI,so=Math.PI/180,io=Math.atan2,Ix=1e8,qh=/([A-Z])/g,oR=/(left|right|width|margin|padding|x)/i,aR=/[\s,\(]\S/,Jn={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Bh=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},lR=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},cR=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},uR=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},dR=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},kx=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Bx=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},fR=function(e,t,i){return e.style[t]=i},hR=function(e,t,i){return e.style.setProperty(t,i)},pR=function(e,t,i){return e._gsap[t]=i},mR=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},gR=function(e,t,i,r,s){var o=e._gsap;o.scaleX=o.scaleY=i,o.renderTransform(s,o)},vR=function(e,t,i,r,s){var o=e._gsap;o[t]=i,o.renderTransform(s,o)},Be="transform",Ut=Be+"Origin",_R=function n(e,t){var i=this,r=this.target,s=r.style,o=r._gsap;if(e in xi&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Jn[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return i.tfm[a]=yi(r,a)}):this.tfm[e]=o.x?o[e]:yi(r,e),e===Ut&&(this.tfm.zOrigin=o.zOrigin);else return Jn.transform.split(",").forEach(function(a){return n.call(i,a,t)});if(this.props.indexOf(Be)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(Ut,t,"")),e=Be}(s||t)&&this.props.push(e,t,s[e])},Vx=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},yR=function(){var e=this.props,t=this.target,i=t.style,r=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?i[e[s]]=e[s+2]:i.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(qh,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Wh(),(!s||!s.isStart)&&!i[Be]&&(Vx(i),r.zOrigin&&i[Ut]&&(i[Ut]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},zx=function(e,t){var i={target:e,props:[],revert:yR,save:_R};return e._gsap||gt.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return i.save(r)}),i},Hx,Vh=function(e,t){var i=Zi.createElementNS?Zi.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Zi.createElement(e);return i&&i.style?i:Zi.createElement(e)},Kt=function n(e,t,i){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(qh,"-$1").toLowerCase())||r.getPropertyValue(t)||!i&&n(e,oo(t)||t,1)||""},Px="O,Moz,ms,Ms,Webkit".split(","),oo=function(e,t,i){var r=t||Xr,s=r.style,o=5;if(e in s&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Px[o]+e in s););return o<0?null:(o===3?"ms":o>=0?Px[o]:"")+e},zh=function(){sR()&&window.document&&(Ax=window,Zi=Ax.document,ro=Zi.documentElement,Xr=Vh("div")||{style:{}},rR=Vh("div"),Be=oo(Be),Ut=Be+"Origin",Xr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Hx=!!oo("perspective"),Wh=gt.core.reverting,Gh=1)},Nx=function(e){var t=e.ownerSVGElement,i=Vh("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",i.appendChild(r),ro.appendChild(i);try{s=r.getBBox()}catch{}return i.removeChild(r),ro.removeChild(i),s},Lx=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},Gx=function(e){var t,i;try{t=e.getBBox()}catch{t=Nx(e),i=1}return t&&(t.width||t.height)||i||(t=Nx(e)),t&&!t.width&&!t.x&&!t.y?{x:+Lx(e,["x","cx","x1"])||0,y:+Lx(e,["y","cy","y1"])||0,width:0,height:0}:t},Wx=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Gx(e))},Qi=function(e,t){if(t){var i=e.style,r;t in xi&&t!==Ut&&(t=Be),i.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(r==="--"?t:t.replace(qh,"-$1").toLowerCase())):i.removeAttribute(t)}},Ji=function(e,t,i,r,s,o){var a=new Tt(e._pt,t,i,0,1,o?Bx:kx);return e._pt=a,a.b=r,a.e=s,e._props.push(i),a},Fx={deg:1,rad:1,turn:1},xR={grid:1,flex:1},er=function n(e,t,i,r){var s=parseFloat(i)||0,o=(i+"").trim().substr((s+"").length)||"px",a=Xr.style,l=oR.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,f=r==="px",h=r==="%",m,p,g,y;if(r===o||!s||Fx[r]||Fx[o])return s;if(o!=="px"&&!f&&(s=n(e,t,i,"px")),y=e.getCTM&&Wx(e),(h||o==="%")&&(xi[t]||~t.indexOf("adius")))return m=y?e.getBBox()[l?"width":"height"]:e[u],He(h?s/m*d:s/100*m);if(a[l?"width":"height"]=d+(f?o:r),p=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!c?e:e.parentNode,y&&(p=(e.ownerSVGElement||{}).parentNode),(!p||p===Zi||!p.appendChild)&&(p=Zi.body),g=p._gsap,g&&h&&g.width&&l&&g.time===Ft.time&&!g.uncache)return He(s/g.width*d);if(h&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=d+r,m=e[u],v?e.style[t]=v:Qi(e,t)}else(h||o==="%")&&!xR[Kt(p,"display")]&&(a.position=Kt(e,"position")),p===e&&(a.position="static"),p.appendChild(Xr),m=Xr[u],p.removeChild(Xr),a.position="absolute";return l&&h&&(g=Yi(p),g.time=Ft.time,g.width=p[u]),He(f?m*s/d:m&&s?d/m*s:0)},yi=function(e,t,i,r){var s;return Gh||zh(),t in Jn&&t!=="transform"&&(t=Jn[t],~t.indexOf(",")&&(t=t.split(",")[0])),xi[t]&&t!=="transform"?(s=ka(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:au(Kt(e,Ut))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=ou[t]&&ou[t](e,t,i)||Kt(e,t)||Ch(e,t)||(t==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?er(e,t,s,i)+i:s},SR=function(e,t,i,r){if(!i||i==="none"){var s=oo(t,e,1),o=s&&Kt(e,s,1);o&&o!==i?(t=s,i=o):t==="borderColor"&&(i=Kt(e,"borderTopColor"))}var a=new Tt(this._pt,e.style,t,0,1,Dh),l=0,c=0,u,d,f,h,m,p,g,y,v,_,S,x;if(a.b=i,a.e=r,i+="",r+="",r.substring(0,6)==="var(--"&&(r=Kt(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(p=e.style[t],e.style[t]=r,r=Kt(e,t)||r,p?e.style[t]=p:Qi(e,t)),u=[i,r],Rh(u),i=u[0],r=u[1],f=i.match(zr)||[],x=r.match(zr)||[],x.length){for(;d=zr.exec(r);)g=d[0],v=r.substring(l,d.index),m?m=(m+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(m=1),g!==(p=f[c++]||"")&&(h=parseFloat(p)||0,S=p.substr((h+"").length),g.charAt(1)==="="&&(g=Hr(h,g)+S),y=parseFloat(g),_=g.substr((y+"").length),l=zr.lastIndex-_.length,_||(_=_||Ot.units[t]||S,l===r.length&&(r+=_,a.e+=_)),S!==_&&(h=er(e,t,p,_)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:h,c:y-h,m:m&&m<4||t==="zIndex"?Math.round:0});a.c=l<r.length?r.substring(l,r.length):""}else a.r=t==="display"&&r==="none"?Bx:kx;return bh.test(r)&&(a.e=0),this._pt=a,a},Dx={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},bR=function(e){var t=e.split(" "),i=t[0],r=t[1]||"50%";return(i==="top"||i==="bottom"||r==="left"||r==="right")&&(e=i,i=r,r=e),t[0]=Dx[i]||i,t[1]=Dx[r]||r,t.join(" ")},wR=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,r=i.style,s=t.u,o=i._gsap,a,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],xi[a]&&(l=1,a=a==="transformOrigin"?Ut:Be),Qi(i,a);l&&(Qi(i,Be),o&&(o.svg&&i.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",ka(i,1),o.uncache=1,Vx(r)))}},ou={clearProps:function(e,t,i,r,s){if(s.data!=="isFromStart"){var o=e._pt=new Tt(e._pt,t,i,0,0,wR);return o.u=r,o.pr=-10,o.tween=s,e._props.push(i),1}}},Ua=[1,0,0,1,0,0],qx={},$x=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Ox=function(e){var t=Kt(e,Be);return $x(t)?Ua:t.substr(7).match(Sh).map(He)},$h=function(e,t){var i=e._gsap||Yi(e),r=e.style,s=Ox(e),o,a,l,c;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Ua:s):(s===Ua&&!e.offsetParent&&e!==ro&&!i.svg&&(l=r.display,r.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,ro.appendChild(e)),s=Ox(e),l?r.display=l:Qi(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):ro.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Hh=function(e,t,i,r,s,o){var a=e._gsap,l=s||$h(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,d=a.xOffset||0,f=a.yOffset||0,h=l[0],m=l[1],p=l[2],g=l[3],y=l[4],v=l[5],_=t.split(" "),S=parseFloat(_[0])||0,x=parseFloat(_[1])||0,b,w,M,T;i?l!==Ua&&(w=h*g-m*p)&&(M=S*(g/w)+x*(-p/w)+(p*v-g*y)/w,T=S*(-m/w)+x*(h/w)-(h*v-m*y)/w,S=M,x=T):(b=Gx(e),S=b.x+(~_[0].indexOf("%")?S/100*b.width:S),x=b.y+(~(_[1]||_[0]).indexOf("%")?x/100*b.height:x)),r||r!==!1&&a.smooth?(y=S-c,v=x-u,a.xOffset=d+(y*h+v*p)-y,a.yOffset=f+(y*m+v*g)-v):a.xOffset=a.yOffset=0,a.xOrigin=S,a.yOrigin=x,a.smooth=!!r,a.origin=t,a.originIsAbsolute=!!i,e.style[Ut]="0px 0px",o&&(Ji(o,a,"xOrigin",c,S),Ji(o,a,"yOrigin",u,x),Ji(o,a,"xOffset",d,a.xOffset),Ji(o,a,"yOffset",f,a.yOffset)),e.setAttribute("data-svg-origin",S+" "+x)},ka=function(e,t){var i=e._gsap||new Ih(e);if("x"in i&&!t&&!i.uncache)return i;var r=e.style,s=i.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=Kt(e,Ut)||"0",u,d,f,h,m,p,g,y,v,_,S,x,b,w,M,T,C,R,L,A,E,I,O,P,k,W,$,V,G,j,Y,U;return u=d=f=p=g=y=v=_=S=0,h=m=1,i.svg=!!(e.getCTM&&Wx(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[Be]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Be]!=="none"?l[Be]:"")),r.scale=r.rotate=r.translate="none"),w=$h(e,i.svg),i.svg&&(i.uncache?(k=e.getBBox(),c=i.xOrigin-k.x+"px "+(i.yOrigin-k.y)+"px",P=""):P=!t&&e.getAttribute("data-svg-origin"),Hh(e,P||c,!!P||i.originIsAbsolute,i.smooth!==!1,w)),x=i.xOrigin||0,b=i.yOrigin||0,w!==Ua&&(R=w[0],L=w[1],A=w[2],E=w[3],u=I=w[4],d=O=w[5],w.length===6?(h=Math.sqrt(R*R+L*L),m=Math.sqrt(E*E+A*A),p=R||L?io(L,R)*$r:0,v=A||E?io(A,E)*$r+p:0,v&&(m*=Math.abs(Math.cos(v*so))),i.svg&&(u-=x-(x*R+b*A),d-=b-(x*L+b*E))):(U=w[6],j=w[7],$=w[8],V=w[9],G=w[10],Y=w[11],u=w[12],d=w[13],f=w[14],M=io(U,G),g=M*$r,M&&(T=Math.cos(-M),C=Math.sin(-M),P=I*T+$*C,k=O*T+V*C,W=U*T+G*C,$=I*-C+$*T,V=O*-C+V*T,G=U*-C+G*T,Y=j*-C+Y*T,I=P,O=k,U=W),M=io(-A,G),y=M*$r,M&&(T=Math.cos(-M),C=Math.sin(-M),P=R*T-$*C,k=L*T-V*C,W=A*T-G*C,Y=E*C+Y*T,R=P,L=k,A=W),M=io(L,R),p=M*$r,M&&(T=Math.cos(M),C=Math.sin(M),P=R*T+L*C,k=I*T+O*C,L=L*T-R*C,O=O*T-I*C,R=P,I=k),g&&Math.abs(g)+Math.abs(p)>359.9&&(g=p=0,y=180-y),h=He(Math.sqrt(R*R+L*L+A*A)),m=He(Math.sqrt(O*O+U*U)),M=io(I,O),v=Math.abs(M)>2e-4?M*$r:0,S=Y?1/(Y<0?-Y:Y):0),i.svg&&(P=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!$x(Kt(e,Be)),P&&e.setAttribute("transform",P))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(h*=-1,v+=p<=0?180:-180,p+=p<=0?180:-180):(m*=-1,v+=v<=0?180:-180)),t=t||i.uncache,i.x=u-((i.xPercent=u&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+o,i.y=d-((i.yPercent=d&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+o,i.z=f+o,i.scaleX=He(h),i.scaleY=He(m),i.rotation=He(p)+a,i.rotationX=He(g)+a,i.rotationY=He(y)+a,i.skewX=v+a,i.skewY=_+a,i.transformPerspective=S+o,(i.zOrigin=parseFloat(c.split(" ")[2])||!t&&i.zOrigin||0)&&(r[Ut]=au(c)),i.xOffset=i.yOffset=0,i.force3D=Ot.force3D,i.renderTransform=i.svg?ER:Hx?Xx:MR,i.uncache=0,i},au=function(e){return(e=e.split(" "))[0]+" "+e[1]},kh=function(e,t,i){var r=ut(t);return He(parseFloat(t)+parseFloat(er(e,"x",i+"px",r)))+r},MR=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Xx(e,t)},Wr="0deg",Oa="0px",qr=") ",Xx=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.z,c=i.rotation,u=i.rotationY,d=i.rotationX,f=i.skewX,h=i.skewY,m=i.scaleX,p=i.scaleY,g=i.transformPerspective,y=i.force3D,v=i.target,_=i.zOrigin,S="",x=y==="auto"&&e&&e!==1||y===!0;if(_&&(d!==Wr||u!==Wr)){var b=parseFloat(u)*so,w=Math.sin(b),M=Math.cos(b),T;b=parseFloat(d)*so,T=Math.cos(b),o=kh(v,o,w*T*-_),a=kh(v,a,-Math.sin(b)*-_),l=kh(v,l,M*T*-_+_)}g!==Oa&&(S+="perspective("+g+qr),(r||s)&&(S+="translate("+r+"%, "+s+"%) "),(x||o!==Oa||a!==Oa||l!==Oa)&&(S+=l!==Oa||x?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+qr),c!==Wr&&(S+="rotate("+c+qr),u!==Wr&&(S+="rotateY("+u+qr),d!==Wr&&(S+="rotateX("+d+qr),(f!==Wr||h!==Wr)&&(S+="skew("+f+", "+h+qr),(m!==1||p!==1)&&(S+="scale("+m+", "+p+qr),v.style[Be]=S||"translate(0, 0)"},ER=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.rotation,c=i.skewX,u=i.skewY,d=i.scaleX,f=i.scaleY,h=i.target,m=i.xOrigin,p=i.yOrigin,g=i.xOffset,y=i.yOffset,v=i.forceCSS,_=parseFloat(o),S=parseFloat(a),x,b,w,M,T;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=so,c*=so,x=Math.cos(l)*d,b=Math.sin(l)*d,w=Math.sin(l-c)*-f,M=Math.cos(l-c)*f,c&&(u*=so,T=Math.tan(c-u),T=Math.sqrt(1+T*T),w*=T,M*=T,u&&(T=Math.tan(u),T=Math.sqrt(1+T*T),x*=T,b*=T)),x=He(x),b=He(b),w=He(w),M=He(M)):(x=d,M=f,b=w=0),(_&&!~(o+"").indexOf("px")||S&&!~(a+"").indexOf("px"))&&(_=er(h,"x",o,"px"),S=er(h,"y",a,"px")),(m||p||g||y)&&(_=He(_+m-(m*x+p*w)+g),S=He(S+p-(m*b+p*M)+y)),(r||s)&&(T=h.getBBox(),_=He(_+r/100*T.width),S=He(S+s/100*T.height)),T="matrix("+x+","+b+","+w+","+M+","+_+","+S+")",h.setAttribute("transform",T),v&&(h.style[Be]=T)},TR=function(e,t,i,r,s){var o=360,a=Ze(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?$r:1),c=l-r,u=r+c+"deg",d,f;return a&&(d=s.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*Ix)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*Ix)%o-~~(c/o)*o)),e._pt=f=new Tt(e._pt,t,i,r,c,lR),f.e=u,f.u="deg",e._props.push(i),f},Ux=function(e,t){for(var i in t)e[i]=t[i];return e},CR=function(e,t,i){var r=Ux({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,l,c,u,d,f,h,m;r.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),o[Be]=t,a=ka(i,1),Qi(i,Be),i.setAttribute("transform",c)):(c=getComputedStyle(i)[Be],o[Be]=t,a=ka(i,1),o[Be]=c);for(l in xi)c=r[l],u=a[l],c!==u&&s.indexOf(l)<0&&(h=ut(c),m=ut(u),d=h!==m?er(i,l,c,m):parseFloat(c),f=parseFloat(u),e._pt=new Tt(e._pt,a,l,d,f-d,Bh),e._pt.u=m||0,e._props.push(l));Ux(a,r)};Et("padding,margin,Width,Radius",function(n,e){var t="Top",i="Right",r="Bottom",s="Left",o=(e<3?[t,i,r,s]:[t+s,t+i,r+i,r+s]).map(function(a){return e<2?n+a:"border"+a+n});ou[e>1?"border"+n:n]=function(a,l,c,u,d){var f,h;if(arguments.length<4)return f=o.map(function(m){return yi(a,m,c)}),h=f.join(" "),h.split(f[0]).length===5?f[0]:h;f=(u+"").split(" "),h={},o.forEach(function(m,p){return h[m]=f[p]=f[p]||f[(p-1)/2|0]}),a.init(l,h,d)}});var Xh={name:"css",register:zh,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,r,s){var o=this._props,a=e.style,l=i.vars.startAt,c,u,d,f,h,m,p,g,y,v,_,S,x,b,w,M,T;Gh||zh(),this.styles=this.styles||zx(e),M=this.styles.props,this.tween=i;for(p in t)if(p!=="autoRound"&&(u=t[p],!(Lt[p]&&Nh(p,t,i,r,e,s)))){if(h=typeof u,m=ou[p],h==="function"&&(u=u.call(i,r,e,s),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=no(u)),m)m(this,e,p,u,i)&&(w=1);else if(p.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(p)+"").trim(),u+="",vi.lastIndex=0,vi.test(c)||(g=ut(c),y=ut(u),y?g!==y&&(c=er(e,p,c,y)+y):g&&(u+=g)),this.add(a,"setProperty",c,u,r,s,0,0,p),o.push(p),M.push(p,0,a[p]);else if(h!=="undefined"){if(l&&p in l?(c=typeof l[p]=="function"?l[p].call(i,r,e,s):l[p],Ze(c)&&~c.indexOf("random(")&&(c=no(c)),ut(c+"")||c==="auto"||(c+=Ot.units[p]||ut(yi(e,p))||""),(c+"").charAt(1)==="="&&(c=yi(e,p))):c=yi(e,p),f=parseFloat(c),v=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),d=parseFloat(u),p in Jn&&(p==="autoAlpha"&&(f===1&&yi(e,"visibility")==="hidden"&&d&&(f=0),M.push("visibility",0,a.visibility),Ji(this,a,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),p!=="scale"&&p!=="transform"&&(p=Jn[p],~p.indexOf(",")&&(p=p.split(",")[0]))),_=p in xi,_){if(this.styles.save(p),T=u,h==="string"&&u.substring(0,6)==="var(--"){if(u=Kt(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var C=e.style.perspective;e.style.perspective=u,u=Kt(e,"perspective"),C?e.style.perspective=C:Qi(e,"perspective")}d=parseFloat(u)}if(S||(x=e._gsap,x.renderTransform&&!t.parseTransform||ka(e,t.parseTransform),b=t.smoothOrigin!==!1&&x.smooth,S=this._pt=new Tt(this._pt,a,Be,0,1,x.renderTransform,x,0,-1),S.dep=1),p==="scale")this._pt=new Tt(this._pt,x,"scaleY",x.scaleY,(v?Hr(x.scaleY,v+d):d)-x.scaleY||0,Bh),this._pt.u=0,o.push("scaleY",p),p+="X";else if(p==="transformOrigin"){M.push(Ut,0,a[Ut]),u=bR(u),x.svg?Hh(e,u,0,b,0,this):(y=parseFloat(u.split(" ")[2])||0,y!==x.zOrigin&&Ji(this,x,"zOrigin",x.zOrigin,y),Ji(this,a,p,au(c),au(u)));continue}else if(p==="svgOrigin"){Hh(e,u,1,b,0,this);continue}else if(p in qx){TR(this,x,p,f,v?Hr(f,v+u):u);continue}else if(p==="smoothOrigin"){Ji(this,x,"smooth",x.smooth,u);continue}else if(p==="force3D"){x[p]=u;continue}else if(p==="transform"){CR(this,u,e);continue}}else p in a||(p=oo(p)||p);if(_||(d||d===0)&&(f||f===0)&&!aR.test(u)&&p in a)g=(c+"").substr((f+"").length),d||(d=0),y=ut(u)||(p in Ot.units?Ot.units[p]:g),g!==y&&(f=er(e,p,c,y)),this._pt=new Tt(this._pt,_?x:a,p,f,(v?Hr(f,v+d):d)-f,!_&&(y==="px"||p==="zIndex")&&t.autoRound!==!1?dR:Bh),this._pt.u=y||0,_&&T!==u?(this._pt.b=c,this._pt.e=T,this._pt.r=uR):g!==y&&y!=="%"&&(this._pt.b=c,this._pt.r=cR);else if(p in a)SR.call(this,e,p,c,v?v+u:u);else if(p in e)this.add(e,p,c||e[p],v?v+u:u,r,s);else if(p!=="parseTransform"){tu(p,u);continue}_||(p in a?M.push(p,0,a[p]):typeof e[p]=="function"?M.push(p,2,e[p]()):M.push(p,1,c||e[p])),o.push(p)}}w&&Uh(this)},render:function(e,t){if(t.tween._time||!Wh())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:yi,aliases:Jn,getSetter:function(e,t,i){var r=Jn[t];return r&&r.indexOf(",")<0&&(t=r),t in xi&&t!==Ut&&(e._gsap.x||yi(e,"x"))?i&&Rx===i?t==="scale"?mR:pR:(Rx=i||{})&&(t==="scale"?gR:vR):e.style&&!eu(e.style[t])?fR:~t.indexOf("-")?hR:su(e,t)},core:{_removeProperty:Qi,_getMatrix:$h}};gt.utils.checkPrefix=oo;gt.core.getStyleSaver=zx;(function(n,e,t,i){var r=Et(n+","+e+","+t,function(s){xi[s]=1});Et(e,function(s){Ot.units[s]="deg",qx[s]=1}),Jn[r[13]]=n+","+e,Et(i,function(s){var o=s.split(":");Jn[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Et("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(n){Ot.units[n]="px"});gt.registerPlugin(Xh);var Yh=gt.registerPlugin(Xh)||gt,cL=Yh.core.Tween;var jh=typeof window<"u",lu=jh?window:null;var Ba={replace:0,none:1,blend:2,muted:3},dL={replace:Ba.replace,none:Ba.none,blend:Ba.blend};var Yx=1e-7;var jx=1e3,Kx=240;var tr=()=>{},Zx=n=>n;var AR={id:null,keyframes:null,playbackEase:null,playbackRate:1,frameRate:Kx,loop:0,reversed:!1,alternate:!1,autoplay:!0,muted:!1,persist:!1,duration:jx,delay:0,loopDelay:0,ease:"out(2)",composition:Ba.replace,modifier:Zx,onBegin:tr,onBeforeUpdate:tr,onUpdate:tr,onLoop:tr,onPause:tr,onComplete:tr,onRender:tr};var RR={defaults:AR,precision:4,timeScale:1,tickThreshold:200,editor:null},Kh=(n,e,t)=>function(){let i=t.apply(null,arguments),r=RR.editor;return r?r.createTweak(i,n,e,Array.prototype.slice.call(arguments)):i},IR="5.1.0",PR={version:IR,engine:null};jh&&(lu.AnimeJS||(lu.AnimeJS=[]),lu.AnimeJS.push(PR));var gL=performance.now.bind(performance);var ao=Math.pow,Jx=Math.sqrt,Qx=Math.sin,eS=Math.cos;var tS=Math.asin;var Zh=Math.PI;var Jh=(n,e,t)=>n<e?e:n>t?t:n;var Qh=n=>n;var nS=n=>e=>ao(e,n),iS=n=>(ao(2,10*n)-1)/1023,rS={in:n=>n,out:n=>e=>1-n(1-e),inOut:n=>e=>e<.5?n(e*2)/2:1-n(e*-2+2)/2,outIn:n=>e=>e<.5?(1-n(1-e*2))/2:(n(e*2-1)+1)/2},NR={in:n=>n,out:n=>e=>1-n(1-e),inOut:n=>e=>{let t=n(e<.5?e*2:e*-2+2);return e<.5?t/2:1-t/2},outIn:n=>e=>{let t=n(e<.5?1-e*2:e*2-1);return e<.5?(1-t)/2:(t+1)/2}},sS={Quad:2,Cubic:3,Quart:4,Quint:5},LR=Zh/2,oS=Zh*2,aS={Sine:n=>1-eS(n*LR),Circ:n=>1-Jx(1-n*n),Expo:iS,Bounce:n=>{let e,t=4;for(;n<((e=ao(2,--t))-1)/11&&t;);return 1/ao(4,3-t)-7.5625*ao((e*3-2)/22-n,2)},Back:(n=1.7)=>e=>(+n+1)*e*e*e-+n*e*e,Elastic:(n=1,e=.3)=>{let t=Jh(+n,1,10),i=Jh(+e,Yx,2),r=i/oS*tS(1/t),s=oS/i;return o=>-t*iS(o)*Qx((1-o-r)*s)}},ep=(()=>{let n={linear:Qh,none:Qh};for(let e in rS){let t=NR[e];n[e]=Kh("Ease",e,(i=1.68)=>t(nS(+i)));for(let i in sS)n[e+i]=t(nS(sS[i]));for(let i in aS){let r=aS[i],s=rS[e];n[e+i]=i==="Back"||i==="Elastic"?Kh("Ease",e+i,(o,a)=>s(r(o,a))):s(r)}}return n})();var AS=1;var RS=3;var cp=0,up=1,dp=2,fp=3,hp=4,pp=5,mp=6,gp=7,IS=0,PS=1,NS=2;var Up=1,kp=2,Bp=3,Vp=4,zp=5,Hp=6,Gp=7;var LS=300;var FS=302;var vp=1e3,za=1001,_p=1002;var DS=1006;var OS=1008;var US=1009;var kS=1023;var mu=2300,yp=2301,tp=2302,lS=2303,cS=2400,uS=2401,dS=2402;var Wp="",mn="srgb",xp="srgb-linear",Sp="linear",hu="srgb";var Ha=2e3,fS=2001;function FR(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function bp(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}var hS={},gu=null;function BS(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function yt(...n){n=BS(n);let e="THREE."+n.shift();if(gu)gu("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function it(...n){n=BS(n);let e="THREE."+n.shift();if(gu)gu("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function pu(...n){let e=n.join(" ");e in hS||(hS[e]=!0,yt(...n))}var DR={[cp]:cp,[dp]:mp,[hp]:hp,[fp]:pp,[up]:up,[mp]:dp,[gp]:gp,[pp]:fp},Ga=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var RL=Math.PI/180,OR=180/Math.PI;function qp(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vt[n&255]+vt[n>>8&255]+vt[n>>16&255]+vt[n>>24&255]+"-"+vt[e&255]+vt[e>>8&255]+"-"+vt[e>>16&15|64]+vt[e>>24&255]+"-"+vt[t&63|128]+vt[t>>8&255]+"-"+vt[t>>16&255]+vt[t>>24&255]+vt[i&255]+vt[i>>8&255]+vt[i>>16&255]+vt[i>>24&255]).toLowerCase()}function he(n,e,t){return Math.max(e,Math.min(t,n))}function UR(n,e){return(n%e+e)%e}function np(n,e,t){return(1-t)*n+t*e}var An=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=he(this.x,e.x,t.x),this.y=he(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=he(this.x,e,t),this.y=he(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(he(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],f=s[o+0],h=s[o+1],m=s[o+2],p=s[o+3];if(d!==p||l!==f||c!==h||u!==m){let g=l*f+c*h+u*m+d*p;g<0&&(f=-f,h=-h,m=-m,p=-p,g=-g);let y=1-a;if(g<.9995){let v=Math.acos(g),_=Math.sin(v);y=Math.sin(y*v)/_,a=Math.sin(a*v)/_,l=l*y+f*a,c=c*y+h*a,u=u*y+m*a,d=d*y+p*a}else{l=l*y+f*a,c=c*y+h*a,u=u*y+m*a,d=d*y+p*a;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[o],f=s[o+1],h=s[o+2],m=s[o+3];return e[t]=a*m+u*d+l*h-c*f,e[t+1]=l*m+u*f+c*d-a*h,e[t+2]=c*m+u*h+a*f-l*d,e[t+3]=u*m-a*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(s/2),f=l(i/2),h=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=f*u*d+c*h*m,this._y=c*h*d-f*u*m,this._z=c*u*m+f*h*d,this._w=c*u*d-f*h*m;break;case"YXZ":this._x=f*u*d+c*h*m,this._y=c*h*d-f*u*m,this._z=c*u*m-f*h*d,this._w=c*u*d+f*h*m;break;case"ZXY":this._x=f*u*d-c*h*m,this._y=c*h*d+f*u*m,this._z=c*u*m+f*h*d,this._w=c*u*d-f*h*m;break;case"ZYX":this._x=f*u*d-c*h*m,this._y=c*h*d+f*u*m,this._z=c*u*m-f*h*d,this._w=c*u*d+f*h*m;break;case"YZX":this._x=f*u*d+c*h*m,this._y=c*h*d+f*u*m,this._z=c*u*m-f*h*d,this._w=c*u*d-f*h*m;break;case"XZY":this._x=f*u*d-c*h*m,this._y=c*h*d-f*u*m,this._z=c*u*m+f*h*d,this._w=c*u*d+f*h*m;break;default:yt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+a+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(i>a&&i>d){let h=2*Math.sqrt(1+i-a-d);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>d){let h=2*Math.sqrt(1+a-i-d);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-i-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(he(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Pe=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pS.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pS.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=he(this.x,e.x,t.x),this.y=he(this.y,e.y,t.y),this.z=he(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=he(this.x,e,t),this.y=he(this.y,e,t),this.z=he(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ip.copy(this).projectOnVector(e),this.sub(ip)}reflect(e){return this.sub(ip.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(he(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ip=new Pe,pS=new rr,ae=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],h=i[5],m=i[8],p=r[0],g=r[3],y=r[6],v=r[1],_=r[4],S=r[7],x=r[2],b=r[5],w=r[8];return s[0]=o*p+a*v+l*x,s[3]=o*g+a*_+l*b,s[6]=o*y+a*S+l*w,s[1]=c*p+u*v+d*x,s[4]=c*g+u*_+d*b,s[7]=c*y+u*S+d*w,s[2]=f*p+h*v+m*x,s[5]=f*g+h*_+m*b,s[8]=f*y+h*S+m*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*s,h=c*s-o*l,m=t*d+i*f+r*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/m;return e[0]=d*p,e[1]=(r*c-u*i)*p,e[2]=(a*i-r*o)*p,e[3]=f*p,e[4]=(u*t-r*l)*p,e[5]=(r*s-a*t)*p,e[6]=h*p,e[7]=(i*l-c*t)*p,e[8]=(o*t-i*s)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return pu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rp.makeScale(e,t)),this}rotate(e){return pu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rp.makeRotation(-e)),this}translate(e,t){return pu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rp=new ae,mS=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gS=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kR(){let n={enabled:!0,workingColorSpace:xp,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===hu&&(r.r=bi(r.r),r.g=bi(r.g),r.b=bi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===hu&&(r.r=po(r.r),r.g=po(r.g),r.b=po(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Wp?Sp:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xp]:{primaries:e,whitePoint:i,transfer:Sp,toXYZ:mS,fromXYZ:gS,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:i,transfer:hu,toXYZ:mS,fromXYZ:gS,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),n}var pn=kR();function bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function po(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var lo,wp=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{lo===void 0&&(lo=bp("canvas")),lo.width=e.width,lo.height=e.height;let r=lo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=lo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bp("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=bi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(bi(t[i]/255)*255):t[i]=bi(t[i]);return{data:t,width:e.width,height:e.height}}else return yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},BR=0,Mp=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:BR++}),this.uuid=qp(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(sp(r[o].image)):s.push(sp(r[o]))}else s=sp(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function sp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(yt("Texture: Unable to serialize Texture."),{})}var VR=0,op=new Pe,mo=class n extends Ga{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=za,r=za,s=DS,o=OS,a=kS,l=US,c=n.DEFAULT_ANISOTROPY,u=Wp){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:VR++}),this.uuid=qp(),this.name="",this.source=new Mp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new An(0,0),this.repeat=new An(1,1),this.center=new An(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(op).x}get height(){return this.source.getSize(op).y}get depth(){return this.source.getSize(op).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){yt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){yt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==LS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vp:e.x=e.x-Math.floor(e.x);break;case za:e.x=e.x<0?0:1;break;case _p:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vp:e.y=e.y-Math.floor(e.y);break;case za:e.y=e.y<0?0:1;break;case _p:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mo.DEFAULT_IMAGE=null;mo.DEFAULT_MAPPING=LS;mo.DEFAULT_ANISOTROPY=1;var Ep=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],m=l[9],p=l[2],g=l[6],y=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-p)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+p)<.1&&Math.abs(m+g)<.1&&Math.abs(c+h+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,S=(h+1)/2,x=(y+1)/2,b=(u+f)/4,w=(d+p)/4,M=(m+g)/4;return _>S&&_>x?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=b/i,s=w/i):S>x?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=b/r,s=M/r):x<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(x),i=w/s,r=M/s),this.set(i,r,s,t),this}let v=Math.sqrt((g-m)*(g-m)+(d-p)*(d-p)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-p)/v,this.z=(f-u)/v,this.w=Math.acos((c+h+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=he(this.x,e.x,t.x),this.y=he(this.y,e.y,t.y),this.z=he(this.z,e.z,t.z),this.w=he(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=he(this.x,e,t),this.y=he(this.y,e,t),this.z=he(this.z,e,t),this.w=he(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var wi=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,l,c,u,d,f,h,m,p,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,d,f,h,m,p,g)}set(e,t,i,r,s,o,a,l,c,u,d,f,h,m,p,g){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=r,y[1]=s,y[5]=o,y[9]=a,y[13]=l,y[2]=c,y[6]=u,y[10]=d,y[14]=f,y[3]=h,y[7]=m,y[11]=p,y[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/co.setFromMatrixColumn(e,0).length(),s=1/co.setFromMatrixColumn(e,1).length(),o=1/co.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=o*u,h=o*d,m=a*u,p=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+m*c,t[5]=f-p*c,t[9]=-a*l,t[2]=p-f*c,t[6]=m+h*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,h=l*d,m=c*u,p=c*d;t[0]=f+p*a,t[4]=m*a-h,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=h*a-m,t[6]=p+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,h=l*d,m=c*u,p=c*d;t[0]=f-p*a,t[4]=-o*d,t[8]=m+h*a,t[1]=h+m*a,t[5]=o*u,t[9]=p-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,h=o*d,m=a*u,p=a*d;t[0]=l*u,t[4]=m*c-h,t[8]=f*c+p,t[1]=l*d,t[5]=p*c+f,t[9]=h*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,h=o*c,m=a*l,p=a*c;t[0]=l*u,t[4]=p-f*d,t[8]=m*d+h,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*d+m,t[10]=f-p*d}else if(e.order==="XZY"){let f=o*l,h=o*c,m=a*l,p=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+p,t[5]=o*u,t[9]=h*d-m,t[2]=m*d-h,t[6]=a*u,t[10]=p*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zR,e,HR)}lookAt(e,t,i){let r=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),nr.crossVectors(i,Zt),nr.lengthSq()===0&&(Math.abs(i.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),nr.crossVectors(i,Zt)),nr.normalize(),cu.crossVectors(Zt,nr),r[0]=nr.x,r[4]=cu.x,r[8]=Zt.x,r[1]=nr.y,r[5]=cu.y,r[9]=Zt.y,r[2]=nr.z,r[6]=cu.z,r[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],h=i[13],m=i[2],p=i[6],g=i[10],y=i[14],v=i[3],_=i[7],S=i[11],x=i[15],b=r[0],w=r[4],M=r[8],T=r[12],C=r[1],R=r[5],L=r[9],A=r[13],E=r[2],I=r[6],O=r[10],P=r[14],k=r[3],W=r[7],$=r[11],V=r[15];return s[0]=o*b+a*C+l*E+c*k,s[4]=o*w+a*R+l*I+c*W,s[8]=o*M+a*L+l*O+c*$,s[12]=o*T+a*A+l*P+c*V,s[1]=u*b+d*C+f*E+h*k,s[5]=u*w+d*R+f*I+h*W,s[9]=u*M+d*L+f*O+h*$,s[13]=u*T+d*A+f*P+h*V,s[2]=m*b+p*C+g*E+y*k,s[6]=m*w+p*R+g*I+y*W,s[10]=m*M+p*L+g*O+y*$,s[14]=m*T+p*A+g*P+y*V,s[3]=v*b+_*C+S*E+x*k,s[7]=v*w+_*R+S*I+x*W,s[11]=v*M+_*L+S*O+x*$,s[15]=v*T+_*A+S*P+x*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],m=e[3],p=e[7],g=e[11],y=e[15],v=l*h-c*f,_=a*h-c*d,S=a*f-l*d,x=o*h-c*u,b=o*f-l*u,w=o*d-a*u;return t*(p*v-g*_+y*S)-i*(m*v-g*x+y*b)+r*(m*_-p*x+y*w)-s*(m*S-p*b+g*w)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],m=e[12],p=e[13],g=e[14],y=e[15],v=t*a-i*o,_=t*l-r*o,S=t*c-s*o,x=i*l-r*a,b=i*c-s*a,w=r*c-s*l,M=u*p-d*m,T=u*g-f*m,C=u*y-h*m,R=d*g-f*p,L=d*y-h*p,A=f*y-h*g,E=v*A-_*L+S*R+x*C-b*T+w*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/E;return e[0]=(a*A-l*L+c*R)*I,e[1]=(r*L-i*A-s*R)*I,e[2]=(p*w-g*b+y*x)*I,e[3]=(f*b-d*w-h*x)*I,e[4]=(l*C-o*A-c*T)*I,e[5]=(t*A-r*C+s*T)*I,e[6]=(g*S-m*w-y*_)*I,e[7]=(u*w-f*S+h*_)*I,e[8]=(o*L-a*C+c*M)*I,e[9]=(i*C-t*L-s*M)*I,e[10]=(m*b-p*S+y*v)*I,e[11]=(d*S-u*b-h*v)*I,e[12]=(a*T-o*R-l*M)*I,e[13]=(t*R-i*T+r*M)*I,e[14]=(p*_-m*x-g*v)*I,e[15]=(u*x-d*_+f*v)*I,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,f=s*c,h=s*u,m=s*d,p=o*u,g=o*d,y=a*d,v=l*c,_=l*u,S=l*d,x=i.x,b=i.y,w=i.z;return r[0]=(1-(p+y))*x,r[1]=(h+S)*x,r[2]=(m-_)*x,r[3]=0,r[4]=(h-S)*b,r[5]=(1-(f+y))*b,r[6]=(g+v)*b,r[7]=0,r[8]=(m+_)*w,r[9]=(g-v)*w,r[10]=(1-(f+p))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=co.set(r[0],r[1],r[2]).length(),a=co.set(r[4],r[5],r[6]).length(),l=co.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Cn.copy(this);let c=1/o,u=1/a,d=1/l;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=u,Cn.elements[5]*=u,Cn.elements[6]*=u,Cn.elements[8]*=d,Cn.elements[9]*=d,Cn.elements[10]*=d,t.setFromRotationMatrix(Cn),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Ha,l=!1){let c=this.elements,u=2*s/(t-e),d=2*s/(i-r),f=(t+e)/(t-e),h=(i+r)/(i-r),m,p;if(l)m=s/(o-s),p=o*s/(o-s);else if(a===Ha)m=-(o+s)/(o-s),p=-2*o*s/(o-s);else if(a===fS)m=-o/(o-s),p=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Ha,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-r),f=-(t+e)/(t-e),h=-(i+r)/(i-r),m,p;if(l)m=1/(o-s),p=o/(o-s);else if(a===Ha)m=-2/(o-s),p=-(o+s)/(o-s);else if(a===fS)m=-1/(o-s),p=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},co=new Pe,Cn=new wi,zR=new Pe(0,0,0),HR=new Pe(1,1,1),nr=new Pe,cu=new Pe,Zt=new Pe,vS=new wi,_S=new rr,vu=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return vS.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vS,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _S.setFromEuler(this),this.setFromQuaternion(_S,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vu.DEFAULT_ORDER="XYZ";var _u=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},GR=0,yS=new Pe,uo=new rr,Si=new wi,uu=new Pe,Va=new Pe,WR=new Pe,qR=new rr,xS=new Pe(1,0,0),SS=new Pe(0,1,0),bS=new Pe(0,0,1),wS={type:"added"},$R={type:"removed"},fo={type:"childadded",child:null},ap={type:"childremoved",child:null},Wa=class n extends Ga{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:GR++}),this.uuid=qp(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Pe,t=new vu,i=new rr,r=new Pe(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new wi},normalMatrix:{value:new ae}}),this.matrix=new wi,this.matrixWorld=new wi,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _u,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return uo.setFromAxisAngle(e,t),this.quaternion.multiply(uo),this}rotateOnWorldAxis(e,t){return uo.setFromAxisAngle(e,t),this.quaternion.premultiply(uo),this}rotateX(e){return this.rotateOnAxis(xS,e)}rotateY(e){return this.rotateOnAxis(SS,e)}rotateZ(e){return this.rotateOnAxis(bS,e)}translateOnAxis(e,t){return yS.copy(e).applyQuaternion(this.quaternion),this.position.add(yS.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xS,e)}translateY(e){return this.translateOnAxis(SS,e)}translateZ(e){return this.translateOnAxis(bS,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?uu.copy(e):uu.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Va,uu,this.up):Si.lookAt(uu,Va,this.up),this.quaternion.setFromRotationMatrix(Si),r&&(Si.extractRotation(r.matrixWorld),uo.setFromRotationMatrix(Si),this.quaternion.premultiply(uo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wS),fo.child=e,this.dispatchEvent(fo),fo.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($R),ap.child=e,this.dispatchEvent(ap),ap.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wS),fo.child=e,this.dispatchEvent(fo),fo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,e,WR),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,qR,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),h=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Wa.DEFAULT_UP=new Pe(0,1,0);Wa.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wa.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var VS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ir={h:0,s:0,l:0},du={h:0,s:0,l:0};function lp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var rt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pn.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=pn.workingColorSpace){return this.r=e,this.g=t,this.b=i,pn.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=pn.workingColorSpace){if(e=UR(e,1),t=he(t,0,1),i=he(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=lp(o,s,e+1/3),this.g=lp(o,s,e),this.b=lp(o,s,e-1/3)}return pn.colorSpaceToWorking(this,r),this}setStyle(e,t=mn){function i(s){s!==void 0&&parseFloat(s)<1&&yt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:yt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);yt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){let i=VS[e.toLowerCase()];return i!==void 0?this.setHex(i,t):yt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=po(e.r),this.g=po(e.g),this.b=po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return pn.workingToColorSpace(_t.copy(this),e),Math.round(he(_t.r*255,0,255))*65536+Math.round(he(_t.g*255,0,255))*256+Math.round(he(_t.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pn.workingColorSpace){pn.workingToColorSpace(_t.copy(this),t);let i=_t.r,r=_t.g,s=_t.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=pn.workingColorSpace){return pn.workingToColorSpace(_t.copy(this),t),e.r=_t.r,e.g=_t.g,e.b=_t.b,e}getStyle(e=mn){pn.workingToColorSpace(_t.copy(this),e);let t=_t.r,i=_t.g,r=_t.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ir),this.setHSL(ir.h+e,ir.s+t,ir.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ir),e.getHSL(du);let i=np(ir.h,du.h,t),r=np(ir.s,du.s,t),s=np(ir.l,du.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_t=new rt;rt.NAMES=VS;function zS(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(MS(r))r.isRenderTargetTexture?(yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(MS(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Ct(n){let e={};for(let t=0;t<n.length;t++){let i=zS(n[t]);for(let r in i)e[r]=i[r]}return e}function MS(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ho(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function fu(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Yr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tp=class extends Yr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cS,endingEnd:cS}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case uS:s=e,a=2*t-i;break;case dS:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case uS:o=e,l=2*i-t;break;case dS:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,m=(i-t)/(r-t),p=m*m,g=p*m,y=-f*g+2*f*p-f*m,v=(1+f)*g+(-1.5-2*f)*p+(-.5+f)*m+1,_=(-1-h)*g+(1.5+h)*p+.5*m,S=h*g-h*p;for(let x=0;x!==a;++x)s[x]=y*o[u+x]+v*o[c+x]+_*o[l+x]+S*o[d+x];return s}},Cp=class extends Yr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),d=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*d+o[l+f]*u;return s}},Ap=class extends Yr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Rp=class extends Yr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(i-t)/(r-t),p=1-m;for(let g=0;g!==a;++g)s[g]=o[c+g]*p+o[l+g]*m;return s}let f=a*2,h=e-1;for(let m=0;m!==a;++m){let p=o[c+m],g=o[l+m],y=h*f+m*2,v=d[y],_=d[y+1],S=e*f+m*2,x=u[S],b=u[S+1],w=YR(i,t,v,x,r);s[m]=HS(w,p,_,b,g)}return s}};function HS(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function XR(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function YR(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=HS(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let l=XR(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var gn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ho(t,this.TimeBufferType),this.values=ho(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ho(e.times,Array),values:ho(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),fu(e.settings)&&(i.settings={inTangents:ho(e.settings.inTangents,Array),outTangents:ho(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ap(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Rp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mu:t=this.InterpolantFactoryMethodDiscrete;break;case yp:t=this.InterpolantFactoryMethodLinear;break;case tp:t=this.InterpolantFactoryMethodSmooth;break;case lS:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return yt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mu;case this.InterpolantFactoryMethodLinear:return yp;case this.InterpolantFactoryMethodSmooth:return tp;case this.InterpolantFactoryMethodBezier:return lS}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;fu(this.settings)&&(ES(this.settings.inTangents,e),ES(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;fu(this.settings)&&(TS(this.settings.inTangents,e),TS(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){it("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){it("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&FR(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){it("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===tp,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*i,f=d-i,h=d+i;for(let m=0;m!==i;++m){let p=t[d+m];if(p!==t[f+m]||p!==t[h+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,f=o*i;for(let h=0;h!==i;++h)t[f+h]=t[d+h]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,fu(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function ES(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function TS(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=yp;var jr=class extends gn{constructor(e,t,i){super(e,t,i)}};jr.prototype.ValueTypeName="bool";jr.prototype.ValueBufferType=Array;jr.prototype.DefaultInterpolation=mu;jr.prototype.InterpolantFactoryMethodLinear=void 0;jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ip=class extends gn{constructor(e,t,i,r){super(e,t,i,r)}};Ip.prototype.ValueTypeName="color";var Pp=class extends gn{constructor(e,t,i,r){super(e,t,i,r)}};Pp.prototype.ValueTypeName="number";var Np=class extends Yr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)rr.slerpFlat(s,0,o,c-a,o,c,l);return s}},yu=class extends gn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Np(this.times,this.values,this.getValueSize(),e)}};yu.prototype.ValueTypeName="quaternion";yu.prototype.InterpolantFactoryMethodSmooth=void 0;var Kr=class extends gn{constructor(e,t,i){super(e,t,i)}};Kr.prototype.ValueTypeName="string";Kr.prototype.ValueBufferType=Array;Kr.prototype.DefaultInterpolation=mu;Kr.prototype.InterpolantFactoryMethodLinear=void 0;Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Lp=class extends gn{constructor(e,t,i,r){super(e,t,i,r)}};Lp.prototype.ValueTypeName="vector";var Fp=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let h=c[d],m=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jR=new Fp,Dp=class{constructor(e){this.manager=e!==void 0?e:jR,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Dp.DEFAULT_MATERIAL_NAME="__DEFAULT";var $p="\\[\\]\\.:\\/",KR=new RegExp("["+$p+"]","g"),Xp="[^"+$p+"]",ZR="[^"+$p.replace("\\.","")+"]",JR=/((?:WC+[\/:])*)/.source.replace("WC",Xp),QR=/(WCOD+)?/.source.replace("WCOD",ZR),eI=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xp),tI=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xp),nI=new RegExp("^"+JR+QR+eI+tI+"$"),iI=["material","materials","bones","map"],Op=class{constructor(e,t,i){let r=i||Fe.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Fe=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(KR,"")}static parseTrackName(e){let t=nI.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);iI.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;it("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Op;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IL=new Float32Array(1);var CS=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var rI=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sI=`#ifdef USE_ALPHAHASH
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
#endif`,oI=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,aI=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lI=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cI=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uI=`#ifdef USE_AOMAP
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
#endif`,dI=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fI=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,hI=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pI=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mI=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gI=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vI=`#ifdef USE_IRIDESCENCE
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
#endif`,_I=`#ifdef USE_BUMPMAP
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
#endif`,yI=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xI=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,SI=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bI=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wI=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,MI=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,EI=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,TI=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,CI=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,AI=`vec3 transformedNormal = objectNormal;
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
#endif`,RI=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,II=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,PI=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,NI=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,LI="gl_FragColor = linearToOutputTexel( gl_FragColor );",FI=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,DI=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,OI=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,UI=`#ifdef USE_ENVMAP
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
#endif`,kI=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,BI=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,VI=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zI=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,HI=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,GI=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,WI=`#ifdef USE_GRADIENTMAP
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
}`,qI=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$I=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,XI=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,YI=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,jI=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,KI=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ZI=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,JI=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,QI=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eP=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,tP=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,nP=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,iP=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,rP=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sP=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,oP=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,aP=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lP=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cP=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uP=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dP=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fP=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hP=`#if defined( USE_POINTS_UV )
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
#endif`,pP=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mP=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gP=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vP=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_P=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yP=`#ifdef USE_MORPHTARGETS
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
#endif`,xP=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,SP=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,bP=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,wP=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MP=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,EP=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,TP=`#ifdef USE_NORMALMAP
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
#endif`,CP=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,AP=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,RP=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,IP=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,PP=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,NP=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,LP=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,FP=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,DP=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,OP=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,UP=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kP=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,BP=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,VP=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,zP=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,HP=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,GP=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,WP=`#ifdef USE_SKINNING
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
#endif`,qP=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$P=`#ifdef USE_SKINNING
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
#endif`,XP=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,YP=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jP=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,KP=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ZP=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,JP=`#ifdef USE_TRANSMISSION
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
#endif`,QP=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,eN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,tN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,nN=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,iN=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rN=`uniform sampler2D t2D;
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
}`,sN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oN=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lN=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cN=`#include <common>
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
}`,uN=`#if DEPTH_PACKING == 3200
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
}`,dN=`#define DISTANCE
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
}`,fN=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,hN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pN=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mN=`uniform float scale;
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
}`,gN=`uniform vec3 diffuse;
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
}`,vN=`#include <common>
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
}`,_N=`uniform vec3 diffuse;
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
}`,yN=`#define LAMBERT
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
}`,xN=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,SN=`#define MATCAP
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
}`,bN=`#define MATCAP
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
}`,wN=`#define NORMAL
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
}`,MN=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,EN=`#define PHONG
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
}`,TN=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,CN=`#define STANDARD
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
}`,AN=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,RN=`#define TOON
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
}`,IN=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,PN=`uniform float size;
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
}`,NN=`uniform vec3 diffuse;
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
}`,LN=`#include <common>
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
}`,FN=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,DN=`uniform float rotation;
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
}`,ON=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:rI,alphahash_pars_fragment:sI,alphamap_fragment:oI,alphamap_pars_fragment:aI,alphatest_fragment:lI,alphatest_pars_fragment:cI,aomap_fragment:uI,aomap_pars_fragment:dI,batching_pars_vertex:fI,batching_vertex:hI,begin_vertex:pI,beginnormal_vertex:mI,bsdfs:gI,iridescence_fragment:vI,bumpmap_pars_fragment:_I,clipping_planes_fragment:yI,clipping_planes_pars_fragment:xI,clipping_planes_pars_vertex:SI,clipping_planes_vertex:bI,color_fragment:wI,color_pars_fragment:MI,color_pars_vertex:EI,color_vertex:TI,common:CI,defaultnormal_vertex:AI,displacementmap_pars_vertex:RI,displacementmap_vertex:II,emissivemap_fragment:PI,emissivemap_pars_fragment:NI,colorspace_fragment:LI,colorspace_pars_fragment:FI,envmap_fragment:DI,envmap_common_pars_fragment:OI,envmap_pars_fragment:UI,envmap_pars_vertex:kI,envmap_physical_pars_fragment:jI,envmap_vertex:BI,fog_vertex:VI,fog_pars_vertex:zI,fog_fragment:HI,fog_pars_fragment:GI,gradientmap_pars_fragment:WI,lightmap_pars_fragment:qI,lights_lambert_fragment:$I,lights_lambert_pars_fragment:XI,lights_pars_begin:YI,lights_toon_fragment:KI,lights_toon_pars_fragment:ZI,lights_phong_fragment:JI,lights_phong_pars_fragment:QI,lights_physical_fragment:eP,lights_physical_pars_fragment:tP,lights_fragment_begin:nP,lights_fragment_maps:iP,lights_fragment_end:rP,lightprobes_pars_fragment:sP,logdepthbuf_fragment:oP,logdepthbuf_pars_fragment:aP,logdepthbuf_pars_vertex:lP,logdepthbuf_vertex:cP,map_fragment:uP,map_pars_fragment:dP,map_particle_fragment:fP,map_particle_pars_fragment:hP,metalnessmap_fragment:pP,metalnessmap_pars_fragment:mP,morphinstance_vertex:gP,morphcolor_vertex:vP,morphnormal_vertex:_P,morphtarget_pars_vertex:yP,morphtarget_vertex:xP,normal_fragment_begin:SP,normal_fragment_maps:bP,normal_pars_fragment:wP,normal_pars_vertex:MP,normal_vertex:EP,normalmap_pars_fragment:TP,clearcoat_normal_fragment_begin:CP,clearcoat_normal_fragment_maps:AP,clearcoat_pars_fragment:RP,iridescence_pars_fragment:IP,opaque_fragment:PP,packing:NP,premultiplied_alpha_fragment:LP,project_vertex:FP,dithering_fragment:DP,dithering_pars_fragment:OP,roughnessmap_fragment:UP,roughnessmap_pars_fragment:kP,shadowmap_pars_fragment:BP,shadowmap_pars_vertex:VP,shadowmap_vertex:zP,shadowmask_pars_fragment:HP,skinbase_vertex:GP,skinning_pars_vertex:WP,skinning_vertex:qP,skinnormal_vertex:$P,specularmap_fragment:XP,specularmap_pars_fragment:YP,tonemapping_fragment:jP,tonemapping_pars_fragment:KP,transmission_fragment:ZP,transmission_pars_fragment:JP,uv_pars_fragment:QP,uv_pars_vertex:eN,uv_vertex:tN,worldpos_vertex:nN,background_vert:iN,background_frag:rN,backgroundCube_vert:sN,backgroundCube_frag:oN,cube_vert:aN,cube_frag:lN,depth_vert:cN,depth_frag:uN,distance_vert:dN,distance_frag:fN,equirect_vert:hN,equirect_frag:pN,linedashed_vert:mN,linedashed_frag:gN,meshbasic_vert:vN,meshbasic_frag:_N,meshlambert_vert:yN,meshlambert_frag:xN,meshmatcap_vert:SN,meshmatcap_frag:bN,meshnormal_vert:wN,meshnormal_frag:MN,meshphong_vert:EN,meshphong_frag:TN,meshphysical_vert:CN,meshphysical_frag:AN,meshtoon_vert:RN,meshtoon_frag:IN,points_vert:PN,points_frag:NN,shadow_vert:LN,shadow_frag:FN,sprite_vert:DN,sprite_frag:ON},J={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new An(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new An(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},GS={basic:{uniforms:Ct([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Ct([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Ct([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Ct([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Ct([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new rt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Ct([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Ct([J.points,J.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Ct([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Ct([J.common,J.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Ct([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Ct([J.sprite,J.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:Ct([J.common,J.displacementmap,{referencePosition:{value:new Pe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:Ct([J.lights,J.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};GS.physical={uniforms:Ct([GS.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new An(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new An},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new An},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var UN=new ae;UN.set(-1,0,0,0,1,0,0,0,1);var g3={[Up]:"LINEAR_TONE_MAPPING",[kp]:"REINHARD_TONE_MAPPING",[Bp]:"CINEON_TONE_MAPPING",[Vp]:"ACES_FILMIC_TONE_MAPPING",[Hp]:"AGX_TONE_MAPPING",[Gp]:"NEUTRAL_TONE_MAPPING",[zp]:"CUSTOM_TONE_MAPPING"};var v3=new Float32Array(16),_3=new Float32Array(9),y3=new Float32Array(4);var x3={[Up]:"Linear",[kp]:"Reinhard",[Bp]:"Cineon",[Vp]:"ACESFilmic",[Hp]:"AgX",[Gp]:"Neutral",[zp]:"Custom"};var S3={[AS]:"SHADOWMAP_TYPE_PCF",[RS]:"SHADOWMAP_TYPE_VSM"};var b3={[FS]:"ENVMAP_MODE_REFRACTION"};var w3={[IS]:"ENVMAP_BLENDING_MULTIPLY",[PS]:"ENVMAP_BLENDING_MIX",[NS]:"ENVMAP_BLENDING_ADD"};var kN=new ae;kN.set(-1,0,0,0,1,0,0,0,1);var M3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var BN=Yh.parseEase("sine.inOut");function I3(n,e,t){let i=Math.max(0,Math.min(1,e)),r=BN(i),s=ep.inOutSine(i),o=Math.max(0,Math.min(1,Co({frame:i*t,fps:t,config:{damping:28,stiffness:75}}))),a=new Pe(n%2?.015:-.015,n%3?-.006:.006,1.07),l=new Pe(-a.x,-a.y,n%2?1.07:1.11),c=a.lerp(l,r);return{z:c.z+.01*o,x:c.x,y:c.y*s}}export{I3 as motionCamera};
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

animejs/dist/modules/core/consts.js:
animejs/dist/modules/core/globals.js:
animejs/dist/modules/core/helpers.js:
  (**
   * Anime.js - core - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/easings/none.js:
animejs/dist/modules/easings/eases/parser.js:
  (**
   * Anime.js - easings - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/index.js:
  (**
   * Anime.js - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
