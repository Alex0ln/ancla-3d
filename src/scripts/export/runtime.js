/* Motor de la experiencia exportada: carga modelos, animaciones, sonido y ejecuta los eventos. Se copia dentro de la página AR exportada. */
function b64buf(b){const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u.buffer}
AFRAME.registerComponent('glb-holder',{init(){this.mixer=null},
 load(buf,clips){const T=AFRAME.THREE;new T.GLTFLoader().parse(buf,'',g=>{const o=g.scene,tmp=new T.Group();tmp.add(o);tmp.updateMatrixWorld(true);
  const b=new T.Box3().setFromObject(o),s=b.getSize(new T.Vector3()),c=b.getCenter(new T.Vector3()),k=1/Math.max(s.x,s.y,s.z,1e-6);
  const w=new T.Group();o.scale.setScalar(k);o.position.set(-c.x*k,-b.min.y*k,-c.z*k);w.add(o);this.el.setObject3D('mesh',w);
  if(clips&&g.animations.length){this.mixer=new T.AnimationMixer(o);g.animations.forEach(a=>this.mixer.clipAction(a).play())}this.el.emit('glb-ready',{o})},e=>console.error(e))},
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
 if(m.st)el.addEventListener('glb-ready',e=>STORY.attach(m,e.detail.o),{once:true});const go=()=>el.components['glb-holder'].load(b64buf(m.glb),m.clips);el.hasLoaded?go():el.addEventListener('loaded',go)})}

/* ---- Puntos interactivos: iconos 3D, mundos con línea de tiempo en 3D, tarjetas flotantes y detalle opcional. Lo comparten el editor y la página exportada. ---- */
AFRAME.registerComponent('billb',{init(){this.q=new AFRAME.THREE.Quaternion();this.p=new AFRAME.THREE.Quaternion()},tick(){const c=this.el.sceneEl.camera,o=this.el.object3D;if(!c||!o.parent)return;c.getWorldQuaternion(this.q);o.parent.getWorldQuaternion(this.p);o.quaternion.copy(this.p.invert().multiply(this.q))}});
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
const TH=()=>AFRAME.THREE;
let cur=null,tab=null,detail=false,hid=[],root=null,cards=null,css=false,W=null,timers=[];
const later=(f,ms)=>{const t=setTimeout(f,ms);timers.push(t);return t};
/* ---------- narración: voz en español del dispositivo, o locución grabada (h.aud + h.cues) ---------- */
const VO=(()=>{const ok=typeof speechSynthesis!=='undefined'&&typeof SpeechSynthesisUtterance!=='undefined';let on=true,v=null,u0=null,rec=null,ka=0;
 const pick=()=>{if(!ok)return null;const L=speechSynthesis.getVoices().filter(x=>/^es([-_]|$)/i.test(x.lang));if(!L.length)return null;
  const sc=x=>(/natural|neural|online|premium|enhanced|mejorada/i.test(x.name)?8:0)+(/google/i.test(x.name)?5:0)+(/es[-_](co|419|mx|us|ar|cl|pe)/i.test(x.lang)?3:0)+(/salome|paulina|dalia|m[oó]nica|sabina|helena|elvira|marisol|jorge|gonzalo|lupe|francisca/i.test(x.name)?2:0);
  return L.slice().sort((a,b)=>sc(b)-sc(a))[0]};
 if(ok){v=pick();speechSynthesis.addEventListener&&speechSynthesis.addEventListener('voiceschanged',()=>{v=pick()})}
 const muted=()=>!on||!!window.__m;
 const duck=d=>{(window.AUD||[]).forEach(a=>{if(a)a.volume=d?.15:1});window.ANCMUS&&(window.ANCMUS.volume=d?.12:.45)};
 const hush=()=>{clearInterval(ka);if(ok)try{speechSynthesis.cancel()}catch(_){}u0=null;if(rec){rec.pause()}duck(false)};
 const est=t=>Math.min(12000,1800+String(t||'').length*62);
 function say(t,done){hush();t=String(t||'').replace(/\s+/g,' ').trim();if(!t||muted()||!ok){if(done)later(done,t?est(t):1500);return}
  const u=new SpeechSynthesisUtterance(t);v=v||pick();if(v){u.voice=v;u.lang=v.lang}else u.lang='es-CO';u.rate=1;u.pitch=1;u0=u;duck(true);
  const end=()=>{if(u0!==u)return;u0=null;clearInterval(ka);duck(false);if(done)later(done,650)};u.onend=end;u.onerror=end;try{speechSynthesis.speak(u)}catch(_){u0=null;clearInterval(ka);duck(false);if(done)later(done,est(t));return}later(()=>{if(u0===u){try{speechSynthesis.cancel()}catch(_){}end()}},est(t)*1.6+3000);
  /* Chrome corta las frases largas a los ~15 s si no se «despierta» la síntesis */
  ka=setInterval(()=>{if(!speechSynthesis.speaking){clearInterval(ka);return}speechSynthesis.pause();speechSynthesis.resume()},10000)}
 /* locución grabada: un archivo por mundo y una marca (segundos) por paso: intro, hito 1, hito 2… */
 function track(h,onStep){hush();if(!h.aud)return false;const cues=String(h.cues||'0').split(/[,;\s]+/).map(Number).filter(Number.isFinite);
  rec=rec&&rec.src===h.aud?rec:new Audio(h.aud);rec.currentTime=0;rec.muted=muted();let k=-2;
  rec.ontimeupdate=()=>{let j=0;for(let i=0;i<cues.length;i++)if(rec.currentTime>=cues[i])j=i;if(j!==k){k=j;onStep(j-1)}};
  rec.onplay=()=>duck(true);rec.onpause=rec.onended=()=>duck(false);rec.play().catch(()=>{});
  return {seek:i=>{const c=cues[i+1];if(c!=null&&rec){rec.currentTime=c;rec.play().catch(()=>{})}}}}
 return{say,hush,track,ok,get on(){return on},set on(x){on=x;if(rec)rec.muted=muted();if(!x)hush()}}})();
const NAR=(h,i)=>{if(!W)return'';if(i<0)return h.title+'. '+String(h.text||'').split('\n\n').join('. ');const x=W.li[i];return (x.y?x.y.replace(/^Años /,'Años ')+'. ':'')+x.t};
let TRK=null;
const stop=()=>{timers.forEach(clearTimeout);timers=[]};
const CSS=`@keyframes ancpop{from{opacity:0;transform:translateY(34px) scale(.95)}60%{transform:translateY(-4px) scale(1.01)}to{opacity:1;transform:none}}#ancp{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:12;max-width:520px;margin:0 auto;max-height:50vh;display:flex;flex-direction:column;background:rgba(14,14,20,.88);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.12);border-radius:22px;color:#f4f4f7;font:400 .9rem/1.4 system-ui,sans-serif;box-shadow:0 0 0 1px color-mix(in srgb,var(--wc,#ff6b70) 55%,transparent),0 18px 50px rgba(0,0,0,.55),0 0 46px -12px var(--wc,#ff6b70);animation:ancpop .5s cubic-bezier(.2,.9,.3,1) both;overflow:hidden}#ancp.ed{position:absolute;bottom:10px;max-height:62%;z-index:30}#ancp[hidden]{display:none}#ancp:before{content:"";height:3px;background:linear-gradient(90deg,transparent,var(--wc),transparent)}#ancp .ph{display:flex;align-items:center;gap:10px;padding:10px 14px 4px}#ancp .ph>div{flex:1;min-width:0}#ancp .ph small{display:block;color:#b4b4c0;font-size:.72rem;letter-spacing:.04em;text-transform:uppercase}#ancp .ph b{display:block;font-size:1.02rem;color:var(--wc);filter:brightness(1.3);overflow-wrap:anywhere}#ancp button{min-height:36px;padding:0 13px;border-radius:12px;background:rgba(255,255,255,.1);color:#fff;font:600 .8rem system-ui,sans-serif;border:0;cursor:pointer}#ancp button:active{transform:scale(.96)}#ancp .st{display:flex;align-items:center;gap:8px;padding:2px 14px}#ancp .st span{flex:1;text-align:center;font-weight:700}#ancp .st button{width:44px;padding:0;background:var(--wc);color:#101014}#ancp .pt{display:flex;gap:6px;padding:4px 14px;flex-wrap:wrap}#ancp .pt button.on{background:var(--wc);color:#101014}#ancp .pb{padding:6px 14px;overflow:auto;flex:1;min-height:0}#ancp .pb p{margin:0 0 10px;white-space:pre-wrap}#ancp .pb img{display:block;width:100%;max-height:26vh;object-fit:cover;border-radius:12px;margin:0 0 10px}#ancp .pb ol{list-style:none;margin:0;padding:0;display:grid;gap:8px}#ancp .pb li{display:grid;grid-template-columns:48px 1fr;gap:8px}#ancp .pb li.n{grid-template-columns:1fr}#ancp .pb li b{color:var(--wc);filter:brightness(1.25)}#ancp video{width:100%;border-radius:12px;background:#000;max-height:28vh}#ancp .vp{display:grid;place-items:center;gap:6px;text-align:center;padding:16px 12px;border-radius:12px;border:1px dashed var(--wc);background:rgba(255,255,255,.04)}#ancp .vp svg{width:36px;height:36px;fill:var(--wc)}#ancp .vp small{color:#b4b4c0}#ancp .pn{display:flex;justify-content:space-between;padding:4px 14px 10px}#ancp .pn button{background:transparent;color:#b4b4c0}`;
const PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
const lines=h=>String(h.list||'').split('\n').map(l=>{const p=l.split('|').map(x=>x.trim());if(p.length<2)return{y:'',t:p[0]||''};let ic=null;if(p.length>=3&&ICONS[p[p.length-1]]){ic=p.pop()}return{y:p[0],t:p.slice(1).join('|'),ic}}).filter(x=>x.t);
const sibs=m=>(m.hs||[]).filter(x=>x.act==='world'&&!x.off);
/* ---------- texturas dibujadas con canvas ---------- */
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
const cvs=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c.toDataURL('image/png')};
function wrap(g,t,mw,maxL){const ws=String(t).split(/\s+/).filter(Boolean),L=[];let c='',i=0;for(;i<ws.length;i++){const s=c?c+' '+ws[i]:ws[i];if(g.measureText(s).width>mw&&c){L.push(c);c=ws[i];if(L.length>=maxL)break}else c=s}
 if(i>=ws.length&&c)L.push(c);if(L.length>maxL)L.length=maxL;const full=L.join(' ').split(/\s+/).length<ws.length;if(full&&L.length){let l=L[L.length-1];while(l&&g.measureText(l+'…').width>mw)l=l.slice(0,-1);L[L.length-1]=l+'…'}return L}
const cardTex=(c,big,title,body)=>cvs(720,400,(g,w,h)=>{g.shadowColor=c;g.shadowBlur=26;rr(g,18,18,w-36,h-36,38);g.fillStyle='rgba(14,14,20,.95)';g.fill();g.shadowBlur=0;g.lineWidth=6;g.strokeStyle=c;g.stroke();
 g.fillStyle=c;rr(g,18,18,w-36,16,8);g.fill();let y=62;g.textBaseline='top';
 if(big){g.font='800 64px system-ui,sans-serif';g.fillStyle=c;g.fillText(big,52,y);y+=82}
 if(title){g.font='800 40px system-ui,sans-serif';g.fillStyle='#ffffff';wrap(g,title,w-104,2).forEach(l=>{g.fillText(l,52,y);y+=48});y+=6}
 g.font='500 31px system-ui,sans-serif';g.fillStyle='#e6e6ee';const mx=Math.max(1,Math.floor((h-60-y)/40));wrap(g,body||'',w-104,mx).forEach(l=>{g.fillText(l,52,y);y+=40})});
const labelTex=(t,c)=>cvs(256,96,(g,w,h)=>{g.shadowColor=c;g.shadowBlur=14;rr(g,10,14,w-20,h-28,34);g.fillStyle=c;g.fill();g.shadowBlur=0;g.font='800 50px system-ui,sans-serif';g.fillStyle='#101014';g.textAlign='center';g.textBaseline='middle';g.fillText(t,w/2,h/2+2)});
function plane(w,h,url,extra){const e=document.createElement('a-plane');e.setAttribute('width',w);e.setAttribute('height',h);e.setAttribute('material',{src:url,shader:'flat',transparent:true,side:'double',alphaTest:.02});if(extra)for(const k in extra)e.setAttribute(k,extra[k]);return e}
function pop(parent,x,y,z,url,w,h,extra){const g=document.createElement('a-entity');g.setAttribute('position',`${x} ${y} ${z}`);g.setAttribute('billb','');g.setAttribute('scale','.001 .001 .001');g.setAttribute('animation',{property:'scale',to:'1 1 1',dur:520,easing:'easeOutBack'});g.appendChild(plane(w,h,url,extra));parent.appendChild(g);return g}
/* ---------- caja del panel ---------- */
function box(){let p=document.getElementById('ancp');if(!p){if(!css){const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);css=true}
 p=document.createElement('div');p.id='ancp';p.hidden=true;if(ANC.ed)p.className='ed';
 p.addEventListener('pointerdown',e=>e.stopPropagation());
 p.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&cur){const a=b.dataset.a,t=b.dataset.t;
  if(a==='x')close();
  else if(a==='vo'){VO.on=!VO.on;b.textContent=VO.on?'🔊':'🔇';b.setAttribute('aria-label',VO.on?'Silenciar narración':'Activar narración');if(VO.on&&cur){if(W)play(W.i);else VO.say(cur.h.title+'. '+(cur.h.text||''))}}
  else if(a==='mp'||a==='mn'){const L=sibs(cur.m),i=L.findIndex(x=>x.id===cur.h.id);if(L.length>1)openWorld(cur.m,L[(i+(a==='mn'?1:L.length-1))%L.length])}
  else if(a==='sp'||a==='sn'){stop();if(W){const n=W.li.length,i=Math.max(-1,Math.min(n-1,W.i+(a==='sn'?1:-1)));if(TRK){sel(i);TRK.seek(i)}else play(i)}}
  else if(t){if(detail&&tab===t)detail=false;else{detail=true;tab=t}render()}}e.stopPropagation()});
 mount().appendChild(p)}return p}
const secs=(h,world)=>{const li=lines(h),s=[];if(h.video||h.vph)s.push(['video','Video']);if(h.img||String(h.text||'').length>150)s.push(['info','Información']);if(!world&&li.length)s.push(['list',h.ltt||'Hitos']);return s};
function stepTxt(){if(!W)return'';return W.i<0?'Introducción':`${W.i+1} de ${W.li.length}${W.li[W.i].y?' · '+W.li[W.i].y:''}`}
function render(){const p=box();if(!cur)return;const {m,h}=cur,world=cur.kind==='world',L=world?sibs(m):[],S=secs(h,world),idx=L.findIndex(x=>x.id===h.id),li=lines(h);
 let body='';if(detail&&tab){if(tab==='video')body=h.video?`<video src="${esc(h.video)}" controls playsinline preload="metadata"></video>`:`<div class="vp">${PLAY}<b>Video próximamente</b><small>${esc(h.vph)}</small></div>`;
  else if(tab==='list')body='<ol>'+li.map(x=>x.y?`<li><b>${esc(x.y)}</b><span>${esc(x.t)}</span></li>`:`<li class="n"><span>${esc(x.t)}</span></li>`).join('')+'</ol>';
  else body=(h.img?`<img src="${esc(h.img)}" alt="">`:'')+(h.text?`<p>${esc(h.text)}</p>`:'')}
 p.style.setProperty('--wc',ac(h));
 p.innerHTML=`<div class="ph"><div>${L.length>1?`<small>Mundo ${idx+1} de ${L.length}</small>`:''}<b>${esc(h.title)}</b></div><button data-a="vo" aria-label="${VO.on?'Silenciar narración':'Activar narración'}">${VO.on?'🔊':'🔇'}</button><button data-a="x">${world?'Volver':'Cerrar'}</button></div>`
  +(world&&W&&W.li.length?`<div class="st"><button data-a="sp" aria-label="Hito anterior">‹</button><span class="stt">${esc(stepTxt())}</span><button data-a="sn" aria-label="Hito siguiente">›</button></div>`:'')
  +(S.length?`<div class="pt">${S.map(x=>`<button data-t="${x[0]}" class="${detail&&tab===x[0]?'on':''}">${x[1]}</button>`).join('')}</div>`:'')
  +(body?`<div class="pb">${body}</div>`:'')+(L.length>1?'<div class="pn"><button data-a="mp">‹ Mundo anterior</button><button data-a="mn">Mundo siguiente ›</button></div>':'');p.hidden=false}
function close(){stop();VO.hush();TRK=null;W=null;if(root&&root.parentNode)root.parentNode.removeChild(root);root=null;if(cards&&cards.parentNode)cards.parentNode.removeChild(cards);cards=null;hid.forEach(e=>e.setAttribute('visible',true));hid=[];cur=null;detail=false;const p=document.getElementById('ancp');if(p){p.hidden=true;p.innerHTML=''}}
/* ---------- destello al tocar ---------- */
function burst(m,h){const k=m.id+':'+h.id,el=document.querySelector(`[data-hs="${k}"]`),w=document.getElementById('w'+m.id),host=w&&w.parentElement;if(!el||!host||!el.object3D)return;
 const v=new (TH()).Vector3();el.object3D.getWorldPosition(v);host.object3D.worldToLocal(v);const c=ac(h);let s=`<a-entity position="${v.x} ${v.y} ${v.z}" billb><a-ring radius-inner=".05" radius-outer=".065" material="shader:flat;color:${c};opacity:.9;transparent:true" scale=".3 .3 .3" animation="property:scale;to:2.6 2.6 2.6;dur:800;easing:easeOutCubic" animation__f="property:material.opacity;to:0;dur:800;easing:easeInQuad"></a-ring>`;
 for(let i=0;i<9;i++){const a=i*Math.PI*2/9;s+=`<a-sphere radius=".012" material="shader:flat;color:${i%2?'#ffffff':c}" animation="property:position;to:${(Math.cos(a)*.2).toFixed(3)} ${(Math.sin(a)*.2).toFixed(3)} 0;dur:700;easing:easeOutQuad" animation__s="property:scale;to:.01 .01 .01;dur:700;delay:100;easing:easeInQuad"></a-sphere>`}
 host.insertAdjacentHTML('beforeend',s+'</a-entity>');const b=host.lastElementChild;setTimeout(()=>b.parentNode&&b.parentNode.removeChild(b),1000)}
/* ---------- mundos ---------- */
const SH={atom:['a-sphere','radius=".014"'],campus:['a-box','width=".03" height=".03" depth=".03"'],steps:['a-box','width=".03" height=".03" depth=".03"'],gears:['a-torus','radius=".02" radius-tubular=".006"'],plant:['a-sphere','radius=".014"'],pin:['a-cone','radius-bottom=".016" radius-top="0" height=".04"'],star:['a-octahedron','radius=".02"'],dot:['a-sphere','radius=".014"']};
const lay=(h,n)=>{const st=h.icon==='steps';return t=>{const a=n>1?t/(n-1):.5;if(st)return[-.5+a*1,.12+a*.75,.12*Math.sin(t*2.1)];const th=-Math.PI/2+a*Math.PI*1.5;return[.5*Math.cos(th),.12+a*.8,.5*Math.sin(th)]}};
const tint=(c,k)=>{const n=parseInt(c.slice(1),16),f=x=>Math.max(0,Math.min(255,Math.round(x*k)));return'#'+[16,8,0].map(s=>f((n>>s)&255).toString(16).padStart(2,'0')).join('')};
function worldHTML(h,li){const c=ac(h),z=(+h.isz||1)*.5,ic=(ICONS[h.icon]||ICONS.dot)[2](c),n=li.length,P=lay(h,n),sh=SH[h.icon]||SH.dot;
 let s=`<a-entity class="wdr" rotation="90 0 0"><a-circle rotation="-90 0 0" position="0 .004 0" radius=".66" material="shader:flat;color:${c};opacity:.26;transparent:true" animation="property:scale;from:.2 .2 .2;to:1 1 1;dur:600;easing:easeOutCubic"></a-circle><a-ring rotation="-90 0 0" position="0 .008 0" radius-inner=".64" radius-outer=".67" material="shader:flat;color:${c};opacity:.95;transparent:true" animation="property:scale;from:.2 .2 .2;to:1 1 1;dur:600;easing:easeOutCubic"></a-ring><a-ring rotation="-90 0 0" position="0 .01 0" radius-inner=".4" radius-outer=".405" material="shader:flat;color:#ffffff;opacity:.35;transparent:true" animation="property:rotation;to:-90 0 360;dur:20000;loop:true;easing:linear"></a-ring><a-light type="point" color="${c}" intensity="1.3" distance="3" position="0 .8 .2"></a-light>`;
 s+=h.glb?`<a-entity gltf-model="${esc(h.glb)}" position="0 .08 0" scale="${z*.9} ${z*.9} ${z*.9}" animation="property:rotation;to:0 360 0;dur:14000;loop:true;easing:linear"></a-entity>`:`<a-entity position="0 .06 0" scale=".001 .001 .001" animation="property:scale;to:${z} ${z} ${z};dur:800;easing:easeOutBack">${ic}</a-entity>`;
 for(let i=0;i<14;i++){const r=.5+(i%4)*.09,y=.08+((i*37)%90)/100,d=7000+i*650,fl=1500+(i%5)*400;s+=`<a-entity rotation="0 ${i*26} 0" animation="property:rotation;to:0 ${i*26+(i%2?-360:360)} 0;dur:${d};loop:true;easing:linear"><a-entity position="${r.toFixed(2)} ${y.toFixed(2)} 0" animation="property:position;dir:alternate;to:${r.toFixed(2)} ${(y+.12).toFixed(2)} 0;dur:${fl};loop:true;easing:easeInOutSine"><${sh[0]} ${sh[1]} material="shader:flat;color:${i%3?c:'#ffffff'};opacity:.85;transparent:true"></${sh[0]}></a-entity></a-entity>`}
 if(n>1){const T=(n-1)*5;for(let j=0;j<=T;j++){const p=P(j/5);s+=`<a-sphere radius=".0075" position="${p.map(v=>v.toFixed(3)).join(' ')}" material="shader:flat;color:${c};opacity:.8;transparent:true" scale=".001 .001 .001" animation="property:scale;to:1 1 1;dur:300;delay:${500+j*55}"></a-sphere>`}}
 li.forEach((x,i)=>{const p=P(i),col=tint(c,.8+.4*i/Math.max(1,n-1)),core=x.ic?`<a-entity scale=".1 .1 .1" position="0 -.03 0">${ICONS[x.ic][2](col)}</a-entity>`:`<a-sphere radius=".035" ${mt(col)}></a-sphere>`;
  s+=`<a-entity class="hn" data-hn="${i}" position="${p.map(v=>v.toFixed(3)).join(' ')}" scale=".001 .001 .001" animation="property:scale;to:1 1 1;dur:520;delay:${450+i*190};easing:easeOutBack">${core}<a-torus radius=".06" radius-tubular=".004" material="shader:flat;color:#ffffff;opacity:.75;transparent:true" billb animation="property:scale;dir:alternate;to:1.25 1.25 1.25;dur:${900+i*80};loop:true;easing:easeInOutSine"></a-torus><a-sphere data-hn="${i}" radius=".11" material="opacity:0;transparent:true;depthWrite:false"></a-sphere></a-entity>`});
 s+=`<a-sphere class="comet" radius=".02" material="shader:flat;color:#ffffff" position="0 1 0" scale=".001 .001 .001"></a-sphere></a-entity>`;return s}
function labels(){if(!W)return;const c=ac(cur.h);W.li.forEach((x,i)=>{const nd=root.querySelector(`.hn[data-hn="${i}"]`);if(!nd)return;const e=plane(.2,.075,labelTex(x.y||String(i+1),c));const g=document.createElement('a-entity');g.setAttribute('position','0 .12 0');g.setAttribute('billb','');g.appendChild(e);nd.appendChild(g)})}
function sel(i){if(!W||!root)return;W.i=i;const h=cur.h,c=ac(h),P=lay(h,W.li.length);if(cards&&cards.parentNode)cards.parentNode.removeChild(cards);cards=document.createElement('a-entity');
 let url,x,y,z;if(i<0){url=cardTex(c,'',h.title,String(h.text||'').split('\n\n')[0]);x=0;y=1.12;z=0}
 else{const p=P(i),it=W.li[i];url=cardTex(c,it.y,'',it.t);const k=1.9;x=p[0]*k;z=p[2]*k;y=p[1]+.2;if(h.icon==='steps'){x=p[0];z=.5;y=p[1]+.28}}
 pop(cards,x,y,z,url,.72,.4);root.appendChild(cards);
 const cm=root.querySelector('.comet');if(cm){const p=i<0?[0,1,0]:P(i);cm.setAttribute('scale','1 1 1');cm.setAttribute('animation__mv',{property:'position',to:`${p[0]} ${p[1]+.1} ${p[2]}`,dur:650,easing:'easeInOutCubic'})}
 root.querySelectorAll('.hn').forEach(n=>n.setAttribute('animation__sel',{property:'scale',to:+n.dataset.hn===i?'1.7 1.7 1.7':'1 1 1',dur:320,easing:'easeOutBack'}));
 const t=document.querySelector('#ancp .stt');if(t)t.textContent=stepTxt()}
function openWorld(m,h){const w=document.getElementById('w'+m.id),host=w&&w.parentElement;close();if(!host)return;const li=lines(h);cur={m,h,kind:'world'};tab=null;detail=false;W={li,i:-1};
 hid=[...host.querySelectorAll(':scope > [data-m]')].filter(e=>e.object3D&&e.object3D.visible);hid.forEach(e=>e.setAttribute('visible',false));
 host.insertAdjacentHTML('beforeend',worldHTML(h,li));root=host.lastElementChild;labels();render();sel(-1);
 /* recorrido automático hasta que la persona toque algo */
 TRK=VO.track(h,i=>{if(W&&i!==W.i&&i<li.length)sel(i)});if(!TRK)play(-1)}
/* narra el paso i y, al terminar, avanza solo al siguiente */
function play(i){if(!W||!cur)return;stop();if(W.i!==i)sel(i);const h=cur.h;VO.say(NAR(h,i),()=>{if(W&&cur&&cur.h===h&&i+1<W.li.length)play(i+1)})}
function showInfo(m,h){const w=document.getElementById('w'+m.id),host=w&&w.parentElement;close();cur={m,h,kind:'info'};tab=null;detail=false;VO.say(h.title+'. '+(h.text||''));
 const el=document.querySelector(`[data-hs="${m.id}:${h.id}"]`);if(host&&el&&el.object3D){const v=new (TH()).Vector3();el.object3D.getWorldPosition(v);host.object3D.worldToLocal(v);
  cards=document.createElement('a-entity');cards.setAttribute('position',`${v.x} ${v.y} ${v.z+.24}`);host.appendChild(cards);pop(cards,0,0,0,cardTex(ac(h),'',h.title,h.text),.72,.4)}
 render()}
addEventListener('keydown',e=>{if(e.key==='Escape'&&cur)close()});
return{ICONS,ed:false,mount:null,esc,say:(t,d)=>VO.say(t,d),hush:()=>VO.hush(),voice:VO,
 marker(m,h){if(h.off&&!ANC.ed)return'';const ic=ICONS[h.icon]||ICONS.dot,c=h.off?'#888888':ac(h),k=m.id+':'+h.id,z=(+h.isz||1)*.16,inner=ic[2](c).replace(/<a-(?!entity)[a-z-]+/g,t=>t+' data-hs="'+k+'"');
  return `<a-entity data-hs="${k}" position="${h.x} ${h.y} ${h.z}" scale="${z} ${z} ${z}"><a-entity position="0 -.3 0">${inner}</a-entity><a-sphere data-hs="${k}" radius=".7" material="opacity:0;transparent:true;depthWrite:false"></a-sphere></a-entity>`},
 tap(m,h){if(!m||!h||h.act==='none')return;burst(m,h);if(h.act==='world'){openWorld(m,h);return}
  if(h.act!=='anim')showInfo(m,h);if(h.act==='anim'||h.act==='both'){const e=document.getElementById('w'+m.id),c=e&&e.components.kfp;c&&c.start()}},
 /* toque sobre un hito de la línea de tiempo */
 hit(rc){let b=null;document.querySelectorAll('[data-hn]').forEach(el=>{if(!el.object3D||!el.object3D.visible)return;const q=rc.intersectObject(el.object3D,true)[0];if(q&&(!b||q.distance<b.d))b={d:q.distance,i:+el.dataset.hn}});return b?b.i:null},
 node(i){if(W){stop();if(TRK){sel(i);TRK.seek(i)}else play(i)}},
 close,get open(){return !!cur}}})();

/* ---- Recorrido por épocas: el campus se construye mientras se cuenta su historia.
   En cada época aparecen hologramas de lo que se hizo entonces; al tocarlos se construyen (con voz y cámara).
   Al completar la época sale un reto corto; resolverlo abre la siguiente. Una línea de tiempo permite
   recorrer los años ya desbloqueados, y cualquier edificio construido se puede tocar para volver a oír su historia.
   En AR la «cámara» es el celular: los planos se simulan acercando y girando la escena. En el modo 3D la cámara
   se mueve de verdad y, al final, queda libre. Formato antiguo (st.steps) sigue funcionando: una época por paso. ---- */
const STORY=(()=>{
let S=null;const tw=[],RAD=Math.PI/180,OWN=new WeakMap(),GH=new WeakMap(),PX=new WeakMap();
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,back=t=>{const a=1.70158,b=a+1;return 1+b*Math.pow(t-1,3)+a*Math.pow(t-1,2)},lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const tween=(d,f,done)=>{const o={t0:performance.now(),d:Math.max(1,d*1000),f,done};tw.push(o);return o};
(function loop(){const n=performance.now();for(let i=tw.length-1;i>=0;i--){const o=tw[i],u=Math.min(1,(n-o.t0)/o.d);o.f(u);if(u>=1){tw.splice(i,1);o.done&&o.done()}}if(S)frame(n);requestAnimationFrame(loop)})();
const V=(x,y,z)=>new AFRAME.THREE.Vector3(x,y,z);
const T={panel:'rgba(14,17,28,.74)',line:'rgba(255,255,255,.12)',text:'#f4f4f7',mute:'rgba(255,255,255,.38)',acc:'#e9b949',acc2:'#f5d27a',accText:'#1b2340',ok:'#3ccf8e',no:'rgba(229,72,77,.35)',holo:0x5fe3ff,mem:0xffcf6b,ring:'#f5d27a',scr:'#0e1220',bg3d:'radial-gradient(120% 90% at 50% 10%,#2a3557 0%,#121726 55%,#07090f 100%)',font:'system-ui,sans-serif',logo:null,arch:false};
const css=()=>`:root{--sp:${T.panel};--sl:${T.line};--stx:${T.text};--smu:${T.mute};--sa:${T.acc};--sa2:${T.acc2};--sat:${T.accText};--sok:${T.ok};--sno:${T.no};--sf:${T.font}}
#sth{position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:12;display:flex;flex-direction:column;align-items:stretch;gap:6px;padding:8px;border-radius:22px;background:var(--sp);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border:1px solid var(--sl);box-shadow:0 18px 40px rgba(0,0,0,.28);font:600 .8rem/1 var(--sf);color:var(--stx);max-width:calc(100vw - 20px)}
#sth[hidden]{display:none}#sth .row{display:flex;align-items:center;gap:6px;justify-content:center}#sth button{min-width:40px;height:40px;border-radius:999px;display:grid;place-items:center;color:var(--stx);font:inherit;transition:background .25s,color .25s}
#sth .sg{padding:0 10px;color:var(--smu);font-weight:700}#sth .sg.on{color:var(--sat);background:var(--sa)}#sth .sg.nx{color:var(--sa);box-shadow:inset 0 0 0 2px var(--sa)}
#sth .sg svg{width:14px;height:14px}#sth .ic svg{width:19px;height:19px}#sth .sep{width:1px;height:22px;background:var(--sl)}
#sth .dots{display:flex;gap:6px;padding:2px 4px}#sth .dots i{width:9px;height:9px;border-radius:50%;background:var(--sl);transition:background .3s,transform .3s}#sth .dots i.on{background:var(--sa);transform:scale(1.15)}
#sth .tl{display:flex;align-items:center;gap:8px;padding:2px 4px 0}#sth .tl b{min-width:46px;text-align:center;font-size:1rem;font-weight:800;color:var(--sa)}#sth input[type=range]{flex:1;min-width:140px;accent-color:var(--sa);height:28px}
#stt{position:fixed;z-index:11;width:84px;height:84px;margin:-42px 0 0 -42px;pointer-events:none;border-radius:50%;opacity:0;transition:opacity .4s}
#stt.on{opacity:1}#stt i{position:absolute;inset:0;border-radius:50%;border:3px solid var(--sa);animation:str 1.8s infinite}#stt i+i{animation-delay:.9s}
#stt svg{position:absolute;left:46px;top:40px;width:40px;height:40px;filter:drop-shadow(0 4px 8px rgba(0,0,0,.35));animation:sth 1.8s infinite}
@keyframes str{from{transform:scale(.4);opacity:1}to{transform:scale(1.25);opacity:0}}@keyframes sth{50%{transform:translate(-6px,-6px) scale(.92)}}
#stq{position:fixed;left:50%;top:50%;transform:translate(-50%,-46%) scale(.94);opacity:0;z-index:14;width:min(90vw,400px);padding:${T.arch?'44px 22px 22px':'20px'};border-radius:${T.arch?'200px 200px 26px 26px / 150px 150px 26px 26px':'24px'};background:var(--sp);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border:1px solid var(--sl);box-shadow:0 30px 60px rgba(0,0,0,.3);color:var(--stx);font:600 1rem/1.35 var(--sf);text-align:center;transition:opacity .35s,transform .35s;pointer-events:none}
#stq.on{opacity:1;transform:translate(-50%,-50%) scale(1);pointer-events:auto}#stq .k{display:block;margin:0 0 8px;font-size:.72rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--sa)}#stq p{margin:0 0 16px;font-size:1.12rem;font-weight:700}#stq .op{display:grid;gap:8px}
#stq button{padding:14px;border-radius:14px;background:rgba(255,255,255,.55);border:2px solid var(--sl);color:var(--stx);font:700 1rem var(--sf);transition:background .25s,transform .2s,border-color .25s}
#stq button:hover{border-color:var(--sa)}#stq button.ok{background:var(--sok);border-color:transparent;color:#fff}#stq button.no{background:var(--sno);animation:shk .4s}
@keyframes shk{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
#stlogo{position:fixed;z-index:11;right:max(14px,env(safe-area-inset-right,0px));top:calc(16px + env(safe-area-inset-top,0px));height:26px;width:auto;pointer-events:none;opacity:.95}
#stv{position:fixed;left:-9999px;width:2px;height:2px}`;
const LOCK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const HAND='<svg viewBox="0 0 24 24" fill="#fff" stroke="#1b2340" stroke-width="1.2"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11l.2-1.6a1.5 1.5 0 0 1 3 .3l-.1 1.1.1-.4a1.5 1.5 0 0 1 2.9.7L17 15.5c-.6 3-2.6 5-5.6 5-2.4 0-4-1.1-5.2-3l-2-3.3a1.4 1.4 0 0 1 2.3-1.6L9 14z"/></svg>';
const IC={skip:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 5l9 7-9 7zM16 5h3v14h-3z"/></svg>',rst:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4"/></svg>',
 play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5l12 7-12 7z"/></svg>',pause:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>'};
/* identidad de marca del proyecto (st.brand): tipografía, colores, logo; también viste la pantalla de inicio y los botones del visor */
function brand(){let B=null;try{(typeof __P!=='undefined'&&__P.targets||[]).forEach(t=>(t.models||[]).forEach(m=>{if(m.st&&m.st.brand)B=m.st.brand}))}catch(_){}if(!B||document.getElementById('stbrand'))return;
 const red=B.red||'#FF051E',cream=B.cream||'#FBF5EC',wine=B.wine||'#8A1428',dark=B.dark||'#AC0B32',f=B.font||'DM Sans';
 Object.assign(T,{panel:`color-mix(in srgb,${cream} 94%,transparent)`,line:`color-mix(in srgb,${wine} 18%,transparent)`,text:wine,mute:`color-mix(in srgb,${wine} 45%,transparent)`,acc:red,acc2:dark,accText:'#fff',ok:B.ok||'#00C6A1',no:'color-mix(in srgb,#FF836C 55%,transparent)',
  holo:parseInt((B.holo||red).slice(1),16),mem:parseInt((B.mem||'#FF836C').slice(1),16),ring:red,scr:cream,bg3d:`radial-gradient(120% 90% at 50% 0%,#ffffff 0%,${cream} 45%,#efe2cf 100%)`,font:`'${f}',Arial,sans-serif`,logo:B.logo||null,arch:true});
 const ff=(B.fonts||[]).map(x=>`@font-face{font-family:'${f}';font-weight:${x.w|0};font-display:swap;src:url(${x.src}) format('woff2')}`).join('');
 const st=document.createElement('style');st.id='stbrand';st.textContent=ff+`body{font-family:${T.font}}
#start{background:radial-gradient(90% 70% at 85% 0%,color-mix(in srgb,${red} 22%,transparent),transparent 70%),radial-gradient(70% 60% at 0% 100%,color-mix(in srgb,#FF836C 20%,transparent),transparent 70%),${cream}!important;color:${wine}}#start::before{display:none}
#start .card{background:#fff;border:0;color:${wine};border-radius:220px 220px 28px 28px / 170px 170px 28px 28px;padding-top:56px;box-shadow:0 30px 70px color-mix(in srgb,${wine} 22%,transparent)}
#start .mark{filter:none}#start .mark img{height:56px}#start h1{color:${wine};font-weight:800;letter-spacing:-.02em}#start .sub,#start .by{color:color-mix(in srgb,${wine} 60%,transparent)}
#start li{background:${cream};border:0;color:${wine}}#start li::before,#start li:nth-child(2)::before,#start li:nth-child(3)::before{background:${red}}
#start .btn{background:${red};box-shadow:0 12px 26px -10px color-mix(in srgb,${red} 80%,transparent);font-weight:700}#start .alt{background:transparent;border:2px solid ${red};color:${red};box-shadow:none}#start .pbar{background:color-mix(in srgb,${wine} 12%,transparent)}#start .pbar i{background:${red}}
#chip,#hud .hb button{background:color-mix(in srgb,${cream} 92%,transparent)!important;color:${wine}!important;border-color:color-mix(in srgb,${wine} 18%,transparent)!important;font-family:${T.font}}
#load{background:${cream}!important;color:${wine}}#load .ring{border-top-color:${red}!important}#tools{font-family:${T.font}}`;
 document.head.appendChild(st);const mk=document.querySelector('#start .mark img');if(mk&&B.logo){mk.src=B.logo;mk.alt=B.name||'';mk.removeAttribute('width');mk.removeAttribute('height')}
 const by=document.querySelector('#start .by');if(by&&B.name)by.textContent=B.name+' · creado con Ancla 3D';const sub=document.querySelector('#start .sub');if(sub&&B.tagline)sub.textContent=B.tagline}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',brand);else setTimeout(brand,0);
function ui(){if(document.getElementById('sth'))return;const st=document.createElement('style');st.textContent=css();document.head.appendChild(st);
 if(T.logo){const l=document.createElement('img');l.id='stlogo';l.alt='';l.src=T.logo;document.body.appendChild(l)}
 const h=document.createElement('div');h.id='sth';h.hidden=true;h.setAttribute('role','toolbar');h.setAttribute('aria-label','Épocas');document.body.appendChild(h);
 const t=document.createElement('div');t.id='stt';t.innerHTML='<i></i><i></i>'+HAND;document.body.appendChild(t);
 const q=document.createElement('div');q.id='stq';q.setAttribute('role','dialog');q.setAttribute('aria-live','polite');document.body.appendChild(q);
 const v=document.createElement('video');v.id='stv';v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');v.preload='auto';v.crossOrigin='anonymous';document.body.appendChild(v);
 h.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!S)return;e.stopPropagation();const a=b.dataset.a;
  if(a==='era'){const i=+b.dataset.i;if(i<S.era&&!S.busy)replayEra(i)}else if(a==='skip')skip();else if(a==='rst')restart();else if(a==='play')playTimeline()});
 h.addEventListener('input',e=>{if(e.target.type==='range'&&S){S.tlPlay=false;setYear(+e.target.value,true)}});
 h.addEventListener('pointerdown',e=>e.stopPropagation());
 q.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&S&&S.quiz)answer(+b.dataset.i,b)})}
const yrs=()=>{const a=S.eras[0],z=S.eras[S.eras.length-1];return[a.y0||1970,(z.y1||2020)]};
function maxYear(){const done=S.eras.slice(0,S.era).flatMap(e=>e.items);const cur=(S.eras[S.era]||{items:[]}).items.filter(i=>i.built);const all=done.concat(cur);return all.length?Math.max(...all.map(i=>i.y)):yrs()[0]}
function hud(){const h=document.getElementById('sth');if(!h||!S)return;h.hidden=false;const tl=document.getElementById('tools');if(S.three){if(tl)tl.style.display='none'}else{h.style.bottom='auto';h.style.top='calc(108px + env(safe-area-inset-top,0px))'}
 const E=S.eras[S.era];
 let html=`<div class="row">${S.eras.map((e,i)=>`<button class="sg${i<S.era?' on':i===S.era?' nx':''}" data-a="era" data-i="${i}" aria-label="Época ${ANC.esc(e.n||'')}${i<S.era?' (ver de nuevo)':i===S.era?' (en curso)':' (bloqueada)'}">${i<=S.era?ANC.esc(e.n||i+1):LOCK}</button>`).join('')}
  <span class="sep"></span><button class="ic" data-a="skip" aria-label="Saltar"${S.busy||S.ghostsOn?'':' disabled style="opacity:.35"'}>${IC.skip}</button><button class="ic" data-a="rst" aria-label="Empezar de nuevo">${IC.rst}</button></div>`;
 if(E&&S.ghostsOn)html+=`<div class="row"><span class="dots" aria-label="${E.items.filter(i=>i.built).length} de ${E.items.length} construidos">${E.items.map(i=>`<i class="${i.built?'on':''}"></i>`).join('')}</span></div>`;
 const [y0]=yrs(),ym=maxYear();if(S.era>0||S.free)html+=`<div class="tl"><button class="ic" data-a="play" aria-label="${S.tlPlay?'Pausar':'Reproducir la historia'}">${S.tlPlay?IC.pause:IC.play}</button><input type="range" min="${y0}" max="${ym}" step="1" value="${Math.min(S.year,ym)}" aria-label="Año"><b>${Math.min(S.year,ym)}</b></div>`;
 h.innerHTML=html}
/* ---------- montaje ---------- */
function normalize(st){if(Array.isArray(st.eras)&&st.eras.length)return st.eras;
 return (st.steps||[]).map((s,i)=>({n:s.n,y0:1970+i*10,y1:1979+i*10,say:'',vid:s.vid,aud:null,items:[{id:'e'+i,n:s.n,y:1970+i*10,p:s.p,f:s.f,span:s.span||.4,say:s.say,aud:s.aud,kind:'build'}]}))}
function attach(m,root){if(ANC.ed||!m.st)return;const eras0=normalize(m.st);if(!eras0.length)return;ui();
 const eras=eras0.map(e=>Object.assign({},e,{items:(e.items||[]).map(it=>Object.assign({},it,{nodes:[],ghosts:[],built:false}))}));
 const all=eras.flatMap(e=>e.items);
 root.traverse(n=>all.forEach(it=>{if(it.p&&n.name&&(n.name===it.p||n.name.indexOf(it.p+'_')===0||n.name.indexOf(it.p)===0&&!/[A-Za-z0-9]/.test(n.name.charAt(it.p.length)))&&!(n.parent&&n.parent.name&&n.parent.name.indexOf(it.p)===0))it.nodes.push(n)}));
 all.forEach(it=>it.nodes.forEach(n=>{n.userData.s0={x:n.scale.x,y:n.scale.y,z:n.scale.z};OWN.set(n,it);n.scale.setScalar(1e-4);n.visible=false}));
 const w=document.getElementById('w'+m.id),inn=document.getElementById('in'+m.id),tg=w.closest('[id^="tg"]');
 const S0=V(m.s*(m.sx||1),m.s*(m.sy||1),m.s*(m.sz||1)),R0=V(m.rx*RAD,m.ry*RAD,m.rz*RAD);
 S={m,eras,all,w,inn,tg,root,S0,R0,era:0,busy:false,started:false,ghostsOn:false,scr:null,three:!!window.__demo&&!window.__forceAR,rig:{t:V(0,.05,0),d:1.6,az:0,el:38*RAD},free:false,tok:0,year:eras[0].y0||1970,tlPlay:false,quiz:null};
 inn.object3D.scale.setScalar(1e-4);buildScreen();makeGhosts();
 const go=()=>{if(S&&!S.started){S.started=true;intro()}};tg.addEventListener('targetFound',go);if(window.__det!=null||window.__fx!=null)go()}
function local(f){return V(f[0],f[1],f[2])}
function world(f){const o=S.inn.object3D,p=o.position.clone(),q=o.quaternion.clone(),s=o.scale.clone();o.position.set(0,0,0);o.rotation.set(S.R0.x,S.R0.y,S.R0.z);o.scale.copy(S.S0);S.tg.object3D.updateMatrixWorld(true);const v=o.localToWorld(local(f));o.position.copy(p);o.quaternion.copy(q);o.scale.copy(s);o.updateMatrixWorld(true);return v}
/* hologramas: copias translúcidas de lo que falta construir (cian) o de los recuerdos (dorado) */
function makeGhosts(){const TH=AFRAME.THREE;S.matB=new TH.MeshBasicMaterial({color:T.holo,transparent:true,opacity:.3,depthWrite:false,blending:TH.AdditiveBlending});S.matM=new TH.MeshBasicMaterial({color:T.mem,transparent:true,opacity:.32,depthWrite:false,blending:TH.AdditiveBlending});
 S.all.forEach(it=>it.nodes.forEach(n=>{const g=n.clone(true);g.traverse(o=>{if(o.isMesh)o.material=it.kind==='mem'?S.matM:S.matB});const s0=n.userData.s0;g.scale.set(s0.x,s0.y,s0.z);g.visible=false;GH.set(g,it);n.parent.add(g);it.ghosts.push(g)}))}
function showGhosts(E,on){E.items.forEach(it=>{it.ghosts.forEach(g=>{g.visible=on&&!it.built});if(on)proxy(it)});S.ghostsOn=on;hud()}
/* volumen invisible para tocar cada holograma con facilidad (aunque sea una línea fina o una pieza pequeña) */
function proxy(it){if(it.px)return it.px;const TH=AFRAME.THREE,box=new TH.Box3();S.root.updateWorldMatrix(true,true);it.ghosts.forEach(g=>{const v=g.visible;g.visible=true;box.expandByObject(g);g.visible=v});if(box.isEmpty())return null;
 const b=box.clone().applyMatrix4(new TH.Matrix4().copy(S.root.matrixWorld).invert()),sz=b.getSize(V()),c=b.getCenter(V()),mn=Math.max(sz.x,sz.z)*.25+.04;
 const m=new TH.Mesh(new TH.BoxGeometry(1,1,1),new TH.MeshBasicMaterial({visible:false}));m.position.copy(c);m.scale.set(Math.max(sz.x,mn),Math.max(sz.y,mn),Math.max(sz.z,mn));S.root.add(m);PX.set(m,it);it.px=m;it.vol=m.scale.x*m.scale.y*m.scale.z;return m}
function buildScreen(){const e=document.createElement('a-entity');e.setAttribute('visible',false);e.setAttribute('billb','');
 e.innerHTML=`<a-plane width=".56" height=".335" position="0 0 -.002" material="shader:flat;color:${T.scr};opacity:.96;transparent:true"></a-plane><a-plane class="stvp" width=".53" height=".298" material="shader:flat;color:#000"></a-plane><a-plane width=".2" height=".008" position="0 -.18 0" material="shader:flat;color:${T.acc}"></a-plane>`;
 const holder=document.createElement('a-entity');holder.setAttribute('position','0 .12 .62');holder.appendChild(e);S.tg.appendChild(holder);S.scr=e;S.hold=holder}
/* ---------- cámara ---------- */
function applyRig(){const r=S.rig,c=document.querySelector('a-camera')||document.querySelector('[camera]');if(!c)return;const o=c.object3D;
 o.position.set(r.t.x+r.d*Math.cos(r.el)*Math.sin(r.az),r.t.y+r.d*Math.sin(r.el),r.t.z+r.d*Math.cos(r.el)*Math.cos(r.az));o.quaternion.setFromRotationMatrix(new AFRAME.THREE.Matrix4().lookAt(o.position,r.t,V(0,1,0)))}
function camTo(t,d,az,el,dur,done){const a={...S.rig,t:S.rig.t.clone()};let daz=az-a.az;daz=((daz+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;
 const tok=++S.tok;tween(dur,u=>{if(tok!==S.tok)return;const k=ease(u);S.rig.t.lerpVectors(a.t,t,k);S.rig.d=lerp(a.d,d,k);S.rig.az=a.az+daz*k;S.rig.el=lerp(a.el,el,k)},()=>{if(tok===S.tok&&done)done()})}
function sceneTo(f,Z,yaw,dur,done){const o=S.inn.object3D,p0=o.position.clone(),s0=o.scale.x/S.S0.x,y0=o.rotation.y-S.R0.y,tok=++S.tok;
 const R=new AFRAME.THREE.Euler(S.R0.x,S.R0.y+yaw,S.R0.z),q=new AFRAME.THREE.Quaternion().setFromEuler(R),v=local(f).multiply(S.S0).multiplyScalar(Z).applyQuaternion(q);const p1=V(-v.x,0,-v.z);
 tween(dur,u=>{if(tok!==S.tok)return;const k=ease(u);o.position.lerpVectors(p0,p1,k);const z=lerp(s0,Z,k);o.scale.set(S.S0.x*z,S.S0.y*z,S.S0.z*z);o.rotation.set(S.R0.x,S.R0.y+lerp(y0,yaw,k),S.R0.z)},()=>{if(tok===S.tok&&done)done()})}
const portrait=()=>innerHeight>innerWidth;
function overview(dur,done){if(S.three)camTo(world([0,.06,-.04]),(portrait()?1.12:1.15)*S.m.s,0,(portrait()?50:38)*RAD,dur,done);else sceneTo([0,0,0],1,0,dur,done)}
function focusOn(it,dur,done){const f=it.f||[0,.05,0],top=it.top||f,mid=[f[0],(f[1]+top[1])/2,f[2]],sp=it.span||.3;
 if(S.three)camTo(world(mid),clamp(sp*1.5+.3,.32,1.25)*S.m.s,(it.a!=null?it.a:(f[0]*-40))*RAD,(it.e||34)*RAD,dur,done);else sceneTo(mid,clamp(1/(sp*.9+.18),1.2,3),(f[0]*-12)*RAD,dur,done)}
function eraView(E,dur,done){if(E.f){focusOn({f:E.f,top:E.f,span:E.span||.7,a:E.a,e:E.e},dur,done)}else overview(dur,done)}
/* ---------- audio y video ---------- */
let AUD1=null;
function duck(d){(window.AUD||[]).forEach(a=>{if(a)a.volume=d?.15:1})}
function stopVoice(){if(AUD1){AUD1.onended=null;AUD1.pause();AUD1=null}ANC.hush();duck(false)}
function voice(v,done){stopVoice();if(!v){done&&setTimeout(done,600);return}if(v.aud&&!window.__m){AUD1=new Audio(v.aud);duck(true);AUD1.onended=AUD1.onerror=()=>{duck(false);done&&done()};AUD1.play().catch(()=>{duck(false);done&&setTimeout(done,2500)})}else if(v.say)ANC.say(v.say,done);else done&&setTimeout(done,900)}
function vurl(s){if(s._u)return s._u;if(!/^data:/.test(s.vid))return s._u=s.vid;try{const i=s.vid.indexOf(','),mime=s.vid.slice(5,s.vid.indexOf(';')),b=atob(s.vid.slice(i+1)),a=new Uint8Array(b.length);for(let k=0;k<b.length;k++)a[k]=b.charCodeAt(k);return s._u=URL.createObjectURL(new Blob([a],{type:mime}))}catch(_){return s._u=s.vid}}
function showVideo(E){const v=document.getElementById('stv');if(!E.vid||!v)return;v.src=vurl(E);v.loop=true;v.currentTime=0;const pm=S.scr.querySelector('.stvp').getObject3D('mesh');
 if(pm){if(!S.vtex){const TH=AFRAME.THREE;S.vtex=new TH.VideoTexture(v);if('colorSpace' in S.vtex)S.vtex.colorSpace='srgb';else S.vtex.encoding=TH.sRGBEncoding}pm.material=new AFRAME.THREE.MeshBasicMaterial({map:S.vtex,toneMapped:false})}
 const o=S.scr.object3D;S.scr.setAttribute('visible',true);o.scale.setScalar(1e-3);tween(.5,u=>o.scale.setScalar(Math.max(1e-3,back(u))));v.play().catch(()=>{})}
function hideVideo(){const v=document.getElementById('stv');if(v)v.pause();if(S&&S.scr&&S.scr.getAttribute('visible')){const o=S.scr.object3D;tween(.35,u=>o.scale.setScalar(Math.max(1e-3,1-u)),()=>S.scr.setAttribute('visible',false))}}
function drift(){const tok=S.tok,az0=S.rig.az,y0=S.inn.object3D.rotation.y;tween(40,u=>{if(tok!==S.tok||!S.busy)return;if(S.three)S.rig.az=az0+u*.8;else S.inn.object3D.rotation.y=y0+u*.25})}
/* ---------- efectos ---------- */
function burst(f,span,color){for(let k=0;k<2;k++){const r=document.createElement('a-torus');r.setAttribute('radius','.04');r.setAttribute('radius-tubular','.003');r.setAttribute('rotation','90 0 0');r.setAttribute('segments-tubular','48');
  r.setAttribute('material',`shader:flat;color:${color||T.ring};transparent:true;opacity:.9`);r.setAttribute('position',`${f[0]} ${f[1]+.004} ${f[2]}`);S.inn.appendChild(r);
  setTimeout(()=>tween(1.3,u=>{if(!r.object3D)return;r.object3D.scale.setScalar(1+u*(span||.3)*16);const mm=r.getObject3D('mesh');if(mm)mm.material.opacity=.9*(1-u)},()=>r.remove()),k*300)}}
function grow(it,dur){it.ghosts.forEach(g=>g.visible=false);it.nodes.forEach((n,j)=>{const s0=n.userData.s0;n.visible=true;
 if(it.kind==='mem')tween(dur*.8,u=>{const k=Math.max(1e-4,back(u));n.scale.set(s0.x*k,s0.y*k,s0.z*k)});
 else tween(dur,u=>{const st=4,k=(Math.floor(u*st)+ease((u*st)%1))/st,y=Math.max(1e-4,Math.min(1,u>=1?1:k)),xz=Math.min(1,.35+u*1.6);n.scale.set(s0.x*xz,s0.y*y,s0.z*xz)})})}
function setItem(it,k){it.nodes.forEach(n=>{const s0=n.userData.s0;n.visible=k>1e-3;const kk=Math.max(1e-4,k);n.scale.set(s0.x*Math.min(1,.35+kk),s0.y*kk,s0.z*Math.min(1,.35+kk))})}
/* ---------- flujo de la historia ---------- */
function intro(){hud();const o=S.inn.object3D;
 const fin=()=>voice(S.m.st.intro,()=>startEra(0));
 if(S.three){S.tg.object3D.rotation.x=-Math.PI/2;const dp=document.querySelector('a-scene > a-plane');dp&&dp.setAttribute('visible',false);document.body.style.background=T.bg3d;
  const c=world([0,.06,-.02]);S.rig={t:c,d:3.4*S.m.s,az:-70*RAD,el:68*RAD};window.__orbit=true;S.busy=true;
  tween(1.6,u=>{const k=back(u);o.scale.set(S.S0.x*k,S.S0.y*k,S.S0.z*k)});overview(4.2,()=>{S.busy=false;fin()})}
 else{o.rotation.set(S.R0.x,S.R0.y-Math.PI,S.R0.z);S.busy=true;tween(2.2,u=>{const k=back(Math.min(1,u*1.2)),e=ease(u);o.scale.set(S.S0.x*k,S.S0.y*k,S.S0.z*k);o.rotation.y=S.R0.y-Math.PI*(1-e)},()=>{S.busy=false;fin()})}}
function startEra(i){if(!S)return;S.era=i;const E=S.eras[i];if(!E){finale();return}S.busy=true;S.year=E.y0||S.year;hud();
 eraView(E,1.8,()=>{showVideo(E);drift();voice(E,()=>{hideVideo();overview(1.5,()=>{S.busy=false;showGhosts(E,true);hint()})})})}
function hint(){const E=S.eras[S.era];if(!E)return;S.hintIt=E.items.find(i=>!i.built)||null}
function build(it){if(!S||S.busy||it.built)return;const E=S.eras[S.era];S.busy=true;S.hintIt=null;it.built=true;S.year=Math.max(S.year,it.y||S.year);showGhosts(E,true);hud();
 focusOn(it,1.5,()=>{grow(it,1.6);burst(it.f||[0,.05,0],it.span,'#'+(it.kind==='mem'?T.mem:T.holo).toString(16).padStart(6,'0'));drift();voice(it,()=>{S.busy=false;
   if(E.items.every(x=>x.built)){showGhosts(E,false);overview(1.4,()=>quiz(E))}else overview(1.3,()=>{hud();hint()})})})}
function quiz(E){if(!E.q||!E.q.t||!Array.isArray(E.q.o)||!E.q.o.length){burst([0,.04,0],.9);setTimeout(()=>startEra(S.era+1),900);return}
 const q=document.getElementById('stq');S.quiz=E.q;q.innerHTML=`<span class="k">Reto · ${ANC.esc(E.n||'')}</span><p>${ANC.esc(E.q.t)}</p><div class="op">${E.q.o.map((o,i)=>`<button data-i="${i}">${ANC.esc(o)}</button>`).join('')}</div>`;q.classList.add('on');
 voice({say:E.q.t+' '+E.q.o.join(', ')+'.'})}
function answer(i,b){const q=S.quiz;if(!q)return;if(i===(q.a|0)){b.classList.add('ok');S.quiz=null;voice({say:q.ok||'¡Correcto!',aud:q.aud},null);burst([0,.04,0],.9,T.ok);
  setTimeout(()=>{document.getElementById('stq').classList.remove('on');startEra(S.era+1)},1500)}
 else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');voice({say:q.no||'Casi. Inténtalo de nuevo.'})}}
function finale(){S.era=S.eras.length;S.year=yrs()[1];S.busy=true;hud();voice(S.m.st.outro);
 if(S.three){const a0=S.rig.az;camTo(world([0,.06,-.02]),1.6*S.m.s,a0,30*RAD,1.6,()=>{const tok=++S.tok;tween(9,u=>{if(tok===S.tok)S.rig.az=a0+ease(u)*2*Math.PI},()=>{S.busy=false;S.free=true;hud()})})}
 else{const o=S.inn.object3D;sceneTo([0,0,0],1,0,1.4,()=>tween(6,u=>{o.rotation.y=S.R0.y+ease(u)*2*Math.PI},()=>{o.rotation.y=S.R0.y;S.busy=false;S.free=true;hud()}))}}
function replayEra(i){const E=S.eras[i];S.busy=true;hud();eraView(E,1.6,()=>{showVideo(E);drift();voice(E,()=>{hideVideo();S.busy=false;overview(1.4,()=>{hud();if(S.era<S.eras.length)showGhosts(S.eras[S.era],S.ghostsOn)})})})}
function discover(it){if(S.busy)return;S.busy=true;hud();focusOn(it,1.3,()=>{it.nodes.forEach(n=>{const s0=n.userData.s0;tween(.6,u=>{const k=1+.1*Math.sin(u*Math.PI);n.scale.set(s0.x*k,s0.y*k,s0.z*k)})});drift();voice(it,()=>{S.busy=false;overview(1.3,()=>hud())})})}
/* línea de tiempo: cada elemento aparece cuando el año llega a su fecha */
function setYear(y,user){S.year=y;const ym=maxYear();S.all.forEach(it=>{if(!it.built)return;setItem(it,clamp((y-(it.y||0)+1)/1.2,0,1))});const b=document.querySelector('#sth .tl b');if(b)b.textContent=Math.min(y,ym);if(!user){const r=document.querySelector('#sth input[type=range]');if(r)r.value=y}}
function playTimeline(){if(S.busy)return;S.tlPlay=!S.tlPlay;hud();if(!S.tlPlay)return;const [y0]=yrs(),ym=maxYear();let y=S.year>=ym?y0:S.year;setYear(y);
 const stepY=()=>{if(!S||!S.tlPlay)return;y+=1;setYear(y);if(y>=ym){S.tlPlay=false;hud();return}setTimeout(stepY,260)};setTimeout(stepY,260)}
function skip(){if(!S)return;S.tok++;tw.length=0;stopVoice();hideVideo();const q=document.getElementById('stq');
 if(S.quiz){q.classList.remove('on');S.quiz=null;S.busy=false;startEra(S.era+1);return}
 const E=S.eras[S.era];if(!E){S.busy=false;S.free=true;overview(1,()=>hud());return}
 if(S.ghostsOn||S.busy){E.items.forEach(it=>{it.built=true;setItem(it,1);it.ghosts.forEach(g=>g.visible=false)});S.ghostsOn=false;S.busy=false;S.year=E.y1||S.year;overview(1.2,()=>quiz(E))}}
function restart(){if(!S)return;stopVoice();hideVideo();S.tok++;tw.length=0;document.getElementById('stq').classList.remove('on');S.quiz=null;
 S.all.forEach(it=>{it.built=false;it.nodes.forEach(n=>{n.scale.setScalar(1e-4);n.visible=false});it.ghosts.forEach(g=>g.visible=false)});S.era=0;S.busy=false;S.free=false;S.ghostsOn=false;S.tlPlay=false;S.year=S.eras[0].y0||1970;S.inn.object3D.scale.setScalar(1e-4);intro()}
/* ---------- por cuadro ---------- */
function frame(n){if(S.three&&S.started)applyRig();const pulse=.22+.14*Math.sin(n/260);if(S.matB){S.matB.opacity=pulse;S.matM.opacity=pulse+.04}
 if(S.three&&S.hold&&S.scr.getAttribute('visible')){const c=document.querySelector('a-camera'),TH=AFRAME.THREE;if(c){const co=c.object3D,f=new TH.Vector3(0,0,-1).applyQuaternion(co.quaternion),u=new TH.Vector3(0,1,0).applyQuaternion(co.quaternion),k=S.m.s,pt=portrait();
  const p=co.position.clone().addScaledVector(f,.62*k).addScaledVector(u,(pt?.2:.13)*k);S.tg.object3D.updateMatrixWorld(true);S.hold.object3D.position.copy(S.tg.object3D.worldToLocal(p));S.hold.object3D.scale.setScalar((pt?.52:.62)*k)}}
 const t=document.getElementById('stt'),sc=document.querySelector('a-scene');
 if(t&&sc&&sc.camera&&S.hintIt&&!S.busy&&S.ghostsOn){const it=S.hintIt,top=it.top||it.f||[0,0,0],p=S.inn.object3D.localToWorld(local([top[0],top[1]+.02,top[2]]));p.project(sc.camera);const r=sc.canvas.getBoundingClientRect();
  if(p.z<1&&Math.abs(p.x)<.92&&Math.abs(p.y)<.8){t.style.left=(r.left+(p.x+1)/2*r.width)+'px';t.style.top=(r.top+(1-p.y)/2*r.height)+'px';t.classList.add('on');S.offT=0}
  else{t.classList.remove('on');/* el holograma quedó fuera del encuadre: la cámara va a buscarlo */S.offT=(S.offT||0)+16;if(S.offT>1200&&!S.peek){S.peek=true;focusOn(it,1.4,()=>{S.peek=false;S.offT=-600})}}}else if(t)t.classList.remove('on')}
/* ---------- cámara libre en 3D ---------- */
const ptr=new Map();let moved=0;
addEventListener('pointerdown',e=>{if(!S||!S.three||e.target.closest('#sth,#hud,#start,#info,#ancp,#stq'))return;ptr.set(e.pointerId,[e.clientX,e.clientY]);moved=0});
addEventListener('pointermove',e=>{if(!S||!S.three||!ptr.has(e.pointerId))return;const p=ptr.get(e.pointerId);const dx=e.clientX-p[0],dy=e.clientY-p[1];moved+=Math.abs(dx)+Math.abs(dy);
 if(!S.busy){S.tok++;if(ptr.size===1){S.rig.az-=dx*.006;S.rig.el=Math.min(85*RAD,Math.max(8*RAD,S.rig.el+dy*.005))}
  else if(ptr.size===2){const o=[...ptr].find(([id])=>id!==e.pointerId)[1],a0=Math.hypot(p[0]-o[0],p[1]-o[1]),a1=Math.hypot(e.clientX-o[0],e.clientY-o[1]);if(a0>0)S.rig.d=Math.min(4*S.m.s,Math.max(.22*S.m.s,S.rig.d*a0/a1))}}
 ptr.set(e.pointerId,[e.clientX,e.clientY])});
['pointerup','pointercancel'].forEach(n=>addEventListener(n,e=>ptr.delete(e.pointerId)));
addEventListener('wheel',e=>{if(!S||!S.three||S.busy)return;S.tok++;S.rig.d=Math.min(4*S.m.s,Math.max(.22*S.m.s,S.rig.d*(e.deltaY>0?1.1:.9)))},{passive:true});
/* toques: holograma -> construir; edificio construido -> descubrir su historia */
function hit(rc){if(!S||!S.started)return false;if(moved>10){moved=0;return true}if(S.busy||S.quiz)return true;
 if(S.ghostsOn){const un=S.eras[S.era].items.filter(i=>!i.built);const gs=un.flatMap(i=>i.ghosts);const q=rc.intersectObjects(gs,true)[0];if(q){let o=q.object;while(o&&!GH.has(o))o=o.parent;if(o){build(GH.get(o));return true}}
  const hs=rc.intersectObjects(un.map(i=>i.px).filter(Boolean),false).map(h=>PX.get(h.object)).sort((a,b)=>a.vol-b.vol);if(hs[0]){build(hs[0]);return true}}
 const ns=S.all.filter(i=>i.built).flatMap(i=>i.nodes);const q=rc.intersectObjects(ns,true)[0];if(q){let o=q.object;while(o&&!OWN.has(o))o=o.parent;if(o){discover(OWN.get(o));return true}}return false}
return{attach,hit,get on(){return !!S},get state(){return S}}})();
