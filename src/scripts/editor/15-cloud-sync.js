/* Ventana Compartir y sincronización del equipo en la nube con presencia en tiempo real. */
(()=>{
const A=window.AN,cl=window.claude;let db=null,U=null,assets=null,room=null,me=null,uid=null,cache=[];
const fmt=t=>new Date(t).toLocaleString([], {day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}),mb=n=>n>1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round((n||0)/1024))+' KB';
const ic=p=>`<svg class="ic" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
/* ---- barra superior ordenada: sin botones repetidos ---- */
$('exp').style.setProperty('display','none','important');
const mk=(...e)=>{const g=document.createElement('div');g.className='grp';$('shb').before(g);g.append(...e)};mk($('evb'),$('rcb'),$('cb'));mk($('hp'),$('th'));
$('shb').classList.remove('sel');$('shb').classList.add('go');$('shb').title='Compartir, guardar copias y exportar';
$('st').insertAdjacentHTML('beforebegin','<span id="pres" aria-label="Personas conectadas"></span>');
$('fm').onclick=()=>{const r=$('fm').getBoundingClientRect();cmenu(r.left,r.bottom+6,[['Mis proyectos…','',()=>openDash()],['Abrir archivo de proyecto…','',()=>pickProj()],'-',['Vaciar escena','',()=>{P.targets=[];P.name='Mi proyecto AR';$('pn').value=P.name;ti=mi=-1;renderL();renderR();renderWorld();buildGizmo();st('Escena vaciada. Puedes deshacer con Ctrl+Z.')}],'-',['Compartir y exportar…','',()=>$('shb').click()]])};
/* ---- ventana Compartir reorganizada ---- */
const M=$('shr'),dc=M.querySelector('.dc'),card=(i,t,p,b)=>`<div class="sc"><span class="bi">${ic(i)}</span><div><b>${t}</b><p>${p}</p></div><div class="bt">${b}</div></div>`;
dc.innerHTML=`<div class="dh"><b>Compartir y exportar</b><button class="mini" id="shx">Cerrar</button></div>
<div class="sh4">Con otras personas</div>`
+card('<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 0 1 0 9z"/>','Nube del equipo','Publica el proyecto para que otras personas con acceso abran su propia copia. Ves quién está conectado en tiempo real.','<button class="mini sel" data-c="cloud">Abrir nube</button>')
+card('<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>','Enlace de esta página','Copia el enlace y elige el permiso (lector, comentarista, colaborador o editor) en el menú Compartir de claude.ai.','<button class="mini" data-c="link">Copiar enlace</button><button class="mini" data-c="cm">Comentar</button>')
+'<div class="sh4">Archivos</div>'
+card('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>','Proyecto editable','Archivo .ancla3d.json con todo lo hecho: imágenes, modelos, animaciones, eventos y sonidos. Ábrelo en esta página cuando quieras.','<button class="mini sel" data-a="dl">Descargar</button><button class="mini" data-a="op">Abrir archivo</button>')
+'<div class="sh4">Publicar la experiencia</div>'
+card('<path d="M21 8v13H3V8M1 3h22v5H1zM10 12h4"/>','Paquete ZIP','Página lista para subir a un hosting, proyecto editable, recursos por separado e instrucciones. Valida antes de exportar.','<button class="mini sel" data-z="1">Crear ZIP</button>')
+card('<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/>','Solo la página web (HTML)','Un único archivo HTML para el público: se abre en el celular y reconoce la imagen con la cámara.','<button class="mini" data-a="wb">Exportar HTML</button>');
M.addEventListener('click',async e=>{const c=e.target.closest('[data-c]');if(!c)return;M.hidden=true;const k=c.dataset.c;
 if(k==='cloud')openCloud();else if(k==='link'){const u=/claude\.ai/.test(location.href)?location.href:'https://claude.ai/artifact/8mf5TQDdo3tBcm1tgJVQUo';try{await navigator.clipboard.writeText(u);st('Enlace copiado. Define los permisos en el menú Compartir de claude.ai.')}catch(_){st('Copia este enlace: '+u)}}
 else if(k==='cm'){const co=cl&&await cl.use('comments').catch(()=>null);if(co&&co.openComposer)co.openComposer({element:$('vp')});else st('Los comentarios no están disponibles en esta vista.')}});
/* ---- nube del equipo (db + assets + user) ---- */
const N=document.createElement('div');N.id='nube';N.hidden=true;document.body.appendChild(N);
N.innerHTML='<div class="dc"><div class="dh"><b>Nube del equipo</b><div><button class="mini sel" id="np">Publicar proyecto actual</button> <button class="mini" id="nx">Cerrar</button></div></div><p class="msg" id="nm"></p><div id="nl"></div></div>';
async function listAll(){const L=$('nl');L.innerHTML='<p class="msg">Cargando…</p>';
 try{const s=await db.collection('shared').get(),it=[];s.docs.forEach(d=>((d.data()||{}).projects||[]).forEach(p=>it.push({...p,owner:d.id})));const ids=[...new Set(it.map(i=>i.owner))],pr=ids.length?await U.profiles(ids):{};it.sort((a,b)=>b.t-a.t);cache=it;
  L.innerHTML=it.length?it.map((p,i)=>`<div class="ar" style="grid-template-columns:1fr auto auto"><div><b style="padding-left:8px">${esc(p.name)}</b><small>${esc((pr[p.owner]||{}).name||'Alguien')}${p.owner===uid?' (tú)':''} · ${fmt(p.t)} · ${mb(p.size)}</small></div><button class="mini" data-o="${i}">Abrir copia</button>${p.owner===uid?`<button class="mini" data-x="${i}">Eliminar</button>`:'<span></span>'}</div>`).join(''):'<p class="msg">Todavía no hay proyectos en la nube. Publica el tuyo para que otras personas lo abran.</p>'}
 catch(e){L.innerHTML=`<p class="no">No se pudo leer la nube (${esc((e&&e.code)||'error')}).</p>`}}
const why=e=>e&&(e.code==='not_granted'||e.code==='permission_denied')?'Tu rol es de solo lectura. Pide permiso de colaborador o editor en el menú Compartir de claude.ai.':'No se pudo completar la operación ('+((e&&(e.code||e.message))||'error')+').';
function openCloud(){const ok=db&&assets&&uid;$('nm').textContent=ok?'Cada persona publica en su propio espacio y solo ella puede actualizar o eliminar lo suyo. Abrir una copia no modifica el original.':'La nube está disponible cuando abres esta página desde claude.ai con tu sesión iniciada.';$('np').disabled=!ok;N.hidden=false;if(ok)listAll();else $('nl').innerHTML=''}
$('np').onclick=async()=>{try{st('Subiendo proyecto…');const blob=new Blob([projData()],{type:'application/json'});if(blob.size>19.5e6){st('El proyecto pesa más de 20 MB: reduce modelos o imágenes para subirlo.');return}
 const up=await assets.upload(blob),ref=db.doc('shared/'+uid),s=await ref.get(),list=(s.exists&&(s.data().projects||[]))||[];let cid=null;try{cid=localStorage.getItem('ancla-pid')}catch(_){}cid=cid||('c'+Date.now().toString(36));
 const old=list.find(p=>p.id===cid),en={id:cid,name:P.name,t:Date.now(),aid:up.id,size:up.sizeBytes};await ref.set({projects:old?list.map(p=>p.id===cid?en:p):[...list,en]});if(old&&old.aid)assets.delete(old.aid).catch(()=>{});
 room&&room.emit('updated',{name:P.name,who:(me&&me.name)||'Alguien'}).catch(()=>{});st('Proyecto publicado en la nube: '+P.name);listAll()}catch(e){st(why(e))}};
N.onclick=async e=>{if(e.target===N||e.target.id==='nx'){N.hidden=true;return}const o=e.target.closest('[data-o]'),x=e.target.closest('[data-x]');
 if(o){const p=cache[+o.dataset.o];try{st('Descargando copia…');const t=await (await fetch('/_blob/'+p.aid)).text();N.hidden=true;await importProj(new Blob([t]))}catch(er){st('No se pudo abrir esa copia.')}}
 else if(x){const p=cache[+x.dataset.x];try{const ref=db.doc('shared/'+uid),s=await ref.get();await ref.set({projects:((s.data()||{}).projects||[]).filter(q=>q.id!==p.id)});assets.delete(p.aid).catch(()=>{});st('Eliminado de la nube: '+p.name);listAll()}catch(er){st(why(er))}}};
addEventListener('keydown',e=>{if(e.key==='Escape')N.hidden=true});
/* ---- conexión y presencia en tiempo real ---- */
(async()=>{if(!cl)return;try{[db,U,assets,room]=await Promise.all([cl.use('db'),cl.use('user'),cl.use('assets'),cl.use('room')])}catch(_){}
 if(U){try{me=await U.me();uid=await U.id()}catch(_){}}
 if(room&&me){const pr=()=>{const m=curM(),t=curT();room.presence({name:me.name||'Alguien',color:me.color||'#888',at:m?m.name:t?t.name:''})};pr();setInterval(pr,1500);
  room.onPeers(ps=>{const a=(Array.isArray(ps)?ps:Object.values(ps||{})).filter(p=>!p.isMe&&p.presence&&p.presence.name);$('pres').innerHTML=a.map(p=>`<span class="pv" style="background:${esc(p.presence.color||'#888')}" title="${esc(p.presence.name)}${p.presence.at?' · editando «'+esc(p.presence.at)+'»':''}">${esc(String(p.presence.name).slice(0,1).toUpperCase())}</span>`).join('')+(a.length?`<small>${a.length} en línea</small>`:'')});
  room.on('updated',m=>{if(!m.isMe&&m.data)st(`${m.data.who} actualizó «${m.data.name}» en la nube.`)})}})();
})();
