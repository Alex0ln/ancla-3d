/* Fondo y entorno del visor según el tema. */
(()=>{
const H=document.documentElement;
const env=()=>{const d=H.dataset.th!=='light';try{sc.setAttribute('background','color',d?'#141416':'#f1f1f2');const g=$('grid').getObject3D('g');if(g&&g.material.map){const cv=g.material.map.image,x=cv.getContext('2d');x.clearRect(0,0,128,128);x.strokeStyle=d?'rgba(255,255,255,.16)':'rgba(0,0,0,.2)';x.lineWidth=3;x.strokeRect(0,0,128,128);g.material.map.needsUpdate=true}}catch(_){}};
new MutationObserver(env).observe(H,{attributes:true,attributeFilter:['data-th']});env();[400,1200,2500].forEach(t=>setTimeout(env,t));sc.addEventListener('loaded',()=>setTimeout(env,200));
const oR=renderR;renderR=()=>{oR();const R=$('R'),hs=[...R.querySelectorAll('h3')];if(hs.length<2)return;
 const defs=[['Objeto',null],['Material',/Material|Apariencia/],['Animación',/Animaci/],['Interacción',/Puntos|tocar/],['Escena',/Iluminaci/]];
 const b=defs.map(([l,re])=>{const h=re?hs.find(x=>re.test(x.textContent)):hs[0];return h?`<button data-tab="${hs.indexOf(h)}" class="${l==='Objeto'?'on':''}">${l}</button>`:''}).join('');
 R.insertAdjacentHTML('afterbegin',`<div class="tabs">${b}</div>`)};
$('R').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(!b)return;const h=$('R').querySelectorAll('h3')[+b.dataset.tab];if(!h)return;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));h.scrollIntoView({behavior:'smooth',block:'start'})});
renderR();
})();
