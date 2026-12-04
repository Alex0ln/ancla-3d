/* Arranque de la experiencia exportada: cámara, seguimiento de imagen con MindAR y escena A-Frame. Se copia en la página exportada. */
const $=id=>document.getElementById(id);
const showErr=m=>{const e=$('err');e.textContent=m;e.hidden=false;$('load').hidden=true;e.onclick=()=>{e.hidden=true}};window.addEventListener('error',e=>showErr('Error: '+e.message));window.addEventListener('unhandledrejection',e=>showErr('Error: '+((e.reason&&e.reason.message)||e.reason)));
$('mute').onclick=()=>{window.__m=!window.__m;(window.AUD||[]).forEach(a=>a&&(a.muted=window.__m));$('mute').textContent=window.__m?'Sonido: no':'Sonido: sí';if(window.__m&&window.ANC)ANC.hush()};
const mb=b64buf(__MIND),rf=window.fetch.bind(window);window.fetch=(u,o)=>(typeof u==='string'&&u.startsWith('mind://'))?Promise.resolve(new Response(mb)):rf(u,o);
$('go').onclick=()=>{if(!window.__demo&&(!window.isSecureContext||!navigator.mediaDevices)){$('msg').textContent='La cámara necesita una página segura (https://). Sube el archivo a un hosting con HTTPS.';return}window.AUD=__P.targets.map(t=>{if(!t.snd)return null;const a=new Audio(t.snd);a.loop=true;a.play().then(()=>a.pause()).catch(()=>{});return a});$('start').hidden=true;setTimeout(()=>gfire('start'),600);$('hud').hidden=false;$('load').hidden=false;$('reticle').hidden=false;if(window.AUD.some(Boolean))$('mute').hidden=false;
 const tg=__P.targets.map((t,i)=>`<a-entity ${window.__demo?'':'mindar-image-target="targetIndex:'+i+'"'} id="tg${i}"><a-light type="ambient" intensity="${1.1*(t.amb==null?1:t.amb)}"></a-light><a-light type="directional" intensity="${1.2*(t.dir==null?1:t.dir)}" position="1 2 3"></a-light><a-entity id="uw${i}">${t.models.map(entityHTML).join('')}</a-entity></a-entity>`).join('');
 $('stage').innerHTML=`<a-scene ${window.__demo?'':'mindar-image="imageTargetSrc: mind://local; uiLoading:no; uiScanning:no; uiError:no; maxTrack:3; filterMinCF:0.0005; filterBeta:0.01; missTolerance:6"'} color-space="sRGB" renderer="colorManagement:true;alpha:true" embedded vr-mode-ui="enabled:false" device-orientation-permission-ui="enabled:false"><a-camera position="${window.__demo?'0 0.35 1.7':'0 0 0'}" look-controls="enabled:false" wasd-controls="enabled:false"></a-camera>${window.__demo?'<a-plane position="0 0 -0.01" width="1" height="1" material="color:#ffffff;opacity:.08;transparent:true"></a-plane>':''}${tg}</a-scene>`;
 const sc=$('stage').firstElementChild,go=()=>__P.targets.forEach((t,i)=>{const e=$('tg'+i);mountAll(e,t.models);
  e.addEventListener('targetFound',()=>{$('chip').textContent='Detectado: '+t.name;$('chip').classList.add('on');$('reticle').hidden=true;AUD[i]&&(AUD[i].currentTime=0,AUD[i].play().catch(()=>{}));gfire('found',t.id);window.__det=i;$('fix').textContent='Fijar modelo';$('tools').hidden=false;$('hint').hidden=true;e.querySelectorAll('[anim]').forEach(a=>{if(a.components.anim)a.components.anim.t0=AT()});e.querySelectorAll('[kfp]').forEach(a=>{const c=a.components.kfp;c&&(KF[c.data.id].kf||{}).auto!==false&&c.start()})});
  e.addEventListener('targetLost',()=>{AUD[i]&&AUD[i].pause();gfire('lost',t.id);if(window.__det===i){window.__det=null;$('fix').textContent='Colocar modelo';if(window.__fx==null)$('tools').hidden=true}$('chip').textContent='Buscando imágenes…';$('chip').classList.remove('on');$('reticle').hidden=false})});
 sc.addEventListener('arReady',()=>{$('load').hidden=true;$('hint').hidden=false});sc.addEventListener('arError',()=>showErr('No se pudo usar la cámara. Revisa el permiso del navegador y abre la página con HTTPS.'));sc.hasLoaded?go():sc.addEventListener('loaded',go);if(window.__demo)setTimeout(()=>{$('load').hidden=true;$('reticle').hidden=true;$('hint').hidden=true;const e=$('tg0');e&&e.emit('targetFound')},1800)};
const _st=document.createElement('style');_st.textContent='#info{position:fixed;left:12px;right:12px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:9;background:rgba(22,22,28,.92);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);color:#f4f4f7;border:1px solid rgba(255,255,255,.14);border-radius:20px;padding:16px 18px;box-shadow:0 24px 60px rgba(0,0,0,.5);max-width:520px;max-height:60vh;overflow:auto;margin:0 auto;font:400 .94rem/1.45 system-ui,sans-serif;animation:rise .35s both}#info[hidden]{display:none}#info b{display:block;font-size:1.02rem;margin-bottom:6px;color:#ff8a8f}#info p{margin:0 0 12px;white-space:pre-wrap}#info button{min-height:40px;padding:0 18px;border-radius:12px;background:linear-gradient(135deg,#c13a40,#dc4640);color:#fff;font:700 .85rem system-ui,sans-serif;border:0;cursor:pointer}';document.head.appendChild(_st);
const _in=document.createElement('div');_in.id='info';_in.hidden=true;document.body.appendChild(_in);
const _vis=o=>{while(o){if(!o.visible)return false;o=o.parent}return true};
document.addEventListener('click',e=>{const sc=document.querySelector('a-scene');if(!sc||!sc.camera||!sc.canvas||e.target.closest('#info,#ancp,#hud,#start'))return;const TH=AFRAME.THREE,r=sc.canvas.getBoundingClientRect(),rc=new TH.Raycaster();rc.setFromCamera(new TH.Vector2((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1),sc.camera);
 if(STORY.hit(rc))return;
 {const hn=ANC.hit(rc);if(hn!=null){ANC.node(hn);return}}
 let best=null;document.querySelectorAll('[data-hs]').forEach(el=>{if(!_vis(el.object3D))return;const q=rc.intersectObject(el.object3D,true)[0];if(q&&(!best||q.distance<best.d))best={d:q.distance,id:el.dataset.hs}});
 let a,q;if(best){const p=best.id.split(':');a=p[0];const m=KF[a];q=m&&(m.hs||[]).find(x=>x.id==p[1])}else{let bm=null;document.querySelectorAll('[data-m]').forEach(el=>{if(!_vis(el.object3D))return;const z=rc.intersectObject(el.object3D,true)[0];if(z&&(!bm||z.distance<bm.d))bm={d:z.distance,id:el.dataset.m}});if(bm){a=bm.id;const m=KF[a];q=m&&m.tap}}
 if(a!=null)gfire('tap',+a);if(!q||q.act==='none')return;if(best){ANC.tap(KF[a],q);return}
 if(q.act!=='anim'){_in.innerHTML='<b></b><p></p><button id="ic">Cerrar</button>';_in.querySelector('b').textContent=q.title;_in.querySelector('p').textContent=q.text;_in.hidden=false;ANC.say(q.title+'. '+q.text);$('ic').onclick=()=>{_in.hidden=true;ANC.hush()}}
 if(q.act==='anim'||q.act==='both'){const c=document.getElementById('w'+a).components.kfp;c&&c.start()}});
const GR=(__P.targets[0]||{}).gr||{n:[],l:[]};
function grun(id){GR.l.filter(l=>l[0]===id).forEach(l=>gexec(GR.n.find(n=>n.id===l[1])))}
function gexec(n){if(!n)return;const el=n.m!=null&&document.getElementById('w'+n.m),m=n.m!=null&&KF[n.m];
 if(n.t==='show'&&el)el.setAttribute('visible',true);else if(n.t==='hide'&&el)el.setAttribute('visible',false);
 else if(n.t==='anim'&&el){const c=el.components.kfp;c&&c.start()}
 else if(n.t==='color'&&m){m.col=n.c||'#ffffff';matApply(m)}
 else if(n.t==='text'){_in.innerHTML='<b></b><p></p><button id="ic">Cerrar</button>';_in.querySelector('p').textContent=n.s||'';_in.hidden=false;if(!ANC.open)ANC.say(n.s||'');$('ic').onclick=()=>{_in.hidden=true;ANC.hush()};const k=window.__gk=(window.__gk||0)+1;setTimeout(()=>{if(window.__gk===k)_in.hidden=true},(n.d==null?3:n.d)*1000)}
 else if(n.t==='wait'){setTimeout(()=>grun(n.id),(n.d==null?1:n.d)*1000);return}
 grun(n.id)}
function gfire(t,k){GR.n.filter(n=>n.t===t&&(n.k==null||n.k===k)).forEach(n=>grun(n.id))}
const SC=()=>document.querySelector('a-scene'),T3=()=>AFRAME.THREE,tgOf=()=>$('tg'+window.__fx),act=()=>window.__fx!=null?window.__fx:window.__det,uwOf=()=>act()==null?null:$('uw'+act()),HT=$('hint').textContent;window.__mode='rot';
const setMode=m=>{window.__mode=m;$('md').textContent=m==='rot'?'Girar':'Mover'};
function placeFree(o){const T=T3();o.position.set(0,-0.15,-1.3);o.quaternion.setFromEuler(new T.Euler(-Math.PI/2,0,0));o.scale.setScalar(1.1)}
function fixOn(){const s=SC();if(!s)return;const sys=s.systems&&s.systems['mindar-image-system'],i=window.__det!=null?window.__det:0,e=$('tg'+i);if(!e)return;const o=e.object3D;
 if(!window.__demo){if(window.__det!=null){o.updateMatrixWorld(true);o.matrix.decompose(o.position,o.quaternion,o.scale)}else placeFree(o)}
 o.matrixAutoUpdate=true;o.visible=true;if(!window.__demo&&sys&&sys.controller&&sys.pause){try{sys.pause(true)}catch(_){}}window.__fx=i;setMode('move');$('fix').textContent='Volver a escanear';$('tools').hidden=false;$('reticle').hidden=true;
 const h=$('hint');h.textContent='Arrastra para mover · pellizca para ampliar · dos dedos para girar';h.style.bottom='84px';h.hidden=false}
function fixOff(){const s=SC(),sys=s&&s.systems&&s.systems['mindar-image-system'],e=tgOf();if(e&&!window.__demo){e.object3D.matrixAutoUpdate=false;e.object3D.visible=false}if(!window.__demo&&sys&&sys.controller&&sys.unpause){try{sys.unpause()}catch(_){}}
 window.__fx=null;window.__det=null;setMode('rot');$('fix').textContent='Colocar modelo';$('tools').hidden=true;$('reticle').hidden=false;const h=$('hint');h.textContent=HT;h.style.bottom=''}
$('fix').onclick=()=>window.__fx==null?fixOn():fixOff();
const zoomF=f=>{const e=uwOf();if(!e)return;const o=e.object3D;o.scale.setScalar(Math.min(6,Math.max(.2,o.scale.x*f)))};
const tiltA=a=>{const e=uwOf();if(!e)return;const T=T3();e.object3D.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),a))};
const rotW=(ax,ay,az)=>{const e=uwOf(),t=$('tg'+act());if(!e||!t)return;const T=T3(),wq=new T.Quaternion();t.object3D.getWorldQuaternion(wq);const d=new T.Quaternion().setFromEuler(new T.Euler(ay,ax,az,'YXZ'));e.object3D.quaternion.premultiply(wq.clone().conjugate().multiply(d).multiply(wq))};
const spinA=a=>{const e=uwOf();if(!e)return;const T=T3();e.object3D.quaternion.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),a))};
$('zi').onclick=()=>zoomF(1.2);$('zo').onclick=()=>zoomF(1/1.2);$('rl').onclick=()=>rotW(-Math.PI/6,0,0);$('rr').onclick=()=>rotW(Math.PI/6,0,0);$('ru').onclick=()=>rotW(0,-Math.PI/6,0);$('rd').onclick=()=>rotW(0,Math.PI/6,0);$('md').onclick=()=>{if(window.__fx!=null)setMode(window.__mode==='rot'?'move':'rot')};
$('pz').onclick=()=>{if(!window.__paused){window.__paused=true;window.__ps=performance.now();$('pz').textContent='Seguir'}else{window.__pt=(window.__pt||0)+performance.now()-window.__ps;window.__paused=false;$('pz').textContent='Pausa'}};
$('ct').onclick=()=>{const u=uwOf();if(u){u.object3D.quaternion.identity();u.object3D.scale.setScalar(1)}const e=tgOf();if(!e)return;if(window.__demo){e.object3D.position.set(0,0,0);e.object3D.scale.setScalar(1)}else placeFree(e.object3D)};
const lastP=new Map(),stg=$('stage');
stg.addEventListener('pointerdown',e=>{if(act()!=null)lastP.set(e.pointerId,[e.clientX,e.clientY])});
stg.addEventListener('pointermove',e=>{if(window.__orbit||act()==null||!lastP.has(e.pointerId))return;const t=tgOf()||$('tg'+act());if(!t)return;const o=t.object3D,p=lastP.get(e.pointerId),s=SC();
 if(lastP.size===1&&(window.__fx==null||window.__mode==='rot')){rotW((e.clientX-p[0])*.01,(e.clientY-p[1])*.01,0)}
 else if(lastP.size===1){const T=T3(),cp=new T.Vector3(),wp=new T.Vector3();s.camera.getWorldPosition(cp);o.getWorldPosition(wp);const d=cp.distanceTo(wp)||1.3,k=2*d*Math.tan(s.camera.fov*Math.PI/360)/innerHeight;o.position.x+=(e.clientX-p[0])*k;o.position.y-=(e.clientY-p[1])*k}
 else if(lastP.size===2){const oth=[...lastP.keys()].find(id=>id!==e.pointerId),q=lastP.get(oth),a0=Math.hypot(p[0]-q[0],p[1]-q[1]),a1=Math.hypot(e.clientX-q[0],e.clientY-q[1]);if(a0>0)zoomF(a1/a0);rotW(0,0,-(Math.atan2(e.clientY-q[1],e.clientX-q[0])-Math.atan2(p[1]-q[1],p[0]-q[0])))}
 lastP.set(e.pointerId,[e.clientX,e.clientY])});
['pointerup','pointercancel','pointerleave'].forEach(n=>stg.addEventListener(n,e=>lastP.delete(e.pointerId)));
stg.addEventListener('wheel',e=>{if(window.__orbit||act()==null)return;e.preventDefault();zoomF(e.deltaY<0?1.1:.9)},{passive:false});
$('demo').onclick=()=>{window.__demo=1;$('go').onclick()};
$('stop').onclick=()=>location.reload();
