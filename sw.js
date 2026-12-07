var V="lk-1796608164";
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(["./","offline.html","icon-192.png"]).catch(function(){})}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V&&x.indexOf("kn-")!==0}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET"||r.headers.has("range"))return;var u=new URL(r.url);if(u.origin!==location.origin||/(config\.js|version\.json)$/.test(u.pathname))return;
 var big=/\/(p|l|i\d)\/[^/]+$/.test(u.pathname);
 if(big){e.respondWith(caches.match(r).then(function(m){var f=fetch(r).then(function(x){if(x.ok){var c=x.clone();caches.open(V).then(function(h){h.put(r,c)})}return x}).catch(function(){return m});return m||f}));return}
 e.respondWith(fetch(r,{cache:"no-cache"}).then(function(x){if(x.ok){var c=x.clone();caches.open(V).then(function(h){h.put(r,c)})}return x}).catch(function(){return caches.match(r).then(function(m){return m||(r.mode==="navigate"?caches.match("./").then(function(h){return h||caches.match("offline.html")}):undefined)})}))});
