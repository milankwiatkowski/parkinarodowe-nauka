import { PARKI, PASY, pasPoId } from '../data/parki';
import { PYTANIA, type KategoriaPytan } from '../data/pytania';
import type { Park } from '../data/typy';
import { ZDJECIA, parkZdjecia } from '../data/zdjecia';
import { potasuj, type Los } from './losowanie';

export interface PytanieQuizu {
  id: string;
  tresc: string;
  odpowiedzi: string[];
  /** Indeks poprawnej odpowiedzi w tablicy `odpowiedzi`. */
  poprawna: number;
  wyjasnienie: string;
  park?: string;
  zdjecie?: string;
  wskazowka?: string;
  /** Park zaznaczony na mapie. */
  mapa?: string;
}

export type QuizId = 'mieszany' | 'zdjecia' | 'symbole' | 'miejsca' | KategoriaPytan;

export const QUIZY: { id: QuizId; nazwa: string; opis: string; okladka: string }[] = [
  { id: 'mieszany', nazwa: 'Wszystkiego po trochu', opis: 'Losowe pytania ze wszystkich kategorii. Dobre na początek i na koniec nauki.', okladka: 'tatrzanski-1' },
  { id: 'zdjecia', nazwa: 'Rozpoznaj po zdjęciu', opis: 'Zdjęcie, krótka wskazówka i cztery parki do wyboru.', okladka: 'gor-stolowych-2' },
  { id: 'symbole', nazwa: 'Symbole parków', opis: 'Kto lub co jest w logo parku?', okladka: 'gorczanski-s' },
  { id: 'miejsca', nazwa: 'Gdzie to jest?', opis: 'Mapa, województwa i siedziby parków.', okladka: 'narwianski-1' },
  { id: 'przyroda', nazwa: 'Zwierzęta i rośliny', opis: 'Gatunki, które warto znać, i ich zwyczaje.', okladka: 'tatrzanski-s' },
  { id: 'krajobrazy', nazwa: 'Krajobrazy', opis: 'Skąd się wzięły wydmy, gołoborza i kotły?', okladka: 'swietokrzyski-1' },
  { id: 'fakty', nazwa: 'Rekordy, daty i zasady', opis: 'Największy, najmłodszy i co to jest otulina.', okladka: 'biebrzanski-2' },
];

/** Nazwa miejscowości lub województwa jest już w nazwie parku, więc pytanie byłoby za łatwe. */
const SIEDZIBA_W_NAZWIE = new Set(['bialowieski', 'ojcowski', 'drawienski']);
const WOJEWODZTWO_W_NAZWIE = new Set(['swietokrzyski', 'wielkopolski']);
/** Parki, których przypisanie do pasa wymaga dłuższego komentarza. */
const PAS_NIEOCZYWISTY = new Set(['ujscie-warty', 'swietokrzyski', 'gor-stolowych']);

function zloz(
  baza: Omit<PytanieQuizu, 'odpowiedzi' | 'poprawna'>,
  poprawna: string,
  bledne: string[],
  los: Los,
): PytanieQuizu {
  const odpowiedzi = potasuj([poprawna, ...bledne], los);
  return { ...baza, odpowiedzi, poprawna: odpowiedzi.indexOf(poprawna) };
}

/** Trzy inne parki, w tym dwa z tego samego pasa, żeby odpowiedzi były do siebie podobne. */
function innePodobne(park: Park, los: Los): Park[] {
  const inne = potasuj(PARKI.filter((p) => p.id !== park.id), los);
  const zPasa = inne.filter((p) => p.pas === park.pas).slice(0, 2);
  return [...zPasa, ...inne.filter((p) => !zPasa.includes(p))].slice(0, 3);
}

function oZdjecia(los: Los): PytanieQuizu[] {
  return ZDJECIA.filter((z) => z.wskazowka).map((z) => {
    const park = PARKI.find((p) => p.id === parkZdjecia(z.id))!;
    return zloz(
      { id: `z-${z.id}`, tresc: 'Który to park narodowy?', zdjecie: z.id, wskazowka: z.wskazowka, park: park.id, wyjasnienie: `${z.podpis}.` },
      park.nazwa,
      innePodobne(park, los).map((p) => p.nazwa),
      los,
    );
  });
}

/** Nazwa symbolu zdradza park („dzwonek karkonoski”). */
const SYMBOL_ZDRADZA_PARK = new Set(['karkonoski']);

function oSymbole(los: Los): PytanieQuizu[] {
  return PARKI.filter((p) => !SYMBOL_ZDRADZA_PARK.has(p.id)).flatMap((park) => {
    const inne = innePodobne(park, los);
    return [
      zloz(
        { id: `s1-${park.id}`, tresc: `Symbolem którego parku jest ${park.symbol}?`, zdjecie: `${park.id}-s`, park: park.id, wyjasnienie: park.symbolOpis },
        park.nazwa,
        inne.map((p) => p.nazwa),
        los,
      ),
      zloz(
        { id: `s2-${park.id}`, tresc: `Co jest symbolem parku: ${park.nazwa}?`, park: park.id, wyjasnienie: park.symbolOpis },
        park.symbol,
        inne.map((p) => p.symbol),
        los,
      ),
    ];
  });
}

function oMiejsca(los: Los): PytanieQuizu[] {
  const wojewodztwa = [...new Set(PARKI.flatMap((p) => p.wojewodztwa))];
  return PARKI.flatMap((park) => {
    const lista = [
      zloz(
        { id: `m1-${park.id}`, tresc: 'Który park zaznaczono na mapie?', mapa: park.id, park: park.id, wyjasnienie: `${park.kraina}, województwo ${park.wojewodztwa.join(', ')}.` },
        park.nazwa,
        potasuj(PARKI.filter((p) => p.id !== park.id), los).slice(0, 3).map((p) => p.nazwa),
        los,
      ),
    ];
    if (park.wojewodztwa.length === 1 && !WOJEWODZTWO_W_NAZWIE.has(park.id)) {
      lista.push(
        zloz(
          { id: `m2-${park.id}`, tresc: `W którym województwie leży ${park.nazwa}?`, park: park.id, wyjasnienie: `Siedziba parku: ${park.siedziba}. Kraina: ${park.kraina}.` },
          park.wojewodztwa[0],
          potasuj(wojewodztwa.filter((w) => w !== park.wojewodztwa[0]), los).slice(0, 3),
          los,
        ),
      );
    }
    if (!SIEDZIBA_W_NAZWIE.has(park.id)) {
      lista.push(
        zloz(
          { id: `m3-${park.id}`, tresc: `Gdzie ma siedzibę ${park.nazwa}?`, park: park.id, wyjasnienie: `${park.siedziba}, województwo ${park.wojewodztwa[0]}.` },
          park.siedziba,
          innePodobne(park, los).map((p) => p.siedziba),
          los,
        ),
      );
    }
    if (!PAS_NIEOCZYWISTY.has(park.id)) {
      lista.push(
        zloz(
          { id: `m4-${park.id}`, tresc: `W jakim pasie krajobrazu Polski leży ${park.nazwa}?`, park: park.id, wyjasnienie: pasPoId(park.pas).opis },
          pasPoId(park.pas).nazwa,
          potasuj(PASY.filter((p) => p.id !== park.pas), los).slice(0, 3).map((p) => p.nazwa),
          los,
        ),
      );
    }
    return lista;
  });
}

function oDaty(los: Los): PytanieQuizu[] {
  const lata = [...new Set(PARKI.map((p) => p.rok))];
  return PARKI.map((park) => {
    // Pomijamy lata bliskie oraz (dla parków z 1932 r.) daty ich ponownego ustanowienia.
    const inne = lata.filter((r) => Math.abs(r - park.rok) >= 3 && !(park.rok === 1932 && r < 1956));
    return zloz(
      { id: `d-${park.id}`, tresc: `W którym roku powstał ${park.nazwa}?`, park: park.id, wyjasnienie: park.rokUwaga ?? `Park powstał w ${park.rok} roku.` },
      String(park.rok),
      potasuj(inne, los).slice(0, 3).map(String),
      los,
    );
  });
}

function zBanku(kategoria: KategoriaPytan, los: Los): PytanieQuizu[] {
  return PYTANIA.filter((p) => p.kategoria === kategoria).map((p) =>
    zloz({ id: p.id, tresc: p.tresc, wyjasnienie: p.wyjasnienie, park: p.park }, p.poprawna, [...p.bledne], los),
  );
}

/** Wszystkie pytania z danej kategorii, bez ograniczenia liczby. */
export function pula(id: QuizId, los: Los = Math.random): PytanieQuizu[] {
  switch (id) {
    case 'zdjecia': return oZdjecia(los);
    case 'symbole': return oSymbole(los);
    case 'miejsca': return oMiejsca(los);
    case 'przyroda': return zBanku('przyroda', los);
    case 'krajobrazy': return zBanku('krajobrazy', los);
    case 'fakty': return [...zBanku('fakty', los), ...potasuj(oDaty(los), los).slice(0, 8)];
    case 'mieszany':
      return (['zdjecia', 'symbole', 'miejsca', 'przyroda', 'krajobrazy', 'fakty'] as const).flatMap((k) =>
        potasuj(pula(k, los), los).slice(0, 8),
      );
  }
}

/** Losuje quiz. O ile się da, o jeden park pyta tylko raz. */
export function wylosujQuiz(id: QuizId, ile = 10, los: Los = Math.random): PytanieQuizu[] {
  const kandydaci = potasuj(pula(id, los), los);
  const uzyte = new Set<string>();
  const pierwsze: PytanieQuizu[] = [];
  const zapas: PytanieQuizu[] = [];
  for (const p of kandydaci) {
    if (p.park && uzyte.has(p.park)) zapas.push(p);
    else {
      if (p.park) uzyte.add(p.park);
      pierwsze.push(p);
    }
  }
  return [...pierwsze, ...zapas].slice(0, ile);
}

/** Pytania o jeden park, na jego stronę. */
export function pytaniaOParku(parkId: string, ile = 3, los: Los = Math.random): PytanieQuizu[] {
  const wlasne = [...zBanku('przyroda', los), ...zBanku('krajobrazy', los), ...zBanku('fakty', los)].filter((p) => p.park === parkId);
  const ogolne = [...oSymbole(los), ...oMiejsca(los), ...oDaty(los)].filter((p) => p.park === parkId && !p.mapa && !p.id.startsWith('s1'));
  return [...potasuj(wlasne, los), ...potasuj(ogolne, los)].slice(0, ile);
}
