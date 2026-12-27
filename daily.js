/* CodeStart — kumpulan tantangan harian.
   Satu soal dipilih deterministik dari tanggal Asia/Jakarta oleh
   gamification.js, jadi semua siswa mendapat soal yang sama pada hari
   yang sama dan soalnya berganti tengah malam WIB.
   Formatnya sama dengan challenges.js: prompt, starter, expected,
   pattern (konsep wajib), concept, hints. Soal DOM memakai data dom
   yang sama dengan panel tantangan common.js. */
window.CodeStartDailyChallenges = [
    {
        title: "Sapaan Pagi",
        chapter: "Bab 1 · Pengenalan",
        difficulty: "Mudah",
        prompt: "Awali hari dengan program kecil: tampilkan kalimat Selamat pagi, Coder!",
        starter: "// Tulis kodemu di bawah ini\n",
        expected: "Selamat pagi, Coder!",
        pattern: "console\\.log\\s*\\(",
        concept: "gunakan console.log()",
        hints: [
            "Perintah menampilkan teks adalah console.log().",
            "Teksnya di dalam tanda kutip: console.log(\"Selamat pagi, ...\");"
        ]
    },
    {
        title: "Kartu Kota",
        chapter: "Bab 2 · Variabel",
        difficulty: "Mudah",
        prompt: "Simpan kota \"Bandung\" dan suhu 24 dalam variabel, lalu tampilkan: Bandung 24 derajat",
        starter: "// Buat variabel kota dan suhu, lalu tampilkan\n",
        expected: "Bandung 24 derajat",
        pattern: "(let|const)\\s+kota\\s*=.*(let|const)\\s+suhu\\s*=",
        concept: "buat variabel kota dan suhu",
        hints: [
            "Teks memakai tanda kutip, angka tidak.",
            "console.log(kota + \" \" + suhu + \" derajat\");"
        ]
    },
    {
        title: "Total Belanja",
        chapter: "Bab 3 · Operator",
        difficulty: "Mudah",
        prompt: "Harga buku 25000, dibeli 2. Hitung totalnya, tambahkan biaya bungkus 3000 memakai +=, lalu tampilkan: Total: 53000",
        starter: "let harga = 25000;\nlet jumlah = 2;\n// Hitung total, tambahkan biaya bungkus, tampilkan\n",
        expected: "Total: 53000",
        pattern: "\\+=",
        concept: "tambahkan biaya dengan operator +=",
        hints: [
            "total = harga * jumlah, lalu total += 3000.",
            "console.log(\"Total: \" + total);"
        ]
    },
    {
        title: "Cek Nilai",
        chapter: "Bab 4 · Percabangan",
        difficulty: "Mudah",
        prompt: "Nilai ujian 82. Jika nilai >= 75 tampilkan Lulus, selain itu tampilkan Belajar lagi. Programmu harus menampilkan: Lulus",
        starter: "let nilai = 82;\n// Tulis if...else di sini\n",
        expected: "Lulus",
        pattern: "if\\s*\\([^)]*>=",
        concept: "bandingkan nilai dengan >= di dalam if",
        hints: [
            "82 lebih besar dari 75, jadi cabang if yang berjalan.",
            "if (nilai >= 75) { console.log(\"Lulus\"); } else { ... }"
        ]
    },
    {
        title: "Hitung Mundur",
        chapter: "Bab 5 · Perulangan",
        difficulty: "Mudah",
        prompt: "Dengan perulangan, tampilkan hitung mundur 5, 4, 3, 2, 1 (satu angka per baris), lalu baris terakhir: Mulai!",
        starter: "// Hitung mundur dengan perulangan, lalu tampilkan Mulai!\n",
        expected: "5\n4\n3\n2\n1\nMulai!",
        pattern: "(for|while)\\s*\\(",
        concept: "pakai perulangan for atau while",
        hints: [
            "Mulai dari 5 dan kurangi 1 setiap putaran: i--.",
            "for (let i = 5; i >= 1; i--) { console.log(i); } lalu console.log(\"Mulai!\");"
        ]
    },
    {
        title: "Luas Kebun",
        chapter: "Bab 6 · Fungsi",
        difficulty: "Sedang",
        prompt: "Buat fungsi luas(panjang, lebar) yang mengembalikan hasil kali keduanya. Tampilkan luas kebun 8 x 5, lalu luas 3 x 4 (dua baris).",
        starter: "// Buat fungsi luas, lalu panggil dua kali\n",
        expected: "40\n12",
        pattern: "function\\s+luas\\s*\\(",
        concept: "deklarasikan function luas(...)",
        hints: [
            "Fungsi menerima dua parameter dan memakai return.",
            "function luas(panjang, lebar) { return panjang * lebar; }"
        ]
    },
    {
        title: "Daftar Buah",
        chapter: "Bab 7 · Array",
        difficulty: "Sedang",
        prompt: "Mulai dengan array [\"apel\", \"mangga\"]. Tambahkan \"jeruk\" dengan push, lalu tampilkan jumlah buah dan buah terakhir (dua baris).",
        starter: "let buah = [\"apel\", \"mangga\"];\n// Tambahkan jeruk, tampilkan jumlah dan buah terakhir\n",
        expected: "3\njeruk",
        pattern: "\\.push\\s*\\(",
        concept: "tambahkan isi array dengan push()",
        hints: [
            "buah.push(\"jeruk\"); menambah di akhir array.",
            "Jumlahnya buah.length, yang terakhir buah[buah.length - 1]."
        ]
    },
    {
        title: "Profil Siswa",
        chapter: "Bab 8 · Objek",
        difficulty: "Sedang",
        prompt: "Buat objek siswa dengan properti nama \"Dewi\" dan kelas 7. Ubah kelasnya menjadi 8, lalu tampilkan: Dewi kelas 8",
        starter: "// Buat objek siswa, ubah kelasnya, tampilkan\n",
        expected: "Dewi kelas 8",
        pattern: "siswa\\.kelas\\s*=",
        concept: "ubah properti lewat siswa.kelas = ...",
        hints: [
            "Objek ditulis dengan kurung kurawal: let siswa = { nama: \"Dewi\", kelas: 7 };",
            "Setelah siswa.kelas = 8;, tampilkan siswa.nama + \" kelas \" + siswa.kelas."
        ]
    },
    {
        title: "Ubah Judul Halaman",
        chapter: "Bab 9 · DOM",
        difficulty: "Sedang",
        prompt: "Di pratinjau ada judul #judul bertuliskan \"Judul Lama\". Ubah teksnya menjadi \"Judul Baru\" dan tambahkan class aktif ke judul itu.",
        starter: "// Pilih #judul, ubah teksnya, tambahkan class aktif\n",
        expected: "#judul menjadi \"Judul Baru\" dan punya class aktif",
        pattern: "querySelector\\s*\\(",
        concept: "pilih elemen dengan document.querySelector()",
        hints: [
            "let judul = document.querySelector(\"#judul\");",
            "judul.textContent = \"Judul Baru\"; lalu judul.classList.add(\"aktif\");"
        ],
        dom: {
            html: "<h2 id=\"judul\">Judul Lama</h2><p>Paragraf ini tidak perlu diubah.</p>",
            checks: [
                { selector: "#judul", text: "Judul Baru", className: "aktif" }
            ],
            clicks: []
        }
    },
    {
        title: "Logika Tebakan",
        chapter: "Bab 10 · Proyek Akhir",
        difficulty: "Sedang",
        prompt: "Buat fungsi cekTebakan(tebakan, target) yang mengembalikan \"Terlalu kecil\", \"Terlalu besar\", atau \"Benar!\". Tampilkan hasil cekTebakan(30, 50) lalu cekTebakan(50, 50).",
        starter: "// Buat fungsi cekTebakan, lalu tampilkan dua hasilnya\n",
        expected: "Terlalu kecil\nBenar!",
        pattern: "function\\s+cekTebakan\\s*\\(",
        concept: "deklarasikan function cekTebakan(...)",
        hints: [
            "Bandingkan tebakan dengan target memakai if dan else if.",
            "Jika tebakan < target kembalikan \"Terlalu kecil\"; jika sama, \"Benar!\"."
        ]
    },
    {
        title: "Jumlah Sepuluh Angka",
        chapter: "Bab 5 · Perulangan",
        difficulty: "Sedang",
        prompt: "Dengan perulangan, hitung jumlah angka 1 sampai 10, lalu tampilkan hasilnya: 55",
        starter: "let total = 0;\n// Tambahkan angka 1 sampai 10 ke total, lalu tampilkan\n",
        expected: "55",
        pattern: "(for|while)\\s*\\(",
        concept: "jumlahkan dengan perulangan, jangan tulis 55 langsung",
        hints: [
            "Di dalam perulangan: total += i;",
            "for (let i = 1; i <= 10; i++) { total += i; } lalu console.log(total);"
        ]
    },
    {
        title: "Total Harga Array",
        chapter: "Bab 6–7 · Fungsi & Array",
        difficulty: "Menantang",
        prompt: "Buat fungsi totalHarga(daftar) yang menjumlahkan semua angka di array dengan for...of. Tampilkan totalHarga([10000, 5000, 7500]).",
        starter: "// Buat fungsi totalHarga dengan for...of\n",
        expected: "22500",
        pattern: "for\\s*\\([^)]*\\bof\\b",
        concept: "ulang isi array dengan for...of",
        hints: [
            "Mulai dari let total = 0; di dalam fungsi.",
            "for (let harga of daftar) { total += harga; } lalu return total;"
        ]
    },
    {
        title: "Siswa Berprestasi",
        chapter: "Bab 4 & 8 · Kondisi & Objek",
        difficulty: "Menantang",
        prompt: "Objek siswa berisi nama \"Bima\" dan nilai 91. Jika nilai >= 90 tampilkan Bima berprestasi, selain itu tampilkan Bima terus berlatih. Programmu harus menampilkan baris pertama.",
        starter: "let siswa = { nama: \"Bima\", nilai: 91 };\n// Periksa nilai siswa dengan if...else\n",
        expected: "Bima berprestasi",
        pattern: "siswa\\.nilai",
        concept: "baca nilai dari properti siswa.nilai",
        hints: [
            "Kondisinya membandingkan siswa.nilai dengan 90.",
            "if (siswa.nilai >= 90) { console.log(siswa.nama + \" berprestasi\"); } else { ... }"
        ]
    },
    {
        title: "Ronde Terakhir",
        chapter: "Bab 7 & 10 · Array & Game",
        difficulty: "Menantang",
        prompt: "Target game adalah 42 dan tebakan pemain [10, 60, 42, 7]. Dengan perulangan, tampilkan tiap tebakan sampai yang benar ditemukan, lalu berhenti dengan break. Output: 10, 60, 42 (satu per baris).",
        starter: "let tebakan = [10, 60, 42, 7];\nlet target = 42;\n// Tampilkan tebakan sampai ketemu yang benar\n",
        expected: "10\n60\n42",
        pattern: "break",
        concept: "hentikan perulangan dengan break saat tebakan benar",
        hints: [
            "Tampilkan tebakan dulu, baru periksa apakah sama dengan target.",
            "for (let angka of tebakan) { console.log(angka); if (angka === target) { break; } }"
        ]
    }
];
