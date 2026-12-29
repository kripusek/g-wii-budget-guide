# G-Wii Budget Guide (Przenośne Nintendo Wii krok po kroku)

Kompletny, 9-stronicowy poradnik w języku polskim do budowy budżetowego przenośnego Nintendo Wii w obudowie **G-Wii Rev 2** — od sprawdzenia numeru seryjnego i listy zakupów, przez softmod (`RVLoader`), relokację `U10` i cięcie `OMGWTF`, aż po kalibrację `MP1584EN`, układ `2S2P 18650 + BMS`, wideo VGA na `AT050TN22`, audio `PAM8403`, testy na stole i finalne skręcenie wydruku 3D.

## Jak otworzyć poradnik

- **Lokalnie (offline):** otwórz plik `index.html` bezpośrednio w dowolnej przeglądarce (`file://`). Wszystkie schematy (`assets/`), wyszukiwarka między podstronami, sprawdzarka numeru seryjnego, kalkulator BOM oraz śledzenie postępu budowy działają bez dostępu do sieci.
- **Online (GitHub Pages):** wszystkie ścieżki są względne (`./...`), dzięki czemu witryna działa bez konfiguracji pod `https://kripusek.github.io/g-wii-budget-guide/`.

## Struktura 9-stronicowego poradnika (etapy `0..8`)

1. `index.html` — **0. Przegląd i sprawdzarka** (mapa postępu budowy, podsumowanie specyfikacji, interaktywna sprawdzarka numeru seryjnego 4- vs 6-warstwowej płyty, rendery CAD).
2. `bom.html` — **1. Lista zakupów i druk 3D** (przełącznik ekranu `VGA 147,26 zł` / `AV 81,20 zł`, checklista „Mam w domu” z zapisem w `localStorage`, wykaz plików `stl/DO_WYDRUKU/`).
3. `softmod.html` — **2. Softmod i RVLoader** (Homebrew Channel, BootMii/Priiloader, konfiguracja RVLoadera z `No Wi-Fi` i `Enable VGA` bez wyłączania Bluetooth).
4. `przygotowanie-i-ciecie.html` — **3. Relokacja U10 i cięcie** (demontaż, przeniesienie `U10 → U5`, usunięcie `C1/C2/C6`, cięcie `OMGWTF`, szlifowanie `400 → 800 → 1200` i pomiary rezystancji).
5. `zasilanie.html` — **4. Zasilanie: MP1584EN i 2S2P** (kalibracja 5 przetwornic przed lutowaniem, dzielony układ ogniw w G-Wii Rev 2, `BMS 2S 20A`, `Hailege 2S USB-C`, `RS-101-7C`, szyny `1.00/1.15/1.80/3.30/5.00 V`).
6. `wideo-audio-usb-bt.html` — **5. Obraz VGA, Audio, USB i BT** (pinout `AVE-RVL` i gniazda D-Sub15, różnica między `AV 1/2 + U7` a bezpośrednim `AVE-RVL 43/39`, zakaz łączenia `-` BTL z `GND`, `DA9/DA7` USB, moduł `WML-C43` z dolnymi padami testowymi oraz zbiorczy schemat wektorowy).
7. `kontroler-i-testy.html` — **6. Kontroler GC i testy** (anatomia fizyczna pada `DOL-003` wraz z 6-żyłową płytką `C-Stick`, stickboxami `ALPS` i rezonatorem `Y1`, porównanie OEM vs klon/Bigben `glop-top`, mapowanie do koszyków STL, mostkowanie `L/R Pot → GND`, wewnętrzny punkt `RA1` pin `1` oraz testy Etap A/B/C na stole).
8. `montaz-obudowy.html` — **7. Montaż obudowy G-Wii** (mapa montażowa i modyfikacje wydruku PETG/ABS, wszystkie 11 plików STL przypisane do stref obudowy, strefa zakazu cięcia `X=49..167`, płaskie cięcie pinów lewego analoga nad `18650` oraz termopad `1,0–1,5 mm`).
9. `rozwiazywanie-problemow.html` — **8. Problemy, FAQ i filmy** (sekwencyjne drzewo szybkiej diagnozy, filtrowalna matryca diagnostyczna z linkami do schematów, najczęstsze pytania oraz playlista filmów YouTube).

## Pozostałe pliki w repozytorium

- `styles.css`, `app.js` — wspólny system stylów (tryb jasny/ciemny z przełącznikiem w nagłówku) oraz logika interaktywna (wyszukiwarka statyczna, lightbox `<dialog>` z funkcją `Powiększ 1:1`, menu mobilne, postęp kroków, BOM, sprawdzarka seryjna).
- `assets/` — lokalne kopie zweryfikowanych zdjęć i schematów społeczności BitBuilt, rendery `G-Wii` oraz **12 autorskich polskich schematów wektorowych SVG** (`diag-*.svg`):
  - `diag-architektura-systemu.svg`, `diag-g-wii-przekroj-pl.svg` (`index.html`)
  - `diag-bom-moduly.svg` (`bom.html`)
  - `diag-softmod-sciezka.svg` (`softmod.html`)
  - `diag-ciecie-i-pomiary.svg` (`przygotowanie-i-ciecie.html`)
  - `diag-zasilanie-schemat.svg` (`zasilanie.html`)
  - `diag-av-audio-usb-bt.svg` (`wideo-audio-usb-bt.html`)
  - `diag-gc-budowa-pada.svg`, `diag-gc-pinout-i-sticki.svg`, `diag-gc-podlaczenie-wii-i-test.svg` (`kontroler-i-testy.html`)
  - `diag-montaz-obudowy-stl.svg` (`montaz-obudowy.html`)
  - `diag-diagnostyka-szybka.svg` (`rozwiazywanie-problemow.html`)
- `stl/DO_WYDRUKU/` — podzielony na 3 foldery komplet 11 plików `.STL` dla obudowy `G-Wii Rev 2`.
- `BOM.md` — tekstowe zestawienie części, narzędzi oraz plików STL.

## Weryfikacja jakości UI

Przed wysłaniem zmian sprawdzamy statycznie cały katalog skryptem:

```powershell
node ..\scripts\slop-guard.mjs . --strict
```
