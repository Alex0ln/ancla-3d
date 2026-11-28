/* ===== Ancla 3D v10: consejos la primera vez que usas cada parte + recorrido del editor de eventos ===== */
(()=>{
const $=id=>document.getElementById(id),D=document;
const KEY='ancla-tips';let st={seen:{},off:false};
try{st=Object.assign(st,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(_){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(_){}};
const S=(p,s=16)=>`<svg class="ic" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const BULB='<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"/>';

/* ---------- ilustraciones animadas ---------- */
const ILL={
 connect:`<svg viewBox="0 0 240 92" class="co-ill" aria-hidden="true"><rect x="8" y="22" width="78" height="48" rx="9" class="b"/><rect x="20" y="21" width="54" height="3" rx="1.5" class="h ev"/><rect x="18" y="44" width="58" height="8" rx="3" class="f"/><rect x="18" y="56" width="40" height="6" rx="3" class="f"/><rect x="154" y="22" width="78" height="48" rx="9" class="b"/><rect x="166" y="21" width="54" height="3" rx="1.5" class="h ac"/><rect x="164" y="44" width="58" height="8" rx="3" class="f"/><rect x="164" y="56" width="40" height="6" rx="3" class="f"/>
  <path class="w" d="M86 30C120 30 120 30 154 30"/><circle class="po" cx="86" cy="30" r="5"/><circle class="pi" cx="154" cy="30" r="5"/>
  <g class="cur"><path d="M0 0v13l3.5-3.2L6 15l2-1-2.4-5.1H10z"/></g></svg>`,
 gizmo:`<svg viewBox="0 0 240 92" class="co-ill" aria-hidden="true"><path class="gr" d="M20 78h200M40 70h160"/><g class="obj"><path d="M120 22 140 33v22l-20 11-20-11V33z" class="cube"/><path d="M100 33l20 11 20-11M120 44v22" class="cube-e"/></g>
  <path class="ay" d="M120 44V12"/><path class="ax" d="M120 44l34 19"/><path class="az" d="M120 44 86 63"/><path class="axh" d="M154 63l-9 .5 4.5-7.5z"/><g class="cur2"><path d="M0 0v13l3.5-3.2L6 15l2-1-2.4-5.1H10z"/></g></svg>`,
 key:`<svg viewBox="0 0 240 70" class="co-ill" aria-hidden="true"><path class="tl" d="M14 50h212"/><g class="kf"><path d="M40 44l6 6-6 6-6-6z"/><path d="M190 44l6 6-6 6-6-6z"/></g><path class="ph" d="M40 14v50"/><g class="mv"><rect x="30" y="16" width="20" height="20" rx="4"/></g></svg>`};

/* ---------- capa del consejo ---------- */
const box=D.createElement('div');box.id='coach';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-live','polite');
box.innerHTML='<i class="co-arrow"></i><div class="co-in"></div>';D.body.appendChild(box);
const hole=D.createElement('div');hole.id='coach-hole';hole.hidden=true;D.body.appendChild(hole);
let cur=null,anchorEl=null,ring=null;
const busy=()=>(($('tour')&&!$('tour').hidden))||!!$('tourask')||D.body.classList.contains('landing-on');

function place(){if(box.hidden||!anchorEl)return;const r=anchorEl.getBoundingClientRect();if(!r.width&&!r.height){hide();return}
 const s=cur.steps[cur.i],pref=s.place||'bottom',bw=box.offsetWidth,bh=box.offsetHeight,g=14,W=innerWidth,H=innerHeight;
 const fits={bottom:r.bottom+g+bh<H-8,top:r.top-g-bh>8,right:r.right+g+bw<W-8,left:r.left-g-bw>8};
 const order=[pref,{bottom:'top',top:'bottom',left:'right',right:'left'}[pref],'bottom','top','right','left'];const p=pref==='center'?'center':(order.find(o=>fits[o])||'center');
 let x,y;if(p==='bottom'||p==='top'){x=r.left+r.width/2-bw/2;y=p==='bottom'?r.bottom+g:r.top-g-bh}
 else if(p==='left'||p==='right'){y=r.top+r.height/2-bh/2;x=p==='right'?r.right+g:r.left-g-bw}else{x=r.left+r.width/2-bw/2;y=r.top+r.height/2-bh/2}
 const cx=Math.min(Math.max(8,x),W-bw-8),cy=Math.min(Math.max(8,y),H-bh-8);box.style.left=cx+'px';box.style.top=cy+'px';box.dataset.p=p;
 const ar=box.querySelector('.co-arrow');if(p==='bottom'||p==='top')ar.style.cssText=`left:${Math.min(bw-22,Math.max(14,r.left+r.width/2-cx-7))}px`;else ar.style.cssText=`top:${Math.min(bh-22,Math.max(14,r.top+r.height/2-cy-7))}px`;
 if(cur.spot){const pad=s.pad==null?6:s.pad;hole.hidden=false;Object.assign(hole.style,{left:r.left-pad+'px',top:r.top-pad+'px',width:r.width+pad*2+'px',height:r.height+pad*2+'px'})}
 else{hole.hidden=true;if(ring)ring.remove();ring=D.createElement('i');ring.className='co-ring';Object.assign(ring.style,{left:r.left-4+'px',top:r.top-4+'px',width:r.width+8+'px',height:r.height+8+'px'});D.body.appendChild(ring)}}
function render(){const s=cur.steps[cur.i],n=cur.steps.length;anchorEl=typeof s.el==='function'?s.el():D.querySelector(s.el);if(!anchorEl){if(cur.i<n-1){cur.i++;return render()}hide();return}
 box.querySelector('.co-in').innerHTML=`<div class="co-h"><span class="co-ic">${S(BULB,15)}</span><b>${s.t}</b>${n>1?`<span class="co-n">${cur.i+1} de ${n}</span>`:''}</div>${s.ill?ILL[s.ill]:''}<p>${s.b}</p>
 <div class="co-f"><button class="co-off" type="button">Omitir consejos</button><span>${cur.i>0?'<button class="co-b co-prev" type="button">Anterior</button>':''}<button class="co-b co-ok" type="button">${cur.i<n-1?'Siguiente':'Entendido'}</button></span></div>`;
 box.hidden=false;box.classList.remove('in');void box.offsetWidth;box.classList.add('in');requestAnimationFrame(place);setTimeout(place,60);
 box.querySelector('.co-ok').focus({preventScroll:true})}
function show(id,steps,opt={}){if(st.off||st.seen[id]||busy()||!box.hidden)return false;cur={id,steps:Array.isArray(steps)?steps:[steps],i:0,spot:!!opt.spot};
 st.seen[id]=1;save();D.body.classList.toggle('co-spot',cur.spot);render();return true}
function hide(){box.hidden=true;hole.hidden=true;if(ring){ring.remove();ring=null}D.body.classList.remove('co-spot');cur=null;anchorEl=null}
box.addEventListener('click',e=>{if(!cur)return;
 if(e.target.closest('.co-ok')){if(cur.i<cur.steps.length-1){cur.i++;render()}else hide()}
 else if(e.target.closest('.co-prev')){cur.i--;render()}
 else if(e.target.closest('.co-off')){st.off=true;save();hide();try{proToast('Consejos desactivados. Puedes reactivarlos desde Ctrl+K.','info')}catch(_){}}});
addEventListener('keydown',e=>{if(cur&&e.key==='Escape'){e.stopImmediatePropagation();e.preventDefault();hide()}},true);
addEventListener('resize',place);addEventListener('scroll',place,true);
window.resetTips=()=>{st={seen:{},off:false};save();try{proToast('Los consejos volverán a aparecer la primera vez que uses cada parte.')}catch(_){}};
window.showTip=show;

/* ---------- catálogo de consejos ---------- */
const later=(f,ms=280)=>setTimeout(f,ms);
const T={
 select:{el:'#vp .vtools.dock',place:'top',ill:'gizmo',t:'Mueve el objeto con las flechas',b:'Arrastra una flecha en el visor para moverlo sobre ese eje: <em class="cx">X rojo</em>, <em class="cy">Y verde</em> y <em class="cz">Z azul</em>. Desde esta barra cambias a <b>Rotar (E)</b> o <b>Escalar (R)</b>.'},
 rotate:{el:'[data-md=rotate]',place:'top',t:'Rotar',b:'Arrastra uno de los anillos para girar sobre ese eje. Mientras arrastras verás los grados en vivo encima de esta barra.'},
 scale:{el:'[data-md=scale]',place:'top',t:'Escalar',b:'Arrastra el cubito de un eje para estirar solo en esa dirección, o el del centro para cambiar el tamaño de todo el objeto.'},
 views:{el:'#vws',place:'bottom',t:'Mover la cámara',b:'Arrastra en el visor para girar la vista, usa la rueda para acercar y el clic derecho para desplazarte. Estas vistas fijas te ayudan a alinear con precisión.'},
 target:{el:'#L label.add',place:'right',t:'Elige bien la imagen objetivo',b:'Funcionan mejor las imágenes con mucho detalle y contraste, como carteles o portadas. Las imágenes lisas, oscuras o con patrones repetidos cuestan de reconocer con la cámara.'},
 prim:{el:'#L .mb.prim',place:'right',t:'Tu objeto está sobre la imagen',b:'Aparece en el centro de la imagen objetivo. Selecciónalo en la lista o en el visor para moverlo, y abre la pestaña <b>Animación</b> para darle vida.'},
 glb:{el:'#L .mb label, #L label[for=f2], #L .mb',place:'right',t:'Modelos .glb',b:'Acepta archivos <b>.glb</b> (glTF en un solo archivo). Para que la experiencia cargue rápido en el celular, procura que pesen poco: unos pocos MB es ideal.'},
 anim:{el:()=>D.querySelector('#R button[data-an]')?.parentElement,place:'left',t:'Animaciones rápidas',b:'Cada preset anima el objeto con un clic. Pasa el cursor por encima de cada botón para ver el movimiento antes de elegirlo.'},
 interact:{el:'#R',place:'left',pad:0,t:'Al tocar el objeto',b:'Aquí decides qué pasa cuando alguien toca este objeto en la experiencia AR. Para cadenas más largas (esperar, mostrar otro objeto, cambiar color…) usa el editor de <b>Eventos</b>.'},
 keyframe:{el:'#tk',place:'top',ill:'key',t:'Cómo funcionan los keyframes',b:'Un keyframe guarda la posición, el giro y la escala del objeto en un momento. Mueve el cabezal, cambia el objeto y pulsa <b>Keyframe</b> otra vez: la app anima el paso de uno a otro.'},
 lock:{el:'#L .node.sel, #L .node',place:'right',t:'Bloquear y ocultar',b:'El candado evita mover el objeto por accidente. El ojo lo oculta en el editor y también lo deja fuera de la experiencia exportada.'},
 cmdk:{el:'.ck',place:'bottom',t:'Todo a mano',b:'Escribe lo que quieres hacer (por ejemplo “duplicar” o el nombre de un objeto) y pulsa Enter. Con <b>?</b> ves todos los atajos.'}};
const tip=(id,ms)=>later(()=>show(id,T[id]),ms);

/* ---------- disparadores: primera vez que se usa cada cosa ---------- */
D.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
 if(t.closest('[data-md=rotate]'))tip('rotate');
 else if(t.closest('[data-md=scale]'))tip('scale');
 else if(t.closest('#vws [data-vw]'))tip('views');
 else if(t.closest('#L label.add'))tip('target',600);
 else if(t.closest('#L .mb.prim button'))tip('prim',500);
 else if(t.closest('#L [data-lock],#L [data-eye]'))tip('lock');
 else if(t.closest('#tk'))tip('keyframe',350);
 else if(t.closest('#R .tabs button')){const x=t.closest('button').textContent.trim();if(/Animaci/.test(x))tip('anim',300);else if(/Interacci/.test(x))tip('interact',300)}},true);
/* teclas de herramienta */
addEventListener('keydown',e=>{const a=D.activeElement;if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)||e.ctrlKey||e.metaKey)return;const k=e.key.toLowerCase();if(k==='e')tip('rotate');if(k==='r')tip('scale')});
/* primera selección de un modelo */
if(typeof renderR==='function'){const oR=renderR;renderR=function(){oR.apply(this,arguments);try{if(curM())tip('select',450)}catch(_){}}}
/* buscador */
const ck=$('cmdk');if(ck)new MutationObserver(()=>{if(!ck.hidden)later(()=>show('cmdk',T.cmdk),500)}).observe(ck,{attributes:true,attributeFilter:['hidden']});

/* ---------- recorrido del editor de eventos (primera vez que se abre) ---------- */
const ev=$('ev2');
if(ev)new MutationObserver(()=>{if(ev.hidden){if(cur&&cur.id==='events')hide();return}
 later(()=>show('events',[
  {el:'.ev-pal',place:'right',pad:0,t:'Bloques para armar la interacción',b:'<b>Cuando…</b> son los eventos: lo que hace la persona o la cámara. <b>Entonces…</b> son las acciones: lo que hace la escena. Haz clic en un bloque para añadirlo o arrástralo al lienzo.'},
  {el:()=>D.querySelector('.ev-ec .ev-tp')||D.querySelector('.ev-nd .ev-nh')||D.querySelector('.ev-c'),place:'bottom',t:'Empieza con una combinación',b:'Las combinaciones listas crean dos bloques ya conectados. Cada bloque se mueve arrastrando su título y se elige con un clic.'},
  {el:'.ev-c',place:'center',pad:-8,ill:'connect',t:'Conecta los bloques',b:'Arrastra desde el punto de la derecha de un bloque hasta el punto de la izquierda de otro. La línea va del evento a la acción: primero pasa uno y luego el otro. En el celular también puedes tocar un punto y luego el otro. Para quitar una conexión, haz clic sobre la línea.'},
  {el:'.ev-f',place:'top',pad:0,t:'Revisa antes de exportar',b:'Aquí ves si a algún bloque le falta algo, por ejemplo elegir el objeto. Haz clic en un aviso para ir directo a ese bloque.'},
  {el:'#ev-ord',place:'bottom',t:'Ordenar y centrar',b:'<b>Ordenar</b> acomoda los bloques en columnas según el orden en que ocurren. <b>Centrar</b> te lleva a donde están. <kbd>Supr</kbd> borra el bloque elegido.'}
 ],{spot:true}),450)}).observe(ev,{attributes:true,attributeFilter:['hidden']});

})();
