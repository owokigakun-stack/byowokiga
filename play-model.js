import {init} from './eye-view.js'
const canvas=document.querySelector('.model canvas')
if(canvas){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let view,visible=false,id=0,last=0,w=0
 const allowed=()=>visible&&!document.hidden&&!document.querySelector('dialog[open]')
 function spin(t){
  if(!allowed()||reduced.matches){id=0;return}
  if(t-last>=32){view.draw(w,t%6200/6200);last=t}
  id=requestAnimationFrame(spin)
 }
 function sync(){
  if(!allowed()){cancelAnimationFrame(id);id=0;return}
  if(!view){
   try{view=init(canvas)}catch{const logo=new Image();logo.src='eye.svg';canvas.replaceWith(logo);visible=false;return}
  }
  w=canvas.clientWidth*.94;view.resize()
  if(reduced.matches)view.draw(w,.24)
  else if(!id)id=requestAnimationFrame(spin)
 }
 new ResizeObserver(sync).observe(canvas)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas)
 const watch=new MutationObserver(sync)
 document.querySelectorAll('dialog').forEach(d=>watch.observe(d,{attributes:true,attributeFilter:['open']}))
 document.addEventListener('visibilitychange',sync)
 reduced.addEventListener('change',sync)
}
