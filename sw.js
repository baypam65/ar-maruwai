// Service worker Surnav. Placeholder ar-tambang-1.0.17-844c6fc1 diisi build.py (versi + hash isi) agar tiap build menghasilkan sw.js berbeda.
var CACHE = 'ar-tambang-1.0.17-844c6fc1';
var PRECACHE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];
var PDF = ['pdfjs.js', 'pdfjs.worker.js'];  // pembaca PDF: bila gagal diunduh, aplikasi tetap terpasang

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(PRECACHE).then(function () { return c.addAll(PDF).catch(function () { }); }); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
function put(req, res) { if (res && res.ok) { var c = res.clone(); caches.open(CACHE).then(function (ch) { ch.put(req, c); }); } return res; }
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== self.location.origin) return;  // huggingface.co / hf.co dll: lewat apa adanya, tidak pernah di-cache
  var page = r.mode === 'navigate' || /(^|\/)(index\.html)?$/.test(u.pathname);
  if (page) {  // jaringan dulu supaya versi baru datang saat online; cache bila offline
    e.respondWith(fetch(r).then(function (res) { return put('index.html', res); }, function () {
      return caches.match('index.html').then(function (m) { return m || caches.match('./'); });
    }));
  } else {
    e.respondWith(caches.match(r).then(function (m) { return m || fetch(r).then(function (res) { return put(r, res); }); }));
  }
});
