import {init} from './eye-view.js'
const canvas=document.querySelector('#eye')
const stage=document.querySelector('#match-cut'),takes=[...stage.querySelectorAll('#takes img')]

const offsets=[0,5.6,6.45,7.25,8.1]
let view,eyeNode=canvas
try{view=init(canvas)}catch{
 eyeNode=document.createElement('img');eyeNode.src='eye.svg';eyeNode.alt='Vertica eye';canvas.replaceWith(eyeNode)
 view={resize(){},draw(w){eyeNode.style.width=w+'px'}}
}
let sw=1,sh=1,elapsed=.55,raf=0,last=0,onScreen=false,stopped=matchMedia('(prefers-reduced-motion: reduce)').matches,ready=false,base=0,previous=-1
function draw(){
 const i=ready&&offsets.length>2?offsets.findLastIndex(t=>t<=elapsed):0
 const p=(elapsed-offsets[i])/(offsets[i+1]-offsets[i])
 if(i!==previous){
   takes.forEach((el,j)=>el.style.opacity=i===j+1?1:0)
   eyeNode.style.visibility=i===0?'visible':'hidden'
   previous=i
 }
 // Match the printed eye across all three photographs, then the mesh.
 const w=base*(1+.058*Math.sin(Math.PI*elapsed/8.1)**2)
 if(i===0)view.draw(w,p)
 else {
   const scale=Math.max(w/[.302,.190,.291][i-1],sh*16/9)/sw
   takes[i-1].style.transform='scale('+scale+') translate(-50%,'+(i===2?'-39.78%':'-50%')+')'
 }
}
function resize(){
 sw=stage.clientWidth;sh=stage.clientHeight
 base=Math.max(sw*.366,Math.min(sw*.76,sh*.56))
 view.resize();draw()
}
function run(){
 if(!stopped&&onScreen&&!document.hidden&&ready&&!raf)raf=requestAnimationFrame(tick)
}
function tick(t){
 raf=0
 if(stopped||!onScreen||document.hidden)return
 if(last&&t-last<1000/60-1){run();return}
 if(last)elapsed=(elapsed+Math.min(60,t-last)/1000)%8.1
 last=t;draw();run()
}
addEventListener('artmotion',e=>{stopped=e.detail;last=0;run()})
document.addEventListener('visibilitychange',()=>{last=0;run()})
new IntersectionObserver(([e])=>{onScreen=e.isIntersecting;if(!onScreen){elapsed=.55;draw()}last=0;run()},{threshold:.25}).observe(stage)
new ResizeObserver(resize).observe(stage)
resize()
Promise.all(takes.map(img=>img.decode())).then(()=>{ready=true;draw();run()}).catch(()=>{ready=true;offsets.splice(1);offsets.push(8.1);run()})
