// Generuje obrys Polski (Natural Earth 1:10m, domena publiczna) do src/data/mapa.ts
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { feature } from 'topojson-client';

const require = createRequire(import.meta.url);
const atlas = JSON.parse(fs.readFileSync(require.resolve('world-atlas/countries-10m.json'), 'utf8'));
const poland = feature(atlas, atlas.objects.countries).features.find((f) => f.id === '616');
if (!poland) throw new Error('Brak Polski w atlasie');

const W = 1000;
const BOUNDS = { west: 13.9, east: 24.35, south: 48.85, north: 54.95 };
const mercY = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
const scale = W / (((BOUNDS.east - BOUNDS.west) * Math.PI) / 180);
const H = Math.round((mercY(BOUNDS.north) - mercY(BOUNDS.south)) * scale);
const project = ([lon, lat]) => [
  +((((lon - BOUNDS.west) * Math.PI) / 180) * scale).toFixed(1),
  +((mercY(BOUNDS.north) - mercY(lat)) * scale).toFixed(1),
];

const polygons = poland.geometry.type === 'Polygon' ? [poland.geometry.coordinates] : poland.geometry.coordinates;
const path = polygons
  .flatMap((rings) => rings)
  .map((ring) => 'M' + ring.map(project).map((p) => p.join(',')).join('L') + 'Z')
  .join('');

fs.writeFileSync(
  'src/data/mapa.ts',
  `// Plik generowany: node scripts/build-map.mjs (Natural Earth 1:10m, domena publiczna)
export const MAPA = ${JSON.stringify({ width: W, height: H, bounds: BOUNDS, path })} as const;

const mercY = (lat: number) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));

/** Zamienia współrzędne geograficzne na punkt na mapie (Merkator). */
export function naMape(lat: number, lon: number) {
  const { west, east, north } = MAPA.bounds;
  const scale = MAPA.width / (((east - west) * Math.PI) / 180);
  return {
    x: (((lon - west) * Math.PI) / 180) * scale,
    y: (mercY(north) - mercY(lat)) * scale,
  };
}
`,
);
console.log('mapa.ts', W, H, path.length);
