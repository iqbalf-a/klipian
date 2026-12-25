# Handover: profil Tadi Apa? · 25 Desember 2026

**Tugas:** siapkan identitas channel YouTube **Tadi Apa?** (foto profil, banner, watermark, teks channel) dan profilnya di Klipian beserta foldernya. Fokus YouTube saja: TikTok dan Instagram belum dikerjakan. Jawab ian dalam bahasa Indonesia.

## Keadaan sekarang

- Nama channel dipilih ian. Gaya: horor POV bodycam, gambar dan geraknya sudah disetujui ian.
- Channel YouTube-nya belum dikonfirmasi sudah dibuat. Saran yang diberikan: channel baru di email Intip Yuk. ian belum menyatakan setuju soal email.
- Profil `tadi-apa` belum ada di `workspace/profiles/`.
- Aturan channel, naskah Mati lampu, perubahan panduan horor dan dokumen ini sudah ada di `main`. Folder `workspace/` hanya ada di `D:\github-repos\klipian`, jadi profil dan gambar akhirnya harus ditulis di sana, juga kalau sesi ini memakai worktree.

## Baca dulu

1. `remotion/profiles/tadi-apa.md` (janji channel, Raka, batas hantu, username).
2. `remotion/DESIGN-horor.md` (bagian 15: badan, tangan, cahaya, bahan, huruf).
3. `remotion/DESIGN.md`.
4. `remotion/src/BlokTownArt.tsx` sebagai contoh cara membuat gambar channel, dan `workspace/profiles/blok-town/assets/channel/` sebagai contoh hasil akhirnya.

## 1. Profil di Klipian

Pakai fungsi yang sudah ada, jangan menulis `profile.json` dengan tangan. `create` juga membuat semua foldernya (`sources projects out schedule assets secrets`) dan akan menghasilkan id `tadi-apa`, sama dengan nama file aturannya. Dari akar repo, dengan Python yang biasa dipakai repo ini:

```python
from klipian import profiles
p = profiles.create("Tadi Apa?", "#8f1d1d")          # warna usulan, samakan dengan aksen gambar akhirnya
assert p["id"] == "tadi-apa", p
profiles.update("tadi-apa", {"defaults": {"hashtagPlacement": "title", "addShorts": False, "titleTags": 3, "brandAccent": "#e9e4d8"}})
```

- Periksa dulu `profiles.exists("tadi-apa")`. Kalau sudah ada, jangan buat yang kedua.
- `uploadTools` biarkan kosong sampai YouTube tersambung. Jangan pasang `motionHome`: tanda itu akan dicabut dari profil lain.
- ian yang menyambungkan akun YouTube di Klipian dan memilih channel Tadi Apa? di layar izin Google. Jangan menyentuh `secrets/` dan jangan masuk ke akunnya.
- Pastikan profil muncul di daftar profil Klipian (server bawaan di port 5177).

## 2. Gambar channel

Simpan di `workspace/profiles/tadi-apa/assets/channel/`:

| Berkas | Ukuran | Syarat |
|---|---|---|
| `foto-profil-800x800.png` | 800 × 800 | Dipotong bulat oleh YouTube, jadi isi penting ada di lingkaran tengah |
| `banner-2048x1152.png` | 2048 × 1152 | Judul dan benda penting di area aman 1235 × 338 di tengah (x 406–1641, y 407–745). Sisi lain tetap terisi, karena TV memperlihatkan seluruhnya |
| `watermark-video-300x300.png` | 300 × 300 | Latar transparan, satu bentuk sederhana, terbaca saat sangat kecil |
| `deskripsi-channel.txt` | teks | Susunannya sama dengan milik Blok Town |

Semua gambar dibuat dengan kode (B105: tanpa tekstur, model atau foto unduhan). Buat `remotion/src/TadiApaArt.tsx` dengan `TadiApaAvatar` dan `TadiApaBanner`, daftarkan di `remotion/src/Root.tsx` di samping `BlokTownAvatar`, lalu ambil gambarnya dengan `npx remotion still ... --gl=angle`. Bagian yang bisa dipakai ulang: tangan dan bahan di `remotion/src/horor/lorong.ts`, lensa dan lapisan bodycam di `remotion/src/horor/Horor.tsx`. Impor saja, jangan ubah hasil video uji yang sudah disetujui.

**Usulan foto profil:** pintu kayu terbuka sedikit dalam gelap, empat ujung jari pucat memegang tepinya, disinari senter. Tanpa tulisan.

**Usulan banner:** sudut pandang Raka di lorong rumah gelap. Tangan kanannya memegang senter HP. Cahayanya jatuh ke tulisan **Tadi Apa?** di area aman. Di tepi cahaya ada satu hal kecil yang salah, misalnya jari di kusen pintu. Baris kecil di bawah judul: "cerita pendek dari kejadian biasa di rumah".

Aturan gambar:
- Hantu hanya sebagian. Tidak ada wajah, tidak ada siluet utuh, tidak ada darah.
- Yang tampak dari Raka hanya tangan dan kaki, dengan letak yang benar menurut DESIGN-horor.md.
- Lorong kos dengan sandal milik video uji. Buat tempat lain: rumah biasa.
- Bukan gelap total: periksa di layar HP pada kecerahan sedang.
- Bandingkan dengan channel "Tadi Siapa" (`@tadisiapastudio`), yang juga membuat horor animasi. Gambarnya harus jelas berbeda.

## 3. Teks channel

- **Nama:** Tadi Apa?
- **Handle:** `@tadiapa`, cadangan `@tadiapa.id`, lalu `@tadiapahoror`. Ketiganya tidak ditemukan di YouTube pada 25 Desember 2026. Kepastiannya baru ada saat ian mendaftarkannya.
- **Deskripsi (draf):** "Cerita pendek dari kejadian biasa di rumah, dengan satu hal yang tidak beres. Kamu melihatnya lewat mata Raka. Tonton sampai habis, lalu ulangi dari awal. Semua cerita fiksi."
- **Kata kunci (draf):** cerita horor, horor pendek, animasi horor, horor pov, cerita misteri, shorts.
- **Penonton:** bukan konten anak-anak.
- Jangan menjanjikan jadwal tetap di deskripsi. Rencana 3 video seminggu masih uji coba.

## Selesai kalau

1. `tadi-apa` tampil di Klipian dengan nama dan warna yang benar, dan foldernya lengkap.
2. Keempat berkas ada, ukurannya tepat, dan sudah dilihat satu per satu.
3. Foto profil diperiksa dalam potongan bulat pada 800, 98 dan 48 piksel. Banner diperiksa penuh (TV) dan dalam potongan area aman (HP).
4. `npx tsc --noEmit` tidak menambah kesalahan baru, dan `tests.test_skill_sync` lulus.
5. Gambar ditunjukkan ke ian untuk dinilai, disertai langkah singkat memasangnya di YouTube Studio.

Commit atau push hanya kalau ian memintanya. `workspace/` tidak ikut di-commit. Mengunggah gambar ke YouTube dilakukan ian. Video Mati lampu bukan bagian tugas ini: naskahnya menunggu rekaman suara.
