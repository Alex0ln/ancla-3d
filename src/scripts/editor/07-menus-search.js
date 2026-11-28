/* Menús (Archivo, botón +, clic derecho), buscador de la escena y gizmo de ejes del visor. */
(()=>{
const vp=$('vp'),tb=document.querySelector('.tb');let q='';
const ic={move:'✥',rotate:'⟳',scale:'⤢'};document.querySelectorAll('[data-md]').forEach(b=>b.textContent=ic[b.dataset.md]);$('bd').textContent='⧉';$('bx').textContent='🗑';
vp.insertAdjacentHTML('beforeend','<div id="stats"></div><svg id="axg" viewBox="-45 -45 90 90"></svg><button id="fab" title="Añadir a la escena" aria-label="Añadir">+</button>');
['fab'].forEach(i=>$(i).addEventListener('pointerdown',e=>e.stopPropagation()));
/* menú flotante reutilizable */
let cm=null;const close=()=>{cm&&cm.remove();cm=null};
function menu(x,y,items){close();cm=document.createElement('div');cm.className='cm';cm.addEventListener('pointerdown',e=>e.stopPropagation());
 cm.innerHTML=items.map((it,i)=>it==='-'?'<hr>':`<button data-i="${i}">${it[0]}<i>${it[1]||''}</i></button>`).join('');document.body.appendChild(cm);
 cm.style.left=Math.max(8,Math.min(x,innerWidth-cm.offsetWidth-8))+'px';cm.style.top=Math.max(8,Math.min(y,innerHeight-cm.offsetHeight-8))+'px';
 cm.onclick=e=>{const b=e.target.closest('button');if(!b)return;const f=items[+b.dataset.i][2];close();f()}}
addEventListener('pointerdown',e=>{if(cm&&!cm.contains(e.target))close()},true);addEventListener('keydown',e=>{if(e.key==='Escape')close()});
/* botón + */
const addPrim=k=>()=>{const b=document.querySelector(`#L [data-k="${k}"]`);b?b.click():st('Primero añade una imagen objetivo.')};
window.cmenu=menu;$('fab').onclick=e=>{const r=$('fab').getBoundingClientRect();menu(r.left-170,r.top-230,[['Imagen objetivo','',()=>$('f1').click()],['Modelo .glb','',()=>{const f=$('f2');f?f.click():st('Primero añade una imagen objetivo.')}],'-',['Cubo','',addPrim('box')],['Esfera','',addPrim('sphere')],['Cono','',addPrim('cone')],['Nudo','',addPrim('knot')]])};
/* menú Archivo */
$('pn').insertAdjacentHTML('beforebegin','<button class="mini" id="fm">Archivo ▾</button>');
$('fm').onclick=()=>{const r=$('fm').getBoundingClientRect();menu(r.left,r.bottom+6,[['Mis proyectos…','',()=>window.openDash&&openDash()],['Descargar proyecto','',()=>window.exportProj&&exportProj()],['Abrir archivo de proyecto…','',()=>window.pickProj&&pickProj()],'-',['Vaciar escena','',()=>{P.targets=[];P.name='Mi proyecto AR';$('pn').value=P.name;ti=mi=-1;renderL();renderR();renderWorld();buildGizmo();st('Escena vaciada. Puedes deshacer con Ctrl+Z.')}],'-',['Guardar ahora','Ctrl+S',()=>$('sa').click()],['Exportar página web','',()=>$('exp').click()],'-',['Ver tutorial','',()=>$('hp').click()]])};
/* clic derecho en la jerarquía */
$('L').addEventListener('contextmenu',e=>{const n=e.target.closest('.node');if(!n)return;e.preventDefault();const isM=n.dataset.mi!=null;select(+n.dataset.t,isM?+n.dataset.mi:-1);
 const sel=()=>document.querySelector('#L .node.sel');
 menu(e.clientX,e.clientY,isM?[['Duplicar','Ctrl+D',()=>dupM()],['Renombrar','',()=>{const i=$('R').querySelector('.nm');i&&(i.focus(),i.select())}],['Ocultar / mostrar','',()=>{const b=sel()&&sel().querySelector('[data-eye]');b&&b.click()}],['Enfocar','F',()=>focusSel()],'-',['Eliminar','Supr',()=>delM()]]
  :[['Renombrar','',()=>{const i=$('R').querySelector('.nm');i&&(i.focus(),i.select())}],['Enfocar','F',()=>focusSel()],'-',['Eliminar imagen','',()=>{const b=sel()&&sel().querySelector('[data-tx]');b&&b.click()}]])});
/* buscador en la escena */
const oL=renderL;renderL=()=>{oL();$('L').insertAdjacentHTML('afterbegin',`<input id="ls" type="search" placeholder="Buscar en la escena" value="${esc(q)}" aria-label="Buscar en la escena">`);filt()};
const filt=()=>document.querySelectorAll('#L .node').forEach(n=>n.style.display=!q||n.textContent.toLowerCase().includes(q.toLowerCase())?'':'none');
$('L').addEventListener('input',e=>{if(e.target.id==='ls'){q=e.target.value;filt()}});renderL();
/* datos del visor y gizmo de ejes */
setInterval(()=>{let n=0;try{$('world').object3D.traverse(o=>{if(o.isMesh&&o.geometry){const g=o.geometry;n+=(g.index?g.index.count:(g.attributes.position?g.attributes.position.count:0))/3}})}catch(_){}
 const m=curM(),t=curT();$('stats').textContent=`Triángulos: ${Math.round(n)}\nImágenes: ${P.targets.length}   Modelos: ${P.targets.reduce((a,x)=>a+x.models.length,0)}\nSeleccionado: ${m?m.name:t?t.name:'ninguno'}`},700);
setInterval(()=>{const a=cam.az,e=cam.el,r=[Math.cos(a),0,-Math.sin(a)],u=[-Math.sin(e)*Math.sin(a),Math.cos(e),-Math.sin(e)*Math.cos(a)],
 A=[['X',[1,0,0],'#f4585c'],['Y',[0,1,0],'#4ade80'],['Z',[0,0,1],'#4d8dff']],pr=v=>[(v[0]*r[0]+v[1]*r[1]+v[2]*r[2])*30,-(v[0]*u[0]+v[1]*u[1]+v[2]*u[2])*30];
 $('axg').innerHTML=A.map(([l,v,c])=>({l,c,p:pr(v),n:pr(v.map(x=>-x)),d:v[0]*Math.sin(a)*Math.cos(e)+v[1]*Math.sin(e)+v[2]*Math.cos(a)*Math.cos(e)})).sort((a,b)=>a.d-b.d)
 .map(o=>`<line x1="0" y1="0" x2="${o.p[0]}" y2="${o.p[1]}" stroke="${o.c}" stroke-width="2.5"/><circle cx="${o.n[0]}" cy="${o.n[1]}" r="5" fill="${o.c}" opacity=".35"/><circle cx="${o.p[0]}" cy="${o.p[1]}" r="9" fill="${o.c}"/><text x="${o.p[0]}" y="${o.p[1]+3.5}" font-size="10" font-weight="700" text-anchor="middle" fill="#111">${o.l}</text>`).join('')},100);
})();
