# Handover Sebatang Cerita (ricks) · 24 Desember 2026

Fokus: **pengambilan kamera, karakter yang ekspresif, dan karakter yang bereaksi.** Jalur berkas relatif terhadap `remotion/`.

Tanda di dokumen ini: **[aturan]** sudah berlaku di repo. **[usulan]** saran dari sesi handover, belum disetujui ian.

## 1. Baca dulu, urut

1. [DESIGN.md](DESIGN.md) dan [DESIGN-ricks.md](DESIGN-ricks.md), penuh. Untuk kamera: bagian 13 e, e2, "Camera variety review", dan aturan pintu (doorway). Untuk akting: 13 c, 13 d, B96, B97, B116, B153, B160.
2. [Profil Sebatang Cerita](profiles/sebatang-cerita.md): topik, hook, tempo, dan aturan 13 sampai 16.
3. `cast.ts` dan `world.tsx` dari dua episode acuan di bawah.

| Episode | Tiru | Jangan tiru |
|---|---|---|
| [Penjaga Lapangan](videos/penjaga-lapangan-yang-melubang/) (acuan resmi) | set cerah, siluet tokoh, perpindahan lewat pintu | kameranya: 95 % shot berupa dorongan lurus ke depan |
| [Petani Stroberi](videos/petani-stroberi-yang-sengaja-m/) (revisi kamera 23 Des) | variasi kamera: 0 % dorongan lurus | wajah: lebih dari separuh waktunya datar |

Persetujuan ian untuk revisi stroberi tidak tercatat di repo. Tanyakan sebelum menyebutnya acuan resmi.

## 2. Kondisi sekarang, diukur

`node scripts/ricks3Review.mts <slug>` (tanpa render):

| | Lapangan | Stroberi | Tukang Roti |
|---|---:|---:|---:|
| Pengambilan (take), rata-rata detik | 39, 1,5 dtk | 61, 1,5 dtk | 43, 1,6 dtk |
| Dorongan lurus sederhana (batas 30 %) | **95 %** | 0 % | 5 % |
| Shot diam total | 0 | 2 | 0 |
| Wajah besar di layar (kepala 20 % lebar ke atas) | 23,0 dtk | 42,4 dtk | 41,3 dtk |
| dari itu, wajah `neutral` | 38 % | **69 %** | 47 % |
| dari itu, `laugh` + `surprise` | 30 % | 14 % | 13 % |

Angka wajah ini hanya membaca mimik, bukan gestur badan, dan posisi kepalanya perkiraan. Pakai untuk membandingkan, bukan sebagai kelulusan.

**Tiga akar masalah**

1. **Kosakata mimik terlalu sedikit.** Beat `face` hanya menerima `neutral`, `focus`, `talk`, `laugh`, `surprise` (`FACE` di [rig.ts](src/ricks3/rig.ts)). Tidak ada ragu, sombong, cemas, marah, malu, menyesal, atau bangga. Padahal `Face` di [draw.ts](src/ricks3/draw.ts) sudah mendukung alis kiri dan kanan berbeda, kelopak, arah mata, senyum miring, dan keringat.
2. **Kembali datar terlalu cepat.** Tanpa beat `face`, `talk`, atau `operate`, wajah otomatis `neutral`. Pendengar jadi datar saat lawannya sedang kaget atau mengejek.
3. **Kamera tidak selalu ada saat reaksi terjadi.** Contoh di stroberi detik 42,8: narasi "Wira berteriak", tetapi close-up menunjukkan mulut tertutup, karena mulut baru bergerak di kutipannya.

## 3. Karakter ekspresif

### Mimik baru [usulan]

Semua resep ini sudah digambar dengan kit asli dan terbaca jelas pada lembar contoh. Belum diuji dalam gerak. Nilai yang tidak disebut mengikuti `base()`; `alis` = `{ angle, lift }`, sudut positif berarti ujung dalam turun.

| Nama | Untuk | Alis kiri / kanan | Mata | Mulut | Lain |
|---|---|---|---|---|---|
| `smug` | mengejek, merasa menang | -4, 0.02 / -14, 0.09 | lid 0.42, look x 0.5 | `smirk`, x 0.06, tilt -8 | kepala -5 |
| `doubt` | tidak percaya | 13, -0.02 / -14, 0.09 | kiri `bar` lid 0.45, look x 0.6 | `line`, x 0.06, tilt 9 | kepala 6 |
| `worried` | takut gagal | -20, 0.05 keduanya | look y 0.3 | `E` | keringat |
| `angry` | membentak | 22, -0.03 keduanya | lid 0.2 | `shout` | mulut melewati dagu di lembar uji: perkecil, atau pakai `talk` |
| `sheepish` | ketahuan salah | -18, 0.05 keduanya | lid 0.15, look -0.7, 0.5 | `smirk`, x 0.02, tilt -4 | kepala 7, keringat |
| `regret` | kalah, menyesal | -22, 0.03 keduanya | lid 0.4, look y 0.8 | `line`, tilt -6 | kepala 5 |
| `proud` | terbukti benar | -8, 0.05 keduanya | `arc` | `smirk`, x 0.03, tilt -5 | kepala -5 |

Yang harus diubah supaya jalan:

- `FACE` di `rig.ts`, lalu tipe beat `face` dan komentarnya di [act.ts](src/ricks3/act.ts).
- `actor()` di `act.ts` menimpa `f.look` dan `f.tilt` setelah mimik dipilih. **Tambahkan** nilai mimik ke hasilnya. Kalau tidak, lirikan dan kepala miring di tabel hilang.
- `talk` menimpa kedua alis. Orang yang marah sambil bicara akan kehilangan alis marahnya. Pertahankan alis mimik bila ada beat `face` yang aktif.
- Untuk dua beat `face` yang bertumpuk, yang **pertama** di daftar yang menang. Jangan tumpang tindih.
- Mimik berganti dalam satu frame. Alis, kelopak, dan arah mata bisa dihaluskan 3 sampai 4 frame. Bentuk mata dan mulut boleh langsung berganti.
- Lima mimik lama jangan diubah, supaya video lama tetap sama. Perbarui `scripts/ricks3KitCheck.mts`.

### Akting badan

- **[aturan]** Setiap kalimat memberi seseorang satu beat akting. Gestur besar, tangan mengerjakan sesuatu, dan mimik berubah minimal sekali per beat.
- **[aturan]** Mulut bergerak hanya pada kutipan tokoh, bukan pada kata narator.
- **[aturan]** Tidak ada goyangan tanpa beat. Kaku diobati dengan akting, bukan getaran.
- **[aturan]** Badan condong paling banyak 8 derajat. Tangan tidak menyilang dada atau menembus benda.
- **[usulan]** Beri tiap tokoh satu sifat yang terlihat, lalu bedakan `tempo`-nya. Contoh: si pengejek cepat dan lebar (0,85), si ahli tenang dan hemat (1,15).
- **[usulan]** Simpan gestur terbesar untuk titik balik. Kalau semua kalimat memakai `hop`, titik baliknya tidak terasa.

## 4. Karakter yang bereaksi [usulan]

**Satu reaksi = pemicu, jeda, mimik, badan, tahan.**

| Langkah | Waktu dari pemicu | Isi |
|---|---|---|
| Pemicu | 0 | benda berubah, atau kata kunci kutipan selesai |
| Mata dulu | +0,1 dtk | `glance` atau `attend` ke pemicunya |
| Mimik | +0,2 dtk | satu mimik yang jelas |
| Badan | +0,3 dtk | `hop`, `point`, `lean`, `stance`, atau `body: "fall"` |
| Tahan | 0,7 sampai 1,2 dtk | tidak ada beat lain di orang itu |

1. **Pendengar selalu punya mimik.** Untuk setiap kutipan, tulis dua baris: mimik yang bicara dan mimik yang mendengar.
2. **Reaksi menjawab benda.** Urutan shot: perubahan pada benda, lalu wajah yang melihatnya. Perlihatkan bendanya dulu, supaya penonton tahu penyebabnya.
3. **Dua tokoh bereaksi berbeda** pada kejadian yang sama, dengan selisih 0,15 sampai 0,3 detik.
4. **Mimik si pengejek berubah sepanjang cerita:** `laugh`, `smug`, `doubt`, `surprise`, `sheepish`. Perubahan ini membuat penonton merasa kalah-menangnya tanpa suara.
5. **Orang latar** boleh ikut menoleh saat titik balik, satu atau dua orang saja.
6. **Tanda anime** (`Sweat`, `AngerMark`, `Question`, `Gloom` di [hyper.tsx](src/ricks3/hyper.tsx)) paling banyak dua kali per video, menguatkan mimik yang sudah terbaca. Jangan digabung dengan keringat bawaan wajah.

Sebelum menulis `cast.ts`, isi tabel ini di `TREATMENT.md`: kata pemicu, siapa, mimik, badan, lawan mainnya bagaimana, shot yang menangkapnya.

## 5. Kamera

### Yang sudah wajib [aturan]

- Satu shot untuk satu hal yang disebut suara, mulai paling lambat 0,3 detik dari katanya. Setiap shot punya `target`.
- Minimal 60 % shot bergerak, paling cepat 0,9 m/dtk, minimal dua jenis `ease`, tanpa kamera miring.
- Tidak ada tiga shot berturut-turut dengan ukuran sama. Ada satu shot dari atas, satu aerial, satu sudut rendah.
- Dorongan lurus sederhana paling banyak 30 % dari shot cerita, dan minimal enam teknik berbeda per episode.
- Orang adalah kartu datar: close dan medium tidak lebih curam dari 30 derajat; wajah close-up sebaiknya dalam 20 derajat dari mendatar.
- Shot pertama dan terakhir sama (loop). Takarir ada di 70,8 % tinggi frame: jangan tutup wajah, tangan, atau benda utama.

**Hati-hati:** tabel "Current spec by topic" masih menyebut B67 (35 % shot diam). Untuk ricks3, bagian 13 e menggantikannya.

### Kamera untuk reaksi [usulan]

| Momen | Pengambilan |
|---|---|
| Ejekan | medium berdua: pengejek di sepertiga depan, yang diejek terlihat mimiknya |
| Jawaban diam | close di wajah pendengar, kamera diam atau hampir diam |
| Benda berubah | insert benda, lalu `tiltTo` ke wajah dalam shot yang sama |
| Kaget | potong ke close setelah pemicu, tahan minimal 0,8 dtk |
| Kalah dan menang | medium berdua, geser dari yang kalah ke yang menang |
| Akibat besar | wide sesudah close, bukan sebelumnya |

- **Biarkan wajah yang bergerak.** Pada close reaksi, kamera diam atau paling cepat 0,2 m/dtk. Di stroberi hampir semua shot bergerak dan rata-rata hanya 1,5 detik, jadi mimik sulit dibaca.
- Jumlah shot diam ini tetap harus menyisakan 60 % shot yang bergerak.
- Kepala 30 sampai 47 % lebar frame untuk close reaksi. Bidik ke tinggi wajah, sekitar 1,15 m, bukan ke dada.
- Lihat arah pandang: beri ruang kosong di sisi yang dilihat tokoh.
- Periksa tepi frame sampai shot selesai. Di Lapangan detik 30, kepala Jalu terpotong karena shot membidik genangan. Kalau reaksinya penting, mundur atau beri shot sendiri.

## 6. Contoh siap pakai: Tukang Roda

[Naskahnya](stories/tukang-roda-yang-sengaja-membu.json) sudah di main dan masih menunggu WAV. Peta reaksi [usulan]:

| Narasi | Joni (pengejek) | Pak Wiryo (ahli) | Kamera |
|---|---|---|---|
| "Itu ban apa gelang, Pak?" | `laugh`, lalu menunjuk ban | `neutral`, melirik ban | medium berdua |
| "Wiryo cuma senyum." | tetap di tepi frame | `smug` tipis, ditahan | close, diam |
| "Sekali dorong ... terpasang" | `proud`, tangan di pinggang | melihat rodanya | insert roda, `tiltTo` Joni |
| "masih nyangkut di pinggir" | `smug`, tangan di dada | `focus`, tenang | dari atas, lalu close Joni |
| "merah membara" | `doubt`, condong ke api | `focus`, bekerja | insert besi, close Joni |
| "Kali ini, bannya masuk!" | `surprise`, ditahan | tetap bekerja | insert ban turun, potong ke Joni |
| "Roda bakar, satu porsi!" | `laugh` dari balik uap | `neutral`, tidak menoleh | medium berdua |
| "copot dan menggelinding sendiri" | `surprise`, mengejar dengan mata | `proud`, tipis | ikuti ban, lalu close Joni |
| "Pak, bikinin gelang, dong." | `sheepish` | `smug` | medium berdua |
| "meraih pergelangan tangan Joni" | `surprise`, lalu `worried` | `focus` | insert tangan, `tiltTo` Joni |

## 7. Urutan kerja

1. Tambahkan tujuh mimik ke kit, buat lembar contohnya, tunjukkan ke ian, tunggu persetujuannya.
2. Buat uji 6 sampai 8 detik: satu ejekan, satu benda berubah, satu reaksi. Bandingkan mimik lama dan baru dengan kamera yang sama. Periksa saat bergerak, bukan hanya gambar diam.
3. Setelah disetujui, tulis aturannya di `DESIGN-ricks.md` bagian 13 d dan e2, plus baris di `docs/RULE-LOG.md`. Nomor B terakhir di dokumen sekarang B182; cek lagi sebelum memakai nomor baru.
4. Terapkan ke episode berikutnya setelah WAV ada. Di tahap 2, cek dulu tempo suara: minimal 2,0 kata per detik (aturan profil 13).

Pemeriksaan per episode:

```
node scripts/ricks3Review.mts <slug>
node scripts/styleCheck.mjs <slug>
node scripts/ricks3Frames.mts <slug>
node scripts/ricks3KitCheck.mts
```

Target [usulan]: wajah `neutral` di bawah 35 % dari waktu wajah besar, minimal lima mimik berbeda per video, dan setiap kutipan punya reaksi pendengar yang terlihat. Matikan suara lalu tonton: siapa yang mengejek, kapan ia ragu, dan siapa yang menang harus tetap terbaca.

## 8. Batas kerja

- Kepala putih, wajah sederhana tanpa hidung, pemeran utama laki-laki, wajah dan baju berbeda dari 10 video terakhir. Semua dibuat dengan kode.
- Kerjakan di worktree `origin/main`, jangan ubah checkout ian. WAV tidak di-commit.
- Perubahan aturan atau kit di-push hanya setelah ian setuju. Video dan naskah `-create` boleh langsung ke main.
- `styleCheck` pada Lapangan memberi satu FAIL lama (nama suara `wood-tap-hi` terpakai ulang). Itu bukan akibat perubahan mimik.
