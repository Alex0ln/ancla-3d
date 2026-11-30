/* Mundos: cada color del carrusel abre un espacio propio con video, escena 3D e información. Se copia dentro de la página AR exportada. */
(()=>{
const W=(__P.wd||[]).filter(w=>w&&w.color&&w.name);if(!W.length)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rgb=h=>String(h).replace('#','').match(/../g).map(x=>parseInt(x,16)||0);
const dst=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
let cur=-1,hid=[],root=null,tab='video';

/* ---------- escenas 3D de ejemplo (se reemplazan con un .glb en worlds.json → glb.src) ---------- */
const mt=c=>`material="color:${c};metalness:.35;roughness:.4"`;
const orbit=(c,tilt,dur,r)=>`<a-entity rotation="0 0 ${tilt}"><a-torus rotation="90 0 0" radius="${r}" radius-tubular=".004" segments-radial="6" segments-tubular="48" material="shader:flat;color:#ffffff;opacity:.55;transparent:true"></a-torus><a-entity animation="property:rotation;to:0 360 0;dur:${dur};loop:true;easing:linear"><a-sphere radius=".055" position="${r} 0 0" ${mt(c)}></a-sphere></a-entity></a-entity>`;
const gear=(c,n,r,x,rev,dur)=>{let t='';for(let k=0;k<n;k++){const a=k*2*Math.PI/n;t+=`<a-box width=".07" height=".07" depth=".05" position="${((r+.02)*Math.cos(a)).toFixed(3)} 0 ${((r+.02)*Math.sin(a)).toFixed(3)}" rotation="0 ${(-a*180/Math.PI).toFixed(1)} 0" ${mt(c)}></a-box>`}
 return `<a-entity position="${x} .1 0"><a-entity animation="property:rotation;to:0 ${rev?-360:360} 0;dur:${dur};loop:true;easing:linear"><a-cylinder radius="${r}" height=".07" ${mt(c)}></a-cylinder>${t}</a-entity></a-entity>`};
const SCENE={
 molecule:c=>`<a-entity position="0 .3 0"><a-sphere radius=".17" ${mt(c)} animation="property:scale;dir:alternate;to:1.12 1.12 1.12;dur:900;loop:true;easing:easeInOutSine"></a-sphere>${orbit(c,0,4200,.34)}${orbit(c,60,5600,.4)}${orbit(c,-60,7000,.46)}</a-entity>`,
 campus:c=>`<a-entity animation="property:rotation;to:0 360 0;dur:16000;loop:true;easing:linear"><a-box width=".7" height=".05" depth=".5" position="0 .025 0" ${mt('#2b2b33')}></a-box><a-box width=".22" height=".5" depth=".22" position="0 .3 0" ${mt(c)}></a-box><a-box width=".2" height=".3" depth=".2" position="-.25 .2 0" ${mt(c)}></a-box><a-box width=".2" height=".22" depth=".2" position=".25 .16 0" ${mt(c)}></a-box><a-cone radius-bottom=".16" radius-top="0" height=".14" position="0 .62 0" ${mt('#ffffff')}></a-cone></a-entity>`,
 path:c=>{let s='';for(let i=0;i<5;i++){const h=.08*(i+1);s+=`<a-box width=".17" height="${h}" depth=".3" position="${(-.36+i*.18).toFixed(2)} ${(h/2).toFixed(3)} 0" ${mt(c)}></a-box>`}
  return `<a-entity>${s}<a-sphere radius=".06" material="shader:flat;color:#ffffff" position="-.36 .14 0" animation="property:position;from:-.36 .14 0;to:.36 .5 0;dir:alternate;dur:3200;loop:true;easing:easeInOutSine"></a-sphere></a-entity>`},
 gears:c=>`<a-entity>${gear(c,10,.22,-.22,false,7000)}${gear('#ffffff',8,.18,.22,true,5700)}</a-entity>`,
 plant:c=>`<a-entity scale=".01 .01 .01" animation="property:scale;to:1 1 1;dur:1600;easing:easeOutElastic"><a-cylinder radius=".17" height=".16" position="0 .08 0" ${mt('#8a5a3c')}></a-cylinder><a-cylinder radius=".02" height=".42" position="0 .37 0" ${mt('#3f8f2f')}></a-cylinder><a-sphere radius=".13" scale="1 .25 .55" position=".14 .34 0" rotation="0 0 25" ${mt(c)}></a-sphere><a-sphere radius=".13" scale="1 .25 .55" position="-.14 .44 0" rotation="0 0 -25" ${mt(c)}></a-sphere><a-sphere radius=".1" scale="1 .25 .55" position=".11 .54 0" rotation="0 0 20" ${mt(c)}></a-sphere><a-sphere radius=".06" position="0 .6 0" ${mt('#ffffff')} animation="property:scale;dir:alternate;to:1.3 1.3 1.3;dur:800;loop:true;easing:easeInOutSine"></a-sphere></a-entity>`
};
function worldHTML(w){const c=w.color,g=w.glb||{},S=SCENE[w.scene]?SCENE[w.scene](c):'';
 return `<a-entity class="wdr" rotation="90 0 0"><a-circle rotation="-90 0 0" position="0 .004 0" radius=".62" material="shader:flat;color:${c};opacity:.28;transparent:true" animation="property:scale;from:.2 .2 .2;to:1 1 1;dur:600;easing:easeOutCubic"></a-circle><a-ring rotation="-90 0 0" position="0 .008 0" radius-inner=".6" radius-outer=".63" material="shader:flat;color:${c};opacity:.95;transparent:true" animation="property:scale;from:.2 .2 .2;to:1 1 1;dur:600;easing:easeOutCubic"></a-ring><a-light type="point" color="${c}" intensity="1.3" distance="3" position="0 .8 .2"></a-light>`
 +(g.src?`<a-entity gltf-model="${esc(g.src)}" position="0 ${g.y||0} 0" scale="${g.scale||.6} ${g.scale||.6} ${g.scale||.6}" animation="property:rotation;to:0 360 0;dur:14000;loop:true;easing:linear"></a-entity>`
  :`<a-entity position="0 .08 0" scale=".001 .001 .001" animation="property:scale;to:.85 .85 .85;dur:700;easing:easeOutBack">${S}</a-entity>`)+'</a-entity>'}

/* ---------- identificar qué color se tocó ---------- */
const isHs=o=>{while(o){if(o.el&&o.el.dataset&&o.el.dataset.hs)return true;o=o.parent}return false};
function pick(e){const sc=document.querySelector('a-scene');if(!sc||!sc.camera||!sc.canvas)return-1;
 const TH=AFRAME.THREE,r=sc.canvas.getBoundingClientRect(),rc=new TH.Raycaster();rc.setFromCamera(new TH.Vector2((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1),sc.camera);
 let best=null;document.querySelectorAll('[data-m]').forEach(el=>{if(!_vis(el.object3D))return;rc.intersectObject(el.object3D,true).forEach(h=>{if(isHs(h.object))return;if(!best||h.distance<best.d)best={d:h.distance,h,m:KF[el.dataset.m]}})});
 if(!best)return-1;const o=best.h.object,mats=Array.isArray(o.material)?o.material:[o.material],mat=mats[best.h.face&&mats[best.h.face.materialIndex]?best.h.face.materialIndex:0]||{};
 const nm=((best.m&&best.m.name)||'')+' '+(o.name||'')+' '+(o.parent&&o.parent.name||'')+' '+(mat.name||'');const low=nm.toLowerCase();
 const byName=W.findIndex(w=>(w.match||[]).some(k=>low.includes(String(k).toLowerCase())));if(byName>=0)return byName;
 if(!mat.color)return-1;const px=rgb('#'+mat.color.getHexString());let bi=-1,bd=1e9;W.forEach((w,i)=>{const d=dst(px,rgb(w.color));if(d<bd){bd=d;bi=i}});return bd<=95?bi:-1}

/* ---------- interfaz ---------- */
const st=document.createElement('style');st.textContent=`#wsheet{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:12;max-width:560px;margin:0 auto;max-height:54vh;display:flex;flex-direction:column;background:rgba(18,18,24,.94);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.14);border-top:3px solid var(--wc);border-radius:20px;color:#f4f4f7;font:400 .92rem/1.45 system-ui,sans-serif;box-shadow:0 24px 60px rgba(0,0,0,.5);animation:rise .35s both}#wsheet[hidden]{display:none}#wsheet .wh{display:flex;align-items:center;gap:10px;padding:12px 14px 6px}#wsheet .wh>div{flex:1;min-width:0}#wsheet .wh small{display:block;color:#b4b4c0;font-size:.74rem}#wsheet .wh b{display:block;font-size:1.02rem;color:var(--wc);filter:brightness(1.25)}#wsheet button{min-height:38px;padding:0 14px;border-radius:12px;background:rgba(255,255,255,.1);color:#fff;font:600 .82rem system-ui,sans-serif;border:0;cursor:pointer}#wsheet .wt{display:flex;gap:6px;padding:4px 14px}#wsheet .wt button{flex:1}#wsheet .wt button.on{background:var(--wc);color:#101014}#wsheet .wb{padding:8px 14px;overflow:auto;flex:1}#wsheet .wb p{margin:0 0 10px}#wsheet .wb ol{list-style:none;margin:0;padding:0;display:grid;gap:8px}#wsheet .wb li{display:grid;grid-template-columns:48px 1fr;gap:8px}#wsheet .wb li b{color:var(--wc);filter:brightness(1.25)}#wsheet video{width:100%;border-radius:12px;background:#000;max-height:30vh}#wsheet .ph{display:grid;place-items:center;gap:6px;text-align:center;padding:18px 12px;border-radius:12px;border:1px dashed var(--wc);background:rgba(255,255,255,.04)}#wsheet .ph svg{width:40px;height:40px;fill:var(--wc)}#wsheet .ph small{color:#b4b4c0}#wsheet .wn{display:flex;justify-content:space-between;padding:6px 14px 12px}#wsheet .wtag{font-size:.72rem;color:#b4b4c0;padding:0 14px}#wdock{position:fixed;left:10px;top:50%;transform:translateY(-50%);z-index:11;display:flex;flex-direction:column;gap:10px}#wdock[hidden]{display:none}#wdock button{width:34px;height:34px;border-radius:50%;border:2px solid #fff;background:var(--wc);box-shadow:0 4px 14px rgba(0,0,0,.45);cursor:pointer;padding:0}`;document.head.appendChild(st);
const sh=document.createElement('div');sh.id='wsheet';sh.hidden=true;document.body.appendChild(sh);
const dk=document.createElement('div');dk.id='wdock';dk.hidden=true;dk.innerHTML=W.map((w,i)=>`<button data-i="${i}" style="--wc:${esc(w.color)}" aria-label="${esc(w.name)}"></button>`).join('');document.body.appendChild(dk);
const PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
function pane(w){if(tab==='video'){const v=w.video||{};return v.src?`<video src="${esc(v.src)}" ${v.poster?'poster="'+esc(v.poster)+'"':''} controls playsinline preload="metadata"></video>`:`<div class="ph">${PLAY}<b>Video próximamente</b><small>${esc(v.idea||'')}</small></div>`}
 if(tab==='hitos')return '<ol>'+(w.hitos||[]).map(h=>`<li><b>${esc(h.y)}</b><span>${esc(h.t)}</span></li>`).join('')+'</ol>';
 return `<p><b>${esc(w.tagline||'')}</b></p>`+(w.about||[]).map(t=>`<p>${esc(t)}</p>`).join('')+(w.sceneNote?`<p><small style="color:#b4b4c0">Escena 3D: ${esc(w.sceneNote)}</small></p>`:'')}
function render(){const w=W[cur];if(!w)return;sh.style.setProperty('--wc',w.color);
 sh.innerHTML=`<div class="wh"><div><small>Mundo ${cur+1} de ${W.length}</small><b>${esc(w.name)}</b></div><button data-a="close">Volver</button></div><div class="wt">${[['video','Video'],['info','Información'],['hitos','Hitos']].map(t=>`<button data-t="${t[0]}" class="${tab===t[0]?'on':''}">${t[1]}</button>`).join('')}</div><div class="wb">${pane(w)}</div><div class="wn"><button data-a="prev">‹ Anterior</button><button data-a="next">Siguiente ›</button></div>`}

/* ---------- abrir y cerrar mundos ---------- */
function close(silent){if(root&&root.parentNode)root.parentNode.removeChild(root);root=null;hid.forEach(el=>el.setAttribute('visible',true));hid=[];cur=-1;sh.hidden=true;sh.innerHTML=''}
function open(i,keepTab){const host=document.getElementById('uw'+(window.__fx!=null?window.__fx:window.__det!=null?window.__det:0))||document.getElementById('uw0');if(!host||!W[i])return;
 const was=cur>=0;close();if(!keepTab)tab='video';cur=i;
 hid=[...host.querySelectorAll('[data-m]')].filter(el=>el.object3D&&el.object3D.visible);hid.forEach(el=>el.setAttribute('visible',false));
 host.insertAdjacentHTML('beforeend',worldHTML(W[i]));root=host.lastElementChild;sh.hidden=false;render();
 if(typeof gfire==='function')gfire('world',W[i].id)}
sh.addEventListener('click',e=>{const b=e.target.closest('button');if(b){const a=b.dataset.a,t=b.dataset.t;if(a==='close')close();else if(a==='prev')open((cur+W.length-1)%W.length,false);else if(a==='next')open((cur+1)%W.length,false);else if(t){tab=t;render()}}e.stopPropagation()});
dk.addEventListener('click',e=>{const b=e.target.closest('button');if(b)open(+b.dataset.i);e.stopPropagation()});
window.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#wsheet,#wdock,#info,#hud,#tools,#start,#load'))return;if(cur>=0)return;const i=pick(e);if(i>=0){e.stopImmediatePropagation();open(i)}},true);
setInterval(()=>{dk.hidden=!!$('hud').hidden},600);
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&cur>=0)close()});
})();
