import type { Park } from '../data/typy';

const bezOgonkow = (s: string) => s.toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/\p{M}/gu, '');

/** Obcina końcówkę, żeby „Dunajec” znalazł też „Dunajca”, a „wydmy” słowo „wydma”. */
const rdzen = (s: string) => (/\d/.test(s) || s.length < 5 ? s : s.slice(0, s.length < 7 ? -1 : -2));

const slowa = (s: string) => bezOgonkow(s).split(/[^\p{L}\d]+/u).filter(Boolean);

const teksty = (p: Park) =>
  slowa([p.nazwa, p.symbol, p.symbolOpis, p.siedziba, p.kraina, p.haslo, ...p.opis, ...p.zwierzeta, ...p.rosliny, ...p.zobacz.flatMap((z) => [z.nazwa, z.opis]), ...p.ciekawostki].join(' '));

/**
 * Kilka słów szukamy najpierw jako całej frazy („Morskie Oko”).
 * Gdy fraza nigdzie nie pada, każde słowo musi być początkiem jakiegoś słowa z opisu parku.
 */
export function szukajParkow(parki: Park[], zapytanie: string): Park[] {
  const szukane = slowa(zapytanie);
  if (!szukane.length) return parki;
  const zTekstem = parki.map((park) => ({ park, wParku: teksty(park) }));
  if (szukane.length > 1) {
    const fraza = ` ${szukane.join(' ')}`;
    const trafione = zTekstem.filter(({ wParku }) => ` ${wParku.join(' ')}`.includes(fraza));
    if (trafione.length) return trafione.map(({ park }) => park);
  }
  const rdzenie = szukane.map(rdzen);
  return zTekstem.filter(({ wParku }) => rdzenie.every((s) => wParku.some((w) => w.startsWith(s)))).map(({ park }) => park);
}
