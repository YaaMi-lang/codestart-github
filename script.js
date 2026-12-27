
/* ==========================================
   CODESTART
   Sistem bab, materi, navigasi, dan progres
========================================== */

"use strict";

// ==========================================
// 1. DATA PELAJARAN
// ==========================================

const chapters = [
    {
        id: 1,
        title: "Pengenalan Pemrograman",
        icon: "🚀",
        description:
            "Kenali pemrograman, JavaScript, dan cara program menampilkan hasil.",
        lessons: [
            {
                title: "Apa Itu Pemrograman?",
                duration: "5 menit",
                description:
                    "Memahami bagaimana instruksi digunakan untuk menyelesaikan masalah.",
                content: `
                    <p>Pemrograman adalah proses memberikan instruksi kepada
                    komputer agar komputer dapat melakukan tugas tertentu.</p>

                    <h3>Contoh dalam kehidupan sehari-hari</h3>
                    <p>Aplikasi kalkulator menerima angka dan operasi, kemudian
                    menghitung hasilnya. Programmer membuat instruksi yang
                    memungkinkan proses tersebut berjalan.</p>

                    <h3>Kenapa belajar pemrograman?</h3>
                    <ul>
                        <li>Melatih kemampuan berpikir logis.</li>
                        <li>Membuat website dan aplikasi.</li>
                        <li>Menyelesaikan masalah secara sistematis.</li>
                    </ul>
                `,
                code: `console.log("Saya mulai belajar coding!");`,
                question: "Apa tujuan utama pemrograman?",
                options: [
                    "Memberikan instruksi untuk menyelesaikan tugas",
                    "Menghapus semua data komputer",
                    "Menggantikan seluruh perangkat keras"
                ],
                answer: 0,
                explanation:
                    "Program berisi instruksi yang dijalankan komputer untuk melakukan tugas tertentu."
            },
            {
                title: "Mengenal JavaScript",
                duration: "5 menit",
                description:
                    "Mengenal bahasa pemrograman yang digunakan untuk membuat website interaktif.",
                content: `
                    <p>JavaScript merupakan bahasa pemrograman yang banyak
                    digunakan untuk membuat halaman web interaktif.</p>

                    <h3>Contoh penggunaan</h3>
                    <ul>
                        <li>Memeriksa formulir sebelum dikirim.</li>
                        <li>Membuat tombol yang merespons klik.</li>
                        <li>Mengembangkan permainan berbasis web.</li>
                    </ul>

                    <p>Di CodeStart, kita menggunakan JavaScript untuk
                    mempelajari konsep pemrograman secara bertahap.</p>
                `,
                code: `console.log("Halo, JavaScript!");`,
                question: "JavaScript dapat digunakan untuk apa?",
                options: [
                    "Hanya untuk menggambar di kertas",
                    "Membuat halaman web menjadi interaktif",
                    "Mengganti fungsi semua komponen laptop"
                ],
                answer: 1,
                explanation:
                    "JavaScript banyak digunakan untuk menambahkan interaksi dan logika pada website."
            },
            {
                title: "Output dengan console.log()",
                duration: "5 menit",
                description:
                    "Menampilkan teks atau hasil perhitungan di console.",
                content: `
                    <p>Perintah <code>console.log()</code> digunakan untuk
                    menampilkan informasi di console JavaScript.</p>

                    <h3>Contoh</h3>
                    <p>Kita dapat menampilkan teks, angka, maupun hasil operasi.</p>

                    <p>Perhatikan tanda kurung dan tanda kutip pada contoh kode.</p>
                `,
                code: `console.log("Halo dunia!");
console.log(10 + 5);
console.log("Belajar coding");`,
                question: "Apa hasil dari console.log(10 + 5)?",
                options: ["105", "10 + 5", "15"],
                answer: 2,
                explanation:
                    "Karena angka tidak ditulis sebagai teks, JavaScript menghitung 10 + 5 dan menghasilkan 15."
            },
            {
                title: "Komentar dalam Kode",
                duration: "4 menit",
                description:
                    "Menambahkan catatan pada kode agar lebih mudah dipahami.",
                content: `
                    <p>Komentar adalah catatan untuk programmer. Komentar tidak
                    dijalankan sebagai instruksi program.</p>

                    <h3>Komentar satu baris</h3>
                    <p>Gunakan dua garis miring: <code>//</code>.</p>

                    <h3>Komentar beberapa baris</h3>
                    <p>Gunakan pasangan <code>/*</code> dan <code>*/</code>.</p>
                `,
                code: `// Ini adalah komentar
console.log("Kode tetap berjalan");

/*
Komentar dapat terdiri
dari beberapa baris.
*/`,
                question: "Simbol apa yang digunakan untuk komentar satu baris?",
                options: ["//", "##", "<!--"],
                answer: 0,
                explanation:
                    "JavaScript menggunakan // untuk komentar satu baris."
            }
        ]
    },

    {
        id: 2,
        title: "Variabel & Tipe Data",
        icon: "📦",
        description:
            "Simpan informasi, ubah nilai, dan kenali tipe data JavaScript.",
        lessons: [
            {
                title: "Apa Itu Variabel?",
                duration: "5 menit",
                description: "Memahami tempat penyimpanan nilai dalam program.",
                content: `
                    <p>Variabel adalah nama yang digunakan untuk merujuk pada
                    sebuah nilai dalam program.</p>

                    <p>Misalnya, variabel <code>nama</code> dapat menyimpan
                    nama pemain atau pengguna.</p>

                    <h3>Aturan dasar</h3>
                    <p>Nama variabel sebaiknya jelas, tidak diawali angka,
                    dan tidak menggunakan kata kunci JavaScript.</p>
                `,
                code: `let nama = "Yaami";
console.log(nama);`,
                question: "Apa fungsi variabel?",
                options: [
                    "Menyimpan atau merujuk pada suatu nilai",
                    "Mematikan browser",
                    "Menghapus bahasa pemrograman"
                ],
                answer: 0,
                explanation:
                    "Variabel memberi nama pada nilai agar dapat digunakan dalam program."
            },
            {
                title: "Mengenal let, const, dan var",
                duration: "5 menit",
                description: "Membuat variabel yang nilainya bisa berubah.",
                content: `
                    <p>Kata kunci <code>let</code> digunakan untuk
                    mendeklarasikan variabel yang dapat diberi nilai baru.</p>

                    <p>Nilainya dapat diperbarui selama masih berada dalam
                    cakupan variabel tersebut.</p>
                `,
                code: `let skor = 10;
skor = 20;

console.log(skor);`,
                question: "Berapa nilai skor setelah kode dijalankan?",
                options: ["10", "20", "30"],
                answer: 1,
                explanation:
                    "Nilai skor diperbarui dari 10 menjadi 20."
            },
            {
                title: "Tipe Data String dan Number",
                duration: "5 menit",
                description: "Mengenal deklarasi const untuk nilai yang tidak ditugaskan ulang.",
                content: `
                    <p><code>const</code> digunakan ketika sebuah variabel
                    tidak perlu ditugaskan ulang.</p>

                    <p>Variabel const harus diberi nilai saat deklarasi.
                    Untuk nilai sederhana seperti angka atau teks, nilai
                    tersebut tidak bisa ditugaskan ulang.</p>
                `,
                code: `const pi = 3.14;
console.log(pi);`,
                question: "Apa yang terjadi jika const pi ditugaskan ulang?",
                options: [
                    "Nilainya selalu menjadi nol",
                    "JavaScript otomatis mengganti namanya",
                    "JavaScript menghasilkan error"
                ],
                answer: 2,
                explanation:
                    "Variabel const tidak dapat ditugaskan ulang setelah deklarasi."
            },
            {
                title: "Boolean, Null, dan Undefined",
                duration: "4 menit",
                description: "Menyimpan teks dalam JavaScript.",
                content: `
                    <p>String adalah tipe data untuk teks. String dapat
                    ditulis menggunakan tanda kutip tunggal, ganda,
                    atau backtick.</p>

                    <p>Teks dan angka bisa terlihat mirip, tetapi tipe
                    datanya dapat berbeda.</p>
                `,
                code: `let game = "Valorant";
console.log(game);
console.log(typeof game);`,
                question: 'Apa hasil dari typeof "Halo"?',
                options: ["number", "string", "boolean"],
                answer: 1,
                explanation:
                    "Teks yang ditulis dalam tanda kutip memiliki tipe string."
            },
            {
                title: "Menggabungkan Variabel dan Tipe Data",
                duration: "5 menit",
                description: "Membedakan angka dengan nilai benar atau salah.",
                content: `
                    <p>Number digunakan untuk angka. Boolean memiliki
                    dua nilai, yaitu <code>true</code> dan <code>false</code>.</p>

                    <p>Boolean sering digunakan untuk menyatakan status,
                    misalnya apakah pemain menang atau belum.</p>
                `,
                code: `let umur = 20;
let menang = true;

console.log(typeof umur);
console.log(typeof menang);`,
                question: "Manakah contoh nilai Boolean?",
                options: ['"true"', "123", "true"],
                answer: 2,
                explanation:
                    'true tanpa tanda kutip adalah Boolean. "true" dengan tanda kutip adalah string.'
            }
        ]
    },

    {
        id: 3,
        title: "Operator",
        icon: "⚡",
        description:
            "Lakukan perhitungan, perbandingan, dan operasi logika.",
        lessons: [
            {
                title: "Operator Aritmatika",
                duration: "5 menit",
                description: "Melakukan perhitungan matematika.",
                content: `
                    <p>Operator aritmatika meliputi penjumlahan,
                    pengurangan, perkalian, pembagian, dan sisa bagi.</p>

                    <p>JavaScript menggunakan <code>+</code>,
                    <code>-</code>, <code>*</code>, <code>/</code>,
                    dan <code>%</code>.</p>
                `,
                code: `console.log(10 + 5);
console.log(10 - 5);
console.log(10 % 3);`,
                question: "Berapa hasil dari 10 % 3?",
                options: ["3", "1", "0"],
                answer: 1,
                explanation:
                    "Operator % menghasilkan sisa pembagian. Sisa pembagian 10 dengan 3 adalah 1."
            },
            {
                title: "Operator Perbandingan",
                duration: "5 menit",
                description: "Membandingkan dua nilai.",
                content: `
                    <p>Operator perbandingan menghasilkan nilai Boolean,
                    yaitu true atau false.</p>

                    <p>Contohnya adalah <code>></code>, <code><</code>,
                    <code>===</code>, dan <code>!==</code>.</p>

                    <p>Gunakan === ketika ingin membandingkan nilai dan tipe data
                    tanpa melakukan konversi tipe secara otomatis.</p>
                `,
                code: `console.log(5 > 3);
console.log(5 === "5");`,
                question: 'Apa hasil dari 5 === "5"?',
                options: ["true", "false", "5"],
                answer: 1,
                explanation:
                    "Angka 5 dan teks '5' berbeda tipe data, sehingga perbandingan ketat menghasilkan false."
            },
            {
                title: "Operator Logika",
                duration: "5 menit",
                description: "Menggabungkan beberapa kondisi.",
                content: `
                    <p>Operator logika membantu menggabungkan atau
                    membalik kondisi.</p>

                    <ul>
                        <li><code>&&</code>: kedua kondisi harus benar.</li>
                        <li><code>||</code>: setidaknya satu kondisi benar.</li>
                        <li><code>!</code>: membalik nilai Boolean.</li>
                    </ul>
                `,
                code: `console.log(true && false);
console.log(true || false);
console.log(!true);`,
                question: "Apa hasil dari true && false?",
                options: ["true", "false", "null"],
                answer: 1,
                explanation:
                    "Operator && menghasilkan true hanya jika kedua operand bernilai benar."
            },
            {
                title: "Gabungan Operator",
                duration: "5 menit",
                description: "Memahami urutan operasi dalam ekspresi.",
                content: `
                    <p>Ekspresi dapat menggabungkan beberapa operator.
                    Tanda kurung dapat digunakan untuk memperjelas urutan
                    perhitungan.</p>

                    <p>Perkalian dikerjakan sebelum penjumlahan, kecuali
                    urutannya diubah menggunakan tanda kurung.</p>
                `,
                code: `console.log(2 + 3 * 4);
console.log((2 + 3) * 4);`,
                question: "Berapa hasil dari (2 + 3) * 4?",
                options: ["14", "20", "24"],
                answer: 1,
                explanation:
                    "Tanda kurung membuat 2 + 3 dihitung lebih dahulu. Hasilnya 5 × 4 = 20."
            }
        ]
    },

    {
        id: 4,
        title: "Percabangan",
        icon: "🔀",
        description:
            "Buat keputusan dalam program berdasarkan kondisi.",
        lessons: [
            {
                title: "Kondisi if",
                duration: "5 menit",
                description: "Menjalankan instruksi ketika kondisi benar.",
                content: `
                    <p>Pernyataan <code>if</code> menjalankan blok kode
                    jika kondisi bernilai true.</p>

                    <p>Jika kondisi bernilai false, blok tersebut dilewati.</p>
                `,
                code: `let umur = 20;

if (umur >= 17) {
    console.log("Boleh membuat KTP");
}`,
                question: "Kapan blok if dijalankan?",
                options: [
                    "Ketika kondisi bernilai true",
                    "Ketika semua variabel dihapus",
                    "Hanya ketika halaman ditutup"
                ],
                answer: 0,
                explanation:
                    "Blok if dijalankan ketika kondisi yang diperiksa bernilai true."
            },
            {
                title: "if...else",
                duration: "5 menit",
                description: "Memilih antara dua jalur program.",
                content: `
                    <p><code>if...else</code> menyediakan dua kemungkinan.
                    Blok if dijalankan ketika kondisi benar, sedangkan
                    blok else digunakan ketika kondisi salah.</p>
                `,
                code: `let hujan = false;

if (hujan) {
    console.log("Bawa payung");
} else {
    console.log("Tidak perlu payung");
}`,
                question: 'Apa output kode tersebut?',
                options: [
                    "Bawa payung",
                    "Tidak perlu payung",
                    "Tidak ada output"
                ],
                answer: 1,
                explanation:
                    "Nilai hujan adalah false, sehingga blok else dijalankan."
            },
            {
                title: "else if",
                duration: "5 menit",
                description: "Memeriksa beberapa kondisi secara berurutan.",
                content: `
                    <p><code>else if</code> digunakan ketika ada lebih
                    dari dua kemungkinan kondisi.</p>

                    <p>Kondisi diperiksa dari atas ke bawah. Blok pertama
                    yang kondisinya benar akan dijalankan.</p>
                `,
                code: `let nilai = 85;

if (nilai >= 90) {
    console.log("A");
} else if (nilai >= 80) {
    console.log("B");
} else {
    console.log("C");
}`,
                question: "Kategori apa yang ditampilkan?",
                options: ["A", "B", "C"],
                answer: 1,
                explanation:
                    "Nilai 85 tidak mencapai 90, tetapi memenuhi kondisi nilai >= 80."
            },
            {
                title: "Operator Ternary",
                duration: "5 menit",
                description: "Menulis pilihan sederhana dalam satu ekspresi.",
                content: `
                    <p>Operator ternary menggunakan bentuk
                    <code>kondisi ? nilaiBenar : nilaiSalah</code>.</p>

                    <p>Operator ini cocok untuk pilihan sederhana. Untuk
                    logika yang kompleks, gunakan if...else agar lebih mudah
                    dibaca.</p>
                `,
                code: `let lulus = true;
let hasil = lulus ? "Lulus" : "Belum lulus";

console.log(hasil);`,
                question: "Apa nilai hasil jika lulus bernilai true?",
                options: ["Belum lulus", "Lulus", "true"],
                answer: 1,
                explanation:
                    "Ketika kondisi benar, ternary memilih nilai setelah tanda tanya."
            },
            {
                title: "Latihan Logika Kondisi",
                duration: "7 menit",
                description: "Menggabungkan kondisi untuk menentukan keputusan.",
                content: `
                    <p>Kondisi dapat digabungkan untuk menentukan
                    apakah suatu tindakan diperbolehkan.</p>

                    <p>Contohnya, pemain dapat masuk ke turnamen jika
                    sudah mendaftar dan memenuhi syarat usia.</p>
                `,
                code: `let terdaftar = true;
let umur = 19;

if (terdaftar && umur >= 17) {
    console.log("Boleh ikut");
} else {
    console.log("Belum memenuhi syarat");
}`,
                question: "Apa output jika kedua kondisi benar?",
                options: [
                    "Belum memenuhi syarat",
                    "Boleh ikut",
                    "false"
                ],
                answer: 1,
                explanation:
                    "Operator && bernilai true ketika kedua kondisi benar, sehingga blok if dijalankan."
            }
        ]
    },

    {
        id: 5,
        title: "Perulangan",
        icon: "🔁",
        description:
            "Ulangi instruksi dengan for, while, dan kontrol perulangan.",
        lessons: [
            {
                title: "Mengenal Perulangan",
                duration: "5 menit",
                description: "Memahami cara mengulang instruksi.",
                content: `
                    <p>Perulangan memungkinkan kode dijalankan beberapa kali
                    tanpa perlu menulis instruksi yang sama berulang kali.</p>

                    <p>JavaScript menyediakan beberapa bentuk perulangan,
                    seperti for dan while.</p>
                `,
                code: `for (let i = 1; i <= 3; i++) {
    console.log("Belajar");
}`,
                question: "Berapa kali teks Belajar ditampilkan?",
                options: ["1 kali", "2 kali", "3 kali"],
                answer: 2,
                explanation:
                    "Nilai i adalah 1, 2, dan 3. Jadi, perulangan berjalan tiga kali."
            },
            {
                title: "Perulangan for",
                duration: "5 menit",
                description: "Mengulang kode menggunakan nilai awal dan kondisi.",
                content: `
                    <p>Perulangan for biasanya memiliki tiga bagian:
                    inisialisasi, kondisi, dan perubahan nilai.</p>

                    <p>Perubahan nilai diperlukan agar perulangan dapat
                    berhenti ketika kondisi tidak lagi terpenuhi.</p>
                `,
                code: `for (let i = 1; i <= 4; i++) {
    console.log(i);
}`,
                question: "Apa angka terakhir yang ditampilkan?",
                options: ["3", "4", "5"],
                answer: 1,
                explanation:
                    "Perulangan berjalan selama i <= 4, sehingga angka terakhir adalah 4."
            },
            {
                title: "Perulangan while",
                duration: "5 menit",
                description: "Mengulang selama suatu kondisi bernilai true.",
                content: `
                    <p>Perulangan while memeriksa kondisi sebelum
                    menjalankan isi blok.</p>

                    <p>Pastikan ada proses yang dapat membuat kondisi
                    menjadi false. Jika tidak, perulangan bisa berjalan
                    tanpa henti.</p>
                `,
                code: `let angka = 1;

while (angka <= 3) {
    console.log(angka);
    angka++;
}`,
                question: "Apa fungsi angka++ pada contoh?",
                options: [
                    "Menambah angka sebanyak satu",
                    "Menghapus variabel angka",
                    "Menghentikan program secara langsung"
                ],
                answer: 0,
                explanation:
                    "angka++ menambah nilai angka satu per satu agar perulangan dapat berakhir."
            },
            {
                title: "Menggunakan break",
                duration: "5 menit",
                description: "Menghentikan perulangan sebelum selesai.",
                content: `
                    <p>Pernyataan <code>break</code> menghentikan
                    perulangan terdekat yang sedang berjalan.</p>

                    <p>Perintah ini berguna ketika kondisi tertentu
                    sudah terpenuhi dan pengulangan tidak perlu dilanjutkan.</p>
                `,
                code: `for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        break;
    }

    console.log(i);
}`,
                question: "Angka apa saja yang ditampilkan?",
                options: [
                    "1, 2",
                    "1, 2, 3",
                    "1, 2, 3, 4, 5"
                ],
                answer: 0,
                explanation:
                    "Ketika i mencapai 3, break menghentikan perulangan sebelum console.log(i) dijalankan."
            },
            {
                title: "Mini Project: Penghitung",
                duration: "8 menit",
                description: "Menerapkan perulangan untuk membuat penghitung.",
                content: `
                    <p>Sekarang gabungkan konsep perulangan dengan output.</p>

                    <p>Tujuan latihan adalah menampilkan angka 1 sampai 5.
                    Perhatikan nilai awal, kondisi, dan penambahan nilai.</p>

                    <h3>Tantangan</h3>
                    <p>Coba ubah nilai batas perulangan menjadi 10,
                    lalu perhatikan bagaimana output berubah.</p>
                `,
                code: `for (let i = 1; i <= 5; i++) {
    console.log(i);
}`,
                question: "Bagian mana yang menentukan batas terakhir penghitung?",
                options: [
                    "console.log(i)",
                    "Kondisi i <= 5",
                    "Nama variabel i"
                ],
                answer: 1,
                explanation:
                    "Kondisi i <= 5 menentukan kapan perulangan berlanjut dan kapan berhenti."
            }
        ]
    },
    {
        "id": 6,
        "title": "Fungsi",
        "icon": "🧩",
        "description": "Bungkus instruksi jadi fungsi yang bisa dipakai berulang kali.",
        "lessons": [
            {
                "title": "Mengenal Fungsi",
                "duration": "6 menit",
                "description": "Membuat dan memanggil fungsi pertamamu.",
                "content": "<p>Fungsi adalah kumpulan instruksi yang diberi nama. Sekali dibuat, fungsi bisa <strong>dipanggil</strong> berkali-kali tanpa menulis ulang isinya.</p>\n<p>Buat fungsi dengan kata kunci <code>function</code>, nama, tanda kurung, lalu kurung kurawal berisi instruksi. Membuat fungsi saja belum menjalankannya — kamu harus memanggil namanya diikuti <code>()</code>.</p>\n<p>Bayangkan tombol bel di warung: belnya dipasang sekali (definisi fungsi), lalu setiap ditekan bunyinya sama (panggilan fungsi).</p>",
                "code": "function sapa() {\n    console.log(\"Halo, selamat datang!\");\n}\n\nsapa();\nsapa();",
                "question": "Apa yang terjadi jika fungsi hanya dibuat tetapi tidak dipanggil?",
                "options": [
                    "Isinya langsung berjalan",
                    "Tidak ada yang berjalan",
                    "Program error"
                ],
                "answer": 1,
                "explanation": "Definisi fungsi hanya menyimpan instruksi; instruksi berjalan saat fungsi dipanggil."
            },
            {
                "title": "Parameter dan Argumen",
                "duration": "6 menit",
                "description": "Mengirim data ke dalam fungsi lewat parameter.",
                "content": "<p>Agar fungsi fleksibel, kita bisa mengirim data saat memanggilnya. Nama penampung di definisi disebut <strong>parameter</strong>, nilai yang dikirim disebut <strong>argumen</strong>.</p>\n<p>Contohnya fungsi <code>sapa(nama)</code>: parameternya <code>nama</code>. Saat dipanggil <code>sapa(\"Rani\")</code>, argumen \"Rani\" masuk ke parameter nama.</p>\n<p>Fungsi bisa punya banyak parameter, dipisahkan koma. Urutan argumen harus sesuai urutan parameter.</p>",
                "code": "function sapa(nama, kota) {\n    console.log(\"Halo \" + nama + \" dari \" + kota);\n}\n\nsapa(\"Rani\", \"Bandung\");\nsapa(\"Budi\", \"Surabaya\");",
                "question": "Pada sapa(\"Rani\"), \"Rani\" disebut apa?",
                "options": [
                    "Parameter",
                    "Argumen",
                    "Return"
                ],
                "answer": 1,
                "explanation": "Nilai yang dikirim saat memanggil fungsi adalah argumen; parameter adalah penampungnya di definisi."
            },
            {
                "title": "Mengembalikan Nilai dengan return",
                "duration": "6 menit",
                "description": "Fungsi yang menghasilkan nilai untuk dipakai lagi.",
                "content": "<p><code>console.log()</code> hanya menampilkan. Jika hasil fungsi ingin <strong>dipakai lagi</strong> — disimpan atau dihitung — gunakan <code>return</code>.</p>\n<p>Setelah <code>return</code> dijalankan, fungsi langsung berhenti dan nilai itu dikirim ke pemanggilnya. Nilai return bisa disimpan di variabel.</p>\n<p>Kasir tidak hanya meneriakkan total belanja; totalnya dicatat untuk dihitung kembaliannya. Begitulah return bekerja.</p>",
                "code": "function luasPersegi(sisi) {\n    return sisi * sisi;\n}\n\nlet hasil = luasPersegi(5);\nconsole.log(hasil);\nconsole.log(luasPersegi(3) + 1);",
                "question": "Apa perbedaan return dan console.log() di dalam fungsi?",
                "options": [
                    "return mengirim nilai ke pemanggil, console.log hanya menampilkan",
                    "Keduanya sama persis",
                    "return hanya untuk teks"
                ],
                "answer": 0,
                "explanation": "return mengembalikan nilai agar bisa disimpan/dihitung; console.log hanya menampilkannya."
            },
            {
                "title": "Arrow Function",
                "duration": "6 menit",
                "description": "Menulis fungsi dengan gaya ringkas modern.",
                "content": "<p><strong>Arrow function</strong> adalah cara ringkas menulis fungsi, ditandai panah <code>=&gt;</code>. Fungsi ini biasanya disimpan di variabel <code>const</code>.</p>\n<p>Jika isinya hanya satu ekspresi, kurung kurawal dan <code>return</code> boleh dihilangkan: <code>const tambah = (a, b) =&gt; a + b;</code></p>\n<p>Arrow function dan function biasa sama-sama fungsi; pilih yang paling mudah dibaca untuk situasinya.</p>",
                "code": "const tambah = (a, b) => a + b;\nconst sapa = nama => \"Halo, \" + nama;\n\nconsole.log(tambah(3, 4));\nconsole.log(sapa(\"Dewi\"));",
                "question": "Apa hasil const kuadrat = x => x * x; lalu kuadrat(6)?",
                "options": [
                    "12",
                    "36",
                    "x * x"
                ],
                "answer": 1,
                "explanation": "Arrow function satu ekspresi otomatis mengembalikan hasil ekspresinya: 6 * 6 = 36."
            },
            {
                "title": "Latihan: Fungsi Hitung Diskon",
                "duration": "8 menit",
                "description": "Menerapkan fungsi untuk menghitung harga setelah diskon.",
                "content": "<p>Sekarang gabungkan parameter dan return: fungsi <code>hargaDiskon(harga, persen)</code> menghitung potongan lalu mengembalikan harga akhir.</p>\n<p>Rumusnya: potongan = harga * persen / 100, harga akhir = harga - potongan. Simpan potongan di variabel lokal agar mudah dibaca.</p>\n<p>Variabel yang dibuat di dalam fungsi hanya hidup di dalam fungsi itu. Di luar, variabel tersebut tidak dikenal.</p>",
                "code": "function hargaDiskon(harga, persen) {\n    let potongan = harga * persen / 100;\n    return harga - potongan;\n}\n\nconsole.log(hargaDiskon(100000, 20));",
                "question": "Berapa hasil hargaDiskon(50000, 10)?",
                "options": [
                    "45000",
                    "5000",
                    "40000"
                ],
                "answer": 0,
                "explanation": "Potongan 10% dari 50000 adalah 5000, jadi harga akhirnya 45000."
            }
        ]
    },
    {
        "id": 7,
        "title": "Array",
        "icon": "🗂️",
        "description": "Simpan banyak data dalam satu variabel dengan array.",
        "lessons": [
            {
                "title": "Mengenal Array dan Indeks",
                "duration": "6 menit",
                "description": "Menyimpan daftar data dan mengambil itemnya.",
                "content": "<p><strong>Array</strong> menyimpan banyak nilai dalam satu variabel, ditulis dengan kurung siku: <code>let buah = [\"apel\", \"mangga\", \"jeruk\"];</code></p>\n<p>Setiap item punya nomor urut bernama <strong>indeks</strong>, dimulai dari <strong>0</strong>. Jadi <code>buah[0]</code> adalah \"apel\" dan <code>buah[2]</code> adalah \"jeruk\".</p>\n<p>Array bisa berisi teks, angka, bahkan campuran. Untuk daftar yang sejenis, isinya sebaiknya seragam.</p>",
                "code": "let buah = [\"apel\", \"mangga\", \"jeruk\"];\nconsole.log(buah[0]);\nconsole.log(buah[2]);",
                "question": "Pada array [\"a\", \"b\", \"c\"], apa isi indeks 1?",
                "options": [
                    "a",
                    "b",
                    "c"
                ],
                "answer": 1,
                "explanation": "Indeks mulai dari 0, jadi indeks 1 adalah item kedua: \"b\"."
            },
            {
                "title": "push, pop, dan length",
                "duration": "6 menit",
                "description": "Menambah, menghapus, dan menghitung isi array.",
                "content": "<p><code>push(item)</code> menambah item di akhir array, <code>pop()</code> menghapus item terakhir, dan <code>length</code> memberi tahu jumlah item.</p>\n<p>Ketiganya sangat sering dipakai: daftar belanja bertambah saat kamu ingat barang baru, berkurang saat barang sudah dibeli.</p>\n<p>Perhatikan: <code>length</code> adalah properti, bukan fungsi — ditulis tanpa tanda kurung.</p>",
                "code": "let belanja = [\"beras\", \"telur\"];\nbelanja.push(\"susu\");\nconsole.log(belanja.length);\nbelanja.pop();\nconsole.log(belanja.length);",
                "question": "Setelah push lalu pop, jumlah item array?",
                "options": [
                    "Bertambah satu",
                    "Kembali seperti semula",
                    "Menjadi nol"
                ],
                "answer": 1,
                "explanation": "push menambah satu, pop menghapus satu, jadi jumlahnya kembali seperti semula."
            },
            {
                "title": "Mengulang Array dengan for...of",
                "duration": "6 menit",
                "description": "Menampilkan semua isi array satu per satu.",
                "content": "<p>Perulangan <code>for...of</code> dibuat khusus untuk mengunjungi tiap item array: <code>for (let item of daftar) { ... }</code></p>\n<p>Di tiap putaran, variabel <code>item</code> berisi satu isi array secara berurutan. Ini lebih ringkas daripada mengatur indeks sendiri.</p>\n<p>Gunakan for...of saat kamu hanya butuh isinya; gunakan for biasa saat kamu juga butuh nomor indeksnya.</p>",
                "code": "let siswa = [\"Rani\", \"Budi\", \"Dewi\"];\nfor (let nama of siswa) {\n    console.log(\"Halo \" + nama);\n}",
                "question": "Pada for (let x of [10, 20]), x berisi apa di putaran pertama?",
                "options": [
                    "0",
                    "10",
                    "20"
                ],
                "answer": 1,
                "explanation": "for...of memberi isi item secara berurutan, mulai dari item pertama: 10."
            },
            {
                "title": "Mencari Isi Array",
                "duration": "6 menit",
                "description": "Memeriksa apakah item ada dengan includes dan indexOf.",
                "content": "<p><code>includes(item)</code> menjawab true/false: apakah item ada di array. <code>indexOf(item)</code> memberi tahu posisinya, atau -1 jika tidak ditemukan.</p>\n<p>Contoh nyata: memeriksa apakah \"gula\" sudah ada di daftar belanja sebelum menambahkannya lagi.</p>\n<p>Keduanya membandingkan dengan ketat, jadi \"5\" dan 5 dianggap berbeda.</p>",
                "code": "let belanja = [\"beras\", \"gula\", \"kopi\"];\nconsole.log(belanja.includes(\"gula\"));\nconsole.log(belanja.indexOf(\"kopi\"));\nconsole.log(belanja.indexOf(\"teh\"));",
                "question": "Apa hasil indexOf untuk item yang tidak ada?",
                "options": [
                    "0",
                    "-1",
                    "undefined"
                ],
                "answer": 1,
                "explanation": "indexOf mengembalikan -1 jika item tidak ditemukan di array."
            },
            {
                "title": "Latihan: Daftar Belanja",
                "duration": "8 menit",
                "description": "Menggabungkan array, push, dan perulangan.",
                "content": "<p>Latihan ini menggabungkan semuanya: buat daftar, tambahkan item, lalu tampilkan daftar bernomor dengan perulangan for biasa agar dapat indeksnya.</p>\n<p>Nomor tampil mulai dari 1 untuk manusia, padahal indeks mulai dari 0 — jadi tampilkan <code>i + 1</code>.</p>\n<p>Pola ini dipakai di mana-mana: daftar tugas, daftar menu, daftar peserta.</p>",
                "code": "let belanja = [\"beras\", \"telur\"];\nbelanja.push(\"susu\");\nfor (let i = 0; i < belanja.length; i++) {\n    console.log((i + 1) + \". \" + belanja[i]);\n}",
                "question": "Kenapa nomor daftar memakai i + 1?",
                "options": [
                    "Agar mulai dari 1 untuk pembaca",
                    "Agar array lebih panjang",
                    "Syarat dari JavaScript"
                ],
                "answer": 0,
                "explanation": "Indeks mulai 0, tetapi daftar untuk manusia biasanya mulai 1, jadi ditambah 1 saat ditampilkan."
            }
        ]
    },
    {
        "id": 8,
        "title": "Objek",
        "icon": "📦",
        "description": "Kelompokkan data yang saling berkaitan dalam objek.",
        "lessons": [
            {
                "title": "Mengenal Objek dan Properti",
                "duration": "6 menit",
                "description": "Menyimpan data berlabel dalam satu objek.",
                "content": "<p><strong>Objek</strong> menyimpan data sebagai pasangan <strong>properti</strong>: nama label dan nilainya, ditulis dalam kurung kurawal.</p>\n<p>Contoh: <code>let siswa = { nama: \"Rani\", umur: 17 };</code> Properti <code>nama</code> bernilai \"Rani\", properti <code>umur</code> bernilai 17.</p>\n<p>Berbeda dengan array yang memakai nomor indeks, objek memakai nama label yang bermakna.</p>",
                "code": "let siswa = {\n    nama: \"Rani\",\n    umur: 17,\n    kota: \"Bandung\"\n};\nconsole.log(siswa.nama);\nconsole.log(siswa.kota);",
                "question": "Pada objek { nama: \"Rani\" }, \"nama\" disebut apa?",
                "options": [
                    "Indeks",
                    "Properti",
                    "Method"
                ],
                "answer": 1,
                "explanation": "Label data di dalam objek disebut properti."
            },
            {
                "title": "Mengakses dan Mengubah Properti",
                "duration": "6 menit",
                "description": "Membaca, mengubah, dan menambah properti objek.",
                "content": "<p>Nilai properti diambil dengan titik: <code>siswa.nama</code>. Mengubahnya sama mudahnya: <code>siswa.umur = 18;</code></p>\n<p>Properti baru bisa ditambahkan kapan saja: <code>siswa.sekolah = \"SMA 1\";</code> — objeknya langsung punya properti sekolah.</p>\n<p>Mengakses properti yang belum ada menghasilkan <code>undefined</code>, bukan error. Hati-hati dengan salah ketik nama properti!</p>",
                "code": "let siswa = { nama: \"Rani\", umur: 17 };\nsiswa.umur = 18;\nsiswa.kota = \"Jakarta\";\nconsole.log(siswa.umur);\nconsole.log(siswa.kota);",
                "question": "Apa hasil mengakses properti yang tidak ada?",
                "options": [
                    "Error",
                    "undefined",
                    "null"
                ],
                "answer": 1,
                "explanation": "Properti yang tidak ada menghasilkan undefined."
            },
            {
                "title": "Method dalam Objek",
                "duration": "6 menit",
                "description": "Fungsi yang tinggal di dalam objek.",
                "content": "<p>Properti yang berisi fungsi disebut <strong>method</strong>. Method dipanggil lewat objeknya: <code>siswa.sapa()</code>.</p>\n<p>Di dalam method, kata kunci <code>this</code> menunjuk objek pemiliknya, jadi <code>this.nama</code> berarti nama milik objek itu.</p>\n<p>Method membuat data dan perilaku berkumpul di satu tempat — seperti kartu anggota yang juga bisa memperkenalkan dirinya.</p>",
                "code": "let siswa = {\n    nama: \"Rani\",\n    sapa: function () {\n        console.log(\"Halo, saya \" + this.nama);\n    }\n};\nsiswa.sapa();",
                "question": "Di dalam method, this menunjuk ke apa?",
                "options": [
                    "Fungsinya",
                    "Objek pemilik method",
                    "Variabel global"
                ],
                "answer": 1,
                "explanation": "this menunjuk objek yang memiliki method tersebut."
            },
            {
                "title": "Array Berisi Objek",
                "duration": "6 menit",
                "description": "Daftar data lengkap: banyak objek dalam satu array.",
                "content": "<p>Kombinasi paling sering dipakai di aplikasi nyata: <strong>array berisi objek</strong>. Misalnya daftar siswa, tiap siswa adalah objek nama dan nilai.</p>\n<p>Ambil objeknya dengan indeks, lalu propertinya dengan titik: <code>daftar[0].nama</code>. Ulangi dengan for...of untuk menampilkan semuanya.</p>\n<p>Data dari server hampir selalu berbentuk seperti ini, jadi pola ini penting dikuasai.</p>",
                "code": "let daftar = [\n    { nama: \"Rani\", nilai: 90 },\n    { nama: \"Budi\", nilai: 75 }\n];\nfor (let siswa of daftar) {\n    console.log(siswa.nama + \": \" + siswa.nilai);\n}",
                "question": "daftar[1].nilai mengambil apa?",
                "options": [
                    "Nilai siswa pertama",
                    "Nilai siswa kedua",
                    "Jumlah siswa"
                ],
                "answer": 1,
                "explanation": "Indeks 1 adalah objek kedua, lalu .nilai mengambil properti nilainya."
            },
            {
                "title": "Latihan: Data Siswa",
                "duration": "8 menit",
                "description": "Menggabungkan objek, array, dan perulangan.",
                "content": "<p>Latihan penutup bab: olah daftar siswa — tampilkan hanya yang lulus (nilai &gt;= 75) memakai for...of dan if.</p>\n<p>Pola \"saring data lalu tampilkan\" ini adalah inti banyak fitur: daftar produk promo, siswa berprestasi, pesanan belum dibayar.</p>\n<p>Perhatikan alurnya: ambil tiap objek, periksa propertinya, tampilkan yang memenuhi syarat.</p>",
                "code": "let daftar = [\n    { nama: \"Rani\", nilai: 90 },\n    { nama: \"Budi\", nilai: 60 },\n    { nama: \"Dewi\", nilai: 80 }\n];\nfor (let siswa of daftar) {\n    if (siswa.nilai >= 75) {\n        console.log(siswa.nama + \" lulus\");\n    }\n}",
                "question": "Siapa saja yang ditampilkan contoh di atas?",
                "options": [
                    "Semua siswa",
                    "Rani dan Dewi",
                    "Hanya Budi"
                ],
                "answer": 1,
                "explanation": "Hanya nilai >= 75 yang ditampilkan: Rani (90) dan Dewi (80)."
            }
        ]
    },
    {
        "id": 9,
        "title": "Manipulasi DOM",
        "icon": "🖱️",
        "description": "Ubah tampilan halaman dan tanggapi klik dengan JavaScript.",
        "lessons": [
            {
                "title": "Mengenal DOM",
                "duration": "6 menit",
                "description": "Memahami halaman web sebagai pohon elemen yang bisa diubah.",
                "content": "<p>Saat browser membuka halaman, ia mengubah HTML menjadi <strong>DOM</strong>: pohon elemen yang bisa diakses JavaScript lewat objek <code>document</code>.</p>\n<p>Setiap judul, paragraf, dan tombol adalah elemen di pohon itu. Mengubah elemen lewat JavaScript langsung mengubah tampilan yang dilihat pengguna.</p>\n<p>Di panel tantangan bab ini ada <strong>pratinjau</strong> halaman mini. Kodemu akan mengubah pratinjau itu sungguhan — coba dan lihat!</p>",
                "code": "// Ambil elemen judul, lalu ubah teksnya\nlet judul = document.querySelector(\"#judul\");\njudul.textContent = \"Halo, DOM!\";",
                "question": "DOM memungkinkan JavaScript untuk apa?",
                "options": [
                    "Mengakses dan mengubah elemen halaman",
                    "Menghapus file komputer",
                    "Mengganti browser"
                ],
                "answer": 0,
                "explanation": "DOM adalah representasi halaman yang bisa diakses dan diubah JavaScript."
            },
            {
                "title": "Memilih Elemen dan textContent",
                "duration": "6 menit",
                "description": "Mengambil elemen dengan querySelector dan mengubah teksnya.",
                "content": "<p><code>document.querySelector(\"#id\")</code> mengambil elemen pertama yang cocok. Tanda <code>#</code> berarti id, titik berarti class.</p>\n<p>Setelah elemen didapat, <code>textContent</code> membaca atau mengubah teks di dalamnya. Ini cara paling aman menampilkan teks dari data.</p>\n<p>Contoh nyata: harga di halaman toko diperbarui JavaScript saat kamu memilih ukuran atau jumlah.</p>",
                "code": "let harga = document.querySelector(\"#harga\");\nharga.textContent = \"Rp15.000\";",
                "question": "querySelector(\"#harga\") memilih elemen dengan?",
                "options": [
                    "Class harga",
                    "Id harga",
                    "Tag harga"
                ],
                "answer": 1,
                "explanation": "Tanda # pada selector berarti id."
            },
            {
                "title": "Mengubah Style dan Class",
                "duration": "6 menit",
                "description": "Mengubah warna dan menandai elemen dengan class.",
                "content": "<p>JavaScript bisa mengubah gaya elemen lewat <code>element.style</code>, misalnya <code>kotak.style.backgroundColor = \"gold\";</code></p>\n<p>Cara yang lebih rapi: tambahkan <strong>class</strong> dengan <code>classList.add(\"aktif\")</code>, dan biarkan CSS yang mengatur tampilannya.</p>\n<p>Class aktif sering dipakai untuk menandai menu terpilih, jawaban benar, atau kartu yang sedang dibuka.</p>",
                "code": "let kotak = document.querySelector(\"#kotak\");\nkotak.classList.add(\"aktif\");\nkotak.style.backgroundColor = \"gold\";",
                "question": "classList.add(\"aktif\") berfungsi untuk?",
                "options": [
                    "Menghapus elemen",
                    "Menambah class aktif ke elemen",
                    "Membuat elemen baru"
                ],
                "answer": 1,
                "explanation": "classList.add menambahkan class tanpa menghapus class lain yang sudah ada."
            },
            {
                "title": "Event Klik dengan addEventListener",
                "duration": "6 menit",
                "description": "Menanggapi klik pengguna pada tombol.",
                "content": "<p><strong>Event</strong> adalah kejadian di halaman: klik, ketikan, guliran. Kita menanggapinya dengan <code>addEventListener</code>.</p>\n<p><code>tombol.addEventListener(\"click\", function () { ... });</code> berarti: setiap tombol diklik, jalankan fungsi ini.</p>\n<p>Perhatikan: fungsinya <em>diserahkan</em>, bukan dipanggil langsung. Browser yang akan memanggilnya saat klik terjadi.</p>",
                "code": "let tombol = document.querySelector(\"#tombolSuka\");\nlet jumlah = document.querySelector(\"#jumlah\");\nlet hitung = 0;\ntombol.addEventListener(\"click\", function () {\n    hitung++;\n    jumlah.textContent = hitung;\n});",
                "question": "Kapan fungsi di dalam addEventListener(\"click\", ...) dijalankan?",
                "options": [
                    "Langsung saat halaman dibuka",
                    "Setiap elemen diklik",
                    "Saat halaman ditutup"
                ],
                "answer": 1,
                "explanation": "Fungsi handler dijalankan browser setiap kali event klik terjadi."
            },
            {
                "title": "Latihan: Tombol Penghitung",
                "duration": "8 menit",
                "description": "Membuat penghitung klik yang utuh.",
                "content": "<p>Latihan penutup: gabungkan querySelector, variabel hitung, event klik, dan textContent menjadi penghitung skor.</p>\n<p>Pola ini adalah fondasi hampir semua interaksi web: dengarkan event, ubah data, perbarui tampilan.</p>\n<p>Pemeriksa akan mengklik tombolmu 3 kali. Pastikan angkanya naik tepat 1 setiap klik.</p>",
                "code": "let tombol = document.querySelector(\"#tambah\");\nlet skor = document.querySelector(\"#skor\");\nlet nilai = 0;\ntombol.addEventListener(\"click\", function () {\n    nilai++;\n    skor.textContent = nilai;\n});",
                "question": "Urutan pola interaksi web yang benar adalah?",
                "options": [
                    "Ubah tampilan, dengarkan event, ubah data",
                    "Dengarkan event, ubah data, perbarui tampilan",
                    "Perbarui tampilan terus-menerus"
                ],
                "answer": 1,
                "explanation": "Event memicu perubahan data, lalu tampilan diperbarui mengikuti data."
            }
        ]
    },
    {
        "id": 10,
        "title": "Proyek Akhir",
        "icon": "🏆",
        "description": "Bangun game tebak angka utuh dari semua konsep yang sudah dipelajari.",
        "lessons": [
            {
                "title": "Merancang Game Tebak Angka",
                "duration": "6 menit",
                "description": "Menentukan aturan dan variabel game sebelum menulis kode.",
                "content": "<p>Sebelum menulis kode, rancang dulu gamenya: komputer memilih angka target 1–100, pemain menebak, dan setiap tebakan diberi petunjuk <em>terlalu kecil</em> atau <em>terlalu besar</em>.</p>\n<p>Aturan kita: maksimal <strong>7 percobaan</strong>. Skor awal 100, berkurang 10 tiap tebakan yang salah.</p>\n<p>Variabel yang dibutuhkan: <code>target</code>, <code>percobaan</code>, dan <code>maksPercobaan</code>. Merancang dulu membuat kode jauh lebih mudah ditulis.</p>",
                "code": "let batasBawah = 1;\nlet batasAtas = 100;\nlet maksPercobaan = 7;\nconsole.log(\"Tebak angka \" + batasBawah + \"-\" + batasAtas + \" dalam \" + maksPercobaan + \" percobaan\");",
                "question": "Kenapa merancang aturan sebelum menulis kode?",
                "options": [
                    "Agar kode lebih panjang",
                    "Agar variabel dan alur jelas sejak awal",
                    "Tidak ada gunanya"
                ],
                "answer": 1,
                "explanation": "Rancangan membuat kebutuhan variabel dan alur program jelas sebelum ditulis."
            },
            {
                "title": "Logika Tebakan",
                "duration": "6 menit",
                "description": "Fungsi pemeriksa: terlalu kecil, terlalu besar, atau benar.",
                "content": "<p>Inti game adalah fungsi <code>cekTebakan(tebakan, target)</code> yang mengembalikan petunjuk sebagai teks.</p>\n<p>Dengan if / else if / else: tebakan &lt; target berarti \"Terlalu kecil\", tebakan &gt; target berarti \"Terlalu besar\", selain itu \"Benar!\".</p>\n<p>Karena logikanya berupa fungsi murni, ia mudah diuji dengan beberapa tebakan contoh sebelum disambungkan ke tampilan.</p>",
                "code": "function cekTebakan(tebakan, target) {\n    if (tebakan < target) return \"Terlalu kecil\";\n    if (tebakan > target) return \"Terlalu besar\";\n    return \"Benar!\";\n}\nconsole.log(cekTebakan(30, 50));",
                "question": "Apa hasil cekTebakan(70, 50)?",
                "options": [
                    "Terlalu kecil",
                    "Terlalu besar",
                    "Benar!"
                ],
                "answer": 1,
                "explanation": "70 lebih besar dari target 50, jadi petunjuknya \"Terlalu besar\"."
            },
            {
                "title": "Skor, Ronde, dan Batas Percobaan",
                "duration": "6 menit",
                "description": "Menghitung skor dan menentukan kapan game berakhir.",
                "content": "<p>Skor dihitung dari jumlah percobaan: mulai 100, tiap tebakan salah mengurangi 10. Fungsi <code>hitungSkor(percobaan)</code> mengembalikan <code>110 - percobaan * 10</code> agar menang di percobaan pertama bernilai 100.</p>\n<p>Batas percobaan dijaga fungsi <code>masihBisaMain(percobaan)</code>: true selama percobaan &lt; 7.</p>\n<p>Memecah aturan jadi fungsi kecil membuat tiap aturan bisa diuji sendiri-sendiri.</p>",
                "code": "function hitungSkor(percobaan) {\n    return 110 - percobaan * 10;\n}\nfunction masihBisaMain(percobaan) {\n    return percobaan < 7;\n}\nconsole.log(hitungSkor(1));\nconsole.log(masihBisaMain(7));",
                "question": "Berapa skor jika menang pada percobaan ke-3?",
                "options": [
                    "70",
                    "80",
                    "90"
                ],
                "answer": 1,
                "explanation": "110 - 3 * 10 = 80."
            },
            {
                "title": "Menyelesaikan Game-nya",
                "duration": "8 menit",
                "description": "Merangkai logika jadi simulasi permainan yang utuh.",
                "content": "<p>Terakhir, rangkai semuanya: ulangi daftar tebakan, tampilkan petunjuk tiap tebakan, berhenti saat benar, lalu tampilkan skor akhir.</p>\n<p>Simulasi seperti ini membuktikan logika game bekerja sebelum disambungkan ke tombol dan input di halaman proyek.</p>\n<p>Di halaman proyek bab ini kamu bisa memainkan versi nyatanya — dan tantangan proyeknya memeriksa fungsi permainanmu.</p>",
                "code": "function cekTebakan(tebakan, target) {\n    if (tebakan < target) return \"Terlalu kecil\";\n    if (tebakan > target) return \"Terlalu besar\";\n    return \"Benar!\";\n}\nlet tebakan = [30, 70, 50];\nfor (let i = 0; i < tebakan.length; i++) {\n    console.log(cekTebakan(tebakan[i], 50));\n    if (tebakan[i] === 50) {\n        console.log(\"Menang dalam \" + (i + 1) + \" percobaan, skor \" + (110 - (i + 1) * 10));\n        break;\n    }\n}",
                "question": "Kenapa simulasi memakai break saat tebakan benar?",
                "options": [
                    "Agar game berhenti saat sudah menang",
                    "Agar skor bertambah",
                    "Syarat perulangan"
                ],
                "answer": 0,
                "explanation": "Setelah menang, tebakan berikutnya tidak perlu diproses lagi."
            }
        ]
    }
];

// ==========================================
// 2. PENGATURAN PENYIMPANAN PROGRES
// ==========================================

const STORAGE_KEY = "codestart-progress-v1";

function createInitialProgress() {
    return {
        completed: [],
        xp: 0
    };
}

function loadProgress() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) {
            return createInitialProgress();
        }

        const data = JSON.parse(saved);

        if (
            !data ||
            !Array.isArray(data.completed) ||
            !Number.isFinite(data.xp)
        ) {
            return createInitialProgress();
        }

        return {
            completed: [...new Set(
                data.completed.filter(
                    key => typeof key === "string"
                )
            )],
            xp: Math.max(0, data.xp)
        };
    } catch (error) {
        console.warn("Progres belum bisa dibaca:", error);
        return createInitialProgress();
    }
}

let progress = loadProgress();

function saveProgress() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(progress)
        );
    } catch (error) {
        console.warn("Progres tidak berhasil disimpan:", error);
    }
}

// ==========================================
// 3. VARIABEL NAVIGASI
// ==========================================

let activeChapterIndex = 0;
let activeLessonIndex = 0;
let selectedAnswer = null;

const chapterList = document.getElementById("chapterList");
const lessonWorkspace = document.getElementById("lessonWorkspace");
const practiceWorkspace = document.getElementById("practiceWorkspace");

// ==========================================
// 4. FUNGSI BANTU
// ==========================================

function getLessonKey(chapterIndex, lessonIndex) {
    return `${chapterIndex}-${lessonIndex}`;
}

function isLessonCompleted(chapterIndex, lessonIndex) {
    return progress.completed.includes(
        getLessonKey(chapterIndex, lessonIndex)
    );
}

function getTotalLessons() {
    return chapters.reduce(
        (total, chapter) => total + chapter.lessons.length,
        0
    );
}

function getCompletedInChapter(chapterIndex) {
    const chapter = chapters[chapterIndex];

    return chapter.lessons.filter(
        (_, lessonIndex) =>
            isLessonCompleted(chapterIndex, lessonIndex)
    ).length;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

// ==========================================
// 5. MENAMPILKAN KARTU BAB
// ==========================================



function renderChapters() {
    if (!chapterList) return;

    chapterList.innerHTML = chapters.map((chapter, chapterIndex) => {
        const completed = getCompletedInChapter(chapterIndex);
        const total = chapter.lessons.length;
        const percent = Math.round((completed / total) * 100);
        const chapterNumber = String(chapter.id).padStart(2, "0");

        return `
            <details class="roadmap-chapter">
                <summary class="roadmap-summary">
                    <div class="roadmap-marker">
                        <span>${chapterNumber}</span>
                    </div>

                    <div class="roadmap-info">
                        <div class="roadmap-heading">
                            <span class="roadmap-icon">${chapter.icon}</span>
                            <span class="roadmap-label">BAB ${chapterNumber}</span>
                        </div>

                        <h3>${escapeHTML(chapter.title)}</h3>
                        <p>${escapeHTML(chapter.description)}</p>

                        <div class="roadmap-meta">
                            <span>${completed}/${total} pelajaran selesai</span>
                            <span>${percent}%</span>
                        </div>

                        <div class="chapter-progress">
                            <div
                                class="chapter-progress-fill"
                                style="width: ${percent}%"
                            ></div>
                        </div>
                    </div>

                    <span class="roadmap-chevron">⌄</span>
                </summary>

                <div class="roadmap-lessons">
                    ${chapter.lessons.map((lesson, lessonIndex) => {
                        const lessonKey = `${chapterIndex}-${lessonIndex}`;
                        const isCompleted = progress.completed.includes(lessonKey);

                        const lessonNumber =
                            String(lessonIndex + 1).padStart(2, "0");

                        return `
                            <a class="roadmap-lesson ${isCompleted ? "completed" : ""}"
                               href="javascript/pelajaran/bab-${chapterNumber}-pelajaran-${lessonNumber}.html">
                                <span class="lesson-status">
                                    ${isCompleted ? "✓" : "○"}
                                </span>

                                <span class="roadmap-lesson-title">
                                    ${escapeHTML(lesson.title)}
                                </span>

                                <span class="roadmap-lesson-action">
                                    ${isCompleted ? "Selesai ✓" : "Mulai →"}
                                </span>
                            </a>
                        `;
                    }).join("")}

                    <a
                        href="javascript/bab-${chapterNumber}.html"
                        class="button button-primary chapter-page-link"
                    >
                        Buka Bab ${chapterNumber} →
                    </a>
                    <a
                        href="javascript/rangkuman-bab-${chapterNumber}.html"
                        class="button button-secondary chapter-page-link"
                    >
                        ★ Rangkuman &amp; Evaluasi
                    </a>
                    <a
                        href="javascript/proyek-bab-${chapterNumber}.html"
                        class="button button-secondary chapter-page-link"
                    >
                        🏗 Proyek Mini (+30 XP)
                    </a>
                </div>
            </details>
        `;
    }).join("");
}


// ==========================================
// 6. MEMPERBARUI DASHBOARD PROGRES
// ==========================================

function updateProgress() {
    const total = getTotalLessons();
    const validKeys = new Set(
        chapters.flatMap((chapter, chapterIndex) =>
            chapter.lessons.map((_, lessonIndex) =>
                getLessonKey(chapterIndex, lessonIndex)
            )
        )
    );
    const completed = progress.completed.filter(
        key => validKeys.has(key)
    ).length;
    const percent = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    const totalLessonsElement =
        document.getElementById("totalLessons");

    const completedElement =
        document.getElementById("completedLessons");

    const progressTotalElement =
        document.getElementById("progressTotal");

    const progressFill =
        document.getElementById("progressFill");

    const progressBar =
        document.getElementById("progressBar");

    const progressCaption =
        document.getElementById("progressCaption");

    const xpPoints =
        document.getElementById("xpPoints");

    if (totalLessonsElement) {
        totalLessonsElement.textContent = total;
    }

    if (completedElement) {
        completedElement.textContent = completed;
    }

    if (progressTotalElement) {
        progressTotalElement.textContent =
            `dari ${total} pelajaran`;
    }

    if (progressFill) {
        progressFill.style.width = `${percent}%`;
    }

    if (progressBar) {
        progressBar.setAttribute("aria-valuenow", percent);
    }

    if (progressCaption) {
        progressCaption.textContent = percent === 100
            ? "Hebat! Semua pelajaran sudah selesai!"
            : percent > 0
                ? `${percent}% selesai. Teruskan perjalananmu!`
                : "0% selesai. Ayo mulai belajar!";
    }

    if (xpPoints) {
        xpPoints.textContent = `${progress.xp} XP`;
    }
}

// ==========================================
// 7. MEMBUKA BAB DAN PELAJARAN
// ==========================================

function openChapter(chapterIndex) {
    if (!Number.isInteger(chapterIndex)) return;
    if (chapterIndex < 0 || chapterIndex >= chapters.length) return;

    activeChapterIndex = chapterIndex;
    activeLessonIndex = 0;
    selectedAnswer = null;

    renderLesson();
    scrollToElement("materi");
}

function openLesson(chapterIndex, lessonIndex) {
    if (!chapters[chapterIndex]) return;

    if (
        !Number.isInteger(lessonIndex) ||
        lessonIndex < 0 ||
        lessonIndex >= chapters[chapterIndex].lessons.length
    ) {
        return;
    }

    activeChapterIndex = chapterIndex;
    activeLessonIndex = lessonIndex;
    selectedAnswer = null;

    renderLesson();
    scrollToElement("materi");
}

// ==========================================
// 8. MENAMPILKAN MATERI PELAJARAN
// ==========================================

function renderLesson() {
    if (!lessonWorkspace) return;

    const chapter = chapters[activeChapterIndex];
    const lesson = chapter.lessons[activeLessonIndex];

    const completed = isLessonCompleted(
        activeChapterIndex,
        activeLessonIndex
    );

    const previousAvailable = activeLessonIndex > 0;

    const nextAvailable =
        activeLessonIndex < chapter.lessons.length - 1;

    lessonWorkspace.innerHTML = `
        <div class="lesson-breadcrumb">
            ${chapter.icon} Bab ${chapter.id} /
            ${escapeHTML(chapter.title)}
        </div>

        <h3 class="lesson-title">
            ${activeLessonIndex + 1}. ${escapeHTML(lesson.title)}
        </h3>

        <p class="lesson-description">
            ${escapeHTML(lesson.description)}
        </p>

        <div class="chapter-meta">
            <span>📖 ${escapeHTML(lesson.duration)}</span>
            <span>${completed ? "✓ Selesai" : "Belum selesai"}</span>
        </div>

        <div class="lesson-content">
            ${lesson.content}
        </div>

        <h3>Contoh Kode</h3>

        <pre class="lesson-code"><code>${escapeHTML(lesson.code)}</code></pre>

        <div class="lesson-navigation">
            <button
                type="button"
                class="button button-secondary"
                data-lesson-action="previous"
                ${previousAvailable ? "" : "disabled"}
            >
                ← Sebelumnya
            </button>

            <button
                type="button"
                class="button button-primary"
                data-lesson-action="practice"
            >
                Kerjakan Latihan →
            </button>
        </div>

        <div class="lesson-navigation">
            <button
                type="button"
                class="button button-secondary"
                data-lesson-action="complete"
                ${completed ? "disabled" : ""}
            >
                ${completed ? "✓ Pelajaran Selesai" : "Tandai Selesai"}
            </button>

            <button
                type="button"
                class="button button-secondary"
                data-lesson-action="next"
                ${nextAvailable ? "" : "disabled"}
            >
                Berikutnya →
            </button>
        </div>
    `;
}

// ==========================================
// 9. LATIHAN PILIHAN GANDA PER PELAJARAN
// ==========================================

function renderExercise() {
    if (!practiceWorkspace) return;

    const chapter = chapters[activeChapterIndex];
    const lesson = chapter.lessons[activeLessonIndex];

    selectedAnswer = null;

    practiceWorkspace.innerHTML = `
        <div class="exercise-card">
            <span class="exercise-type">
                LATIHAN · PILIHAN GANDA
            </span>

            <h3 class="exercise-question">
                ${escapeHTML(lesson.question)}
            </h3>

            <p class="lesson-description">
                Materi: ${escapeHTML(lesson.title)}
            </p>

            <div class="answer-list">
                ${lesson.options.map((option, index) => `
                    <button
                        type="button"
                        class="answer-option"
                        data-answer="${index}"
                    >
                        <strong>${String.fromCharCode(65 + index)}.</strong>
                        ${escapeHTML(option)}
                    </button>
                `).join("")}
            </div>

            <div
                class="answer-feedback"
                id="answerFeedback"
                hidden
                aria-live="polite"
            ></div>

            <div class="lesson-navigation">
                <button
                    type="button"
                    class="button button-secondary"
                    data-practice-action="back"
                >
                    ← Kembali ke Materi
                </button>

                <button
                    type="button"
                    class="button button-primary"
                    data-practice-action="complete"
                    id="completeExercise"
                    disabled
                >
                    Selesaikan Pelajaran
                </button>
            </div>
        </div>
    `;

    scrollToElement("latihan");
}

function checkAnswer(answerIndex) {
    const chapter = chapters[activeChapterIndex];
    const lesson = chapter.lessons[activeLessonIndex];

    if (
        !Number.isInteger(answerIndex) ||
        answerIndex < 0 ||
        answerIndex >= lesson.options.length
    ) {
        return;
    }

    selectedAnswer = answerIndex;

    const buttons = practiceWorkspace.querySelectorAll(
        "[data-answer]"
    );

    buttons.forEach(button => {
        button.disabled = true;

        const index = Number(button.dataset.answer);

        if (index === lesson.answer) {
            button.classList.add("correct");
        } else if (index === answerIndex) {
            button.classList.add("incorrect");
        }
    });

    const feedback =
        document.getElementById("answerFeedback");

    if (feedback) {
        feedback.hidden = false;

        if (answerIndex === lesson.answer) {
            feedback.innerHTML = `
                <strong>✓ Jawaban benar!</strong>
                ${escapeHTML(lesson.explanation)}
            `;
        } else {
            feedback.innerHTML = `
                <strong>Belum tepat.</strong>
                ${escapeHTML(lesson.explanation)}
            `;
        }
    }

    const completeButton =
        document.getElementById("completeExercise");

    if (completeButton) {
        completeButton.disabled = false;
    }
}

// ==========================================
// 10. MENANDAI PELAJARAN SELESAI
// ==========================================

function completeLesson() {
    const key = getLessonKey(
        activeChapterIndex,
        activeLessonIndex
    );

    // Pelajaran yang sama hanya memberi XP satu kali.
    if (progress.completed.includes(key)) {
        return;
    }

    progress.completed.push(key);

    // XP diberikan ketika pelajaran ditandai selesai.
    progress.xp += 10;

    saveProgress();
    renderChapters();
    updateProgress();
    renderLesson();

    showNotification(
        "Pelajaran selesai! Kamu mendapatkan 10 XP 🎉"
    );
}

// ==========================================
// 11. NOTIFIKASI SEDERHANA
// ==========================================

function showNotification(message) {
    let notification =
        document.getElementById("codestartNotification");

    if (!notification) {
        notification = document.createElement("div");

        notification.id = "codestartNotification";

        Object.assign(notification.style, {
            position: "fixed",
            right: "20px",
            bottom: "20px",
            zIndex: "999",
            maxWidth: "calc(100% - 40px)",
            padding: "14px 18px",
            borderRadius: "12px",
            background: "#252449",
            color: "#ffffff",
            border: "1px solid #8b5cf6",
            boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
            fontSize: "14px"
        });

        document.body.appendChild(notification);
    }

    notification.textContent = message;
    notification.hidden = false;

    // Notifikasi ditutup setelah beberapa detik.
    if (notification._hideTimer) {
        clearTimeout(notification._hideTimer);
    }

    notification._hideTimer = setTimeout(() => {
        notification.hidden = true;
    }, 3000);
}

// ==========================================
// 12. NAVIGASI HALAMAN
// ==========================================

function scrollToElement(id) {
    const element = document.getElementById(id);

    if (element) {
        element.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}

function updateActiveNavigation() {
    const hash = window.location.hash || "#beranda";

    document.querySelectorAll(".nav-link").forEach(link => {
        const active = link.getAttribute("href") === hash;

        link.classList.toggle("active", active);
    });
}

function goToNextLesson() {
    const chapter = chapters[activeChapterIndex];

    if (activeLessonIndex < chapter.lessons.length - 1) {
        openLesson(
            activeChapterIndex,
            activeLessonIndex + 1
        );
        return;
    }

    if (activeChapterIndex < chapters.length - 1) {
        openChapter(activeChapterIndex + 1);
        return;
    }

    showNotification(
        "Kamu sudah mencapai pelajaran terakhir! 🎉"
    );
}


// ==========================================
// 14. EVENT LISTENER MATERI
// ==========================================

if (lessonWorkspace) {
    lessonWorkspace.addEventListener("click", event => {
        const button = event.target.closest(
            "[data-lesson-action]"
        );

        if (!button || button.disabled) return;

        const action = button.dataset.lessonAction;

        switch (action) {
            case "previous":
                if (activeLessonIndex > 0) {
                    openLesson(
                        activeChapterIndex,
                        activeLessonIndex - 1
                    );
                }
                break;

            case "next":
                goToNextLesson();
                break;

            case "practice":
                renderExercise();
                break;

            case "complete":
                completeLesson();
                break;
        }
    });
}

// ==========================================
// 15. EVENT LISTENER LATIHAN
// ==========================================

if (practiceWorkspace) {
    practiceWorkspace.addEventListener("click", event => {
        const answerButton = event.target.closest(
            "[data-answer]"
        );

        if (answerButton && !answerButton.disabled) {
            checkAnswer(Number(answerButton.dataset.answer));
            return;
        }

        const actionButton = event.target.closest(
            "[data-practice-action]"
        );

        if (!actionButton) return;

        const action = actionButton.dataset.practiceAction;

        if (action === "back") {
            renderLesson();
            scrollToElement("materi");
        }

        if (action === "complete") {
            if (selectedAnswer === null) {
                return;
            }

            // Jawaban salah tetap bisa ditinjau.
            // XP dan progres diberikan satu kali saat selesai.
            completeLesson();

            if (activeLessonIndex <
                chapters[activeChapterIndex].lessons.length - 1) {
                showNotification(
                    "Kamu bisa melanjutkan ke pelajaran berikutnya."
                );
            }
        }
    });
}

// ==========================================
// 16. NAVIGASI MENU
// ==========================================

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelectorAll(".nav-link").forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});

window.addEventListener("hashchange", updateActiveNavigation);

// ==========================================
// 17. MODE TERANG DAN GELAP
// ==========================================

const themeToggle = document.getElementById("themeToggle");

function loadTheme() {
    let savedTheme = "light";

    try {
        savedTheme = localStorage.getItem("codestart-theme") || "light";
    } catch (error) {
        console.warn("Tema tidak dapat dibaca:", error);
    }

    document.body.classList.toggle(
        "light-theme",
        savedTheme === "light"
    );

    if (themeToggle) {
        themeToggle.textContent =
            savedTheme === "light" ? "☀" : "☾";

        themeToggle.setAttribute(
            "aria-label",
            savedTheme === "light"
                ? "Aktifkan tema gelap"
                : "Aktifkan tema terang"
        );
    }
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const isLight =
            document.body.classList.toggle("light-theme");

        const theme = isLight ? "light" : "dark";

        try {
            localStorage.setItem("codestart-theme", theme);
        } catch (error) {
            console.warn("Tema tidak dapat disimpan:", error);
        }

        themeToggle.textContent = isLight ? "☀" : "☾";

        themeToggle.setAttribute(
            "aria-label",
            isLight
                ? "Aktifkan tema gelap"
                : "Aktifkan tema terang"
        );
    });
}

// ==========================================
// 18. INISIALISASI CODESTART
// ==========================================

function updateContinueButton() {
    const button = document.getElementById("continueLearning");
    if (!button) return;

    for (let c = 0; c < chapters.length; c++) {
        for (let l = 0; l < chapters[c].lessons.length; l++) {
            if (!isLessonCompleted(c, l)) {
                const bab = String(c + 1).padStart(2, "0");
                const pelajaran = String(l + 1).padStart(2, "0");
                button.href =
                    `javascript/pelajaran/bab-${bab}-pelajaran-${pelajaran}.html`;
                button.textContent =
                    progress.completed.length === 0
                        ? "▶ Mulai Pelajaran Pertama"
                        : `▶ Lanjut: ${chapters[c].lessons[l].title}`;
                return;
            }
        }
    }
    button.href = "#latihan";
    button.textContent = "🏆 Semua Selesai — Latihan Lanjutan";
}

function initializeCodeStart() {
    renderChapters();
    updateProgress();
    updateContinueButton();
    loadTheme();
    updateActiveNavigation();

    // Jika ada bab dan pelajaran yang tersimpan di URL,
    // buka bagian yang dimaksud.
    if (window.location.hash === "#materi") {
        renderLesson();
    }

    console.log("CodeStart berhasil dijalankan.");
    console.log("Jumlah bab:", chapters.length);
    console.log("Jumlah pelajaran:", getTotalLessons());
}

window.CodeStart = { chapters, getLessonKey, isLessonCompleted };

initializeCodeStart();
