(()=>{var tt=Object.create;var we=Object.defineProperty;var ot=Object.getOwnPropertyDescriptor;var rt=Object.getOwnPropertyNames;var nt=Object.getPrototypeOf,at=Object.prototype.hasOwnProperty;var de=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(o){throw t=0,o}};var st=(e,t,o,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of rt(t))!at.call(e,a)&&a!==o&&we(e,a,{get:()=>t[a],enumerable:!(r=ot(t,a))||r.enumerable});return e};var V=(e,t,o)=>(o=e!=null?tt(nt(e)):{},st(t||!e||!e.__esModule?we(o,"default",{value:e,enumerable:!0}):o,e));var Ce=de((go,ze)=>{ze.exports=window.__UIV.react});var J=de((zo,Ke)=>{Ke.exports=window.__UIV["react/jsx-runtime"]});var Je=de((To,Qe)=>{Qe.exports=window.__UIV["react-dom/client"]});function ve(){return"zh-TW"}function ke(e){return e["zh-TW"]??e.en}var C=V(Ce(),1);function Se(e){var t,o,r="";if(typeof e=="string"||typeof e=="number")r+=e;else if(typeof e=="object")if(Array.isArray(e)){var a=e.length;for(t=0;t<a;t++)e[t]&&(o=Se(e[t]))&&(r&&(r+=" "),r+=o)}else for(o in e)e[o]&&(r&&(r+=" "),r+=o);return r}function Ae(){for(var e,t,o=0,r="",a=arguments.length;o<a;o++)(e=arguments[o])&&(t=Se(e))&&(r&&(r+=" "),r+=t);return r}var it=(e,t)=>{let o=new Array(e.length+t.length);for(let r=0;r<e.length;r++)o[r]=e[r];for(let r=0;r<t.length;r++)o[e.length+r]=t[r];return o},lt=(e,t)=>({classGroupId:e,validator:t}),Me=(e=new Map,t=null,o)=>({nextPart:e,validators:t,classGroupId:o});var Pe=[],ct="arbitrary..",dt=e=>{let t=mt(e),{conflictingClassGroups:o,conflictingClassGroupModifiers:r}=e;return{getClassGroupId:d=>{if(d.startsWith("[")&&d.endsWith("]"))return pt(d);let f=d.split("-"),x=f[0]===""&&f.length>1?1:0;return Ne(f,x,t)},getConflictingClassGroupIds:(d,f)=>{if(f){let x=r[d],m=o[d];return x?m?it(m,x):x:m||Pe}return o[d]||Pe}}},Ne=(e,t,o)=>{if(e.length-t===0)return o.classGroupId;let a=e[t],b=o.nextPart.get(a);if(b){let m=Ne(e,t+1,b);if(m)return m}let d=o.validators;if(d===null)return;let f=t===0?e.join("-"):e.slice(t).join("-"),x=d.length;for(let m=0;m<x;m++){let y=d[m];if(y.validator(f))return y.classGroupId}},pt=e=>e.slice(1,-1).indexOf(":")===-1?void 0:(()=>{let t=e.slice(1,-1),o=t.indexOf(":"),r=t.slice(0,o);return r?ct+r:void 0})(),mt=e=>{let{theme:t,classGroups:o}=e;return bt(o,t)},bt=(e,t)=>{let o=Me();for(let r in e){let a=e[r];me(a,o,r,t)}return o},me=(e,t,o,r)=>{let a=e.length;for(let b=0;b<a;b++){let d=e[b];ut(d,t,o,r)}},ut=(e,t,o,r)=>{if(typeof e=="string"){ft(e,t,o);return}if(typeof e=="function"){ht(e,t,o,r);return}gt(e,t,o,r)},ft=(e,t,o)=>{let r=e===""?t:Ie(t,e);r.classGroupId=o},ht=(e,t,o,r)=>{if(xt(e)){me(e(r),t,o,r);return}t.validators===null&&(t.validators=[]),t.validators.push(lt(o,e))},gt=(e,t,o,r)=>{let a=Object.entries(e),b=a.length;for(let d=0;d<b;d++){let[f,x]=a[d];me(x,Ie(t,f),o,r)}},Ie=(e,t)=>{let o=e,r=t.split("-"),a=r.length;for(let b=0;b<a;b++){let d=r[b],f=o.nextPart.get(d);f||(f=Me(),o.nextPart.set(d,f)),o=f}return o},xt=e=>"isThemeGetter"in e&&e.isThemeGetter===!0,yt=e=>{if(e<1)return{get:()=>{},set:()=>{}};let t=0,o=Object.create(null),r=Object.create(null),a=(b,d)=>{o[b]=d,t++,t>e&&(t=0,r=o,o=Object.create(null))};return{get(b){let d=o[b];if(d!==void 0)return d;if((d=r[b])!==void 0)return a(b,d),d},set(b,d){b in o?o[b]=d:a(b,d)}}};var wt=[],Re=(e,t,o,r,a)=>({modifiers:e,hasImportantModifier:t,baseClassName:o,maybePostfixModifierPosition:r,isExternal:a}),vt=e=>{let{prefix:t,experimentalParseClassName:o}=e,r=a=>{let b=[],d=0,f=0,x=0,m,y=a.length;for(let P=0;P<y;P++){let v=a[P];if(d===0&&f===0){if(v===":"){b.push(a.slice(x,P)),x=P+1;continue}if(v==="/"){m=P;continue}}if(v==="[")d++;else if(v==="]")d--;else if(v==="(")f++;else if(v===")")f--;else if(v==="\\")P++;else if(v==='"'||v==="'")for(;++P<y;){let S=a[P];if(S==="\\")P++;else if(S===v)break}}let w=b.length===0?a:a.slice(x),E=w,N=!1;w.endsWith("!")?(E=w.slice(0,-1),N=!0):w.startsWith("!")&&(E=w.slice(1),N=!0);let B=N&&w.startsWith("!")?1:0,L=m&&m>x?m-x-B:void 0;return Re(b,N,E,L)};if(t){let a=t+":",b=r;r=d=>d.startsWith(a)?b(d.slice(a.length)):Re(wt,!1,d,void 0,!0)}if(o){let a=r;r=b=>o({className:b,parseClassName:a})}return r},kt=e=>{let t=new Map;return e.orderSensitiveModifiers.forEach((o,r)=>{t.set(o,1e6+r)}),o=>{let r=[],a=[];for(let b=0;b<o.length;b++){let d=o[b],f=d[0]==="[",x=t.has(d);f||x?(a.length>0&&(a.sort(),r.push(...a),a=[]),r.push(d)):a.push(d)}return a.length>0&&(a.sort(),r.push(...a)),r}},zt=e=>({cache:yt(e.cacheSize),parseClassName:vt(e),sortModifiers:kt(e),postfixLookupClassGroupIds:Ct(e),...dt(e)}),Ct=e=>{let t=Object.create(null),o=e.postfixLookupClassGroups;if(o)for(let r=0;r<o.length;r++)t[o[r]]=!0;return t},St=/\s+/,At=(e,t)=>{let{parseClassName:o,getClassGroupId:r,getConflictingClassGroupIds:a,sortModifiers:b,postfixLookupClassGroupIds:d}=t,f=[],x=e.trim().split(St),m="";for(let y=x.length-1;y>=0;y-=1){let w=x[y],{isExternal:E,modifiers:N,hasImportantModifier:B,baseClassName:L,maybePostfixModifierPosition:P}=o(w);if(E){m=w+(m.length>0?" "+m:m);continue}let v=!!P,S;if(v){let R=L.substring(0,P);S=r(R);let l=S&&d[S]?r(L):void 0;l&&l!==S&&(S=l,v=!1)}else S=r(L);if(!S){if(!v){m=w+(m.length>0?" "+m:m);continue}if(S=r(L),!S){m=w+(m.length>0?" "+m:m);continue}v=!1}let W=N.length===0?"":N.length===1?N[0]:b(N).join(":"),X=B?W+"!":W,_=X+S;if(f.indexOf(_)>-1)continue;f.push(_);let $=a(S,v);for(let R=0;R<$.length;++R){let l=$[R];f.push(X+l)}m=w+(m.length>0?" "+m:m)}return m},Pt=(...e)=>{let t=0,o,r,a="";for(;t<e.length;)(o=e[t++])&&(r=Le(o))&&(a&&(a+=" "),a+=r);return a},Le=e=>{if(typeof e=="string")return e;let t,o="";for(let r=0;r<e.length;r++)e[r]&&(t=Le(e[r]))&&(o&&(o+=" "),o+=t);return o},Rt=(e,...t)=>{let o,r,a,b,d=x=>{let m=t.reduce((y,w)=>w(y),e());return o=zt(m),r=o.cache.get,a=o.cache.set,b=f,f(x)},f=x=>{let m=r(x);if(m)return m;let y=At(x,o);return a(x,y),y};return b=d,(...x)=>b(Pt(...x))},Tt=[],z=e=>{let t=o=>o[e]||Tt;return t.isThemeGetter=!0,t.themeKey=e,t},Ge=/^\[(?:(\w[\w-]*):)?(.+)\]$/i,Ee=/^\((?:(\w[\w-]*):)?(.+)\)$/i,Mt=/^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,Nt=/^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,It=/\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/,Lt=/^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/,_e=/^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i,Gt=/^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i,Et=/^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,_t=/^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,H=e=>Mt.test(e),u=e=>!!e&&!Number.isNaN(Number(e)),G=e=>!!e&&Number.isInteger(Number(e)),pe=e=>e.endsWith("%")&&u(e.slice(0,-1)),O=e=>Nt.test(e),$e=()=>!0,$t=e=>(It.test(e)||Lt.test(e))&&!_e.test(e),Ot=e=>Gt.test(e)&&!_e.test(e),be=()=>!1,jt=e=>Et.test(e),Bt=e=>_t.test(e),Wt=e=>!s(e)&&!i(e),Ft=e=>e.startsWith("@container")&&(e[10]==="/"&&e[11]!==void 0||e[11]==="s"&&e[16]!==void 0&&e.startsWith("-size/",10)||e[11]==="n"&&e[18]!==void 0&&e.startsWith("-normal/",10)),Dt=e=>j(e,Be,be),s=e=>Ge.test(e),Q=e=>j(e,We,$t),Vt=e=>j(e,Fe,Ot),Ht=e=>j(e,to,u),qt=e=>j(e,Ve,$e),Xt=e=>j(e,De,be),Kt=e=>j(e,Oe,be),Ut=e=>j(e,je,Bt),se=e=>j(e,He,jt),i=e=>Ee.test(e),ee=e=>q(e,We),Yt=e=>q(e,Fe,!0),Qt=e=>q(e,De),Te=e=>q(e,Oe),Jt=e=>q(e,Be),Zt=e=>q(e,je),ie=e=>q(e,He,!0),eo=e=>q(e,Ve,!0),j=(e,t,o)=>{let r=Ge.exec(e);return r?r[1]?t(r[1]):o(r[2]):!1},q=(e,t,o=!1)=>{let r=Ee.exec(e);return r?r[1]?t(r[1]):o:!1},Oe=e=>e==="position"||e==="percentage",je=e=>e==="image"||e==="url",Be=e=>e==="length"||e==="size"||e==="bg-size",We=e=>e==="length",Fe=e=>e!=="color",to=e=>e==="number",De=e=>e==="family-name",Ve=e=>e==="number"||e==="weight",He=e=>e==="shadow";var oo=()=>{let e=z("color"),t=z("font"),o=z("text"),r=z("font-weight"),a=z("tracking"),b=z("leading"),d=z("breakpoint"),f=z("container"),x=z("spacing"),m=z("radius"),y=z("shadow"),w=z("inset-shadow"),E=z("text-shadow"),N=z("drop-shadow"),B=z("blur"),L=z("perspective"),P=z("aspect"),v=z("ease"),S=z("animate"),W=()=>["auto","avoid","all","avoid-page","page","left","right","column"],X=()=>["center","top","bottom","left","right","top-left","left-top","top-right","right-top","bottom-right","right-bottom","bottom-left","left-bottom"],_=()=>[...X(),i,s],$=()=>["auto","hidden","clip","visible","scroll"],R=()=>["auto","contain","none"],l=()=>[i,s,x],k=()=>[H,"full","auto",...l()],K=()=>[G,"none","subgrid",i,s],Z=()=>["auto",{span:["full",G,i,s]},G,i,s],U=()=>[G,"auto",i,s],te=()=>["auto","min","max","fr",u,i,s],Y=()=>["start","end","center","between","around","evenly","stretch","baseline","center-safe","end-safe"],F=()=>["start","end","center","stretch","center-safe","end-safe"],I=()=>["auto",...l()],n=()=>[H,"auto","full","dvw","dvh","lvw","lvh","svw","svh","min","max","fit",...l()],h=()=>[f,H,"screen","full","dvw","lvw","svw","min","max","fit",...l()],g=()=>[H,"screen","full","lh","dvh","lvh","svh","min","max","fit",...l()],c=()=>[e,i,s],D=()=>[...X(),Te,Kt,{position:[i,s]}],he=()=>["no-repeat",{repeat:["","x","y","space","round"]}],ge=()=>["auto","cover","contain",Jt,Dt,{size:[i,s]}],le=()=>[pe,ee,Q],T=()=>["","none","full",m,i,s],M=()=>["",u,ee,Q],oe=()=>["solid","dashed","dotted","double"],xe=()=>["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"],A=()=>[u,pe,Yt,Vt],ye=()=>["","none",B,i,s],re=()=>["none",u,i,s],ne=()=>["none",u,i,s],ce=()=>[u,i,s],ae=()=>[H,"full",...l()];return{cacheSize:500,theme:{animate:["spin","ping","pulse","bounce"],aspect:["video"],blur:[O],breakpoint:[O],color:[$e],container:[O],"drop-shadow":[O],ease:["in","out","in-out"],font:[Wt],"font-weight":["thin","extralight","light","normal","medium","semibold","bold","extrabold","black"],"inset-shadow":[O],leading:["none","tight","snug","normal","relaxed","loose"],perspective:["dramatic","near","normal","midrange","distant","none"],radius:[O],shadow:[O],spacing:["px",u],text:[O],"text-shadow":[O],tracking:["tighter","tight","normal","wide","wider","widest"]},classGroups:{aspect:[{aspect:["auto","square",H,s,i,P]}],container:["container"],"container-type":[{"@container":["","normal","size",i,s]}],"container-named":[Ft],columns:[{columns:[u,"auto",s,i,f]}],"break-after":[{"break-after":W()}],"break-before":[{"break-before":W()}],"break-inside":[{"break-inside":["auto","avoid","avoid-page","avoid-column"]}],"box-decoration":[{"box-decoration":["slice","clone"]}],box:[{box:["border","content"]}],display:["block","inline-block","inline","flex","inline-flex","table","inline-table","table-caption","table-cell","table-column","table-column-group","table-footer-group","table-header-group","table-row-group","table-row","flow-root","grid","inline-grid","contents","list-item","hidden"],sr:["sr-only"],"not-sr":["not-sr-only"],float:[{float:["right","left","none","start","end"]}],clear:[{clear:["left","right","both","none","start","end"]}],isolation:["isolate","isolation-auto"],contain:[{contain:["none","content","strict",i,s]}],"contain-size":[{contain:["size","inline-size"]}],"contain-layout":["contain-layout"],"contain-paint":["contain-paint"],"contain-style":["contain-style"],"object-fit":[{object:["contain","cover","fill","none","scale-down"]}],"object-position":[{object:_()}],overflow:[{overflow:$()}],"overflow-x":[{"overflow-x":$()}],"overflow-y":[{"overflow-y":$()}],overscroll:[{overscroll:R()}],"overscroll-x":[{"overscroll-x":R()}],"overscroll-y":[{"overscroll-y":R()}],position:["static","fixed","absolute","relative","sticky"],inset:[{inset:k()}],"inset-x":[{"inset-x":k()}],"inset-y":[{"inset-y":k()}],start:[{"inset-s":k(),start:k()}],end:[{"inset-e":k(),end:k()}],"inset-bs":[{"inset-bs":k()}],"inset-be":[{"inset-be":k()}],top:[{top:k()}],right:[{right:k()}],bottom:[{bottom:k()}],left:[{left:k()}],visibility:["visible","invisible","collapse"],z:[{z:[G,"auto",i,s]}],basis:[{basis:[H,"full","auto",f,...l()]}],"flex-direction":[{flex:["row","row-reverse","col","col-reverse"]}],"flex-wrap":[{flex:["nowrap","wrap","wrap-reverse"]}],flex:[{flex:[u,H,"auto","initial","none",i,s]}],grow:[{grow:["",u,i,s]}],shrink:[{shrink:["",u,i,s]}],order:[{order:[G,"first","last","none",i,s]}],"grid-cols":[{"grid-cols":K()}],"col-start-end":[{col:Z()}],"col-start":[{"col-start":U()}],"col-end":[{"col-end":U()}],"grid-rows":[{"grid-rows":K()}],"row-start-end":[{row:Z()}],"row-start":[{"row-start":U()}],"row-end":[{"row-end":U()}],"grid-flow":[{"grid-flow":["row","col","dense","row-dense","col-dense"]}],"auto-cols":[{"auto-cols":te()}],"auto-rows":[{"auto-rows":te()}],gap:[{gap:l()}],"gap-x":[{"gap-x":l()}],"gap-y":[{"gap-y":l()}],"justify-content":[{justify:[...Y(),"normal"]}],"justify-items":[{"justify-items":[...F(),"normal"]}],"justify-self":[{"justify-self":["auto",...F()]}],"align-content":[{content:["normal",...Y()]}],"align-items":[{items:[...F(),{baseline:["","last"]}]}],"align-self":[{self:["auto",...F(),{baseline:["","last"]}]}],"place-content":[{"place-content":Y()}],"place-items":[{"place-items":[...F(),"baseline"]}],"place-self":[{"place-self":["auto",...F()]}],p:[{p:l()}],px:[{px:l()}],py:[{py:l()}],ps:[{ps:l()}],pe:[{pe:l()}],pbs:[{pbs:l()}],pbe:[{pbe:l()}],pt:[{pt:l()}],pr:[{pr:l()}],pb:[{pb:l()}],pl:[{pl:l()}],m:[{m:I()}],mx:[{mx:I()}],my:[{my:I()}],ms:[{ms:I()}],me:[{me:I()}],mbs:[{mbs:I()}],mbe:[{mbe:I()}],mt:[{mt:I()}],mr:[{mr:I()}],mb:[{mb:I()}],ml:[{ml:I()}],"space-x":[{"space-x":l()}],"space-x-reverse":["space-x-reverse"],"space-y":[{"space-y":l()}],"space-y-reverse":["space-y-reverse"],size:[{size:n()}],"inline-size":[{inline:["auto",...h()]}],"min-inline-size":[{"min-inline":["auto",...h()]}],"max-inline-size":[{"max-inline":["none",...h()]}],"block-size":[{block:["auto",...g()]}],"min-block-size":[{"min-block":["auto",...g()]}],"max-block-size":[{"max-block":["none",...g()]}],w:[{w:[f,"screen",...n()]}],"min-w":[{"min-w":[f,"screen","none",...n()]}],"max-w":[{"max-w":[f,"screen","none","prose",{screen:[d]},...n()]}],h:[{h:["screen","lh",...n()]}],"min-h":[{"min-h":["screen","lh","none",...n()]}],"max-h":[{"max-h":["screen","lh","none",...n()]}],"font-size":[{text:["base",o,ee,Q]}],"font-smoothing":["antialiased","subpixel-antialiased"],"font-style":["italic","not-italic"],"font-weight":[{font:[r,eo,qt]}],"font-stretch":[{"font-stretch":["ultra-condensed","extra-condensed","condensed","semi-condensed","normal","semi-expanded","expanded","extra-expanded","ultra-expanded",pe,i,s]}],"font-family":[{font:[Qt,Xt,t]}],"font-features":[{"font-features":[i,s]}],"fvn-normal":["normal-nums"],"fvn-ordinal":["ordinal"],"fvn-slashed-zero":["slashed-zero"],"fvn-figure":["lining-nums","oldstyle-nums"],"fvn-spacing":["proportional-nums","tabular-nums"],"fvn-fraction":["diagonal-fractions","stacked-fractions"],tracking:[{tracking:[a,i,s]}],"line-clamp":[{"line-clamp":[u,"none",i,s]}],leading:[{leading:["none",b,...l()]}],"list-image":[{"list-image":["none",i,s]}],"list-style-position":[{list:["inside","outside"]}],"list-style-type":[{list:["disc","decimal","none",i,s]}],"text-alignment":[{text:["left","center","right","justify","start","end"]}],"placeholder-color":[{placeholder:c()}],"text-color":[{text:c()}],"text-decoration":["underline","overline","line-through","no-underline"],"text-decoration-style":[{decoration:[...oe(),"wavy"]}],"text-decoration-thickness":[{decoration:[u,"from-font","auto",ee,Te,Q]}],"text-decoration-color":[{decoration:c()}],"underline-offset":[{"underline-offset":[u,"auto",i,s]}],"text-transform":["uppercase","lowercase","capitalize","normal-case"],"text-overflow":["text-ellipsis","text-clip"],truncate:["truncate"],"text-wrap":[{text:["wrap","nowrap","balance","pretty"]}],indent:[{indent:l()}],"tab-size":[{tab:[G,i,s]}],"vertical-align":[{align:["baseline","top","middle","bottom","text-top","text-bottom","sub","super",i,s]}],whitespace:[{whitespace:["normal","nowrap","pre","pre-line","pre-wrap","break-spaces"]}],break:[{break:["normal","words","all","keep"]}],wrap:[{wrap:["break-word","anywhere","normal"]}],hyphens:[{hyphens:["none","manual","auto"]}],content:[{content:["none",i,s]}],"bg-attachment":[{bg:["fixed","local","scroll"]}],"bg-clip":[{"bg-clip":["border","padding","content","text"]}],"bg-origin":[{"bg-origin":["border","padding","content"]}],"bg-position":[{bg:D()}],"bg-repeat":[{bg:he()}],"bg-size":[{bg:ge()}],"bg-image":[{bg:["none",{linear:[{to:["t","tr","r","br","b","bl","l","tl"]},G,i,s],radial:["",i,s],conic:["",G,i,s]},Zt,Ut]}],"bg-color":[{bg:c()}],"gradient-from-pos":[{from:le()}],"gradient-via-pos":[{via:le()}],"gradient-to-pos":[{to:le()}],"gradient-from":[{from:c()}],"gradient-via":[{via:c()}],"gradient-to":[{to:c()}],rounded:[{rounded:T()}],"rounded-s":[{"rounded-s":T()}],"rounded-e":[{"rounded-e":T()}],"rounded-t":[{"rounded-t":T()}],"rounded-r":[{"rounded-r":T()}],"rounded-b":[{"rounded-b":T()}],"rounded-l":[{"rounded-l":T()}],"rounded-ss":[{"rounded-ss":T()}],"rounded-se":[{"rounded-se":T()}],"rounded-ee":[{"rounded-ee":T()}],"rounded-es":[{"rounded-es":T()}],"rounded-tl":[{"rounded-tl":T()}],"rounded-tr":[{"rounded-tr":T()}],"rounded-br":[{"rounded-br":T()}],"rounded-bl":[{"rounded-bl":T()}],"border-w":[{border:M()}],"border-w-x":[{"border-x":M()}],"border-w-y":[{"border-y":M()}],"border-w-s":[{"border-s":M()}],"border-w-e":[{"border-e":M()}],"border-w-bs":[{"border-bs":M()}],"border-w-be":[{"border-be":M()}],"border-w-t":[{"border-t":M()}],"border-w-r":[{"border-r":M()}],"border-w-b":[{"border-b":M()}],"border-w-l":[{"border-l":M()}],"divide-x":[{"divide-x":M()}],"divide-x-reverse":["divide-x-reverse"],"divide-y":[{"divide-y":M()}],"divide-y-reverse":["divide-y-reverse"],"border-style":[{border:[...oe(),"hidden","none"]}],"divide-style":[{divide:[...oe(),"hidden","none"]}],"border-color":[{border:c()}],"border-color-x":[{"border-x":c()}],"border-color-y":[{"border-y":c()}],"border-color-s":[{"border-s":c()}],"border-color-e":[{"border-e":c()}],"border-color-bs":[{"border-bs":c()}],"border-color-be":[{"border-be":c()}],"border-color-t":[{"border-t":c()}],"border-color-r":[{"border-r":c()}],"border-color-b":[{"border-b":c()}],"border-color-l":[{"border-l":c()}],"divide-color":[{divide:c()}],"outline-style":[{outline:[...oe(),"none","hidden"]}],"outline-offset":[{"outline-offset":[u,i,s]}],"outline-w":[{outline:["",u,ee,Q]}],"outline-color":[{outline:c()}],shadow:[{shadow:["","inner","none",y,ie,se]}],"shadow-color":[{shadow:c()}],"inset-shadow":[{"inset-shadow":["none",w,ie,se]}],"inset-shadow-color":[{"inset-shadow":c()}],"ring-w":[{ring:M()}],"ring-w-inset":["ring-inset"],"ring-color":[{ring:c()}],"ring-offset-w":[{"ring-offset":[u,Q]}],"ring-offset-color":[{"ring-offset":c()}],"inset-ring-w":[{"inset-ring":M()}],"inset-ring-color":[{"inset-ring":c()}],"text-shadow":[{"text-shadow":["none",E,ie,se]}],"text-shadow-color":[{"text-shadow":c()}],opacity:[{opacity:[u,i,s]}],"mix-blend":[{"mix-blend":[...xe(),"plus-darker","plus-lighter"]}],"bg-blend":[{"bg-blend":xe()}],"mask-clip":[{"mask-clip":["border","padding","content","fill","stroke","view"]},"mask-no-clip"],"mask-composite":[{mask:["add","subtract","intersect","exclude"]}],"mask-image-linear-pos":[{"mask-linear":[u,i,s]}],"mask-image-linear-from-pos":[{"mask-linear-from":A()}],"mask-image-linear-to-pos":[{"mask-linear-to":A()}],"mask-image-linear-from-color":[{"mask-linear-from":c()}],"mask-image-linear-to-color":[{"mask-linear-to":c()}],"mask-image-t-from-pos":[{"mask-t-from":A()}],"mask-image-t-to-pos":[{"mask-t-to":A()}],"mask-image-t-from-color":[{"mask-t-from":c()}],"mask-image-t-to-color":[{"mask-t-to":c()}],"mask-image-r-from-pos":[{"mask-r-from":A()}],"mask-image-r-to-pos":[{"mask-r-to":A()}],"mask-image-r-from-color":[{"mask-r-from":c()}],"mask-image-r-to-color":[{"mask-r-to":c()}],"mask-image-b-from-pos":[{"mask-b-from":A()}],"mask-image-b-to-pos":[{"mask-b-to":A()}],"mask-image-b-from-color":[{"mask-b-from":c()}],"mask-image-b-to-color":[{"mask-b-to":c()}],"mask-image-l-from-pos":[{"mask-l-from":A()}],"mask-image-l-to-pos":[{"mask-l-to":A()}],"mask-image-l-from-color":[{"mask-l-from":c()}],"mask-image-l-to-color":[{"mask-l-to":c()}],"mask-image-x-from-pos":[{"mask-x-from":A()}],"mask-image-x-to-pos":[{"mask-x-to":A()}],"mask-image-x-from-color":[{"mask-x-from":c()}],"mask-image-x-to-color":[{"mask-x-to":c()}],"mask-image-y-from-pos":[{"mask-y-from":A()}],"mask-image-y-to-pos":[{"mask-y-to":A()}],"mask-image-y-from-color":[{"mask-y-from":c()}],"mask-image-y-to-color":[{"mask-y-to":c()}],"mask-image-radial":[{"mask-radial":[i,s]}],"mask-image-radial-from-pos":[{"mask-radial-from":A()}],"mask-image-radial-to-pos":[{"mask-radial-to":A()}],"mask-image-radial-from-color":[{"mask-radial-from":c()}],"mask-image-radial-to-color":[{"mask-radial-to":c()}],"mask-image-radial-shape":[{mask:["circle","ellipse"]}],"mask-image-radial-size":[{"mask-radial":[{closest:["side","corner"],farthest:["side","corner"]}]}],"mask-image-radial-pos":[{"mask-radial-at":_()}],"mask-image-conic-pos":[{"mask-conic":[u,i,s]}],"mask-image-conic-from-pos":[{"mask-conic-from":A()}],"mask-image-conic-to-pos":[{"mask-conic-to":A()}],"mask-image-conic-from-color":[{"mask-conic-from":c()}],"mask-image-conic-to-color":[{"mask-conic-to":c()}],"mask-mode":[{mask:["alpha","luminance","match"]}],"mask-origin":[{"mask-origin":["border","padding","content","fill","stroke","view"]}],"mask-position":[{mask:D()}],"mask-repeat":[{mask:he()}],"mask-size":[{mask:ge()}],"mask-type":[{"mask-type":["alpha","luminance"]}],"mask-image":[{mask:["none",i,s]}],filter:[{filter:["","none",i,s]}],blur:[{blur:ye()}],brightness:[{brightness:[u,i,s]}],contrast:[{contrast:[u,i,s]}],"drop-shadow":[{"drop-shadow":["","none",N,ie,se]}],"drop-shadow-color":[{"drop-shadow":c()}],grayscale:[{grayscale:["",u,i,s]}],"hue-rotate":[{"hue-rotate":[u,i,s]}],invert:[{invert:["",u,i,s]}],saturate:[{saturate:[u,i,s]}],sepia:[{sepia:["",u,i,s]}],"backdrop-filter":[{"backdrop-filter":["","none",i,s]}],"backdrop-blur":[{"backdrop-blur":ye()}],"backdrop-brightness":[{"backdrop-brightness":[u,i,s]}],"backdrop-contrast":[{"backdrop-contrast":[u,i,s]}],"backdrop-grayscale":[{"backdrop-grayscale":["",u,i,s]}],"backdrop-hue-rotate":[{"backdrop-hue-rotate":[u,i,s]}],"backdrop-invert":[{"backdrop-invert":["",u,i,s]}],"backdrop-opacity":[{"backdrop-opacity":[u,i,s]}],"backdrop-saturate":[{"backdrop-saturate":[u,i,s]}],"backdrop-sepia":[{"backdrop-sepia":["",u,i,s]}],"border-collapse":[{border:["collapse","separate"]}],"border-spacing":[{"border-spacing":l()}],"border-spacing-x":[{"border-spacing-x":l()}],"border-spacing-y":[{"border-spacing-y":l()}],"table-layout":[{table:["auto","fixed"]}],caption:[{caption:["top","bottom"]}],transition:[{transition:["","all","colors","opacity","shadow","transform","none",i,s]}],"transition-behavior":[{transition:["normal","discrete"]}],duration:[{duration:[u,"initial",i,s]}],ease:[{ease:["linear","initial",v,i,s]}],delay:[{delay:[u,i,s]}],animate:[{animate:["none",S,i,s]}],backface:[{backface:["hidden","visible"]}],perspective:[{perspective:[L,i,s]}],"perspective-origin":[{"perspective-origin":_()}],rotate:[{rotate:re()}],"rotate-x":[{"rotate-x":re()}],"rotate-y":[{"rotate-y":re()}],"rotate-z":[{"rotate-z":re()}],scale:[{scale:ne()}],"scale-x":[{"scale-x":ne()}],"scale-y":[{"scale-y":ne()}],"scale-z":[{"scale-z":ne()}],"scale-3d":["scale-3d"],skew:[{skew:ce()}],"skew-x":[{"skew-x":ce()}],"skew-y":[{"skew-y":ce()}],transform:[{transform:[i,s,"","none","gpu","cpu"]}],"transform-origin":[{origin:_()}],"transform-style":[{transform:["3d","flat"]}],"transform-box":[{transform:["content","border","fill","stroke","view"]}],translate:[{translate:ae()}],"translate-x":[{"translate-x":ae()}],"translate-y":[{"translate-y":ae()}],"translate-z":[{"translate-z":ae()}],"translate-none":["translate-none"],"translate-3d":["translate-3d"],zoom:[{zoom:[G,i,s]}],accent:[{accent:c()}],appearance:[{appearance:["none","auto"]}],"caret-color":[{caret:c()}],"color-scheme":[{scheme:["normal","dark","light","light-dark","only-dark","only-light"]}],cursor:[{cursor:["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out",i,s]}],"field-sizing":[{"field-sizing":["fixed","content"]}],"pointer-events":[{"pointer-events":["auto","none"]}],resize:[{resize:["none","","y","x"]}],"scroll-behavior":[{scroll:["auto","smooth"]}],"scrollbar-thumb-color":[{"scrollbar-thumb":c()}],"scrollbar-track-color":[{"scrollbar-track":c()}],"scrollbar-gutter":[{"scrollbar-gutter":["auto","stable","both"]}],"scrollbar-w":[{scrollbar:["auto","thin","none"]}],"scroll-m":[{"scroll-m":l()}],"scroll-mx":[{"scroll-mx":l()}],"scroll-my":[{"scroll-my":l()}],"scroll-ms":[{"scroll-ms":l()}],"scroll-me":[{"scroll-me":l()}],"scroll-mbs":[{"scroll-mbs":l()}],"scroll-mbe":[{"scroll-mbe":l()}],"scroll-mt":[{"scroll-mt":l()}],"scroll-mr":[{"scroll-mr":l()}],"scroll-mb":[{"scroll-mb":l()}],"scroll-ml":[{"scroll-ml":l()}],"scroll-p":[{"scroll-p":l()}],"scroll-px":[{"scroll-px":l()}],"scroll-py":[{"scroll-py":l()}],"scroll-ps":[{"scroll-ps":l()}],"scroll-pe":[{"scroll-pe":l()}],"scroll-pbs":[{"scroll-pbs":l()}],"scroll-pbe":[{"scroll-pbe":l()}],"scroll-pt":[{"scroll-pt":l()}],"scroll-pr":[{"scroll-pr":l()}],"scroll-pb":[{"scroll-pb":l()}],"scroll-pl":[{"scroll-pl":l()}],"snap-align":[{snap:["start","end","center","align-none"]}],"snap-stop":[{snap:["normal","always"]}],"snap-type":[{snap:["none","x","y","both"]}],"snap-strictness":[{snap:["mandatory","proximity"]}],touch:[{touch:["auto","none","manipulation"]}],"touch-x":[{"touch-pan":["x","left","right"]}],"touch-y":[{"touch-pan":["y","up","down"]}],"touch-pz":["touch-pinch-zoom"],select:[{select:["none","text","all","auto"]}],"will-change":[{"will-change":["auto","scroll","contents","transform",i,s]}],fill:[{fill:["none",...c()]}],"stroke-w":[{stroke:[u,ee,Q,Ht]}],stroke:[{stroke:["none",...c()]}],"forced-color-adjust":[{"forced-color-adjust":["auto","none"]}]},conflictingClassGroups:{"container-named":["container-type"],overflow:["overflow-x","overflow-y"],overscroll:["overscroll-x","overscroll-y"],inset:["inset-x","inset-y","inset-bs","inset-be","start","end","top","right","bottom","left"],"inset-x":["start","end","right","left"],"inset-y":["inset-bs","inset-be","top","bottom"],flex:["basis","grow","shrink"],gap:["gap-x","gap-y"],"place-content":["align-content","justify-content"],"place-items":["align-items","justify-items"],"place-self":["align-self","justify-self"],p:["px","py","ps","pe","pbs","pbe","pt","pr","pb","pl"],px:["ps","pe","pr","pl"],py:["pbs","pbe","pt","pb"],m:["mx","my","ms","me","mbs","mbe","mt","mr","mb","ml"],mx:["ms","me","mr","ml"],my:["mbs","mbe","mt","mb"],size:["w","h"],"font-size":["leading"],"fvn-normal":["fvn-ordinal","fvn-slashed-zero","fvn-figure","fvn-spacing","fvn-fraction"],"fvn-ordinal":["fvn-normal"],"fvn-slashed-zero":["fvn-normal"],"fvn-figure":["fvn-normal"],"fvn-spacing":["fvn-normal"],"fvn-fraction":["fvn-normal"],"line-clamp":["display","overflow"],truncate:["text-overflow","overflow","overflow-x","overflow-y","whitespace"],sr:["not-sr","position","size","w","h","p","px","py","ps","pe","pbs","pbe","pt","pr","pb","pl","m","mx","my","ms","me","mbs","mbe","mt","mr","mb","ml","overflow","overflow-x","overflow-y","whitespace"],"not-sr":["sr"],rounded:["rounded-s","rounded-e","rounded-t","rounded-r","rounded-b","rounded-l","rounded-ss","rounded-se","rounded-ee","rounded-es","rounded-tl","rounded-tr","rounded-br","rounded-bl"],"rounded-s":["rounded-ss","rounded-es"],"rounded-e":["rounded-se","rounded-ee"],"rounded-t":["rounded-tl","rounded-tr"],"rounded-r":["rounded-tr","rounded-br"],"rounded-b":["rounded-br","rounded-bl"],"rounded-l":["rounded-tl","rounded-bl"],"border-spacing":["border-spacing-x","border-spacing-y"],"border-w":["border-w-x","border-w-y","border-w-s","border-w-e","border-w-bs","border-w-be","border-w-t","border-w-r","border-w-b","border-w-l"],"border-w-x":["border-w-s","border-w-e","border-w-r","border-w-l"],"border-w-y":["border-w-bs","border-w-be","border-w-t","border-w-b"],"border-color":["border-color-x","border-color-y","border-color-s","border-color-e","border-color-bs","border-color-be","border-color-t","border-color-r","border-color-b","border-color-l"],"border-color-x":["border-color-s","border-color-e","border-color-r","border-color-l"],"border-color-y":["border-color-bs","border-color-be","border-color-t","border-color-b"],"mask-image-x-from-pos":["mask-image-r-from-pos","mask-image-l-from-pos"],"mask-image-x-to-pos":["mask-image-r-to-pos","mask-image-l-to-pos"],"mask-image-x-from-color":["mask-image-r-from-color","mask-image-l-from-color"],"mask-image-x-to-color":["mask-image-r-to-color","mask-image-l-to-color"],"mask-image-y-from-pos":["mask-image-t-from-pos","mask-image-b-from-pos"],"mask-image-y-to-pos":["mask-image-t-to-pos","mask-image-b-to-pos"],"mask-image-y-from-color":["mask-image-t-from-color","mask-image-b-from-color"],"mask-image-y-to-color":["mask-image-t-to-color","mask-image-b-to-color"],translate:["translate-x","translate-y","translate-none"],"translate-none":["translate","translate-x","translate-y","translate-z","translate-3d"],"translate-x":["translate-none"],"translate-y":["translate-none"],"translate-z":["translate-none"],"translate-3d":["translate-none"],"scroll-m":["scroll-mx","scroll-my","scroll-ms","scroll-me","scroll-mbs","scroll-mbe","scroll-mt","scroll-mr","scroll-mb","scroll-ml"],"scroll-mx":["scroll-ms","scroll-me","scroll-mr","scroll-ml"],"scroll-my":["scroll-mbs","scroll-mbe","scroll-mt","scroll-mb"],"scroll-p":["scroll-px","scroll-py","scroll-ps","scroll-pe","scroll-pbs","scroll-pbe","scroll-pt","scroll-pr","scroll-pb","scroll-pl"],"scroll-px":["scroll-ps","scroll-pe","scroll-pr","scroll-pl"],"scroll-py":["scroll-pbs","scroll-pbe","scroll-pt","scroll-pb"],contain:["contain-size","contain-layout","contain-paint","contain-style"],"contain-size":["contain"],"contain-layout":["contain"],"contain-paint":["contain"],"contain-style":["contain"],touch:["touch-x","touch-y","touch-pz"],"touch-x":["touch"],"touch-y":["touch"],"touch-pz":["touch"]},conflictingClassGroupModifiers:{"font-size":["leading"]},postfixLookupClassGroups:["container-type"],orderSensitiveModifiers:["*","**","after","backdrop","before","details-content","file","first-letter","first-line","marker","placeholder","selection"]}};var qe=Rt(oo);function Xe(...e){return qe(Ae(e))}var p=V(J(),1),ro=6500,no=48;function ao(e){let t=(e??"en").toLowerCase();return t.startsWith("zh")?/hant|tw|hk|mo/.test(t)?"zh-TW":"zh-CN":t.startsWith("ja")?"ja":"en"}var so={en:{region:"Upcoming events and featured courses",prev:"Previous slide",next:"Next slide",defaultCta:"View details",slide:(e,t,o)=>`Slide ${e+1} of ${t}: ${o}`,goTo:e=>`Go to: ${e}`,dot:(e,t)=>`Slide ${e+1}: ${t}`,hit:(e,t)=>`${e}: ${t}`},"zh-TW":{region:"\u8FD1\u671F\u6D3B\u52D5\u8207\u7CBE\u9078\u8AB2\u7A0B",prev:"\u4E0A\u4E00\u5F35",next:"\u4E0B\u4E00\u5F35",defaultCta:"\u67E5\u770B\u8A73\u60C5",slide:(e,t,o)=>`\u7B2C ${e+1} \u5F35\uFF0C\u5171 ${t} \u5F35\uFF1A${o}`,goTo:e=>`\u524D\u5F80\uFF1A${e}`,dot:(e,t)=>`\u7B2C ${e+1} \u5F35\uFF1A${t}`,hit:(e,t)=>`${e}\uFF1A${t}`},"zh-CN":{region:"\u8FD1\u671F\u6D3B\u52A8\u4E0E\u7CBE\u9009\u8BFE\u7A0B",prev:"\u4E0A\u4E00\u5F20",next:"\u4E0B\u4E00\u5F20",defaultCta:"\u67E5\u770B\u8BE6\u60C5",slide:(e,t,o)=>`\u7B2C ${e+1} \u5F20\uFF0C\u5171 ${t} \u5F20\uFF1A${o}`,goTo:e=>`\u524D\u5F80\uFF1A${e}`,dot:(e,t)=>`\u7B2C ${e+1} \u5F20\uFF1A${t}`,hit:(e,t)=>`${e}\uFF1A${t}`},ja:{region:"\u4ECA\u5F8C\u306E\u30A4\u30D9\u30F3\u30C8\u3068\u304A\u3059\u3059\u3081\u30B3\u30FC\u30B9",prev:"\u524D\u306E\u30B9\u30E9\u30A4\u30C9",next:"\u6B21\u306E\u30B9\u30E9\u30A4\u30C9",defaultCta:"\u8A73\u7D30\u3092\u898B\u308B",slide:(e,t,o)=>`\u30B9\u30E9\u30A4\u30C9 ${e+1}/${t}\uFF1A${o}`,goTo:e=>`${e}\u3078\u79FB\u52D5`,dot:(e,t)=>`\u30B9\u30E9\u30A4\u30C9 ${e+1}\uFF1A${t}`,hit:(e,t)=>`${e}\uFF1A${t}`}};function io(e,t,o,r){let a=(e-t+o)%o;return o%2===0&&a===o/2?r>0?-a:a:a>o/2?a-o:a}function lo(){let[e,t]=(0,C.useState)(!1);return(0,C.useEffect)(()=>{let o=window.matchMedia("(prefers-reduced-motion: reduce)"),r=()=>t(o.matches);return r(),o.addEventListener("change",r),()=>o.removeEventListener("change",r)},[]),e}function co({slide:e}){return(0,p.jsxs)(p.Fragment,{children:[e.image?(0,p.jsx)("img",{src:e.image,alt:e.imageAlt??e.title,draggable:!1,className:"absolute inset-0 h-full w-full object-cover"}):e.cover!=null?(0,p.jsx)("div",{className:"absolute inset-0",children:e.cover}):(0,p.jsx)("div",{className:"absolute inset-0",style:{background:"var(--card-raised)"}}),e.overlayTitle&&(0,p.jsxs)("div",{className:"absolute inset-0",style:{containerType:"inline-size"},children:[(0,p.jsx)("div",{className:"absolute inset-0",style:{background:"linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.6) 75%, rgba(0,0,0,0.85) 100%)"}}),(0,p.jsxs)("div",{className:"absolute inset-x-0 bottom-0",style:{padding:"4.5cqw",paddingRight:"20cqw"},children:[(0,p.jsx)("div",{className:"line-clamp-1 font-semibold uppercase tracking-[0.2em]",style:{fontSize:"clamp(9px,1.6cqw,14px)",marginBottom:"1cqw",color:e.overlayColor??"var(--accent-gold)"},children:e.subtitle}),(0,p.jsx)("div",{className:"line-clamp-2 font-serif font-normal leading-tight tracking-[-0.01em]",style:{fontSize:"clamp(16px,3.6cqw,38px)",color:"#f5f5f5"},children:e.title})]})]})]})}function Ue({dir:e}){return(0,p.jsx)("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,children:e==="left"?(0,p.jsx)("path",{d:"M15 18l-6-6 6-6"}):(0,p.jsx)("path",{d:"M9 18l6-6-6-6"})})}function Ye({items:e,intro:t,slideMs:o=ro,theme:r="dark",accent:a,onSelect:b,locale:d="en",labels:f,className:x}){let m={...so[ao(d)],...f},y=e.length,[w,E]=(0,C.useState)(0),[N,B]=(0,C.useState)(1),L=lo(),[P,v]=(0,C.useState)(!1),[S,W]=(0,C.useState)(!1),[X,_]=(0,C.useState)(!1),$=(0,C.useRef)([]),R=(0,C.useRef)(null),l=(0,C.useRef)(!1);(0,C.useEffect)(()=>{let n=()=>_(document.hidden);return document.addEventListener("visibilitychange",n),()=>document.removeEventListener("visibilitychange",n)},[]);let k=(0,C.useCallback)((n,h)=>{if(y<2)return;let g=(n%y+y)%y;E(c=>{if(g===c)return c;if(h)B(h);else{let D=(g-c+y)%y;B(D<=y/2?1:-1)}return g})},[y]),K=(0,C.useCallback)(()=>k(w+1,1),[k,w]),Z=(0,C.useCallback)(()=>k(w-1,-1),[k,w]),U=y>1&&!L,te=U&&!P&&!S&&!X,Y=e.map((n,h)=>io(h,w,y,N)),F=Y.map((n,h)=>{let g=$.current[h];return g!==void 0&&g!==n&&Math.sign(g)!==Math.sign(n)&&Math.sign(g)!==0&&Math.sign(n)!==0});(0,C.useEffect)(()=>{$.current=Y});let I=n=>{if(n.pointerType!=="mouse")return;let h=n.currentTarget,g=h.getBoundingClientRect();h.style.setProperty("--mx",`${(n.clientX-g.left)/g.width*100}%`),h.style.setProperty("--my",`${(n.clientY-g.top)/g.height*100}%`)};return y===0?null:(0,p.jsxs)("section",{className:Xe("hbc-root",x),"data-theme":r,style:a?{"--accent-gold":a}:void 0,"aria-roledescription":"carousel","aria-label":m.region,onPointerEnter:n=>n.pointerType==="mouse"&&v(!0),onPointerLeave:()=>v(!1),onFocus:n=>{n.target.matches?.(":focus-visible")&&W(!0)},onBlur:n=>{n.currentTarget.contains(n.relatedTarget)||W(!1)},onKeyDown:n=>{n.key==="ArrowRight"?(n.preventDefault(),K()):n.key==="ArrowLeft"&&(n.preventDefault(),Z())},children:[(0,p.jsx)("style",{children:po}),(0,p.jsx)("div",{className:"hbc-ambient","aria-hidden":!0,children:e.map((n,h)=>(0,p.jsx)("div",{className:"hbc-ambient-layer","data-active":h===w,children:n.image?(0,p.jsx)("img",{src:n.image,alt:"",className:"absolute inset-0 h-full w-full object-cover"}):n.accentFrom?(0,p.jsx)("div",{className:"absolute inset-0",style:{background:n.accentFrom}}):null},n.key))}),(0,p.jsx)("div",{className:"hbc-scrim","aria-hidden":!0}),(0,p.jsxs)("div",{className:"hbc-inner",children:[t&&(0,p.jsx)("div",{className:"hbc-intro",children:t}),(0,p.jsxs)("div",{className:"hbc-track",onPointerDown:n=>{y<2||n.pointerType==="mouse"&&n.button!==0||(R.current={x:n.clientX,y:n.clientY,moved:!1})},onPointerMove:n=>{let h=R.current;h&&Math.abs(n.clientX-h.x)>8&&(h.moved=!0)},onPointerUp:n=>{let h=R.current;if(R.current=null,!h)return;let g=n.clientX-h.x;Math.abs(g)>=no&&Math.abs(g)>Math.abs(n.clientY-h.y)&&(l.current=!0,g<0?K():Z())},onPointerCancel:()=>{R.current=null},onClickCapture:n=>{l.current&&(l.current=!1,n.preventDefault(),n.stopPropagation())},children:[e.map((n,h)=>{let g=Y[h],c=g===0?"front":Math.abs(g)===1?"side":"hidden",D=n.cta??m.defaultCta;return(0,p.jsxs)("div",{className:"hbc-slide","data-pos":c,"data-jump":F[h]||void 0,role:"group","aria-roledescription":"slide","aria-label":m.slide(h,y,n.title),"aria-hidden":c!=="front",onPointerMove:c==="front"?I:void 0,style:{"--o":g,"--origin":g>0?"0%":g<0?"100%":"50%"},children:[(0,p.jsxs)("div",{className:"hbc-frame",children:[(0,p.jsx)("div",{className:"hbc-media",children:(0,p.jsx)(co,{slide:n})}),(0,p.jsx)("span",{className:"hbc-glare","aria-hidden":!0})]}),(0,p.jsxs)("div",{className:"hbc-panel",children:[(0,p.jsxs)("div",{className:"hbc-panel-text",children:[(0,p.jsxs)("div",{className:"hbc-meta-row",children:[n.badge&&(0,p.jsx)("span",{className:"inline-flex items-center rounded-full px-2.5 py-0.5 text-[12px] font-semibold",style:{background:"var(--accent-gold)",color:"#0a0a0a"},children:n.badge}),n.eyebrow&&(0,p.jsx)("span",{className:"font-semibold uppercase tracking-[0.12em] text-[12px]",style:{color:"var(--accent-gold)"},children:n.eyebrow}),(n.meta||n.price)&&(0,p.jsx)("span",{children:[n.meta,n.price].filter(Boolean).join(" \xB7 ")})]}),(0,p.jsx)("h2",{className:"hbc-title",title:n.title,children:n.title})]}),(0,p.jsxs)("span",{className:"hbc-cta","aria-hidden":!0,children:[D," \u2192"]})]}),(0,p.jsx)("span",{className:"hbc-ring","aria-hidden":!0}),c==="front"?n.href?(0,p.jsx)("a",{href:n.href,className:"hbc-hit","aria-label":m.hit(n.title,D),draggable:!1}):(0,p.jsx)("button",{type:"button",className:"hbc-hit","aria-label":m.hit(n.title,D),onClick:()=>b?.(n,h)}):(0,p.jsx)("button",{type:"button",className:"hbc-hit",tabIndex:-1,"aria-label":m.goTo(n.title),onClick:()=>k(h,g>0?1:-1)})]},n.key)}),y>1&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)("button",{type:"button",className:"hbc-arrow hbc-arrow-prev",onClick:Z,"aria-label":m.prev,children:(0,p.jsx)(Ue,{dir:"left"})}),(0,p.jsx)("button",{type:"button",className:"hbc-arrow hbc-arrow-next",onClick:K,"aria-label":m.next,children:(0,p.jsx)(Ue,{dir:"right"})})]})]}),y>1&&(0,p.jsx)("div",{className:"hbc-dots",children:e.map((n,h)=>{let g=h===w;return(0,p.jsx)("button",{type:"button",className:"hbc-dot","aria-current":g,"aria-label":m.dot(h,n.title),"data-static":g&&!U||void 0,onClick:()=>k(h),style:{"--dur":`${o}ms`,"--play":te?"running":"paused"},children:(0,p.jsx)("span",{className:"hbc-dot-fill",onAnimationEnd:g?K:void 0},g?`run-${w}`:"idle")},n.key)})})]})]})}var po=`
.hbc-root {
  --bg: #0a0a0a;
  --text-primary: #f5f5f5;
  --text-secondary: #a3a3a3;
  --card: #141414;
  --card-raised: #1a1a1a;
  --border: rgb(255 255 255 / 0.08);
  --accent-gold: #7aa2ff;
  --hero-bg: #0a0a0a;
  --gap: 28px;
  --side-scale: 0.86;
  --side-dim: brightness(0.5) saturate(0.75);
  --side-dim-hover: brightness(0.72) saturate(0.9);
  --ambient-opacity: 0.22;
  --scrim: rgba(12, 10, 9, 0.5);
  container-type: inline-size;
  position: relative;
  overflow: hidden;
  isolation: isolate;
  background: linear-gradient(180deg, transparent 78%, var(--bg) 100%), var(--hero-bg);
  color: var(--text-primary);
}
.hbc-root[data-theme="light"] {
  --bg: #fafafa;
  --text-primary: #171717;
  --text-secondary: #525252;
  --card: #ffffff;
  --card-raised: #f5f5f5;
  --border: rgba(28, 25, 23, 0.08);
  --accent-gold: #2f6bff;
  --hero-bg: #fafafa;
  --side-dim: saturate(0.7) opacity(0.55);
  --side-dim-hover: saturate(0.9) opacity(0.8);
  --ambient-opacity: 0.16;
  --scrim: rgba(250, 250, 249, 0.6);
}
.hbc-ambient {
  position: absolute;
  inset: -12%;
  z-index: -2;
  pointer-events: none;
  -webkit-mask-image: linear-gradient(180deg, #000 0%, #000 50%, transparent 88%);
  mask-image: linear-gradient(180deg, #000 0%, #000 50%, transparent 88%);
}
.hbc-ambient-layer {
  position: absolute;
  inset: 0;
  opacity: 0;
  filter: blur(56px);
  transform: scale(1.1);
  transition: opacity 1.2s ease;
}
.hbc-ambient-layer[data-active="true"] { opacity: var(--ambient-opacity); }
.hbc-scrim {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    linear-gradient(180deg, var(--scrim) 0%, transparent 28%),
    radial-gradient(130% 80% at 50% 35%, transparent 45%, var(--scrim) 100%);
}
.hbc-inner {
  /* Width of the centre card: at most 1040, narrow containers keep 32px on each side so a sliver of the neighbours shows */
  --card-w: min(1040px, calc(100cqw - 64px));
  /* Fixed height of the text area in the lower half: every card is the same height, so the stack never jumps on change */
  --panel-h: 168px;
  position: relative;
  padding: 28px 0 28px;
}
.hbc-intro {
  width: var(--card-w);
  margin: 0 auto 18px;
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px 20px;
}
.hbc-track {
  position: relative;
  height: calc(var(--card-w) * 9 / 16 + var(--panel-h));
  perspective: 1600px;
  perspective-origin: 50% 50%;
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
}
.hbc-slide {
  position: absolute;
  top: 0;
  left: 50%;
  width: var(--card-w);
  height: calc(var(--card-w) * 9 / 16 + var(--panel-h));
  margin-left: calc(var(--card-w) / -2);
  display: flex;
  flex-direction: column;
  border-radius: 20px;
  overflow: hidden;
  background: var(--card);
  /* Side cards scale from their inner edge, which always sits one gap away from the centre card */
  transform:
    translateX(calc(var(--o) * (100% + var(--gap))))
    rotateY(calc(var(--o) * -9deg))
    scale(var(--s));
  transform-origin: var(--origin, 50%) 50%;
  opacity: var(--op);
  filter: var(--filter, none);
  transition:
    transform 0.85s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.5s ease,
    filter 0.6s ease,
    box-shadow 0.6s ease;
  will-change: transform;
}
.hbc-slide[data-pos="front"] {
  --s: 1;
  --op: 1;
  z-index: 3;
  box-shadow: 0 22px 44px -22px rgba(0, 0, 0, 0.55), 0 0 0 1px var(--border);
}
.hbc-slide[data-pos="side"] {
  --s: var(--side-scale);
  --op: 1;
  --filter: var(--side-dim);
  z-index: 2;
  cursor: pointer;
  box-shadow: 0 16px 32px -18px rgba(0, 0, 0, 0.45);
}
.hbc-slide[data-pos="side"]:hover { --filter: var(--side-dim-hover); }
.hbc-slide[data-pos="hidden"] {
  --s: 0.7;
  --op: 0;
  z-index: 1;
  pointer-events: none;
}
/* The card that wraps around to the other side: no slide, only a fade in */
.hbc-slide[data-jump="true"] {
  transition: opacity 0.5s ease, filter 0.6s ease;
  animation: hbc-jump-in 0.55s ease both;
}
@keyframes hbc-jump-in { from { opacity: 0; } }
.hbc-frame {
  position: relative;
  flex: none;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: var(--card-raised);
}
.hbc-media { position: absolute; inset: 0; }
.hbc-panel {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 12px;
  padding: 14px 16px 16px;
  border-top: 1px solid var(--border);
  background: var(--card);
}
.hbc-panel-text { min-width: 0; }
/* Ken Burns: the current card slowly zooms in */
.hbc-slide[data-pos="front"] .hbc-media { animation: hbc-kenburns 9s ease-out both; }
@keyframes hbc-kenburns { from { transform: scale(1); } to { transform: scale(1.055); } }
.hbc-glare {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  background: radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(255, 255, 255, 0.22), rgba(255, 255, 255, 0.04) 36%, transparent 62%);
  mix-blend-mode: soft-light;
  transition: opacity 0.35s ease;
}
.hbc-slide[data-pos="front"]:hover .hbc-glare { opacity: 1; }
.hbc-ring {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  box-shadow: inset 0 0 0 1px var(--border);
  transition: box-shadow 0.35s ease;
}
.hbc-slide[data-pos="front"]:hover .hbc-ring { box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--accent-gold) 60%, transparent); }
.hbc-hit {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: block;
  border: 0;
  padding: 0;
  margin: 0;
  background: transparent;
  cursor: pointer;
  border-radius: inherit;
}
.hbc-hit:focus-visible { outline: 3px solid var(--accent-gold); outline-offset: -3px; }
.hbc-arrow {
  position: absolute;
  /* Aligned to the vertical centre of the cover image, not of the whole card */
  top: calc(var(--card-w) * 9 / 32);
  z-index: 5;
  display: none;
  width: 52px;
  height: 52px;
  margin-top: -26px;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  border: 1px solid rgb(255 255 255 / 0.14);
  background: rgba(22, 20, 18, 0.92);
  color: #f5f5f5;
  cursor: pointer;
  transition: transform 0.2s ease, background 0.2s ease;
}
.hbc-arrow:hover { background: rgba(28, 26, 23, 0.96); transform: scale(1.08); }
.hbc-arrow:active { transform: scale(0.96); }
.hbc-arrow:focus-visible { outline: 3px solid var(--accent-gold); outline-offset: 3px; }
.hbc-arrow-prev { left: calc(50% - var(--card-w) / 2 - 26px); }
.hbc-arrow-next { right: calc(50% - var(--card-w) / 2 - 26px); }
.hbc-cta {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 46px;
  padding: 0 24px;
  border-radius: 12px;
  font-weight: 600;
  font-size: 15px;
  /* Brand accent: set --sunui-spot to use your own brand color; without it the default colors stay */
  background: var(--sunui-spot, var(--text-primary));
  color: var(--sunui-spot-foreground, var(--bg));
  transition: transform 0.2s ease;
  white-space: nowrap;
}
.hbc-slide[data-pos="front"]:hover .hbc-cta { transform: translateY(-2px); }
.hbc-slide[data-pos="side"] .hbc-cta,
.hbc-slide[data-pos="hidden"] .hbc-cta {
  background: color-mix(in srgb, var(--text-primary) 14%, transparent);
  color: var(--text-secondary);
}
.hbc-dots {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 2px;
  margin: 14px auto 0;
  height: 22px;
}
.hbc-dot {
  position: relative;
  width: 18px;
  height: 22px;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  border-radius: 999px;
  transition: width 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}
.hbc-dot::before {
  content: "";
  position: absolute;
  left: 6px;
  right: 6px;
  top: 50%;
  height: 6px;
  margin-top: -3px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--text-primary) 28%, transparent);
  transition: background 0.25s ease;
}
.hbc-dot:hover::before { background: color-mix(in srgb, var(--text-primary) 55%, transparent); }
.hbc-dot[aria-current="true"] { width: 52px; }
.hbc-dot[aria-current="true"]::before { background: color-mix(in srgb, var(--text-primary) 18%, transparent); }
.hbc-dot-fill {
  position: absolute;
  left: 6px;
  right: 6px;
  top: 50%;
  height: 6px;
  margin-top: -3px;
  border-radius: 999px;
  transform-origin: 0 50%;
  transform: scaleX(0);
  background: var(--sunui-spot, var(--accent-gold));
  opacity: 0;
}
.hbc-dot[aria-current="true"] .hbc-dot-fill {
  opacity: 1;
  animation: hbc-fill var(--dur) linear forwards;
  animation-play-state: var(--play);
}
/* Without autoplay the current segment is simply filled, meaning "you are here" */
.hbc-dot[aria-current="true"][data-static="true"] .hbc-dot-fill { animation: none; transform: scaleX(1); }
@keyframes hbc-fill { to { transform: scaleX(1); } }
.hbc-dot:focus-visible { outline: 2px solid var(--accent-gold); outline-offset: 1px; }
@container (min-width: 768px) {
  .hbc-inner {
    --card-w: min(1040px, calc(100cqw - 240px), max(520px, calc((100svh - 260px - var(--panel-h)) * 16 / 9)));
    --panel-h: 116px;
    padding: 36px 0 32px;
  }
  .hbc-panel {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 28px;
    padding: 0 28px;
  }
  .hbc-panel-text { flex: 1; }
  .hbc-arrow { display: inline-flex; }
}
@media (prefers-reduced-motion: reduce) {
  .hbc-slide,
  .hbc-ambient-layer { transition: opacity 0.3s ease; }
  .hbc-slide[data-pos="front"] .hbc-media,
  .hbc-slide[data-jump="true"] { animation: none; }
}
/* Fixed info bar height: the whole hero never changes height on change */
.hbc-meta-row {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  height: 24px;
  margin-bottom: 6px;
  font-size: 13.5px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  overflow: hidden;
  color: var(--text-secondary);
}
.hbc-meta-row > span { flex: none; }
.hbc-meta-row > span:last-child { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.hbc-title {
  font-weight: 600;
  font-size: clamp(17px, 1.75cqw, 24px);
  letter-spacing: -0.01em;
  line-height: 1.3;
  /* Always reserve two lines; a one-line title sits at the top */
  height: 2.6em;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  color: var(--text-primary);
  text-wrap: pretty;
}
`;var ue=V(J(),1),mo=e=>`library/open/blocks/hero-billboard-carousel/${e}.webp`,bo=[{key:"open-studio",kind:"kiln"},{key:"serif-release",kind:"type"},{key:"river-10k",kind:"run"}],uo={en:{slides:[{title:"Open wheel night at Hollow Kiln",badge:"Open",eyebrow:"Open studio",cta:"Save a seat"},{title:"Fieldnotes Serif in six weights",eyebrow:"New release",cta:"See the specimen"},{title:"Riverside 10K autumn plan",eyebrow:"Training plan",cta:"Start the plan"}]},"zh-TW":{slides:[{title:"\u7A7A\u7AAF\u9676\u85DD\uFF1A\u62C9\u576F\u958B\u653E\u591C",badge:"\u5831\u540D\u4E2D",eyebrow:"\u958B\u653E\u5DE5\u4F5C\u5BA4",cta:"\u9810\u7559\u5EA7\u4F4D"},{title:"Fieldnotes Serif \u516D\u7A2E\u5B57\u91CD",eyebrow:"\u65B0\u5B57\u9AD4\u767C\u8868",cta:"\u770B\u5B57\u9AD4\u6A23\u5F35"},{title:"\u6CB3\u6FF1 10K \u79CB\u5B63\u8A13\u7DF4",eyebrow:"\u8A13\u7DF4\u8A08\u756B",cta:"\u958B\u59CB\u8A08\u756B"}]},"zh-CN":{slides:[{title:"\u7A7A\u7A91\u9676\u827A\uFF1A\u62C9\u576F\u5F00\u653E\u591C",badge:"\u62A5\u540D\u4E2D",eyebrow:"\u5F00\u653E\u5DE5\u4F5C\u5BA4",cta:"\u9884\u7559\u5EA7\u4F4D"},{title:"Fieldnotes Serif \u516D\u79CD\u5B57\u91CD",eyebrow:"\u65B0\u5B57\u4F53\u53D1\u5E03",cta:"\u67E5\u770B\u5B57\u4F53\u6837\u5F20"},{title:"\u6CB3\u6EE8 10K \u79CB\u5B63\u8BAD\u7EC3",eyebrow:"\u8BAD\u7EC3\u8BA1\u5212",cta:"\u5F00\u59CB\u8BA1\u5212"}]},ja:{slides:[{title:"\u30DB\u30ED\u30A6\u30AD\u30EB\u30F3\uFF1A\u308D\u304F\u308D\u958B\u653E\u30CA\u30A4\u30C8",badge:"\u53D7\u4ED8\u4E2D",eyebrow:"\u30AA\u30FC\u30D7\u30F3\u30B9\u30BF\u30B8\u30AA",cta:"\u5E2D\u3092\u4E88\u7D04"},{title:"Fieldnotes Serif 6\u30A6\u30A7\u30A4\u30C8",eyebrow:"\u65B0\u66F8\u4F53\u30EA\u30EA\u30FC\u30B9",cta:"\u898B\u672C\u5E33\u3092\u898B\u308B"},{title:"\u30EA\u30D0\u30FC\u30B5\u30A4\u30C9 10K \u79CB\u5B63\u30D7\u30E9\u30F3",eyebrow:"\u30C8\u30EC\u30FC\u30CB\u30F3\u30B0",cta:"\u30D7\u30E9\u30F3\u3092\u59CB\u3081\u308B"}]}};function fe(){let e=ve(),t=ke(uo),o=bo.map((r,a)=>({key:r.key,...t.slides[a],overlayTitle:!1,image:mo(r.kind),imageAlt:"",href:`#${r.key}`}));return(0,ue.jsx)("div",{className:"w-[320px] overflow-hidden rounded-2xl",children:(0,ue.jsx)(Ye,{items:o,locale:e,className:"[&_.hbc-inner]:py-4! [&_.hbc-inner]:[--panel-h:96px]! [&_.hbc-cta]:hidden!"})})}var Ze=V(Je()),et=V(J());(0,Ze.createRoot)(document.getElementById("root")).render((0,et.jsx)(fe,{}));})();
