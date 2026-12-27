/* CodeStart — tahap akun: Supabase Auth + sinkronisasi progres.
 *
 * Prinsip:
 * * Tanpa konfigurasi Supabase atau tanpa login, CodeStart tetap
 *   berfungsi penuh sebagai mode tamu (progres di localStorage).
 * * Saat login, progres lokal dan cloud DIGABUNG (union), tidak ada
 *   yang dihapus. XP dihitung ulang dari buku besar event unik
 *   (xp_events), jadi sinkronisasi berulang tidak menggandakan XP.
 * * Keluar (sign out) TIDAK menghapus progres lokal; progres tetap
 *   ada di browser sebagai mode tamu. Jika akun LAIN login di
 *   browser yang sama, progres lokal akun sebelumnya tidak ikut
 *   tergabung ke akun baru — lokal diganti data cloud akun baru
 *   (data akun sebelumnya aman di cloud-nya sendiri).
 *
 * Logika murni (gabung/sinkron) diekspor untuk pengujian Node
 * dengan klien Supabase palsu. */
(() => {
    "use strict";

    const PROGRESS_KEY = "codestart-progress-v1";
    const CHALLENGES_KEY = "codestart-challenges-v1";
    const BADGES_KEY = "codestart-badges-v1";
    const DAILY_KEY = "codestart-daily-v1";
    const MILESTONES_KEY = "codestart-milestones-v1";
    const OWNER_KEY = "codestart-sync-owner-v1";
    const PENDING_KEY = "codestart-sync-pending-v1";
    const DAILY_XP = 15;
    const CHAPTER_COUNTS = [4, 5, 4, 5, 5, 5, 5, 5, 5, 4];
    const CDN_URL =
        "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";

    /* ================= Logika murni ================= */

    function isConfigured(config) {
        return Boolean(
            config &&
            typeof config.url === "string" &&
            /^https:\/\/.+\.supabase\.co\/?$/.test(config.url.trim()) &&
            typeof config.anonKey === "string" &&
            config.anonKey.trim().length >= 20
        );
    }

    // XP satu kunci penyelesaian; 0 untuk kunci tak dikenal.
    function xpForCompletedKey(key) {
        const lesson = /^(\d+)-(\d+)$/.exec(key);
        if (lesson) {
            const c = Number(lesson[1]);
            const l = Number(lesson[2]);
            return c < CHAPTER_COUNTS.length && l < CHAPTER_COUNTS[c]
                ? 10 : 0;
        }
        const chapter = /^chapter-(\d{2})-(bonus|project)$/.exec(key);
        if (chapter) {
            const n = Number(chapter[1]);
            if (n < 1 || n > 10) return 0;
            return chapter[2] === "bonus" ? 20 : 30;
        }
        return 0;
    }

    function eventForCompletedKey(key) {
        const amount = xpForCompletedKey(key);
        if (!amount) return null;
        const source = key.endsWith("-bonus") ? "bonus"
            : key.endsWith("-project") ? "project" : "lesson";
        return { event_key: `${source}:${key}`, amount, source };
    }

    // Buku besar XP yang diturunkan dari keadaan lokal/cloud.
    // Jika XP tersimpan lebih besar dari turunan (data lama), selisihnya
    // dicatat sekali sebagai event "legacy:local-xp" agar tidak hilang
    // dan tidak dobel antarperangkat.
    function deriveXpEvents(state) {
        const events = new Map();
        (state.completed || []).forEach((key) => {
            const event = eventForCompletedKey(key);
            if (event) events.set(event.event_key, event);
        });
        (state.dailyDates || []).forEach((date) => {
            events.set(`daily:${date}`, {
                event_key: `daily:${date}`,
                amount: DAILY_XP,
                source: "daily"
            });
        });
        (state.xpEvents || []).forEach((event) => {
            if (!event || !event.event_key) return;
            const amount = Math.max(0, Number(event.amount) || 0);
            if (!amount) return;
            const existing = events.get(event.event_key);
            if (!existing || amount > existing.amount) {
                events.set(event.event_key, {
                    event_key: event.event_key,
                    amount,
                    source: event.source || ""
                });
            }
        });
        const derived = [...events.values()]
            .reduce((sum, e) => sum + e.amount, 0);
        const storedXp = Math.max(0, Number(state.xp) || 0);
        if (storedXp > derived && !events.has("legacy:local-xp")) {
            events.set("legacy:local-xp", {
                event_key: "legacy:local-xp",
                amount: storedXp - derived,
                source: "legacy"
            });
        }
        return [...events.values()];
    }

    function totalXp(state) {
        return deriveXpEvents(state)
            .reduce((sum, e) => sum + e.amount, 0);
    }

    function normalizeState(raw) {
        const state = raw && typeof raw === "object" ? raw : {};
        const unique = (list) => [...new Set(
            (Array.isArray(list) ? list : [])
                .filter((v) => typeof v === "string" && v)
        )];
        const badges = {};
        if (state.badges && typeof state.badges === "object") {
            Object.entries(state.badges).forEach(([key, date]) => {
                if (typeof date === "string" && date) badges[key] = date;
            });
        }
        return {
            completed: unique(state.completed),
            challenges: unique(state.challenges),
            badges,
            dailyDates: unique(state.dailyDates).sort(),
            gameWin: typeof state.gameWin === "string" && state.gameWin
                ? state.gameWin : null,
            xpEvents: Array.isArray(state.xpEvents) ? state.xpEvents : [],
            xp: Math.max(0, Number(state.xp) || 0)
        };
    }

    // Gabung dua keadaan: union semuanya, tanggal lencana/game
    // mengambil yang paling awal, XP dari buku besar event unik.
    function mergeStates(a, b) {
        const left = normalizeState(a);
        const right = normalizeState(b);
        const badges = { ...left.badges };
        Object.entries(right.badges).forEach(([key, date]) => {
            if (!badges[key] || date < badges[key]) badges[key] = date;
        });
        const gameWin = [left.gameWin, right.gameWin]
            .filter(Boolean).sort()[0] || null;
        const merged = {
            completed: [...new Set([...left.completed, ...right.completed])],
            challenges: [...new Set([...left.challenges, ...right.challenges])],
            badges,
            dailyDates: [...new Set([...left.dailyDates, ...right.dailyDates])]
                .sort(),
            gameWin,
            xpEvents: [...left.xpEvents, ...right.xpEvents],
            xp: Math.max(left.xp, right.xp)
        };
        merged.xpEvents = deriveXpEvents(merged);
        merged.xp = merged.xpEvents.reduce((sum, e) => sum + e.amount, 0);
        return merged;
    }

    function readJson(storage, key, fallback) {
        try {
            const parsed = JSON.parse(storage.getItem(key));
            return parsed && typeof parsed === "object" ? parsed : fallback;
        } catch (_) { return fallback; }
    }
    function writeJson(storage, key, value) {
        try { storage.setItem(key, JSON.stringify(value)); }
        catch (_) { /* abaikan */ }
    }

    function readLocalState(storage) {
        const progress = readJson(storage, PROGRESS_KEY,
            { completed: [], xp: 0 });
        const daily = readJson(storage, DAILY_KEY, { dates: [] });
        const milestones = readJson(storage, MILESTONES_KEY, {});
        let challenges = [];
        try {
            const parsed = JSON.parse(storage.getItem(CHALLENGES_KEY));
            if (Array.isArray(parsed)) challenges = parsed;
        } catch (_) { challenges = []; }
        return normalizeState({
            completed: progress.completed,
            xp: progress.xp,
            challenges,
            badges: readJson(storage, BADGES_KEY, {}),
            dailyDates: daily.dates,
            gameWin: milestones.gameWin || null
        });
    }

    function writeLocalState(storage, rawState) {
        const state = normalizeState(rawState);
        state.xp = totalXp(state);
        writeJson(storage, PROGRESS_KEY,
            { completed: state.completed, xp: state.xp });
        writeJson(storage, CHALLENGES_KEY, state.challenges);
        writeJson(storage, BADGES_KEY, state.badges);
        writeJson(storage, DAILY_KEY, { dates: state.dailyDates });
        const milestones = readJson(storage, MILESTONES_KEY, {});
        if (state.gameWin) milestones.gameWin = state.gameWin;
        writeJson(storage, MILESTONES_KEY, milestones);
        return state;
    }

    /* Keadaan <-> baris tabel Supabase */
    function rowsFromState(userId, rawState) {
        const state = normalizeState(rawState);
        const rows = {
            lesson_progress: state.completed.map((key) => ({
                user_id: userId, lesson_key: key
            })),
            challenges_passed: state.challenges.map((key) => ({
                user_id: userId, challenge_key: key
            })),
            badge_unlocks: Object.entries(state.badges)
                .map(([key, date]) => ({
                    user_id: userId, badge_key: key, unlocked_at: date
                })),
            daily_completions: state.dailyDates.map((date) => ({
                user_id: userId,
                challenge_date: date,
                challenge_key: "daily-" + date,
                xp: DAILY_XP
            })),
            xp_events: deriveXpEvents(state).map((event) => ({
                user_id: userId,
                event_key: event.event_key,
                amount: event.amount,
                source: event.source || ""
            })),
            user_milestones: state.gameWin ? [{
                user_id: userId,
                milestone_key: "game-win",
                achieved_at: state.gameWin
            }] : []
        };
        return rows;
    }

    function stateFromRows(rows) {
        const badges = {};
        (rows.badge_unlocks || []).forEach((row) => {
            badges[row.badge_key] = String(row.unlocked_at).slice(0, 10);
        });
        const gameWinRow = (rows.user_milestones || [])
            .find((row) => row.milestone_key === "game-win");
        const state = normalizeState({
            completed: (rows.lesson_progress || [])
                .map((row) => row.lesson_key),
            challenges: (rows.challenges_passed || [])
                .map((row) => row.challenge_key),
            badges,
            dailyDates: (rows.daily_completions || [])
                .map((row) => String(row.challenge_date).slice(0, 10)),
            gameWin: gameWinRow
                ? String(gameWinRow.achieved_at).slice(0, 10) : null,
            xpEvents: (rows.xp_events || []).map((row) => ({
                event_key: row.event_key,
                amount: row.amount,
                source: row.source
            }))
        });
        state.xp = totalXp(state);
        return state;
    }

    const SYNC_TABLES = [
        ["lesson_progress", "user_id,lesson_key"],
        ["challenges_passed", "user_id,challenge_key"],
        ["badge_unlocks", "user_id,badge_key"],
        ["daily_completions", "user_id,challenge_date"],
        ["xp_events", "user_id,event_key"],
        ["user_milestones", "user_id,milestone_key"]
    ];

    // Sinkron dua arah dengan klien mirip Supabase:
    //   client.from(tabel).select().eq("user_id", id) -> {data, error}
    //   client.from(tabel).upsert(rows, {onConflict, ignoreDuplicates})
    // Union tidak pernah menghapus; upsert ignoreDuplicates membuat
    // pengiriman ulang aman (database menolak baris dobel).
    async function syncWithClient(client, userId, storage) {
        const rows = {};
        for (const [table] of SYNC_TABLES) {
            const { data, error } = await client
                .from(table).select().eq("user_id", userId);
            if (error) throw error;
            rows[table] = data || [];
        }
        const cloud = stateFromRows(rows);
        const local = readLocalState(storage);
        const owner = storage.getItem(OWNER_KEY);
        // Lokal milik akun lain: jangan gabung, ganti dengan cloud
        // akun ini (data akun lama aman di cloud-nya).
        const replaced = Boolean(owner && owner !== userId);
        const merged = replaced ? cloud : mergeStates(local, cloud);
        const written = writeLocalState(storage, merged);

        const outgoing = rowsFromState(userId, written);
        for (const [table, onConflict] of SYNC_TABLES) {
            if (!outgoing[table].length) continue;
            const { error } = await client.from(table).upsert(
                outgoing[table],
                { onConflict, ignoreDuplicates: true }
            );
            if (error) throw error;
        }
        try {
            storage.setItem(OWNER_KEY, userId);
            storage.removeItem(PENDING_KEY);
        } catch (_) { /* abaikan */ }
        return { state: written, xp: written.xp, replaced };
    }

    /* ---------- Avatar pixel dari seed ---------- */
    const AVATAR_COLORS = {
        teal: "#0e9594", coral: "#ff6b4a",
        yellow: "#ffc93c", ink: "#1c2430"
    };
    function hashSeed(seed) {
        let hash = 2166136261;
        const text = String(seed || "codestart");
        for (let i = 0; i < text.length; i++) {
            hash ^= text.charCodeAt(i);
            hash = Math.imul(hash, 16777619);
        }
        return hash >>> 0;
    }
    // Pola 8x8 simetris kiri-kanan, deterministik dari seed.
    function avatarPattern(seed) {
        let state = hashSeed(seed) || 1;
        const next = () => {
            state = Math.imul(state ^ (state << 13), 0x5bd1e995);
            state ^= state >>> 15;
            return (state >>> 0) / 4294967296;
        };
        const rows = [];
        for (let y = 0; y < 8; y++) {
            const half = [0, 1, 2, 3].map(() => next() > 0.45);
            rows.push([...half, ...[...half].reverse()]);
        }
        return rows;
    }
    function avatarSvg(seed, color) {
        const fill = AVATAR_COLORS[color] || AVATAR_COLORS.teal;
        let rects = "";
        avatarPattern(seed).forEach((row, y) => {
            row.forEach((on, x) => {
                if (on) {
                    rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${fill}"/>`;
                }
            });
        });
        return `<svg class="avatar-pixel-svg" viewBox="0 0 8 8" ` +
            `shape-rendering="crispEdges" role="img" ` +
            `aria-label="Avatar pixel">${rects}</svg>`;
    }

    function validateUsername(username) {
        return /^[a-z0-9_]{3,24}$/.test(String(username || ""));
    }
    function validateDisplayName(name) {
        const text = String(name || "").trim();
        return text.length >= 1 && text.length <= 40;
    }

    // Pesan error Supabase Auth -> Bahasa Indonesia yang ramah.
    function translateAuthError(error) {
        const message = String(error?.message || error || "");
        const lower = message.toLowerCase();
        if (lower.includes("invalid login credentials")) {
            return "Email atau kata sandi salah. Coba periksa lagi ya.";
        }
        if (lower.includes("already registered") ||
            lower.includes("already been registered")) {
            return "Email ini sudah terdaftar. Coba masuk saja, " +
                   "atau pakai lupa kata sandi.";
        }
        if (lower.includes("password should be at least")) {
            return "Kata sandi terlalu pendek. Gunakan minimal 6 karakter.";
        }
        if (lower.includes("unable to validate email") ||
            lower.includes("invalid email")) {
            return "Format emailnya belum benar. Contoh: nama@email.com";
        }
        if (lower.includes("email not confirmed")) {
            return "Email belum dikonfirmasi. Buka tautan konfirmasi " +
                   "yang kami kirim ke emailmu dulu ya.";
        }
        if (lower.includes("duplicate key") ||
            lower.includes("profiles_username_key")) {
            return "Username itu sudah dipakai orang lain. Pilih yang lain ya.";
        }
        if (lower.includes("rate limit") || lower.includes("too many")) {
            return "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.";
        }
        if (lower.includes("failed to fetch") ||
            lower.includes("network")) {
            return "Tidak bisa terhubung ke server. Periksa internetmu " +
                   "lalu coba lagi.";
        }
        return message || "Terjadi kesalahan. Coba lagi sebentar lagi.";
    }

    const api = {
        PROGRESS_KEY, CHALLENGES_KEY, BADGES_KEY, DAILY_KEY,
        MILESTONES_KEY, OWNER_KEY, PENDING_KEY, DAILY_XP, CDN_URL,
        AVATAR_COLORS, SYNC_TABLES,
        isConfigured, xpForCompletedKey, deriveXpEvents, totalXp,
        normalizeState, mergeStates, readLocalState, writeLocalState,
        rowsFromState, stateFromRows, syncWithClient,
        avatarPattern, avatarSvg, validateUsername,
        validateDisplayName, translateAuthError
    };
    if (typeof module !== "undefined" && module.exports) {
        module.exports = api;
    }
    if (typeof window === "undefined" || typeof document === "undefined") {
        return;
    }

    /* ================= Bagian browser ================= */
    const config = window.CodeStartSupabaseConfig || {};
    const configured = isConfigured(config);
    const scriptSrc = document.currentScript?.getAttribute("src") || "auth.js";
    const base = scriptSrc.endsWith("auth.js")
        ? scriptSrc.slice(0, -"auth.js".length) : "";
    const storage = window.localStorage;

    let client = null;
    let clientPromise = null;
    let currentUser = null;
    let currentProfile = null;
    let syncStatus = configured ? "guest" : "unconfigured";
    let lastSnapshot = "";
    let syncTimer = null;
    let syncing = false;

    const STATUS_TEXT = {
        unconfigured: "Mode tamu (akun belum dihubungkan)",
        guest: "Mode tamu — progres tersimpan di browser ini",
        syncing: "Menyinkronkan…",
        synced: "Tersimpan di cloud ✓",
        error: "Gagal sinkron — progres aman di browser, akan dicoba lagi"
    };

    function esc(value) {
        return String(value ?? "").replace(/[&<>"]/g, (c) => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"
        }[c]));
    }

    function setStatus(status) {
        syncStatus = status;
        document.querySelectorAll("[data-sync-status]").forEach((el) => {
            el.textContent = STATUS_TEXT[status] || status;
            el.dataset.status = status;
        });
        const pill = document.querySelector(".auth-sync-pill");
        if (pill) {
            pill.textContent = status === "synced" ? "☁ Tersimpan"
                : status === "syncing" ? "☁ Menyinkronkan…"
                : status === "error" ? "☁ Gagal sinkron"
                : "Mode tamu";
            pill.title = STATUS_TEXT[status] || status;
        }
    }

    function renderNavbar() {
        const nav = document.querySelector(".nav-links");
        if (!nav) return;
        let slot = nav.querySelector(".auth-nav");
        if (!slot) {
            slot = document.createElement("span");
            slot.className = "auth-nav";
            nav.appendChild(slot);
        }
        if (currentUser) {
            const name = currentProfile?.display_name ||
                currentUser.email?.split("@")[0] || "Profil";
            slot.innerHTML = `
                <span class="auth-sync-pill" title=""></span>
                <a href="${base}profil.html" class="nav-link auth-profile-link">
                    ${esc(name)}
                </a>
                <button type="button" class="nav-link auth-signout">
                    Keluar
                </button>`;
            slot.querySelector(".auth-signout")
                .addEventListener("click", async () => {
                    await signOut();
                });
        } else {
            slot.innerHTML = `
                <span class="auth-sync-pill" title=""></span>
                <a href="${base}masuk.html" class="nav-link auth-signin-link">
                    Masuk
                </a>`;
        }
        setStatus(syncStatus);
    }

    function loadClient() {
        if (!configured) return Promise.resolve(null);
        if (client) return Promise.resolve(client);
        if (clientPromise) return clientPromise;
        clientPromise = new Promise((resolve, reject) => {
            const finish = () => {
                try {
                    client = window.supabase.createClient(
                        config.url.trim(), config.anonKey.trim());
                    resolve(client);
                } catch (error) { reject(error); }
            };
            if (window.supabase?.createClient) { finish(); return; }
            const script = document.createElement("script");
            script.src = CDN_URL;
            script.onload = finish;
            script.onerror = () => reject(new Error(
                "Gagal memuat pustaka Supabase dari CDN."));
            document.head.appendChild(script);
        });
        return clientPromise;
    }

    async function fetchProfile() {
        if (!client || !currentUser) return null;
        const { data, error } = await client
            .from("profiles").select()
            .eq("id", currentUser.id).maybeSingle();
        if (error) throw error;
        if (data) { currentProfile = data; return data; }
        // Profil belum ada (mis. skema dipasang setelah daftar):
        // buat sekarang dengan username unik dari id.
        const fallback = {
            id: currentUser.id,
            username: "coder_" + currentUser.id.replace(/-/g, "").slice(0, 8),
            display_name: currentUser.user_metadata?.display_name ||
                currentUser.email?.split("@")[0] || "Coder",
            avatar_seed: currentUser.id.replace(/-/g, "").slice(0, 12),
            avatar_color: "teal"
        };
        const inserted = await client
            .from("profiles").insert(fallback).select().single();
        if (inserted.error) throw inserted.error;
        currentProfile = inserted.data;
        return currentProfile;
    }

    function snapshotOf(state) {
        return JSON.stringify([
            [...state.completed].sort(),
            [...state.challenges].sort(),
            Object.keys(state.badges).sort(),
            state.dailyDates, state.gameWin, state.xp
        ]);
    }

    async function syncNow() {
        if (!configured || !currentUser || syncing) return null;
        syncing = true;
        setStatus("syncing");
        const before = snapshotOf(readLocalState(storage));
        try {
            const result = await syncWithClient(
                client, currentUser.id, storage);
            lastSnapshot = snapshotOf(result.state);
            setStatus("synced");
            document.dispatchEvent(new CustomEvent("codestart:synced", {
                detail: { xp: result.xp, replaced: result.replaced }
            }));
            // Cloud membawa progres baru: muat ulang sekali agar panel
            // level/lencana/peta langsung benar. Dijaga hash sesi
            // agar tidak berputar.
            if (before !== lastSnapshot) {
                const guard = "codestart-sync-reload";
                if (sessionStorage.getItem(guard) !== lastSnapshot) {
                    sessionStorage.setItem(guard, lastSnapshot);
                    window.location.reload();
                }
            }
            return result;
        } catch (error) {
            try { storage.setItem(PENDING_KEY, "1"); } catch (_) {}
            setStatus("error");
            return null;
        } finally {
            syncing = false;
        }
    }

    function scheduleSync() {
        if (!configured || !currentUser) return;
        const now = snapshotOf(readLocalState(storage));
        if (now === lastSnapshot) return;
        clearTimeout(syncTimer);
        syncTimer = setTimeout(syncNow, 700);
    }

    async function handleSession(session) {
        currentUser = session?.user || null;
        if (!currentUser) {
            currentProfile = null;
            setStatus(configured ? "guest" : "unconfigured");
            renderNavbar();
            return;
        }
        renderNavbar();
        try { await fetchProfile(); } catch (_) { /* profil menyusul */ }
        renderNavbar();
        await syncNow();
        document.dispatchEvent(new CustomEvent("codestart:auth", {
            detail: { user: currentUser, profile: currentProfile }
        }));
    }

    async function signUp(email, password, displayName) {
        const supabase = await loadClient();
        if (!supabase) throw new Error("Supabase belum dikonfigurasi.");
        const { data, error } = await supabase.auth.signUp({
            email, password,
            options: {
                data: { display_name: displayName },
                emailRedirectTo: new URL(
                    base + "masuk.html", window.location.href).href
            }
        });
        if (error) throw error;
        return data;
    }

    async function signIn(email, password) {
        const supabase = await loadClient();
        if (!supabase) throw new Error("Supabase belum dikonfigurasi.");
        const { data, error } = await supabase.auth
            .signInWithPassword({ email, password });
        if (error) throw error;
        await handleSession(data.session);
        return data;
    }

    // Keluar tidak menghapus progres lokal: progres tetap di browser
    // sebagai mode tamu dan akan tergabung lagi saat akun yang sama
    // masuk kembali.
    async function signOut() {
        if (client) {
            try { await client.auth.signOut(); } catch (_) { /* abaikan */ }
        }
        currentUser = null;
        currentProfile = null;
        lastSnapshot = "";
        setStatus(configured ? "guest" : "unconfigured");
        renderNavbar();
        document.dispatchEvent(new CustomEvent("codestart:auth", {
            detail: { user: null, profile: null }
        }));
    }

    async function resetPassword(email) {
        const supabase = await loadClient();
        if (!supabase) throw new Error("Supabase belum dikonfigurasi.");
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: new URL(
                base + "masuk.html", window.location.href).href
        });
        if (error) throw error;
    }

    async function updateProfile(fields) {
        if (!client || !currentUser) {
            throw new Error("Masuk dulu untuk mengubah profil.");
        }
        const clean = {};
        if (fields.display_name !== undefined) {
            if (!validateDisplayName(fields.display_name)) {
                throw new Error("Nama tampilan harus 1–40 karakter.");
            }
            clean.display_name = fields.display_name.trim();
        }
        if (fields.username !== undefined) {
            const username = String(fields.username).trim().toLowerCase();
            if (!validateUsername(username)) {
                throw new Error(
                    "Username hanya huruf kecil, angka, dan garis bawah, " +
                    "3–24 karakter.");
            }
            clean.username = username;
        }
        if (fields.avatar_seed !== undefined) {
            clean.avatar_seed = String(fields.avatar_seed).slice(0, 40);
        }
        if (fields.avatar_color !== undefined) {
            if (!AVATAR_COLORS[fields.avatar_color]) {
                throw new Error("Warna avatar tidak dikenal.");
            }
            clean.avatar_color = fields.avatar_color;
        }
        const { data, error } = await client
            .from("profiles").update(clean)
            .eq("id", currentUser.id).select().single();
        if (error) throw error;
        currentProfile = data;
        renderNavbar();
        return data;
    }

    const ready = (async () => {
        renderNavbar();
        setStatus(configured ? "guest" : "unconfigured");
        if (!configured) return null;
        try {
            const supabase = await loadClient();
            const { data } = await supabase.auth.getSession();
            await handleSession(data.session);
            supabase.auth.onAuthStateChange((event, session) => {
                if (event === "SIGNED_IN" || event === "TOKEN_REFRESHED") {
                    if (session?.user?.id !== currentUser?.id) {
                        handleSession(session);
                    }
                } else if (event === "SIGNED_OUT") {
                    currentUser = null;
                    currentProfile = null;
                    setStatus("guest");
                    renderNavbar();
                }
            });
            return currentUser;
        } catch (_) {
            setStatus("error");
            return null;
        }
    })();

    // Perubahan progres oleh halaman mana pun (selesai pelajaran,
    // bonus, proyek, harian, lencana, menang game) terunggah
    // sesaat setelah klik, dan sinkron ulang saat kembali online.
    document.addEventListener("click", () => {
        setTimeout(scheduleSync, 500);
    });
    window.addEventListener("online", () => { syncNow(); });

    window.CodeStartAuth = {
        ...api,
        base,
        configured,
        ready,
        signUp, signIn, signOut, resetPassword,
        updateProfile, syncNow,
        getUser: () => currentUser,
        getProfile: () => currentProfile,
        getStatus: () => syncStatus,
        statusText: () => STATUS_TEXT[syncStatus]
    };
})();
