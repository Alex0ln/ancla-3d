/* Línea de tiempo y keyframes. */
(()=>{
const PR=[['x','Posición X'],['z','Posición Y'],['y','Posición Z'],['rx','Rotación X'],['ry','Rotación Y'],['rz','Rotación Z'],['s','Escala'],['o','Opacidad']],
G={pos:['x','z','y'],rot:['rx','ry','rz'],esc:['s'],all:['x','z','y','rx','ry','rz','s']},
PRE={fadein:[m=>({o:[[0,0],[1,1]]}),0],fadeout:[m=>({o:[[0,1],[1,0]]}),0],spin:[m=>({ry:[[0,m.ry],[1,m.ry+360]]}),1],up:[m=>({z:[[0,m.z],[.5,m.z+.5],[1,m.z]]}),1],
 esc:[m=>({s:[[0,m.s],[.5,m.s*1.4],[1,m.s]]}),1],move:[m=>({x:[[0,m.x],[1,m.x+.5]]}),0],bounce:[m=>({z:[[0,m.z],[.25,m.z+.4],[.5,m.z],[.75,m.z+.2],[1,m.z]]}),1]};
const tl={t:0,play:false,sel:null,mid:0},KFd=m=>m.kf||(m.kf={d:3,loop:true,e:'ease',sp:1,tr:{}}),KFr=m=>m.kf||{d:3,loop:true,e:'ease',sp:1,tr:{}};let lt=0,dg=null;
const app=$('app'),W=document.querySelector('.work');
W.insertAdjacentHTML('afterend',`<div class="sph" id="sph" title="Arrastra para cambiar la altura"></div><section class="pn" id="tl"><div class="tlh">
<button class="mini sel" id="tp" title="Reproducir / pausar">▶</button><button class="mini" id="ts" title="Detener y volver al inicio">■</button><span id="tt"></span>
<label>Duración <input id="td" type="number" min=".5" max="60" step=".5"> s</label><select id="tv" aria-label="Velocidad"><option value=".5">0.5×</option><option value="1" selected>1×</option><option value="2">2×</option></select>
<button class="mini" id="tlp">↻ Repetir</button><select id="te" aria-label="Interpolación"><option value="ease">Suave</option><option value="lin">Lineal</option><option value="step">Escalonada</option></select>
<select id="tg" aria-label="Qué guardar"><option value="all">Todo</option><option value="pos">Posición</option><option value="rot">Rotación</option><option value="esc">Escala</option></select>
<button class="mini sel" id="tk" title="Guarda la pose actual del objeto en el instante marcado">◆ Keyframe</button><button class="mini" id="tx">Quitar keyframe</button>
<select id="tpre" aria-label="Presets"><option value="">Presets…</option><option value="fadein">Aparecer (fade in)</option><option value="fadeout">Desvanecer (fade out)</option><option value="spin">Rotación</option><option value="up">Movimiento vertical</option><option value="esc">Escalado</option><option value="move">Traslación</option><option value="bounce">Rebote</option></select>
</div><div id="trk"></div></section>`);
document.querySelector('.vtools').insertAdjacentHTML('beforeend','<button class="mini" id="bd" title="Duplicar (Ctrl+D)">⧉ Duplicar</button><button class="mini" id="bx" title="Eliminar (Supr)">✕ Eliminar</button>');
$('bd').onclick=()=>window.dupM&&dupM();$('bx').onclick=()=>window.delM&&delM();
const B=$('trk'),lab=()=>{const m=curM();$('tt').textContent=tl.t.toFixed(2)+' / '+(m?KFr(m).d:3).toFixed(1)+' s'},
 ph=()=>{const m=curM(),p=$('ph');if(p)p.style.left=`calc(110px + (100% - 110px) * ${m?tl.t/KFr(m).d:0})`;lab()},
 each=f=>P.targets.forEach(x=>x.models.forEach(f)),
 applyAll=t=>each(m=>{const k=m.kf;if(k&&Object.values(k.tr).some(a=>a.length))kfApply(m,k.loop?t%k.d:Math.min(t,k.d))}),
 restoreAll=()=>each(m=>{applyM(m);if(m.kf&&m.kf.tr.o)kfOp(m,1)}),
 scr=()=>{applyAll(tl.t);ph();window.akSync&&akSync()},stopPlay=()=>{tl.play=false;$('tp').textContent='▶'};
function rtl(){const m=curM();if(!m||m.id!==tl.mid){tl.sel=null;tl.mid=m?m.id:0}
 if(!m){B.innerHTML='<p class="msg" style="padding:14px">Selecciona un modelo para animarlo. Coloca el objeto, elige el momento en la regla y pulsa ◆ Keyframe, o aplica un preset.</p>';lab();return}
 const k=KFr(m),d=k.d;$('td').value=d;$('te').value=k.e;$('tlp').classList.toggle('sel',!!k.loop);
 const u=t=>(100*t/d)+'%';let h=`<div class="tr"><span class="tn">${esc(m.name)}</span><div class="ln rl">${Array.from({length:Math.floor(d)+1},(_,i)=>`<b style="left:${u(i)}">${i}s</b>`).join('')}</div></div>`,n=0;
 for(const [p,l] of PR){const a=k.tr[p];if(!a||!a.length)continue;n++;h+=`<div class="tr"><span class="tn">${l}</span><div class="ln">${a.map((q,i)=>`<i class="kd ${tl.sel&&tl.sel.q===q?'on':''}" data-p="${p}" data-i="${i}" style="left:${u(q[0])}"></i>`).join('')}</div></div>`}
 if(!n)h+='<p class="msg" style="padding:10px 14px">Sin animación todavía. Prueba un preset o añade un keyframe.</p>';B.innerHTML=h+'<div id="ph"></div>';ph()}
const oR=renderR;renderR=()=>{oR();rtl()};rtl();
const tAt=(e,m)=>{const r=B.querySelector('.rl').getBoundingClientRect(),d=KFr(m).d;return +Math.min(d,Math.max(0,(e.clientX-r.left)/r.width*d)).toFixed(2)};
B.onpointerdown=e=>{const m=curM();if(!m)return;const kd=e.target.closest('.kd');B.setPointerCapture(e.pointerId);
 if(kd){const q=KFd(m).tr[kd.dataset.p][+kd.dataset.i];tl.sel={p:kd.dataset.p,q};dg={q,p:kd.dataset.p};rtl()}
 else if(e.target.closest('.ln')){stopPlay();tl.sel=null;dg={};tl.t=tAt(e,m);scr();rtl()}};
B.onpointermove=e=>{const m=curM();if(!dg||!m)return;if(dg.q){dg.q[0]=e.shiftKey?tAt(e,m):Math.round(tAt(e,m)*20)/20;rtl()}else{tl.t=tAt(e,m);scr()}};
B.onpointerup=()=>{if(dg&&dg.q)KFd(curM()).tr[dg.p].sort((a,b)=>a[0]-b[0]);dg=null;rtl()};
function tick(ts){if(!tl.play)return;const m=curM(),d=m?KFr(m).d:3;tl.t+=(ts-lt)/1000*(+$('tv').value);lt=ts;if(tl.t>=d){if(m&&KFr(m).loop)tl.t%=d;else{tl.t=d;stopPlay()}}scr();requestAnimationFrame(tick)}
$('tp').onclick=()=>{if(tl.play){stopPlay();return}if(!curM()&&!P.targets.length)return;tl.play=true;$('tp').textContent='⏸';lt=performance.now();requestAnimationFrame(tick)};
$('ts').onclick=()=>{stopPlay();tl.t=0;restoreAll();applyAll(0);ph()};
$('td').onchange=e=>{const m=curM();if(!m)return;KFd(m).d=Math.min(60,Math.max(.5,+e.target.value||3));tl.t=Math.min(tl.t,KFd(m).d);rtl()};
$('te').onchange=e=>{const m=curM();if(m)KFd(m).e=e.target.value};$('tlp').onclick=()=>{const m=curM();if(!m)return;KFd(m).loop=!KFd(m).loop;rtl()};
$('tk').onclick=()=>{const m=curM();if(!m)return;const k=KFd(m),t=+tl.t.toFixed(2);G[$('tg').value].forEach(p=>{const a=k.tr[p]||(k.tr[p]=[]),ex=a.find(q=>Math.abs(q[0]-t)<.01);if(ex)ex[1]=m[p];else{a.push([t,m[p]]);a.sort((x,y)=>x[0]-y[0])}});rtl()};
function delKey(){const m=curM();if(!m||!tl.sel)return;const k=KFd(m),a=k.tr[tl.sel.p];k.tr[tl.sel.p]=a.filter(q=>q!==tl.sel.q);if(!k.tr[tl.sel.p].length)delete k.tr[tl.sel.p];tl.sel=null;rtl()}
$('tx').onclick=delKey;
$('tpre').onchange=e=>{const m=curM(),v=e.target.value;e.target.value='';if(!m||!v)return;stopPlay();const k=KFd(m),[f,lp]=PRE[v],o=f(m);for(const p in o)k.tr[p]=o[p].map(q=>[+(q[0]*k.d).toFixed(2),q[1]]);k.loop=!!lp;tl.t=0;restoreAll();rtl();tl.play=true;$('tp').textContent='⏸';lt=performance.now();requestAnimationFrame(tick)};
addEventListener('keydown',e=>{if((e.key==='Delete'||e.key==='Backspace')&&tl.sel&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();e.stopImmediatePropagation();delKey()}},true);
$('sph').onpointerdown=e=>{$('sph').setPointerCapture(e.pointerId);document.body.classList.add('rs')};
$('sph').onpointermove=e=>{if(!document.body.classList.contains('rs')||!$('sph').hasPointerCapture(e.pointerId))return;app.style.setProperty('--th',Math.round(Math.min(480,Math.max(110,innerHeight-e.clientY-12)))+'px');dispatchEvent(new Event('resize'))};
$('sph').onpointerup=()=>document.body.classList.remove('rs');
window.TLX={tl,scr,rtl,KFd,KFr,stopPlay};
})();
