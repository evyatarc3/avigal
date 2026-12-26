const V="avigal-v5";
const CORE=["./","index.html","manifest.webmanifest","img/avigal1.png","img/avigal2.png","img/avigal3.png","img/avigal4.png","img/avigal5.png","img/icon-192.png","img/icon-512.png",
 ...Array.from({length:24},(_,i)=>i+1).flatMap(n=>[`img/t${n}.jpg`,`img/m${n}.webp`,`img/s${n}.jpg`])];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(async c=>{for(const u of CORE)if(!/\.(jpg|png|webp)$/.test(u)||!(await c.match(u)))await c.add(new Request(u,/\.(jpg|png|webp)$/.test(u)?{}:{cache:"no-cache"}))}).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
  const u=new URL(e.request.url);if(u.origin===location.origin&&(e.request.mode==="navigate"||/\.(html|js|webmanifest)$/.test(u.pathname)||u.pathname.endsWith("/"))){
    e.respondWith(fetch(e.request,{cache:"no-store"}).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(e.request,c));return n}).catch(()=>caches.match(e.request,{ignoreSearch:true})));return}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok&&new URL(e.request.url).origin===location.origin){const cp=res.clone();caches.open(V).then(c=>c.put(e.request,cp))}return res})))});
