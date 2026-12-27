/* CodeStart — perilaku bersama halaman bab, rangkuman, dan pelajaran.
   Tujuan file ini: satu tempat untuk tema, layout materi+editor,
   penanda progres, dan menjalankan kode siswa secara terisolasi. */
(() => {
    "use strict";

    const STORAGE_KEY = "codestart-progress-v1";
    const THEME_KEY = "codestart-theme";

    /* ---------- Tema: terapkan pilihan yang sama di semua halaman ---------- */
    function applyTheme() {
        let theme = "light";
        try {
            theme = localStorage.getItem(THEME_KEY) || "light";
        } catch (_) { /* penyimpanan tidak tersedia: pakai gelap */ }
        document.body.classList.toggle("light-theme", theme === "light");
        return theme;
    }

    function ensureNavbarAndThemeToggle() {
        let navbar = document.querySelector(".navbar");

        // Dua pelajaran lama belum punya navbar sama sekali.
        if (!navbar) {
            const match = location.pathname.match(/bab-(\d+)-pelajaran-\d+\.html/);
            const chapter = match ? match[1] : "01";
            navbar = document.createElement("header");
            navbar.className = "navbar";
            navbar.innerHTML = `
                <a href="../../index.html" class="brand" aria-label="CodeStart Beranda">
                    <span class="brand-icon">&lt;/&gt;</span><span>CodeStart</span>
                </a>
                <nav class="nav-links" aria-label="Navigasi utama">
                    <a href="../../index.html" class="nav-link">Beranda</a>
                    <a href="../../javascript.html" class="nav-link">Kelas JavaScript</a>
                    <a href="../bab-${chapter}.html" class="nav-link">Bab ${chapter}</a>
                </nav>`;
            document.body.prepend(navbar);
        }

        if (!document.getElementById("themeToggle")) {
            const button = document.createElement("button");
            button.id = "themeToggle";
            button.type = "button";
            button.className = "theme-toggle";
            const sync = () => {
                const light = document.body.classList.contains("light-theme");
                button.textContent = light ? "☀" : "☾";
                button.setAttribute(
                    "aria-label",
                    light ? "Aktifkan tema gelap" : "Aktifkan tema terang"
                );
            };
            button.addEventListener("click", () => {
                const light = document.body.classList.toggle("light-theme");
                try {
                    localStorage.setItem(THEME_KEY, light ? "light" : "dark");
                } catch (_) { /* abaikan */ }
                sync();
            });
            navbar.appendChild(button);
            sync();
        }
    }

    /* ---------- Progres: tandai pelajaran selesai di halaman bab ---------- */
    function markCompletedLessons() {
        let completed = [];
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
            if (saved && Array.isArray(saved.completed)) completed = saved.completed;
        } catch (_) { /* progres rusak: anggap belum ada */ }

        document.querySelectorAll('a[href*="-pelajaran-"]').forEach((link) => {
            const match = link.getAttribute("href")
                .match(/bab-(\d+)-pelajaran-(\d+)\.html/);
            if (!match) return;
            const key = `${Number(match[1]) - 1}-${Number(match[2]) - 1}`;
            if (!completed.includes(key) || link.querySelector(".done-badge")) return;
            link.classList.add("is-completed");
            const badge = document.createElement("span");
            badge.className = "done-badge";
            badge.textContent = "✓ Selesai";
            link.appendChild(badge);
        });
    }

    /* ---------- Layout pelajaran: materi kiri, editor+kuis kanan ----------
       Di layar lebar editor tetap terlihat (sticky) saat materi dibaca,
       mirip pengalaman Codédex. Di layar kecil urutannya kembali menumpuk. */
    function buildLessonLayout() {
        const editor = document.querySelector("#codeEditor, #lessonEditor");
        if (!editor) return;
        const container = editor.closest(
            "main.lesson-page, main, [class$='-wrapper']"
        );
        if (!container || container.querySelector(".lesson-layout")) return;

        const children = [...container.children];
        const isHeader = (el) =>
            /breadcrumb|hero|header|lesson-back/.test(el.className || "") ||
            (el.querySelector(":scope > h1") && !el.querySelector("textarea"));
        const isNavigation = (el) => /navigation/.test(el.className || "");
        const isSide = (el) =>
            el.contains(editor) ||
            el.querySelector("#checkAnswer, #lessonQuiz, #completeLesson");

        const header = children.filter(isHeader);
        const navigation = children.filter(isNavigation);
        const rest = children.filter(
            (el) => !header.includes(el) && !navigation.includes(el)
        );
        if (!rest.length) return;

        const layout = document.createElement("div");
        layout.className = "lesson-layout";
        const main = document.createElement("div");
        main.className = "lesson-main";
        const side = document.createElement("aside");
        side.className = "lesson-side";
        side.setAttribute("aria-label", "Praktik kode dan kuis");

        rest.forEach((el) => (isSide(el) ? side : main).appendChild(el));
        layout.append(main, side);

        container.replaceChildren(...header, layout, ...navigation);
        container.classList.add("lesson-page-wide");
    }

    /* ---------- Editor: label, Tab, Ctrl+Enter, output yang sopan ---------- */
    function enhanceEditor() {
        const editor = document.querySelector("#codeEditor, #lessonEditor");
        if (!editor) return;
        editor.setAttribute("aria-label", "Editor kode JavaScript");
        editor.setAttribute("autocomplete", "off");
        editor.setAttribute("autocapitalize", "off");
        editor.dataset.originalCode = editor.value;

        const output = document.querySelector("#codeOutput, #lessonOutput");
        if (output) output.setAttribute("aria-live", "polite");
        const feedback = document.getElementById("quizFeedback");
        if (feedback) feedback.setAttribute("aria-live", "polite");

        if (!document.querySelector(".editor-hint")) {
            const hint = document.createElement("p");
            hint.className = "editor-hint";
            hint.textContent =
                "Tips: tekan Ctrl+Enter (⌘+Enter di Mac) untuk menjalankan kode. " +
                "Kode dijalankan di ruang terisolasi dan dihentikan otomatis jika terlalu lama.";
            editor.insertAdjacentElement("afterend", hint);
        }

        editor.addEventListener("keydown", (event) => {
            if (event.key === "Tab") {
                event.preventDefault();
                const { selectionStart: start, selectionEnd: end, value } = editor;
                editor.value = value.slice(0, start) + "    " + value.slice(end);
                editor.selectionStart = editor.selectionEnd = start + 4;
            }
            if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
                event.preventDefault();
                document.getElementById("runCode")?.click();
            }
        });
    }

    /* ---------- Jalankan kode siswa di iframe sandbox + batas waktu ----------
       Menggantikan new Function() di halaman utama: kode siswa tidak bisa
       menyentuh DOM/localStorage halaman, dan perulangan tanpa henti
       tidak membekukan tab (iframe-nya dibuang setelah 2 detik). */
    function runStudentCode(code, output, onDone) {
        const lines = [];
        let finished = false;
        const frame = document.createElement("iframe");
        frame.title = "Ruang menjalankan kode";
        frame.setAttribute("sandbox", "allow-scripts");
        frame.style.display = "none";

        const render = (suffix = "") => {
            output.textContent =
                (lines.join("\n") || "(Program tidak menghasilkan output)") + suffix;
        };
        const finish = (suffix) => {
            if (finished) return;
            finished = true;
            clearTimeout(timer);
            window.removeEventListener("message", onMessage);
            frame.remove();
            render(suffix);
            if (onDone) onDone(lines.slice());
        };
        const onMessage = (event) => {
            if (event.source !== frame.contentWindow || !event.data) return;
            if (event.data.type === "codestart-output") {
                if (lines.length < 100) lines.push(String(event.data.text).slice(0, 2000));
                render();
            } else if (event.data.type === "codestart-error") {
                lines.push("Kesalahan: " + event.data.message);
                finish("");
            } else if (event.data.type === "codestart-done") {
                finish("");
            }
        };
        const timer = setTimeout(() => {
            lines.push(
                "⏱️ Kode dihentikan karena berjalan lebih dari 2 detik. " +
                "Periksa apakah ada perulangan yang tidak pernah berhenti."
            );
            finish("");
        }, 2000);

        window.addEventListener("message", onMessage);
        output.textContent = "Menjalankan kode…";
        frame.srcdoc = `<!doctype html><html><body><script>
            window.addEventListener("message", (event) => {
                if (!event.data || event.data.type !== "codestart-run") return;
                const fmt = (v) => {
                    if (typeof v === "string") return v;
                    try {
                        const json = JSON.stringify(v);
                        return json === undefined ? String(v) : json;
                    } catch (_) { return String(v); }
                };
                const send = (type, extra) =>
                    parent.postMessage({ type, ...extra }, "*");
                const safeConsole = {
                    log: (...a) => send("codestart-output", { text: a.map(fmt).join(" ") }),
                    warn: (...a) => send("codestart-output", { text: "Peringatan: " + a.map(fmt).join(" ") }),
                    error: (...a) => send("codestart-output", { text: "Error: " + a.map(fmt).join(" ") })
                };
                try {
                    new Function("console", event.data.code)(safeConsole);
                    send("codestart-done", {});
                } catch (error) {
                    send("codestart-error", {
                        message: error.name + ": " + error.message
                    });
                }
            });
        <\/script></body></html>`;
        document.body.appendChild(frame);
        frame.addEventListener("load", () => {
            frame.contentWindow?.postMessage(
                { type: "codestart-run", code },
                "*"
            );
        });
    }

    // Tangkap klik Jalankan/Reset sebelum handler lama di tiap halaman,
    // supaya runner lama (new Function di halaman utama) tidak ikut jalan.
    document.addEventListener("click", (event) => {
        const run = event.target.closest("#runCode");
        const reset = event.target.closest("#resetCode");
        const editor = document.querySelector("#codeEditor, #lessonEditor");
        const output = document.querySelector("#codeOutput, #lessonOutput");
        if (!editor || !output || (!run && !reset)) return;

        event.preventDefault();
        event.stopImmediatePropagation();

        if (reset) {
            editor.value = editor.dataset.originalCode ?? editor.value;
            output.textContent = "Hasil program akan muncul di sini...";
            editor.focus();
            return;
        }
        runStudentCode(editor.value, output);
    }, true);


    /* ---------- Tantangan terperiksa & proyek mini ---------- */
    const CHALLENGE_KEY = "codestart-challenges-v1";

    function loadPassed() {
        try {
            const saved = JSON.parse(localStorage.getItem(CHALLENGE_KEY));
            return Array.isArray(saved) ? saved : [];
        } catch (_) { return []; }
    }
    function markPassed(key) {
        const passed = loadPassed();
        if (!passed.includes(key)) {
            passed.push(key);
            try { localStorage.setItem(CHALLENGE_KEY, JSON.stringify(passed)); }
            catch (_) { /* abaikan */ }
        }
    }
    function loadProgress() {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
            if (saved && Array.isArray(saved.completed)) return saved;
        } catch (_) { /* abaikan */ }
        return { completed: [], xp: 0 };
    }
    const normalize = (text) => text.split("\n")
        .map((line) => line.replace(/\s+$/, ""))
        .join("\n").replace(/\n+$/, "");


    /* ---------- Pratinjau DOM: kode siswa mengubah halaman mini ----------
       Pratinjau hidup di iframe sandbox (tanpa allow-same-origin), jadi
       document yang disentuh kode siswa adalah dokumen pratinjau itu
       sendiri — halaman utama tidak bisa diutak-atik. Pemeriksa dapat
       mensimulasikan klik lalu membaca keadaan elemen target. */
    function domPreviewDocument(previewHtml) {
        return `<!doctype html><html><head><meta charset="utf-8"><style>
            body { font-family: system-ui, sans-serif; background: #fffdf6;
                   color: #1c2430; margin: 0; padding: 16px; font-size: 16px; }
            button { font: inherit; font-weight: 700; background: #ffc93c;
                     color: #1c2430; border: 2px solid #1c2430;
                     box-shadow: 3px 3px 0 #1c2430; padding: 8px 14px;
                     cursor: pointer; }
            button:active { transform: translate(2px, 2px); box-shadow: 1px 1px 0 #1c2430; }
            .aktif { outline: 3px solid #0e9594; outline-offset: 2px; }
        </style></head><body>${previewHtml}<script>
            window.addEventListener("message", (event) => {
                if (!event.data || event.data.type !== "codestart-dom-run") return;
                const lines = [];
                const fmt = (v) => typeof v === "string" ? v : String(v);
                const safeConsole = {
                    log: (...a) => lines.push(a.map(fmt).join(" ")),
                    warn: (...a) => lines.push("Peringatan: " + a.map(fmt).join(" ")),
                    error: (...a) => lines.push("Error: " + a.map(fmt).join(" "))
                };
                let error = null;
                try {
                    new Function("console", "document", event.data.code)(
                        safeConsole, document);
                    (event.data.clicks || []).forEach((selector) => {
                        document.querySelector(selector)?.click();
                    });
                } catch (e) {
                    error = e.name + ": " + e.message;
                }
                const state = (event.data.checks || []).map((check) => {
                    const el = document.querySelector(check.selector);
                    if (!el) return { missing: true, text: "", classes: [], style: {} };
                    const style = {};
                    if (check.styleSet) style[check.styleSet] = el.style[check.styleSet] || "";
                    return {
                        missing: false,
                        text: el.textContent,
                        classes: [...el.classList],
                        style
                    };
                });
                parent.postMessage(
                    { type: "codestart-dom-result", lines, state, error }, "*");
            });
        <\/script></body></html>`;
    }

    function runDomChallenge(code, frame, dom, output, onResult) {
        output.textContent = "Menjalankan kode di pratinjau…";
        let finished = false;
        const finish = (result) => {
            if (finished) return;
            finished = true;
            clearTimeout(timer);
            window.removeEventListener("message", onMessage);
            onResult(result);
        };
        const onMessage = (event) => {
            if (event.source !== frame.contentWindow || !event.data) return;
            if (event.data.type === "codestart-dom-result") finish(event.data);
        };
        const timer = setTimeout(() => finish({
            error: "⏱️ Kode dihentikan karena berjalan lebih dari 2 detik.",
            lines: [], state: []
        }), 2000);
        window.addEventListener("message", onMessage);
        // Muat ulang pratinjau agar tiap pemeriksaan mulai dari keadaan awal.
        frame.onload = () => {
            frame.contentWindow?.postMessage({
                type: "codestart-dom-run",
                code,
                checks: dom.checks,
                clicks: dom.clicks || []
            }, "*");
        };
        frame.srcdoc = domPreviewDocument(dom.html);
    }

    function domCheckFeedback(dom, state) {
        const problems = [];
        dom.checks.forEach((check, i) => {
            const actual = state[i] || { missing: true, text: "", classes: [], style: {} };
            if (actual.missing) {
                problems.push(`${check.selector}: elemen tidak ditemukan di pratinjau.`);
                return;
            }
            if (check.text !== undefined &&
                normalize(actual.text) !== normalize(check.text)) {
                problems.push(
                    `${check.selector}: sekarang "${actual.text.trim()}", ` +
                    `diharapkan "${check.text}".`);
            }
            if (check.className && !actual.classes.includes(check.className)) {
                problems.push(
                    `${check.selector}: belum punya class "${check.className}".`);
            }
            if (check.styleSet && !actual.style[check.styleSet]) {
                problems.push(
                    `${check.selector}: style.${check.styleSet} belum diubah.`);
            }
        });
        return problems;
    }

    // Panel tantangan/proyek: editor sendiri, periksa output + konsep, hint bertahap.
    function buildChallengePanel({ storeKey, title, prompt, starter, expected,
                                   pattern, concept, hints, dom, onPass }) {
        const panel = document.createElement("section");
        panel.className = "lesson-panel challenge-panel";
        const already = loadPassed().includes(storeKey);
        panel.innerHTML = `
            <span class="section-eyebrow">TANTANGAN TERPERIKSA</span>
            <h2>${title}</h2>
            <p>${prompt}</p>
            <p class="challenge-expected-label">${dom ? "Hasil pratinjau yang diharapkan:" : "Output yang diharapkan:"}</p>
            ${dom ? `<p class="dom-preview-label">Pratinjau halaman mini — kodemu mengubah tampilan ini:</p>
            <iframe class="dom-preview" title="Pratinjau halaman mini" sandbox="allow-scripts"></iframe>` : ""}
            <pre class="challenge-expected"></pre>
            <textarea class="lesson-editor challenge-editor" spellcheck="false"
                      aria-label="Editor tantangan"></textarea>
            <div class="editor-actions">
                <button type="button" class="button button-primary challenge-check">
                    ✓ Periksa Tantangan
                </button>
                <button type="button" class="button button-secondary challenge-hint-btn">
                    💡 Petunjuk
                </button>
            </div>
            <div class="challenge-hints" aria-live="polite"></div>
            <div class="output-container">
                <div class="output-heading">Hasil Pemeriksaan</div>
                <pre class="challenge-output" aria-live="polite">${
                    already ? "✓ Tantangan ini sudah kamu selesaikan. Kamu boleh mencobanya lagi."
                            : "Tulis kodemu, lalu tekan Periksa Tantangan."
                }</pre>
            </div>`;
        panel.querySelector(".challenge-expected").textContent = expected;
        const preview = panel.querySelector(".dom-preview");
        if (preview && dom) preview.srcdoc = domPreviewDocument(dom.html);
        const editor = panel.querySelector(".challenge-editor");
        editor.value = starter;
        const output = panel.querySelector(".challenge-output");
        const hintBox = panel.querySelector(".challenge-hints");
        let hintsShown = 0;

        panel.querySelector(".challenge-hint-btn").addEventListener("click", () => {
            if (hintsShown < hints.length) {
                const item = document.createElement("p");
                item.className = "challenge-hint";
                item.textContent = `Petunjuk ${hintsShown + 1}: ${hints[hintsShown]}`;
                hintBox.appendChild(item);
                hintsShown++;
            } else {
                const item = document.createElement("p");
                item.className = "challenge-hint";
                item.textContent = "Semua petunjuk sudah dibuka. Kamu pasti bisa!";
                hintBox.replaceChildren(...hintBox.children, item);
            }
        });

        editor.addEventListener("keydown", (event) => {
            if (event.key === "Tab") {
                event.preventDefault();
                const { selectionStart: s, selectionEnd: e, value } = editor;
                editor.value = value.slice(0, s) + "    " + value.slice(e);
                editor.selectionStart = editor.selectionEnd = s + 4;
            }
        });

        panel.querySelector(".challenge-check").addEventListener("click", () => {
            if (dom && preview) {
                runDomChallenge(editor.value, preview, dom, output, (result) => {
                    const conceptOk = !pattern ||
                        new RegExp(pattern, "m").test(editor.value);
                    if (result.error) {
                        output.textContent = "Kesalahan: " + result.error;
                        return;
                    }
                    const problems = domCheckFeedback(dom, result.state);
                    if (!problems.length && conceptOk) {
                        markPassed(storeKey);
                        panel.classList.add("challenge-passed");
                        output.textContent =
                            "✓ Benar! Pratinjaunya berubah seperti yang diharapkan. Kerja bagus!";
                        if (onPass) onPass();
                    } else if (problems.length) {
                        output.textContent =
                            "Belum tepat. Periksa pratinjaunya:\n\n" +
                            problems.join("\n");
                    } else {
                        output.textContent =
                            "Pratinjaunya sudah benar, tetapi konsepnya belum dipakai: " +
                            concept + ".";
                    }
                });
                return;
            }
            runStudentCode(editor.value, output, (lines) => {
                const actual = normalize(lines.join("\n"));
                const outputOk = actual === normalize(expected);
                const conceptOk = !pattern ||
                    new RegExp(pattern, "m").test(editor.value);
                if (outputOk && conceptOk) {
                    markPassed(storeKey);
                    panel.classList.add("challenge-passed");
                    output.textContent =
                        "✓ Benar! Output dan konsepnya sudah tepat. Kerja bagus!";
                    if (onPass) onPass();
                } else if (!outputOk) {
                    output.textContent =
                        "Belum tepat. Bandingkan outputmu dengan yang diharapkan:\n\n" +
                        "Outputmu:\n" + (actual || "(tidak ada output)") +
                        "\n\nDiharapkan:\n" + expected;
                } else {
                    output.textContent =
                        "Outputnya sudah benar, tetapi konsepnya belum dipakai: " +
                        concept + ".";
                }
            });
        });
        if (already) panel.classList.add("challenge-passed");
        return panel;
    }

    function lessonKeyFromPath() {
        const match = location.pathname.match(/bab-(\d+)-pelajaran-(\d+)\.html/);
        return match ? `${Number(match[1]) - 1}-${Number(match[2]) - 1}` : null;
    }

    function setupLessonChallenge() {
        const key = lessonKeyFromPath();
        const data = key && window.CodeStartChallenges?.[key];
        const side = document.querySelector(".lesson-side");
        if (!data || !side) return;
        const panel = buildChallengePanel({
            storeKey: key,
            title: "🎯 Tantangan Kode",
            ...data
        });
        const completion = document.getElementById("completeLesson")
            ?.closest("section");
        if (completion) side.insertBefore(panel, completion);
        else side.appendChild(panel);

        // Pelajaran hanya selesai jika tantangan lulus (yang sudah
        // selesai sebelum tantangan ada tidak diganggu).
        document.addEventListener("click", (event) => {
            if (!event.target.closest("#completeLesson")) return;
            if (loadProgress().completed.includes(key)) return;
            if (loadPassed().includes(key)) return;
            event.preventDefault();
            event.stopImmediatePropagation();
            const message = document.getElementById("completionMessage");
            if (message) message.textContent =
                "Selesaikan tantangan kode dan kuis dengan benar terlebih dahulu.";
            panel.scrollIntoView({ behavior: "smooth", block: "center" });
        }, true);
    }

    function setupProject() {
        const root = document.getElementById("projectRoot");
        const bab = root?.dataset.project;
        const data = bab && window.CodeStartProjects?.[bab];
        if (!data) return;
        const counts = [4, 5, 4, 5, 5, 5, 5, 5, 5, 4];
        const chapterIndex = Number(bab) - 1;
        const lessonKeys = Array.from(
            { length: counts[chapterIndex] },
            (_, i) => `${chapterIndex}-${i}`
        );
        const claimKey = `chapter-${String(bab).padStart(2, "0")}-project`;
        const status = document.createElement("p");
        status.className = "project-status";
        status.setAttribute("aria-live", "polite");

        const refresh = () => {
            const progress = loadProgress();
            const lessonsDone = lessonKeys.every(
                (key) => progress.completed.includes(key)
            );
            const passed = loadPassed().includes(claimKey);
            if (progress.completed.includes(claimKey)) {
                status.textContent = "🏆 Proyek selesai. Bonus 30 XP sudah kamu terima.";
            } else if (!lessonsDone) {
                status.textContent =
                    "Selesaikan semua pelajaran bab ini dulu untuk mengklaim bonus 30 XP. " +
                    "Kamu tetap boleh mengerjakan proyeknya sekarang.";
            } else if (!passed) {
                status.textContent =
                    "Semua pelajaran selesai. Luluskan proyek ini untuk bonus 30 XP!";
            }
            return { progress, lessonsDone, passed };
        };

        const panel = buildChallengePanel({
            storeKey: claimKey,
            title: `🏗️ Proyek Mini: ${data.title}`,
            ...data,
            onPass: () => {
                const { progress, lessonsDone } = refresh();
                if (!lessonsDone) {
                    status.textContent =
                        "✓ Proyek lulus! Bonus 30 XP bisa diklaim setelah semua " +
                        "pelajaran bab ini selesai — kembali ke halaman ini nanti.";
                    return;
                }
                if (!progress.completed.includes(claimKey)) {
                    progress.completed.push(claimKey);
                    progress.xp = (Number(progress.xp) || 0) + 30;
                    try {
                        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
                    } catch (_) { /* abaikan */ }
                }
                refresh();
            }
        });
        root.append(panel, status);
        refresh();
    }

    // Dipakai ulang halaman tantangan harian (tahap 2) agar logika
    // pemeriksaan output/DOM tidak diduplikasi.
    window.CodeStartCommon = {
        buildChallengePanel, runStudentCode, loadProgress
    };

    applyTheme();
    ensureNavbarAndThemeToggle();
    buildLessonLayout();
    enhanceEditor();
    markCompletedLessons();
    setupLessonChallenge();
    setupProject();
})();
