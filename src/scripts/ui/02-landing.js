/* ===== Ancla 3D: página de bienvenida (conecta con las funciones reales del editor) ===== */
(()=>{
const L=document.getElementById('landing');if(!L)return;
const $=id=>document.getElementById(id),body=document.body;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const waitFor=async(fn,ms=4000)=>{const t=Date.now();while(Date.now()-t<ms){if(fn())return true;await sleep(60)}return false};
let inEditor=false,seenTour=false;
/* history puede fallar en iframes aislados: nunca debe impedir la navegación */
const route=(u)=>{try{history.pushState(null,'',u)}catch(_){}};
try{seenTour=!!localStorage.getItem('ancla-tour')}catch(_){}

/* logotipo: reutiliza el del editor */
const eLogo=document.querySelector('.tb .logo img'),lImg=$('ln-logo-img');
if(eLogo&&lImg)lImg.src=eLogo.src;

/* ---- entrar / volver ---- */
function enterEditor(after){
 if(inEditor){after&&after();return}
 inEditor=true;L.classList.add('ln-out');body.classList.remove('landing-on');
 try{window.enter&&window.enter()}catch(_){}
 const app=$('app');app&&app.classList.add('in');
 if(location.hash!=='#editor')route('#editor');
 setTimeout(()=>{L.hidden=true;L.classList.remove('ln-out');dispatchEvent(new Event('resize'));after&&after()},430)}
function showLanding(push){
 if(!inEditor&&!L.hidden)return;
 inEditor=false;L.hidden=false;L.classList.add('ln-pre');body.classList.add('landing-on');L.scrollTop=0;
 if(push)route(location.pathname+location.search);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{L.classList.remove('ln-pre');L.focus({preventScroll:true})}));
 checkResume()}
addEventListener('popstate',()=>{location.hash==='#editor'?enterEditor():showLanding(false)});

/* ---- acciones reales del editor ---- */
/* si hay un proyecto pendiente de recuperar, se carga primero para no perderlo */
async function keepPending(){const rb=$('rb');if(!rb)return;rb.click();await waitFor(()=>!$('rb'),5000)}
const actions={
 start:()=>{enterEditor(()=>askTour())},
 new:async()=>{await keepPending();if(window.openDash){await window.openDash();const dn=$('dn');dn&&dn.click();await sleep(180)}enterEditor(()=>askTour())},
 projects:async()=>{await keepPending();enterEditor(()=>window.openDash&&window.openDash())},
 file:async()=>{await keepPending();const fp=$('fp');if(!fp||!window.pickProj){enterEditor();return}
  fp.addEventListener('change',()=>enterEditor(),{once:true});window.pickProj()},
 demo:async()=>{await keepPending();let o;try{o=JSON.parse($('ln-demo').textContent)}catch(_){window.proToast&&proToast('No se pudo preparar la demostración.','warn');return}
  enterEditor(()=>{window.importProj&&window.importProj(new File([JSON.stringify(o)],'demostracion.ancla3d.json',{type:'application/json'}))})},
 tour:()=>{enterEditor(()=>{const hp=$('hp');hp&&hp.click()})}};
L.addEventListener('click',e=>{
 const a=e.target.closest('[data-act]');if(a){e.preventDefault();a.disabled=true;Promise.resolve(actions[a.dataset.act]&&actions[a.dataset.act]()).finally(()=>setTimeout(()=>{a.disabled=false},800));return}
 const g=e.target.closest('[data-go]');if(g){e.preventDefault();const t=L.querySelector(g.dataset.go);t&&t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});$('ln-links').classList.remove('open');$('ln-burger').setAttribute('aria-expanded','false')}});
/* el logotipo del editor lleva de vuelta a la bienvenida */
const tl=document.querySelector('.tb .logo');
if(tl){tl.setAttribute('role','link');tl.setAttribute('tabindex','0');tl.setAttribute('aria-label','Volver a la página de bienvenida');tl.dataset.tip='Volver a la bienvenida';
 const back=e=>{if(e.type==='keydown'&&e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();showLanding(true)};tl.addEventListener('click',back);tl.addEventListener('keydown',back)}

/* ---- continuar proyecto reciente ---- */
function checkResume(){
 const btn=$('ln-resume');if(!btn)return;btn.hidden=true;let n=0;
 const t=setInterval(()=>{const rb=$('rb');n++;
  if(rb){clearInterval(t);const m=rb.textContent.match(/«(.+?)»/);btn.lastElementChild.textContent='Continuar «'+(m?m[1]:'tu proyecto')+'»';btn.hidden=false;btn.onclick=()=>{btn.hidden=true;rb.click();enterEditor()}}
  else if(n>16||inEditor)clearInterval(t)},300)}
checkResume();

/* ---- aviso opcional del recorrido ---- */
function askTour(){
 if(seenTour||$('tourask'))return;
 const d=document.createElement('div');d.id='tourask';d.setAttribute('role','dialog');d.setAttribute('aria-label','Recorrido opcional');
 d.innerHTML='<b>¿Quieres un recorrido?</b><p>Dos minutos para conocer cada zona del editor. Puedes verlo luego desde «Ayuda».</p><div><button class="mini" id="ta-no">Ahora no</button><button class="mini sel" id="ta-yes">Ver recorrido</button></div>';
 document.body.appendChild(d);
 const close=()=>{d.remove();seenTour=true;try{localStorage.setItem('ancla-tour','1')}catch(_){}};
 d.querySelector('#ta-no').onclick=close;d.querySelector('#ta-yes').onclick=()=>{d.remove();const hp=$('hp');hp&&hp.click()};
 setTimeout(()=>{if(d.isConnected)d.remove()},14000)}

/* ---- barra de navegación: estado y sección activa ---- */
const nav=$('ln-nav'),links=[...L.querySelectorAll('.ln-links a')];
L.addEventListener('scroll',()=>nav.classList.toggle('ln-scrolled',L.scrollTop>8),{passive:true});
$('ln-burger').onclick=()=>{const o=$('ln-links').classList.toggle('open');$('ln-burger').setAttribute('aria-expanded',String(o))};
if('IntersectionObserver'in window){
 const ids=['#ln-inicio','#ln-como','#ln-car','#ln-start','#ln-tutorial'];
 const so=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){const id='#'+en.target.id;links.forEach(a=>a.classList.toggle('on',a.dataset.go===id))}}),{root:L,rootMargin:'-45% 0px -50% 0px'});
 ids.forEach(s=>{const e=L.querySelector(s);e&&so.observe(e)});
 const ro=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('ln-in');ro.unobserve(en.target)}}),{root:L,threshold:.14});
 L.querySelectorAll('.ln-rv').forEach(e=>ro.observe(e))}
else L.querySelectorAll('.ln-rv').forEach(e=>e.classList.add('ln-in'));

/* ---- maqueta del editor: recorre las zonas ---- */
const mini=$('ln-mini'),lab=$('ln-mlabel'),zb=[...L.querySelectorAll('#ln-zlist button')];
const names=['Visor central','Recursos e imágenes','Jerarquía de la escena','Inspector de propiedades','Herramientas','Línea de tiempo y animaciones'];
let zi=0,zt=0,hold=false;
function setZ(i){zi=i;mini.dataset.z=i;lab.textContent=names[i];zb.forEach((b,k)=>b.classList.toggle('on',k===i))}
function loopZ(){clearInterval(zt);zt=setInterval(()=>{if(!hold&&!L.hidden)setZ((zi+1)%names.length)},2400)}
zb.forEach(b=>{b.addEventListener('click',()=>{setZ(+b.dataset.z);hold=true;clearTimeout(loopZ.t);loopZ.t=setTimeout(()=>{hold=false},9000)});b.addEventListener('mouseenter',()=>{setZ(+b.dataset.z);hold=true});b.addEventListener('mouseleave',()=>{hold=false})});
setZ(0);loopZ();

/* ---- movimiento creativo: paralaje del visor, foco en tarjetas, progreso de lectura ---- */
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const hero=L.querySelector('.ln-hero'),vis=$('ln-vis'),rx=$('ln-rx'),ry=$('ln-ry'),rz=$('ln-rz');
let tx=0,ty=0,cx=0,cy=0,pr=0;
function loop(){pr=0;cx+=(tx-cx)*.12;cy+=(ty-cy)*.12;
 vis.style.setProperty('--mx',cx.toFixed(3));vis.style.setProperty('--my',cy.toFixed(3));
 rx.textContent=(cx*.8).toFixed(2);ry.textContent=(.05-cy*.3).toFixed(2);rz.textContent=(cy*.8).toFixed(2);
 if(Math.abs(tx-cx)>.002||Math.abs(ty-cy)>.002)pr=requestAnimationFrame(loop)}
if(hero&&vis&&!reduce){
 hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*2;ty=((e.clientY-r.top)/r.height-.5)*2;
  hero.style.setProperty('--px',(e.clientX-r.left)+'px');hero.style.setProperty('--py',(e.clientY-r.top)+'px');pr||(pr=requestAnimationFrame(loop))},{passive:true});
 hero.addEventListener('pointerleave',()=>{tx=0;ty=0;pr||(pr=requestAnimationFrame(loop))})}
L.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.ln-card,.ln-acc,.ln-step');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--x',(e.clientX-r.left)+'px');c.style.setProperty('--y',(e.clientY-r.top)+'px')},{passive:true});
let sp=0;
L.addEventListener('scroll',()=>{if(sp)return;sp=requestAnimationFrame(()=>{sp=0;const m=L.scrollHeight-L.clientHeight;nav.style.setProperty('--prog',m>0?(L.scrollTop/m).toFixed(4):0);if(vis&&!reduce)vis.style.setProperty('--sy',Math.min(L.scrollTop,900))})},{passive:true});

/* ---- botón de tema: reutiliza el selector de tema del editor (misma preferencia guardada) ---- */
const tb=$('ln-theme'),root=document.documentElement;
const syncTheme=()=>{const light=root.dataset.th==='light';tb.setAttribute('aria-label',light?'Cambiar a modo oscuro':'Cambiar a modo claro');tb.dataset.tip=light?'Modo oscuro':'Modo claro'};
tb.addEventListener('click',()=>{const b=$('th');if(b)b.click();else{root.dataset.th=root.dataset.th==='light'?'dark':'light'}syncTheme()});
new MutationObserver(syncTheme).observe(root,{attributes:true,attributeFilter:['data-th']});syncTheme();

/* ---- arranque: ruta directa al editor (#editor) o bienvenida ---- */
if(location.hash==='#editor'){inEditor=true;L.hidden=true;body.classList.remove('landing-on');setTimeout(()=>{try{window.enter&&window.enter()}catch(_){}},0)}
else setTimeout(()=>L.focus({preventScroll:true}),50);
})();
