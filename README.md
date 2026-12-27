# CodeStart — Media Pembelajaran Dasar Pemrograman

Satu jalur JavaScript yang tuntas untuk pemula Indonesia: materi bertahap,
editor kode di samping materi, kuis dan tantangan kode terperiksa otomatis
di setiap pelajaran, proyek mini penutup tiap bab, rangkuman+evaluasi kesepuluh
bab, arena latihan 4 mode, level bergelar, 17 lencana pencapaian, tantangan
harian + streak, peta perjalanan, serta progres + XP (970 XP kursus, ditambah
XP tantangan harian) yang tersimpan di browser. Desainnya modern pixel yang bersih: kertas hangat, tinta pekat,
aksen kuning/coral/teal, tepi tegas dan bayangan keras — font pixel hanya
untuk logo, label, dan skor.

## Cara menjalankan

Buka `index.html` di browser, atau jalankan server lokal dari folder ini:

```bash
python3 -m http.server 8000
# lalu buka http://localhost:8000
```

Tidak perlu build, tidak perlu internet (font Google Fonts opsional).

## Struktur folder

```
index.html                  Beranda + katalog kelas
javascript.html             Halaman kelas JavaScript (roadmap, progres, arena latihan)
style.css                   Seluruh gaya tampilan
catalog.js                  Pencarian & filter katalog
script.js                   Data 10 bab / 47 pelajaran, roadmap, progres, XP
advanced-practice.js        Arena latihan 4 mode
challenges.js               Tantangan terperiksa 47 pelajaran + 10 proyek mini
gamification.js             Level, lencana, streak, peta perjalanan, toast perayaan
daily.js                    14 soal tantangan harian bergilir
pencapaian.html             Ringkasan pencapaian + galeri lencana
masuk.html                  Masuk / daftar akun (Supabase Auth)
profil.html                 Profil: nama, username, avatar pixel, statistik
supabase-config.js          Isi Project URL + anon key Supabase di sini
auth.js                     Akun + sinkronisasi progres ke cloud
auth.css                    Gaya navbar akun, halaman masuk & profil
supabase/schema.sql         Skema PostgreSQL + Row Level Security
PANDUAN-SUPABASE.md         Panduan menghubungkan proyek Supabase
tantangan-harian.html       Tantangan kode harian (+15 XP, streak)
common.js                   Tema, layout materi+editor, runner kode terisolasi,
                            penanda progres (dipakai halaman bab & pelajaran)
javascript/
  bab-01.html … bab-10.html Halaman tiap bab
  rangkuman-bab-01.html … rangkuman-bab-10.html   Rangkuman + evaluasi (bonus 20 XP/bab)
  proyek-bab-01.html … proyek-bab-10.html         Proyek mini/akhir penutup bab (bonus 30 XP/bab)
  pelajaran/
    bab-01-pelajaran-01.html … bab-10-pelajaran-04.html   (47 pelajaran)
```

Progres disimpan di `localStorage` dengan kunci `codestart-progress-v1`
(daftar pelajaran selesai + XP), tema di `codestart-theme`, lencana terbuka
di `codestart-badges-v1`, penyelesaian tantangan harian di
`codestart-daily-v1`, dan pencapaian khusus (menang game, level terakhir
yang dirayakan) di `codestart-milestones-v1`.

## Tahap akun: Supabase (27 Desember 2026)

Akun, progres per pengguna, dan halaman profil memakai Supabase
(PostgreSQL + Supabase Auth). Kode tahap akun selesai; tinggal
menghubungkan proyek Supabase pemilik situs — ikuti
`PANDUAN-SUPABASE.md` (buat proyek, jalankan `supabase/schema.sql`,
isi `supabase-config.js`). Selama belum dihubungkan, CodeStart
berjalan penuh dalam mode tamu dengan progres di browser.

Saat pengguna masuk, progres lokal dan cloud digabung (union, tidak
ada yang dihapus) dan XP dihitung dari buku besar event unik
(`xp_events`) sehingga sinkronisasi berulang tidak menggandakan XP.
Klaim tantangan harian dijaga primary key database (sekali per
pengguna per tanggal). Semua tabel dilindungi Row Level Security:
pengguna hanya bisa mengakses datanya sendiri, dan anon key aman
berada di frontend (service_role key jangan pernah ditaruh di sana).

## Tahap 2 roadmap: level, lencana, tantangan harian (27 Desember 2026)

Paket ini disamakan dengan versi di Muse setelah tahap 2 roadmap:
10 level bergelar (Pemula Pixel sampai Master CodeStart di 930 XP),
17 lencana berikon pixel dengan galeri Pencapaian (terbuka retroaktif
dari progres lama, dirayakan sekali secara ringkas), tantangan harian
terperiksa dari 14 soal bergilir berdasarkan tanggal Asia/Jakarta
(+15 XP sekali per hari, streak saat ini/terpanjang, hitung mundur
tengah malam WIB), dan peta perjalanan 10 bab yang bisa diklik.
XP harian ikut menghitung level; 970 tetap XP maksimal dari kursus.

## Tahap 1 roadmap: Bab 6–10 (27 Desember 2026)

Paket ini disamakan dengan versi di Muse setelah tahap 1 roadmap:
Bab 6 Fungsi, Bab 7 Array, Bab 8 Objek, Bab 9 Manipulasi DOM
(pratinjau interaktif nyata di panel tantangan; kode siswa berjalan
di iframe sandbox dan pemeriksa memverifikasi hasil pratinjau,
termasuk simulasi klik), dan Bab 10 Proyek Akhir game tebak angka
yang bisa dimainkan di halaman proyeknya. Total 10 bab, 47 pelajaran,
XP maksimal 970.

## Versi skor-10 (27 Desember 2026)

Paket ini disamakan dengan versi yang bisa langsung dibuka di Muse:
tantangan kode terperiksa otomatis di 23 pelajaran (kuis + tantangan wajib
lulus), proyek mini tiap bab, rangkuman bab 3–5, materi bab 3–5 diperdalam,
beranda fokus satu jalur JavaScript, dan desain modern pixel yang bersih
(tema bawaan kertas hangat, tema gelap tetap tersedia).

## Catatan perbaikan awal (27 Desember 2026)

Versi ini adalah hasil peninjauan dan perbaikan dari file-file yang
diunggah terpisah. File asli tidak diubah.

### Yang sudah bagus dari versi awal

- Konsep dan alur belajarnya jelas: katalog → kelas → bab → pelajaran →
  kuis → XP, mirip Codédex dan cocok untuk pemula.
- Materi bab 1–2 ditulis runtut dengan tujuan pembelajaran, contoh, dan
  kuis; rangkuman bab punya evaluasi bonus.
- Progres + XP sudah persisten dan tidak bisa digandakan.
- Katalog sudah punya pencarian dan filter kategori yang berfungsi.
- Identitas visual pixel-art-nya konsisten dan berkarakter.

### Masalah yang ditemukan dan diperbaiki

1. **Struktur folder hilang.** Semua file terunggah sejajar, padahal
   tautannya mengasumsikan `javascript/` dan `javascript/pelajaran/`.
   Struktur dipulihkan sesuai tautan yang ada.
2. **Banyak halaman hilang.** Bab 4 dan 5, serta seluruh pelajaran
   bab 3–5 (14 halaman), belum ada padahal roadmap menautkannya.
   Halaman-halaman itu dibuat dari data materi yang sudah ada di
   `script.js`, lengkap dengan editor, kuis, dan navigasi.
3. **Arena latihan tidak pernah jalan.** `advanced-practice.js` tidak
   dimuat di halaman mana pun dan elemen `practiceWorkspace` tidak ada.
   Sekarang ada section Latihan Lanjutan di halaman kelas, dan mode
   pilihan gandanya dibuat dari data pelajaran (sebelumnya memanggil
   fungsi yang tidak tersedia).
4. **Dua sistem pelajaran tumpang tindih.** `script.js` punya materi
   inline yang tidak pernah ditampilkan (workspace-nya tidak ada),
   sementara pelajaran mandiri adalah yang sebenarnya dipakai.
   Roadmap sekarang menautkan langsung ke halaman pelajaran, dan judul
   bab 2 di data disamakan dengan halaman mandirinya.
5. **Variabel CSS tidak terdefinisi.** `--panel`, `--border`, `--muted`,
   `--text`, `--accent`, `--panel-light` dipakai di banyak tempat tapi
   tidak pernah didefinisikan, sehingga panel bab/pelajaran kehilangan
   warna latar dan garis. Aliasnya ditambahkan.
6. **Editor belum di samping materi.** Layout pelajaran sekarang dua
   kolom di layar lebar (materi kiri, editor + kuis kanan dan sticky),
   menumpuk rapi di layar kecil.
7. **Kode siswa dijalankan di halaman utama** dengan `new Function()`,
   sehingga bisa menyentuh DOM/localStorage dan perulangan tanpa henti
   membekukan tab. Sekarang kode berjalan di iframe sandbox dengan
   batas 2 detik dan batas output (`common.js`).
8. **Progres terhitung salah.** Kunci bonus rangkuman ikut dihitung
   sebagai pelajaran selesai. Sekarang hanya 23 kunci pelajaran yang
   dihitung.
9. **Kuis pelajaran pertama tidak wajib benar** untuk menandai selesai
   (pelajaran lain wajib). Diseragamkan.
10. **Redirect terlalu cepat** di pelajaran terakhir bab 1 (pesan XP
    tidak sempat terbaca) dan navigasinya melewati rangkuman.
    Diberi jeda dan diarahkan ke rangkuman; rangkuman juga kini
    tertaut dari halaman bab.
11. **Tema terang hilang** di halaman bab/pelajaran/rangkuman (tidak ada
    tombol dan tidak membaca simpanan tema), dan dua pelajaran tidak
    punya navbar. Keduanya dilengkapi lewat `common.js`, termasuk
    penyesuaian warna panel lama di tema terang.
12. **Hal kecil:** tombol "Mulai Belajar" di beranda menuju tempat yang
    sama dengan tombol sebelahnya; statistik "6 pilihan kelas"
    menyesatkan (5 masih segera hadir) diganti "5 bab JavaScript";
    tombol **Lanjut Belajar** ditambahkan dan menunjuk pelajaran
    pertama yang belum selesai; pelajaran selesai ditandai di halaman
    bab; editor mendukung Tab dan Ctrl+Enter; font isi diganti yang
    mudah dibaca (nuansa pixel tetap di judul dan tombol); fokus
    keyboard dan `aria-live` untuk output/feedback ditambahkan;
    file SVG duplikat dibuang.

### Saran langkah berikutnya

- Tambahkan tantangan lanjutan dengan beberapa kasus uji (test case)
  untuk proyek mini, bukan hanya satu output yang diharapkan.
- Satukan gaya inline per pelajaran (`lesson02-*`, `lesson03-*`, dst.)
  ke `style.css` agar perawatan lebih mudah.
- Kelas Python/HTML/Java/C++/SQL di katalog masih "Segera Hadir";
  JavaScript adalah satu-satunya yang tersedia saat ini.
