import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Autor, Foto } from '../components/Foto';
import { MapaZagadka } from '../components/Mapa';
import { useTytul } from '../components/Uklad';
import { TALIE, type Fiszka, type Strona, type Talia } from '../lib/fiszki';
import { useDzial } from '../lib/dzialy';
import { potasuj } from '../lib/losowanie';
import { odnosnikParku } from '../lib/odnosnik';
import { usePostep } from '../lib/postep';
import { NieZnaleziono } from './NieZnaleziono';

export function Fiszki() {
  const dzial = useDzial();
  const tytul = `Fiszki: parki ${dzial.id}`;
  useTytul(tytul);
  const { postep } = usePostep();
  return (
    <div className="szer strona">
      <header className="strona-glowa">
        <h1>{tytul}</h1>
        <p>Odpowiedz w myślach, odwróć kartę i zaznacz, czy umiesz. Karty, których jeszcze nie umiesz, wrócą na koniec talii.</p>
      </header>
      <ul className="kafle">
        {TALIE.filter((t) => t.dzial === dzial.id).map((t) => {
          const umiem = t.fiszki.filter((f) => postep.umiem.includes(f.id)).length;
          return (
            <li key={t.id}>
              <Link to={`${dzial.fiszki}/${t.id}`} className="kafel">
                <Foto id={t.okladka} sizes="(min-width: 900px) 380px, 100vw" alt="" />
                <div>
                  <h2>{t.nazwa}</h2>
                  <p>{t.opis}</p>
                  <p className="karta-dane">Umiesz {umiem} z {t.fiszki.length}</p>
                  <progress max={t.fiszki.length} value={umiem} aria-label={`Postęp: ${t.nazwa}`} />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function TaliaFiszek() {
  const dzial = useDzial();
  const { id } = useParams();
  const talia = TALIE.find((t) => t.dzial === dzial.id && t.id === id);
  useTytul(talia ? `Fiszki: ${talia.nazwa}` : 'Nie ma takiej strony');
  return talia ? <Nauka key={`${dzial.id}-${talia.id}`} talia={talia} /> : <NieZnaleziono />;
}

function Nauka({ talia }: { talia: Talia }) {
  const dzial = useDzial();
  const { postep, oznacz, wyczyscTalie } = usePostep();
  const [kolejka, setKolejka] = useState<Fiszka[]>(() => potasuj(talia.fiszki.filter((f) => !postep.umiem.includes(f.id))));
  const [odwrocona, setOdwrocona] = useState(false);
  const umiem = talia.fiszki.filter((f) => postep.umiem.includes(f.id)).length;
  const fiszka = kolejka[0];
  const park = odnosnikParku(fiszka?.park);

  const ocen = useCallback(
    (wiem: boolean) => {
      if (!fiszka) return;
      oznacz(fiszka.id, wiem);
      setOdwrocona(false);
      setKolejka(([pierwsza, ...reszta]) => (wiem ? reszta : [...reszta, pierwsza]));
    },
    [fiszka, oznacz],
  );

  useEffect(() => {
    if (!fiszka) return;
    const obsluz = (e: KeyboardEvent) => {
      const naKontrolce = (e.target as HTMLElement).closest('a, button');
      if (e.key === ' ' && !naKontrolce) {
        e.preventDefault();
        setOdwrocona((o) => !o);
      } else if (odwrocona && e.key === 'ArrowRight') ocen(true);
      else if (odwrocona && e.key === 'ArrowLeft') ocen(false);
    };
    window.addEventListener('keydown', obsluz);
    return () => window.removeEventListener('keydown', obsluz);
  }, [fiszka, odwrocona, ocen]);

  const odNowa = () => {
    wyczyscTalie(talia.fiszki.map((f) => f.id));
    setOdwrocona(false);
    setKolejka(potasuj(talia.fiszki));
  };

  return (
    <div className="szer strona strona-waska">
      <div className="nauka-glowa">
        <Link to={dzial.fiszki} className="wstecz">Wszystkie talie</Link>
        <h1>{talia.nazwa}</h1>
        <p>Umiesz {umiem} z {talia.fiszki.length}</p>
        <progress max={talia.fiszki.length} value={umiem} aria-label="Postęp w talii" />
      </div>

      {!fiszka ? (
        <div className="pusto">
          <h2>Cała talia opanowana</h2>
          <p>Sprawdź się teraz w quizie albo zacznij tę talię od początku.</p>
          <div className="przyciski">
            <Link className="btn btn-glowny" to={dzial.quizy}>Przejdź do quizów</Link>
            <button type="button" className="btn" onClick={odNowa}>Zacznij od początku</button>
          </div>
        </div>
      ) : (
        <>
          <button
            key={fiszka.id}
            type="button"
            className="fiszka"
            data-odwrocona={odwrocona || undefined}
            onClick={() => setOdwrocona((o) => !o)}
            aria-label={odwrocona ? undefined : 'Pokaż odpowiedź'}
            aria-describedby="fiszka-przod"
          >
            <span className="fiszka-w">
              <span className="fiszka-strona" id="fiszka-przod" aria-hidden={odwrocona}><Tresc strona={fiszka.przod} /></span>
              <span className="fiszka-strona fiszka-tyl" aria-hidden={!odwrocona} aria-live="polite">{odwrocona && <Tresc strona={fiszka.tyl} />}</span>
            </span>
          </button>
          <div className="fiszka-akcje">
            {odwrocona ? (
              <>
                <button type="button" className="btn" onClick={() => ocen(false)}>Jeszcze nie</button>
                <button type="button" className="btn btn-glowny" onClick={() => ocen(true)}>Umiem</button>
              </>
            ) : (
              <button type="button" className="btn btn-glowny" onClick={() => setOdwrocona(true)}>Pokaż odpowiedź</button>
            )}
          </div>
          <p className="fiszka-info">
            {odwrocona ? (
              <>
                {park && <Link to={park.adres}>{talia.id === 'pojecia' ? `Zobacz na przykładzie: ${park.nazwa}` : 'Otwórz stronę parku'}</Link>}
                {fiszka.przod.zdjecie && <Autor id={fiszka.przod.zdjecie} />}
              </>
            ) : (
              <span className="klawisze">Klawiatura: spacja odwraca kartę, strzałka w prawo to „Umiem”, w lewo „Jeszcze nie”.</span>
            )}
          </p>
        </>
      )}
    </div>
  );
}

function Tresc({ strona }: { strona: Strona }) {
  return (
    <>
      {strona.zdjecie && <Foto id={strona.zdjecie} sizes="(min-width: 720px) 640px, 100vw" alt="Zdjęcie na fiszce" pilne />}
      {strona.mapa && <MapaZagadka park={strona.mapa} />}
      <span className="fiszka-tekst">
        <small>{strona.etykieta}</small>
        {strona.tekst && <strong>{strona.tekst}</strong>}
        {strona.dopisek && <span>{strona.dopisek}</span>}
      </span>
    </>
  );
}
