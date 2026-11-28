/* Vistas fijas del visor, imán, bloqueo y consola de avisos. */
(()=>{
let snap=false,ue=false;const lp={},pose=m=>({x:m.x,y:m.y,z:m.z,rx:m.rx,ry:m.ry,rz:m.rz,s:m.s,sx:m.sx,sy:m.sy,sz:m.sz});
/* ---- vistas del visor + imán ---- */
$('vp').insertAdjacentHTML('beforeend','<div id="vws"><button class="mini" id="vsn" title="Ajuste a cuadrícula: posición 0,05 · rotación 15° · escala 0,05">⌗ Imán</button><button class="mini sel" data-vw="p">Perspectiva</button><button class="mini" data-vw="t">Superior</button><button class="mini" data-vw="f">Frontal</button><button class="mini" data-vw="l">Lateral</button></div>');
$('vws').addEventListener('pointerdown',e=>e.stopPropagation());
const V={p:[.5,.5],t:[0,1.5],f:[0,.05],l:[Math.PI/2,.05]};
$('vws').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='vsn'){snap=!snap;b.classList.toggle('sel',snap);st(snap?'Imán activo: los valores saltan a la cuadrícula.':'Imán desactivado.');return}
 const v=V[b.dataset.vw];if(!v)return;cam.az=v[0];cam.el=v[1];updCam();$('vws').querySelectorAll('[data-vw]').forEach(x=>x.classList.toggle('sel',x===b))};
/* ---- imán y bloqueo ---- */
const mu=()=>{ue=true;setTimeout(()=>ue=false,60)};$('R').addEventListener('input',mu,true);$('vp').addEventListener('pointermove',e=>{if(e.buttons)mu()},true);
const rd=(v,s)=>Math.round(v/s)*s,f3=v=>+v.toFixed(3);
const oA=applyM;applyM=m=>{if(ue&&m===curM()){
 if(m.lock&&lp[m.id]){Object.assign(m,lp[m.id]);st('Objeto bloqueado: pulsa el candado de la escena para editarlo.');syncR();return oA(m)}
 if(snap){for(const k of['x','y','z'])m[k]=f3(rd(m[k],.05));for(const k of['rx','ry','rz'])m[k]=rd(m[k],15);for(const k of['s','sx','sy','sz'])if(m[k]!=null)m[k]=Math.max(.05,f3(rd(m[k],.05)));syncR()}}
 oA(m)};
setInterval(()=>{if(ue)return;P.targets.forEach(t=>t.models.forEach(m=>{if(m.lock)lp[m.id]=pose(m)}))},150);
const oL=renderL;renderL=()=>{oL();document.querySelectorAll('#L .node.child').forEach(n=>{const m=P.targets[+n.dataset.t].models[+n.dataset.mi];if(!m)return;const b=document.createElement('button');b.className='x';b.dataset.lock=1;b.title=m.lock?'Desbloquear':'Bloquear';b.textContent=m.lock?'🔒':'🔓';n.insertBefore(b,n.querySelector('[data-eye]')||n.querySelector('.x'))})};
$('L').addEventListener('click',e=>{const b=e.target.closest('[data-lock]');if(!b)return;e.stopPropagation();const n=b.closest('.node'),m=P.targets[+n.dataset.t].models[+n.dataset.mi];m.lock=!m.lock;if(m.lock)lp[m.id]=pose(m);renderL()},true);renderL();
/* ---- consola de avisos y errores ---- */
const logs=[],mb=n=>(n/1048576).toFixed(1)+' MB';
addEventListener('error',e=>logs.push({lvl:'e',msg:'Error: '+(e.message||'desconocido')}));addEventListener('unhandledrejection',e=>logs.push({lvl:'e',msg:'Error: '+((e.reason&&e.reason.message)||e.reason)}));
function diag(){const o=[];let tot=0;if(!P.targets.length)o.push({lvl:'i',msg:'Añade una imagen objetivo para empezar (botón + del visor).'});
 P.targets.forEach((t,ti)=>{const w=t.img.naturalWidth||0,h=t.img.naturalHeight||0,ss=t.snd?t.snd.src.length*.75:0;tot+=(t.img.src||'').length*.75+ss;
  if(w&&Math.min(w,h)<480)o.push({lvl:'w',msg:`«${t.name}»: imagen de baja resolución (${w}×${h}). Usa al menos 480 px de lado corto para un buen reconocimiento.`,ti});
  if(w&&Math.max(w,h)/Math.min(w,h)>3)o.push({lvl:'w',msg:`«${t.name}»: proporción muy alargada; se reconoce peor.`,ti});
  if(!t.models.length)o.push({lvl:'w',msg:`«${t.name}» no tiene contenido: añade un modelo o una forma.`,ti});
  if(ss>3e6)o.push({lvl:'w',msg:`«${t.name}»: el sonido pesa ${mb(ss)}; en datos móviles tarda en cargar.`,ti});
  t.models.forEach((m,mi)=>{const s=m.glb?m.glb.length*.75:0;tot+=s;
   if(s>15e6)o.push({lvl:'e',msg:`«${m.name}» pesa ${mb(s)}: demasiado para móviles. Optimízalo o redúcelo.`,ti,mi});else if(s>5e6)o.push({lvl:'w',msg:`«${m.name}» pesa ${mb(s)}: puede tardar en cargar en móvil.`,ti,mi});
   (m.hs||[]).forEach(h=>{if(!(h.text||'').trim()||h.text.startsWith('Escribe aquí'))o.push({lvl:'w',msg:`Punto «${h.title}» de «${m.name}» sin texto.`,ti,mi})});
   if(m.tap&&(m.tap.act==='info'||m.tap.act==='both')&&!(m.tap.text||'').trim())o.push({lvl:'w',msg:`«${m.name}»: al tocarlo no hay texto que mostrar.`,ti,mi});
   if(((m.tap&&m.tap.act==='anim')||(m.hs||[]).some(h=>h.act==='anim'))&&!(m.kf&&Object.keys(m.kf.tr).length))o.push({lvl:'w',msg:`«${m.name}»: pide reproducir una animación pero no tiene keyframes.`,ti,mi});
   if(m.hid)o.push({lvl:'i',msg:`«${m.name}» está oculto y no se exportará.`,ti,mi})})});
 if(tot>25e6)o.unshift({lvl:'w',msg:`El proyecto pesa unos ${mb(tot)}; se recomienda menos de 25 MB para móviles.`});
 return o.concat(logs.slice(-5))}
window.diag=diag;$('hp').insertAdjacentHTML('beforebegin','<button class="mini" id="cb" title="Consola: avisos y errores del proyecto"></button>');
const C=document.createElement('div');C.id='con';C.hidden=true;document.body.appendChild(C);
const ic={e:'🔴',w:'🟡',i:'🔵'};
function badge(){const d=diag(),e=d.filter(x=>x.lvl==='e').length,w=d.filter(x=>x.lvl==='w').length;$('cb').textContent=e?`🔴 ${e} error${e>1?'es':''}`:w?`🟡 ${w} aviso${w>1?'s':''}`:'✓ Sin avisos'}
function open(){const d=diag();C.innerHTML='<div class="dc"><div class="dh"><b>Consola</b><button class="mini" id="cx">Cerrar</button></div>'+(d.length?d.map(x=>`<div class="cr" ${x.ti!=null?`data-ti="${x.ti}" data-mi="${x.mi==null?-1:x.mi}"`:''}><span>${ic[x.lvl]}</span><span>${esc(x.msg)}</span></div>`).join(''):'<p class="msg">Todo en orden: no hay avisos ni errores.</p>')+'</div>';C.hidden=false}
$('cb').onclick=open;C.onclick=e=>{if(e.target===C||e.target.id==='cx'){C.hidden=true;return}const r=e.target.closest('.cr[data-ti]');if(r){C.hidden=true;select(+r.dataset.ti,+r.dataset.mi)}};
addEventListener('keydown',e=>{if(e.key==='Escape')C.hidden=true});setInterval(badge,2000);badge();
})();
