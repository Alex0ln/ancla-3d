/* Puntos interactivos con panel: tarjeta del Inspector, plantilla de 5 ejes, modo «Probar» y ajuste del visor al cambiar paneles. */
ANC.ed=true;ANC.mount=$('vp');
const HS_OPEN=new Set();
function hsCard(h){const o=(v,t,c)=>`<option value="${v}" ${c===v?'selected':''}>${t}</option>`,ic=Object.entries(ANC.ICONS),up=h.img&&String(h.img).startsWith('data:');
 return `<div class="hs${h.off?' off':''}" data-h="${h.id}"><label class="hs-on"><input type="checkbox" data-g="on" ${h.off?'':'checked'}> Activo en la experiencia</label>`
 +`<input class="nm" data-f="title" value="${esc(h.title)}" aria-label="Título del punto"><textarea data-f="text" rows="3" placeholder="Texto que verá la persona">${esc(h.text)}</textarea>`
 +`<select data-f="act" aria-label="Al tocar">${o('info','Al tocar: abrir panel',h.act)}${o('world','Al tocar: mundo con línea de tiempo 3D',h.act)}${o('anim','Al tocar: reproducir animación',h.act)}${o('both','Al tocar: panel y animación',h.act)}${o('none','Al tocar: nada',h.act)}</select>`
 +`<details class="hs-more" data-h="${h.id}" ${HS_OPEN.has(h.id)?'open':''}><summary>Icono, imagen, video y lista</summary>`
 +`<div class="hs-g"><label>Icono<select data-g="icon">${ic.map(([k,v])=>o(k,v[0],h.icon||'dot')).join('')}</select></label><label>Color<input type="color" data-g="color" value="${h.color||ANC.ICONS[h.icon||'dot'][1]}"></label><label>Tamaño<input type="range" min=".5" max="3" step=".1" data-g="isz" value="${h.isz||1}"></label></div>`
 +`<label>Imagen<div class="hs-r">${up?`<img class="hs-th" src="${h.img}" alt=""><button class="mini" data-rm="img">Quitar</button>`:`<input data-g="img" placeholder="URL de la imagen" value="${esc(h.img||'')}"><button class="mini" data-up="img">Subir</button>`}</div></label>`
 +`<label>Video (URL .mp4 o .webm)<input data-g="video" placeholder="https://… o media/video.mp4" value="${esc(h.video||'')}"></label>`
 +`<label>Nota mientras no hay video<input data-g="vph" placeholder="Ej.: Video próximamente" value="${esc(h.vph||'')}"></label>`
 +`<label>Narración grabada (opcional)<div class="hs-r">${h.aud?`<audio src="${esc(h.aud)}" controls preload="none" style="height:32px;flex:1;min-width:0"></audio><button class="mini" data-rm="aud">Quitar</button>`:`<button class="mini" data-up="aud">Subir audio</button>`}</div><small>Sin archivo, la experiencia lee el título, el texto y cada hito con la voz en español del celular.</small></label>`
 +`<label>Marcas de la narración (segundos: intro, hito 1, hito 2…)<input data-g="cues" placeholder="0, 9.5, 16, 23.2" value="${esc(h.cues||'')}"></label>`
 +`<label>Modelo 3D del mundo (.glb, URL)<input data-g="glb" placeholder="Vacío: usa el icono" value="${esc(h.glb||'')}"></label>`
 +`<label>Título de la lista<input data-g="ltt" placeholder="Hitos" value="${esc(h.ltt||'')}"></label>`
 +`<label>Línea de tiempo (una por línea: año | texto | icono opcional)<textarea data-g="list" rows="5">${esc(h.list||'')}</textarea><small>Iconos: atom, campus, steps, gears, plant, pin, star</small></label></details>`
 +`<button class="mini" data-hd="${h.id}">Quitar punto</button></div>`}
(()=>{
const R=$('R'),vp=$('vp');let tm=0;
const refresh=()=>{clearTimeout(tm);tm=setTimeout(()=>{renderWorld();buildGizmo()},200)};
const hOf=el=>{const m=curM(),c=el.closest&&el.closest('.hs');return m&&c?(m.hs||[]).find(x=>x.id==c.dataset.h):null};
R.addEventListener('toggle',e=>{const d=e.target;if(d.classList&&d.classList.contains('hs-more')){d.open?HS_OPEN.add(+d.dataset.h):HS_OPEN.delete(+d.dataset.h)}},true);
R.addEventListener('input',e=>{const g=e.target.dataset.g,h=g&&hOf(e.target);if(!h)return;
 if(g==='on'){h.off=!e.target.checked;e.target.closest('.hs').classList.toggle('off',h.off);refresh()}
 else{h[g]=g==='isz'?+e.target.value:e.target.value;if(g==='icon'){delete h.color;refresh();renderR()}else if(g==='color'||g==='isz')refresh()}});
const shrink=(f,max=900)=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const k=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);ok(c.toDataURL('image/jpeg',.82))};i.onerror=no;i.src=r.result};r.onerror=no;r.readAsDataURL(f)});
R.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const m=curM();if(!m)return;
 if(b.dataset.up==='aud'){const h=hOf(b),f=document.createElement('input');f.type='file';f.accept='audio/mpeg,audio/wav,audio/ogg,.mp3,.wav,.ogg';f.onchange=()=>{const x=f.files[0];if(!x||!h)return;if(x.size>6e6){st('La narración pesa más de 6 MB: exporta un MP3 más liviano.');return}const r=new FileReader();r.onload=()=>{h.aud=String(r.result).replace(/^data:audio\/mp3/,'data:audio/mpeg');renderR()};r.readAsDataURL(x)};f.click()}
 else if(b.dataset.up){const h=hOf(b),f=document.createElement('input');f.type='file';f.accept='image/*';f.onchange=async()=>{if(!f.files[0]||!h)return;try{h.img=await shrink(f.files[0]);renderR()}catch(_){st('No se pudo leer la imagen.')}};f.click()}
 else if(b.dataset.rm){const h=hOf(b);if(h){delete h[b.dataset.rm==='aud'?'aud':'img'];renderR()}}
 else if(b.id==='hax')addAxes(m)});
function addAxes(m){const T=JSON.parse($('axes-tpl').textContent),n=$('in'+m.id);if(!n||!n.object3D){st('Selecciona un modelo ya cargado.');return}
 const TH=AFRAME.THREE,rgb=h=>String(h).replace('#','').match(/../g).map(x=>parseInt(x,16));n.object3D.updateWorldMatrix(true,true);
 const own=(o,mat)=>{const nm=((o.name||'')+' '+(o.parent&&o.parent.name||'')+' '+(mat.name||'')).toLowerCase(),bi=T.findIndex(w=>(w.match||[]).some(k=>nm.includes(k)));if(bi>=0)return bi;if(!mat.color)return-1;
  const a=rgb('#'+mat.color.getHexString());let b=-1,bd=95;T.forEach((w,i)=>{const c=rgb(w.color),d=Math.hypot(a[0]-c[0],a[1]-c[1],a[2]-c[2]);if(d<bd){bd=d;b=i}});return b};
 const best={};n.object3D.traverse(o=>{if(!o.isMesh||(o.el&&o.el.dataset&&o.el.dataset.hs))return;const mat=(Array.isArray(o.material)?o.material[0]:o.material)||{},i=own(o,mat);if(i<0)return;
  const bx=new TH.Box3().setFromObject(o),z=bx.getSize(new TH.Vector3()),v=z.x*z.y*z.z;if(!best[i]||v>best[i].v)best[i]={v,bx}});
 const cen=new TH.Box3().setFromObject(n.object3D).getCenter(new TH.Vector3());let hit=0;
 T.forEach((w,i)=>{let pw;if(best[i]){hit++;const c=best[i].bx.getCenter(new TH.Vector3());pw=new TH.Vector3(c.x,best[i].bx.max.y+.06,c.z)}else{const a=i*Math.PI*2/T.length;pw=new TH.Vector3(cen.x+Math.cos(a)*.5,cen.y,cen.z+Math.sin(a)*.5)}
  const p=n.object3D.worldToLocal(pw);(m.hs||(m.hs=[])).push({id:++uid,x:+p.x.toFixed(3),y:+p.y.toFixed(3),z:+p.z.toFixed(3),title:w.name,text:[w.tagline].concat(w.about).join('\n\n'),act:'world',icon:w.icon,color:w.color,list:w.hitos.map(x=>x.y+' | '+x.t).join('\n'),vph:w.vph})});
 renderR();renderWorld();buildGizmo();st(hit===T.length?'Plantilla añadida: 5 puntos sobre las bandas de color. Puedes editarlos, moverlos de sitio o quitarlos.':`Plantilla añadida. ${T.length-hit} punto(s) no encontraron su color y quedaron alrededor del modelo.`)}
/* plantilla: botón bajo «Añadir punto» */
const oR=renderR;renderR=()=>{oR();const m=curM();if(!m)return;const a=$('hsa');if(a&&!$('hax'))a.insertAdjacentHTML('afterend','<button class="mini" id="hax" style="width:100%;justify-content:center;margin-top:8px" title="Añade 5 puntos prellenados: investigación aplicada, programas institucionales, trayectorias, consultorías y prácticas">＋ Plantilla: 5 ejes de proyección social</button>')};
/* modo Probar: tocar un punto abre su panel dentro del visor */
const bar=vp.querySelectorAll('.vtools')[1];let on=false,dn=null;
if(bar){bar.insertAdjacentHTML('beforeend','<button class="mini" id="hpv" title="Probar los puntos: toca un punto para ver su panel (Esc para salir)">▶ Probar</button>');
 $('hpv').onclick=()=>{on=!on;$('hpv').classList.toggle('sel',on);ANC.close();st(on?'Modo prueba: toca un punto para ver su panel. Esc para salir.':'Modo prueba desactivado.')}}
vp.addEventListener('pointerdown',e=>{dn={x:e.clientX,y:e.clientY}},true);
vp.addEventListener('pointerup',e=>{if(!on||!dn||vp.classList.contains('placing')||(e.target.closest&&e.target.closest('.vtools,#ancp')))return;if(Math.hypot(e.clientX-dn.x,e.clientY-dn.y)>6)return;
 const rc=ray(e),hn=ANC.hit(rc);if(hn!=null){ANC.node(hn);return}
 const hit=rc.intersectObjects([...$('world').querySelectorAll('[data-hs]')].map(x=>x.object3D),true)[0];if(!hit)return;let o=hit.object;while(o&&!(o.el&&o.el.dataset&&o.el.dataset.hs))o=o.parent;if(!o)return;
 const [mid,hid]=o.el.dataset.hs.split(':');for(const t of P.targets){const m=t.models.find(x=>x.id==mid),h=m&&(m.hs||[]).find(x=>x.id==hid);if(h){ANC.tap(m,h);return}}});
/* el visor se ajusta solo cuando cambia el tamaño de un panel o de la línea de tiempo (evita que se estire o deforme) */
const sc=vp.querySelector('a-scene');if(sc&&window.ResizeObserver){let f=0;const fit=()=>{cancelAnimationFrame(f);f=requestAnimationFrame(()=>{try{sc.resize&&sc.resize()}catch(_){}})};new ResizeObserver(fit).observe(vp);fit()}
try{renderWorld()}catch(_){}
})();
