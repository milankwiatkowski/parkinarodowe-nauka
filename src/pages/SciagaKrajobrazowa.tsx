import { Link } from 'react-router-dom';
import { TabelaSortowana, type Kolumna } from '../components/TabelaSortowana';
import { useTytul } from '../components/Uklad';
import { GRUPY, KRAJOBRAZOWE, grupaPoId, type ParkKrajobrazowy } from '../data/krajobrazowe';
import { PARKI, km2 } from '../data/parki';

const NARODOWE_W_MALOPOLSCE = PARKI.filter((p) => p.wojewodztwa.includes('małopolskie')).length;

const Odnosnik = ({ park }: { park: ParkKrajobrazowy }) => <Link to={`/krajobrazowe/${park.id}`}>{park.krotka}</Link>;

const KOLUMNY: Kolumna<ParkKrajobrazowy>[] = [
  { nazwa: 'Park', sortuj: (p) => p.krotka, komorka: (p) => <Odnosnik park={p} /> },
  { nazwa: 'Rok', sortuj: (p) => p.rok, komorka: (p) => p.rok, liczba: true },
  { nazwa: 'Powierzchnia', sortuj: (p) => p.powierzchniaHa, odNajwiekszej: true, komorka: (p) => `${km2(p.powierzchniaHa)} km²`, liczba: true },
  { nazwa: 'Kraina', sortuj: (p) => p.kraina, komorka: (p) => p.kraina },
  { nazwa: 'Województwo', komorka: (p) => ['małopolskie', p.takze].filter(Boolean).join(', ') },
  {
    nazwa: 'Położenie',
    komorka: (p) => <span className="znak-pasa" data-szlak={grupaPoId(p.grupa).szlak}><span className="blaza" aria-hidden="true" />{p.grupa === 'jura' ? 'Jura' : 'Karpaty'}</span>,
  },
];

const wgPowierzchni = [...KRAJOBRAZOWE].sort((a, b) => b.powierzchniaHa - a.powierzchniaHa);
const wgRoku = [...KRAJOBRAZOWE].sort((a, b) => a.rok - b.rok);
const najstarsze = KRAJOBRAZOWE.filter((p) => p.rok === wgRoku[0].rok);
const REKORDY = [
  { co: 'Największy', parki: [wgPowierzchni[0]], ile: `${km2(wgPowierzchni[0].powierzchniaHa)} km²` },
  { co: 'Najmniejszy', parki: wgPowierzchni.slice(-1), ile: `${km2(wgPowierzchni.at(-1)!.powierzchniaHa)} km²` },
  { co: 'Najmłodszy', parki: wgRoku.slice(-1), ile: `${wgRoku.at(-1)!.rok} rok` },
  { co: 'Najstarsze', parki: najstarsze, ile: `${najstarsze[0].rok} rok` },
  { co: 'Leżą też w województwie śląskim', parki: KRAJOBRAZOWE.filter((p) => p.takze === 'śląskie') },
  { co: 'Leży też w województwie podkarpackim', parki: KRAJOBRAZOWE.filter((p) => p.takze === 'podkarpackie') },
];

export function SciagaKrajobrazowa() {
  useTytul('Ściąga: parki krajobrazowe');
  return (
    <div className="szer strona">
      <header className="strona-glowa">
        <h1>Ściąga: parki krajobrazowe</h1>
        <p>Najważniejsze informacje o 11 parkach krajobrazowych Małopolski w jednym miejscu.</p>
        <nav className="spis" aria-label="Na tej stronie">
          <a href="#tabela">Tabela parków</a>
          <a href="#rekordy">Rekordy</a>
          <a href="#nazwy">Skąd te nazwy</a>
          <a href="#roznica">Park narodowy a krajobrazowy</a>
        </nav>
      </header>

      <section id="tabela" className="sekcja-sciagi">
        <h2>Tabela parków</h2>
        <p>Kliknij nagłówek kolumny, żeby posortować. Rok i powierzchnia dotyczą części leżącej w Małopolsce.</p>
        <TabelaSortowana wiersze={KRAJOBRAZOWE} kolumny={KOLUMNY} opis="Tabela parków krajobrazowych" />
      </section>

      <section id="rekordy" className="sekcja-sciagi">
        <h2>Rekordy</h2>
        <dl className="rekordy">
          {REKORDY.map((r) => (
            <div key={r.co}>
              <dt>{r.co}</dt>
              <dd>
                {r.parki.map((p, i) => <span key={p.id} className="w-linii">{i > 0 && ', '}<Odnosnik park={p} /></span>)}
                {r.ile && <span>{r.ile}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="nazwy" className="sekcja-sciagi">
        <h2>Skąd te nazwy</h2>
        <dl className="slowniczek">
          {GRUPY.flatMap((g) => KRAJOBRAZOWE.filter((p) => p.grupa === g.id)).map((p) => (
            <div key={p.id}>
              <dt>{p.krotka}</dt>
              <dd>{p.nazwaOd}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="roznica" className="sekcja-sciagi">
        <h2>Park narodowy a park krajobrazowy</h2>
        <div className="tabela-w" tabIndex={0} role="region" aria-label="Porównanie parku narodowego i krajobrazowego">
          <table className="porownanie">
            <thead>
              <tr><td /><th scope="col">Park narodowy</th><th scope="col">Park krajobrazowy</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">Co chroni</th><td>Całą przyrodę i krajobraz.</td><td>Przyrodę i krajobraz, a także historię i kulturę.</td></tr>
              <tr><th scope="row">Kto ustala granice</th><td>Rada Ministrów.</td><td>Sejmik województwa.</td></tr>
              <tr><th scope="row">Co wolno</th><td>Zakazane są między innymi polowania, zrywanie roślin i większość budów.</td><td>Ludzie nadal tu mieszkają, uprawiają pola i korzystają z lasów.</td></tr>
              <tr><th scope="row">Ile ich jest</th><td>{PARKI.length} w Polsce, z czego {NARODOWE_W_MALOPOLSCE} przynajmniej częściowo w Małopolsce.</td><td>{KRAJOBRAZOWE.length} w Małopolsce.</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
