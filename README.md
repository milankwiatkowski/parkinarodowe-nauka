# Ostoja

Strona do nauki o 23 parkach narodowych Polski: katalog z opisami i zdjęciami, fiszki, quizy ABCD i ściąga. Drugi dział, z takimi samymi zakładkami, dotyczy 11 parków krajobrazowych Małopolski. Działa bez backendu, a postępy zapisuje w `localStorage` przeglądarki.

## Uruchomienie

```
npm install
npm run dev
npm test
npm run build
```

## Publikacja na Vercelu

Zaimportuj repozytorium w Vercelu. Ustawienia są w `vercel.json`, nie trzeba zmiennych środowiskowych.

## Gdzie co zmienić

- `src/data/parki.ts`: dane i opisy parków
- `src/lib/dzialy.ts`: dwa działy z nawigacji i adresy ich zakładek
- `src/data/krajobrazowe.ts`: parki krajobrazowe Małopolski, czyli treść ich podstron `/krajobrazowe/<park>` (ich zdjęcia mają w `scripts/zdjecia.json` przedrostek `pk-`)
- `src/data/pytania.ts`: pytania napisane ręcznie, w tym o parkach krajobrazowych (pozostałe powstają z danych parków w `src/lib/quiz.ts`)
- `src/data/slowniczek.ts`: pojęcia
- `scripts/zdjecia.json`: lista zdjęć z Wikimedia Commons. Po zmianie uruchom `node scripts/build-photos.mjs`, który pobierze pliki, przygotuje rozmiary oraz zapisze autora i licencję.
- `scripts/build-map.mjs`: generuje kontur Polski i Małopolski (`src/data/mapa.ts`)

Testy w `src/data/dane.test.ts` pilnują spójności danych, pytań i zdjęć.
