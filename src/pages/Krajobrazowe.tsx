import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Foto } from '../components/Foto';
import { MapaPunktow, PUNKTY_KRAJOBRAZOWE } from '../components/Mapa';
import { useTytul } from '../components/Uklad';
import { GRUPY, KRAJOBRAZOWE } from '../data/krajobrazowe';
import { MALOPOLSKA } from '../data/mapa';
import { km2 } from '../data/parki';

const RAZEM_HA = KRAJOBRAZOWE.reduce((s, p) => s + p.powierzchniaHa, 0);
const adres = (id: string) => `/krajobrazowe/${id}`;

export function Krajobrazowe() {
  useTytul('Parki krajobrazowe Małopolski');
  const [aktywny, setAktywny] = useState<string>();

  return (
    <div className="szer strona">
      <header className="strona-glowa">
        <h1>Parki krajobrazowe Małopolski</h1>
        <p>Jest ich {KRAJOBRAZOWE.length}. Razem zajmują w województwie około {Math.round(RAZEM_HA / 100).toLocaleString('pl-PL')} km². Wybierz park na mapie albo z listy. Czym różnią się od parków narodowych, przeczytasz <Link to="/krajobrazowe/sciaga#roznica">w ściądze</Link>.</p>
      </header>

      <div className="malopolska">
        <MapaPunktow obrys={MALOPOLSKA} punkty={PUNKTY_KRAJOBRAZOWE} aktywny={aktywny} onWybor={setAktywny} adres={adres} opis="Mapa parków krajobrazowych Małopolski. Wybierz park, żeby otworzyć jego stronę." />
        <div className="malopolska-spis">
          {GRUPY.map((g) => (
            <section key={g.id} data-szlak={g.szlak} aria-labelledby={`spis-${g.id}`}>
              <h2 id={`spis-${g.id}`}><span className="blaza" aria-hidden="true" /> {g.nazwa}</h2>
              <ul>
                {KRAJOBRAZOWE.filter((p) => p.grupa === g.id).map((p) => (
                  <li key={p.id}>
                    <Link to={adres(p.id)} data-aktywny={p.id === aktywny || undefined} onMouseEnter={() => setAktywny(p.id)} onFocus={() => setAktywny(p.id)}>
                      {p.krotka}
                      <span>{km2(p.powierzchniaHa)} km²</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      {GRUPY.map((g) => (
        <section key={g.id} className="sekcja" data-szlak={g.szlak} aria-labelledby={`grupa-${g.id}`}>
          <div className="sekcja-glowa">
            <h2 id={`grupa-${g.id}`} className="znak-pasa"><span className="blaza" aria-hidden="true" />{g.nazwa}</h2>
            <p>{g.opis}</p>
          </div>
          <ul className="karty">
            {KRAJOBRAZOWE.filter((p) => p.grupa === g.id).map((p) => (
              <li key={p.id}>
                <Link to={adres(p.id)} className="karta">
                  <Foto id={`pk-${p.id}-1`} sizes="(min-width: 1100px) 360px, (min-width: 640px) 50vw, 100vw" alt="" />
                  <div>
                    <h3>{p.nazwa}</h3>
                    <p>{p.haslo}</p>
                    <p className="karta-dane">{p.rok} · {km2(p.powierzchniaHa)} km²</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <p className="karta-dane krajobrazowe-zrodlo">
        Dane i opisy przygotowaliśmy na podstawie strony <a href="https://zpkwm.pl/parki-krajobrazowe/" target="_blank" rel="noreferrer">Zespołu Parków Krajobrazowych Województwa Małopolskiego</a>, który opiekuje się tymi parkami. Starsze źródła podają dla kilku z nich inne powierzchnie.
      </p>
    </div>
  );
}
