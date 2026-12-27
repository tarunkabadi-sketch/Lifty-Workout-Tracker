const C='lifty-v12';
const FILES=['./','./index.html','./manifest.json','./archivo.woff2','./icon-180.png','./icon-192.png','./icon-512.png','./icon.svg','./logo.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&/^lift/.test(x)).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Open from the saved copy at once, and fetch the newest version for next time.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const key=e.request.mode==='navigate'?'./index.html':e.request;
  const fresh=fetch(e.request.mode==='navigate'?new Request(e.request.url,{cache:'no-cache'}):e.request).then(async r=>{if(r.ok&&r.type==='basic'&&!r.redirected)await(await caches.open(C)).put(key,r.clone());return r});
  e.waitUntil(fresh.catch(()=>{}));
  e.respondWith(caches.open(C).then(c=>c.match(key)).then(r=>r||fresh));
});
