
(() => {
    "use strict";

    const searchInput = document.getElementById("courseSearch");
    const filterButtons = [...document.querySelectorAll("[data-filter]")];
    const courseCards = [...document.querySelectorAll("[data-course]")];
    const emptyMessage = document.getElementById("catalogEmpty");
    const countLabel = document.getElementById("catalogCount");

    let activeFilter = "all";

    if (!searchInput || !courseCards.length) return;

    function applyCatalogFilters() {
        const query = searchInput.value.trim().toLocaleLowerCase("id");
        let visibleCount = 0;

        courseCards.forEach((card) => {
            const categories = (card.dataset.category || "").split(/\s+/);
            const searchableText =
                `${card.dataset.search || ""} ${card.textContent}`
                    .toLocaleLowerCase("id");

            const matchesQuery =
                !query || searchableText.includes(query);

            const matchesCategory =
                activeFilter === "all" ||
                categories.includes(activeFilter);

            const visible = matchesQuery && matchesCategory;

            card.hidden = !visible;

            if (visible) {
                visibleCount++;
            }
        });

        if (emptyMessage) {
            emptyMessage.hidden = visibleCount !== 0;
        }

        if (countLabel) {
            countLabel.textContent = `${visibleCount} KELAS`;
        }
    }

    searchInput.addEventListener("input", applyCatalogFilters);

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            activeFilter = button.dataset.filter || "all";

            filterButtons.forEach((item) => {
                const isActive = item === button;

                item.classList.toggle("is-active", isActive);
                item.setAttribute("aria-pressed", String(isActive));
            });

            applyCatalogFilters();
        });
    });

    document
        .querySelectorAll('.available-action')
        .forEach((link) => {
            link.addEventListener("click", () => {
                // Tautan kelas tersedia langsung membuka halaman kelasnya.
            });
        });

    applyCatalogFilters();
})();
