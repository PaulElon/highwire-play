// Saves the whole game on the device. Every file is stored under a name that carries a hash of its
// bytes, so a page always gets the files it was built with, whatever has been published since.
const NAME='farstride-756245d42b', FILES={"app.js":"1589aab81c","Rover.mesh":"2802ba9dcf","rocket.mesh":"14ce5396f7","Automaton.gltf":"bbb227dd69","Automaton.bin":"7da2708bda","shell.jpg":"2cc937548f","normal.jpg":"80b1438868","rock.jpg":"98f227e8f2","cliffs.jpg":"a4cc5fdfb8","sand.jpg":"d73d455380","icon.png":"3eeece83fb","manifest.webmanifest":"2f1b03e9fa","privacy.html":"18f92b98f4","credits.txt":"5bbc62977e","version.txt":"ae962f1bff","./":"30d883ef6d"}
const key=path=>path+'?v='+FILES[path]
const hash=async bytes=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(b=>b.toString(16).padStart(2,'0')).join('').slice(0,10)
const ours=async()=>(await caches.keys()).filter(name=>name!==NAME&&/^(highwire|farstride)-/.test(name))

// A half-finished download, or an older file from a server still updating, fails the hash.
async function download(path){
 let why
 for(const cache of ['default','reload','reload'])try{
  const res=await fetch(key(path),{cache}),bytes=await res.arrayBuffer()
  if(res.ok&&await hash(bytes)===FILES[path])return new Response(bytes,{headers:{'Content-Type':res.headers.get('Content-Type')||'application/octet-stream'}})
  why=res.ok?'arrived damaged':'status '+res.status
 }catch(e){why=e.message}
 throw Error(path+' '+why)
}
// Files already here, from an earlier try or an older version, are not downloaded again.
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(NAME)
 for(const path in FILES)if(!await cache.match(key(path)))await cache.put(key(path),await caches.match(key(path))||await download(path))
 await self.skipWaiting()
})().catch(async error=>{
 for(const page of await self.clients.matchAll({includeUncontrolled:true}))page.postMessage({failed:String(error.message)})
 throw error
})))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))

async function saved(path,request){
 const cache=await caches.open(NAME),hit=await cache.match(key(path))
 if(hit)return hit
 try{
  const res=await download(path)
  await cache.put(key(path),res.clone())
  return res
 }catch{return fetch(request)}
}
async function open(request){
 const page=await saved('./',request)
 // Pages still open have loaded their files by now, so older versions can go.
 for(const name of await ours())await caches.delete(name)
 return page
}
self.addEventListener('fetch',e=>{
 const {request}=e,url=new URL(request.url),scope=self.registration.scope
 if(request.method!=='GET'||!request.url.startsWith(scope))return
 const path=url.pathname.slice(new URL(scope).pathname.length)||'./',version=url.searchParams.get('v')
 if(path==='./'||path==='index.html')e.respondWith(open(request))
 else if(!Object.hasOwn(FILES,path))return
 else if(!version||version===FILES[path])e.respondWith(saved(path,request))
 // A page from an older version is still loading.
 else e.respondWith(caches.match(request).then(hit=>hit||fetch(request)))
})
