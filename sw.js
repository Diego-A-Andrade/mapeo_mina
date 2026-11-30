const C='mapeo-geo-v1',A=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;if(new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(C).then(async c=>{let hit=await c.match(r,{ignoreSearch:true});if(!hit&&r.mode==='navigate')hit=await c.match('index.html');
  const net=fetch(r).then(res=>{if(res&&res.ok)c.put(r,res.clone());return res;}).catch(()=>null);e.waitUntil(net);
  return hit||(await net)||new Response('Sin conexión',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}});}));});
