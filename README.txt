AR Tambang Maruwai Coal - paket GitHub Pages (versi 1.0.22)

Unggah ISI folder ini ke akar situs GitHub Pages (jangan lupa .nojekyll dan folder .well-known).
Pembaruan: unggah ulang isi folder ini; pengguna mendapat versi baru otomatis saat online.

Berkas yang harus diganti nanti:
  .well-known/assetlinks.json  -> sekarang [] (kosong). Ganti dengan Digital Asset Links asli
                                  (package name + sha256_cert_fingerprints) saat aplikasi dibungkus
                                  sebagai TWA / Android (Bubblewrap / PWABuilder).
  icon-192.png, icon-512.png, icon-maskable-512.png -> ikon sementara (hasil build.py); ganti dengan logo resmi bila ada.

Baru di 1.0.16: pdfjs.js dan pdfjs.worker.js (pembaca PDF) wajib ikut diunggah bersama index.html dan sw.js.
Sejak 1.0.16 index.html dan sw.js diubah langsung di folder ini. JANGAN jalankan build.py lama: perubahannya akan hilang.
