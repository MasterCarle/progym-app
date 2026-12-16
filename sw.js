const CACHE="progym-v350-20261216";
const ASSETS=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png","./brand.svg","./favicon.ico","./version.json"];
// Durante la distribuzione il server può esporre i file in tempi diversi.
// In tal caso mantieni attivo il worker precedente.
async function installRelease(){
 const cache=await caches.open(CACHE);
 await cache.addAll(ASSETS.map(url=>new Request(url,{cache:"reload"})));
 const release=await (await cache.match("./version.json")).json();
 const html=await (await cache.match("./index.html")).text();
 const version=html.match(/const APP_VERSION\s*=\s*"([0-9.]+)"/)?.[1];
 if(!version || version!==release.version ||
    CACHE!=="progym-v"+version.replace(/\./g,"")+"-"+release.date.replace(/-/g,"")){
  throw Error("File di aggiornamento incoerenti");
 }
}
self.addEventListener("install",e=>e.waitUntil(installRelease()));
self.addEventListener("message",e=>{if(e.data?.type==="SKIP_WAITING")self.skipWaiting();});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>(k.startsWith("progym-")||k.startsWith("palestra-coach-"))&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==self.location.origin)return;if(u.pathname.endsWith("/version.json")){e.respondWith(fetch(e.request,{cache:"no-store"}));return;}if(e.request.mode==="navigate"){e.respondWith(caches.open(CACHE).then(c=>c.match("./index.html")).then(r=>r||fetch(e.request)));return;}e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{const c=cs.find(c=>new URL(c.url).pathname.startsWith(new URL(self.registration.scope).pathname));return c?c.focus():self.clients.openWindow("./");}));});
