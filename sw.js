const CACHE='turno-v2-9';
const CORE=['./','./index.html','./styles.css','./app.js','./icon.svg','./icon-192.webp','./icon-512.webp','./icon-180.png','./manifest.webmanifest'];
self.addEventListener('install',event=>event.waitUntil(
  caches.open(CACHE)
    .then(cache=>Promise.all(CORE.map(url=>cache.add(url).catch(()=>null))))
    .then(()=>self.skipWaiting())
));
self.addEventListener('activate',event=>event.waitUntil(
  caches.keys()
    .then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key))))
    .then(()=>self.clients.claim())
));
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  // Do not intercept media. Let Android/Chrome use its native HTTP media pipeline
  // and the hosting server's real Content-Type and byte-range implementation.
  if(url.pathname.includes('/audio/'))return;
  if(request.headers.has('range'))return;
  event.respondWith(
    caches.match(request).then(cached=>cached||fetch(request).then(response=>{
      if(response.ok&&response.type==='basic'){
        const copy=response.clone();
        caches.open(CACHE).then(cache=>cache.put(request,copy));
      }
      return response;
    }).catch(()=>caches.match('./index.html')))
  );
});
self.addEventListener('notificationclick',event=>{
  event.notification.close();
  event.waitUntil((async()=>{
    const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    for(const client of windows){
      if('focus'in client){
        await client.focus();
        client.postMessage({type:'turno-open-dhikr',kind:event.notification.data?.kind||'morning'});
        return;
      }
    }
    if(self.clients.openWindow)await self.clients.openWindow('./?view=dhikr');
  })());
});
