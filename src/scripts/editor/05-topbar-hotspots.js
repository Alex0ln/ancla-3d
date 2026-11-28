/* Barra superior, puntos interactivos y recorrido de primera vez. */
(()=>{
const app=$('app'),vp=$('vp');let placing=false;
/* ---- distribución de la barra superior ---- */
const mk=(...els)=>{const g=document.createElement('div');g.className='grp';els[0].before(g);g.append(...els);return g};
mk($('un'),$('re'),$('sa'),$('sv'));mk($('vh'),$('ws'));
$('th').insertAdjacentHTML('beforebegin','<button class="mini" id="hp" title="Ver el tutorial">? Ayuda</button>');
$('empty').innerHTML='<div class="eb"><b>Empieza con una imagen</b><p>Añade la imagen que la cámara va a reconocer. Sobre ella colocarás tus modelos 3D y sus animaciones.</p><button class="mini sel" id="eh">Ver tutorial (1 min)</button></div>';
app.insertAdjacentHTML('beforeend','<div id="sbar"></div>');
setInterval(()=>{const m=curM(),t=curT();$('sbar').textContent=`${m?'Modelo: '+m.name:t?'Imagen: '+t.name:'Sin selección'}   ·   Imágenes: ${P.targets.length}   ·   Puntos interactivos: ${P.targets.reduce((a,x)=>a+x.models.reduce((b,y)=>b+(y.hs||[]).length,0),0)}   ·   W mover · E rotar · R escalar · F enfocar · Ctrl+D duplicar`},500);
/* ---- puntos interactivos ---- */
const opt=(v,t,c)=>`<option value="${v}" ${c===v?'selected':''}>${t}</option>`;
const oR=renderR;renderR=()=>{oR();const m=curM();if(!m)return;const hs=m.hs||[],auto=!m.kf||m.kf.auto!==false;
 $('R').insertAdjacentHTML('beforeend',`<h3>Puntos interactivos</h3><p class="msg">Al tocarlos en AR muestran información o inician la animación. Pulsa añadir y haz clic sobre la parte del objeto.</p>`
 +hs.map(h=>`<div class="hs" data-h="${h.id}"><input class="nm" data-f="title" value="${esc(h.title)}" aria-label="Título del punto"><textarea data-f="text" rows="3" placeholder="Texto que verá la persona">${esc(h.text)}</textarea><select data-f="act" aria-label="Al tocar">${opt('info','Al tocar: mostrar información',h.act)}${opt('anim','Al tocar: reproducir animación',h.act)}${opt('both','Al tocar: ambas',h.act)}</select><button class="mini" data-hd="${h.id}">Quitar punto</button></div>`).join('')
 +`<button class="mini sel" id="hsa" style="width:100%;justify-content:center">${placing?'Haz clic sobre el objeto…':'＋ Añadir punto'}</button>`
 +(m.kf&&Object.keys(m.kf.tr).length?`<button class="mini" id="kau" style="width:100%;justify-content:center;margin-top:8px">${auto?'Animación: inicia al detectar':'Animación: solo al tocar un punto'}</button>`:''))};
$('R').addEventListener('click',e=>{const m=curM(),b=e.target.closest('button');if(!m||!b)return;
 if(b.id==='hsa'){placing=!placing;vp.classList.toggle('placing',placing);renderR()}
 else if(b.dataset.hd){m.hs=m.hs.filter(h=>h.id!=b.dataset.hd);renderR();renderWorld();buildGizmo()}
 else if(b.id==='kau'){m.kf.auto=m.kf.auto===false;renderR()}});
$('R').addEventListener('input',e=>{const f=e.target.dataset.f,m=curM();if(!f||!m)return;const h=(m.hs||[]).find(x=>x.id==e.target.closest('.hs').dataset.h);if(h)h[f]=e.target.value});
vp.addEventListener('click',e=>{if(!placing)return;const m=curM();if(!m)return;const n=$('in'+m.id),h=ray(e).intersectObject(n.object3D,true).find(x=>x.object.isMesh&&!(x.object.el&&x.object.el.dataset&&x.object.el.dataset.hs));
 if(!h){st('Haz clic sobre el modelo seleccionado para colocar el punto.');return}
 const p=n.object3D.worldToLocal(h.point.clone());(m.hs||(m.hs=[])).push({id:++uid,x:+p.x.toFixed(3),y:+p.y.toFixed(3),z:+p.z.toFixed(3),title:'Información',text:'Escribe aquí lo que verá la persona.',act:'info'});
 placing=false;vp.classList.remove('placing');renderR();renderWorld();buildGizmo()});
/* ---- tutorial de primera vez ---- */
const S=[['Bienvenida a Ancla 3D','Crea experiencias de realidad aumentada: la cámara reconoce una imagen y sobre ella aparecen tus modelos 3D. Te mostramos lo básico en un minuto.',0],
['1. Añade una imagen objetivo','Pulsa aquí y elige la imagen que la cámara va a reconocer: un afiche, una portada o una tarjeta. Mientras más detalle tenga, mejor se detecta.',()=>$('L').querySelector('.add')],
['2. La escena','Cada imagen contiene sus modelos. Selecciona uno para editarlo, sube un modelo .glb o añade una forma básica.',()=>$('L')],
['3. El visor','Arrastra para girar la vista, usa la rueda para acercar y el clic derecho para desplazar. Haz clic en un objeto para seleccionarlo.',()=>vp],
['4. Mover, rotar y escalar','Usa W, E y R. En Escalar, el cubo blanco del centro agranda todo el objeto y cada flecha lo estira en un solo eje.',()=>document.querySelector('.vtools')],
['5. Inspector','Ajusta posición, rotación, escala y animaciones predefinidas con precisión numérica.',()=>$('R')],
['6. Línea de tiempo','Elige un instante, coloca el objeto y pulsa ◆ Keyframe. O aplica un preset como Rebote o Aparecer.',()=>$('tl')],
['7. Puntos interactivos','Selecciona un modelo, pulsa «Añadir punto» en el Inspector y haz clic sobre la parte del objeto. En AR, al tocar ese punto aparece tu texto o se inicia la animación.',()=>$('R')],
['8. Guarda y exporta','Todo se guarda solo. Cuando termines, exporta una página web lista para publicar. Puedes repetir este tutorial desde «? Ayuda».',()=>$('exp')]];
let si=0;const ov=document.createElement('div');ov.id='tour';ov.hidden=true;ov.innerHTML='<div class="tf"></div><div class="tc"><b></b><p></p><div class="tour-n"><span></span><div><button class="mini" id="tsk">Omitir</button><button class="mini" id="tpv">Atrás</button><button class="mini sel" id="tnx">Siguiente</button></div></div></div>';app.appendChild(ov);
const F=ov.querySelector('.tf'),C=ov.querySelector('.tc');
function show(i){si=i;const [t,d,f]=S[i];let el=null;try{el=f&&f()}catch(_){}C.querySelector('b').textContent=t;C.querySelector('p').textContent=d;C.querySelector('span').textContent=(i+1)+' de '+S.length;$('tpv').style.display=i?'':'none';$('tnx').textContent=i===S.length-1?'Empezar':'Siguiente';
 const w=Math.min(340,innerWidth-24);let r;if(el){el.scrollIntoView({block:'nearest'});r=el.getBoundingClientRect()}
 if(!r||!r.width){F.style.cssText=`left:${innerWidth/2}px;top:${innerHeight/2}px;width:0;height:0`;C.style.left=(innerWidth-w)/2+'px';C.style.top=Math.max(12,innerHeight/2-90)+'px';return}
 F.style.cssText=`left:${r.left-4}px;top:${r.top-4}px;width:${r.width+8}px;height:${r.height+8}px`;const h=C.offsetHeight;
 C.style.left=Math.min(innerWidth-w-12,Math.max(12,r.left))+'px';C.style.top=(r.bottom+14+h<innerHeight?r.bottom+14:r.top-h-14>12?r.top-h-14:innerHeight-h-20)+'px'}
function end(){ov.hidden=true;try{localStorage.setItem('ancla-tour','1')}catch(_){}}
function start(){ov.hidden=false;show(0)}
$('tnx').onclick=()=>si===S.length-1?end():show(si+1);$('tpv').onclick=()=>show(Math.max(0,si-1));$('tsk').onclick=end;$('hp').onclick=start;$('eh').onclick=start;$('eh').addEventListener('pointerdown',e=>e.stopPropagation());
addEventListener('keydown',e=>{if(ov.hidden)return;if(e.key==='Escape')end();if(e.key==='ArrowRight')$('tnx').click();if(e.key==='ArrowLeft')$('tpv').click()});
addEventListener('resize',()=>{if(!ov.hidden)show(si)});
let seen=0;try{seen=localStorage.getItem('ancla-tour')}catch(_){}if(!seen&&!window.__noAutoTour)setTimeout(()=>{if(!ov.hidden)return;start()},4800);
})();
