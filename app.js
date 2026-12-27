(() => {
  const STORAGE_KEY = "gwii-budget-owned-v1";
  const VARIANT_KEY = "gwii-budget-screen-v1";

  const checkboxes = Array.from(document.querySelectorAll("[data-item-id]"));
  const totalBuyEl = document.getElementById("total-to-buy");
  const countDoneEl = document.getElementById("count-owned");
  const searchInput = document.getElementById("guide-search");
  const clearSearchBtn = document.getElementById("clear-search");
  const searchEmptyEl = document.getElementById("search-empty");
  const resetBtn = document.getElementById("reset-checklist");

  const screenBtns = Array.from(document.querySelectorAll("[data-screen-variant]"));
  const screenNameEl = document.getElementById("screen-name");
  const screenLinkEl = document.getElementById("screen-link");
  const screenPriceEl = document.getElementById("screen-price");
  const screenNotesEl = document.getElementById("screen-notes");
  const screenRow = document.getElementById("row-screen");

  const SCREEN_OPTIONS = {
    av: {
      name: 'Ekran 5" 800×480 AV (najtańszy)',
      price: 81.20,
      priceText: "81,20 zł",
      url: "https://pl.aliexpress.com/item/1005011888636669.html",
      linkText: "AliExpress (62,19 + 19,01 zł)",
      notes: "Wejście AV/Composite — najtaniej, bez patcha VGA."
    },
    vga: {
      name: 'Ekran 5" 800×480 VGA + AV (ostrzejszy)',
      price: 151.79,
      priceText: "151,79 zł",
      url: "https://pl.aliexpress.com/item/1005006173454033.html",
      linkText: "AliExpress (darmowa dostawa)",
      notes: "Natywne 480p VGA z RVLoadera — obraz ostry jak żyleta."
    }
  };

  function loadOwned() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveOwned(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  function formatPln(val) {
    return val.toFixed(2).replace(".", ",") + " zł";
  }

  function updateTotals() {
    let toBuy = 0;
    let ownedCount = 0;
    checkboxes.forEach((cb) => {
      const row = cb.closest("tr");
      const price = parseFloat(row.dataset.price || "0");
      if (cb.checked) {
        row.classList.add("is-owned");
        ownedCount += 1;
      } else {
        row.classList.remove("is-owned");
        toBuy += price;
      }
    });
    if (totalBuyEl) totalBuyEl.textContent = formatPln(toBuy);
    if (countDoneEl) countDoneEl.textContent = `${ownedCount}/${checkboxes.length}`;
  }

  function applyScreenVariant(variant) {
    const opt = SCREEN_OPTIONS[variant] || SCREEN_OPTIONS.av;
    screenBtns.forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.screenVariant === variant ? "true" : "false");
    });
    if (screenRow) screenRow.dataset.price = String(opt.price);
    if (screenNameEl) screenNameEl.textContent = opt.name;
    if (screenPriceEl) screenPriceEl.textContent = opt.priceText;
    if (screenLinkEl) {
      screenLinkEl.href = opt.url;
      screenLinkEl.textContent = opt.linkText;
    }
    if (screenNotesEl) screenNotesEl.textContent = opt.notes;
    try {
      localStorage.setItem(VARIANT_KEY, variant);
    } catch {}
    updateTotals();
  }

  // Initialize checklist state
  const saved = loadOwned();
  checkboxes.forEach((cb) => {
    const id = cb.dataset.itemId;
    if (id in saved) {
      cb.checked = Boolean(saved[id]);
    }
    cb.addEventListener("change", () => {
      const current = loadOwned();
      current[id] = cb.checked;
      saveOwned(current);
      updateTotals();
    });
  });

  // Initialize screen variant
  let savedVariant = "av";
  try {
    savedVariant = localStorage.getItem(VARIANT_KEY) || "av";
  } catch {}
  applyScreenVariant(savedVariant);

  screenBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyScreenVariant(btn.dataset.screenVariant));
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      checkboxes.forEach((cb) => {
        cb.checked = cb.hasAttribute("data-default-owned");
      });
      saveOwned({});
      updateTotals();
    });
  }

  // Search filter across parts and steps
  function filterContent() {
    const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
    let visibleCount = 0;
    document.querySelectorAll("tbody tr, .step-card").forEach((el) => {
      if (!q) {
        el.classList.remove("is-hidden");
        visibleCount += 1;
        return;
      }
      const match = el.textContent.toLowerCase().includes(q);
      el.classList.toggle("is-hidden", !match);
      if (match) visibleCount += 1;
    });
    if (searchEmptyEl) {
      searchEmptyEl.hidden = !(q && visibleCount === 0);
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", filterContent);
  }
  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      filterContent();
      searchInput.focus();
    });
  }

  // Native <dialog> lightbox for BitBuilt diagrams
  const lightbox = document.getElementById("diagram-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxBody = lightbox ? lightbox.querySelector(".lightbox-body") : null;
  let lastTrigger = null;

  document.querySelectorAll(".diagram-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const img = btn.querySelector("img");
      if (!img || !lightbox) return;
      lastTrigger = btn;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxTitle.textContent = btn.dataset.title || img.alt;
      if (lightboxBody) lightboxBody.scrollTop = 0;
      lightbox.showModal();
    });
  });

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener("close", () => {
      if (lastTrigger) lastTrigger.focus();
    });
  }
})();
