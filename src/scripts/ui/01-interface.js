/* ===== Ancla Pro: mejoras de interfaz (no modifica la lógica existente; sólo observa y decora) ===== */
(()=>{
const $=id=>document.getElementById(id);
const L={ /* iconos Lucide (ISC) */
image:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
box:'<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
cone:'<path d="M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>',
sphere:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
knot:'<path d="M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8"/>',
glb:'<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"/><path d="m7.5 4.27 9 5.15"/>',
text:'<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" x2="15" y1="20" y2="20"/><line x1="12" x2="12" y1="4" y2="20"/>',
plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',
check:'<path d="M20 6 9 17l-5-5"/>',
info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
warn:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'};
const svg=(n,s=16,c='ic')=>`<svg class="${c}" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${L[n]||L.box}</svg>`;

/* ---- marca junto al logotipo ---- */
const logo=document.querySelector('.tb .logo');
if(logo&&!document.querySelector('.brand')){
 logo.insertAdjacentHTML('afterend','<span class="brand"><b>Ancla 3D</b><small>Editor AR</small></span><i class="tb-sep"></i>');
}

/* ---- tooltips propios: sustituyen al title nativo ---- */
const NOTIP={};const TIPS=[['#zi','Acercar vista'],['#zo','Alejar vista'],['#sa','Guardar (Ctrl+S)'],['#bd','Duplicar (Ctrl+D)'],['#bx','Eliminar (Supr)'],['#fm','Proyectos, descargar y abrir'],['#fab','Añadir a la escena'],['#th','Cambiar entre tema claro y oscuro'],['#hp','Ayuda y tutorial'],['#un','Deshacer (Ctrl+Z)'],['#re','Rehacer (Ctrl+Y)'],['#ts','Detener y volver al inicio'],['#tx','Quitar el keyframe seleccionado'],['#vh','Historial de versiones'],['#ws','Espacio de trabajo']];
const tip=document.createElement('div');tip.id='tip';tip.setAttribute('role','tooltip');document.body.appendChild(tip);
const KEY=/^(?:(?:Ctrl|Alt|Shift|Cmd)\+)*(?:[A-Z0-9\[\]]|Supr|Del|Esc|Enter|Espacio|Space)$/i;
let tmr=0,cur=null;
const label=el=>el.dataset.tip||'';
function prep(el){
 if(!el||!el.getAttribute)return;
 if(el.hasAttribute('title')){const t=el.getAttribute('title');
  if(t){el.dataset.tip=t;if(!el.getAttribute('aria-label')&&!el.textContent.trim())el.setAttribute('aria-label',t.replace(/\s*\(.*\)\s*$/,''))}
  el.removeAttribute('title')}
}
function paint(el){
 const raw=label(el).trim();if(!raw)return false;
 let text=raw,k='';const m=raw.match(/^(.*?)\s*\(\s*([^)]*?)\s*\)\s*$/);
 if(m&&KEY.test(m[2])){text=m[1];k=m[2]}
 tip.textContent='';const sp=document.createElement('span');sp.textContent=text;tip.appendChild(sp);
 if(k){const b=document.createElement('kbd');b.textContent=k;tip.appendChild(b)}
 return true}
function place(el){
 const r=el.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight;
 let x=r.left+r.width/2-w/2,y=r.bottom+8;
 if(y+h>innerHeight-6)y=r.top-h-8;
 x=Math.max(6,Math.min(x,innerWidth-w-6));tip.style.left=x+'px';tip.style.top=Math.max(6,y)+'px'}
function show(el){if(!paint(el))return;cur=el;tip.classList.remove('on');place(el);requestAnimationFrame(()=>{if(cur===el)tip.classList.add('on')})}
function hide(){clearTimeout(tmr);cur=null;tip.classList.remove('on')}
function find(t){return t&&t.closest?t.closest('[title],[data-tip]'):null}
document.addEventListener('mouseover',e=>{const el=find(e.target);if(!el||el===cur||el.closest('#tip'))return;prep(el);if(!label(el))return;clearTimeout(tmr);tmr=setTimeout(()=>show(el),cur?60:420)},true);
document.addEventListener('mouseout',e=>{const el=find(e.target);if(el&&!el.contains(e.relatedTarget))hide()},true);
document.addEventListener('focusin',e=>{const el=find(e.target);if(!el)return;prep(el);if(e.target.matches&&e.target.matches(':focus-visible')&&label(el)){clearTimeout(tmr);show(el)}},true);
document.addEventListener('focusout',hide,true);
document.addEventListener('pointerdown',hide,true);document.addEventListener('keydown',hide,true);addEventListener('scroll',hide,true);addEventListener('resize',hide);
TIPS.forEach(([s,t])=>{const e=document.querySelector(s);if(e&&!e.hasAttribute('title')&&!e.dataset.tip)e.dataset.tip=t});
document.querySelectorAll('.tb [title]').forEach(prep);

/* ---- avisos (reflejan los mensajes de estado de la app) ---- */
const host=document.createElement('div');host.id='toasts';host.setAttribute('role','status');host.setAttribute('aria-live','polite');document.body.appendChild(host);
const kindOf=s=>/no se pudo|no es un|no compatible|pesa m[aá]s|error|bloquead|primero|a[ñn]ade al menos|cancelad/i.test(s)?'warn':/exportad|abierto|descargad|guardad|a[ñn]adido|vaciada|ready|listo/i.test(s)?'ok':'info';
let lastMsg='',lastAt=0;
function toast(msg,kind){
 const k=kind||kindOf(msg),ic=k==='ok'?'check':k==='warn'?'warn':'info';
 const t=document.createElement('div');t.className='toast '+(k==='ok'?'':k);
 t.innerHTML=svg(ic,16);const sp=document.createElement('span');sp.textContent=msg;t.appendChild(sp);
 host.appendChild(t);while(host.children.length>3)host.firstChild.remove();
 const done=()=>{t.classList.add('out');setTimeout(()=>t.remove(),230)};
 const ms=Math.min(7000,2600+msg.length*38);let h=setTimeout(done,ms);
 t.onmouseenter=()=>clearTimeout(h);t.onmouseleave=()=>{h=setTimeout(done,1500)};
 t.onclick=done}
window.proToast=toast;
const st=$('st');
if(st){new MutationObserver(()=>{const s=st.textContent.trim();if(!s)return;const n=Date.now();if(s===lastMsg&&n-lastAt<900)return;lastMsg=s;lastAt=n;busy(false);toast(s)}).observe(st,{childList:true,characterData:true,subtree:true})}

/* ---- indicadores de carga al importar recursos ---- */
const bar=document.createElement('div');bar.id='busy';document.body.appendChild(bar);
const vp=$('vp'),chip=document.createElement('div');chip.id='chipbusy';chip.innerHTML='<i class="spin"></i><span></span>';
if(vp)vp.appendChild(chip);
let bt=0;
function busy(on,msg){
 clearTimeout(bt);
 if(!on){bar.classList.remove('on');chip.classList.remove('on');return}
 chip.lastChild.textContent=msg||'Importando…';bar.classList.add('on');chip.classList.add('on');
 bt=setTimeout(()=>busy(false),9000)}
const nameOf=fs=>fs.length>1?`Importando ${fs.length} archivos…`:`Importando ${String(fs[0].name||'archivo').slice(0,34)}…`;
document.addEventListener('change',e=>{const i=e.target;if(i&&i.type==='file'&&i.files&&i.files.length&&i.id!=='fp')busy(true,nameOf(i.files))},true);
if(vp){vp.addEventListener('drop',e=>{const f=e.dataTransfer&&e.dataTransfer.files;if(f&&f.length)busy(true,nameOf(f))},true)}

/* ---- iconos Lucide en lugar de glifos de texto ---- */
const GL={'▣':'image','✺':'knot','■':'box','▲':'cone','●':'sphere','◈':'glb'};
function icons(){
 document.querySelectorAll('#L .node .ic:not(svg)').forEach(sp=>{
  const g=sp.textContent.trim();let n=GL[g]||'box';
  if(!GL[g]){const nt=sp.parentElement.querySelector('.nt');if(nt&&/texto/i.test(nt.textContent))n='text'}
  sp.outerHTML=svg(n,15,'ic nic')});
 document.querySelectorAll('button.mini,label.mini,#dn,.go').forEach(b=>{
  if(b.querySelector('.ic'))return;
  const w=document.createTreeWalker(b,NodeFilter.SHOW_TEXT);let n;
  while(n=w.nextNode()){const m=n.nodeValue.match(/^(\s*)[＋+]\s+/);
   if(m){const frag=document.createRange().createContextualFragment(svg('plus',14));n.nodeValue=n.nodeValue.slice(m[0].length);n.parentNode.insertBefore(frag,n);break}
   if(n.nodeValue.trim())break}})}
/* ---- destacar lo recién añadido a la jerarquía ---- */
let seen=null;
function fresh(){
 const L_=$('L');if(!L_)return;
 const ns=[...L_.querySelectorAll('.node')],keys=new Set(ns.map(n=>n.dataset.t+':'+(n.dataset.mi==null?'t':n.dataset.mi)));
 if(seen){let added=false;ns.forEach(n=>{const k=n.dataset.t+':'+(n.dataset.mi==null?'t':n.dataset.mi);if(!seen.has(k)){n.classList.add('fresh');added=true}});
  if(added&&bar.classList.contains('on'))setTimeout(()=>busy(false),200)}
 seen=keys}

let raf=0;
const skip='#trk,#stats,#axg,a-scene,#tip,#toasts,#tt,#busy,#chipbusy,.tlh';
const mo=new MutationObserver(ms=>{
 if(ms.every(m=>{const t=m.target.nodeType===1?m.target:m.target.parentElement;return t&&t.closest&&t.closest(skip)}))return;
 cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{icons();fresh()})});
mo.observe(document.body,{childList:true,subtree:true,characterData:true});
icons();fresh();
})();
