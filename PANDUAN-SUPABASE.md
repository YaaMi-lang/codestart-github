# Panduan Menghubungkan CodeStart ke Supabase

Panduan ini untuk pemilik situs (YaaMi): mengaktifkan akun, progres
per pengguna, dan halaman profil memakai Supabase (PostgreSQL).
Selama langkah ini belum dilakukan, CodeStart tetap berjalan penuh
dalam **mode tamu** — progres tersimpan di browser masing-masing.

Yang kamu butuhkan hanya akun Supabase gratis dan sekitar 10 menit.
Tidak perlu kartu kredit untuk memulai; paket gratis cukup untuk
tahap awal (batas pemakaiannya bisa berubah, cek halaman harga
Supabase untuk angka terbaru).

## Langkah 1 — Buat proyek Supabase

1. Buka [supabase.com](https://supabase.com) dan daftar/masuk
   (bisa memakai akun GitHub atau email).
2. Klik **New project**, beri nama misalnya `codestart`, buat kata
   sandi database yang kuat dan simpan di tempat aman, lalu pilih
   region terdekat (misalnya Singapore) agar cepat untuk pengguna
   Indonesia.
3. Tunggu proyek selesai dibuat (biasanya sebentar).

## Langkah 2 — Pasang skema database

1. Di dashboard proyek, buka menu **SQL Editor**, klik **New query**.
2. Buka file `supabase/schema.sql` dari paket CodeStart ini, salin
   **seluruh** isinya, tempel ke editor, lalu klik **Run**.
3. Kalau berhasil, kamu akan melihat pesan sukses. Skrip ini aman
   dijalankan ulang kalau suatu saat perlu.
4. (Opsional, untuk memeriksa) Buka **Table Editor** — kamu akan
   melihat tabel `profiles`, `lesson_progress`, `challenges_passed`,
   `badge_unlocks`, `daily_completions`, `xp_events`, dan
   `user_milestones`. Semuanya dilindungi Row Level Security:
   setiap pengguna hanya bisa mengakses datanya sendiri.

## Langkah 3 — Salin URL dan anon key ke CodeStart

1. Di dashboard, buka **Project Settings > API**.
2. Salin **Project URL** dan kunci **anon public**.
3. Buka file `supabase-config.js` di paket CodeStart, isi dua nilai
   itu:

   ```js
   window.CodeStartSupabaseConfig = {
       url: "https://abcdefgh.supabase.co",
       anonKey: "eyJ...kunci-panjang-kamu..."
   };
   ```

4. Simpan file. Selesai — halaman Masuk dan Profil sekarang aktif.

> **Keamanan kunci:** anon/publishable key memang dirancang untuk
> frontend dan aman dipublikasikan, karena akses data dijaga Row
> Level Security di database. Sebaliknya, **service_role key jangan
> pernah** ditaruh di `supabase-config.js` atau file frontend mana
> pun — kunci itu melewati semua aturan keamanan. CodeStart tidak
> membutuhkannya sama sekali.

## Langkah 4 — Atur URL autentikasi (penting saat sudah online)

Agar tautan konfirmasi email dan reset kata sandi kembali ke situsmu:

1. Buka **Authentication > URL Configuration**.
2. Isi **Site URL** dengan alamat situs CodeStart kamu
   (mis. `https://codestart.netlify.app`).
3. Tambahkan alamat yang sama di **Redirect URLs**, termasuk
   halaman masuknya, mis. `https://codestart.netlify.app/masuk.html`.
4. Untuk mencoba di komputer sendiri, tambahkan juga
   `http://localhost:8000/masuk.html`.

Di menu **Authentication > Providers > Email** kamu juga bisa
memilih apakah pengguna baru wajib konfirmasi email dulu sebelum
masuk. Untuk uji coba awal, konfirmasi email boleh dimatikan agar
cepat; untuk publikasi, menyalakannya lebih aman.

Login Google juga tersedia di menu Providers yang sama, tapi
membutuhkan pengaturan tambahan di Google Cloud — email + kata
sandi sudah cukup untuk mulai.

## Langkah 5 — Uji coba

1. Jalankan CodeStart (buka `index.html`, atau server lokal
   `python3 -m http.server 8000` lalu buka `http://localhost:8000`).
2. Klik **Masuk** di navbar, beralih ke tab **Daftar**, buat akun
   dengan email dan kata sandi.
3. Selesaikan satu pelajaran, lalu buka halaman **Profil** —
   progresmu tampil dan statusnya "Tersimpan di cloud ✓".
4. Uji perangkat kedua: buka CodeStart di browser/perangkat lain,
   masuk dengan akun yang sama — progresmu ikut terbawa.
5. Uji mode tamu: keluar dari akun, CodeStart tetap bisa dipakai
   dan progres di browser tidak hilang. Saat masuk lagi dengan akun
   yang sama, progres tamu tergabung otomatis (tidak ada yang
   terhapus, XP tidak dobel).

Catatan: progres tamu di browser bersama akan tergabung ke akun
pertama yang masuk di browser itu. Jika akun lain masuk setelahnya,
progres lokal akun sebelumnya tidak ikut tergabung ke akun baru.

## Menerbitkan situs (deploy statis)

CodeStart adalah situs statis (HTML/CSS/JS), jadi bisa diunggah ke
layanan hosting statis mana pun, misalnya:

- **Netlify / Vercel** — seret folder `codestart` ke dashboard
  mereka, atau hubungkan repositori Git.
- **GitHub Pages** — unggah isi folder ke repositori lalu aktifkan
  Pages di pengaturan repositori.

Setelah online, jangan lupa Langkah 4 (Site URL + Redirect URLs)
dengan alamat aslinya. File `supabase-config.js` yang sudah terisi
ikut terunggah — itu memang disengaja dan aman (lihat catatan
keamanan kunci di atas).

## Kalau ada masalah

- **Halaman Masuk bilang akun belum dihubungkan** — `url`/`anonKey`
  di `supabase-config.js` masih kosong atau format URL-nya salah
  (harus `https://....supabase.co`).
- **Daftar berhasil tapi tidak bisa masuk** — kemungkinan konfirmasi
  email aktif: buka tautan di emailmu dulu (cek folder spam).
- **Tautan email mengarah ke alamat yang salah** — periksa
  Authentication > URL Configuration (Langkah 4).
- **Status "Gagal sinkron"** — biasanya internet terputus atau
  skema belum dipasang. Progres tetap aman di browser dan akan
  disinkronkan ulang otomatis saat koneksi kembali.
- **Username ditolak** — username harus unik, hanya huruf kecil,
  angka, dan garis bawah, 3–24 karakter.
