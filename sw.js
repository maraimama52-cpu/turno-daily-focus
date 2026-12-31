const CACHE='turno-v2-5';
const CORE=['./','./index.html','./styles.css','./app.js','./icon.svg','./icon-192.webp','./icon-512.webp','./icon-180.png','./manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>null)))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  // Ambience audio is streamed from the network; partial (Range) responses are not cached.
  if(req.url.includes('/audio/')||req.headers.has('range'))return;
  e.respondWith(caches.match(req).then(cached=>cached||fetch(req).then(res=>{if(res.ok&&res.type==='basic'){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return res}).catch(()=>caches.match('./index.html'))));
});
self.addEventListener('notificationclick',event=>{event.notification.close();event.waitUntil((async()=>{const wins=await self.clients.matchAll({type:'window',includeUncontrolled:true});for(const w of wins){if('focus'in w){await w.focus();w.postMessage({type:'turno-open-dhikr',kind:event.notification.data?.kind||'morning'});return}}if(self.clients.openWindow)await self.clients.openWindow('./?view=dhikr')})())});
