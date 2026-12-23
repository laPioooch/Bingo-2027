const CACHE="bingo-2027-v10";
const FILES=["./","./index.html","./fond.jpg","./ile.png","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("bingo-2027-")&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Réseau d'abord (version à jour), copie locale si hors connexion
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||!r.url.startsWith(self.location.origin))return;
e.respondWith(fetch(r,{cache:"no-cache"}).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy))}return res}).catch(()=>caches.match(r).then(h=>h||caches.match("./index.html"))))});
