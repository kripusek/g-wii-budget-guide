(() => {
  const STORAGE_KEY = "gwii-budget-owned-v2";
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

  // Wii Serial Number Revision Checker (based on BitBuilt Wii Revision Data)
  const serialInput = document.getElementById("serial-input");
  const serialBtn = document.getElementById("serial-check-btn");
  const serialResult = document.getElementById("serial-result");

  function classifySerial(raw) {
    const clean = raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
    const match = clean.match(/^([A-Z]{2,3})(\d{6,10})$/);
    if (!match) {
      return {
        type: "warn",
        title: "Nieprawidłowy format numeru seryjnego",
        detail: "Wpisz prefiks (2–3 litery) oraz co najmniej 8 cyfr z naklejki, np. LEF116868105 lub LEH284000001."
      };
    }

    const prefix = match[1];
    const digits = match[2];
    if (digits.length < 8) {
      return {
        type: "warn",
        title: "Za mało cyfr",
        detail: `Wpisano ${digits.length} cyfr po prefiksie ${prefix}. Podaj pełne 8–9 cyfr z naklejki.`
      };
    }
    const num = parseInt(digits.slice(0, 8), 10);

    // Special hardcoded prefixes
    if (prefix === "KMH" || prefix === "KSH") {
      return {
        type: "4layer",
        title: "4-warstwowa płyta (Family Edition / RVL-101)",
        detail: `Prefiks ${prefix} zawsze oznacza płytę 4-warstwową — idealna do cięcia.`
      };
    }
    if (prefix === "KEH" || prefix === "KEF" || prefix === "KEM" || prefix === "KAF" || prefix === "KAM") {
      return {
        type: "4layer",
        title: "4-warstwowa płyta (RVK-CPU-01 / 02 — RVL-101)",
        detail: `Prefiks ${prefix} (Family Edition bez portów GameCube) zawsze zawiera płytę 4-warstwową. Świetna do cięcia!`
      };
    }
    if (prefix === "LJH" || prefix === "LJM" || prefix === "LMH") {
      return {
        type: "6layer",
        title: "6-warstwowa płyta (RVL-CPU-01 / 10 / 20)",
        detail: `Prefiks ${prefix} oznacza starszą płytę 6-warstwową. Niepolecana do G-Wii (mocno się grzeje i pobiera ~2× więcej prądu).`
      };
    }
    if (prefix === "LSH") {
      return {
        type: "warn",
        title: "Brak wystarczających danych",
        detail: "Dla prefiksu LSH społeczność BitBuilt nie ma pełnych danych. Sprawdź kod płyty pod bateryjką CR2032."
      };
    }

    // Ranges returning [min, max, layers, rev]
    const RANGES = {
      LEF: [
        [0, 10488018, 4, "RVL-CPU-40 (uwaga: wpis z małą liczbą cyfr — przy typowych 9-cyfrowych LEF1... sprawdź też pod bateryjką)"],
        [10488019, 22043105, 6, "RVL-CPU-01 / 20 / 30"],
        [22043106, 50792004, 4, "RVL-CPU-40 / 50 / 60"],
        [50792005, 50829916, 6, "RVL-CPU-01 (pojedynczy wyjątek w bazie)"],
        [50829917, 99999999, 4, "RVL-CPU-50 / 60"]
      ],
      LEH: [
        [0, 10157038, 6, "RVL-CPU-01"],
        [10157039, 10212985, 4, "RVL-CPU-40 (wyjątek w bazie)"],
        [10212986, 28357541, 6, "RVL-CPU-01 / 20 / 30"],
        [28357542, 50424439, 4, "RVL-CPU-40 / 60"],
        [50424440, 50825256, 6, "RVL-CPU-01 (wyjątek w bazie)"],
        [50825257, 52670449, 4, "RVL-CPU-50"],
        [52670450, 52797104, 6, "RVL-CPU-01 (wyjątek w bazie)"],
        [52797105, 99999999, 4, "RVL-CPU-40 / 50 / 60"]
      ],
      LEM: [
        [0, 10169500, 6, "RVL-CPU-30"],
        [10169501, 99999999, 4, "RVL-CPU-40 / 50 / 60"]
      ],
      LJF: [
        [0, 20048462, 6, "RVL-CPU-01 / 20"],
        [20048463, 51427447, 4, "RVL-CPU-40 / 60"],
        [51427448, 51620443, 6, "RVL-CPU-01 (wyjątek w bazie)"],
        [51620444, 99999999, 4, "RVL-CPU-60"]
      ],
      LKM: [
        [0, 10833271, 6, "RVL-CPU-01"],
        [10833272, 99999999, 4, "RVL-CPU-40"]
      ],
      LAH: [
        [0, 11803326, 6, "RVL-CPU-01 / 20 / 30"],
        [11803327, 11936417, 4, "RVL-CPU-40"],
        [11936418, 11960112, 6, "RVL-CPU-01 / 30"],
        [11960113, 70037058, 4, "RVL-CPU-40 / 60"],
        [70037059, 99999999, 6, "RVL-CPU-01 (wyjątek w bazie)"]
      ],
      KU: [
        [0, 62326542, 4, "RVK-CPU-01 / 02"],
        [62326543, 62336534, 6, "RVL-CPU-10 (wyjątek w bazie)"],
        [62336535, 91012359, 4, "RVK-CPU-01 / 02"],
        [91012360, 99999999, 6, "RVL-CPU-10 (wyjątek w bazie)"]
      ],
      LU: [
        [0, 11374805, 6, "RVL-CPU-01 / 30"],
        [11374806, 12490691, 4, "RVL-CPU-40"],
        [12490692, 12498670, 6, "RVL-CPU-20"],
        [12498671, 15006390, 4, "RVL-CPU-40 / 60"],
        [15006391, 15044170, 6, "RVL-CPU-30"],
        [15044171, 15375985, 4, "RVL-CPU-40"],
        [15375986, 15447647, 6, "RVL-CPU-01"],
        [15447648, 30025915, 4, "RVL-CPU-40 / 60"],
        [30025916, 33600018, 6, "RVL-CPU-01 / 10"],
        [33600019, 33600598, 4, "RVK-CPU-01"],
        [33600599, 37015175, 6, "RVL-CPU-01 / 20"],
        [37015176, 37041672, 4, "RVL-CPU-40"],
        [37041673, 39554662, 6, "RVL-CPU-01 / 20 / 30"],
        [39554663, 50200674, 4, "RVL-CPU-40"],
        [50200675, 65388442, 6, "RVL-CPU-01 / 10 / 20 / 30"],
        [65388443, 65445137, 4, "RVL-CPU-40"],
        [65445138, 65660974, 6, "RVL-CPU-30"],
        [65660975, 65913563, 4, "RVL-CPU-40"],
        [65913564, 66278785, 6, "RVL-CPU-20 / 30"],
        [66278786, 66529146, 4, "RVL-CPU-40"],
        [66529147, 66887214, 6, "RVL-CPU-20"],
        [66887215, 96540454, 4, "RVL-CPU-40 / 60"],
        [96540455, 96542583, 6, "RVL-CPU-01"],
        [96542584, 99999999, 4, "RVL-CPU-60"]
      ]
    };

    const table = RANGES[prefix];
    if (!table) {
      return {
        type: "warn",
        title: `Nieznany prefiks: ${prefix}`,
        detail: "Obsługiwane prefiksy to m.in. LEH, LEF, LEM, KEH, KEF, KEM, LU, KU, LJF, LJH, LAH. W razie wątpliwości sprawdź kod płyty pod bateryjką CR2032."
      };
    }

    const hit = table.find(([min, max]) => num >= min && num <= max);
    if (!hit) {
      return {
        type: "warn",
        title: "Brak dopasowania w zakresie",
        detail: "Sprawdź kod bezpośrednio pod bateryjką CR2032."
      };
    }

    const [, , layers, rev] = hit;
    if (layers === 4) {
      return {
        type: "4layer",
        title: `Prawdopodobnie 4-warstwowa (${rev})`,
        detail: "Nadaje się do cięcia OMGWTF. Dla 100% pewności po zakupie zerknij na kod pod bateryjką CR2032 (40/50/60)."
      };
    }
    return {
      type: "6layer",
      title: `Prawdopodobnie 6-warstwowa (${rev})`,
      detail: "Starsza płyta 6-warstwowa — pobiera ok. 2× więcej prądu, mocniej się grzeje i jest trudniejsza w cięciu. Do softmoda OK, ale do G-Wii lepiej szukać 4-warstwowej."
    };
  }

  function runSerialCheck() {
    if (!serialInput || !serialResult) return;
    const val = serialInput.value.trim();
    if (!val) {
      serialResult.hidden = true;
      return;
    }
    const res = classifySerial(val);
    serialResult.className = `serial-result is-${res.type}`;
    serialResult.innerHTML = "";
    const strong = document.createElement("strong");
    strong.textContent = res.title;
    const p = document.createElement("p");
    p.style.margin = "4px 0 0";
    p.textContent = res.detail;
    serialResult.append(strong, p);
    serialResult.hidden = false;
  }

  if (serialBtn) serialBtn.addEventListener("click", runSerialCheck);
  if (serialInput) {
    serialInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") runSerialCheck();
    });
  }
  document.querySelectorAll("[data-serial-sample]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!serialInput) return;
      serialInput.value = btn.dataset.serialSample;
      runSerialCheck();
    });
  });
})();
