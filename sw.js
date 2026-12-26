/* Service worker: offline cache for the hosted app.

   RECONSTRUCTED 2026-11-18. The original sw.js was never mirrored to the
   Project and was lost; this is a fresh one, not a copy.

   Strategy:
   - The app shell and data files are precached on install.
   - Same-origin requests are network-first, falling back to the cache. The
     data files change with every audit, and cache-first would keep serving a
     stale catalogue to a reader who is online, with nothing to tell them so.
   - Cross-origin requests (fonts, cover lookups) are left to the browser.

   Bump VERSION whenever the shell list changes. index.html registers this only
   over https or localhost, so the double-click file:// copy never sees it. */
var VERSION = "sw-archive-v3";
var SHELL = [
  "./", "index.html", "sw-legends.html",
  "data.js", "quizzes.js", "paths.js", "flow.js", "planets.js", "sources.js", "user-data.js",
  "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"
];

self.addEventListener("install", function (e) {
  /* Add one at a time: cache.addAll rejects the whole batch if any single file
     404s, and a missing optional file should not cost the reader offline use. */
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return Promise.all(SHELL.map(function (u) { return c.add(u).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  if (new URL(req.url).origin !== self.location.origin) return;
  /* Saved progress is not an app file. A cached copy, served offline, looked like
     a fresh answer from the host and replaced newer progress in the browser. */
  if (req.headers.has("x-progress-token")) return;
  e.respondWith(fetch(req).then(function (res) {
    if (res && res.ok) {
      var copy = res.clone();
      caches.open(VERSION).then(function (c) { c.put(req, copy); });
    }
    return res;
  }).catch(function () {
    return caches.match(req).then(function (hit) {
      return hit || (req.mode === "navigate" ? caches.match("index.html") : Response.error());
    });
  }));
});
