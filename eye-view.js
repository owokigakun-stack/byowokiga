import * as T from 'three'
import {SVGLoader} from 'three/examples/jsm/loaders/SVGLoader.js'
import eye from './Eye.svg'
export function init(canvas){
let cssHeight=1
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

const body=group(scene);cam.position.z=7.5
let paths=new SVGLoader().parse(eye).paths[0].subPaths
function emboss(k,depth,b,m,z){let shape=new T.Shape(paths[k].getPoints(18));if(k===1)shape.holes.push(paths[0]);let geo=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:18,steps:1});geo.translate(-23.8,-14.5,-depth/2);geo.scale(.087,.087,.087);let v=mesh(body,geo,m,0,0,z);v.scale.y=-1;return v}
for(let k of [1,2]){emboss(k,2.65,.43,chrome,0);for(let a of [-1,1])emboss(k,.33,.145,red,.164*a)}
mesh(body,new T.CylinderGeometry(.51,.51,.16,72),black,.04,.012,0).rotation.x=Math.PI/2

const bounds=new T.Box3().setFromObject(body),dims=bounds.getSize(new T.Vector3())
body.position.sub(bounds.getCenter(new T.Vector3()))
const pivot=new T.Group();scene.add(pivot);pivot.add(body)
let x=0,y=0,mx=0,my=0
function resize(){
 const w=canvas.clientWidth,h=canvas.clientHeight
 if(!w||!h)return
 cssHeight=h
 const ratio=Math.min(devicePixelRatio,1.5,Math.sqrt(1650000/(w*h)))
 if(r.getPixelRatio()!==ratio)r.setPixelRatio(ratio)
 cam.aspect=w/h;cam.position.z=9;cam.updateProjectionMatrix();r.setSize(w,h,false)
}
canvas.onpointermove=e=>{let rect=canvas.getBoundingClientRect();mx=(e.clientX-rect.left)/rect.width-.5;my=(e.clientY-rect.top)/rect.height-.5}
canvas.onpointerleave=()=>{mx=my=0}
return {resize,draw(width,p){
 let ease=Math.sin(Math.PI*p)
 x+=(mx-x)*.07;y+=(my-y)*.07
 pivot.rotation.set((.23+y*.68)*ease,(Math.sin(p*2*Math.PI)*.56+x)*ease,-.18*ease)
 const scale=width*2*Math.tan(cam.fov*Math.PI/360)/cssHeight/dims.x
 pivot.scale.setScalar(scale*cam.position.z/(1+scale*dims.z*.5)*(1+.055*ease))
 r.render(scene,cam)
}}
}
