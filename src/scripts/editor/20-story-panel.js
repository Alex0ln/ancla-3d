/* Recorrido por épocas en el Inspector: por época, guion de la voz, locución, video y reto; por elemento, guion y locución.
   El guion no se muestra en pantalla: lo dice la voz del dispositivo cuando no hay locución grabada. */
(()=>{
const VID=/^data:video\/(mp4|webm);base64,/,SNDOK=/^data:audio\//;
const audio=(o,k)=>`<div class="hs-r">${o.aud?`<audio src="${esc(o.aud)}" controls preload="none" style="height:32px;flex:1;min-width:0"></audio><button class="mini" data-srm="aud" data-k="${k}">Quitar</button>`:`<button class="mini" data-sup="aud" data-k="${k}">Subir locución</button>`}</div>`;
const say=(o,k,ph)=>`<textarea data-s="say" data-k="${k}" rows="3" placeholder="${ph}">${esc(o.say||'')}</textarea>`;
function eraCard(e,i){const q=e.q||{};return `<details class="hs" data-st="${i}"><summary style="cursor:pointer;font-weight:700">${esc(e.n||'Época '+(i+1))} · ${e.items.length} elementos</summary>`
 +`<label>Voz de la época${say(e,'e','Lo que se cuenta al empezar la época')}</label><label>Locución grabada${audio(e,'e')}</label>`
 +`<label>Video de la época<div class="hs-r">${e.vid?`<video src="${esc(e.vid)}" muted preload="metadata" style="height:54px;border-radius:8px"></video><button class="mini" data-srm="vid" data-k="e">Quitar</button>`:''}<button class="mini" data-sup="vid" data-k="e">${e.vid?'Cambiar':'Subir video'}</button></div></label>`
 +`<label>Reto: pregunta<input data-q="t" value="${esc(q.t||'')}" placeholder="Pregunta corta"></label><label>Opciones (separadas por |)<input data-q="o" value="${esc((q.o||[]).join(' | '))}"></label><label>Respuesta correcta (1, 2, 3…)<input data-q="a" type="number" min="1" max="4" value="${(q.a|0)+1}"></label>`
 +e.items.map((it,j)=>`<div style="border-top:1px solid rgba(255,255,255,.08);margin-top:8px;padding-top:8px" data-it="${j}"><b style="font-size:.82rem">${esc(it.n||it.id)} · ${it.y||''}${it.kind==='mem'?' · recuerdo':''}</b><label>Voz${say(it,'i','Lo que se cuenta al construirlo')}</label><label>Locución grabada${audio(it,'i')}</label></div>`).join('')+`</details>`}
const extra=(o,k,t)=>o?`<details class="hs" data-st="${k}"><summary style="cursor:pointer;font-weight:700">${t}</summary><label>Voz${say(o,'x','')}</label><label>Locución grabada${audio(o,'x')}</label></details>`:'';
const oR=renderR;renderR=()=>{oR();const m=curM(),R=$('R');if(!m||!R||!m.st)return;const E=Array.isArray(m.st.eras)?m.st.eras:null;if(!E)return;
 R.insertAdjacentHTML('beforeend',`<div id="stsec"><h3>Recorrido por épocas</h3><p style="margin:0 0 8px;font-size:.8rem;opacity:.7">${E.length} épocas. En la experiencia se construyen tocando los hologramas; cada época termina con un reto.</p>${extra(m.st.intro,'intro','Bienvenida')}${E.map(eraCard).join('')}${extra(m.st.outro,'outro','Cierre')}</div>`)};
function target(el){const m=curM();if(!m||!m.st)return null;const c=el.closest('[data-st]');if(!c)return null;const k=c.dataset.st;
 if(k==='intro'||k==='outro')return m.st[k];const e=m.st.eras[+k];const it=el.closest('[data-it]');return it?e.items[+it.dataset.it]:e}
$('R').addEventListener('input',e=>{const t=e.target,o=target(t);if(!o)return;
 if(t.dataset.s){o[t.dataset.s]=t.value}
 else if(t.dataset.q){const m=curM(),era=m.st.eras[+t.closest('[data-st]').dataset.st];era.q=era.q||{t:'',o:[],a:0};
  if(t.dataset.q==='o')era.q.o=t.value.split('|').map(x=>x.trim()).filter(Boolean).slice(0,4);else if(t.dataset.q==='a')era.q.a=Math.max(0,(parseInt(t.value)||1)-1);else era.q.t=t.value}});
$('R').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!b.closest('#stsec'))return;const o=target(b);if(!o)return;
 if(b.dataset.srm){delete o[b.dataset.srm];renderR();return}
 if(b.dataset.sup){const k=b.dataset.sup,f=document.createElement('input');f.type='file';f.accept=k==='vid'?'video/mp4,video/webm':'audio/mpeg,audio/wav,audio/ogg,.mp3,.wav,.ogg';
  f.onchange=()=>{const x=f.files[0];if(!x)return;const max=k==='vid'?12e6:6e6;if(x.size>max){st(k==='vid'?'El video pesa más de 12 MB: exporta uno más corto o liviano.':'La locución pesa más de 6 MB: exporta un MP3 más liviano.');return}
   const r=new FileReader();r.onload=()=>{const v=String(r.result).replace(/^data:audio\/mp3/,'data:audio/mpeg');if(k==='vid'&&!VID.test(v)||k==='aud'&&!SNDOK.test(v)){st('Formato no admitido.');return}o[k]=v;renderR()};r.readAsDataURL(x)};f.click()}});
})();
