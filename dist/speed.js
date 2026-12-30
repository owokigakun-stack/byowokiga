(()=>{
 const sections=document.querySelectorAll('main>header,.ribbon,.passes,.social,.screens,.scene,section.belt')
 if(sections.length){
  const style=document.createElement('style')
  style.textContent='.out-of-view::before,.out-of-view,.out-of-view *,.out-of-view *::before,.out-of-view *::after{animation-play-state:paused!important}'
  document.head.append(style)
  const seen=new IntersectionObserver(entries=>{
   for(const item of entries)item.target.classList.toggle('out-of-view',!item.isIntersecting)
  },{rootMargin:'180px'})
  sections.forEach(el=>seen.observe(el))
 }
 // Only the outer document schedules a cache fill.
 if(self!==top||!('serviceWorker' in navigator))return
 const start=async()=>{
  try{
   await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'})
   const link=navigator.connection
   if(link?.saveData||/2g/.test(link?.effectiveType||''))return
   let previous
   const warm=worker=>{
    if(worker&&worker!==previous){
     previous=worker
     worker.postMessage({type:'warm',page:location.hash})
    }
   }
   navigator.serviceWorker.addEventListener('controllerchange',()=>warm(navigator.serviceWorker.controller))
   warm((await navigator.serviceWorker.ready).active)
  }catch{/* HTTP caching still works without a worker. */}
 }
 addEventListener('load',()=>requestAnimationFrame(()=>requestAnimationFrame(start)),{once:true})
})()
