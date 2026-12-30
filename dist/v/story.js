const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const prefs=matchMedia('(prefers-reduced-motion: reduce)')
let paused=prefs.matches
function setPaused(value){
 paused=value;$('#pause').textContent=value?'Play motion':'Pause motion'
 $('#pause').setAttribute('aria-pressed',String(value))
 document.body.classList.toggle('paused',paused);autoplay(!paused)
 window.dispatchEvent(new CustomEvent('artmotion',{detail:value}));update()
}
const parts=all('[data-depth]').map(el=>({el,frame:el.closest('.scene'),r:+el.dataset.rot||0,d:+el.dataset.depth}))
const near=new Set()
const observer=new IntersectionObserver(entries=>{
 for(const e of entries)e.isIntersecting?near.add(e.target):near.delete(e.target)
 schedule()
},{rootMargin:'240px'})
// A view timeline measures the parent scene, so moving its children never feeds back into scroll progress.
const nativeScroll=typeof ViewTimeline==='function'
if(nativeScroll){
 for(const {el,frame,d,r} of parts){
  const pose=f=>'translate3d(0,'+f*d*100+'%,0) rotate('+(r+(r?f*(r===3?3:10):0))+'deg)'
  el.style.transform=pose(0)
  const anim=el.animate({transform:[pose(-1),pose(1)]},{timeline:new ViewTimeline({subject:frame,inset:'0px'}),fill:'both'})
  const sync=()=>{if(paused)anim.cancel();else if(anim.playState==='idle')anim.play()}
  window.addEventListener('artmotion',sync);sync()
 }
}else for(const frame of new Set(parts.map(p=>p.frame)))observer.observe(frame)
const strip=$('#strip')
const icons=['Direction','Storyboard','Casting','Wardrobe','Rushes','Camera','Sound','Projection','Playback']
for(let n=0;n<2;n++)icons.forEach((name,i)=>{let img=new Image();img.src='v/0'+(i+1)+'_'+name+'.svg';img.alt=n?'':name;strip.append(img)})
let scheduled=false
function update(){
 scheduled=false
 const H=innerHeight,progress=el=>{const box=el.getBoundingClientRect();return Math.max(-1,Math.min(1,(H-2*box.top-box.height)/(H+box.height)))}
 const pos=new Map(Array.from(near,frame=>[frame,paused?0:progress(frame)]))
 parts.forEach(({el,d,r},i)=>{
 let f=pos.get(parts[i].frame);if(f===undefined)return;el.style.transform='translate3d(0,'+f*d*100+'%,0) rotate('+(r+(r?f*(r===3?3:10):0))+'deg)'
 })

}
function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(update)}}
if(!nativeScroll)addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);addEventListener('load',schedule);update()
$('#pause').onclick=()=>setPaused(!paused);prefs.onchange=()=>setPaused(prefs.matches)

const reel=$('.reel'),thumbs=all('.reel button')
const belt=document.createElement('div')
belt.className='belt'
reel.append(belt)
belt.append(...thumbs)
for(const b of thumbs){
 const copy=b.cloneNode(true)
 copy.removeAttribute('data-view')
 copy.tabIndex=-1
 copy.setAttribute('aria-hidden','true')
 copy.onclick=()=>b.click()
 belt.append(copy)
}
let position=0,lastFrame=0,step=0,boost=0,drag=null,suppress=false,playing=!prefs.matches,frameID=0,shown=false

function measure(){
 const old=step
 step=(belt.children[4].getBoundingClientRect().left-belt.children[0].getBoundingClientRect().left)/4
 if(old)position*=step/old
 paintFeed()
}
function paintFeed(){
 if(!step)return
 const width=step*4
 position=(position%width+width)%width
 belt.style.transform='translate3d('+(-position)+'px,0,0)'
}
function startFeed(){
 if(shown&&!frameID&&!document.hidden&&(playing||boost))frameID=requestAnimationFrame(animateFeed)
}
function animateFeed(now){
 frameID=0
 let dt=lastFrame?Math.min(.06,(now-lastFrame)/1000):0
 lastFrame=now
 if(!drag){
  let delta=boost*(1-Math.exp(-9*dt))
  boost-=delta
  if(Math.abs(boost)<.1)boost=0
  position+=delta+(playing?step*dt/7:0)
  paintFeed()
 }
 startFeed()
}
function autoplay(value){
 playing=value


 lastFrame=0;startFeed()
}

reel.onfocusout=()=>autoplay(!paused)
autoplay(playing)
reel.onpointerdown=e=>{
 if(e.button!==0)return
 suppress=false;boost=0;drag={x:e.clientX,last:e.clientX,id:e.pointerId}
}
reel.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.id)return
 if(!suppress&&Math.abs(e.clientX-drag.x)<6)return
 if(!suppress)reel.setPointerCapture(e.pointerId)
 suppress=true;position+=drag.last-e.clientX;drag.last=e.clientX;paintFeed()
}
function release(){drag=null;lastFrame=0;startFeed()}
window.addEventListener('pointerup',release)
window.addEventListener('pointercancel',release)
reel.addEventListener('click',e=>{if(suppress&&e.detail){e.stopImmediatePropagation();suppress=false}},true)
reel.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();position+=e.deltaX;paintFeed()}},{passive:false})
reel.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')&&thumbs.includes(e.target)){autoplay(false);position=step*thumbs.indexOf(e.target);paintFeed()}})
new ResizeObserver(measure).observe(reel)
new IntersectionObserver(([e])=>{shown=e.isIntersecting;lastFrame=0;startFeed()}).observe(reel)
document.addEventListener('visibilitychange',()=>{lastFrame=0;startFeed()})
measure()
const dialog=$('dialog'),images=all('[data-view]')
let index=0
function show(i){index=(i+images.length)%images.length;const b=images[index],img=b.querySelector('img');$('dialog img').src=img.src;$('dialog img').alt=img.alt;$('dialog header span').textContent=b.dataset.view;$('dialog p').textContent=notes[b.dataset.note]||'';if(!dialog.open)dialog.showModal()}
images.forEach((b,i)=>b.onclick=()=>show(i))
$('#close').onclick=()=>dialog.close();$('#left').onclick=()=>show(index-1);$('#right').onclick=()=>show(index+1)
dialog.onkeydown=e=>{e.stopPropagation();if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1)}
$('.next').onclick=e=>{if(parent!==window){e.preventDefault();parent.postMessage('vertica-next',location.origin==='null'?'*':location.origin)}}
const kit=$('.kit'),objects=all('.kit .float')
function drift(dx,dy){objects.forEach((el,i)=>{const weight=[14,-16,12,-21,24][i];el.style.setProperty('--dx',dx*weight+'px');el.style.setProperty('--dy',dy*weight+'px')})}
kit.onpointermove=e=>{if(!paused&&e.pointerType==='mouse'){let rect=kit.getBoundingClientRect();drift(e.clientX/rect.width-.5,(e.clientY-rect.top)/rect.height-.5)}}
kit.onpointerleave=()=>drift(0,0)

let prevY=0
addEventListener('scroll',()=>{
 const y=Math.max(scrollY,0)
 if(Math.abs(y-prevY)<6&&y>30)return
 $('nav').classList.toggle('away',y>40&&y>prevY)
 prevY=y
},{passive:true})
