// Minimal WebAPK Service Worker for Android Chrome installability & share_target registration.
// Never caches /api/* responses or /share redirects; provides a clean offline fallback for page navigations.
var OFFLINE_HTML =
  '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
  '<title>Offline - MapCheck</title>' +
  '<style>body{font-family:system-ui,-apple-system,sans-serif;background:#f8fafc;color:#0f172a;margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;}' +
  '.card{max-width:420px;background:#fff;border:2px solid #065f46;border-radius:16px;padding:24px;box-shadow:0 8px 24px rgba(15,23,42,.08);}' +
  'h1{margin:0 0 8px;font-size:20px;color:#020617;}p{margin:0 0 16px;font-size:14px;line-height:1.5;color:#334155;}' +
  'button{min-height:44px;padding:10px 18px;border:0;border-radius:10px;background:#065f46;color:#fff;font-weight:700;font-size:14px;cursor:pointer;}</style>' +
  '</head><body><main class="card"><h1>MapCheck is offline</h1>' +
  '<p>Please reconnect to mobile data or Wi-Fi to check a shop or load guides.</p>' +
  '<button onclick="location.reload()">Try Again</button></main></body></html>';

self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches
      .keys()
      .then(function (keys) {
        return Promise.all(
          keys
            .filter(function (k) {
              return k.indexOf('mapcheck-') === 0;
            })
            .map(function (k) {
              return caches.delete(k);
            }),
        );
      })
      .then(function () {
        return self.clients.claim();
      }),
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.indexOf('/api/') === 0 || url.pathname === '/share') return;

  event.respondWith(
    fetch(req).catch(function () {
      if (req.mode === 'navigate') {
        return new Response(OFFLINE_HTML, {
          status: 503,
          headers: { 'Content-Type': 'text/html; charset=utf-8' },
        });
      }
      return new Response('', { status: 503 });
    }),
  );
});
