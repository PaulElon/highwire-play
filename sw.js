// Saves the whole game on the device. Every file is stored under a name that carries a hash of its
// bytes, so a page always gets the files it was built with, whatever has been published since.
// The worlds are large and rarely change, so they are kept apart and outlive a version.
const NAME='farstride-b74d08d7c9', FILES={"app.js":"c6216e6fa9","Rover.mesh":"2802ba9dcf","Rover-far.mesh":"60b6d7213e","rocket.mesh":"14ce5396f7","rocket-far.mesh":"4d86782845","Automaton.gltf":"785baa0f50","Automaton.bin":"061685a05a","shell.jpg":"2cc937548f","normal.jpg":"80b1438868","basis_transcoder.js":"8478b5b6d6","basis_transcoder.wasm":"6cf17dc889","icon.png":"79d04a5ccb","icon-180.png":"f555490bee","manifest.webmanifest":"f04c31eabd","privacy.html":"74943044cd","credits.txt":"e105df2c04","version.txt":"7af96f4986","./":"d344d271a1"}, WORLDS='farstrideworlds', GROUND={"caloris-detail-grit.ktx2":"5378a9c59f","caloris-detail-rock.ktx2":"a1de54d524","caloris-detail-sand.ktx2":"56f894ef33","caloris-horizon.glb":"b7ff5eb052","caloris-music-bed.m4a":"854d38cdcf","caloris-music-lead.m4a":"a737204483","caloris-music-pulse.m4a":"620dac4f80","caloris-music-rhythm.m4a":"0621325f7e","caloris-piece-00.glb":"d29623cae3","caloris-piece-01.glb":"c298ef8d4a","caloris-piece-02.glb":"b93934523a","caloris-piece-03.glb":"5b75054139","caloris-piece-04.glb":"c4edd85973","caloris-piece-05.glb":"3c2ab58605","caloris-piece-06.glb":"3dfe28a0f5","caloris-piece-07.glb":"c912804f0d","caloris-piece-08.glb":"80547d7a00","caloris-piece-09.glb":"7fb0d4880b","caloris-piece-10.glb":"ae0731aa97","caloris-piece-11.glb":"7b75e38853","caloris-piece-12.glb":"c6ee54f90b","caloris-piece-13.glb":"0548f76bd4","caloris-piece-14.glb":"b2ec7d990a","caloris-piece-15.glb":"add4e4d0c0","caloris-piece-16.glb":"fa12b87c5a","caloris-piece-17.glb":"f131014b51","caloris-piece-18.glb":"de3643b95d","caloris-piece-19.glb":"1fa93addd9","caloris-piece-20.glb":"2c760ab0c2","caloris-piece-21.glb":"2065bdc128","caloris-piece-22.glb":"55a37a6be1","caloris-piece-23.glb":"eea72bb083","caloris-piece-24.glb":"89674afac8","caloris-piece-25.glb":"3d14f13eb9","caloris-piece-26.glb":"b3bcde69f2","caloris-piece-27.glb":"b5ae12018b","caloris-piece-28.glb":"7676c17b86","caloris-piece-29.glb":"7258a6d0d7","caloris-piece-30.glb":"6ab42bb8ee","caloris-piece-31.glb":"ce8514a2c8","caloris-rocks.glb":"6067386e6a","caloris-world.json":"780a23dc76","jezero-detail-grit.ktx2":"a8307eaa90","jezero-detail-rock.ktx2":"e4e72ec3be","jezero-detail-sand.ktx2":"ba3e7c0ceb","jezero-horizon.glb":"00950cae26","jezero-music-bed.m4a":"b359c81e9a","jezero-music-lead.m4a":"1ed048b8e1","jezero-music-pulse.m4a":"ecd31ee93c","jezero-music-rhythm.m4a":"ba60fb67cb","jezero-piece-00.glb":"9d863b5fae","jezero-piece-01.glb":"f1b6020fc1","jezero-piece-02.glb":"ae9200f4ec","jezero-piece-03.glb":"7227859c14","jezero-piece-04.glb":"fd86e555f6","jezero-piece-05.glb":"0be19b27f4","jezero-piece-06.glb":"ff181e55d7","jezero-piece-07.glb":"a27c3c0d69","jezero-piece-08.glb":"436bea71c2","jezero-piece-09.glb":"5b729208fb","jezero-piece-10.glb":"87ad9b58b6","jezero-piece-11.glb":"05e0f9db2d","jezero-piece-12.glb":"7fd50d7bcf","jezero-piece-13.glb":"280b818e2d","jezero-piece-14.glb":"f02fa9f1a8","jezero-piece-15.glb":"c917096904","jezero-piece-16.glb":"4539fb0cc6","jezero-piece-17.glb":"159f5216df","jezero-piece-18.glb":"9997d5fe05","jezero-piece-19.glb":"889e12ad7a","jezero-piece-20.glb":"b502c92f6a","jezero-piece-21.glb":"3b27a3285a","jezero-piece-22.glb":"d5ae3fd1ec","jezero-piece-23.glb":"228604f01b","jezero-piece-24.glb":"bbcb32b728","jezero-piece-25.glb":"67ceb5f329","jezero-piece-26.glb":"9278032fc3","jezero-piece-27.glb":"ebbf669c12","jezero-piece-28.glb":"d79214d369","jezero-piece-29.glb":"5864321c4e","jezero-piece-30.glb":"4394ce6e2f","jezero-piece-31.glb":"2172e28dd7","jezero-rocks.glb":"99b3209b75","jezero-world.json":"4df5e5caa4","noctis-detail-grit.ktx2":"bd2f9d66c2","noctis-detail-rock.ktx2":"d99c2bd301","noctis-detail-sand.ktx2":"471f2eccb2","noctis-horizon.glb":"349ebe13aa","noctis-music-bed.m4a":"d2d4436230","noctis-music-lead.m4a":"a7fc6cf800","noctis-music-pulse.m4a":"2e81b7e719","noctis-music-rhythm.m4a":"3c1dbb6816","noctis-piece-00.glb":"f4eeaf7ea5","noctis-piece-01.glb":"902a6a88f6","noctis-piece-02.glb":"e64aeea4c0","noctis-piece-03.glb":"45876250df","noctis-piece-04.glb":"6edcff8fcd","noctis-piece-05.glb":"804ca45bad","noctis-piece-06.glb":"0410a768eb","noctis-piece-07.glb":"1b38d94b47","noctis-piece-08.glb":"09f29477be","noctis-piece-09.glb":"1c37a752b4","noctis-piece-10.glb":"f33f59ec75","noctis-piece-11.glb":"dcdb80d6de","noctis-piece-12.glb":"ce0dc01972","noctis-piece-13.glb":"84ff52a6f5","noctis-piece-14.glb":"58094bb247","noctis-piece-15.glb":"fb5a03df63","noctis-piece-16.glb":"4fbdba2670","noctis-piece-17.glb":"c1aaa0eba9","noctis-piece-18.glb":"1b3335cf91","noctis-piece-19.glb":"acc437e58b","noctis-piece-20.glb":"2bc4e470f4","noctis-piece-21.glb":"8add3261aa","noctis-piece-22.glb":"60eb53d075","noctis-piece-23.glb":"9231bb8531","noctis-piece-24.glb":"5ae757f8d7","noctis-piece-25.glb":"c995cd6c03","noctis-piece-26.glb":"73b5b26ec2","noctis-piece-27.glb":"ec56f58aef","noctis-piece-28.glb":"f6567e7d98","noctis-piece-29.glb":"d2bdb1baf3","noctis-piece-30.glb":"1bb7b07fff","noctis-piece-31.glb":"66246e8c8a","noctis-rocks.glb":"80f6bf320c","noctis-walls-color.ktx2":"0d57b80e1e","noctis-walls-normal.ktx2":"45f9e183c3","noctis-world.json":"34c9ea4cdf"}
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
