# G-Wii Budget — Lista części (BOM), Narzędzia i Wydruk 3D

Zestawienie podzespołów do budowy budżetowego przenośnego Nintendo Wii w obudowie **G-Wii Rev 2** (oparte na 4-warstwowej płycie `RVL-001` po cięciu `OMGWTF`). Pełną interaktywną listę z sumowaniem kosztów i przełącznikiem wariantu ekranu znajdziesz na stronie [`bom.html`](./bom.html).

## 1. Kupione / w trakcie realizacji

| Część | Model / Specyfikacja | Sklep | Koszt | Link | Uwagi techniczne |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Konsola Nintendo Wii | Czarne `RVL-001` (`LEH515597521`, 4-warstwowa `RVL-CPU-50`) | Vinted | **69,37 zł** | [Vinted](https://www.vinted.pl/items/10539696874-nintendo-wii-juoda-konsole-rvl-001-eur-nebandyta) | Zostawić aktywny Bluetooth (`No Wi-Fi` zaznaczamy tylko w RVLoaderze). |
| Ekran 5" (wariant główny) | `AT050TN22 V.1` (`640×480`, 4:3, VGA + AV) | AliExpress | **147,26 zł** *(z opłatami)* | [AliExpress](https://pl.aliexpress.com/item/1005012208572075.html) | Natywne 480p 4:3; przetestować próg pracy na baterii (`6,8–8,4 V`) lub zasilić z `5,00 V`. |
| Ekran 5" (wariant budżetowy AV) | `800×480` AV-only | AliExpress | **81,20 zł** *(alternatywa)* | [AliExpress](https://pl.aliexpress.com/item/1005011888636669.html) | Tylko Composite AV, bez zwory `Mode` i bez patcha VGA w RVLoaderze. |
| 5× Przetwornice step-down | `MP1584EN` 3A (DollaTek 5-pak) | Amazon.pl | **19,90 zł** | [Amazon.pl](https://www.amazon.pl/dp/B07DJ5HZ7G) | Szyny: `1.00 V`, `1.15 V`, `1.80 V`, `3.30 V`, `5.00 V`. Nie używać `LM2596` (nie schodzi stabilnie do `1.00 V`). |
| 2× Ładowarka 2S | `Hailege 2S USB-C` | Amazon.pl | **15,93 zł** | [Amazon.pl](https://www.amazon.pl/dp/B0CJY3ZMNH) | Ładuje pakiet 2S do `8,4 V`. Brak *Power Path* — ładować wyłącznie przy `RS-101-7C` na OFF. |
| Wzmacniacz audio | `PAM8403` stereo z potencjometrem (DollaTek) | Amazon.pl | **9,90 zł** | [Amazon.pl](https://www.amazon.pl/dp/B07DJWGQVY) | Zasilanie `5,00 V`; wyjścia BTL — nigdy nie łączyć `-` głośnika z `GND`. |
| 2× Głośniki | `28 mm` `8 Ω` `1 W` | Amazon.pl | **11,39 zł** *(10,25 zł z kart)* | [Amazon.pl](https://www.amazon.pl/dp/B07Y66J2CF) | Alternatywnie głośniczki z odzysku ze starego laptopa (`0,00 zł`). |
| 100× Opaski kablowe | Mini trytytki `80 × 2,5 mm` | Amazon.pl | **2,13 zł** | [Amazon.pl](https://www.amazon.pl/dp/B08SNN7MFZ) | Porządkowanie wiązek z dala od słupków `M2` i wentylatora. |
| 2× Ogniwa Li-Ion | `18650` (pierwsza para zapasowa) | Własne | **0,00 zł** | — | Do zestawienia pełnego pakietu `2S2P` zaleca się 4 równe ogniwa. |
| Chłodzenie, śrubki, przewody | Radiator Wii, wentylator `5 V`, śrubki `M2`, kable, switche | Własne + odzysk | **0,00 zł** | — | Grubsze przewody na zasilanie, `30–34 AWG` na sygnały, termopad `1,0–1,5 mm` na niższy IHS. |
| Obudowa 3D | `G-Wii Rev 2` (`stl/DO_WYDRUKU/`) | Druk własny | W druku | [BitBuilt CAD](https://bitbuilt.net/forums/threads/g-wii-cad-files.2319/) | Drukować z **PETG** lub **ABS/ASA** (PLA mięknie od ciepła Wii). |

## 2. Do kupienia

| Część | Model / Specyfikacja | Sklep | Szacunkowy koszt | Link | Uwagi techniczne |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 5× Układ zabezpieczający | `BMS 2S 20A` (`Balance Version`) | Amazon.pl (Prime) | **49,90 zł** | [Amazon.pl](https://www.amazon.pl/dp/B0GJLGG7MM) | Kolejność lutowania `B- → BM → B+`; po złożeniu wymaga impulsu ładowarki (`1–2 s`) do wybudzenia. |
| 2× Koszyk bateryjny | `2×18650` (`AKC-05240`) | Botland.com.pl | **7,98 zł** *(+8,99 zł GLS)* | [Botland](https://botland.com.pl/koszyki-na-baterie/5240-koszyk-na-2-akumulatory-typu-18650-polaczenie-szeregowe-5904422374341.html) | Wyjąć metalowe blaszki i przylutować grube przewody (sprężynki bez modyfikacji dają duży spadek przy `2–3 A`). |
| Wyłącznik główny | `RS-101-7C` ON-OFF (`6A`, 250V/120V) | Botland.com.pl | **2,90 zł** *(ta sama paczka)* | [Botland](https://botland.com.pl/przelaczniki-kolyskowe-dwupozycyjne-3-pozycyjne/8382-przelacznik-on-off-rs-101-7c-t-120-250v6a-czarny-5904422311599.html) | Wymaga wycięcia prostokąta `19 × 13 mm` poza strefą ekranu `X=49..167`. |
| Taśma izolacyjna | Taśma Kapton `10 mm` (`NSZ-05539`) | Botland.com.pl | **12,90 zł** *(ta sama paczka)* | [Botland](https://botland.com.pl/tasmy-kaptonowe/5539-tasma-kaptonowa-10mm-5904422349523.html) | Izolacja pleców ekranu, przewodów `2S2P` i spodu lewego analoga nad `18650`. |
| 4–8× Ogniwa Li-Ion | `18650` LG `2900 mAh` (`10A`) | OLX.pl | **14–28 zł** *(+ wysyłka)* | [OLX](https://www.olx.pl/d/oferta/lg-2900-mah-18650-CID767-ID1alINd.html) | Wyrównać napięcia przed złożeniem `2S2P` (różnica maks. `0,05 V`). |
| Pad GameCube (dawca) | Oryginalny pad z układem `CNT-DOL` | OLX / Vinted / Ali | **~15–30 zł** *(Ali: 56,99 zł)* | [AliExpress (opcja)](https://pl.aliexpress.com/item/1005013648337193.html) | Schemat `1stpartygc.png` pasuje do oryginalnej płytki `CNT-DOL` (tanie klony mają „czarną kroplę”). |

## 3. Narzędzia i materiały warsztatowe

- Szlifierka typu Dremel z tarczą diamentową do cięcia płyty + maseczka przeciwpyłowa + papier ścierny (`400 → 800 → 1200`).
- Lutownica z cienkim grotem, dobry topnik, cyna ołowiowa `63/37`, plecionka do odsysania cyny.
- Multimetr (pomiar napięć `MP1584EN`, pakietu `2S2P` i zweryfikowanie braku twardych zwarć `0–1 Ω` po cięciu).
- Przewód ekranowany (audio), cienki drut `30–34 AWG` (sygnały VGA, `U10`, BT, USB, GC), grubsze przewody zasilające, kondensatory low-ESR `100–470 µF`, termopad `1,0–1,5 mm`, wiertło `1,5–2 mm`.

## 4. Wykaz plików do druku 3D (`stl/DO_WYDRUKU/`)

| Folder i plik | Wymiary (`X × Y × Z` mm) | Liczba sztuk i rola |
| :--- | :--- | :--- |
| `1_OBUDOWA_TRANSPARENT_PETG/top_G-Wii_rev2.STL` | `216,15 × 94,00 × 36,00` | 1× Połówka przednia (okno `104,00 × 78,00 mm`, wymodelowane otwory głośników). |
| `1_OBUDOWA_TRANSPARENT_PETG/bottom_G-Wii_rev2.STL` | `216,15 × 94,00 × 19,50` | 1× Połówka tylna (zatoki `18,5 × 68 mm`, otwór `~7,24–7,5 mm` na potencjometr `PAM8403`). |
| `2_MOUNTING_DRUGI_KOLOR/abxymount_G-Wii.STL` | `42,00 × 36,87 × 9,50` | 1× Koszyk na przyciski `A/B/X/Y/Start` i gumki. |
| `2_MOUNTING_DRUGI_KOLOR/dpadmount_G-Wii.STL` | `27,00 × 27,00 × 3,70` | 1× Koszyk na krzyżak `D-Pad`. |
| `2_MOUNTING_DRUGI_KOLOR/joystickmount_G-Wii.STL` | `32,00 × 32,00 × 2,00` | 2× Ramki gałek analogowych ALPS (lewy analog + C-Stick; lewy stickbox wymaga cięcia pinów na płasko!). |
| `2_MOUNTING_DRUGI_KOLOR/lcdholder_G-Wii.STL` | `7,00 × 5,00 × 2,00` | 4× Klipsy mocujące panel `AT050TN22`. |
| `2_MOUNTING_DRUGI_KOLOR/tactmount_G-Wii.STL` | `85,00 × 8,00 × 2,25` | 1× Listwa przełączników `tact` dla spustów `L/R/Z`. |
| `2_MOUNTING_DRUGI_KOLOR/usbmount_G-Wii.STL` | `47,00 × 20,00 × 2,50` | 1× Uchwyt gniazda USB / portów. |
| `3_AKCENTY_TRZECI_KOLOR/onoffbutton.STL` | `6,27 × 7,00 × 2,35` | 1× Nakładka na mały mikroswitch (np. przycisk BT Sync). |
| `3_AKCENTY_TRZECI_KOLOR/shoulderbutton.STL` | `32,50 × 12,28 × 13,70` | 2× Spusty górne `L` i `R`. |
| `3_AKCENTY_TRZECI_KOLOR/zbutton_G-Wii.STL` | `32,00 × 11,73 × 8,50` | 1× Przycisk `Z`. |
