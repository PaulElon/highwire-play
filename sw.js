const key='highwire-571c7d16c7', files=["./", "index.html", "Cybertruck.mesh", "Rover.mesh", "Starship.mesh", "app.js", "icon.png", "manifest.webmanifest", "Automaton.gltf", "Automaton.bin", "shell.jpg", "normal.jpg", "rock.jpg", "cliffs.jpg", "sand.jpg"]
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(key)
 for(const url of files){
   const res=await fetch(url,{cache:'reload'})
   if(!res.ok)throw Error(url)
   await c.put(url,res)
 }
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const old of await caches.keys())if(old!==key)await caches.delete(old)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith((async()=>{
  const cache=await caches.open(key)
  const url=new URL(e.request.url)
  const path=url.pathname
  const fresh=e.request.mode==='navigate'||path.endsWith('/')||path.endsWith('/index.html')||path.endsWith('/sw.js')||path.endsWith('/app.js')
  if(fresh){
   try{
    const res=await fetch(e.request,{cache:'no-store'})
    if(res&&res.ok)await cache.put(e.request.mode==='navigate'||path.endsWith('/')||path.endsWith('/index.html')?'./':e.request,res.clone())
    return res
   }catch(err){
    return await cache.match(e.request,{ignoreSearch:true})||await cache.match('./')||Response.error()
   }
  }
  return await cache.match(e.request,{ignoreSearch:true})||fetch(e.request)
 })())
})
