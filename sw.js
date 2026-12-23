const CACHE='ph-menu-2-v2';
const ASSETS=["./","index.html","icon.png","apple-touch-icon.png","assets/sky-bg.jpg","assets/cloud-far.webp","assets/cloud-mid.webp","assets/cloud-low.webp","assets/cloud-front.webp","assets/logo.webp","assets/hand.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(url.pathname.endsWith('.mp4')||url.pathname.endsWith('.m4a')) return; // vídeo e áudio direto da rede, sem interceptar
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
