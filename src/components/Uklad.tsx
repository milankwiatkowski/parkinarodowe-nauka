import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';

const MENU = [
  { do: '/parki', nazwa: 'Parki' },
  { do: '/fiszki', nazwa: 'Fiszki' },
  { do: '/quizy', nazwa: 'Quizy' },
  { do: '/sciaga', nazwa: 'Ściąga' },
];

export function Uklad() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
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
          <nav aria-label="Główne menu">
            {MENU.map((m) => (
              <NavLink key={m.do} to={m.do}>{m.nazwa}</NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main id="tresc" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="stopka">
        <div className="szer stopka-w">
          <p>Ostoja to strona do nauki o 23 parkach narodowych Polski. Postępy zapisują się tylko w Twojej przeglądarce.</p>
          <Link to="/zrodla">Źródła danych i autorzy zdjęć</Link>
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
