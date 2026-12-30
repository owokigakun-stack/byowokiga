const field=$('#field'),world=$('#world'),info=$('#info'),study=$('#study'),mouse=$('#mouse')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const uv=projects.findIndex(p=>p[4]==='66'),space=projects.findIndex(p=>p[4]==='59')
const ugo=projects.findIndex(p=>p[4]==='68')
const ids=featured,marks=['../eye','axis','star','juice','bank','gozal','mahalla']
const colors=['#b52117','#34227e','#36363b','#214e36','#24404e','#6542bb','#65422f']
const folio=name=>'play/folio/'+name+'.webp'
marks[ugo]='ugo';colors[ugo]='#123fc0';marks[uv]='rosette';marks[space]='smark'
colors[uv]='#046776';colors[space]='#13448c'
const nodes=[],view={x:0,y:0,vx:0,vy:0}
const img=src=>'<img decoding="async" fetchpriority="'+(coverSource[location.hash]?'low':'auto')+'" draggable="false" alt="" src="'+src+'">'
function add(i,kind,content,w,a){
 const el=document.createElement('button')
 el.className='item '+kind;el.setAttribute('aria-label',projects[i][0])
 el.innerHTML='<div class="object">'+content+'</div>'
 world.append(el)
 const n={el,i,w,a,x:0,y:0,vx:0,vy:0,rot:0};nodes.push(n)
 el.onpointerenter=()=>{if(!drag)mouse.textContent=n.owner?'':projects[i][0]+(kind==='folder'?(n.cards?' −':' +'):' ↗')}
 el.onpointerleave=()=>mouse.textContent=''
 el.onclick=e=>{if(!e.detail)open(n)}
 el.onfocus=()=>{if(el.matches(':focus-visible')&&!drag){view.x=innerWidth/2-n.x*zoom;view.y=innerHeight/2-n.y*zoom}}
 return n
}
ids.forEach((i,k)=>{
 const [name,type,src]=projects[i],m=marks[i]
 add(i,'folder','<span class="tab"></span>'+img(i===ugo?folio('ugoposter'):i===uv?folio('jacket'):i===space?folio('s9'):src).replace('<img','<img class="sheet one"')+img(['v/duo.webp','art/6-0.webp',src,src,'art/platinum.svg',src,src][i]||folio(i===ugo?'ugopattern':i===uv?'chair':'s16')).replace('<img','<img class="sheet two"')+
 '<div class="cover">'+img(i===ugo||i===uv||i===space?'play/folio/'+m+'.webp':'play/'+m+'.svg').replace('<img','<img class="'+m+'"')+'<div class="title">'+name.split(' /')[0]+'<small>'+type+'</small></div></div>',1,0)
 const el=nodes[k].el;el.style.setProperty('--c',colors[i]);el.style.setProperty('--t',11+k*6.8+'%')
})
if(ids.includes(0))add(0,'model','<canvas aria-hidden="true"></canvas>',.88,-15)
else add(ids[0],'print',img(projects[ids[0]][2]),.83,-8)
if(ids.includes(uv))add(uv,'print',img(folio('chair')),.63,7)
else add(ids[1],'print',img(projects[ids[1]][2]),.72,8)
if(ids.includes(4))add(4,'bank',img('art/platinum.svg')+img('art/business.svg'),.95,8)
else add(ids.at(-1),'print',img(ids.at(-1)===ugo?folio('ugopattern'):projects[ids.at(-1)][2]),.73,9)
let u,W,H,zoom=1,topZ=2,drag=null,active=-1,prior='',panX=0,panY=0,cx=0,cy=0
const wrap=(x,size)=>x-size*Math.round(x/size)
function layout(shuffle=false){
 clearCards()
 const w=innerWidth,h=innerHeight,narrow=w/h<1.08
 u=narrow?Math.min(w*.365,h*.255):Math.min(w*.154,h*.282)
 const pitch=1.25*u
 W=Math.max(w*1.48,pitch*(ids.length+.8));H=Math.max(h*1.5,5.14*u)
 const x0=narrow?w*.095+u*.5:(w-ids.length*pitch)/2+pitch*.46
 const y0=narrow?h*.155+u*.71:Math.max(h*.44-u*.1,112+.71*u)
 const positions=ids.map((_,k)=>[x0+pitch*k,y0+k*.078*u])
 const row=y0+1.65*u
 if(narrow){
  positions[2]=[x0,row+.1*u];positions[3]=[x0+pitch,row+.18*u]
  if(ids.length>4)positions[4]=[x0+pitch*2,y0+.15*u]
  positions.push([x0+pitch*2,row],[x0,row+1.55*u],[x0+pitch,row+1.65*u])
 }else positions.push([x0+pitch*(ids.length-1)*.42,row],[x0+.25*u,row],[x0+pitch*(ids.length-1)-.38*u,row+.12*u])
 if(shuffle){
  for(let [a,b] of [[0,ids.length-1],[ids.length,positions.length-1]])for(let i=b;i>a;i--){let j=a+Math.floor(Math.random()*(i-a));[positions[i],positions[j]]=[positions[j],positions[i]]}
 }
 nodes.forEach((n,k)=>{
  const [x,y]=positions[k];n.el.style.width=n.w*u+'px'
  n.r=n.w*u*(k<ids.length?.51:.29)
  n.rot=n.a+(shuffle?(Math.random()-.5)*15:0)
  if(shuffle&&!reduced.matches)n.dest={x,y}
  else Object.assign(n,{x,y,dest:null,vx:0,vy:0})
 })
 reset()
}
function reset(){
 camera=null;Object.assign(view,{x:0,y:0,vx:0,vy:0});setZoom(1,0,0)}
function setZoom(z,x=innerWidth/2,y=innerHeight/2){
 camera=null
 z=Math.min(2,Math.max(.7,z));view.x=x-(x-view.x)*z/zoom;view.y=y-(y-view.y)*z/zoom
 zoom=z;$('#reset').textContent=Math.round(z*100)+'%'
}
$('#home').onclick=()=>layout();$('#reset').onclick=reset;$('#shuffle').onclick=()=>layout(true)
$('#plus').onclick=()=>setZoom(zoom+.15);$('#minus').onclick=()=>setZoom(zoom-.15)
$('#mode').onclick=()=>document.body.classList.toggle('light')
function step(dir){
 camera=null
 const delta=dir*1.25*u*zoom
 if(reduced.matches)view.x+=delta
 else view.vx+=delta/9
}
$('#west').onclick=()=>step(1);$('#east').onclick=()=>step(-1)
addEventListener('keydown',e=>{
 if(study.open||info.open)return
 if(e.key==='ArrowLeft')step(1)
 if(e.key==='ArrowRight')step(-1)
 if(e.key==='Home')layout()
 if(e.key==='Enter'&&e.shiftKey){const n=opened.find(o=>o.el===e.target);if(n){e.preventDefault();location.hash=projects[n.i][3]}}
 if(e.key==='Escape'){
  const card=nodes.find(n=>n.owner&&n.el.classList.contains('large'))
  if(card)open(card)
  else if(opened.length)fold(opened.at(-1))
 }
})
function clock(){$('time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Tashkent',hour:'2-digit',minute:'2-digit'})}clock();setInterval(clock,10000)
function open(n){
 if(n.owner) {
  const on=n.el.classList.toggle('large')
  n.el.style.zIndex=++topZ
  n.el.setAttribute('aria-pressed',String(on))
  if(on)focusArea(n,0,Math.min(zoom,innerWidth/(n.w*u*1.9),innerHeight/(n.w*u*1.9)))
  return
 }
 if(n.el.classList.contains("folder"))return n.cards?fold(n):unfold(n)
 const r=(n.source||n.el).getBoundingClientRect()
 study.style.setProperty('--point',(r.left+r.width/2)+'px '+(r.top+r.height/2)+'px')
 location.hash=projects[n.i][3]
}
function route(){
 const hash=location.hash.slice(1);active=projects.findIndex(p=>p[3]===hash)
 mouse.style.opacity=0;mouse.textContent=''
 if(active<0){study.close();$('iframe').contentWindow.location.replace('about:blank')}
 if(active>=0){
  info.close();if(!study.open)study.showModal()
  $('#study b').textContent=projects[active][0];$('iframe').contentWindow.location.replace(new URL(hash+'.html?release=18',document.baseURI).href)
 }else if(hash==='index'||hash==='about'){
  prior=hash;$('#info b').textContent=hash==='index'?'Index (46)':'Amiran'
  $('article').innerHTML=hash==='index'?projects.map(([name,type,,id])=>'<a href="#'+id+'">'+name+'<small>'+type+'</small></a>').join(''):'<p>I’m Amiran, a creative director based in Tashkent. I work across film, identity and packaging.</p><a href="#index">Selected work ↗</a>'
  if(!info.open)info.showModal()
 }else{info.close();prior=''}
}
$('#about').onclick=()=>location.hash='about';$('#index').onclick=()=>location.hash='index'
$('#info button').onclick=()=>location.hash='home'
$('#exit').onclick=()=>location.hash=prior||'home'
$('#next').onclick=()=>location.hash=projects[prior==='index'||!ids.includes(active)?(active+1)%projects.length:ids[(ids.indexOf(active)+1)%ids.length]][3]
info.oncancel=study.oncancel=e=>{e.preventDefault();location.hash=study.open&&prior?prior:'home'}
$('iframe').onload=()=>{try{const win=$('iframe').contentWindow
 if(active===0){
  const nav=win.document.querySelector('body > nav')
  if(nav)nav.hidden=true
  if(nav)nav.style.display='none'
 }
 win.addEventListener('keydown',e=>{if(e.key==='Escape'&&!win.document.querySelector('dialog[open]'))$('#exit').click()})
 win.document.addEventListener('click',e=>{const a=e.target.closest('a[target="_top"]');if(!a||!a.hash)return;e.preventDefault();location.hash=a.hash==='#work'||a.hash==='#archive'?'index':a.hash})
}catch{}}
addEventListener('message',e=>{if(e.source===$('iframe').contentWindow&&active===0&&e.data==='vertica-next')$('#next').click()})
addEventListener('hashchange',route)
field.onpointerdown=e=>{
 if(e.button||drag)return
 camera=null
 let n=nodes.find(o=>o.el===e.target.closest('.item')||o.copies?.includes(e.target.closest('.item')))
 if(n?.packing)return
 const o=n||view;o.vx=o.vy=0
 if(n){n.flight=null;n.size=1;n.source=e.target.closest(".item");n.el.style.zIndex=++topZ;n.dest=null}
 drag={o,n,x:e.clientX,y:e.clientY,link:n?.cards&&e.clientY>n.source.getBoundingClientRect().bottom,id:e.pointerId,t:performance.now(),moved:false}
 field.setPointerCapture(e.pointerId)
}
field.onpointermove=e=>{
 if(e.pointerType==='mouse'){panX=e.clientX;panY=e.clientY;mouse.style.opacity=1}
 if(!drag||e.pointerId!==drag.id)return
 const d=drag,o=d.o,dx=e.clientX-d.x,dy=e.clientY-d.y
 if(!d.moved&&Math.hypot(dx,dy)<5)return
 d.moved=true;d.n?.el.classList.add('held')
 const z=d.n?zoom:1,dt=Math.max(10,performance.now()-d.t)
 o.x+=dx/z;o.y+=dy/z;o.vx=dx*16/(dt*z);o.vy=dy*16/(dt*z)
 d.x=e.clientX;d.y=e.clientY;d.t=performance.now()
}
field.onpointerup=field.onpointercancel=e=>{
 if(!drag||drag.id!==e.pointerId)return
 const {n,moved,t,o,link}=drag;drag=null;n?.el.classList.remove('held')
 if(performance.now()-t>70||reduced.matches)o.vx=o.vy=0
 if(n){if(n.owner||n.cards)o.vx=o.vy=0; o.vx=Math.sign(o.vx)*Math.min(10,Math.abs(o.vx)*.55);o.vy=Math.sign(o.vy)*Math.min(10,Math.abs(o.vy)*.55)}
 if(n&&!moved&&e.type==='pointerup'){
  if(link)location.hash=projects[n.i][3]
  else open(n)
 }
 if(n)n.source=null
}
field.onpointerleave=()=>mouse.style.opacity=0
field.onwheel=e=>{
 camera=null
 e.preventDefault()
 if(e.ctrlKey||e.metaKey)setZoom(zoom*Math.exp(-e.deltaY*.006),e.clientX,e.clientY)
 else{view.x-=e.shiftKey?e.deltaY:e.deltaX;view.y-=e.shiftKey?0:e.deltaY}
},{passive:false}
const playback=new IntersectionObserver(entries=>{
 for(const e of entries){
  const video=e.target
  video.dataset.visible=e.isIntersecting?'1':'0'
  syncVideo(video)
 }
})
function syncVideo(video){
 if(video.dataset.visible==='1'&&!document.hidden&&!study.open&&!info.open&&!reduced.matches)video.play().catch(()=>{})
 else video.pause()
}
function syncVideos(){world.querySelectorAll('video').forEach(syncVideo)}
document.addEventListener('visibilitychange',syncVideos)
for(const d of [study,info])new MutationObserver(syncVideos).observe(d,{attributes:true,attributeFilter:['open']})
let last=0
let sleeping=false
function wake(){
 if(!sleeping||info.open||study.open||document.hidden)return
 sleeping=false;last=performance.now();requestAnimationFrame(tick)
}
for(const dialog of [info,study])dialog.addEventListener('close',wake)
document.addEventListener('visibilitychange',wake)
function tick(now){
 if(info.open||study.open||document.hidden){sleeping=true;return}
 requestAnimationFrame(tick)
 const dt=Math.min(2,(now-last)/16.67);last=now
 cx+=(panX-cx)*.32;cy+=(panY-cy)*.32;mouse.style.transform='translate('+cx+'px,'+cy+'px) translate(-50%,-50%)'
 animateLayout(now)
 for(let o of [view,...nodes]){
  if(o===drag?.o||o.flight)continue
  if(o.dest){
   let dx=o.dest.x-o.x,dy=o.dest.y-o.y
   o.vx+=dx*.044*dt;o.vy+=dy*.044*dt
   if(Math.hypot(dx,dy,o.vx,o.vy)<1)o.dest=null
  }
  let damp=Math.pow(o.dest ? .74 : o===view ? .90 : .85,dt)
  o.vx*=damp;o.vy*=damp;o.x+=o.vx*dt;o.y+=o.vy*dt
 }
 for(let a of nodes){
  if(a.owner||a.cards||a.flight||a.dest||(!(drag?.n===a&&drag.moved)&&Math.hypot(a.vx,a.vy)<.35))continue
  for(let b of nodes){
   if(b.owner||b.cards||b.flight||a===b||b.dest||b===drag?.n)continue
   let dx=wrap(b.x-a.x,W),dy=wrap(b.y-a.y,H),d=Math.hypot(dx,dy)||1
   const force=Math.min(4,(a.r+b.r-d)*.057)
   if(force>0){b.vx+=dx/d*force*dt;b.vy+=dy/d*force*dt}
  }
 }
 for(let n of nodes){
  const x=innerWidth/2+wrap(n.x*zoom+view.x-innerWidth/2,W*zoom)
  const y=innerHeight/2+wrap(n.y*zoom+view.y-innerHeight/2,H*zoom)
  const draw=(el,x,y)=>{const next='translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%) rotate('+(n.rot+Math.max(-9,Math.min(9,n.vx*.28)))+'deg) scale('+(zoom*(n.size??1))+')';if(el._draw!==next){el.style.transform=next;el._draw=next}}
  draw(n.el,x,y)
  // Draw the opposite edge too when a tile boundary crosses the viewport.
  const margin=u*zoom*(n.owner?2:.93), xs=[x],ys=[y]
  if(x+W*zoom<innerWidth+margin)xs.push(x+W*zoom)
  if(x-W*zoom>-margin)xs.push(x-W*zoom)
  if(y+H*zoom<innerHeight+margin)ys.push(y+H*zoom)
  if(y-H*zoom>-margin)ys.push(y-H*zoom)
  let used=0;n.copies??=[]
  for(let px of xs)for(let py of ys){
   if(px===x&&py===y)continue
   let c=n.copies[used++]
   if(!c){
    c=n.el.cloneNode(true);c.tabIndex=-1;c.setAttribute('aria-hidden','true')
    c.onpointerenter=n.el.onpointerenter;c.onpointerleave=n.el.onpointerleave
    if(c.querySelector('canvas'))c.querySelector('.object').innerHTML=img('eye.svg')
    n.copies.push(c);world.append(c);c.querySelectorAll('video').forEach(v=>{v.muted=true;playback.observe(v)})
   }
   if(c.hidden)c.hidden=false;c.classList.toggle('large',n.el.classList.contains('large'));c.style.width=n.el.style.width;c.style.zIndex=n.el.style.zIndex
   c.classList.toggle('held',drag?.n===n&&drag.moved)
   draw(c,px,py)
  }
  for(let j=used;j<n.copies.length;j++)if(!n.copies[j].hidden)n.copies[j].hidden=true
 }
}

const sets=[
 ['v/duo.webp','m05.webp','v/cards.webp','v/take1.webp','v/tapes.webp','v/poster.webp'],
 ['art/6-0.webp','play/axis.svg'],
 ['play/asterisk0.webm',projects[2][2]],
 ['play/zelen1.webm','play/zelen2.webp','play/zelen3.webp','play/zelen4.webp','play/zelen5.webp','play/zelen6.webp'],
 ['art/business.svg','art/platinum.svg'],
 ['art/24-0.webp','play/gozal.svg'],
 ['art/33-0.webp','play/mahalla.svg']
]

sets[ugo]=['ugopattern','ugoposter','ugoblue','ugoivory','ugotype','ugoline'].map(folio)
sets[uv]=['chair','jacket','key','u9','straps','sticker'].map(folio)
sets[space]=['s9','s12','s16','s19','s15','s20'].map(folio)
function media(src){
 const el=document.createElement(src.endsWith('.webm')?'video':'img')
 if(el.tagName==='VIDEO'){el.poster=src.includes('zelen')?'play/zelen0.webp':projects[2][2];el.muted=true;el.playsInline=true;el.loop=true;el.preload='none';playback.observe(el)}
 else el.alt=''
 el.src=src;return el
}
// Opening a folder inserts a strip of workspace into the repeating canvas.
const opened=[]
let camera=null
function focusArea(n,offset,z){
 const sx=innerWidth/2,sy=innerHeight/2
 const x=n.x-W*Math.round((n.x*zoom+view.x-sx)/(W*zoom))
 const y=n.y-H*Math.round((n.y*zoom+view.y-sy)/(H*zoom))
 view.vx=view.vy=0
 camera={start:performance.now(),x:view.x,y:view.y,z:zoom,endX:sx-(x+offset)*z,endY:sy-y*z,endZ:z}
}
function move(n,x,y,delay=0,scale=1){
 n.dest=null;n.vx=n.vy=0
 n.flight={start:performance.now()+delay,x:n.x,y:n.y,endX:x,endY:y,s:n.size??1,scale}
}
function discard(n){
 for(const el of [n.el,...n.copies||[]])el.querySelectorAll('video').forEach(v=>{v.pause();playback.unobserve(v)})
 n.el.remove()
 n.copies?.forEach(el=>el.remove())
 nodes.splice(nodes.indexOf(n),1)
}
function state(n,on){
 n.el.setAttribute('aria-expanded',String(on))
 n.el.classList.toggle('expanded',on)
 n.copies?.forEach(c=>c.remove());n.copies=[]
 if(!on)n.el.querySelector('.visit')?.remove()
}
function clearCards(){
 for(const n of nodes.slice())if(n.owner)discard(n)
 for(const n of opened){state(n,false);n.cards=null}
 for(const n of nodes){n.flight=null;n.shifts=null}
 opened.length=0
}
function unfold(n){
 const sources=sets[n.i], portrait=innerWidth<innerHeight
 const cols=portrait?2:Math.min(sources.length,3)
 const rows=Math.ceil(sources.length/cols)
 const width=portrait?1.04:1.23,pitch=(width+.12)*u,gap=cols*pitch
 const old=W
 // Keep this instance of the folder stationary even near a wrap boundary.
 const rect=(n.source||n.el).getBoundingClientRect()
 const center=(rect.left+rect.width/2-view.x)/zoom
 const corrections=Math.round((center-n.x)/old)
 W+=gap
 for(const other of nodes){
  const x=other.flight?.endX??other.x
  const turns=Math.ceil((x-n.x-.56*u)/old)
  const shift=(turns+corrections)*gap
  ;(other.shifts??=new Map()).set(n,shift)
  if(shift&&!other.packing){
   other.x+=corrections*gap
   move(other,x+shift,other.flight?.endY??other.y)
  }
 }
 n.gap=gap;n.cards=[];opened.push(n)
 n.el.style.zIndex=++topZ
 n.el.querySelector('.object').insertAdjacentHTML('beforeend','<span class="visit">View project ↗</span>')
 state(n,true)
 sources.forEach((src,j)=>{
  const angle=[-2,1.5,-1,2,-1,1.4][j]
  const card=add(n.i,'mockup','',width,angle)
  const piece=media(src)
  if(src.startsWith('play/folio/'))card.el.classList.add('loose')
  card.el.querySelector('.object').append(piece)
  card.el.classList.toggle('fit',sources.length===2||src.endsWith('.webm'))
  card.el.setAttribute('aria-label',projects[n.i][0]+' preview '+(j+1))
  card.el.setAttribute('aria-pressed','false')
  card.el.style.width=width*u+'px'
  card.el.style.zIndex=++topZ
  Object.assign(card,{x:n.x,y:n.y,rot:angle,owner:n,size:.08,r:0,shifts:new Map(n.shifts)})
  n.cards.push(card)
  const x=n.x+.58*u+pitch*(.5+j%cols),y=n.y+(Math.floor(j/cols)-(rows-1)/2)*pitch
  move(card,x,y,j*52)
 })
 focusArea(n,gap/2,Math.min(zoom,innerWidth/(gap+1.45*u),(innerHeight-140)/(pitch*rows+.14*u)))
 mouse.textContent=''
}
function fold(n){
 if(!n.cards)return
 const cards=n.cards
 opened.splice(opened.indexOf(n),1)
 state(n,false);n.cards=null
 for(const other of nodes){
  const shift=other.shifts?.get(n)||0
  other.shifts?.delete(n)
  if(!other.packing&&!cards.includes(other)&&shift)move(other,(other.flight?.endX??other.x)-shift,other.flight?.endY??other.y)
 }
 for(const card of cards){
  card.packing=true;card.el.classList.remove('large')
  card.el.style.pointerEvents='none'
  move(card,card.x+wrap(n.x-card.x,W),card.y+wrap(n.y-card.y,H),0,.02)
 }
 W-=n.gap
 mouse.textContent=''
}
function animateLayout(now){
 const progress=(start,duration)=>reduced.matches?1:1-(1-Math.max(0,Math.min(1,(now-start)/duration)))**3
 if(camera){
  const c=camera,p=progress(c.start,580)
  view.x=c.x+(c.endX-c.x)*p;view.y=c.y+(c.endY-c.y)*p
  zoom=c.z+(c.endZ-c.z)*p
  $('#reset').textContent=Math.round(zoom*100)+'%'
  if(p===1)camera=null
 }
 for(let k=nodes.length-1;k>=0;k--){
  const n=nodes[k],f=n.flight
  if(!f)continue
  const p=progress(f.start,n.packing?360:620)
  n.x=f.x+(f.endX-f.x)*p;n.y=f.y+(f.endY-f.y)*p;n.size=f.s+(f.scale-f.s)*p
  if(p===1){n.flight=null;if(n.packing)discard(n)}
 }
}
addEventListener('resize',()=>layout());layout();route();requestAnimationFrame(tick)
