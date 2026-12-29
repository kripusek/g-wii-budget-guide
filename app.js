(() => {
  "use strict";

  const THEME_KEY = "gwii-theme-v1";
  const PROGRESS_KEY = "gwii-progress-v1";
  const BOM_OWNED_KEY = "gwii-budget-owned-v4";
  const BOM_VARIANT_KEY = "gwii-budget-screen-v1";

  const STEP_IDS = [
    "overview",
    "bom",
    "softmod",
    "trim",
    "power",
    "av-usb-bt",
    "controls",
    "assembly",
    "troubleshooting"
  ];

  // Static offline search index covering all 9 pages, canonical #id anchors,
  // pinouts, voltages, components, STL files, and troubleshooting keywords.
  const GUIDE_INDEX = [
    {
      page: "0. Przegląd",
      url: "./index.html#przeglad",
      title: "0.1 Przegląd i architektura systemu G-Wii Rev 2",
      desc: "Założenia projektu, schemat blokowy zasilania 2S2P → MP1584EN → Wii OMGWTF → peryferia.",
      keywords: "przeglad wstep architektura systemu schemat blokowy g-wii rev 2 budzetowy switch rvl-001 przenosne wii konsola"
    },
    {
      page: "0. Przegląd",
      url: "./index.html#mapa-budowy",
      title: "0.2 Mapa etapów budowy (postęp 0–9)",
      desc: "Interaktywna lista etapów od listy zakupów i softmoda po montaż obudowy.",
      keywords: "mapa budowy etapy postep postepy checklist roadmap"
    },
    {
      page: "0. Przegląd",
      url: "./index.html#sprawdz-wii",
      title: "0.3 Sprawdzarka numeru seryjnego Wii (4 vs 6 warstw)",
      desc: "Weryfikacja rewizji płyty przed zakupem na podstawie naklejki (LEH, LEF, KEH, LU).",
      keywords: "numer seryjny sprawdzarka leh515597521 lef116868105 keh 4-warstwowa 6-warstwowa rvl-cpu-40 rvl-cpu-50 rvl-cpu-60 rvl-101 rvk-cpu"
    },
    {
      page: "0. Przegląd",
      url: "./index.html#specyfikacja",
      title: "0.4 Specyfikacja techniczna i polski przekrój wnętrza",
      desc: "Podsumowanie parametrów ekranu, zasilania, audio, pamięci oraz przekrój CAD G-Wii Rev 2 (216,15×94 mm).",
      keywords: "specyfikacja cad wnetrze przekroj pl strefy g-wii_front g-wii_internal parametry obudowa 216.15 94"
    },
    {
      page: "1. Lista zakupów",
      url: "./bom.html#zakupy",
      title: "1.1 Lista zakupów (BOM), rozpoznawanie modułów i wariant ekranu",
      desc: "Przełącznik ekranu AT050TN22 V.1 VGA (147,26 zł) vs AV (81,20 zł), kalkulator kosztów i schemat modułów.",
      keywords: "bom lista zakupow ceny rozpoznawanie modulow ekran wyswietlacz at050tn22 v.1 800x480 vga av przetwornica przetwornice przetwornic mp1584en lm2596 bms 2s 20a hailege pam8403 rs-101-7c kapton 18650 lg 2900 glosniki ogniwa"
    },
    {
      page: "1. Lista zakupów",
      url: "./bom.html#narzedzia",
      title: "1.2 Wymagane narzędzia, przewody i materiały",
      desc: "Dremel z tarczą diamentową, papier 400/800/1200, multimetr, lutownica, 30–34 AWG, termopad.",
      keywords: "narzedzia dremel tarcza diamentowa papier scierny 400 800 1200 maska multimetr lutownica topnik 30 awg 34 awg termopad kapton przewody"
    },
    {
      page: "1. Lista zakupów",
      url: "./bom.html#druk-3d",
      title: "1.3 Pliki STL i wymiary wydruku 3D (PETG / ABS / ASA)",
      desc: "Wszystkie 11 części G-Wii Rev 2 z folderu stl/DO_WYDRUKU oraz wymagania materiału.",
      keywords: "druk 3d stl obudowa obudowy petg abs asa pla top_g-wii_rev2 bottom_g-wii_rev2 abxymount dpadmount joystickmount lcdholder tactmount usbmount shoulderbutton zbutton onoffbutton"
    },
    {
      page: "2. Softmod",
      url: "./softmod.html#wymagania",
      title: "2.1 Softmod — wymagania wstępne przed rozbiórką konsoli",
      desc: "Test Wii na telewizorze, kontrola płyty pod baterią CR2032 i przygotowanie nośnika.",
      keywords: "softmod wymagania telewizor cr2032 sd microsd pendrive usb przed rozbiorka konsola"
    },
    {
      page: "2. Softmod",
      url: "./softmod.html#hbc-priiloader",
      title: "2.2 Homebrew Channel, BootMii (IOS) i Priiloader",
      desc: "Instalacja HBC i obowiązkowy Priiloader jako ochrona i autoboot na płytach RVL-CPU-50.",
      keywords: "homebrew channel hbc bootmii ios boot2 priiloader autoboot brick recovery nand backup"
    },
    {
      page: "2. Softmod",
      url: "./softmod.html#rvloader",
      title: "2.3 Instalacja RVLoader — ścieżka AV vs VGA i patche",
      desc: "Konfiguracja: zaznacz No Wi-Fi i Enable VGA, NIE zaznaczaj No BT! Dlaczego BootMii/Priiloader idą po AV.",
      keywords: "rvloader no wi-fi no bt enable vga patch bluetooth wiimote kompozyt av vga sciezka"
    },
    {
      page: "2. Softmod",
      url: "./softmod.html#test-przed-rozbiorka",
      title: "2.4 Test rozruchu gier i autobootu na TV",
      desc: "Weryfikacja działania gier z USB/microSD zanim przetniesz płytę główną.",
      keywords: "test przed rozbiorka gry usb microsd weryfikacja tv"
    },
    {
      page: "3. Cięcie płyty",
      url: "./przygotowanie-i-ciecie.html#demontaz",
      title: "3.1 Bezpieczny demontaż konsoli Wii",
      desc: "Wyjęcie napędu DVD, ekranów, karty Wi-Fi oraz zachowanie modułu BT, radiatora i śrubek M2.",
      keywords: "demontaz rozbiorka dvd wi-fi radiator wentylator srubki m2 bluetooth wml-c43"
    },
    {
      page: "3. Cięcie płyty",
      url: "./przygotowanie-i-ciecie.html#relokacja-u10",
      title: "3.2 Relokacja U10 na miejsce U5 (przewodnik 9-krokowy)",
      desc: "Usunięcie U5/C1/C2/C6, przecięcie ścieżki przy górnym prawym padzie U5 i przelotka do GPU.",
      keywords: "u10 u5 relokacja c1 c2 c6 c130 fil6 c32 c204 c143 l4 u8 mx reset gpu via"
    },
    {
      page: "3. Cięcie płyty",
      url: "./przygotowanie-i-ciecie.html#ciecie-omgwtf",
      title: "3.3 Cięcie płyty według obrysu OMGWTF i szlifowanie krawędzi",
      desc: "Linie cięcia przód/tył (trim_OMG), strefy odcinane vs zachowane i szlifowanie papierem 400→800→1200.",
      keywords: "ciecie omgwtf trim_omg trim_omg_back u1 u2 u3 u4 u6 u14 nand szlifowanie 400 800 1200 pyl strefa odcinana zachowana"
    },
    {
      page: "3. Cięcie płyty",
      url: "./przygotowanie-i-ciecie.html#pomiary-rezystancji",
      title: "3.4 Obowiązkowe pomiary rezystancji do GND po cięciu",
      desc: "4 punkty pomiaru (C143, C17/C335, U4/C180, C189): norma 10–40 Ω vs twarde zwarcie 0–1 Ω.",
      keywords: "rezystancja zwarcie gnd multimetr 10-40 ohm 1.0v 1.15v 1.8v 3.3v pomiar po cieciu c143 c17 c335 c180 c189"
    },
    {
      page: "4. Zasilanie",
      url: "./zasilanie.html#kalibracja-mp1584",
      title: "4.1 Kalibracja i zabezpieczenie 5 przetwornic MP1584EN",
      desc: "Ustawienie 1.00V, 1.15V, 1.80V, 3.30V, 5.00V przed lutowaniem, mod ze stałym rezystorem i kondensatory low-ESR.",
      keywords: "przetwornice przetwornic przetwornica mp1584en kalibracja 1.00v 1.15v 1.80v 3.30v 5.00v potencjometr rezystor r1 r2 kondensator low-esr lm2596 schemat zasilania"
    },
    {
      page: "4. Zasilanie",
      url: "./zasilanie.html#pakiet-2s2p",
      title: "4.2 Budowa pakietu 2S2P (4× 18650) w obudowie G-Wii",
      desc: "Wyrównanie ogniw <= 0.05 V, blaszki z koszyków zamiast sprężynek i prowadzenie kabli między zatokami.",
      keywords: "2s2p 18650 bateria akumulator ogniwa lg 2900 mah blaszki koszyk akc-05240 wyrownanie 0.05v bm b- b+"
    },
    {
      page: "4. Zasilanie",
      url: "./zasilanie.html#bms-ladowanie",
      title: "4.3 Topologia BMS 2S 20A, ładowarka Hailege USB-C i wyłącznik RS-101-7C",
      desc: "Kolejność lutowania B- → BM → B+, masa wyłącznie przez BMS P-, wybudzanie BMS i brak Power Path.",
      keywords: "bms 2s 20a hailege usb-c power path rs-101-7c p+ p- bms p- bat+ bat- wybudzenie ladowanie ladowarka schemat zasilania"
    },
    {
      page: "4. Zasilanie",
      url: "./zasilanie.html#lutowanie-szyn",
      title: "4.4 Punkty lutownicze szyn zasilania na płycie OMGWTF",
      desc: "Pady C143 (1.00V), C17/C335 (1.15V), U4/C180 (1.80V — wylutuj U4!), U4/C189 (3.30V) oraz linia 5.00V.",
      keywords: "szyny zasilania voltage_rails voltage_5v c143 c17 c335 u4 wylutuj c180 c189 f3 f4 c134 gnd"
    },
    {
      page: "5. Obraz, Audio, USB, BT",
      url: "./wideo-audio-usb-bt.html#obraz-vga",
      title: "5.1 Obraz VGA i Composite (AT050TN22 V.1 + AVE-RVL U6)",
      desc: "Piny 54 (R), 57 (G), 59 (B), 33 (H-Sync), 34 (V-Sync), Mode→3.3V, Composite pin 51 / C91 oraz piny D-Sub15.",
      keywords: "vga rgbhv obraz ekran wyswietlacz ave-rvl u6 54 57 59 33 34 mode 51 c91 c84 c64 c69 c90 fil15 at050tn22 osd d-sub15"
    },
    {
      page: "5. Obraz, Audio, USB, BT",
      url: "./wideo-audio-usb-bt.html#audio-pam8403",
      title: "5.2 Audio stereo PAM8403 i zasada BTL",
      desc: "Pobór dźwięku z AVE-RVL (piny 43/39) vs port AV (wymaga 5V na U7); zakaz łączenia minusa głośnika z GND.",
      keywords: "audio pam8403 btl glosniki glosnikow 28mm 8 ohm 43 39 c70 c71 c54 u7 ampam d1 fil27 potencjometr"
    },
    {
      page: "5. Obraz, Audio, USB, BT",
      url: "./wideo-audio-usb-bt.html#usb-dane",
      title: "5.3 Relokacja USB — przelotki 2, 3, 6, 7 przy DA9 / DA7",
      desc: "Dlaczego CM1/CM2 są na linii cięcia oraz jak prowadzić skrętkę D+/D- wewnątrz OMGWTF.",
      keywords: "usb da9 da7 cm1 cm2 2 3 6 7 tp49 d+ d- skretka pendrive"
    },
    {
      page: "5. Obraz, Audio, USB, BT",
      url: "./wideo-audio-usb-bt.html#bluetooth-relokacja",
      title: "5.4 Relokacja modułu Bluetooth WML-C43 i pady testowe",
      desc: "Mostek Sense 3.3V na pinach 6, 7 i 13, linie Data 1/2 (10/11) przy GPU, Sync (12) i dolne pady testowe PCB.",
      keywords: "bluetooth wml-c43 sense 6 7 13 data 1 data 2 10 11 sync 12 r71 r191 c189 wiimote pady testowe"
    },
    {
      page: "6. Kontroler i testy",
      url: "./kontroler-i-testy.html#pad-gamecube",
      title: "6.1 Anatomia pada GC (DOL-003), OEM vs klon/Bigben i pinout CNT-DOL",
      desc: "Budowa wnętrza (płytka główna, tasiemka C-Stick, stickboxy ALPS, gumki, L/R Pot), porównanie OEM vs glop-top i zachowanie Y1.",
      keywords: "anatomia pada gc pad gamecube kontroler dol-003 cnt-dol 1stpartygc bigben klon glop-top matryca skanowana wspolna masa rezonator y1 alps stickbox potencjometr wiper tact dual-tact l pot r pot c-stick d-pad analog galka gałka gałce galki galek galke gałek gałkę grzybki"
    },
    {
      page: "6. Kontroler i testy",
      url: "./kontroler-i-testy.html#lutowanie-ra1",
      title: "6.2 Podłączenie 3 przewodów GC do rezystora RA1 (pin 1)",
      desc: "Zasilanie 3.3V, GND przy TP18 i linia danych P1 na RA1 (zamiast odciętych TP27–TP30).",
      keywords: "ra1 pin 1 tp17 tp18 tp23 tp27 gc_alt gc_main 3-wire dane kontrolera"
    },
    {
      page: "6. Kontroler i testy",
      url: "./kontroler-i-testy.html#test-na-stole",
      title: "6.3 Obowiązkowy 3-etapowy test na stole przed montażem",
      desc: "Etap A (AV + start RVLoader), Etap B (VGA + USB), Etap C (Audio + BT + pad GC i triggery L/R).",
      keywords: "test na stole bench test etap a etap b etap c composite vga usb audio bt kontroler"
    },
    {
      page: "7. Montaż obudowy",
      url: "./montaz-obudowy.html#modyfikacje-obudowy",
      title: "7.1 Obróbka wydruku G-Wii Rev 2 i mapa 11 plików STL",
      desc: "Udrażnianie otworów głośników, strefa zakazu cięcia X=49..167 pod RS-101-7C (19×13 mm) i otwór potka 7.24 mm.",
      keywords: "modyfikacje obudowy obudowa otwory glosnikow 19x13 rs-101-7c x=49 x=167 7.24 mm potencjometr usb-a mapa stl 11 plikow"
    },
    {
      page: "7. Montaż obudowy",
      url: "./montaz-obudowy.html#montaz-przodu",
      title: "7.2 Montaż przedniej połówki (ekran, przyciski, analogi nad 18650)",
      desc: "Mocowanie abxymount, dpadmount, joystickmount, przycięcie pinów lewego ALPS nad 18650 + Kapton i 4× lcdholder.",
      keywords: "montaz przodu obudowa top_g-wii_rev2 abxymount dpadmount joystickmount lcdholder alps piny 18650 stickbox kapton galka gałka gałce galki galek galke gałek gałkę analog"
    },
    {
      page: "7. Montaż obudowy",
      url: "./montaz-obudowy.html#montaz-tylu",
      title: "7.3 Montaż tylnej połówki (baterie, termopad, chłodzenie, triggery)",
      desc: "Ogniwa w rękojeściach i górnej zatoce, termopad 1.0–1.5 mm na niższym układzie, wentylator i tactmount.",
      keywords: "montaz tylu obudowa bottom_g-wii_rev2 termopad 1.0 1.5 mm radiator wentylator tactmount shoulderbutton zbutton"
    },
    {
      page: "7. Montaż obudowy",
      url: "./montaz-obudowy.html#zamykanie",
      title: "7.4 Układanie przewodów Kaptonem i skręcanie obudowy",
      desc: "Zabezpieczenie wiązek opaskami 80×2,5 mm z dala od słupków M2 i kontrola końcowa.",
      keywords: "zamykanie obudowa kapton opaski m2 kontrola koncowa przewody"
    },
    {
      page: "8. Problemy, FAQ i filmy",
      url: "./rozwiazywanie-problemow.html#diagnostyka",
      title: "8.1 Matryca diagnostyczna i szybkie drzewo diagnozy usterek",
      desc: "Brak obrazu, zwarcie po cięciu, blokada BMS 0 V, brak VGA, brak USB, problem z BT, przydźwięk PAM8403 i L/R Pot.",
      keywords: "diagnostyka drzewo diagnozy problemy usterki czarny ekran zwarcie bms 0v brak vga brak usb bluetooth nie paruje pam8403 buczenie przegrzewanie przetwornice l pot r pot"
    },
    {
      page: "8. Problemy, FAQ i filmy",
      url: "./rozwiazywanie-problemow.html#faq",
      title: "8.2 Częste pytania (FAQ) — bateria, RVL-101, ładowanie",
      desc: "Odpowiedzi na najczęstsze wątpliwości przy budowie pierwszego budżetowego G-Wii.",
      keywords: "faq pytania rvl-101 czas pracy ladowanie mx rtc bateria cr2032 ekran at050tn22 power path"
    },
    {
      page: "8. Problemy, FAQ i filmy",
      url: "./rozwiazywanie-problemow.html#filmy",
      title: "8.3 Zweryfikowane filmy referencyjne na YouTube",
      desc: "Materiały wideo GmanModz, Dubesinhower oraz Mañolo dotyczące obudowy G-Wii, cięcia i montażu.",
      keywords: "filmy youtube gmanmodz dubesinhower manolo poradnik wideo referencje"
    }
  ];

  // ---------------------------------------------------------------------------
  // 1. Theme Switcher (gwii-theme-v1)
  // ---------------------------------------------------------------------------
  const themeButtons = Array.from(
    document.querySelectorAll("#theme-toggle, [data-theme-toggle]")
  ).filter((el, idx, arr) => arr.indexOf(el) === idx);

  function readSavedTheme() {
    try {
      const val = localStorage.getItem(THEME_KEY);
      if (val === "dark" || val === "light") return val;
    } catch {
      // Ignore storage access restrictions
    }
    return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  }

  function applyTheme(theme, persist = false) {
    const next = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    themeButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", next === "dark" ? "true" : "false");
      btn.textContent = next === "dark" ? "Motyw: Ciemny" : "Motyw: Jasny";
    });
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        // Ignore storage access restrictions
      }
    }
  }

  applyTheme(readSavedTheme(), false);

  themeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark", true);
    });
  });

  // ---------------------------------------------------------------------------
  // 2. Mobile Navigation Drawer (#nav-drawer)
  // ---------------------------------------------------------------------------
  const navDrawer = document.getElementById("nav-drawer");
  const drawerOpenBtn = document.getElementById("drawer-open");
  const drawerCloseBtn = document.getElementById("drawer-close");

  if (navDrawer && drawerOpenBtn) {
    drawerOpenBtn.addEventListener("click", () => {
      if (typeof navDrawer.showModal === "function") {
        navDrawer.showModal();
        drawerOpenBtn.setAttribute("aria-expanded", "true");
      }
    });

    if (drawerCloseBtn) {
      drawerCloseBtn.addEventListener("click", () => {
        navDrawer.close();
      });
    }

    // Backdrop click fallback (handles browsers without closedby="any" and docked rect clicks)
    navDrawer.addEventListener("click", (event) => {
      if (event.target !== navDrawer) return;
      const rect = navDrawer.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        navDrawer.close();
      }
    });

    navDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navDrawer.close();
      });
    });

    navDrawer.addEventListener("close", () => {
      drawerOpenBtn.setAttribute("aria-expanded", "false");
      if (drawerOpenBtn.offsetParent !== null) {
        drawerOpenBtn.focus();
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 3. Per-Page Progress Tracker (gwii-progress-v1)
  // ---------------------------------------------------------------------------
  function loadProgress() {
    try {
      const raw = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}");
      return raw && typeof raw === "object" ? raw : {};
    } catch {
      return {};
    }
  }

  function saveProgress(map) {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(map));
    } catch {
      // Ignore storage access restrictions
    }
  }

  function renderProgress() {
    const progress = loadProgress();
    const completedCount = STEP_IDS.filter((id) => Boolean(progress[id])).length;
    const summaryText = `${completedCount}/${STEP_IDS.length} ukończonych`;

    const summaryNodes = new Set([
      ...document.querySelectorAll("[data-progress-summary]"),
      ...document.querySelectorAll("#progress-summary")
    ]);
    summaryNodes.forEach((el) => {
      el.textContent = summaryText;
    });

    document.querySelectorAll("[data-nav-step]").forEach((el) => {
      const stepId = el.dataset.navStep;
      const done = Boolean(progress[stepId]);
      el.classList.toggle("is-completed", done);
    });

    document.querySelectorAll("[data-roadmap-step]").forEach((card) => {
      const stepId = card.dataset.roadmapStep;
      const done = Boolean(progress[stepId]);
      card.classList.toggle("is-completed", done);
      const statusEl = card.querySelector("[data-roadmap-status]");
      if (statusEl) {
        statusEl.textContent = done ? "Ukończono" : "Do zrobienia";
      }
    });

    const completeBtns = new Set([
      ...document.querySelectorAll("[data-complete-step]"),
      ...document.querySelectorAll("#step-complete-btn")
    ]);
    completeBtns.forEach((btn) => {
      const stepId = btn.dataset.completeStep;
      if (!stepId) return;
      const done = Boolean(progress[stepId]);
      btn.setAttribute("aria-pressed", done ? "true" : "false");
      btn.classList.toggle("is-completed", done);
      btn.textContent = done ? "Etap ukończony ✓" : "Oznacz etap jako ukończony";
    });
  }

  document.querySelectorAll("[data-complete-step]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const stepId = btn.dataset.completeStep;
      if (!stepId) return;
      const progress = loadProgress();
      progress[stepId] = !Boolean(progress[stepId]);
      saveProgress(progress);
      renderProgress();
    });
  });

  renderProgress();

  // ---------------------------------------------------------------------------
  // 4. Offline Cross-Page Static Search & Local Filter
  // ---------------------------------------------------------------------------
  const searchInput = document.getElementById("guide-search");
  const clearSearchBtn = document.getElementById("clear-search");
  const searchResultsEl = document.getElementById("search-results");
  const searchEmptyEl = document.getElementById("search-empty");
  const headerSearchWrap = searchInput ? searchInput.closest(".header-search, search") : null;

  function normalizeSearch(str) {
    return (str || "")
      .toLowerCase()
      .replace(/ł/g, "l")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function getLocalFilterTargets() {
    const explicit = Array.from(document.querySelectorAll("[data-filterable]"));
    if (explicit.length > 0) return explicit;
    if (document.getElementById("total-to-buy") || document.getElementById("diagnostyka")) {
      return Array.from(document.querySelectorAll("tbody tr, .step-card, .diag-row"));
    }
    return [];
  }

  function filterLocalRows(rawQuery) {
    const targets = getLocalFilterTargets();
    if (targets.length === 0) return;

    const qNorm = normalizeSearch(rawQuery.trim());
    let visibleCount = 0;

    targets.forEach((el) => {
      if (!qNorm) {
        el.classList.remove("is-hidden");
        visibleCount += 1;
        return;
      }
      const match = normalizeSearch(el.textContent).includes(qNorm);
      el.classList.toggle("is-hidden", !match);
      if (match) visibleCount += 1;
    });

    if (searchEmptyEl) {
      searchEmptyEl.hidden = !(qNorm && visibleCount === 0);
    }
  }

  function renderCrossPageSearch(rawQuery) {
    if (!searchResultsEl) return;
    const trimmed = rawQuery.trim();
    if (!trimmed) {
      searchResultsEl.hidden = true;
      searchResultsEl.innerHTML = "";
      return;
    }

    const tokens = normalizeSearch(trimmed).split(/\s+/).filter(Boolean);
    const matches = GUIDE_INDEX.map((entry) => {
      const haystackTitle = normalizeSearch(`${entry.title} ${entry.page}`);
      const haystackAll = normalizeSearch(
        `${entry.page} ${entry.title} ${entry.desc} ${entry.keywords}`
      );
      const hitsAll = tokens.every((tok) => haystackAll.includes(tok));
      if (!hitsAll) return null;
      const titleScore = tokens.reduce(
        (acc, tok) => acc + (haystackTitle.includes(tok) ? 2 : 1),
        0
      );
      return { entry, score: titleScore };
    })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12);

    searchResultsEl.innerHTML = "";

    const header = document.createElement("div");
    header.className = "search-results-header";
    const countLabel = document.createElement("span");
    countLabel.textContent = `Wyniki w poradniku (${matches.length})`;
    const escHint = document.createElement("span");
    escHint.textContent = "Esc aby zamknąć";
    header.append(countLabel, escHint);
    searchResultsEl.appendChild(header);

    if (matches.length === 0) {
      const empty = document.createElement("p");
      empty.className = "search-results-empty";
      empty.textContent = `Brak wyników dla „${trimmed}”. Spróbuj hasła: U10, VGA, MP1584EN, BMS, RA1, WML-C43 lub PAM8403.`;
      searchResultsEl.appendChild(empty);
      searchResultsEl.hidden = false;
      return;
    }

    const list = document.createElement("ul");
    list.className = "search-result-list";

    matches.forEach(({ entry }) => {
      const li = document.createElement("li");
      const link = document.createElement("a");
      link.className = "search-result-link";
      link.href = entry.url;

      const meta = document.createElement("span");
      meta.className = "search-result-meta";
      meta.textContent = entry.page;

      const title = document.createElement("span");
      title.className = "search-result-title";
      title.textContent = entry.title;

      const desc = document.createElement("span");
      desc.className = "search-result-desc";
      desc.textContent = entry.desc;

      link.append(meta, title, desc);
      link.addEventListener("click", () => {
        searchResultsEl.hidden = true;
      });

      li.appendChild(link);
      list.appendChild(li);
    });

    searchResultsEl.appendChild(list);
    searchResultsEl.hidden = false;
  }

  function clearAllSearch(refocus = false) {
    if (searchInput) searchInput.value = "";
    if (searchResultsEl) {
      searchResultsEl.hidden = true;
      searchResultsEl.innerHTML = "";
    }
    filterLocalRows("");
    if (refocus && searchInput) searchInput.focus();
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const val = searchInput.value;
      filterLocalRows(val);
      renderCrossPageSearch(val);
    });

    searchInput.addEventListener("focus", () => {
      if (searchInput.value.trim()) {
        renderCrossPageSearch(searchInput.value);
      }
    });
  }

  if (headerSearchWrap) {
    headerSearchWrap.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if ((navDrawer && navDrawer.open) || (lightbox && lightbox.open)) return;

      if (searchResultsEl && !searchResultsEl.hidden) {
        event.preventDefault();
        if (searchResultsEl.contains(document.activeElement)) {
          searchResultsEl.hidden = true;
          if (searchInput) searchInput.focus();
        } else {
          clearAllSearch(false);
        }
      } else if (document.activeElement === searchInput && searchInput.value) {
        clearAllSearch(false);
      }
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      clearAllSearch(true);
    });
  }

  if (headerSearchWrap && searchResultsEl) {
    document.addEventListener("click", (event) => {
      if (!headerSearchWrap.contains(event.target)) {
        searchResultsEl.hidden = true;
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 5. BOM Checklist & Screen Variant Switcher (bom.html)
  // ---------------------------------------------------------------------------
  const checkboxes = Array.from(document.querySelectorAll("[data-item-id]"));
  const totalBuyEl = document.getElementById("total-to-buy");
  const countDoneEl = document.getElementById("count-owned");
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
      badge: "",
      price: 81.20,
      priceText: "81,20 zł",
      url: "https://pl.aliexpress.com/item/1005011888636669.html",
      linkText: "AliExpress (62,19 + 19,01 zł)",
      notes: "Wejście AV/Composite — najtaniej, bez patcha VGA."
    },
    vga: {
      name: 'Ekran 5" AT050TN22 V.1 (640×480 VGA+AV)',
      badge: "Kupione",
      price: 147.26,
      priceText: "147,26 zł",
      url: "https://pl.aliexpress.com/item/1005012208572075.html",
      linkText: "AliExpress (z opłatami)",
      notes: "Natywne 480p VGA 4:3 — pasuje 1:1 do G-Wii. Sprawdź zakres napięcia baterii (6,8–8,4 V) lub zasil z 5,00 V."
    }
  };

  function loadOwned() {
    try {
      const parsed = JSON.parse(localStorage.getItem(BOM_OWNED_KEY) || "{}");
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveOwned(state) {
    try {
      localStorage.setItem(BOM_OWNED_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage access restrictions
    }
  }

  function formatPln(val) {
    return val.toFixed(2).replace(".", ",") + " zł";
  }

  function updateTotals() {
    if (checkboxes.length === 0) return;
    let toBuy = 0;
    let ownedCount = 0;

    checkboxes.forEach((cb) => {
      const row = cb.closest("tr");
      const price = row ? parseFloat(row.dataset.price || "0") : 0;
      if (cb.checked) {
        if (row) row.classList.add("is-owned");
        ownedCount += 1;
      } else {
        if (row) row.classList.remove("is-owned");
        toBuy += Number.isFinite(price) ? price : 0;
      }
    });

    if (totalBuyEl) totalBuyEl.textContent = formatPln(toBuy);
    if (countDoneEl) countDoneEl.textContent = `${ownedCount}/${checkboxes.length}`;
  }

  function applyScreenVariant(variant) {
    const opt = SCREEN_OPTIONS[variant] || SCREEN_OPTIONS.vga;
    const normalized = variant === "av" ? "av" : "vga";

    screenBtns.forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.screenVariant === normalized ? "true" : "false");
    });

    if (screenRow) screenRow.dataset.price = String(opt.price);
    if (screenNameEl) {
      screenNameEl.textContent = opt.name;
      if (opt.badge) {
        const tag = document.createElement("span");
        tag.className = "tag tag-ok";
        tag.textContent = opt.badge;
        screenNameEl.append(" ", tag);
      }
    }
    if (screenPriceEl) screenPriceEl.textContent = opt.priceText;
    if (screenLinkEl) {
      screenLinkEl.href = opt.url;
      screenLinkEl.textContent = opt.linkText;
    }
    if (screenNotesEl) screenNotesEl.textContent = opt.notes;

    try {
      localStorage.setItem(BOM_VARIANT_KEY, normalized);
    } catch {
      // Ignore storage access restrictions
    }
    updateTotals();
  }

  if (checkboxes.length > 0 || screenBtns.length > 0) {
    const savedOwned = loadOwned();
    checkboxes.forEach((cb) => {
      const id = cb.dataset.itemId;
      if (id in savedOwned) {
        cb.checked = Boolean(savedOwned[id]);
      }
      cb.addEventListener("change", () => {
        const current = loadOwned();
        current[id] = cb.checked;
        saveOwned(current);
        updateTotals();
      });
    });

    let savedVariant = "vga";
    try {
      savedVariant = localStorage.getItem(BOM_VARIANT_KEY) || "vga";
    } catch {
      savedVariant = "vga";
    }
    if (screenBtns.length > 0 || screenRow) {
      applyScreenVariant(savedVariant);
    } else {
      updateTotals();
    }

    screenBtns.forEach((btn) => {
      btn.addEventListener("click", () => applyScreenVariant(btn.dataset.screenVariant));
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        checkboxes.forEach((cb) => {
          cb.checked = cb.hasAttribute("data-default-owned");
        });
        saveOwned({});
        applyScreenVariant("vga");
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 6. Diagram Lightbox (<dialog id="diagram-lightbox">)
  // ---------------------------------------------------------------------------
  const lightbox = document.getElementById("diagram-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxCloseBtn = document.getElementById("lightbox-close");
  const lightboxZoomBtn = document.getElementById("lightbox-zoom");
  const lightboxBody = lightbox ? lightbox.querySelector(".lightbox-body") : null;
  let lastTrigger = null;

  function setLightboxZoom(zoomed) {
    if (lightboxBody) {
      lightboxBody.classList.toggle("is-zoomed", zoomed);
      if (!zoomed) {
        lightboxBody.scrollTop = 0;
        lightboxBody.scrollLeft = 0;
      }
    }
    if (lightboxZoomBtn) {
      lightboxZoomBtn.setAttribute("aria-pressed", zoomed ? "true" : "false");
      lightboxZoomBtn.textContent = zoomed ? "Dopasuj do okna" : "Powiększ 1:1";
    }
  }

  document.querySelectorAll(".diagram-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const img = btn.querySelector("img");
      if (!img || !lightbox || !lightboxImg || !lightboxTitle) return;
      lastTrigger = btn;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxTitle.textContent = btn.dataset.title || img.alt;
      if (lightboxBody) {
        lightboxBody.classList.toggle("is-paper", btn.classList.contains("diagram-trigger--paper"));
        lightboxBody.scrollTop = 0;
        lightboxBody.scrollLeft = 0;
      }
      setLightboxZoom(false);
      lightbox.showModal();
    });
  });

  if (lightbox) {
    if (lightboxZoomBtn) {
      lightboxZoomBtn.addEventListener("click", () => {
        const isZoomed = lightboxBody ? lightboxBody.classList.contains("is-zoomed") : false;
        setLightboxZoom(!isZoomed);
      });
    }

    if (lightboxCloseBtn) {
      lightboxCloseBtn.addEventListener("click", () => {
        lightbox.close();
      });
    }

    lightbox.addEventListener("click", (event) => {
      if (event.target !== lightbox) return;
      const rect = lightbox.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside || !("closedBy" in HTMLDialogElement.prototype)) {
        if (!inside) lightbox.close();
      }
    });

    lightbox.addEventListener("close", () => {
      setLightboxZoom(false);
      if (lightboxBody) {
        lightboxBody.classList.remove("is-paper");
      }
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
      lastTrigger = null;
    });
  }

  // ---------------------------------------------------------------------------
  // 7. Wii Serial Number Revision Checker (index.html)
  // ---------------------------------------------------------------------------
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
        detail: "Wpisz prefiks (2–3 litery) oraz co najmniej 8 cyfr z naklejki, np. LEF116868105 lub LEH515597521."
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

  if (serialBtn) {
    serialBtn.addEventListener("click", runSerialCheck);
  }
  if (serialInput) {
    serialInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") runSerialCheck();
    });
  }
  document.querySelectorAll("[data-serial-sample]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!serialInput) return;
      serialInput.value = btn.dataset.serialSample || "";
      runSerialCheck();
    });
  });

  // Sync theme and progress across browser tabs
  window.addEventListener("storage", (event) => {
    if (event.key === THEME_KEY) {
      applyTheme(readSavedTheme(), false);
    } else if (event.key === PROGRESS_KEY) {
      renderProgress();
    }
  });
})();
