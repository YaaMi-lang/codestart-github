/* CodeStart — konfigurasi Supabase.
 *
 * Isi dua nilai di bawah dari proyek Supabase kamu:
 *   Supabase Dashboard > Project Settings > API
 *     url     = "Project URL"        (contoh: https://abcdefgh.supabase.co)
 *     anonKey = "anon public" key    (kunci panjang diawali "eyJ...")
 *
 * anon/publishable key MEMANG aman ditaruh di frontend: akses data
 * dijaga Row Level Security di database (lihat supabase/schema.sql),
 * jadi setiap pengguna hanya bisa menyentuh datanya sendiri.
 *
 * PERINGATAN: JANGAN PERNAH menaruh "service_role" key di file ini
 * atau di mana pun di frontend. Kunci itu melewati semua aturan
 * keamanan dan hanya boleh dipakai di server tepercaya.
 *
 * Selama dua nilai ini kosong, CodeStart berjalan dalam mode tamu:
 * semua fitur tetap berfungsi dan progres tersimpan di browser
 * (localStorage), sama seperti sebelum ada akun.
 * Panduan lengkap: PANDUAN-SUPABASE.md
 */
window.CodeStartSupabaseConfig = {
    url: "https://dgqbyichtrpckglaxhbp.supabase.co",
    anonKey: "sb_publishable_sdKvAVeBSo5QtJdDP9stRw_697mqk_N"
};
