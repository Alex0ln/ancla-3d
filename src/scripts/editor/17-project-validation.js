/* Validación de proyectos recibidos (archivo o nube): solo se aceptan datos con la forma esperada. */
(()=>{
/* Validación de proyectos recibidos (archivo o nube): solo pasan datos con la forma esperada */
window.sanitizeProj=o=>{
 const IMG=/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+\/=]+$/,SND=/^data:audio\/(mpeg|wav|x-wav|ogg);base64,[A-Za-z0-9+\/=]+$/,B64=/^[A-Za-z0-9+\/=]+$/,HEX=/^#[0-9a-f]{6}$/i,WORD=/^[a-z0-9_-]{1,16}$/i,SAFE=/^[\w .,:()\-]{0,80}$/,URL_OK=/^(https:\/\/[^\s"'<>]{1,500}|[\w\-.\/]{1,200})$/;
 const num=(v,d=0)=>Number.isFinite(+v)?+v:d,str=(v,n=200)=>String(v==null?'':v).replace(/[\u0000-\u001f]/g,' ').slice(0,n),pick=(v,l,d)=>l.includes(v)?v:d;
 const NUM=['id','x','y','z','rx','ry','rz','s','sx','sy','sz','sp','rg','mt','o'];
 const model=m=>{const r={};for(const k of NUM)if(m[k]!=null)r[k]=num(m[k]);for(const k of['color','col','tc','tb'])if(HEX.test(m[k]))r[k]=m[k];
  r.name=str(m.name,80);r.kind=WORD.test(m.kind)?m.kind:'box';r.anim=WORD.test(m.anim)?m.anim:'none';if(m.txt!=null)r.txt=str(m.txt,500);r.hid=!!m.hid;r.lock=!!m.lock;r.glb=m.glb?1:null;
  if(m.st&&Array.isArray(m.st.steps))r.st={steps:m.st.steps.slice(0,12).map(x=>{const lim=(v,a,b,d)=>Math.min(b,Math.max(a,num(v,d)));const q={n:str(x.n,12),p:/^[\w-]{1,24}$/.test(x.p)?x.p:'',f:(Array.isArray(x.f)?x.f:[0,.05,0]).slice(0,3).map(v=>lim(v,-2,2,0)),z:lim(x.z,.5,6,2),a:lim(x.a,-360,360,0),e:lim(x.e,5,85,32),d:lim(x.d,.2,4,.8),span:lim(x.span,0,2,.4),say:str(x.say,1500)};
   if(typeof x.aud==='string'&&(SND.test(x.aud)||URL_OK.test(x.aud)))q.aud=x.aud;if(typeof x.vid==='string'&&(/^data:video\/(mp4|webm);base64,[A-Za-z0-9+/=]+$/.test(x.vid)||URL_OK.test(x.vid)))q.vid=x.vid;return q})};
  if(m.st&&Array.isArray(m.st.eras)){const lim=(v,a,b,d)=>Math.min(b,Math.max(a,num(v,d))),arr3=v=>(Array.isArray(v)?v:[0,.05,0]).slice(0,3).map(x=>lim(x,-2,2,0)),med=(q,x)=>{if(typeof x.aud==='string'&&(SND.test(x.aud)||URL_OK.test(x.aud)))q.aud=x.aud;if(typeof x.vid==='string'&&(/^data:video\/(mp4|webm);base64,[A-Za-z0-9+/=]+$/.test(x.vid)||URL_OK.test(x.vid)))q.vid=x.vid;return q};
   r.st=r.st||{};r.st.eras=m.st.eras.slice(0,12).map(e=>{const q=med({n:str(e.n,12),y0:lim(e.y0,1900,2100,1970)|0,y1:lim(e.y1,1900,2100,1979)|0,say:str(e.say,1500),items:(Array.isArray(e.items)?e.items:[]).slice(0,24).map(it=>med({id:WORD.test(it.id)?it.id:'',n:str(it.n,40),y:lim(it.y,1900,2100,1970)|0,p:/^[\w-]{1,32}$/.test(it.p)?it.p:'',f:arr3(it.f),top:arr3(it.top||it.f),span:lim(it.span,0,2,.3),kind:pick(it.kind,['build','mem'],'build'),say:str(it.say,1500)},it))},e);
    if(e.f)q.f=arr3(e.f);if(e.span!=null)q.span=lim(e.span,0,2,.6);if(e.q&&typeof e.q==='object')q.q={t:str(e.q.t,200),o:(Array.isArray(e.q.o)?e.q.o:[]).slice(0,4).map(o=>str(o,60)),a:lim(e.q.a,0,3,0)|0,ok:str(e.q.ok,200),no:str(e.q.no,200)};return q})}
  if(r.st&&m.st.brand&&typeof m.st.brand==='object'){const B=m.st.brand,q={name:str(B.name,40),tagline:str(B.tagline,80)};for(const k of['red','cream','wine','dark','ok','holo','mem'])if(HEX.test(B[k]))q[k]=B[k];
   if(typeof B.logo==='string'&&IMG.test(B.logo))q.logo=B.logo;if(SAFE.test(B.font||''))q.font=B.font;if(Array.isArray(B.fonts))q.fonts=B.fonts.slice(0,4).filter(x=>x&&/^data:font\/woff2;base64,[A-Za-z0-9+/=]{100,200000}$/.test(x.src)).map(x=>({w:Math.min(900,Math.max(100,num(x.w,400)))|0,src:x.src}));r.st.brand=q}
  if(r.st)for(const k of['intro','outro'])if(m.st[k]&&typeof m.st[k]==='object'){const v=m.st[k];r.st[k]={say:str(v.say,1500)};if(typeof v.aud==='string'&&(SND.test(v.aud)||URL_OK.test(v.aud)))r.st[k].aud=v.aud}
  if(Array.isArray(m.hs))r.hs=m.hs.slice(0,200).map(h=>{const q={id:num(h.id),x:num(h.x),y:num(h.y),z:num(h.z),title:str(h.title,120),text:str(h.text,2000),act:pick(h.act,['info','world','anim','both','none'],'info')};
   /* campos del panel y del mundo 3D: icono, color, tamaño, lista de hitos, imagen, video y modelo */
   if(WORD.test(h.icon))q.icon=h.icon;if(HEX.test(h.color))q.color=h.color;if(h.isz!=null)q.isz=Math.min(3,Math.max(.5,num(h.isz,1)));if(h.off)q.off=true;
   for(const[k,n]of[['list',6000],['ltt',60],['vph',300]])if(h[k]!=null)q[k]=String(h[k]).replace(/[\u0000-\u0009\u000b-\u001f]/g,' ').slice(0,n);
   if(typeof h.img==='string'&&(IMG.test(h.img)||URL_OK.test(h.img)))q.img=h.img;for(const k of['video','glb'])if(typeof h[k]==='string'&&URL_OK.test(h[k]))q[k]=h[k];
   if(typeof h.aud==='string'&&(SND.test(h.aud)||URL_OK.test(h.aud)))q.aud=h.aud;if(typeof h.cues==='string'&&/^[\d.,;\s]{0,600}$/.test(h.cues))q.cues=h.cues;
   return q});
  if(m.tap&&typeof m.tap==='object')r.tap={act:pick(m.tap.act,['none','info','anim','both'],'none'),title:str(m.tap.title,120),text:str(m.tap.text,2000)};
  if(m.kf&&typeof m.kf==='object'){const tr={};for(const p in(m.kf.tr||{})){if(WORD.test(p)&&Array.isArray(m.kf.tr[p]))tr[p]=m.kf.tr[p].slice(0,500).map(q=>[num(q[0]),num(q[1])])}r.kf={d:num(m.kf.d,3),loop:!!m.kf.loop,e:pick(m.kf.e,['ease','lin','step'],'ease'),sp:num(m.kf.sp,1),auto:m.kf.auto!==false,tr}}
  for(const k in m){if(r[k]!==undefined||['hs','tap','kf','glb'].includes(k))continue;const v=m[k];if(typeof v==='boolean'||(typeof v==='number'&&Number.isFinite(v)))r[k]=v;else if(typeof v==='string'&&SAFE.test(v)&&WORD.test(k)&&!/^on/i.test(k))r[k]=v}
  return r};
 const s=JSON.parse(o.s),out={n:str(s.n,80),l:Array.isArray(s.l)?s.l.slice(0,2).map(x=>num(x,1)):undefined,g:null,t:[]};
 if(s.g&&Array.isArray(s.g.n))out.g={u:num(s.g.u,1),n:s.g.n.slice(0,300).map(n=>({id:num(n.id),t:WORD.test(n.t)?n.t:'start',x:num(n.x),y:num(n.y),k:n.k==null?null:num(n.k),m:n.m==null?null:num(n.m),c:HEX.test(n.c)?n.c:undefined,s:n.s!=null?str(n.s,300):undefined,d:n.d!=null?num(n.d):undefined})),l:(Array.isArray(s.g.l)?s.g.l:[]).slice(0,600).map(l=>[num(l[0]),num(l[1])])};
 out.t=(Array.isArray(s.t)?s.t:[]).slice(0,50).map(t=>({id:num(t.id),name:str(t.name,80),p:Array.isArray(t.p)?t.p.slice(0,12).map(v=>num(v)):(t.p&&typeof t.p==='object'?Object.fromEntries(Object.entries(t.p).map(([k,v])=>[k,num(v)])):t.p),s:str(t.s,120),m:(Array.isArray(t.m)?t.m:[]).slice(0,200).map(model)}));
 const imgs={};for(const k in o.imgs){if(!/^\d{1,12}$/.test(k))continue;const i=o.imgs[k];if(!IMG.test(i.src))throw new Error('imagen no válida');
  imgs[k]={src:i.src,thumb:IMG.test(i.thumb)?i.thumb:null,aspect:num(i.aspect,1),snd:i.snd&&SND.test(i.snd.src)?{name:str(i.snd.name,80),src:i.snd.src}:null}}
 const glbs={};for(const k in(o.glbs||{})){if(/^\d{1,12}$/.test(k)&&typeof o.glbs[k]==='string'&&B64.test(o.glbs[k]))glbs[k]=o.glbs[k]}
 o.s=JSON.stringify(out);o.imgs=imgs;o.glbs=glbs;return o};
})();
