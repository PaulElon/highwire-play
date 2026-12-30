const key='farstride-33f80044be', files=["./","truck.mesh","Rover.mesh","rocket.mesh","privacy.html","version.txt","credits.txt","preview.jpg","app.js","icon.png","manifest.webmanifest","Automaton.gltf","Automaton.bin","shell.jpg","normal.jpg","rock.jpg","cliffs.jpg","sand.jpg"]
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(key)
 for(const url of files){
   const res=await fetch(url,{cache:'reload'})
   if(!res.ok)throw Error(url)
   await c.put(url,res)
 }
 await self.skipWaiting()
})()))
// Only this game's caches: other projects can share this address.
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const old of await caches.keys())if(old.startsWith('highwire-')||(old.startsWith('farstride-')&&old!==key))await caches.delete(old)
 await self.clients.claim()
})()))
// The page and its code come from the network when it answers quickly, so an
// update shows at once. Otherwise the saved copy opens. Everything else is saved.
const WAIT=2000
async function serve(request){
 const cache=await caches.open(key),path=new URL(request.url).pathname
 const page=path.endsWith('/')||path.endsWith('/index.html')
 const saved=await cache.match(page?'./':request,{ignoreSearch:true})
 if(!page&&!path.endsWith('/app.js'))return saved||fetch(request)
 const live=fetch(request,{cache:'no-store'}).then(async res=>{
  if(res.ok)await cache.put(page?'./':request,res.clone())
  return res
 })
 if(!saved)return live
 return Promise.race([live.catch(()=>saved),new Promise(ok=>setTimeout(ok,WAIT,saved))])
}
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(serve(e.request))})
