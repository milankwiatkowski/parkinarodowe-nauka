import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { DZIALY, useDzial } from '../lib/dzialy';

export function Uklad() {
  const { pathname, hash } = useLocation();
  const dzial = useDzial();
  useEffect(() => {
    const cel = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (cel) cel.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
    // Kliknięcie w odnośnik na tej samej stronie obsługuje przeglądarka.
  }, [pathname]);

  return (
    <>
      <a className="pomin" href="#tresc">Przejdź do treści</a>
      <header className="naglowek">
        <div className="szer naglowek-w">
          <Link to="/" className="logo">
            <span className="blaza" data-szlak="zielony" aria-hidden="true" />
            Ostoja
          </Link>
          <nav className="dzialy" aria-label="Rodzaj parków">
            {DZIALY.map((d) => (
              <Link key={d.id} to={d.parki} aria-current={d.id === dzial.id || undefined}>
                <span className="slowo-parki">Parki </span>{d.rodzaj}
              </Link>
            ))}
          </nav>
          <nav className="zakladki" aria-label={`Parki ${dzial.id}`}>
            <NavLink to={dzial.parki} end={[dzial.fiszki, dzial.quizy, dzial.sciaga].some((a) => pathname.startsWith(a))}>Parki</NavLink>
            <NavLink to={dzial.fiszki}>Fiszki</NavLink>
            <NavLink to={dzial.quizy}>Quizy</NavLink>
            <NavLink to={dzial.sciaga}>Ściąga</NavLink>
          </nav>
        </div>
      </header>
      <main id="tresc" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="stopka">
        <div className="szer stopka-w">
          <p>Ostoja to strona do nauki o 23 parkach narodowych Polski i parkach krajobrazowych Małopolski. Postępy zapisują się tylko w Twojej przeglądarce.</p>
          <Link to="/zrodla" state={{ dzial: dzial.id }}>Źródła danych i autorzy zdjęć</Link>
        </div>
      </footer>
    </>
  );
}

export function useTytul(tytul?: string) {
  useEffect(() => {
    document.title = tytul ? `${tytul} | Ostoja` : 'Ostoja: nauka o parkach narodowych Polski';
  }, [tytul]);
}
