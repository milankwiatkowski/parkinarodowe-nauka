import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ZnakPasa } from '../components/Pas';
import { useTytul } from '../components/Uklad';
import { PARKI, km2, parkPoId } from '../data/parki';
import { SLOWNICZEK } from '../data/slowniczek';

const KOLUMNY = {
  krotka: 'Park',
  rok: 'Rok',
  powierzchniaHa: 'Powierzchnia',
  symbol: 'Symbol',
  siedziba: 'Siedziba',
} as const;
type Kolumna = keyof typeof KOLUMNY;

const PIETRA = [
  { nazwa: 'Turnie', od: 'powyżej 2300 m', opis: 'Skały, porosty i nieliczne rośliny, na przykład jaskier lodnikowy. W Polsce tylko w Tatrach.' },
  { nazwa: 'Hale', od: 'ok. 1800–2300 m', opis: 'Murawy wysokogórskie. Żyją tu kozice i świstaki.' },
  { nazwa: 'Kosodrzewina', od: 'ok. 1550–1800 m', opis: 'Gęste zarośla niskiej, płożącej się sosny.' },
  { nazwa: 'Regiel górny', od: 'ok. 1250–1550 m', opis: 'Bór świerkowy, wyżej także limba.' },
  { nazwa: 'Regiel dolny', od: 'do ok. 1250 m', opis: 'Naturalnie las bukowo-jodłowy, dziś często świerkowy.' },
];

const najwieksze = [...PARKI].sort((a, b) => b.powierzchniaHa - a.powierzchniaHa);
const REKORDY = [
  { co: 'Największy', park: najwieksze[0].id, ile: `${km2(najwieksze[0].powierzchniaHa)} km²` },
  { co: 'Najmniejszy', park: najwieksze[najwieksze.length - 1].id, ile: `${km2(najwieksze[najwieksze.length - 1].powierzchniaHa)} km²` },
  { co: 'Najmłodszy', park: 'ujscie-warty', ile: '2001 rok' },
  { co: 'Najstarsze', park: 'pieninski', park2: 'bialowieski', ile: '1932 rok' },
  { co: 'Najczęściej odwiedzany', park: 'tatrzanski', ile: 'ponad 5 mln wejść w 2024 roku' },
  { co: 'Najwięcej gatunków nietoperzy', park: 'ojcowski', ile: '17 gatunków' },
];

export function Sciaga() {
  useTytul('Ściąga');
  const [sort, setSort] = useState<{ k: Kolumna; rosnaco: boolean }>({ k: 'krotka', rosnaco: true });
  const wiersze = [...PARKI].sort((a, b) => {
    const x = a[sort.k];
    const y = b[sort.k];
    const wynik = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), 'pl');
    return sort.rosnaco ? wynik : -wynik;
  });

  return (
    <div className="szer strona">
      <header className="strona-glowa">
        <h1>Ściąga</h1>
        <p>Wszystko, co najczęściej pojawia się na sprawdzianach, w jednym miejscu.</p>
        <nav className="spis" aria-label="Na tej stronie">
          <a href="#tabela">Tabela parków</a>
          <a href="#rekordy">Rekordy</a>
          <a href="#pietra">Piętra roślinne</a>
          <a href="#wyroznienia">Wyróżnienia</a>
          <a href="#slowniczek">Słowniczek</a>
        </nav>
      </header>

      <section id="tabela" className="sekcja-sciagi">
        <h2>Tabela parków</h2>
        <p>Kliknij nagłówek kolumny, żeby posortować.</p>
        <div className="tabela-w" tabIndex={0} role="region" aria-label="Tabela parków narodowych">
          <table>
            <thead>
              <tr>
                {(Object.keys(KOLUMNY) as Kolumna[]).map((k) => (
                  <th key={k} aria-sort={sort.k === k ? (sort.rosnaco ? 'ascending' : 'descending') : undefined}>
                    <button type="button" onClick={() => setSort({ k, rosnaco: sort.k === k ? !sort.rosnaco : k !== 'powierzchniaHa' })}>
                      {KOLUMNY[k]}
                      <span aria-hidden="true">{sort.k === k ? (sort.rosnaco ? '↑' : '↓') : ''}</span>
                    </button>
                  </th>
                ))}
                <th>Województwo</th>
                <th>Pas</th>
              </tr>
            </thead>
            <tbody>
              {wiersze.map((p) => (
                <tr key={p.id}>
                  <th scope="row"><Link to={`/parki/${p.id}`}>{p.krotka}</Link></th>
                  <td className="liczba">{p.rok}</td>
                  <td className="liczba">{km2(p.powierzchniaHa)} km²</td>
                  <td>{p.symbol}</td>
                  <td>{p.siedziba}</td>
                  <td>{p.wojewodztwa.join(', ')}</td>
                  <td><ZnakPasa pas={p.pas} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="rekordy" className="sekcja-sciagi">
        <h2>Rekordy</h2>
        <dl className="rekordy">
          {REKORDY.map((r) => (
            <div key={r.co}>
              <dt>{r.co}</dt>
              <dd>
                <Link to={`/parki/${r.park}`}>{parkPoId(r.park)!.krotka}</Link>
                {r.park2 && <> i <Link to={`/parki/${r.park2}`}>{parkPoId(r.park2)!.krotka}</Link></>}
                <span>{r.ile}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="pietra" className="sekcja-sciagi">
        <h2>Piętra roślinne w Tatrach</h2>
        <p>Im wyżej, tym chłodniej, dlatego roślinność układa się piętrami. Na niższej <Link to="/parki/babiogorski">Babiej Górze</Link> granice pięter leżą niżej, a piętra turni w ogóle nie ma.</p>
        <ol className="pietra">
          {PIETRA.map((p) => (
            <li key={p.nazwa}><strong>{p.nazwa}</strong><span className="liczba">{p.od}</span><p>{p.opis}</p></li>
          ))}
        </ol>
      </section>

      <section id="wyroznienia" className="sekcja-sciagi">
        <h2>Międzynarodowe wyróżnienia</h2>
        <dl className="wyroznienia">
          <Wyroznienie nazwa="Lista światowego dziedzictwa UNESCO" opis="Miejsca o wyjątkowej wartości dla całego świata. Wpis obejmuje część Białowieskiego i część Bieszczadzkiego Parku Narodowego." parki={PARKI.filter((p) => p.dziedzictwo)} />
          <Wyroznienie nazwa="Rezerwaty biosfery UNESCO" opis="Obszary, w których łączy się ochronę przyrody z życiem mieszkańców." parki={PARKI.filter((p) => p.biosfera)} />
          <Wyroznienie nazwa="Konwencja ramsarska" opis="Mokradła ważne w skali świata, zwłaszcza dla ptaków. W Tatrach i Karkonoszach dotyczy torfowisk i stawów." parki={PARKI.filter((p) => p.ramsar)} />
        </dl>
      </section>

      <section id="slowniczek" className="sekcja-sciagi">
        <h2>Słowniczek</h2>
        <p>Te same pojęcia przećwiczysz w <Link to="/fiszki/pojecia">talii fiszek</Link>.</p>
        <dl className="slowniczek">
          {[...SLOWNICZEK].sort((a, b) => a.haslo.localeCompare(b.haslo, 'pl')).map((s) => (
            <div key={s.haslo}>
              <dt>{s.haslo}</dt>
              <dd>{s.definicja} {s.przyklad && <Link to={`/parki/${s.przyklad}`}>{parkPoId(s.przyklad)!.krotka}</Link>}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}

function Wyroznienie({ nazwa, opis, parki }: { nazwa: string; opis: string; parki: typeof PARKI }) {
  return (
    <div>
      <dt>{nazwa}</dt>
      <dd>
        <p>{opis}</p>
        <ul>{parki.map((p) => <li key={p.id}><Link to={`/parki/${p.id}`}>{p.krotka}</Link></li>)}</ul>
      </dd>
    </div>
  );
}
