import { KRAJOBRAZOWE, MIEJSCA, WSKAZOWKI, krajobrazowyPoId } from '../data/krajobrazowe';
import { PARKI, km2 } from '../data/parki';
import { SLOWNICZEK } from '../data/slowniczek';
import { ZDJECIA, parkZdjecia, zdjecie } from '../data/zdjecia';
import type { DzialId } from './dzialy';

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
  dzial: DzialId;
  /** Ostatni człon adresu, niepowtarzalny w obrębie działu. */
  id: string;
  nazwa: string;
  opis: string;
  okladka: string;
  fiszki: Fiszka[];
}

export const TALIE: Talia[] = [
  {
    dzial: 'narodowe',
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
    dzial: 'narodowe',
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
    dzial: 'narodowe',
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
    dzial: 'narodowe',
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
    dzial: 'narodowe',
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
    dzial: 'narodowe',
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
  {
    dzial: 'krajobrazowe',
    id: 'zdjecia',
    nazwa: 'Zdjęcia',
    opis: 'Zamki, doliny i skały do rozpoznania.',
    okladka: 'pk-tenczynski-1',
    fiszki: Object.entries(WSKAZOWKI).map(([zdjecieId, wskazowka]) => {
      const park = parkZdjecia(zdjecieId);
      return {
        id: `malopolska-zdjecie-${zdjecieId}`,
        park,
        przod: { etykieta: 'Który to park krajobrazowy?', dopisek: wskazowka, zdjecie: zdjecieId },
        tyl: { etykieta: 'To', tekst: krajobrazowyPoId(park)!.nazwa, dopisek: `${zdjecie(zdjecieId).podpis}.` },
      };
    }),
  },
  {
    dzial: 'krajobrazowe',
    id: 'mapa',
    nazwa: 'Mapa',
    opis: 'Punkt na mapie Małopolski i pytanie: co tu jest?',
    okladka: 'pk-popradzki-1',
    fiszki: KRAJOBRAZOWE.map((p) => ({
      id: `malopolska-mapa-${p.id}`,
      park: `pk-${p.id}`,
      przod: { etykieta: 'Który park krajobrazowy tu leży?', mapa: `pk-${p.id}` },
      tyl: { etykieta: 'To', tekst: p.nazwa, dopisek: `Kraina: ${p.kraina}.` },
    })),
  },
  {
    dzial: 'krajobrazowe',
    id: 'miejsca',
    nazwa: 'Miejsca',
    opis: 'Widzisz nazwę miejsca, przypominasz sobie park.',
    okladka: 'pk-dolinki-krakowskie-1',
    fiszki: MIEJSCA.map((m) => ({
      id: `malopolska-miejsce-${m.park.id}-${m.nazwa}`,
      park: `pk-${m.park.id}`,
      przod: { etykieta: 'W którym parku krajobrazowym to zobaczysz?', tekst: m.nazwa },
      tyl: { etykieta: 'To', tekst: m.park.nazwa, dopisek: m.opis },
    })),
  },
  {
    dzial: 'krajobrazowe',
    id: 'liczby',
    nazwa: 'Daty i powierzchnie',
    opis: 'Rok utworzenia i wielkość parku.',
    okladka: 'pk-orlich-gniazd-1',
    fiszki: KRAJOBRAZOWE.map((p) => ({
      id: `malopolska-liczby-${p.id}`,
      park: `pk-${p.id}`,
      przod: { etykieta: 'Kiedy powstał i jak duży jest', tekst: p.nazwa },
      tyl: {
        etykieta: 'Rok utworzenia i powierzchnia',
        tekst: `${p.rok}, ${km2(p.powierzchniaHa)} km²`,
        dopisek: p.takze && ['To powierzchnia części leżącej w Małopolsce.', p.rokUwaga].filter(Boolean).join(' '),
      },
    })),
  },
];
