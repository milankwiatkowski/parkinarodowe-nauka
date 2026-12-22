import { PARKI, km2 } from '../data/parki';
import { SLOWNICZEK } from '../data/slowniczek';
import { ZDJECIA, parkZdjecia } from '../data/zdjecia';

export interface Strona {
  etykieta: string;
  tekst?: string;
  dopisek?: string;
  zdjecie?: string;
  mapa?: string;
}

export interface Fiszka {
  id: string;
  przod: Strona;
  tyl: Strona;
  park?: string;
}

export interface Talia {
  id: string;
  nazwa: string;
  opis: string;
  okladka: string;
  fiszki: Fiszka[];
}

export const TALIE: Talia[] = [
  {
    id: 'symbole',
    nazwa: 'Symbole',
    opis: 'Widzisz symbol, przypominasz sobie park.',
    okladka: 'wielkopolski-s',
    fiszki: PARKI.map((p) => ({
      id: `symbole-${p.id}`,
      park: p.id,
      przod: { etykieta: 'Symbolem którego parku jest', tekst: p.symbol, zdjecie: `${p.id}-s` },
      tyl: { etykieta: 'To', tekst: p.nazwa, dopisek: p.symbolOpis },
    })),
  },
  {
    id: 'zdjecia',
    nazwa: 'Zdjęcia',
    opis: 'Najbardziej charakterystyczne miejsca.',
    okladka: 'slowinski-1',
    fiszki: ZDJECIA.filter((z) => z.wskazowka).map((z) => {
      const p = PARKI.find((x) => x.id === parkZdjecia(z.id))!;
      return {
        id: `zdjecia-${z.id}`,
        park: p.id,
        przod: { etykieta: 'Który to park?', dopisek: z.wskazowka, zdjecie: z.id },
        tyl: { etykieta: 'To', tekst: p.nazwa, dopisek: `${z.podpis}.` },
      };
    }),
  },
  {
    id: 'mapa',
    nazwa: 'Mapa',
    opis: 'Punkt na mapie Polski i pytanie: co tu jest?',
    okladka: 'wigierski-1',
    fiszki: PARKI.map((p) => ({
      id: `mapa-${p.id}`,
      park: p.id,
      przod: { etykieta: 'Który park tu leży?', mapa: p.id },
      tyl: { etykieta: 'To', tekst: p.nazwa, dopisek: `${p.kraina}. Województwo: ${p.wojewodztwa.join(', ')}.` },
    })),
  },
  {
    id: 'siedziby',
    nazwa: 'Siedziby',
    opis: 'Miejscowość i województwo.',
    okladka: 'magurski-3',
    fiszki: PARKI.map((p) => ({
      id: `siedziby-${p.id}`,
      park: p.id,
      przod: { etykieta: 'Gdzie ma siedzibę', tekst: p.nazwa },
      tyl: { etykieta: 'Siedziba', tekst: p.siedziba, dopisek: `Park leży w województwie: ${p.wojewodztwa.join(', ')}.` },
    })),
  },
  {
    id: 'liczby',
    nazwa: 'Daty i powierzchnie',
    opis: 'Rok utworzenia i wielkość parku.',
    okladka: 'biebrzanski-1',
    fiszki: PARKI.map((p) => ({
      id: `liczby-${p.id}`,
      park: p.id,
      przod: { etykieta: 'Kiedy powstał i jak duży jest', tekst: p.nazwa },
      tyl: { etykieta: 'Rok utworzenia i powierzchnia', tekst: `${p.rok}, ${km2(p.powierzchniaHa)} km²`, dopisek: p.rokUwaga },
    })),
  },
  {
    id: 'pojecia',
    nazwa: 'Pojęcia',
    opis: 'Otulina, endemit, gołoborze i inne słowa.',
    okladka: 'karkonoski-2',
    fiszki: SLOWNICZEK.map((s, i) => ({
      id: `pojecia-${i}`,
      park: s.przyklad,
      przod: { etykieta: 'Co to znaczy', tekst: s.haslo },
      tyl: { etykieta: s.haslo, dopisek: s.definicja },
    })),
  },
];
