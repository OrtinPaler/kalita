const CACHE='moi-rashody-pwa-v3';
const SHELL=['./index.html','./manifest.webmanifest','./icon-192.png?v=3','./icon-512.png?v=3','./icon-maskable-512.png?v=3'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('moi-rashody-pwa-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const r=event.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;if(r.mode==='navigate'){event.respondWith(fetch(r).catch(()=>caches.match(new URL('./index.html',self.registration.scope).href)));return;}event.respondWith(caches.match(r).then(hit=>hit||fetch(r)));});
