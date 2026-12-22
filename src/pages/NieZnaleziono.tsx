import { Link } from 'react-router-dom';
import { useTytul } from '../components/Uklad';

export function NieZnaleziono() {
  useTytul('Nie ma takiej strony');
  return (
    <div className="szer strona">
      <header className="strona-glowa">
        <h1>Ten szlak się urywa</h1>
        <p>Nie ma takiej strony. Sprawdź adres albo wróć do listy parków.</p>
      </header>
      <div className="przyciski">
        <Link className="btn btn-glowny" to="/parki">Lista parków</Link>
        <Link className="btn" to="/">Strona główna</Link>
      </div>
    </div>
  );
}
