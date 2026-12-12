/* =========================================================
   Kenken Studio · service worker
   Strategi: cache-first untuk aset statis (offline penuh).
   Cara update: ganti VERSI di bawah + daftar PRECACHE, commit ke repo.
   Browser otomatis mengambil versi baru saat halaman dibuka lagi.
   ========================================================= */
var VERSI   = "kenken-studio-v1";
var PRECACHE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", function(ev){
  ev.waitUntil(
    caches.open(VERSI).then(function(cache){
      return cache.addAll(PRECACHE);
    }).then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function(ev){
  ev.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.map(function(k){
        if(k !== VERSI) return caches.delete(k);
        return null;
      }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function(ev){
  var req = ev.request;
  if(req.method !== "GET") return;
  var url;
  try{ url = new URL(req.url); }catch(e){ return; }
  if(url.origin !== self.location.origin) return;   /* tidak pernah proxy permintaan keluar */

  ev.respondWith(
    caches.match(req, {ignoreSearch:true}).then(function(hit){
      if(hit) return hit;
      return fetch(req).then(function(res){
        var copyRes = res.clone();
        caches.open(VERSI).then(function(c){ c.put(req, copyRes); }).catch(function(){});
        return res;
      }).catch(function(){
        if(req.mode === "navigate"){
          return caches.match("./index.html").then(function(f){ return f || Response.error(); });
        }
        return Response.error();
      });
    })
  );
});
