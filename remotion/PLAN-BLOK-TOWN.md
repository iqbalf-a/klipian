# Rencana animasi dan kamera Blok Town

Tahap 1–4 selesai. Tahap 5–8 menunggu implementasi. Lingkup sesi ini adalah profil `blok-town` dengan tampilan `blocky`.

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

Bangun aktivitas pasar sebelum insiden. Pisahkan jalur pejalan kaki, pedagang dan kendaraan. Tambahkan aktivitas satu per satu dengan acuan pasar Mimpi pada 00:09–00:16. Periksa biaya render dan keterbacaan tokoh utama tiap kali kepadatan bertambah.

Lulus bila aktivitas latar punya tujuan, jalurnya aman, dan anak tetap mudah ditemukan saat kamera bergerak maupun diam.

### 6. Reaksi berantai

Gunakan warga tahap 5. Tentukan siapa yang melihat kejadian, mendengar suara atau baru bereaksi karena melihat orang lain. Bedakan waktu menoleh, berhenti, melindungi diri dan berlari. Bandingkan dengan jembatan Mimpi pada 01:11–01:17.

Lulus bila urutan penyebab dan reaksi bisa diikuti dalam satu gambar lebar, tanpa semua warga bergerak serentak atau berlari di tempat.

### 7. Kontak fisik dan interaksi properti

Uji barang terlepas dari tangan pedagang, ditangkap anak lalu diserahkan kembali. Mulai dari titik pegangan yang tersedia di Avatar15. Uji IK dua ruas bila pergelangan perlu mencapai sasaran tetap. Bandingkan dengan perpindahan sapu di Pintu Rahasia sekitar 01:50. Periksa kembali kontak kaki tahap 2 dan jalur warga tahap 6.

Lulus bila barang tidak meloncat saat berganti tangan, tangan tetap pada pegangan, sendi tidak berbalik mendadak dan benda tidak menembus tubuh. Periksa dari samping dan dekat sebelum, saat, serta sesudah kontak.

### 8. Transisi dan pengujian gabungan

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
