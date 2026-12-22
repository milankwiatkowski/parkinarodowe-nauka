import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Autor, Foto } from '../components/Foto';
import { KartaPytania } from '../components/KartaPytania';
import { Mapa } from '../components/Mapa';
import { ZnakPasa } from '../components/Pas';
import { useTytul } from '../components/Uklad';
import { PARKI, km2, parkPoId } from '../data/parki';
import type { Park as ParkTyp } from '../data/typy';
import { zdjecie } from '../data/zdjecia';
import { pytaniaOParku } from '../lib/quiz';
import { NieZnaleziono } from './NieZnaleziono';

export function Park() {
  const park = parkPoId(useParams().id);
  useTytul(park?.nazwa ?? 'Nie ma takiej strony');
  return park ? <Widok key={park.id} park={park} /> : <NieZnaleziono />;
}

function Widok({ park }: { park: ParkTyp }) {
  const i = PARKI.indexOf(park);
  const poprzedni = PARKI[(i + PARKI.length - 1) % PARKI.length];
  const nastepny = PARKI[(i + 1) % PARKI.length];
  const statusy = [
    park.dziedzictwo && 'Lista światowego dziedzictwa UNESCO',
    park.biosfera && 'Rezerwat biosfery UNESCO',
    park.ramsar && 'Konwencja ramsarska',
  ].filter(Boolean);

  return (
    <article className="park">
      <header className="park-glowa">
        <Foto id={`${park.id}-1`} sizes="100vw" pilne />
        <div className="szer">
          <ZnakPasa pas={park.pas} />
          <h1>{park.nazwa}</h1>
          <p>{park.haslo}</p>
        </div>
      </header>
      <p className="szer park-autor">{zdjecie(`${park.id}-1`).podpis}. <Autor id={`${park.id}-1`} /></p>

      <div className="szer park-uklad">
        <aside className="park-bok" aria-label="Podstawowe dane">
          <dl className="dane">
            <div><dt>Rok utworzenia</dt><dd>{park.rok}{park.rokUwaga && <small>{park.rokUwaga}</small>}</dd></div>
            <div><dt>Powierzchnia</dt><dd>{km2(park.powierzchniaHa)} km²{park.powierzchniaUwaga && <small>{park.powierzchniaUwaga}</small>}</dd></div>
            <div><dt>Siedziba</dt><dd>{park.siedziba}</dd></div>
            <div><dt>Województwo</dt><dd>{park.wojewodztwa.join(', ')}</dd></div>
            <div><dt>Kraina</dt><dd>{park.kraina}</dd></div>
            {statusy.length > 0 && <div><dt>Wyróżnienia</dt><dd>{statusy.map((s) => <span key={String(s)}>{s}</span>)}</dd></div>}
          </dl>
          <Mapa aktywny={park.id} tylkoAktywny opis={`Położenie na mapie Polski: ${park.nazwa}`} />
          <a className="btn" href={park.www} target="_blank" rel="noreferrer">Oficjalna strona parku</a>
        </aside>

        <div className="park-tresc">
          {park.opis.map((a) => <p key={a} className="park-opis">{a}</p>)}

          <section className="symbol" aria-labelledby="symbol">
            <figure>
              <Foto id={`${park.id}-s`} sizes="(min-width: 640px) 260px, 100vw" />
              <figcaption><Autor id={`${park.id}-s`} /></figcaption>
            </figure>
            <div>
              <h2 id="symbol">Symbol: {park.symbol}</h2>
              {park.symbolLacina && <p><i lang="la">{park.symbolLacina}</i></p>}
              <p>{park.symbolOpis}</p>
            </div>
          </section>

          <section aria-labelledby="zobacz">
            <h2 id="zobacz">Co zobaczyć</h2>
            <dl className="zobacz">
              {park.zobacz.map((z) => <div key={z.nazwa}><dt>{z.nazwa}</dt><dd>{z.opis}</dd></div>)}
            </dl>
          </section>

          <section className="gatunki" aria-label="Zwierzęta i rośliny">
            <div><h2>Zwierzęta</h2><ul>{park.zwierzeta.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div><h2>Rośliny</h2><ul>{park.rosliny.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </section>

          <section aria-labelledby="ciekawostki">
            <h2 id="ciekawostki">Warto zapamiętać</h2>
            <ul className="ciekawostki">{park.ciekawostki.map((c) => <li key={c}>{c}</li>)}</ul>
          </section>

          <section className="galeria" aria-label="Zdjęcia">
            {['2', '3'].map((n) => (
              <figure key={n}>
                <Foto id={`${park.id}-${n}`} sizes="(min-width: 900px) 420px, 100vw" />
                <figcaption>{zdjecie(`${park.id}-${n}`).podpis}. <Autor id={`${park.id}-${n}`} /></figcaption>
              </figure>
            ))}
          </section>

          <MiniQuiz park={park} />
        </div>
      </div>

      <nav className="szer sasiedzi" aria-label="Inne parki">
        <Link to={`/parki/${poprzedni.id}`}><span>Poprzedni</span>{poprzedni.nazwa}</Link>
        <Link to={`/parki/${nastepny.id}`}><span>Następny</span>{nastepny.nazwa}</Link>
      </nav>
    </article>
  );
}

function MiniQuiz({ park }: { park: ParkTyp }) {
  const pytania = useMemo(() => pytaniaOParku(park.id, 3), [park.id]);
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
            <Link className="btn btn-glowny" to="/quizy">Wybierz większy quiz</Link>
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
