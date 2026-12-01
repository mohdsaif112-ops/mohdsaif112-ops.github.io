// يحفظ الصفحات في الجهاز بعد أول فتح، لتعمل بدون إنترنت
const C='labs-v25',F=['./','index.html','catalase.html','amylase.html','colorimeter.html','factors.html','germination.html','league.html','advisor.html','km.html','inhibitor.html','immobilised.html','organs.html','chromosome.html','journey.html','placenta.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{if(res.ok&&new URL(e.request.url).origin===location.origin){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}return res}).catch(()=>r)))});
