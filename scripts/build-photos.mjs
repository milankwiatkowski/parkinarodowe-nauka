/**
 * Pobiera zdjęcia z Wikimedia Commons, zapisuje je jako WebP w public/img
 * i tworzy src/data/zdjecia.json z autorem i licencją każdego pliku.
 *
 *   node scripts/build-photos.mjs
 *
 * Listę zdjęć zmieniasz w scripts/zdjecia.json. Oryginały trzymamy w .cache (poza repozytorium).
 */
import fs from 'node:fs';
import os from 'node:os';
import sharp from 'sharp';

const LISTA = JSON.parse(fs.readFileSync('scripts/zdjecia.json', 'utf8'));
const CACHE = '.cache/zdjecia';
const OUT = 'public/img';
const HEADERS = { 'User-Agent': 'static-edu-site-builder/1.0' };
fs.mkdirSync(CACHE, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const tekst = (v) =>
  (v?.value ?? '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

async function pobierz(url, init = {}) {
  for (let i = 0; i < 6; i++) {
    const r = await fetch(url, { ...init, headers: HEADERS });
    if (r.status !== 429 && r.status < 500) return r;
    await sleep((Number(r.headers.get('retry-after') ?? 8) + 1) * 1000);
  }
  throw new Error('Serwer odrzuca zapytania: ' + url);
}

async function metadane() {
  const wynik = {};
  for (let i = 0; i < LISTA.length; i += 50) {
    const r = await pobierz('https://commons.wikimedia.org/w/api.php', {
      method: 'POST',
      body: new URLSearchParams({
        action: 'query',
        format: 'json',
        formatversion: '2',
        prop: 'imageinfo',
        iiprop: 'extmetadata|url',
        iiextmetadatafilter: 'LicenseShortName|LicenseUrl|Artist|Attribution',
        titles: LISTA.slice(i, i + 50).map((z) => 'File:' + z.plik).join('|'),
      }),
    });
    const { query } = await r.json();
    const pierwotna = Object.fromEntries((query.normalized ?? []).map((n) => [n.to, n.from]));
    for (const p of query.pages) {
      if (!p.imageinfo) throw new Error('Brak pliku w Commons: ' + p.title);
      const { extmetadata: m, descriptionurl } = p.imageinfo[0];
      wynik[(pierwotna[p.title] ?? p.title).slice(5)] = {
        autor: tekst(m.Artist) || tekst(m.Attribution),
        licencja: tekst(m.LicenseShortName),
        licencjaUrl: tekst(m.LicenseUrl),
        zrodlo: descriptionurl,
      };
    }
  }
  return wynik;
}

const meta = await metadane();
const gotowe = {};

async function przetworz(z) {
  const src = `${CACHE}/${z.id}.jpg`;
  if (!fs.existsSync(src)) {
    const r = await pobierz(
      `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(z.plik.replace(/ /g, '_'))}?width=1920`,
    );
    if (!r.ok) throw new Error(`${r.status} ${z.plik}`);
    fs.writeFileSync(src, Buffer.from(await r.arrayBuffer()));
  }
  const obraz = sharp(src).rotate();
  const { data, info } = await obraz.clone().resize(1, 1).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const rozmiar = await sharp(await obraz.clone().toBuffer()).metadata();
  const szerokosci = [640, 1280, ...(z.id.endsWith('-1') ? [1920] : [])].filter((w, i) => i === 0 || w <= rozmiar.width);
  for (const w of szerokosci) {
    await obraz.clone().resize({ width: w, withoutEnlargement: true }).webp({ quality: { 640: 70, 1280: 66, 1920: 60 }[w] }).toFile(`${OUT}/${z.id}-${w}.webp`);
  }
  const { plik, ...reszta } = z;
  if (info.channels !== 3) throw new Error('Nieoczekiwana liczba kanałów: ' + plik);
  gotowe[z.id] = {
    ...reszta,
    w: rozmiar.width,
    h: rozmiar.height,
    szerokosci,
    kolor: '#' + [...data].map((c) => c.toString(16).padStart(2, '0')).join(''),
    ...meta[z.plik],
    ...(z.autor ? { autor: z.autor } : {}),
  };
}

const kolejka = [...LISTA];
await Promise.all(
  Array.from({ length: Math.min(4, os.cpus().length) }, async () => {
    while (kolejka.length) await przetworz(kolejka.shift());
  }),
);

fs.writeFileSync('src/data/zdjecia.json', JSON.stringify(LISTA.map((z) => gotowe[z.id]), null, 1) + '\n');
console.log(`Gotowe: ${LISTA.length} zdjęć`);
