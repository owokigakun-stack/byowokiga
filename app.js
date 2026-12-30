import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {SVGLoader} from 'three/examples/jsm/loaders/SVGLoader.js'
import eye from './Eye.svg'
import business from './dist/art/business.svg'
import platinum from './dist/art/platinum.svg'
import star from './Asterisk.svg'
const canvas=document.querySelector('#stage'),tip=document.querySelector('#tip')
canvas.onkeydown=e=>{if(e.key==='Enter')openProject(0)}
function start(){
const r=new T.WebGLRenderer({canvas,antialias:true,alpha:true}),scene=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,80)
cam.position.z=17
function paint(w,h,fn){let c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
const env=paint(1536,768,c=>{let g=c.createLinearGradient(0,0,0,768);for(let [i,v] of [[0,'#777'],[.24,'#fff'],[.35,'#ccc'],[.43,'#191820'],[.49,'#050505'],[.5,'#fff'],[.6,'#e3e0da'],[.74,'#343337'],[.92,'#ccc'],[1,'#080707']])g.addColorStop(i,v);c.fillStyle=g;c.fillRect(0,0,1536,768);for(let i of [70,450,750,1150,1450]){c.fillStyle='#08080a';c.fillRect(i,160,90,465);c.fillStyle='white';c.fillRect(i+94,80,68,485);c.fillRect(i-11,70,6,585)}})
env.mapping=T.EquirectangularReflectionMapping;scene.environment=env;scene.environmentIntensity=1.45
const mat=(color,metalness,roughness,extra={})=>new T.MeshStandardMaterial({color,metalness,roughness,...extra})
let chrome=mat(0xf3f4f6,1,.137),red=new T.MeshPhysicalMaterial({color:0xeb1007,metalness:.27,roughness:.24,clearcoat:1,clearcoatRoughness:.15}),ink=mat(0x151417,.28,.46),black=mat(0x090909,.05,.4)
function light(x,y,z,v){let l=new T.DirectionalLight(0xfff9f3,v);l.position.set(x,y,z);scene.add(l)}
light(-4,6,4,1.8);light(5,2,-3,2.3)
function add(p,n,x=0,y=0,z=0){p.add(n);n.position.set(x,y,z);return n}
const group=(p,...a)=>add(p,new T.Group(),...a),mesh=(p,g,m,...a)=>add(p,new T.Mesh(g,m),...a),ring=(p,R,t,x,y,z=0)=>mesh(p,new T.TorusGeometry(R,t,20,112),chrome,x,y,z),box=(p,w,h,d,b,m,...a)=>mesh(p,new RoundedBoxGeometry(w,h,d,5,b),m,...a)
const root=group(scene),main=group(root,0,0,0)
main.scale.setScalar(1.33);main.rotation.y=.09;ring(main,1.12,.092,0,0,-.068);ring(main,1.12,.078,0,0,.083)
let clip=mesh(main,new T.TorusGeometry(1.116,.094,20,42,1.28),chrome,0,0,.032);clip.rotation.z=1.13
const link=(p,x,y,z,angle,sz=.20)=>{let a=ring(p,sz,.051,x,y,z);a.rotation.y=angle;a.scale.y=1.39;return a}
const pendant=group(root,0,-.29,.25);pendant.userData.id=0
ring(pendant,.164,.064,0,-.12);let body=group(pendant,0,-1.49)
let paths=new SVGLoader().parse(eye).paths[0].subPaths
function emboss(k,depth,b,m,z){let shape=new T.Shape(paths[k].getPoints(28));if(k===1)shape.holes.push(paths[0]);let geo=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:4,curveSegments:32,steps:1});geo.translate(-23.8,-14.5,-depth/2);geo.scale(.087,.087,.087);let v=mesh(body,geo,m,0,0,z);v.scale.y=-1;return v}
for(let k of [1,2]){emboss(k,2.65,.43,chrome,0);for(let a of [-1,1])emboss(k,.33,.145,red,.164*a)}
mesh(body,new T.CylinderGeometry(.51,.51,.16,72),black,.04,.012,0).rotation.x=Math.PI/2
mesh(body,new T.PlaneGeometry(3.25,1.51),new T.MeshBasicMaterial({colorWrite:false,depthWrite:false,side:T.DoubleSide}),0,0,-.21)
let tag=group(root,.62,1.46,-.24);tag.userData.id=2
const shape=SVGLoader.createShapes(new SVGLoader().parse(star).paths[0])[0]
const starGeo=new T.ExtrudeGeometry(shape,{depth:41,bevelSegments:4,bevelSize:1.05,bevelThickness:5,curveSegments:12});starGeo.translate(-235,0,-20.5)
const glyph=mesh(tag,starGeo,mat(0xc5d0fc,1,.18),0,-.57,0);glyph.scale.set(.00396,-.00396,.00396);ring(tag,.114,.042,0,-.55)
mesh(tag,new T.CircleGeometry(.87,32),new T.MeshBasicMaterial({colorWrite:false,depthWrite:false,side:T.DoubleSide}),0,-1.83,-.1)
const juice=group(root),axis=group(root),cards=group(root),gozal=group(root),mahalla=group(root)
function relief(p,path,x,y,scale,depth,bevel,material,z=0){
 const outlines=new SVGLoader().parse('<svg xmlns="http://www.w3.org/2000/svg"><path d="'+path+'"/></svg>').paths[0]
 for(let s of SVGLoader.createShapes(outlines)){
 const geo=new T.ExtrudeGeometry(s,{depth:depth/scale,bevelSize:bevel/scale,bevelThickness:bevel/scale,bevelSegments:3,curveSegments:16})
 geo.translate(-x,-y,-depth/scale/2);geo.scale(scale,-scale,scale);mesh(p,geo,material,0,0,z)
 }}
const white=mat(0xfffdf7,.08,.31),violet=mat(0x6135ef,.11,.38),pink=mat(0xb793ff,.71,.2)
const sticker=(p,m,z,d,b)=>relief(p,'M288 453H1150Q1185 453 1185 488V545Q1185 559 1173 573L1130 621V647Q1130 678 1082 688V832Q1082 866 1048 866H886Q867 866 861 857Q802 880 732 860Q710 869 688 866H635Q620 866 608 855Q542 886 455 846Q352 900 267 826Q228 786 249 751L284 718V686Q249 682 249 649V608Q249 585 273 566Q252 561 252 535V489Q252 453 288 453Z',716,660,.00247,d,b,m,z)
sticker(juice,mat(0x074734,.26,.33),0,.078,.023);sticker(juice,white,.049,.045,.013)
function print(path,c){relief(juice,path,716,660,.00247,.015,.002,new T.MeshBasicMaterial({color:c}),.09)}
print('M290 488H445V532L370 600H446V650H285V608L360 538H290Z M452 488H605V535H517V550H580V589H517V604H605V650H452Z M611 488H676V597H747V650H611Z M749 488H902V535H814V550H877V589H814V604H902V650H749Z M908 488H970L1028 559V488H1090V650H1029L970 580V650H908Z',0x094f3b)
print('M321 668H450V763Q450 834 362 834Q291 834 279 770L338 758Q341 781 362 781Q386 781 386 756V722H321Z M457 668H522V760Q522 785 544 785Q565 785 565 760V668H630V765Q630 834 544 834Q457 834 457 765Z M638 668H702V830H638Z M895 727L828 740C826 711 775 707 775 748C775 791 826 789 828 758L895 771C878 862 707 856 707 753V741C707 644 879 640 895 727Z M896 668H1048V715H961V730H1024V769H961V784H1048V830H896Z',0xb2d241)
print('M1097 488H1153V544L1126 577H1097L1123 544H1097Z',0x094f3b)
let hoop=ring(axis,.77,.056,0,.04);hoop.scale.y=.74
relief(axis,'M57 147Q65 130 118 111Q158 95 198 71Q206 66 215 74C272 126 306 146 334 149Q354 159 325 175Q286 199 269 162Q265 150 250 153Q260 129 213 135Q189 138 184 127Q214 122 212 117Q207 100 192 105Q130 122 93 154Q67 174 57 156Z M173 125L179 124L183 131L177 133Z',200,119,.0076,.112,.018,mat(0xbb8ee5,.91,.18),.07)
const face=(p,svg,z,rot,x,y)=>{
 let g=group(p,x,y,z);g.rotation.z=rot
 let shape=new T.Shape(),w=.955,h=.602,r=.068
 shape.moveTo(-w+r,-h);shape.lineTo(w-r,-h);shape.quadraticCurveTo(w,-h,w,-h+r);shape.lineTo(w,h-r);shape.quadraticCurveTo(w,h,w-r,h);shape.lineTo(-w+r,h);shape.quadraticCurveTo(-w,h,-w,h-r);shape.lineTo(-w,-h+r);shape.quadraticCurveTo(-w,-h,-w+r,-h)
 const geo=new T.ExtrudeGeometry(shape,{depth:.043,bevelThickness:.01,bevelSize:.01,bevelSegments:4})
 const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/(2*w)+.5,uv.getY(i)/(2*h)+.5)
 const tex=new T.TextureLoader().load('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg));tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 mesh(g,geo,[new T.MeshBasicMaterial({map:tex}),chrome])
}
face(cards,platinum,-.075,-.21,.07,.13);face(cards,business,.037,.084,-.085,-.088)
relief(gozal,'M100 10C220 10 237 162 156 266Q136 294 106 303V202C-27 201 -18 10 100 10Z',105,153,.0065,.19,.049,violet)
relief(gozal,'M37 97Q101 105 177 97C174 202 42 203 37 97Z',105,153,.0065,.026,.008,white,.15)
relief(gozal,'M59 125Q73 99 87 125Z M125 125Q139 99 153 125Z M109 137H141Q130 167 109 137Z',105,153,.0065,.016,.005,black,.175)
const petal='M0 -94Q11 -75 11 -61C31 -92 60 -60 41 -42C42 -64 3 -60 15 -26Q28 -23 31 -10Q17 -6 19 9Q13 18 0 33Q-13 18 -19 9Q-17 -6 -31 -10Q-28 -23 -15 -26C-3 -60 -42 -64 -41 -42C-60 -60 -31 -92 -11 -61Q-11 -75 0 -94Z'
for(let i of [0,1]){let half=group(mahalla);half.rotation.z=i*Math.PI;relief(half,petal,0,0,.011,.115,.028,mat(0x242325,.78,.19),i*.012)}
const parts=[pendant,axis,tag,juice,cards,gozal,mahalla]
const angles=[0,154.29,102.86,51.43,205.71,257.14,308.57],masses=[1.3,1,.75,.92,1,.82,.86],rad=[1.1,.91,.87,1,.99,.86,.81]
const rigs=parts.map((p,i)=>{
 let a=angles[i]*Math.PI/180,base=group(root,1.49*Math.sin(a),-1.49*Math.cos(a),0)
 base.rotation.z=a
 let joint=group(base)
 link(joint,0,-.02,0,1.1,.22);link(joint,0,-.44,0,-.42,.19)
 link(joint,0,-.83,0,1.25,.18)
 let mount=group(joint,0,-1.79,0)
 mount.rotation.z=-a+[.12,-.13,.18,.16,-.12,.23,-.52][i]
 let art=group(mount);art.add(p);p.position.set(0,0,0)
 art.scale.setScalar([.59,.98,.88,.98,.96,.96,.96][i])
 if(i===0){body.position.y=0;p.children[0].position.y=1.34}
 if(i===2){p.position.y=1.58}
 
 ring(joint,.145,.04,0,-1.07)
 joint.userData.id=i
 return {joint,mount,angle:0,v:0}
})


let hot=-1
let spin=0,vel=0,drag=null,ray=new T.Raycaster(),pos=new T.Vector2(),still=matchMedia('(prefers-reduced-motion: reduce)').matches
function size(){let w=innerWidth,h=innerHeight;r.setPixelRatio(Math.min(1.5,devicePixelRatio,Math.sqrt(2100000/(w*h))));cam.aspect=w/h;cam.position.z=Math.max(w<=900||w/h<1.1?27:20,18.3/cam.aspect);cam.updateProjectionMatrix();root.position.y=w<=900||w/h<1.1?.65:.02;r.setSize(w,h,false)}
size();onresize=size
function hit(e){pos.set(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight);ray.setFromCamera(pos,cam);let n=ray.intersectObject(root,true)[0]?.object;if(!n)return -1;while(n&&n.userData.id==null)n=n.parent;return n?.userData.id??-1}
canvas.onpointerdown=e=>{hot=-1;preview(-1);drag={x:e.clientX,y:e.clientY,start:spin,id:hit(e)};vel=0;canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(drag){if(drag.id>=0)rigs[drag.id].v+=T.MathUtils.clamp(e.movementX*.003,-.075,.075);let s=drag.start+(e.clientX-drag.x)*.012;vel=T.MathUtils.clamp(s-spin,-.11,.11);spin=s}else if(e.pointerType!=='touch'){hot=hit(e);preview(hot,e)}}
canvas.onpointerup=e=>{if(drag&&drag.id>=0&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8)openProject(drag.id);drag=null}
canvas.addEventListener('pointerleave',()=>{hot=-1});canvas.onpointercancel=()=>drag=null
let prev=0;function tick(now){requestAnimationFrame(tick);if(document.hidden||(now&&now-prev<15)||document.querySelector('dialog').open||document.getElementById('landing').hidden)return;let t=still?0:now*.001,dt=Math.min(2,(now-prev)/16.67);prev=now;if(!drag){spin+=vel*dt;vel*=Math.pow(.935,dt);if(Math.abs(vel)<.012)spin+=(Math.round(spin/(2*Math.PI))*2*Math.PI-spin)*.047*dt}
root.rotation.y=spin+.10*Math.sin(t*.88);root.rotation.z=.04*Math.sin(t*1.4);root.position.x=.084*Math.sin(t*1.4)
let points=rigs.map(({joint,angle},i)=>{let a=angles[i]*Math.PI/180;return new T.Vector2(1.49*Math.sin(a)+1.79*Math.sin(a+angle),-1.49*Math.cos(a)-1.79*Math.cos(a+angle))})
rigs.forEach((p,i)=>{
 let a=angles[i]*Math.PI/180,force=0
 for(let j=0;j<parts.length;j++)if(j!==i){let d=points[i].clone().sub(points[j]),dist=d.length(),over=rad[i]+rad[j]+.12-dist;if(over>0)force+=.12*over*(d.x*Math.cos(a)+d.y*Math.sin(a))/dist}
 let goal=.047*Math.sin(1.6*t+i*2)+.04*Math.sin(t+i)+(hot===i?.08:0)
 p.v+=dt*((goal-p.angle)*.035+force-vel*.062*Math.cos(a))/masses[i]
 p.v*=Math.pow(.89,dt);p.angle=T.MathUtils.clamp(p.angle+dt*p.v,-.43,.43);p.joint.rotation.z=p.angle
 p.mount.rotation.y=.19*Math.sin(t*1.22+i)+p.v*2
 p.mount.scale.setScalar(p.mount.scale.x+((hot===i?1.095:1)-p.mount.scale.x)*.14*dt)
 p.mount.position.z=hot===i?.26:0
});
r.render(scene,cam)}tick(0)}
try{start()}catch(err){console.error(err);canvas.style.display='none';document.getElementById('index').click();tip.textContent='Use Work to explore the projects.'}