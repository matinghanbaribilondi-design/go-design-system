// GENERATED FILE — do not edit. Sources: engines/fig-engine/ (module) + src/core.js. Build: node scripts/build.mjs
// ===== HTML engine: fig-engine v1.0.0 (contract 1, sha1 3e6261a689) =====
var FigEngine=(()=>{var rt=Object.defineProperty;var Ai=Object.getOwnPropertyDescriptor;var Ti=Object.getOwnPropertyNames;var Ni=Object.prototype.hasOwnProperty;var Ci=(e,n,t)=>n in e?rt(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var wi=(e,n)=>{for(var t in n)rt(e,t,{get:n[t],enumerable:!0})},Ii=(e,n,t,i)=>{if(n&&typeof n=="object"||typeof n=="function")for(let a of Ti(n))!Ni.call(e,a)&&a!==t&&rt(e,a,{get:()=>n[a],enumerable:!(i=Ai(n,a))||i.enumerable});return e};var Ei=e=>Ii(rt({},"__esModule",{value:!0}),e);var he=(e,n,t)=>Ci(e,typeof n!="symbol"?n+"":n,t);var Gs={};wi(Gs,{capabilities:()=>zs,contract:()=>Vs,exportComponent:()=>Ws,exportFrame:()=>Ds,id:()=>xn,version:()=>Rn});var Mi=["srgb","srgb-linear","hsl","hwb","lab","lch","oklab","oklch","display-p3","a98-rgb","prophoto-rgb","rec2020","xyz-d65","xyz-d50"],Zs=new Set(Mi);var Ys=[[506752/1228815,87881/245763,12673/70218],[87098/409605,175762/245763,12673/175545],[7918/409605,87881/737289,1001167/1053270]],Ks=[[12831/3959,-329/214,-1974/3959],[-851781/878810,1648619/878810,36519/878810],[705/12673,-2585/12673,705/667]],Js=[[608311/1250200,189793/714400,198249/1000160],[35783/156275,247089/357200,198249/2500400],[0/1,32229/714400,5220557/5000800]],qs=[[573536/994567,263643/1420810,187206/994567],[591459/1989134,6239551/9945670,374412/4972835],[53769/1989134,351524/4972835,4929758/4972835]];var Qs=[[63426534/99577255,20160776/139408157,47086771/278816314],[26158966/99577255,472592308/697040785,8267143/139408157],[0/1,19567812/697040785,295819943/278816314]];var ea=[.3457/.3585,1,(1-.3457-.3585)/.3585],ta=216/24389,na=24389/27;var Ft=e=>{let n=e.trim(),t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)$/i.exec(n);if(t&&t[1]&&t[2]&&t[3]){let a=t[1],r=t[2],l=t[3],s=t[4];return{r:parseFloat(a)/255,g:parseFloat(r)/255,b:parseFloat(l)/255,a:s!==void 0?parseFloat(s):1}}let i=/^#([0-9a-f]{3,8})$/i.exec(n);if(i&&i[1]){let a=i[1];(a.length===3||a.length===4)&&(a=a.split("").map(c=>c+c).join(""));let r=parseInt(a.slice(0,2),16)/255,l=parseInt(a.slice(2,4),16)/255,s=parseInt(a.slice(4,6),16)/255,o=a.length===8?parseInt(a.slice(6,8),16)/255:1;return{r,g:l,b:s,a:o}}throw new Error(`Unrecognized CSS color value: "${e}"`)};function Fe(e,n=1){let t=Math.round(e.r*255),i=Math.round(e.g*255),a=Math.round(e.b*255),r=Math.round(n*1e3)/1e3;return r>=1?`rgb(${t}, ${i}, ${a})`:`rgba(${t}, ${i}, ${a}, ${r})`}function _e(e){let n=Math.round(e.r*255).toString(16).padStart(2,"0"),t=Math.round(e.g*255).toString(16).padStart(2,"0"),i=Math.round(e.b*255).toString(16).padStart(2,"0");return`#${n}${t}${i}`}function _t(e,n,t=1){let i;try{i=Ft(e)}catch{return!1}let a=s=>Math.round(s*255)/255,r=1/255+1e-9,l=Math.round(t*1e3)/1e3;return Math.abs(a(i.r)-a(n.r))<=r&&Math.abs(a(i.g)-a(n.g))<=r&&Math.abs(a(i.b)-a(n.b))<=r&&Math.abs(i.a-l)<=r}function Oi(e,n=100,t=100){let[i,a]=e[0],[r,l]=e[1],s=i*l-r*a;if(Math.abs(s)<1e-6){let u=Math.atan2(r,i),f=Math.round(u*180/Math.PI)+90;return f<0&&(f+=360),f%360}let o=l/s*(n||100),c=-r/s*(t||100);return(Math.round(Math.atan2(c,o)*180/Math.PI+90)+360)%360}function vi(e,n,t){let[i,a,r]=e[0],[l,s,o]=e[1],c=n>0?n:100,u=t>0?t:100,f=v=>`${Math.round(v*100)/100}%`,m=(i*.5+a*.5+r)*c,p=(l*.5+s*.5+o)*u,S=.5*Math.hypot(i*c,l*u),d=.5*Math.hypot(a*c,s*u),E=((Math.atan2(l*u,i*c)*180/Math.PI+90)%360+360)%360;return{center:`${f(m/c*100)} ${f(p/u*100)}`,radii:`${f(S/c*100)} ${f(d/u*100)}`,startAngle:`${Math.round(E)}deg`}}function Vt(e,n,t,i,a=1){let r=e.gradientStops.map(s=>{let o=typeof s.color.a=="number"?s.color.a:1,c=Math.round(o*a*1e3)/1e3;return`${i(s.color,c,s)} ${Math.round(s.position*100)}%`}).join(", "),l=vi(e.gradientTransform,n,t);switch(e.type){case"GRADIENT_LINEAR":return`linear-gradient(${Oi(e.gradientTransform,n,t)}deg, ${r})`;case"GRADIENT_RADIAL":return`radial-gradient(ellipse ${l.radii} at ${l.center}, ${r})`;case"GRADIENT_ANGULAR":return`conic-gradient(from ${l.startAngle} at ${l.center}, ${r})`;default:return`conic-gradient(from 45deg at ${l.center}, ${r})`}}function zn(e){var a,r,l,s,o,c,u;let n="",t=e.byteLength,i="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(let f=0;f<t;f+=3){let m=(a=e[f])!=null?a:0,p=f+1<t&&(r=e[f+1])!=null?r:0,S=f+2<t&&(l=e[f+2])!=null?l:0,d=m>>2,I=(m&3)<<4|p>>4,E=(p&15)<<2|S>>6,v=S&63;n+=((s=i[d])!=null?s:"")+((o=i[I])!=null?o:""),n+=f+1<t?(c=i[E])!=null?c:"":"=",n+=f+2<t?(u=i[v])!=null?u:"":"="}return n}function Pn(e){var i,a,r,l,s,o,c;let n="",t=0;for(;t<e.length;){let u=(i=e[t++])!=null?i:0;if(u>127)if(u>191&&u<224){let f=(a=e[t++])!=null?a:0;n+=String.fromCharCode((u&31)<<6|f&63)}else if(u>223&&u<240){let f=(r=e[t++])!=null?r:0,m=(l=e[t++])!=null?l:0;n+=String.fromCharCode((u&15)<<12|(f&63)<<6|m&63)}else{let f=(s=e[t++])!=null?s:0,m=(o=e[t++])!=null?o:0,p=(c=e[t++])!=null?c:0,S=(u&7)<<18|(f&63)<<12|(m&63)<<6|p&63;S-=65536,n+=String.fromCharCode(55296+(S>>10),56320+(S&1023))}else n+=String.fromCharCode(u)}return n}function me(e){return e?/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(e):!1}var Fn={"\u06A9\u0627\u0631\u062A \u0645\u0644\u06CC":"national-card","\u0631\u0645\u0632 \u06CC\u06A9\u0628\u0627\u0631 \u0645\u0635\u0631\u0641":"otp","\u0635\u0641\u062D\u0647 \u0627\u0635\u0644\u06CC":"home","\u062A\u0628 \u0628\u0627\u0631":"tabbar","\u0646\u0648\u0627\u0631 \u062A\u0628":"tabbar","\u0633\u0628\u062F \u062E\u0631\u06CC\u062F":"cart","\u067E\u06CC\u0634 \u0641\u0631\u0636":"default",\u067E\u06CC\u0634\u200C\u0641\u0631\u0636:"default","\u0627\u0646\u062A\u062E\u0627\u0628 \u0634\u062F\u0647":"selected","\u063A\u06CC\u0631 \u0641\u0639\u0627\u0644":"disabled",\u063A\u06CC\u0631\u0641\u0639\u0627\u0644:"disabled",\u0628\u0646\u0631:"banner",\u06A9\u0627\u0631\u062A:"card",\u062A\u0627\u06CC\u06CC\u062F:"confirm",\u062B\u0628\u062A:"submit",\u0627\u0631\u0633\u0627\u0644:"send",\u062F\u06A9\u0645\u0647:"btn",\u06A9\u0644\u06CC\u062F:"btn",\u0639\u0646\u0648\u0627\u0646:"title",\u062A\u06CC\u062A\u0631:"title",\u0633\u0631\u062A\u06CC\u062A\u0631:"heading",\u0645\u062A\u0646:"text",\u062A\u0648\u0636\u06CC\u062D\u0627\u062A:"desc",\u062A\u0648\u0636\u06CC\u062D:"desc",\u0632\u06CC\u0631\u0639\u0646\u0648\u0627\u0646:"subtitle",\u0622\u06CC\u06A9\u0648\u0646:"icon",\u0627\u06CC\u06A9\u0648\u0646:"icon",\u0646\u0634\u0627\u0646\u0647:"icon",\u0648\u0631\u0648\u062F\u06CC:"input",\u0627\u06CC\u0646\u067E\u0648\u062A:"input",\u0641\u06CC\u0644\u062F:"field",\u062A\u0635\u0648\u06CC\u0631:"image",\u0639\u06A9\u0633:"image",\u0644\u0648\u06AF\u0648:"logo",\u06A9\u0627\u0646\u062A\u06CC\u0646\u0631:"container",\u0628\u0627\u06A9\u0633:"box",\u062C\u0639\u0628\u0647:"box",\u0628\u0633\u062A\u0647:"wrapper",\u0642\u0627\u0628:"frame",\u0646\u0648\u0627\u0631:"bar",\u0647\u062F\u0631:"header",\u0633\u0631\u0628\u0631\u06AF:"header",\u0641\u0648\u062A\u0631:"footer",\u067E\u0627\u0648\u0631\u0642\u06CC:"footer",\u062A\u0628:"tab",\u0632\u0628\u0627\u0646\u0647:"tab",\u0645\u0646\u0648:"menu",\u0641\u0647\u0631\u0633\u062A:"menu",\u0622\u06CC\u062A\u0645:"item",\u0645\u0648\u0631\u062F:"item",\u06AF\u0632\u06CC\u0646\u0647:"option",\u0648\u0636\u0639\u06CC\u062A:"status",\u062C\u0633\u062A\u062C\u0648:"search",\u0633\u0631\u0686:"search",\u0628\u0631\u06AF\u0634\u062A:"back",\u0628\u0627\u0632\u06AF\u0634\u062A:"back",\u0642\u0628\u0644\u06CC:"prev",\u0628\u0639\u062F\u06CC:"next",\u067E\u0631\u0648\u0641\u0627\u06CC\u0644:"profile",\u06A9\u0627\u0631\u0628\u0631:"user",\u062D\u0633\u0627\u0628:"account",\u0627\u0639\u0644\u0627\u0646:"notification",\u0646\u0648\u062A\u06CC\u0641\u06CC\u06A9\u06CC\u0634\u0646:"notification",\u067E\u06CC\u0627\u0645:"message",\u0647\u0634\u062F\u0627\u0631:"alert",\u0628\u0631\u0686\u0633\u0628:"badge",\u062A\u06AF:"tag","\u0686\u06A9 \u0628\u0627\u06A9\u0633":"checkbox",\u0631\u0627\u062F\u06CC\u0648:"radio",\u0627\u0633\u0644\u0627\u06CC\u062F\u0631:"slider",\u0645\u0648\u062F\u0627\u0644:"modal","\u067E\u0627\u067E \u0622\u067E":"modal",\u062F\u06CC\u0627\u0644\u0648\u06AF:"dialog",\u0644\u06CC\u0646\u06A9:"link",\u0634\u0645\u0627\u0631\u0647:"number",\u062A\u0644\u0641\u0646:"phone",\u0645\u0648\u0628\u0627\u06CC\u0644:"mobile",\u06A9\u062F:"code",\u0631\u0645\u0632:"password",\u062E\u0637:"line",\u062C\u062F\u0627\u06A9\u0646\u0646\u062F\u0647:"divider","\u067E\u0633 \u0632\u0645\u06CC\u0646\u0647":"bg","\u0628\u06A9 \u06AF\u0631\u0627\u0646\u062F":"bg",\u0641\u0644\u0634:"arrow",\u067E\u06CC\u06A9\u0627\u0646:"arrow",\u0686\u06A9:"check",\u062A\u06CC\u06A9:"check",\u0628\u0633\u062A\u0646:"close",\u0644\u063A\u0648:"cancel",\u0627\u0646\u0635\u0631\u0627\u0641:"cancel",\u062D\u0630\u0641:"delete",\u0648\u06CC\u0631\u0627\u06CC\u0634:"edit",\u0627\u0641\u0632\u0648\u062F\u0646:"add",\u0627\u06CC\u062C\u0627\u062F:"create",\u0631\u0627\u0647\u0646\u0645\u0627:"help",\u062A\u0646\u0638\u06CC\u0645\u0627\u062A:"settings",\u062E\u0627\u0646\u0647:"home",\u0641\u0631\u0645:"form",\u0631\u062F\u06CC\u0641:"row",\u0633\u062A\u0648\u0646:"col",\u06AF\u0631\u0648\u0647:"group",\u0644\u06CC\u0633\u062A:"list",\u0642\u06CC\u0645\u062A:"price",\u0645\u0628\u0644\u063A:"amount",\u062A\u0648\u0645\u0627\u0646:"toman",\u062A\u062E\u0641\u06CC\u0641:"discount",\u062A\u0627\u0631\u06CC\u062E:"date",\u0632\u0645\u0627\u0646:"time",\u0633\u0627\u0639\u062A:"clock",\u0633\u062A\u0627\u0631\u0647:"star",\u0627\u0645\u062A\u06CC\u0627\u0632:"rate",\u062F\u06CC\u062F\u06AF\u0627\u0647:"comment",\u0646\u0638\u0631\u0627\u062A:"reviews",\u0641\u0639\u0627\u0644:"active",\u0627\u0635\u0644\u06CC:"primary",\u0641\u0631\u0639\u06CC:"secondary",\u0645\u0648\u0641\u0642:"success",\u062E\u0637\u0627:"error",\u062C\u062F\u06CC\u062F:"new",\u0628\u0632\u0631\u06AF:"large",\u06A9\u0648\u0686\u06A9:"small"},_n={\u0627:"a",\u0622:"a",\u0628:"b",\u067E:"p",\u062A:"t",\u062B:"s",\u062C:"j",\u0686:"ch",\u062D:"h",\u062E:"kh",\u062F:"d",\u0630:"z",\u0631:"r",\u0632:"z",\u0698:"zh",\u0633:"s",\u0634:"sh",\u0635:"s",\u0636:"z",\u0637:"t",\u0638:"z",\u0639:"a",\u063A:"gh",\u0641:"f",\u0642:"gh",\u06A9:"k",\u06AF:"g",\u0644:"l",\u0645:"m",\u0646:"n",\u0648:"v",\u0647:"h",\u06CC:"y",\u064A:"y",\u0626:"e",\u0621:"",\u0629:"eh","\u06F0":"0","\u06F1":"1","\u06F2":"2","\u06F3":"3","\u06F4":"4","\u06F5":"5","\u06F6":"6","\u06F7":"7","\u06F8":"8","\u06F9":"9"};function $i(e){let n="";for(let t of e)_n[t]!==void 0?n+=_n[t]:n+=t;return n}function Ve(e){let n=e.toLowerCase().trim().replace(/\u200c/g," ").replace(/[ـ\s]+/g," "),t=Object.keys(Fn).sort((i,a)=>a.length-i.length);for(let i of t)if(n.includes(i)){let a=new RegExp(i,"g");n=n.replace(a,` ${Fn[i]} `)}return n=$i(n),n.replace(/[^a-zA-Z0-9\s-]/g,"").replace(/\s+/g,"-").replace(/-+/g,"-").replace(/^-+|-+$/g,"")}function ze(e,n,t,i){let a=Ve(e||"layer");(!a||/^[0-9]/.test(a))&&(a=`layer${a?`-${a}`:""}`);let r=a;if(t&&t.length>0&&!t.startsWith("layer-")){let l=t.split("__")[0];/^(active|disabled|selected|primary|secondary|error|success|hover|focus|large|small|new)$/.test(a)?r=`${l}--${a}`:r=`${l}__${a}`}if(i){if(!i.has(r))return i.add(r),r;let l=`${r}-${Vn(n).slice(0,4)}`;return i.add(l),l}return`${r}-${Vn(n)}`}function Vn(e){let n=2166136261,t=16777619;for(let a=0;a<e.length;a++){let r=e.charCodeAt(a);n=Math.imul(n^r,16777619)>>>0,t=Math.imul(t+r,31)>>>0}return((n^t)>>>0).toString(36).padStart(6,"0").slice(-6)}var ki=/\btext[\s_-]?area\b|\bmultiline\b|\bmulti[\s_-]?line\b|چند\s*خطی/i,Li=/\binput\b|\binput[\s_-]?field\b|\btext[\s_-]?field\b|\btext[\s_-]?box\b|\btext[\s_-]?input\b|\bsearch[\s_-]?(?:box|bar|field)\b|اینپوت|فیلد|کادر\s*ورودی/i,Fi=/\bbuttons\b|\bctas\b|\bbtn[\s_-]?(?:group|list|row|bar)\b|\bbutton[\s_-]?(?:group|list|row|bar|set|container|wrapper|area)\b/i,Bn=/\bcheck[\s_-]?box(?:es)?\b|چک\s*باکس|چک‌باکس/i,Hn=/\bradios?\b|رادیو/i,Dn=/\bswitch(?:es)?\b|\btoggle(?:s)?\b|سوئیچ|سوییچ|تاگل/i,_i=/\bselect\b|\bdropdown\b|\bcombo[\s_-]?box\b|\bcombobox\b|\bselect[\s_-]?picker\b|لیست\s*کشویی|دراپ\s*داون|سلکت/i,Wn=/\bcheck[\s_-]?box(?:es)?[\s_-]?(?:group|list|row|set)\b|\bradio(?:s)?[\s_-]?(?:button[\s_-]?)?(?:group|list|row|set)\b|\bswitch(?:es)?[\s_-]?(?:group|list|row|set)\b|گروه\s*(?:رادیو|چک|سوئیچ|سوییچ)/i;function Gn(e){return ki.test(e)}function Un(e){return Li.test(e)}function zt(e){return Wn.test(e)?!1:Bn.test(e)||Hn.test(e)||Dn.test(e)}function Pt(e){let n=e.toLowerCase();return/\b(?:nav|navigation|menu|mega[\s_-]?menu)\b/.test(n)&&!/\bselect\b/.test(n)?!1:_i.test(n)}function Vi(e){let n=0,t=i=>{if(!(n>1)&&i.visible!==!1){if(i.type==="TEXT"){i.characters.trim()&&(n+=1);return}if("children"in i){for(let a of i.children)if(t(a),n>1)return}}};return t(e),n>1}function jn(e){let n=e.toLowerCase();return Fi.test(n)||zt(n)||Pt(n)?!1:n.includes("button")||n.includes("btn")||n.startsWith("cta")||n.includes("\u062F\u06A9\u0645\u0647")}function Xn(e){for(let n of Pe(e))if(!Wn.test(n)){if(Bn.test(n))return"checkbox";if(Hn.test(n))return"radio";if(Dn.test(n))return"switch"}return null}function Pe(e){let n=[];if(e.type==="INSTANCE"){let i=e._resolvedMainComponent;i!=null&&i.name&&n.push(i.name)}e.name&&n.push(e.name);let t=new Set;return n.map(i=>i.toLowerCase()).filter(i=>t.has(i)?!1:(t.add(i),!0))}var zi=new Set(["RECTANGLE","ELLIPSE","VECTOR","LINE","STAR","POLYGON"]),Pi=/label|caption|icon|title|\bbox\b|\btrack\b|\bthumb\b|\bhandle\b|\bknob\b|\bindicator\b|\bmark\b|\btick\b|\bbackground\b|\bbg\b/i;function Bi(e,n){if(!("children"in e)||!Array.isArray(e.children))return!1;let t=e.type==="INSTANCE"||e.type==="COMPONENT";return e.children.some(i=>i.type==="TEXT"||zi.has(i.type)||t&&i.type!=="INSTANCE"&&i.type!=="COMPONENT"?!1:n(i.name))}function Hi(e){return Pi.test(e)?!1:jn(e)||Un(e)||Gn(e)||zt(e)||Pt(e)}function Zn(e,n=!0){if(!n)return e.type==="TEXT"?"p":"div";let t=e.name.toLowerCase(),i=Pe(e),a=s=>i.some(s);if(e.type==="TEXT")return t.includes("h1")||t.startsWith("header-1")||t.startsWith("title-1")?"h1":t.includes("h2")||t.startsWith("header-2")||t.startsWith("title-2")?"h2":t.includes("h3")||t.startsWith("header-3")||t.startsWith("title-3")?"h3":t.includes("h4")||t.startsWith("header-4")?"h4":t.includes("button")||t.includes("btn")||t.includes("\u062F\u06A9\u0645\u0647")||t.includes("label")||t.includes("\u0644\u06CC\u0628\u0644")?"span":"p";let r=Bi(e,Hi);if(!r){if(a(Gn))return"textarea";if(a(zt))return"input";if(a(Pt)&&!Vi(e))return"select";if(a(Un))return"input"}return!r&&a(jn)?"button":"children"in e&&e.children.some(s=>s.type==="FRAME"||s.type==="INSTANCE"||s.type==="COMPONENT"||s.type==="GROUP"||s.type==="SECTION"||s.type==="RECTANGLE")?a(s=>s.includes("nav")||s.includes("menu")||s.includes("\u0645\u0646\u0648"))?"nav":a(s=>s.includes("header")||s.includes("\u0647\u062F\u0631"))?"header":a(s=>s.includes("footer")||s.includes("\u0641\u0648\u062A\u0631"))?"footer":a(s=>s.includes("section")||s.includes("\u0628\u062E\u0634"))?"section":a(s=>s.includes("card")||s.includes("article"))?"article":"div":t.includes("nav")||t.includes("menu")||t.includes("navbar")||t.includes("\u0645\u0646\u0648")?"nav":t.includes("header")||t.includes("\u0647\u062F\u0631")?"header":t.includes("footer")||t.includes("\u0641\u0648\u062A\u0631")?"footer":t.includes("card")||t.includes("article")?"article":t.includes("section")||t.includes("\u0628\u062E\u0634")?"section":"div"}function h(e,n=!1,t=16){let i=Math.round(e*100)/100;return i===0?"0px":n?`${Math.round(i/t*1e3)/1e3}rem`:`${i}px`}function xe(e){if(e.type==="INSTANCE"){let n=e;if("_resolvedMainComponent"in n&&n._resolvedMainComponent)return n._resolvedMainComponent;try{if("mainComponent"in n&&n.mainComponent)return n.mainComponent}catch{}}return null}function Yn(e){let n="INSIDE",t=xe(e);if("strokeAlign"in e&&typeof e.strokeAlign=="string"?n=e.strokeAlign:t&&"strokeAlign"in t&&typeof t.strokeAlign=="string"&&(n=t.strokeAlign),n!=="OUTSIDE")return 0;let i=!1;if("strokes"in e&&Array.isArray(e.strokes)&&(i=e.strokes.some(r=>r.visible!==!1)),!i&&t&&"strokes"in t&&Array.isArray(t.strokes)&&(i=t.strokes.some(r=>r.visible!==!1)),!i)return 0;let a=0;return"strokeWeight"in e&&typeof e.strokeWeight=="number"?a=e.strokeWeight:t&&"strokeWeight"in t&&typeof t.strokeWeight=="number"&&(a=t.strokeWeight),a>0?a:0}function Kn(e){if(!("children"in e)||!Array.isArray(e.children))return 0;let n=0;for(let t of e.children){let i=Yn(t);i>n&&(n=i)}return n}function Jn(e){let n=Yn(e),t="width"in e&&typeof e.width=="number"?e.width:0,i="height"in e&&typeof e.height=="number"?e.height:0;return{width:t+n*2,height:i+n*2,outsideStrokeWeight:n}}var Di=new Set(["GRADIENT_LINEAR","GRADIENT_RADIAL","GRADIENT_ANGULAR","GRADIENT_DIAMOND"]);function qn(e){if(!e||e.length===0)return null;for(let n=e.length-1;n>=0;n-=1){let t=e[n];if(t&&t.visible!==!1)return t}return null}function Qn(e){return e!==null&&Di.has(e.type)}function ot(e){var t;let n=e._resolvedMainComponent;if(n)return n;try{return(t=e.mainComponent)!=null?t:{}}catch{return{}}}function er(e){let n=ot(e),t=o=>{var c;return(c=e[o])!=null?c:n[o]},i=o=>typeof o=="number"&&o>0?o:0,a=t("strokeWeight"),r=typeof a=="number"?i(a):1,l={top:i(t("strokeTopWeight")),right:i(t("strokeRightWeight")),bottom:i(t("strokeBottomWeight")),left:i(t("strokeLeftWeight"))};return l.top>0||l.right>0||l.bottom>0||l.left>0?{weights:l,perSide:!0}:{weights:{top:r,right:r,bottom:r,left:r},perSide:!1}}function tr(e){return e.top>0&&e.top===e.right&&e.top===e.bottom&&e.top===e.left}function Wi(e){var t;let n=(t=e.strokeAlign)!=null?t:ot(e).strokeAlign;return typeof n=="string"?n:"INSIDE"}function Gi(e){var t;return((t=e.strokesIncludedInLayout)!=null?t:ot(e).strokesIncludedInLayout)===!0}function nr(e){let n=e;if(Gi(n))return null;let t="strokes"in e?e.strokes:void 0,i=Array.isArray(t)&&t.length>0?t:ot(n).strokes,a=qn(i);if(!a)return null;let r=er(n).weights;return!r.top&&!r.right&&!r.bottom&&!r.left?null:Qn(a)?tr(r)?null:r:Wi(n)==="OUTSIDE"?null:r}function rr(e,n,t=!1){let i=qn(e);if(!i)return{kind:"none"};let{weights:a,perSide:r}=er(n);if(!(a.top>0||a.right>0||a.bottom>0||a.left>0))return{kind:"none"};if(Qn(i)){let s=!t&&tr(a);return{kind:"gradient",paint:i,weights:a,ring:s}}return i.type==="SOLID"?{kind:"solid",paint:i,weights:a,perSide:r}:{kind:"none"}}var ir="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",or="'Vazirmatn', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Tahoma, sans-serif",we="'Vazirmatn', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";var ji=/^(line|divider|separator|rule|border|stroke|خط|جداکننده)/i;function Xi(e){return{width:"width"in e&&typeof e.width=="number"?e.width:0,height:"height"in e&&typeof e.height=="number"?e.height:0}}function Zi(e){return"rotation"in e&&typeof e.rotation=="number"?e.rotation:0}function Yi(e){let n=(Zi(e)%360+360)%360,t=Math.round(n/90)*90,i=Math.abs(n-t);return Math.min(i,360-i)>.01?null:t/90%4}function Ki(e,n,t){if(e.type==="LINE")return n>0&&t<=0?"horizontal":t>0&&n<=0?"vertical":n>=t?"horizontal":"vertical";let i=ji.test(e.name.trim()),a=t<=1&&n>=10||i&&t<=2&&n>=t||t===0&&n>0,r=n<=1&&t>=10||i&&n<=2&&t>=n||n===0&&t>0;return a&&!r?"horizontal":r&&!a?"vertical":null}function Me(e){if(e.type!=="LINE"&&e.type!=="VECTOR"&&e.type!=="RECTANGLE")return null;let n=Yi(e);if(n===null)return null;let{width:t,height:i}=Xi(e),a=Ki(e,t,i);if(!a)return null;let r=n%2===1;return{axis:r?a==="horizontal"?"vertical":"horizontal":a,quarterTurn:n,width:r?i:t,height:r?t:i,lengthPx:a==="horizontal"?t:i,thicknessPx:a==="horizontal"?i:t}}function st(e,n){return n?!(!("layoutMode"in n)||n.layoutMode==="NONE"||"layoutPositioning"in e&&e.layoutPositioning==="ABSOLUTE"):!0}var so=/^(https?:|mailto:|tel:)/i,ao=/^[a-z][a-z0-9+.-]*:/i;function lt(e){if(!e||typeof e!="object"||e.type!=="URL")return null;let n=typeof e.value=="string"?e.value.trim():"";return n?ao.test(n)?so.test(n)?n:null:n:null}function q(e){return e.responsive===!0}function Te(e){return q(e)&&e.intrinsicReflow!==!1}function Be(e,n=.65){return Math.round(e*n)}function ur(e,n){return!(e>0)||!(n>0)?0:Math.round(e/n*1e4)/100}function fr(e,n){return e>0&&e-n>=2}function dr(e){return n=>h(n,e.useRem,e.baseFontSize)}function Wt(e,n,t,i=.65){if(!q(t)||!Number.isFinite(e)||!Number.isFinite(n)||e<=0||n<=0)return null;let a=Be(e,i);if(!fr(e,a))return null;let r=ur(e,n);if(r<=0)return null;let l=dr(t);return`clamp(${l(a)}, ${r}%, ${l(e)})`}function ut(e,n,t,i,a=.65){if(e>=i){let r=Wt(e,n,t,a);if(r)return r}return h(e,t.useRem,t.baseFontSize)}function lo(e,n,t,i=.65){if(!q(t)||!Number.isFinite(e)||!Number.isFinite(n)||e<=0||n<=0)return null;let a=Be(e,i);if(!fr(e,a))return null;let r=ur(e,n);if(r<=0)return null;let l=dr(t);return`clamp(${l(a)}, ${r}cqi, ${l(e)})`}function Gt(e,n,t,i,a=.65){if(e>=i){let r=lo(e,n,t,a);if(r)return r}return h(e,t.useRem,t.baseFontSize)}function He(e,n=.65){return!Number.isFinite(e)||e<=0?0:Math.round(Math.min(e*n,280))}function mr(e,n){let t=h(e,n.useRem,n.baseFontSize);return q(n)?`min(${t}, 100%)`:t}var pr={unitsPerEm:2048,ascender:1854,descender:434,lineGap:67,avgCharWidth:904},co="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";function uo(e){let n=e.includes(",")?e.slice(e.indexOf(",")+1):e,t=[],i=0,a=0;for(let r of n){let l=co.indexOf(r);l<0||(i=i<<6|l,a+=6,a>=8&&(a-=8,t.push(i>>a&255)))}return Uint8Array.from(t)}function gr(e,n){return e.getUint16(n,!1)}function ft(e,n){return e.getInt16(n,!1)}function Ut(e,n){return e.getUint32(n,!1)}function jt(e,n){return String.fromCharCode(e.getUint8(n),e.getUint8(n+1),e.getUint8(n+2),e.getUint8(n+3))}function fo(e){if(e.length<12)return null;let n=new DataView(e.buffer,e.byteOffset,e.byteLength);if(!(Ut(n,0)===65536||jt(n,0)==="OTTO"||jt(n,0)==="true"))return null;let a=gr(n,4);if(a===0||a>512)return null;let r=new Map;for(let S=0;S<a;S+=1){let d=12+S*16;if(d+16>e.length)return null;r.set(jt(n,d),{offset:Ut(n,d+8),length:Ut(n,d+12)})}let l=r.get("head"),s=r.get("hhea");if(!l||!s||l.offset+54>e.length||s.offset+36>e.length)return null;let o=gr(n,l.offset+18);if(!o||o<16||o>16384)return null;let c=ft(n,s.offset+4),u=ft(n,s.offset+6),f=ft(n,s.offset+8);if(c===0&&u===0)return null;let m=null,p=r.get("OS/2");if(p&&p.offset+4<=e.length){let S=ft(n,p.offset+2);S>0&&(m=S)}return{unitsPerEm:o,ascender:c,descender:Math.abs(u),lineGap:Math.max(0,f),avgCharWidth:m}}function mo(e){let n=l=>l/e.unitsPerEm,t=e.avgCharWidth===null?1:n(e.avgCharWidth)/(pr.avgCharWidth/pr.unitsPerEm),i=n(e.ascender)/t,a=n(e.descender)/t,r=n(e.lineGap)/t;return{sizeAdjust:Math.round(t*1e4)/100,ascentOverride:Math.round(i*1e4)/100,descentOverride:Math.round(a*1e4)/100,lineGapOverride:Math.round(r*1e4)/100}}function br(e){return`${e} Fallback`}function Xt(e,n){if(!n||n.length===0)return!1;let t=e.trim();return n.some(i=>i.family.trim()===t)}function Zt(e,n){let t=e.trim();if(!t)return n;let i=`'${t.replace(/'/g,"\\'")}'`,a=br(t).replace(/'/g,"\\'");return`${i}, '${a}', ${n}`}var hr=new Map;function yr(e,n){let t=`${e}\0${n.length}`,i=hr.get(t);if(i!==void 0)return i;let a=fo(uo(n)),r=a?mo(a):null;return hr.set(t,r),r}function Sr(e,n){return`@font-face {
  font-family: '${br(e)}';
  src: local('Arial'), local('Helvetica'), local('Liberation Sans'), local('Nimbus Sans');
  size-adjust: ${n.sizeAdjust}%;
  ascent-override: ${n.ascentOverride}%;
  descent-override: ${n.descentOverride}%;
  line-gap-override: ${n.lineGapOverride}%;
}`}function Yt(e,n){let t=e.trim();return t?Xt(t,n.customFonts)?Zt(t,we):`'${t}', ${we}`:we}function Kt(e){if(!e)return 400;let n=parseInt(e,10);if(!isNaN(n)&&n>=100&&n<=950)return n;let t=e.toLowerCase().replace(/[-_\s]+/g,"");return t.includes("thin")||t.includes("hairline")?100:t.includes("extralight")||t.includes("ultralight")?200:t.includes("light")?300:t.includes("medium")?500:t.includes("semibold")||t.includes("demibold")?600:t.includes("extrabold")||t.includes("ultrabold")?800:t.includes("extrablack")||t.includes("ultrablack")?950:t.includes("black")||t.includes("heavy")?900:t.includes("bold")?700:400}function Rr(e,n,t){return!e||typeof e!="object"||!e.unit?"normal":e.unit==="PIXELS"?h(e.value,t.useRem,t.baseFontSize):e.unit==="PERCENT"?`${Math.round(e.value/100*100)/100}`:"normal"}function Ar(e,n){return!e||typeof e!="object"||!e.unit?"normal":e.unit==="PIXELS"?h(e.value,n.useRem,n.baseFontSize):e.unit==="PERCENT"?`${Math.round(e.value/100*1e3)/1e3}em`:"normal"}function Tr(e,n){return!e||!n?!1:typeof e!="object"||typeof n!="object"?e===n:e.unit!==n.unit?!1:!("value"in e)||!("value"in n)?!0:Math.abs(e.value-n.value)<.001}function Nr(e,n){return!e||!n?!1:typeof e!="object"||typeof n!="object"?e===n:e.unit===n.unit&&Math.abs(e.value-n.value)<.001}function ye(e){return e?`var(${e.cssVarName})`:null}function Cr(e,n){return!(e!=null&&e.size)||Math.abs(n-e.fontSizePx)>.01?null:ye(e.size)}function wr(e,n,t,i){var w,V,T,N,L,D,G,U,z,W,Y,J,te,P,$,F,ne,K,oe,fe,ce,Se,pe,ve,de,$e,$t,H,ue,Ke,Je,Ae,ke;let a=me(e.characters),r=new _(t,{baseFontSize:n.baseFontSize,node:e}),l=r.textStyle(_.styleId(e,"textStyleId")),s=!!(e.characters&&/[\r\n]/.test(e.characters)),o=e.textAutoResize==="WIDTH_AND_HEIGHT",c=e.textAutoResize==="HEIGHT"||e.textAutoResize==="NONE",u=0,f=typeof e.fontSize=="number"?e.fontSize:16;e.lineHeight&&typeof e.lineHeight=="object"&&(e.lineHeight.unit==="PIXELS"?u=e.lineHeight.value:e.lineHeight.unit==="PERCENT"&&(u=f*(e.lineHeight.value/100))),u<=0&&(u=f*1.25);let m=typeof e.height=="number"&&e.height>u*1.35,p=!s&&!m&&!c&&(((w=e.characters)==null?void 0:w.length)||0)<=40&&e.width<=240,d={textAlign:a?"right":"left",direction:a?"rtl":"ltr",whiteSpace:!s&&!m&&!c&&(o||p)?"nowrap":s?"pre-line":"normal",wordBreak:"break-word",overflowWrap:"break-word"};switch(e.textAlignHorizontal){case"CENTER":d.textAlign="center";break;case"RIGHT":d.textAlign="right",d.direction="rtl";break;case"JUSTIFIED":d.textAlign="justify";break;case"LEFT":d.textAlign="left",d.direction="ltr";break;default:d.textAlign=a?"right":"left",d.direction=a?"rtl":"ltr"}let I=!1,E="unordered";try{let j=e;if(typeof j.getRangeListOptions=="function"&&e.characters.length>0){let R=j.getRangeListOptions(0,Math.min(1,e.characters.length));R&&typeof R=="object"&&"type"in R&&(R.type==="UNORDERED"||R.type==="ORDERED")&&(I=!0,E=R.type==="ORDERED"?"ordered":"unordered")}}catch(j){console.warn("[typography] list detection failed:",j)}if(!I&&e.characters){let j=e.characters.split(/\r\n|\r|\n/).map(R=>R.trim()).filter(Boolean);j.length>1&&j.every(R=>R.startsWith("\u2022")||R.startsWith("\u2022")||R.startsWith("- ")||R.startsWith("\u2013 "))&&(I=!0,E="unordered")}let v=typeof e.paragraphSpacing=="number"?e.paragraphSpacing:0,b=(L=(N=_.boundId(e,"paragraphSpacing"))!=null?N:(T=(V=l==null?void 0:l.boundVariables)==null?void 0:V.paragraphSpacing)==null?void 0:T.id)!=null?L:null,C=v>0?(D=r.lengthFor(b,v))!=null?D:l!=null&&l.paragraphSpacing&&Math.abs(l.paragraphSpacingPx-v)<.01?ye(l.paragraphSpacing):null:null;if(I){d.isList=!0,d.listType=E;let j=8,R=e.listSpacing,se=null;typeof R=="number"&&R>0?j=R:v>0&&(j=v,se=C),d.listGap=se!=null?se:h(j,n.useRem,n.baseFontSize)}else s&&v>0&&(d.paragraphSpacing=C!=null?C:h(v,n.useRem,n.baseFontSize),d.whiteSpace="normal");try{let j=e.getStyledTextSegments(["fontSize","fontName","fontWeight","fills","fillStyleId","textStyleId","lineHeight","letterSpacing","textDecoration","textCase","hyperlink"]);j.length>1&&(d.segments=j.map(R=>{var On,vn,$n,kn,Ln;let se=typeof R.textStyleId=="string"&&R.textStyleId.length>0?R.textStyleId:null,re=r.textStyle(se),Le=R.fills.filter(ge=>ge.visible!==!1&&ge.type==="SOLID")[0],Tn=d.color||r.resolveColor({r:0,g:0,b:0},1);if(Le&&Le.type==="SOLID"){let ge=typeof R.fillStyleId=="string"&&R.fillStyleId.length>0?R.fillStyleId:null;Tn=r.resolveColor(Le.color,(On=Le.opacity)!=null?On:1,_.paintBoundId(Le),ge)}let Nn=typeof R.fontWeight=="number"?R.fontWeight:Kt(((vn=R.fontName)==null?void 0:vn.style)||"Regular"),kt;R.textDecoration==="UNDERLINE"?kt="underline":R.textDecoration==="STRIKETHROUGH"&&(kt="line-through");let qe;R.textCase==="UPPER"?qe="uppercase":R.textCase==="LOWER"?qe="lowercase":R.textCase==="TITLE"&&(qe="capitalize");let Qe=(($n=R.fontName)==null?void 0:$n.family)||"",Ri=re&&Qe&&Qe===re.fontFamily&&(kn=ye(re.family))!=null?kn:Yt(Qe,n),Cn=h(R.fontSize,n.useRem,n.baseFontSize),et=Cr(re,R.fontSize),wn=et!=null?et:q(n)&&typeof R.fontSize=="number"?Gt(R.fontSize,i!=null?i:e.width,n,28):Cn,In=!et&&wn!==Cn,tt=re!=null&&re.lineHeight&&Tr(R.lineHeight,re.lineHeightValue)?ye(re.lineHeight):null,En=tt!=null?tt:Rr(R.lineHeight,R.fontSize,n);if(!tt&&In&&R.lineHeight&&typeof R.lineHeight=="object"&&R.lineHeight.unit==="PIXELS"&&R.fontSize>0){let ge=Math.round(R.lineHeight.value/R.fontSize*1e3)/1e3;ge>0&&(En=String(ge))}let nt=re!=null&&re.letterSpacing&&Nr(R.letterSpacing,re.letterSpacingValue)?ye(re.letterSpacing):null,Mn=nt!=null?nt:Ar(R.letterSpacing,n);if(!nt&&In&&R.letterSpacing&&typeof R.letterSpacing=="object"&&R.letterSpacing.unit==="PIXELS"&&R.fontSize>0){let ge=Math.round(R.letterSpacing.value/R.fontSize*1e3)/1e3;ge!==0&&(Mn=`${ge}em`)}let Lt=re&&Nn===re.fontWeight?ye(re.weight):null;return{text:R.characters,fontSize:wn,fontWeight:Lt!=null?Lt:Nn,fontFamily:Ri,lineHeight:En,letterSpacing:Mn,color:Tn,textDecoration:kt,textTransform:qe,href:(Ln=lt(R.hyperlink))!=null?Ln:void 0}}))}catch(j){console.warn("[typography] getStyledTextSegments failed, falling back to uniform style:",j)}let B=typeof e.fontSize=="number"?e.fontSize:16,g=(W=(z=_.boundId(e,"fontSize"))!=null?z:(U=(G=l==null?void 0:l.boundVariables)==null?void 0:G.fontSize)==null?void 0:U.id)!=null?W:null,M=r.lengthFor(g,B),Q=typeof e.fontSize=="number"?Cr(l,e.fontSize):null;M?d.fontSize=M:Q?d.fontSize=Q:typeof e.fontSize=="number"&&(d.fontSize=h(e.fontSize,n.useRem,n.baseFontSize));let X=typeof e.fontWeight=="number"?e.fontWeight:void 0,ae=e.fontName&&typeof e.fontName=="object"&&"family"in e.fontName?X||Kt(e.fontName.style):X!=null?X:400,Z=(P=(te=_.boundId(e,"fontWeight"))!=null?te:(J=(Y=l==null?void 0:l.boundVariables)==null?void 0:Y.fontWeight)==null?void 0:J.id)!=null?P:null,k=r.numberFor(Z,ae),ee=l&&ae===l.fontWeight?ye(l.weight):null;if(e.fontName&&typeof e.fontName=="object"&&"family"in e.fontName){let j=e.fontName.family,R=(K=(ne=_.boundId(e,"fontFamily"))!=null?ne:(F=($=l==null?void 0:l.boundVariables)==null?void 0:$.fontFamily)==null?void 0:F.id)!=null?K:null,se=r.stringFor(R,j),re=l&&j&&j===l.fontFamily?ye(l.family):null;d.fontFamily=se?`${se}, ${we}`:re!=null?re:Yt(j,n),d.fontWeight=(oe=k!=null?k:ee)!=null?oe:ae}else d.fontFamily=we,((fe=k!=null?k:ee)!=null?fe:X)&&(d.fontWeight=(ce=k!=null?k:ee)!=null?ce:X);if(e.lineHeight&&typeof e.lineHeight=="object"){let j=(de=(ve=_.boundId(e,"lineHeight"))!=null?ve:(pe=(Se=l==null?void 0:l.boundVariables)==null?void 0:Se.lineHeight)==null?void 0:pe.id)!=null?de:null,R=e.lineHeight.unit==="PIXELS"?r.lengthFor(j,e.lineHeight.value):null,se=l!=null&&l.lineHeight&&Tr(e.lineHeight,l.lineHeightValue)?ye(l.lineHeight):null;d.lineHeight=($e=R!=null?R:se)!=null?$e:Rr(e.lineHeight,B,n)}if(e.letterSpacing&&typeof e.letterSpacing=="object"){let j=(Ke=(ue=_.boundId(e,"letterSpacing"))!=null?ue:(H=($t=l==null?void 0:l.boundVariables)==null?void 0:$t.letterSpacing)==null?void 0:H.id)!=null?Ke:null,R=e.letterSpacing.unit==="PIXELS"?r.lengthFor(j,e.letterSpacing.value):null,se=l!=null&&l.letterSpacing&&Nr(e.letterSpacing,l.letterSpacingValue)?ye(l.letterSpacing):null;d.letterSpacing=(Je=R!=null?R:se)!=null?Je:Ar(e.letterSpacing,n)}let A=_.styleId(e,"fillStyleId");if(Array.isArray(e.fills)){let j=e.fills.findIndex(se=>se.visible!==!1&&se.type==="SOLID"),R=j>=0?e.fills[j]:void 0;if(R&&R.type==="SOLID"){let se=(Ae=_.paintBoundId(R))!=null?Ae:_.boundArrayId(e,"fills",j);d.color=r.resolveColor(R.color,(ke=R.opacity)!=null?ke:1,se,A)}}e.textDecoration==="UNDERLINE"?d.textDecoration="underline":e.textDecoration==="STRIKETHROUGH"&&(d.textDecoration="line-through"),e.textCase==="UPPER"?d.textTransform="uppercase":e.textCase==="LOWER"&&(d.textTransform="lowercase"),d.isList&&(d.listBulletColor=d.color||(a?r.resolveColor({r:30/255,g:41/255,b:59/255},1):"inherit"));let O=e.fontName&&typeof e.fontName=="object"&&"style"in e.fontName?String(e.fontName.style).toLowerCase():"";(O.includes("italic")||O.includes("oblique"))&&(d.fontStyle="italic");let y=e;if(y.textTruncation==="ENDING"||e.textAutoResize==="TRUNCATE"){let j=typeof y.maxLines=="number"?y.maxLines:1;j<=1?(d.whiteSpace="nowrap",d.textOverflow="ellipsis",d.overflow="hidden"):(d.display="-webkit-box",d.webkitLineClamp=j,d.webkitBoxOrient="vertical",d.overflow="hidden")}else!s&&!m&&e.textAutoResize==="NONE"&&(d.whiteSpace="nowrap",d.textOverflow="ellipsis",d.overflow="hidden");if(q(n)&&(!d.overflowWrap&&d.whiteSpace!=="nowrap"&&(d.overflowWrap="break-word"),typeof e.fontSize=="number"&&!M)){let j=Gt(e.fontSize,i!=null?i:e.width,n,28);if(j!==d.fontSize){if(d.fontSize=j,e.lineHeight&&typeof e.lineHeight=="object"&&e.lineHeight.unit==="PIXELS"&&e.fontSize>0){let R=Math.round(e.lineHeight.value/e.fontSize*1e3)/1e3;R>0&&(d.lineHeight=String(R))}if(e.letterSpacing&&typeof e.letterSpacing=="object"&&e.letterSpacing.unit==="PIXELS"&&e.fontSize>0){let R=Math.round(e.letterSpacing.value/e.fontSize*1e3)/1e3;R!==0&&(d.letterSpacing=`${R}em`)}}}return d}function De(e,n=1){let t=Math.round(e.r*255),i=Math.round(e.g*255),a=Math.round(e.b*255),r=Math.round(n*1e3)/1e3;return`${t},${i},${a},${r}`}var _=class e{constructor(n,t={}){he(this,"tokensMap");he(this,"tokensByCssVar");he(this,"textStyleTokens");he(this,"effectStyleTokens");he(this,"modeClasses");he(this,"baseFontSize");he(this,"node");he(this,"parent");he(this,"resolveColorFn");var i,a,r,l,s;n instanceof Map?(this.tokensMap=n,this.textStyleTokens=new Map,this.effectStyleTokens=new Map,this.modeClasses=new Map):(this.tokensMap=(i=n==null?void 0:n.tokensMap)!=null?i:new Map,this.textStyleTokens=(a=n==null?void 0:n.textStyles)!=null?a:new Map,this.effectStyleTokens=(r=n==null?void 0:n.effectStyles)!=null?r:new Map,this.modeClasses=(l=n==null?void 0:n.modeClasses)!=null?l:new Map,n&&"resolveColor"in n&&typeof n.resolveColor=="function"&&(this.resolveColorFn=n.resolveColor)),this.tokensByCssVar=new Map;for(let o of this.tokensMap.values())this.tokensByCssVar.has(o.cssVarName)||this.tokensByCssVar.set(o.cssVarName,o);this.baseFontSize=(s=t.baseFontSize)!=null?s:16,this.node=t.node,this.parent=t.parent}textStyle(n){var t;return n&&(t=this.textStyleTokens.get(n))!=null?t:null}effectStyle(n){var t;return n&&(t=this.effectStyleTokens.get(n))!=null?t:null}varFor(n){if(!n)return null;let t=this.tokensMap.get(n);return t?this.rawValueFor(t)===null?null:`var(${t.cssVarName})`:null}lengthFor(n,t){var o;if(!n)return null;let i=this.tokensMap.get(n);if(!i)return null;let a=this.rawValueFor(i);if(a===null)return null;let r=/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))(px|rem|em|%|pt|cm|mm|in|pc|ex|ch|vh|vw|vmin|vmax)?$/i.exec(a.trim());if(!r||!r[1])return null;let l=parseFloat(r[1]);if(!Number.isFinite(l))return null;let s=(o=r[2])==null?void 0:o.toLowerCase();if(t!==void 0){let c;if(!s||s==="px")c=l;else if(s==="rem"||s==="em")c=l*this.baseFontSize;else if(s==="pt")c=l*96/72;else if(s==="pc")c=l*16;else if(s==="in")c=l*96;else if(s==="cm")c=l*96/2.54;else if(s==="mm")c=l*96/25.4;else return null;if(Math.abs(c-t)>.01)return null}return s?`var(${i.cssVarName})`:`calc(var(${i.cssVarName}) * 1px)`}numberFor(n,t){if(!n)return null;let i=this.tokensMap.get(n);if(!i)return null;let a=this.rawValueFor(i);if(a===null)return null;let r=Number(a.trim());return!Number.isFinite(r)||t!==void 0&&Math.abs(r-t)>1e-4?null:`var(${i.cssVarName})`}stringFor(n,t){if(!n)return null;let i=this.tokensMap.get(n);if(!i)return null;let a=this.rawValueFor(i);return a===null||t!==void 0&&a.trim().replace(/^(["'])([\s\S]*)\1$/,"$2")!==t?null:`var(${i.cssVarName})`}resolveColor(n,t=1,i,a){var c;let r=u=>{if(!u)return null;let f=this.tokensMap.get(u);if(!f)return null;let m=this.rawValueFor(f);return m===null||!_t(m,n,t)?null:`var(${f.cssVarName})`},l=(c=r(i))!=null?c:r(a);if(l)return l;if(this.resolveColorFn)return this.resolveColorFn(n,t,i,a);let s=De(n,t),o=this.tokensMap.get(s);return o?`var(${o.cssVarName})`:t>=1?_e(n):Fe(n,t)}themeClassesFor(n=this.node){if(!n)return[];let t=Jt(n);if(!t)return[];let i=this.parent?Jt(this.parent):null,a=[];for(let[r,l]of Object.entries(t)){if(i&&i[r]===l)continue;let s=this.modeClasses.get(`${r}:${l}`);s&&a.push(s)}return a}rawValueFor(n){var l,s,o,c,u,f;let t=n,i=this.modeIdFor(t),a=(s=i&&((l=t.modeValues)==null?void 0:l[i]))!=null?s:t.value,r=new Set;for(let m=0;m<16;m++){let p=/^var\(\s*(--[A-Za-z0-9_-]+)\s*(?:,[^)]*)?\)$/.exec(a.trim());if(!p||!p[1])return a.trim();let S=p[1];if(S==="--TRUE"||S==="--FALSE")return a.trim();if(r.has(S))return null;r.add(S);let d=this.tokensByCssVar.get(S);if(!d)return null;let I=(c=(o=this.modeIdFor(d))!=null?o:i)!=null?c:d.defaultModeId;a=(f=I&&((u=d.modeValues)==null?void 0:u[I]))!=null?f:d.value,t=d}return null}modeIdFor(n){if(!this.node||!n.collectionId)return;let t=Jt(this.node);return t==null?void 0:t[n.collectionId]}static boundId(n,t){var r;if(!("boundVariables"in n))return null;let i=n.boundVariables;if(!i)return null;if(t==="fills0")return e.boundArrayId(n,"fills",0);let a=i[t];return(r=a==null?void 0:a.id)!=null?r:null}static boundArrayId(n,t,i){var l,s;if(!("boundVariables"in n))return null;let a=n.boundVariables;if(!a)return null;let r=a[t];return(s=(l=r==null?void 0:r[i])==null?void 0:l.id)!=null?s:null}static paintBoundId(n){var i,a;let t=n.boundVariables;return(a=(i=t==null?void 0:t.color)==null?void 0:i.id)!=null?a:null}static effectBoundId(n,t){var a,r;let i=n.boundVariables;return(r=(a=i==null?void 0:i[t])==null?void 0:a.id)!=null?r:null}static styleId(n,t){if(!(t in n))return null;let i=n[t];return typeof i=="string"&&i.length>0?i:null}};function Jt(e){let n=e.resolvedVariableModes;return!n||typeof n!="object"?null:n}function We(e,n){var o;let{role:t,drawnPx:i,grow:a}=e,r=h(i,n.useRem,n.baseFontSize);if(t==="fixed"){let c={width:r,flexGrow:0,flexShrink:0};return q(n)&&(c.maxWidth="100%"),c}let l=Math.min((o=e.floorPx)!=null?o:0,i>0?i:0),s=e.floorToContent?"min-content":l>0?mr(l,n):"0";return t==="fill"?{flexGrow:1,flexShrink:1,flexBasis:"0%",minWidth:s,maxWidth:e.cap==="drawn"?r:"100%"}:{flexGrow:a?1:0,flexShrink:1,flexBasis:r,minWidth:s,maxWidth:e.cap==="full"?"100%":r}}function Ge(e,n){return delete e.width,delete e.minWidth,delete e.maxWidth,delete e.flexGrow,delete e.flexShrink,delete e.flexBasis,Object.assign(e,n)}function Rt(e,n,t){return n>0&&t>0&&n<=64&&t<=64?!0:/(^|[-_\s])(icon|ic|avatar|آواتار|logo|لوگو|dot|badge|chip|tag|pill|btn|button|دکمه|checkbox|radio|switch|toggle|arrow|chevron)([-_\s]|$)/i.test((e.name||"").trim())}function ln(e,n,t){return e.type==="TEXT"?!1:!Rt(e,n,t)}function Qt(e,n,t,i){if(!n||i<=0)return!1;let a="width"in e&&typeof e.width=="number"?e.width:0;if(a<=0)return!1;if(e.type==="TEXT"){let o=e;if(o.textAlignHorizontal==="RIGHT"||me(o.characters)&&o.textAlignHorizontal!=="CENTER")return!1}if(Math.abs(t+a/2-i/2)>1.5)return!1;if("children"in n&&Array.isArray(n.children)&&n.children.length>1){let o=typeof e.y=="number"?e.y:0,c=typeof e.height=="number"?e.height:0;if(n.children.some(f=>{if(f===e||!f.visible)return!1;let m=typeof f.y=="number"?f.y:0,p=typeof f.height=="number"?f.height:0;if(Math.max(0,Math.min(o+c,m+p)-Math.max(o,m))>Math.min(c,p)*.4){let d=typeof f.x=="number"?f.x:0,I=typeof f.width=="number"?f.width:0;if(d+I<=t+2||d>=t+a-2)return!0}return!1}))return!1}let l=t,s=i-(t+a);return Math.abs(l-s)<=3}function wo(e,n,t,i){if(!n||i<=0)return!1;let a="height"in e&&typeof e.height=="number"?e.height:0;if(a<=0||Math.abs(t+a/2-i/2)>1.5)return!1;if(e.type==="TEXT")return e.textAlignVertical==="CENTER";if("children"in n&&Array.isArray(n.children)&&n.children.filter(o=>o.visible!==!1).length>1)return!1;let l=t,s=i-(t+a);return Math.abs(l-s)<=3}function _r(e){return Math.max(2,e*.015)}function dt(e,n,t){return t<=0||n<=0||n<t*.8?!1:Math.abs(e-(t-e-n))<=2}function Ir(e,n,t,i){if(!n||i<=0)return!1;let a="height"in e&&typeof e.height=="number"?e.height:0;if(a<=0||Math.abs(t+a/2-i/2)>1.5)return!1;let r="width"in n&&typeof n.width=="number"?n.width:0;if("children"in n&&Array.isArray(n.children)&&n.children.length>1){let o=typeof e.x=="number"?e.x:0,c="width"in e&&typeof e.width=="number"?e.width:0;if(n.children.some(f=>{if(f===e||!f.visible)return!1;let m=typeof f.x=="number"?f.x:0,p="width"in f&&typeof f.width=="number"?f.width:0,S=typeof f.y=="number"?f.y:0,d="height"in f&&typeof f.height=="number"?f.height:0;if(r>0&&p>=r*.8){let E=_r(i);if(S<=E||Math.abs(i-(S+d))<=E)return!1}return Math.max(0,Math.min(o+c,m+p)-Math.max(o,m))<=Math.min(c,p)*.4?!1:S+d<=t+2||S>=t+a-2}))return!1}let l=t,s=i-(t+a);return Math.abs(l-s)<=3}function mt(e,n,t,i,a){if(e==="STRETCH")return"stretch";if(e==="MAX")return"end";if(e==="CENTER")return a?"center":"start";if(e==="SCALE"||i<=0||t<=0)return"start";let r=i-n-t,l=_r(i);if(Math.abs(n)<=l&&Math.abs(r)<=l)return"stretch";if(a)return"center";if(Math.abs(r)<=l)return"end";let s=Math.min(64,i*.12);return r>=-l&&r<=s&&n>r*2&&n+t/2>i*.65?"end":"start"}function ht(e,n){return e?e.includes("translate(-50%")||e.includes(n)?e:e===(n==="translateX(-50%)"?"translateY(-50%)":"translateX(-50%)")?"translate(-50%, -50%)":`${e} ${n}`:n}function Io(e){if(!e.width)return null;let n=a=>{if(!a)return null;let r=a.trim();return/^-?\d+(?:\.\d+)?(?:px|rem)$/.test(r)?r:null},t=n(e.left),i=n(e.right);return!t&&!i?e.left!==void 0||e.right!==void 0?"100%":null:t&&i?`calc(100% - ${t} - ${i})`:`calc(100% - ${t!=null?t:i})`}function pt(e,n,t,i,a,r,l){let s=c=>h(c,l.useRem,l.baseFontSize),o=r-i-a;if(n==="horizontal"){switch(t){case"stretch":e.left=s(i),e.right=s(o),delete e.width;break;case"center":e.left="50%",e.transform=ht(e.transform,"translateX(-50%)");break;case"end":e.right=s(o),delete e.left;break;case"start":e.left=s(i);break}return}switch(t){case"stretch":e.top=s(i),e.bottom=s(o),delete e.height;break;case"center":e.top="50%",e.transform=ht(e.transform,"translateY(-50%)");break;case"end":e.bottom=s(o),delete e.top;break;case"start":e.top=s(i);break}}var en=new WeakMap;function Er(e,n){var a;if(!q(n)||!Te(n)||!e||typeof e!="object"||"layoutMode"in e&&e.layoutMode&&e.layoutMode!=="NONE"||e.type!=="FRAME"&&e.type!=="COMPONENT"&&e.type!=="INSTANCE"&&e.type!=="SECTION")return null;if(en.has(e))return(a=en.get(e))!=null?a:null;let i=(()=>{if(!("children"in e)||!Array.isArray(e.children))return null;let r=e.children.filter(u=>u.visible!==!1);if(r.length<2)return null;let l=ie(e),s="height"in e&&typeof e.height=="number"?e.height:0;if(l<=0||s<=0)return null;for(let u of r){if("rotation"in u&&typeof u.rotation=="number"&&Math.abs(u.rotation)>.1)return null;if("constraints"in u&&u.constraints){let f=u.constraints;if(f.horizontal&&f.horizontal!=="MIN"||f.vertical&&f.vertical!=="MIN")return null}}let o=r.map(u=>{let f="x"in u&&typeof u.x=="number"?u.x:0,m="y"in u&&typeof u.y=="number"?u.y:0,p=ie(u),S="height"in u&&typeof u.height=="number"?u.height:0;return{node:u,x:f,y:m,w:p,h:S}});if(o.some(u=>u.w<=0||u.h<=0)||o.some(u=>u.x<-2||u.y<-2||u.x+u.w>l+2||u.y+u.h>s+2))return null;for(let u=0;u<o.length;u++)for(let f=u+1;f<o.length;f++){let m=o[u],p=o[f],S=Math.min(m.x+m.w,p.x+p.w)-Math.max(m.x,p.x),d=Math.min(m.y+m.h,p.y+p.h)-Math.max(m.y,p.y);if(S>2&&d>2)return null}if(o.every((u,f)=>f===0||u.x>=o[f-1].x+o[f-1].w-2)&&l>=460){let u=o[0],f=o[o.length-1],m=[];for(let Z=1;Z<o.length;Z++)m.push(Math.max(0,o[Z].x-(o[Z-1].x+o[Z-1].w)));let p=Math.min(...m),d=Math.max(...m)-p<=6,I=Math.min(...o.map(Z=>Z.y)),E=Math.max(...o.map(Z=>Z.y)),v=Math.min(...o.map(Z=>s-(Z.y+Z.h))),b=E-I<=6,C=Math.max(...o.map(Z=>Z.y+Z.h/2))-Math.min(...o.map(Z=>Z.y+Z.h/2))<=6,B=Math.max(0,Math.round(u.x)),g=Math.max(0,Math.round(l-(f.x+f.w))),M=Math.abs(B-g)<=Math.max(8,l*.02),Q=f.x+f.w-u.x,X=Q>=(l-B-g)*.95-4,ae=o.filter(Z=>Z.w>=120).length;if(d&&(b||C)&&M&&X&&ae>=2&&Q>340){let Z=Math.round(m.reduce((k,ee)=>k+ee,0)/m.length);return{direction:"HORIZONTAL",paddingTop:Math.max(0,Math.round(I)),paddingRight:g,paddingBottom:Math.max(0,Math.round(v)),paddingLeft:B,itemSpacing:Z,counterAxisAlignItems:b?"MIN":"CENTER"}}}return null})();return en.set(e,i),i}function Mr(e,n){return new Proxy(e,{get(t,i,a){return i==="layoutMode"?n.direction:i==="paddingTop"?n.paddingTop:i==="paddingRight"?n.paddingRight:i==="paddingBottom"?n.paddingBottom:i==="paddingLeft"?n.paddingLeft:i==="itemSpacing"?n.itemSpacing:i==="primaryAxisAlignItems"?"MIN":i==="counterAxisAlignItems"?n.counterAxisAlignItems:Reflect.get(t,i,a)},has(t,i){return i==="layoutMode"||i==="paddingTop"||i==="paddingRight"||i==="paddingBottom"||i==="paddingLeft"||i==="itemSpacing"||i==="primaryAxisAlignItems"||i==="counterAxisAlignItems"?!0:Reflect.has(t,i)}})}function Ne(e){return!("children"in e)||!Array.isArray(e.children)?[]:e.children.filter(n=>{if(n.visible===!1||"layoutPositioning"in n&&n.layoutPositioning==="ABSOLUTE")return!1;let t=xe(n);return!(t&&"layoutPositioning"in t&&t.layoutPositioning==="ABSOLUTE")})}function ie(e){let n=Me(e);return n?n.width:"width"in e&&typeof e.width=="number"?e.width:0}function Eo(e){let n=Me(e);return n?n.height:"height"in e&&typeof e.height=="number"?e.height:0}function cn(e){return ie(e)>=120}function Mo(e,n,t){let i=ie(e);return vo(e,n,t)?He(i):i}function Oo(e){return"layoutGrow"in e&&e.layoutGrow===1||"layoutSizingHorizontal"in e&&e.layoutSizingHorizontal==="FILL"}function vo(e,n,t){if(Oo(e))return!0;let i="height"in e&&typeof e.height=="number"?e.height:0;return Vr(e,ie(e),i,n,t)}function $o(e,n){return e===n?!0:!!e.id&&e.id===n.id}function ko(e){let n=Ne(e).filter(cn),t=n[0];if(n.length<2||!t)return null;let i=t;for(let a of n)ie(a)>ie(i)&&(i=a);return i}function Vr(e,n,t,i,a){if(!q(a))return!1;if(St(i)){if(!un(i)||!Te(a)||!tn(i))return!1;let r=ko(i);return!r||!$o(r,e)?!1:ln(e,n,t)}return tn(i)?Lo(e,n,t,i):!1}function zr(e){let n="itemSpacing"in e&&typeof e.itemSpacing=="number"?e.itemSpacing:0;return Math.max(0,n)}function je(e,n){if(!(e>0)||!(n>0))return!1;let t=Math.max(4,n*(1-.96));return n-e<=t}function At(e){return bt(e)}function bt(e){let n=ie(e),t="paddingLeft"in e&&typeof e.paddingLeft=="number"?e.paddingLeft:0,i="paddingRight"in e&&typeof e.paddingRight=="number"?e.paddingRight:0;return Math.max(0,n-t-i)}function tn(e){let n=At(e);if(n<=0)return!1;let t=Ne(e);if(t.length===0)return!1;if(e.primaryAxisAlignItems==="SPACE_BETWEEN"&&t.length>1)return!0;let i=t.reduce((l,s)=>l+ie(s),0);if(t.length===1)return je(i,n);let a=zr(e)*(t.length-1),r=Math.max(4,n*(1-.95));return n-(i+a)<=r}function Lo(e,n,t,i){let a=At(i);return a<=0||n<a*.5||Rt(e,n,t)?!1:e.type==="TEXT"?e.textAutoResize!=="WIDTH_AND_HEIGHT":ln(e,n,t)}function Fo(e,n,t){return q(t)&&e>=24&&Wt(e,n,t,.65)!==null}function _o(e,n){let t=Ne(e);if(t.length===0)return 0;let i=t.reduce((m,p)=>m+Mo(p,e,n),0),a=t.length-1,r=zr(e),l=At(e),s=Math.max(0,ie(e)-l);if(a===0||r<=0)return Math.round(i+s);let o=i+a*r;if(!Fo(r,l,n)||l<=0||o>=l)return Math.round(o+s);let c=a*r/l,u=i/(1-c),f=Be(r,.65)*l/r;return u>=f&&u<=l?Math.round(u+s):Math.round(i+a*Be(r,.65)+s)}function un(e){let n=Ne(e).filter(cn);if(n.length<2)return!1;let t=n.map(ie),i=Math.max(...t),a=Math.min(...t);return i<=0?!1:a/i<.7}function yt(e,n){return!Te(n)||!("layoutMode"in e)||e.layoutMode!=="HORIZONTAL"||"layoutWrap"in e&&e.layoutWrap==="WRAP"||!St(e)||!un(e)?!1:!nn(e)}function nn(e){return"layoutSizingHorizontal"in e&&e.layoutSizingHorizontal==="HUG"?!0:"layoutMode"in e?e.layoutMode==="HORIZONTAL"?"primaryAxisSizingMode"in e&&e.primaryAxisSizingMode==="AUTO":e.layoutMode==="VERTICAL"?"counterAxisSizingMode"in e&&e.counterAxisSizingMode==="AUTO":!1:!1}function Vo(e){if(!("layoutMode"in e)||e.layoutMode!=="HORIZONTAL")return!1;let n=Ne(e);return n.length===0?!1:n.every(t=>{let i="height"in t&&typeof t.height=="number"?t.height:0;return Rt(t,ie(t),i)})}function rn(e){if(!("layoutMode"in e)||e.layoutMode!=="HORIZONTAL"||"layoutWrap"in e&&e.layoutWrap==="WRAP")return!1;let n="height"in e&&typeof e.height=="number"?e.height:0;if(n<=0||n>96)return!1;let t=Ne(e);if(t.length<2||t.length>6)return!1;let i=t.some(r=>{let l="height"in r&&typeof r.height=="number"?r.height:0;return Rt(r,ie(r),l)}),a=t.some(r=>ie(r)>=200);return i&&a}function St(e){if(!("layoutMode"in e)||e.layoutMode!=="HORIZONTAL"||"layoutWrap"in e&&e.layoutWrap==="WRAP"||!("children"in e)||!Array.isArray(e.children))return!1;let n=Ne(e);if(n.length<2)return!1;let t="width"in e&&typeof e.width=="number"?e.width:0;if(/(button|btn|tag|badge|chip|pill|دکمه|تگ|بج)/i.test((e.name||"").trim())||rn(e)||n.every(c=>ie(c)<=64))return!1;if(n.length===2){let c=n[0],u=n[1];if(c&&u){let f=ie(c),m=ie(u);if(f<=64&&m<280||m<=64&&f<280)return!1}}let l=(typeof e.itemSpacing=="number"?Math.max(0,e.itemSpacing):0)*(n.length-1),s=n.reduce((c,u)=>c+ie(u),0);if(s+l<=340)return!1;let o=n.filter(c=>{let u=ie(c),f="layoutGrow"in c&&c.layoutGrow===1||"layoutSizingHorizontal"in c&&c.layoutSizingHorizontal==="FILL";return u>=120||f});return(t>=460||s>=400)&&o.length>=2}function zo(e,n){let i=e[n==="column"?"gridColumnSizes":"gridRowSizes"];return Array.isArray(i)?i:null}function Po(e,n){let i=e[n==="column"?"gridColumnCount":"gridRowCount"];return typeof i=="number"&&i>0?Math.round(i):0}function xt(e,n){let i=e[n==="column"?"gridColumnGap":"gridRowGap"];return typeof i=="number"&&i>0?i:0}function Bo(e){let n=e.gridItemsPositioning;return typeof n=="string"&&n!=="ROW_AUTO_FLOW"?!1:Ne(e).every(t=>{var a,r;let i=t;return((a=i.gridColumnSpan)!=null?a:1)<=1&&((r=i.gridRowSpan)!=null?r:1)<=1})}function Ho(e,n){var t;return((t=on(e,"column",n))!=null?t:"").includes("auto-fit")}function Or(e,n,t){let i=xt(e,n);return i<=0?null:n==="column"&&t.responsive?ut(i,bt(e),t,24):h(i,t.useRem,t.baseFontSize)}function on(e,n,t){let i=Po(e,n),a=zo(e,n);if(!a||a.length===0)return i>0?`repeat(${i}, minmax(0, 1fr))`:null;let r=a.every(l=>l.type!=="FIXED");if(n==="column"&&r&&i>=2&&Bo(e)&&q(t)&&Te(t)){let l=At(e),s=xt(e,"column"),o=(l-s*(i-1))/i;if(l>0&&o>=1)return`repeat(auto-fit, minmax(min(${h(Math.round(o*100)/100,t.useRem,t.baseFontSize)}, 100%), 1fr))`}return a.map(l=>{var s;return l.type==="FIXED"?h((s=l.value)!=null?s:0,t.useRem,t.baseFontSize):"minmax(0, 1fr)"}).join(" ")}function Xe(e,n,t,i){var ee;let a=Er(e,t),r=a?Mr(e,a):e,l=n?Er(n,t):null,s=n&&l?Mr(n,l):n,o={},c=new _(i,{baseFontSize:t.baseFontSize,node:r}),u=(A,O,y)=>{var x;return A?A!==h(y,t.useRem,t.baseFontSize)?A:(x=c.lengthFor(_.boundId(r,O),y))!=null?x:A:null},f=s&&"layoutMode"in s&&s.layoutMode!=="NONE",m="children"in r&&r.children.length>0,p=Jn(r),S=Me(r),d=S&&st(r,s)?S:null,I=d?d.width:p.width,E=d?d.height:p.height,v=Kn(r),b="layoutMode"in r&&r.layoutMode!=="NONE",C=!!("strokesIncludedInLayout"in r&&r.strokesIncludedInLayout),B=b&&!C?v:0,g=I+(p.outsideStrokeWeight===0?B*2:0),M=E+(p.outsideStrokeWeight===0?B*2:0),Q=s?f?bt(s):ie(s):g;if("layoutMode"in r&&r.layoutMode!=="NONE"){let A=r.layoutMode==="GRID";if(o.position="relative",A){o.display="grid",o.direction="ltr";let P=on(r,"column",t);if(P&&(o.gridTemplateColumns=P),!P||!P.includes("auto-fit")){let ne=on(r,"row",t);ne&&(o.gridTemplateRows=ne)}let $=u(Or(r,"column",t),"gridColumnGap",xt(r,"column")),F=u(Or(r,"row",t),"gridRowGap",xt(r,"row"));$&&(o.columnGap=$),F&&(o.rowGap=F)}else{o.display="flex",o.flexDirection=r.layoutMode==="HORIZONTAL"?"row":"column",o.direction="ltr";let P=Te(t)&&St(r);if(("layoutWrap"in r&&r.layoutWrap==="WRAP"||P||Te(t)&&rn(r))&&(o.flexWrap="wrap","counterAxisSpacing"in r&&typeof r.counterAxisSpacing=="number"&&r.counterAxisSpacing>0)){let K=(ee=c.lengthFor(_.boundId(r,"counterAxisSpacing"),r.counterAxisSpacing))!=null?ee:h(r.counterAxisSpacing,t.useRem,t.baseFontSize);r.layoutMode==="HORIZONTAL"?o.rowGap=K:o.columnGap=K}let $=typeof r.itemSpacing=="number"?r.itemSpacing:0,F=$>0&&B===0?c.lengthFor(_.boundId(r,"itemSpacing"),$):null;if(!(r.primaryAxisAlignItems==="SPACE_BETWEEN"&&o.flexWrap!=="wrap")){if(F)o.gap=F;else if(typeof r.itemSpacing=="number"||B>0){let K=$-2*B;if(K>0){let oe=q(t)?ut(K,bt(r),t,24):h(K,t.useRem,t.baseFontSize);o.flexWrap==="wrap"&&o.rowGap?o.columnGap=oe:o.gap=oe}else K<0&&(o.itemSpacing=K)}}switch("itemReverseZIndex"in r&&r.itemReverseZIndex&&(o.itemReverseZIndex=!0),r.primaryAxisAlignItems){case"MIN":o.justifyContent="flex-start";break;case"CENTER":o.justifyContent="center";break;case"MAX":o.justifyContent="flex-end";break;case"SPACE_BETWEEN":o.justifyContent="space-between";break}switch(r.counterAxisAlignItems){case"MIN":o.alignItems="flex-start";break;case"CENTER":o.alignItems="center";break;case"MAX":o.alignItems="flex-end";break;case"BASELINE":o.alignItems="baseline";break}}let O=r.paddingTop||0,y=r.paddingRight||0,x=r.paddingBottom||0,w=r.paddingLeft||0,V=nr(r);V&&(O=Math.max(0,O-V.top),y=Math.max(0,y-V.right),x=Math.max(0,x-V.bottom),w=Math.max(0,w-V.left));let T=r.layoutMode==="HORIZONTAL",N="layoutSizingHorizontal"in r&&r.layoutSizingHorizontal==="HUG"||"layoutMode"in r&&r.layoutMode==="HORIZONTAL"&&r.primaryAxisSizingMode==="AUTO"||"layoutMode"in r&&r.layoutMode==="VERTICAL"&&r.counterAxisSizingMode==="AUTO",L="layoutSizingVertical"in r&&r.layoutSizingVertical==="HUG"||"layoutMode"in r&&r.layoutMode==="VERTICAL"&&r.primaryAxisSizingMode==="AUTO"||"layoutMode"in r&&r.layoutMode==="HORIZONTAL"&&r.counterAxisSizingMode==="AUTO",D="layoutSizingHorizontal"in r&&r.layoutSizingHorizontal==="FILL",G="layoutSizingVertical"in r&&r.layoutSizingVertical==="FILL",U=!N&&!D,z=!L&&!G,W=T?r.primaryAxisAlignItems==="CENTER":r.counterAxisAlignItems==="CENTER",Y=T?r.counterAxisAlignItems==="CENTER":r.primaryAxisAlignItems==="CENTER",J=0,te=0;if(m&&"children"in r&&Array.isArray(r.children)){let P=0,$=0,F=0,ne=0,K=r.children.filter(ce=>ce.visible!==!1&&!("layoutPositioning"in ce&&ce.layoutPositioning==="ABSOLUTE")),oe=typeof r.itemSpacing=="number"&&r.itemSpacing>0&&r.primaryAxisAlignItems!=="SPACE_BETWEEN"?r.itemSpacing:0,fe=K.length>1?oe*(K.length-1):0;for(let ce of K){let Se=ie(ce),pe=Eo(ce);P+=Se,$=Math.max($,Se),F+=pe,ne=Math.max(ne,pe)}J=T?P+fe:$,te=T?ne:F+fe}if(U&&g>0&&J>0&&(w>0&&y===0&&Math.abs(w-(g-J))<=4&&(T?o.justifyContent="flex-end":o.alignItems="flex-end",w=0),y>0&&w===0&&Math.abs(y-(g-J))<=4&&(T?o.justifyContent="flex-start":o.alignItems="flex-start",y=0)),z&&M>0&&te>0&&O>0&&x===0&&Math.abs(O-(M-te))<=4&&(T?o.alignItems="flex-end":o.justifyContent="flex-end",O=0),U&&g>0&&(w+y>=g||J>0&&w+y+J>g))if(W)w=0,y=0;else{let P=Math.max(0,g-J);w=Math.min(w,P),y=Math.max(0,P-w)}if(z&&M>0&&(O+x>=M||te>0&&O+x+te>M))if(Y)O=0,x=0;else{let P=Math.max(0,M-te);O=Math.min(O,P),x=Math.max(0,P-O)}if(O>0||y>0||x>0||w>0){let P=($,F)=>{var oe,fe;let ne=_.boundId(r,$);if(!q(t))return(oe=c.lengthFor(ne,F))!=null?oe:F;let K=ut(F,Q,t,32);return K!==h(F,t.useRem,t.baseFontSize)?K:(fe=c.lengthFor(ne,F))!=null?fe:K};o.padding={top:P("paddingTop",O),right:P("paddingRight",y),bottom:P("paddingBottom",x),left:P("paddingLeft",w)}}yt(r,t)&&(o.containerType="inline-size")}let X=xe(r),ae="clipsContent"in r&&typeof r.clipsContent=="boolean"?!!r.clipsContent:X&&"clipsContent"in X&&typeof X.clipsContent=="boolean"?!!X.clipsContent:!1;if(!s)o.position="relative",o.boxSizing="border-box",q(t)?(o.width="100%",o.maxWidth=h(g,t.useRem,t.baseFontSize),o.marginInline="auto",o.minHeight=h(M,t.useRem,t.baseFontSize),o.containerType="inline-size"):(o.width=h(g,t.useRem,t.baseFontSize),o.height=h(M,t.useRem,t.baseFontSize)),ae&&(o.overflow="hidden");else if(f){let A=xe(r);if("layoutPositioning"in r&&r.layoutPositioning==="ABSOLUTE"||A&&"layoutPositioning"in A&&A.layoutPositioning==="ABSOLUTE"){o.position="absolute";let y=typeof r.x=="number"?r.x:0,x=typeof r.y=="number"?r.y:0,w=s&&"width"in s&&typeof s.width=="number"?s.width:0,V=s&&"height"in s&&typeof s.height=="number"?s.height:0;if(w>0&&V>0&&Math.abs(y)<=2&&Math.abs(x)<=2&&Math.abs(g-w)<=4&&Math.abs(M-V)<=4)o.left="0px",o.top="0px",o.width="100%",o.height="100%",o.objectFit="cover";else if(o.left=h(y,t.useRem,t.baseFontSize),o.top=h(x,t.useRem,t.baseFontSize),o.width=h(g,t.useRem,t.baseFontSize),o.height=h(M,t.useRem,t.baseFontSize),q(t)&&r.type!=="TEXT"){let z="constraints"in r&&r.constraints?r.constraints:{},W=!nn(r)&&dt(y,g,w),Y=dt(x,M,V);if(W)o.left=h(y,t.useRem,t.baseFontSize),o.right=h(w-y-g,t.useRem,t.baseFontSize),delete o.width;else{let J=mt(z.horizontal,y,g,w,Qt(r,s,y,w));pt(o,"horizontal",J,y,g,w,t)}if(Y)o.top=h(x,t.useRem,t.baseFontSize),o.bottom=h(V-x-M,t.useRem,t.baseFontSize),delete o.height;else{let J=mt(z.vertical,x,M,V,Ir(r,s,x,V));pt(o,"vertical",J,x,M,V,t)}}let N=s&&"children"in s&&Array.isArray(s.children)?s.children:[],L=N.findIndex(z=>z===r||z.id&&z.id===r.id),D=z=>z===r||z.id&&z.id===r.id?!0:z.layoutPositioning==="ABSOLUTE",G=N.findIndex(z=>z.visible!==!1&&!D(z)),U=L!==-1&&G!==-1&&L<G;o.zIndex||(o.zIndex=U?0:1)}else if(s&&"layoutMode"in s&&s.layoutMode==="GRID"){let y=r,x=(T,N)=>{if(typeof T!="number")return;let L=Math.max(1,N!=null?N:1);return L>1?`${T+1} / span ${L}`:`${T+1}`};if(!Ho(s,t)){let T=x(y.gridColumnAnchorIndex,y.gridColumnSpan),N=x(y.gridRowAnchorIndex,y.gridRowSpan);T&&(o.gridColumn=T),N&&(o.gridRow=N)}let w="layoutSizingHorizontal"in r&&r.layoutSizingHorizontal==="FILL"||"layoutGrow"in r&&r.layoutGrow===1,V="layoutSizingVertical"in r&&r.layoutSizingVertical==="FILL";r.type==="TEXT"?w||r.textAutoResize!=="WIDTH_AND_HEIGHT"?o.width="100%":(o.width=h(g,t.useRem,t.baseFontSize),o.maxWidth="100%"):(o.width=w?"100%":h(g,t.useRem,t.baseFontSize),o.minWidth="0",V?o.height="100%":t.responsive&&m&&M>96?o.minHeight=h(M,t.useRem,t.baseFontSize):o.height=h(M,t.useRem,t.baseFontSize))}else{let x=s.layoutMode==="VERTICAL";o.flexShrink=t.responsive?1:0;let w=!x&&s!==null&&St(s),V=Te(t)&&w,T=!x&&s!==null&&yt(s,t),N=V&&s!==null&&!un(s)&&tn(s),L=!x&&s!==null&&Vr(r,g,M,s,t),D="layoutSizingHorizontal"in r&&r.layoutSizingHorizontal==="HUG"||"layoutMode"in r&&r.layoutMode==="HORIZONTAL"&&r.primaryAxisSizingMode==="AUTO"||"layoutMode"in r&&r.layoutMode==="VERTICAL"&&r.counterAxisSizingMode==="AUTO",G="layoutSizingVertical"in r&&r.layoutSizingVertical==="HUG"||"layoutMode"in r&&r.layoutMode==="VERTICAL"&&r.primaryAxisSizingMode==="AUTO"||"layoutMode"in r&&r.layoutMode==="HORIZONTAL"&&r.counterAxisSizingMode==="AUTO",U=D?"HUG":"layoutSizingHorizontal"in r?r.layoutSizingHorizontal:void 0,z=G?"HUG":"layoutSizingVertical"in r?r.layoutSizingVertical:void 0,W="layoutAlign"in r?r.layoutAlign:void 0,Y="layoutGrow"in r?r.layoutGrow===1:!1,J=r.type==="TEXT"&&r.textAutoResize==="WIDTH_AND_HEIGHT",te=r.type==="TEXT"&&r.textAutoResize!=="NONE",P=x?z:U,$=x?U:z,F=!x&&s!==null&&rn(s),ne=s!==null&&"primaryAxisAlignItems"in s&&s.primaryAxisAlignItems==="SPACE_BETWEEN";if(x)if(Y||P==="FILL")o.flexGrow=1,o.flexShrink=1,o.flexBasis="0%",o.minHeight="0";else if(P==="HUG"||te)r.type!=="TEXT"&&(o.minHeight=h(M,t.useRem,t.baseFontSize),o.height=h(M,t.useRem,t.baseFontSize));else{let H="layoutMode"in r&&r.layoutMode!=="NONE"&&m;q(t)&&H&&M>96?o.minHeight=h(M,t.useRem,t.baseFontSize):o.height=h(M,t.useRem,t.baseFontSize)}else if(Y||P==="FILL")Ge(o,We({role:"fill",drawnPx:g,grow:!0,floorPx:V?He(g):0},t));else if(P==="HUG"||J)if(r.type!=="TEXT"){let H=h(g,t.useRem,t.baseFontSize);o.width=H,q(t)?(o.maxWidth=H,o.minWidth="0"):o.minWidth=H}else{let H=h(g,t.useRem,t.baseFontSize);o.width=H,q(t)?(o.maxWidth="100%",o.minWidth="0"):o.minWidth=H}else if(L){let H=F&&ne;Ge(o,We({role:"fill",drawnPx:g,grow:!0,floorPx:F?180:V?He(g):0,cap:H?"drawn":"full"},t))}else if(r.type==="TEXT"){let H=r,ue=H.characters||"",Ke=H.textAutoResize==="WIDTH_AND_HEIGHT",Je=H.textAutoResize==="HEIGHT"||H.textAutoResize==="NONE",Ae=0,ke=typeof H.fontSize=="number"?H.fontSize:16;H.lineHeight&&typeof H.lineHeight=="object"&&(H.lineHeight.unit==="PIXELS"?Ae=H.lineHeight.value:H.lineHeight.unit==="PERCENT"&&(Ae=ke*(H.lineHeight.value/100))),Ae<=0&&(Ae=ke*1.25);let j=typeof H.height=="number"&&H.height>Ae*1.35;if(Je||j||ue.includes(`
`))o.width=h(g,t.useRem,t.baseFontSize),o.maxWidth="100%";else if(Ke||ue.length<=40&&g<=240){let R=h(g,t.useRem,t.baseFontSize);q(t)?(o.width=R,o.maxWidth="100%",o.minWidth="0"):o.minWidth=R}else o.width=h(g,t.useRem,t.baseFontSize),q(t)&&!o.maxWidth&&(o.maxWidth="100%")}else q(t)&&ln(r,g,M)?Ge(o,We({role:"share",drawnPx:g,grow:V,floorPx:V?He(g):0,floorToContent:Vo(r),cap:N?"full":"drawn"},t)):Ge(o,We({role:"fixed",drawnPx:g,grow:!1},t));let K=x?s.paddingLeft||0:s.paddingTop||0,oe=x?s.paddingRight||0:s.paddingBottom||0,ce=(x?s.width:s.height)-K-oe,Se=x?g:M,pe=r.type==="ELLIPSE"||Math.abs(g-M)<=1&&(/(avatar|آواتار|circle|دایره|badge|icon|ic[-_]|point|dot)/i.test((r.name||"").trim())||"cornerRadius"in r&&typeof r.cornerRadius=="number"&&r.cornerRadius>=g/2-2||!!(s&&/(avatar|آواتار)/i.test((s.name||"").trim()))),ve=!pe&&x&&je(Se,ce);if(pe){let H=Math.min(g,M)||g,ue=h(H,t.useRem,t.baseFontSize);o.width=ue,o.height=ue,o.minWidth=ue,o.minHeight=ue,o.aspectRatio="1 / 1",o.flexShrink=0,delete o.alignSelf}else if(W==="STRETCH"||$==="FILL"||ve)o.alignSelf="stretch",x?o.width="100%":o.height="100%";else if($==="HUG"||(x?J:te)){if(r.type!=="TEXT")if(x){let H=h(g,t.useRem,t.baseFontSize);o.width=H,q(t)?(o.maxWidth="100%",o.minWidth="0"):o.minWidth=H}else o.minHeight=h(M,t.useRem,t.baseFontSize),o.height=h(M,t.useRem,t.baseFontSize)}else{let H=x?g:M;if(x)o.width=h(H,t.useRem,t.baseFontSize),t.responsive&&!o.maxWidth&&(o.maxWidth="100%"),r.type==="TEXT"&&(o.maxWidth="100%");else{let ue="layoutMode"in r&&r.layoutMode!=="NONE"&&m;t.responsive&&ue&&M>96?o.minHeight=h(H,t.useRem,t.baseFontSize):o.height=h(H,t.useRem,t.baseFontSize)}}r.type!=="TEXT"&&!o.height&&o.alignSelf!=="stretch"&&(o.minHeight=h(M,t.useRem,t.baseFontSize)),T&&s!==null&&cn(r)&&(o.stackFill={maxInlineSize:h(_o(s,t),t.useRem,t.baseFontSize)});let de=s&&"children"in s&&Array.isArray(s.children)?s.children:[],$e=de.findIndex(H=>H===r||H.id&&H.id===r.id);$e!==-1&&de.some((H,ue)=>ue<$e&&H.visible!==!1&&H.layoutPositioning==="ABSOLUTE")?(o.position="relative",o.zIndex||(o.zIndex=1)):m&&!o.position&&(o.position="relative")}}else{o.position="absolute";let A=typeof r.x=="number"?r.x:0,O=typeof r.y=="number"?r.y:0,y=s&&typeof s.x=="number"?s.x:0,x=s&&typeof s.y=="number"?s.y:0,w=s.type==="GROUP"?A-y:A,V=s.type==="GROUP"?O-x:O;if((!("rotation"in r)||r.rotation===0||!r.rotation)&&(!s||!("rotation"in s)||s.rotation===0||!s.rotation)&&"absoluteBoundingBox"in r&&r.absoluteBoundingBox&&s&&"absoluteBoundingBox"in s&&s.absoluteBoundingBox){let $=r.absoluteBoundingBox,F=s.absoluteBoundingBox;typeof $.x=="number"&&typeof F.x=="number"&&(w=$.x-F.x),typeof $.y=="number"&&typeof F.y=="number"&&(V=$.y-F.y)}let N="width"in s&&typeof s.width=="number"?s.width:0,L="height"in s&&typeof s.height=="number"?s.height:0,D="width"in r&&typeof r.width=="number"?r.width:0,G="height"in r&&typeof r.height=="number"?r.height:0,z=N>0&&L>0&&w<=2&&V<=2&&D>=N-4&&G>=L-4||Math.abs(w)<=2&&Math.abs(V)<=2&&N>0&&L>0&&Math.abs(D-N)<=4&&Math.abs(G-L)<=4,W=w,Y=V;if(z)o.left="0px",o.top="0px",o.width="100%",o.height="100%",o.objectFit="cover";else{let $=0,F=0,ne="INSIDE",K=xe(s);"strokeAlign"in s&&typeof s.strokeAlign=="string"?ne=s.strokeAlign:K&&"strokeAlign"in K&&typeof K.strokeAlign=="string"&&(ne=K.strokeAlign);let oe=!1;"strokesIncludedInLayout"in s&&typeof s.strokesIncludedInLayout=="boolean"?oe=s.strokesIncludedInLayout:K&&"strokesIncludedInLayout"in K&&typeof K.strokesIncludedInLayout=="boolean"&&(oe=K.strokesIncludedInLayout);let fe="layoutMode"in s&&s.layoutMode!=="NONE";ne!=="OUTSIDE"&&(!fe||oe)&&"strokes"in s&&Array.isArray(s.strokes)&&s.strokes.some(de=>de.visible!==!1)&&("strokeTopWeight"in s&&typeof s.strokeTopWeight=="number"?($=s.strokeTopWeight||0,F=s.strokeLeftWeight||0):"strokeWeight"in s&&typeof s.strokeWeight=="number"&&($=s.strokeWeight||0,F=s.strokeWeight||0)),W=F>0?w-F:w,Y=$>0?V-$:V;let Se="constraints"in r&&r.constraints?r.constraints:{},pe=!!(s&&"children"in s&&Array.isArray(s.children)&&s.children.some(de=>de.type==="TEXT"&&typeof de.characters=="string"&&me(de.characters)));if(Se.horizontal==="MAX"||pe&&N>0&&W+D/2>N/2){let de=N-W-D;o.right=h(de,t.useRem,t.baseFontSize),delete o.left}else o.left=h(W,t.useRem,t.baseFontSize);o.top=h(Y,t.useRem,t.baseFontSize)}let J=t.responsive===!0&&r.type!=="TEXT"&&!z&&s.type!=="GROUP",te=J&&!nn(r)&&dt(W,D,N),P=J&&dt(Y,G,L);if(te&&(o.left=h(W,t.useRem,t.baseFontSize),o.right=h(N-W-D,t.useRem,t.baseFontSize)),P&&(o.top=h(Y,t.useRem,t.baseFontSize),o.bottom=h(L-Y-G,t.useRem,t.baseFontSize)),J){let $="constraints"in r&&r.constraints?r.constraints:{};if(!te){let F=mt($.horizontal,W,D,N,Qt(r,s,w,N));pt(o,"horizontal",F,W,D,N,t),F==="stretch"&&(te=!0)}if(!P){let F=mt($.vertical,Y,G,L,Ir(r,s,V,L));pt(o,"vertical",F,Y,G,L,t),F==="stretch"&&(P=!0)}}if(r.type==="TEXT"){let $=r;$.textAlignVertical==="CENTER"&&(o.display="flex",o.alignItems="center",$.textAlignHorizontal==="CENTER"?o.justifyContent="center":$.textAlignHorizontal==="RIGHT"?o.justifyContent="flex-end":o.justifyContent="flex-start");let F=Qt(r,s,w,N),ne=wo(r,s,V,L);if(F&&ne)o.left="50%",o.top="50%",o.transform="translate(-50%, -50%)";else if(F)o.left="50%",o.top=h(Y,t.useRem,t.baseFontSize),o.transform="translateX(-50%)";else if(ne)o.left=h(W,t.useRem,t.baseFontSize),o.top="50%",o.transform="translateY(-50%)";else{let K=me($.characters),oe=$.textAlignHorizontal==="RIGHT"||K,fe=N>0&&W+r.width/2>N/2;if(oe&&fe){let ce=N-W-r.width;o.right=h(ce,t.useRem,t.baseFontSize),delete o.left}else o.left=h(W,t.useRem,t.baseFontSize);o.top=h(Y,t.useRem,t.baseFontSize)}$.textAutoResize==="WIDTH_AND_HEIGHT"?(o.width="fit-content",(q(t)||$.characters&&$.characters.includes(`
`))&&(o.maxWidth="100%")):(o.width=h(r.width,t.useRem,t.baseFontSize),o.maxWidth="100%"),$.textAutoResize!=="NONE"||(o.height=h(r.height,t.useRem,t.baseFontSize))}else if("layoutMode"in r&&r.layoutMode!=="NONE"){let $="layoutSizingHorizontal"in r&&r.layoutSizingHorizontal==="HUG"||r.layoutMode==="HORIZONTAL"&&"primaryAxisSizingMode"in r&&r.primaryAxisSizingMode==="AUTO"||r.layoutMode==="VERTICAL"&&"counterAxisSizingMode"in r&&r.counterAxisSizingMode==="AUTO",F="layoutSizingVertical"in r&&r.layoutSizingVertical==="HUG"||r.layoutMode==="VERTICAL"&&"primaryAxisSizingMode"in r&&r.primaryAxisSizingMode==="AUTO"||r.layoutMode==="HORIZONTAL"&&"counterAxisSizingMode"in r&&r.counterAxisSizingMode==="AUTO";$?(o.width="fit-content",q(t)?o.maxWidth="100%":o.minWidth=h(g,t.useRem,t.baseFontSize)):te||(o.width=h(g,t.useRem,t.baseFontSize),t.responsive&&!o.maxWidth&&(o.maxWidth="100%")),F?(o.height="fit-content",o.minHeight=h(M,t.useRem,t.baseFontSize)):P||(o.height=h(M,t.useRem,t.baseFontSize))}else!o.width&&!te&&(o.width=h(g,t.useRem,t.baseFontSize),t.responsive&&!o.maxWidth&&(o.maxWidth="100%")),!o.height&&!P&&(o.height=h(M,t.useRem,t.baseFontSize))}let Z=m&&"children"in r&&Array.isArray(r.children)&&r.children.some(A=>{if(A.visible===!1)return!1;if(A.layoutPositioning==="ABSOLUTE")return!0;let O=xe(A);return O&&O.layoutPositioning==="ABSOLUTE"});if(m&&!o.position&&(!("layoutMode"in r)||r.layoutMode==="NONE"||Z)&&(o.position="relative"),"minWidth"in r&&typeof r.minWidth=="number"&&r.minWidth>0&&(o.minWidth=h(r.minWidth,t.useRem,t.baseFontSize)),"maxWidth"in r&&typeof r.maxWidth=="number"&&r.maxWidth>0&&(o.maxWidth=h(r.maxWidth,t.useRem,t.baseFontSize)),"minHeight"in r&&typeof r.minHeight=="number"&&r.minHeight>0&&(o.minHeight=h(r.minHeight,t.useRem,t.baseFontSize)),"maxHeight"in r&&typeof r.maxHeight=="number"&&r.maxHeight>0&&(o.maxHeight=h(r.maxHeight,t.useRem,t.baseFontSize)),ae)s!==null&&"layoutMode"in r&&r.layoutMode!=="NONE"&&!("cornerRadius"in r&&typeof r.cornerRadius=="number"&&r.cornerRadius>0)&&!Z&&("layoutSizingHorizontal"in r&&r.layoutSizingHorizontal==="HUG"||r.layoutMode==="HORIZONTAL"&&r.primaryAxisSizingMode==="AUTO"||r.layoutMode==="VERTICAL"&&r.counterAxisSizingMode==="AUTO")||(o.overflow="hidden");else if("children"in r&&Array.isArray(r.children)&&r.children.length>0){let A="cornerRadius"in r&&typeof r.cornerRadius=="number"&&r.cornerRadius>0||r.type==="ELLIPSE"||X&&"cornerRadius"in X&&typeof X.cornerRadius=="number"&&X.cornerRadius>0,O=r.children.some(y=>y.type==="ELLIPSE"||"fills"in y&&Array.isArray(y.fills)&&y.fills.some(x=>x.type==="IMAGE"));A&&O&&(o.overflow="hidden")}if("strokeTopWeight"in r&&"strokeRightWeight"in r&&"strokeBottomWeight"in r&&"strokeLeftWeight"in r){let A=r.strokeTopWeight||0,O=r.strokeRightWeight||0,y=r.strokeBottomWeight||0,x=r.strokeLeftWeight||0;(A!==O||A!==y||A!==x)&&(o.boxSizing="border-box")}if("constraints"in r&&r.constraints&&typeof r.constraints=="object"){let A=r.constraints.horizontal,O=r.constraints.vertical;if(A&&A!=="MIN"&&O&&O!=="MIN"&&(o.constraints={horizontal:A,vertical:O}),A==="MAX"&&o.position==="absolute"&&s&&"width"in s&&o.right===void 0){let y=s.width,x=typeof o.left=="string"&&!o.left.endsWith("%")?parseFloat(o.left):typeof r.x=="number"?r.x:0,w=y-x-r.width;o.right=h(w,t.useRem,t.baseFontSize),delete o.left}if(O==="MAX"&&o.position==="absolute"&&s&&"height"in s){let y=s.height,x=typeof o.top=="string"&&!o.top.endsWith("%")?parseFloat(o.top):typeof r.y=="number"?r.y:0,w=y-x-r.height;o.bottom=h(w,t.useRem,t.baseFontSize),delete o.top}if(A==="STRETCH"&&o.position==="absolute"&&s&&"width"in s){let y=s.width,x=typeof o.left=="string"&&!o.left.endsWith("%")?parseFloat(o.left):typeof r.x=="number"?r.x:0,w=y-x-r.width;o.left=h(x,t.useRem,t.baseFontSize),o.right=h(w,t.useRem,t.baseFontSize),delete o.width,o.transform&&(o.transform=o.transform.replace("translateX(-50%)","").trim(),o.transform||delete o.transform)}if(O==="STRETCH"&&o.position==="absolute"&&s&&"height"in s){let y=s.height,x=typeof o.top=="string"&&!o.top.endsWith("%")?parseFloat(o.top):typeof r.y=="number"?r.y:0,w=y-x-r.height;o.top=h(x,t.useRem,t.baseFontSize),o.bottom=h(w,t.useRem,t.baseFontSize),delete o.height,o.transform&&(o.transform=o.transform.replace("translateY(-50%)","").trim(),o.transform||delete o.transform)}if(o.position==="absolute"&&s&&"width"in s){let y=typeof s.width=="number"?s.width:0,x="height"in s&&typeof s.height=="number"?s.height:0,w=typeof r.width=="number"?r.width:0,V=typeof r.height=="number"?r.height:0,T=typeof r.x=="number"?r.x:0,N=typeof r.y=="number"?r.y:0;if("absoluteBoundingBox"in r&&r.absoluteBoundingBox&&"absoluteBoundingBox"in s&&s.absoluteBoundingBox){let $=r.absoluteBoundingBox,F=s.absoluteBoundingBox;typeof $.x=="number"&&typeof F.x=="number"&&(T=$.x-F.x),typeof $.y=="number"&&typeof F.y=="number"&&(N=$.y-F.y)}let L=r.type==="TEXT"&&r.textAutoResize==="WIDTH_AND_HEIGHT",D=r.type==="TEXT"&&(r.textAlignHorizontal==="RIGHT"||me(r.characters)&&r.textAlignHorizontal!=="CENTER"),G=T<-.5||y>0&&T+w>y+.5,U=N<-.5||x>0&&N+V>x+.5,z=A==="CENTER"&&!G&&y>0&&!D&&o.right===void 0,W=O==="CENTER"&&!U&&x>0&&o.bottom===void 0,Y=$=>h($,t.useRem,t.baseFontSize),J=$=>{let F=Math.round($);return F===0?"50%":F>0?`calc(50% + ${Y(F)})`:`calc(50% - ${Y(-F)})`},te=y>0?T+w/2-y/2:0,P=x>0?N+V/2-x/2:0;z&&W?(o.left=J(te),o.top=J(P),o.transform="translate(-50%, -50%)",L||(o.width=h(r.width,t.useRem,t.baseFontSize))):z?(o.left=J(te),o.transform=ht(o.transform,"translateX(-50%)"),L||(o.width=h(r.width,t.useRem,t.baseFontSize))):W&&(o.top=J(P),o.transform=ht(o.transform,"translateY(-50%)"))}if((A==="SCALE"||O==="SCALE")&&s&&"width"in s&&"height"in s){if(A==="SCALE"&&s.width>0){let y=Math.round(r.width/s.width*1e4)/100;o.width=`${y}%`}if(O==="SCALE"&&s.height>0){let y=Math.round(r.height/s.height*1e4)/100;o.height=`${y}%`}}}if(q(t)&&o.position==="absolute"){let A=Io(o);A&&(o.maxWidth=A)}let k=(A,O,y)=>{var x;return A===void 0||!(y>0)||A!==h(y,t.useRem,t.baseFontSize)?A:(x=c.lengthFor(_.boundId(r,O),y))!=null?x:A};return o.width=k(o.width,"width",g),o.height=k(o.height,"height",M),o.minWidth=k(o.minWidth,"minWidth",g),o.minHeight=k(o.minHeight,"minHeight",M),o.maxWidth=k(o.maxWidth,"maxWidth",g),o.maxHeight=k(o.maxHeight,"maxHeight",M),o}var Do={MULTIPLY:"multiply",SCREEN:"screen",OVERLAY:"overlay",DARKEN:"darken",LIGHTEN:"lighten",COLOR_DODGE:"color-dodge",COLOR_BURN:"color-burn",HARD_LIGHT:"hard-light",SOFT_LIGHT:"soft-light",DIFFERENCE:"difference",EXCLUSION:"exclusion",HUE:"hue",SATURATION:"saturation",COLOR:"color",LUMINOSITY:"luminosity"};function Pr(e){var n;return!e||e==="NORMAL"||e==="PASS_THROUGH"?null:(n=Do[e])!=null?n:null}function Br(e){return e.some(n=>n.visual.mixBlendMode!==void 0)}function Hr(e){if(e.type==="INSTANCE"){let n=e,t=n._resolvedMainComponent;if(t)return t;try{return n.mainComponent||null}catch{return null}}return null}function Wo(e,n,t){let i=[],a=e,r=Hr(e);if("fills"in e&&Array.isArray(e.fills)&&e.fills.length>0?i=e.fills:r&&Array.isArray(r.fills)&&r.fills.length>0&&(i=r.fills,a=r),i.length===0)return;let l=i.map((m,p)=>({fill:m,index:p})).filter(({fill:m})=>m.visible!==!1),s=_.styleId(e,"fillStyleId");!s&&(r!=null&&r.fillStyleId)&&typeof r.fillStyleId=="string"&&(s=r.fillStyleId);let o=(m,p)=>{var S,d;return(d=(S=_.paintBoundId(m))!=null?S:_.boundArrayId(a,"fills",p))!=null?d:a!==e?_.boundArrayId(e,"fills",p):null},c=l.length>1?[...l].reverse():l,u="width"in e&&typeof e.width=="number"?e.width:100,f="height"in e&&typeof e.height=="number"?e.height:100;for(let m=0;m<c.length;m++){let{fill:p,index:S}=c[m],d=m===c.length-1,I=typeof p.opacity=="number"?p.opacity:1;if(p.type==="SOLID"){let E=n.resolveColor(p.color,I,o(p,S),s);d?t.push(E):t.push(`linear-gradient(0deg, ${E}, ${E})`)}else if(p.type==="IMAGE"){let E="scaleMode"in p&&typeof p.scaleMode=="string"?p.scaleMode:"FILL",v=E==="FIT"?"contain":E==="TILE"?"auto":"cover";t.push(`__FIGMA_IMAGE_FILL__:${v}`)}else(p.type==="GRADIENT_LINEAR"||p.type==="GRADIENT_RADIAL"||p.type==="GRADIENT_ANGULAR"||p.type==="GRADIENT_DIAMOND")&&t.push(Vt(p,u,f,(E,v,b)=>n.resolveColor(E,v,_.paintBoundId(b)),I))}}function Go(e,n,t,i){if(t<=0||i<=0)return"";let a=s=>Math.round(s*10)/10,r=a(Math.max(0,e)/t*100),l=a(Math.max(0,n)/i*100);return` x='-${r}%' y='-${l}%' width='${a(100+r*2)}%' height='${a(100+l*2)}%'`}function Uo(e){if(e.type==="LAYER_BLUR"){let n=e.radius*3;return{x:n,y:n}}if(e.type==="DROP_SHADOW"){let n=e.radius*3+(e.spread||0);return{x:Math.abs(e.offset.x)+n,y:Math.abs(e.offset.y)+n}}return{x:0,y:0}}function jo(e,n){return Math.abs(e.r-n.r)<1e-4&&Math.abs(e.g-n.g)<1e-4&&Math.abs(e.b-n.b)<1e-4&&Math.abs(e.a-n.a)<1e-4}function Xo(e,n){let t=r=>r.filter(l=>l.visible!==!1),i=t(e),a=t(n);return i.length!==a.length?!1:i.every((r,l)=>{let s=a[l];if(!s||r.type!==s.type)return!1;let o="radius"in r?r.radius:0,c="radius"in s?s.radius:0;if(Math.abs(o-c)>.001)return!1;if(r.type==="DROP_SHADOW"||r.type==="INNER_SHADOW"){let u=s;if(Math.abs(r.offset.x-u.offset.x)>.001||Math.abs(r.offset.y-u.offset.y)>.001||Math.abs((r.spread||0)-(u.spread||0))>.001||!jo(r.color,u.color))return!1}return!0})}function Zo(e){return _.effectBoundId(e,"color")!==null||_.effectBoundId(e,"radius")!==null||_.effectBoundId(e,"spread")!==null||_.effectBoundId(e,"offsetX")!==null||_.effectBoundId(e,"offsetY")!==null}function Oe(e,n,t,i){var b,C,B,g,M,Q,X,ae,Z;let a={},r=new _(t,{baseFontSize:n.baseFontSize,node:e}),l=Hr(e),s=Me(e),o=s&&st(e,i!=null?i:null)?s:null,c=[];if(Wo(e,r,c),c.length>0&&(a.background=c.join(", ")),e.type==="ELLIPSE")a.borderRadius="50%";else{let k="cornerRadius"in e?e.cornerRadius:void 0,ee=e;(k===void 0||k===0)&&l&&"cornerRadius"in l&&(k=l.cornerRadius,ee=l);let A=O=>{var y;return(y=_.boundId(e,O))!=null?y:l?_.boundId(l,O):null};if(typeof k=="number"&&k>0){let O="width"in e&&typeof e.width=="number"?e.width:0,y="height"in e&&typeof e.height=="number"?e.height:0;O>0&&y>0&&Math.abs(O-y)<=1&&k>=O/2-2?a.borderRadius="50%":a.borderRadius=(b=r.lengthFor(A("cornerRadius"),k))!=null?b:h(k,n.useRem,n.baseFontSize)}else if(typeof figma!="undefined"&&k===figma.mixed||typeof k!="number"&&k!==void 0||"topLeftRadius"in ee){let y=["topLeftRadius","topRightRadius","bottomRightRadius","bottomLeftRadius"].map(x=>{var V;let w=typeof ee[x]=="number"?ee[x]:0;return w===0&&l&&typeof l[x]=="number"&&(w=l[x]),(V=r.lengthFor(A(x),w))!=null?V:h(w,n.useRem,n.baseFontSize)});y.some(x=>x!=="0px")&&(a.borderRadius=y.join(" "))}}let u=[],f=e;"strokes"in e&&Array.isArray(e.strokes)&&e.strokes.length>0?u=e.strokes:l&&Array.isArray(l.strokes)&&l.strokes.length>0&&(u=l.strokes,f=l);let m=rr(u,f,e.type==="LINE"||o!==null);if(m.kind!=="none"){let k=f,A="dashPattern"in k&&Array.isArray(k.dashPattern)&&k.dashPattern.length>0?"dashed":"solid",O=T=>h(T,n.useRem,n.baseFontSize),y=(B=(C=_.paintBoundId(m.paint))!=null?C:_.boundArrayId(f,"strokes",0))!=null?B:f!==e?_.boundArrayId(e,"strokes",0):null,x=(g=_.boundId(f,"strokeWeight"))!=null?g:f!==e?_.boundId(e,"strokeWeight"):null,w=T=>{var N;return(N=r.lengthFor(x,T))!=null?N:O(T)},V=_.styleId(e,"strokeStyleId");if(!V&&(l!=null&&l.strokeStyleId)&&(V=l.strokeStyleId),m.kind==="solid"){let T=r.resolveColor(m.paint.color,(M=m.paint.opacity)!=null?M:1,y,V),{weights:N,perSide:L}=m;if(o){let D=Math.max(N.top,N.right,N.bottom,N.left);if(D>0){let G=`${w(D)} ${A} ${T}`;o.axis==="vertical"?a.borderRight=G:a.borderTop=G}a.boxSizing="border-box"}else if(L)N.top>0&&(a.borderTop=`${w(N.top)} ${A} ${T}`),N.right>0&&(a.borderRight=`${w(N.right)} ${A} ${T}`),N.bottom>0&&(a.borderBottom=`${w(N.bottom)} ${A} ${T}`),N.left>0&&(a.borderLeft=`${w(N.left)} ${A} ${T}`),a.boxSizing="border-box";else{let D=N.top;if(D>0){let G=`${w(D)} ${A} ${T}`,U="width"in e&&typeof e.width=="number",z="height"in e&&typeof e.height=="number",W=U?e.width:void 0,Y=z?e.height:void 0,J=/^(line|divider|separator|rule|border|stroke|خط|جداکننده)/i.test((e.name||"").trim()),te=e.type==="VECTOR"||e.type==="RECTANGLE",P=e.type==="LINE",$=!1;if(e.type==="LINE")$=U&&W<1&&z&&Y>=1||z&&Y>1&&(!U||W<=1);else if(te&&U&&z){let F=Y<=1&&W>=10||J&&Y<=2&&W>=Y||Y===0&&W>0,ne=W<=1&&Y>=10||J&&W<=2&&Y>=W||W===0&&Y>0;F?(P=!0,$=!1):ne&&(P=!0,$=!0)}P?$?a.borderRight=G:a.borderTop=G:a.border=G,a.boxSizing="border-box"}}}else if(m.kind==="gradient"){let T="width"in e&&typeof e.width=="number"?e.width:100,N="height"in e&&typeof e.height=="number"?e.height:100,L=Vt(m.paint,T,N,(U,z,W)=>r.resolveColor(U,z,_.paintBoundId(W)),(Q=m.paint.opacity)!=null?Q:1),D=m.paint.gradientStops[0],G=D?r.resolveColor(D.color,((X=D.color.a)!=null?X:1)*((ae=m.paint.opacity)!=null?ae:1),_.paintBoundId(D)):r.resolveColor({r:0,g:0,b:0},1);if(m.ring)a.gradientBorder={image:L,width:w(m.weights.top)};else if(o){let U=Math.max(m.weights.top,m.weights.right,m.weights.bottom,m.weights.left);if(U>0){let z=`${w(U)} ${A} ${G}`;o.axis==="vertical"?a.borderRight=z:a.borderTop=z}a.boxSizing="border-box"}else{let{weights:U}=m;U.top>0&&(a.borderTop=`${w(U.top)} ${A} ${G}`),U.right>0&&(a.borderRight=`${w(U.right)} ${A} ${G}`),U.bottom>0&&(a.borderBottom=`${w(U.bottom)} ${A} ${G}`),U.left>0&&(a.borderLeft=`${w(U.left)} ${A} ${G}`),a.boxSizing="border-box"}}}let p=_.styleId(e,"effectStyleId");!p&&(l!=null&&l.effectStyleId)&&(p=l.effectStyleId);let S=[];"effects"in e&&Array.isArray(e.effects)&&e.effects.length>0?S=e.effects:l&&Array.isArray(l.effects)&&l.effects.length>0&&(S=l.effects);let d=r.effectStyle(p),I=d!==null&&S.length>0&&Xo(S,d.effects)&&!d.effects.some(Zo),E=!1;if(d&&I){let k=d.effects.filter(A=>A.visible!==!1);if(k.filter(A=>A.type==="DROP_SHADOW"||A.type==="INNER_SHADOW").length===k.length&&k.length>0&&d.shadow){let A=`var(${d.shadow.cssVarName})`;e.type!=="TEXT"?(a.boxShadow=A,E=!0):k.every(O=>O.type==="DROP_SHADOW"&&(O.spread||0)===0)&&(a.textShadow=A,E=!0)}else k.length>0&&k.every(A=>A.type==="LAYER_BLUR")&&d.filter?(a.filter=`var(${d.filter.cssVarName})`,E=!0):k.length>0&&k.every(A=>A.type==="BACKGROUND_BLUR")&&d.backdropFilter&&(a.backdropFilter=`var(${d.backdropFilter.cssVarName})`,E=!0)}if(!E&&S.length>0){let k=S.filter(T=>T.visible!==!1),ee=[],A=[],O=[],y=[],x=k.reduce((T,N)=>{let L=Uo(N);return{x:Math.max(T.x,L.x),y:Math.max(T.y,L.y)}},{x:0,y:0}),w="width"in e&&typeof e.width=="number"?e.width:0,V="height"in e&&typeof e.height=="number"?e.height:0;for(let T of k){let N=(L,D)=>{var G;return(G=r.lengthFor(_.effectBoundId(T,L),D))!=null?G:h(D,n.useRem,n.baseFontSize)};if(T.type==="DROP_SHADOW"||T.type==="INNER_SHADOW"){let L=T.type==="INNER_SHADOW"?"inset ":"",D=N("offsetX",T.offset.x),G=N("offsetY",T.offset.y),U=N("radius",T.radius),z=N("spread",T.spread||0),W=r.resolveColor(T.color,T.color.a,_.effectBoundId(T,"color"));if(e.type==="TEXT"){T.type==="DROP_SHADOW"&&A.push(`${D} ${G} ${U} ${W}`);continue}ee.push(`${L}${D} ${G} ${U} ${z} ${W}`)}else if(T.type==="LAYER_BLUR")O.push(`blur(${N("radius",T.radius)})`);else if(T.type==="BACKGROUND_BLUR")y.push(`blur(${N("radius",T.radius)})`);else if(T.type==="TEXTURE"||T.type==="NOISE"){let L=T,D=typeof L.radius=="number"?L.radius:3,G=L.noiseSizeVector&&typeof L.noiseSizeVector.x=="number"?L.noiseSizeVector.x:typeof L.noiseSize=="number"?L.noiseSize:.1,U=L.noiseSizeVector&&typeof L.noiseSizeVector.y=="number"?L.noiseSizeVector.y:typeof L.noiseSize=="number"?L.noiseSize:.1,z=Math.min(Math.max(Math.round(.08/Math.max(G,.01)*100)/100,.05),2),W=Math.min(Math.max(Math.round(.08/Math.max(U,.01)*100)/100,.05),2),Y=z===W?`${z}`:`${z} ${W}`,J=Go(x.x+D,x.y+D,w,V),te=L.clipToShape===!1?"":"<feComposite in='d' in2='SourceGraphic' operator='in'/>",P=`<svg xmlns='http://www.w3.org/2000/svg'><filter id='f'${J}><feTurbulence type='fractalNoise' baseFrequency='${Y}' numOctaves='3' result='n'/><feDisplacementMap in='SourceGraphic' in2='n' scale='${D}' xChannelSelector='R' yChannelSelector='G' result='d'/>${te}</filter></svg>`,$=encodeURIComponent(P).replace(/'/g,"%27");O.push(`url('data:image/svg+xml,${$}#f')`)}}ee.length>0&&(a.boxShadow=ee.join(", ")),A.length>0&&(a.textShadow=A.join(", ")),O.length>0&&(a.filter=O.join(" ")),y.length>0&&(a.backdropFilter=y.join(" "))}"opacity"in e&&typeof e.opacity=="number"&&e.opacity<1&&(a.opacity=(Z=r.numberFor(_.boundId(e,"opacity"),e.opacity))!=null?Z:Math.round(e.opacity*100)/100);let v=Pr("blendMode"in e&&typeof e.blendMode=="string"?e.blendMode:null);if(v&&(a.mixBlendMode=v),!o&&"rotation"in e&&typeof e.rotation=="number"&&Math.round(e.rotation)!==0){let k=Math.round(-e.rotation*10)/10;a.transform=`rotate(${k}deg)`}return a}var Yo=/placeholder|hint|value|متن|راهنما|جایگزین/i,Ko=/\bchecked\b|\bselected\b|\bactive\b|\bon\b|تیک|انتخاب\s*شده|فعال/i,Jo=/\bradio\b|\bgroup\b|\boptions?\b|\bchoices?\b|رادیو|گروه/i;function fn(e,n,t=[]){return e.forEach((i,a)=>{if(i.type==="TEXT"){t.push({list:e,index:a,node:i,direct:n});return}fn(i.children,!1,t)}),t}function Gr(e){var t,i,a,r,l;let n=e.filter(s=>{var o;return((o=s.node.text)!=null?o:"").trim().length>0});return(l=(r=(a=(i=(t=n.find(s=>Yo.test(s.node.name)))!=null?t:n.find(s=>s.direct))!=null?i:n[0])!=null?a:e.find(s=>s.direct))!=null?r:e[0])!=null?l:null}function Dr(e){if(!e)return;let n={...e};return delete n.segments,delete n.isList,delete n.listType,delete n.listGap,delete n.listBulletColor,delete n.paragraphSpacing,n}function qo(e){let n={...e,boxSizing:"border-box"};return delete n.display,delete n.flexDirection,delete n.justifyContent,delete n.alignItems,delete n.flexWrap,delete n.gap,delete n.rowGap,delete n.columnGap,delete n.gridTemplateColumns,delete n.gridTemplateRows,delete n.gridColumn,delete n.gridRow,delete n.containerType,delete n.stackFill,n.padding||(n.padding={top:0,right:0,bottom:0,left:0}),(!n.width||n.width==="fit-content")&&(n.width="100%"),n}function Qo(e){let n={...e};return delete n.gradientBorder,n.background||(n.background="transparent"),n.border||(n.border="none"),n}function es(e){var t;let n={display:"block",width:"100%",flexGrow:1,flexShrink:1,minWidth:"0px",boxSizing:"border-box",padding:{top:0,right:0,bottom:0,left:0}};return(e==null?void 0:e.position)==="absolute"&&(n.position="absolute",n.left=e.left,n.top=e.top,n.right=e.right,n.bottom=e.bottom,n.width=(t=e.width)!=null?t:"100%",delete n.flexGrow,delete n.flexShrink),e!=null&&e.alignSelf&&(n.alignSelf=e.alignSelf),e!=null&&e.direction&&(n.direction=e.direction),n}function ts(e){let n=e.join(" ").toLowerCase();return/password|passcode|پسورد|رمز/.test(n)?"password":/e-?mail|ایمیل/.test(n)?"email":/search|جستجو/.test(n)?"search":/\b(?:tel|phone|mobile|telephone)\b|تلفن|موبایل/.test(n)?"tel":/\burl\b|website|وب\s*سایت/.test(n)?"url":/\bnumber\b|numeric|عدد/.test(n)?"number":"text"}function dn(e){return e.replace(/[^a-zA-Z0-9_-]+/g,"-").replace(/^-+|-+$/g,"")||"field"}function ns(e,n){return Ve(n)||dn(e)}function rs(e,n){let t=e.parent;for(let i=0;t&&i<4;i+=1,t=t.parent){if(!Jo.test(t.name))continue;let a=Ve(t.name);if(a)return a}return n}function is(e,n){return e?[{id:`${n.id}:option`,name:`${n.name} option`,className:"",tag:"option",type:"OPTION",layout:{},visual:{},attrs:{value:Ve(e)||"value",selected:"selected"},text:e,children:[]}]:[]}function Wr(e,n,t,i){let a={};return e==="input"&&(a.type=ts(n)),t&&e!=="select"&&(a.placeholder=e==="textarea"?t:t.replace(/\s*\r?\n\s*/g," ")),a.name=dn(i),a}function mn(e,n,t,i){var p;let a=fn(e.children,!0),r=Gr(a),l=((p=r==null?void 0:r.node.text)!=null?p:"").trim(),s=Pe(t),c=!e.children.some(S=>S.type!=="TEXT")&&a.length<=1&&!e.visual.gradientBorder,u=n==="select"?is(l,t):[];if(c){r&&r.list.splice(r.index,1),e.children=u,e.tag=n,e.type=n==="input"?"INPUT":n==="select"?"SELECT":"TEXTAREA",e.layout=qo(e.layout),e.visual=Qo(e.visual),e.typography=Dr(r==null?void 0:r.node.typography),e.attrs=Wr(n,s,l,e.className);return}e.tag="div";let f=ze("field",`${t.id}:input`,e.className,i),m={id:`${t.id}:input`,name:`${t.name} field`,className:f,tag:n,type:n==="input"?"INPUT":n==="select"?"SELECT":"TEXTAREA",layout:es(r==null?void 0:r.node.layout),visual:{background:"transparent",border:"none"},typography:Dr(r==null?void 0:r.node.typography),attrs:Wr(n,s,l,e.className),children:u};r?r.list.splice(r.index,1,m):e.children.push(m)}function Ur(e,n,t,i){var m,p;let a=fn(e.children,!0),r=((p=(m=Gr(a))==null?void 0:m.node.text)!=null?p:"").trim(),l=Pe(t);if(t.type==="INSTANCE"){let S=t,d=!1;try{let I=S.componentProperties;for(let E of Object.values(I!=null?I:{}))typeof E.value=="string"&&(l.push(E.value.toLowerCase()),d=!0)}catch{}if(!d)try{let I=S.variantProperties;I&&l.push(...Object.values(I).map(E=>E.toLowerCase()))}catch{}}let s=n==="radio"?rs(t,"radio"):dn(e.className),o=ns(e.className,r),c={type:n==="switch"?"checkbox":n,name:s,value:o};n==="switch"&&(c.role="switch"),l.some(S=>Ko.test(S))&&(c.checked="checked"),e.tag="label",e.layout.display||(e.layout.display="block"),e.layout.position||(e.layout.position="relative");let u=ze("control",`${t.id}:control`,e.className,i),f={id:`${t.id}:control`,name:`${t.name} control`,className:u,tag:"input",type:"INPUT",layout:{position:"absolute",left:"0px",top:"0px",width:"1px",height:"1px",padding:{top:0,right:0,bottom:0,left:0},boxSizing:"border-box",overflow:"hidden"},visual:{opacity:0,clipPath:"inset(50%)"},attrs:c,children:[]};e.children.unshift(f)}function gn(e){return e.isMask===!0}function Xr(e,n){let t=new Map,i=null;for(let a of e){let r=a;if(r.isMask===!0){i=r;continue}if(!i)continue;let l=os(i,r,n);(l.clipPath!==void 0||l.alpha<1)&&t.set(r.id,l)}return t}function os(e,n,t){let i=as(e),a=Ce(e.width),r=Ce(e.height),l=Ce(n.width),s=Ce(n.height);if(a<=0||r<=0||l<=0||s<=0)return{alpha:i};let{dx:o,dy:c}=ls(e,n);if(e.type==="ELLIPSE"){let d=Ee(t,a/2),I=Ee(t,r/2),E=Ee(t,o+a/2),v=Ee(t,c+r/2);return{clipPath:`ellipse(${d} ${I} at ${E} ${v})`,alpha:i}}let u={top:c,right:l-(o+a),bottom:s-(c+r),left:o},f={top:Math.max(0,u.top),right:Math.max(0,u.right),bottom:Math.max(0,u.bottom),left:Math.max(0,u.left)},m=ss(e,t,{top:u.top<0,right:u.right<0,bottom:u.bottom<0,left:u.left<0});return f.top===0&&f.right===0&&f.bottom===0&&f.left===0&&!m?{alpha:i}:{clipPath:`inset(${[f.top,f.right,f.bottom,f.left].map(d=>Ee(t,d)).join(" ")}${m?` round ${m}`:""})`,alpha:i}}function ss(e,n,t){let i=typeof e.cornerRadius=="number"?e.cornerRadius:0,a=c=>typeof c=="number"?c:i,r=a(e.topLeftRadius),l=a(e.topRightRadius),s=a(e.bottomRightRadius),o=a(e.bottomLeftRadius);return(t.top||t.left)&&(r=0),(t.top||t.right)&&(l=0),(t.bottom||t.right)&&(s=0),(t.bottom||t.left)&&(o=0),r<=0&&l<=0&&s<=0&&o<=0?null:r===l&&l===s&&s===o?Ee(n,r):[r,l,s,o].map(c=>Ee(n,c)).join(" ")}function as(e){var o,c;let n=(o=e.maskType)!=null?o:"ALPHA";if(n==="VECTOR")return 1;let t=pn(typeof e.opacity=="number"?e.opacity:1),a=(Array.isArray(e.fills)?e.fills:[]).find(u=>u&&u.visible!==!1);if(!a||a.type!=="SOLID")return t;let r=a.color,l=pn(((c=r.a)!=null?c:1)*(typeof a.opacity=="number"?a.opacity:1)),s=n==="LUMINANCE"?.2126*r.r+.7152*r.g+.0722*r.b:1;return pn(l*s*t)}function ls(e,n){let t=jr(e),i=jr(n);return t&&i?{dx:t.x-i.x,dy:t.y-i.y}:{dx:Ce(e.x)-Ce(n.x),dy:Ce(e.y)-Ce(n.y)}}function jr(e){let n=e.absoluteTransform;if(Array.isArray(n)&&Array.isArray(n[0])&&Array.isArray(n[1])){let i=n[0][2],a=n[1][2];if(typeof i=="number"&&typeof a=="number")return{x:i,y:a}}let t=e.absoluteBoundingBox;return t&&typeof t.x=="number"&&typeof t.y=="number"?{x:t.x,y:t.y}:null}function Ee(e,n){let t=Math.round(n*100)/100;return t===0?"0":e(t)}function Ce(e){return typeof e=="number"&&Number.isFinite(e)?e:0}function pn(e){return Number.isFinite(e)?Math.min(1,Math.max(0,e)):1}var ds=/[\s.,%$€£¥+−\-–—/():;'"]/g,ms=/[0-9\u0660-\u0669\u06F0-\u06F9]/;function ps(e){if(!e)return!1;let n=e.replace(ds,"");return n.length===0?!1:ms.test(n)&&!/[^\d\u0660-\u0669\u06F0-\u06F9]/.test(n)}function gs(e){var t;if(e.text)return e.text;let n=(t=e.typography)==null?void 0:t.segments;return!n||n.length===0?"":n.map(i=>i.text).join("")}function Tt(e){var t;let n=(t=e.layout.width)!=null?t:e.layout.minWidth;return typeof n=="string"&&n.length>0?n:null}function Zr(e,n=[]){let t=gs(e);t&&n.push(t);for(let i of e.children)Zr(i,n);return n}function Yr(e){let n=e.children;if(n.length<2||!(e.layout.display==="grid"||e.layout.display==="flex"&&e.layout.flexDirection!=="row"))return!1;let i=n[0].children.length;if(i<2)return!1;let a=Tt(n[0]);if(!a)return!1;for(let s of n)if(s.children.length!==i||Tt(s)!==a)return!1;for(let s=0;s<i;s+=1){let o=Tt(n[0].children[s]);if(!o)return!1;for(let c of n)if(Tt(c.children[s])!==o)return!1}let r=n.flatMap(s=>Zr(s)).filter(s=>s.trim().length>0);return r.length===0?!1:r.filter(ps).length/r.length>=.6}var hs=/(^|[-_\s])(icon|ic|arrow|chevron|close|dismiss|cross|cancel|x|search|check|menu|settings|bell|heart|star|trash|edit|share|filter|back|illustration|graphic|image|logo|badge|qr|scan|barcode|تصویر|آیکون|لوگو|بارکد|کیو[-_\s]?آر)([-_\s]|$)/;function Qr(e){if("effects"in e&&Array.isArray(e.effects)&&e.effects.some(t=>t.visible!==!1&&(t.type==="LAYER_BLUR"||t.type==="BACKGROUND_BLUR"||t.type==="TEXTURE"||t.type==="NOISE")))return!0;let n=xe(e);if(n&&"effects"in n&&Array.isArray(n.effects)&&n.effects.some(t=>t.visible!==!1&&(t.type==="LAYER_BLUR"||t.type==="BACKGROUND_BLUR"||t.type==="TEXTURE"||t.type==="NOISE")))return!0;if("children"in e&&Array.isArray(e.children)){for(let t of e.children)if(t.visible!==!1&&Qr(t))return!0}return!1}function ei(e){if(Nt(e))return!0;if("children"in e&&Array.isArray(e.children)){for(let n of e.children)if(ei(n))return!0}return!1}function hn(e){if(e.type==="TEXT")return!0;if("children"in e&&Array.isArray(e.children)){for(let n of e.children)if(hn(n))return!0}return!1}function ti(e,n=!1){if(n||ei(e))return!1;let t=e.type==="LINE",i=e.type==="VECTOR";if(t||i){let l=Math.abs(Math.round("rotation"in e&&typeof e.rotation=="number"?e.rotation:0))%90===0,s="width"in e&&typeof e.width=="number"?e.width:0,o="height"in e&&typeof e.height=="number"?e.height:0;if(t)return!l;if(i&&l){let c=/^(line|divider|separator|rule|border|stroke|خط|جداکننده)/i.test(e.name.trim()),u=o<=1&&s>=10||c&&o<=2||o===0&&s>0,f=s<=1&&o>=10||c&&s<=2||s===0&&o>0;if(u||f||o===0||s===0)return!1}}if(e.type==="VECTOR"||e.type==="STAR"||e.type==="POLYGON"||e.type==="BOOLEAN_OPERATION")return!0;if(e.type==="ELLIPSE"){let r=e;if("arcData"in r&&r.arcData){let l=Math.abs(r.arcData.endingAngle-r.arcData.startingAngle);if(r.arcData.innerRadius>0||l>.001&&l<2*Math.PI-.01)return!0}}let a=e.name.toLowerCase();if(e.type==="GROUP"||e.type==="FRAME"||e.type==="INSTANCE"){if(Qr(e))return!1;if("children"in e&&e.children.length>1){let r=e.children.some(s=>s.visible!==!1&&(s.type==="RECTANGLE"||s.type==="ELLIPSE")),l=e.children.some(s=>s.visible!==!1&&(s.type==="INSTANCE"||s.type==="GROUP"||s.type==="VECTOR"));if(r&&l)return!1}if(hs.test(a)&&!hn(e)||"children"in e&&e.children.length>0&&!hn(e)&&(e.type==="GROUP"||e.width<=48&&e.height<=48&&e.children.some(l=>l.type==="VECTOR"||l.type==="BOOLEAN_OPERATION"||l.type==="STAR"||l.type==="LINE"||l.type==="POLYGON"||l.type==="GROUP")||"layoutMode"in e&&e.layoutMode==="NONE"&&!/(button|btn|card|modal|dialog|container|input|box|row|header|body|footer|panel|pill|tab|state-layer|core)/.test(a)&&e.children.every(s=>s.type==="VECTOR"||s.type==="BOOLEAN_OPERATION"||s.type==="STAR"||s.type==="LINE"||s.type==="POLYGON"||s.type==="ELLIPSE"||s.type==="RECTANGLE"||s.type==="GROUP")&&e.width<=600&&e.height<=600))return!0}return!1}function Nt(e){return"fills"in e&&Array.isArray(e.fills)?e.fills.some(n=>n.visible!==!1&&n.type==="IMAGE"):!1}async function ni(e){try{let n;try{n=await e.exportAsync({format:"SVG",svgIdAttribute:!1,svgOutlineText:!0,useAbsoluteBounds:!0})}catch{n=await e.exportAsync({format:"SVG",svgIdAttribute:!1,svgOutlineText:!0})}return{type:"svg",content:Pn(n),filename:`${e.name.toLowerCase().replace(/[^a-z0-9]/g,"-")||"vector"}.svg`}}catch(n){return console.warn(`Failed to export vector node ${e.name}:`,n),null}}function bs(e,n){if(n&&typeof n.imageScale=="number"&&n.imageScale>0)return n.imageScale;let t="width"in e&&typeof e.width=="number"?e.width:0,i="height"in e&&typeof e.height=="number"?e.height:0,a=Math.max(t,i);if(a<=0)return 2;if(a<=160)return 3;if(a<=800||a*2<=2560)return 2;let r=Math.round(2560/a*10)/10;return Math.max(1.5,Math.min(2,r))}var Jr=new Map;async function Ct(e,n){let t=ys(e,n);if(t===null)return qr(e,n);let i=Jr.get(t);if(i)return i;let a=qr(e,n);return Jr.set(t,a),a}function ys(e,n){let t=e.id;if(typeof t!="string"||t.length===0)return null;let i=typeof(n==null?void 0:n.imageScale)=="number"?n.imageScale:"auto";return`${t}\0${i}`}async function qr(e,n){try{let t=bs(e,n),i=null;try{i=await e.exportAsync({format:"PNG",constraint:{type:"SCALE",value:t}})}catch{if(t>2)try{i=await e.exportAsync({format:"PNG",constraint:{type:"SCALE",value:2}})}catch{try{i=await e.exportAsync({format:"PNG",constraint:{type:"SCALE",value:1}})}catch{}}else try{i=await e.exportAsync({format:"PNG",constraint:{type:"SCALE",value:1}})}catch{}}if((!i||i.length===0)&&"fills"in e&&Array.isArray(e.fills))try{let l=e.fills.find(s=>s&&s.visible!==!1&&s.type==="IMAGE"&&s.imageHash);if(l&&typeof figma!="undefined"&&typeof figma.getImageByHash=="function"){let s=figma.getImageByHash(l.imageHash);s&&typeof s.getBytesAsync=="function"&&(i=await s.getBytesAsync())}}catch(l){console.warn(`[assets] getImageByHash fallback failed for ${e.name}:`,l)}return!i||i.length===0?null:{type:"image",mimeType:"image/png",content:`data:image/png;base64,${zn(i)}`,filename:`${e.name.toLowerCase().replace(/[^a-z0-9]/g,"-")||"image"}.png`}}catch(t){return console.warn(`Failed to export image node ${e.name}:`,t),null}}function Ze(e){try{return e()}catch{return}}function ii(e){return typeof e=="string"||typeof e=="boolean"}function Re(e){return e&&typeof e=="object"&&!Array.isArray(e)?e:void 0}function ri(e){let n=Re(e);if(!n)return;let t={};for(let[i,a]of Object.entries(n))typeof a=="string"&&a.length>0&&(t[i]=a);return Object.keys(t).length>0?t:void 0}function Ss(e){var i;let n=Re(e);if(!n)return;let t={};for(let[a,r]of Object.entries(n)){let l=(i=Re(r))==null?void 0:i.value;ii(l)&&(t[a]=l)}return Object.keys(t).length>0?t:void 0}function xs(e){let n=Re(e);if(!n)return;let t={};for(let[i,a]of Object.entries(n)){let r=Re(a);if(!r||typeof r.type!="string")continue;let l={type:r.type};if(ii(r.defaultValue)&&(l.defaultValue=r.defaultValue),Array.isArray(r.variantOptions)){let s=r.variantOptions.filter(o=>typeof o=="string");s.length>0&&(l.variantOptions=s)}t[i]=l}return Object.keys(t).length>0?t:void 0}function Rs(e){var i;if(!e)return;let n=Re(Ze(()=>e.variantGroupProperties));if(!n)return;let t={};for(let[a,r]of Object.entries(n)){let l=(i=Re(r))==null?void 0:i.values;if(!Array.isArray(l))continue;let s=l.filter(o=>typeof o=="string");s.length>0&&(t[a]={type:"VARIANT",variantOptions:s})}return Object.keys(t).length>0?t:void 0}function As(e,n){let t={...e!=null?e:{},...n!=null?n:{}};return Object.keys(t).length>0?t:void 0}function oi(e,n){var m,p,S;let t=Ze(()=>n.parent),i=(t==null?void 0:t.type)==="COMPONENT_SET"?t:void 0,a=i!=null?i:n,r=ri(Ze(()=>e.variantProperties)),l=Ze(()=>e.componentProperties),s={};if(l&&typeof l=="object")for(let[d,I]of Object.entries(l)){let E=(m=Re(I))==null?void 0:m.value;((p=Re(I))==null?void 0:p.type)==="VARIANT"&&typeof E=="string"&&(s[d]=E)}let o=Ss(l),c=As(r,ri(s)),u=(S=xs(Ze(()=>a.componentPropertyDefinitions)))!=null?S:Rs(i),f={id:n.id,name:n.name,familyId:a.id,familyName:a.name};return c&&(f.variantProperties=c),o&&(f.componentProperties=o),u&&(f.propertyDefinitions=u),f}async function Ye(e,n,t,i,a,r=new Set,l){let s=await Ts(e,n,t,i,a,r,l);if(!s)return null;if(i){let c=new _(i,{node:e,parent:n}).themeClassesFor(e);c.length>0&&(s.themeClasses=c)}if(e.type==="INSTANCE"){let o=e._resolvedMainComponent;o&&o.id&&(s.componentRef=oi(e,o))}return s}async function Ts(e,n,t,i,a,r=new Set,l){var v;if(!e.visible)return null;if(e.type==="INSTANCE"){let b=e;if(typeof b.getMainComponentAsync=="function")try{let C=await b.getMainComponentAsync();C&&(b._resolvedMainComponent=C)}catch{}else try{"mainComponent"in b&&b.mainComponent&&(b._resolvedMainComponent=b.mainComponent)}catch{}}let s=ze(e.name,e.id,a,r),o=Zn(e,t.semanticTags),c=n===null,u="width"in e&&typeof e.width=="number"?e.width:0,f=c||yt(e,t)?u:l!=null?l:u;if(ti(e,c)){let b=Xe(e,n,t,i),C=Oe(e,t,i,n),B={};C.opacity!==void 0&&(B.opacity=C.opacity),C.transform&&(B.transform=C.transform),C.mixBlendMode&&(B.mixBlendMode=C.mixBlendMode);let g=await ni(e);return{id:e.id,name:e.name,className:s,tag:"div",type:e.type,layout:b,visual:B,asset:g||void 0,children:[]}}if(Nt(e)&&(!("children"in e)||e.children.length===0)){let b=Xe(e,n,t,i),C=Oe(e,t,i,n);delete C.gradientBorder;let B=await Ct(e,t);if(!B)return{id:e.id,name:e.name,className:s,tag:"div",type:e.type,layout:b,visual:C,children:[]};delete C.background,delete C.backgroundSize,delete C.backgroundRepeat,delete C.backgroundPosition;let g=!!(n&&"width"in n&&"height"in n&&Math.abs(e.width-n.width)<1&&Math.abs(e.height-n.height)<1),M=!!(n&&"strokes"in n&&Array.isArray(n.strokes)&&n.strokes.some(y=>y.visible!==!1));g&&M&&(delete C.border,delete C.borderTop,delete C.borderRight,delete C.borderBottom,delete C.borderLeft,delete C.outline,C.boxShadow&&C.boxShadow.startsWith("0 0 0 ")&&delete C.boxShadow);let Q=/(qr|scan|barcode|بارکد|کیو[-_\s]?آر)/i.test(e.name)||!!(n&&/(qr|scan|barcode|بارکد|کیو[-_\s]?آر)/i.test(n.name));if(Q){b.objectFit="contain";let y=e.width>0&&e.height>0?e.width/e.height:1;y>=.75&&y<=1.33&&(b.aspectRatio="1 / 1")}let X=0;if(n&&"width"in n&&typeof n.width=="number"){let y="paddingLeft"in n&&typeof n.paddingLeft=="number"?n.paddingLeft:0,x="paddingRight"in n&&typeof n.paddingRight=="number"?n.paddingRight:0;X=n.width-y-x}let ae=X>0&&je(e.width,X),Z=Q&&X>0&&je(e.width,X),k=h(e.width,t.useRem,t.baseFontSize),ee=h(e.height,t.useRem,t.baseFontSize),A=b.position==="absolute"&&b.width==="100%"&&b.height==="100%";if(e.type==="ELLIPSE"||Math.abs(e.width-e.height)<=1&&(/(avatar|آواتار|circle|دایره|badge|icon|ic[-_]|point|dot)/i.test((e.name||"").trim())||!!(n&&/(avatar|آواتار)/i.test((n.name||"").trim()))||"cornerRadius"in e&&typeof e.cornerRadius=="number"&&e.cornerRadius>=e.width/2-2)?(b.width=k,b.height=ee,b.minWidth=k,b.minHeight=ee,b.maxWidth=k,b.aspectRatio="1 / 1",b.objectFit="cover",b.flexShrink=0,delete b.alignSelf,C.borderRadius="50%"):A?(b.width="100%",b.height="100%",b.maxWidth="100%",b.objectFit="cover",n&&("cornerRadius"in n||"borderRadius"in n)&&(C.borderRadius="inherit")):ae||Z?(b.width="100%",b.maxWidth=t.responsive&&ae?"100%":k,b.alignSelf="stretch",b.aspectRatio&&(b.height="auto")):(b.width=k,b.maxWidth=k,b.aspectRatio||(b.height=ee)),!b.aspectRatio&&e.width>0&&e.height>0){let y=Math.round(e.width/e.height*1e4)/100;b.aspectRatio=`${y} / 1`}return b.aspectRatio&&t.responsive&&!A&&(b.height="auto"),b.maxWidth||(b.maxWidth=k),{id:e.id,name:e.name,className:s,tag:"img",type:e.type,layout:b,visual:C,asset:B||void 0,children:[]}}if(e.type==="TEXT"){let b=e,C=Xe(e,n,t,i),B=Oe(e,t,i,n);delete B.background;let g=wr(b,t,i,f),M=g.isList?g.listType==="ordered"?"ol":"ul":o,Q=lt(b.hyperlink);return{id:e.id,name:e.name,className:s,tag:M,type:e.type,layout:C,visual:B,typography:g,text:b.characters,href:Q!=null?Q:void 0,children:[]}}let m=Xe(e,n,t,i),p=Oe(e,t,i,n),S,d="children"in e&&Array.isArray(e.children)?[...e.children]:[],I=d.some(gn)?Xr(d,b=>h(b,t.useRem,t.baseFontSize)):null;if(I&&(d=d.filter(b=>!gn(b))),!p.background&&d.length>0){let b="width"in e&&typeof e.width=="number"?e.width:0,C="height"in e&&typeof e.height=="number"?e.height:0,B=!("layoutMode"in e)||e.layoutMode==="NONE";for(;d.length>0&&b>0&&C>0;){let g=d[0];if(!g)break;let M=g.layoutPositioning==="ABSOLUTE";if(!B&&!M)break;let Q="width"in g&&typeof g.width=="number"?g.width:0,X="height"in g&&typeof g.height=="number"?g.height:0,ae=typeof g.x=="number"?g.x:0,Z=typeof g.y=="number"?g.y:0,k=Q>0&&X>0&&ae<=4&&Z<=4&&ae+Q>=b-4&&Z+X>=C-4,ee=g.visible!==!1&&g.type!=="TEXT"&&(!("children"in g)||!Array.isArray(g.children)||g.children.length===0),A="fills"in g&&Array.isArray(g.fills)?g.fills:[],O=A.some(N=>N&&N.visible!==!1),y=!("strokes"in g&&Array.isArray(g.strokes)&&g.strokes.some(N=>N&&N.visible!==!1)),x=(I==null?void 0:I.has(g.id))===!0;if(!(k&&ee&&O&&y&&!x&&(d.length>1||Nt(g)&&A.filter(N=>N.visible!==!1).length>1)))break;let V=Oe(g,t,i,e),T=V.background;if(T&&T.includes("__FIGMA_IMAGE_FILL__")){let N=await Ct(g,t);if(N){S=N;let L=T.includes("contain")?"contain":T.includes(":auto")?"auto":"cover",D=L==="auto"?"repeat":"no-repeat",G=`url("${N.content}") center / ${L} ${D}`;T=T.replace(/__FIGMA_IMAGE_FILL__:[a-z]+/,G),p.backgroundSize=L,p.backgroundRepeat=D,p.backgroundPosition="center"}else T=T.split(", ").filter(L=>!L.startsWith("__FIGMA_IMAGE_FILL__")).join(", ")}T&&(p.background=p.background?`${T}, ${p.background}`:T,V.opacity!==void 0&&p.opacity===void 0&&(p.opacity=V.opacity)),d.shift()}}if(p.background&&p.background.includes("__FIGMA_IMAGE_FILL__")){let b=await Ct(e,t);if(b){S=b;let C=p.background.includes("contain")?"contain":p.background.includes(":auto")?"auto":"cover",B=C==="auto"?"repeat":"no-repeat",g=`url("${b.content}") center / ${C} ${B}`;p.background=p.background.replace(/__FIGMA_IMAGE_FILL__:[a-z]+/,g),p.backgroundSize=C,p.backgroundRepeat=B,p.backgroundPosition="center"}else p.background=p.background.split(", ").filter(C=>!C.startsWith("__FIGMA_IMAGE_FILL__")).join(", "),p.background||delete p.background}let E={id:e.id,name:e.name,className:s,tag:o,type:e.type,layout:m,visual:p,asset:S,children:[]};if(o==="button"&&(E.attrs={type:"button"}),d.length>0){let b=d;if(b.length<=25){let C=b.map(g=>Ye(g,e,t,i,s,r,f)),B=await Promise.all(C);E.children=B.filter(g=>g!==null)}else{let C=[];for(let g=0;g<b.length;g+=25){let M=b.slice(g,g+25),Q=await Promise.all(M.map(X=>Ye(X,e,t,i,s,r,f)));for(let X of Q)C.push(X);g+25<b.length&&await new Promise(X=>setTimeout(X,0))}E.children=C.filter(g=>g!==null)}}if(I&&Ns(E.children,I),Br(E.children)&&(E.visual.isolation="isolate"),Yr(E)&&(E.typography={...(v=E.typography)!=null?v:{},fontVariantNumeric:"tabular-nums"}),o==="input"){let b=Xn(e);b?Ur(E,b,e,r):mn(E,o,e,r)}else(o==="textarea"||o==="select")&&mn(E,o,e,r);return E}function Ns(e,n){for(let t of e){let i=n.get(t.id);if(i&&(i.clipPath&&!t.visual.clipPath&&(t.visual.clipPath=i.clipPath),i.alpha<1)){let a=Math.round(i.alpha*1e3)/1e3,r=t.visual.opacity;typeof r=="number"?t.visual.opacity=Math.round(r*i.alpha*100)/100:typeof r=="string"?t.visual.opacity=`calc(${r} * ${a})`:t.visual.opacity=Math.round(i.alpha*100)/100}}}function si(e,n){let t=[];if(e.display&&t.push(`display: ${e.display};`),e.flexDirection&&t.push(`flex-direction: ${e.flexDirection};`),e.flexWrap&&t.push(`flex-wrap: ${e.flexWrap};`),e.justifyContent&&t.push(`justify-content: ${e.justifyContent};`),e.alignItems&&t.push(`align-items: ${e.alignItems};`),e.gridTemplateColumns&&t.push(`grid-template-columns: ${e.gridTemplateColumns};`),e.gridTemplateRows&&t.push(`grid-template-rows: ${e.gridTemplateRows};`),e.gridColumn&&t.push(`grid-column: ${e.gridColumn};`),e.gridRow&&t.push(`grid-row: ${e.gridRow};`),e.gap&&t.push(`gap: ${e.gap};`),e.rowGap&&t.push(`row-gap: ${e.rowGap};`),e.columnGap&&t.push(`column-gap: ${e.columnGap};`),e.padding){let{top:i,right:a,bottom:r,left:l}=e.padding,s=o=>typeof o=="string"?o:h(o,n.useRem,n.baseFontSize);i===r&&a===l&&i===a?t.push(`padding: ${s(i)};`):i===r&&a===l?t.push(`padding: ${s(i)} ${s(a)};`):t.push(`padding: ${s(i)} ${s(a)} ${s(r)} ${s(l)};`)}return e.containerType&&t.push(`container-type: ${e.containerType};`),e.position&&t.push(`position: ${e.position};`),e.boxSizing&&t.push(`box-sizing: ${e.boxSizing};`),e.margin!==void 0&&t.push(`margin: ${e.margin};`),e.marginInline!==void 0&&t.push(`margin-inline: ${e.marginInline};`),e.marginLeft!==void 0&&t.push(`margin-left: ${e.marginLeft};`),e.marginRight!==void 0&&t.push(`margin-right: ${e.marginRight};`),e.marginTop!==void 0&&t.push(`margin-top: ${e.marginTop};`),e.marginBottom!==void 0&&t.push(`margin-bottom: ${e.marginBottom};`),e.left!==void 0&&t.push(`left: ${e.left};`),e.top!==void 0&&t.push(`top: ${e.top};`),e.right!==void 0&&t.push(`right: ${e.right};`),e.bottom!==void 0&&t.push(`bottom: ${e.bottom};`),e.width!==void 0&&t.push(`width: ${e.width};`),e.height!==void 0&&t.push(`height: ${e.height};`),e.minWidth!==void 0&&t.push(`min-width: ${e.minWidth};`),e.maxWidth!==void 0&&t.push(`max-width: ${e.maxWidth};`),e.minHeight!==void 0&&t.push(`min-height: ${e.minHeight};`),e.maxHeight!==void 0&&t.push(`max-height: ${e.maxHeight};`),e.flexGrow!==void 0&&t.push(`flex-grow: ${e.flexGrow};`),e.flexShrink!==void 0&&t.push(`flex-shrink: ${e.flexShrink};`),e.alignSelf!==void 0&&t.push(`align-self: ${e.alignSelf};`),e.overflow!==void 0&&t.push(`overflow: ${e.overflow};`),e.zIndex!==void 0&&t.push(`z-index: ${e.zIndex};`),e.direction!==void 0&&t.push(`direction: ${e.direction};`),e.flexBasis!==void 0&&t.push(`flex-basis: ${e.flexBasis};`),e.aspectRatio!==void 0&&t.push(`aspect-ratio: ${e.aspectRatio};`),e.objectFit!==void 0&&t.push(`object-fit: ${e.objectFit};`),t}function ai(e,n){let t=[];e.background&&t.push(`background: ${e.background};`),e.backgroundSize&&t.push(`background-size: ${e.backgroundSize};`),e.backgroundRepeat&&t.push(`background-repeat: ${e.backgroundRepeat};`),e.backgroundPosition&&t.push(`background-position: ${e.backgroundPosition};`),e.borderRadius&&t.push(`border-radius: ${e.borderRadius};`),e.boxSizing&&t.push(`box-sizing: ${e.boxSizing};`),e.outline&&t.push(`outline: ${e.outline};`),e.outlineOffset&&t.push(`outline-offset: ${e.outlineOffset};`),e.border&&t.push(`border: ${e.border};`),e.borderTop&&t.push(`border-top: ${e.borderTop};`),e.borderRight&&t.push(`border-right: ${e.borderRight};`),e.borderBottom&&t.push(`border-bottom: ${e.borderBottom};`),e.borderLeft&&t.push(`border-left: ${e.borderLeft};`),e.boxShadow&&t.push(`box-shadow: ${e.boxShadow};`),e.textShadow&&t.push(`text-shadow: ${e.textShadow};`),e.opacity!==void 0&&t.push(`opacity: ${e.opacity};`),e.filter&&t.push(`filter: ${e.filter};`),e.backdropFilter&&(t.push(`backdrop-filter: ${e.backdropFilter};`),t.push(`-webkit-backdrop-filter: ${e.backdropFilter};`)),e.mixBlendMode&&t.push(`mix-blend-mode: ${e.mixBlendMode};`),e.isolation&&t.push(`isolation: ${e.isolation};`),e.clipPath&&t.push(`clip-path: ${e.clipPath};`);let i=[n,e.transform].filter(Boolean).join(" ");return i&&t.push(`transform: ${i};`),t}function li(e){if(!e)return[];let n=[];return e.fontFamily&&n.push(`font-family: ${e.fontFamily};`),e.fontSize&&n.push(`font-size: ${e.fontSize};`),e.fontWeight&&n.push(`font-weight: ${e.fontWeight};`),e.fontStyle&&n.push(`font-style: ${e.fontStyle};`),e.fontVariantNumeric&&n.push(`font-variant-numeric: ${e.fontVariantNumeric};`),e.lineHeight&&n.push(`line-height: ${e.lineHeight};`),e.letterSpacing&&e.letterSpacing!=="normal"&&n.push(`letter-spacing: ${e.letterSpacing};`),e.textAlign&&n.push(`text-align: ${e.textAlign};`),e.color&&n.push(`color: ${e.color};`),e.textDecoration&&n.push(`text-decoration: ${e.textDecoration};`),e.textTransform&&n.push(`text-transform: ${e.textTransform};`),e.whiteSpace&&n.push(`white-space: ${e.whiteSpace};`),e.wordBreak&&n.push(`word-break: ${e.wordBreak};`),e.overflowWrap&&n.push(`overflow-wrap: ${e.overflowWrap};`),e.textOverflow&&n.push(`text-overflow: ${e.textOverflow};`),e.display&&n.push(`display: ${e.display};`),e.webkitLineClamp!==void 0&&n.push(`-webkit-line-clamp: ${e.webkitLineClamp};`),e.webkitBoxOrient&&n.push(`-webkit-box-orient: ${e.webkitBoxOrient};`),e.overflow&&n.push(`overflow: ${e.overflow};`),e.direction&&(n.push(`direction: ${e.direction};`),n.push("unicode-bidi: isolate;")),e.isList&&(n.push("list-style: none;"),n.push("margin: 0;"),n.push("padding: 0;"),n.push("display: flex;"),n.push("flex-direction: column;"),e.listGap&&n.push(`gap: ${e.listGap};`)),n}function Cs(e,n){let t="linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)";return`.${e}::after {
  content: "";
  position: absolute;
  inset: 0;
  box-sizing: border-box;
  border-radius: inherit;
  padding: ${n.width};
  background: ${n.image};
  -webkit-mask: ${t};
  -webkit-mask-composite: xor;
  mask: ${t};
  mask-composite: exclude;
  pointer-events: none;
}`}function ws(e,n=!1){if(!e.customFonts||e.customFonts.length===0)return"";let t=["/* --- Custom Typography (@font-face) --- */"],i=new Set;for(let a of e.customFonts){let r=a.style.toLowerCase().includes("italic")?"italic":"normal",l=a.isVariable||String(a.weight).includes(" ")||a.filename.toLowerCase().includes("vf")||a.filename.toLowerCase().includes("variable")||a.family.toLowerCase().includes("vf")||a.family.toLowerCase().includes("variable"),s=l?"100 1000":a.weight||400,o=a.format,c=o==="ttf"?"truetype":o==="otf"?"opentype":a.format,u=o==="ttf"?"font/truetype":o==="otf"?"font/opentype":`font/${a.format}`,m=!n&&e.embedFontsBase64!==!1?a.base64.startsWith("data:")?a.base64:`data:${u};base64,${a.base64}`:`./fonts/${a.filename}`,p=`url('${m}') format('${c}')`;l&&(c==="woff2"?p=`url('${m}') format('woff2-variations'), url('${m}') format('woff2')`:(c==="truetype"||c==="opentype")&&(p=`url('${m}') format('${c}-variations'), url('${m}') format('${c}')`));let S=new Set;S.add(a.family);let d=a.family.replace(/\s*vf\s*$/i,"").trim();d&&(S.add(d),S.add(d.replace(/\s+/g,""))),(l||/vf\b/i.test(a.family))&&d&&(S.add(`${d} VF`),S.add(`${d}VF`),S.add(`${d.replace(/\s+/g,"")} VF`),S.add(`${d.replace(/\s+/g,"")}VF`));for(let I of S)t.push(`@font-face {
  font-family: '${I}';
  font-style: ${r};
  font-weight: ${s};
  font-display: swap;
  src: ${p};
}`);if(!i.has(a.family)){i.add(a.family);let I=yr(a.family,a.base64);I&&t.push(Sr(a.family,I))}}return t.join(`

`)}function Is(e,n){return`/* Modern CSS Reset */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
html, body {
  margin: 0;
  padding: 0;
  width: 100%;
  min-height: 100%;
  background: transparent;
  font-family: ${e?or:ir};
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
  ${e?`direction: rtl;
  text-align: right;`:""}
}${n?`
body {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  min-height: 100vh;
}`:""}
button {
  font-family: inherit;
  font-size: inherit;
  line-height: inherit;
  color: inherit;
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
  text-align: inherit;
}
img {
  display: block;
  max-width: 100%;
}`}function ci(e,n=!1){let t=[],i=new Set,a=!1,r=new Map;function l(s){var o,c,u,f,m,p,S,d;if(s.href&&(a=!0),(c=(o=s.typography)==null?void 0:o.segments)!=null&&c.some(I=>I.href)&&(a=!0),!i.has(s.className)){i.add(s.className);let I=[...si(s.layout,e),...ai(s.visual,s.layout.transform),...li(s.typography)];s.tag==="img"&&!I.some(v=>v.startsWith("object-fit:"))&&I.push((u=s.layout)!=null&&u.objectFit?`object-fit: ${s.layout.objectFit};`:"object-fit: cover;"),(s.tag==="input"||s.tag==="textarea")&&I.push("appearance: none;","-webkit-appearance: none;");let E=s.visual.gradientBorder;if(E&&!s.layout.position&&I.push("position: relative;"),!e.includeReset&&(s.layout.padding||s.visual.border)&&!I.some(v=>v.startsWith("box-sizing:"))&&I.unshift("box-sizing: border-box;"),I.length>0){let v=I.map(b=>`  ${b}`).join(`
`);t.push(`.${s.className} {
${v}
}`)}if((s.tag==="input"||s.tag==="textarea")&&((f=s.attrs)!=null&&f.placeholder)){let v=[];(m=s.typography)!=null&&m.color&&v.push(`color: ${s.typography.color};`,"opacity: 1;"),(p=s.typography)!=null&&p.textAlign&&v.push(`text-align: ${s.typography.textAlign};`),(S=s.typography)!=null&&S.direction&&v.push(`direction: ${s.typography.direction};`),v.length>0&&t.push(`.${s.className}::placeholder {
${v.map(b=>`  ${b}`).join(`
`)}
}`)}if(E&&t.push(Cs(s.className,E)),s.layout.itemSpacing&&s.layout.itemSpacing<0){let v=h(s.layout.itemSpacing,e.useRem,e.baseFontSize);s.layout.flexDirection==="column"?t.push(`.${s.className} > * + * {
  margin-top: ${v};
}`):t.push(`.${s.className} > * + * {
  margin-inline-start: ${v};
}`)}if(s.layout.itemReverseZIndex&&s.children.length>1&&s.children.forEach((v,b)=>{let C=s.children.length-b;t.push(`.${v.className} {
  z-index: ${C};
}`)}),s.layout.stackFill){let{maxInlineSize:v}=s.layout.stackFill,b=r.get(v);b?b.push(`.${s.className}`):r.set(v,[`.${s.className}`])}if((d=s.typography)!=null&&d.isList){let v=s.typography.direction==="rtl",b=v?"padding-right: 18px;":"padding-left: 18px;",C=v?"right: 0;":"left: 0;",B=s.typography.listBulletColor||"inherit";t.push(`.${s.className} > li {
  position: relative;
  ${b}
  text-align: ${s.typography.textAlign||(v?"right":"left")};
  direction: ${s.typography.direction||(v?"rtl":"ltr")};
  line-height: inherit;
}`),t.push(`.${s.className} > li::before {
  content: "\u2022";
  position: absolute;
  ${C}
  top: 0;
  color: ${B};
  font-size: 1.1em;
  line-height: inherit;
}`)}}if(s.componentOverride){let{className:I,layout:E,visual:v,typography:b}=s.componentOverride,C=[...si(E!=null?E:{},e),...ai(v!=null?v:{},s.layout.transform),...li(b)];C.length>0&&t.push(`.${I} {
${C.map(B=>`  ${B}`).join(`
`)}
}`)}for(let I of s.children)l(I)}return{addRoot(s){l(s)},finish(s,o){let c=[];o&&c.push(o);let u=ws(e,n);u&&c.push(u),e.includeReset&&c.push(Is(s,q(e)));let f=[];a&&f.push(`/* Links keep the design's own colour and decoration. */
a {
  color: inherit;
  text-decoration: inherit;
}`);for(let[m,p]of r)f.push(`/* Stacked regions \u2014 below the row's own wrap point each region fills its line. */
@container (width < ${m}) {
  ${p.join(`,
  `)} {
    flex-basis: 100%;
    max-width: 100%;
  }
}`);return[...c,...t,...f].join(`

`)}}}function wt(e){let n=[];return e.fontFamily&&e.fontFamily!=="inherit"&&n.push(`font-family: ${e.fontFamily.replace(/"/g,"'")}`),e.fontSize&&n.push(`font-size: ${e.fontSize}`),e.fontWeight&&e.fontWeight!==400&&n.push(`font-weight: ${e.fontWeight}`),e.color&&n.push(`color: ${e.color}`),e.lineHeight&&e.lineHeight!=="normal"&&n.push(`line-height: ${e.lineHeight}`),e.letterSpacing&&e.letterSpacing!=="normal"&&n.push(`letter-spacing: ${e.letterSpacing}`),e.textDecoration&&n.push(`text-decoration: ${e.textDecoration}`),e.textTransform&&n.push(`text-transform: ${e.textTransform}`),n.join("; ")}function le(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;")}var Es=/\r\n|\r|\n/;function ui(e){let n=[[]];for(let t of e)t.text.split(Es).forEach((a,r)=>{r>0&&n.push([]),a.length>0&&n[n.length-1].push({text:a,styleAttr:t.styleAttr,href:t.href})});return n}function Mt(e){var n;if(e.text&&me(e.text))return!0;if((n=e.typography)!=null&&n.segments){for(let t of e.typography.segments)if(me(t.text))return!0}for(let t of e.children)if(Mt(t))return!0;return!1}function It(e){let n=/(?:\+?[\d\u0660-\u0669\u06F0-\u06F9]+(?:[\s\-–—]+[\d\u0660-\u0669\u06F0-\u06F9]+){2,})/g;return e.replace(n,t=>`<span dir="ltr" style="unicode-bidi: isolate; display: inline-block;">${t}</span>`)}function Et(e){let n=le(e);return It(n).replace(/\r\n|\r|\n/g,"<br />")}function bn(e,n){return e?`<a href="${le(e)}">${n}</a>`:n}function Ms(e){var n;return(n=e.typography)!=null&&n.segments?e.typography.segments.map(t=>{let i=wt(t),r=`<span${i?` style="${i}"`:""}>${Et(t.text)}</span>`;return e.href?r:bn(t.href,r)}).join(""):Et(e.text||"")}function Os(e,n){var i,a;if(!((i=e.typography)!=null&&i.segments)||e.typography.segments.length<=1)return(e.text||"").split(`
`).map(l=>l.trim()).filter(Boolean).map(l=>{let s=l.replace(/^[•\u2022\u25cf\u25aa-]\s*/,"");return`${n}  <li>${It(le(s))}</li>`}).join(`
`);let t=[[]];for(let r of e.typography.segments){let l=wt(r),s=l?` style="${l}"`:"",o=r.text.split(`
`);for(let c=0;c<o.length;c++){c>0&&t.push([]);let u=(a=o[c])!=null?a:"",f=t[t.length-1];f&&u.length>0&&f.push({text:u,styleAttr:s})}}return t.filter(r=>r.length>0).map(r=>{let l=r[0];l&&(l.text=l.text.replace(/^[•\u2022\u25cf\u25aa-]\s*/,""));let s=r.map(o=>o.text?o.styleAttr?`<span${o.styleAttr}>${It(le(o.text))}</span>`:It(le(o.text)):"").join("");return`${n}  <li>${s}</li>`}).join(`
`)}function vs(e){var i,a;let n=e.componentRef;if(!n)return"";let t=[`data-component="${le(n.name)}"`,`data-component-id="${le(n.id)}"`,n.familyName?`data-component-family="${le(n.familyName)}"`:"",n.familyId?`data-component-family-id="${le(n.familyId)}"`:""];for(let[r,l]of Object.entries((i=n.variantProperties)!=null?i:{}))t.push(`data-variant-${fi(r)}="${le(l)}"`);for(let[r,l]of Object.entries((a=n.componentProperties)!=null?a:{}))t.push(`data-component-prop-${fi(r)}="${le(String(l))}"`);return` ${t.filter(Boolean).join(" ")}`}function fi(e){return e.trim().replace(/([a-z])([A-Z])/g,"$1-$2").replace(/[^a-zA-Z0-9]+/g,"-").replace(/^-+|-+$/g,"").toLowerCase()||"value"}function $s(e,n){return!n.debugFigmaIds||!e.id?"":` data-figma-id="${le(e.id)}"`}function ks(e,n){var l,s,o,c;let t=(s=(l=e.typography)==null?void 0:l.paragraphSpacing)!=null?s:"0px",i=(o=e.typography)==null?void 0:o.segments,a=i&&i.length>1?i.map(u=>({text:u.text,styleAttr:wt(u),href:u.href})):[{text:(c=e.text)!=null?c:"",href:e.href}],r=ui(a);return r.map((u,f)=>{let p=f===r.length-1?"":`margin-bottom: ${t};`,S=u.length===0?"<br />":u.map(d=>{let I=Et(d.text),E=d.styleAttr?`<span style="${d.styleAttr}">${I}</span>`:I;return e.href?E:bn(d.href,E)}).join("");return`${n}  <span style="display: block;${p?` ${p}`:""}">${S}</span>`}).join(`
`)}function Ls(e){return e.attrs?Object.entries(e.attrs).filter(([,n])=>n!=="").map(([n,t])=>` ${n}="${le(String(t))}"`).join(""):""}var Fs=new Set(["span","a","button","input","textarea","label","img","br","strong","em","b","i","u","small","code"]);function Ot(e,n=0,t=!1,i={}){var p,S,d,I,E,v,b;let a="  ".repeat(n),r=e.tag;t&&(r==="button"||!Fs.has(r))&&(r="span");let s=t||(r==="button"||r==="label"),o=[e.componentOverride?`${e.className} ${e.componentOverride.className}`:e.className,...(p=e.themeClasses)!=null?p:[]].filter(Boolean).join(" "),c=o?` class="${o}"`:"",u=i.componentMarkers?vs(e):"",f=$s(e,i),m=Ls(e);if(e.asset&&e.asset.type==="svg"){let C=e.asset.content.trim();C=C.replace(/<svg\b([^>]*)>/i,(g,M)=>M.includes("style=")?g.replace(/style="([^"]*)"/i,'style="width: 100%; height: 100%; display: block; $1"'):`<svg style="width: 100%; height: 100%; display: block;"${M}>`);let B=t?"span":"div";return`${a}<${B}${c}${u}${f}${m}>
${a}  ${C}
${a}</${B}>`}if(e.asset&&e.asset.type==="image"&&r==="img")return`${a}<img${c}${u}${f}${m} src="${e.asset.content}" alt="${le(e.name)}" />`;if(r==="input")return`${a}<input${c}${u}${f}${m} />`;if(r==="textarea")return`${a}<textarea${c}${u}${f}${m}>${le((S=e.text)!=null?S:"")}</textarea>`;if(r==="option"){let C=le(((d=e.text)!=null?d:"").replace(/\s+/g," ").trim());return`${a}<option${c}${u}${f}${m}>${C}</option>`}if(e.type==="TEXT"){let C=(I=e.typography)==null?void 0:I.direction,g=(C?C==="rtl":me(e.text))?' dir="rtl"':C==="ltr"?' dir="ltr"':"";if((E=e.typography)!=null&&E.isList){let Q=Os(e,a);return`${a}<${r}${c}${u}${f}${m}${g}>
${Q}
${a}</${r}>`}let M=Q=>bn(e.href,Q);if((v=e.typography)!=null&&v.paragraphSpacing)return`${a}<${r}${c}${u}${f}${m}${g}>${M(`
${ks(e,a)}
${a}`)}</${r}>`;if((b=e.typography)!=null&&b.segments&&e.typography.segments.length>1){let Q=Ms(e);return`${a}<${r}${c}${u}${f}${m}${g}>${M(Q)}</${r}>`}return`${a}<${r}${c}${u}${f}${m}${g}>${M(Et(e.text||""))}</${r}>`}if(e.children&&e.children.length>0){let C=e.children.map(B=>Ot(B,n+1,s,i)).join(`
`);return`${a}<${r}${c}${u}${f}${m}>
${C}
${a}</${r}>`}return`${a}<${r}${c}${u}${f}${m}></${r}>`}var yn={id:"fig-engine",contract:1,version:"1.0.0",renderer:"pixel-perfect-html-generator",primarySource:"html-generator",source:{htmlGenerator:{path:"C:\\Users\\matin.ghanbari\\Desktop\\git hub\\figma-ai\\html-generator",version:"1.0.0",commit:"4b02080",role:"renderer-and-export-engine"},figEngine:{path:"C:\\Users\\matin.ghanbari\\Desktop\\git hub\\figma-ai\\fig-engine",version:"1.0.0",commit:"4b02080",role:"legacy-parser-not-runtime"}},syncedAt:"2026-10-31T13:24:00.409Z",filesHash:"63c4c172135e",files:40,entries:["html-generator/src/plugin/converter/index.ts","html-generator/src/plugin/converter/utils.ts","html-generator/src/plugin/variables/variable-collector.ts","html-generator/src/generator/html-generator.ts","html-generator/src/generator/css-generator.ts","html-generator/src/shared/component-registry.ts"]};var Vs=1,xn=yn.id,Rn=yn.version,zs=["frame","component","markers","metadata"];function Sn(e){try{return e()}catch{return}}function Ps(e){let n=Sn(()=>e.parent),t=n&&n.type==="COMPONENT_SET"?n:e,i={id:e.id,name:e.name,familyId:t.id,familyName:t.name},a=Sn(()=>e.variantProperties);a&&Object.keys(a).length&&(i.variantProperties=a);let r=Sn(()=>t.componentPropertyDefinitions),l={};return Object.keys(r||{}).forEach(s=>{let o=r[s];if(!o||typeof o.type!="string")return;let c={type:o.type};(typeof o.defaultValue=="string"||typeof o.defaultValue=="boolean")&&(c.defaultValue=o.defaultValue),Array.isArray(o.variantOptions)&&o.variantOptions.length&&(c.variantOptions=o.variantOptions.filter(u=>typeof u=="string")),l[s]=c}),Object.keys(l).length&&(i.propertyDefinitions=l),i}function Bs(e){let n=new Map,t=i=>{let a=i.componentRef;if(a){let r=n.get(a.id);r||(r={id:a.id,name:a.name,familyId:a.familyId||a.id,familyName:a.familyName||a.name,variantProperties:a.variantProperties,propertyDefinitions:a.propertyDefinitions,instances:[]},n.set(a.id,r)),r.instances.some(l=>l.id===i.id)||r.instances.push({id:i.id,name:i.name})}i.children.forEach(t)};return t(e),Array.from(n.values())}function mi(e){let n=e.componentRef,t={id:e.id,tag:e.tag,children:e.children.map(mi)};return n&&(t.componentId=n.id,t.componentName=n.name,t.componentFamilyId=n.familyId||n.id,t.componentFamilyName=n.familyName||n.name,n.variantProperties&&(t.variantProperties=n.variantProperties)),e.href&&(t.link=!0),e.attrs&&e.attrs.type&&(t.control=e.attrs.type),t}function di(e){let n=e.replace("#","");if(n.length!==6&&n.length!==8)return null;let t=parseInt(n.slice(0,2),16),i=parseInt(n.slice(2,4),16),a=parseInt(n.slice(4,6),16),r=n.length===8?Math.round(parseInt(n.slice(6,8),16)/255*1e3)/1e3:1;return[t,i,a,r].some(l=>Number.isNaN(l))?null:`${t},${i},${a},${r}`}function pi(e,n){let t=new Map,i=new Map,a=(r,l,s="string")=>{var o,c;return{id:r,name:l,cssVarName:l,type:s,value:(c=(o=e.values)==null?void 0:o[r])!=null?c:""}};return Object.keys(e.variables||{}).forEach(r=>t.set(r,a(r,e.variables[r]))),Object.keys(e.styles||{}).forEach(r=>t.set(r,a(r,e.styles[r]))),n&&Object.keys(e.colors||{}).forEach(r=>{let l=di(r);l&&i.set(l,a(l,e.colors[r],"color"))}),{tokens:[],cssVariablesBlock:"",tokensMap:t,colorValueMap:i,syntheticTokens:new Map,textStyles:new Map,effectStyles:new Map,modeClasses:new Map,resolveColor:(r,l=1,s,o)=>{let c=s&&t.get(s)||o&&t.get(o)||null;if(c&&(!c.value||di(c.value)===De(r,l)))return`var(${c.cssVarName})`;let u=n?i.get(De(r,l)):void 0;return u?`var(${u.cssVarName})`:l>=1?_e(r):Fe(r,l)},getCssVariablesBlock:()=>"",getTailwindThemeBlock:()=>""}}function gi(e){return{outputMode:"pure-css",useRem:!1,baseFontSize:16,includeReset:!1,inlineAssets:!0,semanticTags:e.semanticTags!==!1,imageScale:e.imageScale===void 0?"auto":e.imageScale,responsive:e.responsive===!0,componentDedup:!1}}function An(e,n,t){n.set(e.id,e.className),t.nodes++,e.asset&&t.assets++,e.children.forEach(i=>An(i,n,t))}function hi(e,n,t){try{(e.reactions||[]).forEach(a=>(a.actions||(a.action?[a.action]:[])).forEach(r=>{if(r&&r.type==="NODE"&&typeof r.destinationId=="string"&&r.navigation!=="OVERLAY"&&r.navigation!=="SWAP"){let l=n.get(e.id);l&&t.set(l,r.destinationId)}}))}catch{}"children"in e&&Array.isArray(e.children)&&e.children.forEach(i=>hi(i,n,t))}function bi(e,n){if(e.type==="TEXT"){let t=e;try{t.getStyledTextSegments(["fontName","fontWeight"]).forEach(i=>{let a=i.fontName&&i.fontName.family;a&&(n[a]=n[a]||new Set).add(i.fontWeight||400)})}catch{let i=t.fontName;i&&i.family&&(n[i.family]=n[i.family]||new Set).add(400)}}"children"in e&&Array.isArray(e.children)&&e.children.forEach(t=>bi(t,n))}function Hs(e){let n=5381;for(let t=0;t<e.length;t++)n=(n<<5)+n+e.charCodeAt(t)|0;return(n>>>0).toString(36)+e.length.toString(36)}function vt(e,n){return e.replace(/data:image\/(png|jpeg|jpg|gif|webp);base64,([A-Za-z0-9+/=]+)/g,(t,i,a)=>{if(a.length<2e3)return t;let r=`assets/${Hs(a)}.${i==="jpeg"?"jpg":i}`;return n.has(r)||n.set(r,a),r})}function yi(e){return Array.from(new Set((e.match(/var\((--[\w-]+)/g)||[]).map(n=>n.slice(4))))}function Si(e,n){let t={};bi(e,t),n&&(t.Vazirmatn=t.Vazirmatn||new Set).add(400).add(700);let i={};return Object.keys(t).forEach(a=>{i[a]=Array.from(t[a]).sort((r,l)=>r-l)}),i}function xi(e,n,t){let i=ci(n,!1);return i.addRoot(e),i.finish(t)}async function Ds(e,n,t={}){let i=gi(t),a=pi(n,t.matchColorsByValue!==!1),r=await Ye(e,null,i,a);if(!r)throw new Error("The frame is hidden or cannot be exported.");let l=Mt(r),s=Ot(r,0,!1,{componentMarkers:!0}),o=xi(r,i,l),c=new Map;t.embedImages||(s=vt(s,c),o=vt(o,c));let u=new Map,f={nodes:0,assets:0};An(r,u,f);let m=new Map;hi(e,u,m);let p=[];return m.forEach((S,d)=>{p.push(S),s=s.split(`class="${d}"`).join(`class="${d}" data-go="${S}"`)}),{engine:xn,version:Rn,name:e.name,width:Math.round(e.width),height:Math.round(e.height),bodyHtml:s,css:o,vars:yi(o+`
`+s),links:Array.from(new Set(p)),fonts:Si(e,l),rtl:l,nodes:f.nodes,assets:f.assets,components:Bs(r),structure:mi(r),files:Array.from(c.entries()).map(([S,d])=>({path:S,base64:d})),notes:[]}}async function Ws(e,n,t={},i){let a=gi(t),r=pi(n,t.matchColorsByValue!==!1),l=e.type==="COMPONENT_SET"&&e.children[0]||e,s=await Ye(l,null,a,r,void 0,i||new Set);if(!s)throw new Error("The component is hidden or cannot be exported.");let o=Mt(s),c=Ot(s,0),u=xi(s,a,o),f=new Map;t.embedImages||(c=vt(c,f),u=vt(u,f));let m={nodes:0,assets:0};return An(s,new Map,m),{engine:xn,version:Rn,nodeId:e.id,name:e.name,className:s.className,width:Math.round(l.width),height:Math.round(l.height),html:c,css:u,vars:yi(u+`
`+c),fonts:Si(e,o),nodes:m.nodes,metadata:Ps(l),files:Array.from(f.entries()).map(([p,S])=>({path:p,base64:S})),notes:[]}}return Ei(Gs);})();

// ===== Portable agent verifier =====
const GDS_AGENT_VERIFIER = "#!/usr/bin/env node\n// Standalone verification for a downloaded package. It rebuilds no model: every\n// cross-file claim it checks is stated by the package itself.\nimport fs from 'node:fs';\nimport path from 'node:path';\nimport { fileURLToPath } from 'node:url';\n\nconst ROOT = path.resolve(path.dirname(fileURLToPath(\u0069mport.meta.url)), '..');\nconst EMBEDDED_SCHEMAS = {\"agent-context.schema.json\":{\"$schema\":\"https://json-schema.org/draft/2020-12/schema\",\"$id\":\"urn:gds:agent-context:1.0.0\",\"title\":\"Agent preflight and retrieval catalog\",\"type\":\"object\",\"required\":[\"schemaVersion\",\"packageMode\",\"source\",\"readiness\",\"resources\",\"tokenStats\",\"unavailableTokens\",\"collections\",\"fonts\",\"components\",\"references\",\"detailIndexes\"],\"properties\":{\"schemaVersion\":{\"const\":\"1.0.0\"},\"packageMode\":{\"enum\":[\"minimal\",\"standard\",\"full\",\"agent\"]},\"source\":{\"type\":\"string\"},\"readiness\":{\"type\":\"object\",\"required\":[\"status\",\"validation\",\"gaps\"],\"properties\":{\"status\":{\"enum\":[\"ready\",\"review\",\"blocked\"]},\"validation\":{\"type\":\"object\",\"required\":[\"status\",\"errorCount\",\"warningCount\",\"reportPath\"],\"properties\":{\"status\":{\"enum\":[\"pass\",\"warning\",\"error\"]},\"errorCount\":{\"type\":\"integer\",\"minimum\":0},\"warningCount\":{\"type\":\"integer\",\"minimum\":0},\"reportPath\":{\"type\":[\"string\",\"null\"]}}},\"gaps\":{\"type\":\"array\",\"items\":{\"type\":\"string\"}}}},\"resources\":{\"type\":\"array\",\"items\":{\"type\":\"string\"}},\"tokenStats\":{\"type\":\"object\"},\"unavailableTokens\":{\"type\":\"array\"},\"collections\":{\"type\":\"array\"},\"fonts\":{\"type\":\"array\"},\"components\":{\"type\":\"array\"},\"references\":{\"type\":\"array\"},\"detailIndexes\":{\"type\":\"object\"}}},\"components-index.schema.json\":{\"$schema\":\"https://json-schema.org/draft/2020-12/schema\",\"$id\":\"urn:global-design-system:schema:components-index:1.1.0\",\"title\":\"Global Design System Components Index\",\"description\":\"Component/variant graph, observed reference patterns and a pointer to the canonical reference index.\",\"version\":\"1.1.0\",\"type\":\"object\",\"required\":[\"schemaVersion\",\"coverage\",\"components\",\"failed\",\"graph\",\"patterns\",\"references\"],\"properties\":{\"schemaVersion\":{\"type\":\"string\",\"const\":\"1.1.0\"},\"engine\":{\"type\":[\"string\",\"null\"]},\"coverage\":{\"type\":\"object\",\"required\":[\"sourceFamilies\",\"sourceVariants\",\"exportedVariants\",\"failedVariants\"],\"properties\":{\"sourceFamilies\":{\"type\":\"integer\",\"minimum\":0},\"sourceVariants\":{\"type\":\"integer\",\"minimum\":0},\"exportedFamilies\":{\"type\":\"integer\",\"minimum\":0},\"exportedVariants\":{\"type\":\"integer\",\"minimum\":0},\"failedVariants\":{\"type\":\"integer\",\"minimum\":0}}},\"components\":{\"type\":\"array\",\"items\":{\"type\":\"object\"}},\"failed\":{\"type\":\"array\",\"items\":{\"type\":\"object\"}},\"graph\":{\"type\":\"object\",\"required\":[\"families\",\"edges\",\"stats\"],\"properties\":{\"families\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"required\":[\"id\",\"name\",\"variants\",\"tokens\",\"dependencies\",\"instances\",\"extraction\"]}},\"edges\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"required\":[\"from\",\"to\",\"type\",\"status\"],\"properties\":{\"status\":{\"type\":\"string\",\"enum\":[\"resolved\",\"missing\",\"external\"]}}}},\"stats\":{\"type\":\"object\",\"required\":[\"families\",\"sourceVariants\",\"exportedVariants\",\"failedVariants\",\"instances\",\"dependencies\"]}}},\"patterns\":{\"type\":\"object\",\"required\":[\"schemaVersion\",\"status\",\"fingerprint\",\"stats\",\"patterns\"],\"properties\":{\"schemaVersion\":{\"type\":\"string\",\"const\":\"1.0.0\"},\"status\":{\"type\":\"string\",\"const\":\"Observed\"},\"fingerprint\":{\"type\":\"object\",\"required\":[\"algorithm\",\"normalization\",\"excludes\"]},\"stats\":{\"type\":\"object\",\"required\":[\"references\",\"patterns\",\"repeatedPatterns\",\"groupedReferences\",\"singletonPatterns\"]},\"patterns\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"required\":[\"id\",\"fingerprint\",\"status\",\"structure\",\"occurrences\",\"exceptions\",\"limitations\"],\"properties\":{\"id\":{\"type\":\"string\",\"pattern\":\"^pattern\\\\.[a-z0-9-]+$\"},\"fingerprint\":{\"type\":\"string\",\"pattern\":\"^structure-v1:[a-z0-9-]+$\"},\"status\":{\"type\":\"string\",\"const\":\"Observed\"},\"occurrences\":{\"type\":\"array\",\"minItems\":1,\"items\":{\"type\":\"object\",\"required\":[\"referenceId\",\"file\",\"evidenceLevel\",\"nodes\",\"components\"],\"properties\":{\"evidenceLevel\":{\"type\":\"string\",\"enum\":[\"figma-ir\",\"reference-html\"]},\"file\":{\"type\":\"string\",\"pattern\":\"^reference/\"}}}}}}}}},\"references\":{\"type\":\"object\",\"required\":[\"schemaVersion\",\"status\",\"index\",\"stats\"],\"properties\":{\"schemaVersion\":{\"type\":\"string\",\"const\":\"1.0.0\"},\"status\":{\"type\":\"string\",\"const\":\"Observed\"},\"index\":{\"type\":[\"string\",\"null\"],\"enum\":[\"reference/index.json\",null]},\"stats\":{\"type\":\"object\",\"required\":[\"references\",\"pages\",\"withComponents\",\"withLinks\",\"resolvedLinks\",\"unresolvedLinks\"]}}}},\"additionalProperties\":true},\"icons.schema.json\":{\"$schema\":\"https://json-schema.org/draft/2020-12/schema\",\"$id\":\"urn:global-design-system:schema:icons:1.0.0\",\"title\":\"Global Design System Icons\",\"description\":\"Detected icon inventory with confidence and usage evidence.\",\"version\":\"1.0.0\",\"type\":\"array\",\"items\":{\"type\":\"object\",\"required\":[\"name\",\"named\",\"kind\",\"size\",\"confidence\",\"usedIn\",\"figmaId\"],\"properties\":{\"name\":{\"type\":\"string\",\"minLength\":1},\"named\":{\"type\":\"boolean\"},\"kind\":{\"type\":\"string\",\"minLength\":1},\"size\":{\"type\":\"string\",\"pattern\":\"^\\\\d+x\\\\d+$\"},\"confidence\":{\"type\":\"number\",\"minimum\":0},\"usedIn\":{\"type\":\"array\",\"items\":{\"type\":\"string\"}},\"figmaId\":{\"type\":\"string\",\"minLength\":1}},\"additionalProperties\":true}},\"manifest.schema.json\":{\"$schema\":\"https://json-schema.org/draft/2020-12/schema\",\"$id\":\"urn:global-design-system:schema:manifest:3.0.0\",\"title\":\"Global Design System Manifest\",\"description\":\"Machine index of extracted entities, counts and validation status for one exported package.\",\"version\":\"3.0.0\",\"type\":\"object\",\"required\":[\"formatVersion\",\"packageType\",\"generatorVersion\",\"source\",\"scope\",\"capabilities\",\"inventory\",\"dependencies\",\"limitations\",\"entities\",\"stats\",\"outputs\",\"validation\"],\"properties\":{\"formatVersion\":{\"type\":\"string\",\"const\":\"3.0.0\"},\"packageType\":{\"type\":\"string\",\"const\":\"global-design-system\"},\"generatorVersion\":{\"type\":\"string\",\"minLength\":1},\"source\":{\"type\":\"object\",\"required\":[\"type\",\"name\",\"fileKey\",\"fileKeyStatus\"],\"properties\":{\"type\":{\"type\":\"string\",\"enum\":[\"figma\"]},\"name\":{\"type\":\"string\",\"minLength\":1},\"fileKey\":{\"type\":[\"string\",\"null\"]},\"fileKeyStatus\":{\"type\":\"string\",\"enum\":[\"available\",\"unavailable\"]}}},\"scope\":{\"type\":\"object\",\"required\":[\"pages\",\"styles\",\"icons\",\"referenceFrames\"],\"properties\":{\"pages\":{\"type\":\"array\",\"items\":{\"type\":\"string\"}},\"pageIds\":{\"type\":[\"array\",\"null\"],\"items\":{\"type\":\"string\"}},\"collections\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"required\":[\"name\",\"modes\"]}},\"collectionIds\":{\"type\":[\"array\",\"null\"],\"items\":{\"type\":\"string\"}},\"categories\":{\"type\":[\"array\",\"null\"],\"items\":{\"type\":\"string\"}},\"styles\":{\"type\":\"boolean\"},\"icons\":{\"type\":\"boolean\"},\"referenceFrames\":{\"type\":\"integer\",\"minimum\":0}}},\"capabilities\":{\"type\":\"object\",\"required\":[\"tokens\",\"components\",\"references\",\"patterns\",\"validation\"],\"properties\":{\"tokens\":{\"type\":\"object\",\"required\":[\"status\",\"coverage\"],\"properties\":{\"status\":{\"type\":\"string\",\"enum\":[\"supported\",\"partial\",\"empty\",\"failed\",\"unavailable\"]}}},\"components\":{\"type\":\"object\",\"required\":[\"status\",\"coverage\"],\"properties\":{\"status\":{\"type\":\"string\",\"enum\":[\"supported\",\"partial\",\"empty\",\"failed\",\"unavailable\"]}}},\"references\":{\"type\":\"object\",\"required\":[\"status\",\"coverage\"],\"properties\":{\"status\":{\"type\":\"string\",\"enum\":[\"supported\",\"partial\",\"empty\",\"failed\",\"unavailable\"]}}},\"patterns\":{\"type\":\"object\",\"required\":[\"status\",\"coverage\"],\"properties\":{\"status\":{\"type\":\"string\",\"enum\":[\"supported\",\"partial\",\"empty\",\"failed\",\"unavailable\"]}}},\"validation\":{\"type\":\"object\",\"required\":[\"status\",\"reportPath\"]}}},\"dependencies\":{\"type\":\"object\",\"required\":[\"external\",\"bundledAssets\",\"bundledFonts\"],\"properties\":{\"external\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"required\":[\"kind\",\"name\",\"source\",\"status\"],\"properties\":{\"status\":{\"type\":\"string\",\"enum\":[\"not-bundled\",\"declared\"]}}}},\"bundledAssets\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"required\":[\"path\",\"kind\"]}},\"bundledFonts\":{\"type\":\"array\",\"items\":{\"type\":\"object\"}}}},\"limitations\":{\"type\":\"array\",\"items\":{\"type\":\"string\",\"minLength\":1}},\"inventory\":{\"type\":\"object\",\"required\":[\"tokens\",\"components\",\"componentVariants\",\"references\",\"patterns\"],\"properties\":{\"tokens\":{\"type\":\"integer\",\"minimum\":0},\"components\":{\"type\":\"integer\",\"minimum\":0},\"componentVariants\":{\"type\":\"integer\",\"minimum\":0},\"references\":{\"type\":\"integer\",\"minimum\":0},\"patterns\":{\"type\":\"integer\",\"minimum\":0}}},\"entities\":{\"type\":\"object\"},\"stats\":{\"type\":\"object\",\"required\":[\"tokens\",\"patterns\",\"references\"],\"properties\":{\"tokens\":{\"type\":\"object\"},\"patterns\":{\"type\":\"object\"},\"references\":{\"type\":\"object\"}}},\"outputs\":{\"type\":\"object\",\"required\":[\"algorithm\",\"excluded\",\"files\"],\"properties\":{\"algorithm\":{\"type\":\"string\",\"const\":\"fnv1a32-dual+length\"},\"excluded\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"required\":[\"path\",\"reason\"]}},\"files\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"required\":[\"path\",\"binary\",\"length\",\"fingerprint\"],\"properties\":{\"path\":{\"type\":\"string\",\"minLength\":1},\"binary\":{\"type\":\"boolean\"},\"length\":{\"type\":\"integer\",\"minimum\":0},\"fingerprint\":{\"type\":\"string\",\"pattern\":\"^fnv1a32-dual:\"}}}}}},\"validation\":{\"type\":\"object\",\"required\":[\"status\",\"errorCount\",\"warningCount\",\"reportPath\"],\"properties\":{\"status\":{\"type\":\"string\",\"enum\":[\"pass\",\"warning\",\"error\"]},\"errorCount\":{\"type\":\"integer\",\"minimum\":0},\"warningCount\":{\"type\":\"integer\",\"minimum\":0},\"reportPath\":{\"type\":\"string\",\"const\":\"validation-report.json\"}}}},\"additionalProperties\":true},\"metadata.schema.json\":{\"$schema\":\"https://json-schema.org/draft/2020-12/schema\",\"$id\":\"urn:global-design-system:schema:metadata:1.0.0\",\"title\":\"Global Design System Package Metadata\",\"description\":\"Generation provenance for an exported package.\",\"version\":\"1.0.0\",\"type\":\"object\",\"required\":[\"schemaVersion\",\"generatorVersion\",\"generatedAt\",\"source\",\"scopePages\",\"mode\",\"packageQuality\"],\"properties\":{\"schemaVersion\":{\"type\":\"string\",\"const\":\"1.0.0\"},\"generatorVersion\":{\"type\":\"string\",\"minLength\":1},\"generatedAt\":{\"type\":\"string\",\"pattern\":\"^\\\\d{4}-\\\\d{2}-\\\\d{2}T\"},\"source\":{\"type\":\"string\",\"enum\":[\"figma\"]},\"sourceFileName\":{\"type\":\"string\"},\"scopePages\":{\"type\":\"array\",\"items\":{\"type\":\"string\"}},\"mode\":{\"type\":\"string\",\"enum\":[\"minimal\",\"standard\",\"full\",\"agent\"]},\"packageQuality\":{\"type\":\"integer\",\"minimum\":0}},\"additionalProperties\":true},\"reference-index.schema.json\":{\"$schema\":\"https://json-schema.org/draft/2020-12/schema\",\"$id\":\"urn:global-design-system:schema:reference-index:1.0.0\",\"title\":\"Global Design System Reference Index\",\"description\":\"Canonical source-evidence index for standalone or shared Reference HTML.\",\"version\":\"1.0.0\",\"type\":\"object\",\"required\":[\"schemaVersion\",\"status\",\"role\",\"cssMode\",\"classification\",\"stats\",\"entries\"],\"properties\":{\"schemaVersion\":{\"type\":\"string\",\"const\":\"1.0.0\"},\"status\":{\"type\":\"string\",\"const\":\"Observed\"},\"role\":{\"type\":\"string\",\"const\":\"source-evidence-index\"},\"cssMode\":{\"type\":\"object\",\"required\":[\"requested\",\"resolved\",\"active\",\"fallback\"],\"properties\":{\"requested\":{\"type\":\"string\",\"enum\":[\"standalone\",\"shared\"]},\"resolved\":{\"type\":\"string\",\"enum\":[\"standalone\",\"shared\"]},\"active\":{\"type\":\"boolean\"},\"fallback\":{\"type\":[\"string\",\"null\"]}}},\"classification\":{\"type\":\"object\",\"required\":[\"sourceEvidence\",\"generatedGuides\",\"note\"],\"properties\":{\"sourceEvidence\":{\"type\":\"array\",\"items\":{\"type\":\"string\",\"pattern\":\"^reference/\"}},\"generatedGuides\":{\"type\":\"array\",\"items\":{\"type\":\"string\"}},\"note\":{\"type\":\"string\",\"minLength\":1}}},\"stats\":{\"type\":\"object\",\"required\":[\"references\",\"pages\",\"withComponents\",\"withLinks\",\"resolvedLinks\",\"unresolvedLinks\"]},\"entries\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"required\":[\"id\",\"name\",\"page\",\"file\",\"title\",\"tags\",\"tagStatus\",\"modes\",\"width\",\"height\",\"patterns\",\"components\",\"vars\",\"links\",\"structureSummary\",\"extraction\"],\"properties\":{\"file\":{\"type\":\"string\",\"pattern\":\"^reference/\"},\"title\":{\"type\":\"string\",\"minLength\":1},\"tags\":{\"type\":\"array\",\"items\":{\"type\":\"string\"}},\"tagStatus\":{\"type\":\"string\",\"enum\":[\"not-provided-by-source\"]},\"modes\":{\"type\":\"array\",\"items\":{\"type\":\"string\"}},\"structureSummary\":{\"type\":\"object\",\"required\":[\"rootTags\",\"componentInstances\",\"patternIds\"]},\"extraction\":{\"type\":\"object\",\"required\":[\"status\",\"evidenceLevel\",\"limitations\"],\"properties\":{\"status\":{\"type\":\"string\",\"enum\":[\"complete\",\"partial\"]},\"evidenceLevel\":{\"type\":\"string\",\"enum\":[\"figma-ir\",\"reference-html\",\"unknown\"]}}},\"links\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"required\":[\"destinationId\",\"status\"],\"properties\":{\"status\":{\"type\":\"string\",\"enum\":[\"resolved\",\"unresolved-in-package\"]},\"file\":{\"type\":[\"string\",\"null\"]}}}}}}}},\"additionalProperties\":true},\"token-map.schema.json\":{\"$schema\":\"https://json-schema.org/draft/2020-12/schema\",\"$id\":\"urn:global-design-system:schema:token-map:1.0.0\",\"title\":\"Global Design System Token Map\",\"description\":\"Canonical token accounting with collection, mode, alias and CSS emission status.\",\"version\":\"1.0.0\",\"type\":\"object\",\"required\":[\"schemaVersion\",\"source\",\"stats\",\"collections\",\"tokens\"],\"properties\":{\"schemaVersion\":{\"type\":\"string\",\"const\":\"1.0.0\"},\"source\":{\"type\":\"object\",\"required\":[\"type\",\"fileName\"],\"properties\":{\"type\":{\"type\":\"string\",\"enum\":[\"figma\"]},\"fileName\":{\"type\":\"string\",\"minLength\":1}}},\"stats\":{\"type\":\"object\",\"required\":[\"sourceTokens\",\"aliasTokens\",\"modeValues\",\"cssVariables\",\"notEmitted\",\"ambiguousValues\"],\"properties\":{\"sourceTokens\":{\"type\":\"integer\",\"minimum\":0},\"aliasTokens\":{\"type\":\"integer\",\"minimum\":0},\"modeValues\":{\"type\":\"object\",\"required\":[\"total\",\"resolved\",\"unresolved\",\"circular\",\"invalid\"],\"properties\":{\"total\":{\"type\":\"integer\",\"minimum\":0},\"resolved\":{\"type\":\"integer\",\"minimum\":0},\"unresolved\":{\"type\":\"integer\",\"minimum\":0},\"circular\":{\"type\":\"integer\",\"minimum\":0},\"invalid\":{\"type\":\"integer\",\"minimum\":0}}},\"cssVariables\":{\"type\":\"integer\",\"minimum\":0},\"notEmitted\":{\"type\":\"integer\",\"minimum\":0},\"ambiguousValues\":{\"type\":\"integer\",\"minimum\":0}}},\"collections\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"required\":[\"name\",\"defaultMode\",\"modes\"],\"properties\":{\"id\":{\"type\":[\"string\",\"null\"]},\"name\":{\"type\":\"string\",\"minLength\":1},\"defaultMode\":{\"type\":\"string\",\"minLength\":1},\"modes\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"required\":[\"name\",\"status\"],\"properties\":{\"name\":{\"type\":\"string\",\"minLength\":1},\"id\":{\"type\":[\"string\",\"null\"]},\"theme\":{\"type\":[\"string\",\"null\"]},\"status\":{\"type\":\"string\",\"enum\":[\"mapped\"]}}}}}}},\"tokens\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"required\":[\"id\",\"figmaId\",\"name\",\"type\",\"collection\",\"cssVar\",\"cssEmitted\",\"status\",\"modes\"],\"properties\":{\"id\":{\"type\":\"string\",\"minLength\":1},\"figmaId\":{\"type\":\"string\",\"minLength\":1},\"name\":{\"type\":\"string\",\"minLength\":1},\"type\":{\"type\":\"string\",\"minLength\":1},\"collection\":{\"type\":\"string\"},\"collectionId\":{\"type\":[\"string\",\"null\"]},\"defaultMode\":{\"type\":[\"string\",\"null\"]},\"cssVar\":{\"type\":\"string\",\"pattern\":\"^--[a-z0-9-]+$\"},\"cssEmitted\":{\"type\":\"boolean\"},\"role\":{\"type\":\"string\"},\"roleStatus\":{\"type\":\"string\",\"enum\":[\"observed\",\"inferred\"]},\"origin\":{\"type\":\"string\",\"enum\":[\"selection\",\"dependency\"]},\"requiredBy\":{\"type\":\"array\",\"items\":{\"type\":\"string\"}},\"usedBy\":{\"type\":\"array\",\"items\":{\"type\":\"string\"}},\"status\":{\"type\":\"string\",\"enum\":[\"resolved\",\"unresolved\"]},\"modes\":{\"type\":\"object\"}}}}},\"additionalProperties\":true},\"validation-report.schema.json\":{\"$schema\":\"https://json-schema.org/draft/2020-12/schema\",\"$id\":\"urn:global-design-system:schema:validation-report:1.0.0\",\"title\":\"Global Design System Validation Report\",\"description\":\"Structured source findings, weighted dimensions and package-quality findings.\",\"version\":\"1.0.0\",\"type\":\"object\",\"required\":[\"issues\",\"dims\",\"overall\",\"errors\",\"warnings\",\"info\",\"packageQuality\",\"packageFindings\",\"packageErrorCount\",\"packageWarningCount\"],\"properties\":{\"issues\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"required\":[\"code\",\"severity\",\"entityId\",\"message\",\"recovery\"],\"properties\":{\"code\":{\"type\":\"string\",\"minLength\":1},\"severity\":{\"type\":\"string\",\"enum\":[\"error\",\"warning\",\"info\"]},\"entityId\":{\"type\":\"string\"},\"message\":{\"type\":\"string\",\"minLength\":1},\"recovery\":{\"type\":\"string\",\"minLength\":1}}}},\"dims\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"required\":[\"name\",\"w\",\"score\",\"basis\"],\"properties\":{\"name\":{\"type\":\"string\"},\"w\":{\"type\":\"number\",\"minimum\":0},\"score\":{\"type\":\"number\",\"minimum\":0},\"basis\":{\"type\":\"string\"}}}},\"overall\":{\"type\":[\"number\",\"null\"]},\"errors\":{\"type\":\"integer\",\"minimum\":0},\"warnings\":{\"type\":\"integer\",\"minimum\":0},\"info\":{\"type\":\"integer\",\"minimum\":0},\"packageQuality\":{\"type\":\"integer\",\"minimum\":0},\"packageErrorCount\":{\"type\":\"integer\",\"minimum\":0},\"packageWarningCount\":{\"type\":\"integer\",\"minimum\":0},\"packageFindings\":{\"type\":\"array\",\"items\":{\"type\":\"object\",\"required\":[\"code\",\"severity\",\"file\",\"location\",\"message\",\"recovery\"],\"properties\":{\"severity\":{\"type\":\"string\",\"enum\":[\"error\",\"warning\",\"info\"]},\"file\":{\"type\":\"string\",\"minLength\":1},\"location\":{\"type\":\"string\"}}}}},\"additionalProperties\":true}};\nconst TEXT = /\\.(?:md|html|css|json|mjs)$/i;\n\nfunction finding(code, severity, file, location, message) {\n  return { code, severity, file, location: location || 'root', message };\n}\n\nfunction kindOf(value) {\n  if (value === null) return 'null';\n  if (Array.isArray(value)) return 'array';\n  if (Number.isInteger(value)) return 'integer';\n  return typeof value;\n}\n\nfunction equalJson(a, b) {\n  return JSON.stringify(a) === JSON.stringify(b);\n}\n\nfunction nameHash(value) {\n  let hash = 2166136261;\n  for (let i = 0; i < value.length; i++) { hash ^= value.charCodeAt(i); hash = Math.imul(hash, 16777619); }\n  return (hash >>> 0).toString(36);\n}\n\nfunction contentFingerprint(value) {\n  const text = String(value || '');\n  return 'fnv1a32-dual:' + nameHash(text) + '-' + nameHash('\\u0000' + text) + '-' + text.length.toString(36);\n}\n\nexport function validateSchema(schema, value, at = '$', out = []) {\n  if (!schema || typeof schema !== 'object') return out;\n  const actual = kindOf(value), types = schema.type === undefined ? [] : [].concat(schema.type);\n  if (types.length && !types.some(t => t === actual || (t === 'number' && actual === 'integer'))) {\n    out.push({ path: at, message: 'expected ' + types.join('|') + ', got ' + actual });\n    return out;\n  }\n  if (schema.const !== undefined && !equalJson(schema.const, value)) out.push({ path: at, message: 'must equal ' + JSON.stringify(schema.const) });\n  if (Array.isArray(schema.enum) && !schema.enum.some(x => equalJson(x, value))) out.push({ path: at, message: 'is not one of ' + JSON.stringify(schema.enum) });\n  if (actual === 'string') {\n    if (schema.minLength !== undefined && value.length < schema.minLength) out.push({ path: at, message: 'is shorter than ' + schema.minLength });\n    if (schema.pattern && !(new RegExp(schema.pattern).test(value))) out.push({ path: at, message: 'does not match ' + schema.pattern });\n  }\n  if (actual === 'integer' || actual === 'number') {\n    if (schema.minimum !== undefined && value < schema.minimum) out.push({ path: at, message: 'is less than ' + schema.minimum });\n  }\n  if (actual === 'array') {\n    if (schema.minItems !== undefined && value.length < schema.minItems) out.push({ path: at, message: 'has fewer than ' + schema.minItems + ' item(s)' });\n    if (schema.items) value.forEach((item, i) => validateSchema(schema.items, item, at + '[' + i + ']', out));\n  }\n  if (actual === 'object') {\n    (schema.required || []).forEach(key => { if (!Object.prototype.hasOwnProperty.call(value, key)) out.push({ path: at, message: 'is missing required ' + key }); });\n    Object.entries(schema.properties || {}).forEach(([key, sub]) => { if (Object.prototype.hasOwnProperty.call(value, key)) validateSchema(sub, value[key], at + '.' + key, out); });\n  }\n  return out;\n}\n\nfunction readPackage(root) {\n  const files = new Map();\n  const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).forEach(entry => {\n    const full = path.join(dir, entry.name), rel = path.relative(root, full).split(path.sep).join('/');\n    if (entry.isDirectory()) walk(full);\n    else if (entry.isFile()) files.set(rel, TEXT.test(rel) ? fs.readFileSync(full, 'utf8') : null);\n  });\n  walk(root);\n  return files;\n}\n\nfunction resolveLocal(from, raw) {\n  let value = String(raw || '').trim();\n  if (!value || /^(?:[a-z][a-z0-9+.-]*:|\\/\\/)/i.test(value)) return null;\n  const hash = value.indexOf('#'), anchor = hash >= 0 ? value.slice(hash + 1) : '';\n  value = value.slice(0, hash >= 0 ? hash : undefined).split('?')[0];\n  if (!value && anchor) return { path: from, anchor };\n  try { value = decodeURIComponent(value); } catch { return { invalid: true, anchor }; }\n  const parts = (value.startsWith('/') ? [] : from.split('/').slice(0, -1)).concat(value.split('/')), normalized = [];\n  for (const part of parts) {\n    if (!part || part === '.') continue;\n    if (part === '..') { if (!normalized.length) return { invalid: true, anchor }; normalized.pop(); }\n    else normalized.push(part);\n  }\n  return { path: normalized.join('/'), anchor };\n}\n\nfunction anchorOf(value) {\n  return String(value).toLowerCase().replace(/[^\\p{L}\\p{N}]+/gu, '-').replace(/^-|-$/g, '');\n}\n\nfunction checkReference(files, from, raw, location, out) {\n  const target = resolveLocal(from, raw);\n  if (!target) return;\n  if (target.invalid) { out.push(finding('VERIFY_INVALID_REFERENCE', 'error', from, location, 'Invalid package-relative reference \"' + raw + '\".')); return; }\n  const targetPath = target.path || from, content = files.get(targetPath);\n  if (!files.has(targetPath)) { out.push(finding('VERIFY_BROKEN_REFERENCE', 'error', from, location, 'Target \"' + raw + '\" does not exist.')); return; }\n  if (!target.anchor || typeof content !== 'string') return;\n  const anchor = decodeURIComponent(target.anchor), found = /\\.md$/i.test(targetPath)\n    ? (content.match(/^#{1,6}\\s+.+$/gm) || []).some(h => anchorOf(h.replace(/^#{1,6}\\s+/, '')) === anchor)\n    : new RegExp('\\\\bid=[\"\\\\\\']' + anchor.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&') + '[\"\\\\\\']').test(content);\n  if (!found) out.push(finding('VERIFY_BROKEN_ANCHOR', 'error', from, location, 'Anchor \"' + anchor + '\" does not exist in ' + targetPath + '.'));\n}\n\nexport function verifyPackage(packageDir) {\n  const root = path.resolve(packageDir);\n  if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) throw new Error('Package directory does not exist: ' + root);\n  const files = readPackage(root), findings = [], parsed = {};\n  ['SKILL.md', 'design.md', 'tokens.css'].forEach(name => { if (!files.has(name)) findings.push(finding('VERIFY_REQUIRED_FILE', 'error', name, 'root', 'Required package file is missing.')); });\n\n  const schemaFor = {\n    'agent/context.json': 'agent-context.schema.json',\n    'manifest.json': 'manifest.schema.json',\n    'metadata/token-map.json': 'token-map.schema.json',\n    'components/index.json': 'components-index.schema.json',\n    'reference/index.json': 'reference-index.schema.json',\n    'metadata.json': 'metadata.schema.json',\n    'validation-report.json': 'validation-report.schema.json',\n    'icons.json': 'icons.schema.json'\n  };\n  Object.entries(schemaFor).forEach(([file, schemaName]) => {\n    if (!files.has(file)) return;\n    try { parsed[file] = JSON.parse(files.get(file)); }\n    catch (e) { findings.push(finding('VERIFY_JSON_INVALID', 'error', file, 'root', e.message)); return; }\n    try {\n      const schema = EMBEDDED_SCHEMAS[schemaName];\n      validateSchema(schema, parsed[file]).forEach(e => findings.push(finding('VERIFY_SCHEMA_INVALID', 'error', file, e.path, e.message)));\n    } catch (e) {\n      findings.push(finding('VERIFY_SCHEMA_UNREADABLE', 'error', file, 'root', 'Could not load ' + schemaName + ': ' + e.message));\n    }\n  });\n\n  files.forEach((content, file) => {\n    if (content === null) return;\n    if (/\\.md$/i.test(file)) {\n      const re = /!?\\[[^\\]]*\\]\\(\\s*(?:<([^>]+)>|([^\\s)]+))(?:\\s+[^)]*)?\\)/g, at = () => 'line ' + content.slice(0, re.lastIndex).split('\\n').length;\n      let m; while ((m = re.exec(content))) checkReference(files, file, m[1] || m[2], at(), findings);\n    }\n    if (/\\.html$/i.test(file)) {\n      const re = /\\b(href|src|data-go)\\s*=\\s*[\"']([^\"']+)[\"']/g, at = () => 'line ' + content.slice(0, re.lastIndex).split('\\n').length;\n      const ref = (parsed['reference/index.json']?.entries || []).find(r => r.file === file);\n      const unresolved = new Set((ref?.links || []).filter(l => l.status === 'unresolved-in-package').map(l => l.destinationId));\n      let m; while ((m = re.exec(content))) { if (m[1] === 'data-go' && unresolved.has(m[2])) continue; checkReference(files, file, m[2], at(), findings); }\n      if (file.startsWith('reference/') && /<script\\b/i.test(content)) findings.push(finding('VERIFY_REFERENCE_SCRIPT', 'error', file, 'root', 'A standalone reference must not contain a script.'));\n    }\n    if (/\\.(?:css|html)$/i.test(file)) {\n      const re = /url\\(\\s*(['\"]?)([^)'\"\\s]+)\\1\\s*\\)/g, at = () => 'line ' + content.slice(0, re.lastIndex).split('\\n').length;\n      let m; while ((m = re.exec(content))) checkReference(files, file, m[2], at(), findings);\n      const im = /@\u0069mport\\s+(?:url\\()?\\s*[\"']([^\"']+)[\"']/g; while ((m = im.exec(content))) checkReference(files, file, m[1], 'line ' + content.slice(0, im.lastIndex).split('\\n').length, findings);\n    }\n    if (/\\.css$/i.test(file)) {\n      const opens = (content.match(/\\{/g) || []).length, closes = (content.match(/\\}/g) || []).length;\n      if (opens !== closes) findings.push(finding('VERIFY_CSS_BLOCK', 'error', file, 'root', 'CSS has ' + opens + ' opening and ' + closes + ' closing braces.'));\n    }\n  });\n\n  // A definition in an unrelated HTML file cannot style the current document.\n  const stripComments = css => css.replace(/\\/\\*[\\s\\S]*?\\*\\//g, '');\n  const definitions = css => new Set(stripComments(css).match(/--[\\w-]+(?=\\s*:)/g) || []);\n  const canonical = definitions(files.get('tokens.css') || '');\n  files.forEach((content, file) => {\n    if (typeof content !== 'string' || !/^(?:components\\.css|tokens\\.css|(?:components|reference)\\/.*\\.html)$/.test(file)) return;\n    const css = stripComments(content), local = definitions(css);\n    const shared = file === 'components.css' || /<link\\b[^>]*href=[\"']\\.\\.\\/tokens\\.css[\"']/i.test(css);\n    const missing = new Set();\n    for (const [, name] of css.matchAll(/var\\(\\s*(--[\\w-]+)/g)) {\n      if (!local.has(name) && !(shared && canonical.has(name))) missing.add(name);\n    }\n    for (const name of missing) findings.push(finding('VERIFY_CSS_TOKEN_UNDEFINED', 'error', file, 'styles', name + ' is unavailable to this document.'));\n    if (file.startsWith('components/') && (!shared || !css.includes('href=\"../components.css\"'))) findings.push(finding('VERIFY_COMPONENT_STYLESHEET', 'error', file, 'head', 'Component preview requires both stylesheets.'));\n  });\n  const manifest = parsed['manifest.json'], tokenMap = parsed['metadata/token-map.json'], index = parsed['components/index.json'], referenceIndex = parsed['reference/index.json'], report = parsed['validation-report.json'], metadata = parsed['metadata.json'];\n  if (manifest && manifest.validation && manifest.validation.errorCount > 0) findings.push(finding('VERIFY_PACKAGE_BLOCKED', 'error', 'manifest.json', 'validation', 'The exported manifest reports ' + manifest.validation.errorCount + ' source/package errors. Resolve the affected design evidence before claiming compliance.'));\n  const context = parsed['agent/context.json'];\n  if (context) {\n    if (context.readiness && context.readiness.status === 'blocked' && !(manifest && manifest.validation && manifest.validation.errorCount > 0)) findings.push(finding('VERIFY_PACKAGE_BLOCKED', 'error', 'agent/context.json', 'readiness', 'The agent preflight reports unavailable design evidence.'));\n    const resources = Array.isArray(context.resources) ? context.resources : [];\n    ['AGENTS.md', 'SKILL.md', ...resources].forEach(file => { if (!files.has(file)) findings.push(finding('VERIFY_REQUIRED_FILE', 'error', file, 'agent/context.json', 'The agent package resource is missing.')); });\n    if (Array.isArray(context.references)) context.references.forEach(ref => { if (ref && ref.file && !files.has(ref.file)) findings.push(finding('VERIFY_REFERENCE_FILE', 'error', 'agent/context.json', 'references', 'Reference catalog file is missing: ' + ref.file)); });\n    if (Array.isArray(context.components)) context.components.forEach(family => { if (family && Array.isArray(family.variants)) family.variants.forEach(v => { if (v && v.file && !files.has(v.file)) findings.push(finding('VERIFY_COMPONENT_FILE', 'error', 'agent/context.json', 'components', 'Component catalog file is missing: ' + v.file)); }); });\n  }\n  if (manifest && tokenMap) {\n    if (manifest.inventory.tokens !== tokenMap.stats.sourceTokens) findings.push(finding('VERIFY_TOKEN_COUNT', 'error', 'manifest.json', 'inventory.tokens', 'Manifest token count differs from token-map sourceTokens.'));\n    if (!equalJson(manifest.stats.tokens, tokenMap.stats)) findings.push(finding('VERIFY_TOKEN_STATS', 'error', 'manifest.json', 'stats.tokens', 'Manifest token statistics differ from token-map statistics.'));\n  }\n  if (manifest && index) {\n    if (manifest.inventory.componentVariants !== index.components.length || manifest.inventory.components !== index.graph.families.length) findings.push(finding('VERIFY_COMPONENT_COUNT', 'error', 'manifest.json', 'inventory', 'Manifest component counts differ from the component index.'));\n    const referenceCount = referenceIndex ? referenceIndex.entries.length : index.references && index.references.stats ? index.references.stats.references : 0;\n    if (manifest.inventory.references !== referenceCount || manifest.inventory.patterns !== index.patterns.stats.patterns) findings.push(finding('VERIFY_REFERENCE_COUNT', 'error', 'manifest.json', 'inventory', 'Manifest reference or pattern count differs from the reference index.'));\n    if (!equalJson(manifest.stats.patterns, index.patterns.stats) || !equalJson(manifest.stats.references, index.references.stats)) findings.push(finding('VERIFY_SHARED_STATS', 'error', 'manifest.json', 'stats', 'Manifest and index statistics were not generated from the same calculation.'));\n    if (index.coverage.exportedVariants !== index.components.length || index.coverage.failedVariants !== index.failed.length) findings.push(finding('VERIFY_COMPONENT_COVERAGE', 'error', 'components/index.json', 'coverage', 'Component coverage does not match exported and failed rows.'));\n    if (index.graph.stats.exportedVariants !== index.components.length || index.graph.stats.failedVariants !== index.failed.length) findings.push(finding('VERIFY_GRAPH_STATS', 'error', 'components/index.json', 'graph.stats', 'Graph statistics disagree with component rows.'));\n    if (index.patterns.stats.references !== index.patterns.patterns.reduce((n, p) => n + p.occurrences.length, 0)) findings.push(finding('VERIFY_PATTERN_COUNT', 'error', 'components/index.json', 'patterns.stats', 'Pattern statistics do not match their occurrence evidence.'));\n    index.components.forEach(row => { if (row.file && !files.has(row.file)) findings.push(finding('VERIFY_COMPONENT_FILE', 'error', 'components/index.json', 'components.' + row.id, 'Component HTML is missing: ' + row.file)); });\n    index.patterns.patterns.forEach(p => p.occurrences.forEach(o => { if (!files.has(o.file)) findings.push(finding('VERIFY_PATTERN_EVIDENCE', 'error', 'components/index.json', 'patterns.' + p.id, 'Pattern evidence file is missing: ' + o.file)); }));\n    const pointer = index.references;\n    if (pointer) {\n      if ((referenceIndex || (manifest && manifest.inventory.references > 0) || pointer.index) && pointer.index !== 'reference/index.json') findings.push(finding('VERIFY_REFERENCE_INDEX_PATH', 'error', 'components/index.json', 'references.index', 'Reference index must point to reference/index.json.'));\n      if (referenceIndex && !equalJson(pointer.stats, referenceIndex.stats)) findings.push(finding('VERIFY_REFERENCE_INDEX_STATS', 'error', 'components/index.json', 'references.stats', 'Reference pointer statistics differ from reference/index.json.'));\n    }\n  }\n  if (referenceIndex) {\n    if (manifest && manifest.inventory.references !== referenceIndex.entries.length) findings.push(finding('VERIFY_REFERENCE_COUNT', 'error', 'reference/index.json', 'entries', 'Manifest reference count differs from the Reference Index.'));\n    referenceIndex.entries.forEach(e => {\n      if (!files.has(e.file)) findings.push(finding('VERIFY_REFERENCE_FILE', 'error', 'reference/index.json', 'entries.' + e.id, 'Reference HTML is missing: ' + e.file));\n      if (!(referenceIndex.classification.sourceEvidence || []).includes(e.file)) findings.push(finding('VERIFY_REFERENCE_CLASSIFICATION', 'error', 'reference/index.json', 'classification.sourceEvidence', 'Reference HTML is missing from source-evidence classification: ' + e.file));\n      (e.links || []).forEach(link => {\n        if (link.status === 'resolved' && !files.has(link.file)) findings.push(finding('VERIFY_REFERENCE_LINK', 'error', 'reference/index.json', 'entries.' + e.id + '.links', 'Resolved link target is missing: ' + link.file));\n        if (link.status !== 'resolved' && link.file) findings.push(finding('VERIFY_REFERENCE_LINK', 'error', 'reference/index.json', 'entries.' + e.id + '.links', 'An unresolved link claims a target file.'));\n      });\n    });\n    if (referenceIndex.cssMode.active) {\n      if (!files.has('tokens.css')) findings.push(finding('VERIFY_SHARED_CSS', 'error', 'reference/index.json', 'cssMode', 'Shared Reference mode requires tokens.css.'));\n      referenceIndex.entries.forEach(entry => { const html = files.get(entry.file); if (typeof html === 'string' && !html.includes('href=\"../tokens.css\"')) findings.push(finding('VERIFY_SHARED_CSS', 'error', entry.file, 'head', 'Shared Reference does not link ../tokens.css.')); });\n    } else {\n      referenceIndex.entries.forEach(entry => { const html = files.get(entry.file); if (typeof html === 'string' && html.includes('href=\"../tokens.css\"')) findings.push(finding('VERIFY_STANDALONE_CSS', 'error', entry.file, 'head', 'Standalone Reference unexpectedly links shared tokens.css.')); });\n    }\n  }\n  if (manifest) {\n    if (!files.has(manifest.validation.reportPath)) findings.push(finding('VERIFY_VALIDATION_REPORT', 'error', 'manifest.json', 'validation.reportPath', 'Validation report is missing.'));\n    if (report && (manifest.validation.errorCount !== report.errors + report.packageErrorCount || manifest.validation.warningCount !== report.warnings + report.packageWarningCount)) findings.push(finding('VERIFY_VALIDATION_COUNTS', 'error', 'manifest.json', 'validation', 'Manifest validation counts differ from the complete validation report.'));\n    if (manifest.source.fileKeyStatus === 'available' ? !manifest.source.fileKey : !!manifest.source.fileKey) findings.push(finding('VERIFY_SOURCE_ID', 'error', 'manifest.json', 'source', 'source.fileKey and source.fileKeyStatus disagree.'));\n    if (metadata && metadata.generatorVersion !== manifest.generatorVersion) findings.push(finding('VERIFY_GENERATOR_VERSION', 'error', 'manifest.json', 'generatorVersion', 'Manifest and metadata generator versions differ.'));\n    (manifest.dependencies && manifest.dependencies.bundledAssets || []).forEach(asset => { if (!files.has(asset.path)) findings.push(finding('VERIFY_MANIFEST_ASSET', 'error', 'manifest.json', 'dependencies.bundledAssets', 'Bundled asset is missing: ' + asset.path)); });\n    if (manifest.outputs && Array.isArray(manifest.outputs.files)) {\n      const listed = new Map(manifest.outputs.files.map(file => [file.path, file])), excluded = new Set((manifest.outputs.excluded || []).map(file => file.path));\n      manifest.outputs.files.forEach(file => {\n        if (!files.has(file.path)) { findings.push(finding('VERIFY_OUTPUT_MISSING', 'error', 'manifest.json', 'outputs.files.' + file.path, 'Fingerprinted output is missing: ' + file.path)); return; }\n        const content = files.get(file.path);\n        if (file.binary) return;\n        if (typeof content !== 'string' || content.length !== file.length || contentFingerprint(content) !== file.fingerprint) findings.push(finding('VERIFY_OUTPUT_FINGERPRINT', 'error', 'manifest.json', 'outputs.files.' + file.path, 'Output content does not match its recorded fingerprint.'));\n      });\n      files.forEach((_, file) => { if (!listed.has(file) && !excluded.has(file)) findings.push(finding('VERIFY_UNEXPECTED_FILE', 'warning', file, 'root', 'File is not declared in manifest.outputs.')); });\n    }\n  }\n  return { mode: 'package', root, files: files.size, errors: findings.filter(f => f.severity === 'error').length, warnings: findings.filter(f => f.severity === 'warning').length, findings };\n}\n\nconst COLOR_LITERAL = /#[0-9a-f]{3,8}\\b|\\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\\(|\\b(?:black|white|red|blue|green|gray|grey|yellow|orange|purple|pink|brown|cyan|magenta)\\b/i;\nconst LENGTH_LITERAL = /(?<![\\w-])-?\\d*\\.?\\d+(?:px|rem|em|%|pt|pc|vw|vh|vmin|vmax|ch|ex)\\b/gi;\nconst ASSET_EXT = /\\.(?:png|jpe?g|gif|webp|svg|avif|ico|woff2?|ttf|otf|eot|mp4|webm|pdf)$/i;\nconst CSS_WIDE = /^(?:inherit|initial|unset|revert|revert-layer)$/i;\n\nfunction lineAt(content, index) {\n  const before = String(content).slice(0, Math.max(0, index));\n  return 'line ' + before.split('\\n').length + ', column ' + (index - before.lastIndexOf('\\n'));\n}\n\nfunction addUiFinding(out, seen, code, file, location, message) {\n  const key = [code, file, location, message].join('|');\n  if (seen.has(key)) return;\n  seen.add(key); out.push(finding(code, 'error', file, location, message));\n}\n\nfunction scanCssDeclarations(content, file, base, state, add) {\n  const masked = String(content).replace(/\\/\\*[\\s\\S]*?\\*\\//g, m => ' '.repeat(m.length));\n  const blocks = /([^{}]+)\\{([^{}]*)\\}/g;\n  let block;\n  while ((block = blocks.exec(masked))) {\n    const body = block[2], start = base + block.index + block[0].indexOf(body);\n    const declarations = /([-\\w]+)\\s*:\\s*([^;]+)/g;\n    let declaration;\n    while ((declaration = declarations.exec(body))) {\n      const property = declaration[1].toLowerCase(), value = declaration[2].trim(), location = lineAt(state.full[file], start + declaration.index + declaration[0].indexOf(declaration[2]));\n      state.declarations++;\n      scanDeclaration(property, value, file, location, state, add);\n    }\n  }\n}\n\nfunction scanDeclaration(property, value, file, location, state, add) {\n  if (property.startsWith('--')) {\n    state.localTokens.add(property);\n    if (state.strict) add(state.tokens.has(property) ? 'UI_TOKEN_REDEFINED' : 'UI_TOKEN_UNAPPROVED', file, location, 'Custom property ' + property + ' is declared outside the unchanged design-system stylesheets.');\n  }\n  const stripped = value.replace(/var\\([^)]*\\)/g, ' ');\n  const pure = stripped.trim(), hasLength = value => (value.match(LENGTH_LITERAL) || []).length > 0;\n  const custom = property.startsWith('--') ? property.slice(2) : '';\n  const isColor = !custom && /^(?:color|background(?:-color)?|(?:border(?:-(?:top|right|bottom|left|inline|block))?(?:-(?:color|start|end))?)|outline|text-decoration|caret-color|fill|stroke)$/.test(property);\n  const isSpacing = !custom && /^(?:margin|padding)(?:-(?:top|right|bottom|left|inline|block)(?:-(?:start|end))?)?$|^(?:gap|row-gap|column-gap|border-radius|border-(?:top-left|top-right|bottom-left|bottom-right)-radius|inset|top|right|bottom|left|border(?:-(?:top|right|bottom|left))?(?:-width)?)$/.test(property);\n  const isFont = !custom && /^(?:font-size|font-weight|line-height|letter-spacing|word-spacing|font-family)$/.test(property);\n  const isShadow = !custom && /^(?:box-shadow|text-shadow)$/.test(property);\n  if (custom) {\n    if (/font|text|letter|line/i.test(custom) && (hasLength(pure) || /(?:^|\\s)\\d+(?:\\.\\d+)?(?:\\s|$)/.test(pure))) add('UI_LITERAL_FONT', file, location, 'Custom property --' + custom + ' contains a literal typography value. Use a package typography token.');\n    else if (/shadow/i.test(custom) && /(?:\\d|#)/.test(pure)) add('UI_LITERAL_SHADOW', file, location, 'Custom property --' + custom + ' contains a literal shadow. Use a shadow token.');\n    else if (COLOR_LITERAL.test(pure)) add('UI_LITERAL_COLOR', file, location, 'Custom property --' + custom + ' contains a literal color. Use a package color token.');\n    else if (hasLength(pure)) add('UI_LITERAL_SPACING', file, location, 'Custom property --' + custom + ' contains a literal size or spacing value. Use a package token.');\n    return;\n  }\n  const colorValue = pure.replace(/url\\([^)]*\\)/gi, ' ');\n  if (isColor && !CSS_WIDE.test(value) && !/^(?:transparent|currentcolor|none)$/i.test(value) && COLOR_LITERAL.test(colorValue)) add('UI_LITERAL_COLOR', file, location, 'Literal color in ' + property + '. Use var(--token) from the package.');\n  if (isSpacing && !CSS_WIDE.test(value)) {\n    const lengths = pure.match(LENGTH_LITERAL) || [];\n    if (lengths.some(x => Number.parseFloat(x) !== 0)) add('UI_LITERAL_SPACING', file, location, 'Literal spacing or size in ' + property + '. Use a spacing, radius or border token.');\n  }\n  if (isFont && !CSS_WIDE.test(value)) {\n    const literal = hasLength(pure) || (property === 'font-weight' && /\\b\\d{2,3}\\b/.test(pure)) || (property === 'line-height' && /\\b\\d+(?:\\.\\d+)?\\b/.test(pure)) || (property === 'font-family' && pure && !/^var\\(/.test(value));\n    if (literal) add('UI_LITERAL_FONT', file, location, 'Literal typography in ' + property + '. Use a .text-* class or typography token.');\n  }\n  if (isShadow && !/^(?:none|inherit|initial|unset)$/i.test(value) && /(?:\\d|#)/.test(pure)) add('UI_LITERAL_SHADOW', file, location, 'Literal shadow in ' + property + '. Use a package shadow token.');\n}\n\nfunction verifyUiAssets(raw, file, state, add, htmlAttr) {\n  const target = resolveLocal(file, raw);\n  if (!target) return;\n  if (target.invalid || (!target.path && !target.anchor)) { add('UI_ASSET_MISSING', file, lineAt(state.full[file], Math.max(0, state.full[file].indexOf(raw))), 'Invalid local path \"' + raw + '\".'); return; }\n  const targetPath = target.path || file;\n  if (!state.available.has(targetPath)) add(htmlAttr === 'href' && !ASSET_EXT.test(targetPath) ? 'UI_LOCAL_REFERENCE' : 'UI_ASSET_MISSING', file, lineAt(state.full[file], Math.max(0, state.full[file].indexOf(raw))), 'Local target \"' + raw + '\" does not exist in the UI or package.');\n}\n\nexport function verifyUI(uiDir, packageDir, options = {}) {\n  const root = path.resolve(uiDir), packageRoot = path.resolve(packageDir || '');\n  if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) throw new Error('UI directory does not exist: ' + root);\n  if (!fs.existsSync(packageRoot) || !fs.statSync(packageRoot).isDirectory()) throw new Error('Package directory does not exist: ' + packageRoot);\n  const uiFiles = readPackage(root), packageFiles = readPackage(packageRoot), findings = [], seen = new Set();\n  const add = (code, file, location, message) => addUiFinding(findings, seen, code, file, location, message);\n  const available = new Set([...uiFiles.keys(), ...packageFiles.keys()]);\n  const tokensCss = packageFiles.get('tokens.css'), packageTokens = new Set((tokensCss || '').replace(/\\/\\*[\\s\\S]*?\\*\\//g, '').match(/--[\\w-]+(?=\\s*:)/g) || []);\n  const allowedThemes = new Set(((tokensCss || '').match(/\\[data-theme=[\"']([^\"']+)[\"']\\]/g) || []).map(x => x.replace(/^\\[data-theme=[\"']|[\"']\\]$/g, '')));\n  if (!tokensCss) add('UI_PACKAGE_CONTEXT_MISSING', 'tokens.css', 'root', 'UI verification requires the package tokens.css.');\n  let index = null;\n  if (packageFiles.has('components/index.json')) {\n    try { index = JSON.parse(packageFiles.get('components/index.json')); }\n    catch (e) { add('UI_PACKAGE_INVALID', 'components/index.json', 'root', 'Component index is invalid JSON: ' + e.message); }\n  }\n  const families = new Map(), variants = new Map(), familyNames = new Map();\n  if (index && Array.isArray(index.graph && index.graph.families)) index.graph.families.forEach(family => {\n    families.set(family.id, family); familyNames.set(family.name, family);\n    (family.variants || []).forEach(variant => { if (variant.id && variant.status === 'exported') variants.set(variant.id, { variant, family }); });\n  });\n  const state = { full: {}, uiFiles, packageFiles, available, tokens: new Set([...packageTokens]), localTokens: new Set(), allowedThemes, families, variants, familyNames, index, declarations: 0, componentMarkers: 0, html: 0, css: 0, strict: options.strict === true };\n  const canonicalCss = new Set(['tokens.css', 'components.css'].map(p => packageFiles.get(p)).filter(Boolean).map(s => s.replace(/\\r\\n/g, '\\n')));\n  const usedTokens = new Set();\n  const htmlFiles = [...uiFiles.keys()].filter(f => /\\.html?$/i.test(f));\n  if (!htmlFiles.length) add('UI_SOURCE_MISSING', '.', 'root', 'No HTML files were found in the UI directory.');\n  [...uiFiles.entries()].forEach(([file, content]) => { if (content !== null) state.full[file] = content; });\n\n  [...uiFiles.entries()].forEach(([file, content]) => {\n    if (content === null) return;\n    if (/\\.css$/i.test(file)) {\n      state.css++;\n      const opens = (content.match(/\\{/g) || []).length, closes = (content.match(/\\}/g) || []).length;\n      if (opens !== closes) add('UI_CSS_MALFORMED', file, 'root', 'CSS has ' + opens + ' opening and ' + closes + ' closing braces.');\n      if (!state.strict || !canonicalCss.has(content.replace(/\\r\\n/g, '\\n'))) scanCssDeclarations(content, file, 0, state, add);\n      const re = /url\\(\\s*(['\"]?)([^)'\"\\s]+)\\1\\s*\\)/g;\n      let m; while ((m = re.exec(content))) verifyUiAssets(m[2], file, state, add, 'url');\n    }\n    if (/\\.html?$/i.test(file)) {\n      state.html++;\n      [...content.matchAll(/<style\\b[^>]*>([\\s\\S]*?)<\\/style>/gi)].forEach(m => {\n        const body = m[1], base = m.index + m[0].indexOf(body);\n        if ((body.match(/\\{/g) || []).length !== (body.match(/\\}/g) || []).length) add('UI_CSS_MALFORMED', file, lineAt(content, m.index), 'Inline style block has unbalanced braces.');\n        scanCssDeclarations(body, file, base, state, add);\n      });\n      const tags = /<([a-zA-Z][\\w:-]*)([^>]*)>/g;\n      let tag;\n      while ((tag = tags.exec(content))) {\n        const attrs = {};\n        const ar = /([:\\w-]+)(?:\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\s\"'=<>`]+)))?/g;\n        let a; while ((a = ar.exec(tag[2]))) attrs[a[1].toLowerCase()] = a[2] === undefined ? (a[3] === undefined ? a[4] : a[3]) : a[2];\n        if (attrs.style) scanCssDeclarations('{' + attrs.style + '}', file, tag.index, state, add);\n        ['src', 'href', 'poster'].forEach(name => { if (attrs[name] && !attrs[name].startsWith('#')) verifyUiAssets(attrs[name], file, state, add, name); });\n        ['fill', 'stroke', 'color', 'stop-color', 'flood-color', 'lighting-color'].forEach(name => { const value = attrs[name]; if (value && !/^(?:none|currentcolor|transparent|inherit|initial|unset)$/i.test(value) && COLOR_LITERAL.test(value.replace(/url\\([^)]*\\)/gi, ' '))) add('UI_LITERAL_COLOR', file, lineAt(content, tag.index), 'Literal color in the ' + name + ' attribute. Use var(--token) or currentColor.'); });\n        if (attrs['data-theme'] && !allowedThemes.has(attrs['data-theme'])) add('UI_MODE_UNSUPPORTED', file, lineAt(content, tag.index), 'Unsupported mode \"' + attrs['data-theme'] + '\". Package modes: ' + ([...allowedThemes].join(', ') || 'none') + '.');\n        const familyId = attrs['data-component-family-id'], familyName = attrs['data-component-family'], componentId = attrs['data-component-id'];\n        if (familyId || familyName || componentId) {\n          state.componentMarkers++;\n          if (!index) { add('UI_PACKAGE_CONTEXT_MISSING', file, lineAt(content, tag.index), 'A component marker cannot be checked without components/index.json.'); continue; }\n          const found = componentId && variants.get(componentId), family = familyId ? families.get(familyId) : familyName ? familyNames.get(familyName) : found && found.family;\n          if (!family) { add('UI_COMPONENT_UNKNOWN', file, lineAt(content, tag.index), 'Unknown component family \"' + (familyId || familyName || componentId) + '\".'); continue; }\n          if (componentId && !variants.has(componentId)) { add('UI_VARIANT_INVALID', file, lineAt(content, tag.index), 'Component variant \"' + componentId + '\" is not an exported variant.'); continue; }\n          if (found && found.family.id !== family.id) { add('UI_VARIANT_INVALID', file, lineAt(content, tag.index), 'Variant \"' + componentId + '\" does not belong to family \"' + family.name + '\".'); continue; }\n          const props = Object.entries(attrs).filter(([key]) => key.startsWith('data-variant-')).map(([key, value]) => [key.slice(13), value]);\n          const exported = family.variants.filter(v => v.status === 'exported'), axes = new Set();\n          exported.forEach(v => Object.keys(v.properties || {}).forEach(key => axes.add(key.toLowerCase())));\n          const unknown = props.filter(([axis]) => !axes.has(axis.toLowerCase()));\n          if (unknown.length) { add('UI_VARIANT_INVALID', file, lineAt(content, tag.index), 'Unknown variant axis \"' + unknown.map(x => x[0]).join(', ') + '\" for family \"' + family.name + '\".'); }\n          else if (props.length) {\n            const matches = exported.filter(v => props.every(([axis, value]) => Object.entries(v.properties || {}).some(([key, current]) => key.toLowerCase() === axis.toLowerCase() && String(current) === String(value))));\n            if (!matches.length) add('UI_VARIANT_INVALID', file, lineAt(content, tag.index), 'No exported \"' + family.name + '\" variant matches ' + props.map(x => x[0] + '=' + x[1]).join(', ') + '.');\n          }\n        }\n      }\n    }\n  });\n\n  [...uiFiles.entries()].forEach(([file, content]) => {\n    if (content === null || !/\\.(?:css|html?)$/i.test(file)) return;\n    if (state.strict && canonicalCss.has(content.replace(/\\r\\n/g, '\\n'))) return;\n    const vars = /var\\(\\s*(--[\\w-]+)/g;\n    let m; while ((m = vars.exec(content))) {\n      usedTokens.add(m[1]);\n      if (!state.tokens.has(m[1]) && (state.strict || !state.localTokens.has(m[1]))) add('UI_TOKEN_UNDEFINED', file, lineAt(content, m.index), 'Token ' + m[1] + ' is not defined in the allowed token registry.');\n    }\n  });\n  if (state.strict && variants.size && !state.componentMarkers) add('UI_COMPONENT_EVIDENCE_MISSING', '.', 'root', 'Exported components are available but the UI contains no component identity markers. Provide rendered HTML with reuse evidence or document why no component applies.');\n  const errors = findings.filter(f => f.severity === 'error').length, warnings = findings.filter(f => f.severity === 'warning').length;\n  return { mode: 'ui', root, packageRoot, files: uiFiles.size, strict: state.strict, metrics: { html: state.html, css: state.css, declarations: state.declarations, componentMarkers: state.componentMarkers, packageTokens: state.tokens.size, usedPackageTokens: [...usedTokens].filter(t => state.tokens.has(t)).sort(), usedOtherTokens: [...usedTokens].filter(t => !state.tokens.has(t)).sort() }, errors, warnings, findings, limitations: ['Static checks cannot prove visual similarity, usability or UX quality. Provide rendered HTML to inspect dynamically generated markup.'] };\n}\n\n// Read exported data only. Keep the answer focused on one task, even in a large library.\nexport function lookup(root, query) {\n  const read = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));\n  const catalog = read('agent/context.json');\n  const normalize = value => String(value || '').normalize('NFKC').toLowerCase()\n    .replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[\\s\\u200c]+/g, ' ').trim();\n  const q = normalize(query);\n  if (!q) throw new Error('Provide a screen, component, token or ID.');\n  function rank(...fields) {\n    const values = fields.map(normalize);\n    return values.includes(q) ? 2 : values.some(v => v.includes(q)) ? 1 : 0;\n  }\n  const candidates = [];\n  function add(kind, item, score) {\n    if (score) candidates.push({ kind, item, score });\n  }\n  for (const r of catalog.references) add('screen', r, rank(r.id, r.name, r.file, r.page, ...r.vars));\n  for (const f of catalog.components) {\n    const familyScore = rank(f.id, f.name);\n    for (const v of f.variants) add('variant', { familyId: f.id, family: f.name, ...v }, Math.max(familyScore, rank(v.id, v.name, v.file)));\n  }\n  if (catalog.detailIndexes.tokenMap) {\n    for (const t of read('metadata/token-map.json').tokens) {\n      add('token', { id: t.id, name: t.name, cssVar: t.cssVar, emitted: t.cssEmitted }, rank(t.id, t.name, t.cssVar));\n    }\n  }\n  candidates.sort((a, b) => b.score - a.score || Number(b.kind === 'token') - Number(a.kind === 'token'));\n  const matches = candidates.slice(0, 8).map(({ kind, item }) => ({ kind, ...item }));\n  const screens = new Set(matches.filter(m => m.kind === 'screen').map(m => m.id));\n  const bindings = [];\n  if (screens.size && catalog.detailIndexes.references) {\n    const variants = new Map();\n    for (const f of catalog.components) for (const v of f.variants) variants.set(v.id, v);\n    for (const r of read('reference/index.json').entries) {\n      if (!screens.has(r.id)) continue;\n      const seen = new Set();\n      for (const c of r.components) {\n        const key = JSON.stringify([c.familyId, c.id, c.variantProperties]);\n        if (seen.has(key)) continue;\n        seen.add(key);\n        const variant = variants.get(c.id);\n        bindings.push({ screen: r.id, familyId: c.familyId, variantId: c.id, properties: c.variantProperties, file: variant?.file || null, missingVars: variant?.missingVars || [] });\n      }\n    }\n  }\n  return { readiness: catalog.readiness, total: candidates.length, matches, bindings: bindings.slice(0, 32), omittedBindings: Math.max(0, bindings.length - 32) };\n}\n\nfunction main() {\n  const args = process.argv.slice(2), usage = 'Usage:\\n  node scripts/verify.mjs <package-dir> [--json]\\n  node scripts/verify.mjs package <package-dir> [--json]\\n  node scripts/verify.mjs ui <ui-dir> --package <package-dir> [--json]';\n  const flag = name => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null; };\n  const first = args[0];\n  let result;\n  try {\n    if (first === 'lookup') {\n      if (!args[1] || !args[2]) throw new Error('Usage: node scripts/verify.mjs lookup <package-dir> \"<query>\"');\n      console.log(JSON.stringify(lookup(args[1], args[2]), null, 2));\n      return;\n    }\n    if (first === 'ui') {\n      const ui = args[1], pkg = flag('--package');\n      if (!ui || ui.startsWith('--') || !pkg) { console.error(usage); process.exit(2); }\n      result = verifyUI(ui, pkg, { strict: args.includes('--strict') });\n    } else {\n      const target = first === 'package' ? args[1] : first;\n      if (!target || target.startsWith('--')) { console.error(usage); process.exit(2); }\n      result = verifyPackage(target);\n    }\n    if (args.includes('--json')) console.log(JSON.stringify(result, null, 2));\n    else {\n      console.log('Verified ' + result.mode + ' in ' + result.root + ' (' + result.files + ' files)');\n      console.log(result.errors + ' error(s), ' + result.warnings + ' warning(s)');\n      result.findings.forEach(f => console.log('[' + f.severity + '] ' + f.code + ' ' + f.file + ' (' + f.location + '): ' + f.message));\n    }\n    process.exit(result.errors ? 1 : 0);\n  } catch (e) {\n    console.error('verify failed: ' + e.message);\n    process.exit(2);\n  }\n}\n\nif (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(\u0069mport.meta.url)) main();\n";
// ===== Core =====
// Global Design System — one-way Figma -> design-system package exporter
// Flow: Discover -> Scope -> Sections -> Variables -> Components -> Dependencies -> Extract -> Review -> Generate
if (typeof figma !== 'undefined') {
  figma.showUI(__html__, { width: 920, height: 720 });
  figma.clientStorage.getAsync('ui-size').then(sz => { if (sz && sz.w && sz.h) { const s = uiSize(sz.w, sz.h); figma.ui.resize(s[0], s[1]); } });
}

const EXC = /(archive|old|draft|test|experiment|deprecated|legacy|temp|wip|sandbox)/i;
const REC = /(design system|foundation|token|component|ui kit|style|documentation|library|icon)/i;
const post = (type, data) => figma.ui.postMessage({ type, data });
const prog = (value, label) => post('progress', { value, label });
function uiSize(w, h) {
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, Math.round(Number(v) || lo)));
  return [clamp(w, 520, 1400), clamp(h, 420, 1400)];
}
const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'unnamed';
const hex = c => '#' + [c.r, c.g, c.b].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('').toUpperCase() +
  (c.a !== undefined && c.a < 1 ? Math.round(c.a * 255).toString(16).padStart(2, '0').toUpperCase() : '');
const rgb = h => { h = h.replace('#', ''); return { r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255, a: h.length >= 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1 }; };
let MODEL = null, DISC = null;
const GENERATOR_VERSION = '0.10.0';
const ENGINE_RENDER_TIMEOUT_MS = 30000;
const figmaFileKey = () => { try { return typeof figma !== 'undefined' && typeof figma.fileKey === 'string' && figma.fileKey ? figma.fileKey : null; } catch (e) { return null; } };
const contentFingerprint = s => { const x = String(s || ''); return 'fnv1a32-dual:' + nameHash(x) + '-' + nameHash('\u0000' + x) + '-' + x.length.toString(36); };
function withTimeout(promise, ms, label) {
  let timer;
  const timeout = new Promise((resolve, reject) => { timer = setTimeout(() => reject(new Error((label || 'Render') + ' timed out after ' + Math.round(ms / 1000) + 's')), ms); });
  return Promise.race([promise, timeout]).then(value => { clearTimeout(timer); return value; }, error => { clearTimeout(timer); throw error; });
}

// ---------- Token helpers ----------
function fmt(val, type) {
  if (type === 'COLOR' && val && typeof val === 'object') return hex(val);
  if (typeof val === 'number') return String(Math.round(val * 1000) / 1000);
  if (typeof val === 'string' || typeof val === 'boolean') return String(val);
  return null;
}
function resolve(v, modeId, byId, colById) {
  const chain = [], ids = [], seen = new Set();
  let cur = v, mid = modeId, aliasId = null;
  for (let i = 0; i < 25; i++) {
    if (seen.has(cur.id)) return { status: 'circular', chain, ids, aliasId };
    seen.add(cur.id);
    if (!(mid in cur.valuesByMode)) mid = colById[cur.variableCollectionId].defaultModeId;
    const val = cur.valuesByMode[mid];
    if (val && typeof val === 'object' && val.type === 'VARIABLE_ALIAS') {
      if (aliasId === null) aliasId = val.id;
      const next = byId[val.id];
      if (!next) return { status: 'unresolved', chain, ids, aliasId };
      chain.push(next.name); ids.push(next.id); cur = next; continue;
    }
    const f = fmt(val, cur.resolvedType);
    return f === null ? { status: 'invalid', chain, ids, aliasId } : { status: 'resolved', value: f, chain, ids, aliasId };
  }
  return { status: 'circular', chain, ids, aliasId };
}
function category(v) {
  const n = v.name.toLowerCase();
  if (v.resolvedType === 'COLOR') return ['color', 'type'];
  const map = [['radius', /radius|corner/], ['spacing', /spacing|space|gap|padding|margin/], ['opacity', /opacity|alpha/],
    ['typography', /font|text|type|line|letter|weight/], ['size', /size|width|height/], ['border', /border|stroke/],
    ['z-index', /z-?index|layer/], ['motion', /motion|duration|ease/], ['breakpoint', /breakpoint/], ['shadow', /shadow|elevation/]];
  for (const [c, re] of map) if (re.test(n)) return [c, 'name-heuristic'];
  return ['other', 'name-heuristic'];
}

// ---------- Project Context (pure; user-provided vs figma facts vs inferences) ----------
const CTX_KEYS = { product: /^(product|project|app|brand|name)$/i, description: /^(description|summary|overview|about)$/i, users: /^(users?|audience|target users?|personas?|primary users?)$/i,
  goals: /^(goals?|objectives?|purpose|main goals?)$/i, capabilities: /^(capabilit(y|ies)|features?)$/i, flows: /^(flows?|journeys?|user flows?|main flows?)$/i,
  platforms: /^(platforms?)$/i, language: /^(languages?|locale)$/i, direction: /^(direction|dir|text direction)$/i };
const keyOf = s => Object.keys(CTX_KEYS).find(k => CTX_KEYS[k].test(String(s).trim().replace(/:$/, '')));
const splitList = s => String(s || '').split(/\n|;|,|•/).map(x => x.replace(/^\s*[-*]\s*/, '').trim()).filter(Boolean);
const PLAT = [['web', /\bweb(site)?\b|browser/i], ['mobile', /\bmobile\b|\bios\b|\bandroid\b|iphone/i], ['desktop', /\bdesktop\b|\bmac(os)?\b|\bwindows\b/i]];
const normPlat = s => { const hit = PLAT.find(p => p[1].test(s)); return hit ? hit[0] : 'other'; };
function parseContext(text) {
  const f = { product: '', description: '', users: [], goals: [], capabilities: [], flows: [], platforms: [], language: '', direction: '' }, notes = [];
  const put = (k, v) => { if (!v) return; if (['users', 'goals', 'capabilities', 'flows', 'platforms'].includes(k)) f[k].push(...splitList(v)); else f[k] = f[k] ? f[k] + ' ' + v : v; };
  let cur = null, sawBullet = false;
  const LISTS = ['users', 'goals', 'capabilities', 'flows', 'platforms'];
  String(text || '').split(/\r?\n/).forEach(raw => {
    const l = raw.trim(); if (!l) return;
    let m = l.match(/^#{1,6}\s*(.+?)\s*$/);
    if (m) { cur = keyOf(m[1]) || null; sawBullet = false; if (!cur) notes.push(m[1]); return; }
    m = l.match(/^[-*]?\s*([A-Za-z ]{2,24}):\s*(.*)$/);
    if (m && keyOf(m[1])) { cur = keyOf(m[1]); sawBullet = false; put(cur, m[2]); return; }
    const bullet = /^[-*\u2022]\s+/.test(l);
    if (cur && LISTS.includes(cur) && !bullet && sawBullet) { notes.push(l); cur = null; return; }
    if (bullet) sawBullet = true;
    if (cur) put(cur, l); else notes.push(l);
  });
  const inferences = [], t = String(text || '');
  if (!f.platforms.length) PLAT.forEach(p => { const mm = t.match(p[1]); if (mm) inferences.push({ field: 'platforms', value: p[0], statement: 'Platform may include ' + p[0], confidence: 0.6, evidence: ['pasted text mentions "' + mm[0] + '"'] }); });
  const rtl = (t.match(/[\u0590-\u08FF]/g) || []).length, letters = (t.match(/\p{L}/gu) || []).length;
  if (!f.direction && letters > 20 && rtl / letters > 0.3) inferences.push({ field: 'direction', value: 'RTL', statement: 'Text direction may be RTL', confidence: 0.8, evidence: [Math.round(rtl / letters * 100) + '% of letters in the pasted text are right-to-left script'] });
  return { fields: f, inferences, unmapped: notes };
}
const toList = v => Array.isArray(v) ? v.filter(Boolean) : splitList(v);
function buildContext(form, figmaFacts, figInf, auto) {
  form = form || {};
  const P = parseContext(form.pasted), pf = P.fields, facts = [], pick = (k, scalar) => {
    const fv = scalar ? String(form[k] || '').trim() : toList(form[k]);
    const empty = scalar ? !fv : !fv.length;
    if (!empty) return { v: fv, src: 'user' };
    const pv = pf[k]; return (scalar ? pv : pv.length) ? { v: pv, src: 'user (pasted context)' } : { v: scalar ? '' : [], src: null };
  };
  const C = { src: {}, descAuto: false, provided: false, product: { name: '', description: '' }, users: [], goals: [], capabilities: [], flows: [], platforms: [], localization: { language: '', direction: '' }, notes: [], facts, inferences: [], unknown: [] };
  const fill = (k, scalar, set, label) => { const r = pick(k, scalar); if (r.src) { C.src[label] = r.src; C.provided = true; set(r.v); (scalar ? [r.v] : r.v).forEach(x => facts.push({ statement: label + ': ' + x, source: r.src })); } else C.unknown.push(label); };
  fill('product', true, v => C.product.name = v, 'Product');
  fill('description', true, v => C.product.description = v, 'Description');
  fill('users', false, v => C.users = v, 'Users'); fill('goals', false, v => C.goals = v, 'Goals');
  fill('capabilities', false, v => C.capabilities = v, 'Capabilities'); fill('flows', false, v => C.flows = v, 'Flows');
  fill('platforms', false, v => C.platforms = v.map(x => /^(web|mobile|desktop|other)$/i.test(x) ? x.toLowerCase() : normPlat(x)).filter((x, i, a) => a.indexOf(x) === i), 'Platforms');
  fill('language', true, v => C.localization.language = v, 'Language'); fill('direction', true, v => C.localization.direction = v.toUpperCase(), 'Direction');
  if (auto && auto.name && !C.product.name) { C.product.name = auto.name; C.src.Product = 'figma (file name)'; C.unknown = C.unknown.filter(x => x !== 'Product'); facts.push({ statement: 'Product: ' + auto.name, source: 'figma (file name)' }); }
  if (auto && auto.description && !C.product.description) { C.product.description = auto.description; C.descAuto = true; C.unknown = C.unknown.filter(x => x !== 'Description'); facts.push({ statement: 'Description: ' + auto.description, source: 'auto (from file data)' }); }
  const notes = []; if (String(form.notes || '').trim()) { notes.push(String(form.notes).trim()); C.provided = true; }
  C.notes = notes.concat(P.unmapped);
  P.inferences.forEach(i => { const taken = i.field === 'direction' ? C.localization.direction : C.platforms.length; if (!taken) C.inferences.push({ id: 'inf:' + C.inferences.length, statement: i.statement, confidence: i.confidence, evidence: i.evidence, source: 'inference' }); });
  (figInf || []).filter(i => !((i.field === 'platforms' && C.platforms.length) || (i.field === 'direction' && C.localization.direction) || (i.field === 'language' && C.localization.language))).forEach(i => C.inferences.push({ id: 'inf:' + C.inferences.length, statement: i.statement, confidence: i.confidence, evidence: i.evidence, source: 'inference' }));
  (figmaFacts || []).forEach(s => facts.push({ statement: s, source: 'figma' }));
  return C;
}

// ---------- Dependencies (pure): plan -> policy ----------
function planDependencies(components, tokens, have, byId, expand) {
  const map = {}, q = [], add = (id, by, reason) => {
    if (have.has(id) || !byId[id]) return;
    let e = map[id]; if (!e) { e = map[id] = { key: 'token:' + id, kind: 'token', id, name: byId[id].name, requiredBy: [] }; q.push(id); }
    if (!e.requiredBy.some(r => r.by === by && r.reason === reason)) e.requiredBy.push({ by, reason });
  };
  components.forEach(c => c._tokenIds.forEach(id => add(id, c.name, 'Bound variable')));
  tokens.forEach(t => t._chainIds.forEach(id => add(id, t.name, 'Alias target')));
  while (q.length) { const id = q.pop(); expand(id).forEach(x => add(x, byId[id].name, 'Alias target')); }
  const sel = new Set(components.map(c => c.name)), miss = {};
  components.forEach(c => (c._nested || []).forEach(n => {
    if (sel.has(n.name)) return;
    const e = miss[n.name] || (miss[n.name] = { key: 'component:' + n.name, kind: 'component', name: n.name, nodeId: n.nodeId, remote: !!n.remote, requiredBy: [] });
    if (!e.requiredBy.some(r => r.by === c.name)) e.requiredBy.push({ by: c.name, reason: 'Nested component instance' });
  }));
  const byName = (a, b) => a.name.localeCompare(b.name);
  return { tokenDeps: Object.values(map).sort(byName), missing: Object.values(miss).sort(byName) };
}
// policy: 'auto_include' | 'ask' | 'ignore'; dd = { include: [keys] (ask), components: { name: 'include'|'continue' } }
function applyPolicy(plan, policy, dd) {
  dd = dd || {}; const inc = new Set(dd.include || []), cd = dd.components || {};
  const tokens = plan.tokenDeps.filter(d => policy === 'auto_include' || (policy === 'ask' && inc.has(d.key)));
  const comps = plan.missing.filter(m => !m.remote && (cd[m.name] === 'include' || (cd[m.name] !== 'continue' && (policy === 'auto_include' || (policy === 'ask' && inc.has(m.key))))));
  const tk = new Set(tokens.map(t => t.key)), ck = new Set(comps.map(c => c.key)), warn = [], cnt = {};
  plan.tokenDeps.filter(d => !tk.has(d.key)).forEach(d => d.requiredBy.forEach(r => cnt[r.by] = (cnt[r.by] || 0) + 1));
  Object.keys(cnt).sort().forEach(by => warn.push({ code: 'DEPENDENCY_EXCLUDED', severity: 'warning', entityId: by, message: by + ' depends on ' + cnt[by] + ' token(s) that are not included. The generated design.md may be incomplete.', recovery: 'Use Auto Include or review dependencies.' }));
  plan.missing.filter(m => !ck.has(m.key)).forEach(m => m.requiredBy.forEach(r => warn.push({ code: 'DEPENDENCY_MISSING_COMPONENT', severity: 'warning', entityId: r.by, message: r.by + ' contains nested component "' + m.name + '" which is not included' + (m.remote ? ' (library component, cannot be read)' : '') + '.', recovery: 'Expand scope or include the component.' })));
  return { tokenIds: tokens.map(t => t.id), tokenDeps: tokens, components: comps, warnings: warn };
}

// ---------- Icons & frame inference (pure) ----------
const VEC = ['VECTOR', 'BOOLEAN_OPERATION', 'STAR', 'LINE', 'POLYGON'];
const ICON_DEFAULT = { max: 64, min: 8, sizes: [12, 14, 16, 18, 20, 22, 24, 28, 32, 36, 40, 48], selfVector: true, names: true };
let ICON_RULES = ICON_DEFAULT;
function iconScore(d, rules) {
  const R = Object.assign({}, ICON_DEFAULT, ICON_RULES, rules || {});
  let s = 0; const ev = [], nm = String(d.name || ''), ctx = (d.page || '') + ' ' + (d.path || '');
  if (R.names && /(^|[\s/_-])(icons?|ic|glyphs?|symbols?|pictograms?)([\s/_-]|$)/i.test(nm)) { s += 0.5; ev.push('name contains an icon keyword'); }
  if (R.names && /icon/i.test(ctx)) { s += 0.2; ev.push('lives in an icon-named page or group'); }
  const w = Math.round(d.w || 0), h = Math.round(d.h || 0), mx = Math.max(w, h), mn = Math.min(w, h);
  if (mx > 0 && mx <= R.max && mn >= R.min) {
    s += mx <= 32 ? 0.25 : 0.2; ev.push(w + '×' + h + 'px is icon-sized'); if (mn / mx >= 0.8) s += 0.05;
    if (Math.abs(w - h) <= 1 && R.sizes.includes(w) && R.sizes.includes(h)) { s += 0.2; ev.push('standard icon size ' + w + '×' + h); }
    if (R.selfVector && VEC.includes(d.selfType)) { s += 0.3; ev.push('is a vector shape'); }
  }
  const t = d.types || [];
  if (t.some(x => VEC.includes(x)) && t.every(x => VEC.includes(x) || ['FRAME', 'GROUP', 'ELLIPSE', 'RECTANGLE', 'COMPONENT', 'INSTANCE'].includes(x)) && !d.hasText) { s += 0.25; ev.push('contains vector shapes and no text'); }
  if (d.hasText) { s -= 0.4; ev.push('contains text (less likely an icon)'); }
  s = Math.max(0, Math.min(1, s));
  return { score: Math.round(s * 100) / 100, isIcon: s >= 0.55, evidence: ev };
}

// ---------- CSS tokens (pure): exact names, aliases kept as var(), modes as [data-theme] ----------
const cssVar = n => '--' + String(n).split('/').map(slug).join('-');
const fontWeightValue = sty => { sty = String(sty || '').toLowerCase(); if (!sty) return null; return /black|heavy/.test(sty) ? 900 : /extra ?bold|ultra ?bold/.test(sty) ? 800 : /semi ?bold|demi/.test(sty) ? 600 : /bold/.test(sty) ? 700 : /medium/.test(sty) ? 500 : /normal|regular|book/.test(sty) ? 400 : /extra ?light|ultra ?light/.test(sty) ? 200 : /light/.test(sty) ? 300 : /thin|hairline/.test(sty) ? 100 : null; };
const fontWeightOf = sty => fontWeightValue(sty) || 400;
function cssUnit(t) {
  const n = t.name.toLowerCase(), c = t.category;
  if (['spacing', 'radius', 'size', 'border', 'breakpoint'].includes(c)) return 'px';
  if (c === 'typography') return /weight|family|style|ratio/.test(n) ? '' : 'px';
  if (c === 'motion') return /duration|delay|time/.test(n) ? 'ms' : '';
  return '';
}
function cssValue(t, v) {
  if (t.type === 'FLOAT') { let x = String(v); if (t.category === 'opacity' && Number(v) > 1) x = String(Math.round(Number(v)) / 100); return x + cssUnit(t); }
  if (t.type === 'STRING' && t.category === 'typography' && /weight/i.test(t.name)) return fontWeightValue(v);
  if (t.type === 'STRING') return '"' + String(v).replace(/"/g, '\\"') + '"';
  return String(v);
}
const lhCss = s => s === 'auto' ? 'normal' : /%$/.test(s) ? String(Math.round(parseFloat(s) * 100) / 10000) : s;
const lsCss = s => /%$/.test(s) ? (Math.round(parseFloat(s) * 100) / 10000) + 'em' : s;
const styleSlug = n => String(n).split('/').map(slug).join('-');
function nameHash(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0).toString(36);
}
function cssNameMap(tokens) {
  const groups = {}, used = new Set(), byFigma = {}, byName = {}, collisions = [], nameCount = {};
  tokens.forEach(t => { const base = cssVar(t.name); (groups[base] = groups[base] || []).push(t); nameCount[t.name] = (nameCount[t.name] || 0) + 1; });
  Object.keys(groups).sort().forEach(base => {
    const list = groups[base].slice().sort((a, b) => String(a.collection || '').localeCompare(String(b.collection || '')) || String(a.figmaId).localeCompare(String(b.figmaId)) || a.name.localeCompare(b.name));
    list.forEach(t => {
      let nm = base;
      if (list.length > 1) {
        collisions.push(t.name);
        const suffix = nameHash(String(t.collection || '') + '\u0000' + String(t.figmaId));
        nm = base + '-' + suffix;
        let k = 2;
        while (used.has(nm)) nm = base + '-' + suffix + '-' + k++;
      }
      used.add(nm); byFigma[t.figmaId] = nm;
      if (nameCount[t.name] === 1) byName[t.name] = nm;
    });
  });
  return { byFigma, byName, collisions };
}
function tokensCss(M, tokens, only, prepared) {
  tokens = tokens || M.tokens;
  const N = prepared ? prepared.names : cssNameMap(tokens), root = [], themes = {}, modeOrder = [];
  const available = prepared ? prepared.available : availableTokenIds(tokens);
  const targets = prepared ? prepared.targets : new Map(tokens.map(t => [t.figmaId, t]));
  let keep = null;
  if (only) {
    keep = new Set(only);
    const lookup = prepared ? prepared.lookup : new Map(tokens.map(t => [N.byFigma[t.figmaId], t]));
    // Set iteration visits newly discovered aliases once, including cyclic graphs.
    keep.forEach(name => {
      const token = lookup.get(name);
      if (!token) return;
      Object.values(token.modes).forEach(r => {
        const alias = r.aliasId ? N.byFigma[r.aliasId] : r.chain && r.chain.length ? N.byName[r.chain[0]] : null;
        if (alias) keep.add(alias);
      });
    });
  }
  const L = [];
  if (!only) L.push('/* tokens.css — generated from the Figma file "' + M.fileName + '"', ' * Rules: see design.md > "Rules for AI agents". Use ONLY the variables and .text-* classes below, written exactly.', ' * If a value is missing, follow ai-control.md for the current adherence level. Comments show the exact Figma names. */', '');
  const allDep = prepared ? prepared.allDep : tokens.length > 0 && tokens.every(t => t.origin === 'dependency');
  const selectedTokens = prepared && keep ? [...keep].map(name => prepared.lookup.get(name)).filter(Boolean).sort((a, b) => prepared.order.get(a) - prepared.order.get(b)) : tokens;
  const byCol = Object.create(null); selectedTokens.forEach(t => (byCol[t.collection] = byCol[t.collection] || []).push(t));
  Object.keys(byCol).sort().forEach(col => {
    const list = byCol[col].filter(t => !keep || keep.has(N.byFigma[t.figmaId])); if (!list.length) return; const modes = Object.keys(list[0].modes);
    root.push('', '  /* ' + col + ' */');
    list.forEach(t => {
      const valOf = m => {
        const r = t.modes[m]; if (!r || r.status !== 'resolved' || t.type === 'BOOLEAN') return null;
        const alias = r.aliasId ? N.byFigma[r.aliasId] : r.chain && r.chain.length ? N.byName[r.chain[0]] : null;
        if (alias && (!r.aliasId || available.has(r.aliasId))) {
          const target = targets.get(r.aliasId);
          if (!target || t.type !== 'FLOAT' || cssUnit(t) === cssUnit(target)) return 'var(' + alias + ')';
          if (cssUnit(t) === 'px' && !cssUnit(target)) return 'calc(var(' + alias + ') * 1px)';
        }
        return cssValue(t, r.value);
      };
      const base = valOf(modes[0]), name = N.byFigma[t.figmaId];
      if (base === null) { root.push('  /* ' + name + ': ' + t.name + ' — unresolved or unsupported type, not emitted */'); return; }
      root.push('  ' + name + ': ' + base + '; /* ' + t.name + (!allDep && t.origin === 'dependency' ? ' (dependency)' : '') + ' */');
      modes.slice(1).forEach(m => {
        const v = valOf(m); if (v === null || v === base) return;
        const key = styleSlug(m); if (!themes[key]) { themes[key] = { mode: m, lines: [] }; modeOrder.push(key); }
        themes[key].lines.push('  ' + name + ': ' + v + ';');
      });
    });
  });
  const DV = !only && M.enriched ? M.enriched.derived : [];
  if (DV.length) { root.push('', '  /* derived from the design (no Figma variable exists for these values) */'); DV.forEach(d => root.push('  ' + d.css + ': ' + d.value + ';')); }
  const styles = M.styles || { text: [], paint: [], effect: [] };
  const S = only ? {
    text: [],
    paint: styles.paint.filter(s => keep.has('--paint-' + styleSlug(s.name))),
    effect: styles.effect.filter(s => keep.has('--shadow-' + styleSlug(s.name)))
  } : styles, tl = [];
  S.text.forEach(s => { const k = '--text-' + styleSlug(s.name); root.push('', '  /* text style: ' + s.name + ' */', '  ' + k + '-family: "' + s.family + '";', '  ' + k + '-size: ' + s.size + 'px;', '  ' + k + '-weight: ' + fontWeightOf(s.fstyle) + ';', '  ' + k + '-line-height: ' + lhCss(s.lineHeight) + ';', '  ' + k + '-letter-spacing: ' + lsCss(s.letterSpacing) + ';');
    tl.push('.text-' + styleSlug(s.name) + ' { /* ' + s.name + ' */\n  font-family: var(' + k + '-family);\n  font-size: var(' + k + '-size);\n  font-weight: var(' + k + '-weight);\n  line-height: var(' + k + '-line-height);\n  letter-spacing: var(' + k + '-letter-spacing);\n' + (/italic/i.test(s.fstyle) ? '  font-style: italic;\n' : '') + '}'); });
  S.paint.forEach(s => { if (s.css) root.push('  --paint-' + styleSlug(s.name) + ': ' + s.css + '; /* paint style: ' + s.name + ' */'); });
  S.effect.forEach(s => { if (s.css) root.push('  --shadow-' + styleSlug(s.name) + ': ' + s.css + '; /* effect style: ' + s.name + ' */'); });
  L.push(':root {' + root.join('\n') + '\n}');
  modeOrder.forEach(k => L.push('', '[data-theme="' + k + '"] { /* mode: ' + themes[k].mode + ' */\n' + themes[k].lines.join('\n') + '\n}'));
  if (tl.length) L.push('', '/* ---- Text styles ---- */', tl.join('\n\n'));
  return { content: L.join('\n') + '\n', names: N };
}
function tokenMapData(M, tokens, N, css) {
  const rows = tokens.map(t => {
    const cssVar = N.byFigma[t.figmaId], emitted = new RegExp('(?:^|\\n)\\s*' + cssVar.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*:').test(css || ''), modes = {};
    Object.entries(t.modes).forEach(([name, r]) => { modes[name] = { status: r.status, value: r.status === 'resolved' ? r.value : null, aliasId: r.aliasId || null, aliasIds: (t.aliasIds && t.aliasIds[name]) || [], chain: (r.chain || []).slice() }; });
    return { id: t.id, figmaId: t.figmaId, name: t.name, type: t.type, collection: t.collection, collectionId: t.collectionId || null, defaultMode: t.defaultMode || Object.keys(t.modes)[0] || null, cssVar, cssEmitted: emitted, role: t.role || 'unknown', roleStatus: t.roleStatus || 'observed', roleSource: t.roleSource || 'figma-structure', origin: t.origin, requiredBy: (t.requiredBy || []).slice(), usedBy: (t.usedBy || []).slice(), modes, status: Object.values(t.modes).every(r => r.status === 'resolved') ? 'resolved' : 'unresolved' };
  });
  const values = tokens.reduce((a, t) => a.concat(Object.values(t.modes)), []), count = status => values.filter(r => r.status === status).length;
  const stats = { sourceTokens: tokens.length, aliasTokens: tokens.filter(t => Object.values(t.modes).some(r => r.aliasId || (r.chain || []).length)).length, modeValues: { total: values.length, resolved: count('resolved'), unresolved: count('unresolved'), circular: count('circular'), invalid: count('invalid') }, cssVariables: rows.filter(t => t.cssEmitted).length, notEmitted: rows.filter(t => !t.cssEmitted).length, ambiguousValues: valueMatchIssues(tokens).length };
  const collections = (M.collections || []).map(c => ({ id: c.id || null, name: c.name, defaultMode: c.defaultMode || (c.modes || [])[0] || null, modes: (c.modes || []).map((m, i) => ({ name: m, id: c.modeMap && c.modeMap[m] || null, theme: i === 0 ? null : styleSlug(m), status: 'mapped' })) }));
  return { schemaVersion: '1.0.0', source: { type: 'figma', fileName: M.fileName }, stats, collections, tokens: rows };
}
function componentGraphData(M, rows, failed) {
  rows = rows || []; failed = failed || [];
  const components = M.components || [], byFamily = Object.fromEntries(components.map(c => [c.figmaId, c])), tokenById = Object.fromEntries((M.tokens || []).map(t => [t.figmaId, t])), tokenByName = Object.fromEntries((M.tokens || []).map(t => [t.name, t]));
  const instances = [];
  refFileNames(M).forEach(r => (r.components || []).forEach(u => {
    const detailed = Array.isArray(u.instances) && u.instances.length > 0, observed = detailed ? u.instances : [{ id: null, name: u.name }];
    observed.forEach(i => instances.push({ id: i.id || null, name: i.name || u.name, componentId: u.id, familyId: u.familyId || u.id, variantProperties: u.variantProperties || {}, referenceId: r.id, reference: r.name, page: r.page, file: 'reference/' + r.file, status: 'observed', evidence: detailed ? 'figma-instance' : 'figma-component-reference' }));
  }));
  instances.sort((a, b) => a.file.localeCompare(b.file) || String(a.id || '').localeCompare(String(b.id || '')) || a.componentId.localeCompare(b.componentId));
  const rowsFor = c => rows.filter(r => (r.familyId || r.variantOf || r.figmaId) === c.figmaId);
  const failedFor = c => failed.filter(f => f.id === c.id || String(f.id || '').indexOf(c.id + '.variant.') === 0 || f.figmaId === c.figmaId);
  const edges = [], families = components.map(c => {
    const successful = rowsFor(c), failures = failedFor(c), famInstances = instances.filter(i => i.familyId === c.figmaId);
    const variants = successful.map(r => ({ id: r.nodeId || r.figmaId, entityId: r.id, familyId: c.figmaId, name: r.metadata && r.metadata.name || r.name, exportName: r.name, properties: r.metadata && r.metadata.variantProperties || {}, isDefault: r.isDefault !== false, status: 'exported', file: r.file, usedIn: (r.usedIn || []).slice().sort() })).concat(failures.map(f => ({ id: f.figmaId || null, entityId: f.id, familyId: c.figmaId, name: f.name, exportName: f.name, properties: {}, isDefault: f.id === c.id, status: 'failed', file: null, error: f.reason, usedIn: [] })));
    variants.sort((a, b) => (a.isDefault === b.isDefault ? a.exportName.localeCompare(b.exportName) : a.isDefault ? -1 : 1));
    const dependencies = (c._nested || []).map(d => {
      const status = byFamily[d.nodeId] ? 'resolved' : d.remote ? 'external' : 'missing';
      edges.push({ from: c.figmaId, to: d.nodeId, type: 'nested-component', status });
      return { id: d.nodeId, name: d.name, status, remote: d.remote === true };
    }).sort((a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id));
    const tokenIds = new Set(c._tokenIds || []); (c.tokens || []).forEach(n => { if (tokenByName[n]) tokenIds.add(tokenByName[n].figmaId); });
    const tokens = [...tokenIds].map(id => tokenById[id]).filter(Boolean).map(t => ({ id: t.id, figmaId: t.figmaId, name: t.name })).sort((a, b) => a.name.localeCompare(b.name) || a.figmaId.localeCompare(b.figmaId));
    const sourceVariants = c.variants || 1, status = failures.length ? (successful.length ? 'partial' : 'failed') : successful.length < sourceVariants ? 'partial' : 'extracted';
    const limitations = failures.map(f => 'HTML export failed for ' + f.name + ': ' + f.reason).concat(dependencies.filter(d => d.status !== 'resolved').map(d => 'Nested component ' + d.name + ' is ' + d.status + '.'));
    return { id: c.figmaId, entityId: c.id, name: c.name, kind: c.kind, page: c.page, description: c.description || '', properties: c.properties || [], states: c.states || [], variants, tokens, dependencies, instances: famInstances, usedIn: [...new Set(famInstances.map(i => i.file.replace(/^reference\//, '')))].sort(), extraction: { status, sourceVariants, exportedVariants: successful.length, failedVariants: failures.length, limitations } };
  });
  const stats = { families: families.length, sourceVariants: families.reduce((n, f) => n + f.extraction.sourceVariants, 0), exportedVariants: rows.length, failedVariants: failed.length, instances: instances.length, dependencies: edges.length, missingDependencies: edges.filter(e => e.status === 'missing').length, externalDependencies: edges.filter(e => e.status === 'external').length };
  return { families, edges, stats };
}

// ---------- Observed reference patterns ----------
const HTML_VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
const htmlEntity = s => String(s || '').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
function htmlStructure(html) {
  const roots = [], stack = [], re = /<!--[\s\S]*?-->|<![^>]*>|<\/?[a-zA-Z][^>]*>/g;
  let m;
  while ((m = re.exec(String(html || '')))) {
    const token = m[0];
    if (token.startsWith('<!--') || token.startsWith('<!')) continue;
    if (token.startsWith('</')) {
      const tag = token.slice(2, -1).trim().toLowerCase();
      for (let i = stack.length - 1; i >= 0; i--) if (stack[i].tag === tag) { stack.length = i; break; }
      continue;
    }
    const head = /^<([a-zA-Z][\w:-]*)/.exec(token);
    if (!head) continue;
    const tag = head[1].toLowerCase(), attrs = {}, body = token.slice(head[0].length, token.length - 1);
    const ar = /([:\w-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
    let a;
    while ((a = ar.exec(body))) attrs[a[1].toLowerCase()] = htmlEntity(a[2] === undefined ? (a[3] === undefined ? a[4] : a[3]) : a[2]);
    const n = { id: null, tag, children: [] };
    if (attrs['data-component'] || attrs['data-component-family']) {
      n.componentId = attrs['data-component-id'] || null;
      n.componentName = attrs['data-component'] || attrs['data-component-family'];
      n.componentFamilyId = attrs['data-component-family-id'] || n.componentId;
      n.componentFamilyName = attrs['data-component-family'] || n.componentName;
      const variants = {};
      Object.keys(attrs).filter(k => k.startsWith('data-variant-')).sort().forEach(k => { variants[k.slice(13)] = attrs[k]; });
      if (Object.keys(variants).length) n.variantProperties = variants;
    }
    if (attrs.href || attrs['data-go']) n.link = true;
    if (attrs.type) n.control = attrs.type;
    (stack.length ? stack[stack.length - 1].children : roots).push(n);
    if (!token.endsWith('/>') && !HTML_VOID.has(tag)) stack.push(n);
  }
  return roots;
}
function sortedPatternProps(props) {
  const out = {};
  Object.keys(props || {}).sort().forEach(k => { out[k] = String(props[k]); });
  return out;
}
function normalizePatternNode(n) {
  const out = { tag: String(n.tag || 'div').toLowerCase() };
  const component = n.componentFamilyName || n.componentName;
  if (component) out.component = component;
  if (n.link) out.link = true;
  if (n.control) out.control = String(n.control);
  out.children = (n.children || []).map(normalizePatternNode);
  return out;
}
function patternFingerprint(key) {
  return 'structure-v1:' + nameHash(key) + '-' + nameHash('\u0000' + key) + '-' + key.length.toString(36);
}
function patternExceptions(occurrences) {
  const out = [], sizes = [...new Set(occurrences.map(o => o.width + 'x' + o.height))];
  if (sizes.length > 1) out.push({ type: 'viewport-size', observations: occurrences.map(o => ({ referenceId: o.referenceId, file: o.file, width: o.width, height: o.height })) });
  const byFamily = {};
  occurrences.forEach(o => (o.components || []).forEach(c => {
    const key = c.familyId || c.componentId || c.name;
    (byFamily[key] = byFamily[key] || []).push({ referenceId: o.referenceId, file: o.file, componentId: c.componentId, instanceId: c.instanceId, variantProperties: c.variantProperties });
  }));
  Object.keys(byFamily).sort().forEach(familyId => {
    const observations = byFamily[familyId], states = [...new Set(observations.map(o => JSON.stringify(o.variantProperties)))];
    if (states.length > 1) out.push({ type: 'component-variant', familyId, observations });
  });
  return out;
}
function patternData(M) {
  const groups = new Map();
  refFileNames(M).forEach(r => {
    const fromIr = !!r.structure, roots = fromIr ? [r.structure] : htmlStructure(r.body);
    if (!fromIr && roots.length === 1) roots[0].id = r.id;
    const structure = roots.filter(Boolean).map(normalizePatternNode), key = JSON.stringify(structure), nodes = [], components = [];
    const walk = (n, path) => {
      const row = { id: n.id || null, path: path.join('.'), tag: String(n.tag || 'div').toLowerCase() };
      if (n.componentId || n.componentName) {
        row.componentId = n.componentId || null;
        row.familyId = n.componentFamilyId || n.componentId || null;
        row.name = n.componentName || n.componentFamilyName;
        components.push({ componentId: row.componentId, familyId: row.familyId, name: row.name, instanceId: n.id || null, variantProperties: sortedPatternProps(n.variantProperties) });
      }
      nodes.push(row);
      (n.children || []).forEach((c, i) => walk(c, path.concat(i)));
    };
    roots.filter(Boolean).forEach((n, i) => walk(n, [i]));
    components.sort((a, b) => String(a.familyId || '').localeCompare(String(b.familyId || '')) || String(a.componentId || '').localeCompare(String(b.componentId || '')) || String(a.instanceId || '').localeCompare(String(b.instanceId || '')));
    const occurrence = { referenceId: r.id, reference: r.name, page: r.page, file: 'reference/' + r.file, width: r.w, height: r.h, evidenceLevel: fromIr ? 'figma-ir' : 'reference-html', nodes, components };
    if (!groups.has(key)) groups.set(key, { key, structure, occurrences: [] });
    groups.get(key).occurrences.push(occurrence);
  });
  const used = {}, patterns = [...groups.values()].sort((a, b) => a.key.localeCompare(b.key)).map(g => {
    const fingerprint = patternFingerprint(g.key), base = 'pattern.' + fingerprint.slice(fingerprint.indexOf(':') + 1);
    let id = base, i = 2; while (used[id]) id = base + '-' + i++; used[id] = true;
    const occurrences = g.occurrences.sort((a, b) => a.file.localeCompare(b.file) || a.referenceId.localeCompare(b.referenceId));
    const limitations = [];
    if (occurrences.some(o => o.evidenceLevel !== 'figma-ir')) limitations.push('Fallback HTML does not provide non-component Figma node IDs.');
    return { id, fingerprint, status: 'Observed', structure: g.structure, occurrences, exceptions: patternExceptions(occurrences), limitations };
  });
  const stats = { references: patterns.reduce((n, p) => n + p.occurrences.length, 0), patterns: patterns.length, repeatedPatterns: patterns.filter(p => p.occurrences.length > 1).length, groupedReferences: patterns.reduce((n, p) => n + (p.occurrences.length > 1 ? p.occurrences.length : 0), 0), singletonPatterns: patterns.filter(p => p.occurrences.length === 1).length };
  return { schemaVersion: '1.0.0', status: 'Observed', fingerprint: { algorithm: 'dual-fnv1a32-length', normalization: 'html-structure-v1', excludes: ['text content', 'generated class names', 'inline styles', 'Figma node IDs', 'component variant values'] }, limitations: ['Patterns describe observed HTML structure, not inferred semantic intent or visual similarity.'], stats, patterns };
}
function referenceIndexData(M, observed, cssMode) {
  const refs = refFileNames(M), targets = Object.fromEntries(refs.map(r => [r.id, r])), byRef = {};
  (observed.patterns || []).forEach(p => p.occurrences.forEach(o => {
    const row = byRef[o.referenceId] || (byRef[o.referenceId] = { patterns: [], components: [], rootTags: [], limitations: [] });
    row.patterns.push({ id: p.id, fingerprint: p.fingerprint, status: p.status, evidenceLevel: o.evidenceLevel, rootTags: (p.structure || []).map(n => n.tag) });
    row.components.push(...(o.components || []));
    row.rootTags.push(...(p.structure || []).map(n => n.tag));
    row.limitations.push(...(p.limitations || []));
  }));
  const modes = [...new Set((M.collections || []).reduce((all, c) => all.concat(c.modes || []), []))].sort();
  const entries = refs.map(r => {
    const found = byRef[r.id] || { patterns: [], components: [], rootTags: [], limitations: [] }, components = found.components.map(c => ({ id: c.componentId, familyId: c.familyId, name: c.name, instanceId: c.instanceId, variantProperties: sortedPatternProps(c.variantProperties) })).sort((a, b) => String(a.familyId || '').localeCompare(String(b.familyId || '')) || String(a.id || '').localeCompare(String(b.id || '')) || String(a.instanceId || '').localeCompare(String(b.instanceId || '')));
    const links = [...new Set(r.links || [])].sort().map(id => {
      const target = targets[id];
      return { destinationId: id, status: target ? 'resolved' : 'unresolved-in-package', file: target ? 'reference/' + target.file : null };
    });
    const patterns = found.patterns.sort((a, b) => a.id.localeCompare(b.id)), limitations = found.limitations.concat(r.truncated ? ['Reference HTML is truncated.'] : []).sort();
    return {
      id: r.id, name: r.name, page: r.page, file: 'reference/' + r.file, title: r.name, tags: [], tagStatus: 'not-provided-by-source',
      width: r.w, height: r.h, nodes: r.nodes, engine: r.engine || 'unknown', rtl: r.rtl === true, modes,
      patterns, components, componentIds: [...new Set(components.map(c => c.id).filter(Boolean))].sort(), familyIds: [...new Set(components.map(c => c.familyId).filter(Boolean))].sort(), vars: [...new Set(r.vars || [])].sort(), links,
      structureSummary: { rootTags: [...new Set(found.rootTags)].sort(), componentInstances: components.length, patternIds: patterns.map(p => p.id) },
      extraction: { status: r.truncated ? 'partial' : 'complete', evidenceLevel: patterns.length ? (patterns.every(p => p.evidenceLevel === 'figma-ir') ? 'figma-ir' : 'reference-html') : 'unknown', limitations }
    };
  }).sort((a, b) => a.file.localeCompare(b.file) || a.id.localeCompare(b.id));
  const stats = { references: entries.length, pages: new Set(entries.map(e => e.page)).size, withComponents: entries.filter(e => e.components.length).length, withLinks: entries.filter(e => e.links.length).length, resolvedLinks: entries.reduce((n, e) => n + e.links.filter(l => l.status === 'resolved').length, 0), unresolvedLinks: entries.reduce((n, e) => n + e.links.filter(l => l.status !== 'resolved').length, 0) };
  return { schemaVersion: '1.0.0', status: 'Observed', role: 'source-evidence-index', cssMode: cssMode || { requested: M.refCss || 'standalone', resolved: 'standalone', active: false, fallback: 'not evaluated' }, classification: { sourceEvidence: entries.map(e => e.file), generatedGuides: [], note: 'Reference HTML is extracted source evidence. No generated-guide artifacts are currently produced in reference/.' }, stats, entries };
}

// ---------- Reference HTML documents (pure assembly) ----------
const fileSlug = (name, used) => { const base = slug(name); let k = base, i = 2; while (used[k]) k = base + '-' + i++; used[k] = 1; return k; };
const GOOGLE_FONTS = new Set('inter,roboto,open sans,lato,poppins,montserrat,vazirmatn,vazir,noto sans,noto sans arabic,noto naskh arabic,noto kufi arabic,nunito,nunito sans,raleway,source sans 3,source sans pro,dm sans,work sans,manrope,ibm plex sans,ibm plex sans arabic,playfair display,merriweather,cairo,tajawal,almarai,rubik,mulish,ubuntu,oswald,outfit,sora,plus jakarta sans,space grotesk,figtree,lexend,jost,barlow,karla,quicksand,josefin sans,fira sans,heebo,assistant,pt sans,roboto condensed,roboto mono,jetbrains mono,fira code,inconsolata,cormorant garamond,lora,libre baskerville,dm serif display,arvo,bebas neue,anton,archivo,red hat display,urbanist,albert sans,instrument sans,geist,readex pro,harmattan,lalezar,changa,reem kufi,markazi text,amiri,scheherazade new,mada,el messiri,baloo bhaijaan 2'.split(','));
const isGoogleFont = f => GOOGLE_FONTS.has(String(f).toLowerCase());
const fontsLink = f => { const fam = Object.keys(f || {}).filter(isGoogleFont); return fam.length ? '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?' + fam.map(n => 'family=' + encodeURIComponent(n).replace(/%20/g, '+') + ':wght@' + [...new Set((f[n] || []).concat([400]))].sort((a, b) => a - b).join(';')).join('&') + '&display=swap">' : ''; };
const fontsCss = all => Object.keys(all).filter(f => !isGoogleFont(f)).sort().map(f => '@font-face { font-family: "' + f + '"; src: local("' + f + '"), url("fonts/' + f + '.woff2") format("woff2"), url("fonts/' + f + '.ttf") format("truetype"), url("fonts/' + f + '.otf") format("opentype"); font-weight: 100 900; font-display: swap; }').join('\n');
function extractDataImages(text, files) {
  return String(text).replace(/data:image\/(png|jpeg|jpg|gif|webp);base64,([A-Za-z0-9+/=]+)/g, (m, kind, b64) => {
    if (b64.length < 2000) return m; let h = 5381; for (let i = 0; i < b64.length; i++) h = ((h << 5) + h + b64.charCodeAt(i)) | 0;
    const path = 'assets/' + (h >>> 0).toString(36) + b64.length.toString(36) + '.' + (kind === 'jpeg' ? 'jpg' : kind); if (!files.has(path)) files.set(path, b64); return path;
  });
}
const REF_CSS = '*{box-sizing:border-box;margin:0;padding:0}body{background:#fff;-webkit-font-smoothing:antialiased}:where(body button){font:inherit;color:inherit;background:transparent;border:none;cursor:pointer;text-align:inherit}:where(body img){display:block;max-width:100%}';
/** File name for a frame: the frame's own name, only made filesystem-safe. */
function refFileName(name, used) {
  const clean = String(name).replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120) || 'frame';
  let k = clean, i = 2; while (used[k.toLowerCase()]) k = clean + ' (' + i++ + ')';
  used[k.toLowerCase()] = 1; return k + '.html';
}
/** Names are assigned once per analysis, so every document and index agrees. */
function refFileNames(M) {
  const refs = M.refs || [], used = {};
  refs.forEach(r => { if (r.file) used[r.file.toLowerCase()] = 1; });
  refs.forEach(r => { if (!r.file) r.file = refFileName(r.name, used); });
  return refs;
}
/** Prototype destinations become the file names of the frames actually in the package. */
function frameLinks(body, targets) {
  return body.replace(/data-go="([^"]+)"/g, (m, id) => (targets[id] ? 'data-go="' + targets[id] + '"' : m));
}
/** One frame, one HTML file. Standalone inlines used tokens; Shared links the canonical tokens.css. */
function refDoc(M, r, vars, shared, destinations) {
  const fonts = r.fonts || {}, targets = destinations || Object.fromEntries(refFileNames(M).map(x => [x.id, x.file]));
  const custom = Object.keys(fonts).filter(f => !isGoogleFont(f)).sort();
  const own = {}; custom.forEach(f => { own[f] = fonts[f]; });
  const tokenCss = shared && shared.active ? '<link rel="stylesheet" href="../tokens.css">\n' : '';
  return '<!doctype html>\n<html lang="en"' + (r.rtl ? ' dir="rtl"' : '') + '>\n<head>\n<meta charset="utf-8">\n' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>' + escH(r.name) + '</title>\n' + fontsLink(fonts) + tokenCss +
    '<!-- Figma frame "' + escH(r.name) + '" (' + escH(r.page) + ') · ' + r.w + '×' + r.h + ' px · rendered by ' + escH(r.engine || 'the HTML engine') + '. ' + (shared && shared.active ? 'Shared token CSS: ../tokens.css.' : 'Standalone token CSS is inlined below.') + (shared && shared.fallback ? ' Requested Shared mode fell back: ' + escH(shared.fallback) : '') + ' -->\n' +
    '<style>\n' + (shared && shared.active ? '' : vars + '\n') + REF_CSS + '\n' + (r.css || '') + '\n' +
    (custom.length ? '/* Custom fonts are not on Google Fonts: drop ' + custom.map(f => '"' + f + '.woff2"').join(', ') + ' into a fonts/ folder next to this file. */\n' + fontsCss(own) + '\n' : '') +
    '</style>\n</head>\n<body>\n' + frameLinks(r.body, targets) + '\n</body>\n</html>\n';
}
// A local viewer keeps frame CSS isolated and measures the original viewport even at Fit zoom.
function previewHtml(title, screens, variants) {
  const group = (name, rows) => rows.length ? '<optgroup label="' + name + ' (' + rows.length + ')">' + rows.map(r =>
    '<option value="' + escH(r.file) + '" data-w="' + (Number(r.width) || 480) + '" data-h="' + (Number(r.height) || 320) + '">' + escH(r.name) + '</option>').join('') + '</optgroup>' : '';
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escH(title)} · Preview</title>
<style>
*{box-sizing:border-box}body{margin:0;height:100vh;display:flex;flex-direction:column;color:#242638;background:#edf0f6;font:14px system-ui}
header{display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:white;padding:14px 20px;border-bottom:1px solid #dfe2eb}
strong{max-width:22vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}select,button,a{font:inherit;border:1px solid #d9deea;background:white;color:inherit;padding:8px 12px;border-radius:8px;text-decoration:none;cursor:pointer}
select{flex:1;min-width:170px;max-width:530px}output{color:#535d74;margin-inline:auto;font-variant-numeric:tabular-nums}
button[aria-pressed=true]{background:#4146bc;border-color:#4146bc;color:white}main{overflow:auto;flex:1;padding:20px}
section{margin:auto;box-shadow:0 6px 22px #20284318;overflow:hidden;background:white}iframe{display:block;transform-origin:top left;border:0}
</style>
<header><strong>${escH(title)}</strong><select aria-label="Screen or component">${group('Screens', screens)}${group('Components', variants)}</select>
<output></output><button aria-pressed="true">Fit width</button><button aria-pressed="false">100%</button><a target="_blank" rel="noopener">Open ↗</a></header>
<main><section><iframe sandbox title="Design preview"></iframe></section></main>
<script>
const q=s=>document.querySelector(s), list=q('select'), frame=q('iframe'), box=q('section'), buttons=document.querySelectorAll('button');
let fit=true;
function resize(){
 const opt=list.selectedOptions[0], w=+opt.dataset.w,h=+opt.dataset.h, scale=fit?Math.min(1,Math.max(1,q('main').clientWidth-42)/w):1;
 frame.width=w;frame.height=h;frame.style.transform='scale('+scale+')';box.style.width=w*scale+'px';box.style.height=h*scale+'px';
 q('output').textContent=w+' × '+h+'  ·  '+Math.round(100*scale)+'%';
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(fit===(i===0))));
}
function openFrame(){frame.src=q('a').href=list.value.split('/').map(encodeURIComponent).join('/');q('main').scrollTo(0,0);resize()}
list.onchange=openFrame;buttons.forEach((b,i)=>b.onclick=()=>{fit=i===0;resize()});window.onresize=resize;openFrame();
</script></html>`;
}
function referenceCssMode(M, toks) {
  if (M.refCss !== 'shared') return { requested: 'standalone', resolved: 'standalone', active: false, fallback: null };
  const css = tokensCss(M, toks).content.replace(/\/\*[\s\S]*?\*\//g, ''), defined = new Set(css.match(/--[\w-]+(?=\s*:)/g) || []), missingSet = new Set();
  (M.refs || []).forEach(r => (r.vars || []).forEach(v => { if (!defined.has(v)) missingSet.add(v); }));
  const missing = [...missingSet];
  if (!(M.tokens || []).length && !(M.styles && (M.styles.text.length || M.styles.paint.length || M.styles.effect.length)) && !(M.enriched && M.enriched.derived.length)) return { requested: 'shared', resolved: 'standalone', active: false, fallback: 'tokens.css is not generated for this package' };
  if (missing.length) return { requested: 'shared', resolved: 'standalone', active: false, fallback: 'used variables are not defined in tokens.css: ' + missing.join(', ') };
  return { requested: 'shared', resolved: 'shared', active: true, fallback: null };
}
function referenceFiles(M, toks, sharedMode) {
  const files = [], refs = refFileNames(M), embed = !!M.refEmbed, bin = new Map(), shared = sharedMode || referenceCssMode(M, toks);
  if (!refs.length) return files;
  const targets = Object.fromEntries(refs.map(r => [r.id, r.file]));
  const names = shared.active ? null : cssNameMap(toks || M.tokens);
  const all = toks || M.tokens;
  const prepared = names && {
    names, targets: new Map(all.map(t => [t.figmaId, t])), available: availableTokenIds(all), lookup: new Map(all.map(t => [names.byFigma[t.figmaId], t])),
    order: new Map(all.map((t, i) => [t, i])),
    allDep: all.length > 0 && all.every(t => t.origin === 'dependency')
  };
  const subsets = new Map();
  refs.forEach(r => {
    if (!embed) (r.files || []).forEach(f => bin.set(f.path, f.base64));
    let vars = '';
    if (!shared.active) {
      const used = new Set(r.vars || []), key = JSON.stringify([...used].sort());
      if (!subsets.has(key)) {
        if (subsets.size >= 64) subsets.delete(subsets.keys().next().value);
        subsets.set(key, tokensCss(M, toks, used, prepared).content);
      }
      vars = subsets.get(key);
    }
    files.push({ path: 'reference/' + r.file, content: refDoc(M, r, vars, shared, targets), tier: 0 });
  });
  bin.forEach((b64, p) => files.push({ path: 'reference/' + p, content: b64, binary: true, tier: 0 }));
  return files;
}

// ---------- AI control: adherence level 0-10 ----------
const LEVELS = [
  ['Strict', 'Assemble screens only from existing components, using exact variants and sizes from components.md. Copy existing patterns and layouts as they appear in the reference frames.', 'Invent layouts, components, spacing combinations or states.', 'Stop and report `MISSING TOKEN` or `MISSING COMPONENT`.'],
  ['Near-strict', 'Same as 0, and also reorder, repeat or remove existing blocks and change content (text, data).', 'Create new component structures.', 'Stop and report `MISSING TOKEN` or `MISSING COMPONENT`.'],
  ['Faithful', 'Compose new screens from existing components and patterns, using any existing spacing and size tokens.', 'Create new components or variants.', 'Stop and report `MISSING TOKEN` or `MISSING COMPONENT`.'],
  ['Guided', 'Create new layouts and compositions from existing components, using any existing variant or state.', 'Create new component structures.', 'Use the closest existing token and list it under "Closest-match substitutions".'],
  ['Balanced', 'Build simple new components from existing tokens and text styles, following the naming convention.', 'Leave the visual language of the system.', 'Use the closest existing token and list it under "Closest-match substitutions".'],
  ['Flexible', 'Create new components and layouts; vary density, hierarchy and alignment; combine tokens freely.', 'Use values outside the token set.', 'Use the closest existing token and list it under "Closest-match substitutions".'],
  ['Adaptive', 'Propose alternative layouts and flows; extend components with new states or variants built from tokens.', 'Use values outside the token set.', 'Add it to a "Proposed tokens" list (name, value, reason) and reference it by that name.'],
  ['Creative', 'Introduce new patterns, visual hierarchy ideas, motion (using motion tokens if they exist) and imagery placeholders.', 'Use values outside the token set.', 'Add it to a "Proposed tokens" list (name, value, reason) and reference it by that name.'],
  ['Exploratory', 'Rethink layout and structure substantially; deliver 2–3 distinct options; propose new components.', 'Use values outside the token set.', 'Add it to a "Proposed tokens" list (name, value, reason) and reference it by that name.'],
  ['Bold', 'Explore composition, rhythm and expression freely within the palette and type scale.', 'Use values outside the token set.', 'Add it to a "Proposed tokens" list (name, value, reason) and reference it by that name.'],
  ['Open', 'Maximum creative freedom: treat the system as a visual language and propose new tokens, components and patterns.', 'Write a literal value inline. Every value is a token or a named proposed token.', 'Add it to a "Proposed tokens" list (name, value, reason) and reference it by that name.']
];
const clampLevel = n => Math.max(0, Math.min(10, Math.round(Number(n))) || 0);
/** Six approved UI levels map to internal ai-control levels; percentages express exploration, never rule probability. */
const CREATIVITY_STEPS = [['Strict', 0, 0], ['Conservative', 2, 20], ['Balanced', 5, 40], ['Creative', 7, 60], ['Advanced Creative', 9, 80], ['Open', 10, 100]];
function levelPicker() {
  return CREATIVITY_STEPS.map((s, position) => ({
    position, label: s[0], adherence: s[1], creativity: s[2], levelName: LEVELS[s[1]][0], hardConstraints: true
  }));
}
const uiLevelTable = () => tbl(['UI level', 'Name', 'Creative exploration', 'Internal adherence_level'], CREATIVITY_STEPS.map((s, i) => [i, s[0], s[2] + '%', s[1]]));
function levelLine(n) { const L = LEVELS[clampLevel(n)]; return 'Level ' + clampLevel(n) + ' — ' + L[0] + '. You may: ' + L[1] + ' You must not: ' + L[2] + ' If something is missing: ' + L[3]; }
function aiControlMd(level) {
  const n = clampLevel(level), L = LEVELS[n];
  return '---\nadherence_level: ' + n + '\n---\n# AI Control — adherence to the design system\n\nAdherence goes from 0 (follow the rules exactly) to 10 (maximum creative freedom). **Change the number above to change the behavior.** You can also tell the AI: "set adherence_level to 7".\n\n' +
    '## How to use (for AI agents)\n\n1. At the start of every task, read `adherence_level` from the front matter above. Re-read it every time; the user may have changed it.\n2. Apply the "Always" rules and the behavior of the current level.\n3. End your answer with `Adherence level used: N`.\n\n' +
    '## UI creativity levels\n\n' + uiLevelTable() + '\nCreative exploration is not a probability of obeying rules. Hard constraints stay mandatory at every level.\n\n' +
    '## Always (every level)\n\n- Never write a literal color, size, spacing, radius, shadow or font value. Use `var(--name)` from tokens.css and the `.text-*` classes.\n- Never edit tokens.css or the Figma variables and styles.\n- Never use a font, text style or icon that is not in the system. Creativity lives in composition, hierarchy and structure, not in hand-set styles.\n- Hard constraints never relax: every token, component, variant and mode must exist in the package. Unsupported values or modes are reported, not invented.\n- Creativity never changes how values are written: every value stays a token (or a named proposed token at levels 6–10).\n\n' +
    '## Current level: ' + n + ' — ' + L[0] + '\n\n- You may: ' + L[1] + '\n- You must not: ' + L[2] + '\n- If something is missing: ' + L[3] + '\n\n' +
    '## All levels\n\n' + tbl(['Level', 'Name', 'You may', 'You must not', 'If something is missing'], LEVELS.map((x, i) => [i, x[0], x[1], x[2], x[3]]));
}

function agentGuides(mode) {
  const full = mode === 'full' || mode === 'agent';
  const verifier = full ? 'Use the packaged verifier.' : 'Use the development verifier when available.';
  const agents = [
    '# Design system agent instructions', '',
    'Apply these instructions whenever implementing or changing UI that uses this package. If the package lives outside the application repository, explicitly load this file as the design-system instructions. Read `SKILL.md` for the workflow and `agent/context.json` for the task-specific catalog and readiness.', '',
    '## Before writing UI', '',
    '1. Read `agent/context.json` and the current `ai-control.md` if listed. Inspect the validation report and manifest if available. When the verifier is available, run its package command before implementation.',
    '2. Resolve the requested screen against the reference catalog. Preserve applicable shell, navigation, layout, component variants, spacing, typography, surfaces, icons and modes.',
    '3. Identify missing or unresolved values, unavailable component variants, dependencies and fonts needed by the task. If readiness is blocked, report the relevant gaps before claiming design-system compliance. Do not silently substitute values or recreate existing components.',
    '4. Use the existing `tokens.css` and exported component markup and styles. Keep their names, values, selectors and variant identities. Follow the selected creativity policy for genuinely new features.', '',
    '## Before delivery', '',
    verifier + ' Run commands from the design-system package root (or use its absolute script path). Run package verification before implementing and UI verification before delivery.', '',
    '```sh', 'node scripts/verify.mjs package <package-dir>', 'node scripts/verify.mjs ui <ui-dir> --package <package-dir> --strict', '```', '',
    'For dynamically rendered UI, provide a saved rendered HTML document with component markers and the actual styles in the verification directory. Report any checks that could not be performed.',
    'Record relevant references, reused component family and variant IDs, consumed tokens, deviations, unresolved gaps and verification results. Static validation and visual review have distinct evidence.'
  ].join('\n') + '\n';
  return [
    { path: 'AGENTS.md', content: agents, tier: 0 },
    { path: 'guides/component-reuse.md', tier: 1, content: '# Component reuse\n\n1. Search the compact catalog in `agent/context.json` by family name or ID. Select the exported variant whose properties match the task; inspect its HTML and the corresponding family record in `components/index.json` only if more detail is needed.\n2. Reuse its body markup and classes with the unmodified `components.css` and `tokens.css`. Preserve structure, SVG assets, sizing and variant-specific rules. Replace content and attach application behavior where appropriate.\n3. Set `data-component-family-id` to the catalog family ID and `data-component-id` to the selected variant ID on the reused root. Keep each variant identity exact.\n4. Check nested dependencies and required tokens. Report missing evidence instead of replacing existing components by hand. For a genuinely missing component, follow the current `ai-control.md` policy.\n' },
    { path: 'guides/visual-fidelity.md', tier: 1, content: '# Visual fidelity\n\nSelect the closest reference by screen name, page and viewport. Preserve the observed application shell and visual hierarchy. Examine the relevant reference HTML for composition, alignment, density, layout dimensions and typography; use `tokens.css` for design values and the selected component source for reusable markup. Reference evidence can contain unresolved styles, so verify their token definitions first.\n\nCompare the rendered result with the selected reference at the same viewport and mode. Examine layout, navigation, surface roles, text styles, spacing, borders, icons, and fonts. Record any intended differences required by the new feature. If the original screenshot or actual font is unavailable, state the limitation and use the available rendered evidence without claiming pixel-perfect similarity.\n' },
    { path: 'guides/page-generation.md', tier: 1, content: '# Page generation\n\n1. Identify requirements that modify existing content, reuse existing structures, or introduce genuinely new UI.\n2. Select the closest reference and required component variants from `agent/context.json`. Resolve their tokens and dependencies using the listed resources.\n3. Preserve the application shell and existing component styles. Compose new feature content within the current creativity level. Keep unresolved proposals explicit and obtain the required decision before using them as canonical values.\n4. Implement interactions and states. Verify the actual rendered markup, test responsive behavior using available source viewports, and run the visual review described in `guides/visual-fidelity.md`.\n5. Report evidence: reference paths, family/variant IDs, token names, proposed changes, missing items, and verification results.\n' }
  ];
}

function skillMd(M, X, mode, paths) {
  const comps = M.components || [], refs = M.refs || [], html = (M.componentHtml && M.componentHtml.ok) || [];
  const files = ['`AGENTS.md` — execution rules', '`agent/context.json` — compact catalog and preflight readiness'];
  if (paths.has('ai-control.md')) files.push('`ai-control.md` — current creativity policy');
  files.push('`design.md` — rules and overview');
  if (paths.has('tokens.css')) files.push('`tokens.css` — canonical values');
  if (paths.has('components/index.json')) files.push('`components/index.json` — detailed component graph when needed');
  if (paths.has('reference/index.json')) files.push('`reference/index.json` — detailed reference evidence when needed');
  if (paths.has('manifest.json')) files.push('`manifest.json` and `validation-report.json` — capabilities and validation findings');
  const search = paths.has('scripts/verify.mjs') ? [
    '## Find the source for this task',
    'From the package root run `node scripts/verify.mjs lookup . "<screen, component, token or ID>"`. Search one term at a time. Use the original Figma name in its source language. Repeat with the exact ID if several screens match.',
    'Read the returned screen file and bindings. A null file means there is no verified variant to copy. If results are truncated, inspect the matching entry in reference/index.json. Search a neighboring screen for shared navigation if bindings are absent.'
  ].join('\n\n') + '\n\n' : '';
  const retrieval = refs.length ? '## Contextual retrieval\n\nUse the compact `agent/context.json` catalog first. ' + (paths.has('reference/index.json') ? 'Start in `reference/index.json` for detailed evidence; filter `entries` by page, frame name, viewport, component/family ID, variant properties, token variable or pattern ID. ' : '') + 'Do not open every reference. Open only relevant HTML files. Preserve the observed shell and layout and follow resolved links. Links marked `unresolved-in-package` are missing evidence. If a detailed index is available, inspect only matching records and their exceptions.\n\n' : '';
  const verification = '## Verification\n\nBefore implementation, check package readiness. Before delivery, follow `AGENTS.md` and run `node scripts/verify.mjs ui <ui-dir> --package <package-dir> --strict` when available. ' + (paths.has('scripts/verify.mjs') ? 'The standalone verifier is included in this package. ' : 'The verifier is available from the development package when accessible. ') + 'Static checks do not prove visual similarity; report missing evidence, deviations, rendered review and actual verification results.\n\n';
  return '---\nname: ' + slug(M.fileName || 'design-system').slice(0, 50).replace(/-+$/, '') + '-design-system\ndescription: ' + JSON.stringify('Design system exported from the Figma file "' + (M.fileName || '') + '". Use when building UI that must follow these tokens, components and rules.') + '\n---\n' +
    '# ' + (M.fileName || 'Design System') + ' — agent entrypoint\n\n' +
    'Use the exported design system as the source of truth. Read its readiness report before relying on any design value.\n\n' +
    '## Read order\n\n' + files.map((f, i) => (i + 1) + '. ' + f).join('\n') + '\n\n' +
    '## Authority\n\n' +
    '- Values come from `tokens.css` only: colors, spacing, radius, borders, shadows, typography.\n' +
    '- Components come from the exported family and variant catalog; reuse the exact HTML and shared styles when present.\n' +
    '- `reference/` pages are evidence of composition, not a source of values.\n' +
    '- If a value or component is missing, report its identity and follow the current creativity policy; never silently hard-code a replacement.\n\n' +
    search + retrieval +
    '## Implementation checklist\n\n' +
    '1. For a new page, start from the nearest existing screen. For an edit, keep the current shell and change only the requested region. For a fidelity repair, compare the rendered screen at the reference width before changing styles.\n' +
    '2. Map each region (navigation, header, cards, controls, tables) to its reference file, family ID, variant ID and token names. Reuse the application component when its identity matches. Never add markers to an imitation.\n' +
    '3. Load tokens.css before components.css. Check the active theme, text classes and actual font availability. Preserve RTL and isolate mixed-direction identifiers. Do not copy preview body margins or backgrounds.\n' +
    '4. Inspect the first mismatching computed style. Trace its selector and CSS variable to the exported source. Remove overrides, local palettes and fallback literals. Report missing bindings with the affected region and ID.\n\n' +
    '## Rules\n\n' +
    '- Use `var(--name)` and the `.text-*` classes; never literals.\n' +
    '- Keep exported component structure and class names. Retain family and variant identity with component markers.\n' +
    '- Do not edit `tokens.css`, `components.css` or `manifest.json` by hand.\n' +
    '- Follow the creativity policy when available. If absent, report the missing policy and avoid unapproved deviations.\n\n' +
    (mode !== 'minimal' ? '## Task guides\n\n- `guides/component-reuse.md`: reuse existing components and variants.\n- `guides/visual-fidelity.md`: preserve visual identity and review the render.\n- `guides/page-generation.md`: compose features and document evidence.\n\n' : '') +
    verification +
    '## Inventory\n\n' + tbl(['Item', 'Count'], [['Tokens', (M.tokens || []).length], ['Components', comps.length], ['Component HTML', html.length], ['Icons', X && X.icons ? X.icons.total : 0], ['Reference pages', refs.length], ['Observed patterns', X && X.patterns ? X.patterns.stats.patterns : 0], ['Text styles', M.styles.text.length]]) +
    (comps.length ? '\n## Components\n\n' + comps.slice(0, 40).map(c => '- ' + c.name + ' (' + c.kind + ', ' + c.variants + ' variant(s))').join('\n') + '\n' : '') +
    (refs.length ? '\n## References\n\n' + refFileNames(M).slice(0, 40).map(r => '- ' + r.name + ' → `reference/' + r.file + '`').join('\n') + '\n' : '');
}

function agentContext(M, mode, paths, TM, graph, references, validation, dependencies, css) {
  const tokenRows = TM.tokens || [], unavailable = tokenRows.filter(t => !t.cssEmitted || Object.values(t.modes || {}).some(v => v.status !== 'resolved'));
  const families = graph ? graph.families : [];
  const defined = new Set(css.replace(/\/\*[\s\S]*?\*\//g, '').match(/--[\w-]+(?=\s*:)/g) || []);
  const missingVars = vars => [...new Set(vars || [])].filter(v => !defined.has(v)).sort();
  const variantRows = new Map(((graph && M.componentHtml && M.componentHtml.ok) || []).map(v => [v.nodeId || v.figmaId, v]));
  const referenceRows = (references.entries || []).map(r => ({
    id: r.id, name: r.name, page: r.page, file: r.file, width: r.width, height: r.height, rtl: r.rtl,
    cssMode: references.cssMode.resolved, modes: r.modes, familyIds: r.familyIds, patternIds: (r.patterns || []).map(p => p.id),
    vars: r.vars, missingVars: missingVars(r.vars), unresolvedLinks: (r.links || []).filter(l => l.status === 'unresolved-in-package').map(l => l.destinationId), extraction: r.extraction
  }));
  const gaps = [];
  if (!paths.has('tokens.css')) gaps.push('No canonical token stylesheet is included.');
  if (unavailable.length) gaps.push(unavailable.length + ' source token(s) have unavailable CSS or unresolved mode values.');
  const missingReferenceVars = referenceRows.reduce((n, r) => n + r.missingVars.length, 0);
  if (missingReferenceVars) gaps.push(missingReferenceVars + ' reference token binding(s) have no canonical CSS definition.');
  const unresolvedLinks = referenceRows.reduce((n, r) => n + r.unresolvedLinks.length, 0);
  if (unresolvedLinks) gaps.push(unresolvedLinks + ' prototype destinations are outside the exported references.');
  const missingComponentVars = [...variantRows.values()].reduce((n, v) => n + missingVars(v.vars).length, 0);
  if (missingComponentVars) gaps.push(missingComponentVars + ' component token binding(s) have no canonical CSS definition.');
  if (referenceRows.length && !referenceRows.some(r => r.familyIds && r.familyIds.length)) gaps.push('No reference-to-component family links were extracted.');
  if (M.components.length && !families.some(f => f.extraction.exportedVariants)) gaps.push('No reusable component HTML is available.');
  if (dependencies.external.length) gaps.push(dependencies.external.length + ' external font/component dependencies are not bundled.');
  const resources = [...paths].filter(p => !/^(?:components|reference)\/.+\.html$/.test(p) && !p.startsWith('reference/assets/')).sort();
  return {
    schemaVersion: '1.0.0', packageMode: mode, source: M.fileName,
    readiness: { status: validation.errorCount || unavailable.length || missingReferenceVars || missingComponentVars || !paths.has('tokens.css') ? 'blocked' : validation.warningCount || gaps.length ? 'review' : 'ready', validation, gaps },
    resources, tokenStats: TM.stats,
    unavailableTokens: unavailable.map(t => ({ id: t.id, figmaId: t.figmaId, name: t.name, cssVar: t.cssVar, cssEmitted: t.cssEmitted, unavailableModes: Object.entries(t.modes || {}).filter(([, v]) => v.status !== 'resolved').map(([name, v]) => ({ name, status: v.status, aliasId: v.aliasId || null })) })),
    collections: TM.collections, fonts: dependencies.external.filter(d => /font/.test(d.kind)),
    components: families.map(f => ({ id: f.id, name: f.name, page: f.page, kind: f.kind, extraction: f.extraction.status,
      dependencies: f.dependencies.filter(d => d.status !== 'resolved').map(d => ({ id: d.id, name: d.name, status: d.status })),
      variants: f.variants.map(v => { const row = variantRows.get(v.id); return { id: v.id, name: v.name, properties: v.properties, isDefault: v.isDefault, status: v.status, file: v.file, width: row ? row.w : null, height: row ? row.h : null, missingVars: missingVars(row && row.vars) }; }) })),
    references: referenceRows,
    detailIndexes: { components: paths.has('components/index.json') ? 'components/index.json' : null, references: paths.has('reference/index.json') ? 'reference/index.json' : null, tokenMap: paths.has('metadata/token-map.json') ? 'metadata/token-map.json' : null }
  };
}

const r2n = v => Math.round(v * 100) / 100;
const estTokens = s => Math.ceil(String(s).length / 4);
const GENERIC_NAME = /^(frame|group|rectangle|ellipse|vector|section|page|artboard|untitled)[\s_-]*\d*$/i;
const hexRgb = h => { h = String(h).replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; };
function nearestColor(hexv, list) {
  const a = hexRgb(hexv); let best = null;
  list.forEach(t => { const b = hexRgb(t.hex), d = Math.sqrt(Math.pow(a[0] - b[0], 2) + Math.pow(a[1] - b[1], 2) + Math.pow(a[2] - b[2], 2)); if (!best || d < best.d) best = { css: t.css, hex: t.hex, d: Math.round(d * 10) / 10 }; });
  return best;
}
function uniquifyComponents(components) {
  const seen = {}; components.forEach(c => { c.baseName = c.baseName || c.name; });
  components.forEach(c => { const k = c.baseName; seen[k] = (seen[k] || 0) + 1; if (seen[k] > 1) { c.name = k + ' (' + seen[k] + ')'; c.id = 'component.' + slug(c.name); } });
}
function matchTextStyle(t, styles) {
  if (t.size == null) return { exact: [], near: [] };
  const same = styles.filter(s => Math.abs(s.size - t.size) < 0.5), lhPx = s => /px$/.test(s.lineHeight) ? parseFloat(s.lineHeight) : null, cls = s => '.text-' + styleSlug(s.name);
  const exact = same.filter(s => (!t.weight || fontWeightOf(s.fstyle) === t.weight) && (t.lh == null || lhPx(s) == null || Math.abs(lhPx(s) - t.lh) < 0.5));
  return { exact: exact.map(cls), near: same.filter(s => exact.indexOf(s) < 0).map(cls) };
}
const PACKS_RE = [['Iconsax', /(^|\/)(vuesax|iconsax)(\/|$)/i], ['Lucide Icons', /lucide/i], ['Phosphor Icons', /(^|\/)ph[-/]|phosphor/i], ['Tabler Icons', /tabler/i], ['Heroicons', /heroicons?/i], ['Remix Icon', /(^|\/)ri[-/]|remix/i],
  ['Material Symbols', /material|(^|\/)md[-/]/i], ['Font Awesome', /(^|\/)fa[srlb]?[-/]|font ?awesome/i], ['Icons8', /icons8/i], ['Streamline Icons', /streamline/i], ['Radix Icons', /radix/i], ['Fluent UI Icons', /fluent/i], ['Eva Icons', /(^|\/)eva[-/]/i],
  ['Hugeicons', /huge ?icons/i], ['Solar Icons', /solar/i], ['Iconoir', /iconoir/i], ['Iconly', /iconly/i]];
function guessPack(names) {
  let best = null; PACKS_RE.forEach(p => { const n = names.filter(x => p[1].test(x)).length; if (n && (!best || n > best.n)) best = { name: p[0], n }; });
  return best && best.n / Math.max(names.length, 1) >= 0.4 ? best.name : '';
}
function iconSummary(M) {
  const I = M.icons || []; if (!I.length) return null;
  const used = I.filter(i => (i.usedIn || []).length), lib = I.filter(i => !(i.usedIn || []).length), pref = {}, sizes = {};
  I.forEach(i => { const p = i.name.split('/').slice(0, -1).join('/'); if (p) pref[p] = (pref[p] || 0) + 1; sizes[i.w + '×' + i.h] = (sizes[i.w + '×' + i.h] || 0) + 1; });
  const topPref = Object.keys(pref).sort((a, b) => pref[b] - pref[a])[0] || '', topSize = Object.keys(sizes).sort((a, b) => sizes[b] - sizes[a])[0];
  const guess = M.iconPack ? '' : guessPack(I.filter(i => i.named).map(i => i.name)), uniqNames = [...new Set(I.filter(i => i.named).map(i => i.name))];
  const byName = {}; used.forEach(i => { const o = byName[i.name] = byName[i.name] || { name: i.name, w: i.w, h: i.h, kind: i.kind, places: new Set(), n: 0 }; o.n++; (i.usedIn || []).forEach(x => o.places.add(x)); });
  return { total: I.length, uniqueNamed: uniqNames.length, unnamed: I.filter(i => !i.named).length, usedList: Object.keys(byName).sort().map(k => ({ name: k, w: byName[k].w, h: byName[k].h, kind: byName[k].kind, places: [...byName[k].places].sort() })), libraryCount: lib.length, pack: M.iconPack || guess, packSource: M.iconPack ? 'chosen by you' : guess ? 'inferred from icon names' : '', pattern: topPref ? topPref + '/{name}' : '', size: topSize || '', examples: uniqNames.slice(0, 6) };
}
function groupScreens(M) {
  const all = M.screens || [], real = all.filter(s => !s.sheet), sheets = all.filter(s => s.sheet), by = {};
  real.forEach(s => (by[s.page] = by[s.page] || []).push(s));
  const klass = w => w >= 1024 ? 'desktop (≥1024px)' : w <= 480 ? 'mobile (≤480px)' : 'tablet/other';
  return { pages: Object.keys(by).sort().map(pg => { const L = by[pg], sz = {}; L.forEach(s => { const k = klass(s.w); sz[k] = (sz[k] || 0) + 1; }); return { page: pg, count: L.length, sizes: sz, named: [...new Set(L.filter(s => !GENERIC_NAME.test(String(s.name).trim())).map(s => s.name))] }; }), sheets: sheets.length, total: all.length };
}
function deriveTokens(components, taken) {
  const sp = {}, rad = {}, bw = {};
  components.forEach(c => (c.spec || []).forEach(x => { if (x.bound || !x.raw) return; const v = parseFloat(x.raw); if (!isFinite(v) || v <= 0) return; if (/^(padding-|gap$)/.test(x.prop)) sp[v] = (sp[v] || 0) + 1; else if (x.prop === 'border-radius') rad[v] = (rad[v] || 0) + 1; else if (x.prop === 'border-width') bw[v] = (bw[v] || 0) + 1; }));
  const out = [], mk = (map, prefix, cat) => Object.keys(map).map(Number).sort((a, b) => a - b).forEach(v => { let css = '--' + prefix + '-' + String(v).replace('.', '-'); while (taken[css]) css += '-d'; taken[css] = 1; out.push({ css, value: v + 'px', category: cat, uses: map[v], px: v }); });
  mk(sp, 'space', 'spacing'); mk(rad, 'radius', 'radius'); mk(bw, 'border-width', 'border'); return out;
}
const bindingCss = (x, N) => (x.boundId && N.byFigma[x.boundId]) || N.byName[x.bound] || cssVar(x.bound);
function enrichModel(M) {
  if (M.enriched) return M.enriched;
  uniquifyComponents(M.components);
  const N = cssNameMap(M.tokens), taken = {}; Object.keys(N.byFigma).forEach(k => taken[N.byFigma[k]] = 1);
  const colorCandidates = colorValueCandidates(M.tokens);
  const colorToks = M.tokens.filter(t => t.type === 'COLOR').map(t => { const r = Object.values(t.modes)[0]; return r && r.status === 'resolved' && colorCandidates[String(r.value).toUpperCase()].length === 1 ? { css: N.byFigma[t.figmaId], hex: String(r.value).slice(0, 7).toUpperCase(), role: t.role } : null; }).filter(Boolean).sort((a, b) => (a.role === 'semantic' ? 0 : 1) - (b.role === 'semantic' ? 0 : 1));
  const derived = deriveTokens(M.components, taken), dmap = {}; derived.forEach(d => dmap[d.px + '|' + d.category] = d.css);
  const cov = { total: 0, bound: 0, derived: 0, exact: 0, nearest: 0, text: { total: 0, bound: 0, exact: 0, near: 0, none: 0 } }, gaps = {};
  M.components.forEach(c => {
    const lines = [], sp = c.spec || [], get = p => sp.find(x => x.prop === p), box = (names, mapKey) => {
      const items = names.map(n => get(n)); if (!items.some(Boolean)) return null;
      return items.map(x => { if (!x) return '0'; const v = parseFloat(x.raw); if (x.bound) { cov.total++; cov.bound++; return 'var(' + (bindingCss(x, N)) + ')'; } if (!isFinite(v) || v === 0) return '0'; cov.total++; cov.derived++; return 'var(' + dmap[v + '|' + mapKey] + ')'; });
    };
    lines.push('display: flex; flex-direction: ' + ((get('flex-direction') || {}).raw || 'row') + ';'); if (!get('display')) lines.pop();
    const pad = box(['padding-top', 'padding-right', 'padding-bottom', 'padding-left'], 'spacing');
    if (pad && pad.some(v => v !== '0')) lines.push('padding: ' + (pad[0] === pad[2] && pad[1] === pad[3] ? (pad[0] === pad[1] ? pad[0] : pad[0] + ' ' + pad[1]) : pad.join(' ')) + ';');
    const gap = box(['gap'], 'spacing'); if (gap && gap[0] !== '0') lines.push('gap: ' + gap[0] + ';');
    const rd = box(['border-radius'], 'radius'); if (rd && rd[0] !== '0') lines.push('border-radius: ' + rd[0] + ';');
    const bwid = box(['border-width'], 'border');
    const colorOf = x => {
      cov.total++;
      if (x.bound) { cov.bound++; return { v: 'var(' + (bindingCss(x, N)) + ')', note: '' }; }
      const hx = String(x.raw).slice(0, 7).toUpperCase(), nn = nearestColor(hx, colorToks); if (!nn) return { v: x.raw, note: '' };
      if (nn.d === 0) { cov.exact++; return { v: 'var(' + nn.css + ')', note: '' }; }
      cov.nearest++; const g = gaps[hx] = gaps[hx] || { hex: hx, uses: 0, nearest: nn }; g.uses++; return { v: 'var(' + nn.css + ')', note: ' /* Figma: ' + hx + ' has no token; nearest, distance ' + nn.d + ' */' };
    };
    const bc = get('border-color'), bg = get('background-color');
    if (bwid && bc && bwid[0] !== '0') { const cc = colorOf(bc); lines.push('border: ' + bwid[0] + ' solid ' + cc.v + ';' + cc.note); }
    if (bg) { const cc = colorOf(bg); lines.push('background-color: ' + cc.v + ';' + cc.note); }
    const w = get('width'), h = get('height'); if (w && h && !w.bound && !h.bound) lines.push('width: ' + w.raw + '; height: ' + h.raw + '; /* fixed size from Figma */'); else { if (w) lines.push('width: ' + (w.bound ? 'var(' + (bindingCss(w, N)) + ')' : w.raw) + ';'); if (h) lines.push('height: ' + (h.bound ? 'var(' + (bindingCss(h, N)) + ')' : h.raw) + ';'); }
    const texts = [];
    sp.filter(x => x.prop === 'text').forEach(x => { cov.text.total++; if (x.textStyle) { cov.text.bound++; texts.push('"' + x.node + '" → .text-' + styleSlug(x.textStyle)); return; } const m = matchTextStyle({ size: x.size, weight: x.weight, lh: x.lh }, M.styles.text || []); if (m.exact.length) { cov.text.exact++; texts.push('"' + x.node + '" → ' + m.exact[0] + ' (exact match: ' + x.raw + ')'); } else if (m.near.length) { cov.text.near++; texts.push('"' + x.node + '" → closest ' + m.near.slice(0, 2).join(' or ') + ' (same size, weight differs)'); } else { cov.text.none++; texts.push('"' + x.node + '" → no text style has size ' + x.raw + ' (report it, do not invent one)'); } });
    c.css = { lines, texts };
  });
  const patterns = patternData(M);
  M.enriched = { derived, colorGaps: Object.keys(gaps).map(k => gaps[k]).sort((a, b) => b.uses - a.uses), coverage: cov, icons: iconSummary(M), screens: groupScreens(M), patterns, references: referenceIndexData(M, patterns, referenceCssMode(M, M.tokens)) };
  return M.enriched;
}

// ---------- Project context rendering (compact) ----------
function ctxMd(C, rejInf, X, contentPack) {
  const rej = new Set(rejInf || []), L = [];
  const src = k => (C.src && C.src[k]) || '', tag = k => /user/.test(src(k)) ? '' : src(k) ? ' (' + src(k).replace(/\s*\(.*$/, '') + ')' : '';
  if (C.product.name) L.push('- Product: ' + C.product.name + (C.provided && /user/.test(src('Product')) ? '' : ' (from the Figma file name)'));
  if (C.product.description && !C.descAuto) L.push('- Description: ' + C.product.description);
  if (C.users.length) L.push('- Users: ' + C.users.join(', ') + tag('Users')); if (C.goals.length) L.push('- Goals: ' + C.goals.join(', ') + tag('Goals'));
  if (C.capabilities.length) L.push('- Capabilities: ' + C.capabilities.join(', ')); if (C.flows.length) L.push('- Flows: ' + C.flows.join(', '));
  if (C.platforms.length) L.push('- Platforms: ' + C.platforms.join(', ')); if (C.localization.language) L.push('- Language: ' + C.localization.language + tag('Language')); if (C.localization.direction) L.push('- Direction: ' + C.localization.direction + tag('Direction'));
  C.notes.forEach(n => L.push('- Note: ' + n));
  if (X && X.screens && X.screens.total) L.push('- Screens: ' + (X.screens.total - X.screens.sheets) + ' top-level frame(s) on ' + X.screens.pages.length + ' page(s)' + (X.screens.sheets ? ', ' + X.screens.sheets + ' icon sheet(s) excluded' : '') + (contentPack ? ' (details in content.md)' : ''));
  C.inferences.filter(i => !rej.has(i.id)).forEach(i => L.push('- [inference ' + Math.round(i.confidence * 100) + '%] ' + i.statement + ' — ' + i.evidence.join('; ')));
  const miss = C.unknown.filter(u => !(u === 'Product' && C.product.name) && !(u === 'Description' && C.product.description));
  if (miss.length && C.provided) L.push('- Not provided: ' + miss.join(', '));
  return '## Project Context\n\n' + (C.provided ? '' : '_No user-provided context._\n\n') + L.join('\n') + '\n';
}

// ---------- Frame inference (clusters, icon sheets excluded by the caller) ----------
function inferFromFrames(frames, texts) {
  const out = [], w = frames.map(f => f.w).filter(Boolean), n = w.length, narrow = w.filter(x => x <= 480).length, wide = w.filter(x => x >= 1024).length;
  if (n >= 3 && wide >= 2 && wide / n >= 0.15) out.push({ field: 'platforms', value: 'web', statement: 'Platform may include web or desktop', confidence: 0.65, evidence: [wide + ' of ' + n + ' top-level frames are 1024px wide or more'] });
  if (n >= 3 && narrow >= 2 && narrow / n >= 0.15) out.push({ field: 'platforms', value: 'mobile', statement: 'Platform may include mobile', confidence: 0.65, evidence: [narrow + ' of ' + n + ' top-level frames are 480px wide or less'] });
  const t = (texts || []).join(' '), rtl = (t.match(/[\u0590-\u08FF]/g) || []).length, letters = (t.match(/\p{L}/gu) || []).length;
  if (letters >= 12 && rtl / letters > 0.3) {
    out.push({ field: 'direction', value: 'RTL', statement: 'Text direction may be RTL', confidence: 0.7, evidence: [Math.round(rtl / letters * 100) + '% of letters in page, frame and component names are right-to-left script'] });
    const fa = /[\u067E\u0686\u0698\u06AF\u06A9\u06CC]/.test(t);
    out.push({ field: 'language', value: fa ? 'Persian' : 'Arabic', statement: 'Language may be ' + (fa ? 'Persian' : 'Arabic'), confidence: 0.6, evidence: ['right-to-left script found in names' + (fa ? ' (Persian-specific letters present)' : '')] });
  }
  return out;
}

// ---------- Validation (weighted, explainable) ----------
function validate(M, extra) {
  const X = enrichModel(M), issues = (extra || []).slice(), add = (code, severity, entityId, message, recovery) => issues.push({ code, severity, entityId, message, recovery });
  M.tokens.forEach(t => Object.entries(t.modes).forEach(([m, r]) => {
    if (r.status === 'circular') add('TOKEN_CIRCULAR_REFERENCE', 'error', t.id, 'Circular alias in mode "' + m + '".', 'Review token aliases.');
    else if (r.status === 'unresolved') add('TOKEN_UNRESOLVED_REFERENCE', 'error', t.id, 'Alias target missing in mode "' + m + '".', 'Restore or relink the aliased variable.');
    else if (r.status === 'invalid') add('TOKEN_INVALID_VALUE', 'warning', t.id, 'Unsupported value type in mode "' + m + '".', 'Check variable value.');
    else if (r.status === 'resolved' && !r.chain.length && cssValue(t, r.value) === null) add('TOKEN_INVALID_CSS_VALUE', 'error', t.id, 'Value cannot be mapped to valid CSS in mode "' + m + '".', 'Use a standard value or bind the token explicitly.');
  }));
  const sepOf = n => n.includes('/') ? '/' : n.includes('.') ? '.' : n.includes('-') ? '-' : 'none', cnt = {};
  M.tokens.forEach(t => { const s = sepOf(t.name); cnt[s] = (cnt[s] || 0) + 1; });
  const dom = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0]; let bad = 0;
  M.tokens.forEach(t => { if (sepOf(t.name) !== dom) { bad++; add('NAMING_INCONSISTENT', 'warning', t.id, 'Name differs from dominant separator "' + dom + '".', 'Rename for consistency.'); } });
  M.components.forEach(c => {
    if (!c.description) add('COMPONENT_UNDOCUMENTED', 'warning', c.name, 'No description.', 'Add a component description in Figma.');
    if (c.kind === 'component-set' && !c.states.length) add('COMPONENT_NO_STATES', 'info', c.name, 'No State variant property detected.', 'Add a State property if the component is interactive.');
    if (c.css && c.css.texts.some(x => /closest|no text style/.test(x))) add('TEXT_STYLE_NOT_BOUND', 'info', c.name, 'Text is not bound to a text style.', 'Bind the text to the suggested text style in Figma.');
  });
  X.colorGaps.forEach(g => add('COLOR_NOT_TOKENIZED', 'info', g.hex, 'Color used ' + g.uses + '× has no token (nearest ' + g.nearest.css + ', distance ' + g.nearest.d + ').', 'Create a color variable or use the nearest token.'));
  const tr = M.tokens.reduce((a, t) => a + Object.values(t.modes).filter(r => r.status === 'resolved').length, 0), tt = M.tokens.reduce((a, t) => a + Object.keys(t.modes).length, 0), dims = [], cov = X.coverage;
  if (tt) dims.push({ name: 'Token integrity', w: 3, score: Math.round(tr / tt * 100), basis: tr + ' of ' + tt + ' mode values resolved' });
  if (M.tokens.length) dims.push({ name: 'Naming consistency', w: 1, score: Math.round((M.tokens.length - bad) / M.tokens.length * 100), basis: (M.tokens.length - bad) + ' of ' + M.tokens.length + ' names follow "' + dom + '"' });
  if (cov.total) dims.push({ name: 'Variable coverage', w: 3, score: Math.round(cov.bound / cov.total * 100), basis: cov.bound + ' of ' + cov.total + ' style properties in components are bound to Figma variables' });
  if (cov.text.total) dims.push({ name: 'Text-style coverage', w: 2, score: Math.round(cov.text.bound / cov.text.total * 100), basis: cov.text.bound + ' of ' + cov.text.total + ' text layers use a text style' });
  if (M.components.length) {
    const d = M.components.filter(c => c.description).length, s = M.components.filter(c => c.kind === 'component' || c.states.length).length;
    dims.push({ name: 'Documentation', w: 1, score: Math.round(d / M.components.length * 100), basis: d + ' of ' + M.components.length + ' components documented' });
    dims.push({ name: 'State coverage', w: 1, score: Math.round(s / M.components.length * 100), basis: s + ' of ' + M.components.length + ' components with states (or single)' });
  }
  const W = dims.reduce((a, d) => a + d.w, 0);
  return { issues, dims, overall: dims.length ? Math.round(dims.reduce((a, d) => a + d.score * d.w, 0) / W) : null, errors: issues.filter(i => i.severity === 'error').length, warnings: issues.filter(i => i.severity === 'warning').length, info: issues.filter(i => i.severity === 'info').length };
}
function aggregateIssues(issues) {
  const by = {}; issues.forEach(i => { const k = i.severity + '|' + i.code; (by[k] = by[k] || { severity: i.severity, code: i.code, recovery: i.recovery, items: [], message: i.message }).items.push(i.entityId); });
  const rank = { error: 3, warning: 2, info: 1 };
  return Object.keys(by).map(k => by[k]).sort((a, b) => rank[b.severity] * b.items.length - rank[a.severity] * a.items.length || a.code.localeCompare(b.code));
}
// ---------- Markdown builders ----------
const anchorOf = s => String(s).toLowerCase().trim().replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s+/g, '-');
const modeVal = t => { const ks = Object.keys(t.modes); if (ks.length === 1) { const r = t.modes[ks[0]]; return r.status === 'resolved' ? r.value : '(' + r.status + ')'; } return modeStr(t); };
const capList = (a, n) => a.length > n ? a.slice(0, n).join(', ') + ' +' + (a.length - n) : a.join(', ');
function iconsMd(M, X) {
  const I = X.icons; if (!I && !M.iconPack) return '';
  if (!I) return '\n## Icons\n\n- Icon pack: ' + M.iconPack + '\n';
  const L = ['\n## Icons\n', '- Icon pack: ' + (I.pack || 'Not provided') + (I.packSource ? ' (' + I.packSource + ')' : ''), '- Detected: ' + I.total + ' (' + I.uniqueNamed + ' distinct names' + (I.unnamed ? ', ' + I.unnamed + ' without a meaningful name' : '') + ')', '- Used in the selected design: ' + I.usedList.length];
  if (I.size) L.push('- Typical size: ' + I.size + 'px'); if (I.pattern) L.push('- Naming pattern: `' + I.pattern + '`'); if (I.libraryCount) L.push('- ' + I.libraryCount + ' more icons exist in the library but are not used in the selected design' + (I.examples.length ? ' (examples: ' + I.examples.join(', ') + '). The full list is in icons.json (Full / Agent mode)' : ''));
  L.push('', 'Use an icon from the pack by name; never draw a custom icon.', '');
  if (I.usedList.length) L.push(tbl(['Icon', 'Size', 'Used in'], I.usedList.slice(0, 80).map(i => [i.name, i.w + '×' + i.h, capList(i.places, 4)])) + (I.usedList.length > 80 ? '\n_+' + (I.usedList.length - 80) + ' more used icons._\n' : ''));
  return L.join('\n') + '\n';
}
function componentsMd(M, X, TCN) {
  const iconNames = new Set((M.icons || []).map(i => i.name));
  let t = '# Components\n\n';
  const sizeOf = c => { const d = c.variantDims || []; if (!d.length) return ''; const u = [...new Set(d.map(v => v.w + '×' + v.h))]; return u.length === 1 ? u[0] : u.length + ' sizes'; };
  if (M.components.length) {
    t += tbl(['Component', 'Kind', 'Variants', 'Size', 'Page'], M.components.map(c => ['[' + c.name + '](#' + anchorOf(c.name) + ')', c.kind, c.variants, sizeOf(c) || '—', c.page])) + '\n';
    M.components.forEach(c => {
      const head = ['`' + c.id + '`', c.kind, 'page: ' + c.page, c.variants + ' variant(s)', 'figma:' + c.figmaId]; if (c.origin === 'dependency') head.push('dependency of ' + c.requiredBy.join(', '));
      t += '## ' + c.name + '\n\n' + head.join(' · ') + '\n' + (c.description ? '\nPurpose: ' + c.description + '\n' : '') + '\n';
      const d = c.variantDims || [], u = [...new Set(d.map(v => v.w + '×' + v.h))];
      if (u.length > 1) t += '**Dimensions by variant**\n\n' + tbl(['Variant', 'Width', 'Height'], d.map(v => [v.name, v.w + 'px', v.h + 'px'])) + '\n'; else if (u.length === 1) t += '**Size:** ' + u[0] + 'px (all variants)\n\n';
      if (c.properties.length) t += '**Properties**\n\n' + tbl(['Name', 'Type', 'Default', 'Options'], c.properties.map(p => [p.name, p.type, p.default, (p.options || []).join(', ')])) + '\n';
      if (c.states.length) t += '**States:** ' + c.states.join(', ') + '\n\n';
      const tv = c.tokens.map(n => '`' + (TCN.byName[n] || cssVar(n)) + '`'); if (tv.length) t += '**Tokens:** ' + tv.join(', ') + '\n\n';
      const ic = c.dependencies.filter(x => iconNames.has(x) || (X.icons && X.icons.pattern && x.indexOf(X.icons.pattern.split('/{')[0].split('/')[0] + '/') === 0)), oth = c.dependencies.filter(x => ic.indexOf(x) < 0);
      if (oth.length || ic.length) t += '**Uses:** ' + [oth.length ? 'components: ' + oth.join(', ') : '', ic.length ? 'icons: ' + ic.length + ' (' + capList(ic, 4) + ')' : ''].filter(Boolean).join('; ') + '\n\n';
      if (c.css && c.css.lines.length) t += '**Spec (CSS, default variant)**\n\n```css\n.' + slug(c.name) + ' {\n' + c.css.lines.map(l => '  ' + l).join('\n') + '\n}\n```\n\n';
      if (c.css && c.css.texts.length) t += '**Text**\n\n' + c.css.texts.map(x => '- ' + x).join('\n') + '\n\n';
    });
  } else t += NA + '\n';
  return t + iconsMd(M, X);
}
function contentMd(M, rejInf) {
  const X = enrichModel(M), C = M.context, rej = new Set(rejInf || []), list = a => a.map(x => '- ' + x).join('\n'), cats = {}; M.tokens.forEach(t => cats[t.category] = (cats[t.category] || 0) + 1);
  let s = '# Content & Product Handoff\n\n> For a designer or AI agent who continues this product. Facts come from Figma or from you; derived rules and inferences are marked.\n\n';
  s += '## Product\n\n- Name: ' + (C.product.name || 'Not provided') + '\n' + (C.product.description && !C.descAuto ? '- Description: ' + C.product.description + '\n' : '') + '- Source file: ' + M.fileName + '\n';
  const given = [['Users', C.users], ['Goals', C.goals], ['Capabilities', C.capabilities], ['Flows', C.flows]].filter(x => x[1].length);
  given.forEach(x => s += '\n## ' + x[0] + '\n\n' + list(x[1]) + '\n');
  const miss = ['Users', 'Goals', 'Capabilities', 'Flows'].filter(k => !given.some(x => x[0] === k));
  s += '\n## Platforms & Localization\n\n- Platforms: ' + (C.platforms.join(', ') || 'Not provided') + '\n- Language: ' + (C.localization.language || 'Not provided') + '\n- Direction: ' + (C.localization.direction || 'Not provided') + '\n';
  if (C.notes.length) s += '\n## Notes\n\n' + list(C.notes) + '\n';
  const themeN = M.collections.filter(c => c.modes.length > 1);
  s += '\n## Design system at a glance\n\n- Tokens: ' + M.tokens.length + (X.derived.length ? ' + ' + X.derived.length + ' derived' : '') + ' (' + (Object.keys(cats).sort().map(k => k + ' ' + cats[k]).join(', ') || 'none') + ')\n- Themes: ' + (themeN.length ? themeN.map(c => c.name + ' [' + c.modes.join(', ') + ']').join('; ') : 'single mode') + '\n- Text styles: ' + M.styles.text.length + '\n- Components: ' + M.components.length + '\n- Icons: ' + (X.icons ? X.icons.total + ' (pack: ' + (X.icons.pack || 'not provided') + ')' : 'none') + '\n- Token naming separator: "' + domSep(M.tokens) + '"\n';
  s += '\n## Components\n\n' + (M.components.length ? tbl(['Component', 'Variants', 'States', 'Purpose'], M.components.map(c => [c.name, c.variants, c.states.join(', ') || '—', c.description || '—'])) : NA);
  const S = X.screens;
  s += '\n## Screens & structure\n\n';
  if (!S.total) s += NA; else {
    S.pages.forEach(p => { s += '- **' + p.page + '** — ' + p.count + ' frame(s): ' + Object.keys(p.sizes).map(k => p.sizes[k] + ' ' + k).join(', ') + (p.named.length ? '. Named: ' + capList(p.named, 10) : '') + '\n'; });
    if (S.sheets) s += '- ' + S.sheets + ' icon sheet(s) were recognized and are not counted as screens.\n';
  }
  s += '\n## Guidance for continuing (derived from the data)\n\n- Use only variables and `.text-*` classes from tokens.css, written exactly; never hard-code values.\n- Follow the "' + domSep(M.tokens) + '" naming separator and reuse the existing components before creating new ones.\n';
  if (themeN.length) s += '- Support every theme mode: ' + themeN.map(c => c.modes.join(', ')).join('; ') + '.\n';
  const inf = C.inferences.filter(i => !rej.has(i.id));
  if (inf.length) s += '\n## Inferences (not verified)\n\n' + inf.map(i => '- [' + Math.round(i.confidence * 100) + '%] ' + i.statement + ' — ' + i.evidence.join('; ')).join('\n') + '\n';
  if (miss.length) s += '\n## To complete\n\nAdd in the Content step and regenerate: ' + miss.join(', ') + '.\n';
  return s;
}
function rulesMd(M) {
  const themes = (M.collections || []).filter(c => c.modes.length > 1);
  return '\n### Rules for AI agents (mandatory)\n\n1. Use ONLY the CSS variables, `.text-*` classes, paint and shadow variables defined in tokens.css (including the derived tokens), written exactly: `var(--name)`. tokens.css is the single source of truth for values.\n' +
    '2. Never write a literal color, spacing, radius, shadow or font value. Never estimate, round or "normalize" a value. The only literals allowed are the fixed component sizes (width, height) given in components.md.\n3. Typography: use only the `.text-*` classes listed under Typography. Font sizes that are not listed do not exist.\n' +
    '4. Component structure and sizes: take them from components.md (Size and Spec CSS). The Spec already uses tokens; do not guess heights, paddings or radii.\n5. Prefer semantic tokens over primitive tokens.\n' +
    '6. If a needed value does not exist, follow the "If something is missing" line of the current level in ai-control.md (strict levels: stop and report `MISSING TOKEN: <what is needed>`; higher levels: closest token or a named proposed token). Never invent a literal value.\n' +
    (themes.length ? '7. Support every theme mode via `[data-theme="<mode>"]`: ' + [...new Set([].concat(...themes.map(c => c.modes)))].join(', ') + '.\n' : '7. This file has a single mode; no theme switching is needed.\n') +
    '8. Before answering, list every variable and class you used and confirm each exists in tokens.css.\n9. Creative freedom is set by `adherence_level` (0–10) in ai-control.md. Read it before every task. Rules 1 and 2 never change at any level.\n';
}
function packageLintFindings(files, M, mode) {
  const findings = [], byPath = new Map(files.map(f => [f.path, f])), parsed = {};
  const referenceFrames = refFileNames(M), selectedReferenceIds = new Set(referenceFrames.map(r => r.id));
  const sources = new Map(referenceFrames.map(r => [r.id, r]));
  let expectedPatterns, expectedIndex;
  const sourcePatterns = () => expectedPatterns || (expectedPatterns = patternData(M));
  const sourceIndex = () => expectedIndex || (expectedIndex = referenceIndexData(M, sourcePatterns(), referenceCssMode(M, M.tokens)));
  const unresolvedLinks = new Map(referenceFrames.map(r => ['reference/' + r.file, new Set((r.links || []).filter(id => !selectedReferenceIds.has(id)))]));
  const add = (code, severity, file, location, message, recovery) => findings.push({ code, severity, file, location: location || 'root', message, recovery });
  const at = (content, index) => { const before = content.slice(0, Math.max(0, index)); const line = before.split('\n').length, col = index - before.lastIndexOf('\n'); return 'line ' + line + ', column ' + col; };
  const resolveRef = (from, raw) => {
    let value = String(raw || '').trim(); if (!value || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(value)) return null;
    const hash = value.indexOf('#'), anchor = hash >= 0 ? value.slice(hash + 1) : ''; value = value.slice(0, hash >= 0 ? hash : undefined).split('?')[0];
    if (!value && anchor) return { path: from, anchor };
    try { value = decodeURIComponent(value); } catch (e) { return { invalid: true, anchor }; }
    const base = value.startsWith('/') ? [] : from.split('/').slice(0, -1), parts = base.concat(value.split('/')), out = [];
    for (const part of parts) { if (!part || part === '.') continue; if (part === '..') { if (!out.length) return { invalid: true, anchor }; out.pop(); } else out.push(part); }
    return { path: out.join('/'), anchor };
  };
  const checkRef = (file, raw, index, root) => {
    const r = resolveRef(root ? '' : file, raw); if (!r) return;
    const content = (byPath.get(file) || {}).content || '', loc = at(content, index || 0);
    if (r.invalid || !r.path && !r.anchor) { add('PACKAGE_INVALID_REFERENCE', 'error', file, loc, 'Invalid internal reference "' + raw + '".', 'Use a valid package-relative path.'); return; }
    const targetPath = r.path || file, target = byPath.get(targetPath);
    if (!target) { add('PACKAGE_BROKEN_REFERENCE', 'error', file, loc, 'Target "' + raw + '" does not exist.', 'Generate the target or remove the reference.'); return; }
    if (!r.anchor || typeof target.content !== 'string') return;
    const anchor = decodeURIComponent(r.anchor), found = /\.md$/i.test(targetPath)
      ? (target.content.match(/^#{1,6}\s+.+$/gm) || []).some(h => anchorOf(h.replace(/^#{1,6}\s+/, '')) === anchor)
      : new RegExp('\\bid=["\\\']' + anchor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '["\\\']').test(target.content);
    if (!found) add('PACKAGE_BROKEN_ANCHOR', 'error', file, loc, 'Anchor "' + r.anchor + '" does not exist in ' + targetPath + '.', 'Link to an existing heading or element ID.');
  };
  files.forEach(f => {
    if (f.binary || typeof f.content !== 'string') return;
    if (/\.json$/i.test(f.path)) {
      try { parsed[f.path] = JSON.parse(f.content); } catch (e) { add('JSON_INVALID', 'error', f.path, at(f.content, Number((String(e.message).match(/position\s+(\d+)/) || [])[1]) || 0), e.message, 'Fix the JSON syntax.'); }
    }
    if (/\.md$/i.test(f.path)) { const re = /!?\[[^\]]*\]\(\s*(?:<([^>]+)>|([^\s)]+))(?:\s+[^)]*)?\)/g; let m; while ((m = re.exec(f.content))) checkRef(f.path, m[1] || m[2], m.index); }
    if (/\.html$/i.test(f.path)) { const re = /\b(href|src|data-go)\s*=\s*["']([^"']+)["']/g; let m; while ((m = re.exec(f.content))) { if (m[1] === 'data-go' && unresolvedLinks.has(f.path) && unresolvedLinks.get(f.path).has(m[2])) continue; checkRef(f.path, m[2], m.index); } }
    if (/\.(?:css|html)$/i.test(f.path)) {
      const re = /url\(\s*(['"]?)([^)'"\s]+)\1\s*\)/g; let m; while ((m = re.exec(f.content))) checkRef(f.path, m[2], m.index);
      const im = /@import\s+(?:url\()?\s*["']([^"']+)["']/g; while ((m = im.exec(f.content))) checkRef(f.path, m[1], m.index);
    }
    if (/\.css$/i.test(f.path)) {
      const opens = (f.content.match(/\{/g) || []).length, closes = (f.content.match(/\}/g) || []).length;
      if (opens !== closes) add('CSS_UNBALANCED_BLOCK', 'error', f.path, 'root', 'CSS has ' + opens + ' opening and ' + closes + ' closing braces.', 'Fix the generated CSS block structure.');
      const bad = /(?:\[object Object\]|\bundefined\b|\bNaN\b|font-weight\s*:\s*(?:Regular|Bold|Medium)\b)/.exec(f.content);
      if (bad) add('CSS_INVALID_VALUE', 'error', f.path, at(f.content, bad.index), 'Invalid CSS value "' + bad[0] + '".', 'Use a resolved, standards-based CSS value.');
    }
  });
  const schema = (path, predicate, message) => { if (Object.prototype.hasOwnProperty.call(parsed, path) && !predicate(parsed[path])) add('JSON_SCHEMA_INVALID', 'error', path, 'root', message, 'Regenerate the file with the required schema.'); };
  schema('manifest.json', x => x && !Array.isArray(x) && x.entities && !Array.isArray(x.entities), 'manifest.json requires an entities object.');
  schema('components/index.json', x => x && typeof x.schemaVersion === 'string' && Array.isArray(x.components) && Array.isArray(x.failed) && (!Object.prototype.hasOwnProperty.call(x, 'patterns') || x.patterns && Array.isArray(x.patterns.patterns) && x.patterns.stats) && (!Object.prototype.hasOwnProperty.call(x, 'references') || x.references && (x.references.index === null || x.references.index === 'reference/index.json') && x.references.stats), 'Component index requires schemaVersion, components and failed; patterns and a valid Reference Index pointer, when present, require stats.');
  schema('reference/index.json', x => x && x.schemaVersion === '1.0.0' && x.status === 'Observed' && x.role === 'source-evidence-index' && x.cssMode && Array.isArray(x.entries) && x.stats && x.classification && Array.isArray(x.classification.sourceEvidence), 'Reference Index requires schemaVersion, status, role, cssMode, classification, stats and entries.');
  schema('validation-report.json', x => x && Array.isArray(x.issues) && Array.isArray(x.dims), 'Validation report requires issues and dims arrays.');
  schema('metadata.json', x => x && typeof x.schemaVersion === 'string' && typeof x.generatedAt === 'string', 'metadata.json requires schemaVersion and generatedAt.');
  schema('metadata/token-map.json', x => x && Array.isArray(x.tokens) && Array.isArray(x.collections) && x.stats && x.stats.modeValues, 'token-map.json requires stats, collections and tokens.');
  schema('icons.json', Array.isArray, 'icons.json must contain an array.');
  schema('rules/validation-rules.json', Array.isArray, 'validation-rules.json must contain an array.');
  const globalCss = byPath.get('tokens.css');
  const uncommented = s => s.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' '));
  const definitions = css => new Set(css.match(/--[\w-]+(?=\s*:)/g) || []);
  const defined = definitions(uncommented(globalCss ? globalCss.content : ''));
  files.forEach(f => {
    if (f.binary || !/\.(css|html)$/i.test(f.path)) return;
    const css = uncommented(f.content), local = definitions(css);
    const shared = f.path === 'components.css' || /<link\b[^>]*href=["']\.\.\/tokens\.css["']/i.test(css);
    const re = /var\(\s*(--[\w-]+)/g;
    let m;
    while ((m = re.exec(css))) {
      if (!local.has(m[1]) && !(shared && defined.has(m[1]))) add('CSS_TOKEN_UNDEFINED', 'error', f.path, at(f.content, m.index), 'Variable ' + m[1] + ' is unavailable in this document.', 'Inline the required definition or link the canonical stylesheet.');
    }
  });
  const man = parsed['manifest.json'];
  if (man && man.entities && !Array.isArray(man.entities)) {
    const entries = Object.entries(man.entities), tokenEntries = entries.filter(([, e]) => e.source && e.source.type === 'figma_variable'), componentEntries = entries.filter(([, e]) => e.source && /^figma_component/.test(e.source.type));
    if (tokenEntries.length !== M.tokens.length) add('MANIFEST_COUNT_MISMATCH', 'error', 'manifest.json', 'entities', tokenEntries.length + ' token entities do not match ' + M.tokens.length + ' model tokens.', 'Generate manifest statistics from the shared model.');
    if (componentEntries.length !== M.components.length) add('MANIFEST_COUNT_MISMATCH', 'error', 'manifest.json', 'entities', componentEntries.length + ' component entities do not match ' + M.components.length + ' model components.', 'Generate manifest statistics from the shared model.');
    entries.forEach(([id, e]) => {
      const out = e.output || {};
      if (out.cssVar) { if (!globalCss || !defined.has(out.cssVar)) add('MANIFEST_TOKEN_MISSING', 'error', 'manifest.json', 'entities.' + id + '.output.cssVar', out.cssVar + ' is not defined in tokens.css.', 'Use the CSS name generated for this token.'); const md = byPath.get('tokens.md'); if (md && !md.content.includes('`' + out.cssVar + '`')) add('TOKEN_DOCUMENTATION_MISMATCH', 'error', 'tokens.md', 'entities.' + id, out.cssVar + ' is missing from tokens.md.', 'Generate token documentation from the same model.'); }
      if (out.mdPath) checkRef('manifest.json', out.mdPath, 0, true);
      if (out.html) checkRef('manifest.json', out.html, 0, true);
    });
    const inv = man.inventory;
    if (inv && (inv.tokens !== M.tokens.length || inv.components !== M.components.length || inv.references !== (M.refs || []).length)) add('MANIFEST_INVENTORY_MISMATCH', 'error', 'manifest.json', 'inventory', 'Manifest inventory counts do not match the shared model.', 'Generate inventory counts from the extracted model.');
  }
  const tokenMap = parsed['metadata/token-map.json'];
  if (tokenMap && Array.isArray(tokenMap.tokens)) {
    if (tokenMap.tokens.length !== M.tokens.length) add('TOKEN_MAP_COUNT_MISMATCH', 'error', 'metadata/token-map.json', 'tokens', tokenMap.tokens.length + ' token rows do not match ' + M.tokens.length + ' model tokens.', 'Generate token-map.json from the shared model.');
    tokenMap.tokens.forEach(t => { if (t.cssEmitted && (!globalCss || !defined.has(t.cssVar))) add('TOKEN_MAP_CSS_MISMATCH', 'error', 'metadata/token-map.json', 'tokens.' + t.id + '.cssVar', (t.cssVar || '(missing)') + ' is marked emitted but is absent from tokens.css.', 'Use the CSS name generated for this token.'); });
    if (man && man.stats && man.stats.tokens && JSON.stringify(man.stats.tokens) !== JSON.stringify(tokenMap.stats)) add('TOKEN_STATS_MISMATCH', 'error', 'manifest.json', 'stats.tokens', 'Manifest token statistics differ from token-map.json.', 'Generate both statistics objects from one calculation.');
  }
  const index = parsed['components/index.json'];
  if (index && Array.isArray(index.components)) {
    index.components.forEach(c => { if (c.file) checkRef('', c.file, 0, true); (c.usedIn || []).forEach(u => checkRef('', 'reference/' + u, 0, true)); });
    if (index.references && index.references.index) checkRef('', index.references.index, 0, true);
    if (index.coverage && (index.coverage.exportedVariants !== index.components.length || index.coverage.failedVariants !== index.failed.length)) add('COMPONENT_COVERAGE_MISMATCH', 'error', 'components/index.json', 'coverage', 'Component coverage counts do not match the exported and failed rows.', 'Calculate coverage from the shared extraction results.');
    const graph = index.graph;
    if (graph && Array.isArray(graph.families)) {
      const local = new Set(M.components.map(c => c.figmaId));
      if (graph.families.length !== M.components.length) add('COMPONENT_GRAPH_COUNT_MISMATCH', 'error', 'components/index.json', 'graph.families', 'Component graph does not cover every extracted component family.', 'Build graph families from the shared component model.');
      graph.families.forEach(f => {
        (f.dependencies || []).forEach(d => { if (d.status === 'resolved' && !local.has(d.id)) add('COMPONENT_GRAPH_DEPENDENCY_INVALID', 'error', 'components/index.json', 'graph.families.' + f.id + '.dependencies', 'Resolved dependency ' + d.id + ' is absent from the component model.', 'Resolve dependencies by their stable Figma IDs.'); });
        (f.instances || []).forEach(i => { if (i.file) checkRef('', i.file, 0, true); });
      });
      if (graph.stats && (graph.stats.exportedVariants !== index.components.length || graph.stats.failedVariants !== index.failed.length)) add('COMPONENT_GRAPH_STATS_MISMATCH', 'error', 'components/index.json', 'graph.stats', 'Component graph statistics disagree with the component index.', 'Calculate graph and index coverage from the same rows.');
    }
    const observed = index.patterns;
    if (observed && Array.isArray(observed.patterns)) {
      const expected = sourcePatterns(), prints = x => x.map(p => p.fingerprint).sort();
      if (JSON.stringify(observed.stats) !== JSON.stringify(expected.stats)) add('PATTERN_STATS_MISMATCH', 'error', 'components/index.json', 'patterns.stats', 'Observed pattern counts differ from the grouped reference evidence.', 'Group references by normalized structure before calculating pattern counts.');
      if (JSON.stringify(prints(observed.patterns)) !== JSON.stringify(prints(expected.patterns))) add('PATTERN_FINGERPRINT_MISMATCH', 'error', 'components/index.json', 'patterns.patterns', 'Pattern fingerprints differ from the normalized reference structures.', 'Regenerate fingerprints from the shared structure normalization.');
      observed.patterns.forEach(p => (p.occurrences || []).forEach(o => {
        const source = sources.get(o.referenceId);
        if (!source || o.file !== 'reference/' + source.file) add('PATTERN_EVIDENCE_INVALID', 'error', 'components/index.json', 'patterns.patterns.' + p.id + '.occurrences', 'Pattern evidence does not match a source reference and its HTML file.', 'Link observations to the exact exported reference.');
        if (o.file) checkRef('', o.file, 0, true);
      }));
      if (man && man.stats && man.stats.patterns && JSON.stringify(man.stats.patterns) !== JSON.stringify(observed.stats)) add('PATTERN_STATS_MISMATCH', 'error', 'manifest.json', 'stats.patterns', 'Manifest pattern statistics differ from the observed pattern index.', 'Generate both statistics objects from the grouped reference data.');
      const pointer = index.references, expectedRefs = sourceIndex();
      if (pointer && JSON.stringify(pointer.stats) !== JSON.stringify(expectedRefs.stats)) add('REFERENCE_INDEX_STATS_MISMATCH', 'error', 'components/index.json', 'references.stats', 'Reference index statistics differ from the source references and links.', 'Calculate reference counts after building the exact entries.');
      if ((M.refs || []).length && (!pointer || pointer.index !== 'reference/index.json')) add('REFERENCE_INDEX_MISSING', 'error', 'components/index.json', 'references.index', 'References exist but the canonical reference/index.json pointer is missing.', 'Generate reference/index.json and point to it.');
    }
  }
  const refIndex = parsed['reference/index.json'];
  if (mode !== 'minimal' && (M.refs || []).length && !refIndex) add('REFERENCE_INDEX_MISSING', 'error', 'reference/index.json', 'root', 'Canonical Reference Index is missing.', 'Write the source-evidence index for every exported reference.');
  if (refIndex && Array.isArray(refIndex.entries)) {
    const expectedRefs = sourceIndex(), patternIds = new Set((parsed['components/index.json'] && parsed['components/index.json'].patterns && parsed['components/index.json'].patterns.patterns || []).map(p => p.id));
    if (JSON.stringify(refIndex) !== JSON.stringify(expectedRefs)) add('REFERENCE_INDEX_ENTRY_INVALID', 'error', 'reference/index.json', 'root', 'Reference Index differs from the shared reference, pattern and CSS-mode data.', 'Regenerate the canonical index from the shared model.');
    refIndex.entries.forEach(e => {
      const source = sources.get(e.id);
      if (!source || e.file !== 'reference/' + source.file) add('REFERENCE_INDEX_ENTRY_INVALID', 'error', 'reference/index.json', 'entries.' + e.id, 'Reference entry does not match its source frame and HTML file.', 'Link the entry to the exact exported reference.');
      if (e.file) checkRef('', e.file, 0, true);
      (e.patterns || []).forEach(p => { if (!patternIds.has(p.id)) add('REFERENCE_INDEX_PATTERN_INVALID', 'error', 'reference/index.json', 'entries.' + e.id + '.patterns', 'Reference entry points to missing pattern ' + p.id + '.', 'Use pattern IDs from the observed pattern index.'); });
      (e.links || []).forEach(l => { if (l.status === 'resolved' && l.file) checkRef('', l.file, 0, true); if (l.status === 'resolved' && !l.file || l.status !== 'resolved' && l.file) add('REFERENCE_INDEX_LINK_INVALID', 'error', 'reference/index.json', 'entries.' + e.id + '.links', 'Link status and target file disagree.', 'Resolved links require an existing file; unresolved links must not claim one.'); });
    });
    if (man && man.stats && man.stats.references && JSON.stringify(man.stats.references) !== JSON.stringify(refIndex.stats)) add('REFERENCE_INDEX_STATS_MISMATCH', 'error', 'manifest.json', 'stats.references', 'Manifest reference statistics differ from the reference index.', 'Generate both statistics objects from the same reference entries.');
  }
  const names = {}; (M.collections || []).forEach(c => { names[c.name] = (names[c.name] || 0) + 1; });
  Object.keys(names).filter(n => names[n] > 1).forEach(n => add('COLLECTION_DUPLICATE_NAME', 'warning', 'tokens.css', 'collection ' + n, 'Collection name "' + n + '" is ambiguous.', 'Rename duplicate collections in Figma.'));
  (M.collections || []).forEach(c => {
    const list = M.tokens.filter(t => t.collection === c.name), modes = c.modes || [];
    modes.slice(1).forEach(mode => {
      const differs = list.some(t => { const first = t.modes[modes[0]] || Object.values(t.modes)[0], cur = t.modes[mode]; return first && cur && first.status === 'resolved' && cur.status === 'resolved' && (first.value !== cur.value || (first.chain || []).join('|') !== (cur.chain || []).join('|')); });
      if (differs && globalCss && !globalCss.content.includes('[data-theme="' + styleSlug(mode) + '"]')) add('THEME_MODE_MISSING', 'error', 'tokens.css', 'mode ' + mode, 'Mode "' + mode + '" has different values but no theme selector.', 'Emit an explicit mapping for every source mode.');
    });
  });
  return findings;
}
function lintPackage(files, M, mode) {
  const by = p => (files.find(f => f.path === p) || { content: '' }).content, md = files.filter(f => /\.md$/.test(f.path)), mdAll = md.map(f => f.content).join('\n'), tokensTotal = md.reduce((a, f) => a + estTokens(f.content), 0);
  const comp = by('components.md'), design = by('design.md'), css = by('tokens.css'), checks = [], findings = packageLintFindings(files, M, mode);
  const add = (id, label, w, pass, detail, partial) => checks.push({ id, label, w, got: pass ? w : (partial || 0), pass, detail });
  add('size', 'Total Markdown size is small enough for an AI context', 10, tokensTotal <= 30000, '≈ ' + tokensTotal + ' tokens (limit 30000)', tokensTotal <= 60000 ? 5 : 0);
  const iconRows = (comp.split('## Icons')[1] || '').split('\n').filter(l => /^\| /.test(l)).length - 2;
  add('icons', 'Icon library is summarized, not dumped', 10, iconRows <= 80, Math.max(iconRows, 0) + ' icon rows (limit 80)');
  const heads = comp.match(/^## .+$/gm) || [], dup = heads.filter((h, i) => heads.indexOf(h) !== i), ids = (comp.match(/^`component\.[^`]+`/gm) || []), dupId = ids.filter((h, i) => ids.indexOf(h) !== i);
  add('unique', 'Component names and IDs are unique', 10, !dup.length && !dupId.length, dup.length + dupId.length + ' duplicate(s)');
  const noise = (design + by('tokens.md') + comp + css).match(/\d+\.\d{4,}/g) || [];
  add('floats', 'No floating-point noise in numbers', 5, !noise.length, noise.length + ' value(s)');
  let lit = 0; (comp.match(/```css[\s\S]*?```/g) || []).forEach(b => b.split('\n').forEach(l => { const m = l.match(/^\s+([a-z-]+):\s*(.*)$/); if (!m || /^(width|height|min-|max-)/.test(m[1])) return; const v = m[2].replace(/\/\*.*?\*\//g, '').replace(/width:\s*[\d.]+px;?\s*height:\s*[\d.]+px;?/, ''); if (/#[0-9a-fA-F]{3,8}\b/.test(v) || /\b\d*\.?\d+px\b/.test(v)) lit++; }));
  add('literals', 'Spec CSS has no literal colors or spacing (rules match the data)', 10, lit === 0, lit + ' literal line(s)');
  const unguided = (comp.match(/^- ".*"(?! →).*$/gm) || []).length;
  add('text', 'Every text layer has a mapping, a suggestion or an explicit report', 10, unguided === 0, unguided + ' text layer(s) without guidance');
  const boiler = (mdAll.match(/not available from the selected sources/gi) || []).length;
  add('boiler', 'No repeated boilerplate', 5, boiler <= 3, boiler + ' repeated notice(s)');
  const generic = (mdAll.match(/Frame \d{6,}/g) || []).length;
  add('names', 'No meaningless frame names', 5, generic === 0, generic + ' generic name(s)');
  add('dupfacts', 'Frame list appears once (no duplication across files)', 5, !/Frame "/.test(design), /Frame "/.test(design) ? 'frame list in design.md' : 'ok');
  add('order', 'design.md starts with a read order', 5, /### Read order/.test(design), 'read order');
  const mentioned = (design.match(/- Package: ([^\n]+)/) || ['', ''])[1].split(',').map(x => x.trim().replace(/ \(this file\)| \(HTML\)/g, '').replace(/\/ .*$/, '/')).filter(Boolean), missing = mentioned.filter(m => !files.some(f => f.path === m || f.path.indexOf(m) === 0));
  add('exists', 'Every file named in the package line exists', 5, missing.length === 0, missing.length ? 'missing: ' + missing.join(', ') : 'ok');
  add('integrity', 'JSON, internal references, CSS variables and manifests are consistent', 10, findings.length === 0, findings.length + ' finding(s)');
  const multi = (M.collections || []).some(c => c.modes.length > 1), contr = !multi && /Support every theme mode/.test(mdAll + css);
  add('contra', 'No contradictions (themes, rules and data agree)', 5, !contr, contr ? 'theme rule without modes' : 'ok');
  const rows = (by('validation.md').split('## Findings')[1] || '').split('\n').filter(l => /^\| /.test(l)).length - 2, sourceIssues = (M.validation && M.validation.issues) || [];
  add('valid', 'Validation findings are aggregated and self-check reflects source findings', 5, rows <= 25 && !sourceIssues.some(i => i.severity === 'error' || i.severity === 'warning'), Math.max(rows, 0) + ' grouped row(s), ' + sourceIssues.filter(i => i.severity === 'error' || i.severity === 'warning').length + ' error/warning finding(s)');
  const total = checks.reduce((a, c) => a + c.w, 0), got = checks.reduce((a, c) => a + c.got, 0);
  return { score: Math.round(got / total * 100), checks, findings };
}
function gen(M, mode, rejected, rejInf) {
  // Keep small exports readable. Avoid padding the three large machine indexes.
  const indent = (M.refs || []).length + (M.componentHtml && M.componentHtml.ok ? M.componentHtml.ok.length : 0) >= 100 ? 0 : 2;
  const X = enrichModel(M), OS = M.sections, on = k => OS[k] !== false, V = M.validation, rej = new Set(rejected || []), minimal = mode === 'minimal', files = [];
  const toks = M.tokens.map(t => t.categorySource === 'name-heuristic' && rej.has(t.category) ? Object.assign({}, t, { category: 'other' }) : t);
  const cats = {}; toks.forEach(t => (cats[t.category] = cats[t.category] || []).push(t));
  const catNames = Object.keys(cats).sort(), nStyles = M.styles.text.length + M.styles.paint.length + M.styles.effect.length;
  const TC = tokensCss(M, toks), TCN = TC.names, TM = tokenMapData(M, toks, TCN, TC.content), TS = TM.stats, tmById = Object.fromEntries(TM.tokens.map(t => [t.id, t])), allDep = toks.length > 0 && toks.every(t => t.origin === 'dependency');
  const usedStr = t => { const u = t.usedBy || []; return u.length ? capList(u, 4) : '—'; };
  const catTbl = c => tbl(['Figma name', 'CSS variable', 'Role', 'Value', 'Alias', 'Used by'], cats[c].map(t => [t.name + (!allDep && t.origin === 'dependency' ? ' (dependency)' : ''), tmById[t.id].cssEmitted ? '`' + TCN.byFigma[t.figmaId] + '`' : '— (not emitted)', t.role, modeVal(t), (Object.values(t.modes)[0].chain || []).join(' → ') || '—', usedStr(t)]));
  const anyLib = M.styles.text.some(s => s.origin === 'library');
  const textClassTbl = tbl(['Figma text style', 'CSS class', 'Font', 'Size', 'Weight', 'Line height', 'Letter spacing'].concat(anyLib ? ['Origin'] : []), M.styles.text.map(s => [s.name, '`.text-' + styleSlug(s.name) + '`', s.family, s.size + 'px', fontWeightOf(s.fstyle), lhCss(s.lineHeight), lsCss(s.letterSpacing)].concat(anyLib ? [s.origin || 'local'] : [])));
  const themes = M.collections.filter(c => c.modes.length > 1);
  const derivedTbl = X.derived.length ? tbl(['CSS variable', 'Value', 'Used'], X.derived.map(d => ['`' + d.css + '`', d.value, d.uses + '×'])) : '';
  const gapTbl = X.colorGaps.length ? tbl(['Figma color', 'Used', 'Nearest token', 'Distance'], X.colorGaps.map(g => [g.hex, g.uses + '×', '`' + g.nearest.css + '` (' + g.nearest.hex + ')', g.nearest.d])) : '';

  // ---- tokens.md
  if ((on('tokens') && (toks.length || M.styles.paint.length || M.styles.effect.length || X.derived.length)) && !minimal) {
    let t = '# Tokens\n\nValues live in `tokens.css`; this file explains them.\n\n## Accounting\n\n' + tbl(['Measure', 'Count'], [['Source tokens', TS.sourceTokens], ['Tokens with aliases', TS.aliasTokens], ['Mode values', TS.modeValues.total], ['Resolved mode values', TS.modeValues.resolved], ['Unresolved / circular / invalid mode values', TS.modeValues.unresolved + ' / ' + TS.modeValues.circular + ' / ' + TS.modeValues.invalid], ['CSS variables emitted from source tokens', TS.cssVariables], ['Source tokens not emitted', TS.notEmitted], ['Ambiguous shared color values', TS.ambiguousValues]]) + '\nCounts differ by definition: a source token can contain several mode values, and unresolved or unsupported tokens are not emitted as CSS variables.\n\n';
    catNames.forEach(c => { t += '## ' + c + '\n\n' + (cats[c][0].categorySource === 'name-heuristic' ? '_Category inferred from variable names._\n\n' : '') + catTbl(c) + '\n'; });
    if (derivedTbl) t += '## Derived tokens\n\nValues used in the design that have no Figma variable. They are real tokens in tokens.css; use them instead of literals.\n\n' + derivedTbl + '\n';
    if (gapTbl) t += '## Colors used but not tokenized\n\nA design-system gap: these colors appear in components without a variable. The nearest token is used in the Spec CSS.\n\n' + gapTbl + '\n';
    if (M.styles.paint.length) t += '## Paint styles\n\n' + tbl(['Style', 'CSS variable', 'Value', 'Origin'], M.styles.paint.map(s => [s.name, s.css ? '`--paint-' + styleSlug(s.name) + '`' : '—', s.value, s.origin || 'local'])) + '\n';
    if (M.styles.effect.length) t += '## Effect styles\n\n' + tbl(['Style', 'CSS variable', 'Value', 'Origin'], M.styles.effect.map(s => [s.name, s.css ? '`--shadow-' + styleSlug(s.name) + '`' : '—', s.value, s.origin || 'local'])) + '\n';
    files.push({ path: 'tokens.md', content: t, tier: 1 });
  }
  // ---- components.md, content.md
  if (!minimal && on('components') && (M.components.length || (M.icons || []).length || M.iconPack)) files.push({ path: 'components.md', content: componentsMd(M, X, TCN), tier: 1 });
  if (M.contentPack) files.push({ path: 'content.md', content: contentMd(M, rejInf), tier: 0 });
  // ---- tokens.css, reference, component HTML, ai-control
  if (toks.length || nStyles || X.derived.length) files.push({ path: 'tokens.css', content: TC.content, tier: 0 });
  const referenceCss = referenceCssMode(M, toks);
  X.references.cssMode = referenceCss;
  referenceFiles(M, toks, referenceCss).forEach(f => files.push(f));
  if ((M.refs || []).length) files.push({ path: 'reference/index.json', content: JSON.stringify(X.references, null, indent), tier: 1 });
  const referencePointer = { schemaVersion: X.references.schemaVersion, status: X.references.status, index: (M.refs || []).length ? 'reference/index.json' : null, stats: X.references.stats };
  const CH = M.componentHtml || { ok: [], failed: [] }, compFiles = {};
  const compUsed = {};
  refFileNames(M).forEach(r => (r.components || []).forEach(u => {
    const page = r.file || r.name + '.html';
    [u.id, u.familyId].forEach(k => { if (k) ((compUsed[k] = compUsed[k] || new Set()).add(page)); });
  }));
  let componentGraph = null;
  if (!minimal && (CH.ok.length || CH.failed.length || (M.refs || []).length)) {
    const used = {}, rows = [];
    let ccss = '/* Component HTML rendered by ' + (CH.engine || 'the HTML engine') + '. Values come from tokens.css. */\n';
    CH.ok.forEach(c => {
      const file = 'components/' + fileSlug(c.name, used) + '.html';
      compFiles[c.figmaId] = file;
      ccss += '\n/* ' + c.name + ' */\n' + c.css + '\n';
      const doc = '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>' + escH(c.name) + ' — component</title>\n' + fontsLink(c.fonts) + '<style>' + REF_CSS + '</style>\n<link rel="stylesheet" href="../tokens.css">\n<link rel="stylesheet" href="../components.css">\n</head>\n<body style="margin:24px;background:#fff">\n' + c.html + '\n</body>\n</html>\n';
      files.push({ path: file, content: doc, tier: 1 });
      rows.push({ id: c.id, name: c.name, figmaId: c.figmaId, nodeId: c.nodeId || c.figmaId, familyId: c.meta && c.meta.familyId || c.variantOf || c.figmaId, variantOf: c.variantOf || null, isDefault: c.isDefault !== false, className: c.className, file, width: c.w, height: c.h, nodes: c.nodes, vars: c.vars, metadata: c.meta || null, usedIn: Array.from(compUsed[c.figmaId] || (c.meta && compUsed[c.meta.familyId]) || []).sort() });
    });
    const graph = componentGraphData(M, rows, CH.failed); componentGraph = graph;
    if (CH.ok.length) files.push({ path: 'components.css', content: ccss, tier: 0 });
    files.push({ path: 'components/index.json', content: JSON.stringify({ schemaVersion: '1.1.0', engine: CH.engine || null, coverage: CH.coverage || { sourceFamilies: M.components.length, sourceVariants: M.components.reduce((n, c) => n + (c.variants || 1), 0), exportedFamilies: graph.families.filter(f => f.extraction.exportedVariants > 0).length, exportedVariants: rows.length, failedVariants: CH.failed.length }, components: rows, failed: CH.failed, graph, patterns: X.patterns, references: referencePointer }, null, indent), tier: 1 });
  }
  if (toks.length || nStyles) files.push({ path: 'ai-control.md', content: aiControlMd(M.adherence === undefined ? 3 : M.adherence), tier: 0 });
  agentGuides(mode).forEach(f => files.push(f));
  const agentContextFile = { path: 'agent/context.json', content: '{}', tier: 0 };
  files.push(agentContextFile);
  const maxTier = { minimal: 0, standard: 1, full: 2, agent: 3 }[mode];
  if (maxTier >= 2) {
    const previews = CH.ok.map(c => ({ name: c.name, file: compFiles[c.figmaId], width: c.w + 48, height: c.h + 48 }));
    if (previews.length || X.references.entries.length) files.push({ path: 'preview.html', content: previewHtml(M.fileName, X.references.entries, previews), tier: 2 });
    const verifier = typeof GDS_AGENT_VERIFIER !== 'undefined' ? GDS_AGENT_VERIFIER : require('../scripts/portable-verifier.cjs')();
    files.push({ path: 'scripts/verify.mjs', content: verifier, tier: 2 });
  }
  const agentPaths = new Set(files.filter(f => f.tier <= maxTier).map(f => f.path).concat(['SKILL.md', 'design.md']));
  if (maxTier >= 1 && on('validation')) agentPaths.add('validation.md');
  if (maxTier >= 2) ['manifest.json', 'validation-report.json', 'metadata/token-map.json', 'metadata.json'].forEach(p => agentPaths.add(p));
  if (maxTier >= 2 && (M.icons || []).length) agentPaths.add('icons.json');
  if (maxTier >= 3) agentPaths.add('rules/validation-rules.json');
  files.push({ path: 'SKILL.md', content: skillMd(M, X, mode, agentPaths), tier: 0 });
  // ---- validation.md (self-check added after lint)
  const agg = aggregateIssues(V.issues), fixFirst = agg.slice(0, 3);
  const validationBase = '# Validation\n\n## Health' + (V.overall === null ? '' : ': ' + V.overall + '%') + '\n\n' + (tbl(['Dimension', 'Weight', 'Score', 'Basis'], V.dims.map(x => [x.name, x.w, x.score + '%', x.basis])) || NA) +
    (fixFirst.length ? '\n## Fix first\n\n' + fixFirst.map((a, i) => (i + 1) + '. **' + a.code + '** ×' + a.items.length + ' — ' + a.recovery).join('\n') + '\n' : '') +
    '\n## Findings\n\n' + (agg.length ? tbl(['Severity', 'Code', 'Count', 'Affected', 'How to fix'], agg.map(a => [a.severity, a.code, a.items.length, capList(a.items, 6), a.recovery])) : '_No findings._\n');
  // ---- design.md (read order uses real sizes)
  const sizeOf = f => f ? '≈ ' + estTokens(f.content) + ' tokens' : '';
  const cs = X.coverage, covPct = cs.total ? Math.round(cs.bound / cs.total * 100) : null;
  const pkgNames = ['AGENTS.md', 'SKILL.md', 'agent/context.json', 'design.md', 'tokens.css', 'tokens.md', 'components.md', 'content.md', 'ai-control.md', 'validation.md'];
  const present = n => agentPaths.has(n);
  const hasRefs = M.refs && M.refs.length, fileOf = n => files.find(f => f.path === n);
  const readOrder = [['AGENTS.md', 'Agent execution and delivery rules', sizeOf(fileOf('AGENTS.md'))], ['SKILL.md', 'Workflow and targeted retrieval', sizeOf(fileOf('SKILL.md'))], ['agent/context.json', 'Compact catalog and readiness', 'read first'], ['design.md', 'Rules, typography, overview', 'this file'], ['tokens.css', 'ALL values: variables, text classes, shadows (single source of truth)', sizeOf(fileOf('tokens.css'))], ['ai-control.md', 'Creative freedom level (read before every task)', sizeOf(fileOf('ai-control.md'))],
    ['components.md', 'Component list, sizes and Spec CSS; open only the component you need', sizeOf(fileOf('components.md'))], ['components/index.json', 'Component graph, observed patterns and a pointer to the reference index', sizeOf(fileOf('components/index.json'))], ['reference/index.json', 'Canonical reference source-evidence index and CSS mode', sizeOf(fileOf('reference/index.json'))], ['tokens.md', 'Explains tokens: names, usage, gaps', sizeOf(fileOf('tokens.md'))], ['content.md', 'Product, users, screens (context only)', sizeOf(fileOf('content.md'))],
    ['validation.md', 'Design-system health and what to fix', '≈ ' + estTokens(validationBase) + ' tokens']].filter(r => present(r[0]));
  const pkgLine = pkgNames.filter(present).join(', ') + (hasRefs ? ', reference/ (one HTML per frame)' : '') + (agentPaths.has('components.css') ? ', components/ (HTML)' : '');
  let d = '# Design System\n\n## Overview\n\n- Source: Figma file "' + M.fileName + '"\n- Scope: ' + (M.pages.join(', ') || 'none') + '\n- Entities: ' + toks.length + ' tokens' + (X.derived.length ? ' (+' + X.derived.length + ' derived)' : '') + ', ' + M.components.length + ' components, ' + (X.icons ? X.icons.total + ' icons (' + (X.icons.pack || 'pack not provided') + '), ' : '') + nStyles + ' styles\n' +
    (covPct === null ? '' : '- Variable coverage: ' + cs.bound + ' of ' + cs.total + ' style properties in components use Figma variables (' + covPct + '%); the rest use derived or nearest tokens, so Spec CSS never needs literals.\n') + '- Dependency policy: ' + M.depPolicy + ' (' + M.depSummary.tokens + ' token(s), ' + M.depSummary.components + ' component(s) included as dependencies)\n- Package: ' + pkgLine + '\n';
  d += '\n### Read order\n\n' + tbl(['File', 'Purpose', 'Size'], readOrder.map(r => ['`' + r[0] + '`', r[1], r[2]])) + RULES_PLACEHOLDER;
  d = d.replace(RULES_PLACEHOLDER, rulesMd(M));
  const sec = {};
  sec.projectContext = ctxMd(M.context, rejInf, X, M.contentPack === true);
  sec.tokens = '## Tokens\n\nSource of truth for values: `tokens.css` (exact Figma names in comments).\n\n' + (!toks.length ? NA : minimal ? catNames.map(c => '### ' + c + '\n\n' + catTbl(c)).join('\n') : tbl(['Category', 'Count'], catNames.map(c => [c, cats[c].length])) + (X.derived.length ? '\nDerived tokens: ' + X.derived.length + ' (spacing, radius, border widths used in the design)\n' : '') + (nStyles ? '\nStyles: ' + M.styles.text.length + ' text, ' + M.styles.paint.length + ' paint, ' + M.styles.effect.length + ' effect\n' : '') + '\nDetails: tokens.md\n');
  sec.themes = '## Themes\n\n' + (themes.length ? tbl(['Collection', 'Modes'], themes.map(c => [c.name, c.modes.join(', ')])) : 'Single mode. No theme switching.\n');
  sec.typography = '## Typography\n\nUse only these text styles (classes are defined in tokens.css).\n\n' + (!M.styles.text.length ? NA : textClassTbl);
  sec.components = '## Components\n\n' + (M.components.length ? tbl(['Component', 'Kind', 'Variants', 'States'], M.components.map(c => [minimal ? c.name : '[' + c.name + '](components.md#' + anchorOf(c.name) + ')', c.kind, c.variants, c.states.join(', ') || '—'])) + (X.icons ? '\nIcons: ' + X.icons.total + ' (pack: ' + (X.icons.pack || 'not provided') + (minimal ? ')' : '), see components.md') + '\n' : '') : NA);
  sec.patterns = '## Patterns\n\n' + (X.patterns.stats.patterns ? 'Observed HTML structures: ' + X.patterns.stats.patterns + ' across ' + X.patterns.stats.references + ' reference(s); ' + X.patterns.stats.repeatedPatterns + ' structure(s) repeat. Fingerprints exclude text, generated classes, styles, node IDs and variant values. Evidence, exceptions and normalized trees are in components/index.json. These observations are not inferred semantic rules.\n' : NA);
  sec.validation = '## Validation\n\n- Health: ' + (V.overall === null ? 'n/a' : V.overall + '%') + ' · Errors ' + V.errors + ' · Warnings ' + V.warnings + ' · Info ' + V.info + (minimal ? '' : ' (details: validation.md)') + '\n';
  const order = ['projectContext', 'tokens', 'themes', 'typography', 'components', 'patterns'], out = order.filter(k => (k === 'projectContext' ? on('projectContext') : on(k))).map(k => sec[k]);
  const absent = UNS.filter(u => on(u[0])).map(u => u[1]);
  d += '\n' + out.join('\n') + (absent.length ? '\n## Other sections\n\n' + absent.join(', ') + ': not available from the selected sources.\n' : '') + (on('validation') ? '\n' + sec.validation : '');
  const designFile = { path: 'design.md', content: d, tier: 0 };
  files.push({ path: 'metadata/token-map.json', content: JSON.stringify(TM, null, 2), tier: 2 });
  const fileKey = figmaFileKey(), external = [], extKey = new Set();
  const addExternal = (kind, name, source) => { name = String(name || '').trim(); if (!name) return; const key = kind + '\u0000' + name; if (extKey.has(key)) return; extKey.add(key); external.push({ kind, name, source, status: 'not-bundled' }); };
  (M.styles.text || []).forEach(s => addExternal(isGoogleFont(s.family) ? 'google-font' : 'custom-font', s.family, 'text-style'));
  (M.refs || []).forEach(r => Object.keys(r.fonts || {}).forEach(name => addExternal(isGoogleFont(name) ? 'google-font' : 'custom-font', name, 'reference')));
  if (componentGraph) componentGraph.families.forEach(f => (f.dependencies || []).filter(d => d.status === 'external').forEach(d => addExternal('external-component', d.name, 'component-graph')));
  const bundledAssets = [];
  (M.refs || []).filter(r => !M.refEmbed).forEach(r => (r.files || []).forEach(f => bundledAssets.push({ path: 'reference/' + f.path, kind: 'figma-image', sourceReference: r.name })));
  const unresolvedModes = TS.modeValues.unresolved + TS.modeValues.circular + TS.modeValues.invalid;
  const failedVariants = CH.failed.length, exportedVariants = CH.ok.length, sourceVariants = CH.coverage ? CH.coverage.sourceVariants : M.components.reduce((n, c) => n + (c.variants || 1), 0);
  const fallbackRefs = (M.refs || []).filter(r => /builtin/.test(String(r.engine || '')));
  const componentStatus = !M.components.length ? 'empty' : failedVariants ? (exportedVariants ? 'partial' : 'failed') : exportedVariants ? 'supported' : 'unavailable';
  const referenceStatus = !(M.refs || []).length ? 'empty' : fallbackRefs.length ? 'partial' : 'supported';
  const sourceScope = M.scope || {};
  const limitations = [];
  if (!fileKey) limitations.push('Stable Figma file ID is unavailable in this plugin context; source.fileKey is null rather than inferred.');
  if (failedVariants) limitations.push(failedVariants + ' source component variant(s) could not be exported as HTML.');
  if (componentGraph && componentGraph.stats.missingDependencies) limitations.push(componentGraph.stats.missingDependencies + ' nested component dependency/dependencies are missing.');
  if (componentGraph && componentGraph.stats.externalDependencies) limitations.push(componentGraph.stats.externalDependencies + ' nested component dependency/dependencies are external.');
  if (fallbackRefs.length) limitations.push(fallbackRefs.length + ' reference frame(s) used the built-in fallback renderer instead of fig-engine.');
  if (external.length) limitations.push(external.length + ' external font/component dependency/dependencies are declared but not bundled.');
  limitations.push('Font files and asset licenses are not packaged by this build; the canonical asset/license contract remains undecided.');
  limitations.push('Binary output fingerprints are computed over the encoded payload; offline Verify checks their presence but not byte equality.');
  limitations.push('Static package verification cannot prove visual similarity or UX quality.');
  const man = {
    formatVersion: '3.0.0', packageType: 'global-design-system', generatorVersion: GENERATOR_VERSION,
    source: { type: 'figma', name: M.fileName, fileKey, fileKeyStatus: fileKey ? 'available' : 'unavailable' },
    scope: { pages: M.pages.slice(), pageIds: sourceScope.pageIds || null, collections: (M.collections || []).map(c => ({ id: c.id || null, name: c.name, modes: c.modes.slice() })), collectionIds: sourceScope.collectionIds || null, categories: sourceScope.categories || null, styles: sourceScope.styles !== false, icons: sourceScope.icons !== false, referenceFrames: (M.refs || []).length },
    capabilities: {
      tokens: { status: !toks.length ? 'empty' : unresolvedModes ? 'partial' : 'supported', coverage: TS },
      components: { status: componentStatus, coverage: { families: M.components.length, sourceVariants, exportedVariants, failedVariants } },
      references: { status: referenceStatus, coverage: X.references.stats },
      patterns: { status: X.patterns.stats.patterns ? 'supported' : 'empty', coverage: X.patterns.stats },
      validation: { status: 'supported', reportPath: 'validation-report.json' }
    },
    inventory: { tokens: toks.length, components: M.components.length, componentVariants: CH.ok.length, references: (M.refs || []).length, patterns: X.patterns.stats.patterns },
    dependencies: { external, bundledAssets, bundledFonts: [] },
    limitations,
    entities: {}, stats: { tokens: TS, patterns: X.patterns.stats, references: X.references.stats },
    validation: { status: V.errors ? 'error' : V.warnings ? 'warning' : 'pass', errorCount: V.errors, warningCount: V.warnings, reportPath: 'validation-report.json' }
  };
  toks.forEach(t => man.entities[t.id] = { source: { type: 'figma_variable', id: t.figmaId }, output: { mdPath: 'tokens.md#' + slug(t.category), cssVar: tmById[t.id].cssEmitted ? TCN.byFigma[t.figmaId] : null, status: tmById[t.id].status } });
  M.components.forEach(c => man.entities[c.id] = { source: { type: 'figma_' + c.kind.replace('-', '_'), id: c.figmaId }, output: { mdPath: 'components.md#' + anchorOf(c.name), html: compFiles[c.figmaId] || null } });
  const manifestFile = { path: 'manifest.json', content: JSON.stringify(man, null, 2), tier: 2 };
  // ---- lint -> validation.md
  const prelim = [designFile].concat(files, on('validation') ? [{ path: 'validation.md', content: validationBase, tier: 1 }] : [], manifestFile).filter(f => f.tier <= maxTier);
  const lint = lintPackage(prelim, M, mode); M.lint = lint;
  const packageErrors = lint.findings.filter(i => i.severity === 'error').length, packageWarnings = lint.findings.filter(i => i.severity === 'warning').length;
  man.validation = { status: V.errors + packageErrors ? 'error' : V.warnings + packageWarnings ? 'warning' : 'pass', errorCount: V.errors + packageErrors, warningCount: V.warnings + packageWarnings, reportPath: 'validation-report.json' };
  const agentValidation = Object.assign({}, man.validation, { reportPath: agentPaths.has('validation-report.json') ? 'validation-report.json' : agentPaths.has('validation.md') ? 'validation.md' : null });
  agentContextFile.content = JSON.stringify(agentContext(M, mode, agentPaths, TM, componentGraph, X.references, agentValidation, man.dependencies, TC.content), null, indent);
  manifestFile.content = JSON.stringify(man, null, 2);
  const packageFindings = lint.findings.length ? '\n## Package findings\n\n' + tbl(['Severity', 'Code', 'File', 'Location', 'Finding'], lint.findings.map(i => [i.severity, i.code, i.file, i.location, i.message])) : '';
  const validation = validationBase + packageFindings + '\n## Package self-check: ' + lint.score + ' / 100\n\n' + tbl(['Check', 'Result', 'Detail'], lint.checks.map(c => [c.label, c.pass ? 'pass' : 'FAIL', c.detail]));
  if (on('validation')) files.push({ path: 'validation.md', content: validation, tier: 1 });
  files.unshift(designFile);
  files.push({ path: 'metadata.json', content: JSON.stringify({ schemaVersion: '1.0.0', generatorVersion: GENERATOR_VERSION, generatedAt: new Date().toISOString(), source: 'figma', sourceFileName: M.fileName, scopePages: M.pages, mode, packageQuality: lint.score }, null, 2), tier: 2 });
  files.push(manifestFile, { path: 'validation-report.json', content: JSON.stringify(Object.assign({}, V, { packageQuality: lint.score, packageFindings: lint.findings, packageErrorCount: packageErrors, packageWarningCount: packageWarnings }), null, 2), tier: 2 });
  if ((M.icons || []).length) files.push({ path: 'icons.json', content: JSON.stringify((M.icons || []).map(i => ({ name: i.name, named: i.named, kind: i.kind, size: i.w + 'x' + i.h, confidence: i.confidence, usedIn: i.usedIn, figmaId: i.figmaId })), null, 2), tier: 2 });
  files.push({ path: 'rules/validation-rules.json', content: JSON.stringify([...new Set(V.issues.map(i => i.code))].sort().map(c => ({ ruleId: c, source: 'derived', deterministic: true })), null, 2), tier: 3 });
  const output = files.filter(f => f.tier <= { minimal: 0, standard: 1, full: 2, agent: 3 }[mode]), manifestOutput = output.find(f => f.path === 'manifest.json');
  if (manifestOutput) {
    man.outputs = {
      algorithm: 'fnv1a32-dual+length',
      excluded: [{ path: 'manifest.json', reason: 'self-reference' }, { path: 'metadata.json', reason: 'contains generatedAt' }],
      files: output.filter(f => f.path !== 'manifest.json' && f.path !== 'metadata.json').map(f => ({ path: f.path, binary: !!f.binary, length: String(f.content || '').length, fingerprint: contentFingerprint(f.content) })).sort((a, b) => a.path.localeCompare(b.path))
    };
    manifestOutput.content = JSON.stringify(man, null, 2);
  }
  return output;
}
const RULES_PLACEHOLDER = '\n@@RULES@@\n';

// ---------- Prompt generator (pure) ----------
const OUT_FMT = {
  spec: ['Design specification', 'A structured, tool-agnostic specification: layout tree, which token and component each element uses, every state, and responsive behaviour. No code.'],
  html: ['HTML + CSS', 'Semantic HTML and CSS that uses CSS custom properties named after the tokens below. No hard-coded colors, sizes or radii.'],
  react: ['React + TypeScript', 'Functional React components in TypeScript. Map tokens to CSS variables or a Tailwind theme. Components must mirror the listed design-system components.'],
  swiftui: ['SwiftUI', 'SwiftUI views with a Theme type that holds the tokens below. Mirror the listed components.'],
  figma: ['Figma Plugin API code', 'JavaScript for the Figma Plugin API that builds the frame from the existing variables and components by name. Do not create new styles.']
};
function promptData(M) {
  const first = t => { const r = Object.values(t.modes)[0]; return r && r.status === 'resolved' ? r.value : '(' + (r ? r.status : 'n/a') + ')'; };
  return { name: M.context.product.name || M.fileName, description: M.context.product.description, users: M.context.users, goals: M.context.goals, platforms: M.context.platforms,
    language: M.context.localization.language, direction: M.context.localization.direction, themes: M.collections.map(c => c.name + ' [' + c.modes.join(', ') + ']'),
    tokens: M.tokens.map(t => ({ name: t.name, css: cssNameMap(M.tokens).byFigma[t.figmaId], category: t.category, role: t.role, value: first(t) })), textStyles: M.styles.text.map(s => '.text-' + styleSlug(s.name) + ' — ' + s.font + ' ' + s.size + 'px, line ' + s.lineHeight + ' (Figma: ' + s.name + ')'),
    components: M.components.map(c => ({ name: c.name, variants: c.variants, states: c.states, props: c.properties.map(p => p.name) })), icons: (M.icons || []).filter(i => i.named).map(i => i.name), iconPack: M.iconPack || '', sep: domSep(M.tokens), files: M.fileList || [] };
}
function buildPrompt(o, d) {
  o = o || {}; d = d || {};
  const f = OUT_FMT[o.format] || OUT_FMT.spec, NP = 'Not provided', lvl = o.detail || 'standard', states = o.states && o.states.length ? o.states : ['default', 'hover', 'focus', 'disabled'];
  const tok = d.tokens || [], comps = d.components || [], L = [], H = t => L.push('', '# ' + t, ''), cap = (a, n) => a.length > n ? a.slice(0, n).concat(['… (' + (a.length - n) + ' more in the attached files)']) : a;
  const sem = tok.filter(t => t.role === 'semantic'), pick = lvl === 'full' ? tok : (sem.length ? sem : tok), tn = lvl === 'full' ? 400 : lvl === 'standard' ? 60 : 0;
  H('ROLE'); L.push('You are a senior product designer and front-end engineer. You work strictly inside an existing design system and never improvise visual values.');
  H('OBJECTIVE'); L.push('Design: ' + (o.target || '[describe the screen, flow, component or section to design]'), 'Name: ' + (o.name || NP), 'Purpose: ' + (o.purpose || NP));
  H('PRODUCT CONTEXT');
  L.push('- Product: ' + (d.name || NP), '- Description: ' + (d.description || NP), '- Users: ' + ((d.users || []).join(', ') || NP), '- Goals: ' + ((d.goals || []).join(', ') || NP),
    '- Platform: ' + (o.platform || (d.platforms || []).join(', ') || NP), '- Language: ' + (o.language || d.language || NP), '- Direction: ' + (o.direction || d.direction || NP));
  H('DESIGN SYSTEM — SINGLE SOURCE OF TRUTH');
  if ((d.files || []).length) L.push('Attached files (authoritative if you can read them): ' + d.files.join(', '), '');
  L.push('Rules:', '1. Use only the tokens, text styles, components and icons listed here, written exactly (CSS variables as var(--name), text styles as their class). Never write a literal color, size, spacing, radius or font value.', '2. Never invent a color, spacing, radius, font, icon or component. If something is missing, say so and propose the closest existing option.',
    '3. Prefer semantic tokens over primitive tokens.', '4. Name every token and component you use.', '5. Support every theme mode listed.', '6. For icons, use only the listed icons or the named icon pack. Never draw custom icons.', '',
    'Naming convention: "' + (d.sep || 'unknown') + '" separator', 'Themes: ' + ((d.themes || []).join('; ') || NP));
  L.push('', '## Tokens (' + tok.length + ')');
  if (!tok.length) L.push(NP); else if (lvl === 'compact') { const c = {}; tok.forEach(t => c[t.category] = (c[t.category] || 0) + 1); L.push(Object.keys(c).sort().map(k => k + ': ' + c[k]).join(', '), 'Semantic examples: ' + (sem.slice(0, 30).map(t => t.name).join(', ') || NP)); }
  else cap(pick.map(t => '- ' + (t.css ? 'var(' + t.css + ')' : t.name) + ' = ' + t.value + (t.css ? '   /* ' + t.name + ' */' : '')), tn).forEach(x => L.push(x));
  L.push('', '## Text styles'); (d.textStyles || []).length ? cap(d.textStyles.map(x => '- ' + x), lvl === 'compact' ? 8 : 25).forEach(x => L.push(x)) : L.push(NP);
  L.push('', '## Components (' + comps.length + ')');
  comps.length ? cap(comps.map(c => '- ' + c.name + (lvl === 'compact' ? '' : ' — ' + c.variants + ' variant(s)' + (c.states.length ? '; states: ' + c.states.join(', ') : '') + (c.props.length ? '; props: ' + c.props.join(', ') : ''))), lvl === 'full' ? 300 : lvl === 'standard' ? 60 : 25).forEach(x => L.push(x)) : L.push(NP);
  L.push('', '## Icons (' + (d.icons || []).length + ')', 'Icon pack: ' + (o.iconPack || d.iconPack || NP), (d.icons || []).length ? cap(d.icons, lvl === 'compact' ? 15 : 60).join(', ') : NP);
  H('REQUIREMENTS');
  L.push('- Cover these states: ' + states.join(', '), '- Responsive: define behaviour for the target platform' + (o.platform ? ' (' + o.platform + ')' : '') + '.');
  if (o.a11y !== false) L.push('- Accessibility: text contrast at least 4.5:1, visible focus state, touch targets at least 44px, never rely on color alone.');
  if (String(o.direction || d.direction).toUpperCase() === 'RTL') L.push('- RTL: mirror layout, icons that imply direction, and alignment.');
  if (o.extra) L.push('- Additional: ' + o.extra);
  if (o.adherence !== undefined && o.adherence !== null && o.adherence !== '') { H('CREATIVITY CONTROL'); L.push('Adherence level: ' + clampLevel(o.adherence) + ' / 10 (0 = follow the rules exactly, 10 = maximum creative freedom).', 'If ai-control.md is attached, read `adherence_level` from it and follow its table; if it differs from this value, the file wins. Re-read it before every task, because it may change.', 'If it is not attached, apply: ' + levelLine(o.adherence), 'At every level: never write a literal color, size, spacing, radius, shadow or font value.'); }
  H('OUTPUT FORMAT');
  L.push('Format: ' + f[0], f[1], '', 'Answer with these parts, in order:', '1. Assumptions (only if something was missing)', '2. The result', '3. Table of every token and component used', '4. Open questions');
  H('PROCESS');
  L.push(o.ask === false ? '1. State your assumptions, then proceed.' : '1. If critical information is missing, ask at most 3 questions first. Otherwise state assumptions and proceed.', '2. Build the result using only the design system above.', '3. Run the self-check below before answering.');
  H('SELF-CHECK');
  L.push('- [ ] Every color, size, radius and font comes from a listed token or text style', '- [ ] Every component and icon used exists in the lists above', '- [ ] All requested states are covered', '- [ ] Every theme mode is supported', '- [ ] The output follows the requested format');
  return L.join('\n').replace(/^\n/, '') + '\n';
}

// ---------- Discovery ----------
// Never materialize the document tree during discovery. Dynamic pages load on demand.
let cancelBuild = false, activeAnalysis = false;
function checkBuild() { if (cancelBuild) throw Error('EXPORT_CANCELLED'); }
async function yieldHost() {
  await new Promise(resolve => setTimeout(resolve, 0));
  checkBuild();
}
function* descendants(root, stopAt) {
  const stack = [{ children: root.children || [], i: 0 }];
  while (stack.length) {
    const top = stack[stack.length - 1];
    if (top.i >= top.children.length) { stack.pop(); continue; }
    const node = top.children[top.i++];
    yield node;
    if (stopAt && stopAt(node)) continue;
    const children = node.children;
    if (children && children.length) stack.push({ children, i: 0 });
  }
}
function sample(root, accept, limit, budget) {
  const result = [];
  for (const n of descendants(root)) {
    if (accept(n)) result.push(n);
    if (result.length >= limit || --budget <= 0) break;
  }
  return result;
}
async function discover(compact) {
  const comps = [];
  const pages = figma.root.children.map(p => ({
    id: p.id, name: p.name, frames: null, components: null,
    recommendation: EXC.test(p.name) ? 'Excluded' : REC.test(p.name) ? 'Recommended' : 'Review'
  }));
  const [vars, cols, ps, ts, es] = await Promise.all([compact ? [] : figma.variables.getLocalVariablesAsync(), figma.variables.getLocalVariableCollectionsAsync(),
    figma.getLocalPaintStylesAsync(), figma.getLocalTextStylesAsync(), figma.getLocalEffectStylesAsync()]);
  const cats = {}, vcount = {}; vars.forEach(v => { const c = category(v)[0]; cats[c] = (cats[c] || 0) + 1; const o = vcount[v.variableCollectionId] = vcount[v.variableCollectionId] || {}; o[c] = (o[c] || 0) + 1; });
  DISC = { fileName: figma.root.name, comps };
  const collections = cols.map(c => ({ id: c.id, name: c.name, excluded: EXC.test(c.name), modes: c.modes.length, variables: compact ? (c.variableIds || []).length : Object.values(vcount[c.id] || {}).reduce((a,b) => a+b, 0) }));
  const styleList = compact ? [] : [].concat(ts.map(x => ({ id: x.id, kind: 'text', name: x.name })), ps.map(x => ({ id: x.id, kind: 'paint', name: x.name })), es.map(x => ({ id: x.id, kind: 'effect', name: x.name })));
  const saved = await figma.clientStorage.getAsync('sel2'), settings = await figma.clientStorage.getAsync('settings');
  post('discover', { currentPageId: figma.currentPage && figma.currentPage.id, fileName: figma.root.name, pages, collections, comps, cats, vcount, styleList, saved, settings, engine: engineInfo(), steps: levelPicker(),
    counts: { pages: pages.length, collections: cols.length, variables: compact ? collections.reduce((sum,c) => sum+c.variables,0) : vars.length, styles: ps.length + ts.length + es.length, components: null } });
}

// ---------- Figma-side helpers: icons, styles, frames ----------
let ICON = { cache: {}, map: {}, smallN: 0 }, BYID = {}, STYN = {};
// The canvases a page offers for references and screens: frames at page level or
// inside sections at any depth. Descent goes through SECTION only and stops at the
// first frame, so a frame nested inside a design is never offered on its own.
async function topFrames(page) {
  const out = [];
  let visited = 0;
  async function walk(n) {
    for (const c of n.children || []) {
      if (++visited % 200 === 0) await yieldHost();
      if (c.type === 'SECTION') { try { if (typeof c.loadAsync === 'function') await c.loadAsync(); } catch (e) { /* section not readable */ } await walk(c); }
      else if (c.type === 'FRAME') out.push(c);
    }
  }
  await walk(page);
  return out;
}
function describe(n) {
  const types = new Set([n.type]); let hasText = n.type === 'TEXT';
  try { sample(n, () => true, 60, 60).forEach(c => { types.add(c.type); if (c.type === 'TEXT') hasText = true; }); } catch (e) { /* ignore */ }
  const path = []; let p = n.parent; while (p && p.type !== 'PAGE' && path.length < 6) { path.push(p.name); p = p.parent; }
  return { selfType: n.type, name: n.name, w: n.width, h: n.height, page: p && p.type === 'PAGE' ? p.name : '', path: path.join('/'), types: [...types], hasText };
}
function iconInfo(t) {
  if (ICON.cache[t.id] !== undefined) return ICON.cache[t.id];
  const base = t.type === 'COMPONENT_SET' ? (t.children[0] || t) : t, d = describe(base); d.name = t.name; d.path = describe(t).path;
  const r = iconScore(d);
  ICON.cache[t.id] = r.isIcon ? { id: t.id, name: t.name, kind: t.type === 'COMPONENT_SET' ? 'component-set' : 'component', w: Math.round(base.width), h: Math.round(base.height), score: r.score, evidence: r.evidence, base } : null;
  return ICON.cache[t.id];
}
function noteIcon(t, usedIn) {
  const i = iconInfo(t); if (!i) return null;
  const rec = ICON.map[t.id] || (ICON.map[t.id] = { id: i.id, name: i.name, kind: i.kind, w: i.w, h: i.h, score: i.score, evidence: i.evidence, usedIn: new Set() });
  if (usedIn) rec.usedIn.add(usedIn);
  return i;
}
function noteFrameIcon(x, usedIn) {
  const key = 'frame:' + x.name; if (ICON.map[key]) { ICON.map[key].usedIn.add(usedIn); return; }
  const r = iconScore(describe(x)); if (!r.isIcon) return;
  ICON.cache[x.id] = { base: x }; ICON.map[key] = { id: x.id, name: x.name, kind: 'frame', w: Math.round(x.width), h: Math.round(x.height), score: r.score, evidence: r.evidence, usedIn: new Set([usedIn]) };
}
const GENERIC = /^(frame|group|vector|rectangle|ellipse|union|subtract|intersect|exclude|line|polygon|star|boolean|icon)[\s_-]*\d*$/i;
const hashS = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
async function scanSmall(fr, usedInName) {
  let cand = [];
  try { cand = sample(fr, x => ['FRAME', 'GROUP', 'BOOLEAN_OPERATION', 'VECTOR'].includes(x.type) && x.width <= 64 && x.height <= 64 && x.width >= 8 && x.height >= 8, 200, 2000); } catch (e) { return; }
  const matched = new Set();
  for (const x of cand) {
    if (ICON.smallN >= 300) return;
    let p = x.parent, skip = false; while (p && p.id !== fr.id) { if (matched.has(p.id)) { skip = true; break; } p = p.parent; }
    if (skip) continue;
    const r = iconScore(describe(x)); if (!r.isIcon) continue;
    matched.add(x.id); ICON.smallN++;
    const named = !GENERIC.test(String(x.name).trim());
    let key = 'frame:' + x.name;
    if (!named) { let sv = ''; try { sv = await x.exportAsync({ format: 'SVG_STRING' }); } catch (e) { /* ignore */ } key = 'svg:' + hashS(sv || x.id); }
    if (ICON.map[key]) { ICON.map[key].usedIn.add(usedInName); continue; }
    ICON.cache[x.id] = { base: x };
    ICON.map[key] = { id: x.id, name: named ? x.name : '', unnamed: !named, kind: 'frame', w: Math.round(x.width), h: Math.round(x.height), score: r.score, evidence: r.evidence.concat(named ? [] : ['has no meaningful name; identified by shape and size']), usedIn: new Set([usedInName]) };
  }
}
let SHEETS = new Set();
async function scanFrames(pageIds) {
  let n = 0; SHEETS = new Set();
  for (const pid of pageIds) {
    const page = await figma.getNodeByIdAsync(pid); if (!page || page.type !== 'PAGE') continue;
    for (const fr of await topFrames(page)) {
      if (n++ >= 80) return;
      await yieldHost();
      const insts = sample(fr, x => x.type === 'INSTANCE', 800, 4000);
      let iconInst = 0;
      for (let i = 0; i < insts.length; i += 50) {
        const mcs = await Promise.all(insts.slice(i, i + 50).map(x => x.getMainComponentAsync().catch(() => null)));
        mcs.forEach(mc => { if (mc && noteIcon(mc.parent && mc.parent.type === 'COMPONENT_SET' ? mc.parent : mc, fr.name)) iconInst++; });
      }
      const before = ICON.smallN;
      await scanSmall(fr, fr.name);
      const smallFound = ICON.smallN - before, total = insts.length + smallFound;
      if ((iconInst + smallFound) >= 8 && (iconInst + smallFound) / Math.max(total, 1) >= 0.7) SHEETS.add(fr.id);
    }
  }
}
function styleRec(s, origin) {
  const g = (f, d) => { try { const v = f(); return v === undefined || v === null ? d : v; } catch (e) { return d; } };
  const hx = c => c ? hex(c) : '';
  if (s.type === 'TEXT') {
    const lh = g(() => s.lineHeight, { unit: 'AUTO' }), ls = g(() => s.letterSpacing, { unit: 'PIXELS', value: 0 }), fam = g(() => s.fontName.family, 'Unknown'), sty = g(() => s.fontName.style, 'Regular');
    return { kind: 'text', id: s.id, name: s.name, origin, family: fam, fstyle: sty, font: fam + ' ' + sty, size: Math.round(g(() => s.fontSize, 0) * 100) / 100,
      lineHeight: lh.unit === 'AUTO' ? 'auto' : Math.round(lh.value * 100) / 100 + (lh.unit === 'PERCENT' ? '%' : 'px'), letterSpacing: Math.round((ls.value || 0) * 100) / 100 + (ls.unit === 'PERCENT' ? '%' : 'px') };
  }
  if (s.type === 'PAINT') {
    const p = g(() => s.paints[0], null), stops = p && p.gradientStops ? p.gradientStops : [];
    const c = !p ? '' : p.type === 'SOLID' ? hex(Object.assign({}, p.color, { a: p.opacity })) : p.type.indexOf('GRADIENT') === 0 ? 'linear-gradient(180deg, ' + stops.map(x => hx(x.color) + ' ' + Math.round(x.position * 100) + '%').join(', ') + ')' : '';
    return { kind: 'paint', id: s.id, name: s.name, origin, css: c, value: !p ? 'empty' : p.type === 'SOLID' ? c : p.type.indexOf('GRADIENT') === 0 ? p.type.toLowerCase().replace('_', ' ') + ' (' + stops.map(x => hx(x.color)).join(' → ') + ')' : p.type.toLowerCase() + ' (not representable as CSS)' };
  }
  if (s.type === 'EFFECT') {
    const fx = g(() => s.effects, []), sh = fx.filter(e => e.type === 'DROP_SHADOW' || e.type === 'INNER_SHADOW');
    return { kind: 'effect', id: s.id, name: s.name, origin, css: sh.map(e => (e.type === 'INNER_SHADOW' ? 'inset ' : '') + (e.offset ? e.offset.x : 0) + 'px ' + (e.offset ? e.offset.y : 0) + 'px ' + e.radius + 'px ' + (e.spread || 0) + 'px ' + hx(e.color)).join(', '),
      value: fx.map(e => e.type + (e.radius !== undefined ? ' blur ' + e.radius : '') + (e.offset ? ' offset ' + e.offset.x + ',' + e.offset.y : '') + (e.color ? ' ' + hx(e.color) : '')).join('; ') || 'empty' };
  }
  return null;
}

// ---------- Frame -> standalone HTML (design-faithful, tokens as var()) ----------
const cssNum = v => Math.round(v * 100) / 100;
const varName = cssVar;
const escH = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const BLEND = { MULTIPLY: 'multiply', SCREEN: 'screen', OVERLAY: 'overlay', DARKEN: 'darken', LIGHTEN: 'lighten', COLOR_DODGE: 'color-dodge', COLOR_BURN: 'color-burn', HARD_LIGHT: 'hard-light', SOFT_LIGHT: 'soft-light', DIFFERENCE: 'difference', EXCLUSION: 'exclusion', HUE: 'hue', SATURATION: 'saturation', COLOR: 'color', LUMINOSITY: 'luminosity' };
const JUST = { MIN: 'flex-start', CENTER: 'center', MAX: 'flex-end', SPACE_BETWEEN: 'space-between' }, ALIGN = { MIN: 'flex-start', CENTER: 'center', MAX: 'flex-end', BASELINE: 'baseline' };
function colorCss(c, o, boundId, byId) {
  const a = (o === undefined ? 1 : o) * (c.a === undefined ? 1 : c.a), h = a < 1 ? 'rgba(' + [c.r, c.g, c.b].map(x => Math.round(x * 255)).join(',') + ',' + cssNum(a) + ')' : hex({ r: c.r, g: c.g, b: c.b });
  if (boundId && byId && byId[boundId]) { USED_VARS.add(byId[boundId]); return 'var(' + byId[boundId] + ', ' + h + ')'; }
  return h;
}
let USED_VARS = new Set();
function imgMime(b) { return b[0] === 0xFF && b[1] === 0xD8 ? 'image/jpeg' : b[0] === 0x47 ? 'image/gif' : b[0] === 0x52 && b[1] === 0x49 ? 'image/webp' : 'image/png'; }
async function imageUrl(hash, st) {
  if (!hash || st.imgBytes > 3000000) return null;
  try { const im = figma.getImageByHash(hash); if (!im) return null; const b = await im.getBytesAsync(); st.imgBytes += b.length; return 'data:' + imgMime(b) + ';base64,' + figma.base64Encode(b); } catch (e) { return null; }
}
function gradCss(p, w, h, st) {
  const T = p.gradientTransform, stops = p.gradientStops; if (!T || !stops || !stops.length) return null;
  const a = T[0][0], b = T[0][1], tx = T[0][2], c = T[1][0], d = T[1][1], ty = T[1][2], det = a * d - b * c; if (!det) return null;
  const inv = (x, y) => [(d * (x - tx) - b * (y - ty)) / det, (-c * (x - tx) + a * (y - ty)) / det];
  const col = s => colorCss(s.color, p.opacity, s.boundVariables && s.boundVariables.color && s.boundVariables.color.id, st.byId);
  if (p.type === 'GRADIENT_LINEAR') {
    const s = inv(0, 0.5), e = inv(1, 0.5), sx = s[0] * w, sy = s[1] * h, dx = e[0] * w - sx, dy = e[1] * h - sy, len = Math.hypot(dx, dy); if (!len) return null;
    const ux = dx / len, uy = dy / len, L = Math.abs(w * ux) + Math.abs(h * uy) || 1, ang = Math.atan2(ux, -uy) * 180 / Math.PI;
    return 'linear-gradient(' + cssNum(ang) + 'deg, ' + stops.map(g => { const px = sx + g.position * dx, py = sy + g.position * dy, t = ((px - w / 2) * ux + (py - h / 2) * uy) / L + 0.5; return col(g) + ' ' + cssNum(t * 100) + '%'; }).join(', ') + ')';
  }
  if (p.type === 'GRADIENT_RADIAL' || p.type === 'GRADIENT_DIAMOND') {
    const c0 = inv(0.5, 0.5), r1 = inv(1, 0.5), r2 = inv(0.5, 1), rx = Math.hypot((r1[0] - c0[0]) * w, (r1[1] - c0[1]) * h), ry = Math.hypot((r2[0] - c0[0]) * w, (r2[1] - c0[1]) * h);
    return 'radial-gradient(ellipse ' + cssNum(rx) + 'px ' + cssNum(ry) + 'px at ' + cssNum(c0[0] * w) + 'px ' + cssNum(c0[1] * h) + 'px, ' + stops.map(g => col(g) + ' ' + cssNum(g.position * 100) + '%').join(', ') + ')';
  }
  return 'linear-gradient(' + col(stops[0]) + ', ' + col(stops[stops.length - 1]) + ')';
}
async function paintLayers(paints, w, h, st) {
  if (!Array.isArray(paints)) return [];
  const out = [];
  for (const p of paints.filter(x => x.visible !== false).reverse()) {
    if (p.type === 'SOLID') out.push({ kind: 'solid', css: colorCss(p.color, p.opacity, p.boundVariables && p.boundVariables.color && p.boundVariables.color.id, st.byId) });
    else if (p.type.indexOf('GRADIENT_') === 0) { const g = gradCss(p, w, h, st); if (g) out.push({ kind: 'grad', css: g }); }
    else if (p.type === 'IMAGE') { const u = await imageUrl(p.imageHash, st); out.push({ kind: 'img', css: u ? 'url("' + u + '") center / ' + (p.scaleMode === 'FIT' ? 'contain no-repeat' : p.scaleMode === 'TILE' ? 'auto repeat' : 'cover no-repeat') : 'linear-gradient(#d9d9d9, #d9d9d9)' }); }
  }
  return out;
}
async function svgOf(n, st) {
  if (st.svgs++ > 400) return '<!-- svg budget reached -->';
  try { const s = await n.exportAsync({ format: 'SVG_STRING' }); return s.length <= 30000 ? s.replace(/<\?xml[^>]*>\s*/, '').replace(/\s(width|height)="[\d.]+"/g, (m, k) => m) : '<!-- svg omitted: larger than 30 KB -->'; } catch (e) { return '<!-- svg export failed -->'; }
}
function textSeg(seg, st) {
  const css = [], sty = String(seg.fontName && seg.fontName.style || '').toLowerCase();
  if (seg.fontName && seg.fontName.family) { css.push('font-family:"' + seg.fontName.family + '",system-ui,sans-serif'); (st.fonts[seg.fontName.family] = st.fonts[seg.fontName.family] || new Set()).add(seg.fontWeight || fontWeightOf(sty)); }
  if (typeof seg.fontSize === 'number') css.push('font-size:' + cssNum(seg.fontSize) + 'px');
  css.push('font-weight:' + (seg.fontWeight || fontWeightOf(sty))); if (/italic|oblique/.test(sty)) css.push('font-style:italic');
  if (seg.lineHeight && seg.lineHeight.unit) css.push('line-height:' + (seg.lineHeight.unit === 'AUTO' ? 'normal' : seg.lineHeight.unit === 'PERCENT' ? cssNum(seg.lineHeight.value / 100) : cssNum(seg.lineHeight.value) + 'px'));
  if (seg.letterSpacing && seg.letterSpacing.value) css.push('letter-spacing:' + (seg.letterSpacing.unit === 'PERCENT' ? cssNum(seg.letterSpacing.value / 100) + 'em' : cssNum(seg.letterSpacing.value) + 'px'));
  if (seg.textDecoration === 'UNDERLINE') css.push('text-decoration:underline'); else if (seg.textDecoration === 'STRIKETHROUGH') css.push('text-decoration:line-through');
  if (seg.textCase === 'UPPER') css.push('text-transform:uppercase'); else if (seg.textCase === 'LOWER') css.push('text-transform:lowercase'); else if (seg.textCase === 'TITLE') css.push('text-transform:capitalize');
  const f = Array.isArray(seg.fills) ? seg.fills.find(x => x.visible !== false && x.type === 'SOLID') : null;
  if (f) css.push('color:' + colorCss(f.color, f.opacity, f.boundVariables && f.boundVariables.color && f.boundVariables.color.id, st.byId));
  return css.join(';');
}
async function nodeHtml(n, st, parent, depth) {
  if (st.count >= st.max || st.chars > st.maxChars) { st.truncated = true; return ''; }
  if (n.visible === false) return '';
  if (n.isMask) { st.notes.add('mask layers are not applied'); return ''; }
  st.count++;
  const pad = '  '.repeat(Math.min(depth, 12)), css = [], isText = n.type === 'TEXT', isVec = VEC.includes(n.type), w = n.width, h = n.height;
  const pAL = parent && parent.layoutMode && parent.layoutMode !== 'NONE' && n.layoutPositioning !== 'ABSOLUTE', horizP = pAL && parent.layoutMode === 'HORIZONTAL';
  const abs = parent && !pAL;
  const gx = parent && parent.type === 'GROUP' ? parent.x : 0, gy = parent && parent.type === 'GROUP' ? parent.y : 0;
  if (abs) css.push('position:absolute', 'left:' + cssNum(n.x - gx) + 'px', 'top:' + cssNum(n.y - gy) + 'px');
  const sh = n.layoutSizingHorizontal, sv = n.layoutSizingVertical;
  if (sh === 'FILL' && parent) css.push(pAL ? (horizP ? 'flex:1 1 0;min-width:0' : 'align-self:stretch') : 'width:100%'); else if (sh === 'HUG' && !isVec) css.push(isText ? 'width:max-content' : 'width:fit-content'); else css.push('width:' + cssNum(w) + 'px');
  if (sv === 'FILL' && parent) css.push(pAL ? (!horizP ? 'flex:1 1 0;min-height:0' : 'align-self:stretch') : 'height:100%'); else if (sv === 'HUG' && !isVec) { /* natural height */ } else if (!isText) css.push('height:' + cssNum(h) + 'px'); else css.push('min-height:' + cssNum(h) + 'px');
  if (pAL && sh !== 'FILL' && sv !== 'FILL') css.push('flex-shrink:0');
  ['minWidth', 'maxWidth', 'minHeight', 'maxHeight'].forEach(k => { if (typeof n[k] === 'number') css.push(k.replace(/[A-Z]/g, c => '-' + c.toLowerCase()) + ':' + cssNum(n[k]) + 'px'); });
  const kids = 'children' in n ? n.children : [];
  if (n.layoutMode && n.layoutMode !== 'NONE') {
    css.push('display:flex', 'flex-direction:' + (n.layoutMode === 'HORIZONTAL' ? 'row' : 'column'), 'gap:' + cssNum(n.itemSpacing || 0) + 'px', 'justify-content:' + (JUST[n.primaryAxisAlignItems] || 'flex-start'), 'align-items:' + (ALIGN[n.counterAxisAlignItems] || 'flex-start'));
    if (n.layoutWrap === 'WRAP') { css.push('flex-wrap:wrap'); if (n.counterAxisSpacing) css.push('row-gap:' + cssNum(n.counterAxisSpacing) + 'px'); }
    css.push('padding:' + [n.paddingTop, n.paddingRight, n.paddingBottom, n.paddingLeft].map(x => cssNum(x || 0) + 'px').join(' '), 'box-sizing:border-box');
  } else if (kids.length && !abs) css.push('position:relative');
  else if (kids.length && abs) { /* already absolute: acts as containing block */ }
  const layers = isVec ? [] : await paintLayers(n.fills, w, h, st);
  if (!isText && layers.length) { if (layers.length === 1 && layers[0].kind === 'solid') css.push('background-color:' + layers[0].css); else css.push('background:' + layers.map(l => l.kind === 'solid' ? 'linear-gradient(' + l.css + ',' + l.css + ')' : l.css).join(', ')); }
  const sl = isVec ? [] : await paintLayers(n.strokes, w, h, st), shadows = [];
  if (sl.length && sl[0].kind !== 'img' && typeof n.strokeWeight === 'number' && n.strokeWeight > 0) {
    const sc = sl[0].kind === 'solid' ? sl[0].css : 'currentColor', wt = n.strokeWeight, sty = n.dashPattern && n.dashPattern.length ? 'dashed' : 'solid';
    if (n.strokeAlign === 'OUTSIDE') shadows.push('0 0 0 ' + cssNum(wt) + 'px ' + sc);
    else if (typeof n.strokeTopWeight === 'number' && (n.strokeTopWeight !== n.strokeBottomWeight || n.strokeLeftWeight !== n.strokeRightWeight || n.strokeTopWeight !== n.strokeLeftWeight)) css.push('border-style:' + sty, 'border-color:' + sc, 'border-width:' + [n.strokeTopWeight, n.strokeRightWeight, n.strokeBottomWeight, n.strokeLeftWeight].map(x => cssNum(x) + 'px').join(' '), 'box-sizing:border-box');
    else css.push('border:' + cssNum(wt) + 'px ' + sty + ' ' + sc, 'box-sizing:border-box');
  }
  if (n.type === 'ELLIPSE') css.push('border-radius:50%'); else if (typeof n.cornerRadius === 'number' && n.cornerRadius > 0) css.push('border-radius:' + cssNum(n.cornerRadius) + 'px');
  else if ('topLeftRadius' in n && (n.topLeftRadius || n.topRightRadius || n.bottomRightRadius || n.bottomLeftRadius)) css.push('border-radius:' + [n.topLeftRadius, n.topRightRadius, n.bottomRightRadius, n.bottomLeftRadius].map(x => cssNum(x || 0) + 'px').join(' '));
  if (Array.isArray(n.effects) && !isVec) n.effects.filter(e => e.visible !== false).forEach(e => {
    if (e.type === 'DROP_SHADOW' || e.type === 'INNER_SHADOW') shadows.push((e.type === 'INNER_SHADOW' ? 'inset ' : '') + cssNum(e.offset.x) + 'px ' + cssNum(e.offset.y) + 'px ' + cssNum(e.radius) + 'px ' + cssNum(e.spread || 0) + 'px ' + colorCss(e.color, undefined, null, st.byId));
    else if (e.type === 'LAYER_BLUR') css.push('filter:blur(' + cssNum(e.radius / 2) + 'px)'); else if (e.type === 'BACKGROUND_BLUR') css.push('backdrop-filter:blur(' + cssNum(e.radius / 2) + 'px)');
  });
  if (shadows.length) css.push('box-shadow:' + shadows.join(', '));
  if (typeof n.opacity === 'number' && n.opacity < 1) css.push('opacity:' + cssNum(n.opacity));
  if (n.blendMode && BLEND[n.blendMode]) css.push('mix-blend-mode:' + BLEND[n.blendMode]);
  if (typeof n.rotation === 'number' && Math.abs(n.rotation) > 0.01) css.push('transform:rotate(' + cssNum(-n.rotation) + 'deg)', 'transform-origin:0 0');
  if (n.clipsContent) css.push('overflow:hidden');
  let tag = 'div', inner = '', attrs = ' data-name="' + escH(n.name) + '"';
  if (isText) {
    css.push('margin:0', 'white-space:' + (n.textAutoResize === 'WIDTH_AND_HEIGHT' ? 'pre' : 'pre-wrap'), 'word-break:break-word');
    if (n.textAlignHorizontal) css.push('text-align:' + ({ LEFT: 'left', CENTER: 'center', RIGHT: 'right', JUSTIFIED: 'justify' })[n.textAlignHorizontal]);
    if (n.textAlignVertical === 'CENTER' || n.textAlignVertical === 'BOTTOM') css.push('display:flex', 'flex-direction:column', 'justify-content:' + (n.textAlignVertical === 'CENTER' ? 'center' : 'flex-end'));
    if (n.textTruncation === 'ENDING') css.push('overflow:hidden', 'text-overflow:ellipsis');
    let segs = null;
    try { segs = n.getStyledTextSegments(['fontSize', 'fontName', 'fontWeight', 'fills', 'letterSpacing', 'lineHeight', 'textDecoration', 'textCase']); } catch (e) { /* fall back */ }
    if (!segs || !segs.length) segs = [{ characters: n.characters, fontSize: n.fontSize, fontName: n.fontName, fills: n.fills, lineHeight: n.lineHeight, letterSpacing: n.letterSpacing }];
    inner = segs.map(sg => '<span style="' + escH(textSeg(sg, st)) + '">' + escH(sg.characters) + '</span>').join('');
    if (n.textAlignVertical === 'CENTER' || n.textAlignVertical === 'BOTTOM') inner = '<span style="display:block">' + inner + '</span>';
  } else if (isVec) {
    inner = '\n' + pad + '  ' + await svgOf(n, st) + '\n' + pad; css.push('display:block');
  } else if (n.type === 'INSTANCE') {
    const mc = await n.getMainComponentAsync().catch(() => null), t = mc && (mc.parent && mc.parent.type === 'COMPONENT_SET' ? mc.parent : mc);
    if (t) { attrs += ' data-component="' + escH(t.name) + '"'; if (iconInfo(t)) { inner = '\n' + pad + '  ' + await svgOf(n, st) + '\n' + pad; attrs += ' data-icon="true"'; } }
  }
  try { (n.reactions || []).forEach(r => (r.actions || (r.action ? [r.action] : [])).forEach(a => { if (a && a.type === 'NODE' && a.destinationId && a.navigation !== 'OVERLAY' && a.navigation !== 'SWAP') { attrs += ' data-go="' + escH(a.destinationId) + '"'; st.links.add(a.destinationId); css.push('cursor:pointer'); } })); } catch (e) { /* ignore */ }
  if (!inner && kids.length) { const parts = []; for (const k of kids) { const s = await nodeHtml(k, st, n, depth + 1); if (s) parts.push(s); } if (parts.length) inner = '\n' + parts.join('\n') + '\n' + pad; }
  const out = pad + '<' + tag + attrs + ' style="' + css.filter(Boolean).join(';') + '">' + inner + '</' + tag + '>';
  st.chars += out.length; return out;
}
async function frameRef(n, byId) {
  USED_VARS = new Set();
  const st = { count: 0, max: 1500, chars: 0, maxChars: 700000, truncated: false, byId, imgBytes: 0, svgs: 0, fonts: {}, links: new Set(), notes: new Set() };
  const body = await nodeHtml(n, st, null, 0);
  const fonts = {}; Object.keys(st.fonts).forEach(f => fonts[f] = [...st.fonts[f]].sort((a, b) => a - b));
  return { id: n.id, name: n.name, page: pageOf(n), w: Math.round(n.width), h: Math.round(n.height), nodes: st.count, truncated: st.truncated, body, links: [...st.links], fonts, vars: [...USED_VARS], notes: [...st.notes] };
}
function rootVars(tokens) {
  const U = { spacing: 'px', radius: 'px', size: 'px', border: 'px', breakpoint: 'px' };
  return tokens.map(t => { const r = Object.values(t.modes)[0]; if (!r || r.status !== 'resolved' || (t.type !== 'COLOR' && t.type !== 'FLOAT')) return null; return '  ' + varName(t.name) + ': ' + r.value + (t.type === 'FLOAT' ? (U[t.category] || '') : '') + ';'; }).filter(Boolean).slice(0, 300);
}
async function rescanIcons(msg) {
  const flags = {};
  for (const c of (DISC ? DISC.comps : []).slice(0, 600)) {
    const nd = await figma.getNodeByIdAsync(c.id); if (!nd) continue;
    const b = nd.type === 'COMPONENT_SET' ? (nd.children[0] || nd) : nd, r = iconScore(Object.assign(describe(b), { name: nd.name }), msg.rules || {});
    flags[c.id] = { icon: r.isIcon, conf: r.score };
  }
  post('icons-rescanned', { flags });
}
async function listFrames(msg) {
  const out = [], names = [];
  for (const k in THUMBS) delete THUMBS[k];
  for (const pid of msg.pageIds) {
    const page = await figma.getNodeByIdAsync(pid); if (!page || page.type !== 'PAGE') continue;
    await page.loadAsync(); names.push(page.name);
    for (const f of await topFrames(page)) {
      if (out.length && out.length % 160 === 0) await yieldHost();
      out.push({ id: f.id, name: f.name, page: page.name, w: Math.round(f.width), h: Math.round(f.height), instances: null, excluded: EXC.test(f.name) || EXC.test(page.name) });
    }
  }
  // Favor explicit screen names. Counting every instance would open the entire subtree.
  const rec = out.filter(f => !f.excluded && f.w >= 280 && /final|dashboard|home|login|داشبورد|ورود|اصلی/i.test(f.name)).slice(0, 6);
  rec.forEach(f => f.recommended = true);
  if (msg.compact) { post('frames', { requestId: msg.requestId, frames: out }); return; }
  const c = msg.counts || {};
  post('frames', { requestId: msg.requestId, frames: out, draft: { product: figma.root.name, description: 'Design system file with ' + (c.components || 0) + ' component(s), ' + (c.tokens || 0) + ' token(s) and ' + (c.styles || 0) + ' style(s) across ' + names.length + ' page(s).', inferences: inferFromFrames(out, names.concat(out.map(f => f.name), msg.compNames || [])) } });
}
const THUMBS = {};
const THUMB_CAPS = { card: [360, 700, 350000], full: [1500, 4000, 2000000] };
async function frameThumb(msg) {
  const id = msg.id; if (!id) return;
  const size = msg.size === 'full' ? 'full' : 'card', cap = THUMB_CAPS[size], key = id + ':' + size;
  if (THUMBS[key] !== undefined) { post('frame-thumb', { id, size, dataUrl: THUMBS[key] }); return; }
  try {
    const n = await figma.getNodeByIdAsync(id);
    if (!n) throw new Error('Frame is no longer in the file');
    if (typeof n.loadAsync === 'function') await n.loadAsync();
    const w = Math.max(1, n.width), h = Math.max(1, n.height);
    let scale = Math.min(1, cap[0] / w, cap[1] / h), b = new Uint8Array(1);
    for (let i = 0; i < 4; i++) {
      b = await n.exportAsync({ format: 'PNG', constraint: { type: 'SCALE', value: scale } });
      if (b.length <= cap[2]) break;
      scale *= 0.6;
    }
    if (b.length > cap[2]) throw new Error('This frame is too heavy to preview in the panel');
    const dataUrl = 'data:image/png;base64,' + figma.base64Encode(b);
    const keys = Object.keys(THUMBS);
    if (keys.length >= 16) delete THUMBS[keys[0]];
    THUMBS[key] = dataUrl;
    post('frame-thumb', { id, size, dataUrl, w: Math.round(n.width), h: Math.round(n.height), pw: Math.round(w * scale), ph: Math.round(h * scale) });
  } catch (e) {
    delete THUMBS[key];
    post('frame-thumb', { id, size, error: String((e && e.message) || e) });
  }
}

// ---------- HTML engine (pluggable module: engines/fig-engine/) ----------
function engineModule() {
  try { if (typeof FigEngine !== 'undefined' && FigEngine && FigEngine.contract === 1) return FigEngine; } catch (e) { /* not bundled */ }
  try { if (typeof ReferenceEngine !== 'undefined' && ReferenceEngine && ReferenceEngine.contract === 1) return ReferenceEngine; } catch (e) { /* legacy engine */ }
  return null;
}
function getEngine(sel) {
  const E = engineModule();
  return E && sel.refEngine !== 'builtin' ? E : null;
}
function engineInfo() {
  const E = engineModule();
  return E ? { available: true, id: E.id, version: E.version, capabilities: E.capabilities || ['frame'] } : { available: false };
}
function colorValueCandidates(tokens) {
  const cand = {};
  tokens.forEach(t => { const r = Object.values(t.modes)[0]; if (t.type === 'COLOR' && r && r.status === 'resolved') (cand[String(r.value).toUpperCase()] = cand[String(r.value).toUpperCase()] || []).push(t); });
  return cand;
}
function valueMatchIssues(tokens) {
  const cand = colorValueCandidates(tokens), out = [];
  Object.keys(cand).sort().forEach(value => {
    const list = cand[value];
    if (list.length > 1) out.push({ code: 'TOKEN_VALUE_MATCH_AMBIGUOUS', severity: 'warning', entityId: value, message: list.length + ' tokens share value ' + value + ': ' + list.map(t => t.name).sort().join(', ') + '. Unbound value matching is disabled for this value.', recovery: 'Bind the property explicitly to the intended variable.' });
  });
  return out;
}
function availableTokenIds(tokens) {
  return new Set(tokens.filter(t => {
    const base = Object.values(t.modes)[0];
    return t.type !== 'BOOLEAN' && base && base.status === 'resolved' && base.value != null && cssValue(t, base.value) != null;
  }).map(t => t.figmaId));
}
function refTokenMap(tokens, styles) {
  const available = availableTokenIds(tokens);
  const N = cssNameMap(tokens), variables = {}, values = {}, st = {}, cand = colorValueCandidates(tokens), colors = {};
  // Absent registry entries preserve observed paint instead of dangling var() calls.
  tokens.forEach(t => {
    const base = Object.values(t.modes)[0];
    if (available.has(t.figmaId)) {
      variables[t.figmaId] = N.byFigma[t.figmaId];
      values[t.figmaId] = String(cssValue(t, base.value));
    }
  });
  Object.keys(cand).forEach(k => { const L = cand[k]; if (L.length === 1) colors[k] = N.byFigma[L[0].figmaId]; });
  ((styles && styles.paint) || []).forEach(x => { if (x.css) st[x.id] = '--paint-' + styleSlug(x.name); });
  ((styles && styles.effect) || []).forEach(x => { if (x.css) st[x.id] = '--shadow-' + styleSlug(x.name); });
  return { variables, values, styles: st, colors };
}
async function refFrame(nd, byId, E, tokMap, sel) {
  const embed = sel.refEmbedImages === true; let engineErr = null;
  if (E) {
    try {
      const r = await withTimeout(E.exportFrame(nd, tokMap, { matchColorsByValue: sel.refMatchColors !== false, embedImages: embed }), ENGINE_RENDER_TIMEOUT_MS, 'Reference "' + nd.name + '"');
      return { id: nd.id, name: nd.name, page: pageOf(nd), w: r.width, h: r.height, nodes: r.nodes, truncated: false, body: r.bodyHtml, css: r.css, files: r.files || [], engine: r.engine + '@' + r.version, rtl: r.rtl, links: r.links, fonts: r.fonts, vars: r.vars, components: r.components || [], structure: r.structure || null, notes: [...(r.notes || [])] };
    } catch (e) { engineErr = String((e && e.message) || e); }
  }
  const rec = await frameRef(nd, tokMap.variables); rec.css = rec.css || ''; rec.files = []; rec.components = [];
  if (!embed) { const m = new Map(); rec.body = extractDataImages(rec.body, m); m.forEach((b64, path) => rec.files.push({ path, base64: b64 })); }
  rec.engine = engineErr ? 'builtin (fallback)' : 'builtin'; if (engineErr) rec.notes = (rec.notes || []).concat(['Rendered with the built-in renderer because the engine failed: ' + engineErr]);
  return rec;
}

// Yield after each short batch instead of queuing the complete package in the UI bridge.
async function streamPackage(files, lint) {
  const size = 600000;
  post('files-begin', { count: files.length });
  let messages = 0, bytes = 0;
  for (let k = 0; k < files.length; k++) {
    const f = files[k], n = Math.max(1, Math.ceil(f.content.length / size));
    for (let i = 0; i < n; i++) {
      if (++messages >= 24 || bytes >= size) {
        messages = bytes = 0;
        await yieldHost();
      }
      checkBuild();
      const part = f.content.slice(i * size, (i + 1) * size);
      bytes += part.length;
      const data = { path: f.path, binary: !!f.binary };
      if (n === 1) post('file', Object.assign(data, { content: part }));
      else post('file-chunk', Object.assign(data, { i, n, part }));
    }
    files[k] = null;
  }
  post('files-done', { lint });
}
function sendFiles(files, lint) {
  const CH = 600000; post('files-begin', { count: files.length });
  files.forEach(f => {
    if (f.content.length <= CH) post('file', { path: f.path, content: f.content, binary: !!f.binary });
    else { const n = Math.ceil(f.content.length / CH); for (let i = 0; i < n; i++) post('file-chunk', { path: f.path, binary: !!f.binary, i, n, part: f.content.slice(i * CH, (i + 1) * CH) }); }
  });
  post('files-done', { lint });
}

// ---------- Extraction ----------
let DRAFT = null;
const selKey = s => JSON.stringify([s.pageIds, s.collectionIds, s.categories, s.styles, s.styleIds, s.libStyles, s.componentIds, s.componentScope, s.refFrameIds, s.icons, s.iconRules]);
const pageOf = n => { let p = n; while (p && p.type !== 'PAGE') p = p.parent; return p ? p.name : '(external library)'; };

async function componentSpec(root) {
  const sp = [], b = root.boundVariables || {}, px = v => typeof v === 'number' ? Math.round(v * 100) / 100 + 'px' : null;
  const bi = k => { const a = b[k], al = Array.isArray(a) ? a[0] : a; return al && al.id || null; };
  const bn = k => { const id = bi(k); return id && BYID[id] ? BYID[id].name : null; };
  const paintOf = arr => Array.isArray(arr) ? arr.find(x => x.visible !== false && x.type === 'SOLID') : null;
  const pbi = p => p && p.boundVariables && p.boundVariables.color && p.boundVariables.color.id || null;
  const pb = p => { const id = pbi(p); return id && BYID[id] ? BYID[id].name : null; };
  sp.push({ prop: 'width', raw: px(root.width), bound: bn('width'), boundId: bi('width') }, { prop: 'height', raw: px(root.height), bound: bn('height'), boundId: bi('height') });
  if (root.layoutMode && root.layoutMode !== 'NONE') {
    sp.push({ prop: 'display', raw: 'flex' }, { prop: 'flex-direction', raw: root.layoutMode === 'HORIZONTAL' ? 'row' : 'column' }, { prop: 'gap', raw: px(root.itemSpacing), bound: bn('itemSpacing'), boundId: bi('itemSpacing') });
    [['padding-top', 'paddingTop'], ['padding-right', 'paddingRight'], ['padding-bottom', 'paddingBottom'], ['padding-left', 'paddingLeft']].forEach(x => sp.push({ prop: x[0], raw: px(root[x[1]]), bound: bn(x[1]), boundId: bi(x[1]) }));
  }
  const rad = typeof root.cornerRadius === 'number' ? root.cornerRadius : (typeof root.topLeftRadius === 'number' ? root.topLeftRadius : null);
  if (rad !== null) sp.push({ prop: 'border-radius', raw: px(rad), bound: bn('topLeftRadius') || bn('cornerRadius'), boundId: bi('topLeftRadius') || bi('cornerRadius') });
  const f = paintOf(root.fills); if (f) sp.push({ prop: 'background-color', raw: hex({ r: f.color.r, g: f.color.g, b: f.color.b, a: f.opacity }), bound: pb(f), boundId: pbi(f) });
  const st = paintOf(root.strokes);
  if (st && typeof root.strokeWeight === 'number' && root.strokeWeight > 0) sp.push({ prop: 'border-width', raw: px(root.strokeWeight), bound: bn('strokeWeight'), boundId: bi('strokeWeight') }, { prop: 'border-color', raw: hex({ r: st.color.r, g: st.color.g, b: st.color.b, a: st.opacity }), bound: pb(st), boundId: pbi(st) });
  const texts = sample(root, x => x.type === 'TEXT', 4, 600);
  for (const t of texts) {
    let sn = null;
    try { if (typeof t.textStyleId === 'string' && t.textStyleId) { if (!STYN[t.textStyleId]) { const stl = await figma.getStyleByIdAsync(t.textStyleId); STYN[t.textStyleId] = stl ? stl.name : ''; } sn = STYN[t.textStyleId] || null; } } catch (e) { /* ignore */ }
    const lhv = t.lineHeight && t.lineHeight.unit === 'PIXELS' ? Math.round(t.lineHeight.value * 100) / 100 : null, wt = typeof t.fontWeight === 'number' ? t.fontWeight : null;
    sp.push({ prop: 'text', node: t.name, textStyle: sn, size: typeof t.fontSize === 'number' ? Math.round(t.fontSize * 100) / 100 : null, weight: wt, lh: lhv, raw: typeof t.fontSize === 'number' ? Math.round(t.fontSize * 100) / 100 + 'px' : null });
  }
  return sp.filter(x => x.raw || x.bound || x.textStyle);
}
/** A broken Component Set throws from this getter; null means Figma could not provide definitions. */
function componentPropertyDefinitions(n) {
  try { return n && n.componentPropertyDefinitions || {}; } catch (e) { return null; }
}
function defaultComponentVariant(n) {
  if (!n || n.type !== 'COMPONENT_SET') return n;
  const variants = n.children.filter(x => x.type === 'COMPONENT'), defs = componentPropertyDefinitions(n) || {}, axes = Object.keys(defs).filter(k => defs[k].type === 'VARIANT');
  return variants.find(x => axes.length && axes.every(k => String((x.variantProperties || {})[k]) === String(defs[k].defaultValue))) || variants[0] || n;
}
async function extractComponent(n, pageName) {
  const isSet = n.type === 'COMPONENT_SET', issues = [];
  let properties;
  try {
    const defs = componentPropertyDefinitions(n);
    if (defs === null) throw new Error('Figma reports existing errors on this component set');
    properties = Object.entries(defs).map(([k, d]) => ({ name: k.replace(/#\d+:\d+$/, ''), type: d.type, default: String(d.defaultValue), options: d.variantOptions || null }));
  } catch (e) {
    const map = {};
    (isSet ? n.children : []).forEach(ch => ch.name.split(',').forEach(part => { const kv = part.split('='); if (kv.length !== 2) return; const k = kv[0].trim(), v = kv[1].trim(); (map[k] = map[k] || []); if (!map[k].includes(v)) map[k].push(v); }));
    properties = Object.keys(map).map(k => ({ name: k, type: 'VARIANT', default: map[k][0], options: map[k] }));
    issues.push({ code: 'COMPONENT_SET_HAS_ERRORS', severity: 'warning', entityId: 'component.' + slug(n.name), message: 'Figma reports errors in component set "' + n.name + '"; definitions could not be read (' + String(e && e.message || e) + '). Properties were recovered from variant names.', recovery: 'Fix the Component Set errors in Figma, then regenerate. Until then the variant-name fallback is used and is visible in validation.' });
  }
  const states = []; properties.forEach(p => { if (p.type === 'VARIANT' && /state|status/i.test(p.name) && p.options) p.options.forEach(o => states.push(o)); });
  const root = defaultComponentVariant(n), ids = new Set(), styleIds = new Set(), nested = {}, roots = isSet ? n.children.filter(x => x.type === 'COMPONENT') : [root];
  let visited = 0;
  function* layers() { for (const r of roots) { yield r; yield* descendants(r); } }
  const walk = x => { if (!x || typeof x !== 'object') return; if (Array.isArray(x)) return x.forEach(walk); if (x.type === 'VARIABLE_ALIAS' && x.id) ids.add(x.id); else Object.values(x).forEach(walk); };
  for (const nd of layers()) {
    if (++visited % 128 === 0) await yieldHost();
    try { walk(nd.boundVariables); walk(nd.fills); walk(nd.strokes); walk(nd.effects); } catch (e) { /* mixed values */ }
    try { ['textStyleId', 'fillStyleId', 'strokeStyleId', 'effectStyleId'].forEach(k => { const v = nd[k]; if (typeof v === 'string' && v) styleIds.add(v); }); } catch (e) { /* mixed */ }
    if (nd.type === 'INSTANCE') {
      const mc = await nd.getMainComponentAsync();
      if (mc) { const t = mc.parent && mc.parent.type === 'COMPONENT_SET' ? mc.parent : mc; if (t.name !== n.name) nested[t.name] = { name: t.name, nodeId: t.id, remote: t.remote === true }; noteIcon(t, n.name); }
    }
  }
  const iconR = noteIcon(n, null);
  let spec = [], variantDims = [];
  try { spec = await componentSpec(root); } catch (e) { /* ignore */ }
  if (isSet) variantDims = n.children.map(ch => ({ name: ch.name, w: Math.round(ch.width), h: Math.round(ch.height) }));
  if (!iconR) { try { await scanSmall(root, n.name); } catch (e) { /* ignore */ } }
  return { issues, comp: { spec, variantDims, icon: !!iconR, id: 'component.' + slug(n.name), figmaId: n.id, name: n.name, kind: isSet ? 'component-set' : 'component', page: pageName, description: n.description || '', origin: 'selection', requiredBy: [],
    variants: isSet ? n.children.length : 1, properties, states, tokens: [], dependencies: Object.keys(nested).sort(), _nested: Object.values(nested), _tokenIds: [...ids], _styleIds: [...styleIds] } };
}

// Read library aliases without importing them into Figma or exporting unrelated library tokens.
async function libraryAliases(api, local, collections) {
  const byId = Object.assign({}, local), colById = Object.assign({}, collections);
  if (!api.getVariableByIdAsync || !api.getVariableCollectionByIdAsync) return { byId, colById };
  const seen = new Set(Object.keys(local)), pending = new Map();
  let frontier = Object.values(local);
  for (let depth = 0; depth < 24 && frontier.length; depth++) {
    const ids = [];
    frontier.forEach(v => Object.values(v.valuesByMode).forEach(a => {
      if (!a || a.type !== 'VARIABLE_ALIAS' || seen.has(a.id)) return;
      seen.add(a.id);
      ids.push(a.id);
    }));
    frontier = [];
    for (let i = 0; i < ids.length; i += 8) {
      if (i % 64 === 0) await yieldHost();
      await Promise.all(ids.slice(i, i + 8).map(async id => {
        try {
          const v = await api.getVariableByIdAsync(id);
          if (!v) return;
          const cid = v.variableCollectionId;
          if (!colById[cid]) {
            if (!pending.has(cid)) pending.set(cid, api.getVariableCollectionByIdAsync(cid));
            const col = await pending.get(cid);
            if (!col) return;
            colById[cid] = col;
          }
          byId[id] = v;
          frontier.push(v);
        } catch (_) { /* Access denied or deleted. Keep the unresolved finding. */ }
      }));
    }
  }
  return { byId, colById };
}
async function buildDraft(sel, quiet) {
  const say = (v, l) => { if (!quiet) prog(v, l); };
  say(5, 'Reading variables…');
  const allVars = await figma.variables.getLocalVariablesAsync(), cols = await figma.variables.getLocalVariableCollectionsAsync(), byId = {}, colById = {};
  allVars.forEach(v => byId[v.id] = v); cols.forEach(c => colById[c.id] = c);
  const linked = await libraryAliases(figma.variables, byId, colById);
  const tokenId = v => 'token.' + v.name.split('/').map(slug).join('.');
  const counts = new Map();
  allVars.forEach(v => counts.set(tokenId(v), (counts.get(tokenId(v)) || 0) + 1));
  const mk = (v, dep) => {
    const col = colById[v.variableCollectionId], modes = {}, chainIds = [], aliasIds = {};
    const ordered = col.modes.slice().sort((a, b) => Number(b.modeId === col.defaultModeId) - Number(a.modeId === col.defaultModeId));
    ordered.forEach(m => { const r = resolve(v, m.modeId, linked.byId, linked.colById); chainIds.push(...r.ids.filter(id => byId[id])); aliasIds[m.name] = r.ids.slice(); delete r.ids; modes[m.name] = r; });
    const [cat, src] = category(v), first = v.valuesByMode[col.defaultModeId], semantic = !!(first && first.type === 'VARIABLE_ALIAS');
    return { id: tokenId(v) + (counts.get(tokenId(v)) > 1 ? '.' + nameHash(v.id) : ''), figmaId: v.id, name: v.name, type: v.resolvedType, category: cat, categorySource: src, collection: col.name, collectionId: col.id, defaultMode: (col.modes.find(m => m.modeId === col.defaultModeId) || col.modes[0]).name,
      role: semantic ? 'semantic' : 'primitive', roleStatus: 'observed', roleSource: semantic ? 'figma-alias' : 'figma-value', origin: dep ? 'dependency' : 'selection', requiredBy: [], modes, aliasIds, usedBy: [], _chainIds: chainIds };
  };
  const tokens = [], have = new Set();
  const chosenCollections = new Set(sel.collectionIds);
  for (let i=0; i<allVars.length; i++) {
    if (i && i % 128 === 0) await yieldHost();
    const v = allVars[i];
    if (chosenCollections.has(v.variableCollectionId) && (!sel.categories || sel.categories.includes(category(v)[0]))) {
      tokens.push(mk(v, false)); have.add(v.id);
    }
  }

  say(20, 'Reading styles…');
  ICON = { cache: {}, map: {}, smallN: 0 }; BYID = byId; STYN = {}; ICON_RULES = Object.assign({}, ICON_DEFAULT, sel.iconRules || {});
  const styles = { text: [], paint: [], effect: [] }, issues = [];
  if (sel.styles) {
    const readers = [['text', () => figma.getLocalTextStylesAsync()], ['paint', () => figma.getLocalPaintStylesAsync()], ['effect', () => figma.getLocalEffectStylesAsync()]];
    for (const [k, fn] of readers) {
      try { (await fn()).forEach(x => { if (sel.styleIds && !sel.styleIds.includes(x.id)) return; const r = styleRec(x, 'local'); if (r) styles[k].push(r); else issues.push({ code: 'STYLE_UNREADABLE', severity: 'warning', entityId: 'style:' + x.name, message: 'Style "' + x.name + '" could not be read.', recovery: 'Open the style in Figma and check it.' }); }); }
      catch (e) { issues.push({ code: 'STYLES_UNREADABLE', severity: 'warning', entityId: 'styles.' + k, message: 'Could not read ' + k + ' styles: ' + String((e && e.message) || e), recovery: 'Retry; if it persists, check the file for broken styles.' }); }
    }
  }
  const components = [], screens = [], pagesOut = [];
  const scoped = sel.componentScope === 'selected', selected = new Set(sel.pageIds);
  const pages = figma.root.children.filter(p => p.type === 'PAGE' && (!scoped || selected.has(p.id)));
  const seen = new Set(), refs = new Set(sel.refFrameIds || []);
  let visited = 0;
  async function include(node, name) {
    if (!node || node.remote || seen.has(node.id)) return;
    seen.add(node.id);
    const r = await extractComponent(node, name);
    components.push(r.comp); issues.push(...r.issues);
    if (seen.size % 5 === 0) await yieldHost();
  }
  for (let i = 0; i < pages.length; i++) {
    const page = pages[i];
    say(30 + Math.round(48 * i / pages.length), 'Reading page ' + (i+1) + '/' + pages.length + ' · ' + page.name);
    await yieldHost();
    await page.loadAsync();
    if (selected.has(page.id)) {
      pagesOut.push(page.name);
      for (const c of await topFrames(page)) {
        if (screens.length < 200) screens.push({ name:c.name, page:page.name, id:c.id, w:Math.round(c.width) });
        if (!scoped || !refs.has(c.id)) continue;
        for (const layer of descendants(c, n => n.type === 'INSTANCE')) {
          if (++visited % 128 === 0) await yieldHost();
          if (layer.type !== 'INSTANCE') continue;
          const main = await layer.getMainComponentAsync().catch(() => null);
          if (!main || main.remote) continue;
          const family = main.parent && main.parent.type === 'COMPONENT_SET' ? main.parent : main;
          await include(family, pageOf(family));
        }
      }
    }
    const stop = n => n.type === 'INSTANCE' || n.type === 'COMPONENT_SET' || n.type === 'COMPONENT';
    for (const node of descendants(page, stop)) {
      if (++visited % 128 === 0) await yieldHost();
      if (node.type === 'COMPONENT_SET' || node.type === 'COMPONENT') await include(node, page.name);
    }
  }

  if (sel.styles && sel.libStyles !== false) {
    const known = new Set([].concat(styles.text, styles.paint, styles.effect).map(x => x.id)), used = new Set(); components.forEach(c => c._styleIds.forEach(id => used.add(id)));
    for (const id of used) { if (known.has(id)) continue; try { const st = await figma.getStyleByIdAsync(id), r = st && styleRec(st, st.remote ? 'library' : 'local'); if (r) { styles[r.kind].push(r); known.add(id); } } catch (e) { /* inaccessible style */ } }
    Object.keys(styles).forEach(k => styles[k].sort((a, b) => a.name.localeCompare(b.name)));
  }
  components.sort((a, b) => a.name.localeCompare(b.name));
  const expand = id => mk(byId[id], true)._chainIds;
  DRAFT = { key: selKey(sel), byId, colById, mk, expand, tokens, have, styles, components, screens, pagesOut, issues, cols };
  return DRAFT;
}

async function detect(sel) {
  const D = await buildDraft(sel, true), plan = planDependencies(D.components, D.tokens, D.have, D.byId, D.expand);
  post('deps', { plan, selected: { components: D.components.length, tokens: D.tokens.length } });
}

async function analyze(sel, ctxForm, dd, compact) {
  MODEL = null;
  if (compact) DRAFT = null;
  for (const key in THUMBS) delete THUMBS[key];
  await figma.clientStorage.setAsync('sel2', sel);
  const D = DRAFT && DRAFT.key === selKey(sel) ? DRAFT : await buildDraft(sel, false);
  prog(82, 'Resolving dependencies…');
  const plan = planDependencies(D.components, D.tokens, D.have, D.byId, D.expand), pol = applyPolicy(plan, sel.depPolicy, dd);
  const tokens = D.tokens.slice(), have = new Set(D.have), components = D.components.slice(), issues = D.issues.concat(pol.warnings);
  const addTokens = list => list.forEach(d => { if (have.has(d.id) || !D.byId[d.id]) return; const t = D.mk(D.byId[d.id], true); t.requiredBy = d.requiredBy.map(r => r.by).filter((x, i, a) => a.indexOf(x) === i).sort(); tokens.push(t); have.add(d.id); });
  addTokens(pol.tokenDeps);
  const added = [];
  for (const m of pol.components) {
    const node = await figma.getNodeByIdAsync(m.nodeId);
    if (!node || node.remote) { issues.push({ code: 'DEPENDENCY_MISSING_COMPONENT', severity: 'warning', entityId: m.name, message: 'Component "' + m.name + '" could not be read.', recovery: 'Open the library file or expand scope.' }); continue; }
    const r = await extractComponent(node, pageOf(node)); r.comp.origin = 'dependency'; r.comp.requiredBy = m.requiredBy.map(x => x.by).sort();
    components.push(r.comp); added.push(r.comp); issues.push(...r.issues);
  }
  if (added.length && sel.depPolicy === 'auto_include') addTokens(planDependencies(added, [], have, D.byId, D.expand).tokenDeps);
  components.sort((a, b) => a.name.localeCompare(b.name) || a.figmaId.localeCompare(b.figmaId)); tokens.sort((a, b) => a.name.localeCompare(b.name));
  uniquifyComponents(components);
  const usedBy = {};
  components.forEach(c => { c.tokens = [...new Set(c._tokenIds.map(id => D.byId[id] && D.byId[id].name).filter(Boolean))].sort(); c._tokenIds.forEach(id => (usedBy[id] = usedBy[id] || new Set()).add(c.name)); });
  tokens.forEach(t => { if (usedBy[t.figmaId]) t.usedBy = [...usedBy[t.figmaId]].sort(); });
  issues.push(...valueMatchIssues(tokens));

  const facts = ['Selected scope contains ' + D.pagesOut.length + ' page(s) and ' + D.screens.length + ' top-level frame(s).'].concat(D.screens.slice(0, 30).map(s => 'Frame "' + s.name + '" on page "' + s.page + '" (' + s.id + ')'));
  const designComps = components.filter(c => !c.icon);
  const cm = (ctxForm && ctxForm.mode) || 'skip';
  if (sel.icons !== false) { prog(88, 'Detecting icons…'); await scanFrames(sel.pageIds); } else SHEETS = new Set();
  D.screens.forEach(x => { x.sheet = SHEETS.has(x.id); });
  const figInf = inferFromFrames(D.screens.filter(x => !x.sheet), D.pagesOut.concat(D.screens.filter(x => !x.sheet).map(x => x.name), components.map(c => c.name)));
  if (sel.icons === false) ICON.map = {};
  Object.values(ICON.map).filter(r => r.unnamed).sort((a, b) => a.w - b.w || a.h - b.h || String(a.id).localeCompare(String(b.id))).forEach((r, i) => { r.name = 'Unnamed icon ' + (i + 1) + ' (' + r.w + '×' + r.h + ')'; });
  const icons = Object.values(ICON.map).map(r => ({ id: 'icon.' + slug(r.name), figmaId: r.id, name: r.name, named: !r.unnamed, label: 'Icon', kind: r.kind, w: r.w, h: r.h, confidence: r.score, evidence: r.evidence, usedIn: [...r.usedIn].sort(), svg: '' })).sort((a, b) => (a.named === b.named ? a.name.localeCompare(b.name) : a.named ? -1 : 1));
  if (sel.iconSvg) { prog(92, 'Exporting icon SVG…'); for (const ic of icons.slice(0, 150)) { try { const c = ICON.cache[ic.figmaId], sv = c && c.base ? await c.base.exportAsync({ format: 'SVG_STRING' }) : ''; ic.svg = sv && sv.length <= 8000 ? sv.replace(/<\?xml[^>]*>\s*/, '') : ''; } catch (e) { /* skip */ } } }
  const refs = [], refReport = { ok: [], failed: [] }, refIds = sel.refFrameIds || [];
  const tokMap = refTokenMap(tokens, D.styles);
  for (let ri = 0; ri < refIds.length; ri++) {
    const id = refIds[ri], from = 80 + Math.round((ri / Math.max(1, refIds.length)) * 15), to = 80 + Math.round(((ri + 1) / Math.max(1, refIds.length)) * 15);
    prog(from, 'Reference ' + (ri + 1) + '/' + refIds.length);
    try {
      const nd = await figma.getNodeByIdAsync(id);
      if (nd && nd.type === 'FRAME') {
        prog(from, 'Reference ' + (ri + 1) + '/' + refIds.length + ': ' + nd.name);
        const rf = await refFrame(nd, D.byId, getEngine(sel), tokMap, sel);
        refs.push(rf); refReport.ok.push({ id: rf.id, name: rf.name, nodes: rf.nodes, engine: rf.engine, images: (rf.files || []).length, notes: rf.notes || [] });
      } else refReport.failed.push({ id, name: nd ? nd.name : id, reason: 'Not a top-level frame' });
    } catch (e) {
      const why = String((e && e.message) || e); refReport.failed.push({ id, name: id, reason: why });
      issues.push({ code: 'REFERENCE_FAILED', severity: 'warning', entityId: id, message: 'Frame could not be converted to code: ' + why, recovery: 'Deselect it or simplify the frame.' });
    }
    prog(to, 'Reference ' + (ri + 1) + '/' + refIds.length + ' rendered');
    await yieldHost();
  }
  const E = getEngine(sel), compExport = { ok: [], failed: [], engine: E ? E.id + '@' + E.version : null };
  if (E && typeof E.exportComponent === 'function') {
    prog(96, 'Rendering component HTML…');
    const classNames = new Set(), totalHtml = designComps.reduce((n, c) => n + (c.kind === 'component-set' ? c.variants || 1 : 1), 0); let rendered = 0;
    for (const c of designComps) {
      let nd;
      try { nd = await figma.getNodeByIdAsync(c.figmaId); if (!nd) throw new Error('Node is no longer in the file'); } catch (e) { compExport.failed.push({ id: c.id, name: c.name, reason: String((e && e.message) || e) }); continue; }
      const variants = nd.type === 'COMPONENT_SET' ? nd.children.filter(x => x.type === 'COMPONENT') : [nd], defaultNode = defaultComponentVariant(nd);
      for (const variant of variants) {
        rendered++; const isDefault = variant.id === defaultNode.id, name = isDefault ? c.name : c.name + ' / ' + variant.name;
        if (rendered % 5 === 1) prog(96, 'Component HTML ' + rendered + '/' + totalHtml);
        try {
          const r = await withTimeout(E.exportComponent(variant, tokMap, { matchColorsByValue: sel.refMatchColors !== false, embedImages: true }, classNames), ENGINE_RENDER_TIMEOUT_MS, 'Component "' + name + '"');
          compExport.ok.push({ id: isDefault ? c.id : c.id + '.variant.' + slug(variant.id), name, figmaId: isDefault ? c.figmaId : variant.id, nodeId: variant.id, variantOf: isDefault ? null : c.figmaId, isDefault, className: r.className, html: r.html, css: r.css, w: r.width, h: r.height, nodes: r.nodes, vars: r.vars, fonts: r.fonts || {}, meta: r.metadata || null });
        } catch (e) { compExport.failed.push({ id: isDefault ? c.id : c.id + '.variant.' + slug(variant.id), name, figmaId: variant.id, reason: String((e && e.message) || e) }); }
        if (rendered % 2 === 0) await yieldHost();
      }
    }
    compExport.coverage = { sourceFamilies: designComps.length, sourceVariants: totalHtml, exportedFamilies: new Set(compExport.ok.map(x => x.variantOf || x.figmaId)).size, exportedVariants: compExport.ok.length, failedVariants: compExport.failed.length };
    compExport.failed.forEach(x => issues.push({ code: 'COMPONENT_HTML_EXPORT_FAILED', severity: 'error', entityId: x.id, message: 'HTML export failed for ' + x.name + ': ' + x.reason, recovery: 'Fix the component or inspect the fig-engine error; partial coverage is reported.' }));
  }
  const nSty = D.styles.text.length + D.styles.paint.length + D.styles.effect.length, autoDesc = 'Design system file with ' + designComps.length + ' component(s), ' + tokens.length + ' token(s) and ' + nSty + ' style(s) across ' + D.pagesOut.length + ' page(s).';
  D.cols.filter(c => sel.collectionIds.includes(c.id)).forEach(c => facts.push('Variable collection "' + c.name + '" has ' + c.modes.length + ' mode(s): ' + c.modes.map(m => m.name).join(', ')));
  if (designComps.length) facts.push('The file contains ' + designComps.length + ' component(s) or component set(s) in the export scope.');
  MODEL = { icons, iconPack: sel.iconPack || '', adherence: sel.adherence === undefined || sel.adherence === null ? 3 : clampLevel(sel.adherence), refs, refEmbed: sel.refEmbedImages === true, refCss: sel.refCss === 'shared' ? 'shared' : 'standalone', rootVars: rootVars(tokens), fileName: figma.root.name, pages: D.pagesOut, tokens, styles: D.styles, components: designComps, screens: D.screens, collections: D.cols.filter(c => sel.collectionIds.includes(c.id)).map(c => ({ id: c.id, name: c.name, defaultMode: (c.modes.find(m => m.modeId === c.defaultModeId) || c.modes[0]).name, modes: c.modes.map(m => m.name), modeMap: Object.fromEntries(c.modes.map(m => [m.name, m.modeId])) })),
    componentHtml: compExport,
    scope: { pageIds: (sel.pageIds || []).slice(), collectionIds: (sel.collectionIds || []).slice(), categories: sel.categories || null, styles: sel.styles !== false, icons: sel.icons !== false, referenceFrameIds: (sel.refFrameIds || []).slice() },
    sections: sel.sections || {}, context: cm === 'skip' ? buildContext({}, facts, []) : buildContext(ctxForm, facts, figInf, { name: figma.root.name, description: autoDesc }), contentPack: cm !== 'skip', ctxMode: cm, depPolicy: sel.depPolicy,
    depSummary: { tokens: tokens.filter(t => t.origin === 'dependency').length, components: components.filter(c => c.origin === 'dependency').length } };
  MODEL.validation = validate(MODEL, issues);
  MODEL.fileList = null;
  const review = [], heur = {};
  tokens.forEach(t => { if (t.categorySource === 'name-heuristic' && t.category !== 'other') (heur[t.category] = heur[t.category] || []).push(t.name); });
  Object.keys(heur).sort().forEach(c => review.push({ id: 'cat:' + c, kind: 'Low confidence', title: 'Category "' + c + '" was inferred from variable names', detail: heur[c].length + ' token(s)', confidence: 0.7, evidence: heur[c].slice(0, 3), decidable: true }));
  MODEL.context.inferences.forEach(i => review.push({ id: i.id, kind: 'Context inference', title: i.statement, detail: 'from pasted context', confidence: i.confidence, evidence: i.evidence, decidable: true }));
  MODEL.validation.issues.filter(i => i.severity === 'error' || i.code.indexOf('DEPENDENCY_') === 0).slice(0, 60).forEach((i, k) => review.push({ id: 'iss:' + k, kind: i.code === 'DEPENDENCY_EXCLUDED' || i.code === 'DEPENDENCY_MISSING_COMPONENT' ? 'Missing dependency' : 'Unresolved reference', title: i.code + ' · ' + i.entityId, detail: i.message + ' ' + i.recovery, confidence: 1, evidence: [], decidable: false }));
  checkBuild();
  prog(compact ? 97 : 100, 'Analysis complete');
  post('analysis', { summary: { pages: D.pagesOut.length, tokens: tokens.length, deps: MODEL.depSummary.tokens + MODEL.depSummary.components, components: designComps.length, componentsHtml: compExport.ok.length, styles: D.styles.text.length + D.styles.paint.length + D.styles.effect.length, screens: D.screens.length, icons: icons.length, refs: refs.length }, validation: compact ? null : MODEL.validation, review: compact ? [] : review, refReport: compact ? null : refReport, compReport: { ok: compExport.ok.length, failed: compExport.failed, engine: compExport.engine } });
}

// ---------- Validation ----------

// ---------- design.md package generator (max 5 Markdown files, grouped by category) ----------
const esc = s => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const tbl = (h, rows) => rows.length ? '| ' + h.join(' | ') + ' |\n|' + h.map(() => '---').join('|') + '|\n' + rows.map(r => '| ' + r.map(esc).join(' | ') + ' |').join('\n') + '\n' : '';
const NA = '_Not available from the selected sources (unsupported or not detected)._\n';
const modeStr = t => Object.entries(t.modes).map(([m, r]) => m + ': ' + (r.status === 'resolved' ? r.value : '(' + r.status + ')')).join('; ');
const tokRows = L => L.map(t => [t.name + (t.origin === 'dependency' ? ' (dependency)' : ''), t.role, modeStr(t), (Object.values(t.modes)[0].chain || []).join(' → ') || '—']);
const UNS = [['foundations', 'Foundations'], ['layout', 'Layout'], ['responsive', 'Responsive'], ['interaction', 'Interaction'], ['accessibility', 'Accessibility'], ['content', 'Content'], ['documentation', 'Documentation'], ['governance', 'Governance']];



function referenceMd(M) {
  let s = '# Reference\n\n> Visual reference exported from Figma as HTML + CSS. Layout is generated from the node tree and can differ from Figma in details. Colors point to token variables when they were bound.\n\n';
  if ((M.rootVars || []).length) s += '## CSS variables (from tokens)\n\n```css\n:root {\n' + M.rootVars.join('\n') + '\n}\n```\n\n';
  (M.refs || []).forEach(r => { s += '## ' + r.name + '\n\n- Page: ' + r.page + '\n- Size: ' + r.w + '×' + r.h + 'px\n- Nodes: ' + r.nodes + (r.truncated ? ' (truncated)' : '') + '\n- Source: figma:' + r.id + '\n\n```html\n' + r.html + '\n```\n\n'; });
  const sv = (M.icons || []).filter(i => i.svg);
  if (sv.length) { s += '## Icons (SVG)\n\n'; sv.forEach(i => s += '### ' + i.name + '\n\n```svg\n' + i.svg + '\n```\n\n'); }
  return s;
}

// ---------- content.md: product identity & handoff document ----------
function domSep(tokens) {
  const f = n => n.includes('/') ? '/' : n.includes('.') ? '.' : n.includes('-') ? '-' : 'none', c = {};
  tokens.forEach(t => { const k = f(t.name); c[k] = (c[k] || 0) + 1; });
  return Object.keys(c).sort((a, b) => c[b] - c[a])[0] || 'none';
}

// ---------- Experimental color-only write-back; never a supported bidirectional compiler ----------
async function build(items) {
  if (!items.length) return post('built', { created: 0, skipped: 0, status: 'experimental', direction: 'export-only', capability: 'colors-only' });
  const existing = new Set((await figma.variables.getLocalVariablesAsync()).map(v => v.name));
  const col = figma.variables.createVariableCollection('design.md experimental colors');
  let created = 0, skipped = 0;
  for (const it of items) {
    if (existing.has(it.name)) { skipped++; continue; }
    figma.variables.createVariable(it.name, col, 'COLOR').setValueForMode(col.defaultModeId, rgb(it.hex)); created++;
  }
  if (!created) col.remove();
  figma.notify('Experimental color write-back: ' + created + ' variable(s)');
  post('built', { created, skipped, status: 'experimental', direction: 'export-only', capability: 'colors-only' });
}

async function resizeUi(msg) {
  const s = uiSize(msg.w, msg.h);
  figma.ui.resize(s[0], s[1]);
  if (msg.commit) await figma.clientStorage.setAsync('ui-size', { w: s[0], h: s[1] });
}

if (typeof figma !== 'undefined') figma.ui.onmessage = async msg => {
  try {
    if (msg.type === 'discover') await discover(msg.compact);
    else if (msg.type === 'detect') await detect(msg.sel);
    else if (msg.type === 'frames') await listFrames(msg);
    else if (msg.type === 'frame-thumb') await frameThumb(msg);
    else if (msg.type === 'resize') await resizeUi(msg);
    else if (msg.type === 'rescan-icons') await rescanIcons(msg);
    else if (msg.type === 'prompt') {
      const d = MODEL ? promptData(MODEL) : { name: DISC ? DISC.fileName : '', components: DISC ? DISC.comps.slice(0, 200).map(c => ({ name: c.name, variants: c.variants, states: [], props: [] })) : [], tokens: [], textStyles: [], icons: DISC ? DISC.comps.filter(c => c.icon).map(c => c.name) : [], themes: [] };
      d.files = msg.files || []; post('prompt-result', { text: buildPrompt(msg.opts, d), hasModel: !!MODEL, defaults: { name: d.name, platform: (d.platforms || [])[0] || '', language: d.language || '', direction: d.direction || '' } });
    }
    else if (msg.type === 'parse-context') post('context-parsed', parseContext(msg.text));
    else if (msg.type === 'cancel-export') cancelBuild = !!(MODEL || DRAFT || activeAnalysis);
    else if (msg.type === 'analyze') {
      cancelBuild = false;
      activeAnalysis = true;
      try { await analyze(msg.sel, msg.ctx, msg.dd, msg.compact); } finally { activeAnalysis = false; }
    }
    else if (msg.type === 'generate') { if (!MODEL) throw new Error('Run the analysis first.'); if (msg.adherence !== undefined && msg.adherence !== null) MODEL.adherence = clampLevel(msg.adherence); { if (msg.compact) await yieldHost(); const out = gen(MODEL, msg.mode, msg.rejected, msg.rejInf); if (msg.compact) {
        const lint = { score: MODEL.lint.score };
        MODEL = DRAFT = null;
        ICON = { cache: {}, map: {}, smallN: 0 }; BYID = {}; STYN = {};
        activeAnalysis = true;
        try { await streamPackage(out, lint); } finally { activeAnalysis = false; }
      } else sendFiles(out, MODEL.lint); } }
    else if (msg.type === 'build') await build(msg.items);
    else if (msg.type === 'settings-set') await figma.clientStorage.setAsync('settings', msg.data);
    else if (msg.type === 'reset') { await figma.clientStorage.deleteAsync('sel2'); figma.notify('Saved selection cleared'); }
    else if (msg.type === 'close') figma.closePlugin();
  } catch (e) {
    if (e && e.message === 'EXPORT_CANCELLED') {
      MODEL = DRAFT = null; cancelBuild = false;
      post('export-cancelled', {});
    } else post('error', { message: String((e && e.message) || e) });
  }
};
if (typeof module !== 'undefined') module.exports = { libraryAliases, previewHtml, sendFiles, uiSize, levelPicker, extractDataImages, refDoc, refFileNames, refFileName, validate, enrichModel, patternData, referenceIndexData, referenceCssMode, withTimeout, ENGINE_RENDER_TIMEOUT_MS, lintPackage, aggregateIssues, uniquifyComponents, matchTextStyle, nearestColor, guessPack, engineInfo, refTokenMap, valueMatchIssues, aiControlMd, levelLine, referenceFiles, tokensCss, cssNameMap, cssValue, cssVar, iconScore, inferFromFrames, buildPrompt, promptData, referenceMd, iconsMd, parseContext, buildContext, ctxMd, contentMd, planDependencies, applyPolicy, resolve, gen };
