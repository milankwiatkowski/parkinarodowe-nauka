import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Foto } from '../components/Foto';
import { KartaPytania } from '../components/KartaPytania';
import { useTytul } from '../components/Uklad';
import { useDzial } from '../lib/dzialy';
import { odnosnikParku } from '../lib/odnosnik';
import { usePostep } from '../lib/postep';
import { QUIZY, wylosujQuiz, type QuizId } from '../lib/quiz';
import { NieZnaleziono } from './NieZnaleziono';

export function Quizy() {
  const dzial = useDzial();
  const tytul = `Quizy: parki ${dzial.id}`;
  useTytul(tytul);
  const { postep } = usePostep();
  return (
    <div className="szer strona">
      <header className="strona-glowa">
        <h1>{tytul}</h1>
        <p>Dziesięć losowych pytań ABCD w każdym podejściu. Po każdej odpowiedzi zobaczysz krótkie wyjaśnienie.</p>
      </header>
      <ul className="kafle">
        {QUIZY.filter((q) => q.dzial === dzial.id).map((q) => {
          const rekord = postep.rekordy[q.id];
          return (
            <li key={q.id}>
              <Link to={`${dzial.quizy}/${q.adres}`} className="kafel">
                <Foto id={q.okladka} sizes="(min-width: 900px) 380px, 100vw" alt="" />
                <div>
                  <h2>{q.nazwa}</h2>
                  <p>{q.opis}</p>
                  <p className="karta-dane">{rekord === undefined ? 'Jeszcze bez wyniku' : `Najlepszy wynik: ${rekord}%`}</p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Quiz() {
  const dzial = useDzial();
  const { id } = useParams();
  const quiz = QUIZY.find((q) => q.dzial === dzial.id && q.adres === id);
  useTytul(quiz ? `Quiz: ${quiz.nazwa}` : 'Nie ma takiej strony');
  return quiz ? <Rozgrywka key={quiz.id} id={quiz.id} nazwa={quiz.nazwa} /> : <NieZnaleziono />;
}

function Rozgrywka({ id, nazwa }: { id: QuizId; nazwa: string }) {
  const dzial = useDzial();
  const { postep, zapiszWynik } = usePostep();
  const [pytania, setPytania] = useState(() => wylosujQuiz(id));
  const [odpowiedzi, setOdpowiedzi] = useState<number[]>([]);
  const [nr, setNr] = useState(0);
  const dalejRef = useRef<HTMLButtonElement>(null);
  const pytanie = pytania[nr];
  const wybrana = odpowiedzi[nr] ?? null;
  const punkty = odpowiedzi.filter((o, i) => o === pytania[i].poprawna).length;
  const procent = Math.round((punkty / pytania.length) * 100);
  const koniec = nr >= pytania.length;

  const odpowiedz = useCallback((o: number) => setOdpowiedzi((lista) => (lista.length > nr ? lista : [...lista, o])), [nr]);

  useEffect(() => {
    if (wybrana !== null) dalejRef.current?.focus({ preventScroll: true });
  }, [wybrana]);

  useEffect(() => {
    if (koniec) zapiszWynik(id, procent);
  }, [koniec, id, procent, zapiszWynik]);

  const jeszczeRaz = () => {
    setPytania(wylosujQuiz(id));
    setOdpowiedzi([]);
    setNr(0);
  };

  if (koniec) {
    const bledy = pytania.map((p, i) => ({ p, o: odpowiedzi[i] })).filter(({ p, o }) => o !== p.poprawna);
    return (
      <div className="szer strona strona-waska">
        <header className="wynik">
          <h1>{punkty} z {pytania.length}</h1>
          <p>
            {procent >= 80 ? 'Świetnie, ten temat masz opanowany.' : procent >= 50 ? 'Dobra baza. Przejrzyj błędy i spróbuj jeszcze raz.' : 'Zacznij od fiszek, a potem wróć do quizu.'}
            {' '}Najlepszy wynik: {Math.max(procent, postep.rekordy[id] ?? 0)}%.
          </p>
          <div className="przyciski">
            <button type="button" className="btn btn-glowny" onClick={jeszczeRaz}>Nowe pytania</button>
            <Link className="btn" to={dzial.quizy}>Inny quiz</Link>
            <Link className="btn" to={dzial.fiszki}>Fiszki</Link>
          </div>
        </header>
        {bledy.length > 0 && (
          <section aria-labelledby="bledy">
            <h2 id="bledy">Do powtórki</h2>
            <ul className="powtorka">
              {bledy.map(({ p, o }) => (
                <li key={p.id}>
                  {p.zdjecie && <Foto id={p.zdjecie} sizes="120px" alt="" />}
                  <div>
                    <h3>{p.tresc}</h3>
                    <p>Poprawnie: <strong>{p.odpowiedzi[p.poprawna]}</strong>. Twoja odpowiedź: {p.odpowiedzi[o]}.</p>
                    <p>{p.wyjasnienie}</p>
                    {p.park && <Link to={odnosnikParku(p.park)!.adres}>Otwórz stronę parku</Link>}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="szer strona">
      <div className="nauka-glowa">
        <Link to={dzial.quizy} className="wstecz">Wszystkie quizy</Link>
        <h1>{nazwa}</h1>
        <p>Pytanie {nr + 1} z {pytania.length}</p>
        <progress max={pytania.length} value={nr + (wybrana !== null ? 1 : 0)} aria-label="Postęp quizu" />
      </div>
      <KartaPytania key={pytanie.id} pytanie={pytanie} wybrana={wybrana} onOdpowiedz={odpowiedz} klawisze>
        {wybrana !== null && (
          <button ref={dalejRef} type="button" className="btn btn-glowny" onClick={() => setNr(nr + 1)}>
            {nr + 1 < pytania.length ? 'Następne pytanie' : 'Zobacz wynik'}
          </button>
        )}
      </KartaPytania>
    </div>
  );
}
