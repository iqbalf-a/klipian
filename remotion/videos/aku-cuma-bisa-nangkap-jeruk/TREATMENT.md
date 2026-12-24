# Di Kota Ini, Aku Cuma Bisa Nangkap Jeruk

Blok Town · Blocky · 33 detik · 30 fps · 9:16

Kurir berseragam garis biru melintas dengan paket di punggung. Anak berjaket hijau menganggap kekuatannya sepele. Penonton melihat tangan anak menangkap jeruk biasa, lalu melihat kedua tangannya menahan jeruk sebesar rumah. Kurir yang tadi melintas mengakhiri masalah dengan minum langsung dari paketnya.

| Detik | Gambar dan ritme |
| --- | --- |
| 0–5 | Kurir melintas di atas anak. Kamera mendekat saat anak mengangkat bahu. |
| 5–9 | Kamera mengikuti pandangan anak ke papan kios. Pedagang memberi isyarat. Pembeli berlindung dan penjaga ikut menunduk. |
| 9–13 | Potong mendekat saat jeruk lepas, tertangkap lalu diserahkan kembali. Beri tekanan pada “bukan yang itu”. |
| 13–19,8 | Anak melompati peti. Pertahankan arah lari ketika berpindah dari pasar ke jembatan. |
| 19,8–23,8 | Wajah menengadah, potong ke buah, tarik lebar sampai telapak menyentuh kulit jeruk. |
| 23,8–26,8 | Lutut meredam beban. Tahan sebentar pada wajah anak sebelum ia sadar tidak bisa menurunkan buah. |
| 26,8–32,2 | Kurir terbang kembali. Sedotan merah putih masuk, buah menyusut, mata anak membesar. Dialog kurir santai. |
| 32,2–33 | Kembali ke lintasan kurir menjelang frame pembuka. |

## Status review

Animatik tanpa audio. Waktu kata di words.json dibagi per adegan untuk membaca takarir. Ganti dengan hasil penyelarasan rekaman sebelum master. Target baca sekitar 2,4 kata per detik, suara kartun tinggi sedikit sengau, artikulasi jelas. Sisakan jeda sebelum “Aku?” dan saat jeruk tertangkap. Pemeriksa generik memperkirakan durasi yang lebih pendek pada 2,9 kata per detik.

## Pemeriksaan

Jalankan dari remotion dengan Node 24. Komposisi terdaftar otomatis dari folder episode.

```sh
node validate.mjs stories/aku-cuma-bisa-nangkap-jeruk.json
node tests/aku-cuma-bisa-nangkap-jeruk.test.ts
npx remotion render src/index.ts video-aku-cuma-bisa-nangkap-jeruk out/aku-cuma-bisa-nangkap-jeruk/review.mp4 --scale=0.5 --gl=swangle --concurrency=2 --muted
```

## Versi 3D dengan outline

Komposisi `Jeruk3D` memakai alur, properti, kamera, serta waktu takarir dari video awal. Komposisi `video-aku-cuma-bisa-nangkap-jeruk` tetap memakai tampilan awal. Kedua render review berdurasi 33 detik, 30 fps, tanpa audio.

Karakter memakai material 3D dan garis bawaan rig R15. Semua adegan berlangsung pada pagi hari. Geometri dan bahan tambahan untuk pasar dan jembatan ada di `edition3d.tsx`. Periksa ekspresi saat serah terima, bayangan di bawah jeruk, serat papan, ubin dan perpindahan cahaya dari pasar ke jembatan.

```sh
npx remotion render src/index.ts Jeruk3D out/jeruk-episode-3d/review.mp4 --scale=0.5 --gl=swangle --concurrency=2 --muted
```

## Pencahayaan lembut

`Jeruk3DSoft` memakai cahaya utama 2,85 dan cahaya tepi 1,68. Cahaya pengisi dan cahaya lingkungan tetap sama agar ekspresi terbaca di bawah jeruk. Material tubuh, rambut, wajah dan properti menyebarkan pantulan lebih lebar. Air tetap memantulkan cahaya lebih tajam dari permukaan padat. Komposisi `Jeruk3D` menyimpan pencahayaan sebelumnya untuk perbandingan.

```sh
npx remotion render src/index.ts Jeruk3DSoft out/jeruk-soft/review.mp4 --scale=0.5 --gl=swangle --concurrency=2 --muted
```
