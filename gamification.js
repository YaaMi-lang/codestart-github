/* CodeStart — tahap 2 roadmap: level, lencana, tantangan harian,
   streak, dan peta perjalanan. Semua keadaan disimpan di localStorage:
     codestart-progress-v1   { completed: [], xp }        (sudah ada)
     codestart-badges-v1     { idLencana: "YYYY-MM-DD" }  tanggal terbuka
     codestart-daily-v1      { dates: ["YYYY-MM-DD"] }    harian selesai
     codestart-milestones-v1 { gameWin, celebratedLevel, seeded }
   Tanggal selalu Asia/Jakarta (WIB) agar tantangan harian berganti
   tengah malam WIB. Fungsi murni di file ini juga diekspor untuk
   pengujian di Node. */
(() => {
    "use strict";

    const PROGRESS_KEY = "codestart-progress-v1";
    const BADGES_KEY = "codestart-badges-v1";
    const DAILY_KEY = "codestart-daily-v1";
    const MILESTONES_KEY = "codestart-milestones-v1";
    const DAILY_XP = 15;
    const COURSE_XP_MAX = 970;

    const CHAPTER_COUNTS = [4, 5, 4, 5, 5, 5, 5, 5, 5, 4];
    const CHAPTER_TITLES = [
        "Pengenalan Pemrograman", "Variabel & Tipe Data", "Operator",
        "Percabangan", "Perulangan", "Fungsi", "Array", "Objek",
        "Manipulasi DOM", "Proyek Akhir"
    ];
    const CHAPTER_PROJECTS = [
        "Kartu Sapaan Digital", "Profil Pemain", "Kasir Warung",
        "Cek Kelulusan", "Penghitung Skor Permainan", "Mesin Diskon Warung",
        "Daftar Belanja Keluarga", "Kartu Data Siswa",
        "Tombol Penghitung Skor", "Game Tebak Angka"
    ];
    const TOTAL_LESSONS = CHAPTER_COUNTS.reduce((a, b) => a + b, 0);

    /* ---------- Level ---------- */
    const LEVELS = [
        { xp: 0,   title: "Pemula Pixel" },
        { xp: 50,  title: "Penjelajah Kode" },
        { xp: 120, title: "Perakit Logika" },
        { xp: 210, title: "Penjaga Kondisi" },
        { xp: 320, title: "Pengendali Loop" },
        { xp: 450, title: "Pembuat Fungsi" },
        { xp: 580, title: "Pengumpul Array" },
        { xp: 700, title: "Arsitek Objek" },
        { xp: 820, title: "Penggerak DOM" },
        { xp: 930, title: "Master CodeStart" }
    ];

    function levelForXp(xp) {
        const total = Math.max(0, Number(xp) || 0);
        let index = 0;
        LEVELS.forEach((level, i) => {
            if (total >= level.xp) index = i;
        });
        const current = LEVELS[index];
        const next = LEVELS[index + 1] || null;
        return {
            level: index + 1,
            title: current.title,
            xp: total,
            levelStartXp: current.xp,
            nextLevel: next ? index + 2 : null,
            nextTitle: next ? next.title : null,
            nextXp: next ? next.xp : null,
            xpToNext: next ? next.xp - total : 0,
            progress: next
                ? Math.min(1, (total - current.xp) / (next.xp - current.xp))
                : 1,
            isMax: !next
        };
    }

    /* ---------- Tanggal Asia/Jakarta ---------- */
    function jakartaDateString(now = new Date()) {
        try {
            return new Intl.DateTimeFormat("en-CA", {
                timeZone: "Asia/Jakarta",
                year: "numeric", month: "2-digit", day: "2-digit"
            }).format(now);
        } catch (_) {
            const shifted = new Date(now.getTime() + 7 * 60 * 60 * 1000);
            return shifted.toISOString().slice(0, 10);
        }
    }

    function dayNumber(dateString) {
        const [y, m, d] = dateString.split("-").map(Number);
        return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
    }

    function addDays(dateString, amount) {
        const date = new Date((dayNumber(dateString) + amount) * 86400000);
        return date.toISOString().slice(0, 10);
    }

    // Soal hari ini: deterministik dari tanggal, bergilir tiap hari.
    function dailyIndexForDate(dateString, total) {
        const days = dayNumber(dateString);
        return ((days % total) + total) % total;
    }

    // Milidetik sampai tengah malam WIB berikutnya.
    function msUntilJakartaMidnight(now = new Date()) {
        const shifted = new Date(now.getTime() + 7 * 60 * 60 * 1000);
        const nextMidnightUtc = Date.UTC(
            shifted.getUTCFullYear(), shifted.getUTCMonth(),
            shifted.getUTCDate() + 1
        ) - 7 * 60 * 60 * 1000;
        return Math.max(0, nextMidnightUtc - now.getTime());
    }

    /* ---------- Streak ---------- */
    function computeStreaks(dates, today) {
        const set = new Set(dates);
        let longest = 0;
        set.forEach((date) => {
            if (set.has(addDays(date, -1))) return;
            let length = 1;
            let cursor = date;
            while (set.has(addDays(cursor, 1))) {
                cursor = addDays(cursor, 1);
                length++;
            }
            longest = Math.max(longest, length);
        });
        let current = 0;
        let cursor = set.has(today) ? today
            : set.has(addDays(today, -1)) ? addDays(today, -1)
            : null;
        while (cursor && set.has(cursor)) {
            current++;
            cursor = addDays(cursor, -1);
        }
        return { current, longest };
    }

    /* ---------- Progres turunan ---------- */
    const lessonKeysOf = (chapterIndex) =>
        Array.from({ length: CHAPTER_COUNTS[chapterIndex] },
            (_, i) => `${chapterIndex}-${i}`);
    const bonusKey = (chapterIndex) =>
        `chapter-${String(chapterIndex + 1).padStart(2, "0")}-bonus`;
    const projectKey = (chapterIndex) =>
        `chapter-${String(chapterIndex + 1).padStart(2, "0")}-project`;

    function summarizeProgress(completed) {
        const done = new Set(completed);
        const lessonsDone = CHAPTER_COUNTS.reduce(
            (sum, _, c) => sum + lessonKeysOf(c)
                .filter((key) => done.has(key)).length, 0);
        const chaptersDone = CHAPTER_COUNTS.map((_, c) =>
            lessonKeysOf(c).every((key) => done.has(key)));
        const bonuses = CHAPTER_COUNTS
            .filter((_, c) => done.has(bonusKey(c))).length;
        const projects = CHAPTER_COUNTS
            .filter((_, c) => done.has(projectKey(c))).length;
        const courseXp = lessonsDone * 10 + bonuses * 20 + projects * 30;
        let currentChapter = chaptersDone.findIndex((d) => !d);
        if (currentChapter === -1) currentChapter = null;
        return {
            lessonsDone, chaptersDone, bonuses, projects, courseXp,
            currentChapter,
            allLessonsDone: lessonsDone === TOTAL_LESSONS
        };
    }

    /* ---------- Lencana ---------- */
    // Ikon pixel 8x8 buatan sendiri. X = warna utama lencana,
    // I = tinta, W = kertas. Digambar jadi SVG kotak-kotak.
    const ICONS = {
        flag: [
            "II......", "IXXXX...", "IXXXXXX.", "IXXXX...",
            "II......", "II......", "II......", "IIIIII.."
        ],
        book: [
            ".IIIIII.", "IWWWWWWI", "IWXWWWWI", "IWWWWWWI",
            "IWWXWWWI", "IWWWWWWI", "IWWWWWWI", ".IIIIII."
        ],
        stack: [
            "..XXXX..", ".XXXXXX.", "XXXXXXXX", "..XXXX..",
            ".XXXXXX.", "XXXXXXXX", "..XXXX..", "IIIIIIII"
        ],
        mountain: [
            "....XX..", "...XXXX.", "...XWWX.", "..XXXXXX",
            ".XXXXXXX", "XXXXXXXX", "XXXXXXXX", "IIIIIIII"
        ],
        medal: [
            ".IX..XI.", ".IX..XI.", "..IXXI..", ".XXXXXX.",
            "XXWWWWXX", "XWWXXWWX", "XXWWWWXX", ".XXXXXX."
        ],
        hammer: [
            ".XXXXXX.", "XXXXXXXX", ".XXXXXX.", "...II...",
            "...II...", "...II...", "...II...", "..IIII.."
        ],
        crate: [
            "IIIIIIII", "IXXXXXXI", "IXWXXWXI", "IXXXXXXI",
            "IXWXXWXI", "IXXXXXXI", "IXXXXXXI", "IIIIIIII"
        ],
        func: [
            "..XXXXX.", ".XX.....", ".XX.....", "XXXXX...",
            ".XX.....", ".XX.....", ".XX.....", "XXXX...."
        ],
        list: [
            "IX......", "I.XXXXXX", "IX......", "I.XXXXXX",
            "IX......", "I.XXXXXX", "IX......", "I.XXXXXX"
        ],
        cube: [
            "..XXXX..", ".XWWWWX.", "XWWWWWWX", "XWXXXXWX",
            "XWXXXXWX", "XWWWWWWX", ".XWWWWX.", "..XXXX.."
        ],
        cursor: [
            "XX......", "XWX.....", "XWWX....", "XWWWX...",
            "XWWWWX..", "XWWXXXXX", "XWWX....", "XX.XX..."
        ],
        trophy: [
            "IXXXXXXI", "IXWWWWXI", ".IXWWXI.", "..IXXI..",
            "...XX...", "...XX...", ".XXXXXX.", "IIIIIIII"
        ],
        sun: [
            "X..XX..X", ".XXXXXX.", "..XXXX..", ".XXXXXX.",
            ".XXWWXX.", ".XXXXXX.", "..XXXX..", "X..XX..X"
        ],
        flame: [
            "...XX...", "...XXX..", "..XXXX..", "..XWWX..",
            ".XWWWWX.", ".XWWWWX.", "..XXXX..", "...XX..."
        ],
        flameBig: [
            "....XX..", "...XXX..", "..XXXXX.", ".XXXXXX.",
            ".XXWWXX.", "XXWWWWXX", "XXWWWWXX", ".XXXXXX."
        ],
        boxes: [
            "XXX..XXX", "XWX..XWX", "XXX..XXX", "........",
            "..XXXX..", "..XWWX..", "..XXXX..", "IIIIIIII"
        ],
        crown: [
            "X..XX..X", "XX.XX.XX", "XXXXXXXX", "XWXWWXWX",
            "XXXXXXXX", "XXXXXXXX", ".XXXXXX.", "IIIIIIII"
        ]
    };
    const ICON_COLORS = {
        Y: "#ffc93c", C: "#ff6b4a", T: "#0e9594",
        I: "#1c2430", W: "#fffdf6"
    };

    const BADGES = [
        { id: "langkah-pertama", name: "Langkah Pertama", icon: "flag", color: "T",
          requirement: "Selesaikan pelajaran pertamamu.",
          check: (s) => s.lessonsDone >= 1 },
        { id: "bab-pertama", name: "Bab Pertama Tuntas", icon: "book", color: "Y",
          requirement: "Selesaikan semua pelajaran Bab 1.",
          check: (s) => s.chaptersDone[0] },
        { id: "sepuluh-pelajaran", name: "Sepuluh Pelajaran", icon: "stack", color: "C",
          requirement: "Selesaikan 10 pelajaran.",
          check: (s) => s.lessonsDone >= 10 },
        { id: "separuh-jalur", name: "Separuh Perjalanan", icon: "mountain", color: "T",
          requirement: "Selesaikan 24 pelajaran (separuh jalur).",
          check: (s) => s.lessonsDone >= 24 },
        { id: "evaluasi-sempurna", name: "Evaluasi Sempurna", icon: "medal", color: "Y",
          requirement: "Raih bonus evaluasi bab dengan jawaban sempurna.",
          check: (s) => s.bonuses >= 1 },
        { id: "proyek-pertama", name: "Pembuat Pertama", icon: "hammer", color: "C",
          requirement: "Selesaikan proyek mini pertamamu.",
          check: (s) => s.projects >= 1 },
        { id: "kolektor-proyek", name: "Kolektor Proyek", icon: "crate", color: "Y",
          requirement: "Selesaikan proyek mini Bab 1–5 semuanya.",
          check: (s) => [0, 1, 2, 3, 4]
              .every((c) => s.completedSet.has(projectKey(c))) },
        { id: "ahli-fungsi", name: "Ahli Fungsi", icon: "func", color: "T",
          requirement: "Tuntaskan Bab 6 Fungsi.",
          check: (s) => s.chaptersDone[5] },
        { id: "ahli-array", name: "Ahli Array", icon: "list", color: "C",
          requirement: "Tuntaskan Bab 7 Array.",
          check: (s) => s.chaptersDone[6] },
        { id: "ahli-objek", name: "Ahli Objek", icon: "cube", color: "Y",
          requirement: "Tuntaskan Bab 8 Objek.",
          check: (s) => s.chaptersDone[7] },
        { id: "ahli-dom", name: "Ahli DOM", icon: "cursor", color: "T",
          requirement: "Tuntaskan Bab 9 Manipulasi DOM.",
          check: (s) => s.chaptersDone[8] },
        { id: "pemenang-game", name: "Pemenang Game", icon: "trophy", color: "Y",
          requirement: "Menangkan game tebak angka di proyek Bab 10.",
          check: (s) => Boolean(s.milestones.gameWin) },
        { id: "harian-pertama", name: "Hari Pertama", icon: "sun", color: "Y",
          requirement: "Selesaikan tantangan harian pertamamu.",
          check: (s) => s.dailyDates.length >= 1 },
        { id: "streak-3", name: "Api Tiga Hari", icon: "flame", color: "C",
          requirement: "Capai streak tantangan harian 3 hari.",
          check: (s) => s.streakLongest >= 3 },
        { id: "streak-7", name: "Api Seminggu", icon: "flameBig", color: "C",
          requirement: "Capai streak tantangan harian 7 hari.",
          check: (s) => s.streakLongest >= 7 },
        { id: "semua-proyek", name: "Semua Proyek", icon: "boxes", color: "T",
          requirement: "Selesaikan kesepuluh proyek bab.",
          check: (s) => s.projects >= 10 },
        { id: "tamat-jalur", name: "Tamat Jalur JavaScript", icon: "crown", color: "Y",
          requirement: "Selesaikan seluruh 47 pelajaran.",
          check: (s) => s.allLessonsDone }
    ];
    const CHAPTER_BADGE = {
        0: "bab-pertama", 5: "ahli-fungsi", 6: "ahli-array",
        7: "ahli-objek", 8: "ahli-dom", 9: "tamat-jalur"
    };

    function badgeIconSvg(badge) {
        const rows = ICONS[badge.icon] || ICONS.flag;
        let rects = "";
        rows.forEach((row, y) => {
            [...row].forEach((cell, x) => {
                if (cell === ".") return;
                const fill = cell === "X"
                    ? ICON_COLORS[badge.color] : ICON_COLORS[cell];
                rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${fill}"/>`;
            });
        });
        return `<svg class="badge-icon-svg" viewBox="0 0 8 8" ` +
            `shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
    }

    /* ---------- Penyimpanan ---------- */
    function defaultStorage() {
        try {
            const test = "__codestart_test__";
            localStorage.setItem(test, "1");
            localStorage.removeItem(test);
            return localStorage;
        } catch (_) {
            const memory = {};
            return {
                getItem: (k) => (k in memory ? memory[k] : null),
                setItem: (k, v) => { memory[k] = String(v); },
                removeItem: (k) => { delete memory[k]; }
            };
        }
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

    function loadState(storage, today) {
        const progress = readJson(storage, PROGRESS_KEY,
            { completed: [], xp: 0 });
        if (!Array.isArray(progress.completed)) progress.completed = [];
        progress.xp = Math.max(0, Number(progress.xp) || 0);
        const badges = readJson(storage, BADGES_KEY, {});
        const daily = readJson(storage, DAILY_KEY, { dates: [] });
        if (!Array.isArray(daily.dates)) daily.dates = [];
        const milestones = readJson(storage, MILESTONES_KEY, {});
        const summary = summarizeProgress(progress.completed);
        const streak = computeStreaks(daily.dates, today);
        return {
            progress, badges, daily, milestones,
            completedSet: new Set(progress.completed),
            dailyDates: daily.dates,
            streakCurrent: streak.current,
            streakLongest: streak.longest,
            ...summary
        };
    }

    // Buka lencana yang syaratnya terpenuhi; yang sudah terbuka tidak
    // berubah tanggalnya (tidak dobel).
    function evaluateBadges(state, today) {
        const newly = [];
        BADGES.forEach((badge) => {
            if (state.badges[badge.id]) return;
            let earned = false;
            try { earned = badge.check(state); } catch (_) { earned = false; }
            if (earned) {
                state.badges[badge.id] = today;
                newly.push(badge);
            }
        });
        return newly;
    }

    // Klaim XP tantangan harian: +15 sekali per tanggal.
    function claimDaily(storage, today) {
        const state = loadState(storage, today);
        if (state.daily.dates.includes(today)) {
            return { status: "already", xp: state.progress.xp,
                     streak: computeStreaks(state.daily.dates, today) };
        }
        state.daily.dates.push(today);
        state.daily.dates.sort();
        state.progress.xp += DAILY_XP;
        writeJson(storage, DAILY_KEY, state.daily);
        writeJson(storage, PROGRESS_KEY, state.progress);
        return { status: "awarded", xp: state.progress.xp,
                 streak: computeStreaks(state.daily.dates, today) };
    }

    function recordGameWin(storage, today) {
        const milestones = readJson(storage, MILESTONES_KEY, {});
        if (milestones.gameWin) return { status: "already" };
        milestones.gameWin = today;
        writeJson(storage, MILESTONES_KEY, milestones);
        return { status: "recorded" };
    }

    /* ---------- Perayaan (toast) ---------- */
    // Pertama kali modul ini jalan dengan progres lama: lencana retroaktif
    // dibuka dan dirayakan SEKALI secara ringkas, level saat ini dicatat
    // tanpa toast naik level. Setelah itu, lencana baru dan kenaikan
    // level dirayakan satu per satu, masing-masing hanya sekali.
    function checkCelebrations(storage, today) {
        const state = loadState(storage, today);
        const level = levelForXp(state.progress.xp);
        const newly = evaluateBadges(state, today);
        if (newly.length) writeJson(storage, BADGES_KEY, state.badges);

        const milestones = state.milestones;
        const events = [];
        if (!milestones.seeded) {
            milestones.seeded = true;
            milestones.celebratedLevel = level.level;
            writeJson(storage, MILESTONES_KEY, milestones);
            if (newly.length) {
                events.push({
                    type: "retroactive",
                    title: `${newly.length} lencana terbuka!`,
                    body: "Dari progres belajarmu sejauh ini. " +
                          "Lihat semuanya di halaman Pencapaian."
                });
            }
            return { events, newly, level, state };
        }
        newly.forEach((badge) => events.push({
            type: "badge", badge,
            title: `Lencana baru: ${badge.name}`,
            body: badge.requirement
        }));
        const celebrated = Number(milestones.celebratedLevel) || 1;
        if (level.level > celebrated) {
            milestones.celebratedLevel = level.level;
            writeJson(storage, MILESTONES_KEY, milestones);
            events.push({
                type: "level", level,
                title: `Naik ke Level ${level.level}!`,
                body: `Gelar barumu: ${level.title}. Terus melaju!`
            });
        }
        return { events, newly, level, state };
    }

    const api = {
        LEVELS, BADGES, ICONS, CHAPTER_COUNTS, CHAPTER_TITLES,
        CHAPTER_PROJECTS, TOTAL_LESSONS, DAILY_XP, COURSE_XP_MAX,
        levelForXp, jakartaDateString, addDays, dailyIndexForDate,
        msUntilJakartaMidnight, computeStreaks, summarizeProgress,
        evaluateBadges, claimDaily, recordGameWin, checkCelebrations,
        loadState, badgeIconSvg, projectKey, bonusKey
    };
    if (typeof module !== "undefined" && module.exports) {
        module.exports = api;
    }
    if (typeof window !== "undefined") window.CodeStartGame = api;
    if (typeof document === "undefined") return;

    /* ================= Bagian tampilan (browser) ================= */
    const storage = defaultStorage();
    const today = () => jakartaDateString();
    const esc = (value) => String(value).replace(/[&<>"]/g, (c) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"
    }[c]));
    const baseOf = (el) => el?.dataset.base || "";
    const formatDate = (dateString) => {
        const [y, m, d] = dateString.split("-").map(Number);
        return new Intl.DateTimeFormat("id-ID", {
            day: "numeric", month: "long", year: "numeric",
            timeZone: "UTC"
        }).format(new Date(Date.UTC(y, m - 1, d)));
    };

    /* Toast pixel: antre, bisa ditutup, hilang sendiri. */
    const toastQueue = [];
    let toastShowing = false;
    function showNextToast() {
        if (toastShowing || !toastQueue.length) return;
        toastShowing = true;
        const event = toastQueue.shift();
        let wrap = document.querySelector(".celebration-toasts");
        if (!wrap) {
            wrap = document.createElement("div");
            wrap.className = "celebration-toasts";
            document.body.appendChild(wrap);
        }
        const toast = document.createElement("div");
        toast.className = "celebration-toast";
        toast.setAttribute("role", "status");
        const icon = event.badge ? badgeIconSvg(event.badge)
            : `<span class="toast-level-mark">${event.type === "level"
                ? "LV" + event.level.level : "★"}</span>`;
        toast.innerHTML = `
            <div class="toast-icon">${icon}</div>
            <div class="toast-text">
                <strong>${esc(event.title)}</strong>
                <span>${esc(event.body)}</span>
            </div>
            <button type="button" class="toast-close" aria-label="Tutup">×</button>`;
        wrap.appendChild(toast);
        const dismiss = () => {
            toast.remove();
            toastShowing = false;
            showNextToast();
        };
        toast.querySelector(".toast-close")
            .addEventListener("click", dismiss);
        setTimeout(dismiss, 6500);
    }
    function celebrate(events) {
        events.forEach((event) => toastQueue.push(event));
        showNextToast();
    }

    function levelPanelHtml(state) {
        const level = levelForXp(state.progress.xp);
        const percent = Math.round(level.progress * 100);
        return `
            <div class="level-badge" aria-hidden="true">
                <span>LV</span><strong>${level.level}</strong>
            </div>
            <div class="level-info">
                <span class="section-eyebrow">LEVELMU</span>
                <h3>Level ${level.level} · ${esc(level.title)}</h3>
                <div class="progress-track" role="progressbar"
                     aria-label="Progres ke level berikutnya"
                     aria-valuemin="0" aria-valuemax="100"
                     aria-valuenow="${percent}">
                    <div class="progress-fill" style="width:${percent}%"></div>
                </div>
                <p>${level.isMax
                    ? "Level tertinggi tercapai. Kamu Master CodeStart!"
                    : `${level.xpToNext} XP lagi ke Level ${level.nextLevel} · ${esc(level.nextTitle)}`}
                </p>
                <p class="level-xp-note">${state.progress.xp} XP total ·
                    ${state.courseXp} dari ${COURSE_XP_MAX} XP kursus
                    (tantangan harian menambah XP total)</p>
            </div>`;
    }

    function dailyChallengeToday() {
        const pool = window.CodeStartDailyChallenges || [];
        if (!pool.length) return null;
        const index = dailyIndexForDate(today(), pool.length);
        return { challenge: pool[index], index };
    }

    function dailyTeaserHtml(state, base) {
        const found = dailyChallengeToday();
        if (!found) return "";
        const { challenge } = found;
        const done = state.dailyDates.includes(today());
        return `
            <span class="section-eyebrow">TANTANGAN HARIAN</span>
            <h3>${esc(challenge.title)}</h3>
            <p>${esc(challenge.chapter)} · ${esc(challenge.difficulty)} ·
                hadiah ${DAILY_XP} XP</p>
            <p class="daily-teaser-status">${done
                ? "✓ Selesai hari ini. Tantangan baru tengah malam WIB."
                : "Belum dikerjakan hari ini."}
                Streak: ${state.streakCurrent} hari.</p>
            <a class="button ${done ? "button-secondary" : "button-primary"}"
               href="${base}tantangan-harian.html">
                ${done ? "Lihat Tantangan" : "Kerjakan Sekarang"} →</a>`;
    }

    function journeyMapHtml(state, base) {
        const nodes = CHAPTER_COUNTS.map((count, c) => {
            const doneCount = lessonKeysOf(c)
                .filter((key) => state.completedSet.has(key)).length;
            const isDone = state.chaptersDone[c];
            const isActive = state.currentChapter === c;
            const status = isDone ? "Selesai ✓"
                : isActive ? "Kamu di sini" : "Belum mulai";
            const projectDone = state.completedSet.has(projectKey(c));
            const badgeId = CHAPTER_BADGE[c];
            const badge = badgeId
                ? BADGES.find((b) => b.id === badgeId) : null;
            const badgeOpen = badge && state.badges[badge.id];
            const number = String(c + 1).padStart(2, "0");
            return `
            <a class="journey-node${isDone ? " is-done" : ""}${isActive ? " is-active" : ""}"
               href="${base}javascript/bab-${number}.html"
               aria-label="Bab ${number} ${esc(CHAPTER_TITLES[c])}, ${status}">
                <span class="journey-node-number">${number}</span>
                <span class="journey-node-title">${esc(CHAPTER_TITLES[c])}</span>
                <span class="journey-node-status">${status}</span>
                <span class="journey-node-meta">${doneCount}/${count} pelajaran</span>
                <span class="journey-node-chips">
                    <span class="journey-chip${projectDone ? " is-on" : ""}"
                        title="Proyek: ${esc(CHAPTER_PROJECTS[c])}">
                        ${projectDone ? "★" : "☆"} Proyek</span>
                    ${badge ? `<span class="journey-chip${badgeOpen ? " is-on" : ""}"
                        title="Lencana: ${esc(badge.name)}">
                        ${badgeOpen ? "★" : "☆"} Lencana</span>` : ""}
                </span>
            </a>`;
        }).join("");
        return `<div class="journey-track">${nodes}</div>`;
    }

    function badgeGalleryHtml(state) {
        return BADGES.map((badge) => {
            const unlockedAt = state.badges[badge.id];
            return `
            <article class="badge-card${unlockedAt ? " is-unlocked" : " is-locked"}">
                <div class="badge-icon">${badgeIconSvg(badge)}</div>
                <h3>${esc(badge.name)}</h3>
                <p>${esc(badge.requirement)}</p>
                <span class="badge-status">${unlockedAt
                    ? "Terbuka " + formatDate(unlockedAt)
                    : "Terkunci"}</span>
            </article>`;
        }).join("");
    }

    function achievementSummaryHtml(state, base) {
        const level = levelForXp(state.progress.xp);
        const unlocked = BADGES.filter((b) => state.badges[b.id]).length;
        const dailyDone = state.dailyDates.includes(today());
        const stats = [
            [`Level ${level.level}`, level.title],
            [`${state.progress.xp} XP`, `${state.courseXp}/${COURSE_XP_MAX} XP kursus`],
            [`${state.streakCurrent} hari`, `streak · terpanjang ${state.streakLongest}`],
            [`${unlocked}/${BADGES.length}`, "lencana terbuka"],
            [dailyDone ? "Selesai ✓" : "Belum", "tantangan hari ini"]
        ];
        return stats.map(([big, small]) => `
            <div class="achievement-stat">
                <strong>${esc(big)}</strong><span>${esc(small)}</span>
            </div>`).join("") +
            `<a class="button button-primary achievement-daily-link"
                href="${base}tantangan-harian.html">Tantangan Harian →</a>`;
    }

    function renderPanels() {
        const state = loadState(storage, today());
        document.querySelectorAll("[data-level-panel]").forEach((el) => {
            el.innerHTML = levelPanelHtml(state);
        });
        document.querySelectorAll("[data-daily-teaser]").forEach((el) => {
            el.innerHTML = dailyTeaserHtml(state, baseOf(el));
        });
        document.querySelectorAll("[data-journey-map]").forEach((el) => {
            el.innerHTML = journeyMapHtml(state, baseOf(el));
        });
        document.querySelectorAll("[data-badge-gallery]").forEach((el) => {
            el.innerHTML = badgeGalleryHtml(state);
        });
        document.querySelectorAll("[data-achievement-summary]")
            .forEach((el) => {
                el.innerHTML = achievementSummaryHtml(state, baseOf(el));
            });
        document.querySelectorAll("[data-badge-count]").forEach((el) => {
            const unlocked = BADGES.filter((b) => state.badges[b.id]).length;
            el.textContent = `${unlocked} dari ${BADGES.length} lencana terbuka`;
        });
        return state;
    }

    function refreshAndCelebrate() {
        const { events } = checkCelebrations(storage, today());
        renderPanels();
        if (events.length) celebrate(events);
    }

    /* Halaman tantangan harian: panel yang sama dengan tantangan
       pelajaran (common.js), klaim XP sekali per tanggal. */
    function setupDailyPage() {
        const root = document.getElementById("dailyRoot");
        if (!root) return;
        const found = dailyChallengeToday();
        if (!found) {
            root.innerHTML = "<p>Soal harian belum tersedia.</p>";
            return;
        }
        const { challenge } = found;
        const dateString = today();
        const state = loadState(storage, dateString);

        const info = document.createElement("section");
        info.className = "lesson-panel daily-info";
        const renderInfo = () => {
            const fresh = loadState(storage, today());
            const done = fresh.dailyDates.includes(today());
            info.innerHTML = `
                <span class="section-eyebrow">TANTANGAN HARIAN</span>
                <h2>${esc(challenge.title)}</h2>
                <p>${esc(formatDate(dateString))} · ${esc(challenge.chapter)} ·
                    tingkat ${esc(challenge.difficulty)} · hadiah ${DAILY_XP} XP</p>
                <p class="daily-status" aria-live="polite">${done
                    ? `✓ Selesai hari ini, ${DAILY_XP} XP sudah diterima.`
                    : "Belum selesai hari ini. Selesaikan untuk " +
                      DAILY_XP + " XP."}</p>
                <p>Streak saat ini: <strong>${fresh.streakCurrent} hari</strong> ·
                    terpanjang: <strong>${fresh.streakLongest} hari</strong></p>
                <p>Tantangan berikutnya dalam
                    <strong data-daily-countdown>--:--:--</strong>
                    (tengah malam WIB)</p>`;
        };
        renderInfo();
        root.appendChild(info);

        const tick = () => {
            const el = info.querySelector("[data-daily-countdown]");
            if (!el) return;
            const ms = msUntilJakartaMidnight();
            const totalSeconds = Math.floor(ms / 1000);
            const pad = (n) => String(n).padStart(2, "0");
            el.textContent = pad(Math.floor(totalSeconds / 3600)) + ":" +
                pad(Math.floor(totalSeconds % 3600 / 60)) + ":" +
                pad(totalSeconds % 60);
        };
        tick();
        setInterval(tick, 1000);

        const claimAndRefresh = () => {
            claimDaily(storage, today());
            renderInfo();
            refreshAndCelebrate();
        };

        const common = window.CodeStartCommon;
        if (common?.buildChallengePanel) {
            const panel = common.buildChallengePanel({
                storeKey: "daily-" + dateString,
                title: challenge.title,
                prompt: challenge.prompt,
                starter: challenge.starter,
                expected: challenge.expected,
                pattern: challenge.pattern,
                concept: challenge.concept,
                hints: challenge.hints,
                dom: challenge.dom,
                onPass: claimAndRefresh
            });
            root.appendChild(panel);
        }
        // Sudah lulus pemeriksa tapi XP belum terklaim (mis. halaman
        // ditutup tepat setelah lulus): klaim sekarang, tetap sekali.
        let passed = [];
        try {
            passed = JSON.parse(
                storage.getItem("codestart-challenges-v1")) || [];
        } catch (_) { passed = []; }
        if (passed.includes("daily-" + dateString) &&
            !state.dailyDates.includes(dateString)) {
            claimAndRefresh();
        }
    }

    function init() {
        refreshAndCelebrate();
        setupDailyPage();
        // XP bisa berubah oleh handler halaman lain (selesai pelajaran,
        // klaim proyek/bonus, menang game): cek ulang sesaat setelah
        // klik agar toast dan panel langsung mengikuti.
        document.addEventListener("click", () => {
            setTimeout(refreshAndCelebrate, 400);
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
