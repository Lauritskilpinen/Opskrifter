// En hel version skal ligge klar, før den bliver brugt offline.
importScripts("./opskrifter.js");
const prefix = "kogebog:" + self.registration.scope + ":";
const version = prefix + "4";
const paths = ["./","./index.html","./stil.css","./kogebog.js","./opskrifter.js","./maengder.js",
  "./raavarer.js","./koeleskab.js","./tidsplan.js","./menu.js","./koekken.css","./ure.css","./ure.js",
  "./manifest.webmanifest","./assets/bog.svg","./assets/koekkenur.mp3","./samling.css",
  "./assets/haandbog.webp","./assets/bradepande.webp","./assets/kagetitel.svg",
  "./assets/bradepandenote.svg","./assets/staniol.svg",
  "./assets/bog-180.png","./assets/bog-192.png","./assets/bog-512.png",
  "./assets/skrift/dm.woff","./assets/skrift/dm-fed.woff","./assets/skrift/fraunces.woff",
  ...recipes.map(r=>"./assets/mad/"+r.id+".webp")];
self.addEventListener("install",event=>{
  event.waitUntil(caches.open(version).then(cache=>cache.addAll(paths.map(path=>new Request(path,{cache:"reload"}))))
    .then(()=>self.skipWaiting()));
});
self.addEventListener("activate",event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()));
});
self.addEventListener("fetch",event=>{
  const request = event.request;
  if (request.method!=="GET"||!request.url.startsWith(self.registration.scope))return;
  event.respondWith(caches.open(version).then(async cache=>{
    const cached = await cache.match(request,{ignoreSearch:request.mode==="navigate"});
    return cached || fetch(request);
  }));
});
