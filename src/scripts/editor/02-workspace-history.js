/* Paneles redimensionables, deshacer/rehacer, guardado automático (IndexedDB), recuperación y atajos. */
(()=>{
const W=document.querySelector('.work'),tb=document.querySelector('.tb'),GL={},TG={},VER=[],WS={general:[290,310],visor:[0,0],props:[200,420]};
let lay={l:290,r:310},last={l:290,r:310},dr=null,pending=null,dirty=false,U=[],R=[],lastV=0;
/* ---- paneles redimensionables ---- */
for(const [id,ref] of [['spl','vp'],['spr','R']]){const d=document.createElement('div');d.className='sp';d.id=id;d.title='Arrastra para redimensionar · doble clic para ocultar o mostrar';W.insertBefore(d,$(ref))}
function setLay(l,r){lay={l,r};W.style.setProperty('--lw',l+'px');W.style.setProperty('--rw',r+'px');W.classList.toggle('cl-l',!l);W.classList.toggle('cl-r',!r);window.dispatchEvent(new Event('resize'))}
for(const [id,s] of [['spl','l'],['spr','r']]){const el=$(id);
 el.onpointerdown=e=>{dr=s;el.setPointerCapture(e.pointerId);document.body.classList.add('rs')};
 el.onpointermove=e=>{if(dr!==s)return;const b=W.getBoundingClientRect();let v=Math.round(Math.min(560,Math.max(0,s==='l'?e.clientX-b.left:b.right-e.clientX)));if(v<70)v=0;else if(v<180)v=180;setLay(s==='l'?v:lay.l,s==='r'?v:lay.r)};
 el.onpointerup=()=>{dr=null;document.body.classList.remove('rs')};
 el.ondblclick=()=>{if(lay[s]>0){last[s]=lay[s];setLay(s==='l'?0:lay.l,s==='r'?0:lay.r)}else setLay(s==='l'?last.l:lay.l,s==='r'?last.r:lay.r)}}
/* ---- barra superior ---- */
$('st').insertAdjacentHTML('beforebegin',`<button class="mini" id="un" title="Deshacer (Ctrl+Z)">↶ Deshacer</button><button class="mini" id="re" title="Rehacer (Ctrl+Y)">↷ Rehacer</button><button class="mini" id="sa" title="Guardar (Ctrl+S)">Guardar</button><span id="sv"></span>
<select id="vh" aria-label="Historial de versiones"></select><select id="ws" aria-label="Espacio de trabajo"><option value="general">Espacio: General</option><option value="visor">Visor ampliado</option><option value="props">Propiedades</option><option value="mine">Mi diseño</option><option value="save">Guardar este diseño</option><option value="full">Pantalla completa</option></select><span id="rc"></span>`);
$('ws').onchange=e=>{const v=e.target.value;try{if(WS[v])setLay(...WS[v]);else if(v==='mine'){const m=JSON.parse(localStorage.getItem('ancla-ws')||'null');if(m)setLay(...m)}else if(v==='save'){localStorage.setItem('ancla-ws',JSON.stringify([lay.l,lay.r]));st('Diseño de paneles guardado.')}else if(v==='full'&&$('vp').requestFullscreen)$('vp').requestFullscreen()}catch(_){}
 if(v==='save'||v==='full')e.target.value='mine'};
/* ---- historial deshacer / rehacer ---- */
const snap=()=>JSON.stringify({n:P.name,g:P.gr||null,l:[P.amb==null?1:P.amb,P.dir==null?1:P.dir],t:P.targets.map(t=>{TG[t.id]=t;return{id:t.id,name:t.name,p:t.p,s:t.snd?t.snd.name:'',m:t.models.map(m=>{if(m.glb)GL[m.id]=m.glb;return{...m,glb:m.glb?1:null}})}})});
const rest=s=>{const o=JSON.parse(s);P.name=o.n;if(o.l){P.amb=o.l[0];P.dir=o.l[1]}P.gr=o.g||null;$('pn').value=o.n;P.targets=o.t.map(x=>({...TG[x.id],name:x.name,p:x.p,models:x.m.map(m=>({...m,glb:m.glb?GL[m.id]:null}))}));ti=Math.min(ti,P.targets.length-1);mi=-1;renderL();renderR();renderWorld();buildGizmo()};
let cur=snap(),pv=cur;
function mark(){$('un').disabled=!U.length;$('re').disabled=!R.length;const s=$('sv');s.classList.toggle('dirty',dirty);s.textContent=pending?'Sin guardar (hay un proyecto anterior)':dirty?'Cambios sin guardar':'Guardado '+new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}
setInterval(()=>{const s=snap();if(s===pv&&s!==cur){U.push(cur);if(U.length>100)U.shift();R=[];cur=s;dirty=true;mark()}pv=s},300);
const undo=()=>{if(!U.length)return;R.push(cur);cur=U.pop();rest(cur);pv=cur;dirty=true;mark()},redo=()=>{if(!R.length)return;U.push(cur);cur=R.pop();rest(cur);pv=cur;dirty=true;mark()};
$('un').onclick=undo;$('re').onclick=redo;
/* ---- guardado automático (IndexedDB), recuperación y versiones ---- */
const DB=()=>new Promise((ok,no)=>{const q=indexedDB.open('ancla3d',1);q.onupgradeneeded=()=>q.result.createObjectStore('p');q.onsuccess=()=>ok(q.result);q.onerror=no});
const dbSet=async(k,v)=>{const d=await DB();return new Promise((ok,no)=>{const t=d.transaction('p','readwrite');t.objectStore('p').put(v,k);t.oncomplete=ok;t.onerror=no})};
const dbGet=async k=>{const d=await DB();return new Promise(ok=>{const q=d.transaction('p').objectStore('p').get(k);q.onsuccess=()=>ok(q.result)})};
function vlist(){$('vh').innerHTML=`<option>Historial (${VER.length})</option>`+VER.map((v,i)=>`<option value="${i}">${new Date(v.t).toLocaleString([], {day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})}</option>`).reverse().join('')}
async function save(manual){if(pending)return;try{const imgs={};for(const k in TG)imgs[k]={src:TG[k].img.src,thumb:TG[k].thumb,aspect:TG[k].aspect,snd:TG[k].snd||null};
 if(manual||Date.now()-lastV>60000){if(!VER.length||VER[VER.length-1].s!==cur){VER.push({t:Date.now(),s:cur});if(VER.length>15)VER.shift();vlist()}lastV=Date.now()}
 const rec={t:Date.now(),s:cur,imgs,glbs:GL,v:VER};await dbSet('cur',rec);dirty=false;mark();window.onAnSave&&onAnSave(rec)}catch(e){$('sv').textContent='No se pudo guardar'}}
$('sa').onclick=()=>save(true);setInterval(()=>{if(dirty)save()},3000);
$('vh').onchange=e=>{const v=VER[+e.target.value];if(v)rest(v.s);e.target.selectedIndex=0};
async function load(r){for(const k in r.imgs){const i=new Image();await new Promise(ok=>{i.onload=ok;i.src=r.imgs[k].src});TG[k]={id:+k,img:i,thumb:r.imgs[k].thumb,aspect:r.imgs[k].aspect,snd:r.imgs[k].snd||undefined}}
 Object.assign(GL,r.glbs);VER.push(...(r.v||[]));const o=JSON.parse(r.s);uid=Math.max(uid,...o.t.map(t=>Math.max(t.id,...t.m.flatMap(m=>[m.id,...(m.hs||[]).map(q=>q.id)]),0)),0);rest(r.s);cur=pv=snap();U=[];R=[];vlist()}
(async()=>{vlist();mark();try{const r=await dbGet('cur');if(r&&JSON.parse(r.s).t.length){pending=r;mark();
 $('rc').innerHTML=`<button class="mini sel" id="rb">Recuperar «${esc(JSON.parse(r.s).n)}» · ${new Date(r.t).toLocaleString()}</button><button class="mini" id="rn">Empezar de cero</button>`;
 $('rb').onclick=async()=>{await load(r);pending=null;$('rc').innerHTML='';dirty=false;mark()};$('rn').onclick=()=>{pending=null;$('rc').innerHTML='';mark()}}}catch(_){}})();
/* ---- atajos y edición rápida ---- */
const dup=()=>{const m=curM();if(!m)return;const n={...m,id:++uid,hs:(m.hs||[]).map(h=>({...h,id:++uid})),kf:m.kf?JSON.parse(JSON.stringify(m.kf)):undefined,tap:m.tap?{...m.tap}:undefined,name:m.name+' copia',x:+(m.x+.15).toFixed(2)};if(m.glb)GL[n.id]=m.glb;const t=curT();t.models.push(n);mi=t.models.length-1;renderL();renderR();renderWorld();buildGizmo()};
const del=()=>{const t=curT();if(!curM())return;if(curM().lock){st('Objeto bloqueado: no se puede eliminar.');return}t.models.splice(mi,1);mi=-1;renderL();renderR();renderWorld();buildGizmo()};
window.AN={TG,GL,rest,load,save,VER,snap,DB,dbGet,dbSet,setCur:s=>{cur=pv=s;U=[];R=[]}};window.dupM=dup;window.delM=del;addEventListener('keydown',e=>{const a=document.activeElement,txt=a&&(a.tagName==='TEXTAREA'||(a.tagName==='INPUT'&&/text|search/.test(a.type)));const k=e.key.toLowerCase(),c=e.ctrlKey||e.metaKey;
 if(c&&k==='s'){e.preventDefault();save(true)}else if(txt)return;
 else if(c&&k==='z'){e.preventDefault();e.shiftKey?redo():undo()}else if(c&&k==='y'){e.preventDefault();redo()}
 else if(c&&k==='d'){e.preventDefault();dup()}else if((k==='delete'||k==='backspace')&&curM()&&(!a||a===document.body)){e.preventDefault();del()}});
})();
