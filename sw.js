const key='highwire-31f5773a9a', files=["./","Cybertruck.mesh","Rover.mesh","Starship.mesh","app.js","icon.png","manifest.webmanifest","Automaton.gltf","Automaton.bin","shell.jpg","normal.jpg","rock.jpg","cliffs.jpg","sand.jpg"]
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
 for(const old of await caches.keys())if(old.startsWith('highwire-')&&old!==key)await caches.delete(old)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(key).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))})
