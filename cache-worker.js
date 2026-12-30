// The build prepends a list of this portfolio's static files and their revisions.
const scopeURL=new URL(self.registration.scope)
const cacheName='amiran-media-'+scopeURL.pathname
const records=new Map(files.map(([name,revision])=>{
 const url=new URL(name,scopeURL).href
 return [url,url+'?rev='+revision]
}))
const pending=new Map()
const cache=caches.open(cacheName)
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim()
 const c=await cache,keep=new Set(records.values())
 for(const key of await c.keys())if(!keep.has(key.url))await c.delete(key)
})()))
async function asset(url,background=false){
 const key=records.get(url)
 const c=await cache
 const hit=await c.match(key)
 if(hit)return hit
 if(!pending.has(url)){
  pending.set(url,(async()=>{
   const res=await fetch(url,{cache:'no-cache',priority:background?'low':'auto'})
   if(res.status===200&&!res.redirected&&(!res.headers.get('Content-Type')?.includes('text/html')||url.endsWith('.html'))){
    try{await c.put(key,res.clone())}catch{}
   }
   return res
  })().finally(()=>pending.delete(url)))
 }
 const res=await pending.get(url)
 if(!background)return res.clone()
}
async function respond(url,req){
 const range=req.headers.get('Range')
 const res=await asset(url)
 if(!range||!res.ok)return res
 const match=range.match(/^bytes=(\d*)-(\d*)$/)
 if(!match)return fetch(req)
 const data=await res.blob(),size=data.size
 const start=match[1]?Number(match[1]):Math.max(0,size-Number(match[2]))
 const end=match[1]&&match[2]?Math.min(size,Number(match[2])+1):size
 if(start>=end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}})
 return new Response(data.slice(start,end),{status:206,headers:{'Content-Type':data.type||'video/webm','Accept-Ranges':'bytes','Content-Length':String(end-start),'Content-Range':'bytes '+start+'-'+(end-1)+'/'+size}})
}
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||req.cache==='reload')return
 const u=new URL(req.url)
 if(u.origin!==scopeURL.origin)return
 if(u.pathname===scopeURL.pathname)u.pathname+='index.html'
 // Ignore only our static version and portfolio selection parameters.
 if([...u.searchParams.keys()].some(k=>!['five','v','release'].includes(k)))return
 const requested=u.searchParams.get('release')||u.searchParams.get('v')
 if(requested&&parseInt(requested,10)>release)return
 u.search=''
 if(!records.has(u.href))return
 event.respondWith(respond(u.href,req).catch(()=>fetch(req)))
})
let warming
self.addEventListener('message',e=>{
 if(e.data?.type!=='warm')return
 if(!warming)warming=warm(e.data.page).finally(()=>warming=null)
 e.waitUntil(warming)
})
async function warm(page){
 const c=await cache,have=new Set((await c.keys()).map(k=>k.url))
 const rank=url=>url.endsWith('.webm')?5:url.endsWith('.html')?4:
  (page==='#project-66'?/\/(uv|play\/folio)\//:/\/v\//).test(url)?0:
  /\/(gpu|play|v|uv)\//.test(url)?1:2
 const queue=[...records.keys()].filter(u=>!have.has(records.get(u))).sort((a,b)=>rank(a)-rank(b))
 async function next(){
  while(queue.length){
   const url=queue.shift()
   try{await asset(url,true)}catch{if(!self.navigator.onLine)break}
  }
 }
 await Promise.all([next(),next()])
}
