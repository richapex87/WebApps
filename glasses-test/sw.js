/* Keeps a copy of the page, so it opens with no signal. probe.txt is never kept: the page uses it to tell whether there is a signal. */
var CACHE = "glasses-test-122726.1243", FILES = ["./", "index.html", "style.css", "qr.js", "code.js", "app.js", "jsqr.js", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener("install", function (e) { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES.map(function (f) { return new Request(f, { cache: "reload" }); })); })); });
self.addEventListener("activate", function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n !== CACHE && n.indexOf("glasses-test-") === 0; }).map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener("fetch", function (e) {
  var r = e.request, u = new URL(r.url); if (r.method !== "GET" || u.origin !== location.origin || /probe\.txt$/.test(u.pathname)) return;
  e.respondWith(caches.open(CACHE).then(function (c) { return c.match(r, { ignoreSearch: true }).then(function (hit) { return hit || (r.mode === "navigate" ? c.match("index.html") : null); }); }).then(function (hit) { return hit || fetch(r); }));
});
