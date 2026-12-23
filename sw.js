const CACHE="post-human-hub-v3";
const ASSETS=["./", "index.html", "icon.png", "apple-touch-icon.png", "assets/anton.woff2", "assets/apple-touch-icon.png", "assets/cloud-far.webp", "assets/cloud-front.webp", "assets/cloud-low.webp", "assets/cloud-mid.webp", "assets/console-nexgen.webp", "assets/copyright-eye.webp", "assets/eye-poster-hd.webp", "assets/eye2-poster.webp", "assets/garamond500.woff2", "assets/hand.webp", "assets/hub-select.webp", "assets/icon.png", "assets/logo-eye.webp", "assets/logo.webp", "assets/oswald600.woff2", "assets/press-any-button.png", "assets/pressstart2p.woff2", "assets/sky-bg.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(url.pathname.endsWith('.mp4')||url.pathname.endsWith('.m4a')) return; // vídeo e áudio direto da rede, sem interceptar
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
