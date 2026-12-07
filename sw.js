var V="lk-1796656069",D="kn-lessons";
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return Promise.all(["./","offline.html","icon-192.png","app.js?v=1796656069","style.css?v=1796656069","config.js?v=1796656069"].map(function(u){return c.add(u).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V&&x.indexOf("kn-")!==0}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
function put(n,r,x){if(x&&x.ok&&x.status===200){var c=x.clone();caches.open(n).then(function(h){h.put(r,c)}).catch(function(){})}return x}
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;var u=new URL(r.url);if(u.origin!==location.origin||/version\.json$/.test(u.pathname))return;
 if(r.headers.has("range")){e.respondWith(caches.match(u.href).then(function(m){return m||fetch(r)}));return}
 var img=/\/(i\d|la|vpack|voices)\/[^/]+$/.test(u.pathname);
 if(img){e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(x){return put(D,r,x)})}));return}
 var nav=r.mode==="navigate";
 e.respondWith(fetch(r,{cache:"no-cache"}).then(function(x){put(/\/(p|l|m|fonts)\/[^/]+$/.test(u.pathname)?D:V,r,x);if(nav&&x.ok){var c=x.clone();caches.open(V).then(function(h){h.put("./",c)}).catch(function(){})}return x}).catch(function(){return caches.match(r).then(function(m){return m||(nav?caches.match("./").then(function(h){return h||caches.match("offline.html")}):undefined)})}))});
