/* Propiedades de material (rugosidad, metal, color). */
(()=>{
const oR=renderR;
GET.rg=m=>m.rg==null?.5:m.rg;SET.rg=(m,v)=>{m.rg=v;matApply(m)};GET.mt=m=>m.mt==null?0:m.mt;SET.mt=(m,v)=>{m.mt=v;matApply(m)};
GET.amb=()=>P.amb==null?1:P.amb;SET.amb=(o,v)=>{P.amb=v;lights()};GET.dr=()=>P.dir==null?1:P.dir;SET.dr=(o,v)=>{P.dir=v;lights()};
const lights=()=>{try{sc.object3D.traverse(o=>{if(o.isAmbientLight||o.isDirectionalLight){if(o.userData.i0==null)o.userData.i0=o.intensity;o.intensity=o.userData.i0*(o.isAmbientLight?GET.amb():GET.dr())}})}catch(_){}};
const oW=renderWorld;renderWorld=()=>{oW();lights()};
const sndUI=t=>`<h3>Sonido al detectar</h3><p class="msg">Suena cuando la cámara reconoce esta imagen y se pausa al perderla.</p>${t.snd?`<div class="hs"><b style="font-size:.8rem">${esc(t.snd.name)}</b><audio controls src="${t.snd.src}" style="width:100%"></audio><button class="mini" data-sx="1">Quitar sonido</button></div>`:''}<label class="mini sel" style="display:flex;justify-content:center;cursor:pointer;margin-top:8px">${t.snd?'Cambiar':'＋ Añadir'} sonido (MP3, WAV, OGG)<input type="file" accept="audio/mpeg,audio/wav,audio/ogg,.mp3,.wav,.ogg" id="fs" hidden></label>`;
renderR=()=>{oR();const m=curM(),t=curT();let h='';
 if(m)h+=`<h3>Material</h3><div class="fld"><span>Color</span><input type="color" data-mc="1" value="${m.col||'#ffffff'}" style="width:100%;height:28px;border:0;background:none;padding:0"><button class="mini" data-mr="1" title="Restablecer color original">↺</button></div>`+fld('rg','Rugosidad',0,1,.01,GET.rg(m))+fld('mt','Metalicidad',0,1,.01,GET.mt(m));
 else if(t)h+=sndUI(t);
 $('R').insertAdjacentHTML('beforeend',h+`<h3>Iluminación de la escena</h3>`+fld('amb','Luz ambiente',0,3,.05,GET.amb())+fld('dr','Luz direccional',0,3,.05,GET.dr()))};
$('R').addEventListener('input',e=>{const m=curM();if(m&&e.target.dataset.mc){m.col=e.target.value;matApply(m)}});
$('R').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const m=curM(),t=curT();
 if(b.dataset.mr&&m){m.col=null;matApply(m);renderR()}else if(b.dataset.sx&&t){t.snd=null;renderR()}});
$('R').addEventListener('change',e=>{if(e.target.id!=='fs')return;const f=e.target.files[0],t=curT();if(!f||!t)return;
 if(!/\.(mp3|wav|ogg)$/i.test(f.name)){st('Formato no compatible: usa MP3, WAV u OGG.');return}
 if(f.size>6e6){st('El audio pesa más de 6 MB; usa uno más corto.');return}
 const r=new FileReader();r.onload=()=>{t.snd={name:f.name,src:r.result};renderR();st('Sonido añadido a «'+t.name+'».')};r.readAsDataURL(f)});
lights();renderR();
})();
