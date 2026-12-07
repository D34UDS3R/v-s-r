// Eltárolja az oldalt és a betűtípust, hogy internet nélkül is elinduljon. Van net: friss változat.
const C='kassza-v2';
const FONT='https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;800&display=swap';
async function font(c){const r=await fetch(FONT);if(!r.ok)return;await c.put(FONT,r.clone());
  const urls=[...(await r.text()).matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]);await c.addAll(urls)}
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{await c.addAll(['./','index.html']);await font(c).catch(()=>{})})));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
