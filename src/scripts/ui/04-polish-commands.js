/* ===== Ancla 3D v6: rejilla nueva, cámara suave, captura, paleta de comandos, atajos y valores editables ===== */
(()=>{
const $=id=>document.getElementById(id),H=document.documentElement,vp=$('vp');if(!vp||!window.AFRAME)return;
const T=AFRAME.THREE,scn=()=>document.querySelector('#vp a-scene');
const SV=(p,s=16)=>`<svg class="ic" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I={
 focus:'<circle cx="12" cy="12" r="3"/><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/>',
 fit:'<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
 cam:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',key:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"/>',
 cube:'<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
 img:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3-3a2 2 0 0 0-3 0L6 21"/>',
 bolt:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',play:'<polygon points="7 4 20 12 7 20 7 4"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
 eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
 dot:'<circle cx="12" cy="12" r="2.5" fill="currentColor"/>'};
const toast=(m,k)=>{try{window.proToast?proToast(m,k):st(m)}catch(_){}};
const g=(n)=>{try{return eval(n)}catch(_){return undefined}};/* accede a variables globales del editor sin romper si faltan */

/* ---------- 1. Rejilla infinita con desvanecido y ejes ---------- */
let gridMat=null;
function gridTheme(){if(!gridMat)return;const d=H.dataset.th!=='light';gridMat.uniforms.uC.value.set(d?'#ffffff':'#1c1c22');gridMat.uniforms.uA.value=d?.15:.13}
function mkGrid(){const ge=$('grid');if(!ge||!ge.object3D)return false;const cur=ge.getObject3D('g');if(cur&&cur.userData.v6)return true;
 gridMat=new T.ShaderMaterial({transparent:true,depthWrite:false,extensions:{derivatives:true},
  uniforms:{uC:{value:new T.Color('#fff')},uA:{value:.15},uX:{value:new T.Color('#ef5350')},uZ:{value:new T.Color('#4d8dff')},uF:{value:9}},
  vertexShader:'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.0);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:`varying vec3 vW;uniform vec3 uC;uniform vec3 uX;uniform vec3 uZ;uniform float uA;uniform float uF;
float ln(vec2 p,float s){vec2 c=p/s;vec2 q=abs(fract(c-0.5)-0.5)/max(fwidth(c),vec2(1e-4));return 1.0-min(min(q.x,q.y),1.0);}
void main(){vec2 p=vW.xz;float a=ln(p,0.25)*0.45+ln(p,1.0);a=min(a,1.0);
float fade=1.0-smoothstep(uF*0.3,uF,length(p-cameraPosition.xz));
vec2 fw=max(fwidth(p),vec2(1e-4));float ax=1.0-min(abs(p.y)/(fw.y*1.4),1.0);float az=1.0-min(abs(p.x)/(fw.x*1.4),1.0);
vec3 col=uC;float al=a*uA;
if(ax>0.0){col=mix(col,uX,ax);al=max(al,ax*0.8);}if(az>0.0){col=mix(col,uZ,az);al=max(al,az*0.8);}
if(al*fade<0.003)discard;gl_FragColor=vec4(col,al*fade);}`});
 const m=new T.Mesh(new T.PlaneGeometry(80,80),gridMat);m.rotation.x=-Math.PI/2;m.position.y=-.003;m.userData.v6=1;m.renderOrder=-1;m.frustumCulled=false;
 m.onBeforeRender=()=>{const c=g('cam');gridMat.uniforms.uF.value=Math.max(6,(c?c.d:3)*5)};
 ge.setObject3D('g',m);gridTheme();return true}
const tryGrid=()=>{if(!mkGrid())setTimeout(tryGrid,400)};
const s0=scn();if(s0){s0.hasLoaded?setTimeout(tryGrid,350):s0.addEventListener('loaded',()=>setTimeout(tryGrid,350))}
[1500,3500].forEach(t=>setTimeout(tryGrid,t));
new MutationObserver(gridTheme).observe(H,{attributes:true,attributeFilter:['data-th']});
vp.insertAdjacentHTML('afterbegin','<div id="vig" aria-hidden="true"></div>');

/* ---------- 2. Cámara con transición suave + encuadrar todo ---------- */
let tw=0;
function tween(t1,d1,ms=420){const c=g('cam');if(!c)return;cancelAnimationFrame(tw);const t0=c.t.clone(),d0=c.d,a=performance.now(),e=x=>1-Math.pow(1-x,3);
 const step=n=>{const k=Math.min(1,(n-a)/ms),q=matchMedia('(prefers-reduced-motion:reduce)').matches?1:e(k);c.t.lerpVectors(t0,t1,q);c.d=d0+(d1-d0)*q;updCam();if(k<1)tw=requestAnimationFrame(step)};tw=requestAnimationFrame(step)}
if(typeof focusSel==='function'){const of=focusSel;focusSel=function(){const c=g('cam');if(!c)return of();const t0=c.t.clone(),d0=c.d;of();const t1=c.t.clone(),d1=c.d;c.t.copy(t0);c.d=d0;updCam();if(t1.distanceTo(t0)>1e-4||d1!==d0)tween(t1,d1)}}
function fitAll(){const P0=g('P');if(!P0||!P0.targets.length){toast('La escena está vacía: añade una imagen objetivo.','info');return}
 const b=new T.Box3();document.querySelectorAll('#world [data-img],#world [data-m]').forEach(e=>{if(e.object3D&&e.object3D.visible)b.expandByObject(e.object3D)});
 if(b.isEmpty())return;const c=b.getCenter(new T.Vector3()),s=b.getSize(new T.Vector3());tween(c,Math.min(20,Math.max(.9,Math.max(s.x,s.y*1.3,s.z)*1.25)))}
window.fitAll=fitAll;

/* ---------- 3. Captura del visor (PNG sin rejilla ni gizmo) ---------- */
async function capture(){const sc=scn();if(!sc||!sc.renderer||!sc.camera){toast('El visor aún no está listo.','warn');return}
 const hide=[$('gz'),$('grid')].map(e=>e&&e.object3D).filter(Boolean),pv=hide.map(o=>o.visible);hide.forEach(o=>o.visible=false);
 let url;try{sc.renderer.render(sc.object3D,sc.camera);url=sc.renderer.domElement.toDataURL('image/png')}finally{hide.forEach((o,i)=>o.visible=pv[i])}
 vp.classList.remove('flash');void vp.offsetWidth;vp.classList.add('flash');
 const bin=atob(url.split(',')[1]),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
 const blob=new Blob([u],{type:'image/png'}),P0=g('P')||{},fn=((P0.name||'escena').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().replace(/[^\w\-]+/g,'-').replace(/^-+|-+$/g,'')||'escena')+'-captura.png';
 try{const d=window.claude&&await window.claude.use('downloads');if(d)await d.save({filename:fn,data:blob});else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=fn;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
  toast('Captura guardada: '+fn)}catch(e){toast(e&&e.code==='declined'?'Captura cancelada.':'No se pudo guardar la captura.','warn')}}
window.captureView=capture;

/* ---------- 4. Controles de cámara: columna de iconos a la derecha ---------- */
const vz=document.querySelector('#vp .vtools[style]');
if(vz){vz.id='vz';const rv=$('rv'),zi=$('zi'),zo=$('zo');
 if(rv){rv.innerHTML=SV(I.focus,17);rv.removeAttribute('title');rv.dataset.tip='Enfocar selección (F)';rv.setAttribute('aria-label','Enfocar selección');rv.onclick=()=>focusSel()}
 const fz=d=>()=>{const c=g('cam');if(c)tween(c.t.clone(),Math.min(20,Math.max(.6,c.d*d)),220)};
 if(zi){zi.innerHTML=SV(I.plus,17);zi.setAttribute('aria-label','Acercar');zi.dataset.tip='Acercar vista';zi.onclick=fz(.78)}
 if(zo){zo.innerHTML=SV(I.minus,17);zo.setAttribute('aria-label','Alejar');zo.dataset.tip='Alejar vista';zo.onclick=fz(1.28)}
 vz.insertAdjacentHTML('beforeend',`<i class="vz-sep"></i><button class="mini" id="vfit" data-tip="Encuadrar toda la escena (Shift+F)" aria-label="Encuadrar toda la escena">${SV(I.fit,17)}</button><button class="mini" id="vcap" data-tip="Capturar imagen del visor (P)" aria-label="Capturar imagen">${SV(I.cam,17)}</button>`);
 vz.prepend(rv||'');$('vfit').onclick=fitAll;$('vcap').onclick=capture;
 vz.addEventListener('pointerdown',e=>e.stopPropagation())}

/* ---------- 5. Valores numéricos editables en el inspector ---------- */
const R=$('R');
if(R){R.addEventListener('click',e=>{const o=e.target.closest('.fld output');if(!o)return;e.preventDefault();if(o.querySelector('input'))return;const rg=o.parentElement.querySelector('input[type=range]');if(!rg)return;
 const w=o.offsetWidth,inp=document.createElement('input');inp.type='number';inp.step=rg.step||'any';inp.value=(+rg.value).toFixed(2).replace(/\.?0+$/,'')||'0';inp.className='fld-num';inp.style.width=Math.max(46,w)+'px';
 const prev=o.textContent;o.textContent='';o.appendChild(inp);inp.focus();inp.select();let done=false;
 const fin=ok=>{if(done)return;done=true;if(ok&&inp.value!==''&&isFinite(+inp.value)){rg.value=+inp.value;o.textContent=(+rg.value).toFixed(2);rg.dispatchEvent(new Event('input',{bubbles:true}));rg.dispatchEvent(new Event('change',{bubbles:true}))}else o.textContent=prev};
 inp.addEventListener('keydown',k=>{k.stopPropagation();if(k.key==='Enter'){k.preventDefault();fin(true)}else if(k.key==='Escape'){k.preventDefault();fin(false)}});inp.addEventListener('blur',()=>fin(true))});
 /* doble clic en el deslizador: vuelve al valor por defecto */
 const DEF={x:0,uy:0,uz:0,rx:0,ry:0,rz:0,s:.7,ex:1,ey:1,ez:1,sp:1,px:null,py:0,pz:0};
 R.addEventListener('dblclick',e=>{const rg=e.target.closest('.fld input[type=range]');if(!rg)return;const k=rg.dataset.k,v=DEF[k];if(v==null)return;rg.value=v;const o=rg.nextElementSibling;if(o)o.textContent=(+v).toFixed(2);rg.dispatchEvent(new Event('input',{bubbles:true}));rg.dispatchEvent(new Event('change',{bubbles:true}));toast('Valor restablecido','info')});
 const deco=()=>R.querySelectorAll('.fld output').forEach(o=>{if(!o.dataset.tip){o.dataset.tip='Clic para escribir un valor · doble clic en la barra para restablecer';o.tabIndex=0}});
 new MutationObserver(deco).observe(R,{childList:true,subtree:true});deco();
 R.addEventListener('keydown',e=>{const o=e.target.closest&&e.target.closest('.fld output');if(o&&(e.key==='Enter'||e.key===' ')){e.preventDefault();o.click()}})}

/* ---------- 6. Línea de tiempo inactiva sin selección ---------- */
if(typeof renderR==='function'){const oR=renderR;renderR=function(){oR.apply(this,arguments);const tl=$('tl');if(tl)tl.classList.toggle('nosel',!g('curM()'))};renderR()}

/* ---------- 7. Paleta de comandos (Ctrl+K) ---------- */
const clk=id=>()=>{const b=typeof id==='string'?($(id)||document.querySelector(id)):id;if(b&&!b.disabled)b.click()};
const ok=id=>()=>{const b=$(id);return !!b&&!b.disabled};
function cmds(){const L=[],add=(g0,l,run,o={})=>L.push(Object.assign({g:g0,l,run},o));const P0=g('P');
 if(P0)P0.targets.forEach((t,i)=>{add('Escena',t.name||'Imagen',()=>{select(i,-1);setTimeout(()=>focusSel(),60)},{ic:I.img,sub:'Imagen objetivo'});
  t.models.forEach((m,j)=>add('Escena',m.name||'Modelo',()=>{select(i,j);setTimeout(()=>focusSel(),60)},{ic:I.cube,sub:'en '+(t.name||'imagen')+(m.hid?' · oculto':'')}))});
 add('Añadir','Imagen objetivo',()=>{const f=$('f1');f&&f.click()},{ic:I.plus});
 add('Añadir','Modelo .glb',()=>{const f=$('f2');f?f.click():toast('Primero añade una imagen objetivo.','info')},{ic:I.plus,when:()=>!!$('f2')});
 document.querySelectorAll('#L [data-k]').forEach(b=>add('Añadir',b.textContent.replace(/[＋+]/g,'').trim(),clk(b),{ic:I.plus}));
 add('Herramientas','Mover',()=>setMode('move'),{k:'W',ic:I.bolt});add('Herramientas','Rotar',()=>setMode('rotate'),{k:'E',ic:I.bolt});add('Herramientas','Escalar',()=>setMode('scale'),{k:'R',ic:I.bolt});
 add('Vista','Enfocar selección',()=>focusSel(),{k:'F',ic:I.focus});add('Vista','Encuadrar toda la escena',fitAll,{k:'Shift F',ic:I.fit});
 add('Vista','Capturar imagen del visor',capture,{k:'P',ic:I.cam});
 document.querySelectorAll('#vws [data-vw]').forEach(b=>add('Vista','Vista '+b.textContent.trim().toLowerCase(),clk(b),{ic:I.eye}));
 if($('vsn'))add('Vista','Activar o desactivar imán (ajuste a cuadrícula)',clk('vsn'),{ic:I.dot});
 add('Edición','Deshacer',clk('un'),{k:'Ctrl Z',when:ok('un'),ic:I.edit});add('Edición','Rehacer',clk('re'),{k:'Ctrl Y',when:ok('re'),ic:I.edit});
 add('Edición','Guardar',clk('sa'),{k:'Ctrl S',when:ok('sa'),ic:I.file});
 add('Edición','Duplicar modelo',()=>window.dupM&&dupM(),{k:'Ctrl D',when:()=>!!g('curM()'),ic:I.edit});
 add('Edición','Eliminar modelo',()=>window.delM&&delM(),{k:'Supr',when:()=>!!g('curM()'),ic:I.edit});
 add('Edición','Renombrar selección',()=>{const i=R&&R.querySelector('.nm');i&&(i.focus(),i.select())},{when:()=>!!(R&&R.querySelector('.nm')),ic:I.edit});
 add('Animación','Reproducir / pausar',clk('tp'),{k:'Espacio',ic:I.play});add('Animación','Detener',clk('ts'),{ic:I.play});
 add('Animación','Añadir keyframe',clk('tk'),{k:'K',when:()=>!!g('curM()'),ic:I.play});
 add('Proyecto','Mis proyectos',()=>window.openDash&&openDash(),{ic:I.file});add('Proyecto','Descargar proyecto (.ancla3d)',()=>window.exportProj&&exportProj(),{ic:I.file});
 add('Proyecto','Abrir archivo de proyecto',()=>window.pickProj&&pickProj(),{ic:I.file});add('Proyecto','Compartir…',clk('shb'),{ic:I.file,when:()=>!!$('shb')});
 add('Proyecto','Exportar página web AR',clk('exp'),{ic:I.file});add('Proyecto','Editor de eventos',clk('evb'),{ic:I.bolt,when:()=>!!$('evb')});
 add('General','Cambiar tema claro / oscuro',clk('th'),{ic:I.eye});add('General','Ver tutorial',clk('hp'),{ic:I.dot,when:()=>!!$('hp')});
 add('General','Atajos de teclado',()=>openKeys(),{k:'?',ic:I.key});add('General','Volver a mostrar los consejos de uso',()=>window.resetTips&&resetTips(),{ic:I.dot});add('General','Volver a la página de bienvenida',clk('.tb .logo'),{ic:I.dot});
 return L.filter(c=>!c.when||c.when())}
const nrm=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const K=document.createElement('div');K.id='cmdk';K.hidden=true;K.setAttribute('role','dialog');K.setAttribute('aria-label','Buscar acciones');
K.innerHTML=`<div class="ck"><label class="ck-in">${SV(I.search,18)}<input id="cki" placeholder="Busca una acción o un objeto de la escena…" autocomplete="off" spellcheck="false" role="combobox" aria-controls="ckl" aria-expanded="true"><kbd>Esc</kbd></label><div class="ck-list" id="ckl" role="listbox"></div><div class="ck-ft"><span><kbd>↑</kbd><kbd>↓</kbd> moverse</span><span><kbd>↵</kbd> ejecutar</span><span><kbd>Ctrl</kbd><kbd>K</kbd> abrir</span></div></div>`;
document.body.appendChild(K);
let items=[],hi=0,lastFocus=null;
function draw(){const q=nrm($('cki').value.trim()),w=q.split(/\s+/).filter(Boolean),all=cmds();
 items=w.length?all.map(c=>{const h=nrm(c.l+' '+c.g+' '+(c.sub||''));if(!w.every(x=>h.includes(x)))return null;const n=nrm(c.l);return[c,(n.startsWith(w[0])?0:n.includes(w[0])?1:2)]}).filter(Boolean).sort((a,b)=>a[1]-b[1]).map(a=>a[0]):all;
 hi=Math.min(hi,Math.max(0,items.length-1));let last='',h='';
 items.forEach((c,i)=>{if(c.g!==last&&!w.length){h+=`<div class="ck-g">${c.g}</div>`;last=c.g}
  h+=`<button class="ck-it${i===hi?' on':''}" data-i="${i}" role="option" aria-selected="${i===hi}"><span class="ck-ic">${SV(c.ic||I.dot,16)}</span><span class="ck-l">${esc(c.l)}${c.sub?`<small>${esc(c.sub)}</small>`:''}</span>${w.length?`<em>${c.g}</em>`:''}${c.k?`<kbd>${c.k.split(' ').join('</kbd><kbd>')}</kbd>`:''}</button>`});
 $('ckl').innerHTML=h||'<p class="ck-empty">Sin resultados. Prueba con otra palabra.</p>';const on=$('ckl').querySelector('.on');on&&on.scrollIntoView({block:'nearest'})}
function openK(){lastFocus=document.activeElement;closeKeys();K.hidden=false;$('cki').value='';hi=0;draw();requestAnimationFrame(()=>$('cki').focus())}
function closeK(){if(K.hidden)return;K.hidden=true;lastFocus&&lastFocus.focus&&lastFocus.focus()}
function runK(i){const c=items[i];if(!c)return;closeK();setTimeout(()=>{try{c.run()}catch(e){console.warn(e)}},30)}
window.openCmd=openK;
$('cki').addEventListener('input',()=>{hi=0;draw()});
$('cki').addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();hi=(hi+(e.key==='ArrowDown'?1:-1)+items.length)%Math.max(1,items.length);draw()}
 else if(e.key==='Enter'){e.preventDefault();runK(hi)}else if(e.key==='Escape'){e.preventDefault();closeK()}e.stopPropagation()});
K.addEventListener('click',e=>{const b=e.target.closest('.ck-it');if(b)runK(+b.dataset.i);else if(e.target===K)closeK()});
K.addEventListener('mousemove',e=>{const b=e.target.closest('.ck-it');if(b&&+b.dataset.i!==hi){hi=+b.dataset.i;K.querySelectorAll('.ck-it').forEach(x=>{const o=+x.dataset.i===hi;x.classList.toggle('on',o);x.setAttribute('aria-selected',o)})}});

/* ---------- 8. Hoja de atajos (?) ---------- */
const KS=document.createElement('div');KS.id='keys';KS.hidden=true;KS.setAttribute('role','dialog');KS.setAttribute('aria-label','Atajos de teclado');
const kb=s=>s.split(' ').map(x=>`<kbd>${x}</kbd>`).join('');
const grp=(t,r)=>`<section><h4>${t}</h4>${r.map(([a,b])=>`<div class="kr"><span>${b}</span><span>${kb(a)}</span></div>`).join('')}</section>`;
KS.innerHTML=`<div class="dc ks"><div class="dh"><b>Atajos de teclado</b><button class="mini" id="ksx">Cerrar</button></div><div class="ks-grid">`
 +grp('General',[['Ctrl K','Buscar acciones y objetos'],['?','Mostrar esta ayuda'],['Ctrl S','Guardar'],['Ctrl Z','Deshacer'],['Ctrl Y','Rehacer'],['Esc','Cerrar ventanas y menús']])
 +grp('Visor',[['W','Mover'],['E','Rotar'],['R','Escalar'],['F','Enfocar selección'],['Shift F','Encuadrar toda la escena'],['P','Capturar imagen'],['Rueda','Acercar / alejar'],['Clic der.','Desplazar vista']])
 +grp('Objetos',[['Ctrl D','Duplicar'],['Supr','Eliminar'],['Clic valor','Escribir un número exacto'],['Doble clic','Restablecer un deslizador']])
 +grp('Línea de tiempo',[['Espacio','Reproducir / pausar'],['K','Añadir keyframe'],['[ ]','Keyframe anterior / siguiente'],['← →','Mover el cabezal 0,1 s']])
 +`</div></div>`;document.body.appendChild(KS);
function openKeys(){closeK();KS.hidden=false;$('ksx').focus()}function closeKeys(){KS.hidden=true}
window.openKeys=openKeys;$('ksx').onclick=closeKeys;KS.addEventListener('click',e=>{if(e.target===KS)closeKeys()});

/* ---------- 9. Botón de búsqueda en la barra superior + teclas ---------- */
const anchor=$('hp')||$('th');
if(anchor){anchor.insertAdjacentHTML('beforebegin',`<button class="mini" id="ckb" data-tip="Buscar acciones y objetos (Ctrl+K)" aria-label="Buscar acciones">${SV(I.search,17)}<span>Buscar</span><kbd>Ctrl K</kbd></button>`);$('ckb').onclick=openK}
addEventListener('keydown',e=>{const a=document.activeElement,tg=a&&a.tagName,txt=tg==='TEXTAREA'||tg==='SELECT'||(tg==='INPUT'&&!/range|checkbox|radio|color|button/.test(a.type))||(a&&a.isContentEditable);
 const k=e.key,c=e.ctrlKey||e.metaKey,inEditor=!document.body.classList.contains('landing-on')||($('landing')&&$('landing').hidden);
 if(c&&k.toLowerCase()==='k'&&inEditor){e.preventDefault();e.stopImmediatePropagation();K.hidden?openK():closeK();return}
 if(k==='Escape'&&!KS.hidden){closeKeys();return}
 if(txt||c||e.altKey||!inEditor||!K.hidden)return;
 if(k==='?'){e.preventDefault();e.stopImmediatePropagation();KS.hidden?openKeys():closeKeys();return}
 if(k==='F'&&e.shiftKey){e.preventDefault();e.stopImmediatePropagation();fitAll();return}
 if((k==='p'||k==='P')&&!e.shiftKey&&vp.offsetParent){e.preventDefault();e.stopImmediatePropagation();capture()}},true);

/* ---------- 10. Tooltips con atajo (data-k) y detalles finales ---------- */
const hint=document.createElement('div');hint.id='kh';hint.innerHTML=`<kbd>Ctrl K</kbd> buscar <i></i> <kbd>?</kbd> atajos`;
const sb=$('sbar');if(sb){sb.after(hint)}
})();

