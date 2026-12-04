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
