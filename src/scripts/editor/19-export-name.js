/* Exportar: pregunta cómo se llamará el archivo HTML (por defecto, el nombre del proyecto). */
function askHtmlName(){return new Promise(res=>{
 const clean=v=>String(v||'').trim().replace(/\.html?$/i,'').replace(/[\\/:*?"<>|\s]+/g,'-').replace(/^-+|-+$/g,'');
 const def=window.__htmlName||clean(P.name)||'proyecto-ar';
 const o=document.createElement('div');o.className='xn';
 o.innerHTML=`<div class="xn-c" role="dialog" aria-modal="true" aria-labelledby="xn-t"><b id="xn-t">Nombre del archivo HTML</b><p>Así se llamará la página que se descargue. Puedes cambiarlo antes de exportar.</p><div class="xn-r"><input id="xn-i" value="${esc(def)}" spellcheck="false" aria-label="Nombre del archivo"><span>.html</span></div><div class="xn-b"><button class="mini" id="xn-x">Cancelar</button><button class="mini sel" id="xn-ok">Exportar</button></div></div>`;
 document.body.appendChild(o);const i=o.querySelector('#xn-i');i.focus();i.select();
 const end=v=>{o.remove();res(v)};
 const ok=()=>{const n=clean(i.value);if(!n){i.focus();return}window.__htmlName=n;end(n+'.html')};
 o.querySelector('#xn-ok').onclick=ok;o.querySelector('#xn-x').onclick=()=>end(null);
 i.onkeydown=e=>{if(e.key==='Enter')ok();else if(e.key==='Escape')end(null)};
 o.addEventListener('pointerdown',e=>{if(e.target===o)end(null)})})}
