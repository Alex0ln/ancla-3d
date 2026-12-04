/* Recorrido por etapas en el Inspector: por cada etapa, locución grabada, video y guion de la voz de respaldo (no se muestra en pantalla). */
(()=>{
const VID=/^data:video\/(mp4|webm);base64,/,SNDOK=/^data:audio\//;
const card=(s,i)=>`<div class="hs" data-st="${i}"><input class="nm" data-s="n" value="${esc(s.n||'')}" aria-label="Nombre corto de la etapa" maxlength="12">`
 +`<label>Locución grabada<div class="hs-r">${s.aud?`<audio src="${esc(s.aud)}" controls preload="none" style="height:32px;flex:1;min-width:0"></audio><button class="mini" data-srm="aud">Quitar</button>`:`<button class="mini" data-sup="aud">Subir audio</button>`}</div></label>`
 +`<label>Video de la etapa<div class="hs-r">${s.vid?`<video src="${esc(s.vid)}" muted preload="metadata" style="height:54px;border-radius:8px"></video><button class="mini" data-srm="vid">Quitar</button>`:''}<button class="mini" data-sup="vid">${s.vid?'Cambiar':'Subir video'}</button></div></label>`
 +`<label>Guion de la voz de respaldo<textarea data-s="say" rows="3" placeholder="Lo que dice la voz del celular si no hay locución grabada">${esc(s.say||'')}</textarea><small>No se muestra en pantalla: solo se escucha.</small></label></div>`;
const oR=renderR;renderR=()=>{oR();const m=curM(),R=$('R');if(!m||!R||!m.st||!Array.isArray(m.st.steps))return;
 R.insertAdjacentHTML('beforeend',`<div id="stsec"><h3>Recorrido por etapas</h3><p style="margin:0 0 8px;font-size:.8rem;opacity:.7">${m.st.steps.length} etapas. En la experiencia, cada toque desbloquea la siguiente con movimiento de cámara, voz y video.</p>${m.st.steps.map(card).join('')}${['intro','outro'].map(k=>m.st[k]?card(Object.assign({n:k==='intro'?'Bienvenida':'Cierre'},m.st[k]),k).replace(/<label>Video de la etapa[\s\S]*?<\/label>/,''):'').join('')}</div>`)};
const sOf=el=>{const m=curM(),c=el.closest&&el.closest('[data-st]');if(!m||!m.st||!c)return null;const k=c.dataset.st;return k==='intro'||k==='outro'?m.st[k]:m.st.steps[+k]};
$('R').addEventListener('input',e=>{const s=sOf(e.target);if(!s||!e.target.dataset.s)return;s[e.target.dataset.s]=e.target.value;if(window.mark)mark()});
$('R').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const s=sOf(b);if(!s)return;
 if(b.dataset.srm){delete s[b.dataset.srm];renderR();return}
 if(b.dataset.sup){const k=b.dataset.sup,f=document.createElement('input');f.type='file';f.accept=k==='vid'?'video/mp4,video/webm':'audio/mpeg,audio/wav,audio/ogg,.mp3,.wav,.ogg';
  f.onchange=()=>{const x=f.files[0];if(!x)return;const max=k==='vid'?12e6:6e6;if(x.size>max){st(k==='vid'?'El video pesa más de 12 MB: exporta uno más corto o liviano.':'La locución pesa más de 6 MB: exporta un MP3 más liviano.');return}
   const r=new FileReader();r.onload=()=>{const v=String(r.result).replace(/^data:audio\/mp3/,'data:audio/mpeg');if(k==='vid'&&!VID.test(v)||k==='aud'&&!SNDOK.test(v)){st('Formato no admitido.');return}s[k]=v;renderR()};r.readAsDataURL(x)};f.click()}});
})();
