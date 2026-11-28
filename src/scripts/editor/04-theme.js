/* Cambio entre tema claro y oscuro (se recuerda en el navegador). */
(()=>{const H=document.documentElement;let th='dark';try{th=localStorage.getItem('ancla-th')||'dark'}catch(_){}
const set=v=>{th=v;H.dataset.th=v;try{localStorage.setItem('ancla-th',v)}catch(_){}$('th').textContent=v==='dark'?'☀ Tema claro':'☾ Tema oscuro'};
$('exp').insertAdjacentHTML('beforebegin','<button class="mini" id="th" title="Cambiar entre tema claro y oscuro"></button>');$('th').onclick=()=>set(th==='dark'?'light':'dark');set(th)})();