import { useTytul } from '../components/Uklad';
import { PARKI } from '../data/parki';
import { ZDJECIA } from '../data/zdjecia';

const ZRODLA = [
  { nazwa: 'Zintegrowana Platforma Edukacyjna: parki narodowe w Polsce', url: 'https://zpe.gov.pl/a/przeczytaj/DwYGvLwuw', opis: 'daty, powierzchnie, rezerwaty biosfery' },
  { nazwa: 'GUS: Polskie parki narodowe w obiektywie statystyki', url: 'https://stat.gov.pl/portal-edukacyjny/polskie-parki-narodowe-wystawa/', opis: 'rekordy, lesistość, cele ochrony' },
  { nazwa: 'Ministerstwo Klimatu i Środowiska: parki narodowe', url: 'https://www.gov.pl/web/srodowisko/parki-narodowe2', opis: 'lista parków i statusy międzynarodowe' },
  { nazwa: 'Wikipedia: Parki narodowe w Polsce i artykuły o poszczególnych parkach', url: 'https://pl.wikipedia.org/wiki/Parki_narodowe_w_Polsce', opis: 'symbole, siedziby, historia, gatunki' },
  { nazwa: 'Zespół Parków Krajobrazowych Województwa Małopolskiego', url: 'https://zpkwm.pl/parki-krajobrazowe/', opis: 'daty, powierzchnie i opisy małopolskich parków krajobrazowych' },
  { nazwa: 'Ustawa o ochronie przyrody', url: 'https://api.sejm.gov.pl/eli/acts/DU/2024/1478/text.html', opis: 'różnice między parkiem narodowym a krajobrazowym' },
  { nazwa: 'Wikimedia Commons', url: 'https://commons.wikimedia.org', opis: 'zdjęcia' },
  { nazwa: 'Natural Earth', url: 'https://www.naturalearthdata.com', opis: 'obrys Polski i Małopolski na mapach' },
];

export function Zrodla() {
  useTytul('Źródła');
  return (
    <div className="szer strona">
      <header className="strona-glowa">
        <h1>Źródła</h1>
        <p>Dane sprawdziliśmy w grudniu 2026 roku. Powierzchnie parków zmieniają się po korektach granic i pomiarów, dlatego w innych miejscach możesz spotkać nieco inne liczby.</p>
      </header>
      <section className="sekcja-sciagi">
        <h2>Dane</h2>
        <ul className="lista-zrodel">
          {ZRODLA.map((z) => <li key={z.url}><a href={z.url} target="_blank" rel="noreferrer">{z.nazwa}</a>: {z.opis}</li>)}
          <li>Aktualne zasady zwiedzania i bilety znajdziesz na oficjalnych stronach parków: {PARKI.map((p, i) => <span key={p.id}>{i > 0 && ', '}<a href={p.www} target="_blank" rel="noreferrer">{p.krotka}</a></span>)}</li>
        </ul>
      </section>
      <section className="sekcja-sciagi">
        <h2>Autorzy zdjęć</h2>
        <p>Zdjęcia pochodzą z Wikimedia Commons. Zmniejszyliśmy je i zapisaliśmy w formacie WebP, bez innych zmian. Każde pozostaje na swojej licencji.</p>
        <ul className="lista-zdjec">
          {ZDJECIA.map((z) => (
            <li key={z.id}>
              <a href={z.zrodlo} target="_blank" rel="noreferrer">{z.podpis}</a>
              <span>{z.autor}, <a href={z.licencjaUrl} target="_blank" rel="noreferrer">{z.licencja}</a></span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
