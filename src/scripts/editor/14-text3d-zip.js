/* Texto 3D, gestión de recursos y paquete ZIP sin conexión. */
(()=>{
const A=window.AN;KINDS.text='Texto 3D';
/* ---- texto 3D ---- */
const oR=renderR;let tm=0;
renderR=()=>{oR();const m=curM();if(!m||m.kind!=='text')return;
 const h=`<h3>Texto</h3><div class="hs"><textarea data-tx="txt" rows="3" placeholder="Escribe el texto">${esc(m.txt==null?'Texto':m.txt)}</textarea><div class="fld"><span>Letra</span><input type="color" data-tx="tc" value="${m.tc||'#ffffff'}"><span></span></div><div class="fld"><span>Fondo</span><input type="color" data-tx="tb" value="${m.tb||'#000000'}"><button class="mini" data-tbx="1" title="Sin fondo">∅</button></div></div>`,
  p=[...$('R').querySelectorAll('h3')].find(x=>/Material|Apariencia/.test(x.textContent));p?p.insertAdjacentHTML('beforebegin',h):$('R').insertAdjacentHTML('beforeend',h)};
const upd=()=>{clearTimeout(tm);tm=setTimeout(()=>{renderWorld();buildGizmo()},250)};
$('R').addEventListener('input',e=>{const f=e.target.dataset.tx,m=curM();if(!f||!m)return;m[f]=e.target.value;upd()});
$('R').addEventListener('click',e=>{const b=e.target.closest('[data-tbx]'),m=curM();if(b&&m){m.tb=null;renderWorld();buildGizmo();renderR()}});
renderL();
/* ---- recursos ---- */
const C=document.createElement('div');C.id='rec';C.hidden=true;document.body.appendChild(C);let flt='all',q='',cur=[];
const mb=n=>n>1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB',TY={img:'Imagen objetivo',glb:'Modelo 3D',snd:'Sonido'},IT={img:'img',glb:'3D',snd:'♪'};
function assets(){const o=[];P.targets.forEach((t,ti)=>{o.push({k:'img',n:t.name,sz:(t.img.src||'').length*.75,th:t.thumb||t.img.src,ok:(t.img.naturalWidth||0)>0,ti,ren:v=>t.name=v});
 if(t.snd)o.push({k:'snd',n:t.snd.name,sz:t.snd.src.length*.75,ok:true,ti,rm:()=>{t.snd=null}});
 t.models.forEach((m,mi)=>{if(m.kind==='glb')o.push({k:'glb',n:m.name,sz:m.glb?m.glb.length*.75:0,ok:!!m.glb,ti,mi,ren:v=>m.name=v})})});return o}
function draw(){cur=assets().filter(a=>(flt==='all'||a.k===flt)&&(!q||a.n.toLowerCase().includes(q.toLowerCase())));const all=assets(),tot=all.reduce((s,a)=>s+a.sz,0),miss=all.filter(a=>!a.ok).length;
 C.innerHTML=`<div class="dc"><div class="dh"><b>Recursos del proyecto</b><button class="mini" id="rx">Cerrar</button></div><div class="rf">${[['all','Todos'],['img','Imágenes'],['glb','Modelos'],['snd','Sonidos']].map(([k,l])=>`<button class="mini ${flt===k?'sel':''}" data-f="${k}">${l}</button>`).join('')}<input id="rq" type="search" placeholder="Buscar recurso" value="${esc(q)}"></div>`
 +(cur.length?cur.map((a,i)=>`<div class="ar"><div class="th" ${a.th?`style="background-image:url('${a.th}')"`:''}>${a.th?'':IT[a.k]}</div><div>${a.ren?`<input data-r="${i}" value="${esc(a.n)}" aria-label="Nombre">`:`<b style="padding-left:8px">${esc(a.n)}</b>`}<small>${TY[a.k]} · ${mb(a.sz)} · <span class="${a.ok?'ok':'no'}">${a.ok?'Disponible':'Falta el archivo'}</span></small></div><button class="mini" data-g="${i}">Ir al objeto</button>${a.rm?`<button class="mini" data-d="${i}">Quitar</button>`:'<span></span>'}</div>`).join(''):'<p class="msg">No hay recursos que coincidan.</p>')
 +`<p class="msg" style="margin-top:10px">${all.length} recursos · ${mb(tot)} en total${miss?` · <span class="no">${miss} con archivo faltante</span>`:''}</p></div>`;const r=$('rq');if(r&&document.activeElement===document.body&&q){r.focus();r.setSelectionRange(q.length,q.length)}}
$('evb').insertAdjacentHTML('beforebegin','<button class="mini" id="rcb" title="Recursos: imágenes, modelos y sonidos del proyecto"><svg class="ic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/></svg><span>Recursos</span></button>');
$('rcb').onclick=()=>{draw();C.hidden=false};
C.onclick=e=>{if(e.target===C||e.target.id==='rx'){C.hidden=true;return}const f=e.target.closest('[data-f]'),g=e.target.closest('[data-g]'),d=e.target.closest('[data-d]');
 if(f){flt=f.dataset.f;draw()}else if(g){const a=cur[+g.dataset.g];C.hidden=true;select(a.ti,a.mi==null?-1:a.mi)}else if(d){cur[+d.dataset.d].rm();renderR();draw()}};
C.addEventListener('input',e=>{if(e.target.id==='rq'){q=e.target.value;draw()}});
C.addEventListener('change',e=>{const i=e.target.dataset.r;if(i==null)return;cur[+i].ren(e.target.value||'Sin nombre');renderL();renderR()});
addEventListener('keydown',e=>{if(e.key==='Escape')C.hidden=true});
/* ---- paquete ZIP ---- */
document.head.appendChild(Object.assign(document.createElement('script'),{crossOrigin:'anonymous',src:'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js'}));
const slug=s=>(s||'proyecto').trim().replace(/[^\w\-]+/g,'-').replace(/^-|-$/g,'')||'proyecto',ext=u=>({'image/png':'png','image/jpeg':'jpg','image/webp':'webp','audio/mpeg':'mp3','audio/wav':'wav','audio/ogg':'ogg','audio/x-wav':'wav'})[(u.match(/^data:([^;,]+)/)||[])[1]]||'bin',raw=u=>u.startsWith('data:')?u.split(',')[1]:u;
function projData(){const s=A.snap(),o=JSON.parse(s),ids=new Set(o.t.map(t=>String(t.id))),mids=new Set(o.t.flatMap(t=>t.m.map(m=>String(m.id)))),imgs={},glbs={};
 for(const k in A.TG)if(ids.has(k)){const t=A.TG[k];imgs[k]={src:t.img.src,thumb:t.thumb,aspect:t.aspect,snd:t.snd||null}}for(const k in A.GL)if(mids.has(k))glbs[k]=A.GL[k];return JSON.stringify({format:'ancla3d',v:1,saved:Date.now(),s,imgs,glbs})}
async function dl(blob,fn){const d=window.claude&&await window.claude.use('downloads');if(d)await d.save({filename:fn,data:blob});else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=fn;a.click()}}
window.projData=projData;const LEEME=n=>`PAQUETE WEBAR · ${n}
=================================

CONTENIDO
- index.html ........ la experiencia final, lista para publicar
- lib/ .............. librerías A-Frame y MindAR (obligatorias: súbelas junto a index.html)
- proyecto/ ......... el proyecto editable (.ancla3d.json): ábrelo en el editor con Archivo > Abrir archivo de proyecto
- assets/ ........... imágenes objetivo, modelos y sonidos por separado (referencia y respaldo)

CÓMO PUBLICARLA
1. Sube index.html y la carpeta lib/ (juntas, sin cambiar sus nombres) a un hosting con HTTPS (Netlify Drop, Vercel, GitHub Pages o Firebase Hosting).
   La cámara del celular SOLO funciona en páginas https:// (o en localhost).
2. Abre la dirección en el celular y acepta el permiso de la cámara.
3. Apunta la cámara a la imagen objetivo (carpeta assets/imagenes), impresa o en otra pantalla.

PRUEBA LOCAL
- En esta carpeta ejecuta: python -m http.server 8080
- Abre http://localhost:8080 en el mismo equipo (para probar en celular necesitas HTTPS).

NOTAS
- Las librerías (A-Frame 1.4.2 y MindAR 1.2.5, licencia MIT) van incluidas en lib/: no depende de ningún sitio externo.
- Usa imágenes objetivo con buen detalle y contraste, y modelos de menos de 5 MB para móviles.
`;
window.zipExport=async()=>{try{if(!window.JSZip){st('No se pudo cargar el compresor ZIP. Revisa tu conexión e inténtalo de nuevo.');return}
 if(!P.targets.length){st('Añade al menos una imagen objetivo antes de exportar.');return}
 const miss=[];P.targets.forEach(t=>t.models.forEach(m=>{if(m.kind==='glb'&&!m.glb)miss.push(`«${m.name}» no tiene archivo de modelo.`)}));const er=(window.diag?diag():[]).filter(x=>x.lvl==='e');
 if(miss.length||er.length){st('No se puede exportar: '+(miss[0]||er[0].msg));return}
 st('Preparando el paquete… compilar las imágenes puede tardar un poco.');
 const html=await Promise.race([new Promise(r=>{window.__cap=bl=>r(bl);window.__local=true;$('exp').click()}),new Promise((_,j)=>setTimeout(()=>j(new Error('tiempo')),120000))]);window.__cap=null;window.__local=false;
 const n=slug(P.name),z=new JSZip();z.file('index.html',html);z.file('LEEME.txt',LEEME(P.name));z.folder('proyecto').file(n+'.ancla3d.json',projData());
 const lb=z.folder('lib');lb.file('aframe.min.js',await libFile('af'));lb.file('mindar-image-aframe.prod.js',await libFile('ma'));const im=z.folder('assets/imagenes'),md=z.folder('assets/modelos'),sn=z.folder('assets/sonidos');
 P.targets.forEach((t,i)=>{const nm=String(i+1).padStart(2,'0')+'-'+slug(t.name);if(t.img.src.startsWith('data:'))im.file(nm+'.'+ext(t.img.src),raw(t.img.src),{base64:true});if(t.snd)sn.file(nm+'-'+slug(t.snd.name).replace(/\.\w+$/,'')+'.'+ext(t.snd.src),raw(t.snd.src),{base64:true});
  t.models.forEach(m=>{if(m.kind==='glb'&&m.glb)md.file(nm+'-'+slug(m.name)+'.glb',raw(m.glb),{base64:true})})});
 const out=await z.generateAsync({type:'blob',compression:'DEFLATE'}),fn=n+'-paquete.zip';await dl(out,fn);st(`Paquete listo: ${fn} (${(out.size/1048576).toFixed(1)} MB)`)}
 catch(e){window.__cap=null;window.__local=false;st(e&&e.code==='declined'?'Descarga cancelada.':'No se pudo crear el paquete ('+((e&&e.message)||'error')+').')}};
$('shr').querySelector('.dc').insertAdjacentHTML('beforeend','<div class="sc"><span class="bi"><svg class="ic" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8v13H3V8M1 3h22v5H1zM10 12h4"/></svg></span><div><b>Paquete para publicar (ZIP)</b><p>La página lista para subir a un hosting, el proyecto editable, los recursos por separado e instrucciones. Valida el proyecto antes de exportar.</p></div><button class="mini sel" data-z="1">Crear ZIP</button></div>');
$('shr').addEventListener('click',e=>{if(e.target.closest('[data-z]')){$('shr').hidden=true;zipExport()}});
})();
