const $=q=>document.querySelector(q),projects=[["Vertica Visuals", "Film production", "mock.webp", "vertica", "73"], ["AXIS / A-XIS Visuals", "Film production", "art/6-0.webp", "project-6", "6"], ["Asterisk", "Motion identity", "04_asterisk_poster_v01.webp", "asterisk", "4"], ["Zelen’ Juice", "Packaging", "78_zelen_clean_v01.webp", "zelen", "78"], ["Ipak Yo‘li Bank", "Business card design", "art/business.svg", "project-29", "29"], ["Gozal", "Identity", "art/24-0.webp", "project-24", "24"], ["Mahalla Productions", "Identity", "art/33-0.webp", "project-33", "33"], ["GRASIO", "Hospitality", "art/25-0.webp", "project-25", "25"], ["OZ / Running Rave", "Event graphics", "art/47-0.webp", "project-47", "47"], ["GŌSHT Doner", "Reference study", "art/sleeve.svg", "project-23", "23"], ["ASL QASR", "Paint & finishes", "art/3-0.webp", "project-3", "3"], ["ABBA / Chip-Chip Jo’jalarim", "Brand launch", "art/1-0.webp", "project-1", "1"], ["Eco Plit", "Catalogue", "art/13-0.webp", "project-13", "13"], ["Enter Solar", "Campaign", "", "project-14", "14"], ["Famir", "Textiles", "", "project-16", "16"], ["Franklin", "Food & drink", "art/19-0.webp", "project-19", "19"], ["Gosht", "Food & drink", "", "project-22", "22"], ["Hook You", "Art direction", "art/27-0.webp", "project-27", "27"], ["Kumru", "Editorial", "art/31-0.webp", "project-31", "31"], ["Milkone Café & Lounge", "Hospitality", "art/37-0.webp", "project-37", "37"], ["Prospera", "Campaign", "art/51-0.webp", "project-51", "51"], ["Roomline Hospitality", "Identity", "art/54-0.webp", "project-54", "54"], ["Sajara", "Packaging", "art/55-0.webp", "project-55", "55"], ["Space by Stark", "Digital & print", "art/59-0.webp", "project-59", "59"], ["U/WASH", "Film concept", "", "project-67", "67"], ["Uzbek Visuals", "Identity", "art/70-0.webp", "project-70", "70"], ["Belmond", "Menu", "art/7-0.webp", "project-7", "7"], ["Erkin Turkish Restaurant", "Editorial", "art/15-0.webp", "project-15", "15"], ["Generator Elegan", "Catalogue", "", "project-21", "21"], ["Lazeez", "Food & drink", "art/32-0.webp", "project-32", "32"], ["Mehr Iz", "Merchandise", "art/34-0.webp", "project-34", "34"], ["MelonField", "Identity", "art/35-0.webp", "project-35", "35"], ["Motion Cloud", "Digital", "", "project-38", "38"], ["NOK", "Education", "art/41-0.webp", "project-41", "41"], ["OBELISK", "Independent apparel", "43_obelisk_hero_v01.webp", "obelisk", "43"], ["OGOOF-M", "Identity", "art/44-0.webp", "project-44", "44"], ["Orbit", "Editorial", "art/46-0.webp", "project-46", "46"], ["SevenPlus", "Campaign", "", "project-56", "56"], ["Space Fusion", "Art direction", "art/60-0.webp", "project-60", "60"], ["SPOT", "Interface", "art/62-0.webp", "project-62", "62"], ["Stories", "Hospitality", "art/63-0.webp", "project-63", "63"], ["Sunset", "Identity", "art/64-0.webp", "project-64", "64"], ["U-VISION", "Production", "art/66-0.webp", "project-66", "66"], ["UGO Consulting", "Identity", "art/68-0.webp", "project-68", "68"], ["UGO Education", "Editorial", "", "project-69", "69"], ["Wrap It Up", "Food & drink", "art/74-0.webp", "project-74", "74"]]
let active=-1,shown=-1
const menu=$('#menu'),peek=$('#peek')
function preview(i,e){if(i!==shown){peek.style.opacity=i<0?0:1;$('#stage').dataset.hot=i<0?'0':'1';shown=i;if(i>=0){let [name,type,img]=projects[i];$('#peek b').textContent=name;$('#peek span').textContent=type;$('#peek img').src=img}}if(i<0)return;let x=e.clientX+27,y=e.clientY+24;if(x+266>innerWidth)x=e.clientX-278;if(y+96>innerHeight)y-=132;peek.style.transform='translate('+Math.max(x,8)+'px,'+y+'px)'}
function openProject(i){location.hash=projects[i][3]}

let originView='home',layout='grid',scrollYMenu=0
const inside=$('#inside')
function route(){
 const key=location.hash.slice(1),i=projects.findIndex(p=>p[3]===key)
 active=i;preview(-1);document.body.classList.toggle('vertica',i===0)
 if(menu.open){scrollYMenu=menu.scrollTop;menu.close()}
 $('#landing').hidden=i>=0;$('#study').hidden=i<0
 $('iframe').src=i<0?'about:blank':projects[i][3]+'.html'
 $('#study b').textContent=i<0?'':projects[i][0]
 document.title='Amiran — '+(i<0?'Creative Director':projects[i][0])
 if(i>=0){$('#back').textContent=originView==='home'?'All charms':originView==='work'?'Work':'Archive';return}
 dispatchEvent(new Event('resize'))
 if(key!==originView)scrollYMenu=0
 originView=['work','archive','about'].includes(key)?key:'home'
 if(originView==='home')return
 if(key==='about')inside.innerHTML='<small>Tashkent, Uzbekistan</small><p>I’m Amiran, a creative director working across film, identity and packaging. I like seeing how a mark changes when it moves from a screen to an object you can hold.</p><button>Selected work</button>'
 else renderIndex()
 if(key==='about')$('#inside button').onclick=()=>location.hash='work'
 menu.showModal();menu.scrollTop=scrollYMenu
}
function renderIndex(){
 let work=originView==='work'
 inside.innerHTML='<header><strong>'+(work?'Work (26)':'Archive (20)')+'</strong>'+['grid','list'].map(v=>'<button aria-pressed="'+(layout===v)+'">'+v+'</button>').join('')+'</header><section class="'+layout+'">'+(work?projects.slice(0,26):projects.slice(26)).map(([name,type,image,key,id])=>'<a href="#'+key+'">'+(image?'<img alt="" loading="lazy" src="'+image+'">':'<i>№ '+id+'</i>')+name+'<small>'+type+(image?'':' · Note')+'</small></a>').join('')+'</section>'
 inside.querySelectorAll('button').forEach(b=>b.onclick=()=>{layout=b.textContent;renderIndex()})
}
$('#back').onclick=()=>location.hash=originView
$('#next').onclick=()=>openProject(originView==='archive'?26+(active-25)%20:originView==='work'?(active+1)%26:(active+1)%(active<7?7:46))
window.onhashchange=route
function exitStudy(e){if(e.key==='Escape'&&active>=0)$('#back').click()}
window.onkeydown=exitStudy
$('iframe').onload=()=>{try{$('iframe').contentWindow.addEventListener('keydown',exitStudy)}catch{}}
for(const [id,v] of [['index','work'],['archive','archive'],['about','about']])$('#'+id).onclick=()=>location.hash=v
menu.oncancel=e=>{e.preventDefault();location.hash='home'}
$('.close').onclick=()=>location.hash='home';$('#stage').onpointerleave=()=>preview(-1)
function clock(){document.querySelectorAll('time').forEach((v,i)=>v.textContent=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:i?undefined:'Asia/Tashkent'}))}clock();setInterval(clock,15000);route()
addEventListener('message',e=>{if(e.source===$('iframe').contentWindow&&e.data==='vertica-next'&&active===0)openProject(1)})
