# Materiały do pobrania (strona „Materiały”)

Strona `/materialy/` (EN: `/en/resources/`) pokazuje działy jako rozwijane foldery. Działy i pliki są w `src/materials.ts`. Te same działy pokazuje strona główna.

## Nowy plik
1. Plik (najlepiej PDF, do ok. 3 MB) zapisz w `public/dokumenty/`. Nazwa: małe litery, bez polskich znaków i spacji, np. `bezpieczne-dzieci-nad-woda.pdf`.
2. W `src/materials.ts` dopisz go w `files` właściwego działu: `{ file: 'bezpieczne-dzieci-nad-woda.pdf', label: { pl: '…', en: '…' } }`. Jest angielska wersja pliku? Dodaj `fileEn`. Autorzy: pole `authors`, pod nazwą pojawi się „Opracowanie: …”.

Materiał innej instytucji: zamiast `file` podaj `url` (PDF na stronie wydawcy) i `source`. Cudzych plików nie kopiujemy bez zgody wydawcy.

Rodzaj i rozmiar pliku oraz liczba dokumentów ustalają się same. Dział bez plików ma napis „W przygotowaniu”.

## Nowy dział
Dopisz pozycję w `materialSections`: `id` (kotwica w adresie, np. `/materialy/#seniorzy`), `title` PL i EN, `color` (`navy`, `blue`, `orange`), `icon` (`people`, `swim`, `aid`, `report`), `files`.

Przykładowy prompt: „Dodaj do Materiałów, dział Dla seniorów, plik z załącznika”.
