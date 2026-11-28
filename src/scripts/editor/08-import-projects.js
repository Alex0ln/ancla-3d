/* Importar arrastrando archivos, selección al tocar el objeto y gestor de proyectos. */
(()=>{
const A=window.AN,vp=$('vp');let pid=null;try{pid=localStorage.getItem('ancla-pid')||null}catch(_){}
/* ---- importar arrastrando archivos al visor ---- */
['dragover','dragleave','drop'].forEach(t=>vp.addEventListener(t,e=>{e.preventDefault();vp.classList.toggle('drop',t==='dragover');if(t!=='drop')return;
 for(const f of e.dataTransfer.files){if(/\.(ancla3d|json)$/i.test(f.name)){window.importProj&&importProj(f);continue}if(f.size>30e6){st('«'+f.name+'» pesa más de 30 MB: reduce el archivo antes de importarlo.');continue}const g=/\.(glb|gltf)$/i.test(f.name),inp=g?$('f2'):/^image\/(png|jpe?g|webp)$/.test(f.type)?$('f1'):null;
  if(!inp){st(g?'Primero añade una imagen objetivo para poder colocar el modelo.':'Formato no compatible: '+f.name+' (usa GLB, GLTF, PNG, JPG o WEBP).');continue}
  const dt=new DataTransfer();dt.items.add(f);inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}))}}));
/* ---- tocar el objeto completo ---- */
const oR=renderR;renderR=()=>{oR();const m=curM();if(!m)return;const t=m.tap||{act:'none',title:'',text:''},o=(v,l)=>`<option value="${v}" ${t.act===v?'selected':''}>${l}</option>`;
 $('R').insertAdjacentHTML('beforeend',`<h3>Al tocar el objeto</h3><div class="hs"><select data-tf="act" aria-label="Al tocar el objeto">${o('none','No hace nada')}${o('info','Mostrar información')}${o('anim','Reproducir animación')}${o('both','Ambas')}</select><input class="nm" data-tf="title" value="${esc(t.title)}" placeholder="Título"><textarea data-tf="text" rows="3" placeholder="Texto que verá la persona">${esc(t.text)}</textarea></div>`)};
$('R').addEventListener('input',e=>{const f=e.target.dataset.tf,m=curM();if(!f||!m)return;(m.tap||(m.tap={act:'none',title:m.name,text:''}))[f]=e.target.value});
/* ---- gestor de proyectos ---- */
const idx=async()=>(await A.dbGet('index'))||[],setPid=v=>{pid=v;try{localStorage.setItem('ancla-pid',v||'')}catch(_){}},nid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,5);
window.onAnSave=async rec=>{try{if(!pid)setPid(nid());const n=JSON.parse(rec.s).n,i=await idx(),e=i.find(x=>x.id===pid);if(e){e.name=n;e.t=rec.t}else i.push({id:pid,name:n,t:rec.t});await A.dbSet('index',i);await A.dbSet('p:'+pid,rec)}catch(_){}};
const D=document.createElement('div');D.id='dash';D.hidden=true;document.body.appendChild(D);
const fmt=t=>new Date(t).toLocaleString([], {day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'});
async function draw(){const i=(await idx()).sort((a,b)=>b.t-a.t);D.innerHTML='<div class="dc"><div class="dh"><b>Mis proyectos</b><div><button class="mini sel" id="dn">＋ Nuevo</button> <button class="mini" id="dx">Cerrar</button></div></div>'+(i.length?'':'<p class="msg">Aún no hay proyectos guardados. Se guardan solos mientras trabajas.</p>')
 +i.map(p=>`<div class="dr"><div><input data-r="${p.id}" value="${esc(p.name)}" aria-label="Nombre del proyecto"><small>Modificado ${fmt(p.t)}${p.id===pid?' · abierto ahora':''}</small></div><div><button class="mini" data-o="${p.id}">Abrir</button><button class="mini" data-d="${p.id}">Duplicar</button><button class="mini" data-x="${p.id}">Eliminar</button></div></div>`).join('')+'</div>'}
const rn=()=>{const b=$('rn');b&&b.click()};
D.onclick=async e=>{if(e.target===D){D.hidden=true;return}const b=e.target.closest('button');if(!b)return;
 if(b.id==='dx'){D.hidden=true;return}
 if(b.id==='dn'){await A.save(true);rn();setPid(nid());P.targets=[];P.name='Mi proyecto AR';$('pn').value=P.name;ti=mi=-1;A.VER.length=0;renderL();renderR();renderWorld();buildGizmo();A.setCur(A.snap());await A.save(true);D.hidden=true;return}
 const o=b.dataset.o,d=b.dataset.d,x=b.dataset.x;
 if(o&&o!==pid){await A.save(true);const r=await A.dbGet('p:'+o);if(!r)return;rn();setPid(o);A.VER.length=0;await A.load(r);await A.save(true);D.hidden=true;return}
 if(d){const r=await A.dbGet('p:'+d);if(!r)return;const j=JSON.parse(r.s);j.n+=' (copia)';r.s=JSON.stringify(j);r.t=Date.now();const id=nid();await A.dbSet('p:'+id,r);const i=await idx();i.push({id,name:j.n,t:r.t});await A.dbSet('index',i)}
 if(x){const db=await A.DB();await new Promise(ok=>{const t=db.transaction('p','readwrite');t.objectStore('p').delete('p:'+x);t.oncomplete=ok});await A.dbSet('index',(await idx()).filter(p=>p.id!==x));if(x===pid)setPid(null)}
 draw()};
D.onchange=async e=>{const k=e.target.dataset.r;if(!k)return;const n=e.target.value.trim()||'Sin nombre',r=await A.dbGet('p:'+k);if(r){const j=JSON.parse(r.s);j.n=n;r.s=JSON.stringify(j);await A.dbSet('p:'+k,r)}
 const i=await idx(),p=i.find(y=>y.id===k);if(p)p.name=n;await A.dbSet('index',i);if(k===pid){P.name=n;$('pn').value=n}};
addEventListener('keydown',e=>{if(e.key==='Escape')D.hidden=true});
window.newPid=()=>setPid(nid());window.openDash=async()=>{await A.save(true);await draw();D.hidden=false};
})();
