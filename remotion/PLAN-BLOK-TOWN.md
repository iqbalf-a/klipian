# Rencana animasi dan kamera Blok Town

Tahap 1–8 selesai sebagai studi terpisah. Episode produksi tidak dimigrasikan. Lingkup sesi ini adalah profil `blok-town` dengan tampilan `blocky`.

## Cara kerja

Gunakan Level Nol, Pintu Rahasia, dan Mimpi sebagai pembanding. Buat adegan uji terpisah agar hasil episode lama tetap bisa direproduksi. Gunakan satu kejadian di pasar sebagai benang merah. Seorang anak melihat ancaman, berlari, mengerem di depan pedagang, lalu menangkap barang yang terjatuh. Warga sekitar baru menyadari apa yang terjadi. Adegan ini hanya untuk pengujian.

Sebelum tahap pertama, baca panduan bersama, panduan Blocky, panduan kamera dan profil lengkap. Simpan render awal dengan kamera tetap dan kamera cerita. Catat waktu render, versi kode dan frame pembanding. Gunakan 9:16, 30 fps, serta waktu aksi yang sama untuk perbandingan yang tidak menguji tempo.

## Urutan pengerjaan

### 1. Akting karakter

Selesai pada komposisi `BlockyActing` (540 × 960, 30 fps, 108 frame). Papan kios berayun, anak berlindung, lalu pedagang memberi peringatan. Versi kontrol memakai `baseline=true` untuk pergantian pose langsung. Gunakan `side=true` untuk pemeriksaan samping. Kamera depan tetap sama pada kedua versi. Sampel lokal tersedia di `out/acting/`. Jalankan `node tests/blockyActing.test.ts` dari folder Remotion untuk memeriksa urutan reaksi dan posisi kaki pada 216 pose. Aturan teknis diperbarui di bagian 14a panduan Blocky.

Uji anak yang melihat ancaman dan pedagang yang belum menyadarinya. Atur arah pandang, putaran kepala, bahu, tangan dan perubahan tumpuan secara terpisah. Gunakan ekspresi yang tersedia di rig R15 terlebih dahulu. Bandingkan dengan percakapan Level Nol pada 01:28–01:36.

Lulus bila tanpa suara terlihat siapa yang melihat bahaya lebih dulu, ke mana ia melihat dan kapan lawan bicaranya menyadarinya. Pastikan kaki tetap menapak saat tubuh bereaksi.

### 2. Berat dan momentum

Selesai pada komposisi `BlockyMomentum` (540 × 960, 30 fps, 162 frame). Anak mempercepat langkah, berlari, mengerem di depan peti lalu melompatinya. Gunakan `side=true` untuk melihat pijakan terhadap ubin dan `baseline=true` untuk siklus jalan lama dengan lintasan yang sama. Sampel ada di `out/momentum/`. Jalankan `node tests/blockyMomentum.test.ts` dari folder Remotion. Tes memeriksa kontak sepatu, jarak terhadap peti, pengereman, pemulihan setelah mendarat, akses frame acak dan kompatibilitas pose lama. Gerakan ini diuji pada lantai datar. Lihat panduan Blocky bagian 14a.

Hubungkan langkah dengan jarak tempuh. Uji percepatan, pengereman, perpindahan berat dan pemulihan keseimbangan. Bandingkan anak berlari di Level Nol pada 01:43–01:50 dengan benda besar yang jatuh di Mimpi pada 01:57–02:06.

Lulus bila dari samping dengan kamera diam, telapak yang menahan beban tidak bergeser tanpa alasan, langkah berhenti saat laju nol dan tubuh selesai bergerak setelah benturan. Periksa hasil saat memutar maju dan melompat langsung ke frame yang sama.

### 3. Komposisi dan gerakan kamera

Komposisi `BlockyCamera` memakai aksi yang sama selama 234 frame pada 30 fps, format 9:16 dan FOV 46°. Versi `cuts=false` mengikuti pandangan anak ke papan kios dalam satu pengambilan. Versi `cuts=true` memakai lima shot dengan potongan di frame 30, 72, 180 dan 210. Gerakan anak dan pedagang diatur terpisah dari kamera. Sampel lokal ada di `out/camera/`. Jalankan `node tests/blockyCamera.test.ts` dari folder Remotion untuk memeriksa lintasan, arah layar, batas shot serta posisi anak, papan dan peti pada bagian yang relevan. Aturan visual ada di bagian 14f panduan Blocky.

Gunakan aksi tahap 1–2. Buat dua versi dengan lensa 46° sebagai pembanding awal. Versi pertama mengikuti arah pandang anak dalam satu pengambilan. Versi kedua memakai gambar dari balik bahu, lalu sudut rendah untuk memperlihatkan ancaman. Pertahankan arah lari dan patokan ruang. Pelajari jalur kamera stasiun Level Nol pada 00:48–01:36.

Lulus bila sumber bahaya, jarak dan tujuan lari terbaca di layar vertikal. Periksa lintasan lensa dan objek penghalang dari atas. Uji variasi lensa hanya jika ada masalah komposisi yang spesifik.

### 4. Ritme gerak dan jeda kamera

Komposisi `BlockyRhythm` memakai jalur satu pengambilan tahap 3 dengan waktu kamera terpisah dari aksi. Jeda terjadi saat anak menengadah (0,50–0,93 dtk), mengerem (5,36–5,80), mendarat (6,83–7,10) dan tersenyum (7,58–7,80). Getaran opsional saat kontak berlangsung dari 6,80 hingga 7,00 detik. Gunakan `shake=false` untuk membandingkan pendaratan tanpa getaran. Sampel di `out/rhythm/` mencakup perbandingan tahap 3 dan 4 serta pendaratan pada kecepatan ¼×. Jalankan `node tests/blockyCamera.test.ts` dari folder Remotion untuk memeriksa empat versi kamera. Panduan teknis ada di bagian 14f.

Bandingkan jalur kamera tahap 3 dengan versi yang berhenti saat anak sadar, mengikuti larinya, lalu menahan reaksi setelah berhenti. Uji getaran singkat hanya pada benturan. Pertahankan waktu gerak aktor agar efek perubahan kamera bisa dinilai sendiri.

Lulus bila penonton sempat membaca ekspresi dan akibat benturan, arah gerak tetap jelas, serta kamera tidak terus bergetar setelah aksi berakhir.

### 5. Aktivitas lingkungan

Komposisi uji `BlockyMarket` memakai 234 frame, 540 × 960, 30 fps, tanpa suara. Versi `angle="story"` memakai aksi dan kamera `BlockyRhythm` tahap 4 termasuk jeda dan getaran. Pilih `angle="wide"` untuk melihat seluruh kios dari kamera tetap atau `angle="top"` untuk memeriksa pemisahan jalur. Modul [marketActivity.ts](src/blocky/marketActivity.ts) menghitung aktivitas dari detik adegan asli.

| level | Aktivitas kumulatif |
|---|---|
| 0 | Pembanding tahap 4 |
| 1 | Pembeli membawa tas, berhenti di kiri kios pada 2,45 dtk lalu memilih buah |
| 2 | Penjaga di belakang meja memeriksa dua kelompok buah bergantian |
| 3 | Angkot mulai bergerak ke kiri pada 0,86 dtk di belakang kios |

Pada percobaan pertama wajah pembeli berimpit dengan anak di frame 30. Lintasan akhir mendekat dari sisi kios dengan empat langkah. Papan mulai bergerak pada 0,35 dtk dan anak mendarat pada 6,80 dtk seperti tahap 4. Komposisi ini tetap menjadi pembanding tanpa reaksi berantai.

Jalankan `node tests/blockyMarket.test.ts` untuk menguji 234 frame, termasuk akses ulang frame 49 setelah frame 233 dan 0. Pemeriksaan mencakup batas tubuh dan tas, tinggi tangan terhadap meja dan buah, jalur angkot, serta garis pandang ke pusat papan, peti, tubuh dan kepala anak. Jarak terkecil dari batas jalur yang diukur sekitar 0,277 unit. Tes hanya memeriksa sampel per frame dan titik sasaran. Periksa juga tepi siluet di render.

**Sampel dan biaya render.** Di `out/market/` tersedia `before.mp4`, `market.mp4`, `comparison.mp4` (kiri tahap 4, kanan tahap 5), `wide.mp4` dan `top.png` (frame 50). Periksa frame 30 saat anak menengadah, 80–91 saat jalan di belakang kios terlihat, 162 saat mengerem dan 204 saat mendarat. Sekitar frame 97 pembeli lewat di belakang siluet anak. Posisi kamera lebar dipilih dari kanan untuk memisahkan penjaga dari pedagang depan.

Pengukuran cloud dari basis `7043b64` menggunakan Chromium dengan SwiftShader, dua pekerja, H.264 dan tanpa suara. Untuk membandingkan kepadatan, render ulang frame 80–91 berurutan pada kamera cerita dengan setelan sama. Waktu untuk level 0 hingga 3 berturut-turut 24,6 / 25,2 / 27,8 / 25,5 detik termasuk pembukaan peramban, di luar bundling. Satu pengukuran pendek per level belum cukup untuk menyimpulkan biaya per warga. Render penuh tahap 4 dan 5 masing-masing 265,6 dan 230,6 detik dengan beban CPU berbeda. Perbandingan 12 frame level 3 yang dimulai langsung dari frame 80 terhadap potongan render penuh menghasilkan SSIM 0,988 setelah kompresi.

Untuk mengulang dari folder Remotion, gunakan `npx remotion render src/index.ts BlockyMarket out/market/market.mp4 --gl=swangle --concurrency=2 --muted`. Di cloud ini tambahkan `--browser-executable=/workspace/.klipian-tools/chromium`. Untuk kamera lain ganti nama keluaran dan tambahkan `--props='{"level":3,"angle":"wide"}'` atau pilih `top`. Aturan teknis ada di bagian 14t panduan Blocky.

Bangun aktivitas pasar sebelum insiden. Pisahkan jalur pejalan kaki, pedagang dan kendaraan. Tambahkan aktivitas satu per satu dengan acuan pasar Mimpi pada 00:09–00:16. Periksa biaya render dan keterbacaan tokoh utama tiap kali kepadatan bertambah.

Lulus bila aktivitas latar punya tujuan, jalurnya aman, dan anak tetap mudah ditemukan saat kamera bergerak maupun diam.

### 6. Reaksi berantai

Komposisi terpisah `BlockyReaction` memakai warga, lintasan angkot, kamera dan durasi tahap 5 (234 frame, 30 fps). Versi utama `angle="wide"` menahan kamera di kanan selama 7,8 detik. Pilih `story` untuk mengikuti anak atau `top` untuk memeriksa jalur. Urutan [marketReaction.ts](src/blocky/marketReaction.ts) memakai waktu adegan. Semua pemicu visual agar urutan dapat diperiksa tanpa suara.

| Detik | Pemicu dan respons |
|---|---|
| 0,35–1,70 | Papan berayun. Anak bereaksi pada 0,49 dtk. Pedagang menyadari bahaya pada 1,10 dtk lalu mengangkat tangan. |
| 1,70–2,53 | Pembeli melihat peringatan, menengadah, berhenti di kios dan mengangkat lengan kiri. Tas tetap di tangan kanan. |
| 2,65–3,96 | Penjaga melihat pembeli berlindung, lalu mengikuti arah pandangnya ke papan. Pembeli mundur empat langkah mulai 2,68 dtk. Penjaga merunduk dan menutup kepala mulai 3,42 dtk. |
| 4,49–7,50 | Penjaga mengintip lagi. Kedua warga mengikuti anak dan tersenyum bergantian setelah pendaratan. |

Sampel di `out/reaction/` mencakup `wide.mp4`, `story.mp4` `comparison.mp4` (tahap 5 di kiri), `slow.mp4` (potongan frame 30–167, ½×) dan `sequence.png` (frame 49, 76, 105, 120). Jalankan `node tests/blockyMarket.test.ts` untuk kedua komposisi. Periksa pemicu, pijakan saat berhenti, lintasan mundur, tas, jarak terhadap meja dan angkot, pandangan kamera dan pengulangan frame 101. Jarak minimum yang terukur pada batas jalur tahap 6 sekitar 0,199 unit. Pada kamera lebar, anak sempat melintas di depan pembeli yang sedang mundur. Lihat gerak tangan pembeli sebelum keduanya berpapasan. Aturan gerak ada di bagian 14t panduan Blocky.

Gunakan warga tahap 5. Tentukan siapa yang melihat kejadian, mendengar suara atau baru bereaksi karena melihat orang lain. Bedakan waktu menoleh, berhenti, melindungi diri dan berlari. Bandingkan dengan jembatan Mimpi pada 01:11–01:17.

Lulus bila urutan penyebab dan reaksi bisa diikuti dalam satu gambar lebar, tanpa semua warga bergerak serentak atau berlari di tempat.

### 7. Kontak fisik dan interaksi properti

Komposisi `BlockyContact` adalah sisipan uji 120 frame pada 30 fps, 540 × 960. Anak dan pedagang ditempatkan dalam jangkauan satu sama lain. Warga dan angkot memakai waktu tahap 6 mulai dari 3,8 detik. Kamera `story` memperlihatkan postur dan pijakan, `close` berfokus pada tangan dan `side` memeriksa kedalaman. Lari dan lompatan lama tetap di komposisi asal. Penyambungan adegan menunggu tahap 8.

| Frame | Kontak jeruk |
|---|---|
| 0–24 | Tangan kanan pedagang membawa jeruk ke depan sampai lepas. |
| 25–35 | Jeruk jatuh bebas menuju tangan kiri anak. |
| 36–42 | Anak menangkap jeruk dan menurunkan lengan untuk meredam gerak jatuh. |
| 43–77 | Anak menyodorkan kembali jeruk. |
| 78–85 | Kedua tangan menyentuh permukaan jeruk pada sisi berbeda. |
| 86–119 | Anak menarik tangan dan pedagang membawa jeruk mendekat. |

Lihat [marketContact.ts](src/blocky/marketContact.ts) dan bagian **Clearance and contact** di panduan Blocky. Jalankan `node tests/blockyContact.test.ts` dari folder Remotion. Tes memeriksa titik pegangan R15, posisi kaki, jatuh bebas, batas perubahan sudut sendi, jarak terhadap warga dan pengulangan frame 81. Pemeriksaan geometri memakai simpul model tiap frame dan bola pembatas jeruk. Daun hias dan benturan di antara dua frame tidak dihitung.

Sampel lokal di `out/contact/` mencakup `main.mp4` (kamera cerita akhir), `close.mp4`, `side.mp4` dan `slow.mp4` (dua sudut pada ½×). Render ulang dengan `npx remotion render src/index.ts BlockyContact out/contact/main.mp4 --gl=swangle --concurrency=2 --muted`. Gunakan opsi peramban cloud yang sama dengan tahap 5. Untuk sudut lain ganti nama keluaran dan tambahkan `--props='{"angle":"side"}'` atau pilih `close`.

Uji barang terlepas dari tangan pedagang, ditangkap anak lalu diserahkan kembali. Mulai dari titik pegangan yang tersedia di Avatar15. Uji IK dua ruas bila pergelangan perlu mencapai sasaran tetap. Bandingkan dengan perpindahan sapu di Pintu Rahasia sekitar 01:50. Periksa kembali kontak kaki tahap 2 dan jalur warga tahap 6.

Lulus bila barang tidak meloncat saat berganti tangan, tangan tetap pada pegangan, sendi tidak berbalik mendadak dan benda tidak menembus tubuh. Periksa dari samping dan dekat sebelum, saat, serta sesudah kontak.

### 8. Transisi dan pengujian gabungan

**Hasil uji.** `BlockyJourney` menyatukan 444 frame pada 30 fps, 540 × 960 (14,8 detik). Anak berhenti di kios pada frame 119. Jeruk lepas pada 143, ditangkap pada 155 dan dipegang bersama pada 197–204. Pedagang memakai tangan kosong untuk memperingatkan anak. Anak kembali bergerak pada 239, mendarat pada 323, lalu mencapai jembatan pada 382. Waktu warga berjalan terus selama interaksi.

| Opsi cut | Temuan pada frame 382 |
|---|---|
| direct | Jembatan langsung terlihat utuh, ukuran anak tiba-tiba mengecil. |
| post | Tiang merah menutup perpindahan lokasi sekaligus menyembunyikan sebagian langkah. |
| match (pilihan) | Anak tetap di posisi dan skala layar yang sama. Kamera melebar selama 35 frame hingga sungai dan jalur jembatan terlihat. Pagar depan sempat menutupi sepatu. |

Sampel di `out/journey/` meliputi `journey.mp4` dengan efek suara, `match.mp4` tanpa suara, `comparison.mp4` (frame 355–431, normal lalu ½×), `baseline.mp4` (tahap 4 dan 8 dengan sisipan dilewati untuk menyelaraskan lompatan), dan `legacy.jpg`. Tiga sampel lama ialah Level Nol 51 dtk, Pintu Rahasia 39 dtk dan Mimpi 73 dtk. Ketiga tes episode lulus 139 pemeriksaan. Lihat bagian 14f untuk aturan visual.

Dari folder Remotion jalankan `node tests/blockyJourney.test.ts`. Render dengan `npx remotion render src/index.ts BlockyJourney out/journey/match.mp4 --gl=swangle --concurrency=2 --muted` dan opsi peramban cloud tahap 5 bila perlu. Untuk pembanding tambahkan `--props='{"cut":"direct"}' --frames=355-431` atau pilih `post` dengan nama keluaran berbeda. Jalankan `node sfx/blockyJourney.mjs` lalu `ffmpeg -i out/journey/match.mp4 -i out/journey/sound.wav -c:v copy -c:a aac -b:a 160k -movflags +faststart out/journey/journey.mp4`.

Sambungkan pasar ke lokasi kedua. Bandingkan potongan langsung dengan dua alternatif, yaitu objek yang menutup lensa dan potongan yang menyambung arah gerak. Gunakan perpindahan antar lantai di Pintu Rahasia pada 00:31–00:53 sebagai referensi orientasi ruang.

Lulus bila penonton mengenali lokasi baru, subjek dan arah gerak tanpa tersesat. Pilih versi yang paling jelas. Render rangkaian lengkap, cek sekali tanpa suara dan sekali dengan suara, lalu bandingkan dengan versi awal dan uji ulang sampel tiga episode lama.

## Hasil setiap tahap

- Simpan cuplikan sebelum dan sesudah, frame kontak atau perubahan arah yang relevan, hasil pemeriksaan teknis dan catatan kekurangan. Perbaiki kegagalan sebelum memakai hasilnya di tahap berikutnya.
- Jaga perilaku lama saat fitur baru tidak dipakai. Periksa tipe, pengujian terkait dan konsistensi hasil render pada frame yang sama.
- Catat perubahan aturan yang sudah terbukti bersama implementasinya. Perbarui aturan yang ada bila memungkinkan.

## Penempatan aturan

- [DESIGN-blocky.md](DESIGN-blocky.md) memuat aturan visual dan teknis Blocky, termasuk akting, gerak tubuh, kamera, kontak, lingkungan, transisi dan validasi.
- [profiles/blok-town.md](profiles/blok-town.md) memuat keputusan editorial khusus Blok Town, termasuk cerita, suara, tempo narasi, jeda komedi dan dampak yang diinginkan pada penonton.
- Jika satu perubahan memengaruhi keduanya, pisahkan alasannya sesuai tanggung jawab masing-masing. Detail sekali pakai tetap di episode terkait. Dokumen rencana ini hanya melacak pekerjaan.
