// Sayfanin kendisini ve Kuran metnini saklar. Sesler IndexedDB'de durur, buradan gecmez.
// Kuran metni ayri depoda: sayfa guncellenince metin yeniden inmez.
const AD='ezber-a46f578e',D=['./','mushaf.woff2','manifest.webmanifest','simge-180.png','simge-512.png'],M='ezber-metin',K='kuran-506d702e.json';
self.addEventListener('install',e=>e.waitUntil(Promise.all([caches.open(AD).then(c=>c.addAll(D.map(x=>new Request(x,{cache:'reload'})))),caches.open(M).then(async c=>{if(!await c.match(K))await c.add(new Request(K,{cache:'reload'}))})]).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(Promise.all([caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ezber-')&&x!==AD&&x!==M).map(x=>caches.delete(x)))),caches.open(M).then(async c=>{for(const q of await c.keys())if(!q.url.endsWith('/'+K))await c.delete(q)})]).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
