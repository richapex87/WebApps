/* Offline copy of Drive-Thru Speed and Order Accuracy Check, version 1. A new version gets a new cache name, so devices update on their next visit. */
var CACHE = "tabapp-dts-drive-thru-speed-and-test-v1-mydilq18";
var FILES = ["./","index.html","runtime.js","runtime.css","app.js","drop.js","drop.css","progress.js","cards.js","cards.css","manifest.webmanifest","icons/icon.svg","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","icons/apple-180.png"];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES.map(function (f) { return new Request(f, { cache: 'reload' }); })); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n !== CACHE && n.indexOf('tabapp-dts-drive-thru-speed-and-test-v') === 0; }).map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('message', function (e) { if (e.data === 'skipWaiting') self.skipWaiting(); });
self.addEventListener('fetch', function (e) { var r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(function (hit) { return hit || fetch(r).catch(function () { return caches.match('index.html'); }); })); });
