// Fichiers et version sont écrits par « npm run sw ». Ne pas les modifier à la main.
const VERSION='eefa0c54d09e',FILES=["./","app.css","fonts/b612-latin-400-normal.woff2","fonts/b612-latin-700-normal.woff2","fonts/b612-mono-latin-400-normal.woff2","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","js/app.js","js/core.js","js/cpl.js","js/figs.js","js/generators.js","js/illustrations.js","js/lecons-022.js","js/lecons-050.js","js/lecons-062.js","js/lecons-cpl.js","js/pwa.js","js/q022.js","js/q050.js","js/q062.js","js/s010.js","js/s021.js","js/s031.js","js/s032.js","js/s033.js","js/s040.js","js/s061.js","js/s070.js","js/s081.js","js/s090.js","js/schemas.js","js/variantes.js","manifest.webmanifest"];
const CACHE='atpl-'+VERSION;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('atpl-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='activer')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(CACHE).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
