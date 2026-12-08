// 肥貓代請 V1.5.0-C：只快取同站靜態資源，不快取 /api 提交及 /version.json。
const STATIC_CACHE='fatcat-static-v1-5-0';
const STATIC=['/assets/home-mascot.webp','/icons/icon-192-v131.png','/icons/icon-512-v131.png','/icons/apple-touch-icon-v131.png','/manifest.webmanifest','/cats/catalog.js','/cats/card_1.webp','/cats/card_2.webp','/cats/card_3.webp','/cats/card_4.webp','/cats/card_5.webp','/cats/card_6.webp','/cats/card_7.webp','/cats/card_8.webp','/cats/card_9.webp'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(STATIC_CACHE).then(c=>c.addAll(STATIC)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(Promise.all([caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==STATIC_CACHE).map(k=>caches.delete(k)))),self.clients.claim()]));});
self.addEventListener('fetch',event=>{
  const r=event.request;
  if(r.method!=='GET'||new URL(r.url).pathname.startsWith('/api')||new URL(r.url).pathname==='/version.json')return;
  if(r.mode==='navigate'){
    event.respondWith(fetch(r,{cache:'no-store'}).catch(()=>new Response('<!doctype html><html lang="zh-Hant"><meta name="viewport" content="width=device-width,initial-scale=1"><meta charset="utf-8"><title>肥貓代請｜離線</title><body style="font:18px system-ui;padding:35px;color:#18345b"><h1>目前沒有網路連線 🐱</h1><p>無法讀取班表或提交假單。請恢復連線後重新整理。</p></body></html>',{headers:{'Content-Type':'text/html;charset=utf-8'}})));
    return;
  }
  if(new URL(r.url).origin===self.location.origin && STATIC.includes(new URL(r.url).pathname)){
    event.respondWith(caches.match(r).then(v=>v||fetch(r)));return;
  }
});
