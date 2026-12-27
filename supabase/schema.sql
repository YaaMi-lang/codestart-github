-- =====================================================================
-- CodeStart — skema database Supabase (PostgreSQL)
-- =====================================================================
-- Cara pakai: buka proyek Supabase kamu > SQL Editor > New query,
-- tempel seluruh isi file ini, lalu klik Run.
-- Skrip ini aman dijalankan ulang (idempoten): tabel dibuat hanya
-- jika belum ada, dan policy dibuat ulang dengan definisi yang sama.
--
-- Keamanan:
-- * Row Level Security (RLS) AKTIF di semua tabel.
-- * Setiap pengguna hanya bisa membaca/menulis baris miliknya sendiri
--   (auth.uid() = user_id). Pengunjung tanpa login (anon) tidak punya
--   akses sama sekali ke data pengguna.
-- * Karena itu anon/publishable key aman ditaruh di frontend.
--   JANGAN PERNAH menaruh service_role key di frontend — kunci itu
--   melewati RLS dan hanya untuk server tepercaya.
-- =====================================================================

-- ---------------------------------------------------------------------
-- profiles: satu baris per pengguna, terhubung ke auth.users.
-- id sama dengan id pengguna di Supabase Auth.
-- username unik untuk halaman profil; display_name nama yang tampil;
-- avatar_seed + avatar_color menentukan avatar pixel yang digambar
-- frontend (tidak perlu unggah gambar).
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
    id           uuid primary key references auth.users (id) on delete cascade,
    username     text not null unique
                 check (username ~ '^[a-z0-9_]{3,24}$'),
    display_name text not null default 'Coder'
                 check (char_length(display_name) between 1 and 40),
    avatar_seed  text not null default 'codestart',
    avatar_color text not null default 'teal'
                 check (avatar_color in ('teal', 'coral', 'yellow', 'ink')),
    created_at   timestamptz not null default now(),
    updated_at   timestamptz not null default now()
);
comment on table public.profiles is
    'Profil publik pengguna CodeStart: username, nama tampilan, avatar pixel.';

-- ---------------------------------------------------------------------
-- lesson_progress: kunci penyelesaian kursus per pengguna.
-- lesson_key menampung tiga jenis kunci yang dipakai frontend:
--   "0-0" .. "9-3"          pelajaran selesai        (+10 XP)
--   "chapter-01-bonus"      evaluasi bab sempurna   (+20 XP)
--   "chapter-01-project"    proyek bab selesai      (+30 XP)
-- Primary key (user_id, lesson_key) membuat penyelesaian yang sama
-- tidak bisa tercatat dua kali.
-- ---------------------------------------------------------------------
create table if not exists public.lesson_progress (
    user_id      uuid not null references auth.users (id) on delete cascade,
    lesson_key   text not null
                 check (lesson_key ~ '^([0-9]+-[0-9]+|chapter-[0-9]{2}-(bonus|project))$'),
    completed_at timestamptz not null default now(),
    primary key (user_id, lesson_key)
);
comment on table public.lesson_progress is
    'Pelajaran, bonus evaluasi, dan proyek yang sudah diselesaikan pengguna.';

-- ---------------------------------------------------------------------
-- challenges_passed: tantangan kode yang sudah lulus pemeriksa
-- (kunci pelajaran/proyek, termasuk "daily-YYYY-MM-DD").
-- ---------------------------------------------------------------------
create table if not exists public.challenges_passed (
    user_id       uuid not null references auth.users (id) on delete cascade,
    challenge_key text not null check (char_length(challenge_key) <= 64),
    passed_at     timestamptz not null default now(),
    primary key (user_id, challenge_key)
);
comment on table public.challenges_passed is
    'Tantangan kode terperiksa yang sudah diluluskan pengguna.';

-- ---------------------------------------------------------------------
-- badge_unlocks: lencana pencapaian yang terbuka + tanggal terbukanya
-- (tanggal Asia/Jakarta, sama seperti yang ditampilkan frontend).
-- ---------------------------------------------------------------------
create table if not exists public.badge_unlocks (
    user_id     uuid not null references auth.users (id) on delete cascade,
    badge_key   text not null check (badge_key ~ '^[a-z0-9-]{2,48}$'),
    unlocked_at date not null default (now() at time zone 'Asia/Jakarta')::date,
    primary key (user_id, badge_key)
);
comment on table public.badge_unlocks is
    'Lencana pencapaian yang sudah terbuka untuk pengguna.';

-- ---------------------------------------------------------------------
-- daily_completions: tantangan harian yang selesai.
-- Primary key (user_id, challenge_date) adalah penjaga utama
-- anti klaim dobel: satu pengguna hanya bisa mengklaim XP harian
-- sekali per tanggal, ditegakkan oleh database sendiri.
-- ---------------------------------------------------------------------
create table if not exists public.daily_completions (
    user_id        uuid not null references auth.users (id) on delete cascade,
    challenge_date date not null,
    challenge_key  text not null default '',
    xp             integer not null default 15 check (xp > 0),
    created_at     timestamptz not null default now(),
    primary key (user_id, challenge_date)
);
comment on table public.daily_completions is
    'Penyelesaian tantangan harian; satu baris per pengguna per tanggal.';

-- ---------------------------------------------------------------------
-- xp_events: buku besar (ledger) XP. Setiap perolehan XP adalah satu
-- baris dengan event_key yang unik per pengguna, misalnya:
--   "lesson:0-0" (+10), "bonus:chapter-01-bonus" (+20),
--   "project:chapter-01-project" (+30), "daily:2026-12-27" (+15)
-- Total XP pengguna = jumlah amount semua barisnya. Karena event_key
-- unik, sinkronisasi berulang atau login di banyak perangkat tidak
-- akan menggandakan XP.
-- ---------------------------------------------------------------------
create table if not exists public.xp_events (
    id         bigint generated always as identity primary key,
    user_id    uuid not null references auth.users (id) on delete cascade,
    event_key  text not null check (char_length(event_key) <= 80),
    amount     integer not null check (amount > 0),
    source     text not null default '',
    created_at timestamptz not null default now(),
    unique (user_id, event_key)
);
comment on table public.xp_events is
    'Buku besar XP; event_key unik per pengguna mencegah XP dobel.';
create index if not exists xp_events_user_idx
    on public.xp_events (user_id, created_at);

-- ---------------------------------------------------------------------
-- user_milestones: pencapaian khusus yang bukan lencana/progres,
-- misalnya "game-win" (menang game tebak angka Bab 10).
-- ---------------------------------------------------------------------
create table if not exists public.user_milestones (
    user_id       uuid not null references auth.users (id) on delete cascade,
    milestone_key text not null check (milestone_key ~ '^[a-z0-9-]{2,48}$'),
    achieved_at   date not null default (now() at time zone 'Asia/Jakarta')::date,
    primary key (user_id, milestone_key)
);
comment on table public.user_milestones is
    'Pencapaian khusus pengguna, mis. menang game tebak angka.';

-- ---------------------------------------------------------------------
-- updated_at otomatis untuk profiles.
-- ---------------------------------------------------------------------
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
    new.updated_at := now();
    return new;
end;
$$;

drop trigger if exists profiles_touch_updated_at on public.profiles;
create trigger profiles_touch_updated_at
    before update on public.profiles
    for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------------
-- Profil otomatis saat pengguna baru mendaftar.
-- Nama tampilan diambil dari metadata pendaftaran (display_name),
-- username dibuat dari bagian depan email + potongan id agar unik.
-- security definer agar trigger bisa menulis ke profiles walau
-- pengguna baru belum punya sesi; search_path dikunci demi keamanan.
-- ---------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
    base_username text;
begin
    base_username := lower(regexp_replace(
        split_part(coalesce(new.email, 'coder'), '@', 1),
        '[^a-z0-9_]', '_', 'g'));
    if char_length(base_username) < 3 then
        base_username := 'coder_' || base_username;
    end if;
    insert into public.profiles (id, username, display_name, avatar_seed)
    values (
        new.id,
        left(base_username, 17) || '_' || substr(md5(new.id::text), 1, 6),
        coalesce(
            nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''),
            split_part(coalesce(new.email, 'Coder'), '@', 1)
        ),
        substr(md5(new.id::text), 1, 12)
    )
    on conflict (id) do nothing;
    return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
    after insert on auth.users
    for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------
-- Row Level Security: aktif di semua tabel, policy hanya baris sendiri.
-- Tidak ada policy untuk anon, jadi tanpa login tidak ada akses.
-- ---------------------------------------------------------------------
alter table public.profiles          enable row level security;
alter table public.lesson_progress   enable row level security;
alter table public.challenges_passed enable row level security;
alter table public.badge_unlocks     enable row level security;
alter table public.daily_completions enable row level security;
alter table public.xp_events         enable row level security;
alter table public.user_milestones   enable row level security;

-- profiles: baca/buat/ubah hanya profil sendiri (id = auth.uid()).
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles
    for select to authenticated using (auth.uid() = id);
drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own" on public.profiles
    for insert to authenticated with check (auth.uid() = id);
drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
    for update to authenticated
    using (auth.uid() = id) with check (auth.uid() = id);

-- Tabel progres: pola yang sama untuk semua tabel milik pengguna.
-- xp_events sengaja tanpa policy update/delete: buku besar XP hanya
-- boleh ditambah dan dibaca pemiliknya, tidak diubah/dihapus dari
-- frontend.
do $$
declare
    t text;
begin
    foreach t in array array[
        'lesson_progress', 'challenges_passed', 'badge_unlocks',
        'daily_completions', 'user_milestones'
    ] loop
        execute format(
            'drop policy if exists "%1$s_select_own" on public.%1$s', t);
        execute format(
            'create policy "%1$s_select_own" on public.%1$s '
            'for select to authenticated using (auth.uid() = user_id)', t);
        execute format(
            'drop policy if exists "%1$s_insert_own" on public.%1$s', t);
        execute format(
            'create policy "%1$s_insert_own" on public.%1$s '
            'for insert to authenticated with check (auth.uid() = user_id)', t);
        execute format(
            'drop policy if exists "%1$s_update_own" on public.%1$s', t);
        execute format(
            'create policy "%1$s_update_own" on public.%1$s '
            'for update to authenticated '
            'using (auth.uid() = user_id) '
            'with check (auth.uid() = user_id)', t);
    end loop;
end;
$$;

drop policy if exists "xp_events_select_own" on public.xp_events;
create policy "xp_events_select_own" on public.xp_events
    for select to authenticated using (auth.uid() = user_id);
drop policy if exists "xp_events_insert_own" on public.xp_events;
create policy "xp_events_insert_own" on public.xp_events
    for insert to authenticated with check (auth.uid() = user_id);

-- Selesai. Lanjut ke PANDUAN-SUPABASE.md langkah berikutnya:
-- salin Project URL + anon public key ke supabase-config.js.
