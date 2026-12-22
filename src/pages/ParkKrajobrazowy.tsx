import { Link, useParams } from 'react-router-dom';
import { Autor, Foto } from '../components/Foto';
import { MapaPunktow, PUNKTY_KRAJOBRAZOWE } from '../components/Mapa';
import { MiniQuiz } from '../components/MiniQuiz';
import { useTytul } from '../components/Uklad';
import { KRAJOBRAZOWE, ODDZIALY, grupaPoId, parkKrajobrazowyZAdresu, type ParkKrajobrazowy as ParkTyp } from '../data/krajobrazowe';
import { MALOPOLSKA } from '../data/mapa';
import { km2 } from '../data/parki';
import { zdjecie } from '../data/zdjecia';
import { NieZnaleziono } from './NieZnaleziono';

export function ParkKrajobrazowy() {
  const park = parkKrajobrazowyZAdresu(useParams().id);
  useTytul(park?.nazwa ?? 'Nie ma takiej strony');
  return park ? <Widok key={park.id} park={park} /> : <NieZnaleziono />;
}

function Widok({ park }: { park: ParkTyp }) {
  const i = KRAJOBRAZOWE.indexOf(park);
  const poprzedni = KRAJOBRAZOWE[(i + KRAJOBRAZOWE.length - 1) % KRAJOBRAZOWE.length];
  const nastepny = KRAJOBRAZOWE[(i + 1) % KRAJOBRAZOWE.length];
  const grupa = grupaPoId(park.grupa);
  const foto = `pk-${park.id}`;

  return (
    <article className="park">
      <header className="park-glowa">
        <Foto id={`${foto}-1`} sizes="100vw" pilne />
        <div className="szer">
          <span className="znak-pasa"><span className="blaza" data-szlak={grupa.szlak} aria-hidden="true" />{grupa.nazwa}</span>
          <h1>{park.nazwa}</h1>
          <p>{park.haslo}</p>
        </div>
      </header>
      <p className="szer park-autor">{zdjecie(`${foto}-1`).podpis}. <Autor id={`${foto}-1`} /></p>

      <div className="szer park-uklad">
        <aside className="park-bok" aria-label="Podstawowe dane">
          <dl className="dane">
            <div><dt>Rok utworzenia</dt><dd>{park.rok}{park.rokUwaga && <small>{park.rokUwaga}</small>}</dd></div>
            <div><dt>Powierzchnia</dt><dd>{km2(park.powierzchniaHa)} km²{park.takze && <small>Tylko część leżąca w Małopolsce.</small>}</dd></div>
            <div><dt>Położenie</dt><dd>{park.polozenie}</dd></div>
            <div><dt>Kraina</dt><dd>{park.kraina}</dd></div>
            <div><dt>Województwo</dt><dd>{['małopolskie', park.takze].filter(Boolean).join(', ')}</dd></div>
            <div><dt>Opiekun parku</dt><dd>Zespół Parków Krajobrazowych Województwa Małopolskiego<small>Oddział {ODDZIALY[park.oddzial]}</small></dd></div>
          </dl>
          <MapaPunktow obrys={MALOPOLSKA} punkty={PUNKTY_KRAJOBRAZOWE.filter((p) => p.id === park.id)} aktywny={park.id} opis={`Położenie na mapie Małopolski: ${park.nazwa}`} />
          <a className="btn" href={park.www} target="_blank" rel="noreferrer">Oficjalna strona parku</a>
        </aside>

        <div className="park-tresc">
          {park.opis.map((a) => <p key={a} className="park-opis">{a}</p>)}

          <section className="skad-nazwa" aria-labelledby="nazwa">
            <h2 id="nazwa">Skąd ta nazwa</h2>
            <p>{park.nazwaOd}</p>
          </section>

          <section aria-labelledby="zobacz">
            <h2 id="zobacz">Co zobaczyć</h2>
            <dl className="zobacz">
              {park.zobacz.map((z) => <div key={z.nazwa}><dt>{z.nazwa}</dt><dd>{z.opis}</dd></div>)}
            </dl>
          </section>

          <section className="galeria" aria-label="Zdjęcia">
            {['2', '3'].map((n) => (
              <figure key={n}>
                <Foto id={`${foto}-${n}`} sizes="(min-width: 900px) 420px, 100vw" />
                <figcaption>{zdjecie(`${foto}-${n}`).podpis}. <Autor id={`${foto}-${n}`} /></figcaption>
              </figure>
            ))}
          </section>

          <section className="gatunki" aria-label="Zwierzęta i rośliny">
            <div><h2>Zwierzęta</h2><ul>{park.zwierzeta.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div><h2>Rośliny</h2><ul>{park.rosliny.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </section>

          <section aria-labelledby="rezerwaty">
            <h2 id="rezerwaty">Rezerwaty przyrody</h2>
            {park.bezRezerwatow ? <p>{park.bezRezerwatow}</p> : (
              <dl className="zobacz rezerwaty">
                {park.rezerwaty.map((r) => <div key={r.nazwa}><dt>{r.nazwa}</dt><dd>{r.rok}, {r.opis}</dd></div>)}
              </dl>
            )}
          </section>

          <section aria-labelledby="ciekawostki">
            <h2 id="ciekawostki">Warto zapamiętać</h2>
            <ul className="ciekawostki">{park.ciekawostki.map((c) => <li key={c}>{c}</li>)}</ul>
          </section>

          <MiniQuiz park={foto} />
        </div>
      </div>

      <nav className="szer sasiedzi" aria-label="Inne parki krajobrazowe">
        <Link to={`/krajobrazowe/${poprzedni.id}`}><span>Poprzedni</span>{poprzedni.nazwa}</Link>
        <Link to={`/krajobrazowe/${nastepny.id}`}><span>Następny</span>{nastepny.nazwa}</Link>
      </nav>
    </article>
  );
}
