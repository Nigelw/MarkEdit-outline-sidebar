"use strict";var dt=Object.defineProperty;var ht=(e,t,i)=>t in e?dt(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var c=(e,t,i)=>ht(e,typeof t!="symbol"?t+"":t,i);const a=require("markedit-api"),M=require("@codemirror/view"),P=require("@codemirror/language"),ut=require("@codemirror/state"),C="Toggle Outline Sidebar",d="extension.markeditOutlineSidebar",Y="markedit-outline.visible",X="markedit-outline.width",mt="Nigelw/MarkEdit-outline-sidebar",J=`https://github.com/${mt}`,ft=`${J}/blob/main/CHANGELOG.md`,f={position:"right",onLaunch:"remember",highlightMode:"scroll",shortcut:{key:"l",modifiers:["Command","Shift"]}},gt=["Shift","Control","Command","Option"];function pt(){try{return T(a.MarkEdit.userSettings)}catch{return T(void 0)}}function Q(e,t){const{shortcut:i,...o}=T(t);Object.assign(e,o)}function T(e){let t={};const i=e==null?void 0:e[d];i&&typeof i=="object"&&!Array.isArray(i)&&(t=i);const o=(()=>{const n=t.shortcut;if(!n||typeof n!="object")return f.shortcut;const r=n,s=typeof r.key=="string"&&r.key.length>0?r.key:f.shortcut.key,l=Array.isArray(r.modifiers)?r.modifiers.filter(h=>gt.includes(h)):f.shortcut.modifiers;return{key:s,modifiers:l.length>0?l:f.shortcut.modifiers}})();return{position:t.position==="left"?"left":f.position,onLaunch:t.onLaunch==="open"||t.onLaunch==="closed"?t.onLaunch:f.onLaunch,highlightMode:t.highlightMode==="insertionPoint"?"insertionPoint":f.highlightMode,shortcut:o}}const vt="settings.json";function Z(){return`${a.MarkEdit.getDirectoryPath("documents")}/${vt}`}async function y(){const e=await a.MarkEdit.getFileContent(Z());if(e===void 0||e.trim().length===0)return{};try{const t=JSON.parse(e);return typeof t!="object"||t===null||Array.isArray(t)?void 0:t}catch{return}}async function S(e){return a.MarkEdit.createFile({path:Z(),string:`${JSON.stringify(e,null,2)}
`,overwrites:!0})}const yt=/^(?:ATX|Setext)Heading([1-6])$/,bt=1e3;function wt(e){const t=P.ensureSyntaxTree(e,e.doc.length,300),i=t!==null;return St(e,i?t:P.syntaxTree(e),i)}function St(e,t,i){const o=[];let n=!i;return t.iterate({from:0,to:e.doc.length,enter:r=>{if(o.length>=bt)return n=!0,!1;const s=Et(e,r);s!==void 0&&o.push(s)}}),{headings:o,truncated:n}}function Et(e,t){const i=yt.exec(t.name);if(i===null)return;const o=e.sliceDoc(t.from,t.to),n=t.name.startsWith("Setext");let r;return n?r=o.split(e.lineBreak)[0].trim():r=o.replace(/^\s{0,3}#+\s+/,"").replace(/\s+#+\s*$/,"").trim(),{title:r.length>0?r:"(untitled)",level:parseInt(i[1],10),from:t.from,to:t.to}}function tt(e,t){let i=-1;for(let o=0;o<e.length&&t>=e[o].from;o++)i=o;return i}function xt(e,t,i){var h,v,N;const o=e[t];if(o===void 0)return;const n=a.MarkEdit.editorView,r=Math.max(0,Math.min(o.from,n.state.doc.length)),s=((h=window.config)==null?void 0:h.typewriterMode)===!0,l=s?M.EditorView.scrollIntoView(r,{y:"center"}):M.EditorView.scrollIntoView(r,{y:"start",yMargin:8});!R()&&_()&&((N=(v=window.__markeditBidirectionalPreviewSync__)==null?void 0:v.beginEditorScroll)==null||N.call(v,{animated:!0})),n.dispatch({selection:ut.EditorSelection.cursor(r),effects:l}),Mt(r,s),b()||n.focus();{const E=It(e,t);E!==void 0&&(!R()&&!_()&&(document.querySelectorAll(".markdown-body span.meo-flash").forEach(A),Tt(E)),Ct(E))}}function z(e){var l;if(e.length===0)return-1;const t=a.MarkEdit.editorView,i=t.scrollDOM.getBoundingClientRect(),o=((l=window.config)==null?void 0:l.typewriterMode)===!0,n=i.top+(o?i.height/2:et(i.height)),r=Math.max(0,n-t.documentTop),s=t.lineBlockAtHeight(r).from;return tt(e,s)}function et(e){return Math.min(Math.max(e*.1,48),140)}function D(e){const t=ot();if(t.length===0)return;const i=it(t[0]),o=i==null?void 0:i.getBoundingClientRect(),r=((o==null?void 0:o.top)??0)+et((o==null?void 0:o.height)??window.innerHeight);let s=-1;for(let l=0;l<t.length&&t[l].getBoundingClientRect().top<=r+1;l++)s=l;return s<0?-1:kt(e,t,s)}function kt(e,t,i){if(t.length===e.length)return i;const o=w(t[i].textContent??"");return e.findIndex(r=>w(r.title)===o)}function b(){const e=document.querySelector(".markdown-body.overlay");return e!==null&&O(e)}function x(){if(b())return"overlay";const e=document.querySelector(".markdown-body");return e!==null&&O(e)?"split":"edit"}function R(){var e;try{const t=(e=a.MarkEdit.userSettings)==null?void 0:e["extension.markeditPreview"];if(t!==null&&typeof t=="object"){const i=t.syncScroll;if(typeof i=="boolean")return i}}catch{}return!0}function _(){var e;return((e=window.__markeditBidirectionalPreviewSync__)==null?void 0:e.isActive)===!0}function Mt(e,t){const i=a.MarkEdit.editorView;i.requestMeasure({read:()=>{const o=i.scrollDOM,n=o.getBoundingClientRect(),r=i.lineBlockAt(e),l=i.documentTop+r.top-n.top,h=t?(n.height-r.height)/2:8,v=o.scrollHeight-o.clientHeight;return Math.max(0,Math.min(v,Math.round(o.scrollTop+l-h)))},write:o=>{const n=i.scrollDOM;Math.abs(o-n.scrollTop)>1&&n.scrollTo({top:o})}})}function Tt(e){const t=it(e);if(t===void 0){e.scrollIntoView({block:"start",behavior:"smooth"});return}const i=8,o=t.scrollTop,n=e.getBoundingClientRect().top-t.getBoundingClientRect().top,r=t.scrollHeight-t.clientHeight,s=Math.max(0,Math.min(r,Math.round(o+n-i)));Math.abs(s-o)>1&&t.scrollTo({top:s,behavior:"smooth"})}function it(e){let t=e.parentElement;for(;t!==null&&t!==document.body;){const i=getComputedStyle(t).overflowY;if((i==="auto"||i==="scroll")&&t.scrollHeight>t.clientHeight)return t;t=t.parentElement}}function It(e,t){const i=ot();if(i.length===0)return;if(i.length===e.length)return i[t];const o=w(e[t].title);return i.find(n=>w(n.textContent??"")===o)}function Ct(e){At(e);const t=document.createElement("span");for(t.className="meo-flash";e.firstChild!==null;)t.appendChild(e.firstChild);e.appendChild(t);const i=()=>{t.removeEventListener("animationend",i),A(t)};t.addEventListener("animationend",i)}function At(e){e.querySelectorAll(":scope > span.meo-flash").forEach(A)}function A(e){const t=e.parentElement;if(t!==null){for(;e.firstChild!==null;)t.insertBefore(e.firstChild,e);e.remove()}}function ot(){return Array.from(document.querySelectorAll(".markdown-body h1, .markdown-body h2, .markdown-body h3, .markdown-body h4, .markdown-body h5, .markdown-body h6")).filter(O)}function O(e){return e.offsetWidth>0||e.offsetHeight>0||e.getClientRects().length>0}function w(e){return e.replace(/\s+/g," ").trim().toLowerCase()}const F="markedit-outline-styles",Ot=`
.meo-sidebar {
  position: fixed;
  top: 0;
  bottom: 0;
  width: var(--meo-width, 280px);
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  z-index: 2147483000;
  background: var(--meo-bg, #fafafa);
  color: var(--meo-fg, #1a1a1a);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif;
  font-size: 13px;
  line-height: 1.35;
  -webkit-user-select: none;
  user-select: none;
  transition: transform 180ms ease;
  will-change: transform;
}
.meo-sidebar[data-position="right"] {
  right: 0;
  transform: translateX(100%);
}
.meo-sidebar[data-position="left"] {
  left: 0;
  transform: translateX(-100%);
}
.meo-sidebar.meo-open {
  transform: translateX(0);
}

/*
 * MarkEdit draws its active-line indicator (a CodeMirror layer, .cm-md-activeLine)
 * with viewport-based coordinates that assume the editor starts at the window's
 * left edge. A LEFT-docked sidebar shifts the editor right (body margin-left), so
 * the layer over-offsets by exactly the sidebar width — the indicator ends up
 * drawn only on the right, sized by the shift. Translate the layer back by that
 * width to restore a full-width indicator. (Right-docked doesn't move the body's
 * left edge, so it's unaffected and this rule never applies.)
 */
html.meo-push-left .cm-md-activeLine {
  transform: translateX(calc(-1 * var(--meo-width, 0px)));
}

.meo-header {
  display: flex;
  align-items: center;
  padding: 10px 12px 8px 14px;
  flex: 0 0 auto;
}
.meo-title {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  opacity: 0.6;
}

.meo-list {
  flex: 1 1 auto;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 2px 6px 12px 6px;
}
.meo-item {
  display: block;
  width: 100%;
  box-sizing: border-box;
  text-align: left;
  appearance: none;
  border: none;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 6px;
  white-space: nowrap;
  overflow: hidden;
}
.meo-item-label {
  display: block;
  width: 100%;
  overflow: hidden;
  white-space: nowrap;
}
.meo-item:hover {
  background: var(--meo-hover, #f0f0f0);
}
.meo-item.meo-active {
  background: var(--meo-active-bg, #e8e8e8);
  background: color-mix(in srgb, var(--meo-accent, AccentColor) var(--meo-active-accent-mix, 18%), var(--meo-bg, #fafafa));
  font-weight: 600;
}
.meo-item[data-level="1"] { padding-left: 8px; font-weight: 600; }
.meo-item[data-level="2"] { padding-left: 20px; }
.meo-item[data-level="3"] { padding-left: 32px; }
.meo-item[data-level="4"] { padding-left: 44px; opacity: 0.92; }
.meo-item[data-level="5"] { padding-left: 56px; opacity: 0.85; }
.meo-item[data-level="6"] { padding-left: 68px; opacity: 0.8; }
.meo-item.meo-active[data-level] { opacity: 1; }

.meo-empty {
  padding: 16px 16px;
  opacity: 0.5;
  font-style: italic;
}
.meo-notice {
  flex: 0 0 auto;
  margin: 0 10px 10px;
  padding: 8px 10px;
  border-radius: 6px;
  background: var(--meo-hover, #f0f0f0);
  color: inherit;
  font-size: 12px;
  opacity: 0.72;
}

/* Drag handle straddling the sidebar's inner edge, for resizing. */
.meo-resizer {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 9px;
  z-index: 2;
  cursor: col-resize;
}
.meo-sidebar:not(.meo-open) .meo-resizer {
  display: none;
}
.meo-sidebar[data-position="right"] .meo-resizer { left: -4px; }
.meo-sidebar[data-position="left"] .meo-resizer { right: -4px; }
.meo-resizer::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  width: 2px;
  background: transparent;
  transition: background 120ms ease;
}
.meo-sidebar[data-position="right"] .meo-resizer::after { left: 3px; }
.meo-sidebar[data-position="left"] .meo-resizer::after { right: 3px; }
.meo-resizer:hover::after,
.meo-resizer.meo-dragging::after {
  background: var(--meo-accent, AccentColor);
}

/* Brief highlight + subtle bounce flashed on the matching preview heading. */
@keyframes meo-flash {
  0%   { background-color: var(--meo-flash, rgba(255, 209, 71, 0.6)); transform: scale(1); }
  12%  { transform: scale(1.04); }
  28%  { transform: scale(0.99); }
  40%  { transform: scale(1); }
  100% { background-color: transparent; transform: scale(1); }
}
.meo-flash {
  display: inline-block;
  padding: 0 0.25em;
  margin: 0 -0.25em;
  border-radius: 4px;
  animation: meo-flash 1.2s ease-out;
  transform-origin: left center;
}
`,Lt=280,$=160,Ht=1400;class Nt{constructor(t){c(this,"settings");c(this,"mounted",!1);c(this,"opened",!1);c(this,"width");c(this,"root");c(this,"list");c(this,"empty");c(this,"notice");c(this,"resizer");c(this,"headings",[]);c(this,"truncated",!1);c(this,"items",[]);c(this,"activeIndex",-1);c(this,"navigationHoldIndex");c(this,"scrollHandler",t=>this.onDocumentScroll(t));c(this,"userScrollIntentHandler",t=>this.onUserScrollIntent(t));c(this,"spyScheduled",!1);c(this,"scrollSource");c(this,"scrollSourceTimer");c(this,"modeObserver");c(this,"modeSignature","edit");c(this,"modeCheckScheduled",!1);c(this,"titleResizeObserver");this.settings=t,this.width=Lt}mount(){if(this.mounted)return;this.mounted=!0,this.injectStyles(),this.buildSidebar();const t=Dt();t!==void 0&&this.setWidth(t,!1),this.applyTheme(),matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>this.repollTheme())}isOpen(){return this.opened}applySettings(t,i=this.settings.position){this.settings=t,this.mounted&&i!==t.position&&(this.opened&&this.pushEditor(!1),this.root.setAttribute("data-position",t.position),this.opened&&this.pushEditor(!0)),this.updateActive()}shouldStartOpen(){switch(this.settings.onLaunch){case"open":return!0;case"closed":return!1;case"remember":return Rt()??!1}}open(){!this.mounted||this.opened||(this.opened=!0,this.applyTheme(),this.refresh(),this.root.classList.add("meo-open"),this.pushEditor(!0),document.addEventListener("scroll",this.scrollHandler,{capture:!0,passive:!0}),document.addEventListener("wheel",this.userScrollIntentHandler,{capture:!0,passive:!0}),document.addEventListener("touchstart",this.userScrollIntentHandler,{capture:!0,passive:!0}),document.addEventListener("keydown",this.userScrollIntentHandler,{capture:!0}),this.modeSignature=x(),this.modeObserver=new MutationObserver(()=>this.scheduleModeCheck()),this.modeObserver.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),this.persistVisibility())}close(){var t;!this.mounted||!this.opened||(this.opened=!1,this.root.classList.remove("meo-open"),this.pushEditor(!1),document.removeEventListener("scroll",this.scrollHandler,{capture:!0}),document.removeEventListener("wheel",this.userScrollIntentHandler,{capture:!0}),document.removeEventListener("touchstart",this.userScrollIntentHandler,{capture:!0}),document.removeEventListener("keydown",this.userScrollIntentHandler,{capture:!0}),(t=this.modeObserver)==null||t.disconnect(),this.modeObserver=void 0,this.navigationHoldIndex=void 0,this.clearScrollSource(),this.persistVisibility())}persistVisibility(){if(this.settings.onLaunch==="remember")try{localStorage.setItem(Y,this.opened?"1":"0")}catch{}}toggle(){this.opened?this.close():this.open()}refresh(){if(!this.mounted||!this.opened)return;const t=wt(a.MarkEdit.editorView.state);this.headings=t.headings,this.truncated=t.truncated,this.navigationHoldIndex=void 0,this.renderList(),this.updateActive()}updateActive(){!this.mounted||!this.opened||this.items.length===0||this.setActive(this.activeInView())}activeInView(){return this.settings.highlightMode==="insertionPoint"?this.activeInEditor():b()?D(this.headings)??this.activeInEditor():this.activeInEditor()}activeInEditor(){return this.settings.highlightMode==="insertionPoint"?tt(this.headings,a.MarkEdit.editorView.state.selection.main.head):z(this.headings)}setHighlightMode(t){this.settings.highlightMode!==t&&(this.settings.highlightMode=t,this.updateActive())}onSelectionChange(){this.settings.highlightMode==="insertionPoint"&&this.updateActive()}setActive(t){t!==this.activeIndex&&(this.activeIndex>=0&&this.items[this.activeIndex]&&(this.items[this.activeIndex].classList.remove("meo-active"),this.updateItemTooltip(this.items[this.activeIndex])),this.activeIndex=t,t>=0&&this.items[t]&&(this.items[t].classList.add("meo-active"),this.ensureItemVisible(this.items[t]),this.updateItemTooltip(this.items[t])))}onDocumentScroll(t){if(!this.opened||this.items.length===0)return;const i=t.target;if(!(i instanceof HTMLElement&&i.closest(".meo-sidebar"))){if(x()==="split"){const o=this.scrollSourceForTarget(i);if(o!==void 0){if(this.scrollSource!==void 0&&this.scrollSource!==o){this.extendScrollSourceHold();return}this.scrollSource=o,this.extendScrollSourceHold()}}this.spyScheduled||(this.spyScheduled=!0,requestAnimationFrame(()=>{if(this.spyScheduled=!1,!!this.opened){if(this.navigationHoldIndex!==void 0&&this.items[this.navigationHoldIndex]!==void 0){this.setActive(this.navigationHoldIndex);return}this.setActive(this.activeForScroll(i))}}))}}onUserScrollIntent(t){const i=t.target;if(!(i instanceof HTMLElement&&i.closest(".meo-sidebar"))&&!(t instanceof KeyboardEvent&&!$t(t))){if(!(t instanceof KeyboardEvent)){const o=this.scrollSourceForTarget(i);o!==void 0&&this.setScrollSource(o)}this.navigationHoldIndex!==void 0&&(this.navigationHoldIndex=void 0)}}activeForScroll(t){return this.settings.highlightMode==="insertionPoint"?this.activeIndex:(a.MarkEdit.editorView.scrollDOM,this.scrollSourceForTarget(t)==="editor"?b()?this.activeIndex:z(this.headings):D(this.headings)??this.activeIndex)}scrollSourceForTarget(t){if(!(t instanceof Node))return;const i=a.MarkEdit.editorView.scrollDOM;if(t===i||i.contains(t))return"editor";const o=_t();if(o!==void 0&&(t===o||o.contains(t)||t.contains(o)))return"preview"}setScrollSource(t){this.scrollSource=t,this.extendScrollSourceHold()}extendScrollSourceHold(){this.scrollSourceTimer!==void 0&&clearTimeout(this.scrollSourceTimer),this.scrollSourceTimer=setTimeout(()=>this.clearScrollSource(),Ht)}clearScrollSource(){this.scrollSourceTimer!==void 0&&(clearTimeout(this.scrollSourceTimer),this.scrollSourceTimer=void 0),this.scrollSource=void 0}scheduleModeCheck(){this.modeCheckScheduled||(this.modeCheckScheduled=!0,requestAnimationFrame(()=>{if(this.modeCheckScheduled=!1,!this.opened)return;const t=x();t!==this.modeSignature&&(this.modeSignature=t,this.updateActive())}))}injectStyles(){if(document.getElementById(F))return;const t=document.createElement("style");t.id=F,t.textContent=Ot,document.head.appendChild(t)}buildSidebar(){const t=document.createElement("div");t.className="meo-sidebar",t.setAttribute("data-position",this.settings.position),t.style.setProperty("--meo-width",`${this.width}px`),t.style.width=`${this.width}px`;const i=document.createElement("div");i.className="meo-header";const o=document.createElement("span");o.className="meo-title",o.textContent="Outline",i.append(o);const n=document.createElement("div");n.className="meo-list",n.setAttribute("role","tree"),n.addEventListener("click",h=>this.onListClick(h));const r=document.createElement("div");r.className="meo-empty",r.textContent="No headings in this document.",r.style.display="none";const s=document.createElement("div");s.className="meo-notice",s.style.display="none";const l=document.createElement("div");l.className="meo-resizer",l.title="Drag to resize",l.addEventListener("mousedown",h=>this.startResize(h)),t.append(i,n,r,s,l),document.body.appendChild(t),this.root=t,this.list=n,this.empty=r,this.notice=s,this.resizer=l,this.titleResizeObserver=new ResizeObserver(()=>{this.opened&&this.updateItemTooltips()}),this.titleResizeObserver.observe(n)}maxWidth(){return Math.max($,Math.min(600,window.innerWidth-120))}setWidth(t,i){const o=Math.max($,Math.min(this.maxWidth(),Math.round(t)));if(this.width=o,this.root.style.width=`${o}px`,this.root.style.setProperty("--meo-width",`${o}px`),this.updateItemTooltips(),this.opened&&this.pushEditor(!0),i)try{localStorage.setItem(X,String(o))}catch{}}startResize(t){t.preventDefault();const i=this.settings.position==="right";this.resizer.classList.add("meo-dragging"),document.body.style.cursor="col-resize",document.documentElement.style.userSelect="none";const o=r=>{const s=i?window.innerWidth-r.clientX:r.clientX;this.setWidth(s,!1)},n=()=>{document.removeEventListener("mousemove",o),document.removeEventListener("mouseup",n),this.resizer.classList.remove("meo-dragging"),document.body.style.cursor="",document.documentElement.style.userSelect="",this.setWidth(this.width,!0)};document.addEventListener("mousemove",o),document.addEventListener("mouseup",n)}renderList(){if(this.list.textContent="",this.items=[],this.activeIndex=-1,this.headings.length===0){this.empty.style.display="",this.notice.style.display=this.truncated?"":"none",this.notice.textContent=this.truncated?"Outline unavailable until CodeMirror finishes parsing this large document.":"";return}this.empty.style.display="none",this.notice.style.display=this.truncated?"":"none",this.notice.textContent=this.truncated?`Showing first ${this.headings.length.toLocaleString()} headings. Outline truncated for performance.`:"";const t=document.createDocumentFragment();this.headings.forEach((i,o)=>{const n=document.createElement("button");n.className="meo-item",n.setAttribute("data-level",String(i.level)),n.setAttribute("data-index",String(o)),n.setAttribute("aria-label",i.title),n.setAttribute("data-full-title",i.title);const r=document.createElement("span");r.className="meo-item-label",r.textContent=i.title,n.appendChild(r),this.items.push(n),t.appendChild(n)}),this.list.appendChild(t),this.updateItemTooltips()}updateItemTooltips(){for(const t of this.items)this.updateItemTooltip(t)}updateItemTooltip(t){const i=t.querySelector(".meo-item-label"),o=t.getAttribute("data-full-title");if(i===null||o===null)return;i.textContent=o,i.scrollWidth>i.clientWidth?(Pt(i,o),t.title=o):t.removeAttribute("title")}onListClick(t){var n;const i=(n=t.target)==null?void 0:n.closest(".meo-item");if(i===null)return;const o=parseInt(i.getAttribute("data-index")??"",10);Number.isNaN(o)||(this.setActive(o),this.settings.highlightMode==="scroll"&&(this.navigationHoldIndex=o),xt(this.headings,o))}ensureItemVisible(t){const i=this.list.scrollTop,o=i+this.list.clientHeight,n=t.offsetTop-this.list.offsetTop,r=n+t.offsetHeight;n<i?this.list.scrollTop=n-4:r>o&&(this.list.scrollTop=r-this.list.clientHeight+4)}pushEditor(t){const i=this.width,o=this.settings.position==="right",n=document.body.style,r=document.documentElement.style;t?(n.width=`calc(100vw - ${i}px)`,n.marginLeft=o?"":`${i}px`,n.marginRight="",r.setProperty("--markedit-content-inset",o?`0 ${i}px 0 0`:`0 0 0 ${i}px`),r.setProperty("--meo-width",`${i}px`),document.documentElement.classList.toggle("meo-push-left",!o)):(n.width="",n.marginLeft="",n.marginRight="",r.removeProperty("--markedit-content-inset"),document.documentElement.classList.remove("meo-push-left")),a.MarkEdit.editorView.requestMeasure()}readEditorColors(){const t=a.MarkEdit.editorView,i=getComputedStyle(t.dom),o=getComputedStyle(t.contentDOM??t.dom),n=V([i.backgroundColor,getComputedStyle(document.body).backgroundColor])??"#ffffff",r=V([o.color,i.color])??"#1a1a1a";return{bg:n,fg:r}}repollTheme(){const t=matchMedia("(prefers-color-scheme: dark)").matches,i=performance.now()+500,o=()=>{if(j(this.readEditorColors().bg)===t||performance.now()>=i){this.applyTheme();return}requestAnimationFrame(o)};requestAnimationFrame(o)}applyTheme(){if(!this.mounted)return;const{bg:t,fg:i}=this.readEditorColors(),o=j(t),n=o?k(t,8):"#fafafa",r=(s,l)=>this.root.style.setProperty(s,l);r("--meo-bg",n),r("--meo-fg",i),r("--meo-hover",o?k(t,22):"#f0f0f0"),r("--meo-active-bg",o?k(t,32):"#e8e8e8"),r("--meo-active-accent-mix",o?"30%":"18%"),r("--meo-accent","AccentColor"),document.documentElement.style.setProperty("--meo-flash",o?"rgba(255, 214, 92, 0.60)":"rgba(255, 209, 71, 0.60)")}}function Pt(e,t){const i=Array.from(t);let o=0,n=Math.max(0,i.length-1),r="…";for(;o<=n;){const s=Math.floor((o+n)/2),l=zt(i,s);e.textContent=l,e.scrollWidth<=e.clientWidth?(r=l,o=s+1):n=s-1}e.textContent=r}function zt(e,t){const i=Math.ceil(t/2),o=t-i;return`${e.slice(0,i).join("")}…${o>0?e.slice(-o).join(""):""}`}function Dt(){try{const e=localStorage.getItem(X);if(e!==null){const t=parseInt(e,10);if(Number.isFinite(t)&&t>0)return t}}catch{}}function Rt(){try{const e=localStorage.getItem(Y);if(e==="1")return!0;if(e==="0")return!1}catch{}}function _t(){return Array.from(document.querySelectorAll(".markdown-body")).find(Ft)}function Ft(e){const t=e.getBoundingClientRect();return t.width>0&&t.height>0&&getComputedStyle(e).display!=="none"}function $t(e){return["ArrowDown","ArrowLeft","ArrowRight","ArrowUp","End","Home","PageDown","PageUp"," "].includes(e.key)}function V(e){for(const t of e){const i=L(t);if(i!==void 0&&i.a>.05)return t}}function k(e,t){const i=L(e);if(i===void 0)return e;const o=n=>Math.max(0,Math.min(255,Math.round(n+t)));return`rgb(${o(i.r)}, ${o(i.g)}, ${o(i.b)})`}function j(e){const t=L(e);return t===void 0?matchMedia("(prefers-color-scheme: dark)").matches:(.299*t.r+.587*t.g+.114*t.b)/255<.5}function L(e){const t=/rgba?\(([^)]+)\)/.exec(e);if(t===null)return;const i=t[1].split(",").map(o=>parseFloat(o.trim()));if(!(i.length<3||i.some(o=>Number.isNaN(o))))return{r:i[0],g:i[1],b:i[2],a:i.length>=4?i[3]:1}}const u="editor.customToolbarItems",nt="Outline",rt="list.bullet.rectangle.portrait",I=a.MarkEdit,Vt=typeof I.addToolbarItem=="function";function jt(e){if(typeof I.addToolbarItem!="function")return;const t=a.MarkEdit.userSettings[u];Array.isArray(t)&&t.some(H)||I.addToolbarItem({id:"markedit-outline-sidebar.toggle",type:"button",title:nt,icon:rt,initialPlacement:"toolbar",action:e})}function st(){return{title:nt,icon:rt,actionName:C}}function H(e){return typeof e=="object"&&e!==null&&e.actionName===C}async function at(e){await a.MarkEdit.showAlert({title:"Couldn't update settings.json automatically",message:`Your settings.json couldn't be parsed as JSON, so it was left untouched.

Add this object to the "${u}" array yourself:

${JSON.stringify(e)}`,buttons:["OK"]})}async function Bt(){const e=st(),t=await y();if(t===void 0){await at(e);return}const i=Array.isArray(t[u])?t[u]:[];if(i.some(H)){await a.MarkEdit.showAlert({title:"Toolbar button already configured",message:`A toolbar toggle for the Outline Sidebar is already in your settings.json.

If you don’t see it, restart MarkEdit and add it via View → Customize Toolbar….`,buttons:["OK"]});return}t[u]=[...i,e];const o=await S(t);await a.MarkEdit.showAlert({title:o?"Toolbar button added":"Failed to write settings.json",message:o?"Restart MarkEdit, then drag the “Outline” item into the toolbar via View → Customize Toolbar…. Clicking it toggles the sidebar.":`Could not write settings.json. Check permissions in the MarkEdit Documents folder, or add this item to "${u}" manually:

${JSON.stringify(e)}`,buttons:["OK"]})}async function Wt(){const e=await y();if(e===void 0){await at(st());return}const t=Array.isArray(e[u])?e[u]:[],i=t.filter(n=>!H(n));if(i.length===t.length){await a.MarkEdit.showAlert({title:"Nothing to remove",message:"No Outline Sidebar toolbar item was found in settings.json.",buttons:["OK"]});return}i.length===0?delete e[u]:e[u]=i;const o=await S(e);await a.MarkEdit.showAlert({title:o?"Toolbar button removed":"Failed to write settings.json",message:o?"Restart MarkEdit to apply. You can also remove it from the toolbar via View → Customize Toolbar….":"Could not write settings.json.",buttons:["OK"]})}async function B(e,t,i){const o=t.position,n=await y();if(n===void 0){await a.MarkEdit.showAlert({title:"Couldn't update settings.json",message:`Your settings.json couldn't be parsed as JSON, so it was left untouched.

Set "position": "${e}" under "${d}" yourself.`,buttons:["OK"]});return}const r=typeof n[d]=="object"&&n[d]!==null?n[d]:{};if(n[d]={...r,position:e},!await S(n)){await a.MarkEdit.showAlert({title:"Failed to write settings.json",message:`Could not write settings.json. Check permissions in the MarkEdit Documents folder, or set "position": "${e}" under "${d}" manually.`,buttons:["OK"]});return}Q(t,n),i.applySettings(t,o)}async function W(e,t){t.setHighlightMode(e);const i=await y();if(i===void 0){await a.MarkEdit.showAlert({title:"Couldn't save the setting",message:`The change is active now, but your settings.json couldn't be parsed as JSON, so it wasn't saved and won't survive a relaunch.

Set "highlightMode": "${e}" under "${d}" yourself to keep it.`,buttons:["OK"]});return}const o=typeof i[d]=="object"&&i[d]!==null?i[d]:{};i[d]={...o,highlightMode:e},await S(i)||await a.MarkEdit.showAlert({title:"Failed to write settings.json",message:`The change is active now, but it couldn't be saved. Check permissions in the MarkEdit Documents folder, or set "highlightMode": "${e}" under "${d}" manually.`,buttons:["OK"]})}function qt(e,t){a.MarkEdit.addMainMenuItem({title:"Outline Sidebar",children:[{title:C,key:e.shortcut.key,modifiers:e.shortcut.modifiers,action:()=>t.toggle(),state:()=>({isSelected:t.isOpen()})},{separator:!0},{title:"Dock Left",action:()=>void B("left",e,t),state:()=>({isSelected:e.position==="left"})},{title:"Dock Right",action:()=>void B("right",e,t),state:()=>({isSelected:e.position==="right"})},{separator:!0},{title:"Highlight Follows Scroll",action:()=>void W("scroll",t),state:()=>({isSelected:e.highlightMode==="scroll"})},{title:"Highlight Follows Insertion Point",action:()=>void W("insertionPoint",t),state:()=>({isSelected:e.highlightMode==="insertionPoint"})},...Vt?[]:[{separator:!0},{title:"Add Toolbar Button to settings.json",action:()=>void Bt()},{title:"Remove Toolbar Button",action:()=>void Wt()}],{separator:!0},{title:"Visit GitHub Project",action:()=>q(J)},{title:"View Release Notes",action:()=>q(ft)}]})}function q(e){const t=document.createElement("a");t.href=e,t.target="_blank",t.rel="noopener noreferrer",document.body.appendChild(t),t.click(),t.remove()}const g=pt(),m=new Nt(g);qt(g,m);jt(()=>m.toggle());let G=0;async function lt(){const e=++G;let t;try{t=await y()}catch{return}if(t===void 0||e!==G)return;const{position:i,highlightMode:o}=g;Q(g,t),(g.position!==i||g.highlightMode!==o)&&m.applySettings(g,i)}window.addEventListener("focus",()=>void lt());const Gt=1e3,Kt=Promise.race([lt(),new Promise(e=>setTimeout(e,Gt))]);let p;a.MarkEdit.addExtension(M.EditorView.updateListener.of(e=>{e.docChanged?(p!==void 0&&clearTimeout(p),p=setTimeout(()=>{p=void 0,m.refresh()},250)):e.selectionSet&&m.onSelectionChange()}));let K=!1,U;function ct(e){if(U!==e){if(U=e,p!==void 0&&(clearTimeout(p),p=void 0),K){m.refresh();return}K=!0,Kt.then(()=>{m.mount(),m.shouldStartOpen()&&m.open()})}}a.MarkEdit.onEditorReady(e=>ct(e));try{a.MarkEdit.editorView!==void 0&&ct(a.MarkEdit.editorView)}catch{}
