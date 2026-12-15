// Service worker Surnav. Placeholder ar-tambang-1.0.22-022569d8 diisi build.py (versi + hash isi) agar tiap build menghasilkan sw.js berbeda.
var CACHE = 'ar-tambang-1.0.22-022569d8';
var PRECACHE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];
var PDF = ['pdfjs.js', 'pdfjs.worker.js'];  // pembaca PDF: bila gagal diunduh, aplikasi tetap terpasang
var WAIT_MS = 3000;

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(PRECACHE.map(function (u) { return new Request(u, { cache: 'reload' }); })).then(function () { return c.addAll(PDF).catch(function () { }); }); }).then(function () { return self.skipWaiting(); }));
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
  var base = new URL('./', self.location).pathname, page = u.pathname === base || u.pathname === base + 'index.html';  // hanya halaman utama yang boleh mengisi salinan offline
  if (page) {  // jaringan dulu supaya versi baru datang saat online; offline, balasan error, atau > 3 detik: salinan di HP
    var net = fetch(r).then(function (res) { return put('index.html', res); });
    e.waitUntil(net.catch(function () { }));  // unduhan yang terlambat tetap disimpan untuk pembukaan berikutnya
    var local = function () { return caches.match('index.html').then(function (m) { return m || caches.match('./'); }).then(function (m) { return m || net; }); };
    e.respondWith(Promise.race([net, new Promise(function (ok) { setTimeout(ok, WAIT_MS); })]).then(function (res) { return res && res.ok ? res : local(); }, local));
  } else {
    e.respondWith(caches.match(r).then(function (m) { return m || fetch(r).then(function (res) { return put(r, res); }); }));
  }
});
