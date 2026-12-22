import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Foto } from '../components/Foto';
import { ZnakPasa } from '../components/Pas';
import { useTytul } from '../components/Uklad';
import { PARKI, PASY, km2 } from '../data/parki';
import { szukajParkow } from '../lib/szukaj';

const WOJEWODZTWA = [...new Set(PARKI.flatMap((p) => p.wojewodztwa))].sort((a, b) => a.localeCompare(b, 'pl'));
const SORTOWANIE = {
  nazwa: { etykieta: 'Alfabetycznie', f: (a: typeof PARKI[0], b: typeof PARKI[0]) => a.krotka.localeCompare(b.krotka, 'pl') },
  najwiekszy: { etykieta: 'Od największego', f: (a: typeof PARKI[0], b: typeof PARKI[0]) => b.powierzchniaHa - a.powierzchniaHa },
  najstarszy: { etykieta: 'Od najstarszego', f: (a: typeof PARKI[0], b: typeof PARKI[0]) => a.rok - b.rok },
};

export function Parki() {
  useTytul('Parki narodowe');
  const [params, setParams] = useSearchParams();
  const pas = params.get('pas') ?? '';
  const woj = params.get('woj') ?? '';
  const szukaj = params.get('q') ?? '';
  const sort = (params.get('sort') ?? 'nazwa') in SORTOWANIE ? ((params.get('sort') ?? 'nazwa') as keyof typeof SORTOWANIE) : 'nazwa';

  const ustaw = (klucz: string, wartosc: string) => {
    const nowe = new URLSearchParams(params);
    if (wartosc) nowe.set(klucz, wartosc);
    else nowe.delete(klucz);
    setParams(nowe, { replace: true, preventScrollReset: true });
  };

  const lista = useMemo(() => {
    return szukajParkow(PARKI, szukaj)
      .filter((p) => (!pas || p.pas === pas) && (!woj || p.wojewodztwa.includes(woj)))
      .sort(SORTOWANIE[sort].f);
  }, [pas, woj, szukaj, sort]);

  return (
    <div className="szer strona">
      <header className="strona-glowa">
        <h1>Parki narodowe</h1>
        <p>Szukaj po nazwie, zwierzęciu, roślinie albo miejscu.</p>
      </header>

      <div className="filtry">
        <label className="pole">
          <span>Szukaj</span>
          <input type="search" value={szukaj} placeholder="np. żubr, Dunajec, wydmy" onChange={(e) => ustaw('q', e.target.value)} />
        </label>
        <label className="pole">
          <span>Województwo</span>
          <select value={woj} onChange={(e) => ustaw('woj', e.target.value)}>
            <option value="">Wszystkie</option>
            {WOJEWODZTWA.map((w) => <option key={w}>{w}</option>)}
          </select>
        </label>
        <label className="pole">
          <span>Kolejność</span>
          <select value={sort} onChange={(e) => ustaw('sort', e.target.value === 'nazwa' ? '' : e.target.value)}>
            {Object.entries(SORTOWANIE).map(([k, s]) => <option key={k} value={k}>{s.etykieta}</option>)}
          </select>
        </label>
        <div className="chipy" role="group" aria-label="Pas krajobrazu">
          <button type="button" aria-pressed={!pas} onClick={() => ustaw('pas', '')}>Wszystkie pasy</button>
          {PASY.map((p) => (
            <button key={p.id} type="button" aria-pressed={pas === p.id} onClick={() => ustaw('pas', pas === p.id ? '' : p.id)}>
              <ZnakPasa pas={p.id} />
            </button>
          ))}
        </div>
      </div>

      <p className="licznik" aria-live="polite">Liczba parków: {lista.length}</p>
      {lista.length === 0 ? (
        <div className="pusto">
          <p>Żaden park nie pasuje do tych filtrów.</p>
          <button type="button" className="btn" onClick={() => setParams({}, { replace: true })}>Wyczyść filtry</button>
        </div>
      ) : (
        <ul className="karty">
          {lista.map((p, i) => (
            <li key={p.id}>
              <Link to={`/parki/${p.id}`} className="karta">
                <Foto id={`${p.id}-1`} sizes="(min-width: 1100px) 360px, (min-width: 640px) 50vw, 100vw" alt="" pilne={i < 3} />
                <div>
                  <ZnakPasa pas={p.pas} />
                  <h2>{p.nazwa}</h2>
                  <p>{p.haslo}</p>
                  <p className="karta-dane">{p.rok} · {km2(p.powierzchniaHa)} km² · {p.symbol}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
