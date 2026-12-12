// Station Companion install service worker.
// Deliberately does NOT cache or intercept anything: it exists only so the
// Companion qualifies as installable (Add to Home Screen / Install app).
// Every request goes to the network exactly as it would without a worker.
// Rule from the app cache-first bug (Oct 2026): no cache-first serving, ever.
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) { /* pass-through: never respondWith */ });
