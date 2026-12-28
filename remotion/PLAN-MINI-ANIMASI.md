# Rencana peningkatan animasi mini

28 Desember 2026 · Hasil audit awal. Kesembilan temuan kini diterapkan di [DESIGN-mini.md](DESIGN-mini.md) dan [episode bakso](videos/niatnya-cuma-mau-beli-bakso/TREATMENT.md).

Prioritas pertama adalah membuat penonton melihat **siapa yang mengerjakan sesuatu, kapan benda menyentuh atau lepas, dan apa akibatnya**. Pertahankan bentuk pekerja, sendi kaku, tangan penjepit dan mandor berhelm putih sesuai [profil Kuli Mini](profiles/kuli-mini.md). Waktu dan nomor frame di bawah merujuk ke versi sebelum revisi.

## Dasar penilaian

Saya meninjau render kedua *Niatnya Cuma Mau Beli Bakso, Kok Malah Jadi Begini* pada 1080 × 1920, 30 fps, 3.047 frame, durasi 101,57 detik. Nomor frame dimulai dari 0. Saya melihat sampel tiap detik, memperbesar bagian penting, lalu membandingkan frame berurutan dengan [adegan](videos/niatnya-cuma-mau-beli-bakso/scene.ts), [waktu kata](videos/niatnya-cuma-mau-beli-bakso/words.json), [waktu aksi](videos/niatnya-cuma-mau-beli-bakso/jam.ts) dan [gerak pekerja](src/mini/tukang.ts). Penilaian ini mencakup gambar dan tanda waktu di kode. Saya belum menilai audio lewat pemutaran penuh atau mengukur respons penonton.

**Yang sudah kuat.** Sudut memanjang jalan memperlihatkan puntiran dengan jelas pada 73,8–75,5 detik. Tampak samping berikutnya memperlihatkan pelat lepas dan rangka segitiga mengisi tempatnya pada 81–83 detik. Pertahankan pilihan sudut berdasarkan perubahan yang perlu terlihat. Kamera yang mundur untuk memperlihatkan hasil akhir juga bekerja baik. Gambar awal dan akhir cocok, dengan PSNR 46,28 dB di atas area caption sesuai cara ukur B29.

## Prioritas 1 — Kontak dan sebab akibat

| Bukti dari render | Penyebab di kode | Usulan untuk panduan dan cara mengujinya |
|---|---|---|
| **Papan jatuh, 9,40–10,73 dtk.** Kayu sudah sebagian terendam pada 10,03. Mulai frame 302 kayu tak terlihat. Percikan pertama baru muncul di frame 321, selisih 19 frame atau 0,63 detik. | Di `scene.ts` gerak jatuh dihitung dari `SNAP`. Percikan dan bunyi menggunakan `HITS` terpisah. Saat pusat papan mencapai air, sudutnya langsung berubah. | **§16e, i, k.** Tentukan satu waktu dan titik benturan. Sesuaikan lintasan sampai ujung benda menyentuh permukaan saat itu. Mulai respons air, debu atau material lain dan bunyi benturan pada frame kontak. Teruskan rotasi hingga benda stabil. Periksa ujung benda, titik efek dan awal bunyi pada frame yang sama. |
| **Pekerja mendarat, 26,47–26,50 dtk.** Tanpa potongan kamera, pusat area biru celana berpindah dari x≈746 ke x≈1.020 dalam satu frame. Pada dua langkah di sebelahnya perpindahan horizontal sekitar 13 dan 11 px. | Di `scene.ts`, cabang `t < LANDED` mengikuti layangan. Saat kondisi berakhir, posisi kembali ke lintasan di darat yang titik awalnya berbeda. | **§16c, k.** Saat penopang berubah, samakan posisi akhir lintasan pertama dan awal lintasan berikutnya dalam koordinat dunia. Perlihatkan kaki menyentuh tanah, badan menerima beban, lalu tangan lepas. Bandingkan frame sebelum, saat dan sesudah pergantian. Gunakan perpindahan antarframe di sekitarnya sebagai pembanding. |
| **Menarik tali, 26,90–28,27 dtk.** Ujung benang lalu tali terlihat di atas tangan pekerja. Pada 28,33 ia sudah merayakan ketika kabel hitam belum tiba di ujung. | Ujung bentang `span()` berada pada tinggi tetap. Pose `pull` mengayun sendiri. Peralihan ke `cheer` juga punya waktu sendiri. | **§16c, e.** Gunakan satu titik genggam untuk tangan dan ujung benda selama tarikan. Bila jangkauan kurang, ubah pijakan atau tinggi pegangan. Pertahankan ukuran lengan. Periksa jarak tangan dan pegangan sepanjang gerak serta urutan tarik, tiba, lepas, reaksi. |
| **Mandor duduk, 74,47–75,33 dtk.** Pada frame 2235 kedua kaki berputar ke depan sekaligus. Ada ruang antara tubuh dan jalan yang bergoyang. | Di `tukang.ts`, pose `sit` memutar kaki sekitar 86° sementara tinggi pinggul tetap. `scene.ts` masih menempatkan pangkal figur di tinggi pijakan berdiri. | **§16c.** Saat duduk, pindahkan tumpuan dari telapak ke bagian bawah pinggul. Turunkan tubuh sambil memutar kaki lurus. Ikuti kemiringan permukaan di titik duduk. Uji dari samping saat permukaan datar dan di kedua puncak kemiringan. |

## Prioritas 2 — Keterbacaan dan bobot gerakan

| Bukti dari render | Usulan untuk panduan | Tanda berhasil |
|---|---|---|
| **25,50–26,28 dtk.** Setelah pindah sudut, layar memperlihatkan tebing dan pohon pada awal “Benangnya”. Saat “narik” pertama, layangan baru masuk. Peralihan benang ke tali mulai dihitung pada 26,90. | **§16g, k.** Tandai kata kerja beserta bagian benda yang harus terlihat. Bawa titik aksi masuk sebelum kata itu. Bila gerak melintasi dua sudut, pertahankan arah gerak dan perlihatkan sambungannya. | Pada sampel di awal kata kerja, penonton bisa menunjuk benda yang menarik dan benda yang ditarik. Periksa dengan caption tertutup. |
| **36,90–37,80 dtk.** Kabel depan menutupi wajah pekerja tengah saat papan menyentuh air. Beberapa tetes putih tampak sebesar kepala pekerja. | **§16f, g.** Pilih pekerja yang reaksinya penting. Geser tinggi atau sisi kamera hingga wajah dan titik benturan terbaca bersamaan. Sesuaikan ukuran partikel dengan skala shot. | Pada tampilan selebar 200 px, ekspresi utama dan penyebabnya tetap terbaca sejak sebelum benturan sampai reaksi selesai. |
| **86,50–89,39 dtk.** Mandor berlari sambil diikuti kamera. Badan mempercepat dan memperlambat gerak, sedangkan ayunan kaki di `poseOf` tetap tiga siklus per detik. Ini berisiko membuat langkah tampak meluncur. | **§16c.** Kaitkan fase langkah dengan jarak yang ditempuh. Saat menapak, pertahankan titik telapak terhadap lantai yang menopangnya. Jika jarak terlalu jauh untuk langkah wajar, ringkas lintasan lewat potongan kamera. | Tinjau saat mulai, kecepatan puncak dan pengereman dengan kamera diam serta kamera cerita. Bandingkan kaki dengan tanda di lantai selama fase menapak. |
| **96,97–97,00 dtk.** Mandor sudah berbalik. Kedua tangan beralih dari bawah ke atas dalam satu frame. Kejutan terbaca, tetapi pose antara hilang. | **§16c.** Coba gerak singkat dari bahu dengan sendi tetap kaku. Pisahkan momen melihat, tersentak dan menahan pose. Untuk kerja kelompok, bedakan reaksi orang terdekat dan pengikutnya sesuai penyebab. | Bandingkan versi langsung dengan versi 2–4 frame peralihan pada ukuran ponsel, kecepatan normal. Pertahankan hentakan langsung bila leluconnya lebih jelas. Durasi ini usulan uji. |

## Prioritas 3 — Perubahan kecil yang harus terlihat

**§16a, d, f.** [Rencana episode](videos/niatnya-cuma-mau-beli-bakso/TREATMENT.md) menyebut antrean memanjang dan mangkuk berkurang. Jumlah pengantre memang bertambah menurut waktu di `scene.ts`, tetapi [tumpukan mangkuk](videos/niatnya-cuma-mau-beli-bakso/rinci.ts) tetap. Setelah kamera menjauh, pertambahan antrean sulit dibandingkan. Pada [contoh es batu](videos/niatnya-cuma-jaga-es-batu/scene.ts), ukuran es berubah bertahap dan kamera kembali mendekat.

Usulan saya untuk video baru adalah memilih satu perubahan yang mudah dibandingkan. Catat kondisinya di awal, saat masalah membesar dan menjelang hasil akhir. Pakai patokan ukuran yang sama atau kembali sebentar ke sudut yang sama bila objek mengecil di gambar lebar. Uji dengan mengurutkan tiga gambar tanpa suara dan caption. Bila urutannya sulit ditebak, perjelas perubahan atau sudutnya.

## Urutan penerapan ke panduan

1. **Perjelas aturan yang sudah ada.** Gabungkan usulan prioritas 1 ke §16c, e, i, k. B71f, B72 dan B135 sudah meminta kontak yang terukur. Tambahkan cara memeriksanya pada figur kaku dan penopang bergerak. Pertahankan aturan lama tentang bentuk karakter, tipografi dan loop.
2. **Uji gerak yang masih berupa pilihan artistik.** Gunakan adegan uji terpisah atau cuplikan topik baru. Bandingkan dengan kamera dan waktu narasi yang sama. Nilai satu perubahan per percobaan. Masukkan hasil yang jelas memperbaiki keterbacaan ke §16c, f, g dan petunjuk perubahan objek ke §16a, d. Jika perlu dukungan kode, uji secara terpisah tanpa mengubah hasil episode yang sudah disetujui.
3. **Perbarui §16k langkah 7 dan daftar pemeriksaan.** Tetap gunakan sampel tiap detik untuk alur. Tambahkan pemeriksaan di bawah untuk kejadian cepat. Saat diterapkan, perbarui baris topik terkait dan catat perubahan panduan di [riwayat aturan](docs/RULE-LOG.md). Simpan waktu dan contoh spesifik episode di dokumen ini.

### Usulan daftar pemeriksaan untuk video baru

- [ ] Pada kata aksi, objek, tangan atau tumpuan yang menjelaskan gerak terlihat di ukuran ponsel.
- [ ] Untuk setiap benturan, pendaratan, perpindahan pegangan atau perubahan tumpuan, buka urutan tiap frame dari 0,2 detik sebelum hingga 0,2 detik sesudahnya. Perpanjang sampai gerak stabil. Periksa juga kedua sisi potongan kamera.
- [ ] Saat kontak berlangsung, titik genggam atau tumpuan tetap bertemu. Saat benturan, respons benda dan bunyi dimulai bersama. Periksa bunyi dengan mendengarkan hasil render.
- [ ] Cek siluet reaksi utama saat gerakan paling ekstrem, termasuk saat ada kabel, tiang, partikel dan caption.
- [ ] Bandingkan keadaan objek yang terancam di awal, tengah dan menjelang akhir. Putar aksi sekali tanpa suara, lalu dengan suara pada kecepatan normal. Catat waktu dan hasil pemeriksaan.
