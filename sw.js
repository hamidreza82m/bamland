const CACHE = 'bamland-v24';
const ASSETS = [
  './',
  './index.html',
  './cafe.html',
  './bar.html',
  './assets/css/style.css',
  './assets/js/app.js',
  './manifest.webmanifest',
  './assets/img/logo.png',
  './assets/img/logo.webp',
  './assets/img/icon-192.png',
  './assets/img/icon-512.png',
  './assets/img/hero-bg.webp',
  './assets/img/hero-bg.jpg'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) {
        return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

function isMenuJson(url) {
  return /menu\.json/i.test(url.pathname) || /menu\.json/i.test(url.href);
}

self.addEventListener('message', function (e) {
  if (!e.data || e.data.type !== 'PURGE_MENU') return;
  e.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.keys().then(function (keys) {
        return Promise.all(keys.map(function (req) {
          if (/menu\.json/i.test(req.url)) return cache.delete(req);
        }));
      });
    })
  );
});

self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;

  // Always network-only for menu data — never serve stale menu from SW cache
  if (isMenuJson(url)) {
    e.respondWith(
      fetch(e.request, { cache: 'no-store' }).catch(function () {
        return caches.match(e.request);
      })
    );
    return;
  }

  // Don't cache admin panel
  if (/\/admin/i.test(url.pathname)) {
    e.respondWith(fetch(e.request));
    return;
  }

  e.respondWith(
    caches.match(e.request).then(function (cached) {
      return cached || fetch(e.request).then(function (r) {
        if (r.ok && url.origin === self.location.origin && !isMenuJson(url)) {
          var clone = r.clone();
          caches.open(CACHE).then(function (c) { c.put(e.request, clone); });
        }
        return r;
      });
    })
  );
});
