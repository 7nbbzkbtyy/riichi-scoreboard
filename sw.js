self.addEventListener('install',event=>event.waitUntil(caches.open('fourwinds-assets-v16').then(cache=>cache.addAll(['./index.html','./manifest.webmanifest']))));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));self.addEventListener('fetch',event=>{if(event.request.mode==='navigate')event.respondWith(caches.open('fourwinds-assets-v16').then(c=>c.match('./index.html')));else event.respondWith(caches.match(event.request).then(hit=>hit||fetch(event.request)))});















