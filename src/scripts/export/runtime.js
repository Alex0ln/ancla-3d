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
 KF[m.id]=m;return `<a-entity data-m="${m.id}" id="w${m.id}" kfp="id:${m.id}" position="${m.x} ${m.y} ${m.z}" rotation="90 0 0"><a-entity id="mid${m.id}" anim="type:${m.anim};speed:${m.sp}"><a-entity id="in${m.id}" rotation="${m.rx} ${m.ry} ${m.rz}" scale="${m.s*(m.sx||1)} ${m.s*(m.sy||1)} ${m.s*(m.sz||1)}">${c}${(m.hs||[]).map(h=>`<a-sphere data-hs="${m.id}:${h.id}" radius=".05" position="${h.x} ${h.y} ${h.z}" material="shader:flat;color:#ffd166;opacity:.95" animation="property:scale;dir:alternate;dur:700;loop:true;to:1.4 1.4 1.4;easing:easeInOutSine"></a-sphere>`).join('')}</a-entity></a-entity></a-entity>`}
function mountAll(root,models){models.forEach(m=>{if(m.kind!=='glb')return;const el=root.querySelector('#w'+m.id+' [glb-holder]');if(!el)return;
 const go=()=>el.components['glb-holder'].load(b64buf(m.glb),m.clips);el.hasLoaded?go():el.addEventListener('loaded',go)})}
