const version="tw-github-b31ad97ce3517140879c", assets=["app.js","app.css","apple.png","icon-192.png","icon.png","street.svg","manifest.webmanifest","index.html"]
const scope=self.registration.scope
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll(assets.map(name=>new Request(scope+name,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('tw-github-')&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!req.url.startsWith(scope))return
 const name=req.url.slice(scope.length).split('?')[0]||'index.html'
 if(assets.includes(name))event.respondWith(caches.open(version).then(async c=>await c.match(scope+name)||fetch(req)))
})
