(()=>{if(!matchMedia('(any-pointer:fine)').matches)return
let css=document.createElement('style');css.textContent='html,body,body *{cursor:none!important}#pointer{position:fixed;left:0;top:0;pointer-events:none;z-index:2147483600;width:13px;height:13px;background:white;mix-blend-mode:difference;border-radius:50%;opacity:0;transition:width .17s,height .17s,opacity .12s}#pointer.hover{width:34px;height:34px}#pointer.active{width:8px;height:8px}';document.head.append(css)
let n=document.createElement('div');n.id='pointer';document.body.append(n)
let x=0,y=0,tx=0,ty=0,live=false,fast=matchMedia('(prefers-reduced-motion: reduce)').matches
function move(){x+=(tx-x)*(fast?1:.28);y+=(ty-y)*(fast?1:.28);n.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%)';if(live&&Math.abs(tx-x)+Math.abs(ty-y)>.1)requestAnimationFrame(move);else live=false}
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;let target=e.target.closest('dialog')||document.body;if(target!==n.parentNode)target.append(n);tx=e.clientX;ty=e.clientY;if(!live){live=true;if(n.style.opacity!=='1'){x=tx;y=ty}move()}n.style.opacity=1;n.classList.toggle('hover',!!e.target.closest('button,a,summary')||e.target.dataset.hot==='1')})
addEventListener('pointerdown',()=>n.classList.add('active'));addEventListener('pointerup',()=>n.classList.remove('active'))
const hide=()=>{live=false;n.style.opacity=0};document.documentElement.addEventListener('pointerleave',hide);addEventListener('blur',hide);addEventListener('pointerout',e=>{if(e.relatedTarget?.tagName==='IFRAME')hide()})
})()
