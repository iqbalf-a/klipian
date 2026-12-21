# Penjaga Lapangan yang Melubangi Rumputnya Sendiri

Studi kamera untuk Sebatang Cerita dengan kit Ricks3. Durasi 13 detik tanpa narasi. Sampel ini terpisah dari katalog video dan tidak mengubah episode lama.

![Jalur kamera dan titik pandang dilihat dari atas](lintasan.svg)

Tiga silinder tanah di meja memberi petunjuk tentang asalnya. Kamera naik dan bergeser ke kanan saat dua daun pintu bergeser. Sudut pandang melebar dari 42° ke 62° sebelum melewati ambang. Lantai teras dan tiang di luar pintu memperjelas perpindahan ruang. Danu tetap di sebelah kanan mesin. Kamera turun mendekati rumput ketika tiga gigi aerator menekan tanah. Jarak antargigi sama dengan jarak antarsampel di meja.

## Pemeriksaan

Dari direktori `remotion` dengan dependensi proyek terpasang dan Node 24, jalankan `node scripts/ricksGate.mjs --check` untuk memeriksa jalur. Gunakan `--stills` untuk delapan gambar. Tanpa opsi, skrip membuat gambar dan video H.264 di `out/ricks3/gate/`. Untuk Studio gunakan `npx remotion studio src/ricks3/gate/entry.tsx`.

Denah di atas memakai koordinat dari `path.ts`. Warna kuning menandai kamera, hijau muda menunjukkan titik pandang. Angka jarak di pemeriksaan menggunakan titik pusat kamera, batas bukaan dan kotak pembatas meja serta proyeksi batas tubuh Danu. Uji ini tidak mendeteksi semua kemungkinan objek yang menghalangi pandangan. Periksa frame 234, 237, 240, 371 dan putar video pada kecepatan 0,5× untuk melihat perubahan perspektif, kontak alat dengan tanah, dan tepi kusen. Tidak ada perpindahan lokasi atau pergantian kamera di frame 237.
