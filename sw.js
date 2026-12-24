const CACHE="post-human-hub-v5";
const ASSETS=["./", "index.html", "icon.png", "apple-touch-icon.png", "assets/anton.woff2", "assets/apple-touch-icon.png", "assets/cloud-far.webp", "assets/cloud-front.webp", "assets/cloud-low.webp", "assets/cloud-mid.webp", "assets/console-nexgen.webp", "assets/copyright-eye.webp", "assets/doomsday-icon.webp", "assets/eye-poster-hd.webp", "assets/eye2-poster.webp", "assets/garamond500.woff2", "assets/hand.webp", "assets/hub-select.webp", "assets/icon.png", "assets/logo-eye.webp", "assets/logo.webp", "assets/oswald600.woff2", "assets/press-any-button.png", "assets/pressstart2p.woff2", "assets/sky-bg.jpg", "doomsday/index.html", "doomsday/assets/0-oli-bloody.jpg", "doomsday/assets/1-palm-tree.jpg", "doomsday/assets/2-howard-red-shirt.jpg", "doomsday/assets/3-tree.jpg", "doomsday/assets/4-oli-bw-mic.jpg", "doomsday/assets/5-street-cars.jpg", "doomsday/assets/6-silver-car.jpg", "doomsday/assets/7-traffic-lights.jpg", "doomsday/assets/8-oli-performer.jpg", "doomsday/assets/doomsday-icon.webp", "doomsday/assets/earth-night-equirect.jpg", "doomsday/assets/earth-night-equirect.webp", "doomsday/assets/final-rocked.png", "doomsday/assets/globe-evil.jpg", "doomsday/assets/globe-evil.webp", "doomsday/assets/oli-bloody-ghost-c.jpg", "doomsday/assets/oli-bloody-ghost-r.jpg", "doomsday/assets/oli-bloody-grande.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(url.pathname.endsWith('.mp4')||url.pathname.endsWith('.m4a')||url.pathname.endsWith('.mp3')) return; // vídeo e áudio direto da rede, sem interceptar
  const isHTML=e.request.mode==='navigate'||url.pathname.endsWith('.html')||url.pathname.endsWith('/');
  if(isHTML){ /* HTML sempre da rede primeiro: nunca misturar hub novo com doomsday velho (ou vice-versa) */
    e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)));
    return;
  }
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
