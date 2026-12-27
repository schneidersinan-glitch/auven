// Minimaler Service Worker, damit Chrome die App installieren kann. Speichert nichts.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",()=>{});
