/* Compartir: descargar y abrir proyectos (.ancla3d). */
(()=>{
const A=window.AN,IC={move:'<path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20"/>',rotate:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',scale:'<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
copy:'<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',trash:'<path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',x:'<path d="M18 6L6 18M6 6l12 12"/>',
undo:'<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>',redo:'<path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13"/>',
save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',play:'<polygon fill="currentColor" points="7 4 20 12 7 20 7 4"/>',pause:'<rect fill="currentColor" x="14" y="4" width="4" height="16" rx="1"/><rect fill="currentColor" x="6" y="4" width="4" height="16" rx="1"/>',stop:'<rect fill="currentColor" width="12" height="12" x="6" y="6" rx="2"/>',
eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',eyeoff:'<path d="M9.9 4.2A10 10 0 0 1 12 4c6.5 0 10 8 10 8a17 17 0 0 1-2.2 3.2M6.6 6.6C3.5 8.4 2 12 2 12s3.5 8 10 8a9.7 9.7 0 0 0 5.4-1.6M2 2l20 20"/>',
lock:'<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',plus:'<path d="M12 5v14M5 12h14"/>',
diamond:'<path d="M12 2l10 10-10 10L2 12z"/>',grid:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',help:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.7-.9L9.6 3.9A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',alert:'<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/>',
prev:'<path d="M19 20L9 12l10-8zM5 19V5"/>',next:'<path d="M5 4l10 8-10 8zM19 5v14"/>',repeat:'<path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',rec:'<circle fill="currentColor" cx="12" cy="12" r="6"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/>'};
const S=(n,s=18)=>`<svg class="ic" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
const put=(el,n,l,s)=>{if(el)el.innerHTML=S(n,s)+(l?`<span>${l}</span>`:'')},pre=(el,n)=>{if(el&&!el.querySelector('.ic'))el.insertAdjacentHTML('afterbegin',S(n))};
/* ---- compartir: descargar y abrir proyecto ---- */
async function dl(blob,fn){const d=window.claude&&await window.claude.use('downloads');if(d)await d.save({filename:fn,data:blob});else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=fn;a.click()}}
window.exportProj=async()=>{try{const s=A.snap(),o=JSON.parse(s),ids=new Set(o.t.map(t=>String(t.id))),mids=new Set(o.t.flatMap(t=>t.m.map(m=>String(m.id)))),imgs={},glbs={};
 for(const k in A.TG)if(ids.has(k)){const t=A.TG[k];imgs[k]={src:t.img.src,thumb:t.thumb,aspect:t.aspect,snd:t.snd||null}}for(const k in A.GL)if(mids.has(k))glbs[k]=A.GL[k];
 const blob=new Blob([JSON.stringify({format:'ancla3d',v:1,saved:Date.now(),s,imgs,glbs})],{type:'application/json'}),fn=(P.name.trim().replace(/[^\w\-]+/g,'-')||'proyecto-ar')+'.ancla3d.json';
 await dl(blob,fn);st(`Proyecto descargado: ${fn} (${(blob.size/1048576).toFixed(1)} MB)`)}catch(e){st(e&&e.code==='declined'?'Descarga cancelada.':'No se pudo descargar el proyecto.')}};
window.importProj=async f=>{try{if(f.size>80e6){st('El archivo pesa más de 80 MB y no se puede abrir.');return}const o=JSON.parse(await f.text());if(o.format!=='ancla3d'||!o.s||!o.imgs)throw 0;window.sanitizeProj(o);const n=JSON.parse(o.s).n;await A.save(true);window.newPid&&newPid();A.VER.length=0;const rn=$('rn');rn&&rn.click();
 await A.load({s:o.s,imgs:o.imgs,glbs:o.glbs||{},v:[]});await A.save(true);st('Proyecto abierto: '+n)}catch(e){st('Ese archivo no es un proyecto válido de Ancla 3D.')}};
document.body.insertAdjacentHTML('beforeend','<input type="file" id="fp" accept=".json,.ancla3d,application/json" hidden>');
window.pickProj=()=>$('fp').click();$('fp').onchange=e=>{const f=e.target.files[0];e.target.value='';f&&importProj(f)};
$('exp').insertAdjacentHTML('beforebegin','<button class="mini" id="shb" title="Compartir tu trabajo">Compartir</button>');
const M=document.createElement('div');M.id='shr';M.hidden=true;document.body.appendChild(M);
M.innerHTML=`<div class="dc"><div class="dh"><b>Compartir proyecto</b><button class="mini" id="shx">Cerrar</button></div>
<div class="sc"><span class="bi">${S('download',22)}</span><div><b>Descargar proyecto</b><p>Archivo .ancla3d.json con todo lo hecho hasta ahora (imágenes, modelos, animaciones y sonidos). Envíalo a quien quieras para que lo siga editando.</p></div><button class="mini sel" data-a="dl">Descargar</button></div>
<div class="sc"><span class="bi">${S('upload',22)}</span><div><b>Abrir un proyecto</b><p>Elige un archivo .ancla3d.json recibido o arrástralo al visor. Se abre como un proyecto nuevo, sin borrar los tuyos.</p></div><button class="mini" data-a="op">Abrir archivo</button></div>
<div class="sc"><span class="bi">${S('globe',22)}</span><div><b>Exportar experiencia web</b><p>Genera la página final en HTML para el público: se abre en el celular y reconoce la imagen con la cámara.</p></div><button class="mini" data-a="wb">Exportar</button></div></div>`;
$('shb').onclick=()=>{M.hidden=false};
M.onclick=e=>{if(e.target===M||e.target.id==='shx'){M.hidden=true;return}const a=e.target.closest('[data-a]');if(!a)return;M.hidden=true;({dl:()=>exportProj(),op:()=>pickProj(),wb:()=>$('exp').click()})[a.dataset.a]()};
addEventListener('keydown',e=>{if(e.key==='Escape')M.hidden=true});
/* ---- iconos ---- */
put(document.querySelector('[data-md=move]'),'move');put(document.querySelector('[data-md=rotate]'),'rotate');put(document.querySelector('[data-md=scale]'),'scale');put($('bd'),'copy');put($('bx'),'trash');
put($('un'),'undo','Deshacer');put($('re'),'redo','Rehacer');put($('sa'),'save','Guardar');put($('fm'),'folder','Archivo');put($('hp'),'help','Ayuda');pre($('exp'),'globe');put($('shb'),'share','Compartir');
put($('vsn'),'grid','Imán');put($('fab'),'plus',null,24);put($('tk'),'diamond','Keyframe');put($('tar'),'rec','Auto-key');put($('tpk'),'prev');put($('tnk'),'next');put($('tlp'),'repeat','Repetir');put($('ts'),'stop',null,16);
const swap=(el,f)=>{const g=()=>{if(el.querySelector('.ic'))return;f(el.textContent.trim())};new MutationObserver(g).observe(el,{childList:true});g()};
swap($('tp'),t=>put($('tp'),/⏸/.test(t)?'pause':'play',null,16));
swap($('th'),t=>put($('th'),/☀/.test(t)?'sun':'moon',/☀/.test(t)?'Tema claro':'Tema oscuro'));
swap($('cb'),t=>{const c=/🔴/.test(t)?'err':/🟡/.test(t)?'warn':'ok';$('cb').className='mini '+c;put($('cb'),'alert',t.replace(/^[^\wÁ-ú]+\s*/,'')||'Consola')});
const fixL=()=>document.querySelectorAll('#L .node button').forEach(b=>{if(b.querySelector('.ic'))return;const t=b.textContent.trim();
 if(b.dataset.eye!=null)put(b,t==='🙈'?'eyeoff':'eye',null,15);else if(b.dataset.lock!=null)put(b,t==='🔒'?'lock':'unlock',null,15);else if(b.classList.contains('x'))put(b,'x',null,14)});
new MutationObserver(fixL).observe($('L'),{childList:true,subtree:true});fixL();
})();
