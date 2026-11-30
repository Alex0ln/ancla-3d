/* Motor de la experiencia exportada: carga modelos, animaciones, sonido y ejecuta los eventos. Se copia dentro de la página AR exportada. */
function b64buf(b){const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u.buffer}
AFRAME.registerComponent('glb-holder',{init(){this.mixer=null},
 load(buf,clips){const T=AFRAME.THREE;new T.GLTFLoader().parse(buf,'',g=>{const o=g.scene,tmp=new T.Group();tmp.add(o);tmp.updateMatrixWorld(true);
  const b=new T.Box3().setFromObject(o),s=b.getSize(new T.Vector3()),c=b.getCenter(new T.Vector3()),k=1/Math.max(s.x,s.y,s.z,1e-6);
  const w=new T.Group();o.scale.setScalar(k);o.position.set(-c.x*k,-b.min.y*k,-c.z*k);w.add(o);this.el.setObject3D('mesh',w);
  if(clips&&g.animations.length){this.mixer=new T.AnimationMixer(o);g.animations.forEach(a=>this.mixer.clipAction(a).play())}},e=>console.error(e))},
 tick(t,dt){if(this.mixer&&!window.__paused)this.mixer.update(dt/1000)}});
AFRAME.registerComponent('anim',{schema:{type:{default:'none'},speed:{default:1}},init(){this.t0=AT()},
 tick(){const o=this.el.object3D,T=(AT()-this.t0)/1000,s=this.data.speed;o.position.set(0,0,0);o.rotation.set(0,0,0);o.scale.set(1,1,1);
 switch(this.data.type){case'spin':o.rotation.y=T*s*1.6;break;case'float':o.position.y=.06+.06*Math.sin(T*s*2.2);break;
 case'pulse':{const k=1+.14*Math.sin(T*s*3);o.scale.set(k,k,k)}break;case'bounce':o.position.y=.18*Math.abs(Math.sin(T*s*2.6));break;
 case'sway':o.rotation.z=.3*Math.sin(T*s*2);break;case'intro':{const p=Math.min(1,T*s)-1,e=Math.max(1+2.7*p*p*p+1.7*p*p,.001);o.scale.set(e,e,e)}break}}});
function AT(){const n=performance.now();return n-(window.__pt||0)-(window.__paused?n-window.__ps:0)}const KF={};function matApply(m){const n=document.getElementById('in'+m.id);if(!n||!n.object3D)return;n.object3D.traverse(q=>{if(!q.isMesh||!q.material||(q.el&&q.el.dataset&&q.el.dataset.hs))return;(Array.isArray(q.material)?q.material:[q.material]).forEach(x=>{const u=x.userData;if(x.color&&u.c0===undefined)u.c0=x.color.getHex();if(x.color)x.color.setHex(m.col?parseInt(m.col.slice(1),16):u.c0);if(m.rg!=null&&'roughness' in x)x.roughness=m.rg;if(m.mt!=null&&'metalness' in x)x.metalness=m.mt})})}
function kfSample(a,t,e){if(t<=a[0][0])return a[0][1];const n=a.length-1;if(t>=a[n][0])return a[n][1];let i=0;while(a[i+1][0]<t)i++;const v0=a[i][1],v1=a[i+1][1];if(e==='step')return v0;let u=(t-a[i][0])/(a[i+1][0]-a[i][0]);if(e==='ease')u=u*u*(3-2*u);return v0+(v1-v0)*u}
function kfOp(m,o){const n=document.getElementById('in'+m.id);if(!n||!n.object3D)return;n.object3D.traverse(q=>{if(q.isMesh&&q.material)(Array.isArray(q.material)?q.material:[q.material]).forEach(x=>{x.transparent=true;x.opacity=o})})}
function kfApply(m,t){const k=m.kf,w=document.getElementById('w'+m.id),n=document.getElementById('in'+m.id);if(!k||!w||!n||!w.object3D)return;const V={x:m.x,y:m.y,z:m.z,rx:m.rx,ry:m.ry,rz:m.rz,s:m.s};let o=null;
 for(const p in k.tr){const a=k.tr[p];if(!a.length)continue;const v=kfSample(a,t,k.e);if(p==='o')o=v;else V[p]=v}
 w.object3D.position.set(V.x,V.y,V.z);const r=Math.PI/180;n.object3D.rotation.set(V.rx*r,V.ry*r,V.rz*r);n.object3D.scale.set(V.s*(m.sx||1),V.s*(m.sy||1),V.s*(m.sz||1));if(o!==null)kfOp(m,o)}
AFRAME.registerComponent('kfp',{schema:{id:{type:'int'}},init(){this.on=false},start(){this.on=true;this.t0=AT()},tick(){const q=KF[this.data.id];if(q&&!this.on&&((this.c=(this.c||0)+1)%30===0)){if(q.o!=null&&q.o<1)kfOp(q,q.o);if(q.col||q.rg!=null||q.mt!=null)matApply(q)}if(!this.on)return;const m=KF[this.data.id],k=m&&m.kf;if(!k||!k.d)return;let t=(AT()-this.t0)/1000*(k.sp||1);t=k.loop?t%k.d:Math.min(t,k.d);kfApply(m,t)}});
function textPlane(m){const w=512,h=256,cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d');
 if(m.tb){x.fillStyle=m.tb;x.beginPath();if(x.roundRect)x.roundRect(0,0,w,h,32);else x.rect(0,0,w,h);x.fill()}
 x.fillStyle=m.tc||'#ffffff';x.textAlign='center';x.textBaseline='middle';const words=String(m.txt==null?'Texto':m.txt).split(/\s+/).filter(Boolean);let fs=104,L=[];
 for(;fs>=26;fs-=6){x.font='700 '+fs+'px sans-serif';L=[];let c='';for(const wd of words){const t=c?c+' '+wd:wd;if(x.measureText(t).width>w-48&&c){L.push(c);c=wd}else c=t}L.push(c);if(L.length*fs*1.15<=h-24&&L.every(l=>x.measureText(l).width<=w-40))break}
 const y0=h/2-(L.length-1)*fs*.575;L.forEach((l,i)=>x.fillText(l,w/2,y0+i*fs*1.15));
 return `<a-plane position="0 .5 0" width="1" height=".5" shader="flat" transparent="true" side="double" src="${cv.toDataURL()}"></a-plane>`}
function entityHTML(m){const mt=`material="color:${m.color};metalness:.3;roughness:.35"`;
 const c={knot:`<a-torus-knot radius=".3" radius-tubular=".09" position="0 .45 0" ${mt}></a-torus-knot>`,box:`<a-box position="0 .5 0" ${mt}></a-box>`,
 cone:`<a-cone radius-bottom=".5" radius-top="0" height="1" position="0 .5 0" ${mt}></a-cone>`,sphere:`<a-sphere radius=".5" position="0 .5 0" ${mt}></a-sphere>`,glb:'<a-entity glb-holder></a-entity>'}[m.kind]||(m.kind==='text'?textPlane(m):'');
 KF[m.id]=m;return `<a-entity data-m="${m.id}" id="w${m.id}" kfp="id:${m.id}" position="${m.x} ${m.y} ${m.z}" rotation="90 0 0"><a-entity id="mid${m.id}" anim="type:${m.anim};speed:${m.sp}"><a-entity id="in${m.id}" rotation="${m.rx} ${m.ry} ${m.rz}" scale="${m.s*(m.sx||1)} ${m.s*(m.sy||1)} ${m.s*(m.sz||1)}">${c}${(m.hs||[]).map(h=>ANC.marker(m,h)).join('')}</a-entity></a-entity></a-entity>`}
function mountAll(root,models){models.forEach(m=>{if(m.kind!=='glb')return;const el=root.querySelector('#w'+m.id+' [glb-holder]');if(!el)return;
 const go=()=>el.components['glb-holder'].load(b64buf(m.glb),m.clips);el.hasLoaded?go():el.addEventListener('loaded',go)})}

/* ---- Puntos interactivos con paneles: icono 3D, texto, imagen, video, lista y «mundos». Lo comparten el editor y la página exportada. ---- */
const ANC=(()=>{
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mt=c=>`material="color:${c};metalness:.35;roughness:.4"`;
const orbit=(c,tilt,dur,r)=>`<a-entity rotation="0 0 ${tilt}"><a-torus rotation="90 0 0" radius="${r}" radius-tubular=".004" segments-radial="6" segments-tubular="48" material="shader:flat;color:#ffffff;opacity:.55;transparent:true"></a-torus><a-entity animation="property:rotation;to:0 360 0;dur:${dur};loop:true;easing:linear"><a-sphere radius=".055" position="${r} 0 0" ${mt(c)}></a-sphere></a-entity></a-entity>`;
const gear=(c,n,r,x,rev,dur)=>{let t='';for(let k=0;k<n;k++){const a=k*2*Math.PI/n;t+=`<a-box width=".07" height=".07" depth=".05" position="${((r+.02)*Math.cos(a)).toFixed(3)} 0 ${((r+.02)*Math.sin(a)).toFixed(3)}" rotation="0 ${(-a*180/Math.PI).toFixed(1)} 0" ${mt(c)}></a-box>`}
 return `<a-entity position="${x} .1 0"><a-entity animation="property:rotation;to:0 ${rev?-360:360} 0;dur:${dur};loop:true;easing:linear"><a-cylinder radius="${r}" height=".07" ${mt(c)}></a-cylinder>${t}</a-entity></a-entity>`};
/* id:[nombre, color por defecto, constructor] · cada icono mide cerca de 1 unidad */
const ICONS={
 dot:['Punto brillante','#ffd166',c=>`<a-sphere radius=".38" position="0 .3 0" material="shader:flat;color:${c};opacity:.95" animation="property:scale;dir:alternate;dur:700;loop:true;to:1.4 1.4 1.4;easing:easeInOutSine"></a-sphere>`],
 atom:['Átomo','#D6156B',c=>`<a-entity position="0 .3 0"><a-sphere radius=".17" ${mt(c)} animation="property:scale;dir:alternate;to:1.12 1.12 1.12;dur:900;loop:true;easing:easeInOutSine"></a-sphere>${orbit(c,0,4200,.34)}${orbit(c,60,5600,.4)}${orbit(c,-60,7000,.46)}</a-entity>`],
 campus:['Edificio','#1E88FF',c=>`<a-entity animation="property:rotation;to:0 360 0;dur:16000;loop:true;easing:linear"><a-box width=".7" height=".05" depth=".5" position="0 .025 0" ${mt('#2b2b33')}></a-box><a-box width=".22" height=".5" depth=".22" position="0 .3 0" ${mt(c)}></a-box><a-box width=".2" height=".3" depth=".2" position="-.25 .2 0" ${mt(c)}></a-box><a-box width=".2" height=".22" depth=".2" position=".25 .16 0" ${mt(c)}></a-box><a-cone radius-bottom=".16" radius-top="0" height=".14" position="0 .62 0" ${mt('#ffffff')}></a-cone></a-entity>`],
 steps:['Escalera','#22C1D6',c=>{let q='';for(let i=0;i<5;i++){const h=.08*(i+1);q+=`<a-box width=".17" height="${h}" depth=".3" position="${(-.36+i*.18).toFixed(2)} ${(h/2).toFixed(3)} 0" ${mt(c)}></a-box>`}
  return `<a-entity>${q}<a-sphere radius=".06" material="shader:flat;color:#ffffff" position="-.36 .14 0" animation="property:position;from:-.36 .14 0;to:.36 .5 0;dir:alternate;dur:3200;loop:true;easing:easeInOutSine"></a-sphere></a-entity>`}],
 gears:['Engranajes','#FF7A1A',c=>`<a-entity>${gear(c,10,.22,-.22,false,7000)}${gear('#ffffff',8,.18,.22,true,5700)}</a-entity>`],
 plant:['Planta','#9BDB00',c=>`<a-entity scale=".01 .01 .01" animation="property:scale;to:1 1 1;dur:1600;easing:easeOutElastic"><a-cylinder radius=".17" height=".16" position="0 .08 0" ${mt('#8a5a3c')}></a-cylinder><a-cylinder radius=".02" height=".42" position="0 .37 0" ${mt('#3f8f2f')}></a-cylinder><a-sphere radius=".13" scale="1 .25 .55" position=".14 .34 0" rotation="0 0 25" ${mt(c)}></a-sphere><a-sphere radius=".13" scale="1 .25 .55" position="-.14 .44 0" rotation="0 0 -25" ${mt(c)}></a-sphere><a-sphere radius=".1" scale="1 .25 .55" position=".11 .54 0" rotation="0 0 20" ${mt(c)}></a-sphere><a-sphere radius=".06" position="0 .6 0" ${mt('#ffffff')} animation="property:scale;dir:alternate;to:1.3 1.3 1.3;dur:800;loop:true;easing:easeInOutSine"></a-sphere></a-entity>`],
 pin:['Pin','#E5383B',c=>`<a-entity animation="property:position;dir:alternate;from:0 0 0;to:0 .08 0;dur:900;loop:true;easing:easeInOutSine"><a-cone radius-bottom=".18" radius-top="0" height=".4" position="0 .2 0" rotation="180 0 0" ${mt(c)}></a-cone><a-sphere radius=".2" position="0 .5 0" ${mt(c)}></a-sphere><a-sphere radius=".07" position="0 .5 .14" material="shader:flat;color:#ffffff"></a-sphere></a-entity>`],
 star:['Estrella','#FFB84D',c=>`<a-octahedron radius=".34" position="0 .35 0" ${mt(c)} animation="property:rotation;to:0 360 0;dur:6000;loop:true;easing:linear"></a-octahedron>`]
};
const ac=h=>h.color||(ICONS[h.icon]||ICONS.dot)[1];
const mount=()=>ANC.mount||document.body;
let cur=null,tab=null,hid=[],root=null,css=false;
const CSS=`#ancp{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:12;max-width:560px;margin:0 auto;max-height:54vh;display:flex;flex-direction:column;background:rgba(18,18,24,.95);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.14);border-top:3px solid var(--wc,#ff6b70);border-radius:20px;color:#f4f4f7;font:400 .92rem/1.45 system-ui,sans-serif;box-shadow:0 24px 60px rgba(0,0,0,.5);animation:rise .35s both}#ancp.ed{position:absolute;bottom:10px;max-height:62%;z-index:30}#ancp[hidden]{display:none}#ancp .ph{display:flex;align-items:center;gap:10px;padding:12px 14px 6px}#ancp .ph>div{flex:1;min-width:0}#ancp .ph small{display:block;color:#b4b4c0;font-size:.74rem}#ancp .ph b{display:block;font-size:1.02rem;color:var(--wc);filter:brightness(1.25);overflow-wrap:anywhere}#ancp button{min-height:38px;padding:0 14px;border-radius:12px;background:rgba(255,255,255,.1);color:#fff;font:600 .82rem system-ui,sans-serif;border:0;cursor:pointer}#ancp .pt{display:flex;gap:6px;padding:4px 14px}#ancp .pt button{flex:1}#ancp .pt button.on{background:var(--wc);color:#101014}#ancp .pb{padding:8px 14px;overflow:auto;flex:1;min-height:0}#ancp .pb p{margin:0 0 10px;white-space:pre-wrap}#ancp .pb img{display:block;width:100%;max-height:28vh;object-fit:cover;border-radius:12px;margin:0 0 10px}#ancp .pb ol{list-style:none;margin:0;padding:0;display:grid;gap:8px}#ancp .pb li{display:grid;grid-template-columns:48px 1fr;gap:8px}#ancp .pb li.n{grid-template-columns:1fr}#ancp .pb li b{color:var(--wc);filter:brightness(1.25)}#ancp video{width:100%;border-radius:12px;background:#000;max-height:30vh}#ancp .vp{display:grid;place-items:center;gap:6px;text-align:center;padding:18px 12px;border-radius:12px;border:1px dashed var(--wc);background:rgba(255,255,255,.04)}#ancp .vp svg{width:40px;height:40px;fill:var(--wc)}#ancp .vp small{color:#b4b4c0}#ancp .pn{display:flex;justify-content:space-between;padding:6px 14px 12px}`;
const PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
const lines=h=>String(h.list||'').split('\n').map(l=>{const i=l.indexOf('|');return i>0?{y:l.slice(0,i).trim(),t:l.slice(i+1).trim()}:{y:'',t:l.trim()}}).filter(x=>x.t);
const sibs=m=>(m.hs||[]).filter(x=>x.act==='world'&&!x.off);
function box(){let p=document.getElementById('ancp');if(!p){if(!css){const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);css=true}
 p=document.createElement('div');p.id='ancp';p.hidden=true;if(ANC.ed)p.className='ed';
 p.addEventListener('pointerdown',e=>e.stopPropagation());
 p.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&cur){const a=b.dataset.a,t=b.dataset.t;if(a==='x')close();else if(a==='p'||a==='n'){const L=sibs(cur.m),i=L.findIndex(x=>x.id===cur.h.id);if(L.length>1)openWorld(cur.m,L[(i+(a==='n'?1:L.length-1))%L.length])}else if(t){tab=t;render()}}e.stopPropagation()});
 mount().appendChild(p)}return p}
function render(){const p=box();if(!cur)return;const {m,h}=cur,li=lines(h),world=h.act==='world',L=world?sibs(m):[],secs=[];
 if(h.video||h.vph)secs.push(['video','Video']);if(h.text||h.img||!(h.video||h.vph||li.length))secs.push(['info','Información']);if(li.length)secs.push(['list',h.ltt||'Hitos']);
 if(!tab||!secs.some(x=>x[0]===tab))tab=secs[0][0];
 let body='';if(tab==='video')body=h.video?`<video src="${esc(h.video)}" controls playsinline preload="metadata"></video>`:`<div class="vp">${PLAY}<b>Video próximamente</b><small>${esc(h.vph)}</small></div>`;
 else if(tab==='list')body='<ol>'+li.map(x=>x.y?`<li><b>${esc(x.y)}</b><span>${esc(x.t)}</span></li>`:`<li class="n"><span>${esc(x.t)}</span></li>`).join('')+'</ol>';
 else body=(h.img?`<img src="${esc(h.img)}" alt="">`:'')+(h.text?`<p>${esc(h.text)}</p>`:'');
 const idx=L.findIndex(x=>x.id===h.id);
 p.style.setProperty('--wc',ac(h));
 p.innerHTML=`<div class="ph"><div>${L.length>1?`<small>Mundo ${idx+1} de ${L.length}</small>`:''}<b>${esc(h.title)}</b></div><button data-a="x">${world?'Volver':'Cerrar'}</button></div>`
  +(secs.length>1?`<div class="pt">${secs.map(x=>`<button data-t="${x[0]}" class="${tab===x[0]?'on':''}">${x[1]}</button>`).join('')}</div>`:'')
  +`<div class="pb">${body}</div>`+(L.length>1?'<div class="pn"><button data-a="p">‹ Anterior</button><button data-a="n">Siguiente ›</button></div>':'');p.hidden=false}
function close(){if(root&&root.parentNode)root.parentNode.removeChild(root);root=null;hid.forEach(e=>e.setAttribute('visible',true));hid=[];cur=null;const p=document.getElementById('ancp');if(p){p.hidden=true;p.innerHTML=''}}
function worldHTML(h){const c=ac(h),z=(+h.isz||1)*.85,ic=(ICONS[h.icon]||ICONS.dot)[2](c);
 return `<a-entity class="wdr" rotation="90 0 0"><a-circle rotation="-90 0 0" position="0 .004 0" radius=".62" material="shader:flat;color:${c};opacity:.28;transparent:true" animation="property:scale;from:.2 .2 .2;to:1 1 1;dur:600;easing:easeOutCubic"></a-circle><a-ring rotation="-90 0 0" position="0 .008 0" radius-inner=".6" radius-outer=".63" material="shader:flat;color:${c};opacity:.95;transparent:true" animation="property:scale;from:.2 .2 .2;to:1 1 1;dur:600;easing:easeOutCubic"></a-ring><a-light type="point" color="${c}" intensity="1.3" distance="3" position="0 .8 .2"></a-light>`
 +(h.glb?`<a-entity gltf-model="${esc(h.glb)}" position="0 .08 0" scale="${z*.7} ${z*.7} ${z*.7}" animation="property:rotation;to:0 360 0;dur:14000;loop:true;easing:linear"></a-entity>`:`<a-entity position="0 .08 0" scale=".001 .001 .001" animation="property:scale;to:${z} ${z} ${z};dur:700;easing:easeOutBack">${ic}</a-entity>`)+'</a-entity>'}
function openWorld(m,h){const w=document.getElementById('w'+m.id),host=w&&w.parentElement;close();if(!host)return;cur={m,h};tab=null;
 hid=[...host.querySelectorAll(':scope > [data-m]')].filter(e=>e.object3D&&e.object3D.visible);hid.forEach(e=>e.setAttribute('visible',false));
 host.insertAdjacentHTML('beforeend',worldHTML(h));root=host.lastElementChild;render()}
function show(m,h){close();cur={m,h};tab=null;render()}
addEventListener('keydown',e=>{if(e.key==='Escape'&&cur)close()});
return{ICONS,ed:false,mount:null,esc,
 marker(m,h){if(h.off&&!ANC.ed)return'';const ic=ICONS[h.icon]||ICONS.dot,c=h.off?'#888888':ac(h),k=m.id+':'+h.id,z=(+h.isz||1)*.16,inner=ic[2](c).replace(/<a-(?!entity)[a-z-]+/g,t=>t+' data-hs="'+k+'"');
  return `<a-entity data-hs="${k}" position="${h.x} ${h.y} ${h.z}" scale="${z} ${z} ${z}"><a-entity position="0 -.3 0">${inner}</a-entity><a-sphere data-hs="${k}" radius=".7" material="opacity:0;transparent:true;depthWrite:false"></a-sphere></a-entity>`},
 tap(m,h){if(!m||!h||h.act==='none')return;if(h.act==='world'){openWorld(m,h);return}
  if(h.act!=='anim')show(m,h);if(h.act==='anim'||h.act==='both'){const e=document.getElementById('w'+m.id),c=e&&e.components.kfp;c&&c.start()}},
 close,get open(){return !!cur}}})();
