(()=>{var kt=Object.create;var Re=Object.defineProperty;var xt=Object.getOwnPropertyDescriptor;var wt=Object.getOwnPropertyNames;var yt=Object.getPrototypeOf,Nt=Object.prototype.hasOwnProperty;var we=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(r){throw t=0,r}};var zt=(e,t,r,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of wt(t))!Nt.call(e,n)&&n!==r&&Re(e,n,{get:()=>t[n],enumerable:!(a=xt(t,n))||a.enumerable});return e};var K=(e,t,r)=>(r=e!=null?kt(yt(e)):{},zt(t||!e||!e.__esModule?Re(r,"default",{value:e,enumerable:!0}):r,e));var Ee=we((Oo,Ie)=>{Ie.exports=window.__UIV.react});var ne=we((Fo,at)=>{at.exports=window.__UIV["react/jsx-runtime"]});var dt=we((Ko,ct)=>{ct.exports=window.__UIV["react-dom/client"]});function Pe(){return"zh-TW"}function Ae(e){return e["zh-TW"]??e.en}var h=K(Ee(),1);function Ge(e){var t,r,a="";if(typeof e=="string"||typeof e=="number")a+=e;else if(typeof e=="object")if(Array.isArray(e)){var n=e.length;for(t=0;t<n;t++)e[t]&&(r=Ge(e[t]))&&(a&&(a+=" "),a+=r)}else for(r in e)e[r]&&(a&&(a+=" "),a+=r);return a}function Be(){for(var e,t,r=0,a="",n=arguments.length;r<n;r++)(e=arguments[r])&&(t=Ge(e))&&(a&&(a+=" "),a+=t);return a}var Tt=(e,t)=>{let r=new Array(e.length+t.length);for(let a=0;a<e.length;a++)r[a]=e[a];for(let a=0;a<t.length;a++)r[e.length+a]=t[a];return r},Lt=(e,t)=>({classGroupId:e,validator:t}),_e=(e=new Map,t=null,r)=>({nextPart:e,validators:t,classGroupId:r});var We=[],Mt="arbitrary..",St=e=>{let t=Rt(e),{conflictingClassGroups:r,conflictingClassGroupModifiers:a}=e;return{getClassGroupId:c=>{if(c.startsWith("[")&&c.endsWith("]"))return Ct(c);let f=c.split("-"),g=f[0]===""&&f.length>1?1:0;return $e(f,g,t)},getConflictingClassGroupIds:(c,f)=>{if(f){let g=a[c],p=r[c];return g?p?Tt(p,g):g:p||We}return r[c]||We}}},$e=(e,t,r)=>{if(e.length-t===0)return r.classGroupId;let n=e[t],m=r.nextPart.get(n);if(m){let p=$e(e,t+1,m);if(p)return p}let c=r.validators;if(c===null)return;let f=t===0?e.join("-"):e.slice(t).join("-"),g=c.length;for(let p=0;p<g;p++){let N=c[p];if(N.validator(f))return N.classGroupId}},Ct=e=>e.slice(1,-1).indexOf(":")===-1?void 0:(()=>{let t=e.slice(1,-1),r=t.indexOf(":"),a=t.slice(0,r);return a?Mt+a:void 0})(),Rt=e=>{let{theme:t,classGroups:r}=e;return Pt(r,t)},Pt=(e,t)=>{let r=_e();for(let a in e){let n=e[a];Ne(n,r,a,t)}return r},Ne=(e,t,r,a)=>{let n=e.length;for(let m=0;m<n;m++){let c=e[m];At(c,t,r,a)}},At=(e,t,r,a)=>{if(typeof e=="string"){It(e,t,r);return}if(typeof e=="function"){Et(e,t,r,a);return}Gt(e,t,r,a)},It=(e,t,r)=>{let a=e===""?t:je(t,e);a.classGroupId=r},Et=(e,t,r,a)=>{if(Bt(e)){Ne(e(a),t,r,a);return}t.validators===null&&(t.validators=[]),t.validators.push(Lt(r,e))},Gt=(e,t,r,a)=>{let n=Object.entries(e),m=n.length;for(let c=0;c<m;c++){let[f,g]=n[c];Ne(g,je(t,f),r,a)}},je=(e,t)=>{let r=e,a=t.split("-"),n=a.length;for(let m=0;m<n;m++){let c=a[m],f=r.nextPart.get(c);f||(f=_e(),r.nextPart.set(c,f)),r=f}return r},Bt=e=>"isThemeGetter"in e&&e.isThemeGetter===!0,Wt=e=>{if(e<1)return{get:()=>{},set:()=>{}};let t=0,r=Object.create(null),a=Object.create(null),n=(m,c)=>{r[m]=c,t++,t>e&&(t=0,a=r,r=Object.create(null))};return{get(m){let c=r[m];if(c!==void 0)return c;if((c=a[m])!==void 0)return n(m,c),c},set(m,c){m in r?r[m]=c:n(m,c)}}};var Dt=[],De=(e,t,r,a,n)=>({modifiers:e,hasImportantModifier:t,baseClassName:r,maybePostfixModifierPosition:a,isExternal:n}),Ot=e=>{let{prefix:t,experimentalParseClassName:r}=e,a=n=>{let m=[],c=0,f=0,g=0,p,N=n.length;for(let z=0;z<N;z++){let M=n[z];if(c===0&&f===0){if(M===":"){m.push(n.slice(g,z)),g=z+1;continue}if(M==="/"){p=z;continue}}if(M==="[")c++;else if(M==="]")c--;else if(M==="(")f++;else if(M===")")f--;else if(M==="\\")z++;else if(M==='"'||M==="'")for(;++z<N;){let T=n[z];if(T==="\\")z++;else if(T===M)break}}let k=m.length===0?n:n.slice(g),V=k,W=!1;k.endsWith("!")?(V=k.slice(0,-1),W=!0):k.startsWith("!")&&(V=k.slice(1),W=!0);let q=W&&k.startsWith("!")?1:0,$=p&&p>g?p-g-q:void 0;return De(m,W,V,$)};if(t){let n=t+":",m=a;a=c=>c.startsWith(n)?m(c.slice(n.length)):De(Dt,!1,c,void 0,!0)}if(r){let n=a;a=m=>r({className:m,parseClassName:n})}return a},_t=e=>{let t=new Map;return e.orderSensitiveModifiers.forEach((r,a)=>{t.set(r,1e6+a)}),r=>{let a=[],n=[];for(let m=0;m<r.length;m++){let c=r[m],f=c[0]==="[",g=t.has(c);f||g?(n.length>0&&(n.sort(),a.push(...n),n=[]),a.push(c)):n.push(c)}return n.length>0&&(n.sort(),a.push(...n)),a}},$t=e=>({cache:Wt(e.cacheSize),parseClassName:Ot(e),sortModifiers:_t(e),postfixLookupClassGroupIds:jt(e),...St(e)}),jt=e=>{let t=Object.create(null),r=e.postfixLookupClassGroups;if(r)for(let a=0;a<r.length;a++)t[r[a]]=!0;return t},Ht=/\s+/,Vt=(e,t)=>{let{parseClassName:r,getClassGroupId:a,getConflictingClassGroupIds:n,sortModifiers:m,postfixLookupClassGroupIds:c}=t,f=[],g=e.trim().split(Ht),p="";for(let N=g.length-1;N>=0;N-=1){let k=g[N],{isExternal:V,modifiers:W,hasImportantModifier:q,baseClassName:$,maybePostfixModifierPosition:z}=r(k);if(V){p=k+(p.length>0?" "+p:p);continue}let M=!!z,T;if(M){let O=$.substring(0,z);T=a(O);let d=T&&c[T]?a($):void 0;d&&d!==T&&(T=d,M=!1)}else T=a($);if(!T){if(!M){p=k+(p.length>0?" "+p:p);continue}if(T=a($),!T){p=k+(p.length>0?" "+p:p);continue}M=!1}let D=W.length===0?"":W.length===1?W[0]:m(W).join(":"),ee=q?D+"!":D,F=ee+T;if(f.indexOf(F)>-1)continue;f.push(F);let _=n(T,M);for(let O=0;O<_.length;++O){let d=_[O];f.push(ee+d)}p=k+(p.length>0?" "+p:p)}return p},Ft=(...e)=>{let t=0,r,a,n="";for(;t<e.length;)(r=e[t++])&&(a=He(r))&&(n&&(n+=" "),n+=a);return n},He=e=>{if(typeof e=="string")return e;let t,r="";for(let a=0;a<e.length;a++)e[a]&&(t=He(e[a]))&&(r&&(r+=" "),r+=t);return r},Zt=(e,...t)=>{let r,a,n,m,c=g=>{let p=t.reduce((N,k)=>k(N),e());return r=$t(p),a=r.cache.get,n=r.cache.set,m=f,f(g)},f=g=>{let p=a(g);if(p)return p;let N=Vt(g,r);return n(g,N),N};return m=c,(...g)=>m(Ft(...g))},Ut=[],R=e=>{let t=r=>r[e]||Ut;return t.isThemeGetter=!0,t.themeKey=e,t},Ve=/^\[(?:(\w[\w-]*):)?(.+)\]$/i,Fe=/^\((?:(\w[\w-]*):)?(.+)\)$/i,Xt=/^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,Yt=/^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,qt=/\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/,Kt=/^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/,Ze=/^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i,Jt=/^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i,Qt=/^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,eo=/^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,J=e=>Xt.test(e),u=e=>!!e&&!Number.isNaN(Number(e)),H=e=>!!e&&Number.isInteger(Number(e)),ye=e=>e.endsWith("%")&&u(e.slice(0,-1)),X=e=>Yt.test(e),Ue=()=>!0,to=e=>(qt.test(e)||Kt.test(e))&&!Ze.test(e),oo=e=>Jt.test(e)&&!Ze.test(e),ze=()=>!1,ro=e=>Qt.test(e),ao=e=>eo.test(e),no=e=>!s(e)&&!i(e),so=e=>e.startsWith("@container")&&(e[10]==="/"&&e[11]!==void 0||e[11]==="s"&&e[16]!==void 0&&e.startsWith("-size/",10)||e[11]==="n"&&e[18]!==void 0&&e.startsWith("-normal/",10)),io=e=>Y(e,qe,ze),s=e=>Ve.test(e),ae=e=>Y(e,Ke,to),lo=e=>Y(e,Je,oo),co=e=>Y(e,xo,u),mo=e=>Y(e,et,Ue),po=e=>Y(e,Qe,ze),fo=e=>Y(e,Xe,ze),uo=e=>Y(e,Ye,ao),ve=e=>Y(e,tt,ro),i=e=>Fe.test(e),fe=e=>Q(e,Ke),go=e=>Q(e,Je,!0),bo=e=>Q(e,Qe),Oe=e=>Q(e,Xe),ho=e=>Q(e,qe),vo=e=>Q(e,Ye),ke=e=>Q(e,tt,!0),ko=e=>Q(e,et,!0),Y=(e,t,r)=>{let a=Ve.exec(e);return a?a[1]?t(a[1]):r(a[2]):!1},Q=(e,t,r=!1)=>{let a=Fe.exec(e);return a?a[1]?t(a[1]):r:!1},Xe=e=>e==="position"||e==="percentage",Ye=e=>e==="image"||e==="url",qe=e=>e==="length"||e==="size"||e==="bg-size",Ke=e=>e==="length",Je=e=>e!=="color",xo=e=>e==="number",Qe=e=>e==="family-name",et=e=>e==="number"||e==="weight",tt=e=>e==="shadow";var wo=()=>{let e=R("color"),t=R("font"),r=R("text"),a=R("font-weight"),n=R("tracking"),m=R("leading"),c=R("breakpoint"),f=R("container"),g=R("spacing"),p=R("radius"),N=R("shadow"),k=R("inset-shadow"),V=R("text-shadow"),W=R("drop-shadow"),q=R("blur"),$=R("perspective"),z=R("aspect"),M=R("ease"),T=R("animate"),D=()=>["auto","avoid","all","avoid-page","page","left","right","column"],ee=()=>["center","top","bottom","left","right","top-left","left-top","top-right","right-top","bottom-right","right-bottom","bottom-left","left-bottom"],F=()=>[...ee(),i,s],_=()=>["auto","hidden","clip","visible","scroll"],O=()=>["auto","contain","none"],d=()=>[i,s,g],I=()=>[J,"full","auto",...d()],ue=()=>[H,"none","subgrid",i,s],se=()=>["auto",{span:["full",H,i,s]},H,i,s],ie=()=>[H,"auto",i,s],le=()=>["auto","min","max","fr",u,i,s],ge=()=>["start","end","center","between","around","evenly","stretch","baseline","center-safe","end-safe"],P=()=>["start","end","center","stretch","center-safe","end-safe"],E=()=>["auto",...d()],G=()=>[J,"auto","full","dvw","dvh","lvw","lvh","svw","svh","min","max","fit",...d()],S=()=>[f,J,"screen","full","dvw","lvw","svw","min","max","fit",...d()],te=()=>[J,"screen","full","lh","dvh","lvh","svh","min","max","fit",...d()],l=()=>[e,i,s],ce=()=>[...ee(),Oe,fo,{position:[i,s]}],de=()=>["no-repeat",{repeat:["","x","y","space","round"]}],me=()=>["auto","cover","contain",ho,io,{size:[i,s]}],x=()=>[ye,fe,ae],w=()=>["","none","full",p,i,s],L=()=>["",u,fe,ae],Z=()=>["solid","dashed","dotted","double"],j=()=>["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"],v=()=>[u,ye,go,lo],he=()=>["","none",q,i,s],oe=()=>["none",u,i,s],re=()=>["none",u,i,s],pe=()=>[u,i,s],U=()=>[J,"full",...d()];return{cacheSize:500,theme:{animate:["spin","ping","pulse","bounce"],aspect:["video"],blur:[X],breakpoint:[X],color:[Ue],container:[X],"drop-shadow":[X],ease:["in","out","in-out"],font:[no],"font-weight":["thin","extralight","light","normal","medium","semibold","bold","extrabold","black"],"inset-shadow":[X],leading:["none","tight","snug","normal","relaxed","loose"],perspective:["dramatic","near","normal","midrange","distant","none"],radius:[X],shadow:[X],spacing:["px",u],text:[X],"text-shadow":[X],tracking:["tighter","tight","normal","wide","wider","widest"]},classGroups:{aspect:[{aspect:["auto","square",J,s,i,z]}],container:["container"],"container-type":[{"@container":["","normal","size",i,s]}],"container-named":[so],columns:[{columns:[u,"auto",s,i,f]}],"break-after":[{"break-after":D()}],"break-before":[{"break-before":D()}],"break-inside":[{"break-inside":["auto","avoid","avoid-page","avoid-column"]}],"box-decoration":[{"box-decoration":["slice","clone"]}],box:[{box:["border","content"]}],display:["block","inline-block","inline","flex","inline-flex","table","inline-table","table-caption","table-cell","table-column","table-column-group","table-footer-group","table-header-group","table-row-group","table-row","flow-root","grid","inline-grid","contents","list-item","hidden"],sr:["sr-only"],"not-sr":["not-sr-only"],float:[{float:["right","left","none","start","end"]}],clear:[{clear:["left","right","both","none","start","end"]}],isolation:["isolate","isolation-auto"],contain:[{contain:["none","content","strict",i,s]}],"contain-size":[{contain:["size","inline-size"]}],"contain-layout":["contain-layout"],"contain-paint":["contain-paint"],"contain-style":["contain-style"],"object-fit":[{object:["contain","cover","fill","none","scale-down"]}],"object-position":[{object:F()}],overflow:[{overflow:_()}],"overflow-x":[{"overflow-x":_()}],"overflow-y":[{"overflow-y":_()}],overscroll:[{overscroll:O()}],"overscroll-x":[{"overscroll-x":O()}],"overscroll-y":[{"overscroll-y":O()}],position:["static","fixed","absolute","relative","sticky"],inset:[{inset:I()}],"inset-x":[{"inset-x":I()}],"inset-y":[{"inset-y":I()}],start:[{"inset-s":I(),start:I()}],end:[{"inset-e":I(),end:I()}],"inset-bs":[{"inset-bs":I()}],"inset-be":[{"inset-be":I()}],top:[{top:I()}],right:[{right:I()}],bottom:[{bottom:I()}],left:[{left:I()}],visibility:["visible","invisible","collapse"],z:[{z:[H,"auto",i,s]}],basis:[{basis:[J,"full","auto",f,...d()]}],"flex-direction":[{flex:["row","row-reverse","col","col-reverse"]}],"flex-wrap":[{flex:["nowrap","wrap","wrap-reverse"]}],flex:[{flex:[u,J,"auto","initial","none",i,s]}],grow:[{grow:["",u,i,s]}],shrink:[{shrink:["",u,i,s]}],order:[{order:[H,"first","last","none",i,s]}],"grid-cols":[{"grid-cols":ue()}],"col-start-end":[{col:se()}],"col-start":[{"col-start":ie()}],"col-end":[{"col-end":ie()}],"grid-rows":[{"grid-rows":ue()}],"row-start-end":[{row:se()}],"row-start":[{"row-start":ie()}],"row-end":[{"row-end":ie()}],"grid-flow":[{"grid-flow":["row","col","dense","row-dense","col-dense"]}],"auto-cols":[{"auto-cols":le()}],"auto-rows":[{"auto-rows":le()}],gap:[{gap:d()}],"gap-x":[{"gap-x":d()}],"gap-y":[{"gap-y":d()}],"justify-content":[{justify:[...ge(),"normal"]}],"justify-items":[{"justify-items":[...P(),"normal"]}],"justify-self":[{"justify-self":["auto",...P()]}],"align-content":[{content:["normal",...ge()]}],"align-items":[{items:[...P(),{baseline:["","last"]}]}],"align-self":[{self:["auto",...P(),{baseline:["","last"]}]}],"place-content":[{"place-content":ge()}],"place-items":[{"place-items":[...P(),"baseline"]}],"place-self":[{"place-self":["auto",...P()]}],p:[{p:d()}],px:[{px:d()}],py:[{py:d()}],ps:[{ps:d()}],pe:[{pe:d()}],pbs:[{pbs:d()}],pbe:[{pbe:d()}],pt:[{pt:d()}],pr:[{pr:d()}],pb:[{pb:d()}],pl:[{pl:d()}],m:[{m:E()}],mx:[{mx:E()}],my:[{my:E()}],ms:[{ms:E()}],me:[{me:E()}],mbs:[{mbs:E()}],mbe:[{mbe:E()}],mt:[{mt:E()}],mr:[{mr:E()}],mb:[{mb:E()}],ml:[{ml:E()}],"space-x":[{"space-x":d()}],"space-x-reverse":["space-x-reverse"],"space-y":[{"space-y":d()}],"space-y-reverse":["space-y-reverse"],size:[{size:G()}],"inline-size":[{inline:["auto",...S()]}],"min-inline-size":[{"min-inline":["auto",...S()]}],"max-inline-size":[{"max-inline":["none",...S()]}],"block-size":[{block:["auto",...te()]}],"min-block-size":[{"min-block":["auto",...te()]}],"max-block-size":[{"max-block":["none",...te()]}],w:[{w:[f,"screen",...G()]}],"min-w":[{"min-w":[f,"screen","none",...G()]}],"max-w":[{"max-w":[f,"screen","none","prose",{screen:[c]},...G()]}],h:[{h:["screen","lh",...G()]}],"min-h":[{"min-h":["screen","lh","none",...G()]}],"max-h":[{"max-h":["screen","lh","none",...G()]}],"font-size":[{text:["base",r,fe,ae]}],"font-smoothing":["antialiased","subpixel-antialiased"],"font-style":["italic","not-italic"],"font-weight":[{font:[a,ko,mo]}],"font-stretch":[{"font-stretch":["ultra-condensed","extra-condensed","condensed","semi-condensed","normal","semi-expanded","expanded","extra-expanded","ultra-expanded",ye,i,s]}],"font-family":[{font:[bo,po,t]}],"font-features":[{"font-features":[i,s]}],"fvn-normal":["normal-nums"],"fvn-ordinal":["ordinal"],"fvn-slashed-zero":["slashed-zero"],"fvn-figure":["lining-nums","oldstyle-nums"],"fvn-spacing":["proportional-nums","tabular-nums"],"fvn-fraction":["diagonal-fractions","stacked-fractions"],tracking:[{tracking:[n,i,s]}],"line-clamp":[{"line-clamp":[u,"none",i,s]}],leading:[{leading:["none",m,...d()]}],"list-image":[{"list-image":["none",i,s]}],"list-style-position":[{list:["inside","outside"]}],"list-style-type":[{list:["disc","decimal","none",i,s]}],"text-alignment":[{text:["left","center","right","justify","start","end"]}],"placeholder-color":[{placeholder:l()}],"text-color":[{text:l()}],"text-decoration":["underline","overline","line-through","no-underline"],"text-decoration-style":[{decoration:[...Z(),"wavy"]}],"text-decoration-thickness":[{decoration:[u,"from-font","auto",fe,Oe,ae]}],"text-decoration-color":[{decoration:l()}],"underline-offset":[{"underline-offset":[u,"auto",i,s]}],"text-transform":["uppercase","lowercase","capitalize","normal-case"],"text-overflow":["text-ellipsis","text-clip"],truncate:["truncate"],"text-wrap":[{text:["wrap","nowrap","balance","pretty"]}],indent:[{indent:d()}],"tab-size":[{tab:[H,i,s]}],"vertical-align":[{align:["baseline","top","middle","bottom","text-top","text-bottom","sub","super",i,s]}],whitespace:[{whitespace:["normal","nowrap","pre","pre-line","pre-wrap","break-spaces"]}],break:[{break:["normal","words","all","keep"]}],wrap:[{wrap:["break-word","anywhere","normal"]}],hyphens:[{hyphens:["none","manual","auto"]}],content:[{content:["none",i,s]}],"bg-attachment":[{bg:["fixed","local","scroll"]}],"bg-clip":[{"bg-clip":["border","padding","content","text"]}],"bg-origin":[{"bg-origin":["border","padding","content"]}],"bg-position":[{bg:ce()}],"bg-repeat":[{bg:de()}],"bg-size":[{bg:me()}],"bg-image":[{bg:["none",{linear:[{to:["t","tr","r","br","b","bl","l","tl"]},H,i,s],radial:["",i,s],conic:["",H,i,s]},vo,uo]}],"bg-color":[{bg:l()}],"gradient-from-pos":[{from:x()}],"gradient-via-pos":[{via:x()}],"gradient-to-pos":[{to:x()}],"gradient-from":[{from:l()}],"gradient-via":[{via:l()}],"gradient-to":[{to:l()}],rounded:[{rounded:w()}],"rounded-s":[{"rounded-s":w()}],"rounded-e":[{"rounded-e":w()}],"rounded-t":[{"rounded-t":w()}],"rounded-r":[{"rounded-r":w()}],"rounded-b":[{"rounded-b":w()}],"rounded-l":[{"rounded-l":w()}],"rounded-ss":[{"rounded-ss":w()}],"rounded-se":[{"rounded-se":w()}],"rounded-ee":[{"rounded-ee":w()}],"rounded-es":[{"rounded-es":w()}],"rounded-tl":[{"rounded-tl":w()}],"rounded-tr":[{"rounded-tr":w()}],"rounded-br":[{"rounded-br":w()}],"rounded-bl":[{"rounded-bl":w()}],"border-w":[{border:L()}],"border-w-x":[{"border-x":L()}],"border-w-y":[{"border-y":L()}],"border-w-s":[{"border-s":L()}],"border-w-e":[{"border-e":L()}],"border-w-bs":[{"border-bs":L()}],"border-w-be":[{"border-be":L()}],"border-w-t":[{"border-t":L()}],"border-w-r":[{"border-r":L()}],"border-w-b":[{"border-b":L()}],"border-w-l":[{"border-l":L()}],"divide-x":[{"divide-x":L()}],"divide-x-reverse":["divide-x-reverse"],"divide-y":[{"divide-y":L()}],"divide-y-reverse":["divide-y-reverse"],"border-style":[{border:[...Z(),"hidden","none"]}],"divide-style":[{divide:[...Z(),"hidden","none"]}],"border-color":[{border:l()}],"border-color-x":[{"border-x":l()}],"border-color-y":[{"border-y":l()}],"border-color-s":[{"border-s":l()}],"border-color-e":[{"border-e":l()}],"border-color-bs":[{"border-bs":l()}],"border-color-be":[{"border-be":l()}],"border-color-t":[{"border-t":l()}],"border-color-r":[{"border-r":l()}],"border-color-b":[{"border-b":l()}],"border-color-l":[{"border-l":l()}],"divide-color":[{divide:l()}],"outline-style":[{outline:[...Z(),"none","hidden"]}],"outline-offset":[{"outline-offset":[u,i,s]}],"outline-w":[{outline:["",u,fe,ae]}],"outline-color":[{outline:l()}],shadow:[{shadow:["","inner","none",N,ke,ve]}],"shadow-color":[{shadow:l()}],"inset-shadow":[{"inset-shadow":["none",k,ke,ve]}],"inset-shadow-color":[{"inset-shadow":l()}],"ring-w":[{ring:L()}],"ring-w-inset":["ring-inset"],"ring-color":[{ring:l()}],"ring-offset-w":[{"ring-offset":[u,ae]}],"ring-offset-color":[{"ring-offset":l()}],"inset-ring-w":[{"inset-ring":L()}],"inset-ring-color":[{"inset-ring":l()}],"text-shadow":[{"text-shadow":["none",V,ke,ve]}],"text-shadow-color":[{"text-shadow":l()}],opacity:[{opacity:[u,i,s]}],"mix-blend":[{"mix-blend":[...j(),"plus-darker","plus-lighter"]}],"bg-blend":[{"bg-blend":j()}],"mask-clip":[{"mask-clip":["border","padding","content","fill","stroke","view"]},"mask-no-clip"],"mask-composite":[{mask:["add","subtract","intersect","exclude"]}],"mask-image-linear-pos":[{"mask-linear":[u,i,s]}],"mask-image-linear-from-pos":[{"mask-linear-from":v()}],"mask-image-linear-to-pos":[{"mask-linear-to":v()}],"mask-image-linear-from-color":[{"mask-linear-from":l()}],"mask-image-linear-to-color":[{"mask-linear-to":l()}],"mask-image-t-from-pos":[{"mask-t-from":v()}],"mask-image-t-to-pos":[{"mask-t-to":v()}],"mask-image-t-from-color":[{"mask-t-from":l()}],"mask-image-t-to-color":[{"mask-t-to":l()}],"mask-image-r-from-pos":[{"mask-r-from":v()}],"mask-image-r-to-pos":[{"mask-r-to":v()}],"mask-image-r-from-color":[{"mask-r-from":l()}],"mask-image-r-to-color":[{"mask-r-to":l()}],"mask-image-b-from-pos":[{"mask-b-from":v()}],"mask-image-b-to-pos":[{"mask-b-to":v()}],"mask-image-b-from-color":[{"mask-b-from":l()}],"mask-image-b-to-color":[{"mask-b-to":l()}],"mask-image-l-from-pos":[{"mask-l-from":v()}],"mask-image-l-to-pos":[{"mask-l-to":v()}],"mask-image-l-from-color":[{"mask-l-from":l()}],"mask-image-l-to-color":[{"mask-l-to":l()}],"mask-image-x-from-pos":[{"mask-x-from":v()}],"mask-image-x-to-pos":[{"mask-x-to":v()}],"mask-image-x-from-color":[{"mask-x-from":l()}],"mask-image-x-to-color":[{"mask-x-to":l()}],"mask-image-y-from-pos":[{"mask-y-from":v()}],"mask-image-y-to-pos":[{"mask-y-to":v()}],"mask-image-y-from-color":[{"mask-y-from":l()}],"mask-image-y-to-color":[{"mask-y-to":l()}],"mask-image-radial":[{"mask-radial":[i,s]}],"mask-image-radial-from-pos":[{"mask-radial-from":v()}],"mask-image-radial-to-pos":[{"mask-radial-to":v()}],"mask-image-radial-from-color":[{"mask-radial-from":l()}],"mask-image-radial-to-color":[{"mask-radial-to":l()}],"mask-image-radial-shape":[{mask:["circle","ellipse"]}],"mask-image-radial-size":[{"mask-radial":[{closest:["side","corner"],farthest:["side","corner"]}]}],"mask-image-radial-pos":[{"mask-radial-at":F()}],"mask-image-conic-pos":[{"mask-conic":[u,i,s]}],"mask-image-conic-from-pos":[{"mask-conic-from":v()}],"mask-image-conic-to-pos":[{"mask-conic-to":v()}],"mask-image-conic-from-color":[{"mask-conic-from":l()}],"mask-image-conic-to-color":[{"mask-conic-to":l()}],"mask-mode":[{mask:["alpha","luminance","match"]}],"mask-origin":[{"mask-origin":["border","padding","content","fill","stroke","view"]}],"mask-position":[{mask:ce()}],"mask-repeat":[{mask:de()}],"mask-size":[{mask:me()}],"mask-type":[{"mask-type":["alpha","luminance"]}],"mask-image":[{mask:["none",i,s]}],filter:[{filter:["","none",i,s]}],blur:[{blur:he()}],brightness:[{brightness:[u,i,s]}],contrast:[{contrast:[u,i,s]}],"drop-shadow":[{"drop-shadow":["","none",W,ke,ve]}],"drop-shadow-color":[{"drop-shadow":l()}],grayscale:[{grayscale:["",u,i,s]}],"hue-rotate":[{"hue-rotate":[u,i,s]}],invert:[{invert:["",u,i,s]}],saturate:[{saturate:[u,i,s]}],sepia:[{sepia:["",u,i,s]}],"backdrop-filter":[{"backdrop-filter":["","none",i,s]}],"backdrop-blur":[{"backdrop-blur":he()}],"backdrop-brightness":[{"backdrop-brightness":[u,i,s]}],"backdrop-contrast":[{"backdrop-contrast":[u,i,s]}],"backdrop-grayscale":[{"backdrop-grayscale":["",u,i,s]}],"backdrop-hue-rotate":[{"backdrop-hue-rotate":[u,i,s]}],"backdrop-invert":[{"backdrop-invert":["",u,i,s]}],"backdrop-opacity":[{"backdrop-opacity":[u,i,s]}],"backdrop-saturate":[{"backdrop-saturate":[u,i,s]}],"backdrop-sepia":[{"backdrop-sepia":["",u,i,s]}],"border-collapse":[{border:["collapse","separate"]}],"border-spacing":[{"border-spacing":d()}],"border-spacing-x":[{"border-spacing-x":d()}],"border-spacing-y":[{"border-spacing-y":d()}],"table-layout":[{table:["auto","fixed"]}],caption:[{caption:["top","bottom"]}],transition:[{transition:["","all","colors","opacity","shadow","transform","none",i,s]}],"transition-behavior":[{transition:["normal","discrete"]}],duration:[{duration:[u,"initial",i,s]}],ease:[{ease:["linear","initial",M,i,s]}],delay:[{delay:[u,i,s]}],animate:[{animate:["none",T,i,s]}],backface:[{backface:["hidden","visible"]}],perspective:[{perspective:[$,i,s]}],"perspective-origin":[{"perspective-origin":F()}],rotate:[{rotate:oe()}],"rotate-x":[{"rotate-x":oe()}],"rotate-y":[{"rotate-y":oe()}],"rotate-z":[{"rotate-z":oe()}],scale:[{scale:re()}],"scale-x":[{"scale-x":re()}],"scale-y":[{"scale-y":re()}],"scale-z":[{"scale-z":re()}],"scale-3d":["scale-3d"],skew:[{skew:pe()}],"skew-x":[{"skew-x":pe()}],"skew-y":[{"skew-y":pe()}],transform:[{transform:[i,s,"","none","gpu","cpu"]}],"transform-origin":[{origin:F()}],"transform-style":[{transform:["3d","flat"]}],"transform-box":[{transform:["content","border","fill","stroke","view"]}],translate:[{translate:U()}],"translate-x":[{"translate-x":U()}],"translate-y":[{"translate-y":U()}],"translate-z":[{"translate-z":U()}],"translate-none":["translate-none"],"translate-3d":["translate-3d"],zoom:[{zoom:[H,i,s]}],accent:[{accent:l()}],appearance:[{appearance:["none","auto"]}],"caret-color":[{caret:l()}],"color-scheme":[{scheme:["normal","dark","light","light-dark","only-dark","only-light"]}],cursor:[{cursor:["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out",i,s]}],"field-sizing":[{"field-sizing":["fixed","content"]}],"pointer-events":[{"pointer-events":["auto","none"]}],resize:[{resize:["none","","y","x"]}],"scroll-behavior":[{scroll:["auto","smooth"]}],"scrollbar-thumb-color":[{"scrollbar-thumb":l()}],"scrollbar-track-color":[{"scrollbar-track":l()}],"scrollbar-gutter":[{"scrollbar-gutter":["auto","stable","both"]}],"scrollbar-w":[{scrollbar:["auto","thin","none"]}],"scroll-m":[{"scroll-m":d()}],"scroll-mx":[{"scroll-mx":d()}],"scroll-my":[{"scroll-my":d()}],"scroll-ms":[{"scroll-ms":d()}],"scroll-me":[{"scroll-me":d()}],"scroll-mbs":[{"scroll-mbs":d()}],"scroll-mbe":[{"scroll-mbe":d()}],"scroll-mt":[{"scroll-mt":d()}],"scroll-mr":[{"scroll-mr":d()}],"scroll-mb":[{"scroll-mb":d()}],"scroll-ml":[{"scroll-ml":d()}],"scroll-p":[{"scroll-p":d()}],"scroll-px":[{"scroll-px":d()}],"scroll-py":[{"scroll-py":d()}],"scroll-ps":[{"scroll-ps":d()}],"scroll-pe":[{"scroll-pe":d()}],"scroll-pbs":[{"scroll-pbs":d()}],"scroll-pbe":[{"scroll-pbe":d()}],"scroll-pt":[{"scroll-pt":d()}],"scroll-pr":[{"scroll-pr":d()}],"scroll-pb":[{"scroll-pb":d()}],"scroll-pl":[{"scroll-pl":d()}],"snap-align":[{snap:["start","end","center","align-none"]}],"snap-stop":[{snap:["normal","always"]}],"snap-type":[{snap:["none","x","y","both"]}],"snap-strictness":[{snap:["mandatory","proximity"]}],touch:[{touch:["auto","none","manipulation"]}],"touch-x":[{"touch-pan":["x","left","right"]}],"touch-y":[{"touch-pan":["y","up","down"]}],"touch-pz":["touch-pinch-zoom"],select:[{select:["none","text","all","auto"]}],"will-change":[{"will-change":["auto","scroll","contents","transform",i,s]}],fill:[{fill:["none",...l()]}],"stroke-w":[{stroke:[u,fe,ae,co]}],stroke:[{stroke:["none",...l()]}],"forced-color-adjust":[{"forced-color-adjust":["auto","none"]}]},conflictingClassGroups:{"container-named":["container-type"],overflow:["overflow-x","overflow-y"],overscroll:["overscroll-x","overscroll-y"],inset:["inset-x","inset-y","inset-bs","inset-be","start","end","top","right","bottom","left"],"inset-x":["start","end","right","left"],"inset-y":["inset-bs","inset-be","top","bottom"],flex:["basis","grow","shrink"],gap:["gap-x","gap-y"],"place-content":["align-content","justify-content"],"place-items":["align-items","justify-items"],"place-self":["align-self","justify-self"],p:["px","py","ps","pe","pbs","pbe","pt","pr","pb","pl"],px:["ps","pe","pr","pl"],py:["pbs","pbe","pt","pb"],m:["mx","my","ms","me","mbs","mbe","mt","mr","mb","ml"],mx:["ms","me","mr","ml"],my:["mbs","mbe","mt","mb"],size:["w","h"],"font-size":["leading"],"fvn-normal":["fvn-ordinal","fvn-slashed-zero","fvn-figure","fvn-spacing","fvn-fraction"],"fvn-ordinal":["fvn-normal"],"fvn-slashed-zero":["fvn-normal"],"fvn-figure":["fvn-normal"],"fvn-spacing":["fvn-normal"],"fvn-fraction":["fvn-normal"],"line-clamp":["display","overflow"],truncate:["text-overflow","overflow","overflow-x","overflow-y","whitespace"],sr:["not-sr","position","size","w","h","p","px","py","ps","pe","pbs","pbe","pt","pr","pb","pl","m","mx","my","ms","me","mbs","mbe","mt","mr","mb","ml","overflow","overflow-x","overflow-y","whitespace"],"not-sr":["sr"],rounded:["rounded-s","rounded-e","rounded-t","rounded-r","rounded-b","rounded-l","rounded-ss","rounded-se","rounded-ee","rounded-es","rounded-tl","rounded-tr","rounded-br","rounded-bl"],"rounded-s":["rounded-ss","rounded-es"],"rounded-e":["rounded-se","rounded-ee"],"rounded-t":["rounded-tl","rounded-tr"],"rounded-r":["rounded-tr","rounded-br"],"rounded-b":["rounded-br","rounded-bl"],"rounded-l":["rounded-tl","rounded-bl"],"border-spacing":["border-spacing-x","border-spacing-y"],"border-w":["border-w-x","border-w-y","border-w-s","border-w-e","border-w-bs","border-w-be","border-w-t","border-w-r","border-w-b","border-w-l"],"border-w-x":["border-w-s","border-w-e","border-w-r","border-w-l"],"border-w-y":["border-w-bs","border-w-be","border-w-t","border-w-b"],"border-color":["border-color-x","border-color-y","border-color-s","border-color-e","border-color-bs","border-color-be","border-color-t","border-color-r","border-color-b","border-color-l"],"border-color-x":["border-color-s","border-color-e","border-color-r","border-color-l"],"border-color-y":["border-color-bs","border-color-be","border-color-t","border-color-b"],"mask-image-x-from-pos":["mask-image-r-from-pos","mask-image-l-from-pos"],"mask-image-x-to-pos":["mask-image-r-to-pos","mask-image-l-to-pos"],"mask-image-x-from-color":["mask-image-r-from-color","mask-image-l-from-color"],"mask-image-x-to-color":["mask-image-r-to-color","mask-image-l-to-color"],"mask-image-y-from-pos":["mask-image-t-from-pos","mask-image-b-from-pos"],"mask-image-y-to-pos":["mask-image-t-to-pos","mask-image-b-to-pos"],"mask-image-y-from-color":["mask-image-t-from-color","mask-image-b-from-color"],"mask-image-y-to-color":["mask-image-t-to-color","mask-image-b-to-color"],translate:["translate-x","translate-y","translate-none"],"translate-none":["translate","translate-x","translate-y","translate-z","translate-3d"],"translate-x":["translate-none"],"translate-y":["translate-none"],"translate-z":["translate-none"],"translate-3d":["translate-none"],"scroll-m":["scroll-mx","scroll-my","scroll-ms","scroll-me","scroll-mbs","scroll-mbe","scroll-mt","scroll-mr","scroll-mb","scroll-ml"],"scroll-mx":["scroll-ms","scroll-me","scroll-mr","scroll-ml"],"scroll-my":["scroll-mbs","scroll-mbe","scroll-mt","scroll-mb"],"scroll-p":["scroll-px","scroll-py","scroll-ps","scroll-pe","scroll-pbs","scroll-pbe","scroll-pt","scroll-pr","scroll-pb","scroll-pl"],"scroll-px":["scroll-ps","scroll-pe","scroll-pr","scroll-pl"],"scroll-py":["scroll-pbs","scroll-pbe","scroll-pt","scroll-pb"],contain:["contain-size","contain-layout","contain-paint","contain-style"],"contain-size":["contain"],"contain-layout":["contain"],"contain-paint":["contain"],"contain-style":["contain"],touch:["touch-x","touch-y","touch-pz"],"touch-x":["touch"],"touch-y":["touch"],"touch-pz":["touch"]},conflictingClassGroupModifiers:{"font-size":["leading"]},postfixLookupClassGroups:["container-type"],orderSensitiveModifiers:["*","**","after","backdrop","before","details-content","file","first-letter","first-line","marker","placeholder","selection"]}};var ot=Zt(wo);function rt(...e){return ot(Be(e))}var o=K(ne(),1),nt=720,yo=40;function st(e,t,r){return Math.min(r,Math.max(t,e))}function No(e,t){let r=Math.max(200,Math.min(t*(t<480?.97:.9),820)),a=r>=480?.72:1.1,n=Math.round(Math.max(150,Math.min(e*.94/2,r*a))),m=Math.round(Math.min(r,n/.5)),c=Math.max(3,Math.round(n*.016)),f=n-c,g=m-c*2,p=Math.round(f*.11),N=Math.round(g*.085),k=Math.round(g*.1);return{pageWidth:n,pageHeight:m,rim:c,depth:Math.round(st(n*.07,8,26)),fontSize:Math.round(st(n*.037,12,17.5)*10)/10,padX:p,padTop:N,padBottom:k,contentWidth:f-p*2,contentHeight:g-N-k,columnGap:p*2}}function zo(){return typeof window>"u"?!0:typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function To(e){let t=[{kind:"cover-inside"}];for(let r=0;r<e;r+=1)t.push({kind:"page",index:r});return t.length%2===1&&t.push({kind:"endpaper"}),t}function Lo(e){let t=e.querySelector("[data-book-end]");if(t)return t;let r=e.lastElementChild;for(;r?.lastElementChild;)r=r.lastElementChild;return r}function Mo(e){return e instanceof HTMLElement?e.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName):!1}function So(e){let t=(e??"en").toLowerCase();return t.startsWith("zh")?/hant|tw|hk|mo/.test(t)?"zh-TW":"zh-CN":t.startsWith("ja")?"ja":"en"}var Co={en:{nav:"Memoir page controls",openHint:"Tap the cover to open",backSide:"Back cover",titlePage:"Title page",openCover:"Open",toBack:"Back cover",next:"Next",close:"Close",prev:"Previous",pageOf:(e,t)=>`${e.join("\u2013")} / ${t}`,seriesTitle:"Where the Mountains Await",genre:"Memoir",colophon:["This book","was written by every choice you made on this journey."],cover:{subtitle:"SHANHE WEIGUI",blurb:["Eleven years gone, a letter in his late master's hand","calls him back to the empty, mist-bound gate."],tagline:"Wuxia Story RPG",backBlurb:["The gate is shut, yet the charcoal seller still climbs each month;","a lost remedy, an erased name,","and a letter that should not exist","lead a long-departed swordsman back down the old road."],backTagline:"A narrative wuxia tale of memory, duty and choice."},titleSeparator:" \xB7 "},"zh-TW":{nav:"\u56DE\u61B6\u9304\u7FFB\u9801",openHint:"\u9EDE\u66F8\u5C01\u7FFB\u958B",backSide:"\u66F8\u80CC",titlePage:"\u6249\u9801",openCover:"\u7FFB\u958B\u66F8\u5C01",toBack:"\u770B\u66F8\u80CC",next:"\u4E0B\u4E00\u9801",close:"\u95D4\u4E0A",prev:"\u4E0A\u4E00\u9801",pageOf:(e,t)=>`${e.join("\u2013")}\uFF0F${t}`,seriesTitle:"\u5C71\u6CB3\u672A\u6B78",genre:"\u56DE\u61B6\u9304",colophon:["\u9019\u672C\u66F8\uFF0C","\u7531\u4F60\u5728\u9019\u4E00\u8F2A\u65C5\u9014\u4E2D\u7684\u6BCF\u4E00\u500B\u9078\u64C7\u5BEB\u6210\u3002"],cover:{subtitle:"WHERE THE MOUNTAINS AWAIT",blurb:["\u96E2\u5C71\u5341\u4E00\u5E74\uFF0C\u4E00\u5C01\u4EA1\u5E2B\u7684\u89AA\u7B46\u4FE1\uFF0C","\u559A\u4ED6\u91CD\u8FD4\u9727\u9396\u7684\u7A7A\u5C71\u9580\u3002"],tagline:"\u6558\u4E8B\u6B66\u4FE0 RPG",backBlurb:["\u5C71\u9580\u95DC\u4E86\uFF0C\u9001\u70AD\u7684\u4EBA\u4ECD\u6BCF\u6708\u4E0A\u5C71\uFF1B","\u5931\u53BB\u7684\u85E5\u3001\u88AB\u62B9\u53BB\u7684\u540D\u5B57\uFF0C","\u8207\u4E00\u5C01\u4E0D\u8A72\u5B58\u5728\u7684\u4FE1\uFF0C","\u5C07\u4E00\u540D\u96E2\u5C71\u591A\u5E74\u7684\u528D\u5BA2\u5E36\u56DE\u820A\u8DEF\u3002"],backTagline:"\u4E00\u90E8\u95DC\u65BC\u8A18\u61B6\u3001\u8CAC\u4EFB\u8207\u9078\u64C7\u7684\u6558\u4E8B\u6B66\u4FE0\u4F5C\u54C1\u3002"},titleSeparator:"\u30FB"},"zh-CN":{nav:"\u56DE\u5FC6\u5F55\u7FFB\u9875",openHint:"\u70B9\u4E66\u5C01\u7FFB\u5F00",backSide:"\u4E66\u80CC",titlePage:"\u6249\u9875",openCover:"\u7FFB\u5F00\u4E66\u5C01",toBack:"\u770B\u4E66\u80CC",next:"\u4E0B\u4E00\u9875",close:"\u5408\u4E0A",prev:"\u4E0A\u4E00\u9875",pageOf:(e,t)=>`${e.join("\u2013")}\uFF0F${t}`,seriesTitle:"\u5C71\u6CB3\u672A\u5F52",genre:"\u56DE\u5FC6\u5F55",colophon:["\u8FD9\u672C\u4E66\uFF0C","\u7531\u4F60\u5728\u8FD9\u4E00\u8F6E\u65C5\u9014\u4E2D\u7684\u6BCF\u4E00\u4E2A\u9009\u62E9\u5199\u6210\u3002"],cover:{subtitle:"WHERE THE MOUNTAINS AWAIT",blurb:["\u79BB\u5C71\u5341\u4E00\u5E74\uFF0C\u4E00\u5C01\u4EA1\u5E08\u7684\u4EB2\u7B14\u4FE1\uFF0C","\u5524\u4ED6\u91CD\u8FD4\u96FE\u9501\u7684\u7A7A\u5C71\u95E8\u3002"],tagline:"\u53D9\u4E8B\u6B66\u4FA0 RPG",backBlurb:["\u5C71\u95E8\u5173\u4E86\uFF0C\u9001\u70AD\u7684\u4EBA\u4ECD\u6BCF\u6708\u4E0A\u5C71\uFF1B","\u5931\u53BB\u7684\u836F\u3001\u88AB\u62B9\u53BB\u7684\u540D\u5B57\uFF0C","\u4E0E\u4E00\u5C01\u4E0D\u8BE5\u5B58\u5728\u7684\u4FE1\uFF0C","\u5C06\u4E00\u540D\u79BB\u5C71\u591A\u5E74\u7684\u5251\u5BA2\u5E26\u56DE\u65E7\u8DEF\u3002"],backTagline:"\u4E00\u90E8\u5173\u4E8E\u8BB0\u5FC6\u3001\u8D23\u4EFB\u4E0E\u9009\u62E9\u7684\u53D9\u4E8B\u6B66\u4FA0\u4F5C\u54C1\u3002"},titleSeparator:"\u30FB"},ja:{nav:"\u56DE\u60F3\u9332\u306E\u30DA\u30FC\u30B8\u9001\u308A",openHint:"\u8868\u7D19\u3092\u62BC\u3057\u3066\u958B\u304F",backSide:"\u88CF\u8868\u7D19",titlePage:"\u6249",openCover:"\u8868\u7D19\u3092\u958B\u304F",toBack:"\u88CF\u8868\u7D19\u3078",next:"\u6B21\u3078",close:"\u9589\u3058\u308B",prev:"\u524D\u3078",pageOf:(e,t)=>`${e.join("\u2013")}\uFF0F${t}`,seriesTitle:"\u5C71\u6CB3\u672A\u5E30",genre:"\u56DE\u60F3\u9332",colophon:["\u3053\u306E\u672C\u306F\u3001","\u4ECA\u56DE\u306E\u65C5\u3067\u3042\u306A\u305F\u304C\u91CD\u306D\u305F\u9078\u629E\u3067\u7DB4\u3089\u308C\u3066\u3044\u307E\u3059\u3002"],cover:{subtitle:"WHERE THE MOUNTAINS AWAIT",blurb:["\u5C71\u3092\u96E2\u308C\u3066\u5341\u4E00\u5E74\u3002\u4EA1\u304D\u5E2B\u306E\u76F4\u7B46\u306E\u624B\u7D19\u304C\u3001","\u9727\u306B\u9589\u3056\u3055\u308C\u305F\u7121\u4EBA\u306E\u5C71\u9580\u3078\u5F7C\u3092\u547C\u3073\u623B\u3059\u3002"],tagline:"\u7269\u8A9E\u6B66\u4FA0 RPG",backBlurb:["\u5C71\u9580\u306F\u9589\u3056\u3055\u308C\u3066\u3082\u3001\u70AD\u58F2\u308A\u306F\u6BCE\u6708\u5C71\u3092\u767B\u308B\u3002","\u5931\u308F\u308C\u305F\u85AC\u3001\u6D88\u3055\u308C\u305F\u540D\u3001","\u305D\u3057\u3066\u3042\u308B\u306F\u305A\u306E\u306A\u3044\u4E00\u901A\u306E\u624B\u7D19\u304C\u3001","\u5C71\u3092\u96E2\u308C\u3066\u4E45\u3057\u3044\u5263\u5BA2\u3092\u53E4\u3044\u9053\u3078\u9023\u308C\u623B\u3059\u3002"],backTagline:"\u8A18\u61B6\u3068\u8CAC\u4EFB\u3001\u305D\u3057\u3066\u9078\u629E\u3092\u3081\u3050\u308B\u7269\u8A9E\u6B66\u4FA0\u4F5C\u54C1\u3002"},titleSeparator:"\u30FB"}},Ro=/[\u3000-\u30ff\u3400-\u9fff\uf900-\ufaff\uff00-\uffef]/;function it({title:e,seriesTitle:t,genre:r,children:a,summary:n,date:m,colophon:c,cover:f,frontSrc:g,spineSrc:p,backSrc:N,keyboard:k="window",locale:V="en",labels:W,renderControls:q,className:$}){let z=Co[So(V)],M={...z,...W},T={...z.cover,...f},D=t??z.seriesTitle,ee=r??z.genre,F=c??z.colophon,_=`${D}${z.titleSeparator}${e}`,O=(0,h.useRef)(null),d=(0,h.useRef)(null),I=(0,h.useRef)(null),ue=(0,h.useRef)(null),[se,ie]=(0,h.useState)({width:1100,height:620}),[le,ge]=(0,h.useState)(1),[P,E]=(0,h.useState)("front"),G=P==="open",[S,te]=(0,h.useState)(0),[l,ce]=(0,h.useState)(null),de=(0,h.useRef)(void 0),me=(0,h.useRef)(null),x=(0,h.useMemo)(()=>No(se.width,se.height),[se]),w=(0,h.useMemo)(()=>To(le),[le]),L=w.length/2;(0,h.useLayoutEffect)(()=>{let b=d.current;if(!b)return;let C=()=>{let y={width:b.clientWidth,height:b.clientHeight};y.width>0&&y.height>0&&ie(be=>Math.abs(be.width-y.width)<1&&Math.abs(be.height-y.height)<1?be:{width:y.width,height:y.height})};if(C(),typeof ResizeObserver>"u")return;let A=new ResizeObserver(C);return A.observe(b),()=>A.disconnect()},[]),(0,h.useLayoutEffect)(()=>{let b=()=>{let A=ue.current,y=A?Lo(A):null;if(!A||!y)return;let be=y.getBoundingClientRect().left-A.getBoundingClientRect().left,Ce=x.contentWidth+x.columnGap,vt=Ce>0?Math.max(1,Math.floor(Math.max(0,be)/Ce+.001)+1):1;ge(vt)};b();let C=!1;return document.fonts?.ready.then(()=>{C||b()}),()=>{C=!0}},[x,a]),(0,h.useEffect)(()=>{te(b=>Math.min(b,L-1))},[L]),(0,h.useEffect)(()=>()=>window.clearTimeout(de.current),[]);let Z=(0,h.useCallback)((b,C,A)=>{if(window.clearTimeout(de.current),zo()){ce(null);return}ce({direction:b,from:C,to:A,key:Date.now()}),de.current=window.setTimeout(()=>ce(null),nt)},[]),j=(0,h.useCallback)(()=>{if(P==="front"){E("open");return}if(P!=="back"){if(S>=L-1){E("back");return}Z("next",S,S+1),te(S+1)}},[P,S,L,Z]),v=(0,h.useCallback)(()=>{if(P!=="front"){if(P==="back"){E("open");return}if(S===0){E("front");return}Z("prev",S,S-1),te(S-1)}},[P,S,Z]);(0,h.useEffect)(()=>{let b=k==="window"?window:O.current;if(!b)return;let C=A=>{let y=A;y.defaultPrevented||Mo(y.target)||((y.key==="ArrowRight"||y.key==="PageDown")&&j(),(y.key==="ArrowLeft"||y.key==="PageUp")&&v())};return b.addEventListener("keydown",C),()=>b.removeEventListener("keydown",C)},[j,v,k]);let he=(0,h.useMemo)(()=>G?w.slice(S*2,S*2+2).flatMap(b=>b.kind==="page"?[b.index+1]:[]):[],[G,S,w]),oe={side:P,open:G,spread:S,spreadCount:L,pageNumbers:he,pageCount:le},re={width:x.contentWidth,height:x.contentHeight,columnWidth:x.contentWidth,columnGap:x.columnGap},pe=(0,o.jsx)("div",{className:"m3d-page m3d-page-left m3d-cover-inside",children:(0,o.jsxs)("div",{className:"m3d-cover-inside-content",children:[(0,o.jsx)("span",{className:"m3d-cover-inside-mark",children:D}),(0,o.jsx)("span",{className:"m3d-cover-inside-rule"}),(0,o.jsx)("span",{className:"m3d-cover-inside-title",children:e}),(0,o.jsx)("span",{className:"m3d-cover-inside-genre",children:ee})]})});function U(b,C){if(!b)return(0,o.jsx)("div",{className:`m3d-page m3d-page-${C} m3d-page-endpaper`});if(b.kind==="endpaper")return(0,o.jsx)("div",{className:`m3d-page m3d-page-${C} m3d-page-endpaper m3d-colophon`,children:(0,o.jsxs)("div",{className:"m3d-colophon-content",children:[(0,o.jsx)("span",{className:"m3d-colophon-title",children:_}),(0,o.jsx)("span",{className:"m3d-cover-inside-rule"}),F.map(y=>(0,o.jsx)("span",{children:y},y)),m&&(0,o.jsx)("span",{className:"m3d-colophon-meta",children:m})]})});if(b.kind==="cover-inside")return pe;let A=b.index*(x.contentWidth+x.columnGap);return(0,o.jsxs)("div",{className:`m3d-page m3d-page-${C}`,children:[b.index>0&&(0,o.jsx)("div",{className:"m3d-running-title",children:C==="left"?D:e}),(0,o.jsx)("div",{className:"m3d-page-window",style:{left:x.padX,top:x.padTop,width:x.contentWidth,height:x.contentHeight},children:(0,o.jsx)("div",{className:"novella-flow",style:{...re,transform:`translateX(${-A}px)`},children:a})}),(0,o.jsx)("span",{className:"m3d-page-number",children:b.index+1})]})}let Me=l?.direction==="next"?l.from:S,ft=l?.direction==="prev"?l.from:S,ut=w[Me*2],gt=w[ft*2+1],bt=l?w[(l.direction==="next"?l.from:l.to)*2+1]:void 0,ht=l?w[(l.direction==="next"?l.to:l.from)*2]:void 0,Se={"--m3d-w":`${x.pageWidth}px`,"--m3d-h":`${x.pageHeight}px`,"--m3d-d":`${x.depth}px`,"--m3d-rim":`${x.rim}px`,"--m3d-fs":`${x.fontSize}px`,"--m3d-content-h":`${x.contentHeight}px`,"--m3d-turn-ms":`${nt}ms`};return(0,o.jsxs)("div",{ref:O,role:"region","aria-label":_,tabIndex:k==="self"?0:void 0,className:rt("m3d-root",!Ro.test(D)&&"m3d-latin","relative flex h-[560px] w-full min-w-0 flex-col outline-none",$),children:[(0,o.jsx)("style",{children:Go}),(0,o.jsxs)("div",{className:"m3d-stage",ref:d,children:[(0,o.jsx)("article",{className:"sr-only","aria-label":_,children:a}),(0,o.jsx)("div",{className:"m3d-measure","aria-hidden":"true",style:Se,children:(0,o.jsx)("div",{className:"novella-flow",ref:ue,style:re,children:a})}),(0,o.jsxs)("div",{className:`m3d-scene${G?" is-open":""}${P==="back"?" is-back":""}`,ref:I,style:Se,"aria-hidden":"true",onPointerDown:b=>{me.current={x:b.clientX,y:b.clientY}},onPointerUp:b=>{let C=me.current;if(me.current=null,!C)return;let A=b.clientX-C.x;if(Math.abs(A)>yo&&Math.abs(A)>Math.abs(b.clientY-C.y)){A<0?j():v();return}if(!G){P==="front"?j():v();return}let y=I.current?.getBoundingClientRect();y&&(b.clientX>=y.left+y.width/2?j():v())},children:[(0,o.jsxs)("div",{className:"m3d-book",children:[(0,o.jsxs)("div",{className:"m3d-back",children:[N?(0,o.jsx)("img",{src:N,alt:"",draggable:!1}):(0,o.jsx)(Io,{seriesTitle:D,blurb:T.backBlurb,tagline:T.backTagline}),(0,o.jsxs)("div",{className:"m3d-back-summary",children:[(0,o.jsx)("span",{className:"m3d-back-summary-title",children:_}),n&&(0,o.jsx)("span",{children:n}),m&&(0,o.jsx)("span",{className:"m3d-back-summary-date",children:m})]})]}),(0,o.jsx)("div",{className:"m3d-spine",children:p?(0,o.jsx)("img",{src:p,alt:"",draggable:!1}):(0,o.jsx)(Eo,{seriesTitle:D})}),(0,o.jsx)("div",{className:"m3d-edge m3d-edge-right"}),(0,o.jsx)("div",{className:"m3d-edge m3d-edge-top"}),(0,o.jsx)("div",{className:"m3d-edge m3d-edge-bottom"}),(0,o.jsx)("div",{className:"m3d-board"}),(0,o.jsx)("div",{className:"m3d-sheet m3d-sheet-right",children:U(gt,"right")}),G&&Me>0&&(0,o.jsx)("div",{className:"m3d-sheet m3d-sheet-left",children:U(ut,"left")}),(0,o.jsxs)("div",{className:"m3d-cover",children:[(0,o.jsxs)("div",{className:"m3d-face m3d-face-front",children:[g?(0,o.jsx)("img",{src:g,alt:"",draggable:!1}):(0,o.jsx)(Ao,{seriesTitle:D,subtitle:T.subtitle,blurb:T.blurb,tagline:T.tagline}),(0,o.jsx)("div",{className:"m3d-title-slip",children:(0,o.jsx)("span",{children:e})})]}),(0,o.jsx)("div",{className:"m3d-face m3d-face-inside",children:pe})]}),l&&(0,o.jsxs)("div",{className:`m3d-leaf m3d-leaf-${l.direction}`,children:[(0,o.jsx)("div",{className:"m3d-face m3d-leaf-front",children:U(bt,"right")}),(0,o.jsx)("div",{className:"m3d-face m3d-leaf-back",children:U(ht,"left")})]},l.key)]}),(0,o.jsx)("div",{className:"m3d-shadow"})]})]}),q?q({position:oe,goNext:j,goPrev:v}):(0,o.jsx)(Po,{position:oe,goNext:j,goPrev:v,labels:M})]})}function Po({position:e,goNext:t,goPrev:r,labels:a}){let n=e.open&&e.spread===e.spreadCount-1,m=e.side==="front"?a.openHint:e.side==="back"?a.backSide:e.pageNumbers.length===0?a.titlePage:a.pageOf(e.pageNumbers,e.pageCount),c=e.side==="front"?a.openCover:n?a.toBack:a.next,f=e.open&&e.spread===0?a.close:a.prev;return(0,o.jsxs)("nav",{className:"m3d-controls","aria-label":a.nav,children:[(0,o.jsxs)("button",{type:"button",className:"m3d-nav-button",disabled:e.side==="front",onClick:r,children:["\u3008 ",f]}),(0,o.jsx)("span",{className:"m3d-spread-count","aria-live":"polite",children:m}),(0,o.jsxs)("button",{type:"button",className:"m3d-nav-button",disabled:e.side==="back",onClick:t,children:[c," \u3009"]})]})}function lt({variant:e}){let t=e==="front"?[[67,12],[70,12.4],[72,23],[75,23.3],[62,51],[64,51.4],[40,64],[43,64.3],[46,64]]:[[90,4.5],[92,5],[72,70],[76,70.5],[80,70],[74,78],[76,84],[77,90]],r=`m3d-fall-${(0,h.useId)().replace(/:/g,"")}`;return(0,o.jsxs)("svg",{className:"m3d-art-svg",viewBox:"0 0 100 150",preserveAspectRatio:"none","aria-hidden":"true",children:[(0,o.jsxs)("defs",{children:[(0,o.jsxs)("linearGradient",{id:r,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,o.jsx)("stop",{offset:"0",stopColor:"#e9ecef",stopOpacity:"0.85"}),(0,o.jsx)("stop",{offset:"1",stopColor:"#c9ced5",stopOpacity:"0"})]}),(0,o.jsx)("filter",{id:`${r}-mist`,x:"-20%",y:"-50%",width:"140%",height:"200%",children:(0,o.jsx)("feGaussianBlur",{stdDeviation:"3"})})]}),(0,o.jsx)("path",{d:"M0 52 L12 30 L22 44 L34 22 L46 40 L58 18 L70 34 L82 14 L100 30 L100 150 L0 150Z",fill:"#323b47",opacity:"0.7"}),(0,o.jsx)("path",{d:"M0 78 L10 60 L24 72 L38 50 L52 66 L66 44 L80 58 L92 40 L100 48 L100 150 L0 150Z",fill:"#262e38",opacity:"0.85"}),e==="front"?(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)("path",{d:"M58 150 L60 70 L66 40 L72 14 L80 6 L90 2 L100 0 L100 150Z",fill:"#1a2028"}),(0,o.jsx)("rect",{x:"84",y:"18",width:"1.4",height:"36",fill:`url(#${r})`}),(0,o.jsx)("rect",{x:"79",y:"40",width:"1.8",height:"34",fill:`url(#${r})`}),(0,o.jsx)("rect",{x:"45",y:"94",width:"1.2",height:"22",fill:`url(#${r})`})]}):(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)("path",{d:"M70 150 L72 60 L80 30 L88 8 L100 2 L100 150Z",fill:"#1a2028"}),(0,o.jsx)("rect",{x:"89",y:"10",width:"1.8",height:"26",fill:`url(#${r})`}),(0,o.jsx)("rect",{x:"31",y:"110",width:"2.4",height:"20",fill:`url(#${r})`})]}),(0,o.jsxs)("g",{filter:`url(#${r}-mist)`,children:[(0,o.jsx)("ellipse",{cx:"50",cy:"104",rx:"70",ry:"12",fill:"#a7aeb8",opacity:"0.28"}),(0,o.jsx)("ellipse",{cx:"60",cy:"80",rx:"50",ry:"7",fill:"#b6bcc5",opacity:"0.2"}),(0,o.jsx)("ellipse",{cx:"30",cy:"60",rx:"40",ry:"6",fill:"#9aa2ad",opacity:"0.14"})]}),t.map(([a,n])=>(0,o.jsx)("circle",{cx:a,cy:n,r:"0.55",fill:"#f2b35a"},`${a}-${n}`)),e==="front"?(0,o.jsx)("path",{d:"M54 150 L58 132 L66 124 L78 122 L90 126 L100 124 L100 150Z",fill:"#0b0d11"}):(0,o.jsx)("path",{d:"M0 150 L0 132 L14 128 L30 134 L48 136 L64 142 L100 140 L100 150Z",fill:"#0b0d11"}),(0,o.jsx)("path",{d:"M0 150 L0 112 L4 118 L7 108 L10 122 L14 114 L18 130 L22 150Z",fill:"#0e1115"})]})}function Te(){return(0,o.jsxs)("svg",{viewBox:"0 0 40 40","aria-hidden":"true",children:[(0,o.jsx)("path",{d:"M8 30 A15 15 0 1 1 30 33",fill:"none",stroke:"#9ba3ae",strokeWidth:"1.6"}),(0,o.jsx)("path",{d:"M9 26 L20 9 L31 26Z",fill:"#e8ebef"}),(0,o.jsx)("path",{d:"M14 26 L20 17 L26 26Z",fill:"#8f98a4"}),(0,o.jsx)("rect",{x:"17.5",y:"21",width:"5",height:"5",fill:"#2a313b"}),(0,o.jsx)("path",{d:"M10 30 C16 27 22 33 30 29",fill:"none",stroke:"#c8cdd4",strokeWidth:"1.4"})]})}function xe(){return(0,o.jsxs)("span",{className:"m3d-art-rule",children:[(0,o.jsx)("i",{}),(0,o.jsx)("b",{}),(0,o.jsx)("i",{})]})}function Ao({seriesTitle:e,subtitle:t,blurb:r,tagline:a}){return(0,o.jsxs)("div",{className:"m3d-art m3d-art-front",children:[(0,o.jsx)(lt,{variant:"front"}),(0,o.jsx)("span",{className:"m3d-art-moon",style:{top:"3.5%",left:"43%"}}),(0,o.jsxs)("div",{className:"m3d-art-front-copy",children:[(0,o.jsx)("span",{className:"m3d-art-line"}),(0,o.jsx)("span",{className:"m3d-art-emblem",children:(0,o.jsx)(Te,{})}),(0,o.jsx)("span",{className:"m3d-art-line"}),(0,o.jsxs)("span",{className:"m3d-art-title",children:[e,(0,o.jsx)("span",{className:"m3d-art-seal"})]}),(0,o.jsx)("span",{className:"m3d-art-subtitle",children:t}),(0,o.jsx)(xe,{}),(0,o.jsx)("span",{className:"m3d-art-blurb",children:r.map(n=>(0,o.jsx)("span",{children:n},n))})]}),(0,o.jsxs)("div",{className:"m3d-art-tag",children:[(0,o.jsx)("span",{children:a}),(0,o.jsx)(xe,{})]})]})}function Io({seriesTitle:e,blurb:t,tagline:r}){return(0,o.jsxs)("div",{className:"m3d-art m3d-art-back",children:[(0,o.jsx)(lt,{variant:"back"}),(0,o.jsx)("span",{className:"m3d-art-moon",style:{top:"3%",left:"57%"}}),(0,o.jsx)("span",{className:"m3d-art-lantern"}),(0,o.jsxs)("div",{className:"m3d-art-back-copy",children:[(0,o.jsx)("span",{className:"m3d-art-line"}),(0,o.jsx)("span",{className:"m3d-art-emblem",children:(0,o.jsx)(Te,{})}),(0,o.jsx)("span",{className:"m3d-art-line"}),(0,o.jsxs)("span",{className:"m3d-art-title",children:[e,(0,o.jsx)("span",{className:"m3d-art-seal"})]}),(0,o.jsx)(xe,{}),(0,o.jsx)("span",{className:"m3d-art-blurb",children:t.map(a=>(0,o.jsx)("span",{children:a},a))}),(0,o.jsx)(xe,{}),(0,o.jsx)("span",{className:"m3d-art-blurb",children:r})]})]})}function Eo({seriesTitle:e}){return(0,o.jsxs)("div",{className:"m3d-art m3d-art-spine",children:[(0,o.jsx)("span",{className:"m3d-art-spine-title",children:e}),(0,o.jsx)("span",{className:"m3d-art-seal"}),(0,o.jsx)("span",{className:"m3d-art-spine-emblem",children:(0,o.jsx)(Te,{})})]})}var Go=`
.m3d-root {
  --m3d-font-display: "LXGW WenKai TC", "Kaiti TC", "BiauKai", "DFKai-SB", serif;
  overflow: clip;
  color: #f1e7d1;
  background: #060606;
}
.m3d-stage {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  margin: 1.5rem 1rem 0.5rem;
  overflow: clip;
  overflow-clip-margin: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
}
.m3d-scene {
  position: relative;
  flex-shrink: 0;
  width: calc(var(--m3d-w) * 2);
  height: var(--m3d-h);
  perspective: 2400px;
  cursor: pointer;
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
}
.m3d-measure {
  position: absolute;
  top: 0;
  left: 0;
  width: 0;
  height: 0;
  overflow: hidden;
  visibility: hidden;
  pointer-events: none;
}
.m3d-book {
  --yaw: 22deg;
  --shift: calc(var(--m3d-w) / -2);
  --pitch: 0deg;
  position: absolute;
  top: 0;
  left: var(--m3d-w);
  width: var(--m3d-w);
  height: var(--m3d-h);
  transform-style: preserve-3d;
  transform: translateX(var(--shift)) rotateX(var(--pitch)) rotateY(var(--yaw));
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}
.m3d-scene.is-open .m3d-book { --yaw: 0deg; --shift: 0px; --pitch: 9deg; }
.m3d-scene.is-back .m3d-book { --yaw: 162deg; }
.m3d-book img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}
.m3d-back {
  position: absolute;
  inset: 0;
  overflow: hidden;
  backface-visibility: hidden;
  transform: translateZ(calc(var(--m3d-d) / -2)) rotateY(180deg);
}
.m3d-back-summary {
  position: absolute;
  right: 13%;
  bottom: 6%;
  left: 13%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25em;
  padding: 0.8em 0.6em;
  border: 1px solid rgba(138, 106, 63, 0.75);
  outline: 1px solid rgba(239, 230, 207, 0.4);
  outline-offset: 2px;
  background: linear-gradient(170deg, #f1e8d2, #ddd0b1);
  color: #5c4a34;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
  font-size: calc(var(--m3d-fs) * 0.82);
  line-height: 1.6;
  letter-spacing: 0.08em;
  text-align: center;
}
.m3d-back-summary-title { color: #3a2c1c; font-family: var(--m3d-font-display); font-size: 1.3em; letter-spacing: 0.24em; }
.m3d-back-summary-date { color: #8a6a3f; font-size: 0.9em; }
.m3d-spine {
  position: absolute;
  top: 0;
  left: 0;
  width: var(--m3d-d);
  height: 100%;
  overflow: hidden;
  transform: rotateY(-90deg) translateZ(calc(var(--m3d-d) / 2));
}
.m3d-edge {
  position: absolute;
  background: repeating-linear-gradient(to bottom, #e8e8e8 0, #e8e8e8 2px, #d6c9a6 2px, #d6c9a6 3px);
  box-shadow: inset 0 0 10px rgba(0, 0, 0, 0.3);
}
.m3d-edge-right {
  top: 0;
  right: 0;
  width: var(--m3d-d);
  height: 100%;
  transform: rotateY(90deg) translateZ(calc(var(--m3d-d) / 2));
}
.m3d-edge-top, .m3d-edge-bottom {
  left: 0;
  width: 100%;
  height: var(--m3d-d);
  background: repeating-linear-gradient(to right, #e8e8e8 0, #e8e8e8 2px, #d6c9a6 2px, #d6c9a6 3px);
}
.m3d-edge-top { top: 0; transform: rotateX(90deg) translateZ(calc(var(--m3d-d) / 2)); }
.m3d-edge-bottom { bottom: 0; transform: rotateX(-90deg) translateZ(calc(var(--m3d-d) / 2)); }
.m3d-board {
  position: absolute;
  inset: 0;
  background: linear-gradient(160deg, #2e2219, #1b140e);
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.6);
  transform: translateZ(calc(var(--m3d-d) / 2 - 2px));
}
.m3d-sheet, .m3d-leaf { position: absolute; inset: var(--m3d-rim) var(--m3d-rim) var(--m3d-rim) 0; }
.m3d-sheet { backface-visibility: hidden; }
.m3d-sheet-right { transform: translateZ(calc(var(--m3d-d) / 2 - 1px)); }
.m3d-sheet-left {
  right: auto;
  left: calc((var(--m3d-w) - var(--m3d-rim)) * -1);
  width: calc(var(--m3d-w) - var(--m3d-rim));
  transform: translateZ(calc(var(--m3d-d) / 2 + 1px));
}
.m3d-cover {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  transform-origin: left center;
  transform: translateZ(calc(var(--m3d-d) / 2)) rotateY(0deg);
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}
.m3d-scene.is-open .m3d-cover { transform: translateZ(calc(var(--m3d-d) / 2)) rotateY(-180deg); }
.m3d-face { position: absolute; inset: 0; overflow: hidden; backface-visibility: hidden; }
.m3d-face-front { box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.35); }
.m3d-face-inside, .m3d-leaf-back { transform: rotateY(180deg); }
.m3d-face-inside { background: linear-gradient(200deg, #2e2219, #1b140e); }
.m3d-face-inside > .m3d-page { inset: var(--m3d-rim) 0 var(--m3d-rim) var(--m3d-rim); }
.m3d-title-slip {
  position: absolute;
  top: 5%;
  left: 6%;
  max-height: 32%;
  padding: 0.9em 0.45em;
  border: 1px solid rgba(138, 106, 63, 0.7);
  outline: 1px solid rgba(239, 230, 207, 0.5);
  outline-offset: 2px;
  background: linear-gradient(170deg, #f1e8d2, #ddd0b1);
  color: #3a2c1c;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.45);
  font-family: var(--m3d-font-display);
  font-size: min(calc(var(--m3d-fs) * 1.05), calc(var(--m3d-h) * 0.024));
  letter-spacing: 0.24em;
  line-height: 1.2;
  white-space: nowrap;
  writing-mode: vertical-rl;
  overflow: hidden;
}
.m3d-leaf {
  transform-style: preserve-3d;
  transform-origin: left center;
  animation: m3d-turn-next var(--m3d-turn-ms) cubic-bezier(0.45, 0.05, 0.3, 1) both;
}
.m3d-leaf-prev { animation-name: m3d-turn-prev; }
.m3d-leaf .m3d-face::after {
  position: absolute;
  inset: 0;
  background: linear-gradient(to right, rgba(40, 28, 14, 0.4), rgba(40, 28, 14, 0.08));
  content: "";
  pointer-events: none;
  animation: m3d-leaf-shade var(--m3d-turn-ms) ease-in-out both;
}
@keyframes m3d-turn-next {
  from { transform: translateZ(calc(var(--m3d-d) / 2 + 2px)) rotateY(0deg); }
  to { transform: translateZ(calc(var(--m3d-d) / 2 + 2px)) rotateY(-180deg); }
}
@keyframes m3d-turn-prev {
  from { transform: translateZ(calc(var(--m3d-d) / 2 + 2px)) rotateY(-180deg); }
  to { transform: translateZ(calc(var(--m3d-d) / 2 + 2px)) rotateY(0deg); }
}
@keyframes m3d-leaf-shade {
  0%, 100% { opacity: 0; }
  50% { opacity: 1; }
}
.m3d-shadow {
  position: absolute;
  bottom: calc(var(--m3d-h) * -0.05);
  left: calc(var(--m3d-w) * 0.55);
  width: calc(var(--m3d-w) * 0.9);
  height: calc(var(--m3d-h) * 0.05);
  border-radius: 50%;
  background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 70%);
  filter: blur(6px);
  pointer-events: none;
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}
.m3d-scene.is-open .m3d-shadow { transform: scaleX(2); }
.m3d-page {
  position: absolute;
  inset: 0;
  overflow: hidden;
  color: #3a2c1c;
  background:
    linear-gradient(to right, rgba(58, 44, 28, 0.28), rgba(58, 44, 28, 0.06) 6%, transparent 14%),
    linear-gradient(155deg, #f3ebd8 0%, #e8ddc3 100%);
  font-size: var(--m3d-fs);
  text-shadow: none;
}
.m3d-page-left {
  background:
    linear-gradient(to left, rgba(58, 44, 28, 0.28), rgba(58, 44, 28, 0.06) 6%, transparent 14%),
    linear-gradient(205deg, #f1e8d4 0%, #e3d7bb 100%);
}
.m3d-page-endpaper {
  background:
    linear-gradient(to left, rgba(58, 44, 28, 0.28), transparent 14%),
    radial-gradient(circle at 30% 30%, rgba(138, 106, 63, 0.08) 0 2px, transparent 3px) 0 0 / 18px 18px,
    linear-gradient(205deg, #e9dec5 0%, #dccfb1 100%);
}
.m3d-colophon { display: flex; align-items: flex-end; justify-content: center; padding: 0 14% 22%; }
.m3d-colophon-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2em;
  color: #6d5334;
  font-size: 0.82em;
  line-height: 1.8;
  letter-spacing: 0.12em;
  text-align: center;
}
.m3d-colophon-title { color: #3a2c1c; font-size: 1.1em; letter-spacing: 0.2em; }
.m3d-colophon-meta { color: #8a6a3f; font-size: 0.9em; }
.m3d-page-window { position: absolute; overflow: hidden; }
.m3d-running-title, .m3d-page-number {
  position: absolute;
  right: 0;
  left: 0;
  color: #8a6a3f;
  font-size: 0.72em;
  letter-spacing: 0.3em;
  text-align: center;
}
.m3d-running-title { top: 3.6%; }
.m3d-page-number { bottom: 3.8%; }
.m3d-cover-inside {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 14% 16% 14% 12%;
  background:
    linear-gradient(to left, rgba(58, 44, 28, 0.3), transparent 12%),
    linear-gradient(155deg, #efe7d3 0%, #e2d6ba 55%, #d8caa8 100%);
}
.m3d-cover-inside-content { display: flex; flex-direction: column; align-items: center; text-align: center; }
.m3d-cover-inside-mark { font-family: var(--m3d-font-display); font-size: 1.9em; font-weight: 400; letter-spacing: 0.32em; }
.m3d-cover-inside-rule { width: 3.5em; height: 1px; margin: 1.4em 0; background: rgba(138, 106, 63, 0.5); }
.m3d-cover-inside-title { color: #5c4a34; font-size: 1.05em; letter-spacing: 0.2em; }
.m3d-cover-inside-genre { margin-top: 1.8em; color: #8a6a3f; font-size: 0.88em; letter-spacing: 0.4em; }

/* Body typography: novella-* is the original novella layout; children can use it directly. */
.novella-flow { column-fill: auto; font-size: var(--m3d-fs); line-height: 1.9; letter-spacing: 0.05em; orphans: 2; widows: 2; }
.novella-flow p, .novella-flow h2, .novella-flow h3, .novella-flow li, .novella-flow blockquote { overflow-wrap: anywhere; }
.novella-break { break-before: column; }
.novella-title-page {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: var(--m3d-content-h);
  text-align: center;
}
.novella-title-kicker { color: #8a6a3f; font-size: 0.8em; letter-spacing: 0.34em; }
.novella-title { margin: 1.1em 0 0.6em; font-family: var(--m3d-font-display); font-size: 1.55em; font-weight: 400; line-height: 1.55; letter-spacing: 0.18em; }
.novella-ornament { color: #9b3a2c; font-size: 0.6em; }
.novella-title-meta { margin: 1.6em 0 0.3em; color: #5c4a34; letter-spacing: 0.2em; }
.novella-title-date { margin: 0; color: #8a6a3f; font-size: 0.8em; letter-spacing: 0.14em; }
.novella-chapter-heading {
  margin: 0 0 1.2em;
  padding-bottom: 0.55em;
  border-bottom: 1px solid rgba(138, 106, 63, 0.4);
  font-family: var(--m3d-font-display);
  font-size: 1.12em;
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: 0.16em;
}
.novella-chapter-ordinal { display: block; margin-bottom: 0.2em; color: #9b3a2c; font-size: 0.72em; letter-spacing: 0.4em; }
.novella-prose { margin: 0 0 0.85em; text-align: justify; text-indent: 2em; }
.novella-closing {
  margin: 1.3em 0 0;
  padding: 0.6em 0;
  border-block: 1px solid rgba(138, 106, 63, 0.35);
  color: #6d5334;
  letter-spacing: 0.2em;
  text-align: center;
  break-inside: avoid;
}
.novella-final-line { margin: 1.2em 0 0; padding-top: 0.8em; border-top: 1px solid rgba(138, 106, 63, 0.35); color: #6d5334; text-align: justify; }
.novella-end-mark { margin: 1.4em 0 0; color: #8a6a3f; letter-spacing: 0.4em; text-align: center; }

/* Control bar: the same as the page-turn bar under the original memoir view. */
.m3d-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.15rem;
  padding: 0 0.75rem 1rem;
  color: rgba(239, 225, 198, 0.78);
  font-size: 0.8rem;
  letter-spacing: 0.12em;
}
.m3d-nav-button {
  min-width: 7rem;
  padding: 0.36rem 0.7rem;
  border: 1px solid rgba(224, 194, 145, 0.52);
  border-radius: 1px;
  color: #f2dfbd;
  background: rgba(5, 5, 5, 0.5);
  font: inherit;
  cursor: pointer;
}
.m3d-nav-button:disabled { cursor: default; opacity: 0.34; }
.m3d-nav-button:focus-visible { outline: 2px solid #e2c28d; outline-offset: 2px; }
.m3d-spread-count { min-width: 4.5em; text-align: center; font-variant-numeric: tabular-nums; }
@media (max-width: 480px) {
  .m3d-controls { gap: 0.5rem; font-size: 0.74rem; }
  .m3d-nav-button { min-width: 5.2rem; padding: 0.3rem 0.5rem; }
}

/* Default cover: drawn in CSS from the colors and layout of the original cover art. */
.m3d-art { position: absolute; inset: 0; overflow: hidden; font-family: var(--m3d-font-display); }
.m3d-art-front, .m3d-art-back {
  background:
    radial-gradient(ellipse at 50% 2%, rgba(214, 220, 230, 0.22), transparent 40%),
    radial-gradient(ellipse at 65% 60%, rgba(190, 196, 206, 0.16), transparent 55%),
    linear-gradient(180deg, #161c25 0%, #222a35 32%, #2b333f 55%, #191e26 80%, #0a0c10 100%);
}
.m3d-art-svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.m3d-art-moon {
  position: absolute;
  width: 4.5%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: #ecebe3;
  box-shadow: 0 0 calc(var(--m3d-w) * 0.04) rgba(236, 235, 227, 0.6);
}
.m3d-art-front-copy, .m3d-art-back-copy { position: absolute; display: flex; flex-direction: column; align-items: center; }
.m3d-art-front-copy { top: 13.5%; left: 9%; width: 52%; }
.m3d-art-back-copy { top: 8%; right: 8%; left: 8%; }
.m3d-art-line { width: 1px; height: calc(var(--m3d-h) * 0.05); background: rgba(200, 170, 110, 0.6); }
.m3d-art-front-copy .m3d-art-line, .m3d-art-front-copy .m3d-art-emblem { align-self: flex-start; margin-left: 30%; }
.m3d-art-emblem { display: block; width: calc(var(--m3d-w) * 0.1); margin-block: calc(var(--m3d-h) * 0.008); }
.m3d-art-emblem svg, .m3d-art-spine-emblem svg { display: block; width: 100%; height: auto; }
.m3d-art-title {
  position: relative;
  margin-top: calc(var(--m3d-h) * 0.02);
  background: linear-gradient(180deg, #f7f5ef 0%, #d9d6ce 55%, #a9a69f 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-size: calc(var(--m3d-w) * 0.12);
  line-height: 1.1;
  letter-spacing: 0.04em;
  white-space: nowrap;
  filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.6));
}
.m3d-art-seal {
  display: inline-block;
  width: calc(var(--m3d-w) * 0.03);
  aspect-ratio: 3 / 4;
  border: 1px solid rgba(255, 210, 190, 0.35);
  background: #9b2a22;
}
.m3d-art-title .m3d-art-seal { position: absolute; right: calc(var(--m3d-w) * -0.045); bottom: 12%; }
.m3d-art-subtitle {
  margin-top: calc(var(--m3d-h) * 0.022);
  color: #dcd8ce;
  font-family: Georgia, "Times New Roman", serif;
  font-size: calc(var(--m3d-w) * 0.022);
  letter-spacing: 0.22em;
  white-space: nowrap;
}
.m3d-art-rule { display: flex; align-items: center; gap: 0.6em; width: 100%; margin-block: calc(var(--m3d-h) * 0.014); font-size: calc(var(--m3d-w) * 0.016); }
.m3d-art-rule i { flex: 1; height: 1px; background: rgba(200, 165, 100, 0.65); }
.m3d-art-rule b { width: 0.6em; height: 0.6em; border: 1px solid #c9a45c; transform: rotate(45deg); }
.m3d-art-blurb {
  display: flex;
  flex-direction: column;
  gap: 0.5em;
  color: #ece8df;
  font-size: calc(var(--m3d-w) * 0.027);
  letter-spacing: 0.12em;
  line-height: 1.5;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);
}
.m3d-art-front-copy .m3d-art-blurb { align-self: flex-start; }
.m3d-art-back-copy .m3d-art-blurb { align-items: center; text-align: center; }
.m3d-art-back-copy .m3d-art-title { font-size: calc(var(--m3d-w) * 0.12); }
.m3d-art-back-copy .m3d-art-rule { width: 64%; }
.m3d-latin .m3d-art-title, .m3d-latin .m3d-art-back-copy .m3d-art-title { font-size: calc(var(--m3d-w) * 0.075); line-height: 1.15; white-space: normal; text-align: center; }
.m3d-art-tag {
  position: absolute;
  bottom: 9.5%;
  left: 14%;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 27%;
  color: #c9a45c;
  font-size: calc(var(--m3d-w) * 0.022);
  letter-spacing: 0.18em;
  white-space: nowrap;
}
.m3d-art-lantern {
  position: absolute;
  bottom: 14%;
  left: 4%;
  width: 16%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 196, 110, 0.9) 0 12%, rgba(242, 160, 70, 0.35) 30%, transparent 70%);
}
.m3d-art-spine {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: calc(var(--m3d-h) * 0.02);
  padding: calc(var(--m3d-h) * 0.08) 0 calc(var(--m3d-h) * 0.07);
  background:
    linear-gradient(to bottom, transparent 2.2%, #a8834a 2.2%, #a8834a 2.6%, transparent 2.6%, transparent 3.4%, #a8834a 3.4%, #a8834a 3.7%, transparent 3.7%),
    linear-gradient(to top, transparent 2.2%, #a8834a 2.2%, #a8834a 2.6%, transparent 2.6%, transparent 3.4%, #a8834a 3.4%, #a8834a 3.7%, transparent 3.7%),
    repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.025) 0 1px, transparent 1px 3px),
    linear-gradient(90deg, #12161c, #1f262f 50%, #12161c);
  box-shadow: inset 2px 0 0 rgba(168, 131, 74, 0.35), inset -2px 0 0 rgba(168, 131, 74, 0.35);
}
.m3d-art-spine-title {
  color: #e6e0d2;
  font-size: calc(var(--m3d-d) * 0.62);
  letter-spacing: 0.1em;
  line-height: 1.15;
  writing-mode: vertical-rl;
  white-space: nowrap;
}
.m3d-art-spine .m3d-art-seal { width: 42%; aspect-ratio: 1; }
.m3d-art-spine-emblem { margin-top: auto; width: 80%; }

@media (prefers-reduced-motion: reduce) {
  .m3d-book, .m3d-cover, .m3d-shadow { transition: none; }
}
`;var B=K(ne(),1),Bo={en:{title:"Homecoming",summary:"Prologue \xB7 1 volume",date:"September 2026",kicker:"Where the Mountains Await \xB7 Memoir",ordinal:"Prologue",chapter:"The Lamp at the Gate",prose:"Pei Du walked through the snow for three days before he saw the mountain gate. The gate was shut, but the lamp beneath the eaves was still burning.",closing:"While the lamp still burns, someone is still waiting."},"zh-TW":{title:"\u6B78\u5C71",summary:"\u5E8F\u7AE0\u30FB\u5171 1 \u5377",date:"2026\u5E749\u6708",kicker:"\u5C71\u6CB3\u672A\u6B78\u30FB\u56DE\u61B6\u9304",ordinal:"\u5E8F\u7AE0",chapter:"\u5C71\u9580\u71C8\u672A\u6EC5",prose:"\u88F4\u6E21\u5728\u96EA\u88E1\u8D70\u4E86\u4E09\u65E5\uFF0C\u624D\u770B\u898B\u5C71\u9580\u3002\u9580\u662F\u95DC\u8457\u7684\uFF0C\u7C37\u4E0B\u90A3\u76DE\u71C8\u537B\u9084\u4EAE\u8457\uFF0C\u50CF\u6709\u4EBA\u6BCF\u591C\u90FD\u4F86\u6DFB\u6CB9\u3002",closing:"\u71C8\u9084\u4EAE\u8457\uFF0C\u5C31\u9084\u6709\u4EBA\u5728\u7B49\u3002"},"zh-CN":{title:"\u5F52\u5C71",summary:"\u5E8F\u7AE0\u30FB\u5171 1 \u5377",date:"2026\u5E749\u6708",kicker:"\u5C71\u6CB3\u672A\u5F52\u30FB\u56DE\u5FC6\u5F55",ordinal:"\u5E8F\u7AE0",chapter:"\u5C71\u95E8\u706F\u672A\u706D",prose:"\u88F4\u6E21\u5728\u96EA\u91CC\u8D70\u4E86\u4E09\u65E5\uFF0C\u624D\u770B\u89C1\u5C71\u95E8\u3002\u95E8\u662F\u5173\u7740\u7684\uFF0C\u6A90\u4E0B\u90A3\u76CF\u706F\u5374\u8FD8\u4EAE\u7740\uFF0C\u50CF\u6709\u4EBA\u6BCF\u591C\u90FD\u6765\u6DFB\u6CB9\u3002",closing:"\u706F\u8FD8\u4EAE\u7740\uFF0C\u5C31\u8FD8\u6709\u4EBA\u5728\u7B49\u3002"},ja:{title:"\u5E30\u5C71",summary:"\u5E8F\u7AE0\u30FB\u5168 1 \u5DFB",date:"2026\u5E749\u6708",kicker:"\u5C71\u6CB3\u672A\u5E30\u30FB\u56DE\u60F3\u9332",ordinal:"\u5E8F\u7AE0",chapter:"\u5C71\u9580\u306E\u706F\u306F\u6D88\u3048\u305A",prose:"\u88F4\u6E21\u306F\u96EA\u306E\u4E2D\u3092\u4E09\u65E5\u6B69\u304D\u3001\u3088\u3046\u3084\u304F\u5C71\u9580\u3092\u76EE\u306B\u3057\u305F\u3002\u9580\u306F\u9589\u3056\u3055\u308C\u3066\u3044\u305F\u304C\u3001\u8ED2\u4E0B\u306E\u706F\u306F\u307E\u3060\u3068\u3082\u3063\u3066\u3044\u305F\u3002",closing:"\u706F\u304C\u3068\u3082\u308B\u9650\u308A\u3001\u5F85\u3064\u4EBA\u306F\u307E\u3060\u3044\u308B\u3002"}};function Le(){let e=Pe(),t=Ae(Bo);return(0,B.jsx)("div",{className:"w-[440px] overflow-hidden rounded-[4px]",children:(0,B.jsxs)(it,{locale:e,title:t.title,summary:t.summary,date:t.date,keyboard:"self",className:"h-[352px]",children:[(0,B.jsxs)("section",{className:"novella-title-page",children:[(0,B.jsx)("div",{className:"novella-title-kicker",children:t.kicker}),(0,B.jsx)("h2",{className:"novella-title",children:t.title}),(0,B.jsx)("div",{className:"novella-ornament","aria-hidden":"true",children:"\u25C6"}),(0,B.jsx)("p",{className:"novella-title-date",children:t.date})]}),(0,B.jsxs)("section",{className:"novella-break",children:[(0,B.jsxs)("h3",{className:"novella-chapter-heading",children:[(0,B.jsx)("span",{className:"novella-chapter-ordinal",children:t.ordinal}),t.chapter]}),(0,B.jsx)("p",{className:"novella-prose",children:t.prose}),(0,B.jsx)("blockquote",{className:"novella-closing","data-book-end":!0,children:t.closing})]})]})})}var mt=K(dt()),pt=K(ne());(0,mt.createRoot)(document.getElementById("root")).render((0,pt.jsx)(Le,{}));})();
