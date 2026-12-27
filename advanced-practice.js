
/* =========================================
   CODESTART - LATIHAN LANJUTAN
   File: advanced-practice.js
========================================= */

(() => {
    "use strict";

    const workspace = document.getElementById("practiceWorkspace");
    const chapters = window.CodeStart?.chapters ?? [];
    const activeChapterIndex = 0;
    let activeLessonIndex = 0;

    if (!workspace) {
        console.error("CodeStart: practiceWorkspace tidak ditemukan.");
        return;
    }

    let currentMode = "output";
    let currentOutputQuestion = null;
    let outputAnswered = false;
    let puzzleOrder = [];
    let playgroundFrame = null;

    const outputQuestions = [
        {
            title: "Penjumlahan",
            code: 'console.log(10 + 5);',
            options: ["105", "15", "10 + 5"],
            answer: 1,
            explanation: "JavaScript menjumlahkan angka 10 dan 5 sehingga hasilnya 15."
        },
        {
            title: "Variabel",
            code: 'let nama = "Budi";\nconsole.log("Halo, " + nama);',
            options: ["Halo, nama", "Budi", "Halo, Budi"],
            answer: 2,
            explanation: 'Variabel nama berisi teks "Budi", lalu digabungkan dengan "Halo, ".'
        },
        {
            title: "Perkalian",
            code: "let angka = 4;\nconsole.log(angka * 3);",
            options: ["7", "12", "43"],
            answer: 1,
            explanation: "Operator * melakukan perkalian. Hasil 4 dikali 3 adalah 12."
        },
        {
            title: "Percabangan",
            code: 'let nilai = 80;\nif (nilai >= 75) {\n  console.log("Lulus");\n} else {\n  console.log("Belum lulus");\n}',
            options: ["Lulus", "Belum lulus", "Tidak ada output"],
            answer: 0,
            explanation: "Nilai 80 memenuhi kondisi nilai >= 75, sehingga program menampilkan Lulus."
        },
        {
            title: "Perulangan",
            code: "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}",
            options: ["1, 2, 3", "0, 1, 2", "1, 2, 3, 4"],
            answer: 0,
            explanation: "Perulangan dimulai dari 1 dan berjalan selama i <= 3."
        }
    ];

    const puzzle = [
        {
            code: 'console.log("Halo!");',
            id: 0
        },
        {
            code: 'let nama = "Coder";',
            id: 1
        },
        {
            code: 'console.log(nama);',
            id: 2
        },
        {
            code: '// Mulai program',
            id: 3
        }
    ];

    // CSS tambahan agar tidak perlu mengubah style.css.
    const style = document.createElement("style");

    style.textContent = `
        .cs-mode-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-bottom: 20px;
        }

        .cs-mode-tab {
            border: 1px solid rgba(150,130,220,.35);
            border-radius: 10px;
            padding: 10px 13px;
            background: transparent;
            color: inherit;
            cursor: pointer;
        }

        .cs-mode-tab.active {
            background: #7047eb;
            color: white;
            border-color: #7047eb;
        }

        .cs-code {
            display: block;
            overflow-x: auto;
            white-space: pre-wrap;
            overflow-wrap: anywhere;
            padding: 16px;
            border-radius: 12px;
            background: #17152b;
            color: #d7d2ff;
            margin: 14px 0;
        }

        .cs-feedback {
            padding: 12px;
            border-radius: 10px;
            margin-top: 14px;
            line-height: 1.6;
        }

        .cs-answer-list,
        .cs-puzzle-list {
            display: grid;
            gap: 10px;
            margin: 16px 0;
        }

        .cs-answer,
        .cs-puzzle-item {
            width: 100%;
            text-align: left;
            padding: 12px 14px;
            border: 1px solid rgba(150,130,220,.35);
            border-radius: 10px;
            background: transparent;
            color: inherit;
            cursor: pointer;
        }

        .cs-answer:disabled {
            cursor: default;
            opacity: .8;
        }

        .cs-puzzle-item code {
            overflow-wrap: anywhere;
        }

        .cs-editor {
            box-sizing: border-box;
            width: 100%;
            min-height: 190px;
            padding: 14px;
            border-radius: 10px;
            border: 1px solid rgba(150,130,220,.4);
            background: #17152b;
            color: #f2efff;
            font: 14px/1.6 monospace;
            resize: vertical;
        }

        .cs-output {
            min-height: 70px;
            white-space: pre-wrap;
            overflow-wrap: anywhere;
            padding: 14px;
            border-radius: 10px;
            background: #11101d;
            color: #a7f3d0;
        }

        .cs-small-note {
            font-size: .9em;
            opacity: .8;
            line-height: 1.6;
        }
    `;

    document.head.appendChild(style);

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]);
    }

    function getTabs() {
        const modes = [
            ["mcq", "Pilihan Ganda"],
            ["output", "Tebak Output"],
            ["puzzle", "Susun Logika"],
            ["editor", "Code Playground"]
        ];

        return `
            <div class="cs-mode-tabs" aria-label="Pilih jenis latihan">
                ${modes.map(([mode, label]) => `
                    <button
                        type="button"
                        class="cs-mode-tab ${currentMode === mode ? "active" : ""}"
                        data-cs-mode="${mode}"
                        aria-pressed="${currentMode === mode}"
                    >${label}</button>
                `).join("")}
            </div>
        `;
    }

    function showMode(mode) {
        currentMode = mode;

        if (mode === "mcq") {
            renderMcq();
            return;
        }

        if (mode === "output") {
            renderOutput();
        } else if (mode === "puzzle") {
            renderPuzzle();
        } else if (mode === "editor") {
            renderEditor();
        }
    }


    // 0. PILIHAN GANDA DARI DATA PELAJARAN
    let mcqAnswered = false;

    function renderMcq() {
        mcqAnswered = false;
        const all = chapters.flatMap((chapter, chapterIndex) =>
            chapter.lessons.map((lesson, lessonIndex) => ({
                chapterIndex, lessonIndex, chapter, lesson
            }))
        );
        if (!all.length) {
            workspace.innerHTML = `${getTabs()}<p>Data pelajaran belum tersedia.</p>`;
            return;
        }
        const item = all[Math.floor(Math.random() * all.length)];
        activeLessonIndex = item.lessonIndex;
        const { lesson, chapter } = item;

        workspace.innerHTML = `
            ${getTabs()}
            <div class="exercise-card">
                <span class="exercise-type">LATIHAN · PILIHAN GANDA</span>
                <h3>${escapeHTML(lesson.question)}</h3>
                <p class="cs-small-note">
                    Bab ${chapter.id} · ${escapeHTML(lesson.title)}
                </p>
                <div class="cs-answer-list">
                    ${lesson.options.map((option, index) => `
                        <button type="button" class="cs-answer"
                                data-cs-mcq="${index}"
                                data-cs-answer="${lesson.answer}">
                            ${String.fromCharCode(65 + index)}. ${escapeHTML(option)}
                        </button>`).join("")}
                </div>
                <div class="cs-feedback" id="csMcqFeedback" hidden aria-live="polite"></div>
                <button type="button" class="button button-secondary"
                        data-cs-action="next-mcq">Soal Berikutnya →</button>
                <p class="cs-small-note" id="csMcqExplanation" hidden>
                    ${escapeHTML(lesson.explanation)}
                </p>
            </div>`;
    }

    // 1. LATIHAN TEBAK OUTPUT
    function renderOutput() {
        outputAnswered = false;

        const question = outputQuestions[
            Math.floor(Math.random() * outputQuestions.length)
        ];
        currentOutputQuestion = question;

        workspace.innerHTML = `
            ${getTabs()}

            <div class="exercise-card">
                <span class="exercise-type">LATIHAN · TEBAK OUTPUT</span>
                <h3>${escapeHTML(question.title)}</h3>
                <p>Perhatikan kode berikut. Apa hasil yang akan ditampilkan?</p>

                <pre class="cs-code"><code>${escapeHTML(question.code)}</code></pre>

                <div class="cs-answer-list">
                    ${question.options.map((option, index) => `
                        <button
                            type="button"
                            class="cs-answer"
                            data-cs-output="${index}"
                        >${String.fromCharCode(65 + index)}. ${escapeHTML(option)}</button>
                    `).join("")}
                </div>

                <div class="cs-feedback" id="csOutputFeedback" hidden aria-live="polite"></div>

                <p class="cs-small-note">
                    Materi saat ini: ${escapeHTML(
                        chapters[activeChapterIndex].lessons[activeLessonIndex].title
                    )}
                </p>
            </div>
        `;
    }

    // 2. LATIHAN MENYUSUN KODE
    function renderPuzzle() {
        puzzleOrder = [1, 3, 2, 0];

        workspace.innerHTML = `
            ${getTabs()}

            <div class="exercise-card">
                <span class="exercise-type">LATIHAN · SUSUN LOGIKA</span>
                <h3>Susun urutan kode</h3>
                <p>
                    Gunakan tombol naik dan turun untuk menyusun kode.
                    Urutan yang benar dimulai dari komentar, deklarasi variabel,
                    lalu menampilkan hasilnya.
                </p>

                <div class="cs-puzzle-list" id="csPuzzleList"></div>

                <div class="lesson-navigation">
                    <button type="button" class="button button-secondary" data-cs-action="shuffle">
                        Acak Ulang
                    </button>
                    <button type="button" class="button button-primary" data-cs-action="check-puzzle">
                        Periksa Urutan
                    </button>
                </div>

                <div class="cs-feedback" id="csPuzzleFeedback" hidden aria-live="polite"></div>
            </div>
        `;

        drawPuzzle();
    }

    function drawPuzzle() {
        const list = document.getElementById("csPuzzleList");
        if (!list) return;

        list.innerHTML = puzzleOrder.map((id, index) => `
            <div class="cs-puzzle-item">
                <div>
                    <strong>${index + 1}.</strong>
                    <code>${escapeHTML(puzzle.find(item => item.id === id).code)}</code>
                </div>
                <div style="display:flex; gap:8px; margin-top:10px;">
                    <button
                        type="button"
                        class="button button-secondary"
                        data-cs-move="${index}"
                        data-cs-direction="-1"
                        ${index === 0 ? "disabled" : ""}
                        aria-label="Pindahkan ke atas"
                    >↑ Naik</button>
                    <button
                        type="button"
                        class="button button-secondary"
                        data-cs-move="${index}"
                        data-cs-direction="1"
                        ${index === puzzleOrder.length - 1 ? "disabled" : ""}
                        aria-label="Pindahkan ke bawah"
                    >↓ Turun</button>
                </div>
            </div>
        `).join("");
    }

    // 3. CODE PLAYGROUND
    function renderEditor() {
        workspace.innerHTML = `
            ${getTabs()}

            <div class="exercise-card">
                <span class="exercise-type">CODE PLAYGROUND · JAVASCRIPT</span>
                <h3>Coba jalankan kode sendiri</h3>
                <p>Tulis JavaScript di bawah ini, lalu tekan Jalankan Kode.</p>

                <textarea
                    id="csEditor"
                    class="cs-editor"
                    spellcheck="false"
                    aria-label="Editor JavaScript"
                >console.log("Halo, CodeStart!");
console.log(10 + 5);</textarea>

                <div class="lesson-navigation">
                    <button type="button" class="button button-primary" data-cs-action="run-code">
                        ▶ Jalankan Kode
                    </button>
                    <button type="button" class="button button-secondary" data-cs-action="clear-output">
                        Hapus Output
                    </button>
                </div>

                <h4>Output</h4>
                <pre class="cs-output" id="csEditorOutput" aria-live="polite">Output akan muncul di sini.</pre>

                <p class="cs-small-note">
                    Catatan: kode dijalankan di iframe terpisah dengan sandbox.
                    Hindari kode yang tidak kamu pahami atau perulangan tanpa henti.
                    Sandbox mengurangi akses ke halaman utama, tetapi bukan jaminan keamanan mutlak.
                </p>

                <iframe
                    id="csSandbox"
                    title="Lingkungan eksekusi JavaScript"
                    sandbox="allow-scripts"
                    style="display:none"
                ></iframe>
            </div>
        `;

        playgroundFrame = document.getElementById("csSandbox");

        playgroundFrame.srcdoc = `
            <!doctype html>
            <html>
            <body>
                <script>
                    window.addEventListener("message", function(event) {
                        if (!event.data || event.data.type !== "codestart-run") return;

                        function formatValue(value) {
                            if (typeof value === "string") return value;
                            try {
                                const json = JSON.stringify(value);
                                return json === undefined ? String(value) : json;
                            } catch (error) {
                                return String(value);
                            }
                        }

                        const safeConsole = {
                            log: (...args) => parent.postMessage({
                                type: "codestart-output",
                                values: args.map(formatValue)
                            }, "*"),
                            error: (...args) => parent.postMessage({
                                type: "codestart-output",
                                values: ["ERROR:", ...args.map(formatValue)]
                            }, "*"),
                            warn: (...args) => parent.postMessage({
                                type: "codestart-output",
                                values: ["PERINGATAN:", ...args.map(formatValue)]
                            }, "*")
                        };

                        try {
                            new Function("console", event.data.code)(safeConsole);
                            parent.postMessage({ type: "codestart-done" }, "*");
                        } catch (error) {
                            parent.postMessage({
                                type: "codestart-error",
                                message: String(error)
                            }, "*");
                        }
                    });
                <\/script>
            </body>
            </html>
        `;
    }

    // Menerima hasil console dari iframe playground.
    window.addEventListener("message", event => {
        if (!playgroundFrame || event.source !== playgroundFrame.contentWindow) {
            return;
        }

        const output = document.getElementById("csEditorOutput");
        if (!output) return;

        if (event.data?.type === "codestart-output") {
            output.textContent += event.data.values.join(" ") + "\n";
        }

        if (event.data?.type === "codestart-error") {
            output.textContent += "Kesalahan: " + event.data.message + "\n";
        }

        if (event.data?.type === "codestart-done" && !output.textContent.trim()) {
            output.textContent = "Kode selesai dijalankan tanpa output.";
        }
    });

    // Klik tombol mode dan aksi latihan.
    workspace.addEventListener("click", event => {
        const modeButton = event.target.closest("[data-cs-mode]");

        if (modeButton) {
            showMode(modeButton.dataset.csMode);
            return;
        }

        const mcqButton = event.target.closest("[data-cs-mcq]");

        if (mcqButton && !mcqAnswered) {
            mcqAnswered = true;
            const correct = Number(mcqButton.dataset.csMcq) ===
                Number(mcqButton.dataset.csAnswer);
            workspace.querySelectorAll("[data-cs-mcq]").forEach((button) => {
                button.disabled = true;
                if (Number(button.dataset.csMcq) ===
                    Number(button.dataset.csAnswer)) {
                    button.style.borderColor = "#22c55e";
                }
            });
            if (!correct) mcqButton.style.borderColor = "#ef4444";
            const feedback = document.getElementById("csMcqFeedback");
            feedback.hidden = false;
            feedback.style.background = correct
                ? "rgba(34,197,94,.15)" : "rgba(239,68,68,.15)";
            feedback.textContent = correct
                ? "✓ Jawaban benar!" : "Belum tepat. Lihat penjelasan di bawah.";
            document.getElementById("csMcqExplanation").hidden = false;
            return;
        }

        const outputButton = event.target.closest("[data-cs-output]");

        if (outputButton && !outputAnswered) {
            const question = currentOutputQuestion;

            const selected = Number(outputButton.dataset.csOutput);
            const feedback = document.getElementById("csOutputFeedback");

            outputAnswered = true;

            workspace.querySelectorAll("[data-cs-output]").forEach(button => {
                button.disabled = true;
            });

            feedback.hidden = false;
            feedback.style.background = selected === question.answer
                ? "rgba(34,197,94,.15)"
                : "rgba(239,68,68,.15)";

            feedback.innerHTML = `
                <strong>${selected === question.answer ? "✓ Jawaban benar!" : "Belum tepat."}</strong>
                <p>${escapeHTML(question.explanation)}</p>
            `;
            return;
        }

        const moveButton = event.target.closest("[data-cs-move]");

        if (moveButton) {
            const index = Number(moveButton.dataset.csMove);
            const target = index + Number(moveButton.dataset.csDirection);

            if (target < 0 || target >= puzzleOrder.length) return;

            [puzzleOrder[index], puzzleOrder[target]] =
                [puzzleOrder[target], puzzleOrder[index]];

            drawPuzzle();
            return;
        }

        const actionButton = event.target.closest("[data-cs-action]");
        if (!actionButton) return;

        const action = actionButton.dataset.csAction;

        if (action === "next-mcq") {
            renderMcq();
        }

        if (action === "shuffle") {
            puzzleOrder = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
            drawPuzzle();

            const feedback = document.getElementById("csPuzzleFeedback");
            feedback.hidden = true;
        }

        if (action === "check-puzzle") {
            const feedback = document.getElementById("csPuzzleFeedback");
            const correctOrder = [3, 1, 0, 2];
            const correct = puzzleOrder.every((id, index) => id === correctOrder[index]);

            feedback.hidden = false;
            feedback.style.background = correct
                ? "rgba(34,197,94,.15)"
                : "rgba(239,68,68,.15)";

            feedback.textContent = correct
                ? "✓ Benar! Urutan kode sudah sesuai."
                : "Belum tepat. Periksa kembali urutan komentar, variabel, dan output.";
        }

        if (action === "run-code") {
            const editor = document.getElementById("csEditor");
            const output = document.getElementById("csEditorOutput");

            if (!editor || !output || !playgroundFrame) return;

            output.textContent = "";
            playgroundFrame.contentWindow.postMessage({
                type: "codestart-run",
                code: editor.value
            }, "*");
        }

        if (action === "clear-output") {
            const output = document.getElementById("csEditorOutput");
            if (output) output.textContent = "";
        }
    });

    // Setelah tombol "Kerjakan Latihan" di script.js diklik,
    // ganti tampilan pilihan ganda menjadi menu latihan baru.
    const lessonArea = document.getElementById("lessonWorkspace");

    if (lessonArea) {
        lessonArea.addEventListener("click", event => {
            const practiceButton = event.target.closest(
                '[data-lesson-action="practice"]'
            );

            if (practiceButton) {
                showMode("output");
            }
        });
    }

    showMode("mcq");
})();
