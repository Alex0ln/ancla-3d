/* ===== Ancla 3D v9: editor de eventos rehecho (mismo formato de datos P.gr = {n,l,u}) ===== */
(()=>{
const $=id=>document.getElementById(id),evb=$('evb');if(!evb||typeof P==='undefined')return;
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const S=(p,s=16)=>`<svg class="ic" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC={start:'<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5 3.5-5 3.5z" fill="currentColor"/>',
 found:'<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
 lost:'<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="m9.5 9.5 5 5M14.5 9.5l-5 5"/>',
 tap:'<path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10"/><path d="M12 10V9a1.5 1.5 0 0 1 3 0v2"/><path d="M15 11a1.5 1.5 0 0 1 3 0v3a6 6 0 0 1-6 6h-.5a6 6 0 0 1-4.6-2.2L4.8 15a1.6 1.6 0 0 1 2.4-2.1L9 14.5"/>',
 show:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 hide:'<path d="M9.9 4.2A9.6 9.6 0 0 1 12 4c6.5 0 10 7 10 7a17 17 0 0 1-2.2 3.2M6.6 6.6C3.7 8.4 2 12 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="m3 3 18 18"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
 anim:'<path d="M12 3a9 9 0 1 0 9 9"/><path d="M21 3v6h-6"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>',
 color:'<path d="M12 3s6 6.4 6 10.5A6 6 0 0 1 6 13.5C6 9.4 12 3 12 3z"/>',
 text:'<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 8h8M8 12h5"/>',
 wait:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>'};
/* [nombre, categoría, tiene entrada, tiene salida, campos, descripción] — idéntico al motor exportado */
const NS={start:['Al iniciar','ev',0,1,'','Cuando se abre la experiencia'],found:['Al detectar imagen','ev',0,1,'T','Cuando la cámara reconoce la imagen'],
 lost:['Al perder imagen','ev',0,1,'T','Cuando la imagen sale de cámara'],tap:['Al tocar objeto','ev',0,1,'K','Cuando alguien toca un objeto'],
 show:['Mostrar objeto','ac',1,1,'M','Hace visible un objeto'],hide:['Ocultar objeto','ac',1,1,'M','Oculta un objeto'],anim:['Reproducir animación','ac',1,1,'M','Lanza la animación del objeto'],
 color:['Cambiar color','ac',1,1,'MC','Tiñe un objeto'],text:['Mostrar texto','ac',1,1,'SD','Muestra un mensaje en pantalla'],wait:['Esperar','lg',1,1,'D','Pausa antes de seguir']};
const CAT={ev:'Cuando…',ac:'Entonces…',lg:'Control'};
const W=240,PY=21;
const G=()=>P.gr||(P.gr={n:[],l:[],u:1});
const fixU=()=>{const g=G();g.u=Math.max(g.u||1,...g.n.map(n=>n.id+1),1)};
const tg=()=>P.targets.map(t=>({id:t.id,n:t.name}));
const md=()=>P.targets.flatMap(t=>t.models.map(m=>({id:m.id,n:(P.targets.length>1?t.name+' › ':'')+m.name})));
const has=(l,v)=>v!=null&&l.some(o=>String(o.id)===String(v));
const idOf=(l,v)=>{const o=l.find(o=>String(o.id)===String(v));return o?o.id:null};

/* ---------- estructura ---------- */
const M=document.createElement('div');M.id='ev2';M.hidden=true;M.setAttribute('role','dialog');M.setAttribute('aria-modal','true');M.setAttribute('aria-labelledby','ev2t');
const pal=Object.keys(CAT).map(c=>`<section><h3>${CAT[c]}</h3>${Object.keys(NS).filter(k=>NS[k][1]===c).map(k=>`<button class="ev-pi-it" data-add="${k}" data-c="${c}" draggable="true" title="Clic para añadir o arrástralo al lienzo"><span class="ev-ico">${S(IC[k],16)}</span><span><b>${NS[k][0]}</b><small>${NS[k][5]}</small></span></button>`).join('')}</section>`).join('');
M.innerHTML=`<div class="ev-w">
<header class="ev-h"><div><h2 id="ev2t">Eventos</h2><p>Conecta lo que pasa en la experiencia con lo que hacen tus objetos.</p></div>
<div class="ev-ha"><button class="ev-b" id="ev-ord">${S('<rect x="3" y="4" width="6" height="5" rx="1"/><rect x="15" y="4" width="6" height="5" rx="1"/><rect x="15" y="15" width="6" height="5" rx="1"/><path d="M9 6.5h6M18 9v6"/>')}<span>Ordenar</span></button><button class="ev-b" id="ev-fit">${S('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>')}<span>Centrar</span></button><i class="ev-hs"></i><button class="ev-b ev-x" id="ev-x" aria-label="Cerrar">${S('<path d="M18 6 6 18M6 6l12 12"/>',18)}</button></div></header>
<aside class="ev-pal" aria-label="Bloques disponibles">${pal}</aside>
<div class="ev-c" id="ev-c" tabindex="-1"><div class="ev-i" id="ev-i"><svg class="ev-l" id="ev-l"></svg><div id="ev-n"></div></div><div class="ev-empty" id="ev-e"></div></div>
<footer class="ev-f"><div id="ev-st" role="status"></div><div class="ev-hint"><span><i class="ev-dot"></i> Arrastra desde el punto de salida hasta otro bloque</span><span><kbd>Supr</kbd> borra el bloque elegido</span></div></footer>
</div>`;
document.body.appendChild(M);
const C=$('ev-c'),I=$('ev-i'),NL=$('ev-n'),SL=$('ev-l'),ST=$('ev-st'),EM=$('ev-e');
let selId=null,lastFocus=null;

/* ---------- validación (los eventos sin imagen/objeto valen para cualquiera, igual que el motor) ---------- */
function issues(){const g=G(),t=tg(),m=md(),out={};
 g.n.forEach(n=>{const d=NS[n.t];if(!d)return;const o=g.l.some(l=>l[0]===n.id),i=g.l.some(l=>l[1]===n.id);let w='';
  if(d[4].includes('M')&&!has(m,n.m))w='Elige el objeto';
  else if(d[4].includes('T')&&n.k!=null&&!has(t,n.k))w='La imagen elegida ya no existe';
  else if(d[4].includes('K')&&n.k!=null&&!has(m,n.k))w='El objeto elegido ya no existe';
  else if(d[4].includes('S')&&!String(n.s||'').trim())w='Escribe el texto';
  else if(d[1]==='ev'&&!o)w='Conéctalo a una acción';
  else if(d[1]!=='ev'&&!i)w='Nada lo activa: conecta un evento';
  if(w)out[n.id]=w});return out}

/* ---------- campos ---------- */
const opt=(l,v,any)=>`${any?`<option value="">${any}</option>`:'<option value="" disabled '+(v==null?'selected':'')+'>Elegir…</option>'}${l.map(o=>`<option value="${E(o.id)}" ${String(o.id)===String(v)?'selected':''}>${E(o.n)}</option>`).join('')}`;
function fields(n){const d=NS[n.t][4];return [...d].map(c=>{
 if(c==='T')return `<label class="ev-fl"><span>Imagen</span><select data-f="k" data-l="t">${opt(tg(),n.k,'Cualquier imagen')}</select></label>`;
 if(c==='K')return `<label class="ev-fl"><span>Objeto</span><select data-f="k" data-l="m">${opt(md(),n.k,'Cualquier objeto')}</select></label>`;
 if(c==='M')return `<label class="ev-fl"><span>Objeto</span><select data-f="m" data-l="m">${opt(md(),n.m)}</select></label>`;
 if(c==='C')return `<label class="ev-fl ev-row"><span>Color</span><span class="ev-col"><input type="color" data-f="c" value="${E(n.c||'#ff3b3b')}"><code>${E((n.c||'#ff3b3b').toUpperCase())}</code></span></label>`;
 if(c==='S')return `<label class="ev-fl"><span>Texto</span><textarea data-f="s" rows="2" placeholder="Ej.: ¡Toca el modelo para girarlo!">${E(n.s||'')}</textarea></label>`;
 const v=n.d==null?(n.t==='wait'?1:3):n.d;return `<label class="ev-fl ev-row"><span>${n.t==='wait'?'Esperar':'Durante'}</span><span class="ev-num"><input type="number" data-f="d" min="0" max="600" step="0.5" value="${v}"><em>s</em></span></label>`}).join('')}

/* ---------- dibujo ---------- */
function size(){const g=G(),r=C.getBoundingClientRect();let w=0,h=0;g.n.forEach(n=>{w=Math.max(w,n.x+W+320);h=Math.max(h,n.y+360)});I.style.width=Math.max(w,r.width)+'px';I.style.height=Math.max(h,r.height)+'px'}
function render(){const g=G(),b=issues();fixU();
 NL.innerHTML=g.n.map(n=>{const d=NS[n.t];if(!d)return'';const ins=g.l.some(l=>l[1]===n.id),outs=g.l.some(l=>l[0]===n.id);
  return `<div class="ev-nd c-${d[1]}${b[n.id]?' warn':''}${selId===n.id?' sel':''}" data-id="${n.id}" style="left:${n.x}px;top:${n.y}px" tabindex="0" aria-label="${E(d[0])}">
  <div class="ev-nh"><span class="ev-ico">${S(IC[n.t],15)}</span><b>${d[0]}</b><button class="ev-del" data-del="${n.id}" aria-label="Quitar bloque">${S('<path d="M18 6 6 18M6 6l12 12"/>',14)}</button></div>
  ${d[4]?`<div class="ev-nb">${fields(n)}</div>`:`<div class="ev-nb ev-note">${d[5]}</div>`}
  <div class="ev-w8" ${b[n.id]?'':'hidden'}>${S('<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',13)}<span>${E(b[n.id]||'')}</span></div>
  ${d[2]?`<i class="ev-p ev-pin${ins?' on':''}" data-in="${n.id}" title="Entrada"></i>`:''}${d[3]?`<i class="ev-p ev-pout${outs?' on':''}" data-out="${n.id}" title="Arrastra para conectar"></i>`:''}</div>`}).join('');
 size();links();status(b);EM.hidden=g.n.length>0}
const curve=(x1,y1,x2,y2)=>{const dx=Math.max(48,Math.abs(x2-x1)*.5);return `M${x1} ${y1}C${x1+dx} ${y1} ${x2-dx} ${y2} ${x2} ${y2}`};
function links(tmp){const g=G();SL.innerHTML=g.l.map((l,i)=>{const a=g.n.find(n=>n.id===l[0]),c=g.n.find(n=>n.id===l[1]);if(!a||!c)return'';const d=curve(a.x+W,a.y+PY,c.x,c.y+PY),k=NS[a.t]?NS[a.t][1]:'ac';
 return `<g class="ev-lk c-${k}"><path class="ev-ln" d="${d}"/><path class="ev-hit" data-lk="${i}" d="${d}"><title>Clic para quitar la conexión</title></path></g>`}).join('')+(tmp?`<path class="ev-tmp" d="${tmp}"/>`:'')}
function status(b){const g=G(),k=Object.keys(b);
 if(!g.n.length){ST.innerHTML='<span class="ev-s0">Sin bloques todavía.</span>';return}
 if(!k.length){ST.innerHTML=`<span class="ev-ok">${S('<path d="M20 6 9 17l-5-5"/>',14)} Todo conectado · ${g.l.length} conexi${g.l.length===1?'ón lista':'ones listas'} para la experiencia exportada</span>`;return}
 ST.innerHTML=`<span class="ev-bad">${k.length} bloque${k.length>1?'s':''} por revisar:</span>`+k.slice(0,4).map(id=>{const n=g.n.find(n=>n.id===+id);return `<button class="ev-chip" data-go="${id}">${E(NS[n.t][0])} · ${E(b[id])}</button>`}).join('')+(k.length>4?`<span class="ev-s0">+${k.length-4}</span>`:'')}
function patchWarn(){const b=issues();NL.querySelectorAll('.ev-nd').forEach(el=>{const id=+el.dataset.id,w=b[id],box=el.querySelector('.ev-w8');el.classList.toggle('warn',!!w);box.hidden=!w;box.querySelector('span').textContent=w||''});status(b)}

/* ---------- empty state con plantillas ---------- */
EM.innerHTML=`<div class="ev-ec"><div class="ev-ei">${S(IC.tap,22)}</div><h3>Empieza con un evento</h3><p>Elige un bloque de la izquierda o parte de una de estas combinaciones:</p>
<div class="ev-tp"><button data-tpl="found-show">${S(IC.found,15)} Al detectar imagen <i>→</i> Mostrar objeto</button><button data-tpl="tap-anim">${S(IC.tap,15)} Al tocar objeto <i>→</i> Reproducir animación</button><button data-tpl="tap-text">${S(IC.tap,15)} Al tocar objeto <i>→</i> Mostrar texto</button></div></div>`;

/* ---------- operaciones ---------- */
const firstM=()=>{try{const m=curM();if(m)return m.id}catch(_){}const l=md();return l.length?l[0].id:null};
function add(t,x,y){const g=G();fixU();const n={id:g.u++,t,x:Math.max(0,Math.round(x/10)*10),y:Math.max(0,Math.round(y/10)*10)};const f=NS[t][4];
 if(f.includes('M'))n.m=firstM();if(t==='wait')n.d=1;if(t==='text')n.d=3;if(f.includes('C'))n.c='#ff3b3b';g.n.push(n);return n}
function freeSpot(){const g=G(),r=C.getBoundingClientRect();let x=C.scrollLeft+40,y=C.scrollTop+40;
 for(let k=0;k<60&&g.n.some(n=>Math.abs(n.x-x)<W+50&&Math.abs(n.y-y)<170);k++){x+=W+70;if(x+W>C.scrollLeft+r.width-20){x=C.scrollLeft+40;y+=150}}return[x,y]}
function link(a,b){const g=G();if(a===b)return false;const t=g.n.find(n=>n.id===b);if(!t||!NS[t.t][2])return false;if(g.l.some(l=>l[0]===a&&l[1]===b))return false;g.l.push([a,b]);return true}
function select(id){selId=id;NL.querySelectorAll('.ev-nd').forEach(el=>el.classList.toggle('sel',+el.dataset.id===id))}
function del(id){const g=G();g.n=g.n.filter(n=>n.id!==id);g.l=g.l.filter(l=>l[0]!==id&&l[1]!==id);if(selId===id)selId=null;render()}
function arrange(){const g=G(),dep={};g.n.forEach(n=>dep[n.id]=NS[n.t][1]==='ev'?0:null);
 for(let k=0;k<g.n.length;k++)g.l.forEach(([a,b])=>{if(dep[a]!=null&&(dep[b]==null||dep[b]<dep[a]+1)&&dep[a]+1<20)dep[b]=dep[a]+1});
 const col={};g.n.forEach(n=>{const d=dep[n.id]==null?1:dep[n.id];(col[d]=col[d]||[]).push(n)});
 Object.keys(col).forEach(d=>{let y=40;col[d].forEach(n=>{n.x=40+d*(W+80);n.y=y;const el=NL.querySelector(`[data-id="${n.id}"]`);y+=(el?el.offsetHeight:140)+36})});render();fit()}
function fit(){const g=G();if(!g.n.length)return;const x0=Math.min(...g.n.map(n=>n.x)),y0=Math.min(...g.n.map(n=>n.y));C.scrollTo({left:Math.max(0,x0-40),top:Math.max(0,y0-40),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
function flash(id){const el=NL.querySelector(`[data-id="${id}"]`);if(!el)return;el.scrollIntoView({block:'center',inline:'center',behavior:'smooth'});select(id);el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')}
const TPL={'found-show':['found','show'],'tap-anim':['tap','anim'],'tap-text':['tap','text']};
function tpl(k){const [a,b]=TPL[k],x=C.scrollLeft+60,y=C.scrollTop+60,na=add(a,x,y),nb=add(b,x+W+90,y);if(a==='tap')na.k=firstM();if(a==='found'){const t=tg();na.k=t.length===1?t[0].id:null}link(na.id,nb.id);render();select(nb.id)}

/* ---------- abrir / cerrar ---------- */
function open(){lastFocus=document.activeElement;selId=null;M.hidden=false;render();requestAnimationFrame(()=>{size();links();fit();$('ev-x').focus()})}
function close(){if(M.hidden)return;M.hidden=true;try{renderR()}catch(_){}lastFocus&&lastFocus.focus&&lastFocus.focus()}
evb.onclick=e=>{e.preventDefault();open()};
window.openEvents=open;
$('ev-x').onclick=close;$('ev-ord').onclick=arrange;$('ev-fit').onclick=fit;
M.addEventListener('pointerdown',e=>{if(e.target===M)M.dataset.bd=1});M.addEventListener('click',e=>{if(e.target===M&&M.dataset.bd)close();delete M.dataset.bd});

/* paleta: clic añade, arrastrar suelta donde quieras */
M.querySelector('.ev-pal').addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;const [x,y]=freeSpot(),n=add(b.dataset.add,x,y);render();flash(n.id)});
M.querySelector('.ev-pal').addEventListener('dragstart',e=>{const b=e.target.closest('[data-add]');if(!b)return;e.dataTransfer.setData('text/ancla-node',b.dataset.add);e.dataTransfer.effectAllowed='copy'});
C.addEventListener('dragover',e=>{if([...e.dataTransfer.types].includes('text/ancla-node')){e.preventDefault();C.classList.add('drop')}});
C.addEventListener('dragleave',e=>{if(e.target===C)C.classList.remove('drop')});
C.addEventListener('drop',e=>{const t=e.dataTransfer.getData('text/ancla-node');C.classList.remove('drop');if(!t||!NS[t])return;e.preventDefault();const r=I.getBoundingClientRect(),n=add(t,e.clientX-r.left-W/2,e.clientY-r.top-PY);render();select(n.id)});
EM.addEventListener('click',e=>{const b=e.target.closest('[data-tpl]');if(b)tpl(b.dataset.tpl)});
ST.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)flash(+b.dataset.go)});

/* campos: actualizan datos sin redibujar (no se pierde el foco) */
const setF=e=>{const el=e.target,f=el.dataset.f,nd=el.closest('.ev-nd');if(!f||!nd)return;const n=G().n.find(n=>n.id===+nd.dataset.id);if(!n)return;
 if(f==='k'||f==='m'){const l=el.dataset.l==='t'?tg():md();n[f]=el.value===''?null:idOf(l,el.value)}else if(f==='d'){n.d=Math.max(0,+el.value||0)}else n[f]=el.value;
 if(f==='c'){const c=el.parentNode.querySelector('code');if(c)c.textContent=el.value.toUpperCase()}patchWarn()};
NL.addEventListener('input',setF);NL.addEventListener('change',setF);

/* lienzo: mover bloques, conectar, borrar conexiones */
let drag=null,wire=null,pend=null;
const pt=e=>{const r=I.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
I.addEventListener('pointerdown',e=>{if(e.button!==0)return;
 const po=e.target.closest('[data-out]');if(po){e.preventDefault();const id=+po.dataset.out;wire={id,x0:e.clientX,y0:e.clientY,moved:false};I.setPointerCapture(e.pointerId);M.classList.add('linking');return}
 const pi=e.target.closest('[data-in]');if(pi&&pend!=null){e.preventDefault();if(link(pend,+pi.dataset.in))render();pend=null;M.classList.remove('linking');return}
 const del0=e.target.closest('[data-del]');if(del0)return;
 const nd=e.target.closest('.ev-nd');if(nd){select(+nd.dataset.id);
  if(e.target.closest('.ev-nh')){const n=G().n.find(n=>n.id===+nd.dataset.id),[x,y]=pt(e);drag={n,el:nd,ox:x-n.x,oy:y-n.y};nd.classList.add('drag');I.setPointerCapture(e.pointerId)}return}
 if(pend!=null){pend=null;M.classList.remove('linking');render()}select(null)});
I.addEventListener('pointermove',e=>{
 if(drag){const [x,y]=pt(e);drag.n.x=Math.max(0,Math.round((x-drag.ox)/10)*10);drag.n.y=Math.max(0,Math.round((y-drag.oy)/10)*10);drag.el.style.left=drag.n.x+'px';drag.el.style.top=drag.n.y+'px';links();return}
 if(wire){if(Math.hypot(e.clientX-wire.x0,e.clientY-wire.y0)>4)wire.moved=true;const a=G().n.find(n=>n.id===wire.id),[x,y]=pt(e);links(curve(a.x+W,a.y+PY,x,y));
  const over=document.elementFromPoint(e.clientX,e.clientY),pi=over&&over.closest('[data-in]');NL.querySelectorAll('.ev-pin.hot').forEach(p=>p!==pi&&p.classList.remove('hot'));if(pi&&+pi.dataset.in!==wire.id)pi.classList.add('hot')}});
I.addEventListener('pointerup',e=>{
 if(drag){drag.el.classList.remove('drag');drag=null;size();return}
 if(wire){const w=wire;wire=null;const over=document.elementFromPoint(e.clientX,e.clientY),pi=over&&over.closest('[data-in]');
  if(!w.moved){pend=w.id;links();NL.querySelectorAll('.ev-pout').forEach(p=>p.classList.toggle('pend',+p.dataset.out===w.id));return}
  M.classList.remove('linking');if(pi&&link(w.id,+pi.dataset.in))render();else links()}});
I.addEventListener('click',e=>{const d=e.target.closest('[data-del]');if(d){del(+d.dataset.del);return}const h=e.target.closest('[data-lk]');if(h){G().l.splice(+h.dataset.lk,1);render()}});

/* teclado: Esc cierra, Supr borra el bloque elegido; el resto no llega al editor 3D */
addEventListener('keydown',e=>{if(M.hidden)return;const a=document.activeElement,typing=a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)&&M.contains(a);
 if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();if(pend!=null){pend=null;M.classList.remove('linking');render()}else if(typing)a.blur();else close();return}
 if(!typing&&(e.key==='Delete'||e.key==='Backspace')&&selId!=null){e.preventDefault();del(selId)}
 if(e.ctrlKey||e.metaKey){if(/^[zy]$/i.test(e.key)&&!typing)setTimeout(render,80)}else e.stopImmediatePropagation()},true);
addEventListener('resize',()=>{if(!M.hidden){size();links()}});
})();

