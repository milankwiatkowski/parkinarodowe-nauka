// Generuje obrys Polski i Małopolski (Natural Earth 1:10m, domena publiczna) do src/data/mapa.ts
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { feature } from 'topojson-client';

const require = createRequire(import.meta.url);
const atlas = JSON.parse(fs.readFileSync(require.resolve('world-atlas/countries-10m.json'), 'utf8'));
const poland = feature(atlas, atlas.objects.countries).features.find((f) => f.id === '616');
if (!poland) throw new Error('Brak Polski w atlasie');

// Granice województw nie wchodzą w skład world-atlas. Plik ma około 40 MB, dlatego trzymamy go w .cache.
const WOJ = '.cache/wojewodztwa.geojson';
if (!fs.existsSync(WOJ)) {
  fs.mkdirSync('.cache', { recursive: true });
  const r = await fetch('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_1_states_provinces.geojson');
  if (!r.ok) throw new Error('Nie udało się pobrać granic województw: ' + r.status);
  fs.writeFileSync(WOJ, Buffer.from(await r.arrayBuffer()));
}
const malopolska = JSON.parse(fs.readFileSync(WOJ, 'utf8')).features.find((f) => f.properties.name_pl === 'województwo małopolskie');
if (!malopolska) throw new Error('Brak Małopolski w danych');

const W = 1000;
const mercY = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));

function obrys({ geometry }, bounds) {
  const scale = W / (((bounds.east - bounds.west) * Math.PI) / 180);
  const height = Math.round((mercY(bounds.north) - mercY(bounds.south)) * scale);
  const project = ([lon, lat]) => [
    +((((lon - bounds.west) * Math.PI) / 180) * scale).toFixed(1),
    +((mercY(bounds.north) - mercY(lat)) * scale).toFixed(1),
  ];
  const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
  const path = polygons
    .flatMap((rings) => rings)
    .map((ring) => 'M' + ring.map(project).map((p) => p.join(',')).join('L') + 'Z')
    .join('');
  return { width: W, height, bounds, path };
}

const mapy = {
  MAPA: obrys(poland, { west: 13.9, east: 24.35, south: 48.85, north: 54.95 }),
  MALOPOLSKA: obrys(malopolska, { west: 19.0, east: 21.5, south: 49.13, north: 50.57 }),
};

fs.writeFileSync(
  'src/data/mapa.ts',
  `// Plik generowany: node scripts/build-map.mjs (Natural Earth 1:10m, domena publiczna)
export interface Obrys {
  width: number;
  height: number;
  bounds: { west: number; east: number; south: number; north: number };
  path: string;
}

${Object.entries(mapy).map(([nazwa, o]) => `export const ${nazwa}: Obrys = ${JSON.stringify(o)};`).join('\n')}

const mercY = (lat: number) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));

/** Zamienia współrzędne geograficzne na punkt na mapie (Merkator). */
export function naMape(lat: number, lon: number, mapa: Obrys = MAPA) {
  const { west, east, north } = mapa.bounds;
  const scale = mapa.width / (((east - west) * Math.PI) / 180);
  return {
    x: (((lon - west) * Math.PI) / 180) * scale,
    y: (mercY(north) - mercY(lat)) * scale,
  };
}
`,
);
for (const [nazwa, o] of Object.entries(mapy)) console.log(nazwa, o.width, o.height, o.path.length);
