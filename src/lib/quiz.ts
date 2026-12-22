import { KRAJOBRAZOWE, MIEJSCA, WSKAZOWKI, krajobrazowyPoId, type ParkKrajobrazowy } from '../data/krajobrazowe';
import { MALOPOLSKA, naMape } from '../data/mapa';
import { PARKI, PASY, km2, pasPoId } from '../data/parki';
import { PYTANIA, type KategoriaPytan } from '../data/pytania';
import type { Park } from '../data/typy';
import { ZDJECIA, parkZdjecia, zdjecie } from '../data/zdjecia';
import type { DzialId } from './dzialy';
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

export type QuizId =
  | 'mieszany' | 'zdjecia' | 'symbole' | 'miejsca' | KategoriaPytan
  | 'malopolska' | 'malopolska-zdjecia' | 'malopolska-miejsca';

export interface OpisQuizu {
  dzial: DzialId;
  id: QuizId;
  /** Ostatni człon adresu, niepowtarzalny w obrębie działu. */
  adres: string;
  nazwa: string;
  opis: string;
  okladka: string;
}

export const QUIZY: OpisQuizu[] = [
  { dzial: 'narodowe', id: 'mieszany', adres: 'mieszany', nazwa: 'Wszystkiego po trochu', opis: 'Losowe pytania ze wszystkich kategorii. Dobre na początek i na koniec nauki.', okladka: 'tatrzanski-1' },
  { dzial: 'narodowe', id: 'zdjecia', adres: 'zdjecia', nazwa: 'Rozpoznaj po zdjęciu', opis: 'Zdjęcie, krótka wskazówka i cztery parki do wyboru.', okladka: 'gor-stolowych-2' },
  { dzial: 'narodowe', id: 'symbole', adres: 'symbole', nazwa: 'Symbole parków', opis: 'Kto lub co jest w logo parku?', okladka: 'gorczanski-s' },
  { dzial: 'narodowe', id: 'miejsca', adres: 'miejsca', nazwa: 'Gdzie to jest?', opis: 'Mapa, województwa i siedziby parków.', okladka: 'narwianski-1' },
  { dzial: 'narodowe', id: 'przyroda', adres: 'przyroda', nazwa: 'Zwierzęta i rośliny', opis: 'Gatunki, które warto znać, i ich zwyczaje.', okladka: 'tatrzanski-s' },
  { dzial: 'narodowe', id: 'krajobrazy', adres: 'krajobrazy', nazwa: 'Krajobrazy', opis: 'Skąd się wzięły wydmy, gołoborza i kotły?', okladka: 'swietokrzyski-1' },
  { dzial: 'narodowe', id: 'fakty', adres: 'fakty', nazwa: 'Rekordy, daty i zasady', opis: 'Największy, najmłodszy i co to jest otulina.', okladka: 'biebrzanski-2' },
  { dzial: 'krajobrazowe', id: 'malopolska', adres: 'mieszany', nazwa: 'Wszystkiego po trochu', opis: 'Losowe pytania ze wszystkich trzech kategorii.', okladka: 'pk-tenczynski-1' },
  { dzial: 'krajobrazowe', id: 'malopolska-zdjecia', adres: 'zdjecia', nazwa: 'Rozpoznaj po zdjęciu', opis: 'Zdjęcie, krótka wskazówka i cztery parki do wyboru.', okladka: 'pk-wisnicko-lipnicki-1' },
  { dzial: 'krajobrazowe', id: 'malopolska-miejsca', adres: 'miejsca', nazwa: 'Gdzie to jest?', opis: 'Mapa Małopolski i miejsca warte wycieczki.', okladka: 'pk-dolinki-krakowskie-1' },
  { dzial: 'krajobrazowe', id: 'malopolska-fakty', adres: 'fakty', nazwa: 'Rekordy, nazwy i zasady', opis: 'Największy, najmłodszy i skąd się wziął piasek na pustyni.', okladka: 'pk-orlich-gniazd-1' },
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

function inneKrajobrazowe(park: ParkKrajobrazowy, los: Los): string[] {
  const inne = potasuj(KRAJOBRAZOWE.filter((p) => p.id !== park.id), los);
  const zGrupy = inne.filter((p) => p.grupa === park.grupa).slice(0, 2);
  return [...zGrupy, ...inne.filter((p) => p.grupa !== park.grupa)].slice(0, 3).map((p) => p.nazwa);
}

/** Na mapie bez podpisów nie da się odróżnić parków leżących tuż obok, więc nie dajemy ich razem. */
function dalekoNaMapie(a: ParkKrajobrazowy, b: ParkKrajobrazowy): boolean {
  const p = naMape(a.wsp.lat, a.wsp.lon, MALOPOLSKA);
  const q = naMape(b.wsp.lat, b.wsp.lon, MALOPOLSKA);
  return Math.hypot(p.x - q.x, p.y - q.y) > 110; // około 20 km
}

function oZdjeciaKrajobrazowe(los: Los): PytanieQuizu[] {
  return Object.entries(WSKAZOWKI).map(([id, wskazowka]) => {
    const park = krajobrazowyPoId(parkZdjecia(id))!;
    return zloz(
      { id: `kz-${id}`, tresc: 'Który to park krajobrazowy?', zdjecie: id, wskazowka, park: `pk-${park.id}`, wyjasnienie: `${zdjecie(id).podpis}.` },
      park.nazwa,
      inneKrajobrazowe(park, los),
      los,
    );
  });
}

function oMiejscaKrajobrazowe(los: Los): PytanieQuizu[] {
  const naMapieMalopolski = KRAJOBRAZOWE.map((park) =>
    zloz(
      { id: `km-${park.id}`, tresc: 'Który park krajobrazowy zaznaczono na mapie?', mapa: `pk-${park.id}`, park: `pk-${park.id}`, wyjasnienie: `Kraina: ${park.kraina}.` },
      park.nazwa,
      potasuj(KRAJOBRAZOWE.filter((p) => p.id !== park.id && dalekoNaMapie(p, park)), los).slice(0, 3).map((p) => p.nazwa),
      los,
    ),
  );
  const poNazwie = MIEJSCA.map(({ nazwa, opis, park }) =>
    zloz(
      { id: `kc-${park.id}-${nazwa}`, tresc: `${nazwa}. Który to park krajobrazowy?`, park: `pk-${park.id}`, wyjasnienie: opis },
      park.nazwa,
      inneKrajobrazowe(park, los),
      los,
    ),
  );
  return [...naMapieMalopolski, ...poNazwie];
}

/** Po tyle samo pytań z każdej kategorii, żeby żadna nie zdominowała quizu. */
const poRowno = (kategorie: readonly QuizId[], los: Los) => kategorie.flatMap((k) => potasuj(pula(k, los), los).slice(0, 8));

/** Wszystkie pytania z danej kategorii, bez ograniczenia liczby. */
export function pula(id: QuizId, los: Los = Math.random): PytanieQuizu[] {
  switch (id) {
    case 'zdjecia': return oZdjecia(los);
    case 'symbole': return oSymbole(los);
    case 'miejsca': return oMiejsca(los);
    case 'przyroda': return zBanku('przyroda', los);
    case 'krajobrazy': return zBanku('krajobrazy', los);
    case 'fakty': return [...zBanku('fakty', los), ...potasuj(oDaty(los), los).slice(0, 8)];
    case 'malopolska-zdjecia': return oZdjeciaKrajobrazowe(los);
    case 'malopolska-miejsca': return oMiejscaKrajobrazowe(los);
    case 'malopolska-fakty': return zBanku('malopolska-fakty', los);
    case 'malopolska': return poRowno(['malopolska-zdjecia', 'malopolska-miejsca', 'malopolska-fakty'], los);
    case 'mieszany': return poRowno(['zdjecia', 'symbole', 'miejsca', 'przyroda', 'krajobrazy', 'fakty'], los);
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

/** Na stronie parku nie pytamy o jego nazwę, tylko o rok, wielkość, miejsca i fakty. */
function oJednymKrajobrazowym(park: ParkKrajobrazowy, los: Los): PytanieQuizu[] {
  const id = `pk-${park.id}`;
  const inne = potasuj(KRAJOBRAZOWE.filter((p) => p.id !== park.id), los);
  const powierzchnia = (p: ParkKrajobrazowy) => `${km2(p.powierzchniaHa)} km²`;
  const jego = potasuj(MIEJSCA.filter((m) => m.park.id === park.id), los)[0];
  const obce = inne.slice(0, 3).map((p) => potasuj(MIEJSCA.filter((m) => m.park.id === p.id), los)[0].nazwa);
  const lata = [...new Set(KRAJOBRAZOWE.map((p) => p.rok))].filter((rok) => rok !== park.rok);
  const fakty = zBanku('malopolska-fakty', los).filter((p) => p.park === id && p.odpowiedzi[p.poprawna] !== park.krotka);
  const ogolne = [
    zloz({ id: `ko-${park.id}`, tresc: 'Które z tych miejsc leży w tym parku?', park: id, wyjasnienie: jego.opis }, jego.nazwa, obce, los),
    zloz({ id: `kd-${park.id}`, tresc: 'W którym roku powstał ten park?', park: id, wyjasnienie: park.rokUwaga ?? `Park powstał w ${park.rok} roku.` }, String(park.rok), potasuj(lata, los).slice(0, 3).map(String), los),
    zloz({ id: `kh-${park.id}`, tresc: park.takze ? 'Jak duża jest małopolska część tego parku?' : 'Jak duży jest ten park?', park: id, wyjasnienie: `Ma ${powierzchnia(park)}.` }, powierzchnia(park), inne.slice(0, 3).map(powierzchnia), los),
  ];
  return [...fakty, ...potasuj(ogolne, los)];
}

/** Pytania o jeden park, na jego stronę. */
export function pytaniaOParku(parkId: string, ile = 3, los: Los = Math.random): PytanieQuizu[] {
  const krajobrazowy = krajobrazowyPoId(parkId);
  if (krajobrazowy) return oJednymKrajobrazowym(krajobrazowy, los).slice(0, ile);
  const wlasne = [...zBanku('przyroda', los), ...zBanku('krajobrazy', los), ...zBanku('fakty', los)].filter((p) => p.park === parkId);
  const ogolne = [...oSymbole(los), ...oMiejsca(los), ...oDaty(los)].filter((p) => p.park === parkId && !p.mapa && !p.id.startsWith('s1'));
  return [...potasuj(wlasne, los), ...potasuj(ogolne, los)].slice(0, ile);
}
