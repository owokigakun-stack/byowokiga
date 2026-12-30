const $=s=>document.querySelector(s), motion=$('#motion'), flip=$('#flip'),modal=$('dialog')
function pause(on){
 document.body.classList.toggle('paused',on)
 motion.textContent=on?'▶':'Ⅱ'
 motion.title=on?'Play motion':'Pause motion'
 motion.setAttribute('aria-label',motion.title)
}
pause(matchMedia('(prefers-reduced-motion: reduce)').matches)
motion.onclick=()=>pause(!document.body.classList.contains('paused'))
flip.onclick=()=>{
 const back=flip.classList.toggle('back')
 flip.setAttribute('aria-pressed',back)
 flip.setAttribute('aria-label',back?'Show jacket front':'Show jacket back')
 flip.querySelector('span').textContent=back?'Front ↻':'Reverse ↻'
}
const rail=$('.rail'),belt=$('.belt div')
for(let i=0;i<12;i++){
 const icon=document.createElement('i')
 icon.style.cssText='--x:'+i%3*50+'%;--y:'+Math.floor(i%6/3)*100+'%;--angle:'+[-2,1,-1,2][i%4]+'deg'
 belt.append(icon)
}
for(const strip of [rail,belt])for(const item of [...strip.children]){
 const copy=item.cloneNode(true);copy.setAttribute('aria-hidden','true');strip.append(copy)
}
for(const img of document.querySelectorAll('.origin img,.paper img,.crew div img,.pair img,.phone,.type img')){
 img.classList.add('zoom');img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label','Enlarge '+img.alt)
 img.onclick=()=>{const large=modal.querySelector('img');large.src=img.src;large.alt=img.alt;modal.showModal()}
 img.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();img.click()}}
}
modal.onclick=()=>modal.close()
const layers=new Map()
for(const el of document.querySelectorAll('[data-depth]')){
 const frame=el.parentElement
 if(!layers.has(frame))layers.set(frame,[])
 layers.get(frame).push([el,Number(el.dataset.depth)])
}
let pending=false
function scrollScene(){
 if(pending||document.body.classList.contains('paused'))return
 pending=true
 requestAnimationFrame(()=>{
  pending=false
  const h=innerHeight,updates=[]
  for(const [frame,items] of layers){
   const {top,height}=frame.getBoundingClientRect()
   if(top>h+120||top+height< -120)continue
   const distance=(h/2-top-height/2)*height/(h+height)
   for(const [el,depth] of items)updates.push([el,distance*depth])
  }
  for(const [el,y] of updates)el.style.setProperty('--offset',y.toFixed(2)+'px')
 })
}
if(typeof ViewTimeline==='function'){
 const effects=new Map()
 const sync=()=>{
  for(const animation of effects.values()){
   if(document.body.classList.contains('paused'))animation.cancel()
   else if(animation.playState==='idle')animation.play()
  }
 }
 const resize=new ResizeObserver(entries=>{
  for(const {target,contentRect} of entries){
   const timeline=new ViewTimeline({subject:target,inset:'0px'})
   for(const [el,depth] of layers.get(target)){
    const travel=depth*contentRect.height/2
    effects.get(el)?.cancel()
    effects.set(el,el.animate({transform:[-travel,travel].map(y=>'translateY('+y+'px)')},{timeline,fill:'both'}))
   }
  }
  sync()
 })
 layers.forEach((_,frame)=>resize.observe(frame))
 motion.addEventListener('click',sync)
}else{
addEventListener('scroll',scrollScene,{passive:true})
addEventListener('resize',scrollScene)
addEventListener('load',scrollScene)
scrollScene()

}
