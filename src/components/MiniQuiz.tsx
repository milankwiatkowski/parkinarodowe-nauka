import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDzial } from '../lib/dzialy';
import { pytaniaOParku } from '../lib/quiz';
import { KartaPytania } from './KartaPytania';

/** Trzy pytania na stronie parku. Parki krajobrazowe mają identyfikatory z przedrostkiem pk-. */
export function MiniQuiz({ park }: { park: string }) {
  const dzial = useDzial();
  const pytania = useMemo(() => pytaniaOParku(park, 3), [park]);
  const [nr, setNr] = useState(0);
  const [odp, setOdp] = useState<number | null>(null);
  const [punkty, setPunkty] = useState(0);
  const koniec = nr >= pytania.length;

  return (
    <section className="mini-quiz" aria-labelledby="sprawdz">
      <div className="sekcja-glowa">
        <h2 id="sprawdz">Sprawdź się</h2>
        {!koniec && <p>Pytanie {nr + 1} z {pytania.length}</p>}
      </div>
      {koniec ? (
        <div className="pusto">
          <p>Twój wynik: {punkty} z {pytania.length}.</p>
          <div className="przyciski">
            <button type="button" className="btn" onClick={() => { setNr(0); setOdp(null); setPunkty(0); }}>Jeszcze raz</button>
            <Link className="btn btn-glowny" to={dzial.quizy}>Wybierz większy quiz</Link>
          </div>
        </div>
      ) : (
        <KartaPytania
          key={pytania[nr].id}
          pytanie={{ ...pytania[nr], park: undefined }}
          wybrana={odp}
          onOdpowiedz={(o) => { setOdp(o); if (o === pytania[nr].poprawna) setPunkty((p) => p + 1); }}
        >
          {odp !== null && (
            <button type="button" className="btn btn-glowny" onClick={() => { setNr(nr + 1); setOdp(null); }}>
              {nr + 1 < pytania.length ? 'Następne pytanie' : 'Zobacz wynik'}
            </button>
          )}
        </KartaPytania>
      )}
    </section>
  );
}
