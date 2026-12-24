# Uji tampilan 3D jeruk

Entri Remotion khusus sampel. Tidak diimpor oleh komposisi episode. Kamera dan gerak lempar-tangkap sama untuk ketiga variasi. A memakai cahaya pagi dan permukaan mengilap, B cahaya sore dan permukaan lebih kesat, C lampu malam dengan tepi biru.

Dari direktori remotion, jalankan perintah berikut. Tambahkan opsi peramban sesuai lingkungan bila diperlukan.

```sh
npx remotion render videos/aku-cuma-bisa-nangkap-jeruk/samples/index.tsx Samples out/jeruk-3d/frames --sequence --image-format=png --gl=swangle --concurrency=1
npx remotion render videos/aku-cuma-bisa-nangkap-jeruk/samples/index.tsx Motion out/jeruk-3d/motion.mp4 --muted --gl=swangle --concurrency=1
```

Samples memuat tiga gambar 720 × 1280 pada pose yang sama. Motion memuat tiga pengambilan 90 frame berurutan pada 30 fps. Gambar latar dan karakter dirender terpisah. Efek kabur menggunakan dua lapisan, sehingga objek yang berpindah melintasi bidang fokus perlu diuji lagi sebelum penerapan pada episode.

## Lingkungan pagi

Entri lingkungan memakai dua set mandiri. Kamera pertama memperlihatkan rumah dan halaman, kamera kedua turun ke jalur batu, kamera ketiga mendekati ubin teras, lalu kamera keempat menyusuri jalan kota. Satu pengambilan berlangsung 72 frame. Tekstur, bentuk, cahaya dan pantulan dibuat di Three.js. Bayangan matahari disimpan pada set rumah yang diam dan diperbarui setiap frame di jalan untuk mengikuti angkot.

```sh
npx remotion render videos/aku-cuma-bisa-nangkap-jeruk/samples/lingkungan.tsx Ground out/blok-lingkungan/frames --sequence --image-format=png --gl=swangle --concurrency=1
npx remotion render videos/aku-cuma-bisa-nangkap-jeruk/samples/lingkungan.tsx Walk out/blok-lingkungan/motion.mp4 --muted --gl=swangle --concurrency=1
```

Ground memuat empat gambar 720 × 1280. Walk memuat 288 frame pada 450 × 800, 30 fps. Keduanya khusus review lingkungan tanpa karakter dan teks.

## Perbandingan pada frame yang sama

Gunakan komposisi Toon dan ToonWalk dari entri sampel untuk merender ulang sisi kartun. Sisi kanan memakai video Motion dan Walk yang sudah dirender. Seluruh pengambilan memakai 450 × 800 pada 30 fps tanpa teks di dalam gambar.

```sh
mkdir -p out/blok-banding
npx remotion render videos/aku-cuma-bisa-nangkap-jeruk/samples/index.tsx Toon out/blok-banding/Toon.mp4 --muted --gl=swangle --concurrency=1
npx remotion render videos/aku-cuma-bisa-nangkap-jeruk/samples/lingkungan.tsx ToonWalk out/blok-banding/ToonWalk.mp4 --muted --gl=swangle --concurrency=1
bash videos/aku-cuma-bisa-nangkap-jeruk/samples/banding.sh
```

Karakter memakai pose dan kamera yang sama setiap 90 frame. Sisi kartun memakai material bawaan avatar, garis tepi, dan lampu jembatan episode. Putar ulang sisi ini tiga kali untuk dibandingkan dengan pagi, sore dan malam. Latar baru juga memakai efek kabur. Untuk lingkungan, ToonWalk menggunakan tata letak sampel, geometri bersudut, bahan datar dan warna cahaya segar. Kedua sisi memakai waktu kamera dan kendaraan yang sama sepanjang 288 frame.

## Garis tepi pada karakter 3D

MotionInk menggunakan garis bawaan rig R15 pada karakter. Material 3D, tekstur, kamera, properti, latar, dan tiga suasana cahaya mengikuti Motion. Kedua komposisi memakai waktu yang sama. Periksa garis di rambut, tali jaket, dan siku saat jeruk melintas di dekat tangan.

```sh
mkdir -p out/jeruk-outline
npx remotion render videos/aku-cuma-bisa-nangkap-jeruk/samples/index.tsx MotionInk out/jeruk-outline/motion.mp4 --muted --gl=swangle --concurrency=1
```
