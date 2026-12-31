// Saves the whole game on the device. Every file is stored under a name that carries a hash of its
// bytes, so a page always gets the files it was built with, whatever has been published since.
// The worlds are large and rarely change, so they are kept apart and outlive a version.
const NAME='farstride-e089c52669', FILES={"app.js":"50d4256795","Rover.mesh":"2802ba9dcf","Rover-far.mesh":"60b6d7213e","rocket.mesh":"14ce5396f7","rocket-far.mesh":"4d86782845","Automaton.gltf":"785baa0f50","Automaton.bin":"061685a05a","shell.jpg":"2cc937548f","normal.jpg":"80b1438868","basis_transcoder.js":"8478b5b6d6","basis_transcoder.wasm":"6cf17dc889","icon.png":"3eeece83fb","manifest.webmanifest":"2f1b03e9fa","privacy.html":"18f92b98f4","credits.txt":"b52fe36f6a","version.txt":"d406e29e79","./":"702f3f59ae"}, WORLDS='farstrideworlds', GROUND={"jezero-detail-grit.ktx2":"a8307eaa90","jezero-detail-rock.ktx2":"e4e72ec3be","jezero-detail-sand.ktx2":"ba3e7c0ceb","jezero-horizon.glb":"00950cae26","jezero-piece-00.glb":"9d863b5fae","jezero-piece-01.glb":"f1b6020fc1","jezero-piece-02.glb":"ae9200f4ec","jezero-piece-03.glb":"7227859c14","jezero-piece-04.glb":"fd86e555f6","jezero-piece-05.glb":"0be19b27f4","jezero-piece-06.glb":"ff181e55d7","jezero-piece-07.glb":"a27c3c0d69","jezero-piece-08.glb":"436bea71c2","jezero-piece-09.glb":"5b729208fb","jezero-piece-10.glb":"87ad9b58b6","jezero-piece-11.glb":"05e0f9db2d","jezero-piece-12.glb":"7fd50d7bcf","jezero-piece-13.glb":"280b818e2d","jezero-piece-14.glb":"f02fa9f1a8","jezero-piece-15.glb":"c917096904","jezero-piece-16.glb":"4539fb0cc6","jezero-piece-17.glb":"159f5216df","jezero-piece-18.glb":"9997d5fe05","jezero-piece-19.glb":"889e12ad7a","jezero-piece-20.glb":"b502c92f6a","jezero-piece-21.glb":"3b27a3285a","jezero-piece-22.glb":"d5ae3fd1ec","jezero-piece-23.glb":"228604f01b","jezero-piece-24.glb":"bbcb32b728","jezero-piece-25.glb":"67ceb5f329","jezero-piece-26.glb":"9278032fc3","jezero-piece-27.glb":"ebbf669c12","jezero-piece-28.glb":"d79214d369","jezero-piece-29.glb":"5864321c4e","jezero-piece-30.glb":"4394ce6e2f","jezero-piece-31.glb":"2172e28dd7","jezero-rocks.glb":"99b3209b75","jezero-world.json":"cf6c4074e4"}
const wanted=path=>Object.hasOwn(FILES,path)?FILES[path]:GROUND[path]
const key=path=>path+'?v='+wanted(path)
const file=request=>new URL(request.url).pathname.split('/').pop(), world=path=>path.split('-')[0]
const hash=async bytes=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(b=>b.toString(16).padStart(2,'0')).join('').slice(0,10)
const ours=async()=>(await caches.keys()).filter(name=>name!==NAME&&/^(highwire|farstride)-/.test(name))

// A half-finished download, or an older file from a server still updating, fails the hash.
async function download(path){
 let why
 for(const cache of ['default','reload','reload'])try{
  const res=await fetch(key(path),{cache}),bytes=await res.arrayBuffer()
  if(res.ok&&await hash(bytes)===wanted(path))return new Response(bytes,{headers:{'Content-Type':res.headers.get('Content-Type')||'application/octet-stream'}})
  why=res.ok?'arrived damaged':'status '+res.status
 }catch(e){why=e.message}
 throw Error(path+' '+why)
}
// Files already here, from an earlier try or an older version, are not downloaded again.
async function fill(){
 const cache=await caches.open(NAME)
 for(const path in FILES)if(!await cache.match(key(path)))await cache.put(key(path),await caches.match(key(path))||await download(path))
 // A world on this device that has changed since is brought up to date as well, so it can be opened offline.
 const worlds=await caches.open(WORLDS),changed=new Set()
 for(const old of await worlds.keys())if(!old.url.endsWith(key(file(old))))changed.add(world(file(old)))
 for(const path in GROUND)if(changed.has(world(path))&&!await worlds.match(key(path)))await worlds.put(key(path),await download(path))
}
const tell=async word=>{for(const page of await self.clients.matchAll({includeUncontrolled:true}))page.postMessage(word)}
// An update waits until all of it is here. The first version starts with what arrived and gets the rest later,
// because Safari throws away everything saved by an install that fails.
self.addEventListener('install',e=>e.waitUntil(fill().catch(async error=>{
 await tell({failed:String(error.message)})
 if(self.registration.active)throw error
}).then(()=>self.skipWaiting())))
// Every page asks whether the whole game is here.
self.addEventListener('message',e=>{if(e.data==='finish')e.waitUntil(fill().then(()=>tell({complete:true}),error=>tell({failed:String(error.message)})))})
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))

async function saved(path,request){
 const cache=await caches.open(Object.hasOwn(FILES,path)?NAME:WORLDS),hit=await cache.match(key(path))
 if(hit)return hit
 try{
  const res=await download(path)
  await cache.put(key(path),res.clone()).catch(()=>{})
  return res
 }catch{return fetch(request)}
}
async function open(request){
 const page=await saved('./',request)
 // Pages still open have loaded their files by now, so older versions can go.
 for(const name of await ours())await caches.delete(name)
 const worlds=await caches.open(WORLDS)
 for(const old of await worlds.keys())if(!old.url.endsWith(key(file(old))))await worlds.delete(old)
 return page
}
self.addEventListener('fetch',e=>{
 const {request}=e,url=new URL(request.url),scope=self.registration.scope
 if(request.method!=='GET'||!request.url.startsWith(scope))return
 const path=url.pathname.slice(new URL(scope).pathname.length)||'./',version=url.searchParams.get('v')
 if(path==='./'||path==='index.html')e.respondWith(open(request))
 else if(!wanted(path))return
 else if(!version||version===wanted(path))e.respondWith(saved(path,request))
 // A page from an older version is still loading.
 else e.respondWith(caches.match(request).then(hit=>hit||fetch(request)))
})
