/* Pantalla de inicio de la experiencia exportada (botón de comenzar y modo demostración). Se copia en la página exportada. */
(()=>{const $=id=>document.getElementById(id);
const go=$('go'),dm=$('demo'),gl=$('gol'),sb=$('spb'),msg=$('msg');
if(typeof AFRAME==='undefined'){msg.textContent='No se pudieron cargar las librerias. Revisa tu conexion a internet y recarga la pagina.';sb.hidden=true;gl.textContent='No disponible';return}
go.disabled=false;dm.disabled=false;gl.textContent='Iniciar realidad aumentada';sb.hidden=true;
const ld=$('load'),bar=$('ldb'),pct=$('ldp'),ttl=$('ldt');let t=0,p=0;
const step=()=>{p+=(92-p)*.045;const v=Math.round(p);bar.style.width=p.toFixed(1)+'%';pct.textContent=v+'%';ttl.textContent=v<35?'Iniciando cámara…':v<75?'Preparando imágenes objetivo…':'Casi listo…'};
new MutationObserver(()=>{if(!ld.hidden){clearInterval(t);p=4;step();t=setInterval(step,140)}else{clearInterval(t);bar.style.width='100%';pct.textContent='100%'}}).observe(ld,{attributes:true,attributeFilter:['hidden']});
})();
