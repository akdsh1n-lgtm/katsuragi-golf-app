// 葛城ゴルフ PWA：アプリ本体だけをキャッシュ（記録データは扱わない）。起動は通信を3秒待って、遅ければ保存済みの本体で開く。
const V='kg-shell-84059e0605ce';const FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('kg-shell-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const req=e.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==location.origin)return;
 if(req.mode==='navigate'){e.respondWith(new Promise(resolve=>{let done=false;const fromCache=()=>caches.open(V).then(c=>c.match('index.html')).then(r=>r||caches.match(req,{ignoreSearch:true}));
   const t=setTimeout(()=>{fromCache().then(r=>{if(r&&!done){done=true;resolve(r)}})},3000);
   fetch(req,{cache:'no-store'}).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put('index.html',c))}if(!done){done=true;clearTimeout(t);resolve(r)}}).catch(()=>{fromCache().then(r=>{if(!done){done=true;clearTimeout(t);resolve(r||Response.error())}})})}));return}
 e.respondWith(caches.match(req,{ignoreSearch:true}).then(r=>r||fetch(req)))});
