import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Foto } from '../components/Foto';
import { KartaPytania } from '../components/KartaPytania';
import { Mapa } from '../components/Mapa';
import { ZnakPasa } from '../components/Pas';
import { useTytul } from '../components/Uklad';
import { PARKI, PASY, km2, parkPoId } from '../data/parki';
import { TALIE } from '../lib/fiszki';
import { usePostep } from '../lib/postep';
import { QUIZY, wylosujQuiz } from '../lib/quiz';

const FISZKI = new Set(TALIE.filter((t) => t.dzial === 'narodowe').flatMap((t) => t.fiszki.map((f) => f.id)));
const QUIZY_NARODOWE = QUIZY.filter((q) => q.dzial === 'narodowe');

export function Start() {
  useTytul();
  const [wybrany, setWybrany] = useState('tatrzanski');
  const [pytania, setPytania] = useState(() => wylosujQuiz('mieszany', 5));
  const [nr, setNr] = useState(0);
  const [odp, setOdp] = useState<number | null>(null);
  const { postep } = usePostep();
  const park = parkPoId(wybrany)!;
  const umiem = postep.umiem.filter((id) => FISZKI.has(id)).length;
  const zaliczone = QUIZY_NARODOWE.filter((q) => (postep.rekordy[q.id] ?? 0) >= 80).length;

  const nastepne = () => {
    setOdp(null);
    if (nr + 1 < pytania.length) setNr(nr + 1);
    else {
      setPytania(wylosujQuiz('mieszany', 5));
      setNr(0);
    }
  };

  return (
    <>
      <section className="start">
        <div className="szer start-w">
          <div className="start-tekst">
            <h1>23 parki narodowe. Poznaj wszystkie.</h1>
            <p>Od klifów Wolina po połoniny Bieszczadów. Wybierz punkt na mapie, przejrzyj fiszki i sprawdź się w quizie ABCD.</p>
            <div className="przyciski">
              <Link className="btn btn-glowny" to="/fiszki">Zacznij od fiszek</Link>
              <Link className="btn" to="/quizy/mieszany">Zrób quiz</Link>
            </div>
          </div>
          <div className="start-mapa">
            <Mapa aktywny={wybrany} onWybor={setWybrany} opis="Mapa parków narodowych. Wybierz park." />
          </div>
          <Link to={`/parki/${park.id}`} className="start-podglad" aria-live="polite">
            <Foto key={park.id} id={`${park.id}-1`} sizes="(min-width: 900px) 420px, 100vw" alt="" pilne />
            <span className="start-podglad-tekst">
              <ZnakPasa pas={park.pas} />
              <strong>{park.nazwa}</strong>
              <span>{park.haslo}</span>
            </span>
          </Link>
        </div>
      </section>

      <section className="szer sekcja" aria-labelledby="rozgrzewka">
        <div className="sekcja-glowa">
          <h2 id="rozgrzewka">Szybka rozgrzewka</h2>
          <button type="button" className="btn btn-maly" onClick={nastepne}>{odp === null ? 'Inne pytanie' : 'Następne pytanie'}</button>
        </div>
        <KartaPytania key={pytania[nr].id} pytanie={pytania[nr]} wybrana={odp} onOdpowiedz={setOdp} />
      </section>

      <section className="szer sekcja" aria-labelledby="pasy">
        <div className="sekcja-glowa">
          <h2 id="pasy">Z północy na południe</h2>
          <p>Krajobraz Polski układa się w pasy. Każdy oznaczyliśmy kolorem szlaku turystycznego.</p>
        </div>
        <ol className="pasy">
          {PASY.map((pas) => (
            <li key={pas.id} data-szlak={pas.szlak}>
              <div className="pas-opis">
                <h3><ZnakPasa pas={pas.id} /></h3>
                <p>{pas.opis}</p>
              </div>
              <ul>
                {PARKI.filter((p) => p.pas === pas.id).map((p) => (
                  <li key={p.id}>
                    <Link to={`/parki/${p.id}`}>
                      {p.krotka}
                      <span>{km2(p.powierzchniaHa)} km²</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="szer sekcja" aria-labelledby="postepy">
        <div className="sekcja-glowa">
          <h2 id="postepy">Twoje postępy</h2>
        </div>
        <div className="postepy">
          <Link to="/fiszki">
            <strong>{umiem} z {FISZKI.size}</strong>
            <span>fiszek oznaczonych „Umiem”</span>
            <progress max={FISZKI.size} value={umiem} aria-label="Opanowane fiszki" />
          </Link>
          <Link to="/quizy">
            <strong>{zaliczone} z {QUIZY_NARODOWE.length}</strong>
            <span>quizów z wynikiem co najmniej 80%</span>
            <progress max={QUIZY_NARODOWE.length} value={zaliczone} aria-label="Zaliczone quizy" />
          </Link>
        </div>
      </section>
    </>
  );
}
