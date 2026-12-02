const V="avigal-v4";
const CORE=["./","index.html","manifest.webmanifest","img/avigal1.png","img/avigal2.png","img/avigal3.png","img/avigal4.png","img/avigal5.png","img/icon-192.png","img/icon-512.png",
 ...[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16].flatMap(n=>[`img/s${n}.jpg`,`img/t${n}.jpg`])];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok&&new URL(e.request.url).origin===location.origin){const cp=res.clone();caches.open(V).then(c=>c.put(e.request,cp))}return res})))});
