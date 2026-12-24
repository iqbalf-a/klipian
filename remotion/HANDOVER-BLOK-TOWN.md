# Handover Blok Town · 24 Desember 2026

**Episode baru.** Untuk pasangan profil Blok Town dan style Blocky, ikuti pilihan [profil](profiles/blok-town.md#look) dan petunjuk [Soft 3D](DESIGN-blocky.md#soft-3d). Acuan visual yang disetujui adalah `Jeruk3DSoft`. Pertahankan komposisi serta tampilan episode lama.

**Pembaruan setelah tahap 8.** Studi tahap 1–8 selesai di checkout ini. Buka [rencana](PLAN-BLOK-TOWN.md) untuk hasil tahap 5–8, komposisi `BlockyJourney` dan cara render ulang. Sampel gabungan tersedia lokal di `out/journey/`. Episode produksi dan aturan editorial tidak diubah. Catatan tahap 1–4 dan arahan awal tahap 5 di bawah disimpan sebagai rujukan.

## Lingkup dan rujukan

Gunakan profil `blok-town` dan tampilan `blocky`. Baca [AGENTS.md](AGENTS.md), [DESIGN.md](DESIGN.md), [DESIGN-blocky.md](DESIGN-blocky.md), [profil Blok Town](profiles/blok-town.md), [panduan kamera](docs/BLOCKY-CAMERA.md) dan [rencana delapan tahap](PLAN-BLOK-TOWN.md).

- Perbarui aturan visual, animasi, kamera dan validasi di `DESIGN-blocky.md` dalam perubahan yang sama. Perbarui aturan lama bila sudah ada.
- Keputusan khusus channel tentang cerita, narasi, tempo atau komedi masuk ke `profiles/blok-town.md`. Tahap 1–4 tidak mengubah aturan editorial. Detail sekali pakai tetap di adegan uji.
- Pertahankan perilaku episode lama. Fitur baru tersedia sebagai modul dan komposisi uji. Episode produksi belum dimigrasikan. Catat progres di `PLAN-BLOK-TOWN.md`.

## Titik awal teknis

Semua jalur berikut relatif terhadap `remotion/`. Komposisi terdaftar di [Root.tsx](src/Root.tsx), 540 × 960, 30 fps, tanpa suara.

| Tahap | Komposisi | Implementasi dan pembanding |
|---|---|---|
| 1 | BlockyActing · 108 frame | [Akting](src/blocky/acting.ts) dan [rig R15](src/blocky/r15.ts). Lirikan, gestur berlainan, kompensasi pinggul. Opsi `baseline` dan `side`. |
| 2 | BlockyMomentum · 162 frame | [Gerak dan pijakan](src/blocky/momentum.ts) dan [lintasan anak](src/blocky/marketMove.ts). Teruji di tanah datar. Opsi `baseline` dan `side`. |
| 3 | BlockyCamera · 234 frame | [Interpolasi kamera](src/blocky/camera.ts) dan [koreografi](src/blocky/marketCamera.ts). `cuts=false` untuk satu pengambilan, `true` untuk lima shot. |
| 4 | BlockyRhythm · 234 frame | Jalur satu pengambilan dengan empat jeda. `rhythmClock` hanya untuk kamera. Gerakkan aktor dan latar dengan waktu adegan asli. `shake=false` menonaktifkan efek pendaratan. |

Set pasar dibuat oleh `market()` di [BlockyActing.tsx](src/BlockyActing.tsx). [BlockyMomentum.tsx](src/BlockyMomentum.tsx) menempatkan pedagang dan peti, lalu menerapkan `marketAction(t)` dan kamera di `Stage`. Waktu lari lokal dimulai pada detik 2,4 dan kaki mendarat pada detik 6,8. Papan mulai berayun pada detik 0,35.

## Tahap 5

1. Jadikan `BlockyRhythm` pembanding. Buat variasi terpisah dengan kamera dan aksi utama yang sama. Pertimbangkan tampilan lebar tambahan untuk memeriksa jalur warga karena pembukaan langsung menyorot anak.
2. Pelajari pasar pada 00:09–00:16 di [Mimpi](videos/di-kota-ini-mimpi-semua-orang/world.ts). Referensi tambahan tersedia di [Level Nol](videos/di-kota-ini-semua-orang-puny-2/camera.ts) dan [Pintu Rahasia](videos/di-kota-ini-semua-orang-puny-3/world.ts).
3. Tambahkan aktivitas bertahap, misalnya pembeli berjalan ke kios, pedagang menata dagangan dan kendaraan lewat di jalur sendiri. Bedakan tujuan, kecepatan dan waktu mulai. Pastikan hasil tetap sama saat melompat langsung ke frame tertentu.
4. Periksa lintasan dari atas dan dari kamera cerita. Jaga jarak badan, barang bawaan dan kendaraan. Pastikan anak, papan serta peti tetap terbaca. Bandingkan waktu render pada pengaturan yang sama dan periksa gerakan tanpa suara. Tes proyeksi kamera saat ini belum mendeteksi penghalang baru.
5. Sertakan sampel sebelum dan sesudah, hasil tes, kekurangan dan pembaruan aturan yang relevan. Tahap 6 melanjutkan warga ini dengan reaksi berantai, tahap 7 menangani kontak benda dan tahap 8 menguji transisi serta integrasi.

## Verifikasi dan render ulang

Jalankan dari folder `remotion/` dengan Node 24. Jalankan `npm ci` bila dependensi belum ada.

```powershell
node tests/blockyActing.test.ts
node tests/blockyMomentum.test.ts
node tests/blockyCamera.test.ts
node tests/design.test.ts
npx tsc --noEmit --target ES2022 --module ESNext --moduleResolution Bundler --jsx react-jsx --strict --skipLibCheck --allowImportingTsExtensions src/BlockyMomentum.tsx tests/blockyCamera.test.ts tests/blockyMomentum.test.ts tests/blockyActing.test.ts
npx remotion render src/index.ts BlockyRhythm out/rhythm/rhythm.mp4 --gl=angle --concurrency=4
```

Keempat tes lulus setelah rebase. Pemeriksaan TypeScript terarah lulus pada tahap 4. Pemeriksaan penuh `npm run check` sebelumnya melaporkan empat error di luar Blocky, pada `tests/style.test.ts` serta episode petani kentang dan tukang kayu. Periksa ulang jika perlu membedakan regresi baru.

Render di `out/` diabaikan Git. Pada komputer awal ada `out/{acting,momentum,camera,rhythm}/comparison.mp4` dan `out/rhythm/landing.mp4` (¼×). MP4 episode referensi ada di `D:\github-repos\klipian\workspace\profiles\blok-town\out\motion`. Checkout kerja sesi ini ada di `C:\Users\user\klipian`. Gunakan checkout aktif sesi berikutnya untuk mengedit kode.
