AR Tambang Maruwai Coal - paket GitHub Pages (versi 1.0.0)

Unggah ISI folder ini ke akar situs GitHub Pages (jangan lupa .nojekyll dan folder .well-known).
Pembaruan: bangun ulang (python3 build.py) lalu unggah ulang; pengguna mendapat versi baru otomatis saat online.

Berkas yang harus diganti nanti:
  .well-known/assetlinks.json  -> sekarang [] (kosong). Ganti dengan Digital Asset Links asli
                                  (package name + sha256_cert_fingerprints) saat aplikasi dibungkus
                                  sebagai TWA / Android (Bubblewrap / PWABuilder).
  icon-192.png, icon-512.png, icon-maskable-512.png -> ikon sementara (hasil build.py); ganti dengan logo resmi bila ada.
