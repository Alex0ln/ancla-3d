/* ===== Ancla 3D v7: iconos 3D isométricos con respuesta, HUD de transformación y gizmo reactivo ===== */
(()=>{
const $=id=>document.getElementById(id),vp=$('vp');if(!vp||!window.AFRAME)return;
const G=n=>{try{return eval(n)}catch(_){return undefined}};
const reduce=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- geometría: punta de flecha calculada sobre la dirección del eje ---------- */
const head=(x1,y1,x2,y2,l=3,w=1.9)=>{const dx=x2-x1,dy=y2-y1,n=Math.hypot(dx,dy),ux=dx/n,uy=dy/n,tx=x2+ux*l,ty=y2+uy*l,px=-uy*w,py=ux*w,f=v=>+v.toFixed(2);
 return `M${f(tx)} ${f(ty)}L${f(x2+px)} ${f(y2+py)}L${f(x2-px)} ${f(y2-py)}Z`};
const axis=(cls,x2,y2)=>{const dx=x2-12,dy=y2-13,n=Math.hypot(dx,dy);return `<g class="ax ax-${cls}" style="--dx:${(dx/n*1.6).toFixed(2)}px;--dy:${(dy/n*1.6).toFixed(2)}px"><path class="sh" d="M12 13L${x2} ${y2}"/><path class="hd" d="${head(12,13,x2,y2)}"/></g>`};
const cube=(cx,cy,r,cls)=>{const f=v=>+v.toFixed(2),P=(x,y)=>f(cx+x*r)+' '+f(cy+y*r),k=.866;
 return `<g class="${cls}"><path class="cf" d="M${P(0,-1)}L${P(k,-.5)}L${P(k,.5)}L${P(0,1)}L${P(-k,.5)}L${P(-k,-.5)}Z"/><path class="ce" d="M${P(-k,-.5)}L${P(0,0)}L${P(k,-.5)}M${P(0,0)}L${P(0,1)}"/></g>`};
const SVG=(k,body)=>`<svg class="t3 t3-${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const ELL='M22 13.6A10 4 0 1 1 2 13.6A10 4 0 1 1 22 13.6';
const ICON={
 move:SVG('move',axis('y',12,4.4)+axis('x',19.6,17.4)+axis('z',4.4,17.4)+'<circle class="core" cx="12" cy="13" r="2"/>'),
 rotate:SVG('rot',`<path class="orb-b" d="M2 13.6A10 4 0 0 1 22 13.6"/>${cube(12,11.4,5.6,'cube')}<path class="orb" d="M22 13.6A10 4 0 0 1 2 13.6"/><path class="hd" d="${head(2.9,15.6,2,13.6,2.8,1.9)}"/><circle class="sat" r="1.6"/>`),
 scale:SVG('sc',`${cube(11.38,13.8,9,'big')}${cube(7.4,16.4,4.4,'sm')}<g class="arw"><path d="M12.4 12.6 19 6"/><path d="M14.6 5.8H19.2V10.4"/></g>`)};
const NAME={move:'Mover',rotate:'Rotar',scale:'Escalar'};
const dock=document.querySelector('#vp .vtools:not([style]):not(#vz)');
const btns=[...document.querySelectorAll('#vp .vtools [data-md]')];if(!btns.length)return;
/* clases de respuesta: .pop al elegir la herramienta, .working mientras se transforma */
const cur=()=>btns.find(b=>b.classList.contains('sel'));
function pop(b){if(!b)return;b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');clearTimeout(b._pt);b._pt=setTimeout(()=>b.classList.remove('pop'),800)}
btns.forEach(b=>{b._was=b.classList.contains('sel');new MutationObserver(()=>{const s=b.classList.contains('sel');if(s&&!b._was)pop(b);b._was=s}).observe(b,{attributes:true,attributeFilter:['class']})});
addEventListener('ancla-gz-start',()=>{const b=cur();if(b){b.classList.remove('pop');b.classList.add('working')}});
addEventListener('ancla-gz-end',()=>{btns.forEach(x=>x.classList.remove('working'));pop(cur())});
{const R0=$('R'),kind=t=>{let n=t.closest('.fld')||t;while(n&&n!==R0){let p=n.previousElementSibling;while(p){if(p.tagName==='H3'){const s=p.textContent;return /posici/i.test(s)?'move':/rotaci/i.test(s)?'rotate':/escala/i.test(s)?'scale':null}p=p.previousElementSibling}n=n.parentElement}return null};
 R0&&R0.addEventListener('input',e=>{const t=e.target;if(!t||t.type!=='range')return;const b=btns.find(x=>x.dataset.md===kind(t));if(!b)return;b.classList.add('working');clearTimeout(b._wt);b._wt=setTimeout(()=>{b.classList.remove('working');pop(b)},450)})}

btns.forEach(b=>{b.innerHTML=ICON[b.dataset.md]||b.innerHTML;b.setAttribute('aria-label',NAME[b.dataset.md]||'');b.setAttribute('aria-pressed',b.classList.contains('sel'))});
/* el satélite recorre la órbita (offset-path) */
document.querySelectorAll('.t3-rot .sat').forEach(c=>c.style.offsetPath=`path('${ELL}')`);

/* ---------- indicador que se desliza bajo la herramienta activa ---------- */
let ind=null;
if(dock){dock.classList.add('dock');ind=document.createElement('i');ind.className='dk-ind';ind.setAttribute('aria-hidden','true');dock.prepend(ind);
 const last=btns[btns.length-1];if(last&&last.nextElementSibling)last.insertAdjacentHTML('afterend','<i class="dk-sep" aria-hidden="true"></i>')}
const place=(anim=true)=>{const b=btns.find(x=>x.classList.contains('sel'));if(!ind||!b)return;ind.style.transition=anim&&!reduce()?'':'none';ind.style.width=b.offsetWidth+'px';ind.style.height=b.offsetHeight+'px';ind.style.transform=`translate(${b.offsetLeft}px,${b.offsetTop}px)`;ind.classList.add('on')};
btns.forEach(b=>new MutationObserver(()=>{b.setAttribute('aria-pressed',b.classList.contains('sel'));place();if(b.classList.contains('sel')){navigator.vibrate&&matchMedia('(pointer:coarse)').matches&&navigator.vibrate(6)}}).observe(b,{attributes:true,attributeFilter:['class']}));
requestAnimationFrame(()=>place(false));addEventListener('resize',()=>place(false));
new ResizeObserver(()=>place(false)).observe(dock||vp);

/* ---------- HUD: valor en vivo mientras transformas ---------- */
vp.insertAdjacentHTML('beforeend','<div id="thud" role="status" aria-live="off"><i class="hd-dot"></i><b></b><span class="hd-ax"></span><em></em></div>');
const hud=$('thud'),AXN={x:'X',y:'Y',z:'Z',u:'Uniforme'};let hideT=0;
function showHud(mode,ax,val){clearTimeout(hideT);hud.dataset.ax=ax||'u';hud.querySelector('b').textContent=NAME[mode]||'';hud.querySelector('.hd-ax').textContent=AXN[ax]||'';hud.querySelector('em').textContent=val;hud.classList.add('on')}
function hideHud(ms=900){clearTimeout(hideT);hideT=setTimeout(()=>hud.classList.remove('on'),ms)}
const sgn=(v,d=2,u='')=>(v>=0?'+':'−')+Math.abs(v).toFixed(d)+u;
const btnOf=m=>btns.find(b=>b.dataset.md===m);
function setAx(mode,ax){btns.forEach(b=>{if(b.dataset.md===mode&&ax)b.dataset.ax=ax;else delete b.dataset.ax})}

/* arrastre del gizmo: leemos el estado real del editor (drag, mode) */
let loop=0;
function tick(){const d=G('drag'),mode=G('mode');if(!d||d.mode!=='gizmo'){endDrag();return}
 const o=d.o,s=d.s0,a=d.a;let v='';
 if(s&&s.p){const i={x:0,y:1,z:2}[a];v=sgn(o.p[i]-s.p[i])}
 else if(mode==='move'){v=sgn(a==='x'?o.x-s.x:a==='y'?o.z-s.z:s.y-o.y)}
 else if(mode==='rotate'){v=sgn(a==='x'?o.rx-s.rx:a==='y'?o.ry-s.ry:o.rz-s.rz,0,'°')}
 else if(mode==='scale'){const r=a==='u'?o.s/s.s:a==='x'?(o.sx||1)/s.sx:a==='y'?(o.sz||1)/s.sz:(o.sy||1)/s.sy;v='×'+(isFinite(r)?r:1).toFixed(2)}
 showHud(mode,a,v);setAx(mode,a);paint(a,true);loop=requestAnimationFrame(tick)}
let dragging=false;
addEventListener('ancla-gz-start',()=>{dragging=true;vp.classList.add('gz-drag');cancelAnimationFrame(loop);loop=requestAnimationFrame(tick)});
function endDrag(){if(!dragging)return;dragging=false;cancelAnimationFrame(loop);vp.classList.remove('gz-drag');setAx();paint(null,false);hideHud();vp.style.cursor=''}
addEventListener('ancla-gz-end',()=>setTimeout(endDrag,0));addEventListener('pointerup',()=>setTimeout(endDrag,30));

/* controles del inspector: mismo HUD y mismo resaltado del eje */
const KM={x:['move','x'],uy:['move','y'],uz:['move','z'],px:['move','x'],py:['move','y'],pz:['move','z'],rx:['rotate','x'],ry:['rotate','y'],rz:['rotate','z'],s:['scale','u'],ex:['scale','x'],ey:['scale','y'],ez:['scale','z']};
const R=$('R');let rT=0;
R&&R.addEventListener('input',e=>{const t=e.target,k=t&&t.dataset&&t.dataset.k,m=KM[k];if(!m||t.type!=='range')return;const v=+t.value;
 showHud(m[0],m[1],m[0]==='rotate'?Math.round(v)+'°':m[0]==='scale'?'×'+v.toFixed(2):v.toFixed(2));setAx(m[0],m[1]);clearTimeout(rT);rT=setTimeout(()=>{setAx();hideHud(500)},500)});

/* ---------- gizmo 3D: resalta el eje bajo el cursor y atenúa los demás al arrastrar ---------- */
const HL='#ffd84d';
function parts(){const gz=$('gz');if(!gz)return[];const out=[];gz.querySelectorAll('[data-ax]').forEach(el=>{[el,...el.querySelectorAll('*')].forEach(n=>{const mc=n.components&&n.components.material;if(mc&&mc.data.opacity!==0)out.push([el.dataset.ax,n,mc])})});return out}
let lastKey='';
function paint(ax,drag){const key=(ax||'')+'|'+drag;if(key===lastKey)return;lastKey=key;
 parts().forEach(([a,n,mc])=>{if(!n.dataset.c0)n.dataset.c0=mc.data.color;const on=ax&&a===ax;n.setAttribute('material',{color:on?HL:n.dataset.c0,opacity:drag&&ax&&!on?.22:1})})}
/* al reconstruirse el gizmo (otra selección u otra herramienta) olvidamos el estado pintado */
new MutationObserver(()=>{lastKey=''}).observe(document.querySelector('#vp a-scene')||vp,{childList:true});
let hv=0;
vp.addEventListener('pointermove',e=>{if(dragging||e.buttons||e.pointerType==='touch')return;cancelAnimationFrame(hv);hv=requestAnimationFrame(()=>{
 const gz=$('gz'),sc=document.querySelector('#vp a-scene');if(!gz||!sc||!sc.camera||typeof ray!=='function'){paint(null,false);return}
 let a=null;try{const h=ray(e).intersectObject(gz.object3D,true).find(x=>axisOf(x));a=h?axisOf(h):null}catch(_){}
 paint(a,false);vp.style.cursor=a?'grab':'';vp.classList.toggle('gz-hover',!!a);
 if(a){const m=G('mode');setAx(m,a)}else setAx()})},{passive:true});
vp.addEventListener('pointerdown',()=>{if(vp.classList.contains('gz-hover'))vp.style.cursor='grabbing'});
vp.addEventListener('pointerleave',()=>{if(!dragging){paint(null,false);setAx();vp.style.cursor=''}});

/* ---------- iconos de los presets de animación, con vista previa al pasar el cursor ---------- */
const IC=p=>`<svg class="ic an-ic" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const AN={none:'<circle cx="12" cy="12" r="8"/><path d="M6.5 17.5 17.5 6.5"/>',
 spin:'<g class="a-spin"><path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v5h-5"/></g>',
 float:'<g class="a-float"><rect x="7.5" y="3" width="9" height="9" rx="2.2"/></g><path d="M4 17c2.7-2 5.3-2 8 0s5.3 2 8 0"/><path d="M7 21h10" opacity=".5"/>',
 pulse:'<circle cx="12" cy="12" r="3.6"/><circle class="a-pulse" cx="12" cy="12" r="7.6" opacity=".55"/>',
 bounce:'<circle class="a-bounce" cx="12" cy="8" r="3.4"/><path d="M5 20h14"/>',
 sway:'<circle cx="12" cy="3.6" r=".9" fill="currentColor"/><g class="a-sway"><path d="M12 3.6V14"/><circle cx="12" cy="17" r="3"/></g>',
 intro:'<g class="a-intro"><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path d="m6.4 6.4 2.4 2.4M15.2 15.2l2.4 2.4M6.4 17.6l2.4-2.4M15.2 8.8l2.4-2.4"/></g>'};
const RESET='<svg class="ic" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"/><path d="M3 3v5h5"/></svg>';
function decoR(){if(!R)return;R.querySelectorAll('button[data-an]').forEach(b=>{if(b.querySelector('.an-ic'))return;const p=AN[b.dataset.an];if(p)b.insertAdjacentHTML('afterbegin',IC(p))});
 R.querySelectorAll('button[data-mr]').forEach(b=>{if(b.querySelector('svg'))return;b.innerHTML=RESET;b.setAttribute('aria-label',b.title||'Restablecer');if(b.title){b.dataset.tip=b.title;b.removeAttribute('title')}})}
R&&new MutationObserver(decoR).observe(R,{childList:true,subtree:true});decoR();
})();

