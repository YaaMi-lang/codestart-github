/* CodeStart — tantangan kode terperiksa otomatis untuk tiap pelajaran
   dan proyek mini penutup tiap bab.
   expected: output persis yang harus ditampilkan console.log
   pattern : konsep yang wajib dipakai (regex pada kode siswa) */
window.CodeStartChallenges = {
    "0-0": {
        prompt: "Tulis program pertamamu: tampilkan kalimat Halo, saya belajar pemrograman!",
        starter: "// Tulis kodemu di bawah ini\n",
        expected: "Halo, saya belajar pemrograman!",
        pattern: "console\\.log\\s*\\(",
        concept: "gunakan console.log()",
        hints: [
            "Perintah untuk menampilkan teks adalah console.log().",
            "Tulis teksnya di dalam tanda kutip: console.log(\"Halo, ...\");"
        ]
    },
    "0-1": {
        prompt: "Tampilkan sapaan untuk bahasa yang sedang kita pelajari: Halo, JavaScript!",
        starter: "// Sapa JavaScript di sini\n",
        expected: "Halo, JavaScript!",
        pattern: "console\\.log\\s*\\(",
        concept: "gunakan console.log()",
        hints: [
            "Sama seperti pelajaran sebelumnya, pakai console.log().",
            "Perhatikan huruf besar pada JavaScript dan tanda seru di akhir."
        ]
    },
    "0-2": {
        prompt: "Tampilkan dua baris: Halo dunia! lalu hasil perhitungan 10 + 5.",
        starter: "console.log(\"Halo dunia!\");\n// Tambahkan baris kedua: tampilkan hasil 10 + 5\n",
        expected: "Halo dunia!\n15",
        pattern: "10\\s*\\+\\s*5",
        concept: "hitung 10 + 5 di dalam kode, jangan tulis 15 langsung",
        hints: [
            "Angka tidak perlu tanda kutip agar dihitung JavaScript.",
            "Baris kedua: console.log(10 + 5);"
        ]
    },
    "0-3": {
        prompt: "Tulis komentar satu baris, lalu tampilkan: Kode tetap berjalan",
        starter: "// Tulis komentarmu di baris ini\n",
        expected: "Kode tetap berjalan",
        pattern: "^\\s*//",
        concept: "awali dengan komentar //",
        hints: [
            "Komentar satu baris diawali dua garis miring.",
            "Setelah komentar, tambahkan console.log(\"Kode tetap berjalan\");"
        ]
    },
    "1-0": {
        prompt: "Buat variabel nama berisi \"Coder\", lalu tampilkan: Halo, Coder",
        starter: "// Buat variabel nama, lalu tampilkan sapaannya\n",
        expected: "Halo, Coder",
        pattern: "(let|const)\\s+nama\\s*=",
        concept: "deklarasikan variabel nama dengan let atau const",
        hints: [
            "Simpan teksnya dulu: let nama = \"Coder\";",
            "Gabungkan dengan tanda + : console.log(\"Halo, \" + nama);"
        ]
    },
    "1-1": {
        prompt: "Mulai dengan let skor = 10, ubah nilainya menjadi 25, lalu tampilkan skor.",
        starter: "let skor = 10;\n// Ubah nilai skor menjadi 25, lalu tampilkan\n",
        expected: "25",
        pattern: "skor\\s*(=\\s*25|\\+=\\s*15)",
        concept: "perbarui nilai skor (skor = 25 atau skor += 15)",
        hints: [
            "Variabel let bisa diberi nilai baru tanpa menulis let lagi.",
            "Tulis skor = 25; sebelum console.log(skor);"
        ]
    },
    "1-2": {
        prompt: "Simpan kota \"Jakarta\" dan tahun 2026 dalam variabel, lalu tampilkan: Jakarta 2026",
        starter: "// Buat variabel kota (string) dan tahun (number)\n",
        expected: "Jakarta 2026",
        pattern: "(let|const)\\s+kota\\s*=.*(let|const)\\s+tahun\\s*=",
        concept: "buat variabel kota dan tahun",
        hints: [
            "Teks memakai tanda kutip, angka tidak.",
            "console.log(kota + \" \" + tahun); — perhatikan spasi di tengah."
        ]
    },
    "1-3": {
        prompt: "Tampilkan tiga baris berurutan: true, null, lalu undefined.",
        starter: "let sudahLogin = true;\nlet namaPengguna = null;\nlet alamat;\n// Tampilkan ketiganya, satu per baris\n",
        expected: "true\nnull\nundefined",
        pattern: "console\\.log\\s*\\(\\s*sudahLogin\\s*\\)",
        concept: "tampilkan variabelnya, bukan teks \"true\"",
        hints: [
            "Setiap console.log() membuat baris baru.",
            "Tampilkan sudahLogin, namaPengguna, lalu alamat secara berurutan."
        ]
    },
    "1-4": {
        prompt: "Dengan variabel nama = \"Rani\" dan poin = 80, tampilkan: Halo, Rani! Poinmu 80.",
        starter: "let nama = \"Rani\";\nlet poin = 80;\n// Gabungkan menjadi satu kalimat\n",
        expected: "Halo, Rani! Poinmu 80.",
        pattern: "nama.*poin|poin.*nama",
        concept: "pakai kedua variabel nama dan poin",
        hints: [
            "Susun kalimatnya dari potongan teks dan variabel dengan tanda +.",
            "console.log(\"Halo, \" + nama + \"! Poinmu \" + poin + \".\");"
        ]
    },
    "2-0": {
        prompt: "Kasir sederhana: harga 15000, jumlah 3. Tampilkan totalnya, lalu tambahkan ongkir 5000 dengan += dan tampilkan total akhir.",
        starter: "let harga = 15000;\nlet jumlah = 3;\nlet total = harga * jumlah;\n// Tampilkan total, tambahkan ongkir, tampilkan lagi\n",
        expected: "45000\n50000",
        pattern: "total\\s*\\+=",
        concept: "pakai operator penugasan total +=",
        hints: [
            "Tampilkan total dulu sebelum diubah.",
            "total += 5000; sama artinya dengan total = total + 5000;"
        ]
    },
    "2-1": {
        prompt: "Tampilkan hasil perbandingan nilai >= 75 (nilai = 80), lalu hasil 5 === \"5\".",
        starter: "let nilai = 80;\n// Tampilkan dua hasil perbandingan\n",
        expected: "true\nfalse",
        pattern: "===",
        concept: "pakai perbandingan ketat ===",
        hints: [
            "Hasil perbandingan adalah true atau false.",
            "console.log(nilai >= 75); lalu console.log(5 === \"5\");"
        ]
    },
    "2-2": {
        prompt: "Tampilkan hasil terdaftar && umur >= 17 (terdaftar = true, umur = 19), lalu hasil !false.",
        starter: "let terdaftar = true;\nlet umur = 19;\n// Tampilkan dua hasil operasi logika\n",
        expected: "true\ntrue",
        pattern: "&&",
        concept: "gabungkan kondisi dengan &&",
        hints: [
            "&& bernilai true hanya jika kedua sisi benar.",
            "console.log(terdaftar && umur >= 17); lalu console.log(!false);"
        ]
    },
    "2-3": {
        prompt: "Tampilkan hasil (2 + 3) * 4, lalu hasil 2 + 3 * 4. Perhatikan bedanya!",
        starter: "// Tampilkan dua perhitungan ini\n",
        expected: "20\n14",
        pattern: "\\(\\s*2\\s*\\+\\s*3\\s*\\)\\s*\\*\\s*4",
        concept: "pakai tanda kurung pada perhitungan pertama",
        hints: [
            "Tanda kurung mengubah urutan perhitungan.",
            "Tanpa kurung, perkalian dikerjakan sebelum penjumlahan."
        ]
    },
    "3-0": {
        prompt: "Jika umur >= 17, tampilkan: Boleh membuat KTP (umur = 20).",
        starter: "let umur = 20;\n// Tulis kondisi if di sini\n",
        expected: "Boleh membuat KTP",
        pattern: "if\\s*\\(",
        concept: "pakai pernyataan if",
        hints: [
            "Blok if berjalan saat kondisinya true.",
            "if (umur >= 17) { console.log(\"Boleh membuat KTP\"); }"
        ]
    },
    "3-1": {
        prompt: "Ubah hujan menjadi true, lalu dengan if...else tampilkan: Bawa payung",
        starter: "let hujan = false;\n\nif (hujan) {\n    console.log(\"Bawa payung\");\n} else {\n    console.log(\"Tidak perlu payung\");\n}\n",
        expected: "Bawa payung",
        pattern: "hujan\\s*=\\s*true",
        concept: "ubah nilai hujan menjadi true",
        hints: [
            "Cabang yang berjalan ditentukan nilai hujan.",
            "Cukup ubah baris pertama menjadi let hujan = true;"
        ]
    },
    "3-2": {
        prompt: "Dengan nilai = 92 dan rangkaian if / else if / else, tampilkan kategori: A",
        starter: "let nilai = 92;\n// Tentukan kategori: >=90 A, >=80 B, selain itu C\n",
        expected: "A",
        pattern: "else\\s+if",
        concept: "pakai else if untuk kondisi kedua",
        hints: [
            "Periksa kategori tertinggi terlebih dahulu.",
            "if (nilai >= 90) { ... } else if (nilai >= 80) { ... } else { ... }"
        ]
    },
    "3-3": {
        prompt: "Dengan operator ternary dan lulus = false, tampilkan: Belum lulus",
        starter: "let lulus = false;\n// Pakai ternary: kondisi ? nilaiBenar : nilaiSalah\n",
        expected: "Belum lulus",
        pattern: "\\?.*:",
        concept: "pakai operator ternary ? :",
        hints: [
            "Bentuknya: kondisi ? \"jika benar\" : \"jika salah\".",
            "let hasil = lulus ? \"Lulus\" : \"Belum lulus\"; lalu tampilkan hasil."
        ]
    },
    "3-4": {
        prompt: "Pemain boleh ikut jika terdaftar DAN umur >= 17. Dengan terdaftar = true dan umur = 19, tampilkan: Boleh ikut",
        starter: "let terdaftar = true;\nlet umur = 19;\n// Gabungkan kedua syarat dalam satu if\n",
        expected: "Boleh ikut",
        pattern: "if\\s*\\([^)]*&&",
        concept: "gabungkan syarat dengan && di dalam if",
        hints: [
            "Kedua syarat harus benar sekaligus.",
            "if (terdaftar && umur >= 17) { console.log(\"Boleh ikut\"); } else { ... }"
        ]
    },
    "4-0": {
        prompt: "Dengan perulangan, tampilkan kata Belajar sebanyak 3 baris.",
        starter: "// Ulangi console.log(\"Belajar\") tiga kali\n",
        expected: "Belajar\nBelajar\nBelajar",
        pattern: "(for|while)\\s*\\(",
        concept: "pakai perulangan for atau while",
        hints: [
            "Satu console.log() di dalam perulangan bisa tampil berkali-kali.",
            "for (let i = 1; i <= 3; i++) { console.log(\"Belajar\"); }"
        ]
    },
    "4-1": {
        prompt: "Dengan perulangan for, tampilkan angka 1 sampai 5, satu angka per baris.",
        starter: "// Tampilkan angka 1, 2, 3, 4, 5\n",
        expected: "1\n2\n3\n4\n5",
        pattern: "for\\s*\\(",
        concept: "pakai perulangan for",
        hints: [
            "Nilai i berubah setiap putaran: tampilkan i, bukan angka tetap.",
            "for (let i = 1; i <= 5; i++) { console.log(i); }"
        ]
    },
    "4-2": {
        prompt: "Dengan perulangan while, buat hitung mundur: 3, 2, 1 (satu angka per baris).",
        starter: "let angka = 3;\n// Hitung mundur dengan while\n",
        expected: "3\n2\n1",
        pattern: "while\\s*\\(",
        concept: "pakai perulangan while",
        hints: [
            "Kurangi angka setiap putaran agar perulangan berhenti.",
            "while (angka >= 1) { console.log(angka); angka--; }"
        ]
    },
    "4-3": {
        prompt: "Ulangi i dari 1 sampai 5, tetapi berhenti dengan break saat i === 3 sebelum menampilkannya. Output: 1 lalu 2.",
        starter: "// Pakai for dan break\n",
        expected: "1\n2",
        pattern: "break",
        concept: "hentikan perulangan dengan break",
        hints: [
            "Periksa i === 3 sebelum console.log(i).",
            "if (i === 3) { break; } diletakkan di awal isi perulangan."
        ]
    },
    "4-4": {
        prompt: "Mini project penghitung: tampilkan bilangan genap 2, 4, 6, 8, 10 (satu per baris).",
        starter: "// Tampilkan bilangan genap sampai 10\n",
        expected: "2\n4\n6\n8\n10",
        pattern: "(for|while)\\s*\\(",
        concept: "pakai perulangan",
        hints: [
            "Mulai dari 2 dan naikkan 2 setiap putaran.",
            "for (let i = 2; i <= 10; i += 2) { console.log(i); }"
        ]
    },
    "5-0": {
        "prompt": "Buat fungsi sapaWarung yang menampilkan Selamat datang di Warung CodeStart!, lalu panggil fungsi itu dua kali.",
        "starter": "// Buat fungsi sapaWarung, lalu panggil dua kali\n",
        "expected": "Selamat datang di Warung CodeStart!\nSelamat datang di Warung CodeStart!",
        "pattern": "function\\s+sapaWarung\\s*\\(",
        "concept": "deklarasikan function sapaWarung",
        "hints": [
            "Isi fungsi cukup satu console.log().",
            "Setelah definisi, tulis sapaWarung(); dua kali."
        ]
    },
    "5-1": {
        "prompt": "Buat fungsi perkenalan(nama, umur) yang menampilkan: Nama saya Rani, umur 17 tahun. Panggil dengan argumen \"Rani\" dan 17.",
        "starter": "// Buat fungsi perkenalan(nama, umur), lalu panggil\n",
        "expected": "Nama saya Rani, umur 17 tahun",
        "pattern": "function\\s+perkenalan\\s*\\(\\s*nama\\s*,\\s*umur\\s*\\)",
        "concept": "buat fungsi dengan parameter nama dan umur",
        "hints": [
            "Di dalam fungsi gabungkan teks dengan parameter nama dan umur.",
            "Panggil: perkenalan(\"Rani\", 17);"
        ]
    },
    "5-2": {
        "prompt": "Buat fungsi kaliDua(angka) yang mengembalikan angka * 2. Tampilkan hasil kaliDua(21).",
        "starter": "// Buat fungsi kaliDua dengan return\n",
        "expected": "42",
        "pattern": "return\\s+angka\\s*\\*\\s*2",
        "concept": "kembalikan angka * 2 dengan return",
        "hints": [
            "Di dalam fungsi: return angka * 2;",
            "Tampilkan dengan console.log(kaliDua(21));"
        ]
    },
    "5-3": {
        "prompt": "Buat arrow function kurang(a, b) yang mengembalikan a - b. Tampilkan hasil kurang(50, 8).",
        "starter": "// Buat arrow function kurang\n",
        "expected": "42",
        "pattern": "=>",
        "concept": "pakai arrow function =>",
        "hints": [
            "Bentuknya: const kurang = (a, b) => a - b;",
            "Tampilkan dengan console.log(kurang(50, 8));"
        ]
    },
    "5-4": {
        "prompt": "Buat fungsi hargaDiskon(harga, persen) yang mengembalikan harga setelah diskon. Tampilkan hasil hargaDiskon(80000, 25).",
        "starter": "// Buat fungsi hargaDiskon(harga, persen)\n",
        "expected": "60000",
        "pattern": "return",
        "concept": "kembalikan harga akhir dengan return",
        "hints": [
            "Potongan = harga * persen / 100.",
            "return harga - potongan; lalu tampilkan hasilnya."
        ]
    },
    "6-0": {
        "prompt": "Buat array kota berisi \"Jakarta\", \"Bandung\", \"Surabaya\". Tampilkan item pertama lalu item ketiga.",
        "starter": "// Buat array kota, tampilkan item pertama dan ketiga\n",
        "expected": "Jakarta\nSurabaya",
        "pattern": "\\[\\s*\\\"Jakarta\\\"",
        "concept": "buat array dengan kurung siku",
        "hints": [
            "Item pertama indeksnya 0, item ketiga indeksnya 2.",
            "console.log(kota[0]); lalu console.log(kota[2]);"
        ]
    },
    "6-1": {
        "prompt": "Mulai dari let menu = [\"nasi\", \"ayam\"]; tambahkan \"es teh\" dengan push, lalu tampilkan menu.length dan item terakhir menu[2].",
        "starter": "let menu = [\"nasi\", \"ayam\"];\n// Tambahkan \"es teh\", lalu tampilkan length dan item terakhir\n",
        "expected": "3\nes teh",
        "pattern": "\\.push\\s*\\(",
        "concept": "tambah item dengan push()",
        "hints": [
            "menu.push(\"es teh\"); membuat length menjadi 3.",
            "Item terakhir ada di indeks 2."
        ]
    },
    "6-2": {
        "prompt": "Dengan for...of, tampilkan tiap isi array angka [5, 10, 15] dikali 2, satu per baris.",
        "starter": "let angka = [5, 10, 15];\n// Ulangi dengan for...of, tampilkan tiap angka dikali 2\n",
        "expected": "10\n20\n30",
        "pattern": "for\\s*\\(\\s*let\\s+\\w+\\s+of\\s+",
        "concept": "pakai perulangan for...of",
        "hints": [
            "for (let n of angka) { ... }",
            "Di dalamnya: console.log(n * 2);"
        ]
    },
    "6-3": {
        "prompt": "Dengan array belanja = [\"beras\", \"gula\", \"kopi\"], tampilkan hasil includes(\"gula\") lalu indexOf(\"kopi\").",
        "starter": "let belanja = [\"beras\", \"gula\", \"kopi\"];\n// Tampilkan includes(\"gula\") dan indexOf(\"kopi\")\n",
        "expected": "true\n2",
        "pattern": "\\.includes\\s*\\(",
        "concept": "periksa isi dengan includes()",
        "hints": [
            "includes menjawab true/false.",
            "indexOf(\"kopi\") adalah 2 karena indeks mulai dari 0."
        ]
    },
    "6-4": {
        "prompt": "Mulai dari belanja = [\"beras\", \"telur\"], push \"susu\", lalu tampilkan daftar bernomor: 1. beras / 2. telur / 3. susu.",
        "starter": "let belanja = [\"beras\", \"telur\"];\n// push \"susu\", lalu tampilkan daftar bernomor\n",
        "expected": "1. beras\n2. telur\n3. susu",
        "pattern": "\\.push\\s*\\(",
        "concept": "tambah item dengan push()",
        "hints": [
            "Setelah push, ulangi dengan for dan belanja.length.",
            "console.log((i + 1) + \". \" + belanja[i]);"
        ]
    },
    "7-0": {
        "prompt": "Buat objek buku dengan properti judul \"Laskar Pelangi\" dan halaman 529. Tampilkan judul lalu halaman.",
        "starter": "// Buat objek buku, tampilkan judul dan halaman\n",
        "expected": "Laskar Pelangi\n529",
        "pattern": "\\{\\s*judul\\s*:",
        "concept": "buat objek dengan properti judul",
        "hints": [
            "Tulis properti dipisahkan koma di dalam { }.",
            "Ambil nilainya dengan buku.judul dan buku.halaman."
        ]
    },
    "7-1": {
        "prompt": "Mulai dari siswa = { nama: \"Budi\", nilai: 70 }. Ubah nilai menjadi 85, tambahkan properti lulus = true, lalu tampilkan nilai dan lulus.",
        "starter": "let siswa = { nama: \"Budi\", nilai: 70 };\n// Ubah nilai, tambah properti lulus, tampilkan\n",
        "expected": "85\ntrue",
        "pattern": "siswa\\.nilai\\s*=\\s*85",
        "concept": "ubah properti nilai menjadi 85",
        "hints": [
            "siswa.nilai = 85; mengubah nilai lama.",
            "siswa.lulus = true; menambah properti baru."
        ]
    },
    "7-2": {
        "prompt": "Buat objek dompet dengan properti isi = 50000 dan method tampilkan yang menampilkan: Isi dompet: 50000. Panggil method-nya.",
        "starter": "// Buat objek dompet dengan method tampilkan\n",
        "expected": "Isi dompet: 50000",
        "pattern": "this\\.isi",
        "concept": "pakai this.isi di dalam method",
        "hints": [
            "Method ditulis sebagai properti berisi function.",
            "Di dalamnya: console.log(\"Isi dompet: \" + this.isi);"
        ]
    },
    "7-3": {
        "prompt": "Buat array menu berisi objek { nama: \"Nasi Goreng\", harga: 15000 } dan { nama: \"Mie Ayam\", harga: 12000 }. Tampilkan \"Nasi Goreng - 15000\" lalu \"Mie Ayam - 12000\" dengan for...of.",
        "starter": "// Buat array menu berisi objek, tampilkan dengan for...of\n",
        "expected": "Nasi Goreng - 15000\nMie Ayam - 12000",
        "pattern": "for\\s*\\(\\s*let\\s+\\w+\\s+of\\s+",
        "concept": "ulangi array dengan for...of",
        "hints": [
            "Tiap item adalah objek dengan properti nama dan harga.",
            "console.log(item.nama + \" - \" + item.harga);"
        ]
    },
    "7-4": {
        "prompt": "Dengan daftar siswa Rani 90, Budi 60, Dewi 80 (array objek), tampilkan nama yang lulus (nilai >= 75), satu per baris.",
        "starter": "let daftar = [\n    { nama: \"Rani\", nilai: 90 },\n    { nama: \"Budi\", nilai: 60 },\n    { nama: \"Dewi\", nilai: 80 }\n];\n// Tampilkan nama yang lulus\n",
        "expected": "Rani\nDewi",
        "pattern": "if\\s*\\([^)]*>=\\s*75",
        "concept": "saring dengan if nilai >= 75",
        "hints": [
            "Ulangi daftar dengan for...of.",
            "Di dalam if, tampilkan siswa.nama saja."
        ]
    },
    "8-0": {
        "prompt": "Di pratinjau ada judul #judul bertuliskan \"Judul Awal\". Ubah teksnya menjadi: Halo, DOM!",
        "starter": "let judul = document.querySelector(\"#judul\");\n// Ubah teks judul di sini\n",
        "expected": "Teks #judul menjadi \"Halo, DOM!\"",
        "pattern": "textContent\\s*=",
        "concept": "ubah teks lewat textContent",
        "hints": [
            "Elemennya sudah diambil ke variabel judul.",
            "judul.textContent = \"Halo, DOM!\";"
        ],
        "dom": {
            "html": "<h2 id=\"judul\">Judul Awal</h2><p>Pratinjau halaman mini CodeStart.</p>",
            "checks": [
                {
                    "selector": "#judul",
                    "text": "Halo, DOM!"
                }
            ]
        }
    },
    "8-1": {
        "prompt": "Di pratinjau ada harga #harga bertuliskan \"Rp0\". Ubah menjadi Rp15.000 dengan querySelector dan textContent.",
        "starter": "// Ambil elemen #harga dan ubah teksnya\n",
        "expected": "Teks #harga menjadi \"Rp15.000\"",
        "pattern": "querySelector\\s*\\(\\s*\\\"#harga\\\"\\s*\\)",
        "concept": "ambil elemen dengan querySelector(\"#harga\")",
        "hints": [
            "let harga = document.querySelector(\"#harga\");",
            "Lalu harga.textContent = \"Rp15.000\";"
        ],
        "dom": {
            "html": "<p>Es Teh Manis</p><p id=\"harga\">Rp0</p>",
            "checks": [
                {
                    "selector": "#harga",
                    "text": "Rp15.000"
                }
            ]
        }
    },
    "8-2": {
        "prompt": "Di pratinjau ada kotak #kotak. Tambahkan class \"aktif\" dan ubah warna latarnya (style.backgroundColor) menjadi warna pilihanmu.",
        "starter": "let kotak = document.querySelector(\"#kotak\");\n// Tambahkan class aktif dan ubah warna latar\n",
        "expected": "#kotak punya class \"aktif\" dan warna latar berubah",
        "pattern": "classList\\.add\\s*\\(\\s*\\\"aktif\\\"\\s*\\)",
        "concept": "tambah class dengan classList.add(\"aktif\")",
        "hints": [
            "kotak.classList.add(\"aktif\");",
            "kotak.style.backgroundColor = \"gold\"; (warna bebas)."
        ],
        "dom": {
            "html": "<div id=\"kotak\" style=\"padding:16px;border:2px solid #1c2430;\">Kotak pratinjau</div>",
            "checks": [
                {
                    "selector": "#kotak",
                    "className": "aktif",
                    "styleSet": "backgroundColor"
                }
            ]
        }
    },
    "8-3": {
        "prompt": "Di pratinjau ada tombol #tombolSuka dan angka #jumlah (0). Buat agar setiap klik menambah jumlah. Pemeriksa akan mengklik tombol 1 kali; jumlah harus menjadi 1.",
        "starter": "let tombol = document.querySelector(\"#tombolSuka\");\nlet jumlah = document.querySelector(\"#jumlah\");\nlet hitung = 0;\n// Tambahkan event listener klik di sini\n",
        "expected": "Setelah 1 klik, teks #jumlah menjadi \"1\"",
        "pattern": "addEventListener\\s*\\(\\s*\\\"click\\\"",
        "concept": "tanggapi klik dengan addEventListener(\"click\", ...)",
        "hints": [
            "tombol.addEventListener(\"click\", function () { ... });",
            "Di dalamnya: hitung++; jumlah.textContent = hitung;"
        ],
        "dom": {
            "html": "<button id=\"tombolSuka\" type=\"button\">❤️ Suka</button> <span id=\"jumlah\">0</span>",
            "clicks": [
                "#tombolSuka"
            ],
            "checks": [
                {
                    "selector": "#jumlah",
                    "text": "1"
                }
            ]
        }
    },
    "8-4": {
        "prompt": "Di pratinjau ada tombol #tambah dan skor #skor (0). Buat penghitungnya: pemeriksa mengklik 3 kali, skor harus menjadi 3.",
        "starter": "let tombol = document.querySelector(\"#tambah\");\nlet skor = document.querySelector(\"#skor\");\nlet nilai = 0;\n// Buat event klik penghitung di sini\n",
        "expected": "Setelah 3 klik, teks #skor menjadi \"3\"",
        "pattern": "addEventListener\\s*\\(\\s*\\\"click\\\"",
        "concept": "tanggapi klik dengan addEventListener(\"click\", ...)",
        "hints": [
            "Sama seperti pelajaran sebelumnya, tapi tombol dan skornya beda id.",
            "Di dalam handler: nilai++; skor.textContent = nilai;"
        ],
        "dom": {
            "html": "<button id=\"tambah\" type=\"button\">+ Tambah Skor</button> <strong id=\"skor\">0</strong>",
            "clicks": [
                "#tambah",
                "#tambah",
                "#tambah"
            ],
            "checks": [
                {
                    "selector": "#skor",
                    "text": "3"
                }
            ]
        }
    },
    "9-0": {
        "prompt": "Buat variabel batasBawah = 1, batasAtas = 100, maksPercobaan = 7. Tampilkan: Tebak angka 1-100 dalam 7 percobaan (gabungkan dari variabelnya).",
        "starter": "// Buat variabel aturan game, lalu tampilkan\n",
        "expected": "Tebak angka 1-100 dalam 7 percobaan",
        "pattern": "maksPercobaan\\s*=\\s*7",
        "concept": "buat variabel maksPercobaan = 7",
        "hints": [
            "Gabungkan teks dan variabel dengan tanda +.",
            "console.log(\"Tebak angka \" + batasBawah + \"-\" + batasAtas + \" dalam \" + maksPercobaan + \" percobaan\");"
        ]
    },
    "9-1": {
        "prompt": "Buat fungsi cekTebakan(tebakan, target) yang mengembalikan \"Terlalu kecil\", \"Terlalu besar\", atau \"Benar!\". Tampilkan hasil untuk tebakan 30, 70, dan 50 terhadap target 50.",
        "starter": "// Buat fungsi cekTebakan, uji tiga tebakan\n",
        "expected": "Terlalu kecil\nTerlalu besar\nBenar!",
        "pattern": "function\\s+cekTebakan\\s*\\(",
        "concept": "buat function cekTebakan",
        "hints": [
            "Bandingkan tebakan dengan target memakai if.",
            "Tampilkan tiga baris: cekTebakan(30, 50), (70, 50), (50, 50)."
        ]
    },
    "9-2": {
        "prompt": "Buat fungsi hitungSkor(percobaan) = 110 - percobaan * 10 dan masihBisaMain(percobaan) yang true jika percobaan < 7. Tampilkan hitungSkor(3), masihBisaMain(3), lalu masihBisaMain(7).",
        "starter": "// Buat fungsi hitungSkor dan masihBisaMain\n",
        "expected": "80\ntrue\nfalse",
        "pattern": "function\\s+hitungSkor\\s*\\(",
        "concept": "buat function hitungSkor",
        "hints": [
            "hitungSkor mengembalikan 110 - percobaan * 10.",
            "masihBisaMain mengembalikan percobaan < 7."
        ]
    },
    "9-3": {
        "prompt": "Simulasikan game: target 50, tebakan [30, 70, 50]. Tampilkan petunjuk tiap tebakan, lalu baris: Menang dalam 3 percobaan, skor 80.",
        "starter": "function cekTebakan(tebakan, target) {\n    if (tebakan < target) return \"Terlalu kecil\";\n    if (tebakan > target) return \"Terlalu besar\";\n    return \"Benar!\";\n}\nlet tebakan = [30, 70, 50];\n// Ulangi tebakan, tampilkan petunjuk dan hasil akhir\n",
        "expected": "Terlalu kecil\nTerlalu besar\nBenar!\nMenang dalam 3 percobaan, skor 80",
        "pattern": "for\\s*\\(",
        "concept": "ulangi tebakan dengan perulangan",
        "hints": [
            "Pakai for dengan indeks i agar tahu nomor percobaan (i + 1).",
            "Saat tebakan === 50, tampilkan baris menang lalu break."
        ]
    }
};

window.CodeStartProjects = {
    "1": {
        title: "Kartu Sapaan Digital",
        prompt: "Buat program sapaan pertamamu. Tampilkan dua baris persis seperti output yang diharapkan, memakai komentar di baris pertama kode.",
        starter: "// Proyek Bab 1: Kartu Sapaan Digital\n",
        expected: "Halo, saya belajar JavaScript!\nHari ini saya menulis program pertama.",
        pattern: "^\\s*//",
        concept: "awali kode dengan komentar",
        hints: [
            "Dua console.log() menghasilkan dua baris.",
            "Samakan teksnya persis, termasuk tanda seru dan titik."
        ]
    },
    "2": {
        title: "Profil Pemain",
        prompt: "Simpan nama \"Rani\", level 5, dan status aktif true dalam variabel. Tampilkan: Rani - Level 5 - Aktif: true",
        starter: "// Proyek Bab 2: Profil Pemain\n",
        expected: "Rani - Level 5 - Aktif: true",
        pattern: "(let|const)\\s+nama\\s*=",
        concept: "simpan data pemain dalam variabel",
        hints: [
            "Buat tiga variabel: nama, level, dan aktif.",
            "Gabungkan dengan \" - \" dan \": \" sebagai pemisah."
        ]
    },
    "3": {
        title: "Kasir Warung",
        prompt: "Harga nasi 12000, jumlah 2, ongkir 5000. Hitung total dengan operator, tambahkan ongkir memakai +=, lalu tampilkan: Total bayar: 29000",
        starter: "let harga = 12000;\nlet jumlah = 2;\n// Hitung total, tambahkan ongkir, tampilkan\n",
        expected: "Total bayar: 29000",
        pattern: "\\+=",
        concept: "tambahkan ongkir dengan +=",
        hints: [
            "total = harga * jumlah, lalu total += 5000.",
            "console.log(\"Total bayar: \" + total);"
        ]
    },
    "4": {
        title: "Cek Kelulusan",
        prompt: "Nilai akhir 78. Jika >= 90 tampilkan A, >= 75 tampilkan Lulus, selain itu Belum lulus. Programmu harus menampilkan: Lulus",
        starter: "let nilai = 78;\n// Tentukan hasil dengan if / else if / else\n",
        expected: "Lulus",
        pattern: "else\\s+if",
        concept: "pakai rangkaian if / else if / else",
        hints: [
            "78 tidak mencapai 90, tetapi melewati 75.",
            "Urutkan pemeriksaan dari syarat tertinggi."
        ]
    },
    "5": {
        title: "Penghitung Skor Permainan",
        prompt: "Skor mulai 0. Dengan perulangan 5 putaran, tambahkan 10 poin tiap putaran dan tampilkan skor tiap putaran: 10, 20, 30, 40, 50.",
        starter: "let skor = 0;\n// Ulangi 5 kali: skor += 10, lalu tampilkan skor\n",
        expected: "10\n20\n30\n40\n50",
        pattern: "(for|while)\\s*\\(",
        concept: "pakai perulangan",
        hints: [
            "Di dalam perulangan: skor += 10; lalu console.log(skor);",
            "for (let i = 1; i <= 5; i++) { ... }"
        ]
    },
    "6": {
        "title": "Mesin Diskon Warung",
        "prompt": "Warung memberi diskon 20% untuk belanja di atas 50000. Buat fungsi totalBayar(belanja) yang mengembalikan harga setelah diskon bila belanja > 50000, selain itu harga tetap. Tampilkan totalBayar(100000) lalu totalBayar(30000).",
        "starter": "// Proyek Bab 6: Mesin Diskon Warung\n",
        "expected": "80000\n30000",
        "pattern": "function\\s+totalBayar\\s*\\(",
        "concept": "buat function totalBayar",
        "hints": [
            "Di dalam fungsi pakai if (belanja > 50000) untuk menentukan diskon.",
            "Diskon 20% artinya bayar 80%: return belanja * 80 / 100;"
        ]
    },
    "7": {
        "title": "Daftar Belanja Keluarga",
        "prompt": "Buat array belanja berisi \"beras\", \"minyak\", \"gula\". Tambahkan \"kopi\" dengan push. Tampilkan \"Total item: 4\" lalu tiap item dengan for...of, satu per baris.",
        "starter": "// Proyek Bab 7: Daftar Belanja Keluarga\n",
        "expected": "Total item: 4\nberas\nminyak\ngula\nkopi",
        "pattern": "for\\s*\\(\\s*let\\s+\\w+\\s+of\\s+",
        "concept": "tampilkan item dengan for...of",
        "hints": [
            "Setelah push, belanja.length adalah 4.",
            "console.log(\"Total item: \" + belanja.length); lalu for...of."
        ]
    },
    "8": {
        "title": "Kartu Data Siswa",
        "prompt": "Buat objek siswa dengan nama \"Dewi\", kelas \"11 IPA\", nilai 88, dan method kartu yang menampilkan: Dewi - 11 IPA - Nilai 88. Panggil method kartu.",
        "starter": "// Proyek Bab 8: Kartu Data Siswa\n",
        "expected": "Dewi - 11 IPA - Nilai 88",
        "pattern": "this\\.nama",
        "concept": "pakai this.nama di dalam method",
        "hints": [
            "Method kartu menggabungkan this.nama, this.kelas, dan this.nilai.",
            "Panggil dengan siswa.kartu();"
        ]
    },
    "9": {
        "title": "Tombol Penghitung Skor",
        "prompt": "Di pratinjau ada tombol #tombolSkor, skor #skor (0), dan pesan #pesan. Setiap klik menambah skor; saat skor mencapai 5, pesan menjadi \"Hebat!\". Pemeriksa mengklik 5 kali.",
        "starter": "let tombol = document.querySelector(\"#tombolSkor\");\nlet skor = document.querySelector(\"#skor\");\nlet pesan = document.querySelector(\"#pesan\");\nlet nilai = 0;\n// Buat penghitung skor + pesan Hebat! di sini\n",
        "expected": "Setelah 5 klik, #skor \"5\" dan #pesan \"Hebat!\"",
        "pattern": "addEventListener\\s*\\(\\s*\\\"click\\\"",
        "concept": "tanggapi klik dengan addEventListener(\"click\", ...)",
        "hints": [
            "Di dalam handler naikkan nilai, perbarui skor.textContent.",
            "Tambahkan if (nilai >= 5) { pesan.textContent = \"Hebat!\"; }"
        ],
        "dom": {
            "html": "<button id=\"tombolSkor\" type=\"button\">⭐ Klik untuk Skor</button> <strong id=\"skor\">0</strong><p id=\"pesan\">Ayo klik!</p>",
            "clicks": [
                "#tombolSkor",
                "#tombolSkor",
                "#tombolSkor",
                "#tombolSkor",
                "#tombolSkor"
            ],
            "checks": [
                {
                    "selector": "#skor",
                    "text": "5"
                },
                {
                    "selector": "#pesan",
                    "text": "Hebat!"
                }
            ]
        }
    },
    "10": {
        "title": "Game Tebak Angka",
        "prompt": "Tulis fungsi mainkan(tebakan, target) yang menampilkan petunjuk tiap tebakan dan berhenti saat benar, lalu menampilkan \"Skor akhir: X\" (110 - percobaan * 10). Uji dengan mainkan([10, 90, 50], 50). Di bawah tantangan ini ada game nyatanya yang bisa kamu mainkan!",
        "starter": "// Proyek Akhir Bab 10: Game Tebak Angka\nfunction cekTebakan(tebakan, target) {\n    if (tebakan < target) return \"Terlalu kecil\";\n    if (tebakan > target) return \"Terlalu besar\";\n    return \"Benar!\";\n}\n// Buat fungsi mainkan(tebakan, target), lalu panggil mainkan([10, 90, 50], 50)\n",
        "expected": "Terlalu kecil\nTerlalu besar\nBenar!\nSkor akhir: 80",
        "pattern": "function\\s+mainkan\\s*\\(",
        "concept": "buat function mainkan",
        "hints": [
            "Di dalam mainkan, ulangi array tebakan dengan for berindeks.",
            "Saat tebakan benar: tampilkan \"Skor akhir: \" + (110 - (i + 1) * 10), lalu break."
        ]
    }
};
