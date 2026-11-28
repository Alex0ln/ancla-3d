/* ===== Ancla 3D v8: jerarquía visual más sobria y profesional ===== */
(()=>{
const $=id=>document.getElementById(id);
const S=(p,s=16)=>`<svg class="ic" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const sep=c=>{const i=document.createElement('i');i.className=c;i.setAttribute('aria-hidden','true');return i};

/* línea de tiempo: grupos separados y acciones secundarias como iconos */
const tlh=document.querySelector('.tlh');
if(tlh&&!tlh.dataset.v8){tlh.dataset.v8=1;
 ['tt','tv','tg','tnk','tcl'].forEach(id=>{const e=$(id);if(e)e.after(sep('tl-sep'))});
 const tdl=$('td')&&$('td').closest('label');if(tdl)tdl.classList.add('tl-dur');
 const ico=(id,p,tip)=>{const b=$(id);if(!b)return;b.innerHTML=S(p);b.dataset.tip=tip;b.removeAttribute('title');b.setAttribute('aria-label',tip.replace(/\s*\(.*\)$/,''));b.classList.add('tl-ic')};
 ico('tx','<path d="M12 3 21 12 12 21 3 12Z"/><path d="M8.5 12h7"/>','Quitar el keyframe seleccionado');
 ico('tcl','<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v5M14 11v5"/>','Borrar toda la animación del modelo');
 ['tpk','tnk','ts'].forEach(id=>{const b=$(id);if(b)b.classList.add('tl-ic')})}

/* barra de vistas: el imán es un interruptor, las vistas un control segmentado */
const vsn=$('vsn');if(vsn&&!vsn.nextElementSibling?.classList.contains('vw-sep'))vsn.after(sep('vw-sep'));

/* añadir primitivas: mosaicos con la forma de cada objeto */
const PR={knot:'<path d="M12 12c-2-2.6-3.6-4-5.4-4a4 4 0 0 0 0 8c1.8 0 3.4-1.4 5.4-4Zm0 0c2 2.6 3.6 4 5.4 4a4 4 0 0 0 0-8c-1.8 0-3.4 1.4-5.4 4Z"/>',
 box:'<path d="M12 3 20 7.5v9L12 21l-8-4.5v-9Z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>',
 cone:'<path d="M12 3 5 17.5"/><path d="M12 3l7 14.5"/><ellipse cx="12" cy="17.5" rx="7" ry="2.6"/>',
 sphere:'<circle cx="12" cy="12" r="8.5"/><ellipse cx="12" cy="12" rx="8.5" ry="3.2"/><path d="M12 3.5c-2.4 2.3-3.4 5.2-3.4 8.5s1 6.2 3.4 8.5" opacity=".55"/>',
 text:'<path d="M5 6V4.5h14V6"/><path d="M12 4.5v15"/><path d="M9 19.5h6"/>'};
function decoL(){const mb=document.querySelector('#L .mb');if(!mb)return;mb.classList.add('prim');
 mb.querySelectorAll('button[data-k]').forEach(b=>{if(b.dataset.v8)return;const p=PR[b.dataset.k];if(!p)return;b.dataset.v8=1;const t=b.textContent.replace(/[＋+]/g,'').trim();
  b.innerHTML=S(p,22)+`<span>${t.replace(/\s*3D$/,'')}</span>`;b.dataset.tip='Añadir '+t.toLowerCase();b.setAttribute('aria-label','Añadir '+t.toLowerCase())})}
const L=$('L');if(L){new MutationObserver(decoL).observe(L,{childList:true,subtree:true});decoL()}

/* página de inicio: etiquetas del visor en español y sin aspecto de terminal */
document.querySelectorAll('.ln-tag text').forEach(t=>{if(t.textContent.trim()==='Image target')t.textContent='Imagen objetivo'});
})();

