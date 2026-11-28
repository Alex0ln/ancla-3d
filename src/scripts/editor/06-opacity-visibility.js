/* Opacidad, ocultar/mostrar en la jerarquía y atajos de la línea de tiempo. */
(()=>{
const X=window.TLX,tl=X.tl,KFd=X.KFd,KFr=X.KFr,props=['x','z','y','rx','ry','rz','s'];let ak=false,ue=false,pose0=null;
$('tk').insertAdjacentHTML('beforebegin','<button class="mini" id="tpk" title="Keyframe anterior ( [ )">◀◆</button><button class="mini" id="tnk" title="Keyframe siguiente ( ] )">◆▶</button><button class="mini" id="tar" title="Auto-key: lo que muevas en el visor se guarda como keyframe en el instante marcado">● Auto-key</button>');
$('tx').insertAdjacentHTML('afterend','<button class="mini" id="tcl" title="Borrar toda la animación de este modelo">Limpiar</button>');
const snapPose=m=>pose0=m?Object.assign({id:m.id},...props.map(p=>({[p]:m[p]}))):null;
$('tar').onclick=()=>{ak=!ak;$('tar').classList.toggle('sel',ak);snapPose(curM());st(ak?'Auto-key activo: mueve, rota o escala el objeto en el instante que quieras.':'Auto-key desactivado.')};
function rec(m){if(!pose0||pose0.id!==m.id)return snapPose(m);const k=KFd(m),t=+tl.t.toFixed(2);let ch=0;
 for(const p of props){if(Math.abs(m[p]-pose0[p])<1e-4)continue;ch=1;const a=k.tr[p]||(k.tr[p]=[]);if(!a.length&&t>0)a.push([0,pose0[p]]);const e=a.find(q=>Math.abs(q[0]-t)<.01);if(e)e[1]=m[p];else{a.push([t,m[p]]);a.sort((x,y)=>x[0]-y[0])}pose0[p]=m[p]}
 if(ch)X.rtl()}
const oA=applyM;applyM=m=>{oA(m);if(m.o!=null)kfOp(m,m.o);if(ak&&ue&&m===curM())rec(m)};
const mu=()=>{ue=true;setTimeout(()=>ue=false,60)};$('R').addEventListener('input',mu,true);$('vp').addEventListener('pointermove',e=>{if(e.buttons)mu()},true);
window.akSync=()=>{if(!ak||tl.play)return;const m=curM();if(!m||!m.kf)return;for(const p in m.kf.tr){const a=m.kf.tr[p];if(p!=='o'&&a.length)m[p]=kfSample(a,tl.t,m.kf.e)}snapPose(m);syncR();updGizmo()};
const times=m=>[...new Set(Object.values(KFr(m).tr).flatMap(a=>a.map(q=>q[0])))].sort((a,b)=>a-b);
const go=d=>{const m=curM();if(!m)return;const T=times(m),n=d>0?T.find(x=>x>tl.t+.005):[...T].reverse().find(x=>x<tl.t-.005);if(n==null)return;X.stopPlay();tl.t=n;X.scr();X.rtl()};
$('tpk').onclick=()=>go(-1);$('tnk').onclick=()=>go(1);
$('tcl').onclick=()=>{const m=curM();if(!m||!m.kf)return;delete m.kf;X.stopPlay();tl.t=0;applyM(m);X.rtl()};
/* opacidad e inspector */
GET.op=m=>m.o==null?1:m.o;SET.op=(m,v)=>m.o=v;
const oR=renderR;renderR=()=>{oR();const m=curM();snapPose(m);if(!m)return;const h=`<h3>Apariencia</h3>`+fld('op','Opacidad',0,1,.01,GET.op(m)),p=[...$('R').querySelectorAll('h3')].find(x=>/Puntos/.test(x.textContent));p?p.insertAdjacentHTML('beforebegin',h):$('R').insertAdjacentHTML('beforeend',h)};
/* ocultar / mostrar en la jerarquía */
const vis=()=>P.targets.forEach(t=>t.models.forEach(m=>{const e=$('w'+m.id);if(e)e.setAttribute('visible',!m.hid)}));
const oW=renderWorld;renderWorld=()=>{oW();vis()};
const oL=renderL;renderL=()=>{oL();document.querySelectorAll('#L .node.child').forEach(n=>{const m=P.targets[+n.dataset.t].models[+n.dataset.mi];if(!m)return;const b=document.createElement('button');b.className='x';b.dataset.eye=1;b.title=m.hid?'Mostrar (se incluirá al exportar)':'Ocultar (no se exportará)';b.textContent=m.hid?'🙈':'👁';n.insertBefore(b,n.querySelector('.x'));n.style.opacity=m.hid?.5:1})};
$('L').addEventListener('click',e=>{const b=e.target.closest('[data-eye]');if(!b)return;e.stopPropagation();const n=b.closest('.node'),m=P.targets[+n.dataset.t].models[+n.dataset.mi];m.hid=!m.hid;vis();renderL()},true);
renderL();
/* atajos de la línea de tiempo */
addEventListener('keydown',e=>{const a=document.activeElement,tg=a.tagName,k=e.key;if((tg==='INPUT'&&a.type!=='range')||tg==='TEXTAREA'||tg==='SELECT'||!$('tour').hidden||e.ctrlKey||e.metaKey)return;
 if(k===' '){if(tg==='BUTTON')return;e.preventDefault();$('tp').click()}else if(k.toLowerCase()==='k')$('tk').click();else if(k==='[')go(-1);else if(k===']')go(1);
 else if((k==='ArrowLeft'||k==='ArrowRight')&&tg!=='INPUT'){const m=curM();if(!m)return;tl.t=Math.min(KFr(m).d,Math.max(0,+(tl.t+(k==='ArrowRight'?.1:-.1)).toFixed(2)));X.stopPlay();X.scr()}});
})();
